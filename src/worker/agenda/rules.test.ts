import assert from 'node:assert/strict';
import test from 'node:test';
import { freeDays, searchWindow, type BusyRange } from './rules.ts';

/** Mediodía en Chile (UTC−3, horario de verano) de una fecha AAAA-MM-DD. */
const noon = (date: string) => Date.parse(`${date}T15:00:00Z`);
/** Instante en milisegundos a partir de una hora de Chile en verano (UTC−3). */
const summer = (dateTime: string) => Date.parse(`${dateTime}:00-03:00`);
const busy = (from: string, to: string): BusyRange => [summer(from), summer(to)];

const dates = (now: number, ranges: BusyRange[] = []) =>
  freeDays(now, ranges).map((day) => day.fecha);

/** Horas de Chile (HH:MM) libres en una fecha. */
const hours = (now: number, date: string, ranges: BusyRange[] = []) =>
  (freeDays(now, ranges).find((day) => day.fecha === date)?.horarios ?? []).map((start) =>
    new Intl.DateTimeFormat('en-GB', {
      timeZone: 'America/Santiago',
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date(start)),
  );

test('aviso mínimo: el primer día según el día en que entra la persona', () => {
  const table = [
    ['lunes', '2026-12-28', '2026-12-30'],
    ['martes', '2026-12-29', '2027-01-01'],
    ['miércoles', '2026-12-30', '2027-01-01'],
    ['jueves', '2026-12-31', '2027-01-04'],
    ['viernes', '2027-01-01', '2027-01-04'],
    ['sábado', '2027-01-02', '2027-01-04'],
    ['domingo', '2027-01-03', '2027-01-06'],
  ];
  for (const [weekday, today, first] of table) {
    assert.equal(dates(noon(today))[0], first, weekday);
  }
});

test('aviso mínimo: «hoy» es la fecha de Chile, no la de UTC', () => {
  // Lunes 28-12 a las 23:59 en Chile ya es martes en UTC.
  assert.equal(dates(Date.parse('2026-12-29T02:59:00Z'))[0], '2026-12-30');
  // Un minuto después es martes en Chile.
  assert.equal(dates(Date.parse('2026-12-29T03:00:00Z'))[0], '2027-01-01');
});

test('tope: el ejemplo de Felipe (23-12-2026 → 20-01-2027)', () => {
  assert.equal(dates(noon('2026-12-23')).at(-1), '2027-01-20');
});

test('tope: hoy + 29 queda fuera aunque sea un día hábil de la agenda', () => {
  // Jueves 24-12: hoy + 28 es jueves 21-01 y el viernes 22-01 queda fuera.
  assert.equal(dates(noon('2026-12-24')).at(-1), '2027-01-20');
  // Martes 22-12: hoy + 28 es martes 19-01 y el miércoles 20-01 queda fuera.
  assert.equal(dates(noon('2026-12-22')).at(-1), '2027-01-18');
});

test('solo lunes, miércoles y viernes, con 12 horarios de 8:00 a 10:45', () => {
  const now = noon('2026-12-24');
  for (const day of freeDays(now, [])) {
    assert.ok([1, 3, 5].includes(new Date(`${day.fecha}T00:00:00Z`).getUTCDay()), day.fecha);
    assert.equal(day.horarios.length, 12);
  }
  const list = hours(now, '2026-12-28');
  assert.deepEqual(list.slice(0, 2), ['08:00', '08:15']);
  assert.equal(list.at(-1), '10:45');
});

test('tramo a consultar: del primer horario al fin del último', () => {
  assert.deepEqual(searchWindow(noon('2026-12-24')), {
    timeMin: summer('2026-12-28T08:00'),
    timeMax: summer('2027-01-20T11:00'),
  });
});

test('cambio de hora de abril: cada fecha usa su desfase', () => {
  const days = freeDays(Date.parse('2027-03-30T15:00:00Z'), []);
  const first = (date: string) => days.find((day) => day.fecha === date)?.horarios[0];
  assert.equal(first('2027-04-02'), '2027-04-02T11:00:00.000Z'); // UTC−3
  assert.equal(first('2027-04-05'), '2027-04-05T12:00:00.000Z'); // UTC−4
});

test('cambio de hora de septiembre: cada fecha usa su desfase', () => {
  const days = freeDays(Date.parse('2027-08-31T16:00:00Z'), []);
  const first = (date: string) => days.find((day) => day.fecha === date)?.horarios[0];
  assert.equal(first('2027-09-03'), '2027-09-03T12:00:00.000Z'); // UTC−4
  assert.equal(first('2027-09-06'), '2027-09-06T11:00:00.000Z'); // UTC−3
});

test('cambio de hora: «hoy» sigue siendo la fecha de Chile en invierno', () => {
  // Lunes 05-04-2027 a las 23:30 en Chile (UTC−4).
  assert.equal(dates(Date.parse('2027-04-06T03:30:00Z'))[0], '2027-04-07');
});

test('ocupado parcial: cae todo horario que se cruce, aunque sea en parte', () => {
  const now = noon('2026-12-24');
  const list = hours(now, '2026-12-28', [busy('2026-12-28T08:10', '2026-12-28T08:20')]);
  assert.deepEqual(list.slice(0, 2), ['08:30', '08:45']);
  assert.equal(list.length, 10);
});

test('ocupado: inicio inclusivo y fin exclusivo', () => {
  const now = noon('2026-12-24');
  const list = hours(now, '2026-12-28', [busy('2026-12-28T08:15', '2026-12-28T08:30')]);
  assert.deepEqual(list.slice(0, 2), ['08:00', '08:30']);
});

test('ocupado total: el día desaparece y los demás no cambian', () => {
  const now = noon('2026-12-24');
  const rest = dates(now, [busy('2026-12-28T08:00', '2026-12-28T11:00')]);
  assert.deepEqual(rest, dates(now).slice(1));
});

test('ocupado de varios días: bloquea todos los que toca', () => {
  const now = noon('2026-12-24');
  const rest = dates(now, [busy('2026-12-27T00:00', '2027-01-02T00:00')]);
  assert.equal(rest[0], '2027-01-04');
});
