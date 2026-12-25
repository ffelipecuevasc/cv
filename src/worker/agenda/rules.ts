/*
 * Reglas de la agenda (E240-I02, ADR-139). Módulo puro: no usa la red ni lee el reloj; recibe
 * «ahora» y los rangos ocupados.
 * - Reuniones de 15 minutos; lunes, miércoles y viernes; inicios de 8:00 a 10:45, hora de Chile.
 * - Primer día: el primero de esos días desde «hoy + 2». Último: «hoy + 28». «Hoy» es la fecha de Chile.
 * - El desfase se calcula para cada fecha. Chile cambia de hora a medianoche, así que entre las 8:00
 *   y las 11:00 de un día no cambia: basta calcularlo una vez por día (CPU del Worker, 10 ms).
 */
export const TIME_ZONE = 'America/Santiago';
export const MEETING_MINUTES = 15;

/** Lunes, miércoles y viernes, con la numeración de getUTCDay(). */
const WEEKDAYS: readonly number[] = [1, 3, 5];
const FIRST_START_MINUTE = 8 * 60;
const LAST_START_MINUTE = 10 * 60 + 45;
const NOTICE_DAYS = 2;
const HORIZON_DAYS = 28;
const MINUTE = 60_000;
const DAY = 86_400_000;
const MEETING = MEETING_MINUTES * MINUTE;

/** Rango ocupado en milisegundos UTC: inicio inclusivo y fin exclusivo, como en freebusy.query. */
export type BusyRange = readonly [start: number, end: number];

/** Tramo del calendario que hay que consultar, en milisegundos UTC. */
export interface SearchWindow {
  timeMin: number;
  timeMax: number;
}

export interface AgendaDay {
  /** Fecha de Chile, AAAA-MM-DD. */
  fecha: string;
  /** Inicios libres, en UTC (ISO 8601). */
  horarios: string[];
}

/** Se crea una sola vez: construirlo es lo más caro del cálculo. */
const chileClock = new Intl.DateTimeFormat('en-US', {
  timeZone: TIME_ZONE,
  hourCycle: 'h23',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
});

/** Lo que marca un reloj en Chile en ese instante, expresado como si fuera UTC. */
function chileWallTime(instant: number): number {
  const parts: Partial<Record<Intl.DateTimeFormatPartTypes, number>> = {};
  for (const { type, value } of chileClock.formatToParts(instant)) parts[type] = Number(value);
  const { year = 0, month = 1, day = 1, hour = 0, minute = 0, second = 0 } = parts;
  return Date.UTC(year, month - 1, day, hour, minute, second);
}

/** Desfase de Chile (reloj local menos UTC) en ese instante. */
const chileOffset = (instant: number) => chileWallTime(instant) - instant;

/** Días reservables, cada uno con los inicios (UTC) de todos sus horarios. */
function bookableDays(now: number) {
  // Números de día desde 1970: permiten sumar días sin pensar en meses ni años.
  const today = Math.floor(chileWallTime(now) / DAY);
  const days: { fecha: string; starts: number[] }[] = [];

  for (let day = today + NOTICE_DAYS; day <= today + HORIZON_DAYS; day++) {
    const midnight = day * DAY;
    if (!WEEKDAYS.includes(new Date(midnight).getUTCDay())) continue;

    // Se estima el instante de las 8:00 locales y con él se toma el desfase de esa fecha.
    const wallStart = midnight + FIRST_START_MINUTE * MINUTE;
    const offset = chileOffset(wallStart - chileOffset(wallStart));
    const starts: number[] = [];
    for (let minute = FIRST_START_MINUTE; minute <= LAST_START_MINUTE; minute += MEETING_MINUTES) {
      starts.push(midnight + minute * MINUTE - offset);
    }
    days.push({ fecha: new Date(midnight).toISOString().slice(0, 10), starts });
  }
  return days;
}

/** Fecha de Chile (AAAA-MM-DD) de ese instante. */
export const chileDate = (instant: number) =>
  new Date(chileWallTime(instant)).toISOString().slice(0, 10);

/** El inicio es uno de los horarios que las reglas permiten ahora. No mira el calendario. */
export const isBookableStart = (now: number, start: number) =>
  bookableDays(now).some((day) => day.starts.includes(start));

/** La reunión que parte en `start` se cruza con algún rango ocupado. */
export const overlaps = (start: number, busy: readonly BusyRange[]) =>
  busy.some(([from, to]) => from < start + MEETING && to > start);

/** Desde el primer horario reservable hasta el fin del último. */
export function searchWindow(now: number): SearchWindow {
  const starts = bookableDays(now).flatMap((day) => day.starts);
  return { timeMin: starts[0], timeMax: starts[starts.length - 1] + MEETING };
}

/** Días y horarios que no se cruzan con ningún rango ocupado. Un día sin horarios no aparece. */
export function freeDays(now: number, busy: readonly BusyRange[]): AgendaDay[] {
  return bookableDays(now).flatMap(({ fecha, starts }) => {
    const horarios = starts
      .filter((start) => !overlaps(start, busy))
      .map((start) => new Date(start).toISOString());
    return horarios.length > 0 ? [{ fecha, horarios }] : [];
  });
}
