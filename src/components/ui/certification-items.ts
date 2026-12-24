/*
 * Certificaciones listas para mostrar (E230-I03, ADR-151): las usan el marco de Educación y el
 * bloque «Credenciales» de las páginas de servicio. La lista sigue siendo solo
 * src/data/certifications.ts (ADR-053).
 */
import type { ImageMetadata } from 'astro';
import { certifications, type CertificationCategory } from '../../data/certifications';
import { issuerOrganizations } from '../seo/structured-data';
import { langCodes, type Lang } from '../../i18n/lang';

const badges = import.meta.glob<{ default: ImageMetadata }>('../../assets/badges/*.png', {
  eager: true,
});

const badgeFor = (badge: string): ImageMetadata => {
  const source = badges[`../../assets/badges/${badge}.png`];
  if (!source) throw new Error(`Falta la insignia ${badge}`);
  return source.default;
};

/** Credenciales de una categoría, en el orden de `position`. */
export const getCertificationItems = (category: CertificationCategory, lang: Lang) => {
  const monthYear = new Intl.DateTimeFormat(langCodes[lang], {
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  });
  return certifications
    .filter((item) => item.category === category)
    .sort((a, b) => a.position - b.position)
    .map((item) => ({
      id: item.id,
      name: item.name,
      issuer: issuerOrganizations[item.issuer].name,
      date: item.issuedAt.slice(0, 7),
      dateLabel: monthYear.format(new Date(`${item.issuedAt.slice(0, 7)}-01T00:00:00Z`)),
      skills: item.skills[lang],
      description: item.description[lang],
      url: item.url,
      image: badgeFor(item.badge),
    }));
};

export type CertificationItem = ReturnType<typeof getCertificationItems>[number];
