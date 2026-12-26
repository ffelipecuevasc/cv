import assert from 'node:assert/strict';
import test, { type TestContext } from 'node:test';
import worker from '../index.ts';
import {
  handleAvailability,
  visitorKey,
  type AvailabilityEnv,
  type BusyCache,
} from './availability.ts';

const PATH = 'https://felipecuevas.dev/api/agenda/disponibilidad';
/** Lunes 28-12-2026, mediodía en Chile. */
const MONDAY = Date.parse('2026-12-28T15:00:00Z');
const DAY = 86_400_000;

/** Valores de mentira: las pruebas comprueban además que no aparezcan en los registros. */
const SECRETS = {
  GOOGLE_CLIENT_ID: 'id-de-prueba',
  GOOGLE_CLIENT_SECRET: 'secreto-de-prueba',
  GOOGLE_REFRESH_TOKEN: 'refresco-de-prueba',
  GOOGLE_CALENDAR_ID: 'primary',
};

const reply = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status });
const tokenOk = () => reply({ access_token: 'acceso-de-prueba', expires_in: 3599 });
const busyOk = (busy: { start: string; end: string }[] = []) =>
  reply({ calendars: { primary: { busy } } });
const networkError = (): Response => {
  throw new TypeError('fetch failed');
};

/** Google simulado. Cuenta las llamadas y deja cambiar cada respuesta. */
function fakeGoogle(t: TestContext, replies: { token?: () => Response; busy?: () => Response }) {
  const calls = { token: 0, busy: 0 };
  t.mock.method(globalThis, 'fetch', async (input: string) => {
    if (input === 'https://oauth2.googleapis.com/token') {
      calls.token++;
      return (replies.token ?? tokenOk)();
    }
    assert.equal(input, 'https://www.googleapis.com/calendar/v3/freeBusy');
    calls.busy++;
    return (replies.busy ?? busyOk)();
  });
  return calls;
}

function setup(t: TestContext, env: Partial<AvailabilityEnv> = {}, allow = true) {
  const logs: string[] = [];
  t.mock.method(console, 'error', (line: string) => logs.push(line));

  const keys: string[] = [];
  const fullEnv: AvailabilityEnv = {
    ...SECRETS,
    AGENDA_ENABLED: 'true',
    AGENDA_RATE_LIMITER: {
      limit: async ({ key }) => {
        keys.push(key);
        return { success: allow };
      },
    },
    ...env,
  };

  const stored = new Map<string, Response>();
  const cache: BusyCache = {
    match: async (request) => stored.get(request.url)?.clone(),
    put: async (request, response) => {
      stored.set(request.url, response);
    },
    delete: async (request) => stored.delete(request.url),
  };

  const call = async (
    query = '?categoria=ia',
    { now = MONDAY, ip = '203.0.113.7', method = 'GET' } = {},
  ) => {
    const pending: Promise<unknown>[] = [];
    const request = new Request(PATH + query, { method, headers: { 'CF-Connecting-IP': ip } });
    const response = await handleAvailability(
      request,
      fullEnv,
      { waitUntil: (promise) => pending.push(promise) },
      { now, cache },
    );
    await Promise.all(pending);
    const body = (await response.json()) as {
      ok: boolean;
      estado?: string;
      dias?: { fecha: string; horarios: string[] }[];
    };
    return { status: response.status, headers: response.headers, body };
  };

  return { call, keys, logs, stored };
}

test('responde horarios libres sin nada del calendario', async (t) => {
  fakeGoogle(t, {
    busy: () => busyOk([{ start: '2026-12-30T11:00:00Z', end: '2026-12-30T11:15:00Z' }]),
  });
  const { call } = setup(t);
  const { status, headers, body } = await call();

  assert.equal(status, 200);
  assert.equal(headers.get('Cache-Control'), 'no-store');
  assert.deepEqual(Object.keys(body), ['ok', 'zonaHoraria', 'duracionMinutos', 'dias']);
  assert.equal(body.dias?.[0].fecha, '2026-12-30');
  assert.equal(body.dias?.[0].horarios.length, 11);
  assert.ok(!body.dias?.[0].horarios.includes('2026-12-30T11:00:00.000Z'));
});

test('interruptor: solo "true" enciende, y no se hace nada más', async (t) => {
  const calls = fakeGoogle(t, {});
  for (const value of [undefined, '', 'false', 'TRUE', 'true ', '1']) {
    const { call, keys } = setup(t, { AGENDA_ENABLED: value });
    // Con categoría falsa y método equivocado: el interruptor va primero.
    const { status, body } = await call('?categoria=nada', { method: 'POST' });
    assert.deepEqual([status, body.estado], [503, 'apagada'], String(value));
    assert.equal(keys.length, 0);
  }
  assert.deepEqual(calls, { token: 0, busy: 0 });
});

test('validación: categoría y método, antes del límite', async (t) => {
  const calls = fakeGoogle(t, {});
  const { call, keys } = setup(t);
  for (const query of ['', '?categoria=', '?categoria=IA', '?categoria=otra']) {
    const { status, body } = await call(query);
    assert.deepEqual([status, body.estado], [400, 'categoria'], query);
  }
  const post = await call('?categoria=ia', { method: 'POST' });
  assert.deepEqual([post.status, post.headers.get('Allow')], [405, 'GET']);
  assert.equal(keys.length, 0);
  assert.deepEqual(calls, { token: 0, busy: 0 });

  for (const category of ['desarrollo', 'ia', 'capacitacion', 'general']) {
    assert.equal((await call(`?categoria=${category}`)).status, 200, category);
  }
});

test('límite superado: 429 sin tocar la caché ni Google', async (t) => {
  const calls = fakeGoogle(t, {});
  const { call, stored } = setup(t, {}, false);
  const { status, headers, body } = await call();
  assert.deepEqual([status, body.estado, headers.get('Retry-After')], [429, 'limite', '60']);
  assert.deepEqual(calls, { token: 0, busy: 0 });
  assert.equal(stored.size, 0);
});

test('sin binding o con el binding caído: no disponible', async (t) => {
  const calls = fakeGoogle(t, {});
  const broken = {
    limit: async () => {
      throw new Error('caído');
    },
  };
  for (const AGENDA_RATE_LIMITER of [undefined, broken]) {
    const { call } = setup(t, { AGENDA_RATE_LIMITER });
    const { status, body } = await call();
    assert.deepEqual([status, body.estado, body.dias], [503, 'no_disponible', undefined]);
  }
  assert.deepEqual(calls, { token: 0, busy: 0 });
});

test('límite: la clave es la IP, y en IPv6 el bloque /64', async (t) => {
  fakeGoogle(t, {});
  const { call, keys } = setup(t);
  await call('?categoria=ia', { ip: '198.51.100.4' });
  await call('?categoria=ia', { ip: '2001:db8:1:2:aaaa:bbbb:cccc:dddd' });
  assert.deepEqual(keys, ['disponibilidad:198.51.100.4', 'disponibilidad:2001:db8:1:2::/64']);

  assert.equal(visitorKey('2001:0DB8:0001:0002::9'), visitorKey('2001:db8:1:2:ffff::1'));
  assert.notEqual(visitorKey('2001:db8:1:2::1'), visitorKey('2001:db8:1:3::1'));
  assert.equal(visitorKey('2001:db8::1'), '2001:db8:0:0::/64');
  assert.equal(visitorKey('::1'), '0:0:0:0::/64');
  assert.equal(visitorKey('::ffff:198.51.100.4'), '198.51.100.4');
  assert.equal(visitorKey(null), 'sin-ip');
});

test('una sola caché: los parámetros de la URL no la evitan', async (t) => {
  const calls = fakeGoogle(t, {});
  const { call, stored } = setup(t);
  await call('?categoria=ia');
  await call('?categoria=ia&x=1');
  await call('?categoria=desarrollo&idioma=en&basura=2');
  await call('?otro=3&categoria=capacitacion');

  assert.deepEqual(calls, { token: 1, busy: 1 });
  assert.deepEqual([...stored.keys()], ['https://felipecuevas.dev/api/agenda/ocupados']);
});

test('la caché dura 60 s y guarda solo el tramo y los rangos ocupados', async (t) => {
  fakeGoogle(t, {
    busy: () => busyOk([{ start: '2026-12-30T11:00:00Z', end: '2026-12-30T11:15:00Z' }]),
  });
  const { call, stored } = setup(t);
  await call();

  const [entry] = stored.values();
  assert.equal(entry.headers.get('Cache-Control'), 'max-age=60');
  const saved = (await entry.clone().json()) as Record<string, unknown>;
  assert.deepEqual(Object.keys(saved), ['timeMin', 'timeMax', 'busy']);
});

test('las reglas se recalculan en cada solicitud, con la misma caché', async (t) => {
  const calls = fakeGoogle(t, {});
  const { call } = setup(t);
  assert.equal((await call()).body.dias?.[0].fecha, '2026-12-30');
  // Martes: cambia el primer día, pero el tramo guardado todavía alcanza.
  const tuesday = await call('?categoria=ia', { now: MONDAY + DAY });
  assert.equal(tuesday.body.dias?.[0].fecha, '2027-01-01');
  assert.equal(calls.busy, 1);
  // Miércoles: el tope avanza más allá de lo guardado, así que consulta otra vez.
  await call('?categoria=ia', { now: MONDAY + 2 * DAY });
  assert.equal(calls.busy, 2);
});

test('un error de Google nunca da horarios ni se guarda en caché', async (t) => {
  const cases: [string, { token?: () => Response; busy?: () => Response }][] = [
    ['token revocado', { token: () => reply({ error: 'invalid_grant' }, 400) }],
    ['token sin access_token', { token: () => reply({}) }],
    ['freebusy 403', { busy: () => reply({ error: { errors: [{ reason: 'forbidden' }] } }, 403) }],
    ['freebusy 429', { busy: () => reply({ error: {} }, 429) }],
    ['freebusy 500', { busy: () => new Response('<html>', { status: 500 }) }],
    ['cuerpo ilegible', { busy: () => new Response('no es json') }],
    [
      'error del calendario en una respuesta 200',
      {
        busy: () =>
          reply({ calendars: { primary: { errors: [{ reason: 'notFound' }], busy: [] } } }),
      },
    ],
    ['calendario ausente', { busy: () => reply({ calendars: { otro: { busy: [] } } }) }],
    ['sin calendarios', { busy: () => reply({ kind: 'calendar#freeBusy' }) }],
    ['busy ausente', { busy: () => reply({ calendars: { primary: {} } }) }],
    ['busy no es lista', { busy: () => reply({ calendars: { primary: { busy: {} } } }) }],
    ['rango ilegible', { busy: () => busyOk([{ start: 'mañana', end: 'tarde' }]) }],
  ];
  for (const [name, replies] of cases) {
    const calls = fakeGoogle(t, replies);
    const { call, logs, stored } = setup(t);
    const { status, body } = await call();

    assert.deepEqual([status, body.estado, body.dias], [503, 'no_disponible', undefined], name);
    assert.equal(stored.size, 0, name);
    assert.ok(calls.token <= 1 && calls.busy <= 1, `${name}: un error HTTP no se reintenta`);
    assert.ok(!/de-prueba/.test(logs.join(' ')), `${name}: el registro no lleva secretos`);

    // La solicitud siguiente vuelve a preguntar: no quedó nada guardado.
    await call();
    assert.equal(calls.token, 2, name);
    t.mock.restoreAll();
  }
});

test('error de red: un solo reintento', async (t) => {
  let attempts = 0;
  const once = fakeGoogle(t, {
    busy: () => (++attempts === 1 ? networkError() : busyOk()),
  });
  assert.equal((await setup(t).call()).status, 200);
  assert.equal(once.busy, 2);
  t.mock.restoreAll();

  const always = fakeGoogle(t, { busy: networkError });
  const { call, stored } = setup(t);
  assert.equal((await call()).status, 503);
  assert.equal(always.busy, 2);
  assert.equal(stored.size, 0);
  t.mock.restoreAll();

  const token = fakeGoogle(t, { token: networkError });
  assert.equal((await setup(t).call()).status, 503);
  assert.deepEqual(token, { token: 2, busy: 0 });
});

test('falta un secreto: no disponible y sin llamar a Google', async (t) => {
  const calls = fakeGoogle(t, {});
  const { call, logs } = setup(t, { GOOGLE_REFRESH_TOKEN: undefined });
  assert.equal((await call()).status, 503);
  assert.match(logs.join(' '), /config_missing GOOGLE_REFRESH_TOKEN/);
  assert.deepEqual(calls, { token: 0, busy: 0 });
});

test('el Worker atiende la ruta nueva y no sirve la clave de la caché', async () => {
  const env = { ASSETS: { fetch: async () => new Response('asset') } };
  const ctx = { waitUntil: () => {} };
  const get = (path: string) =>
    worker.fetch(new Request(`https://felipecuevas.dev${path}`), env, ctx);

  assert.equal((await get('/api/agenda/disponibilidad?categoria=ia')).status, 503);
  assert.equal((await get('/api/agenda/ocupados')).status, 404);
});
