/*
 * Lo que la reserva escribe (E240-I03; ADR-140, opción «A+»): el evento de Google Calendar y el
 * correo a Felipe.
 * - La persona invitada solo ve un título y una descripción fijos, en su idioma. Ningún texto que
 *   haya escrito, ni su nombre, llega a un campo visible: así la agenda no sirve para mandarle texto
 *   o enlaces a un tercero desde la cuenta de Felipe.
 * - Sus datos y la evidencia del consentimiento quedan como respaldo en extendedProperties.private
 *   del mismo evento (nunca en `shared`), y completos en el correo a Felipe.
 * - Google recorta sin avisar los valores de más de 1.024 caracteres: los largos se reparten en
 *   varias propiedades (agendaNota, agendaNota2…).
 */
import { PRIVACY_POLICY_VERSION } from '../../data/privacy-policy.ts';
import type { AgendaCategory } from '../../data/service-categories.ts';
import { MEETING_MINUTES, TIME_ZONE } from './rules.ts';
import type { BookingData } from './validation.ts';

/** Marca que distingue las reservas del resto del calendario. */
export const RESERVATION_MARKER = { key: 'agenda', value: 'reserva' } as const;
/** Código al azar de cada solicitud: permite reconocer el evento si la respuesta se pierde. */
export const REQUEST_KEY = 'agendaSolicitud';

/**
 * Los de servicio, los mismos del menú (src/i18n/ui.ts); «General», el de Contacto
 * (src/content/contact/page.json). Una prueba comprueba que coincidan.
 */
export const CATEGORY_NAMES = {
  desarrollo: { es: 'Desarrollo de Software', en: 'Software Development' },
  ia: { es: 'Asesoría de IA', en: 'AI Consulting' },
  capacitacion: { es: 'Capacitación', en: 'Training' },
  general: { es: 'General', en: 'General' },
} as const satisfies Record<AgendaCategory, { es: string; en: string }>;

const VISIBLE = {
  es: {
    summary: (category: string) => `Reunión ${MEETING_MINUTES} min · ${category} · Felipe Cuevas`,
    description:
      'Reunión de 15 minutos con Felipe Cuevas por Google Meet, solicitada desde felipecuevas.dev.\n\n' +
      'Si no pediste esta reunión, rechaza la invitación. Si tienes dudas, escribe a contacto@felipecuevas.dev.',
  },
  en: {
    summary: (category: string) => `${MEETING_MINUTES}-min meeting · ${category} · Felipe Cuevas`,
    description:
      '15-minute Google Meet meeting with Felipe Cuevas, requested at felipecuevas.dev.\n\n' +
      'If you did not request this meeting, decline the invitation. If you have any questions, email contacto@felipecuevas.dev.',
  },
} as const;

const chileMoment = new Intl.DateTimeFormat('es-CL', {
  dateStyle: 'full',
  timeStyle: 'long',
  timeZone: TIME_ZONE,
});

/** Fecha y hora en Chile y en UTC. */
const moment = (instant: number) =>
  `${chileMoment.format(instant)} (${new Date(instant).toISOString()})`;

/** Id que sale del horario: dos reservas del mismo horario chocan en Google (base32hex). */
export const eventId = (start: number, attempt: number) =>
  `agenda${new Date(start).toISOString().replace(/\D/g, '').slice(0, 12)}v${attempt}`;

/** Sin `<` ni `>`, para que nada se lea como HTML (ADR-140). */
const withoutTags = (value: string) => value.replaceAll('<', '‹').replaceAll('>', '›');

/** Bajo los 1.024 de Google aunque contara bytes en vez de caracteres. */
const VALUE_BYTES = 1000;
const encoder = new TextEncoder();

/** Parte un texto en trozos que Google no recorta, sin cortar caracteres por la mitad. */
export function splitValue(value: string): string[] {
  const parts = [''];
  let bytes = 0;
  for (const char of value) {
    const size = encoder.encode(char).length;
    if (bytes + size > VALUE_BYTES) {
      parts.push('');
      bytes = 0;
    }
    parts[parts.length - 1] += char;
    bytes += size;
  }
  return parts;
}

/** Propiedades privadas del evento: las ve el calendario de Felipe, no la persona invitada. */
export function privateData(data: BookingData, solicitud: string, acceptedAt: number) {
  const properties: Record<string, string> = {
    [RESERVATION_MARKER.key]: RESERVATION_MARKER.value,
    [REQUEST_KEY]: solicitud,
  };
  const values = {
    agendaNombre: data.nombre,
    agendaTelefono: data.telefono,
    agendaEmpresa: data.empresa,
    agendaCategoria: data.categoria,
    agendaAsunto: data.asunto,
    agendaNota: data.nota,
    agendaIdioma: data.idioma === 'en' ? 'en-US' : 'es-CL',
    agendaConsentimiento: 'aceptó la política de privacidad',
    agendaPolitica: PRIVACY_POLICY_VERSION,
    agendaAceptado: moment(acceptedAt),
  };
  for (const [key, value] of Object.entries(values)) {
    if (!value) continue;
    splitValue(withoutTags(value)).forEach((part, index) => {
      properties[index === 0 ? key : `${key}${index + 1}`] = part;
    });
  }
  return properties;
}

export function buildEvent(
  data: BookingData,
  ids: { id: string; requestId: string; solicitud: string; acceptedAt: number },
) {
  const texts = VISIBLE[data.idioma];
  const at = (instant: number) => ({
    dateTime: new Date(instant).toISOString(),
    timeZone: TIME_ZONE,
  });
  return {
    id: ids.id,
    summary: texts.summary(CATEGORY_NAMES[data.categoria][data.idioma]),
    description: texts.description,
    start: at(data.inicio),
    end: at(data.inicio + MEETING_MINUTES * 60_000),
    // Sin displayName: el nombre que escribió la persona no va en ningún campo visible.
    attendees: [{ email: data.correo }],
    guestsCanInviteOthers: false,
    guestsCanModify: false,
    guestsCanSeeOtherGuests: false,
    conferenceData: {
      createRequest: {
        requestId: ids.requestId,
        conferenceSolutionKey: { type: 'hangoutsMeet' },
      },
    },
    extendedProperties: { private: privateData(data, ids.solicitud, ids.acceptedAt) },
  };
}

export type NoticeFlag = 'REVISAR' | 'SIN ENLACE DE MEET';

const WARNINGS: Record<NoticeFlag, string> = {
  REVISAR:
    'No se pudo confirmar si el evento se creó. Revisa tu calendario y escríbele a la persona.',
  'SIN ENLACE DE MEET': 'Google no creó el enlace de Meet. Envíalo a mano.',
};

/** Correo que recibe Felipe, en texto plano y con todos los datos (ADR-035). */
export function buildNotice(
  data: BookingData,
  details: { eventId: string; meet: string | null; acceptedAt: number; flag?: NoticeFlag },
) {
  const { flag } = details;
  const category = CATEGORY_NAMES[data.categoria].es;
  const subject = `[Agenda]${flag ? `[${flag}]` : ''} ${category} — ${data.nombre}`;
  const text = [
    ...(flag ? [WARNINGS[flag], ''] : []),
    `Inicio: ${moment(data.inicio)}`,
    `Categoría: ${category}`,
    `Nombre: ${data.nombre}`,
    `Correo: ${data.correo}`,
    `Teléfono: ${data.telefono}`,
    `Empresa: ${data.empresa}`,
    `Asunto: ${data.asunto}`,
    `Idioma: ${data.idioma === 'en' ? 'en-US' : 'es-CL'}`,
    `Meet: ${details.meet ?? 'sin enlace todavía'}`,
    `Id del evento: ${details.eventId}`,
    '',
    'Nota:',
    data.nota || '(sin nota)',
    '',
    '— Consentimiento (Ley 21.719, ADR-035) —',
    'Aceptó la política de privacidad: sí',
    `Versión de la política: ${PRIVACY_POLICY_VERSION}`,
    `Fecha y hora: ${moment(details.acceptedAt)}`,
  ].join('\n');
  return { subject, text };
}
