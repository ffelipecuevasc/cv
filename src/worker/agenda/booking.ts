/*
 * POST /api/agenda/reservar (E240-I03; ADR-035, ADR-139 y ADR-140).
 * - Contrato (JSON): `nombre`, `telefono`, `correo`, `empresa`, `categoria`, `asunto`, `nota`
 *   (opcional), `inicio` (UTC), `consentimiento`, `versionPolitica`, `idioma` y `turnstileToken`.
 *   Responde `{ ok: true, reunion }` o `{ ok: false, estado, error }`, con `error` en el idioma del
 *   formulario.
 * - Orden de controles (ADR-140): interruptor; método, Origin y Content-Type; tamaño y JSON; campos;
 *   consentimiento y versión; secretos; límite por visitante; reglas de horario; Turnstile; tope del
 *   día y reserva vigente del mismo correo; freebusy sin caché; crear el evento.
 * - El correo a Felipe va en segundo plano (ctx.waitUntil), con un solo intento (ADR-153).
 * - Sin base de datos: el tope y «una reserva por correo» se cuentan en el calendario, y el id del
 *   evento sale del horario. Con solicitudes simultáneas ninguno de los tres es absoluto.
 * - Registros: solo códigos, nunca datos personales, tokens ni respuestas completas.
 * - Secretos (los configura Felipe; sin valores en el repositorio): AGENDA_ENABLED, los cuatro
 *   GOOGLE_*, TURNSTILE_SECRET_KEY, CF_ACCOUNT_ID, CF_EMAIL_TOKEN y CONTACTO_DESTINO. Binding
 *   AGENDA_BOOKING_RATE_LIMITER en wrangler.jsonc.
 */
import { json, postEmail, type MailEnv } from '../contact.ts';
import {
  busyCacheKey,
  visitorKey,
  type AvailabilityEnv,
  type BusyCache,
  type RateLimiter,
  type WorkerContext,
} from './availability.ts';
import {
  REQUEST_KEY,
  RESERVATION_MARKER,
  buildEvent,
  buildNotice,
  eventId,
  type NoticeFlag,
} from './event.ts';
import {
  GOOGLE_SECRETS,
  GoogleError,
  accessToken,
  getEvent,
  insertEvent,
  listReservations,
  queryBusy,
  type CalendarEvent,
  type GoogleEnv,
} from './google.ts';
import { MEETING_MINUTES, TIME_ZONE, chileDate, isBookableStart, overlaps } from './rules.ts';
import { validateBooking, type BookingData, type BookingError } from './validation.ts';

export interface BookingEnv extends AvailabilityEnv, MailEnv {
  TURNSTILE_SECRET_KEY?: string;
  AGENDA_BOOKING_RATE_LIMITER?: RateLimiter;
}

type Config = BookingEnv &
  Required<GoogleEnv> &
  Required<MailEnv> & { TURNSTILE_SECRET_KEY: string };

const REQUIRED = [
  ...GOOGLE_SECRETS,
  'TURNSTILE_SECRET_KEY',
  'CF_ACCOUNT_ID',
  'CF_EMAIL_TOKEN',
  'CONTACTO_DESTINO',
] as const;

const SITEVERIFY = 'https://challenges.cloudflare.com/turnstile/v0/siteverify';
const TURNSTILE_ACTION = 'agenda';
/**
 * Dominios en los que vale un token. Además tiene que ser el mismo de la solicitud: en producción el
 * Worker solo se publica en felipecuevas.dev, así que un token de localhost no sirve allá.
 */
const TURNSTILE_HOSTNAMES: readonly string[] = ['felipecuevas.dev', 'localhost'];
const MAX_BODY_BYTES = 16_384;
/** Reservas nuevas por día de creación (hora de Chile). */
const DAILY_CAP = 4;
/** Ids que se prueban por horario: solo se gastan si Felipe borró o movió reservas de ese horario. */
const ID_ATTEMPTS = 5;
const TIMEOUT_MS = 5000;
/** Plazo del correo: deja registrar el resultado antes de que waitUntil cancele, a los 30 s. */
const EMAIL_TIMEOUT_MS = 20_000;
/** Ventana del límite declarado en wrangler.jsonc. */
const LIMIT_PERIOD_SECONDS = 60;
const MEETING = MEETING_MINUTES * 60_000;

type Lang = 'es' | 'en';
type State =
  | BookingError
  | 'apagada'
  | 'metodo'
  | 'origen'
  | 'limite'
  | 'duplicada'
  | 'tope'
  | 'ocupado'
  | 'no_disponible'
  | 'incierto';

const MESSAGES = {
  es: {
    apagada: 'La agenda no está habilitada. Escríbeme a contacto@felipecuevas.dev.',
    metodo: 'Método no permitido.',
    origen: 'Origen no permitido.',
    formato: 'La solicitud no tiene un formato válido.',
    faltan: 'Faltan campos obligatorios.',
    largo: 'Uno de los campos excede el largo permitido.',
    correo: 'La dirección de correo no es válida.',
    telefono: 'Escribe el teléfono con «+» y el código de país, por ejemplo +56 9 1234 5678.',
    categoria: 'La categoría no es válida.',
    horario: 'Ese horario no está disponible para reservar. Elige otro.',
    consentimiento: 'Para agendar debes aceptar la política de privacidad.',
    politica: 'La política de privacidad cambió. Recarga la página y vuelve a aceptarla.',
    humano: 'No pudimos verificar que el envío proviene de una persona. Vuelve a intentarlo.',
    limite: 'Hiciste demasiados intentos seguidos. Espera un minuto y vuelve a intentarlo.',
    duplicada:
      'No puedo crear otra reserva con este correo. Si ya tienes una reunión agendada, revisa tu invitación o escríbeme a contacto@felipecuevas.dev.',
    tope: 'Hoy ya no quedan reservas disponibles. Vuelve mañana o escríbeme a contacto@felipecuevas.dev.',
    ocupado: 'Ese horario se acaba de ocupar. Elige otro.',
    no_disponible:
      'No puedo agendar en este momento. Inténtalo más tarde o escríbeme a contacto@felipecuevas.dev.',
    incierto:
      'No pude confirmar tu reserva. Antes de intentar de nuevo, revisa tu correo: si te llegó la invitación, quedó agendada. Si no, escríbeme a contacto@felipecuevas.dev.',
    meetPendiente: 'El enlace de Google Meet te llegará con la invitación.',
    meetFallo: 'La reunión quedó agendada. Te enviaré el enlace de Google Meet por correo.',
  },
  en: {
    apagada: 'Scheduling is not enabled. Email me at contacto@felipecuevas.dev.',
    metodo: 'Method not allowed.',
    origen: 'Origin not allowed.',
    formato: 'The request is not in a valid format.',
    faltan: 'Some required fields are missing.',
    largo: 'One of the fields is longer than allowed.',
    correo: 'The email address is not valid.',
    telefono: 'Enter the phone number with “+” and the country code, for example +1 415 555 0100.',
    categoria: 'The category is not valid.',
    horario: 'That time cannot be booked. Choose another one.',
    consentimiento: 'You must accept the privacy policy to book a meeting.',
    politica: 'The privacy policy has changed. Reload the page and accept it again.',
    humano: 'We could not verify that the request comes from a person. Please try again.',
    limite: 'Too many attempts in a row. Wait a minute and try again.',
    duplicada:
      'I cannot create another booking with this email address. If you already have a meeting booked, check your invitation or email me at contacto@felipecuevas.dev.',
    tope: 'There are no more bookings available today. Come back tomorrow or email me at contacto@felipecuevas.dev.',
    ocupado: 'That time has just been taken. Choose another one.',
    no_disponible:
      'I cannot book the meeting right now. Try again later or email me at contacto@felipecuevas.dev.',
    incierto:
      'I could not confirm your booking. Before trying again, check your email: if you received the invitation, the meeting is booked. If not, email me at contacto@felipecuevas.dev.',
    meetPendiente: 'The Google Meet link will arrive with the invitation.',
    meetFallo: 'Your meeting is booked. I will email you the Google Meet link.',
  },
} as const satisfies Record<Lang, Record<State | 'meetPendiente' | 'meetFallo', string>>;

const fail = (lang: Lang, estado: State, status: number, headers?: Record<string, string>) =>
  json({ ok: false, estado, error: MESSAGES[lang][estado] }, status, headers);

/** Registro sin datos personales: solo códigos. */
const log = (detail: string) => console.error(`[agenda] ${detail}`);

/** Devuelve la respuesta de rechazo, o null si la solicitud puede seguir. */
async function applyLimit(request: Request, env: BookingEnv, lang: Lang) {
  try {
    if (!env.AGENDA_BOOKING_RATE_LIMITER) throw new Error('sin binding');
    const ip = visitorKey(request.headers.get('CF-Connecting-IP'));
    const { success } = await env.AGENDA_BOOKING_RATE_LIMITER.limit({ key: `reservar:${ip}` });
    if (success === true) return null;
    if (success === false) {
      return fail(lang, 'limite', 429, { 'Retry-After': String(LIMIT_PERIOD_SECONDS) });
    }
    throw new Error('respuesta inesperada');
  } catch {
    // Sin límite no se atiende (ADR-140).
    log('limite_no_disponible');
    return fail(lang, 'no_disponible', 503);
  }
}

/** Siteverify: exige éxito, la acción `agenda` y el dominio de la solicitud. Sin excepciones. */
async function passesTurnstile(request: Request, token: string, secret: string): Promise<boolean> {
  const { hostname } = new URL(request.url);
  if (!TURNSTILE_HOSTNAMES.includes(hostname)) {
    log('turnstile_dominio_no_permitido');
    return false;
  }
  const body = new FormData();
  body.append('secret', secret);
  body.append('response', token);
  const ip = request.headers.get('CF-Connecting-IP');
  if (ip) body.append('remoteip', ip);
  try {
    const response = await fetch(SITEVERIFY, {
      method: 'POST',
      body,
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    const result = (await response.json()) as {
      success?: unknown;
      action?: unknown;
      hostname?: unknown;
      'error-codes'?: string[];
    };
    if (result.success !== true) {
      log(`turnstile_rejected ${(result['error-codes'] ?? []).join(',').slice(0, 120)}`);
    } else if (result.action !== TURNSTILE_ACTION) {
      log('turnstile_accion');
    } else if (result.hostname !== hostname) {
      log('turnstile_dominio');
    } else {
      return true;
    }
  } catch {
    log('turnstile_unreachable');
  }
  return false;
}

interface Booking {
  request: Request;
  env: Config;
  data: BookingData;
  token: string;
  now: number;
  ctx: WorkerContext;
  emailTimeoutMs: number;
  cache?: BusyCache;
}

/** Borra los ocupados guardados. Solo alcanza a la ubicación de Cloudflare que atiende. */
async function clearCache({ request, cache }: Booking) {
  try {
    const store = cache ?? (caches as unknown as { default: BusyCache }).default;
    await store.delete(busyCacheKey(request));
  } catch {
    log('cache_borrado');
  }
}

/**
 * Un solo intento (ADR-153): dejar de esperar no anula un envío que la API ya recibió, así que
 * repetirlo duplica el correo. El registro separa «rechazado» (la API contestó que no) de «no
 * confirmado» (no se sabe si salió). Nunca lanza: corre en segundo plano.
 */
async function sendNotice(
  env: Config,
  message: Parameters<typeof postEmail>[1],
  timeoutMs: number,
) {
  const started = Date.now();
  const ms = () => `ms=${Date.now() - started}`;
  const signal = AbortSignal.timeout(timeoutMs);
  let response: Response;
  try {
    response = await postEmail(env, message, signal);
  } catch {
    log(`correo_no_confirmado motivo=${signal.aborted ? 'plazo' : 'red'} ${ms()}`);
    return;
  }
  const result = (await response.json().catch(() => null)) as {
    success?: unknown;
    errors?: { code?: unknown }[];
  } | null;
  const { status } = response;
  if (response.ok && result?.success === true) {
    console.log(`[agenda] correo_enviado ${ms()}`);
  } else if (result?.success === false || (status >= 400 && status < 500)) {
    // Solo el código numérico de Cloudflare: el texto del error podría citar la dirección.
    const code = result?.errors?.[0]?.code;
    const detail = typeof code === 'number' ? code : '-';
    log(`correo_rechazado status=${status} codigo=${detail} ${ms()}`);
  } else {
    const reason = signal.aborted ? 'plazo' : 'respuesta';
    log(`correo_no_confirmado motivo=${reason} status=${status} ${ms()}`);
  }
}

/** Correo a Felipe en segundo plano: la persona no lo espera para recibir su respuesta. */
function notify(
  { env, data, now, ctx, emailTimeoutMs }: Booking,
  details: { eventId: string; meet: string | null; flag?: NoticeFlag },
) {
  const message = {
    replyTo: data.correo,
    ...buildNotice(data, { ...details, acceptedAt: now }),
  };
  ctx.waitUntil(sendNotice(env, message, emailTimeoutMs));
}

/** El evento ya existe: completa el enlace de Meet, avisa y responde. Desde aquí nada falla. */
async function confirm(booking: Booking, id: string, event: CalendarEvent) {
  let { meet, meetFailed } = event;
  if (!meet && !meetFailed) {
    try {
      // Google crea la conferencia aparte: se mira una vez más, sin esperar en bucle.
      const again = await getEvent(booking.env, booking.token, id);
      if (again) ({ meet, meetFailed } = again);
    } catch {
      log('meet_sin_confirmar');
    }
  }
  if (meetFailed) log('meet_fallo');
  await clearCache(booking);
  notify(booking, {
    eventId: id,
    meet,
    flag: meetFailed ? 'SIN ENLACE DE MEET' : undefined,
  });

  const { data } = booking;
  const aviso = MESSAGES[data.idioma][meetFailed ? 'meetFallo' : 'meetPendiente'];
  return json({
    ok: true,
    reunion: {
      inicio: new Date(data.inicio).toISOString(),
      duracionMinutos: MEETING_MINUTES,
      zonaHoraria: TIME_ZONE,
      meet,
      ...(meet ? {} : { aviso }),
    },
  });
}

async function taken(booking: Booking) {
  await clearCache(booking);
  return fail(booking.data.idioma, 'ocupado', 409);
}

/** Crea el evento. Todo lo que lanza aquí es anterior a que exista. */
async function create(booking: Booking) {
  const { env, data, token, now } = booking;
  const solicitud = crypto.randomUUID();

  for (let attempt = 0; attempt < ID_ATTEMPTS; attempt++) {
    const id = eventId(data.inicio, attempt);
    const event = buildEvent(data, {
      id,
      requestId: crypto.randomUUID(),
      solicitud,
      acceptedAt: now,
    });
    const inserted = await insertEvent(env, token, event);
    if (inserted.result === 'creado') return confirm(booking, id, inserted.event);

    if (inserted.result === 'incierto') {
      log(inserted.code);
      // No se vuelve a crear: se pregunta si quedó el evento de esta misma solicitud.
      const found = await getEvent(env, token, id).catch(() => null);
      if (found && !found.cancelled && found.privateProperties[REQUEST_KEY] === solicitud) {
        return confirm(booking, id, found);
      }
      log('reserva_incierta');
      await clearCache(booking);
      notify(booking, { eventId: id, meet: null, flag: 'REVISAR' });
      return fail(data.idioma, 'incierto', 502);
    }

    // 409: el id ya se usó. Solo estorba si la reserva sigue viva y en este mismo horario.
    const existing = await getEvent(env, token, id);
    if (!existing) throw new GoogleError('evento repetido_ausente');
    if (!existing.cancelled && existing.start === data.inicio) return taken(booking);
  }
  log('ids_agotados');
  return taken(booking);
}

/** Controles que necesitan el calendario, en este orden, y después la creación. */
async function book(booking: Omit<Booking, 'token'>) {
  const { env, data, now } = booking;
  const token = await accessToken(env);

  const marker = `${RESERVATION_MARKER.key}=${RESERVATION_MARKER.value}`;
  const reservations = await listReservations(env, token, marker, now);
  const today = chileDate(now);
  if (reservations.filter((one) => chileDate(one.created) === today).length >= DAILY_CAP) {
    return fail(data.idioma, 'tope', 429);
  }
  const email = data.correo.toLowerCase();
  if (reservations.some((one) => one.guests.includes(email))) {
    return fail(data.idioma, 'duplicada', 409);
  }

  // Revisión final, sin caché y justo antes de crear.
  const window = { timeMin: data.inicio, timeMax: data.inicio + MEETING };
  if (overlaps(data.inicio, await queryBusy(env, window, token))) {
    return taken({ ...booking, token });
  }
  return create({ ...booking, token });
}

/** Idioma de los errores previos a leer el cuerpo: el de la página que envía, si se conoce. */
const langFromReferer = (request: Request): Lang =>
  /\/en\//.test(request.headers.get('Referer') ?? '') ? 'en' : 'es';

/** `deps` solo lo usan las pruebas: hora fija, caché simulada y un plazo de correo corto. */
export async function handleBooking(
  request: Request,
  env: BookingEnv,
  ctx: WorkerContext,
  deps: { now?: number; cache?: BusyCache; emailTimeoutMs?: number } = {},
): Promise<Response> {
  let lang = langFromReferer(request);

  if (env.AGENDA_ENABLED !== 'true') return fail(lang, 'apagada', 503);
  if (request.method !== 'POST') return fail(lang, 'metodo', 405, { Allow: 'POST' });
  const origin = request.headers.get('Origin');
  if (origin && origin !== new URL(request.url).origin) return fail(lang, 'origen', 403);
  if (!(request.headers.get('Content-Type') ?? '').includes('application/json')) {
    return fail(lang, 'formato', 415);
  }
  const declared = Number(request.headers.get('Content-Length') ?? 0);
  if (declared > MAX_BODY_BYTES) return fail(lang, 'largo', 413);

  let input: unknown;
  try {
    const body = await request.text();
    if (new TextEncoder().encode(body).length > MAX_BODY_BYTES) return fail(lang, 'largo', 413);
    input = JSON.parse(body);
  } catch {
    return fail(lang, 'formato', 400);
  }
  if (input && typeof input === 'object' && (input as { idioma?: unknown }).idioma === 'en') {
    lang = 'en';
  }

  const result = validateBooking(input);
  if (!result.ok) {
    if (result.key === 'consentimiento' || result.key === 'politica') log(`rejected_${result.key}`);
    return fail(lang, result.key, result.key === 'humano' ? 403 : 400);
  }
  const { data } = result;

  const missing = REQUIRED.filter((name) => !env[name]);
  if (missing.length > 0) {
    log(`config_missing ${missing.join(',')}`);
    return fail(lang, 'no_disponible', 503);
  }
  const config = env as Config;

  const rejected = await applyLimit(request, env, lang);
  if (rejected) return rejected;

  const now = deps.now ?? Date.now();
  if (!isBookableStart(now, data.inicio)) return fail(lang, 'horario', 400);

  if (!(await passesTurnstile(request, data.turnstileToken, config.TURNSTILE_SECRET_KEY))) {
    return fail(lang, 'humano', 403);
  }

  try {
    const { cache, emailTimeoutMs = EMAIL_TIMEOUT_MS } = deps;
    return await book({ request, env: config, data, now, ctx, emailTimeoutMs, cache });
  } catch (error) {
    log(error instanceof GoogleError ? error.message : 'error_interno');
    return fail(lang, 'no_disponible', 503);
  }
}
