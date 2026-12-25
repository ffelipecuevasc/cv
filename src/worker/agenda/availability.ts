/*
 * GET /api/agenda/disponibilidad?categoria=<id>[&idioma=en] (E240-I02; ADR-139 y ADR-140).
 * - Responde `{ ok: true, zonaHoraria, duracionMinutos, dias: [{ fecha, horarios }] }` o
 *   `{ ok: false, estado, error }`, con `estado` en `apagada`, `metodo`, `categoria`, `limite` o
 *   `no_disponible`. No expone nada del calendario salvo los horarios libres.
 * - Orden de controles (ADR-140): interruptor, validación, límite por visitante y recién después la
 *   caché o Google.
 * - Una sola caché de 60 s para todas las categorías, solo con los rangos ocupados. Su clave no
 *   incluye los parámetros de la URL. Las reglas se recalculan en cada solicitud y un error nunca se
 *   guarda.
 * - Secretos (los configura Felipe; sin valores en el repositorio): AGENDA_ENABLED y los cuatro
 *   GOOGLE_* de google.ts. Binding AGENDA_RATE_LIMITER en wrangler.jsonc.
 */
import { SERVICE_CATEGORIES } from '../../data/service-categories.ts';
import { json } from '../contact.ts';
import { GOOGLE_SECRETS, GoogleError, queryBusy, type GoogleEnv } from './google.ts';
import {
  MEETING_MINUTES,
  TIME_ZONE,
  freeDays,
  searchWindow,
  type BusyRange,
  type SearchWindow,
} from './rules.ts';

/** Binding `ratelimits` de Workers. */
export interface RateLimiter {
  limit(options: { key: string }): Promise<{ success: boolean }>;
}

export interface AvailabilityEnv extends GoogleEnv {
  AGENDA_ENABLED?: string;
  AGENDA_RATE_LIMITER?: RateLimiter;
}

/** Lo que se usa de `caches.default` (Cache API). */
export interface BusyCache {
  match(request: Request): Promise<Response | undefined>;
  put(request: Request, response: Response): Promise<void>;
  delete(request: Request): Promise<boolean>;
}

export interface WorkerContext {
  waitUntil(promise: Promise<unknown>): void;
}

const CACHE_SECONDS = 60;
/** Solo nombra la entrada de la caché: pedida desde fuera, el Worker responde 404. */
const CACHE_PATH = '/api/agenda/ocupados';
/** Ventana del límite declarado en wrangler.jsonc. */
const LIMIT_PERIOD_SECONDS = 60;

type Lang = 'es' | 'en';

const MESSAGES = {
  es: {
    apagada: 'La agenda no está habilitada. Escríbeme a contacto@felipecuevas.dev.',
    metodo: 'Método no permitido.',
    categoria: 'La categoría no es válida.',
    limite: 'Hiciste demasiadas consultas seguidas. Espera un minuto y vuelve a intentarlo.',
    no_disponible:
      'No puedo mostrar los horarios en este momento. Inténtalo más tarde o escríbeme a contacto@felipecuevas.dev.',
  },
  en: {
    apagada: 'Scheduling is not enabled. Email me at contacto@felipecuevas.dev.',
    metodo: 'Method not allowed.',
    categoria: 'The category is not valid.',
    limite: 'Too many requests in a row. Wait a minute and try again.',
    no_disponible:
      'I cannot show the available times right now. Try again later or email me at contacto@felipecuevas.dev.',
  },
} as const satisfies Record<Lang, Record<string, string>>;

type State = keyof (typeof MESSAGES)['es'];

const fail = (lang: Lang, estado: State, status: number, headers?: Record<string, string>) =>
  json({ ok: false, estado, error: MESSAGES[lang][estado] }, status, headers);

/** Registro sin datos personales: solo códigos. */
const log = (detail: string) => console.error(`[agenda] ${detail}`);

/** Entrada de la caché: la reserva la borra para que el horario deje de verse libre. */
export const busyCacheKey = (request: Request) => new Request(new URL(CACHE_PATH, request.url));

/**
 * Identifica al visitante para el límite. En IPv6 usa el bloque /64 (los primeros 4 grupos), porque
 * una sola conexión dispone de muchísimas direcciones dentro de ese bloque.
 */
export function visitorKey(ip: string | null): string {
  if (!ip) return 'sin-ip';
  const mapped = /^::ffff:(\d+\.\d+\.\d+\.\d+)$/i.exec(ip);
  if (mapped) return mapped[1];
  if (!ip.includes(':')) return ip;

  // "::" abrevia uno o más grupos en cero: se reponen antes de cortar.
  const [head, tail] = ip.split('::');
  const left = head ? head.split(':') : [];
  const right = tail ? tail.split(':') : [];
  const zeros = tail === undefined ? 0 : Math.max(0, 8 - left.length - right.length);
  const groups = [...left, ...Array<string>(zeros).fill('0'), ...right];
  const prefix = groups.slice(0, 4).map((group) => (parseInt(group, 16) || 0).toString(16));
  return `${prefix.join(':')}::/64`;
}

/** Devuelve la respuesta de rechazo, o null si la solicitud puede seguir. */
async function applyLimit(request: Request, env: AvailabilityEnv, lang: Lang) {
  try {
    if (!env.AGENDA_RATE_LIMITER) throw new Error('sin binding');
    const ip = visitorKey(request.headers.get('CF-Connecting-IP'));
    const { success } = await env.AGENDA_RATE_LIMITER.limit({ key: `disponibilidad:${ip}` });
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

interface CachedBusy extends SearchWindow {
  busy: BusyRange[];
}

async function readCache(cache: BusyCache, key: Request, needed: SearchWindow) {
  try {
    const hit = await cache.match(key);
    if (!hit) return null;
    const saved = (await hit.json()) as CachedBusy;
    // Al cambiar el día, el tramo necesario puede salirse del guardado: ahí se consulta de nuevo.
    const covers = saved.timeMin <= needed.timeMin && saved.timeMax >= needed.timeMax;
    if (covers && Array.isArray(saved.busy)) return saved.busy;
  } catch {
    log('cache_lectura');
  }
  return null;
}

/** Rangos ocupados: de la caché si sirve y, si no, de Google. */
async function busyRanges(
  request: Request,
  env: AvailabilityEnv,
  ctx: WorkerContext,
  cache: BusyCache,
  needed: SearchWindow,
): Promise<BusyRange[]> {
  const key = busyCacheKey(request);
  const cached = await readCache(cache, key, needed);
  if (cached) return cached;

  const missing = GOOGLE_SECRETS.filter((name) => !env[name]);
  if (missing.length > 0) throw new GoogleError(`config_missing ${missing.join(',')}`);

  // Si Google falla, esto lanza y no se llega a guardar nada.
  const busy = await queryBusy(env as Required<GoogleEnv>, needed);
  const entry: CachedBusy = { ...needed, busy };
  const response = new Response(JSON.stringify(entry), {
    headers: {
      'Content-Type': 'application/json',
      'Cache-Control': `max-age=${CACHE_SECONDS}`,
    },
  });
  ctx.waitUntil(cache.put(key, response).catch(() => log('cache_escritura')));
  return busy;
}

/** `deps` solo lo usan las pruebas, para fijar la hora y simular la caché. */
export async function handleAvailability(
  request: Request,
  env: AvailabilityEnv,
  ctx: WorkerContext,
  deps: { now?: number; cache?: BusyCache } = {},
): Promise<Response> {
  const url = new URL(request.url);
  const lang: Lang = url.searchParams.get('idioma') === 'en' ? 'en' : 'es';

  // 1. Interruptor: solo "true" enciende.
  if (env.AGENDA_ENABLED !== 'true') return fail(lang, 'apagada', 503);

  // 2. Validación.
  if (request.method !== 'GET') return fail(lang, 'metodo', 405, { Allow: 'GET' });
  const category = url.searchParams.get('categoria');
  if (!SERVICE_CATEGORIES.some((valid) => valid === category)) {
    return fail(lang, 'categoria', 400);
  }

  // 3. Límite por visitante.
  const rejected = await applyLimit(request, env, lang);
  if (rejected) return rejected;

  // 4. Caché o Google, y las reglas con la hora de ahora.
  try {
    const now = deps.now ?? Date.now();
    const cache = deps.cache ?? (caches as unknown as { default: BusyCache }).default;
    const busy = await busyRanges(request, env, ctx, cache, searchWindow(now));
    return json({
      ok: true,
      zonaHoraria: TIME_ZONE,
      duracionMinutos: MEETING_MINUTES,
      dias: freeDays(now, busy),
    });
  } catch (error) {
    log(error instanceof GoogleError ? error.message : 'error_interno');
    return fail(lang, 'no_disponible', 503);
  }
}
