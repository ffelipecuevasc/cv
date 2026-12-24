/*
 * Datos de las páginas de servicio (E230-I02, ADR-136 y ADR-137). Los textos viven en
 * src/content/services/: una entrada por categoría y shared.json. `{teachingYears}` en la bajada
 * sale de stats.json (ADR-053), así que la cifra no se escribe dos veces.
 */
import { getCollection, getEntry, type CollectionEntry } from 'astro:content';
import { getStat } from '../../data/stats';
import type { Lang } from '../../i18n/lang';

export type ServiceCategory = CollectionEntry<'services'>['data']['category'];
export type ServicePageData = CollectionEntry<'services'>['data'];
export type ServiceItem = ServicePageData['services'][number];
export type ServicesShared = CollectionEntry<'servicesShared'>['data'];

export async function getServicesShared(): Promise<ServicesShared> {
  const shared = (await getEntry('servicesShared', 'shared'))?.data;
  if (!shared) throw new Error('Falta src/content/services/shared.json');
  return shared;
}

export async function getServicePage(category: ServiceCategory, lang: Lang) {
  const data = (await getEntry('services', category))?.data;
  if (!data) throw new Error(`Falta src/content/services/${category}.json`);
  if (data.category !== category) {
    throw new Error(`${category}.json declara la categoría "${data.category}"`);
  }
  const { value } = await getStat('teaching-years');
  const lead = data.header.lead[lang].replaceAll('{teachingYears}', String(value));
  const seo = (await getCollection('pages')).find((entry) => entry.data.route === data.route);
  if (!seo) throw new Error(`Falta la entrada de SEO de ${data.route} en src/content/pages/`);
  return { data, lead, seo: seo.data };
}
