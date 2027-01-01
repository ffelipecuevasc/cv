/*
 * Colecciones de contenido bilingüe (E30-I02, ADR-048).
 * Todo texto visible se declara con `localized()`: un objeto { es, en } donde ambos
 * idiomas son obligatorios y no vacíos. Una entrada incompleta hace fallar
 * `pnpm build` y `pnpm check` (prueba de paridad, AT-026).
 * Cada épica de página agrega aquí su colección (testimonios, certificaciones, etc.).
 */
import { defineCollection } from 'astro:content';
import type { ImageFunction } from 'astro/content/config';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { routes } from './i18n/routes';
import {
  strokeIcons,
  symbolIcons,
  type StrokeIconName,
  type SymbolIconName,
} from './components/ui/icons';
import { SERVICE_CATEGORIES } from './data/service-categories';
import { PLAN_CODES } from './data/training-plans';

/** Texto con paridad obligatoria es-CL / en-US. */
export const localized = () =>
  z
    .object({
      es: z.string().trim().min(1, 'Falta el texto es-CL'),
      en: z.string().trim().min(1, 'Falta el texto en-US'),
    })
    .strict();

// Metadatos de SEO por página. El id del archivo debe ser una clave del mapa de rutas.
// `ogImageAlt` es el texto alternativo de la imagen Open Graph (la imagen no lleva texto).
const pages = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/pages' }),
  schema: z.object({
    route: z.enum(Object.keys(routes) as [keyof typeof routes, ...(keyof typeof routes)[]]),
    title: localized(),
    description: localized(),
    ogImageAlt: localized().optional(),
  }),
});

/*
 * Hero de la portada (E40-I01, simplificado en E40-I04: sin llamados a la acción ni métricas,
 * ADR-058). Un archivo por perfil en src/content/hero/profiles/. El id
 * del archivo es el valor de `perfil-hero` y de `?perfil=` (ADR-023): `instructor`,
 * `docente` y `desarrollador`; es un valor de dominio que no se traduce (ADR-025).
 *
 * Párrafos: `**texto**` marca énfasis. `{certifications}` se reemplaza con la cifra
 * derivada de src/data/certifications.ts (ADR-053); no se escribe esa cifra a mano.
 */
const phrases = z
  .object({
    es: z.array(z.string().trim().min(1)).min(2),
    en: z.array(z.string().trim().min(1)).min(2),
  })
  .strict()
  .refine((p) => p.es.length === p.en.length, 'Las frases deben tener el mismo largo en es y en');

const heroProfiles = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/hero/profiles' }),
  schema: z.object({
    order: z.number().int().positive(),
    tab: localized(),
    /** Parte fija del <h1>; la parte destacada rota con la máquina de escribir. */
    headline: localized(),
    phrases,
    paragraph: localized(),
  }),
});

// Textos del hero comunes a los tres perfiles (un solo archivo: shared.json).
const heroShared = defineCollection({
  loader: glob({ pattern: 'shared.json', base: './src/content/hero' }),
  schema: z.object({
    kicker: localized(),
    tablistLabel: localized(),
    portraitAlt: localized(),
    /** Fila de certificaciones: rótulo ("Profesional certificado") y nombre accesible de la lista. */
    credentials: z.object({ title: localized(), label: localized() }),
    social: z.object({ label: localized(), email: localized() }),
    moreThan: localized(),
  }),
});

/*
 * Franja de cifras y testimonios de la portada (E40-I02). El texto en inglés de los
 * testimonios es una traducción del español (ADR-017): la tarjeta lo indica. Las fotos
 * viven en src/assets/testimonials/ y Astro las optimiza (la ruta es relativa al JSON).
 */
export const STAT_IDS = ['reuf-years', 'reuf-modules', 'teaching-years', 'students'] as const;
/** Cifras que no se pintan en la banda de Inicio (ADR-072): Educación las lee por id. */
export const FACT_IDS = ['bootcamps', 'class-hours'] as const;
export type StatId = (typeof STAT_IDS)[number] | (typeof FACT_IDS)[number];

const homeStats = defineCollection({
  loader: glob({ pattern: 'stats.json', base: './src/content/home' }),
  schema: z.object({
    kicker: localized(),
    title: localized(),
    items: z
      .array(
        z.discriminatedUnion('kind', [
          z.object({
            kind: z.literal('number'),
            /** Clave estable para que otras páginas lean la cifra sin repetirla (Docente, ADR-070). */
            id: z.enum(STAT_IDS),
            value: z.number().int().nonnegative(),
            plus: z.boolean(),
            label: localized(),
            context: localized(),
          }),
          // Cifra derivada de los datos de certificaciones (ADR-053).
          z.object({ kind: z.literal('certifications'), label: localized(), context: localized() }),
        ]),
      )
      .length(5),
    facts: z
      .array(
        z.object({
          id: z.enum(FACT_IDS),
          value: z.number().int().nonnegative(),
          plus: z.boolean(),
        }),
      )
      .length(FACT_IDS.length),
  }),
});

const testimonialsSection = defineCollection({
  loader: glob({ pattern: 'testimonials-section.json', base: './src/content/home' }),
  schema: z.object({
    kicker: localized(),
    title: localized(),
    carousel: z.object({
      label: localized(),
      previous: localized(),
      next: localized(),
      /** Lleva `{current}` y `{total}`. */
      page: localized(),
    }),
  }),
});

const testimonials = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/testimonials' }),
  schema: ({ image }) =>
    z.object({
      order: z.number().int().positive(),
      /** Nombre propio: no se traduce (ADR-025). */
      name: z.string().trim().min(1),
      role: localized(),
      /** Cita: `es` es el original; `en` es la traducción (ADR-017). */
      quote: localized(),
      photo: image(),
    }),
});

/*
 * Datos estructurados Person de la portada (E40-I03). Los textos que cambian con el idioma
 * viven aquí con paridad obligatoria; lo que no cambia (nombre, correo, redes, organizaciones
 * y credenciales) sale de los módulos de datos, no se escribe a mano (ADR-053).
 */
const localizedList = () =>
  z
    .object({
      es: z.array(z.string().trim().min(1)).min(1),
      en: z.array(z.string().trim().min(1)).min(1),
    })
    .strict()
    .refine((p) => p.es.length === p.en.length, 'Las listas deben tener el mismo largo en es y en');

const personSeo = defineCollection({
  loader: glob({ pattern: 'person.json', base: './src/content/seo' }),
  schema: z.object({
    jobTitle: localizedList(),
    description: localized(),
    knowsAbout: localizedList(),
    contactType: localized(),
  }),
});

/*
 * Formación académica y diplomados de Educación (E50-I01, ADR-060 y ADR-156). Un archivo por
 * formación en src/content/education/entries/ y los textos de la página en page.json.
 * - `order` fija el orden de lectura: la página no tiene filtros ni conmutador de orden.
 * - `weight` decide el nivel (`major`, destacada; `standard`, segundo nivel; `minor`, distinción);
 *   `category`, su ícono y su rótulo.
 * - `parent` anida la entrada dentro de otra (el técnico y las distinciones, en Ingeniería).
 * - Instituciones y años son nombres propios y cifras: no se traducen (ADR-025). Todo lo demás
 *   lleva `localized()`. Los textos `en` los redacta el agente y Felipe los valida (ADR-017).
 */
const educationEntries = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/education/entries' }),
  schema: z
    .object({
      order: z.number().int().positive(),
      weight: z.enum(['major', 'standard', 'minor']),
      category: z.enum(['university', 'diploma', 'technical', 'recognition']),
      /** Id de la entrada madre: el nombre de su archivo, sin `.json`. */
      parent: z.string().trim().min(1).optional(),
      title: localized(),
      institution: z.string().trim().min(1),
      startYear: z.number().int().optional(),
      endYear: z.number().int(),
      /** Horas del programa, si corresponde ("120 horas cronológicas"). */
      duration: localized().optional(),
      status: localized(),
      description: localized().optional(),
      achievements: localizedList().optional(),
      tags: localizedList().optional(),
    })
    .refine((entry) => entry.startYear === undefined || entry.startYear <= entry.endYear, {
      message: 'startYear no puede ser posterior a endYear',
    }),
});

const educationPage = defineCollection({
  loader: glob({ pattern: 'page.json', base: './src/content/education' }),
  schema: z.object({
    header: z.object({ kicker: localized(), title: localized(), lead: localized() }),
    formation: z.object({
      kicker: localized(),
      title: localized(),
      /** Nombre accesible de la lista de formaciones y distinciones. */
      listLabel: localized(),
      /** Rótulo de las distinciones dentro de la tarjeta destacada (ADR-156). */
      honorsLabel: localized(),
      /** Marca de la formación de término más reciente (ADR-156). */
      latestLabel: localized(),
      /** Rótulo del panel de diplomados de una misma institución (ADR-156). */
      groupLabel: localized(),
    }),
    /** Rótulo de cada categoría, en la tarjeta. */
    categories: z.object({
      university: localized(),
      diploma: localized(),
      technical: localized(),
      recognition: localized(),
    }),
    // Certificaciones (ADR-061, ADR-135): encabezado, filas por categoría y diálogo de detalle.
    // `count` acompaña al número de credenciales de cada fila, que sale de los datos (ADR-053).
    certifications: z.object({
      kicker: localized(),
      title: localized(),
      lead: localized(),
      count: z.object({ one: localized(), other: localized() }),
      categories: z.object({ ai: localized(), cloud: localized(), 'dev-data': localized() }),
      issued: localized(),
      skills: localized(),
      verify: localized(),
      details: localized(),
      close: localized(),
      newTab: localized(),
      // Ficha de credencial (E210-I17): texto alternativo de la insignia grande y verificador.
      badge: localized(),
      verifiableOn: localized(),
    }),
    // Bloque «Instructor REUF» y cierre del sitio antiguo (AT-076). `{modules}` se reemplaza por
    // la cifra de módulos REUF de src/content/home/stats.json, para que no se desfase.
    // `figures`: panel de 3 cifras (E200-I06, ADR-114); el valor sale de stats.json por id (ADR-053).
    reuf: z.object({
      title: localized(),
      paragraph: localized(),
      figures: z
        .array(z.object({ source: z.enum([...STAT_IDS, ...FACT_IDS]), label: localized() }))
        .length(3),
    }),
    closing: z.object({
      kicker: localized(),
      cv: localized(),
      cvLabel: localized(),
      contact: localized(),
    }),
  }),
});

/*
 * Resumen de experiencia (E60-I01, ADR-065): encabezado y 3 perfiles en una grilla simétrica de
 * tarjetas. Un perfil puede llevar uno o dos enlaces; `route` es una clave del mapa de rutas
 * (src/i18n/routes.ts), así que la URL nunca se escribe a mano y puede apuntar a una página
 * que todavía no existe. Instituciones, periodo y nombres de tecnologías son nombres propios y
 * cifras; el resto lleva `localized()`. Los textos `en` los redacta el agente y Felipe los valida
 * (ADR-017). Las fotos viven en src/assets/experience/ y Astro las optimiza.
 */
const experienceProfile = (image: ImageFunction) =>
  z.object({
    id: z.enum(['lecturer', 'developer', 'instructor']),
    image: image(),
    imageAlt: localized(),
    kicker: localized(),
    title: localized(),
    /** Instituciones: nombres propios, no se traducen (ADR-025). */
    institutions: z.string().trim().min(1),
    /** `**texto**` marca énfasis. */
    paragraph: localized(),
    tags: localizedList(),
    period: localized(),
    modality: localized(),
    links: z
      .array(
        z.object({
          route: z.enum(Object.keys(routes) as [keyof typeof routes, ...(keyof typeof routes)[]]),
          text: localized(),
          /** Nombre accesible si el texto visible no basta (varios «Más detalles» iguales). */
          label: localized().optional(),
        }),
      )
      .min(1)
      .max(2),
  });

const experiencePage = defineCollection({
  loader: glob({ pattern: 'page.json', base: './src/content/experience' }),
  schema: ({ image }) =>
    z.object({
      header: z.object({ kicker: localized(), title: localized(), lead: localized() }),
      /**
       * Línea de tiempo horizontal (ADR-115): 3 hitos que el componente ordena por el año de
       * inicio del periodo de su perfil (2011, 2012 y 2023).
       */
      timeline: z.object({
        /** Nombre accesible de la lista de hitos. */
        label: localized(),
        /** Rótulo antes del año de inicio de cada hito («Desde 2011»). */
        since: localized(),
        /** Rótulo decorativo del final de la línea, junto al punto vivo. */
        today: localized(),
        items: z
          .array(
            z.object({
              /** Ícono de Material Symbols Light de `icons.ts` (ADR-063). */
              icon: z.enum(Object.keys(symbolIcons) as [SymbolIconName, ...SymbolIconName[]]),
              title: localized(),
              /** Instituciones: nombres propios, no se traducen (ADR-025). */
              institutions: z.string().trim().min(1),
              /** Perfil cuya tarjeta aporta el periodo: una sola fuente (AT-081). */
              profile: z.enum(['lecturer', 'developer', 'instructor']),
            }),
          )
          .length(3),
      }),
      /** Nombre accesible de la lista de perfiles. */
      listLabel: localized(),
      profiles: z.array(experienceProfile(image)).length(3),
    }),
});

/*
 * Página Desarrollador (E70-I01, ADR-067): cabecera, aspectos técnicos y muro de tecnologías.
 * Las 36 tecnologías y sus 5 categorías vienen de main:desarrollador.html; `icon` es el nombre
 * del SVG en src/assets/technologies/ (sin extensión). Nombres de tecnologías e instituciones:
 * nombres propios, no se traducen (ADR-025).
 */
const SYMBOL_NAMES = Object.keys(symbolIcons) as [SymbolIconName, ...SymbolIconName[]];
const TECHNOLOGY_COUNTS = { ai: 4, languages: 12, data: 9, infrastructure: 6, tools: 5 } as const;
const developerPage = defineCollection({
  loader: glob({ pattern: 'page.json', base: './src/content/developer' }),
  schema: z.object({
    header: z.object({
      kicker: localized(),
      title: localized(),
      institutions: z.string().trim().min(1),
      period: localized(),
      modality: localized(),
    }),
    aspects: z.object({
      kicker: localized(),
      title: localized(),
      lead: localized(),
      items: z
        .array(z.object({ icon: z.enum(SYMBOL_NAMES), title: localized(), text: localized() }))
        .length(4),
    }),
    technologies: z.object({
      kicker: localized(),
      title: localized(),
      lead: localized(),
      categories: z
        .array(
          z.object({
            id: z.enum(Object.keys(TECHNOLOGY_COUNTS) as [keyof typeof TECHNOLOGY_COUNTS]),
            title: localized(),
            items: z
              .array(
                z.object({
                  icon: z.string().regex(/^[a-z0-9-]+$/),
                  name: z.string().trim().min(1),
                  role: localized(),
                }),
              )
              .min(1),
          }),
        )
        .length(5)
        // Cada categoría con su cantidad del sitio antiguo (36 en total), sin íconos repetidos.
        .refine(
          (list) => list.every((cat) => cat.items.length === TECHNOLOGY_COUNTS[cat.id]),
          'Cantidades por categoría distintas de las de main:desarrollador.html',
        )
        .refine(
          (list) => new Set(list.flatMap((cat) => cat.items.map((t) => t.icon))).size === 36,
          'Se esperan 36 tecnologías con ícono único',
        ),
    }),
  }),
});

/*
 * Portafolio de Desarrollador (E70-I02, ADR-068): los 12 proyectos de
 * main:static/js/datos/portafolio.datos.js, en el mismo orden. De aquí salen las tarjetas, los
 * filtros y el JSON-LD ItemList. Etiquetas de tecnología: nombres propios, no se traducen.
 */
const PORTFOLIO_CATEGORIES = ['frontend', 'fullstack', 'backend'] as const;
const portfolioCategory = () => z.object({ icon: z.enum(SYMBOL_NAMES), label: localized() });
const portfolioPage = defineCollection({
  loader: glob({ pattern: 'page.json', base: './src/content/portfolio' }),
  schema: ({ image }) =>
    z.object({
      header: z.object({ kicker: localized(), title: localized(), lead: localized() }),
      filters: z.object({ label: localized(), all: localized(), status: localized() }),
      categories: z.object({
        frontend: portfolioCategory(),
        fullstack: portfolioCategory(),
        backend: portfolioCategory(),
      }),
      actions: z.object({ repository: localized(), site: localized() }),
      listName: localized(),
      projects: z
        .array(
          z.object({
            id: z.string().regex(/^[a-z0-9-]+$/),
            category: z.enum(PORTFOLIO_CATEGORIES),
            image: image(),
            programmingLanguage: z.string().trim().min(1),
            url: z.url(),
            title: localized(),
            imageAlt: localized(),
            description: localized(),
            tags: z.array(z.string().trim().min(1)).min(1),
          }),
        )
        .length(12)
        .refine((list) => new Set(list.map((p) => p.id)).size === 12, 'ids repetidos'),
    }),
});

/*
 * Página Docente (E80-I01, ADR-070): cabecera, asignaturas en grilla 2 × 2, una franja por
 * institución en zigzag, banda de tutoría y cargos especiales. Periodo y modalidad de la
 * cabecera salen del perfil «lecturer» de Experiencia y las cifras «+10 años» y «+3.500» de
 * src/content/home/stats.json (ADR-053): no se repiten aquí. Instituciones, años y nombres de
 * tecnologías son nombres propios y cifras (ADR-025).
 */
const lecturerPage = defineCollection({
  loader: glob({ pattern: 'page.json', base: './src/content/lecturer' }),
  schema: ({ image }) =>
    z.object({
      header: z.object({
        kicker: localized(),
        title: localized(),
        institutions: z.string().trim().min(1),
        /** Lleva `{years}`: la cifra de años docente de stats.json. */
        highlight: localized().refine(
          (t) => t.es.includes('{years}') && t.en.includes('{years}'),
          'highlight debe llevar {years} en es y en',
        ),
        indexLabel: localized(),
      }),
      courses: z.object({
        kicker: localized(),
        title: localized(),
        items: z
          .array(z.object({ title: localized(), text: localized(), tags: localizedList() }))
          .length(4),
      }),
      institutions: z.object({
        kicker: localized(),
        title: localized(),
        moreInfo: localized(),
        moreInfoUrl: z.url(),
        items: z
          .array(
            z.object({
              id: z.enum(['iplacex', 'duoc', 'inacap']),
              name: z.string().trim().min(1),
              shortName: z.string().trim().min(1),
              period: localized(),
              summary: localized(),
              text: localized(),
              photo: z
                .object({
                  image: image(),
                  alt: localized(),
                  caption: localized(),
                  note: localized(),
                })
                .optional(),
            }),
          )
          .length(3),
      }),
      mentoring: z.object({
        kicker: localized(),
        title: localized(),
        role: localized(),
        text: localized(),
        stats: z
          .array(
            z.union([
              z.object({ source: z.enum(STAT_IDS), label: localized() }),
              z.object({ value: z.number().int().positive(), label: localized() }),
            ]),
          )
          .length(3),
      }),
      roles: z.object({
        kicker: localized(),
        title: localized(),
        items: z
          .array(
            z.object({
              icon: z.enum(SYMBOL_NAMES),
              title: localized(),
              detail: localized(),
              year: z.number().int(),
              institution: z.string().trim().min(1),
            }),
          )
          .length(2),
      }),
    }),
});

/*
 * Logos de Instructor (E210-I05, ADR-133): nombre de archivo sin extensión. Solo se leen las
 * claves del glob (sin cargar los SVG), para que el build falle si falta el archivo.
 */
const assetNames = (paths: string[]) =>
  new Set(paths.map((path) => path.replace(/^.*\//, '').replace(/\.svg$/, '')));
const TECHNOLOGY_LOGOS = assetNames(Object.keys(import.meta.glob('./assets/technologies/*.svg')));
const INSTITUTION_LOGOS = assetNames(Object.keys(import.meta.glob('./assets/institutions/*.svg')));
/** Logos de marca, en sus colores originales, que usa solo la política de privacidad (ADR-164). */
const PRIVACY_LOGOS = assetNames(Object.keys(import.meta.glob('./assets/privacy/*.svg')));
const technologyLogo = () =>
  z.string().refine((name) => TECHNOLOGY_LOGOS.has(name), {
    error: (issue) => `Falta src/assets/technologies/${String(issue.input)}.svg`,
  });
const institutionLogo = () =>
  z.string().refine((name) => INSTITUTION_LOGOS.has(name), {
    error: (issue) => `Falta src/assets/institutions/${String(issue.input)}.svg`,
  });

/*
 * Experiencia de la relatoría (E90-I02, ADR-073; ADR-133): lleva exactamente uno de `icon`
 * (Material Symbols) o `logo` (archivo de src/assets/institutions/).
 */
const teachingFields = {
  id: z.string().regex(/^[a-z0-9-]+$/),
  start: z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/),
  institution: z.string().trim().min(1),
  icon: z.enum(SYMBOL_NAMES).optional(),
  logo: institutionLogo().optional(),
  role: localized(),
  period: localized(),
  modality: localized(),
  text: localized(),
};
const oneIconOrLogo = (item: { icon?: string; logo?: string }) =>
  (item.icon === undefined) !== (item.logo === undefined);
const ICON_OR_LOGO =
  'Cada experiencia lleva exactamente uno de icon (Material Symbols) o logo (src/assets/institutions/)';

/*
 * Página Instructor (E90-I01, ADR-072): cabecera, banda del instructor titular con las cifras
 * «+3 años» y «+150 módulos» (de src/content/home/stats.json, ADR-053) y el certificado,
 * principales cursos en mosaico por peso, relatoría en grilla de 2 columnas (E90-I02, ADR-073) y
 * planes SENCE en línea de tiempo por fecha. Nombres de programas, OTEC y códigos de plan no se traducen.
 */
const instructorPage = defineCollection({
  loader: glob({ pattern: 'page.json', base: './src/content/instructor' }),
  schema: z.object({
    header: z.object({ kicker: localized(), title: localized(), lead: localized() }),
    titular: z.object({
      kicker: localized(),
      title: localized(),
      text: localized(),
      stats: z.array(z.object({ source: z.enum(STAT_IDS), label: localized() })).length(2),
      certificate: z.object({
        label: localized(),
        accessibleName: localized(),
        text: localized(),
        /** Aviso de ADR-017: solo se muestra en en-US. */
        languageNote: localized(),
      }),
    }),
    courses: z.object({
      kicker: localized(),
      title: localized(),
      featured: z.object({
        badge: localized(),
        code: localized(),
        /** Logo de src/assets/technologies/ (ADR-133). */
        logo: technologyLogo(),
        title: localized(),
        text: localized(),
        facts: z.array(z.object({ value: z.string().trim().min(1), label: localized() })).length(4),
        tags: localizedList(),
      }),
      items: z
        .array(z.object({ logo: technologyLogo(), title: localized(), text: localized() }))
        .length(7),
    }),
    /*
     * Relatoría (E90-I02, ADR-073; ADR-133): una experiencia destacada y 7 compactas, de la más
     * reciente a la más antigua. `start` (AAAA-MM) solo sirve para exigir ese orden, también entre
     * la destacada y la primera de la lista; no se muestra. La institución es un nombre propio y
     * no se traduce (ADR-025).
     */
    teaching: z
      .object({
        kicker: localized(),
        title: localized(),
        featured: z
          .object({
            ...teachingFields,
            badge: localized(),
            facts: z
              .array(z.object({ value: z.string().trim().min(1), label: localized() }))
              .length(4),
            tags: localizedList(),
          })
          .refine(oneIconOrLogo, ICON_OR_LOGO),
        items: z
          .array(z.object(teachingFields).refine(oneIconOrLogo, ICON_OR_LOGO))
          .length(7)
          .refine(
            (items) => items.every((item, i) => i === 0 || items[i - 1].start >= item.start),
            'La relatoría va en orden cronológico descendente (campo start)',
          )
          .refine(
            (items) => new Set(items.map((item) => item.id)).size === items.length,
            'Los id de la relatoría no se repiten',
          ),
      })
      .refine(
        (t) => t.featured.start >= t.items[0].start,
        'La experiencia destacada es la más reciente (featured.start >= items[0].start)',
      )
      .refine(
        (t) => t.items.every((item) => item.id !== t.featured.id),
        'El id de la experiencia destacada no repite ningún id de la lista',
      ),
    plans: z.object({
      kicker: localized(),
      title: localized(),
      groups: z
        .array(
          z.object({
            date: localized(),
            items: z
              .array(
                z
                  .object({
                    featured: z.boolean(),
                    /** Plan cuyas horas reemplazan «{hours}» (fuente única, E100-I01). */
                    plan: z.enum(PLAN_CODES).optional(),
                    title: localized(),
                    text: localized(),
                  })
                  .refine(
                    (item) =>
                      [item.text.es, item.text.en].every(
                        (t) => t.includes('{hours}') === Boolean(item.plan),
                      ),
                    'Un plan con «plan» usa «{hours}» en ambos idiomas, y viceversa',
                  ),
              )
              .min(1),
          }),
        )
        .min(1),
    }),
  }),
});

/*
 * Página Talento Digital (E100-I01, ADR-074): cabecera con 3 insignias y una franja en zigzag
 * por bootcamp (6). Las horas salen de src/data/training-plans.ts y «2.000 horas» de
 * src/content/home/stats.json (`class-hours`, ADR-053). «Talento Digital para Chile», los
 * códigos de plan, las OTEC y las etiquetas de tecnologías no se traducen (ADR-025).
 * Logros queda para E100-I02.
 */
const BOOTCAMP_COVERS = [
  'bootcamp-java.svg',
  'bootcamp-datos.svg',
  'bootcamp-python.svg',
  'bootcamp-javascript.svg',
  'bootcamp-javascript-v1.svg',
] as const;

const talentoDigitalPage = defineCollection({
  loader: glob({ pattern: 'page.json', base: './src/content/talento-digital' }),
  schema: z.object({
    header: z.object({
      kicker: localized(),
      title: z.literal('Talento Digital para Chile'),
      /** «{class-hours}» se reemplaza por la cifra de stats.json. */
      lead: localized().refine(
        (t) => t.es.includes('{class-hours}') && t.en.includes('{class-hours}'),
        'La bajada usa «{class-hours}» en ambos idiomas',
      ),
      badgesLabel: localized(),
      /*
       * Insignias (chips 7.7). La del diploma lee su nombre de la entrada de Educación
       * (`educationEntry`), para escribirlo una sola vez (DESIGN.md 11.4).
       */
      badges: z
        .array(
          z
            .object({
              icon: z.enum(SYMBOL_NAMES),
              label: localized().optional(),
              educationEntry: z.string().trim().min(1).optional(),
            })
            .refine(
              (b) => Boolean(b.label) !== Boolean(b.educationEntry),
              'Cada insignia lleva «label» o «educationEntry», no ambos',
            ),
        )
        .length(3),
    }),
    bootcamps: z.object({
      kicker: localized(),
      title: localized(),
      lead: localized(),
      achievementsTitle: localized(),
      hoursLabel: localized(),
      items: z
        .array(
          z.object({
            id: z.string().regex(/^[a-z0-9-]+$/),
            plan: z.enum(PLAN_CODES),
            pill: localized(),
            title: localized(),
            /** Distingue las franjas con el mismo título (ejecución u OTEC). */
            context: localized(),
            years: z.string().regex(/^\d{4}(-\d{4})?$/),
            cover: z.enum(BOOTCAMP_COVERS),
            coverAlt: localized(),
            text: localized(),
            tags: z.array(z.string().trim().min(1)).min(4),
            achievement: localized(),
          }),
        )
        .length(6)
        .refine(
          (items) => new Set(items.map((item) => item.id)).size === items.length,
          'Los id de los bootcamps no se repiten',
        ),
    }),
    /*
     * Logros (E100-I02, ADR-076): 3 alianzas en lista a dos columnas con regla superior y 3 cifras
     * en banda, leídas de stats.json por id (ADR-053): ninguna se escribe aquí.
     */
    achievements: z.object({
      kicker: localized(),
      title: localized(),
      lead: localized(),
      items: z.array(z.object({ icon: z.enum(SYMBOL_NAMES), text: localized() })).length(3),
      statsLabel: localized(),
      stats: z
        .array(z.object({ source: z.enum([...STAT_IDS, ...FACT_IDS]), label: localized() }))
        .length(3),
    }),
  }),
});

/*
 * Foro (E120-I01, ADR-078): composición A de ADR-036, sin patrones nuevos. Cabecera, banda con
 * 3 pasos, 4 categorías en grilla 2 × 2 sin foto y «Conversación» con aviso, panel de Giscus y
 * enlace a GitHub. Los identificadores públicos de Giscus viven en src/data/giscus.ts, no aquí.
 * `{link}` en el texto de un paso se reemplaza por su enlace externo (`link`); van juntos.
 */
const forumPage = defineCollection({
  loader: glob({ pattern: 'page.json', base: './src/content/forum' }),
  schema: z.object({
    header: z.object({ kicker: localized(), title: localized(), lead: localized() }),
    steps: z.object({
      kicker: localized(),
      title: localized(),
      items: z
        .array(
          z
            .object({
              icon: z.enum(SYMBOL_NAMES),
              title: localized(),
              text: localized(),
              link: z
                .object({ label: localized(), href: z.url().startsWith('https://') })
                .optional(),
            })
            .refine(
              (s) =>
                Boolean(s.link) === (s.text.es.includes('{link}') && s.text.en.includes('{link}')),
              'Un paso con «link» usa «{link}» en ambos idiomas, y uno sin «link» no lo usa',
            ),
        )
        .length(3),
    }),
    categories: z.object({
      kicker: localized(),
      title: localized(),
      items: z.array(z.object({ title: localized(), text: localized() })).length(4),
    }),
    conversation: z.object({
      kicker: localized(),
      title: localized(),
      notice: localized(),
      loading: localized(),
      noscript: localized(),
      noscriptCta: localized(),
      githubLink: localized(),
    }),
  }),
});

/*
 * Recursos (E130-I01, ADR-079): bóveda mixta. Una ruta con progreso (solo `desarrollo-web-ia`)
 * y recursos sueltos agrupados por temática (E130-I02). `items.json` guarda todos los recursos
 * con el id numérico de main (es la clave del progreso guardado en `rutas-progreso`, ADR-023).
 * El tipo `article` queda previsto en el modelo, sin páginas ni contenido (backlog posterior al
 * cutover). Un archivo local empieza con /static/ y conserva la URL de main (AT-043).
 */
const RESOURCE_FORMATS = ['pdf', 'video', 'link', 'repo', 'template', 'article'] as const;
const RESOURCE_DIFFICULTIES = ['basic', 'intermediate', 'advanced'] as const;
const STAGE_ID = z.string().regex(/^stage-\d+$/);

const resources = defineCollection({
  loader: file('./src/content/resources/items.json'),
  schema: z
    .object({
      kind: z.enum(['resource', 'article']),
      format: z.enum(RESOURCE_FORMATS),
      difficulty: z.enum(RESOURCE_DIFFICULTIES),
      /** Etapa de la ruta (solo los pasos de la ruta). */
      stage: STAGE_ID.optional(),
      /** Temática de la bóveda (E130-I02); debe existir en `themes.groups` de page.json. */
      theme: z
        .string()
        .regex(/^[a-z-]+$/)
        .optional(),
      technology: localized(),
      title: localized(),
      description: localized(),
      url: z
        .string()
        .regex(/^(https:\/\/|\/static\/)/, 'URL https:// o /static/...')
        .optional(),
      /** Artículo de la bóveda (E210-I02, ADR-130): id de articles.json; enlaza a su página por idioma. */
      article: z
        .string()
        .regex(/^[a-z0-9]+(-[a-z0-9]+)*$/)
        .optional(),
      /** Peso del archivo local en bytes (E130-I02, AT-034); verify:seo lo compara con dist/. */
      bytes: z.number().int().positive().optional(),
    })
    .refine(
      (r) => (r.kind === 'article') === (r.format === 'article'),
      'Un artículo usa el formato «article»',
    )
    .refine(
      (r) => (r.url === undefined) !== (r.article === undefined),
      'Cada recurso lleva «url» o «article», exactamente uno',
    )
    .refine(
      (r) => (r.kind === 'article') === (r.article !== undefined),
      'Un artículo enlaza a su página con «article» y no con «url»',
    )
    .refine(
      (r) => Boolean(r.url?.startsWith('/static/')) === (r.bytes !== undefined),
      'Un archivo local lleva su peso en «bytes» y uno externo no',
    )
    .refine(
      (r) => Boolean(r.stage) !== Boolean(r.theme),
      'Cada recurso va en una etapa o en una temática',
    ),
});

/**
 * Artículos de la bóveda (E210-I02, ADR-130): cada uno genera su página en
 * /es/recursos/articulos/<id>/ y /en/resources/articles/<id>/. Un artículo nuevo se agrega aquí,
 * sin código de página; su tarjeta es un recurso de items.json con `article: "<id>"`.
 */
const ARTICLE_ID = /^[a-z0-9]+(-[a-z0-9]+)*$/;
/** Bloques del cuerpo de un artículo; el texto admite `código` entre comillas invertidas. */
const articleBlock = z.discriminatedUnion('type', [
  z.object({ type: z.literal('p'), text: localized() }),
  z.object({ type: z.literal('h3'), text: localized() }),
  z.object({ type: z.enum(['ul', 'ol']), items: z.array(localized()).min(1) }),
  z.object({ type: z.literal('code'), label: localized(), code: localized() }),
  z.object({
    type: z.literal('levels'),
    items: z
      .array(
        z.object({
          name: localized(),
          /** Tramos llenos del medidor de niveles (ADR-132), de 1 a 3. */
          meter: z.number().int().min(1).max(3),
          for: localized(),
          docs: localized(),
        }),
      )
      .min(1),
  }),
  /* Patrones de ADR-132 (DESIGN.md 11.2 y 11.11). */
  z.object({
    type: z.literal('compare'),
    items: z
      .array(
        z.object({
          label: localized(),
          command: localized(),
          points: z.array(localized()).length(3),
        }),
      )
      .length(2),
  }),
  z.object({
    type: z.literal('features'),
    items: z.array(z.object({ title: localized(), text: localized() })).min(1),
  }),
  z.object({ type: z.literal('definition'), icon: z.string(), text: z.array(localized()).min(1) }),
  z.object({
    type: z.literal('flow'),
    items: z.array(z.object({ title: localized(), text: localized() })).min(2),
  }),
  z.object({
    type: z.literal('delivery'),
    label: localized(),
    code: localized(),
    aside: z.object({ title: localized(), text: localized() }),
  }),
  z.object({
    type: z.literal('paths'),
    items: z
      .array(
        z.object({
          kicker: localized(),
          title: localized(),
          intro: localized().optional(),
          steps: z.array(localized()).optional(),
          /** Lleva el botón primario de descarga (source.download). */
          download: z.boolean().optional(),
          code: z.object({ label: localized(), code: localized() }).optional(),
          after: localized().optional(),
        }),
      )
      .length(2),
  }),
  z.object({
    type: z.literal('timeline'),
    items: z
      .array(z.object({ title: localized(), text: localized(), quote: localized().optional() }))
      .min(2),
  }),
  /*
   * Bloques para leer de un vistazo (E210-I13): aviso destacado en 4 tonos (atención, consejo,
   * clave y lección), cifras clave y reglas «haz esto / evita esto».
   */
  z.object({
    type: z.literal('callout'),
    tone: z.enum(['alert', 'tip', 'key', 'lesson']),
    label: localized(),
    title: localized(),
    text: z.array(localized()).min(1),
  }),
  z.object({
    type: z.literal('figures'),
    items: z
      .array(z.object({ value: localized(), label: localized() }))
      .min(2)
      .max(4),
  }),
  z.object({
    type: z.literal('rules'),
    do: z.object({ title: localized(), items: z.array(localized()).min(1) }),
    dont: z.object({ title: localized(), items: z.array(localized()).min(1) }),
  }),
  /* Lista de verificación con casillas nativas y sello al completarla (E210-I12, ADR-159). */
  z.object({
    type: z.literal('checklist'),
    title: localized(),
    done: localized(),
    items: z.array(localized()).min(2),
  }),
  z.object({
    type: z.literal('faq'),
    items: z.array(z.object({ q: localized(), a: localized() })).min(1),
  }),
  z.object({
    type: z.literal('links'),
    // Externo (`href`) o interno (`route`: clave del mapa de rutas, resuelta al construir).
    items: z
      .array(
        z.union([
          z.strictObject({ href: z.url().startsWith('https://'), label: localized() }),
          z.strictObject({ route: z.string().min(1), label: localized() }),
        ]),
      )
      .min(1),
  }),
]);

const articles = defineCollection({
  loader: file('./src/content/resources/articles.json'),
  schema: z
    .object({
      /** Temática de «Más recursos» del artículo; su nombre es el rótulo de la cabecera. */
      theme: z.string().regex(/^[a-z-]+$/),
      datePublished: z.iso.date(),
      /** Último cambio de contenido, para el `dateModified` del JSON-LD (E210-I10). */
      dateModified: z.iso.date(),
      /** <h1> y `headline` del JSON-LD (ADR-132). */
      title: localized(),
      /** Tipo de recurso que sigue a la temática en el rótulo de la cabecera (ADR-132). */
      kind: localized(),
      /** Título corto para <title> y Open Graph. */
      seoTitle: localized(),
      /** Textos visibles de los botones de la cabecera (ADR-132). */
      actions: z.object({ download: localized(), repository: localized() }).optional(),
      /** Terminal ilustrativa de la cabecera (DESIGN.md 7.15): solo lo que el artículo afirma. */
      terminal: z
        .object({
          session: localized(),
          label: localized(),
          caption: localized(),
          lines: z
            .array(
              z.object({
                kind: z.enum(['prompt', 'text', 'muted', 'ok']),
                text: localized(),
              }),
            )
            .min(1),
        })
        .optional(),

      /**
       * Pase de examen ilustrativo de la cabecera (E210-I12, ADR-159; DESIGN.md 7.19): la figura de un
       * artículo sin terminal. Solo datos de fuentes oficiales; su pie lo declara ilustración.
       */
      ticket: z
        .object({
          kind: localized(),
          name: localized(),
          facts: z.array(z.object({ label: localized(), value: localized() })).length(4),
          stub: z.object({ value: z.string().min(1), label: localized() }),
          caption: localized(),
        })
        .optional(),
      /** Banda «antes, durante y después» bajo la cabecera (E210-I12, ADR-159; DESIGN.md 11.11). */
      phases: z
        .object({
          title: localized(),
          items: z
            .array(
              z.object({
                icon: z.string(),
                label: localized(),
                title: localized(),
                links: z
                  .array(z.object({ section: z.string().regex(ARTICLE_ID), text: localized() }))
                  .min(1),
              }),
            )
            .length(3),
        })
        .optional(),
      lead: localized(),
      description: localized(),
      ogAlt: localized(),
      facts: z
        .array(z.object({ icon: z.string(), label: localized(), text: localized() }))
        .length(3),
      /** Versión que describe el artículo; en /en/ avisa además que la SKILL trabaja en español. */
      note: localized(),
      /** Lo que el artículo describe: repositorio, versión publicada, commit revisado y descarga. */
      source: z
        .object({
          repository: z.url().startsWith('https://'),
          version: z.string().min(1),
          commit: z.string().regex(/^[0-9a-f]{7,40}$/),
          download: z.url().startsWith('https://').optional(),
          /** Peso del zip en bytes, medido en Releases (ADR-132); se muestra en KB. */
          downloadSize: z.number().int().positive().optional(),
        })
        .optional(),
      sections: z
        .array(
          z.object({
            id: z.string().regex(ARTICLE_ID),
            title: localized(),
            blocks: z.array(articleBlock).min(1),
          }),
        )
        .min(1),
    })
    // E210-I12 (ADR-159): una sola figura en la cabecera, y botones solo con algo que descargar.
    .refine(
      (a) => (a.terminal === undefined) !== (a.ticket === undefined),
      'Lleva «terminal» o «ticket», exactamente uno',
    )
    .refine(
      (a) => (a.actions === undefined) === (a.source === undefined),
      '«actions» y «source» van juntos',
    )
    .refine(
      (a) =>
        !a.phases ||
        a.phases.items.every((p) =>
          p.links.every((l) => a.sections.some((s) => s.id === l.section)),
        ),
      'Cada enlace de «phases» apunta a una sección del artículo',
    ),
});

const resourcesPage = defineCollection({
  loader: glob({ pattern: 'page.json', base: './src/content/resources' }),
  schema: z.object({
    header: z.object({ kicker: localized(), title: localized(), lead: localized() }),
    /** Catálogo de rutas de Recursos (E200-I14, ADR-122). */
    catalog: z.object({
      kicker: localized(),
      title: localized(),
      comingSoon: localized(),
      count: localized().refine(
        (t) => ['{stages}', '{steps}'].every((k) => t.es.includes(k) && t.en.includes(k)),
        'Usa «{stages}» y «{steps}»',
      ),
      start: localized(),
      continue: localized(),
    }),
    /**
     * Rutas de aprendizaje (E200-I14, ADR-122): cada una genera su página en /es/recursos/rutas/<id>/
     * y /en/resources/paths/<id>/ y su tarjeta en el catálogo. Una ruta nueva se agrega aquí, sin
     * código de página.
     */
    routes: z
      .array(
        z.object({
          /** Clave de la ruta en `rutas-progreso`, valor de `?ruta=` y slug de su página (ADR-023, ADR-025). */
          id: z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/),
          title: localized(),
          summary: localized(),
          /** Qué logras, conocimientos previos y duración estimada, en ese orden. */
          facts: z
            .array(z.object({ icon: z.enum(SYMBOL_NAMES), label: localized(), text: localized() }))
            .length(3),
          comingSoon: localized().optional(),
          stepsTitle: localized(),
          stages: z.array(z.object({ id: STAGE_ID, title: localized() })).min(1),
          /** Ids de main en orden pedagógico. */
          steps: z
            .array(z.number().int().positive())
            .min(1)
            .refine((s) => new Set(s).size === s.length, 'Los pasos no se repiten'),
        }),
      )
      .min(1)
      .refine((r) => new Set(r.map((x) => x.id)).size === r.length, 'Las rutas no se repiten'),
    ui: z.object({
      stage: localized().refine((t) => t.es.includes('{n}') && t.en.includes('{n}'), 'Usa «{n}»'),
      progress: localized().refine(
        (t) => ['{done}', '{total}'].every((k) => t.es.includes(k) && t.en.includes(k)),
        'Usa «{done}» y «{total}»',
      ),
      completed: localized(),
      progressLabel: localized(),
      reset: localized(),
      markDone: localized(),
      localNotice: localized(),
      pathKicker: localized(),
      back: localized(),
      index: localized(),
      /** Página de artículo (E210-I02, ADR-130): volver a «Más recursos» e índice. */
      articleBack: localized(),
      articleIndex: localized(),
      prev: localized(),
      next: localized(),
      /** Ancla de cada etapa en la página de la ruta: «etapa-{n}» / «stage-{n}». */
      anchor: localized().refine((t) => t.es.includes('{n}') && t.en.includes('{n}'), 'Usa «{n}»'),
      formats: z.object(
        Object.fromEntries(RESOURCE_FORMATS.map((f) => [f, localized()])) as Record<
          (typeof RESOURCE_FORMATS)[number],
          ReturnType<typeof localized>
        >,
      ),
      actions: z.object(
        Object.fromEntries(RESOURCE_FORMATS.map((f) => [f, localized()])) as Record<
          (typeof RESOURCE_FORMATS)[number],
          ReturnType<typeof localized>
        >,
      ),
      difficulties: z.object(
        Object.fromEntries(RESOURCE_DIFFICULTIES.map((f) => [f, localized()])) as Record<
          (typeof RESOURCE_DIFFICULTIES)[number],
          ReturnType<typeof localized>
        >,
      ),
      difficultyLabel: localized(),
      /** Aviso de idioma de los archivos locales, solo en /en/ (AT-034): están en español. */
      fileLanguage: z.object({ en: z.string().min(1) }),
    }),
    /** Temáticas de la bóveda (E130-I02, ADR-081): el orden de `groups` es el de la página. */
    themes: z.object({
      kicker: localized(),
      title: localized(),
      lead: localized(),
      /** Cantidad de materiales de una temática (E200-I14b): «{n} materiales» y su singular. */
      count: localized(),
      countOne: localized(),
      groups: z
        .array(
          z.object({
            id: z.string().regex(/^[a-z-]+$/),
            /** Logo oficial (E200-I14b): un SVG de src/assets/technologies/ o un ícono de marca. */
            logo: z.string().regex(/^[a-z-]+$/),
            title: localized(),
          }),
        )
        .min(1)
        .refine(
          (g) => new Set(g.map((x) => x.id)).size === g.length,
          'Las temáticas no se repiten',
        ),
    }),
  }),
});

/*
 * Contacto (E140-I01, ADR-083): composición A. Cabecera, banda con los 4 canales de main (sin Discord, ADR-044) y
 * formulario; debajo, la agenda propia con la categoría «General» (ADR-143). Los textos de
 * interfaz del formulario y de la agenda viven en el diccionario (src/i18n/ui.ts); la
 * configuración pública, en src/data/contact.ts.
 */
const contactPage = defineCollection({
  loader: glob({ pattern: 'page.json', base: './src/content/contact' }),
  schema: z.object({
    header: z.object({ kicker: localized(), title: localized(), lead: localized() }),
    channels: z.object({
      kicker: localized(),
      title: localized(),
      items: z
        .array(
          z.object({
            icon: z.enum(['email', 'linkedin', 'github', 'reuf']),
            name: localized(),
            detail: localized(),
            href: z.string().regex(/^(https:\/\/|mailto:)/),
          }),
        )
        .length(4),
    }),
    form: z.object({
      kicker: localized(),
      title: localized(),
      location: localized(),
      response: localized(),
      languages: localized(),
    }),
    agenda: z.object({
      kicker: localized(),
      title: localized(),
      text: localized(),
      category: localized(),
      off: localized(),
      formLink: localized(),
    }),
  }),
});

/*
 * Política de privacidad (E155-I01, ADR-087): composición A, documento con índice. El texto vive en
 * src/content/privacy/page.json con paridad es/en; la versión sale de src/data/privacy-policy.ts
 * (constante única, ADR-083) y no se escribe aquí. Borrador informativo sin validar (BL-08).
 */
const privacyPage = defineCollection({
  loader: glob({ pattern: 'page.json', base: './src/content/privacy' }),
  schema: z.object({
    header: z.object({
      kicker: localized(),
      title: localized(),
      lead: localized(),
      version: localized(),
      effective: localized(),
      disclaimer: localized(),
      /** Mapa de datos: tu navegador, el sitio y los servicios de terceros, cada uno con su sección. */
      map: z.object({
        label: localized(),
        nodes: z
          .array(
            z
              .object({
                kind: z.enum(['browser', 'site', 'service']),
                name: localized(),
                caption: localized(),
                /** Ícono del sitio (Material Symbols) o logo de src/assets/privacy/: uno de los dos. */
                icon: z.string().min(1).optional(),
                logo: z
                  .string()
                  .refine((name) => PRIVACY_LOGOS.has(name), {
                    error: (issue) => `Falta src/assets/privacy/${String(issue.input)}.svg`,
                  })
                  .optional(),
                section: z.string().regex(/^[a-z]+(-[a-z]+)*$/),
              })
              .refine((node) => Boolean(node.icon) !== Boolean(node.logo), {
                error: 'Cada nodo del mapa lleva un ícono o un logo, no los dos',
              }),
          )
          .min(3),
      }),
    }),
    indexLabel: localized(),
    /** Rótulo de los servicios de terceros que participan en una sección. */
    providersLabel: localized(),
    indexTitle: localized(),
    sections: z
      .array(
        z.object({
          /** Ancla de la sección y del índice; en minúsculas y con guiones. */
          id: z.string().regex(/^[a-z]+(-[a-z]+)*$/),
          title: localized(),
          /** Servicios de terceros que participan (nombres propios, no se traducen, ADR-025). */
          providers: z.array(z.string().min(1)).optional(),
          paragraphs: z.array(localized()).min(1),
          /** Lista con la clave de almacenamiento local (no se traduce, ADR-025). */
          items: z.array(z.object({ key: z.string().min(1), text: localized() })).optional(),
          /** Párrafos que van después de la lista. */
          after: z.array(localized()).optional(),
          links: z
            .array(
              z.object({ label: localized(), href: z.string().regex(/^(https:\/\/|mailto:)/) }),
            )
            .optional(),
        }),
      )
      .min(1)
      .refine(
        (sections) => new Set(sections.map((s) => s.id)).size === sections.length,
        'Los id de las secciones no se repiten',
      ),
  }),
});

/*
 * Páginas de servicio (E230-I02, ADR-136 y ADR-137). Una entrada por categoría en
 * src/content/services/<categoría>.json; el id del archivo es el identificador que comparte con
 * E240. shared.json reúne los textos comunes a las tres páginas. `header.lead` admite
 * `{teachingYears}`, que sale de stats.json (ADR-053).
 */
/** Destino de un caso real: ruta interna del idioma o URL externa https. */
const caseHref = z
  .object({
    es: z.string().regex(/^(\/es\/|https:\/\/)/, 'Ruta /es/… o URL https'),
    en: z.string().regex(/^(\/en\/|https:\/\/)/, 'Ruta /en/… o URL https'),
  })
  .strict();

const services = defineCollection({
  loader: glob({
    pattern: `{${SERVICE_CATEGORIES.join(',')}}.json`,
    base: './src/content/services',
  }),
  schema: z.object({
    category: z.enum(SERVICE_CATEGORIES),
    route: z.enum(Object.keys(routes) as [keyof typeof routes, ...(keyof typeof routes)[]]),
    name: localized(),
    header: z.object({
      kicker: localized(),
      titleLead: localized(),
      titleAccent: localized(),
      lead: localized(),
    }),
    services: z
      .array(
        z.object({
          /** Número del catálogo (1 a 14): da el ancla `#s<número>`. */
          number: z.number().int().min(1),
          icon: z.enum(Object.keys(strokeIcons) as [StrokeIconName, ...StrokeIconName[]]),
          name: localized(),
          description: localized(),
          audience: localized(),
          includes: z.array(localized()).min(3).max(4),
          technologies: z.array(localized()).min(1),
          cases: z
            .array(z.object({ text: localized(), href: caseHref }).strict())
            .min(1)
            .max(3),
          // Ficha de los cursos para empresas (ADR-152): los tres datos van juntos o no va ninguno.
          course: z
            .object({ mode: localized(), duration: localized(), syllabus: localized() })
            .strict()
            .optional(),
        }),
      )
      .min(1),
    steps: z
      .array(z.object({ title: localized(), text: localized() }))
      .min(3)
      .max(4),
    faq: z
      .array(z.object({ question: localized(), answer: localized() }))
      .min(3)
      .max(5),
    // Bloque «Credenciales» (ADR-151): las certificaciones de una categoría, después de las franjas.
    credentials: z
      .object({
        category: z.enum(['ai', 'cloud', 'dev-data']),
        kicker: localized(),
        title: localized(),
      })
      .strict()
      .optional(),
  }),
});

const section = () => z.object({ kicker: localized(), title: localized() });

const servicesShared = defineCollection({
  loader: glob({ pattern: 'shared.json', base: './src/content/services' }),
  schema: z.object({
    breadcrumb: z.object({ label: localized(), home: localized(), services: localized() }),
    indexLabel: localized(),
    audienceLabel: localized(),
    includesLabel: localized(),
    technologiesLabel: localized(),
    casesLabel: localized(),
    course: z.object({ mode: localized(), duration: localized(), syllabus: localized() }),
    areaServed: z.object({ countries: z.array(localized()).min(1), region: localized() }),
    steps: section(),
    faq: section(),
    agenda: section().extend({ text: localized() }),
    card: z.object({
      title: localized(),
      date: localized(),
      hours: localized(),
      button: localized(),
      meet: localized(),
      duration: localized(),
    }),
  }),
});

export const collections = {
  services,
  servicesShared,
  contactPage,
  privacyPage,
  resources,
  articles,
  resourcesPage,
  forumPage,
  talentoDigitalPage,
  instructorPage,
  pages,
  experiencePage,
  developerPage,
  portfolioPage,
  lecturerPage,
  personSeo,
  educationEntries,
  educationPage,
  heroProfiles,
  heroShared,
  homeStats,
  testimonialsSection,
  testimonials,
};
