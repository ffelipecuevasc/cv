import assert from 'node:assert/strict';
import test, { type TestContext } from 'node:test';
import contactPage from '../../content/contact/page.json' with { type: 'json' };
import { PRIVACY_POLICY_VERSION } from '../../data/privacy-policy.ts';
import { ui } from '../../i18n/ui.ts';
import worker from '../index.ts';
import type { BusyCache } from './availability.ts';
import { handleBooking, type BookingEnv } from './booking.ts';
import { CATEGORY_NAMES, splitValue } from './event.ts';
import { cleanText, normalizePhone, validateBooking } from './validation.ts';

const URL_PROD = 'https://felipecuevas.dev/api/agenda/reservar';
const SITEVERIFY = 'https://challenges.cloudflare.com/turnstile/v0/siteverify';
const EVENTS = 'https://www.googleapis.com/calendar/v3/calendars/primary/events';
const MAIL = 'https://api.cloudflare.com/client/v4/accounts/cuenta-de-prueba/email/sending/send';
/** Lunes 28-12-2026, mediodía en Chile. */
const NOW = Date.parse('2026-12-28T15:00:00Z');
/** Miércoles 30-12 a las 8:00 de Chile: el primer horario reservable. */
const SLOT = '2026-12-30T11:00:00.000Z';
const ID = 'agenda202612301100v';

/** Valores de mentira: las pruebas comprueban además que no aparezcan en los registros. */
const SECRETS = {
  GOOGLE_CLIENT_ID: 'id-de-prueba',
  GOOGLE_CLIENT_SECRET: 'secreto-de-prueba',
  GOOGLE_REFRESH_TOKEN: 'refresco-de-prueba',
  GOOGLE_CALENDAR_ID: 'primary',
  TURNSTILE_SECRET_KEY: 'turnstile-de-prueba',
  CF_ACCOUNT_ID: 'cuenta-de-prueba',
  CF_EMAIL_TOKEN: 'correo-de-prueba',
  CONTACTO_DESTINO: 'destino-de-prueba@example.com',
};

const BODY = {
  nombre: 'Ana Pérez',
  telefono: '+56 9 1234-5678',
  correo: 'ana@example.com',
  empresa: 'Acme Limitada',
  categoria: 'capacitacion',
  asunto: 'Curso para el equipo',
  nota: 'Somos diez personas.',
  inicio: SLOT,
  consentimiento: true,
  versionPolitica: PRIVACY_POLICY_VERSION,
  idioma: 'es',
  turnstileToken: 'token-de-prueba',
};
/** Nada de esto puede aparecer en un registro. */
const PRIVATE = /ana@|Ana Pérez|Acme|912345678|1234-5678|diez personas|Curso para|ZZ|de-prueba/i;

type Json = Record<string, unknown>;
const reply = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status });
const networkError = (): Response => {
  throw new TypeError('fetch failed');
};
const MEET = 'https://meet.google.com/abc-defg-hij';

interface Fakes {
  turnstile?: (form: FormData) => Response;
  busy?: { start: string; end: string }[];
  /** Reemplaza la respuesta de la creación; `save` guarda el evento como lo haría Google. */
  insert?: (save: () => Json) => Response;
  list?: (url: URL) => Response;
  mail?: (signal: AbortSignal) => Response | Promise<Response>;
  meet?: 'listo' | 'pendiente' | 'tarda' | 'fallo';
}

/** Google, Turnstile y el correo simulados, con un calendario que rechaza ids repetidos. */
function setup(
  t: TestContext,
  fakes: Fakes = {},
  env: Partial<BookingEnv> = {},
  emailTimeoutMs?: number,
) {
  const calendar = new Map<string, Json>();
  const calls = { turnstile: 0, token: 0, list: 0, busy: 0, insert: 0, get: 0, mail: 0 };
  const inserted: { url: string; event: Json }[] = [];
  const mails: { subject: string; text: string; reply_to: string; to: string }[] = [];
  const logs: string[] = [];
  t.mock.method(console, 'error', (line: string) => logs.push(line));
  t.mock.method(console, 'log', (line: string) => logs.push(line));
  /** Lo que el Worker deja en segundo plano. */
  const pending: Promise<unknown>[] = [];
  const settled = () => Promise.all(pending);
  const ctx = { waitUntil: (promise: Promise<unknown>) => void pending.push(promise) };

  const conference = (state: 'listo' | 'pendiente' | 'fallo') => ({
    ...(state === 'listo' && { hangoutLink: MEET }),
    conferenceData: {
      createRequest: {
        status: { statusCode: { listo: 'success', pendiente: 'pending', fallo: 'failure' }[state] },
      },
    },
  });
  const first = fakes.meet === 'tarda' ? 'pendiente' : (fakes.meet ?? 'listo');

  t.mock.method(globalThis, 'fetch', async (input: string, init: RequestInit = {}) => {
    if (input === SITEVERIFY) {
      calls.turnstile++;
      return (
        fakes.turnstile ??
        (() => reply({ success: true, action: 'agenda', hostname: 'felipecuevas.dev' }))
      )(init.body as FormData);
    }
    if (input === 'https://oauth2.googleapis.com/token') {
      calls.token++;
      return reply({ access_token: 'acceso-de-prueba' });
    }
    if (input === 'https://www.googleapis.com/calendar/v3/freeBusy') {
      calls.busy++;
      return reply({ calendars: { primary: { busy: fakes.busy ?? [] } } });
    }
    if (input === MAIL) {
      calls.mail++;
      mails.push(JSON.parse(init.body as string));
      return (fakes.mail ?? (() => reply({ success: true })))(init.signal as AbortSignal);
    }
    assert.ok(input.startsWith(EVENTS), input);
    const url = new URL(input);
    if (init.method === 'POST') {
      calls.insert++;
      const event = JSON.parse(init.body as string) as Json;
      inserted.push({ url: input, event });
      const save = () => {
        const saved = { ...event, status: 'confirmed', created: new Date(NOW).toISOString() };
        calendar.set(event.id as string, { ...saved, ...conference(first) });
        return calendar.get(event.id as string) as Json;
      };
      if (fakes.insert) return fakes.insert(save);
      if (calendar.has(event.id as string)) {
        return reply({ error: { errors: [{ reason: 'duplicate' }] } }, 409);
      }
      return reply(save());
    }
    if (url.pathname.endsWith('/events')) {
      calls.list++;
      if (fakes.list) return fakes.list(url);
      const items = [...calendar.values()].filter((event) => event.status !== 'cancelled');
      return reply({ kind: 'calendar#events', items });
    }
    calls.get++;
    const found = calendar.get(url.pathname.split('/').pop() as string);
    if (!found) return reply({ error: {} }, 404);
    return reply(fakes.meet === 'tarda' ? { ...found, ...conference('listo') } : found);
  });

  const keys: string[] = [];
  const fullEnv: BookingEnv = {
    ...SECRETS,
    AGENDA_ENABLED: 'true',
    AGENDA_BOOKING_RATE_LIMITER: {
      limit: async ({ key }) => {
        keys.push(key);
        return { success: true };
      },
    },
    ...env,
  };

  const deleted: string[] = [];
  const cache: BusyCache = {
    match: async () => undefined,
    put: async () => {},
    delete: async (request) => {
      deleted.push(request.url);
      return true;
    },
  };

  const send = async (request: Request) => {
    const deps = { now: NOW, cache, emailTimeoutMs };
    const response = await handleBooking(request, fullEnv, ctx, deps);
    const body = (await response.json()) as {
      ok: boolean;
      estado?: string;
      error?: string;
      reunion?: Json;
    };
    return { status: response.status, headers: response.headers, body };
  };

  const call = (
    change: Json = {},
    { url = URL_PROD, method = 'POST', headers = {} as Record<string, string>, raw = '' } = {},
  ) =>
    send(
      new Request(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          'CF-Connecting-IP': '203.0.113.7',
          ...headers,
        },
        ...(method === 'POST' && { body: raw || JSON.stringify({ ...BODY, ...change }) }),
      }),
    );

  /** Una reserva ya puesta en el calendario. */
  const seed = (id: string, over: Json = {}) =>
    calendar.set(id, {
      id,
      status: 'confirmed',
      created: new Date(NOW).toISOString(),
      start: { dateTime: '2027-01-04T11:00:00Z' },
      attendees: [{ email: `${id}@example.com` }],
      ...over,
    });

  return { call, seed, calendar, calls, inserted, mails, logs, keys, deleted, pending, settled };
}

const noneCreated = (calls: { insert: number; mail: number }, name: string) =>
  assert.deepEqual([calls.insert, calls.mail], [0, 0], `${name}: no se creó nada ni se avisó`);

test('reserva válida: crea el evento con Meet, invita, avisa a Felipe y borra la caché', async (t) => {
  const { call, inserted, mails, deleted, keys, logs, settled } = setup(t);
  const { status, headers, body } = await call();

  assert.equal(status, 200);
  assert.equal(headers.get('Cache-Control'), 'no-store');
  assert.deepEqual(body, {
    ok: true,
    reunion: {
      inicio: SLOT,
      duracionMinutos: 15,
      zonaHoraria: 'America/Santiago',
      meet: MEET,
    },
  });

  const [{ url, event }] = inserted;
  assert.equal(url, `${EVENTS}?conferenceDataVersion=1&sendUpdates=all`);
  assert.equal(event.id, `${ID}0`);
  assert.equal(event.summary, 'Reunión 15 min · Capacitación · Felipe Cuevas');
  assert.deepEqual(event.end, {
    dateTime: '2026-12-30T11:15:00.000Z',
    timeZone: 'America/Santiago',
  });
  assert.deepEqual(event.attendees, [{ email: 'ana@example.com' }]);
  assert.deepEqual(
    [event.guestsCanInviteOthers, event.guestsCanModify, event.guestsCanSeeOtherGuests],
    [false, false, false],
  );
  const { createRequest } = event.conferenceData as { createRequest: Json };
  assert.deepEqual(createRequest.conferenceSolutionKey, { type: 'hangoutsMeet' });
  assert.match(createRequest.requestId as string, /^[0-9a-f-]{36}$/);

  assert.equal(mails.length, 1);
  assert.equal(mails[0].reply_to, 'ana@example.com');
  assert.equal(mails[0].to, SECRETS.CONTACTO_DESTINO);
  assert.equal(mails[0].subject, '[Agenda] Capacitación — Ana Pérez');
  for (const text of ['+56912345678', 'Acme Limitada', 'Curso para el equipo', MEET, `${ID}0`]) {
    assert.ok(mails[0].text.includes(text), text);
  }
  assert.ok(mails[0].text.includes(`Versión de la política: ${PRIVACY_POLICY_VERSION}`));
  assert.ok(mails[0].text.includes('Somos diez personas.'));

  assert.deepEqual(deleted, ['https://felipecuevas.dev/api/agenda/ocupados']);
  assert.deepEqual(keys, ['reservar:203.0.113.7']);
  await settled();
  assert.equal(logs.length, 1);
  assert.match(logs[0], /^\[agenda\] correo_enviado ms=\d+$/);
});

test('ningún dato del visitante aparece en los campos visibles del evento', async (t) => {
  for (const idioma of ['es', 'en'] as const) {
    const { call, inserted } = setup(t);
    const { status } = await call({
      idioma,
      nombre: 'ZZnombre <a href="https://sitio-falso.com">entra</a>',
      telefono: '+1 (415) 555-0100',
      empresa: 'ZZempresa http://sitio-falso.com',
      asunto: 'ZZasunto www.sitio-falso.com',
      nota: 'ZZnota <script>alert(1)</script> https://sitio-falso.com',
    });
    assert.equal(status, 200);

    const [{ event }] = inserted;
    const { extendedProperties, attendees, ...visible } = event;
    assert.ok(!/ZZ|sitio-falso|4155550100|<|alert\(/i.test(JSON.stringify(visible)), idioma);
    // Si aparece un campo nuevo, hay que decidir si la persona invitada lo ve.
    assert.deepEqual(Object.keys(visible).sort(), [
      'conferenceData',
      'description',
      'end',
      'guestsCanInviteOthers',
      'guestsCanModify',
      'guestsCanSeeOtherGuests',
      'id',
      'start',
      'summary',
    ]);
    assert.deepEqual(attendees, [{ email: 'ana@example.com' }]);
    assert.deepEqual(Object.keys(extendedProperties as Json), ['private'], 'nunca en shared');
    t.mock.restoreAll();
  }
});

test('el texto visible va en el idioma de la persona', async (t) => {
  const { call, inserted } = setup(t);
  await call({ idioma: 'en', categoria: 'ia' });
  const [{ event }] = inserted;
  assert.equal(event.summary, '15-min meeting · AI Consulting · Felipe Cuevas');
  assert.match(event.description as string, /decline the invitation/);
});

test('Contacto agenda con la categoría «General», en es y en (ADR-143)', async (t) => {
  for (const [idioma, summary] of [
    ['es', 'Reunión 15 min · General · Felipe Cuevas'],
    ['en', '15-min meeting · General · Felipe Cuevas'],
  ]) {
    const { call, inserted, mails, settled } = setup(t);
    const { status } = await call({ categoria: 'general', idioma });
    await settled();
    assert.equal(status, 200, idioma);
    const [{ event }] = inserted;
    assert.equal(event.summary, summary);
    const saved = event.extendedProperties as { private: Record<string, string> };
    assert.equal(saved.private.agendaCategoria, 'general');
    assert.equal(mails[0].subject, '[Agenda] General — Ana Pérez');
    assert.ok(mails[0].text.includes('Categoría: General'));
    t.mock.restoreAll();
  }
});

test('respaldo privado: todos los datos, sin etiquetas HTML', async (t) => {
  const { call, inserted } = setup(t);
  await call({ nota: 'Hola <b>mundo</b>\r\nsegunda línea' });
  const { private: saved } = inserted[0].event.extendedProperties as {
    private: Record<string, string>;
  };

  const { agendaSolicitud, agendaAceptado, ...rest } = saved;
  assert.match(agendaSolicitud, /^[0-9a-f-]{36}$/);
  assert.match(agendaAceptado, /2026-12-28T15:00:00\.000Z/);
  assert.deepEqual(rest, {
    agenda: 'reserva',
    agendaNombre: 'Ana Pérez',
    agendaTelefono: '+56912345678',
    agendaEmpresa: 'Acme Limitada',
    agendaCategoria: 'capacitacion',
    agendaAsunto: 'Curso para el equipo',
    agendaNota: 'Hola ‹b›mundo‹/b›\nsegunda línea',
    agendaIdioma: 'es-CL',
    agendaConsentimiento: 'aceptó la política de privacidad',
    agendaPolitica: PRIVACY_POLICY_VERSION,
  });
});

test('los valores largos se reparten para que Google no los recorte', async (t) => {
  for (const nota of ['ñ'.repeat(1000), '😀'.repeat(500), 'a'.repeat(1000)]) {
    const { call, inserted } = setup(t);
    assert.equal((await call({ nota })).status, 200);
    const { private: saved } = inserted[0].event.extendedProperties as {
      private: Record<string, string>;
    };
    for (const [key, value] of Object.entries(saved)) {
      assert.ok(key.length <= 44, key);
      assert.ok(value.length <= 1024 && Buffer.byteLength(value) <= 1024, key);
      assert.ok(value.isWellFormed(), key);
    }
    const parts = Object.keys(saved).filter((key) => key.startsWith('agendaNota'));
    assert.equal(parts.map((key) => saved[key]).join(''), nota);
    t.mock.restoreAll();
  }
  assert.deepEqual(splitValue('corto'), ['corto']);
});

const REJECTIONS: [string, Json, number, string][] = [
  ...['nombre', 'telefono', 'correo', 'empresa', 'categoria', 'asunto', 'inicio'].map(
    (field): [string, Json, number, string] => [`falta ${field}`, { [field]: '  ' }, 400, 'faltan'],
  ),
  ['campo que no es texto', { nombre: 123 }, 400, 'faltan'],
  ['nombre largo', { nombre: 'a'.repeat(121) }, 400, 'largo'],
  ['teléfono largo', { telefono: `+56${' '.repeat(28)}912345678` }, 400, 'largo'],
  ['correo largo', { correo: `${'a'.repeat(250)}@x.cl` }, 400, 'largo'],
  ['empresa larga', { empresa: 'a'.repeat(151) }, 400, 'largo'],
  ['asunto largo', { asunto: 'a'.repeat(101) }, 400, 'largo'],
  ['nota larga', { nota: 'a'.repeat(1001) }, 400, 'largo'],
  ['correo inválido', { correo: 'ana@example' }, 400, 'correo'],
  ['dos correos', { correo: 'ana@example.com,otro@example.com' }, 400, 'correo'],
  ['teléfono sin +', { telefono: '912345678' }, 400, 'telefono'],
  ['teléfono con letras', { telefono: '+56 9 ABCD 5678' }, 400, 'telefono'],
  ['categoría inventada', { categoria: 'otra' }, 400, 'categoria'],
  ['inicio ilegible', { inicio: 'mañana a las 9' }, 400, 'horario'],
  ['inicio sin zona', { inicio: '2026-12-30T11:00:00' }, 400, 'horario'],
  ['sin consentimiento', { consentimiento: false }, 400, 'consentimiento'],
  ['consentimiento como texto', { consentimiento: 'true' }, 400, 'consentimiento'],
  ['política antigua', { versionPolitica: '2026-01-01' }, 400, 'politica'],
  ['sin token', { turnstileToken: '' }, 403, 'humano'],
  ['token enorme', { turnstileToken: 'a'.repeat(2049) }, 403, 'humano'],
  ['martes', { inicio: '2026-12-29T11:00:00Z' }, 400, 'horario'],
  ['sin el aviso mínimo', { inicio: '2026-12-28T11:00:00Z' }, 400, 'horario'],
  ['a las 11:00 de Chile', { inicio: '2026-12-30T14:00:00Z' }, 400, 'horario'],
  ['a las 8:05', { inicio: '2026-12-30T11:05:00Z' }, 400, 'horario'],
  ['más allá de 28 días', { inicio: '2027-02-01T11:00:00Z' }, 400, 'horario'],
  ['un milisegundo corrido', { inicio: '2026-12-30T11:00:00.001Z' }, 400, 'horario'],
];

test('cada rechazo de los datos: error en es y en, sin llamar a nadie', async (t) => {
  for (const [name, change, status, estado] of REJECTIONS) {
    const messages: string[] = [];
    for (const idioma of ['es', 'en']) {
      const { call, calls, logs } = setup(t);
      const result = await call({ ...change, idioma });
      assert.deepEqual(
        [result.status, result.body.ok, result.body.estado],
        [status, false, estado],
        name,
      );
      messages.push(result.body.error as string);
      assert.deepEqual(Object.values(calls).filter(Boolean), [], name);
      assert.ok(!PRIVATE.test(logs.join(' ')), name);
      t.mock.restoreAll();
    }
    assert.ok(messages[0] && messages[1] && messages[0] !== messages[1], name);
  }
});

test('solicitud mal formada, agenda apagada, origen ajeno y configuración incompleta', async (t) => {
  const cases: [
    string,
    Parameters<ReturnType<typeof setup>['call']>[1],
    Partial<BookingEnv>,
    number,
    string,
  ][] = [
    ['apagada', {}, { AGENDA_ENABLED: 'false' }, 503, 'apagada'],
    ['sin interruptor', {}, { AGENDA_ENABLED: undefined }, 503, 'apagada'],
    ['método', { method: 'GET' }, {}, 405, 'metodo'],
    ['origen', { headers: { Origin: 'https://otro.example' } }, {}, 403, 'origen'],
    ['tipo de contenido', { headers: { 'Content-Type': 'text/plain' } }, {}, 415, 'formato'],
    ['tamaño declarado', { headers: { 'Content-Length': '999999' } }, {}, 413, 'largo'],
    ['tamaño real', { raw: `{"nota":"${'a'.repeat(17_000)}"}` }, {}, 413, 'largo'],
    ['JSON roto', { raw: '{no' }, {}, 400, 'formato'],
    ['JSON que es lista', { raw: '[1]' }, {}, 400, 'formato'],
    ['sin secreto de Turnstile', {}, { TURNSTILE_SECRET_KEY: undefined }, 503, 'no_disponible'],
    ['sin correo de destino', {}, { CONTACTO_DESTINO: undefined }, 503, 'no_disponible'],
    ['sin token de Google', {}, { GOOGLE_REFRESH_TOKEN: undefined }, 503, 'no_disponible'],
    ['sin binding', {}, { AGENDA_BOOKING_RATE_LIMITER: undefined }, 503, 'no_disponible'],
  ];
  for (const [name, options, env, status, estado] of cases) {
    const messages: string[] = [];
    for (const lang of ['es', 'en']) {
      const { call, calls, logs } = setup(t, {}, env);
      // Sin cuerpo válido, el idioma sale de la página que envía.
      const headers = { Referer: `https://felipecuevas.dev/${lang}/`, ...options?.headers };
      const result = await call({ idioma: lang }, { ...options, headers });
      assert.deepEqual([result.status, result.body.estado], [status, estado], name);
      messages.push(result.body.error as string);
      assert.deepEqual(Object.values(calls).filter(Boolean), [], name);
      assert.ok(!PRIVATE.test(logs.join(' ')), name);
      t.mock.restoreAll();
    }
    assert.notEqual(messages[0], messages[1], name);
  }
});

test('el origen propio se acepta', async (t) => {
  const { call } = setup(t);
  const { status } = await call({}, { headers: { Origin: 'https://felipecuevas.dev' } });
  assert.equal(status, 200);
});

test('límite superado: 429 antes de gastar Turnstile', async (t) => {
  const { call, calls } = setup(
    t,
    {},
    { AGENDA_BOOKING_RATE_LIMITER: { limit: async () => ({ success: false }) } },
  );
  const { status, headers, body } = await call();
  assert.deepEqual([status, body.estado, headers.get('Retry-After')], [429, 'limite', '60']);
  assert.equal(calls.turnstile, 0);
  noneCreated(calls, 'límite');
});

test('Turnstile: exige éxito, acción «agenda» y el dominio de la solicitud', async (t) => {
  const ok = { success: true, action: 'agenda', hostname: 'felipecuevas.dev' };
  const cases: [string, () => Response][] = [
    ['fallido', () => reply({ ...ok, success: false, 'error-codes': ['timeout-or-duplicate'] })],
    ['sin acción', () => reply({ ...ok, action: undefined })],
    ['otra acción', () => reply({ ...ok, action: 'contacto' })],
    ['otro dominio', () => reply({ ...ok, hostname: 'otro.example' })],
    ['token de localhost en producción', () => reply({ ...ok, hostname: 'localhost' })],
    ['clave de prueba', () => reply({ success: true, hostname: 'example.com' })],
    ['respuesta ilegible', () => new Response('<html>', { status: 500 })],
    ['sin conexión', networkError],
  ];
  for (const [name, turnstile] of cases) {
    const { call, calls, logs } = setup(t, { turnstile });
    const { status, body } = await call();
    assert.deepEqual([status, body.estado], [403, 'humano'], name);
    assert.equal(calls.token, 0, name);
    noneCreated(calls, name);
    assert.ok(logs.length === 1 && !PRIVATE.test(logs[0]), name);
    t.mock.restoreAll();
  }
});

test('Turnstile en local: vale localhost solo si la solicitud también es localhost', async (t) => {
  const local = () => reply({ success: true, action: 'agenda', hostname: 'localhost' });
  const { call } = setup(t, { turnstile: local });
  const url = 'http://localhost:8787/api/agenda/reservar';
  assert.equal((await call({}, { url })).status, 200);
});

test('Turnstile: un dominio fuera de la lista no pasa aunque coincida', async (t) => {
  const turnstile = () => reply({ success: true, action: 'agenda', hostname: 'otro.example' });
  const { call, calls } = setup(t, { turnstile });
  const { status } = await call({}, { url: 'https://otro.example/api/agenda/reservar' });
  assert.equal(status, 403);
  assert.equal(calls.turnstile, 0);
});

test('horario recién tomado: freebusy lo detecta y no se crea', async (t) => {
  for (const idioma of ['es', 'en']) {
    const busy = [{ start: '2026-12-30T11:00:00Z', end: '2026-12-30T11:15:00Z' }];
    const { call, calls, deleted } = setup(t, { busy });
    const { status, body } = await call({ idioma });
    assert.deepEqual([status, body.estado], [409, 'ocupado']);
    assert.equal(deleted.length, 1);
    noneCreated(calls, 'ocupado');
    t.mock.restoreAll();
  }
});

test('tope: 4 reservas creadas hoy (hora de Chile) cierran el día', async (t) => {
  const { call, seed, calls } = setup(t);
  for (const id of ['a', 'b', 'c', 'd']) seed(id);
  for (const idioma of ['es', 'en']) {
    const { status, body } = await call({ idioma });
    assert.deepEqual([status, body.estado], [429, 'tope']);
  }
  noneCreated(calls, 'tope');
});

test('tope: no cuentan las de ayer ni las borradas', async (t) => {
  const { call, seed } = setup(t);
  // 02:00 UTC del 28 todavía es 27 en Chile.
  for (const id of ['a', 'b']) seed(id, { created: '2026-12-28T02:00:00Z' });
  for (const id of ['c', 'd', 'e']) seed(id);
  seed('borrada', { status: 'cancelled' });
  assert.equal((await call()).status, 200);
});

test('tope y correo: se recorren todas las páginas de la lista', async (t) => {
  const item = { status: 'confirmed', created: new Date(NOW).toISOString(), attendees: [] };
  const list = (url: URL) => {
    assert.equal(url.searchParams.get('privateExtendedProperty'), 'agenda=reserva');
    assert.equal(url.searchParams.get('singleEvents'), 'true');
    assert.equal(url.searchParams.get('timeMin'), new Date(NOW).toISOString());
    const page = url.searchParams.get('pageToken');
    const items = page === 'dos' ? [item, item, item, item] : [];
    return reply({ kind: 'calendar#events', items, ...(!page && { nextPageToken: 'dos' }) });
  };
  const { call, calls } = setup(t, { list });
  assert.equal((await call()).body.estado, 'tope');
  assert.equal(calls.list, 2);
});

test('una lista dudosa nunca se toma como «sin reservas»', async (t) => {
  const cases: [string, () => Response][] = [
    ['403', () => reply({ error: { errors: [{ reason: 'forbidden' }] } }, 403)],
    ['ilegible', () => new Response('no es json')],
    ['sin fecha de creación', () => reply({ items: [{ status: 'confirmed' }] })],
    ['páginas sin fin', () => reply({ items: [], nextPageToken: 'otra' })],
  ];
  for (const [name, list] of cases) {
    const { call, calls, logs } = setup(t, { list });
    const { status, body } = await call();
    assert.deepEqual([status, body.estado], [503, 'no_disponible'], name);
    noneCreated(calls, name);
    assert.ok(!PRIVATE.test(logs.join(' ')), name);
    t.mock.restoreAll();
  }
});

test('una sola reserva futura por correo, sin distinguir mayúsculas', async (t) => {
  const { call, seed, calendar, calls } = setup(t);
  seed('previa', { attendees: [{ email: 'Ana@Example.com' }], created: '2026-12-01T10:00:00Z' });
  for (const idioma of ['es', 'en']) {
    const { status, body } = await call({ idioma });
    assert.deepEqual([status, body.estado], [409, 'duplicada']);
  }
  noneCreated(calls, 'duplicada');

  // Felipe borra el evento: el correo queda libre.
  calendar.set('previa', { ...calendar.get('previa'), status: 'cancelled' });
  assert.equal((await call()).status, 200);
});

test('dos solicitudes simultáneas al mismo horario: una sola reserva y una invitación', async (t) => {
  const { call, calendar, mails } = setup(t);
  const results = await Promise.all([call(), call({ correo: 'otra@example.com' })]);
  assert.deepEqual(results.map((result) => result.status).sort(), [200, 409]);
  assert.equal(results.find((result) => result.status === 409)?.body.estado, 'ocupado');
  assert.equal(calendar.size, 1);
  assert.equal(mails.length, 1);
});

test('el id de una reserva borrada o movida no bloquea el horario', async (t) => {
  for (const over of [{ status: 'cancelled' }, { start: { dateTime: '2027-01-04T12:00:00Z' } }]) {
    const { call, seed, inserted } = setup(t);
    seed(`${ID}0`, { start: { dateTime: SLOT }, ...over });
    assert.equal((await call()).status, 200);
    assert.deepEqual(
      inserted.map(({ event }) => event.id),
      [`${ID}0`, `${ID}1`],
    );
    t.mock.restoreAll();
  }
});

test('si se agotan los ids del horario, se informa ocupado', async (t) => {
  const { call, seed, calls } = setup(t);
  for (let n = 0; n < 5; n++) seed(`${ID}${n}`, { status: 'cancelled' });
  assert.equal((await call()).body.estado, 'ocupado');
  assert.equal(calls.insert, 5);
  assert.equal(calls.mail, 0);
});

test('respuesta perdida pero evento creado: éxito, sin crear dos veces', async (t) => {
  const answers: [string, () => Response][] = [
    ['corte', networkError],
    ['500', () => new Response('', { status: 500 })],
    ['cuerpo ilegible', () => new Response('<html>')],
  ];
  for (const [name, answer] of answers) {
    const insert = (save: () => Json) => {
      save();
      return answer();
    };
    const { call, calls, mails } = setup(t, { insert });
    const { status, body } = await call();
    assert.deepEqual([status, body.reunion?.meet], [200, MEET], name);
    assert.equal(calls.insert, 1, name);
    assert.equal(mails[0].subject, '[Agenda] Capacitación — Ana Pérez', name);
    t.mock.restoreAll();
  }
});

test('no se sabe si se creó: «incierto», sin reintento y con aviso REVISAR', async (t) => {
  for (const idioma of ['es', 'en']) {
    for (const insert of [networkError, () => new Response('', { status: 503 })]) {
      const { call, calls, mails, logs, deleted } = setup(t, { insert });
      const { status, body } = await call({ idioma });
      assert.deepEqual([status, body.ok, body.estado], [502, false, 'incierto']);
      assert.equal(calls.insert, 1);
      assert.match(mails[0].subject, /^\[Agenda\]\[REVISAR\]/);
      assert.ok(mails[0].text.includes('+56912345678'));
      assert.equal(deleted.length, 1);
      assert.ok(!PRIVATE.test(logs.join(' ')));
      t.mock.restoreAll();
    }
  }
});

test('un rechazo claro de Google no se reintenta ni avisa', async (t) => {
  for (const code of [400, 403, 429]) {
    const insert = () => reply({ error: { errors: [{ reason: 'invalid' }] } }, code);
    const { call, calls, logs } = setup(t, { insert });
    const { status, body } = await call();
    assert.deepEqual([status, body.estado], [503, 'no_disponible']);
    assert.deepEqual([calls.insert, calls.mail, calls.get], [1, 0, 0]);
    assert.deepEqual(logs, [`[agenda] insert status=${code} invalid`]);
    t.mock.restoreAll();
  }
});

/** Responde después de `ms`, salvo que antes se cumpla el plazo, como haría fetch. */
const after = <T>(ms: number, value: T, signal: AbortSignal) =>
  new Promise<T>((resolve, reject) => {
    const timer = setTimeout(() => resolve(value), ms);
    signal.addEventListener('abort', () => {
      clearTimeout(timer);
      reject(signal.reason);
    });
  });

/** Un correo que no contesta hasta que la prueba lo suelta. */
function held() {
  let release = () => {};
  const response = new Promise<Response>((resolve) => {
    release = () => resolve(reply({ success: true }));
  });
  return { mail: () => response, release: () => release() };
}

test('la persona recibe su respuesta sin esperar el correo', async (t) => {
  const { mail, release } = held();
  const timeouts = t.mock.method(AbortSignal, 'timeout');
  const { call, calls, logs, pending, settled } = setup(t, { mail });

  assert.equal((await call()).status, 200);
  assert.deepEqual([calls.mail, pending.length, logs.length], [1, 1, 0]);
  assert.equal(timeouts.mock.calls.at(-1)?.arguments[0], 20_000, 'plazo del correo');

  release();
  await settled();
  assert.match(logs[0], /^\[agenda\] correo_enviado ms=\d+$/);
});

test('respuesta lenta: un solo intento y queda como «no confirmado»', async (t) => {
  const cases: [string, (signal: AbortSignal) => Promise<Response>, RegExp][] = [
    [
      'sin respuesta',
      (signal) => after(500, reply({ success: true }), signal),
      /^\[agenda\] correo_no_confirmado motivo=plazo ms=\d+$/,
    ],
    [
      'estado 200 a tiempo y cuerpo lento',
      async (signal) => {
        const json = () => after(500, { success: true }, signal);
        return { ok: true, status: 200, json } as Response;
      },
      /^\[agenda\] correo_no_confirmado motivo=plazo status=200 ms=\d+$/,
    ],
  ];
  for (const [name, mail, line] of cases) {
    const { call, calls, logs, settled } = setup(t, { mail }, {}, 20);
    assert.equal((await call()).status, 200, name);
    await settled();
    assert.equal(calls.mail, 1, name);
    assert.equal(logs.length, 1, name);
    assert.match(logs[0], line, name);
    t.mock.restoreAll();
  }
});

test('el registro separa «rechazado» de «no confirmado», sin datos personales', async (t) => {
  const refusal = { success: false, errors: [{ code: 10203, message: 'ana@example.com' }] };
  const cases: [string, () => Response, string][] = [
    ['403', () => reply(refusal, 403), 'rechazado status=403 codigo=10203'],
    ['200 con error', () => reply(refusal), 'rechazado status=200 codigo=10203'],
    ['500 con error', () => reply(refusal, 500), 'rechazado status=500 codigo=10203'],
    [
      '400 ilegible',
      () => new Response('<html>', { status: 400 }),
      'rechazado status=400 codigo=-',
    ],
    ['sin conexión', networkError, 'no_confirmado motivo=red'],
    [
      '502',
      () => new Response('<html>', { status: 502 }),
      'no_confirmado motivo=respuesta status=502',
    ],
    ['200 ilegible', () => new Response('<html>'), 'no_confirmado motivo=respuesta status=200'],
  ];
  for (const [name, mail, expected] of cases) {
    const { call, calls, logs, settled } = setup(t, { mail });
    assert.equal((await call()).status, 200, name);
    await settled();
    assert.equal(calls.mail, 1, name);
    assert.equal(logs.length, 1, name);
    assert.equal(logs[0].replace(/ ms=\d+$/, ''), `[agenda] correo_${expected}`, name);
    assert.ok(!PRIVATE.test(logs[0]), name);
    t.mock.restoreAll();
  }
});

test('el aviso REVISAR también va en segundo plano y con un solo intento', async (t) => {
  const { mail, release } = held();
  const { call, calls, mails, pending, settled } = setup(t, { insert: networkError, mail });

  assert.equal((await call()).body.estado, 'incierto');
  assert.deepEqual([calls.mail, pending.length], [1, 1]);
  assert.match(mails[0].subject, /^\[Agenda\]\[REVISAR\]/);

  release();
  await settled();
  assert.equal(calls.mail, 1);
});

test('Meet que tarda: se consulta una vez más', async (t) => {
  const { call, calls } = setup(t, { meet: 'tarda' });
  assert.equal((await call()).body.reunion?.meet, MEET);
  assert.equal(calls.get, 1);
});

test('Meet pendiente o fallido: éxito sin enlace y con aviso', async (t) => {
  for (const [meet, subject] of [
    ['pendiente', '[Agenda] '],
    ['fallo', '[Agenda][SIN ENLACE DE MEET] '],
  ] as const) {
    const notices: string[] = [];
    for (const idioma of ['es', 'en']) {
      const { call, mails } = setup(t, { meet });
      const { status, body } = await call({ idioma });
      assert.deepEqual([status, body.reunion?.meet], [200, null], meet);
      notices.push(body.reunion?.aviso as string);
      assert.ok(mails[0].subject.startsWith(subject), mails[0].subject);
      t.mock.restoreAll();
    }
    assert.ok(notices[0] && notices[0] !== notices[1], meet);
  }
});

test('el Worker atiende la ruta de reserva', async () => {
  const env = { ASSETS: { fetch: async () => new Response('asset') } };
  const ctx = { waitUntil: () => {} };
  const request = new Request(URL_PROD, { method: 'POST' });
  const response = await worker.fetch(request, env, ctx);
  assert.equal(((await response.json()) as { estado: string }).estado, 'apagada');
});

test('los nombres de categoría son los del menú y, «General», el de Contacto', () => {
  for (const lang of ['es', 'en'] as const) {
    assert.equal(CATEGORY_NAMES.desarrollo[lang], ui[lang].nav.servicesDevelopment);
    assert.equal(CATEGORY_NAMES.ia[lang], ui[lang].nav.servicesAiConsulting);
    assert.equal(CATEGORY_NAMES.capacitacion[lang], ui[lang].nav.servicesTraining);
    assert.equal(CATEGORY_NAMES.general[lang], contactPage.agenda.category[lang]);
  }
});

test('validación compartida: teléfono, limpieza y nota opcional', () => {
  assert.equal(normalizePhone('+56 (9) 1234.5678'), '+56912345678');
  assert.equal(normalizePhone('+12345678'), '+12345678');
  assert.equal(normalizePhone('+123456789012345'), '+123456789012345');
  for (const bad of [
    '+1234567',
    '+1234567890123456',
    '+0123456789',
    '56912345678',
    '++56912345678',
  ]) {
    assert.equal(normalizePhone(bad), null, bad);
  }
  assert.equal(cleanText(' Ana\r\nPérez\u0000 '), 'Ana Pérez');
  assert.equal(cleanText('uno\r\ndos\u0007', true), 'uno\ndos');

  const result = validateBooking({ ...BODY, nota: undefined, idioma: 'fr' });
  assert.ok(result.ok);
  assert.deepEqual([result.data.nota, result.data.idioma], ['', 'es']);
});

test('cada campo justo en su tope se acepta', async (t) => {
  const { call } = setup(t);
  const { status } = await call({
    nombre: 'a'.repeat(120),
    telefono: `+56${' '.repeat(18)}912345678`,
    correo: `${'a'.repeat(249)}@x.cl`,
    empresa: 'a'.repeat(150),
    asunto: 'a'.repeat(100),
    nota: 'a'.repeat(1000),
    turnstileToken: 'a'.repeat(2048),
  });
  assert.equal(status, 200);
});

test('token de Turnstile repetido: la segunda vez no pasa', async (t) => {
  const used = new Set<unknown>();
  const turnstile = (form: FormData) => {
    assert.equal(form.get('secret'), SECRETS.TURNSTILE_SECRET_KEY);
    assert.equal(form.get('remoteip'), '203.0.113.7');
    const token = form.get('response');
    const first = !used.has(token);
    used.add(token);
    return reply(
      first
        ? { success: true, action: 'agenda', hostname: 'felipecuevas.dev' }
        : { success: false, 'error-codes': ['timeout-or-duplicate'] },
    );
  };
  const { call, calls } = setup(t, { turnstile });
  assert.equal((await call()).status, 200);
  const again = await call({ correo: 'otra@example.com', inicio: '2026-12-30T11:15:00.000Z' });
  assert.deepEqual([again.status, again.body.estado], [403, 'humano']);
  assert.equal(calls.insert, 1);
});

test('segunda reserva con el mismo correo, en otro horario: no se crea', async (t) => {
  const { call, calls } = setup(t);
  assert.equal((await call()).status, 200);
  const again = await call({ correo: 'ANA@example.com', inicio: '2027-01-01T11:00:00.000Z' });
  assert.deepEqual([again.status, again.body.estado], [409, 'duplicada']);
  assert.equal(calls.insert, 1);
});

test('tope: la quinta reserva del día se rechaza, contando las hechas por el Worker', async (t) => {
  const { call, calls, mails } = setup(t);
  const book = (n: number) =>
    call({
      correo: `persona${n}@example.com`,
      inicio: new Date(Date.parse(SLOT) + n * 900_000).toISOString(),
    });
  for (let n = 0; n < 4; n++) assert.equal((await book(n)).status, 200, `reserva ${n + 1}`);
  const fifth = await book(4);
  assert.deepEqual([fifth.status, fifth.body.estado], [429, 'tope']);
  assert.deepEqual([calls.insert, mails.length], [4, 4]);
});

test('HTML y saltos de línea en los campos: el correo va en texto plano', async (t) => {
  const { call, mails } = setup(t);
  const { status } = await call({
    nombre: '<img src=x onerror=alert(1)>\r\nBcc: otro@example.com',
    asunto: '<a href="https://sitio-falso.com">entra</a>',
    nota: '<script>alert(1)</script>',
  });
  assert.equal(status, 200);
  const [mail] = mails;
  assert.deepEqual(Object.keys(mail), ['from', 'to', 'reply_to', 'subject', 'text']);
  assert.equal(mail.to, SECRETS.CONTACTO_DESTINO);
  assert.ok(!/[\r\n]/.test(mail.subject), 'el asunto es de una sola línea');
  assert.ok(mail.text.includes('<script>alert(1)</script>'), 'se ve tal cual, como texto');
});

test('ráfaga de un visitante: al sexto intento 429, aunque los anteriores fallen', async (t) => {
  let count = 0;
  const { call, calls } = setup(
    t,
    { turnstile: () => reply({ success: false }) },
    { AGENDA_BOOKING_RATE_LIMITER: { limit: async () => ({ success: ++count <= 5 }) } },
  );
  const states: unknown[] = [];
  for (let n = 0; n < 6; n++) states.push((await call()).body.estado);
  assert.deepEqual(states, ['humano', 'humano', 'humano', 'humano', 'humano', 'limite']);
  assert.equal(calls.turnstile, 5);
  noneCreated(calls, 'ráfaga');
});

test('límite de la reserva caído o con respuesta rara: no disponible', async (t) => {
  const limits = [
    async () => {
      throw new Error('caído');
    },
    async () => ({}) as { success: boolean },
  ];
  for (const limit of limits) {
    const { call, calls } = setup(t, {}, { AGENDA_BOOKING_RATE_LIMITER: { limit } });
    const { status, body } = await call();
    assert.deepEqual([status, body.estado], [503, 'no_disponible']);
    assert.equal(calls.turnstile, 0);
    noneCreated(calls, 'límite caído');
    t.mock.restoreAll();
  }
});
