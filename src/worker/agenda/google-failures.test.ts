/*
 * Fallas de Google y de Turnstile (E240-I06): acceso revocado o vencido, error de red y respuesta
 * lenta, en cada llamada de la disponibilidad y de la reserva. Todo simulado. En cada caso la
 * persona recibe un texto fijo en su idioma, sin detalles internos, y nada se crea dos veces.
 */
import assert from 'node:assert/strict';
import test, { type TestContext } from 'node:test';
import { PRIVACY_POLICY_VERSION } from '../../data/privacy-policy.ts';
import { handleAvailability, type BusyCache } from './availability.ts';
import { handleBooking, type BookingEnv } from './booking.ts';

/** Lunes 28-12-2026, mediodía en Chile; el primer horario reservable es el miércoles 30. */
const NOW = Date.parse('2026-12-28T15:00:00Z');
const BASE = 'https://felipecuevas.dev/api/agenda';
const ENV = {
  AGENDA_ENABLED: 'true',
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
  telefono: '+56912345678',
  correo: 'ana@example.com',
  empresa: 'Acme Limitada',
  categoria: 'ia',
  asunto: 'Consulta',
  inicio: '2026-12-30T11:00:00.000Z',
  consentimiento: true,
  versionPolitica: PRIVACY_POLICY_VERSION,
  turnstileToken: 'token-de-prueba',
};
/** Nada de esto puede llegar a la respuesta. */
const INTERNAL = /invalid_|authError|forbidden|status|googleapis|oauth|de-prueba|fetch|Error\b/i;
/** Ni esto a un registro. */
const PRIVATE = /ana@|Ana Pérez|Acme|912345678|de-prueba/i;
const EMAIL = 'contacto@felipecuevas.dev';

type Step = 'turnstile' | 'token' | 'lista' | 'freebusy' | 'insert' | 'evento';
type Fault = (signal: AbortSignal) => Response | Promise<Response>;

const reply = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status });
const http =
  (status: number, body: unknown = { error: {} }): Fault =>
  () =>
    reply(body, status);
const network: Fault = () => {
  throw new TypeError('fetch failed');
};
/** No contesta hasta que se cumple el plazo. Sin plazo, contestaría y la prueba fallaría. */
const slow: Fault = (signal) =>
  new Promise((resolve, reject) => {
    const timer = setTimeout(() => resolve(reply({})), 1000);
    signal.addEventListener('abort', () => {
      clearTimeout(timer);
      reject(signal.reason);
    });
  });

const HEALTHY: Record<Step, () => Response> = {
  turnstile: () => reply({ success: true, action: 'agenda', hostname: 'felipecuevas.dev' }),
  token: () => reply({ access_token: 'acceso-de-prueba' }),
  lista: () => reply({ kind: 'calendar#events', items: [] }),
  freebusy: () => reply({ calendars: { primary: { busy: [] } } }),
  insert: () => reply({ id: 'evento', hangoutLink: 'https://meet.google.com/abc-defg-hij' }),
  evento: () => reply({ error: {} }, 404),
};

function stepOf(url: string, method: string | undefined): Step | 'correo' {
  if (url.includes('siteverify')) return 'turnstile';
  if (url.includes('oauth2')) return 'token';
  if (url.includes('freeBusy')) return 'freebusy';
  if (url.includes('email/sending')) return 'correo';
  if (method === 'POST') return 'insert';
  return new URL(url).pathname.endsWith('/events') ? 'lista' : 'evento';
}

function setup(t: TestContext, faults: Partial<Record<Step, Fault>>) {
  const calls = { turnstile: 0, token: 0, lista: 0, freebusy: 0, insert: 0, evento: 0, correo: 0 };
  const subjects: string[] = [];
  const logs: string[] = [];
  /** Plazos pedidos, en ms. Se acortan a 15 ms para no esperar los reales. */
  const deadlines: number[] = [];
  t.mock.method(console, 'error', (line: string) => logs.push(line));
  t.mock.method(console, 'log', (line: string) => logs.push(line));
  const timeout = AbortSignal.timeout.bind(AbortSignal);
  t.mock.method(AbortSignal, 'timeout', (ms: number) => {
    deadlines.push(ms);
    return timeout(15);
  });
  t.mock.method(globalThis, 'fetch', async (url: string, init: RequestInit = {}) => {
    const step = stepOf(url, init.method);
    calls[step]++;
    if (step === 'correo') {
      subjects.push((JSON.parse(init.body as string) as { subject: string }).subject);
      return reply({ success: true });
    }
    const fault = faults[step];
    return fault ? fault(init.signal as AbortSignal) : HEALTHY[step]();
  });

  const stored: string[] = [];
  const cache: BusyCache = {
    match: async () => undefined,
    put: async (request) => void stored.push(request.url),
    delete: async () => true,
  };
  const limiter = { limit: async () => ({ success: true }) };
  const env: BookingEnv = {
    ...ENV,
    AGENDA_RATE_LIMITER: limiter,
    AGENDA_BOOKING_RATE_LIMITER: limiter,
  };
  const pending: Promise<unknown>[] = [];
  const ctx = { waitUntil: (promise: Promise<unknown>) => void pending.push(promise) };

  const read = async (response: Response) => {
    await Promise.all(pending);
    const text = await response.text();
    return { status: response.status, text, body: JSON.parse(text) as Record<string, string> };
  };
  const book = async (idioma: string) => {
    const request = new Request(`${BASE}/reservar`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...BODY, idioma }),
    });
    return read(await handleBooking(request, env, ctx, { now: NOW, cache }));
  };
  const availability = async (idioma: string) => {
    const request = new Request(`${BASE}/disponibilidad?categoria=ia&idioma=${idioma}`);
    return read(await handleAvailability(request, env, ctx, { now: NOW, cache }));
  };

  return { book, availability, calls, subjects, logs, deadlines, stored };
}

/** Respuesta de error: solo tres claves, con el texto fijo y sin nada interno. */
function assertSafe(result: { body: Record<string, string> }, name: string) {
  assert.deepEqual(Object.keys(result.body), ['ok', 'estado', 'error'], name);
  assert.ok(!INTERNAL.test(result.body.error), `${name}: ${result.body.error}`);
}

const REVOKED = http(400, { error: 'invalid_grant', error_description: 'Token has been revoked' });
const BAD_CLIENT = http(401, { error: 'invalid_client' });
const EXPIRED = http(401, { error: { errors: [{ reason: 'authError' }] } });

/** [nombre, fallas, llamadas esperadas al paso que falla] */
const GOOGLE_DOWN: [string, Partial<Record<Step, Fault>>, number][] = [
  ['token revocado o vencido', { token: REVOKED }, 1],
  ['cliente de Google rechazado', { token: BAD_CLIENT }, 1],
  ['token: sin red', { token: network }, 2],
  ['token: lento', { token: slow }, 2],
  ['lista: acceso vencido', { lista: EXPIRED }, 1],
  ['lista: sin red', { lista: network }, 2],
  ['lista: lenta', { lista: slow }, 2],
  ['freebusy: error 500', { freebusy: http(500) }, 1],
  ['freebusy: sin red', { freebusy: network }, 2],
  ['freebusy: lento', { freebusy: slow }, 2],
];

test('reserva con Google caído: no disponible, con el correo y sin crear nada', async (t) => {
  for (const [name, faults, attempts] of GOOGLE_DOWN) {
    for (const idioma of ['es', 'en']) {
      const { book, calls, logs } = setup(t, faults);
      const result = await book(idioma);
      assert.deepEqual([result.status, result.body.estado], [503, 'no_disponible'], name);
      assertSafe(result, name);
      assert.ok(result.body.error.includes(EMAIL), name);
      assert.equal(calls[Object.keys(faults)[0] as Step], attempts, name);
      assert.deepEqual([calls.insert, calls.correo], [0, 0], name);
      assert.ok(logs.length === 1 && !PRIVATE.test(logs[0]), `${name}: ${logs}`);
      t.mock.restoreAll();
    }
  }
});

test('disponibilidad con Google caído o lento: no disponible, con el correo y sin caché', async (t) => {
  const cases = GOOGLE_DOWN.filter(([, faults]) => faults.token ?? faults.freebusy);
  for (const [name, faults] of cases) {
    for (const idioma of ['es', 'en']) {
      const { availability, stored, logs, deadlines } = setup(t, faults);
      const result = await availability(idioma);
      assert.deepEqual([result.status, result.body.estado], [503, 'no_disponible'], name);
      assertSafe(result, name);
      assert.ok(result.body.error.includes(EMAIL), name);
      assert.equal(stored.length, 0, name);
      assert.ok(!PRIVATE.test(logs.join(' ')), name);
      assert.ok(
        deadlines.every((ms) => ms === 5000),
        `${name}: plazo de 5 s por llamada`,
      );
      t.mock.restoreAll();
    }
  }
});

test('creación lenta o sin poder confirmarla: «incierto», un solo intento y aviso', async (t) => {
  const cases: [string, Partial<Record<Step, Fault>>][] = [
    ['creación lenta', { insert: slow }],
    ['creación cortada y consulta sin red', { insert: network, evento: network }],
    ['creación cortada y consulta lenta', { insert: network, evento: slow }],
  ];
  for (const [name, faults] of cases) {
    const { book, calls, subjects } = setup(t, faults);
    const result = await book('es');
    assert.deepEqual([result.status, result.body.estado], [502, 'incierto'], name);
    assertSafe(result, name);
    assert.ok(result.body.error.includes(EMAIL), name);
    assert.equal(calls.insert, 1, name);
    assert.equal(calls.correo, 1, name);
    assert.match(subjects[0], /^\[Agenda\]\[REVISAR\]/, name);
    t.mock.restoreAll();
  }
});

test('id repetido y consulta caída: no disponible, sin probar otro id a ciegas', async (t) => {
  for (const evento of [network, slow]) {
    const { book, calls } = setup(t, { insert: http(409), evento });
    const result = await book('es');
    assert.deepEqual([result.status, result.body.estado], [503, 'no_disponible']);
    assertSafe(result, 'id repetido');
    assert.deepEqual([calls.insert, calls.correo], [1, 0]);
    t.mock.restoreAll();
  }
});

test('Meet pendiente y consulta caída: la reserva sigue siendo un éxito', async (t) => {
  for (const evento of [network, slow]) {
    const { book, calls, logs } = setup(t, { insert: http(200, { id: 'evento' }), evento });
    const result = await book('es');
    assert.equal(result.status, 200);
    assert.ok(!INTERNAL.test(result.text));
    assert.deepEqual([calls.insert, calls.correo], [1, 1]);
    assert.ok(logs.includes('[agenda] meet_sin_confirmar'), logs.join(' '));
    t.mock.restoreAll();
  }
});

test('Turnstile lento: se rechaza sin llamar a Google', async (t) => {
  const { book, calls, deadlines } = setup(t, { turnstile: slow });
  const result = await book('es');
  assert.deepEqual([result.status, result.body.estado], [403, 'humano']);
  assertSafe(result, 'turnstile lento');
  assert.deepEqual(deadlines, [5000]);
  assert.equal(calls.token, 0);
});
