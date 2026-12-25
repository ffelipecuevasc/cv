/*
 * Validación de la reserva (E240-I03; ADR-139 y ADR-140). Módulo puro, sin nada propio del Worker:
 * lo usan POST /api/agenda/reservar y lo usará el formulario (I05), con los mismos límites.
 * - La del servidor es la que gobierna; la del navegador es comodidad.
 * - El teléfono sigue la regla de ADR-139 (E.164): «+», código de país y de 8 a 15 dígitos en total.
 */
import { PRIVACY_POLICY_VERSION } from '../../data/privacy-policy.ts';
import { SERVICE_CATEGORIES } from '../../data/service-categories.ts';

/** Topes de cada campo: los mismos para el `maxlength` del formulario. */
export const BOOKING_LIMITS = {
  nombre: 120,
  telefono: 30,
  correo: 254,
  empresa: 150,
  asunto: 100,
  nota: 1000,
} as const;

export const TURNSTILE_TOKEN_MAX = 2048;

/** Mismo patrón de Contacto (src/worker/contact.ts). */
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
/** El código de un país nunca empieza en 0. */
const PHONE = /^\+[1-9]\d{7,14}$/;
const PHONE_SEPARATORS = /[\s().-]/g;
/** Instante en UTC, como los que entrega la disponibilidad. */
const INSTANT = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(\.\d{1,3})?Z$/;

export type BookingField = keyof typeof BOOKING_LIMITS;
export type FieldError = 'faltan' | 'largo' | 'correo' | 'telefono';
export type BookingError =
  FieldError | 'formato' | 'categoria' | 'horario' | 'consentimiento' | 'politica' | 'humano';

export type ServiceCategory = (typeof SERVICE_CATEGORIES)[number];

export interface BookingData {
  nombre: string;
  /** Ya normalizado: «+» y dígitos. */
  telefono: string;
  correo: string;
  empresa: string;
  categoria: ServiceCategory;
  asunto: string;
  /** Vacía si la persona no escribió nada. */
  nota: string;
  /** Inicio pedido, en milisegundos UTC. */
  inicio: number;
  idioma: 'es' | 'en';
  turnstileToken: string;
}

/** Teléfono sin separadores, o null si no cumple el formato internacional. */
export function normalizePhone(value: string): string | null {
  const compact = value.replace(PHONE_SEPARATORS, '');
  return PHONE.test(compact) ? compact : null;
}

/** Quita los caracteres de control. Solo la nota conserva los saltos de línea. */
export function cleanText(value: string, multiline = false): string {
  const unified = value.replace(/\r\n?/g, '\n');
  // eslint-disable-next-line no-control-regex -- quitar controles es justo el objetivo
  const controls = multiline ? /[\u0000-\u0009\u000B-\u001F\u007F]/g : /[\u0000-\u001F\u007F]+/g;
  return unified.replace(controls, ' ').trim();
}

/** Error de un campo ya limpio, o null si está bien. */
export function fieldError(field: BookingField, value: string): FieldError | null {
  if (!value) return field === 'nota' ? null : 'faltan';
  if (value.length > BOOKING_LIMITS[field]) return 'largo';
  if (field === 'correo' && !EMAIL.test(value)) return 'correo';
  if (field === 'telefono' && !normalizePhone(value)) return 'telefono';
  return null;
}

export type BookingValidation = { ok: true; data: BookingData } | { ok: false; key: BookingError };

/** Valida el JSON completo. No mira las reglas de horario ni Turnstile: eso es del servidor. */
export function validateBooking(input: unknown): BookingValidation {
  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    return { ok: false, key: 'formato' };
  }
  const raw = input as Record<string, unknown>;
  const text = (name: string) =>
    typeof raw[name] === 'string' ? cleanText(raw[name] as string, name === 'nota') : '';

  const values = Object.fromEntries(
    Object.keys(BOOKING_LIMITS).map((field) => [field, text(field)]),
  ) as Record<BookingField, string>;
  const categoria = text('categoria');
  const inicio = text('inicio');

  const errors = (Object.keys(BOOKING_LIMITS) as BookingField[]).map((field) =>
    fieldError(field, values[field]),
  );
  // Primero lo que falta, después los largos y al final los formatos.
  if (errors.includes('faltan') || !categoria || !inicio) return { ok: false, key: 'faltan' };
  if (errors.includes('largo')) return { ok: false, key: 'largo' };
  const format = errors.find((error) => error !== null);
  if (format) return { ok: false, key: format };

  const category = SERVICE_CATEGORIES.find((valid) => valid === categoria);
  if (!category) return { ok: false, key: 'categoria' };
  const start = INSTANT.test(inicio) ? Date.parse(inicio) : NaN;
  if (Number.isNaN(start)) return { ok: false, key: 'horario' };

  if (raw.consentimiento !== true) return { ok: false, key: 'consentimiento' };
  if (raw.versionPolitica !== PRIVACY_POLICY_VERSION) return { ok: false, key: 'politica' };

  const turnstileToken = text('turnstileToken');
  if (!turnstileToken || turnstileToken.length > TURNSTILE_TOKEN_MAX) {
    return { ok: false, key: 'humano' };
  }

  return {
    ok: true,
    data: {
      ...values,
      telefono: normalizePhone(values.telefono) as string,
      categoria: category,
      inicio: start,
      idioma: raw.idioma === 'en' ? 'en' : 'es',
      turnstileToken,
    },
  };
}
