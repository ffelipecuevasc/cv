/*
 * Enlaces de la columna de navegación del pie (DESIGN.md 7.9, ADR-057): una lista propia
 * y corta, distinta del menú completo de nav-items.ts. "Experiencia" lleva a la página
 * Resumen y "Servicios" a Desarrollo de Software, porque no hay página índice (ADR-138). El
 * séptimo enlace, "Política de privacidad" (`t.footer.privacy`), va al final de la lista
 * (E155-I01, ADR-035) y aparece en el pie de todas las páginas.
 */
import type { NavLink } from './nav-items';
import type { useTranslations } from '../../i18n/ui';

export const getFooterLinks = (t: ReturnType<typeof useTranslations>): NavLink[] => [
  { key: 'home', label: t.nav.home },
  { key: 'education', label: t.nav.education },
  { key: 'experience', label: t.nav.experience },
  { key: 'resources', label: t.nav.resources },
  { key: 'servicesDevelopment', label: t.nav.services },
  { key: 'contact', label: t.nav.contact },
  { key: 'privacy', label: t.footer.privacy },
];

/**
 * El CV es un PDF por idioma (ADR-161, sustituye en parte a ADR-017 y ADR-050): el de español
 * mantiene su URL de siempre y el de inglés vive al lado, con el sufijo `_EN`. Vive en el pie.
 */
const cvFiles = {
  es: 'CV_Felipe_Cuevas_2026.pdf',
  en: 'CV_Felipe_Cuevas_2026_EN.pdf',
} as const;

export const getCv = (lang: keyof typeof cvFiles) => ({
  href: `/static/${cvFiles[lang]}`,
  file: cvFiles[lang],
});
