/*
 * Datos de la página Recursos (E130-I01, ADR-079). Los recursos viven en
 * src/content/resources/items.json con el id numérico de main; cada ruta, en page.json, solo guarda
 * el orden de sus pasos (E200-I14: una lista de rutas, cada una con su página). Si un paso no existe o no tiene etapa, `pnpm build` falla.
 */
import { getCollection, getEntry, type CollectionEntry } from 'astro:content';

export type Resource = CollectionEntry<'resources'>['data'] & { id: number };

export async function getResourcesPage() {
  const page = (await getEntry('resourcesPage', 'page'))?.data;
  if (!page) throw new Error('Falta src/content/resources/page.json');
  return page;
}

export async function getResources(): Promise<Resource[]> {
  const entries = await getCollection('resources');
  // Un recurso de tipo artículo debe apuntar a un artículo de articles.json (ADR-130).
  const articles = new Set((await getCollection('articles')).map((a) => a.id));
  const missing = entries.find((e) => e.data.article && !articles.has(e.data.article));
  if (missing) throw new Error(`El recurso ${missing.id} apunta a un artículo que no existe`);
  return entries.map((entry) => ({ ...entry.data, id: Number(entry.id) }));
}

type RouteData = Awaited<ReturnType<typeof getResourcesPage>>['routes'][number];

/** Pasos de una ruta agrupados por etapa, en el orden de `steps` (numeración de corrido). */
async function withStages(route: RouteData) {
  const byId = new Map((await getResources()).map((r) => [r.id, r]));
  const steps = route.steps.map((id, index) => {
    const resource = byId.get(id);
    if (!resource) throw new Error(`El paso ${id} de la ruta ${route.id} no existe en items.json`);
    if (!resource.stage) throw new Error(`El paso ${id} de la ruta ${route.id} no tiene etapa`);
    return { ...resource, number: index + 1 };
  });
  const stages = route.stages.map((stage, index) => ({
    ...stage,
    number: index,
    steps: steps.filter((step) => step.stage === stage.id),
  }));
  // Cada etapa es un bloque seguido y ninguna queda vacía.
  const order = steps.map((step) => step.stage);
  const blocks = order.filter((stage, i) => i === 0 || stage !== order[i - 1]);
  if (blocks.length !== stages.length || stages.some((s) => s.steps.length === 0)) {
    throw new Error(
      `Cada etapa de la ruta ${route.id} debe tener sus pasos seguidos y al menos uno`,
    );
  }
  return { route, stages, total: steps.length };
}

export type RouteWithStages = Awaited<ReturnType<typeof withStages>>;

/** Todas las rutas de aprendizaje con sus etapas (E200-I14, ADR-122), en el orden de page.json. */
export async function getRoutes(): Promise<RouteWithStages[]> {
  const { routes } = await getResourcesPage();
  return Promise.all(routes.map(withStages));
}

/** Un archivo local se descarga; un artículo abre su página; el resto abre en otra pestaña. */
export const isLocal = (url: string | undefined) => Boolean(url?.startsWith('/static/'));

export const fill = (text: string, values: Record<string, string | number>) =>
  text.replace(/\{(\w+)\}/g, (match, key: string) => String(values[key] ?? match));

/** Temáticas en el orden de page.json, con sus recursos por id. Falla si una queda vacía. */
export async function getThemes() {
  const { themes } = await getResourcesPage();
  const resources = (await getResources()).filter((r) => r.theme).sort((a, b) => a.id - b.id);
  const known = new Set(themes.groups.map((g) => g.id));
  const orphan = resources.find((r) => !known.has(r.theme as string));
  if (orphan) throw new Error(`El recurso ${orphan.id} tiene una temática que no existe`);
  const groups = themes.groups.map((group) => ({
    ...group,
    items: resources.filter((r) => r.theme === group.id),
  }));
  if (groups.some((g) => g.items.length === 0)) throw new Error('Una temática quedó vacía');
  return { ...themes, groups };
}

/** Peso legible en base 1.024, como lo muestra Windows: «6,0 MB» / «6.0 MB», «136 KB». */
export function formatBytes(bytes: number, lang: 'es' | 'en'): string {
  const locale = lang === 'es' ? 'es-CL' : 'en-US';
  const mb = bytes / 1024 ** 2;
  if (mb >= 1) {
    return `${mb.toLocaleString(locale, { minimumFractionDigits: 1, maximumFractionDigits: 1 })} MB`;
  }
  return `${Math.max(1, Math.round(bytes / 1024)).toLocaleString(locale)} KB`;
}

export type Article = CollectionEntry<'articles'>['data'] & { id: string };

/**
 * Nombre accesible del botón de descarga del artículo (E210-I04, ADR-132; DESIGN.md 7.3): empieza
 * con el texto visible y suma versión y peso en KB (de los bytes medidos en Releases).
 */
export function downloadName(article: Article, lang: 'es' | 'en'): string {
  if (!article.source || !article.actions)
    throw new Error(`El artículo ${article.id} no tiene descarga`);
  const { version, downloadSize } = article.source;
  const size = downloadSize ? `, ${Math.round(downloadSize / 1024)} KB` : '';
  return `${article.actions.download[lang]} (${version}${size})`;
}

/** Artículos de la bóveda (E210-I02, ADR-130), en el orden de articles.json. */
export async function getArticles(): Promise<Article[]> {
  const entries = await getCollection('articles');
  return entries.map((entry) => ({ ...entry.data, id: entry.id }));
}

/** Parte un texto en trozos normales y `código` (entre comillas invertidas). */
export const splitCode = (text: string) =>
  text.split('`').map((part, index) => ({ part, code: index % 2 === 1 }));
