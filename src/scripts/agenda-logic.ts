/*
 * Lógica de la interfaz de la agenda (E240-I05, ADR-142). Módulo puro, sin DOM ni red: fechas,
 * zonas horarias y traducción de las respuestas del Worker a estados. Lo usa agenda.ts.
 * - Los días se agrupan siempre por la fecha de Chile (`fecha`), como las reglas (ADR-139).
 * - La hora se muestra en la zona de la persona. Si su reloj difiere del de Santiago se agrega la
 *   hora de Santiago, y si además cae en otra fecha, también su fecha local.
 */
import type { Lang } from '../i18n/lang.ts';

const SANTIAGO = 'America/Santiago';
const LOCALES = { es: 'es-CL', en: 'en-US' } as const;

export interface AgendaDay {
  /** Fecha de Chile, AAAA-MM-DD. */
  fecha: string;
  /** Inicios libres, en UTC (ISO 8601). */
  horarios: string[];
}

export type Availability =
  | { status: 'ready'; days: AgendaDay[] }
  | { status: 'empty' }
  | { status: 'off' }
  | { status: 'error'; message: string | null };

interface ApiBody {
  ok?: unknown;
  estado?: unknown;
  error?: unknown;
  dias?: unknown;
  reunion?: { inicio?: unknown; meet?: unknown; aviso?: unknown };
}

const asBody = (value: unknown): ApiBody =>
  value && typeof value === 'object' ? (value as ApiBody) : {};

const textOf = (value: unknown) => (typeof value === 'string' && value ? value : null);

const isDay = (value: unknown): value is AgendaDay => {
  const day = value as Partial<AgendaDay> | null;
  return (
    typeof day?.fecha === 'string' &&
    Array.isArray(day.horarios) &&
    day.horarios.every((slot) => typeof slot === 'string' && !Number.isNaN(Date.parse(slot)))
  );
};

/** Respuesta de GET /api/agenda/disponibilidad. Con `status` 0, no hubo respuesta. */
export function readAvailability(status: number, value: unknown): Availability {
  const body = asBody(value);
  if (body.estado === 'apagada') return { status: 'off' };
  if (status >= 200 && status < 300 && body.ok === true && Array.isArray(body.dias)) {
    const days = body.dias.filter(isDay).filter((day) => day.horarios.length > 0);
    return days.length > 0 ? { status: 'ready', days } : { status: 'empty' };
  }
  return { status: 'error', message: textOf(body.error) };
}

export interface Meeting {
  inicio: string;
  meet: string | null;
  aviso: string | null;
}

export type BookingOutcome =
  | { kind: 'booked'; meeting: Meeting }
  | { kind: 'uncertain' }
  | { kind: 'taken'; message: string | null }
  | { kind: 'stale'; message: string | null }
  | { kind: 'field'; field: 'correo' | 'telefono' | 'consentimiento'; message: string | null }
  | { kind: 'off' }
  /** Mensaje junto al botón. `fallback` es el texto a usar si la respuesta no trae uno. */
  | { kind: 'message'; message: string | null; fallback: 'limit' | 'unavailable' };

/**
 * Respuesta de POST /api/agenda/reservar. Con `status` 0 no hubo respuesta (corte de red o plazo
 * vencido). Cuando no se puede saber si la reserva se creó, el resultado es `uncertain` y la
 * interfaz no invita a reintentar.
 */
export function readBooking(status: number, value: unknown): BookingOutcome {
  const body = asBody(value);
  const message = textOf(body.error);
  const meeting = body.reunion;
  if (status >= 200 && status < 300 && body.ok === true && typeof meeting?.inicio === 'string') {
    return {
      kind: 'booked',
      meeting: { inicio: meeting.inicio, meet: textOf(meeting.meet), aviso: textOf(meeting.aviso) },
    };
  }
  switch (body.estado) {
    case undefined:
      break;
    case 'incierto':
      return { kind: 'uncertain' };
    case 'ocupado':
      return { kind: 'taken', message };
    case 'horario':
      return { kind: 'stale', message };
    case 'apagada':
      return { kind: 'off' };
    case 'correo':
    case 'telefono':
    case 'consentimiento':
      return { kind: 'field', field: body.estado, message };
    default:
      return { kind: 'message', message, fallback: 'unavailable' };
  }
  // Sin `estado`: respondió algo anterior al Worker. Un 4xx no llegó a crear nada.
  if (status === 429) return { kind: 'message', message: null, fallback: 'limit' };
  if (status >= 400 && status < 500) {
    return { kind: 'message', message: null, fallback: 'unavailable' };
  }
  return { kind: 'uncertain' };
}

/** Reemplaza `{clave}` por su valor. */
export const fill = (template: string, values: Record<string, string | number>) =>
  template.replace(/\{(\w+)\}/g, (match, key: string) => String(values[key] ?? match));

const formatters = new Map<string, Intl.DateTimeFormat>();
function formatter(locale: string, options: Intl.DateTimeFormatOptions) {
  const key = `${locale}|${JSON.stringify(options)}`;
  let found = formatters.get(key);
  if (!found) formatters.set(key, (found = new Intl.DateTimeFormat(locale, options)));
  return found;
}

/** Fecha (AAAA-MM-DD) y hora (HH:mm) que marca un reloj en esa zona. */
function wallClock(instant: number, timeZone: string) {
  const parts: Partial<Record<Intl.DateTimeFormatPartTypes, string>> = {};
  const clock = formatter('en-US', {
    timeZone,
    hourCycle: 'h23',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  });
  for (const { type, value } of clock.formatToParts(instant)) parts[type] = value;
  return {
    date: `${parts.year}-${parts.month}-${parts.day}`,
    time: `${parts.hour}:${parts.minute}`,
  };
}

/** Hora corta: «9:15» en es-CL y «9:15 AM» en en-US. */
export function formatTime(instant: number, lang: Lang, timeZone: string) {
  const options: Intl.DateTimeFormatOptions = { timeZone, hour: 'numeric', minute: '2-digit' };
  if (lang === 'es') options.hourCycle = 'h23';
  return formatter(LOCALES[lang], options)
    .format(instant)
    .replace(/^0(?=\d)/, '');
}

/** Hora de Chile sin «AM»: la de la tarjeta, donde cuatro horarios comparten una fila. */
export const cardTime = (instant: number) => wallClock(instant, SANTIAGO).time.replace(/^0/, '');

/** Formato de una fecha AAAA-MM-DD, sin que la zona del navegador la corra. */
const ofDate = (fecha: string, lang: Lang, options: Intl.DateTimeFormatOptions) =>
  formatter(LOCALES[lang], { ...options, timeZone: 'UTC' }).format(
    Date.parse(`${fecha}T12:00:00Z`),
  );

/** «lunes 4 de enero» / «Monday, January 4». */
export function longDay(fecha: string, lang: Lang) {
  const text = ofDate(fecha, lang, { weekday: 'long', day: 'numeric', month: 'long' });
  return lang === 'es' ? text.replace(',', '') : text;
}

export const weekdayShort = (fecha: string, lang: Lang) =>
  ofDate(fecha, lang, { weekday: 'short' }).replace('.', '');
export const weekdayLong = (fecha: string, lang: Lang) => ofDate(fecha, lang, { weekday: 'long' });
export const monthLong = (fecha: string, lang: Lang) => ofDate(fecha, lang, { month: 'long' });
export const monthDay = (fecha: string, lang: Lang) =>
  ofDate(fecha, lang, { day: 'numeric', month: 'long' });
export const dayNumber = (fecha: string) => String(Number(fecha.slice(8)));

/** «lun, 4 ene» / «Mon, Jan 4»: la fecha local de un horario que cae en otro día. */
const shortDay = (fecha: string, lang: Lang) =>
  ofDate(fecha, lang, { weekday: 'short', day: 'numeric', month: 'short' });

export interface SlotText {
  /** Hora en la zona de la persona. */
  time: string;
  /** Su fecha local, solo si difiere de la fecha de Chile. */
  date: string | null;
  /** Hora de Santiago, solo si su reloj difiere. */
  santiago: string | null;
}

export function describeSlot(iso: string, lang: Lang, localZone: string): SlotText {
  const instant = Date.parse(iso);
  const local = wallClock(instant, localZone);
  const chile = wallClock(instant, SANTIAGO);
  const sameClock = local.date === chile.date && local.time === chile.time;
  return {
    time: formatTime(instant, lang, localZone),
    date: local.date === chile.date ? null : shortDay(local.date, lang),
    santiago: sameClock ? null : formatTime(instant, lang, SANTIAGO),
  };
}

/** «… en Santiago» si el reloj de la persona difiere; con otra fecha local, lleva el día de Chile. */
function santiagoNote(instant: number, lang: Lang, localZone: string, inSantiago: string) {
  const local = wallClock(instant, localZone);
  const chile = wallClock(instant, SANTIAGO);
  if (local.date === chile.date && local.time === chile.time) return null;
  const time = formatTime(instant, lang, SANTIAGO);
  return fill(inSantiago, {
    time: local.date === chile.date ? time : `${longDay(chile.date, lang)}, ${time}`,
  });
}

/**
 * Día y hora en una frase, para el resumen y la confirmación. `inSantiago` es la plantilla
 * «{time} en Santiago».
 */
export function describeMoment(
  iso: string,
  lang: Lang,
  localZone: string,
  inSantiago: string,
): string {
  const instant = Date.parse(iso);
  const local = wallClock(instant, localZone);
  const moment = `${longDay(local.date, lang)}, ${formatTime(instant, lang, localZone)}`;
  const note = santiagoNote(instant, lang, localZone, inSantiago);
  return note ? `${moment} (${note})` : moment;
}

/** Las partes de la invitación de confirmación: la fecha grande es la local de la persona. */
export function describeInvitation(iso: string, lang: Lang, localZone: string, inSantiago: string) {
  const instant = Date.parse(iso);
  const { date } = wallClock(instant, localZone);
  return {
    number: dayNumber(date),
    month: monthLong(date, lang),
    weekday: weekdayLong(date, lang),
    time: formatTime(instant, lang, localZone),
    santiago: santiagoNote(instant, lang, localZone, inSantiago),
  };
}

/** Los relojes de la zona y de Santiago marcan lo mismo en todos esos instantes. */
export const matchesChile = (slots: readonly string[], localZone: string) =>
  slots.every((iso) => {
    const instant = Date.parse(iso);
    const local = wallClock(instant, localZone);
    const chile = wallClock(instant, SANTIAGO);
    return local.date === chile.date && local.time === chile.time;
  });

export interface Week {
  /** Lunes de la semana, AAAA-MM-DD. */
  monday: string;
  days: { day: AgendaDay; column: number }[];
}

/** Agrupa por semana; la columna (1 a 3) es la de lunes, miércoles o viernes. */
export function groupByWeek(days: readonly AgendaDay[]): Week[] {
  const weeks: Week[] = [];
  for (const day of days) {
    const date = new Date(`${day.fecha}T12:00:00Z`);
    const offset = (date.getUTCDay() + 6) % 7;
    date.setUTCDate(date.getUTCDate() - offset);
    const monday = date.toISOString().slice(0, 10);
    let week = weeks.at(-1);
    if (week?.monday !== monday) weeks.push((week = { monday, days: [] }));
    week.days.push({ day, column: Math.floor(offset / 2) + 1 });
  }
  return weeks;
}

/** Quita un horario; el día que queda sin horarios desaparece. */
export const removeSlot = (days: readonly AgendaDay[], iso: string): AgendaDay[] =>
  days
    .map((day) => ({
      fecha: day.fecha,
      horarios: day.horarios.filter((slot) => Date.parse(slot) !== Date.parse(iso)),
    }))
    .filter((day) => day.horarios.length > 0);

/** Índice que da la vuelta, como las flechas del carrusel (DESIGN.md 7.12). */
export const wrap = (index: number, length: number) => ((index % length) + length) % length;
