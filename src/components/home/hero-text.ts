/*
 * Utilidades de texto del hero y la banda (E40-I01): énfasis de los párrafos, cifra de
 * certificaciones y números con separador de miles.
 * E210-I10 (DESIGN.md 7.18): enlaces internos escritos en el texto, `[texto](@clave)` y
 * `[texto](@clave#ancla)`, con la clave del mapa de rutas (ADR-020).
 */
import { langCodes, type Lang } from '../../i18n/lang';
import { getRoute, routePaths, type AnyRouteKey } from '../../i18n/routes';
import { certificationCount } from '../../data/certifications';

export interface TextPart {
  text: string;
  strong: boolean;
}

export interface LinkPart {
  text: string;
  /** Solo en los enlaces: ruta de la página en el idioma pedido. */
  href?: string;
}

export type RichPart = TextPart & LinkPart;

const LINK_MARK = /(\[[^\]]+\]\(@[^)\s]+\))/;
const LINK_FIELDS = /^\[([^\]]+)\]\(@([^)\s]+)\)$/;

/**
 * Ruta de `clave` o `clave#ancla` en un idioma. Una clave que no está en el mapa corta el build:
 * nunca queda un enlace roto.
 */
export const internalHref = (target: string, lang: Lang): string => {
  const [key, anchor] = target.split('#');
  if (!routePaths(key as AnyRouteKey)?.[lang]) {
    throw new Error(`Enlace interno: la clave de ruta «${key}» no existe (src/i18n/routes.ts)`);
  }
  const path = getRoute(key as AnyRouteKey, lang);
  return anchor ? `${path}#${anchor}` : path;
};

/** Parte las marcas de enlace de un texto sin énfasis. Una marca mal escrita corta el build. */
export const splitLinks = (source: string, lang: Lang): LinkPart[] =>
  source
    .split(LINK_MARK)
    .filter((piece) => piece !== '')
    .map((piece) => {
      const link = LINK_FIELDS.exec(piece);
      if (link) return { text: link[1], href: internalHref(link[2], lang) };
      if (piece.includes('](@')) throw new Error(`Marca de enlace mal escrita: «${piece}»`);
      return { text: piece };
    });

/** Énfasis y enlaces: un enlace dentro de un énfasis se escribe `**[texto](@clave)**`. */
export const parseRichText = (source: string, lang: Lang): RichPart[] =>
  source
    .split('**')
    .flatMap((segment, index) =>
      splitLinks(segment, lang).map((part) => ({ ...part, strong: index % 2 === 1 })),
    );

/**
 * Parte `**texto**` en segmentos con y sin énfasis (el contenido no lleva HTML). No pinta enlaces:
 * el texto que los lleve usa `parseRichText`, y si no, el build se corta.
 */
export const parseEmphasis = (source: string): TextPart[] => {
  if (source.includes('](@')) {
    throw new Error(`Este texto lleva un enlace y se pinta sin enlaces: «${source.slice(0, 80)}»`);
  }
  return source
    .split('**')
    .map((text, index) => ({ text, strong: index % 2 === 1 }))
    .filter((part) => part.text !== '');
};

/**
 * Reemplaza `{certifications}` por la cifra derivada de los datos (ADR-053): el número
 * exacto bajo 10 y "más de N" desde 10.
 */
export const fillCertificationCount = (source: string, moreThan: string): string => {
  const { value, plus } = certificationCount();
  return source.replaceAll('{certifications}', plus ? `${moreThan} ${value}` : String(value));
};

/** Número con separador de miles según el idioma (es-CL "2.000", en-US "2,000"). */
export const formatNumber = (value: number, lang: Lang): string =>
  new Intl.NumberFormat(langCodes[lang], { useGrouping: 'always' }).format(value);
