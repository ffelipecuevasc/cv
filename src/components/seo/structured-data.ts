/*
 * Constructores de datos estructurados schema.org (E40-I03, AT-006, ADR-001, ADR-053).
 * - Person y WebSite con @id estables compartidos entre /es/ y /en/: son la misma entidad
 *   en las dos versiones. Se conservan los @id del sitio antiguo (`main:index.html`). Por eso
 *   su `url` es fija, la de x-default (/es/): un @id no declara dos url distintas (ADR-155).
 * - ProfilePage, en cambio, es uno por idioma (@id `<página>#perfil`) y apunta a las dos.
 * - `hasCredential` se genera desde src/data/certifications.ts: nunca se escribe a mano,
 *   así que coincide con la cifra del hero (ADR-053).
 * - `sameAs` y el correo salen de social-links.ts (ADR-044).
 * - Los idiomas se declaran con su código BCP 47 (`es-CL`, `en-US`), sin objetos Language.
 * Funciones puras: reciben todo por parámetro para poder verificarlas fuera de Astro.
 */
import { certifications, type CertificationIssuer } from '../../data/certifications';
import { socialLinks } from '../layout/social-links';
import { langCodes, type Lang } from '../../i18n/lang';
import { getRoute } from '../../i18n/routes';

/** Emisor de cada credencial. Si se agrega un emisor a los datos, TypeScript exige sumarlo aquí. */
export const issuerOrganizations: Record<CertificationIssuer, { name: string; url: string }> = {
  oracle: { name: 'Oracle', url: 'https://www.oracle.com' },
  aws: { name: 'Amazon Web Services', url: 'https://aws.amazon.com' },
  'python-institute': { name: 'Python Institute', url: 'https://pythoninstitute.org' },
  anthropic: { name: 'Anthropic', url: 'https://www.anthropic.com' },
};

// Nombres propios de instituciones: no se traducen (ADR-025).
const inacap = 'Universidad Tecnológica de Chile INACAP';
const iplacex = 'Instituto Profesional IPLACEX';
const duoc = 'Instituto Profesional Duoc UC';
const university = (name: string) => ({ '@type': 'CollegeOrUniversity', name });

export interface PersonContent {
  jobTitle: string[];
  description: string;
  knowsAbout: string[];
  contactType: string;
}

export interface StructuredDataContext {
  lang: Lang;
  /** Dominio del sitio (`Astro.site`). */
  site: URL;
  /** Ruta de la portada del idioma, con barra final (por ejemplo `/es/`). */
  homePath: string;
  /** Ruta de la página de contacto del idioma, con barra final. */
  contactPath: string;
  /** URL absoluta del retrato. */
  image: string;
}

const absolute = (site: URL, path: string) => new URL(path, site).href;

/** @id estables: iguales en /es/ y /en/ y en todas las páginas del sitio. */
export const entityIds = (site: URL) => ({
  person: absolute(site, '/#felipe-cuevas'),
  website: absolute(site, '/#sitio'),
});

/** `url` de Person y WebSite en los dos idiomas: la portada de x-default (ADR-155). */
const entityUrl = (site: URL) => absolute(site, getRoute('home', 'es'));

/** Correo de contacto, tomado de las redes del sitio. */
export const contactEmail = (): string => {
  const link = socialLinks.find((item) => item.icon === 'email');
  if (!link) throw new Error('Falta el correo en social-links.ts');
  return link.href.replace(/^mailto:/, '');
};

/** Credenciales de Person derivadas de los datos de certificaciones. */
export const buildCredentials = () =>
  certifications.map((certification) => ({
    '@type': 'EducationalOccupationalCredential',
    name: certification.name,
    credentialCategory: 'certificate',
    recognizedBy: {
      '@type': 'Organization',
      ...issuerOrganizations[certification.issuer],
    },
    url: certification.url,
    dateCreated: certification.issuedAt,
  }));

export const buildPerson = (context: StructuredDataContext, content: PersonContent) => {
  const { site, contactPath, image } = context;
  const email = contactEmail();
  const languages = Object.values(langCodes);
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': entityIds(site).person,
    name: 'Felipe Cuevas',
    url: entityUrl(site),
    email,
    image,
    jobTitle: content.jobTitle,
    description: content.description,
    nationality: { '@type': 'Country', name: 'Chile' },
    knowsLanguage: languages,
    knowsAbout: content.knowsAbout,
    alumniOf: [university(inacap), university(iplacex)],
    worksFor: [university(inacap), university(duoc), university(iplacex)],
    sameAs: socialLinks.filter((link) => link.external).map((link) => link.href),
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: content.contactType,
      email,
      url: absolute(site, contactPath),
      availableLanguage: languages,
    },
    hasCredential: buildCredentials(),
  };
};

/**
 * Person de Educación (E50-I02): misma entidad que la portada (mismo @id), con las credenciales
 * derivadas de los datos. `url` es la misma que en el Person de Inicio (ADR-155).
 */
export const buildEducationPerson = (site: URL) => ({
  '@context': 'https://schema.org',
  '@type': 'Person',
  '@id': entityIds(site).person,
  name: 'Felipe Cuevas',
  url: entityUrl(site),
  alumniOf: [university(inacap), university(iplacex), university('Universidad de Chile')],
  hasCredential: buildCredentials(),
});

export const buildWebSite = (context: StructuredDataContext) => {
  const { site } = context;
  const ids = entityIds(site);
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': ids.website,
    url: entityUrl(site),
    name: 'Felipe Cuevas',
    inLanguage: Object.values(langCodes),
    author: { '@id': ids.person },
  };
};

/**
 * ProfilePage de la portada del idioma (ADR-155). Sin `dateCreated` ni `dateModified` mientras
 * no haya una fecha real (mismo criterio que `lastmod`, ADR-094).
 */
export const buildProfilePage = (context: StructuredDataContext) => {
  const { lang, site, homePath } = context;
  const ids = entityIds(site);
  const page = absolute(site, homePath);
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    '@id': `${page}#perfil`,
    url: page,
    inLanguage: langCodes[lang],
    mainEntity: { '@id': ids.person },
    isPartOf: { '@id': ids.website },
  };
};

export interface ServiceContent {
  /** Ancla de la franja: `s<número>`. */
  anchor: string;
  name: string;
  /** La misma descripción que se ve en la página. */
  description: string;
}

export interface ServicesContext {
  site: URL;
  contactPath: string;
  /** Ruta de la página de servicio, con barra final. */
  pagePath: string;
  /** Nombre de la categoría. */
  serviceType: string;
  /** Países atendidos (Chile y Estados Unidos, ADR-161). */
  countries: string[];
  region: string;
}

/**
 * Un `Service` por servicio (E230-I02, ADR-136), sin `Offer` mientras no haya precios.
 * `availableLanguage` no es propiedad de `Service`: va en su canal (`availableChannel`).
 */
export const buildServices = (context: ServicesContext, services: ServiceContent[]) => {
  const { site, contactPath, pagePath, serviceType, countries, region } = context;
  const page = absolute(site, pagePath);
  return {
    '@context': 'https://schema.org',
    '@graph': services.map((service) => ({
      '@type': 'Service',
      '@id': `${page}#${service.anchor}`,
      url: `${page}#${service.anchor}`,
      name: service.name,
      description: service.description,
      serviceType,
      provider: {
        '@type': 'Person',
        '@id': entityIds(site).person,
        name: 'Felipe Cuevas',
        url: entityUrl(site),
      },
      areaServed: [
        ...countries.map((name) => ({ '@type': 'Country', name })),
        { '@type': 'Place', name: region },
      ],
      availableChannel: {
        '@type': 'ServiceChannel',
        serviceUrl: absolute(site, contactPath),
        availableLanguage: Object.values(langCodes),
      },
    })),
  };
};

/** Serializa para un <script type="application/ld+json">: `<` escapado para no cerrar la etiqueta. */
export const serializeJsonLd = (data: object): string =>
  JSON.stringify(data).replace(/</g, '\\u003c');

export interface BreadcrumbItem {
  /** Nombre en el idioma de la página. */
  name: string;
  /** Ruta de la página, con barra final. */
  path: string;
}

/**
 * BreadcrumbList de las páginas de servicio (E210-I10): Inicio y la página actual. «Servicios»
 * no va porque no tiene página y Google exige URL en los elementos intermedios.
 */
export const buildBreadcrumbs = (site: URL, items: BreadcrumbItem[]) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map((item, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: item.name,
    item: absolute(site, item.path),
  })),
});
