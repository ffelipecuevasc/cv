/*
 * Cliente mínimo de Google para la agenda (E240-I02 e I03; ADR-139 y ADR-140): pide un token de
 * acceso con el token de actualización, consulta los rangos ocupados con freebusy.query y lista, crea
 * y lee eventos. Sin SDK.
 * - Solo se reintenta lo que se puede repetir sin efectos. Crear un evento nunca se reintenta: la
 *   primera llamada pudo haber funcionado y duplicaría el evento y la invitación.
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
const CALENDARS_URL = 'https://www.googleapis.com/calendar/v3/calendars';
/** Espera máxima por llamada: una respuesta más lenta cuenta como error de red. */
const TIMEOUT_MS = 5000;
/** Tope de páginas al listar reservas: más que eso se trata como error. */
const MAX_PAGES = 5;

export class GoogleError extends Error {}

/**
 * fetch que, ante un error de red, prueba `attempts` veces. Las respuestas HTTP de error no se
 * reintentan.
 */
async function send(url: string, init: RequestInit, attempts = 2) {
  for (let attempt = 1; ; attempt++) {
    try {
      const response = await fetch(url, { ...init, signal: AbortSignal.timeout(TIMEOUT_MS) });
      return { ok: response.ok, status: response.status, body: await response.text() };
    } catch {
      if (attempt >= attempts) throw new GoogleError('red');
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

export async function accessToken(env: Required<GoogleEnv>): Promise<string> {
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

/** Error de una respuesta HTTP, con el `reason` de Google si viene. */
function httpError(call: string, status: number, data: Record<string, unknown>) {
  const error = isRecord(data.error) ? data.error : {};
  return new GoogleError(`${call} status=${status} ${reason(error.errors)}`);
}

/** Rangos ocupados del calendario de Felipe dentro del tramo pedido. */
export async function queryBusy(
  env: Required<GoogleEnv>,
  { timeMin, timeMax }: SearchWindow,
  token?: string,
): Promise<BusyRange[]> {
  token ??= await accessToken(env);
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

  if (!response.ok) throw httpError('freebusy', response.status, data);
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

const eventsUrl = (env: Required<GoogleEnv>) =>
  `${CALENDARS_URL}/${encodeURIComponent(env.GOOGLE_CALENDAR_ID)}/events`;

const authorized = (token: string) => ({ headers: { Authorization: `Bearer ${token}` } });

/** Lo único que se mira de una reserva ya hecha. */
export interface Reservation {
  /** Cuándo se creó, en milisegundos UTC. */
  created: number;
  /** Correos invitados, en minúsculas. */
  guests: string[];
}

/**
 * Reservas que terminan después de `timeMin`, reconocidas por una propiedad privada
 * (`clave=valor`). Los eventos borrados no aparecen. Ante cualquier duda lanza GoogleError.
 */
export async function listReservations(
  env: Required<GoogleEnv>,
  token: string,
  marker: string,
  timeMin: number,
): Promise<Reservation[]> {
  const reservations: Reservation[] = [];
  let pageToken = '';

  for (let page = 0; page < MAX_PAGES; page++) {
    const url = new URL(eventsUrl(env));
    url.search = new URLSearchParams({
      privateExtendedProperty: marker,
      singleEvents: 'true',
      timeMin: new Date(timeMin).toISOString(),
      maxResults: '250',
      ...(pageToken && { pageToken }),
    }).toString();

    const response = await send(url.toString(), authorized(token));
    const data = parse(response.body);
    if (!response.ok) throw httpError('lista', response.status, data);

    // Una lista vacía puede venir sin `items`, pero nunca sin `kind`.
    const items = data.items ?? (data.kind === 'calendar#events' ? [] : undefined);
    if (!Array.isArray(items)) throw new GoogleError('lista respuesta_invalida');

    for (const item of items as unknown[]) {
      if (!isRecord(item)) throw new GoogleError('lista evento_invalido');
      if (item.status === 'cancelled') continue;
      const created = typeof item.created === 'string' ? Date.parse(item.created) : NaN;
      if (Number.isNaN(created)) throw new GoogleError('lista evento_invalido');
      const attendees = Array.isArray(item.attendees) ? (item.attendees as unknown[]) : [];
      const guests = attendees.flatMap((guest) =>
        isRecord(guest) && typeof guest.email === 'string' ? [guest.email.toLowerCase()] : [],
      );
      reservations.push({ created, guests });
    }

    // Una página puede venir incompleta o vacía y aun así haber más.
    if (typeof data.nextPageToken !== 'string' || !data.nextPageToken) return reservations;
    pageToken = data.nextPageToken;
  }
  throw new GoogleError('lista demasiadas_paginas');
}

export interface CalendarEvent {
  cancelled: boolean;
  /** Inicio en milisegundos UTC; NaN si no viene. */
  start: number;
  /** Propiedades privadas del evento. */
  privateProperties: Record<string, unknown>;
  /** Enlace de Meet, o null si todavía no existe. */
  meet: string | null;
  meetFailed: boolean;
}

function toEvent(data: Record<string, unknown>): CalendarEvent {
  const start = isRecord(data.start) ? data.start.dateTime : undefined;
  const extended = isRecord(data.extendedProperties) ? data.extendedProperties : {};
  const conference = isRecord(data.conferenceData) ? data.conferenceData : {};
  const request = isRecord(conference.createRequest) ? conference.createRequest : {};
  const entryPoints = Array.isArray(conference.entryPoints) ? conference.entryPoints : [];
  const video = (entryPoints as unknown[]).find(
    (entry) => isRecord(entry) && entry.entryPointType === 'video',
  );
  const link = data.hangoutLink ?? (isRecord(video) ? video.uri : undefined);

  return {
    cancelled: data.status === 'cancelled',
    start: typeof start === 'string' ? Date.parse(start) : NaN,
    privateProperties: isRecord(extended.private) ? extended.private : {},
    meet: typeof link === 'string' && link.startsWith('https://') ? link : null,
    meetFailed: isRecord(request.status) && request.status.statusCode === 'failure',
  };
}

export type InsertResult =
  | { result: 'creado'; event: CalendarEvent }
  /** Ya existe un evento con ese id (409). */
  | { result: 'repetido' }
  /** No se sabe si se creó: corte, demora, error 5xx o respuesta ilegible. */
  | { result: 'incierto'; code: string };

/**
 * Crea un evento con enlace de Meet e invita por correo. Un solo intento. Lanza GoogleError solo
 * cuando es seguro que no se creó.
 */
export async function insertEvent(
  env: Required<GoogleEnv>,
  token: string,
  event: object,
): Promise<InsertResult> {
  let response;
  try {
    response = await send(
      `${eventsUrl(env)}?conferenceDataVersion=1&sendUpdates=all`,
      {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
        body: JSON.stringify(event),
      },
      1,
    );
  } catch {
    return { result: 'incierto', code: 'insert red' };
  }
  if (response.status === 409) return { result: 'repetido' };
  if (response.status >= 500) {
    return { result: 'incierto', code: `insert status=${response.status}` };
  }
  const data = parse(response.body);
  if (!response.ok) throw httpError('insert', response.status, data);
  if (typeof data.id !== 'string') {
    return { result: 'incierto', code: 'insert respuesta_invalida' };
  }
  return { result: 'creado', event: toEvent(data) };
}

/** El evento con ese id, o null si no existe. Un evento borrado vuelve como cancelado. */
export async function getEvent(
  env: Required<GoogleEnv>,
  token: string,
  id: string,
): Promise<CalendarEvent | null> {
  const response = await send(`${eventsUrl(env)}/${encodeURIComponent(id)}`, authorized(token));
  if (response.status === 404) return null;
  if (response.status === 410) return toEvent({ status: 'cancelled' });
  const data = parse(response.body);
  if (!response.ok) throw httpError('evento', response.status, data);
  if (typeof data.id !== 'string') throw new GoogleError('evento respuesta_invalida');
  return toEvent(data);
}
