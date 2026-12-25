/* Pruebas de la lógica de la interfaz de la agenda (E240-I05). Sin red: `pnpm test`. */
import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  cardTime,
  describeInvitation,
  describeMoment,
  describeSlot,
  fill,
  groupByWeek,
  longDay,
  matchesChile,
  readAvailability,
  readBooking,
  removeSlot,
  wrap,
} from './agenda-logic.ts';

/** Lunes 4 de enero de 2027, 8:00 en Santiago (UTC-3). */
const MONDAY_8 = '2027-01-04T11:00:00.000Z';
const MONDAY_915 = '2027-01-04T12:15:00.000Z';

test('en hora de Chile se muestra una sola hora', () => {
  assert.deepEqual(describeSlot(MONDAY_915, 'es', 'America/Santiago'), {
    time: '9:15',
    date: null,
    santiago: null,
  });
  assert.equal(describeSlot(MONDAY_915, 'en', 'America/Santiago').time, '9:15 AM');
  assert.equal(
    describeMoment(MONDAY_915, 'es', 'America/Santiago', '{time} en Santiago'),
    'lunes 4 de enero, 9:15',
  );
  assert.ok(matchesChile([MONDAY_8, MONDAY_915], 'America/Santiago'));
});

test('con otra zona del mismo día se agrega la hora de Santiago', () => {
  assert.deepEqual(describeSlot(MONDAY_915, 'es', 'Europe/Madrid'), {
    time: '13:15',
    date: null,
    santiago: '9:15',
  });
  assert.equal(
    describeMoment(MONDAY_915, 'es', 'Europe/Madrid', '{time} en Santiago'),
    'lunes 4 de enero, 13:15 (9:15 en Santiago)',
  );
  assert.ok(!matchesChile([MONDAY_915], 'Europe/Madrid'));
});

test('en Nueva Zelanda la fecha local difiere y se muestra', () => {
  const slot = describeSlot(MONDAY_8, 'es', 'Pacific/Auckland');
  assert.equal(slot.time, '0:00');
  assert.equal(slot.santiago, '8:00');
  assert.match(slot.date ?? '', /^mar, 5 ene/);
  assert.equal(
    describeMoment(MONDAY_8, 'es', 'Pacific/Auckland', '{time} en Santiago'),
    'martes 5 de enero, 0:00 (lunes 4 de enero, 8:00 en Santiago)',
  );
  assert.equal(
    describeMoment(MONDAY_8, 'en', 'Pacific/Auckland', '{time} in Santiago'),
    'Tuesday, January 5, 12:00 AM (Monday, January 4, 8:00 AM in Santiago)',
  );
});

test('la invitación separa la fecha local, la hora y la de Santiago', () => {
  assert.deepEqual(describeInvitation(MONDAY_915, 'es', 'America/Santiago', '{time} en Santiago'), {
    number: '4',
    month: 'enero',
    weekday: 'lunes',
    time: '9:15',
    santiago: null,
  });
  // En Nueva Zelanda ya es martes 5: la fecha grande es la suya y abajo va la de Chile.
  assert.deepEqual(describeInvitation(MONDAY_8, 'en', 'Pacific/Auckland', '{time} in Santiago'), {
    number: '5',
    month: 'January',
    weekday: 'Tuesday',
    time: '12:00 AM',
    santiago: 'Monday, January 4, 8:00 AM in Santiago',
  });
});

test('la tarjeta usa la hora de Chile, sin AM', () => {
  assert.equal(cardTime(Date.parse(MONDAY_915)), '9:15');
  assert.equal(longDay('2027-01-04', 'en'), 'Monday, January 4');
});

test('los días se agrupan por semana en las columnas lunes, miércoles y viernes', () => {
  const day = (fecha: string) => ({ fecha, horarios: [`${fecha}T11:00:00.000Z`] });
  const weeks = groupByWeek([day('2026-12-30'), day('2027-01-01'), day('2027-01-04')]);
  assert.deepEqual(
    weeks.map((week) => [week.monday, week.days.map((item) => item.column)]),
    [
      ['2026-12-28', [2, 3]],
      ['2027-01-04', [1]],
    ],
  );
});

test('quitar el último horario de un día quita el día', () => {
  const days = [
    { fecha: '2027-01-04', horarios: [MONDAY_8, MONDAY_915] },
    { fecha: '2027-01-06', horarios: ['2027-01-06T11:00:00.000Z'] },
  ];
  assert.deepEqual(removeSlot(days, '2027-01-06T11:00:00Z'), [days[0]]);
  assert.deepEqual(removeSlot(days, MONDAY_8)[0].horarios, [MONDAY_915]);
  assert.equal(wrap(-1, 3), 2);
  assert.equal(wrap(3, 3), 0);
  assert.equal(fill('{n} de {max}', { n: 3, max: 100 }), '3 de 100');
});

test('disponibilidad: con horarios, sin horarios, apagada y error', () => {
  const day = { fecha: '2027-01-04', horarios: [MONDAY_8] };
  assert.deepEqual(readAvailability(200, { ok: true, dias: [day] }), {
    status: 'ready',
    days: [day],
  });
  assert.deepEqual(readAvailability(200, { ok: true, dias: [] }), { status: 'empty' });
  assert.deepEqual(readAvailability(503, { ok: false, estado: 'apagada' }), { status: 'off' });
  assert.deepEqual(
    readAvailability(429, { ok: false, estado: 'limite', error: 'Espera un minuto.' }),
    { status: 'error', message: 'Espera un minuto.' },
  );
  // Sin Worker (vista previa estática), cuerpo que no es JSON o sin respuesta.
  for (const status of [0, 404, 200]) {
    assert.deepEqual(readAvailability(status, null), { status: 'error', message: null });
  }
});

test('reserva: cada estado del servidor tiene su resultado', () => {
  const reunion = { inicio: MONDAY_915, meet: null, aviso: 'El enlace te llegará.' };
  assert.deepEqual(readBooking(200, { ok: true, reunion }), { kind: 'booked', meeting: reunion });

  const kind = (estado: string, status = 400) =>
    readBooking(status, { ok: false, estado, error: 'texto' }).kind;
  assert.equal(kind('incierto', 502), 'uncertain');
  assert.equal(kind('ocupado', 409), 'taken');
  assert.equal(kind('horario'), 'stale');
  assert.equal(kind('apagada', 503), 'off');
  for (const field of ['correo', 'telefono', 'consentimiento']) assert.equal(kind(field), 'field');
  for (const other of [
    'faltan',
    'largo',
    'formato',
    'categoria',
    'metodo',
    'origen',
    'humano',
    'limite',
    'duplicada',
    'tope',
    'politica',
    'no_disponible',
  ]) {
    assert.equal(kind(other), 'message', other);
  }
});

test('reserva: sin certeza no se invita a reintentar', () => {
  // Corte de red o plazo vencido (0), 5xx ilegible y respuesta 200 que no se entiende.
  for (const status of [0, 500, 502, 524, 200]) {
    assert.equal(readBooking(status, null).kind, 'uncertain', String(status));
  }
  // Un 429 o un 403 de la capa anterior al Worker no crearon nada.
  assert.deepEqual(readBooking(429, null), { kind: 'message', message: null, fallback: 'limit' });
  assert.deepEqual(readBooking(403, null), {
    kind: 'message',
    message: null,
    fallback: 'unavailable',
  });
});
