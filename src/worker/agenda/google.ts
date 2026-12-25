/*
 * Cliente mínimo de Google para la agenda (E240-I02, ADR-139): pide un token de acceso con el token
 * de actualización y consulta los rangos ocupados con freebusy.query. Sin SDK.
 * - Ante cualquier duda lanza GoogleError: nunca devuelve una lista vacía «por si acaso», porque se
 *   leería como «todo libre».
 * - El mensaje de GoogleError es un código para el registro: sin tokens, secretos ni cuerpos de
 *   respuesta.
 */
import type { BusyRange, SearchWindow } from './rules.ts';

export interface GoogleEnv {
  GOOGLE_CLIENT_ID?: string;
  GOOGLE_CLIENT_SECRET?: string;
  GOOGLE_REFRESH_TOKEN?: string;
  GOOGLE_CALENDAR_ID?: string;
}

export const GOOGLE_SECRETS = [
  'GOOGLE_CLIENT_ID',
  'GOOGLE_CLIENT_SECRET',
  'GOOGLE_REFRESH_TOKEN',
  'GOOGLE_CALENDAR_ID',
] as const;

const TOKEN_URL = 'https://oauth2.googleapis.com/token';
const FREEBUSY_URL = 'https://www.googleapis.com/calendar/v3/freeBusy';
/** Espera máxima por llamada: una respuesta más lenta cuenta como error de red. */
const TIMEOUT_MS = 5000;

export class GoogleError extends Error {}

/** fetch con un solo reintento ante un error de red. Las respuestas HTTP de error no se reintentan. */
async function send(url: string, init: RequestInit) {
  for (let attempt = 1; ; attempt++) {
    try {
      const response = await fetch(url, { ...init, signal: AbortSignal.timeout(TIMEOUT_MS) });
      return { ok: response.ok, status: response.status, body: await response.text() };
    } catch {
      if (attempt === 2) throw new GoogleError('red');
    }
  }
}

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

function parse(body: string): Record<string, unknown> {
  try {
    const data: unknown = JSON.parse(body);
    if (isRecord(data)) return data;
  } catch {
    // Cae al mismo error: el cuerpo no se registra.
  }
  return {};
}

/** Solo deja pasar al registro códigos cortos de Google, como `invalid_grant` o `notFound`. */
const code = (value: unknown) =>
  typeof value === 'string' && /^[A-Za-z_]{1,40}$/.test(value) ? value : 'sin_codigo';

/** Primer `reason` de una lista de errores de Google. */
const reason = (errors: unknown) =>
  code(Array.isArray(errors) && isRecord(errors[0]) ? errors[0].reason : undefined);

async function accessToken(env: Required<GoogleEnv>): Promise<string> {
  const response = await send(TOKEN_URL, {
    method: 'POST',
    body: new URLSearchParams({
      client_id: env.GOOGLE_CLIENT_ID,
      client_secret: env.GOOGLE_CLIENT_SECRET,
      refresh_token: env.GOOGLE_REFRESH_TOKEN,
      grant_type: 'refresh_token',
    }),
  });
  const data = parse(response.body);
  if (!response.ok) throw new GoogleError(`token status=${response.status} ${code(data.error)}`);
  if (typeof data.access_token !== 'string' || !data.access_token) {
    throw new GoogleError('token respuesta_invalida');
  }
  return data.access_token;
}

/** Rangos ocupados del calendario de Felipe dentro del tramo pedido. */
export async function queryBusy(
  env: Required<GoogleEnv>,
  { timeMin, timeMax }: SearchWindow,
): Promise<BusyRange[]> {
  const token = await accessToken(env);
  const id = env.GOOGLE_CALENDAR_ID;
  const response = await send(FREEBUSY_URL, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      timeMin: new Date(timeMin).toISOString(),
      timeMax: new Date(timeMax).toISOString(),
      items: [{ id }],
    }),
  });
  const data = parse(response.body);

  if (!response.ok) {
    const error = isRecord(data.error) ? data.error : {};
    throw new GoogleError(`freebusy status=${response.status} ${reason(error.errors)}`);
  }
  const calendars = isRecord(data.calendars) ? data.calendars : {};
  const calendar = Object.hasOwn(calendars, id) ? calendars[id] : undefined;
  if (!isRecord(calendar)) throw new GoogleError('freebusy calendario_ausente');

  // Errores por calendario: llegan dentro de una respuesta que puede ser exitosa.
  const { errors, busy } = calendar;
  if (errors !== undefined && !(Array.isArray(errors) && errors.length === 0)) {
    throw new GoogleError(`freebusy calendario_con_error ${reason(errors)}`);
  }
  if (!Array.isArray(busy)) throw new GoogleError('freebusy ocupados_invalidos');

  return busy.map((range: unknown): BusyRange => {
    const { start, end } = isRecord(range) ? range : {};
    const from = typeof start === 'string' ? Date.parse(start) : NaN;
    const to = typeof end === 'string' ? Date.parse(end) : NaN;
    // Con NaN la comparación da false, así que un rango ilegible también cae aquí.
    if (!(to >= from)) throw new GoogleError('freebusy ocupados_invalidos');
    return [from, to];
  });
}
