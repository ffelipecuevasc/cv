/*
 * Verificación de SEO y datos estructurados de la portada sobre `dist/` (E40-I03).
 * Sin red y sin dependencias: lee el HTML ya construido y lo compara con las fuentes de
 * datos (certificaciones y redes). Corre con `pnpm build && pnpm verify:seo`.
 * Valida sintaxis y estructura; NO reemplaza la Prueba de resultados enriquecidos de
 * Google ni el validador de schema.org, que Felipe corre con las URL de preview.
 * Cubre la portada (E40-I03), Educación (E50), Experiencia (E60-I01, con control de enlaces) y
 * Desarrollador (E70-I01: 36 tecnologías y paridad; E70-I02: portafolio, filtros e ItemList;
 * E70-I03: placa de los logos en oscuro) y Docente (E80-I01: cabecera, asignaturas, franjas por
 * institución, tutoría, cargos especiales y paridad).
 */
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  certifications,
  certificationCategories,
  getCountDisplay,
} from '../src/data/certifications.ts';
import { socialLinks } from '../src/components/layout/social-links.ts';
import { PRIVACY_POLICY_VERSION } from '../src/data/privacy-policy.ts';
import { BOOKING_LIMITS } from '../src/worker/agenda/validation.ts';
import { symbolIcons } from '../src/components/ui/icons.ts';

const SITE = 'https://felipecuevas.dev';
// `DIST_DIR=<carpeta>` apunta a otra copia del build (para probar un caso roto), como check:i18n.
const DIST = process.env.DIST_DIR
  ? join(process.env.DIST_DIR, '/')
  : fileURLToPath(new URL('../dist/', import.meta.url));
const LANGS = {
  es: { code: 'es-CL', og: 'es_CL', other: 'en', path: '/es/' },
  en: { code: 'en-US', og: 'en_US', other: 'es', path: '/en/' },
};

let failures = 0;
let checks = 0;
const check = (ok, message) => {
  checks += 1;
  if (!ok) {
    failures += 1;
    console.error(`  ✗ ${message}`);
  }
};
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);

// ADR-155: `hreflang` de una página indexable, como [código, idioma de la URL de destino].
const HREFLANG = [
  ['es-CL', 'es'],
  ['es', 'es'],
  ['en-US', 'en'],
  ['en', 'en'],
  ['x-default', 'es'],
];
/**
 * ¿Las alternativas (del `<head>` o del sitemap) son exactamente las esperadas para este par de
 * URL? Las páginas noindex no llevan los genéricos `es` ni `en`.
 */
const sameHreflang = (links, urls, { indexable = true } = {}) => {
  const pairs = (list) => list.map(([code, href]) => `${code} ${href}`).sort();
  const expected = HREFLANG.filter(([code, lang]) => indexable || code !== lang).map(
    ([code, lang]) => [code, urls[lang]],
  );
  const found = links
    .filter((l) => l.rel === 'alternate' && l.hreflang)
    .map((l) => [l.hreflang, l.href]);
  return same(pairs(found), pairs(expected));
};
const HREFLANG_MESSAGE = 'hreflang es-CL, es, en-US, en y x-default (→ /es/), con barra final';

const decode = (value) =>
  value
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>');
const read = (path) => readFileSync(join(DIST, path), 'utf8');

/** Atributos de una etiqueta `<meta>` o `<link>` como objeto. */
const attrs = (tag) =>
  Object.fromEntries(
    [...tag.matchAll(/([a-zA-Z:-]+)="([^"]*)"/g)].map(([, key, value]) => [key, decode(value)]),
  );
const tags = (head, name) =>
  [...head.matchAll(new RegExp(`<${name}\\b[^>]*>`, 'g'))].map((match) => attrs(match[0]));

/** Ancho y alto de un JPEG leyendo su marcador SOF (sin dependencias). */
const jpegSize = (file) => {
  const buffer = readFileSync(file);
  let offset = 2;
  while (offset + 9 < buffer.length) {
    if (buffer[offset] !== 0xff) return null;
    const marker = buffer[offset + 1];
    if (marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker)) {
      return { height: buffer.readUInt16BE(offset + 5), width: buffer.readUInt16BE(offset + 7) };
    }
    offset += 2 + buffer.readUInt16BE(offset + 2);
  }
  return null;
};

/** Recorre un valor JSON y reúne cada cadena que parece una URL. */
const urls = (value, found = []) => {
  if (typeof value === 'string') {
    if (/^(https?:|\/|mailto:)/.test(value)) found.push(value);
  } else if (Array.isArray(value)) {
    value.forEach((item) => urls(item, found));
  } else if (value && typeof value === 'object') {
    Object.values(value).forEach((item) => urls(item, found));
  }
  return found;
};

const pages = {};
for (const [lang, info] of Object.entries(LANGS)) {
  console.log(`\n/${lang}/ (${info.code})`);
  const html = read(`${lang}/index.html`);
  const head = html.slice(html.indexOf('<head'), html.indexOf('</head>'));
  const metas = tags(head, 'meta');
  const links = tags(head, 'link');
  const meta = (key) => metas.find((m) => m.name === key || m.property === key)?.content;
  const title = decode(/<title>([^<]*)<\/title>/.exec(head)?.[1] ?? '');
  const canonical = SITE + info.path;

  // --- Metadatos ---
  check(html.includes(`<html lang="${info.code}"`), `<html lang="${info.code}">`);
  check(
    title.length > 0 && title.length <= 60,
    `title de Inicio presente y de hasta 60 caracteres (${title.length})`,
  );
  const description = meta('description') ?? '';
  check(
    description.length >= 50 && description.length <= 160,
    `description de Inicio de 50 a 160 caracteres (${description.length})`,
  );
  const icon = links.find((l) => l.rel === 'icon');
  check(
    icon?.type === 'image/svg+xml' &&
      icon?.href === '/static/img/favicon.svg' &&
      existsSync(join(DIST, 'static/img/favicon.svg')),
    'favicon SVG declarado y presente en dist/',
  );
  check(links.filter((l) => l.rel === 'canonical').length === 1, 'un solo canonical');
  check(links.find((l) => l.rel === 'canonical')?.href === canonical, `canonical = ${canonical}`);
  check(sameHreflang(links, { es: `${SITE}/es/`, en: `${SITE}/en/` }), HREFLANG_MESSAGE);
  check(meta('og:type') === 'website', 'og:type = website');
  check(meta('og:locale') === info.og, `og:locale = ${info.og}`);
  check(
    meta('og:locale:alternate') === LANGS[info.other].og,
    `og:locale:alternate = ${LANGS[info.other].og}`,
  );
  check(meta('og:url') === canonical, 'og:url = canonical');
  check(
    meta('og:title') === title && meta('twitter:title') === title,
    'og:title y twitter:title = title',
  );
  check(
    meta('og:description') === description && meta('twitter:description') === description,
    'og:description y twitter:description = description',
  );
  const ogImage = meta('og:image');
  check(
    Boolean(ogImage?.startsWith(`${SITE}/`)) && ogImage === meta('twitter:image'),
    'og:image absoluta y igual a twitter:image',
  );
  check(
    Boolean(ogImage) && existsSync(join(DIST, new URL(ogImage).pathname)),
    'og:image existe en dist/',
  );
  check(
    meta('og:image:width') === '1200' && meta('og:image:height') === '630',
    'og:image de 1200×630',
  );
  const ogFile = ogImage ? join(DIST, new URL(ogImage).pathname) : '';
  const ogSize = ogFile && /\.jpe?g$/.test(ogFile) ? jpegSize(ogFile) : null;
  check(
    ogSize?.width === 1200 && ogSize?.height === 630,
    `el archivo de la imagen OG mide 1200×630 (${ogSize ? `${ogSize.width}×${ogSize.height}` : 'no es JPEG'})`,
  );
  check(Boolean(ogFile) && statSync(ogFile).size <= 300 * 1024, 'la imagen OG pesa 300 KB o menos');
  check(
    (meta('og:image:alt') ?? '').length > 10 && meta('og:image:alt') === meta('twitter:image:alt'),
    'texto alternativo de la imagen OG',
  );
  check(meta('twitter:card') === 'summary_large_image', 'twitter:card = summary_large_image');

  // --- Hero: frase del perfil Instructor (ADR-155) ---
  const h1 = /<h1[\s\S]*?<\/h1>/.exec(html)?.[0] ?? '';
  const phrase = { es: 'Desarrollo con Agentes de IA', en: 'AI Agent Development' }[lang];
  check(
    /<span class="sr-only"[^>]*>([^<]*)<\/span>/.exec(h1)?.[1] === phrase,
    `el primer sr-only del <h1> (perfil Instructor) dice «${phrase}»`,
  );
  check(
    /<span class="typewriter-text"[^>]*>([^<]*)<\/span>/.exec(h1)?.[1] === phrase,
    `la máquina de escribir parte en «${phrase}» (lo que se ve sin JavaScript)`,
  );

  // --- JSON-LD ---
  const blocks = [
    ...head.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g),
  ].map((m) => m[1]);
  check(blocks.length === 3, `3 bloques JSON-LD (${blocks.length})`);
  const parsed = [];
  for (const block of blocks) {
    try {
      parsed.push(JSON.parse(block));
    } catch (error) {
      check(false, `JSON-LD con sintaxis válida: ${error.message}`);
    }
  }
  const person = parsed.find((d) => d['@type'] === 'Person');
  const website = parsed.find((d) => d['@type'] === 'WebSite');
  const profile = parsed.find((d) => d['@type'] === 'ProfilePage');
  check(Boolean(person) && Boolean(website), 'hay un Person y un WebSite');
  check(Boolean(profile), 'hay un ProfilePage (ADR-155)');
  check(
    parsed.length > 0 && parsed.every((d) => d['@context'] === 'https://schema.org'),
    '@context = https://schema.org',
  );
  pages[lang] = { person, website, profile };
  if (!person || !website) continue;

  check(person['@id'] === `${SITE}/#felipe-cuevas`, 'Person @id estable');
  check(
    person.name === 'Felipe Cuevas' && !('alternateName' in person),
    'Person name «Felipe Cuevas», sin alternateName',
  );
  check(person.url === `${SITE}/es/`, 'Person url = /es/ en los dos idiomas (ADR-155)');
  check(
    person.email === socialLinks.find((l) => l.icon === 'email').href.replace('mailto:', ''),
    'email desde social-links.ts',
  );
  check(person.contactPoint?.email === person.email, 'contactPoint.email = email');
  check(same(person.knowsLanguage, ['es-CL', 'en-US']), 'knowsLanguage = es-CL y en-US');
  check(
    same(person.contactPoint?.availableLanguage, ['es-CL', 'en-US']),
    'availableLanguage = es-CL y en-US',
  );
  check(
    same(
      person.sameAs,
      socialLinks.filter((l) => l.external).map((l) => l.href),
    ),
    'sameAs desde social-links.ts',
  );
  check(Array.isArray(person.jobTitle) && person.jobTitle.length === 4, 'jobTitle con 4 cargos');
  check(person.description.length > 50, 'Person description');
  check(
    Array.isArray(person.knowsAbout) && person.knowsAbout.length === 20,
    'knowsAbout con 20 temas',
  );

  const credentials = person.hasCredential ?? [];
  check(
    credentials.length === certifications.length,
    `hasCredential tiene ${certifications.length} (datos) y hay ${credentials.length}`,
  );
  check(
    certifications.every(
      (c, i) =>
        credentials[i]?.name === c.name &&
        credentials[i]?.url === c.url &&
        credentials[i]?.dateCreated === c.issuedAt,
    ),
    'hasCredential coincide con certifications.ts (nombre, URL y fecha)',
  );
  check(
    credentials.every(
      (c) =>
        c['@type'] === 'EducationalOccupationalCredential' &&
        c.credentialCategory === 'certificate' &&
        c.recognizedBy?.name &&
        c.recognizedBy?.url,
    ),
    'cada credencial con tipo, categoría y emisor (nombre y URL)',
  );
  const { value, plus } = getCountDisplay(credentials.length);
  const expected = `${plus ? '+' : ''}${value}`;
  const shown = [
    ...html.matchAll(/<dt[^>]*>(?:Certificaciones|Certifications)<\/dt><dd[^>]*>(.*?)<\/dd>/g),
    // El valor real va en `sr-only`; la copia visual se revisa en «Cifras del Resumen».
  ].map((m) => /<span class="sr-only"[^>]*>([^<]*)<\/span>/.exec(m[1])?.[1] ?? '');
  check(
    shown.length >= 1 && shown.every((s) => s === expected),
    `cifra de la banda (${shown.join(', ')}) = derivada de ${credentials.length} credenciales (${expected})`,
  );

  // El párrafo del perfil Desarrollador usa la cifra derivada de los datos (ADR-053).
  const prose = plus ? `${lang === 'es' ? 'más de' : 'more than'} ${value}` : String(value);
  check(
    html.includes(`Respaldado por ${prose} certificaciones`) ||
      html.includes(`Backed by ${prose} current professional certifications`),
    `párrafo del hero con "${prose}" certificaciones (derivado de los datos)`,
  );

  check(website['@id'] === `${SITE}/#sitio`, 'WebSite @id estable');
  check(website.url === `${SITE}/es/`, 'WebSite url = /es/ en los dos idiomas (ADR-155)');
  check(same(website.inLanguage, ['es-CL', 'en-US']), 'WebSite inLanguage = ["es-CL", "en-US"]');
  check(website.author?.['@id'] === person['@id'], 'WebSite author → @id de Person');

  // ProfilePage (ADR-155): uno por idioma, con Person como entidad principal.
  check(profile?.['@id'] === `${canonical}#perfil`, 'ProfilePage @id = <página>#perfil');
  check(profile?.url === canonical, 'ProfilePage url = la página');
  check(profile?.inLanguage === info.code, `ProfilePage inLanguage = ${info.code}`);
  check(
    profile?.mainEntity?.['@id'] === `${SITE}/#felipe-cuevas`,
    'ProfilePage mainEntity → @id de Person',
  );
  check(profile?.isPartOf?.['@id'] === `${SITE}/#sitio`, 'ProfilePage isPartOf → @id de WebSite');
  check(
    Boolean(profile) && !('dateCreated' in profile) && !('dateModified' in profile),
    'ProfilePage sin dateCreated ni dateModified (sin fecha real, ADR-094)',
  );

  const allUrls = urls(parsed);
  check(
    allUrls.every((u) => /^(https:\/\/|mailto:)/.test(u)),
    'toda URL del JSON-LD es https absoluta',
  );
  check(
    allUrls.every((u) => !u.includes(' ')),
    'ninguna URL con espacios',
  );
  check(existsSync(join(DIST, new URL(person.image).pathname)), 'Person image existe en dist/');
}

// --- Educación (E50-I01): metadatos, estructura y paridad de la formación ---
const EDUCATION = { es: 'es/educacion', en: 'en/education' };
// La marca «Más reciente» se lee de los textos de la página (E210-I09).
const LATEST_LABEL = JSON.parse(
  readFileSync(new URL('../src/content/education/page.json', import.meta.url), 'utf8'),
).formation.latestLabel;
const education = {};
for (const [lang, info] of Object.entries(LANGS)) {
  const route = EDUCATION[lang];
  console.log(`\n/${route}/ (${info.code})`);
  const html = read(`${route}/index.html`);
  const head = html.slice(html.indexOf('<head'), html.indexOf('</head>'));
  const metas = tags(head, 'meta');
  const links = tags(head, 'link');
  const meta = (key) => metas.find((m) => m.name === key || m.property === key)?.content;
  const title = decode(/<title>([^<]*)<\/title>/.exec(head)?.[1] ?? '');
  const description = meta('description') ?? '';
  const canonical = `${SITE}/${route}/`;

  check(html.includes(`<html lang="${info.code}"`), `<html lang="${info.code}">`);
  check(title.length > 0 && title.length <= 70, `title de hasta 70 caracteres (${title.length})`);
  check(
    description.length >= 50 && description.length <= 170,
    `description de 50 a 170 caracteres (${description.length})`,
  );
  check(links.find((l) => l.rel === 'canonical')?.href === canonical, `canonical = ${canonical}`);
  check(
    sameHreflang(links, { es: `${SITE}/${EDUCATION.es}/`, en: `${SITE}/${EDUCATION.en}/` }),
    HREFLANG_MESSAGE,
  );
  check(meta('og:url') === canonical && meta('og:locale') === info.og, 'og:url y og:locale');
  check(
    meta('og:title') === title && meta('twitter:title') === title,
    'og:title y twitter:title = title',
  );
  check(
    meta('og:description') === description && meta('twitter:description') === description,
    'og:description y twitter:description = description',
  );
  const ogImage = meta('og:image');
  check(
    Boolean(ogImage) &&
      ogImage === meta('twitter:image') &&
      existsSync(join(DIST, new URL(ogImage).pathname)),
    'og:image absoluta, igual a twitter:image y presente en dist/',
  );
  check((meta('og:image:alt') ?? '').length > 10, 'texto alternativo de la imagen OG');

  const body = html.slice(html.indexOf('<body'));
  const count = (re) => (body.match(re) ?? []).length;
  check(count(/<main[\s>]/g) === 1, 'un solo <main>');
  check(count(/<h1[\s>]/g) === 1, 'un solo <h1>');
  const mainHtml = body.slice(body.indexOf('<main'), body.indexOf('</main>'));
  check(/<h1[\s>]/.test(mainHtml), 'el <h1> está dentro de <main>');
  const levels = [...mainHtml.matchAll(/<h([1-6])[\s>]/g)].map((m) => Number(m[1]));
  check(
    levels.every((level, i) => i === 0 || level - levels[i - 1] <= 1),
    `encabezados sin saltos (${levels.join(',')})`,
  );
  // Formación en dos niveles (E210-I09, ADR-156): destacadas, panel y distinciones dentro.
  const formationSection =
    /<section[^>]*aria-labelledby="education-formation-title"[\s\S]*?<\/section>/.exec(
      mainHtml,
    )?.[0] ?? '';
  const inFormation = (re) => (formationSection.match(re) ?? []).length;
  check(inFormation(/data-formation="featured"/g) === 2, 'formación: 2 tarjetas destacadas');
  check(inFormation(/data-formation="group"/g) === 1, 'formación: 1 panel por institución');
  check(inFormation(/data-formation="minor"/g) === 0, 'formación: sin distinciones sueltas');
  check(inFormation(/data-honor[\s>=]/g) === 3, 'formación: 3 distinciones como sellos');
  check(inFormation(/<h3[\s>]/g) === 6, 'formación: 6 <h3>, uno por formación');
  check(
    inFormation(/data-latest[\s>=]/g) === 1 &&
      formationSection.split(LATEST_LABEL[lang]).length === 2,
    `formación: una sola marca «${LATEST_LABEL[lang]}»`,
  );
  const formation = mainHtml.slice(0, mainHtml.indexOf('data-certs'));
  check(
    !/<button|<input|<select|<script/.test(formation),
    'formación sin controles ni scripts (ADR-060)',
  );

  // --- Certificaciones (E50-I02, ADR-061; marco único de E210-I07, ADR-135) ---
  const certItems = [...mainHtml.matchAll(/<li[^>]*data-cert[\s>][\s\S]*?<\/li>/g)].map(
    (m) => m[0],
  );
  check(
    certItems.length === certifications.length,
    `${certifications.length} credenciales en la página (${certItems.length})`,
  );
  check(
    certifications.every((c) =>
      certItems.some(
        (item) => item.includes(c.name) && item.includes(`href="${c.url.replace(/&/g, '&amp;')}"`),
      ),
    ),
    'cada credencial con su nombre y su enlace de verificación (URL sin cambios)',
  );
  check(
    certItems.every(
      (item) =>
        /<img[^>]*loading="lazy"/.test(item) && /<img[^>]*width="\d+"[^>]*height="\d+"/.test(item),
    ),
    'insignias con carga diferida, width y height',
  );
  check(
    certItems.every((item) => /data-cert-open[^>]*hidden|hidden[^>]*data-cert-open/.test(item)),
    'botón de detalle oculto sin JavaScript (el detalle se ve en la fila)',
  );
  // Ficha de credencial (E210-I17, ADR-163): insignia grande y verificador en un <template>.
  const fichaText = {
    es: { badge: 'Insignia de', verifier: 'Verificable en' },
    en: { badge: 'Badge:', verifier: 'Verifiable on' },
  }[lang];
  check(
    certifications.every((c) =>
      certItems.some((item) => {
        const media = /<template[^>]*data-cert-media[^>]*>([\s\S]*?)<\/template>/.exec(item)?.[1];
        const alt = decode(/<img[^>]*alt="([^"]*)"/.exec(media ?? '')?.[1] ?? '');
        return item.includes(c.name) && alt === `${fichaText.badge} ${c.name}`;
      }),
    ),
    `ficha: cada credencial con su insignia grande en un <template> y alt «${fichaText.badge} …»`,
  );
  check(
    certItems.every((item) =>
      new RegExp(`${fichaText.verifier}\\s+(Credly|Oracle CertView|OpenEDG)\\s*<`).test(item),
    ),
    `ficha: cada credencial dice dónde se verifica («${fichaText.verifier} …»)`,
  );
  check(
    /<dialog[^>]*data-cert-dialog[\s\S]*data-cert-dialog-media[\s\S]*data-cert-dialog-category[\s\S]*<\/dialog>/.test(
      mainHtml,
    ),
    'ficha: el diálogo tiene la columna de la insignia y la categoría',
  );
  const panelStart = mainHtml.indexOf('class="certs-panel"');
  const panel =
    panelStart === -1 ? '' : mainHtml.slice(panelStart, mainHtml.indexOf('<dialog', panelStart));
  const certRows = [
    ...panel.matchAll(/<section[^>]*\bid="certs-([a-z-]+)"[^>]*>[\s\S]*?<\/section>/g),
  ].map((m) => ({ category: m[1], html: m[0] }));
  check(
    same(
      certRows.map((row) => row.category),
      [...certificationCategories],
    ),
    `3 filas en el marco único: IA, Cloud y Desarrollo y datos (${certRows.length})`,
  );
  check(
    certRows.length > 0 &&
      certRows.every(({ category, html: row }) => {
        const open = row.slice(0, row.indexOf('>') + 1);
        return (
          open.includes(`aria-labelledby="certs-${category}-title"`) &&
          new RegExp(`<h3[^>]*id="certs-${category}-title"`).test(row)
        );
      }),
    'cada fila con su h3 como nombre accesible',
  );
  const rowNames = certRows.map(({ html: row }) =>
    [...row.matchAll(/<h4[^>]*data-cert-name[^>]*>([^<]*)<\/h4>/g)].map((m) => decode(m[1]).trim()),
  );
  check(
    rowNames.flat().length === certifications.length &&
      certRows.every(({ category }, i) =>
        same(
          rowNames[i],
          certifications
            .filter((c) => c.category === category)
            .sort((a, b) => a.position - b.position)
            // El guion largo va unido a la palabra anterior (DESIGN.md 7.20).
            .map((c) => c.name.replace(/ (?=[–—])/g, '\u00a0')),
        ),
      ),
    `${certifications.length} credenciales en las filas, en el orden de los datos (${rowNames.map((n) => n.length).join(', ')})`,
  );
  const professional = certifications.find((c) => c.id === 'claude-developer-professional');
  const firstAi = /<li[^>]*data-cert[\s>][\s\S]*?<\/li>/.exec(certRows[0]?.html ?? '')?.[0] ?? '';
  check(
    Boolean(professional) &&
      firstAi.includes('Claude Certified Developer – Professional') &&
      firstAi.includes(
        'href="https://www.credly.com/badges/589ffd03-1a2c-47a1-a797-15d8110d3868/public_url"',
      ),
    'Claude Certified Developer – Professional, primera en IA y con su URL de Credly',
  );
  const countWords = { es: ['credencial', 'credenciales'], en: ['credential', 'credentials'] }[
    lang
  ];
  const rowCounts = certRows.map(({ html: row }) =>
    (/data-cert-count[^>]*>([^<]*)</.exec(row)?.[1] ?? '').trim(),
  );
  check(
    same(
      rowCounts,
      certificationCategories.map((category) => {
        const n = certifications.filter((c) => c.category === category).length;
        return `${n} ${countWords[n === 1 ? 0 : 1]}`;
      }),
    ),
    `conteo de cada fila igual a los datos (${rowCounts.join(', ')})`,
  );
  check(
    panel !== '' && !/>\s*(Certificaciones|Certifications)\s*</.test(panel),
    'filas sin el rótulo «Certificaciones» repetido',
  );
  check(
    /<dialog[^>]*aria-labelledby="cert-dialog-title"/.test(mainHtml),
    '<dialog> con nombre accesible',
  );
  check(
    /data-cert-close/.test(mainHtml) &&
      mainHtml.includes(
        `download="${lang === 'en' ? 'CV_Felipe_Cuevas_2026_EN.pdf' : 'CV_Felipe_Cuevas_2026_ES.pdf'}"`,
      ),
    'botón de cierre del diálogo y CV del idioma en el cierre (AT-076, ADR-161)',
  );

  // --- JSON-LD ---
  const ld = [...head.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
  let eduPerson = null;
  try {
    eduPerson = JSON.parse(ld[0]?.[1] ?? 'null');
  } catch (error) {
    check(false, `JSON-LD con sintaxis válida: ${error.message}`);
  }
  check(ld.length === 1 && eduPerson?.['@type'] === 'Person', 'un bloque JSON-LD Person');
  check(eduPerson?.['@id'] === `${SITE}/#felipe-cuevas`, 'Person @id = el de la portada');
  check(eduPerson?.url === `${SITE}/es/`, 'Person url = /es/, como en la portada (ADR-155)');
  check(
    certifications.every(
      (c, i) =>
        eduPerson?.hasCredential?.[i]?.name === c.name &&
        eduPerson?.hasCredential?.[i]?.url === c.url &&
        eduPerson?.hasCredential?.[i]?.dateCreated === c.issuedAt,
    ) && eduPerson?.hasCredential?.length === certifications.length,
    'hasCredential coincide con certifications.ts',
  );
  education[lang] = {
    cells: [...mainHtml.matchAll(/class="cell ([^"]*)"/g)].map((m) => m[1]),
    credentials: eduPerson?.hasCredential,
    certs: certItems.length,
  };
}
check(same(education.es?.cells, education.en?.cells), 'mismo mosaico en /es/ y /en/');
check(
  same(education.es?.credentials, education.en?.credentials),
  'hasCredential idéntico en Educación /es/ y /en/',
);
check(
  same(education.es?.credentials, pages.es?.person?.hasCredential),
  'hasCredential de Educación = el de la portada',
);

// --- Experiencia (E60-I01, ADR-065): metadatos, estructura, grilla de 3 perfiles y enlaces ---
const EXPERIENCE = { es: 'es/experiencia', en: 'en/experience' };
// Destinos de los cuatro perfiles, en el orden en que aparecen en las tarjetas.
const PROFILE_LINKS = {
  es: ['/es/docente/', '/es/desarrollador/', '/es/instructor/', '/es/talento-digital/'],
  en: ['/en/lecturer/', '/en/developer/', '/en/instructor/', '/en/talento-digital/'],
};
const routeExists = (path) => existsSync(join(DIST, path, 'index.html'));
const experience = {};
for (const [lang, info] of Object.entries(LANGS)) {
  const route = EXPERIENCE[lang];
  console.log(`\n/${route}/ (${info.code})`);
  const html = read(`${route}/index.html`);
  const head = html.slice(html.indexOf('<head'), html.indexOf('</head>'));
  const metas = tags(head, 'meta');
  const links = tags(head, 'link');
  const meta = (key) => metas.find((m) => m.name === key || m.property === key)?.content;
  const title = decode(/<title>([^<]*)<\/title>/.exec(head)?.[1] ?? '');
  const description = meta('description') ?? '';
  const canonical = `${SITE}/${route}/`;

  check(html.includes(`<html lang="${info.code}"`), `<html lang="${info.code}">`);
  check(title.length > 0 && title.length <= 70, `title de hasta 70 caracteres (${title.length})`);
  check(
    description.length >= 50 && description.length <= 170,
    `description de 50 a 170 caracteres (${description.length})`,
  );
  check(links.find((l) => l.rel === 'canonical')?.href === canonical, `canonical = ${canonical}`);
  check(
    sameHreflang(links, { es: `${SITE}/${EXPERIENCE.es}/`, en: `${SITE}/${EXPERIENCE.en}/` }),
    HREFLANG_MESSAGE,
  );
  check(meta('og:url') === canonical && meta('og:locale') === info.og, 'og:url y og:locale');
  check(
    meta('og:title') === title && meta('twitter:title') === title,
    'og:title y twitter:title = title',
  );
  check(
    meta('og:description') === description && meta('twitter:description') === description,
    'og:description y twitter:description = description',
  );
  const ogImage = meta('og:image');
  check(
    Boolean(ogImage) &&
      ogImage === meta('twitter:image') &&
      existsSync(join(DIST, new URL(ogImage).pathname)),
    'og:image absoluta, igual a twitter:image y presente en dist/',
  );
  check((meta('og:image:alt') ?? '').length > 10, 'texto alternativo de la imagen OG');

  const body = html.slice(html.indexOf('<body'));
  const count = (re) => (body.match(re) ?? []).length;
  check(count(/<main[\s>]/g) === 1, 'un solo <main>');
  check(count(/<h1[\s>]/g) === 1, 'un solo <h1>');
  const mainHtml = body.slice(body.indexOf('<main'), body.indexOf('</main>'));
  check(/<h1[\s>]/.test(mainHtml), 'el <h1> está dentro de <main>');
  const levels = [...mainHtml.matchAll(/<h([1-6])[\s>]/g)].map((m) => Number(m[1]));
  check(
    levels.every((level, i) => i === 0 || level - levels[i - 1] <= 1),
    `encabezados sin saltos (${levels.join(',')})`,
  );

  // Grilla simétrica de 3 tarjetas, sin controles ni scripts (DESIGN.md 11.5).
  const cards = [...mainHtml.matchAll(/<article[^>]*profile-card[^>]*>[\s\S]*?<\/article>/g)].map(
    (m) => m[0],
  );
  check(cards.length === 3, `3 tarjetas de perfil (${cards.length})`);
  check(
    cards.every((card) => (card.match(/<h2[\s>]/g) ?? []).length === 1),
    'cada tarjeta con un solo <h2>',
  );
  check(
    cards.every((card) => /<img[^>]*\salt="[^"]{10,}"/.test(card)),
    'cada foto con texto alternativo',
  );
  check(
    cards.every(
      (card) => /<img[^>]*\swidth="\d+"[^>]*\sheight="\d+"/.test(card) && /srcset=/.test(card),
    ),
    'cada foto con ancho y alto declarados y srcset',
  );
  check(
    cards.every((card) => (card.match(/class="tag"/g) ?? []).length >= 3),
    'cada tarjeta con sus etiquetas',
  );
  // Línea de tiempo horizontal (E200-I07, ADR-115): 3 hitos en orden cronológico, con un ícono
  // decorativo cada uno; la línea y sus adornos son decorativos (aria-hidden).
  const timeline = /<ol[^>]*data-timeline[^>]*>([\s\S]*?)<\/ol>/.exec(mainHtml)?.[1] ?? '';
  const milestones = [...timeline.matchAll(/<li[\s>][\s\S]*?<\/li>/g)].map((m) => m[0]);
  check(milestones.length === 3, `línea de tiempo con 3 hitos (${milestones.length})`);
  check(
    milestones.every((item) => (item.match(/<svg[^>]*aria-hidden="true"/g) ?? []).length === 1) &&
      milestones.every((item) => (item.match(/<svg/g) ?? []).length === 1),
    'cada hito con un solo ícono, decorativo (aria-hidden)',
  );
  const present = lang === 'es' ? 'Actualidad' : 'Present';
  const since = lang === 'es' ? 'Desde' : 'Since';
  const sinceYears = milestones.map(
    (item) => new RegExp(`class="since"[^>]*>${since} (\\d{4})<`).exec(item)?.[1],
  );
  check(
    same(sinceYears, ['2011', '2012', '2023']),
    `hitos en orden 2011, 2012 y 2023 con «${since} {año}» (${sinceYears.join(', ')})`,
  );
  // Año del nodo y año translúcido: decorativos e iguales al de «Desde».
  check(
    milestones.every((item, i) =>
      ['node-year', 'watermark'].every((cls) =>
        new RegExp(`class="${cls}" aria-hidden="true"[^>]*>${sinceYears[i]}<`).test(item),
      ),
    ),
    'año del nodo y año translúcido decorativos e iguales al de cada hito',
  );
  check(
    /<div class="rail" aria-hidden="true"/.test(mainHtml) &&
      !/<li[\s>]/.test(/<div class="rail"[\s\S]*?<\/div>/.exec(mainHtml)?.[0] ?? ''),
    'línea, flecha, punto vivo y «Hoy» decorativos (aria-hidden)',
  );
  // AT-081: el hito toma el periodo y la modalidad de la tarjeta de su perfil. Las tarjetas van
  // en el orden docente, desarrollador, instructor; los hitos, desarrollador, docente, instructor.
  const cardMeta = cards.map((card) => {
    const m = /class="meta"[^>]*>([^<]*?) · ([^<]*?)</.exec(card);
    return { period: m?.[1]?.trim() ?? '', modality: m?.[2]?.trim() ?? '' };
  });
  const expected = [cardMeta[1], cardMeta[0], cardMeta[2]];
  check(
    same(
      sinceYears,
      expected.map((card) => /^(\d{4})/.exec(card.period)?.[1]),
    ),
    `año de cada hito = año del periodo de su tarjeta (${cardMeta.map((c) => c.period).join(' / ')}) (AT-081)`,
  );
  check(
    same(
      milestones.map((item) => /class="meta"[^>]*>([^<]*)</.exec(item)?.[1]?.trim()),
      expected.map((card) => `${card.modality} · ${card.period.split(/\s*-\s*/)[1]}`),
    ),
    `modalidad y estado de cada hito = los de su tarjeta (${present})`,
  );
  check(
    cards.some((card) => card.includes(`2011 - ${present}`)) && !/2020/.test(mainHtml),
    'tarjeta Desarrollador vigente (2011 - hoy) y sin «2020» en la página',
  );
  check(
    !/<button|<input|<select|<script|<dialog/.test(mainHtml),
    'página sin controles ni scripts',
  );
  check(!/\sdownload[=\s>]/.test(mainHtml), 'sin «Descargar CV» en la página (ADR-057)');

  // Enlaces internos del <main>: cada uno existe en dist/. La lista cerrada de rutas pendientes
  // de ADR-065 se retiró en E100-I01, al existir las 4 páginas de perfil (ADR-075).
  const hrefs = [...mainHtml.matchAll(/<a\s[^>]*href="([^"]+)"/g)].map((m) => decode(m[1]));
  check(
    same(hrefs, PROFILE_LINKS[lang]),
    `4 enlaces a los perfiles, en orden (${hrefs.join(', ')})`,
  );
  check(
    hrefs.every(
      (href) => href.startsWith(`/${lang}/`) && href.endsWith('/') && !href.includes('.html'),
    ),
    'enlaces con prefijo de idioma, barra final y sin .html',
  );
  const unresolved = hrefs.filter((href) => !routeExists(href));
  check(unresolved.length === 0, `todo enlace existe en dist/ (${unresolved.join(', ') || 'ok'})`);
  experience[lang] = {
    milestones: milestones.length,
    photos: cards.map((card) => /<img[^>]*\ssrc="[^"]*\/([a-z]+)\./.exec(card)?.[1]),
    tags: cards.map((card) => (card.match(/class="tag"/g) ?? []).length),
    links: hrefs.length,
    h2: levels.filter((level) => level === 2).length,
  };
}
check(
  same(experience.es, experience.en),
  'misma grilla (fotos, etiquetas y enlaces) en /es/ y /en/',
);

// --- Desarrollador (E70-I01, ADR-067): metadatos, cabecera, aspectos técnicos y 36 tecnologías ---
const DEVELOPER = { es: 'es/desarrollador', en: 'en/developer' };
// Cantidad de tecnologías por categoría, en el orden de main:desarrollador.html (36 en total).
const TECH_COUNTS = [4, 12, 9, 6, 5];
const DEVELOPER_TEXT = {
  es: {
    h1: 'Desarrollador Full Stack',
    meta: '2011 - Actualidad · Modalidad semipresencial y remota',
  },
  en: { h1: 'Full Stack Developer', meta: '2011 - Present · Blended and remote' },
};
const developer = {};
for (const [lang, info] of Object.entries(LANGS)) {
  const route = DEVELOPER[lang];
  console.log(`\n/${route}/ (${info.code})`);
  if (!existsSync(join(DIST, route, 'index.html'))) {
    check(false, `existe dist/${route}/index.html`);
    continue;
  }
  const html = read(`${route}/index.html`);
  const head = html.slice(html.indexOf('<head'), html.indexOf('</head>'));
  const metas = tags(head, 'meta');
  const links = tags(head, 'link');
  const meta = (key) => metas.find((m) => m.name === key || m.property === key)?.content;
  const title = decode(/<title>([^<]*)<\/title>/.exec(head)?.[1] ?? '');
  const description = meta('description') ?? '';
  const canonical = `${SITE}/${route}/`;

  check(html.includes(`<html lang="${info.code}"`), `<html lang="${info.code}">`);
  check(title.length > 0 && title.length <= 70, `title de hasta 70 caracteres (${title.length})`);
  check(
    description.length >= 50 && description.length <= 170,
    `description de 50 a 170 caracteres (${description.length})`,
  );
  check(links.find((l) => l.rel === 'canonical')?.href === canonical, `canonical = ${canonical}`);
  check(
    sameHreflang(links, { es: `${SITE}/${DEVELOPER.es}/`, en: `${SITE}/${DEVELOPER.en}/` }),
    HREFLANG_MESSAGE,
  );
  check(meta('og:url') === canonical && meta('og:locale') === info.og, 'og:url y og:locale');
  check(
    meta('og:title') === title && meta('twitter:title') === title,
    'og:title y twitter:title = title',
  );
  check(
    meta('og:description') === description && meta('twitter:description') === description,
    'og:description y twitter:description = description',
  );
  check((meta('og:image:alt') ?? '').length > 10, 'texto alternativo de la imagen OG');

  const body = html.slice(html.indexOf('<body'));
  const count = (re) => (body.match(re) ?? []).length;
  check(count(/<main[\s>]/g) === 1, 'un solo <main>');
  check(count(/<h1[\s>]/g) === 1, 'un solo <h1>');
  const mainHtml = body.slice(body.indexOf('<main'), body.indexOf('</main>'));
  const levels = [...mainHtml.matchAll(/<h([1-6])[\s>]/g)].map((m) => Number(m[1]));
  check(
    levels[0] === 1 && levels.every((level, i) => i === 0 || level - levels[i - 1] <= 1),
    `el <h1> abre el <main> y los encabezados no saltan (${levels.join(',')})`,
  );
  const text = (fragment) =>
    decode(fragment.replace(/<[^>]+>/g, ' '))
      .replace(/\s+/g, ' ')
      .trim();

  // Cabecera (ADR-067 y ADR-162): instituciones iguales a Experiencia y sin «UTECH».
  const h1 = text(/<h1[^>]*>([\s\S]*?)<\/h1>/.exec(mainHtml)?.[1] ?? '');
  check(h1 === DEVELOPER_TEXT[lang].h1, `<h1> = «${DEVELOPER_TEXT[lang].h1}» (${h1})`);
  const header = mainHtml.slice(0, mainHtml.indexOf('</h1>') + 400);
  check(
    /class="institutions[^"]*"[^>]*>\s*INACAP \| Duoc UC \| IPLACEX\s*</.test(header),
    'instituciones «INACAP | Duoc UC | IPLACEX»',
  );
  check(
    text(/data-period[^>]*>([\s\S]*?)<\/p>/.exec(mainHtml)?.[1] ?? '') ===
      DEVELOPER_TEXT[lang].meta,
    `periodo y modalidad = «${DEVELOPER_TEXT[lang].meta}»`,
  );
  check(!/UTECH/i.test(mainHtml), 'sin «UTECH» en la página (ADR-067)');

  // Aspectos técnicos: 4 entradas con h3 e ícono decorativo de icons.ts.
  const aspects = /<ul[^>]*data-aspects[^>]*>([\s\S]*?)<\/ul>/.exec(mainHtml)?.[1] ?? '';
  const aspectItems = [...aspects.matchAll(/<li[\s>][\s\S]*?<\/li>/g)].map((m) => m[0]);
  check(aspectItems.length === 4, `4 aspectos técnicos (${aspectItems.length})`);
  check(
    aspectItems.every((item) => /<h3[\s>]/.test(item) && /<svg[^>]*aria-hidden="true"/.test(item)),
    'cada aspecto con h3 e ícono decorativo',
  );

  // Muro de tecnologías: 5 categorías con h3 y lista, 36 fichas con SVG presente en dist/.
  const wall = /<div[^>]*data-technologies[^>]*>([\s\S]*)/.exec(mainHtml)?.[1] ?? '';
  const categories = [
    ...wall.matchAll(
      /<h3[^>]*id="([^"]+)"[^>]*>([\s\S]*?)<\/h3>\s*<ul[^>]*aria-labelledby="([^"]+)"[^>]*>([\s\S]*?)<\/ul>/g,
    ),
  ];
  check(categories.length === 5, `5 categorías de tecnologías (${categories.length})`);
  check(
    categories.every((m) => m[1] === m[3]),
    'cada lista nombrada por el h3 de su categoría',
  );
  const tiles = categories.map((m) =>
    [...m[4].matchAll(/<li[^>]*data-tech="([^"]+)"[^>]*>([\s\S]*?)<\/li>/g)].map((t) => ({
      id: t[1],
      html: t[2],
      name: text(/class="name[^"]*"[^>]*>([\s\S]*?)<\/span>/.exec(t[2])?.[1] ?? ''),
    })),
  );
  const flat = tiles.flat();
  check(
    same(
      tiles.map((list) => list.length),
      TECH_COUNTS,
    ),
    `tecnologías por categoría ${TECH_COUNTS.join('/')} (${tiles.map((l) => l.length).join('/')})`,
  );
  check(
    flat.length === 36 && new Set(flat.map((t) => t.id)).size === 36,
    `36 tecnologías sin repetir (${flat.length})`,
  );
  const images = flat.map((t) => /<img\s[^>]*>/.exec(t.html)?.[0] ?? '');
  check(
    images.every(
      (img) =>
        /\salt=""/.test(img) &&
        /\swidth="28"/.test(img) &&
        /\sheight="28"/.test(img) &&
        /\sloading="lazy"/.test(img),
    ),
    'cada logo decorativo, de 28 × 28 declarados y con carga diferida',
  );
  check(
    images.every((img) => {
      const src = /\ssrc="([^"]+)"/.exec(img)?.[1] ?? '';
      return src.startsWith('/_astro/') && src.endsWith('.svg') && existsSync(join(DIST, src));
    }),
    'cada logo es un SVG presente en dist/_astro/ (sin data URI)',
  );
  check(
    flat.every((t) => t.name.length > 0 && /class="role/.test(t.html)),
    'cada ficha con nombre y rol visibles',
  );
  // Desde E70-I02 el portafolio lleva filtros: el control se acota a lo anterior a él.
  check(
    !/<button|<input|<select|<script|<dialog/.test(mainHtml.split('data-portfolio')[0]),
    'cabecera, aspectos y tecnologías sin controles ni scripts',
  );
  developer[lang] = {
    counts: tiles.map((list) => list.length),
    ids: flat.map((t) => t.id),
    names: flat.map((t) => t.name),
    aspects: aspectItems.length,
    levels,
  };
}
check(
  same(developer.es?.ids, developer.en?.ids) &&
    same(developer.es?.names, developer.en?.names) &&
    same(developer.es?.counts, developer.en?.counts) &&
    developer.es?.aspects === developer.en?.aspects &&
    same(developer.es?.levels, developer.en?.levels),
  'paridad Desarrollador: mismas 36 tecnologías, nombres, categorías y encabezados en /es/ y /en/',
);

// --- Docente (E80-I01, ADR-070): metadatos, cabecera, asignaturas, zigzag, tutoría y cargos ---
const LECTURER = { es: 'es/docente', en: 'en/lecturer' };
const LECTURER_TEXT = {
  es: {
    h1: 'Docente Universitario',
    meta: '2012 - Actualidad · Modalidad semipresencial',
    highlight: 'Docente con +10 años de experiencia',
    stats: ['+10', '+3.500', '1'],
  },
  en: {
    h1: 'University Lecturer',
    meta: '2012 - Present · Blended format',
    highlight: 'Lecturer with +10 years of experience',
    stats: ['+10', '+3,500', '1'],
  },
};
const LECTURER_INSTITUTIONS = ['iplacex', 'duoc', 'inacap'];
const LINKEDIN_EXPERIENCE = 'https://www.linkedin.com/in/ffelipecuevasc/details/experience/';
const lecturer = {};
for (const [lang, info] of Object.entries(LANGS)) {
  const route = LECTURER[lang];
  console.log(`\n/${route}/ (${info.code})`);
  if (!existsSync(join(DIST, route, 'index.html'))) {
    check(false, `existe dist/${route}/index.html`);
    continue;
  }
  const html = read(`${route}/index.html`);
  const head = html.slice(html.indexOf('<head'), html.indexOf('</head>'));
  const metas = tags(head, 'meta');
  const links = tags(head, 'link');
  const meta = (key) => metas.find((m) => m.name === key || m.property === key)?.content;
  const title = decode(/<title>([^<]*)<\/title>/.exec(head)?.[1] ?? '');
  const description = meta('description') ?? '';
  const canonical = `${SITE}/${route}/`;

  check(html.includes(`<html lang="${info.code}"`), `<html lang="${info.code}">`);
  check(title.length > 0 && title.length <= 70, `title de hasta 70 caracteres (${title.length})`);
  check(
    description.length >= 50 && description.length <= 170,
    `description de 50 a 170 caracteres (${description.length})`,
  );
  check(links.find((l) => l.rel === 'canonical')?.href === canonical, `canonical = ${canonical}`);
  check(
    sameHreflang(links, { es: `${SITE}/${LECTURER.es}/`, en: `${SITE}/${LECTURER.en}/` }),
    HREFLANG_MESSAGE,
  );
  check(meta('og:url') === canonical && meta('og:locale') === info.og, 'og:url y og:locale');
  check(
    meta('og:title') === title && meta('twitter:title') === title,
    'og:title y twitter:title = title',
  );
  check(
    meta('og:description') === description && meta('twitter:description') === description,
    'og:description y twitter:description = description',
  );
  check((meta('og:image:alt') ?? '').length > 10, 'texto alternativo de la imagen OG');

  const body = html.slice(html.indexOf('<body'));
  const count = (re) => (body.match(re) ?? []).length;
  check(count(/<main[\s>]/g) === 1, 'un solo <main>');
  check(count(/<h1[\s>]/g) === 1, 'un solo <h1>');
  const mainHtml = body.slice(body.indexOf('<main'), body.indexOf('</main>'));
  const levels = [...mainHtml.matchAll(/<h([1-6])[\s>]/g)].map((m) => Number(m[1]));
  check(
    levels[0] === 1 && levels.every((level, i) => i === 0 || level - levels[i - 1] <= 1),
    `el <h1> abre el <main> y los encabezados no saltan (${levels.join(',')})`,
  );
  const text = (fragment) =>
    decode(fragment.replace(/<[^>]+>/g, ' '))
      .replace(/\s+/g, ' ')
      .trim();

  // Cabecera (ADR-070): instituciones sin UTECH, periodo y modalidad de Experiencia y cifra
  // derivada de stats.json, como texto (no <button>).
  const h1 = text(/<h1[^>]*>([\s\S]*?)<\/h1>/.exec(mainHtml)?.[1] ?? '');
  check(h1 === LECTURER_TEXT[lang].h1, `<h1> = «${LECTURER_TEXT[lang].h1}» (${h1})`);
  check(
    /class="institutions[^"]*"[^>]*>\s*INACAP \| Duoc UC \| IPLACEX\s*</.test(mainHtml),
    'instituciones «INACAP | Duoc UC | IPLACEX»',
  );
  check(!/UTECH/.test(mainHtml), 'sin «UTECH» en la página (ADR-070)');
  check(
    text(/data-period[^>]*>([\s\S]*?)<\/p>/.exec(mainHtml)?.[1] ?? '') === LECTURER_TEXT[lang].meta,
    `periodo y modalidad = «${LECTURER_TEXT[lang].meta}»`,
  );
  const highlight = text(/data-highlight[^>]*>([\s\S]*?)<\/p>/.exec(mainHtml)?.[1] ?? '').replace(
    /\+\s+/g,
    '+',
  );
  check(
    highlight === LECTURER_TEXT[lang].highlight,
    `cifra de la cabecera = «${LECTURER_TEXT[lang].highlight}» (${highlight})`,
  );
  const index = /<nav[^>]*class="index[^"]*"[^>]*>([\s\S]*?)<\/nav>/.exec(mainHtml)?.[1] ?? '';
  check(
    same(
      [...index.matchAll(/href="#([a-z]+)"/g)].map((m) => m[1]),
      LECTURER_INSTITUTIONS,
    ),
    'índice de instituciones con enlaces a #iplacex, #duoc e #inacap',
  );

  // Asignaturas: grilla de 4 tarjetas con h3 y 2 etiquetas cada una.
  const courses = /<ul[^>]*data-courses[^>]*>([\s\S]*?)<\/ul>/.exec(mainHtml)?.[1] ?? '';
  const courseItems = [...courses.matchAll(/<li[\s>][\s\S]*?<\/li>/g)].map((m) => m[0]);
  check(courseItems.length === 4, `4 asignaturas (${courseItems.length})`);
  check(
    courseItems.every(
      (item) => /<h3[\s>]/.test(item) && (item.match(/class="tag"/g) ?? []).length === 2,
    ),
    'cada asignatura con h3 y 2 etiquetas',
  );

  // Zigzag: 3 franjas con id, h3, enlace externo avisado y nombre accesible distinto.
  const stripes = LECTURER_INSTITUTIONS.map((id) => {
    const start = mainHtml.indexOf(`<section id="${id}"`);
    return start < 0 ? '' : mainHtml.slice(start, mainHtml.indexOf('</section>', start));
  });
  check(
    stripes.every((s) => s.length > 0 && /<h3[\s>]/.test(s)),
    '3 franjas (#iplacex, #duoc, #inacap) con h3',
  );
  check(
    stripes.every((s) => {
      const a = /<a\s[^>]*>[\s\S]*?<\/a>/.exec(s)?.[0] ?? '';
      return (
        a.includes(`href="${LINKEDIN_EXPERIENCE}"`) &&
        /target="_blank"/.test(a) &&
        /rel="noopener noreferrer"/.test(a) &&
        /class="sr-only"/.test(a)
      );
    }),
    '«Ver más información» a LinkedIn en pestaña nueva, avisada',
  );
  const moreNames = stripes.map((s) => text(/<a\s[^>]*>([\s\S]*?)<\/a>/.exec(s)?.[1] ?? ''));
  check(new Set(moreNames).size === 3, 'los 3 enlaces a LinkedIn con nombre accesible distinto');
  const photo = /<img\s[^>]*>/.exec(stripes[2])?.[0] ?? '';
  check(
    /\salt="[^"]{10,}"/.test(photo) &&
      /\swidth="\d+"/.test(photo) &&
      /\sheight="\d+"/.test(photo) &&
      /\sloading="lazy"/.test(photo),
    'foto de INACAP con alt, ancho y alto declarados y carga diferida',
  );
  check(
    !/2014/.test(stripes[2]),
    'el texto de INACAP no repite el año del EFC (un solo hito, 2015)',
  );

  // Tutoría: 3 cifras, «+10» y «+2.000» derivadas de stats.json.
  const statsHtml = /<dl[^>]*data-mentoring-stats[^>]*>([\s\S]*?)<\/dl>/.exec(mainHtml)?.[1] ?? '';
  const figures = [...statsHtml.matchAll(/<dd[^>]*>([\s\S]*?)<\/dd>/g)].map((m) =>
    text(m[1]).replace(/\s+/g, ''),
  );
  check(
    same(figures, LECTURER_TEXT[lang].stats),
    `cifras de tutoría ${LECTURER_TEXT[lang].stats.join(' / ')} (${figures.join(' / ')})`,
  );

  // Cargos especiales: 2 entradas; EFC en 2015 y hackatón en 2018, ambos en INACAP.
  const roles = /<ul[^>]*data-roles[^>]*>([\s\S]*?)<\/ul>/.exec(mainHtml)?.[1] ?? '';
  // AT-163 (E200-I09): el año usa data-role-year; data-year es del script del pie, que cambia su
  // texto por el año actual, así que no debe aparecer en el <main>.
  const years = [...roles.matchAll(/data-role-year[^>]*>([\s\S]*?)<\/p>/g)].map((m) => text(m[1]));
  check(
    same(years, ['2015 · INACAP', '2018 · INACAP']),
    `cargos especiales 2015 y 2018 en INACAP (${years.join(' / ')})`,
  );
  check(!/\sdata-year[\s=>]/.test(mainHtml), 'sin data-year en el <main> (AT-163)');
  check(!/<button|<input|<select|<script|<dialog/.test(mainHtml), 'sin controles ni scripts');

  lecturer[lang] = {
    levels,
    courses: courseItems.length,
    stripes: stripes.map((s) => s.length > 0),
    figures: figures.map((f) => f.replace(/[.,]/g, '')),
    years,
    hrefs: [...mainHtml.matchAll(/href="([^"]+)"/g)].map((m) => m[1]),
  };
}
check(
  same(lecturer.es, lecturer.en),
  'paridad Docente: mismos encabezados, asignaturas, franjas, cifras, cargos y enlaces en /es/ y /en/',
);

// --- Instructor (E90-I01, ADR-072): metadatos, cabecera, banda titular, cursos y planes SENCE ---
const INSTRUCTOR = { es: 'es/instructor', en: 'en/instructor' };
const INSTRUCTOR_TEXT = {
  es: { h1: 'Instructor REUF', certificate: 'Descargar Certificado REUF (PDF)' },
  en: { h1: 'REUF Instructor', certificate: 'Download REUF certificate (PDF, Spanish)' },
};
// La misma URL de main (AT-043): el PDF se copia sin cambios a public/static/.
const REUF_CERTIFICATE = '/static/Certificado_REUF_Aprobados_Felipe_Cuevas_2026.pdf';
// Relatoría (E90-I02; E210-I05, ADR-133): ids, instituciones y año de inicio, del más reciente
// al más antiguo. La primera (Alun) es la destacada.
const TEACHING_IDS = [
  'alun',
  'otec-capacita-tu-futuro',
  'skillnest',
  'alura-latam',
  'otec-transversal',
  'otec-planacap',
  'otec-los-andes',
  'otec-degasa',
];
const TEACHING_INSTITUTIONS = [
  'Alun',
  'OTEC Capacita Tu Futuro',
  'Skillnest',
  'Alura Latam',
  'OTEC Transversal',
  'OTEC Planacap',
  'OTEC Los Andes',
  'OTEC DEGASA',
];
const TEACHING_YEARS = ['2026', '2026', '2026', '2026', '2025', '2025', '2024', '2023'];
// Logos (ADR-133): de tecnología en los bootcamps (destacada primero) y de institución en la
// relatoría; las OTEC llevan el ícono `cast-for-education`.
const COURSE_LOGOS = [
  'openai',
  'java',
  'python',
  'apache-spark',
  'anaconda',
  'aws',
  'claude',
  'javascript',
];
const TEACHING_LOGOS = { alun: 'alun', skillnest: 'skillnest', 'alura-latam': 'alura-latam' };
const OTEC_IDS = TEACHING_IDS.filter((id) => id.startsWith('otec-'));
const iconPath = (name) => symbolIcons[name];
const CAST_FOR_EDUCATION = iconPath('cast-for-education');
const NEW_RELEASES = iconPath('new-releases');
// <img> decorativo de un logo: alt vacío, ancho y alto, y src con el nombre (Astro agrega hash).
const logoImg = (html, name) =>
  new RegExp(`<img[^>]*src="/_astro/${name}\\.[^"]*\\.svg"[^>]*>`).exec(html)?.[0] ?? '';
const decorativeImg = (img, size) =>
  /\salt=""/.test(img) &&
  new RegExp(`\\swidth="${size}"`).test(img) &&
  new RegExp(`\\sheight="${size}"`).test(img) &&
  /\sloading="lazy"/.test(img);
const instructor = {};
const INSTRUCTOR_EQUIVALENT = {
  '/es/talento-digital/': '/en/talento-digital/',
  '/es/servicios/capacitacion/': '/en/services/training/',
};
console.log('\nCertificado REUF');
check(existsSync(join(DIST, REUF_CERTIFICATE)), `existe dist${REUF_CERTIFICATE} (AT-043)`);
for (const [lang, info] of Object.entries(LANGS)) {
  const route = INSTRUCTOR[lang];
  console.log(`\n/${route}/ (${info.code})`);
  if (!existsSync(join(DIST, route, 'index.html'))) {
    check(false, `existe dist/${route}/index.html`);
    continue;
  }
  const html = read(`${route}/index.html`);
  const head = html.slice(html.indexOf('<head'), html.indexOf('</head>'));
  const metas = tags(head, 'meta');
  const links = tags(head, 'link');
  const meta = (key) => metas.find((m) => m.name === key || m.property === key)?.content;
  const title = decode(/<title>([^<]*)<\/title>/.exec(head)?.[1] ?? '');
  const description = meta('description') ?? '';
  const canonical = `${SITE}/${route}/`;

  check(html.includes(`<html lang="${info.code}"`), `<html lang="${info.code}">`);
  check(title.length > 0 && title.length <= 70, `title de hasta 70 caracteres (${title.length})`);
  check(
    description.length >= 50 && description.length <= 170,
    `description de 50 a 170 caracteres (${description.length})`,
  );
  check(links.find((l) => l.rel === 'canonical')?.href === canonical, `canonical = ${canonical}`);
  check(
    sameHreflang(links, { es: `${SITE}/${INSTRUCTOR.es}/`, en: `${SITE}/${INSTRUCTOR.en}/` }),
    HREFLANG_MESSAGE,
  );
  check(meta('og:url') === canonical && meta('og:locale') === info.og, 'og:url y og:locale');
  check(
    meta('og:title') === title && meta('twitter:title') === title,
    'og:title y twitter:title = title',
  );
  check(
    meta('og:description') === description && meta('twitter:description') === description,
    'og:description y twitter:description = description',
  );
  check((meta('og:image:alt') ?? '').length > 10, 'texto alternativo de la imagen OG');

  const body = html.slice(html.indexOf('<body'));
  const count = (re) => (body.match(re) ?? []).length;
  check(count(/<main[\s>]/g) === 1, 'un solo <main>');
  check(count(/<h1[\s>]/g) === 1, 'un solo <h1>');
  const mainHtml = body.slice(body.indexOf('<main'), body.indexOf('</main>'));
  const levels = [...mainHtml.matchAll(/<h([1-6])[\s>]/g)].map((m) => Number(m[1]));
  check(
    levels[0] === 1 && levels.every((level, i) => i === 0 || level - levels[i - 1] <= 1),
    `el <h1> abre el <main> y los encabezados no saltan (${levels.join(',')})`,
  );
  const text = (fragment) =>
    decode(fragment.replace(/<[^>]+>/g, ' '))
      .replace(/\s+/g, ' ')
      .trim();
  const h1 = text(/<h1[^>]*>([\s\S]*?)<\/h1>/.exec(mainHtml)?.[1] ?? '');
  check(h1 === INSTRUCTOR_TEXT[lang].h1, `<h1> «${INSTRUCTOR_TEXT[lang].h1}» (${h1})`);
  const lead = /<p[^>]*data-lead[^>]*>([\s\S]*?)<\/p>/.exec(mainHtml)?.[1] ?? '';
  check(/<strong[^>]*>REUF<\/strong>/.test(lead), 'bajada con énfasis en REUF (ADR-068)');
  check(!mainHtml.includes('**'), 'sin asteriscos de énfasis sin procesar');

  // Banda titular: «+3» y «+150» derivadas de stats.json; certificado con la URL de main.
  const statsHtml = /<dl[^>]*data-titular-stats[^>]*>([\s\S]*?)<\/dl>/.exec(mainHtml)?.[1] ?? '';
  const figures = [...statsHtml.matchAll(/<dd[^>]*>([\s\S]*?)<\/dd>/g)].map((m) =>
    text(m[1]).replace(/\s+/g, ''),
  );
  check(same(figures, ['+3', '+150']), `cifras del titular +3 / +150 (${figures.join(' / ')})`);
  const cert = /<div[^>]*data-certificate[^>]*>([\s\S]*?)<\/div>/.exec(mainHtml)?.[1] ?? '';
  const certLink = attrs(/<a\s[^>]*>/.exec(cert)?.[0] ?? '');
  check(certLink.href === REUF_CERTIFICATE, `certificado en ${REUF_CERTIFICATE}`);
  check('download' in certLink, 'el enlace del certificado lleva el atributo de descarga');
  check(
    certLink['aria-label'] === INSTRUCTOR_TEXT[lang].certificate,
    `nombre accesible «${INSTRUCTOR_TEXT[lang].certificate}» (${certLink['aria-label']})`,
  );
  check(
    /data-language-note/.test(cert) === (lang === 'en'),
    lang === 'en' ? 'aviso de PDF en español (ADR-017)' : 'sin aviso de idioma en es-CL',
  );

  // Principales cursos: 1 destacado con 4 datos y 6 etiquetas, y 7 bootcamps.
  const featured = /data-featured-course[^>]*>([\s\S]*?)<\/article>/.exec(mainHtml)?.[1] ?? '';
  const facts = [...featured.matchAll(/<dd[^>]*>([\s\S]*?)<\/dd>/g)].map((m) => text(m[1]));
  check(
    same(facts, ['190', '9', 'N4', '2026']),
    `PF1822: 190 h, 9 módulos, N4 y 2026 (${facts.join(' / ')})`,
  );
  check((featured.match(/class="tag[\s"]/g) ?? []).length === 6, 'PF1822 con 6 etiquetas');
  const courses = count(/data-course[\s>]/g);
  check(courses === 7, `7 bootcamps (${courses})`);
  // Logos de los bootcamps (ADR-133): placa con <img> decorativo de 28 px, sin Material Symbols
  // (salvo `new-releases` en el rótulo de la destacada).
  const mosaic = /<div[^>]*data-courses[^>]*>([\s\S]*?)<\/section>/.exec(mainHtml)?.[1] ?? '';
  const courseImgs = [...mosaic.matchAll(/<img[^>]*>/g)].map((m) => m[0]);
  const courseLogos = courseImgs.map((img) => /src="\/_astro\/([a-z0-9-]+)\./.exec(img)?.[1]);
  check(
    same(courseLogos, COURSE_LOGOS),
    `logos de los bootcamps en orden (${courseLogos.join(', ')})`,
  );
  check(
    courseImgs.length === 8 && courseImgs.every((img) => decorativeImg(img, 28)),
    'cada logo de bootcamp es <img> decorativo de 28 px con alt="", ancho, alto y carga diferida',
  );
  check(
    (mosaic.match(/<span class="plate"[^>]*>\s*<img/g) ?? []).length === 8,
    'cada logo de bootcamp va en la placa (ADR-069)',
  );
  const mosaicSymbols = [...mosaic.matchAll(/<path d="([^"]+)"/g)].map((m) => m[1]);
  check(
    mosaicSymbols.length === 1 && mosaicSymbols[0] === NEW_RELEASES,
    `ningún bootcamp usa Material Symbols, salvo new-releases en el rótulo (${mosaicSymbols.length})`,
  );
  const instructorCss =
    [...html.matchAll(/href="(\/_astro\/[^"]+\.css)"/g)]
      .map((m) => readFileSync(join(DIST, m[1]), 'utf8'))
      .join('') + [...html.matchAll(/<style>([\s\S]*?)<\/style>/g)].map((m) => m[1]).join('');
  check(
    /background-color:var\(--tech-plate-bg\)/.test(instructorCss),
    'la placa de Instructor usa --tech-plate-bg (ADR-069)',
  );

  // Planes SENCE: 2 fechas (agosto 2026 y octubre 2025) y 6 planes, PF1822 destacado.
  const plans = /<ol[^>]*data-plans[^>]*>([\s\S]*?)<\/ol>/.exec(mainHtml)?.[1] ?? '';
  const dates = [...plans.matchAll(/<h3[^>]*>([\s\S]*?)<\/h3>/g)].map((m) => text(m[1]));
  check(
    dates.length === 2 && /2026/.test(dates[0]) && /2025/.test(dates[1]),
    `fechas 2026 y 2025 (${dates.join(' / ')})`,
  );
  const planItems = [...plans.matchAll(/<li[^>]*data-plan[\s>][\s\S]*?<\/li>/g)].map((m) => m[0]);
  check(planItems.length === 6, `6 planes SENCE (${planItems.length})`);
  check(
    /featured/.test(planItems[0] ?? '') && /PF1822/.test(planItems[0] ?? ''),
    'PF1822 es el plan destacado',
  );
  check(/PF1163/.test(planItems[1] ?? ''), 'PF1163 es el segundo plan');
  // AT-089: el texto del plan escribe el número de módulos en palabras («nueve»); se compara
  // con la tarjeta (facts[0] = horas, facts[1] = módulos) en cifras o en palabras.
  const NUMBER_WORDS = { es: { 9: 'nueve' }, en: { 9: 'nine' } };
  const planText = text(planItems[0] ?? '');
  const [planHours, planModules] = facts;
  const moduleWord = NUMBER_WORDS[lang][planModules] ?? planModules;
  const planUnits = lang === 'es' ? ['horas', 'módulos'] : ['hours', 'modules'];
  check(
    new RegExp(`\\b${planHours} ${planUnits[0]}\\b`).test(planText) &&
      new RegExp(`\\b(${planModules}|${moduleWord}) ${planUnits[1]}\\b`).test(planText),
    `texto del plan PF1822 = tarjeta: ${planHours} ${planUnits[0]} / ${moduleWord} ${planUnits[1]} (AT-089)`,
  );
  check(!/<button|<input|<select|<script|<dialog/.test(mainHtml), 'sin controles ni scripts');

  // Relatoría (E90-I02, ADR-073; ADR-133): 8 experiencias en orden descendente (la destacada
  // primero), con instituciones sin traducir, un periodo cada una y énfasis sin clases (ADR-068).
  // La destacada lleva su propia lista de chips: se lee hasta el cierre de la sección.
  const teachingHtml = /<ul[^>]*data-teaching[^>]*>([\s\S]*?)<\/section>/.exec(mainHtml)?.[1];
  check(teachingHtml !== undefined, 'existe la sección de relatoría');
  const experiences = [...(teachingHtml ?? '').matchAll(/data-experience="([^"]+)"/g)].map(
    (m) => m[1],
  );
  check(
    same(experiences, TEACHING_IDS),
    `8 experiencias en orden descendente (${experiences.join(', ')})`,
  );
  const institutions = [...(teachingHtml ?? '').matchAll(/<h3[^>]*>([\s\S]*?)<\/h3>/g)].map((m) =>
    text(m[1]),
  );
  check(
    same(institutions, TEACHING_INSTITUTIONS),
    `instituciones sin traducir (${institutions.join(', ')})`,
  );
  const periods = [
    ...(teachingHtml ?? '').matchAll(/<p class="meta(?:\s[^"]*)?"[^>]*>([\s\S]*?)<\/p>/g),
  ].map((m) => text(m[1]));
  check(
    periods.length === 8 && periods.every((p, i) => p.includes(TEACHING_YEARS[i])),
    `periodo con el año correcto en cada experiencia (${periods.map((p) => /\d{4}/.exec(p)?.[0]).join(', ')})`,
  );
  check(
    (teachingHtml ?? '').includes('<strong'),
    'la relatoría lleva énfasis renderizado como <strong>',
  );
  check(
    !/<strong[^>]*\sclass=/.test(mainHtml),
    'ningún <strong> lleva clases (énfasis con **, ADR-068)',
  );
  check(
    TEACHING_IDS.every((id) => new RegExp(`\\sid="${id}"`).test(teachingHtml ?? '')),
    'cada experiencia conserva su ancla de main (#skillnest, #alura-latam…)',
  );

  // Destacada (ADR-133): primera, con 4 datos, 6 chips y el rótulo con `public`.
  const featuredExp =
    /data-featured-experience[^>]*>([\s\S]*?)data-experience="/.exec(teachingHtml ?? '')?.[1] ?? '';
  const expFacts = [...featuredExp.matchAll(/<dd[^>]*>([\s\S]*?)<\/dd>/g)].map((m) => text(m[1]));
  check(
    experiences[0] === 'alun' && featuredExp !== '',
    'Alun es la experiencia destacada y va primera',
  );
  check(same(expFacts, ['38', '10', '4', '3']), `Alun: 38, 10, 4 y 3 (${expFacts.join(' / ')})`);
  check(
    (featuredExp.match(/class="tag"/g) ?? []).length === 6,
    'Alun con 6 etiquetas (sin contar el chip del cargo)',
  );
  check(
    featuredExp.includes(`<path d="${iconPath('public')}"`),
    'el rótulo de Alun lleva el ícono public',
  );
  // Logos de institución sin placa (ADR-133): 64 px en la destacada y 44 px en las compactas.
  const cards = Object.fromEntries(
    [
      ...(teachingHtml ?? '').matchAll(
        /data-experience="([^"]+)"([\s\S]*?)(?=data-experience="|$)/g,
      ),
    ].map((m) => [m[1], m[2]]),
  );
  const instLogos = Object.entries(TEACHING_LOGOS).map(([id, name]) => {
    const img = logoImg(cards[id] ?? '', name);
    return decorativeImg(img, id === 'alun' ? 64 : 44) && !/class="plate"/.test(cards[id] ?? '');
  });
  check(
    instLogos.every(Boolean),
    'Alun, Skillnest y Alura Latam llevan su logo sin placa (<img> decorativo de 64 y 44 px)',
  );
  check(
    OTEC_IDS.length === 5 &&
      OTEC_IDS.every((id) => (cards[id] ?? '').includes(`<path d="${CAST_FOR_EDUCATION}"`)),
    `las 5 OTEC usan cast-for-education (${OTEC_IDS.length})`,
  );

  instructor[lang] = {
    courseLogos,
    expFacts,
    instLogos,
    levels,
    figures,
    facts,
    courses,
    experiences,
    institutions,
    dates: dates.length,
    plans: planItems.map((p) => /featured/.test(p)),
    // Los enlaces internos de /es/ se comparan con su equivalente en /en/ (E210-I10).
    hrefs: [...mainHtml.matchAll(/href="([^"]+)"/g)].map((m) =>
      lang === 'es' ? (INSTRUCTOR_EQUIVALENT[m[1]] ?? m[1]) : m[1],
    ),
  };
}
check(
  same(instructor.es, instructor.en),
  'paridad Instructor: mismos encabezados, cifras, cursos, planes y enlaces en /es/ y /en/',
);

// --- Talento Digital (E100-I01, ADR-074): metadatos, cabecera, 6 franjas y horas de fuente única ---
const TALENTO = { es: 'es/talento-digital', en: 'en/talento-digital' };
const TALENTO_TEXT = {
  es: {
    lead: '2.000 horas',
    hours: 'horas',
    diploma: 'Diplomado en Andragogía y Formación Profesional',
  },
  en: {
    lead: '2,000 hours',
    hours: 'hours',
    diploma: 'Diploma in Andragogy and Professional Training',
  },
};
// Orden de main: plan, horas, años y portada (las 5 portadas de main, sin cambios).
const BOOTCAMPS = [
  ['PF1162', 480, '2023-2024', 'bootcamp-java.svg'],
  ['PF1487', 207, '2024-2025', 'bootcamp-datos.svg'],
  ['PF1164', 462, '2025', 'bootcamp-python.svg'],
  ['PF1164', 462, '2025-2026', 'bootcamp-python.svg'],
  ['PF1479', 475, '2026', 'bootcamp-javascript.svg'],
  ['PF1163', 472, '2026', 'bootcamp-javascript-v1.svg'],
];
// Línea de contexto de cada franja (E200-I11, ADR-119): «Plan formativo {plan} · {OTEC}», en el
// orden de BOOTCAMPS. Las OTEC son nombres propios y no se traducen (ADR-025).
const BOOTCAMP_OTEC = [
  'Edutecno',
  'OTEC ECAS',
  'Skillnest',
  'OTEC ECAS',
  'ISEG Chile',
  'Posiciona Capacitación',
];
const BOOTCAMP_CONTEXT_PREFIX = { es: 'Plan formativo', en: 'Training plan' };
// Curvas de nivel por franja (E200-I11, ADR-119): las band llevan su composición y ninguna la
// retícula; las bg, ninguna curva.
const BOOTCAMP_IDS = ['pf1162', 'pf1487', 'pf1164-1', 'pf1164-2', 'pf1479', 'pf1163'];
const BOOTCAMP_CONTOURS = ['', 'dunes', '', 'twin', '', 'ravine'];
// Logros (E100-I02): textos esperados por idioma; las cifras, las de stats.json.
const TALENTO_ACHIEVEMENTS = {
  es: {
    kicker: 'Alianzas Estratégicas',
    title: 'Logros',
    alliances: ['JetBrains', 'AWS', 'Masterclasses'],
    figures: ['+2.000', '+5', '+150'],
  },
  en: {
    kicker: 'Strategic Partnerships',
    title: 'Achievements',
    alliances: ['JetBrains', 'AWS', 'Masterclasses'],
    figures: ['+2,000', '+5', '+150'],
  },
};
const talento = {};
console.log('\nPortadas de los bootcamps');
for (const cover of new Set(BOOTCAMPS.map((b) => b[3]))) {
  check(existsSync(join(DIST, 'static/img', cover)), `existe dist/static/img/${cover} (AT-043)`);
}
for (const [lang, info] of Object.entries(LANGS)) {
  const route = TALENTO[lang];
  console.log(`\n/${route}/ (${info.code})`);
  if (!existsSync(join(DIST, route, 'index.html'))) {
    check(false, `existe dist/${route}/index.html`);
    continue;
  }
  const html = read(`${route}/index.html`);
  const head = html.slice(html.indexOf('<head'), html.indexOf('</head>'));
  const metas = tags(head, 'meta');
  const links = tags(head, 'link');
  const meta = (key) => metas.find((m) => m.name === key || m.property === key)?.content;
  const title = decode(/<title>([^<]*)<\/title>/.exec(head)?.[1] ?? '');
  const description = meta('description') ?? '';
  const canonical = `${SITE}/${route}/`;

  check(html.includes(`<html lang="${info.code}"`), `<html lang="${info.code}">`);
  check(title.length > 0 && title.length <= 70, `title de hasta 70 caracteres (${title.length})`);
  check(title.includes('Talento Digital para Chile'), 'el title nombra el programa sin traducir');
  check(
    description.length >= 50 && description.length <= 170,
    `description de 50 a 170 caracteres (${description.length})`,
  );
  check(links.find((l) => l.rel === 'canonical')?.href === canonical, `canonical = ${canonical}`);
  check(
    sameHreflang(links, { es: `${SITE}/${TALENTO.es}/`, en: `${SITE}/${TALENTO.en}/` }),
    HREFLANG_MESSAGE,
  );
  check(meta('og:url') === canonical && meta('og:locale') === info.og, 'og:url y og:locale');
  check(
    meta('og:title') === title && meta('twitter:title') === title,
    'og:title y twitter:title = title',
  );
  check(
    meta('og:description') === description && meta('twitter:description') === description,
    'og:description y twitter:description = description',
  );
  check((meta('og:image:alt') ?? '').length > 10, 'texto alternativo de la imagen OG');

  const body = html.slice(html.indexOf('<body'));
  const count = (re) => (body.match(re) ?? []).length;
  check(count(/<main[\s>]/g) === 1, 'un solo <main>');
  check(count(/<h1[\s>]/g) === 1, 'un solo <h1>');
  const mainHtml = body.slice(body.indexOf('<main'), body.indexOf('</main>'));
  const levels = [...mainHtml.matchAll(/<h([1-6])[\s>]/g)].map((m) => Number(m[1]));
  check(
    levels[0] === 1 && levels.every((level, i) => i === 0 || level - levels[i - 1] <= 1),
    `el <h1> abre el <main> y los encabezados no saltan (${levels.join(',')})`,
  );
  const text = (fragment) =>
    decode(fragment.replace(/<[^>]+>/g, ' '))
      .replace(/\s+/g, ' ')
      .trim();
  const h1 = text(/<h1[^>]*>([\s\S]*?)<\/h1>/.exec(mainHtml)?.[1] ?? '');
  check(
    h1 === 'Talento Digital para Chile',
    `<h1> «Talento Digital para Chile» sin traducir (${h1})`,
  );
  const lead = /<p[^>]*data-lead[^>]*>([\s\S]*?)<\/p>/.exec(mainHtml)?.[1] ?? '';
  check(
    text(lead).includes(TALENTO_TEXT[lang].lead) && /<strong[^>]*>[^<]*\d/.test(lead),
    `bajada con «${TALENTO_TEXT[lang].lead}» de stats.json, con énfasis (ADR-053)`,
  );
  check(
    !mainHtml.includes('**') && !/\{[a-z-]+\}/.test(mainHtml),
    'sin ** ni marcadores sin procesar',
  );
  const badgesHtml = /<ul[^>]*data-badges[^>]*>([\s\S]*?)<\/ul>/.exec(mainHtml)?.[1] ?? '';
  const badges = [...badgesHtml.matchAll(/<li[^>]*>([\s\S]*?)<\/li>/g)].map((m) => text(m[1]));
  check(badges.length === 3, `3 insignias (${badges.length})`);
  check(
    badges[2] === TALENTO_TEXT[lang].diploma,
    'la insignia del diploma usa el nombre largo de Educación (DESIGN.md 11.4)',
  );

  // Franjas: 6 bootcamps en el orden de main, con portada, etiquetas, Logros y horas | años.
  const stripes = [
    ...mainHtml.matchAll(/data-bootcamp="([^"]+)"[\s\S]*?data-duration[^>]*>([\s\S]*?)<\/p>/g),
  ];
  check(
    same(
      stripes.map((m) => m[1]),
      BOOTCAMPS.map((b) => b[0]),
    ),
    `6 franjas en el orden de main (${stripes.map((m) => m[1]).join(', ')})`,
  );
  const durations = stripes.map((m) => text(m[2]));
  check(
    BOOTCAMPS.every(
      ([, hours, years], i) => durations[i] === `${hours} ${TALENTO_TEXT[lang].hours} | ${years}`,
    ),
    `horas | años de cada franja (${durations.join(' / ')})`,
  );
  const covers = [...mainHtml.matchAll(/<img[^>]*class="cover"[^>]*>/g)].map((m) => attrs(m[0]));
  check(
    same(
      covers.map((c) => c.src),
      BOOTCAMPS.map((b) => `/static/img/${b[3]}`),
    ),
    'cada franja usa su portada de main en /static/img/',
  );
  check(
    covers.every((c) => (c.alt ?? '').length > 10 && c.width && c.height && c.loading === 'lazy'),
    'portadas con alt, ancho y alto declarados y carga diferida',
  );
  check(count(/class="achievements-title/g) === 6, '6 subtítulos «Logros» (h4)');
  const sections = [...mainHtml.matchAll(/<section[^>]*aria-labelledby="([^"]+)"/g)].map(
    (m) => m[1],
  );
  const stripeLabels = sections.filter((s) => s.includes(' '));
  check(
    stripeLabels.length === 6 &&
      stripeLabels.every((s) => s.split(' ').every((id) => mainHtml.includes(`id="${id}"`))),
    'cada franja se nombra por titular y bajada (titulares repetidos)',
  );
  const contexts = stripeLabels.map((s) => {
    const leadId = s.split(' ')[1] ?? '';
    const lead = mainHtml.slice(mainHtml.indexOf(`id="${leadId}"`));
    return text(/^[^>]*>([\s\S]*?)<\/p>/.exec(lead)?.[1] ?? '');
  });
  const expectedContexts = BOOTCAMPS.map(
    ([plan], i) => `${BOOTCAMP_CONTEXT_PREFIX[lang]} ${plan} · ${BOOTCAMP_OTEC[i]}`,
  );
  // Curvas de nivel (E200-I11, ADR-119): cada franja band lleva su composición, sin retícula.
  const stripeShapes = BOOTCAMP_IDS.map((id) => {
    const start = mainHtml.indexOf(`<section id="${id}"`);
    const end = mainHtml.indexOf('</section>', start);
    const stripe = start < 0 ? '' : mainHtml.slice(start, end);
    const tag = /^<section[^>]*>/.exec(stripe)?.[0] ?? '';
    const shapes = [...stripe.matchAll(/class="piece [^"]*shape-([a-z]+)/g)].map((m) => m[1]);
    return `${/texture-band(?!-)/.test(tag) ? 'grid' : ''}${shapes.join('+')}`;
  });
  check(
    same(stripeShapes, BOOTCAMP_CONTOURS),
    `curvas por franja ${BOOTCAMP_CONTOURS.map((c) => c || '-').join(' / ')} (${stripeShapes.map((c) => c || '-').join(' / ')})`,
  );
  check(
    same(contexts, expectedContexts),
    `línea de contexto «${BOOTCAMP_CONTEXT_PREFIX[lang]} {plan} · {OTEC}» en las 6 franjas (${contexts.join(' / ')})`,
  );
  check(!/<button|<input|<select|<script|<dialog/.test(mainHtml), 'sin controles ni scripts');
  check(!/data-aos/.test(html), 'sin AOS');

  // Fuente única de horas de PF1163 (E100-I01): el plan SENCE de Instructor dice lo mismo.
  const instructorHtml = read(`${INSTRUCTOR[lang]}/index.html`);
  const pf1163 = [...instructorHtml.matchAll(/<li[^>]*data-plan[\s>][\s\S]*?<\/li>/g)]
    .map((m) => text(m[0]))
    .find((t) => t.includes('PF1163'));
  check(
    Boolean(pf1163) &&
      pf1163.includes(`472 ${TALENTO_TEXT[lang].hours}`) &&
      Boolean(durations[5]?.startsWith('472 ')),
    'PF1163: 472 horas en Talento Digital y en los planes de Instructor (fuente única)',
  );

  // Logros (E100-I02, ADR-076): «Alianzas Estratégicas», 3 alianzas con ícono y 3 cifras de
  // stats.json por id (class-hours, bootcamps y reuf-modules, ADR-053).
  const achievementsHtml =
    /<section[^>]*data-achievements[^>]*>([\s\S]*?)<\/dl>/.exec(mainHtml)?.[1] ?? '';
  check(achievementsHtml.length > 0, 'existe la sección Logros');
  const achievementsH2 = text(/<h2[^>]*>([\s\S]*?)<\/h2>/.exec(achievementsHtml)?.[1] ?? '');
  check(
    achievementsH2 === TALENTO_ACHIEVEMENTS[lang].title,
    `h2 «${TALENTO_ACHIEVEMENTS[lang].title}» (${achievementsH2})`,
  );
  check(
    text(achievementsHtml).includes(TALENTO_ACHIEVEMENTS[lang].kicker),
    `rótulo «${TALENTO_ACHIEVEMENTS[lang].kicker}»`,
  );
  check(
    (achievementsHtml.match(/<strong/g) ?? []).length === 2,
    'bajada de Logros con 2 énfasis, como main',
  );
  const alliancesHtml = /<ul[^>]*data-alliances[^>]*>([\s\S]*?)<\/ul>/.exec(mainHtml)?.[1] ?? '';
  const alliances = [...alliancesHtml.matchAll(/<li[^>]*>([\s\S]*?)<\/li>/g)].map((m) => m[1]);
  check(
    alliances.length === 3 && alliances.every((li) => /<svg[^>]*aria-hidden="true"/.test(li)),
    `3 alianzas con ícono decorativo (${alliances.length})`,
  );
  check(
    TALENTO_ACHIEVEMENTS[lang].alliances.every((word, i) =>
      text(alliances[i] ?? '').includes(word),
    ),
    'alianzas en el orden de main (JetBrains, AWS, Masterclasses)',
  );
  const achievementStatsHtml =
    /<dl[^>]*data-achievement-stats[^>]*>([\s\S]*?)<\/dl>/.exec(mainHtml)?.[1] ?? '';
  const achievementFigures = [...achievementStatsHtml.matchAll(/<dd[^>]*>([\s\S]*?)<\/dd>/g)].map(
    (m) => text(m[1]).replace(/\s+/g, ''),
  );
  check(
    same(achievementFigures, TALENTO_ACHIEVEMENTS[lang].figures),
    `cifras de Logros ${TALENTO_ACHIEVEMENTS[lang].figures.join(' / ')} (${achievementFigures.join(' / ')})`,
  );
  check(
    /<section[^>]*class="[^"]*texture-band[^"]*"[^>]*>[\s\S]*?data-achievement-stats/.test(
      mainHtml.slice(mainHtml.indexOf('data-achievements')),
    ),
    'las cifras de Logros van en una banda (7.8)',
  );
  const figuresBand = mainHtml.slice(mainHtml.indexOf('data-achievements'));
  const figuresTag =
    /<section[^>]*class="[^"]*band[^"]*"[^>]*>(?=[\s\S]*?data-achievement-stats)/.exec(
      figuresBand,
    )?.[0] ?? '';
  const figuresShapes = [
    ...figuresBand
      .slice(0, figuresBand.indexOf('data-achievement-stats'))
      .matchAll(/class="piece ([a-z-]+) shape-([a-z]+)/g),
  ].map((m) => `${m[1]}:${m[2]}`);
  check(
    figuresTag.includes('texture-band-contour') &&
      same(figuresShapes, ['top-left:spurs', 'bottom-right:spurs']),
    `banda de cifras con curvas (spurs arriba a la izquierda y abajo a la derecha) y sin retícula (${figuresShapes.join(', ')})`,
  );
  check(!/ld\+json/.test(html), 'sin JSON-LD propio (ADR-076, AT-093)');

  talento[lang] = {
    achievements: achievementFigures.map((f) => f.replace(/[.,]/g, '')),
    alliances: alliances.length,
    levels,
    badges: badges.length,
    plans: stripes.map((m) => m[1]),
    covers: covers.map((c) => c.src),
    tags: [...mainHtml.matchAll(/class="tag[\s"]/g)].length,
    years: durations.map((d) => d.split('|')[1]?.trim()),
  };
}
check(
  same(talento.es, talento.en),
  'paridad Talento Digital: mismos encabezados, insignias, franjas, portadas, etiquetas y años',
);

// --- Panel de cifras REUF de Educación (E200-I06, ADR-114; antes destacados, ADR-072) ---
// Las 3 cifras son una <dl> con rótulo y valor «+N», y el valor sale de stats.json por id
// (ADR-053): así coincide con la banda de Inicio. Ya no hay fila de destacados.
console.log('\nPanel de cifras REUF de Educación');
{
  const statsData = JSON.parse(
    readFileSync(new URL('../src/content/home/stats.json', import.meta.url), 'utf8'),
  );
  const text = (fragment) =>
    decode(fragment.replace(/<[^>]+>/g, ' '))
      .replace(/\s+/g, ' ')
      .trim();
  const statFor = (id) => [...statsData.items, ...statsData.facts].find((s) => s.id === id);
  const reufFigures = ['reuf-modules', 'reuf-years', 'bootcamps'];
  const REUF_LABELS = {
    es: ['Módulos aprobados', 'Años como relator', 'Bootcamps de Talento Digital'],
    en: ['Approved modules', 'Years as a trainer', 'Talento Digital bootcamps'],
  };
  for (const [lang, labels] of Object.entries(REUF_LABELS)) {
    const html = read(`${EDUCATION[lang]}/index.html`);
    const dl = /<dl[^>]*data-reuf-figures[^>]*>([\s\S]*?)<\/dl>/.exec(html)?.[1] ?? '';
    const dts = [...dl.matchAll(/<dt[^>]*>([\s\S]*?)<\/dt>/g)].map((m) => text(m[1]));
    const dds = [...dl.matchAll(/<dd[^>]*>([\s\S]*?)<\/dd>/g)].map((m) =>
      text(m[1]).replace(/\s+/g, ''),
    );
    const expected = reufFigures.map((id) => {
      const stat = statFor(id);
      return `${stat?.plus ? '+' : ''}${new Intl.NumberFormat(lang === 'es' ? 'es-CL' : 'en-US').format(stat?.value)}`;
    });
    check(same(dts, labels), `${lang}: rótulos ${labels.join(' · ')} (${dts.join(' · ')})`);
    check(
      same(dds, expected),
      `${lang}: cifras ${expected.join(' / ')} de stats.json (${dds.join(' / ')})`,
    );
    check(!/class="highlights"/.test(html), `${lang}: sin la fila de destacados`);
  }
}

// --- Placa de los logos en oscuro (E70-I03, ADR-069): variable de componente por tema ---
{
  console.log('\nPlaca de los logos de tecnologías');
  const html = read(`${DEVELOPER.es}/index.html`);
  const css =
    [...html.matchAll(/href="(\/_astro\/[^"]+\.css)"/g)]
      .map((m) => readFileSync(join(DIST, m[1]), 'utf8'))
      .join('') + [...html.matchAll(/<style>([\s\S]*?)<\/style>/g)].map((m) => m[1]).join('');
  check(
    /:root\{[^}]*--tech-plate-bg:var\(--color-bg\)/.test(css),
    'en claro la placa usa `bg` (sin cambio)',
  );
  check(
    /\.dark\{[^}]*--tech-plate-bg:var\(--color-orient-50\)/.test(css),
    'en oscuro la placa usa `orient-50`',
  );
  check(/background-color:var\(--tech-plate-bg\)/.test(css), 'la caja del logo usa la placa');
}

// --- Portafolio de Desarrollador (E70-I02, ADR-068): 12 proyectos, filtros e ItemList ---
const PORTFOLIO_FILTERS = ['all', 'frontend', 'fullstack', 'backend'];
const portfolio = {};
for (const [lang, info] of Object.entries(LANGS)) {
  const route = DEVELOPER[lang];
  console.log(`\n/${route}/ portafolio (${info.code})`);
  if (!existsSync(join(DIST, route, 'index.html'))) continue;
  const html = read(`${route}/index.html`);
  const mainHtml = html.slice(html.indexOf('<main'), html.indexOf('</main>'));
  const section = /<section[^>]*data-portfolio[\s\S]*?<\/section>/.exec(mainHtml)?.[0] ?? '';
  check(section.length > 0, 'sección del portafolio dentro de <main>');

  // Filtros: grupo oculto sin JavaScript, botones nativos con aria-pressed y región anunciada.
  const group = /<div[^>]*data-portfolio-filters[^>]*>/.exec(section)?.[0] ?? '';
  check(
    /role="group"/.test(group) && /aria-label="[^"]{5,}"/.test(group) && /\shidden/.test(group),
    'grupo de filtros con nombre accesible y oculto sin JavaScript',
  );
  const buttons = [...section.matchAll(/<button\s[^>]*>/g)].map((m) => attrs(m[0]));
  check(
    same(
      buttons.map((b) => b['data-filter']),
      PORTFOLIO_FILTERS,
    ),
    `4 filtros en orden (${buttons.map((b) => b['data-filter']).join(', ')})`,
  );
  check(
    buttons.every((b) => b.type === 'button') &&
      same(
        buttons.map((b) => b['aria-pressed']),
        ['true', 'false', 'false', 'false'],
      ),
    'filtros type="button" con aria-pressed («Todos» activo)',
  );
  check(
    /aria-live="polite"[^>]*data-portfolio-status/.test(section),
    'resultado anunciado (aria-live)',
  );
  check(
    /<script[^>]*type="module"/.test(html) || /<script[^>]*src="[^"]+\.js"/.test(html),
    'script de filtros enlazado',
  );

  // Tarjetas: 12, ninguna oculta en el HTML, con h3, imagen optimizada y enlace externo.
  const cells = [
    ...section.matchAll(
      /<li[^>]*data-category="([a-z]+)"[^>]*data-project="([a-z0-9-]+)"[^>]*>([\s\S]*?)<\/article>/g,
    ),
  ];
  check(cells.length === 12, `12 proyectos (${cells.length})`);
  check(
    cells.every((c) => !/^[^>]*\shidden/.test(c[0])),
    'sin JavaScript se listan los 12',
  );
  check(
    cells.every((c) => (c[3].match(/<h3[\s>]/g) ?? []).length === 1),
    'cada proyecto con un solo h3',
  );
  const covers = cells.map((c) => /<img\s[^>]*srcset=[^>]*>/.exec(c[3])?.[0] ?? '');
  check(
    covers.every(
      (img) =>
        /\salt="[^"]{10,}"/.test(img) &&
        /\swidth="\d+"/.test(img) &&
        /\sheight="\d+"/.test(img) &&
        /\sloading="lazy"/.test(img) &&
        /\.webp/.test(img),
    ),
    'cada portada WebP con srcset, alt, ancho, alto y carga diferida',
  );
  const actions = cells.map((c) => attrs(/<a\s[^>]*class="action[^>]*>/.exec(c[3])?.[0] ?? ''));
  check(
    actions.every(
      (a) =>
        /^https:\/\//.test(a.href ?? '') && a.target === '_blank' && /noopener/.test(a.rel ?? ''),
    ),
    'cada proyecto con enlace externo en pestaña nueva (noopener)',
  );

  // JSON-LD ItemList derivado del mismo contenido.
  const blocks = [
    ...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g),
  ].map((m) => JSON.parse(m[1]));
  const list = blocks.find((b) => b['@type'] === 'ItemList');
  const pageUrl = `${SITE}/${route}/`;
  check(Boolean(list), 'JSON-LD ItemList presente');
  check(
    list?.['@id'] === `${pageUrl}#portfolio` && list?.url === pageUrl,
    '@id y url del ItemList absolutos con barra final',
  );
  check(
    list?.numberOfItems === 12 && list?.itemListElement?.length === 12,
    'ItemList con 12 elementos',
  );
  check(
    !('inLanguage' in (list ?? {})) &&
      (list?.itemListElement ?? []).every((e) => e.item?.inLanguage === info.code),
    `inLanguage solo en cada SoftwareSourceCode (${info.code}), no en la raíz del ItemList (E70-I04)`,
  );
  const elements = list?.itemListElement ?? [];
  check(
    elements.every((e, i) => e.position === i + 1 && e.item?.['@type'] === 'SoftwareSourceCode'),
    'posiciones 1 a 12 de tipo SoftwareSourceCode',
  );
  const titles = cells.map((c) =>
    decode(/<h3[^>]*>([\s\S]*?)<\/h3>/.exec(c[3])?.[1] ?? '')
      .replace(/\s+/g, ' ')
      .trim(),
  );
  check(
    same(
      elements.map((e) => e.item?.name),
      titles,
    ),
    'nombres del ItemList = títulos de las tarjetas, en orden',
  );
  check(
    same(
      elements.map((e) => e.item?.url),
      actions.map((a) => a.href),
    ),
    'url del ItemList = enlaces de las tarjetas',
  );
  check(
    elements.every(
      (e) =>
        /^https:\/\//.test(e.item?.image ?? '') &&
        existsSync(join(DIST, new URL(e.item.image).pathname)) &&
        e.item?.author?.['@id'] === `${SITE}/#felipe-cuevas` &&
        !/\*\*/.test(e.item?.description ?? ''),
    ),
    'imagen absoluta presente en dist/, autor = Person y descripción sin marcas',
  );
  check(
    elements.every((e) =>
      /github\.com/.test(e.item.url)
        ? e.item.codeRepository === e.item.url
        : !e.item.codeRepository,
    ),
    'codeRepository solo en los repositorios de GitHub',
  );
  portfolio[lang] = {
    ids: cells.map((c) => c[2]),
    categories: cells.map((c) => c[1]),
    urls: actions.map((a) => a.href),
    languages: elements.map((e) => e.item?.programmingLanguage),
    descriptions: elements.map((e) => e.item?.description),
  };
}
check(
  same(portfolio.es?.ids, portfolio.en?.ids) &&
    same(portfolio.es?.categories, portfolio.en?.categories) &&
    same(portfolio.es?.urls, portfolio.en?.urls) &&
    same(portfolio.es?.languages, portfolio.en?.languages),
  'paridad del portafolio: mismos 12 proyectos, categorías y enlaces en /es/ y /en/',
);
check(
  (portfolio.es?.descriptions ?? []).every((d, i) => d !== portfolio.en?.descriptions?.[i]),
  'descripciones del ItemList traducidas en /en/',
);

// --- Foro (E120-I01, ADR-022 y ADR-078): metadatos, estructura, Giscus y paridad ---
const FORUM = { es: 'es/foro', en: 'en/forum' };
// Identificadores públicos de main (static/js/config/comunidad.config.js): no se cambian.
const FORUM_GISCUS = {
  'data-repo': 'ffelipecuevasc/comunidad',
  'data-repo-id': 'R_kgDOT6gwGg',
  'data-category': 'Dudas por ruta',
  'data-category-id': 'DIC_kwDOT6gwGs4DDiHV',
  'data-term': 'foro-general',
  'data-theme-light': 'light',
  'data-theme-dark': 'transparent_dark',
  'data-root-margin': '400px',
  'data-script': 'https://giscus.app/client.js',
  'data-origin': 'https://giscus.app',
};
const FORUM_DISCUSSIONS = 'https://github.com/ffelipecuevasc/comunidad/discussions';
const FORUM_TEXT = {
  es: { h1: 'Foro de Aprendizaje', rules: 'Ocho reglas breves', notice: 'giscus.app y a GitHub' },
  en: { h1: 'Learning Forum', rules: 'Eight short rules', notice: 'giscus.app and GitHub' },
};
const forum = {};
for (const [lang, info] of Object.entries(LANGS)) {
  const route = FORUM[lang];
  const other = FORUM[info.other];
  console.log(`\n/${route}/ (${info.code})`);
  if (!existsSync(join(DIST, route, 'index.html'))) {
    check(false, `existe dist/${route}/index.html`);
    continue;
  }
  const html = read(`${route}/index.html`);
  const head = html.slice(html.indexOf('<head'), html.indexOf('</head>'));
  const metas = tags(head, 'meta');
  const links = tags(head, 'link');
  const meta = (key) => metas.find((m) => m.name === key || m.property === key)?.content;
  const title = decode(/<title>([^<]*)<\/title>/.exec(head)?.[1] ?? '');
  const description = meta('description') ?? '';
  const canonical = `${SITE}/${route}/`;

  check(html.includes(`<html lang="${info.code}"`), `<html lang="${info.code}">`);
  check(title.length > 0 && title.length <= 70, `title de hasta 70 caracteres (${title.length})`);
  check(
    description.length >= 50 && description.length <= 170,
    `description de 50 a 170 caracteres (${description.length})`,
  );
  check(
    !/rastreo|tracking/i.test(description),
    'la description no promete «sin rastreo de terceros» (ADR-078)',
  );
  check(links.find((l) => l.rel === 'canonical')?.href === canonical, `canonical = ${canonical}`);
  check(
    sameHreflang(links, { es: `${SITE}/${FORUM.es}/`, en: `${SITE}/${FORUM.en}/` }),
    HREFLANG_MESSAGE,
  );
  check(meta('og:url') === canonical && meta('og:locale') === info.og, 'og:url y og:locale');
  check(
    meta('og:title') === title && meta('twitter:title') === title,
    'og:title y twitter:title = title',
  );
  check(
    meta('og:description') === description && meta('twitter:description') === description,
    'og:description y twitter:description = description',
  );
  check((meta('og:image:alt') ?? '').length > 10, 'texto alternativo de la imagen OG');
  check(!head.includes('application/ld+json'), 'sin JSON-LD (main no lo tenía)');

  const body = html.slice(html.indexOf('<body'));
  const count = (re) => (body.match(re) ?? []).length;
  check(count(/<main[\s>]/g) === 1, 'un solo <main>');
  check(count(/<h1[\s>]/g) === 1, 'un solo <h1>');
  const mainHtml = body.slice(body.indexOf('<main'), body.indexOf('</main>'));
  const levels = [...mainHtml.matchAll(/<h([1-6])[\s>]/g)].map((m) => Number(m[1]));
  check(
    levels[0] === 1 && levels.every((level, i) => i === 0 || level - levels[i - 1] <= 1),
    `el <h1> abre el <main> y los encabezados no saltan (${levels.join(',')})`,
  );
  const text = (fragment) =>
    decode(fragment.replace(/<[^>]+>/g, ' '))
      .replace(/\s+/g, ' ')
      .trim();
  const h1 = text(/<h1[^>]*>([\s\S]*?)<\/h1>/.exec(mainHtml)?.[1] ?? '');
  check(h1 === FORUM_TEXT[lang].h1, `<h1> = «${FORUM_TEXT[lang].h1}»`);
  check(
    tags(body, 'a').some((a) => a.href === `/${other}/` && a.hreflang === LANGS[info.other].code),
    'el selector de idioma lleva a la página equivalente',
  );

  // Pasos (banda), categorías (bg-alt) y conversación, en ese orden.
  const steps = /<ul[^>]*data-steps[^>]*>([\s\S]*?)<\/ul>/.exec(mainHtml)?.[1] ?? '';
  const stepItems = steps.match(/<li[\s>]/g) ?? [];
  check(stepItems.length === 3, `3 pasos (${stepItems.length})`);
  check(
    /texture-band[^>]*>[\s\S]*data-steps/.test(mainHtml),
    'los pasos van dentro de una banda (7.8)',
  );
  check(
    text(steps).includes(FORUM_TEXT[lang].rules),
    `paso 2: «${FORUM_TEXT[lang].rules}» (AT-094)`,
  );
  check(
    (steps.match(/target="_blank" rel="noopener noreferrer"/g) ?? []).length === 2,
    'los pasos 1 y 2 enlazan afuera con pestaña nueva',
  );
  const categories = /<ul[^>]*data-categories[^>]*>([\s\S]*?)<\/ul>/.exec(mainHtml)?.[1] ?? '';
  const categoryItems = categories.match(/<li[\s>]/g) ?? [];
  check(categoryItems.length === 4, `4 categorías (${categoryItems.length})`);
  check(!/<img[\s>]/.test(categories), 'las categorías no llevan foto');
  const order = ['data-steps', 'data-categories', 'data-forum-notice', 'data-forum-thread'].map(
    (marker) => mainHtml.indexOf(marker),
  );
  check(
    order.every((pos, i) => pos > 0 && (i === 0 || pos > order[i - 1])),
    'orden: pasos → categorías → aviso → panel de Giscus',
  );

  // Giscus: identificadores públicos de main, idioma por página y nada cargado en el HTML.
  const panelTag = /<div[^>]*data-forum-thread[^>]*>/.exec(mainHtml)?.[0] ?? '';
  const panel = attrs(panelTag);
  for (const [name, value] of Object.entries(FORUM_GISCUS)) {
    check(panel[name] === value, `${name} = ${value}`);
  }
  check(panel['data-lang'] === lang, `data-lang = ${lang} (AT-027)`);
  check(
    !/<script[^>]*giscus\.app/.test(html),
    'giscus.app no se carga en el HTML (carga diferida)',
  );
  check(!/<iframe[\s>]/.test(mainHtml), 'sin iframe en el HTML');
  check(
    /data-forum-placeholder[\s\S]*?role="status"/.test(mainHtml) && !/animate-spin/.test(mainHtml),
    'marcador estático con role="status", sin spinner (DESIGN.md 8)',
  );
  check(text(mainHtml).includes(FORUM_TEXT[lang].notice), 'el aviso nombra giscus.app y GitHub');
  const noscript = /<noscript>([\s\S]*?)<\/noscript>/.exec(mainHtml)?.[1] ?? '';
  check(
    noscript.includes(`href="${FORUM_DISCUSSIONS}"`) &&
      /\[data-forum-thread\]\s*\{[^}]*display:\s*none/.test(noscript),
    '<noscript> oculta el panel y enlaza a las discusiones',
  );
  check(
    (mainHtml.match(new RegExp(`href="${FORUM_DISCUSSIONS}"`, 'g')) ?? []).length === 2,
    'enlace a GitHub bajo el panel y en <noscript>',
  );
  check(
    !/(client_secret|ghp_[A-Za-z0-9]|github_pat_|gho_[A-Za-z0-9]|api[_-]?key|token=)/i.test(html),
    'sin claves privadas ni tokens en el HTML',
  );

  // Fondos de E200-I12 (ADR-120): puntos en la cabecera y en «Conversación», curvas trail en
  // «Participar en tres pasos» sin retícula; capas decorativas aria-hidden y sin JavaScript nuevo.
  const forumHeader = /<div class="forum-header[^"]*"[^>]*>([\s\S]*?)<h1/.exec(mainHtml)?.[1] ?? '';
  check(
    /texture-dots[^"]*"[^>]*aria-hidden="true"/.test(forumHeader) &&
      /texture-halo[^"]*"[^>]*aria-hidden="true"/.test(forumHeader),
    'cabecera con campo de puntos y halo (aria-hidden)',
  );
  const stepsTag = /<section[^>]*id="forum-steps"[^>]*>/.exec(mainHtml)?.[0] ?? '';
  const stepsHtml = mainHtml.slice(mainHtml.indexOf(stepsTag), mainHtml.indexOf('data-steps'));
  const stepShapes = [...stepsHtml.matchAll(/class="piece [^"]*shape-([a-z]+)/g)].map((m) => m[1]);
  check(
    /texture-band-contour/.test(stepsTag) &&
      !/texture-band(?!-)/.test(stepsTag) &&
      same(stepShapes, ['trail']),
    `«Participar en tres pasos» con curvas trail y sin retícula (${stepShapes.join('+') || '-'})`,
  );
  check(
    /<div class="contour-lines[^"]*"[^>]*aria-hidden="true"/.test(stepsHtml) &&
      /focusable="false"/.test(stepsHtml),
    'curvas decorativas: aria-hidden y focusable="false"',
  );
  const convTag = /<section[^>]*data-conversation-texture="[^"]*"[^>]*>/.exec(mainHtml)?.[0] ?? '';
  const convHtml = mainHtml.slice(mainHtml.indexOf(convTag), mainHtml.indexOf('data-forum-notice'));
  check(
    /data-conversation-texture="dots"/.test(convTag) &&
      /texture-dots layer[^>]*aria-hidden="true"/.test(convHtml) &&
      /texture-halo layer[^>]*aria-hidden="true"/.test(convHtml),
    '«Conversación» con campo de puntos detrás del encabezado y del aviso',
  );
  const panelHtml = mainHtml.slice(
    mainHtml.indexOf('data-forum-thread'),
    mainHtml.indexOf('<noscript', mainHtml.indexOf('data-forum-thread')),
  );
  check(!/texture-(dots|halo)/.test(panelHtml), 'el panel de Giscus no lleva textura');

  forum[lang] = {
    giscus: Object.keys(FORUM_GISCUS).map((name) => panel[name]),
    steps: stepItems.length,
    categories: categoryItems.length,
    levels,
  };
}
check(
  same(forum.es?.giscus, forum.en?.giscus),
  'mismo repo, categoría y término en /es/ y /en/ (ADR-022)',
);
check(
  forum.es?.steps === forum.en?.steps && forum.es?.categories === forum.en?.categories,
  'mismos pasos y categorías en /es/ y /en/',
);
check(same(forum.es?.levels, forum.en?.levels), 'misma estructura de encabezados en /es/ y /en/');

// --- Recursos (E130-I01, ADR-079; E200-I14, ADR-122): catálogo de rutas y temáticas; cada ruta en su página ---
const RESOURCES = { es: 'es/recursos', en: 'en/resources' };
// Página de la ruta desarrollo-web-ia (ADR-122): mismo id como slug en ambos idiomas.
const ROUTE_PAGE = {
  es: 'es/recursos/rutas/desarrollo-web-ia',
  en: 'en/resources/paths/desarrollo-web-ia',
};
const ROUTE_TEXT = {
  es: { h1: 'Desarrollo Web & IA', anchor: 'etapa-' },
  en: { h1: 'Web Development & AI', anchor: 'stage-' },
};
// Pasos de la ruta desarrollo-web-ia de main, en orden (ids de rutas-progreso, ADR-023).
const ROUTE_STEPS = Array.from({ length: 25 }, (_, i) => i + 9);
const ROUTE_STAGES = 6;
// Archivos locales de la ruta con la URL de main (AT-043) y su peso exacto en bytes.
const ROUTE_FILES = {
  '/static/recursos/ia/desarrollo-web/glosario-vibe-coding-ingenieria-ia.pdf': 136278,
  '/static/recursos/ia/desarrollo-web/etapa-1-planificacion.pdf': 926842,
  '/static/recursos/ia/desarrollo-web/etapa-2-diseno-google-stitch.pdf': 707648,
  '/static/recursos/ia/desarrollo-web/prompt-maestro-stitch.txt': 3110,
  '/static/recursos/ia/desarrollo-web/etapa-3-arquitectura-proyecto.pdf': 715117,
  '/static/recursos/ia/desarrollo-web/plantilla-agents-md.txt': 955,
  '/static/recursos/ia/desarrollo-web/etapa-4-publicacion-git-github-cicd.pdf': 923064,
  '/static/recursos/ia/desarrollo-web/plantilla-gitignore.txt': 214,
  '/static/recursos/ia/desarrollo-web/esqueleto-workflow-publicar.yml': 1286,
  '/static/recursos/ia/desarrollo-web/etapa-5-delegar-claude-code.pdf': 976904,
};
// Archivos de los recursos 1 al 8 (E130-I02, AT-043), también con la URL y el peso de main.
const THEME_FILES = {
  '/static/recursos/empleabilidad/manual-optimizar-perfil-linkedin.pdf': 6320756,
  '/static/recursos/empleabilidad/taller-cv-online.pdf': 1588681,
  '/static/recursos/python/actividad-hackaton-de-estudio.pdf': 2985165,
  '/static/recursos/python/taller-despliegue-plataforma-alwaysdata.pdf': 2122586,
  '/static/recursos/python/taller-despliegue-plataforma-google-cloud.pdf': 12077850,
};
// Temáticas en orden, con sus recursos (decisión de Felipe, 03-11-2026; ADR-081).
const THEMES = [
  ['empleabilidad', [1, 3]],
  ['python', [2, 4, 5, 6, 7]],
  ['java', [8]],
  // E210-I02 (ADR-130): Inteligencia Artificial, con el artículo especs como primer recurso.
  // E210-I12 (ADR-159): suma el artículo de Pearson VUE (35).
  ['inteligencia-artificial', [34, 35]],
];
// Artículos de la bóveda (ADR-130): su tarjeta enlaza a la página del idioma, en la misma pestaña.
const ARTICLE_PAGES = {
  especs: { es: '/es/recursos/articulos/especs/', en: '/en/resources/articles/especs/' },
  'claude-pearson-vue': {
    es: '/es/recursos/articulos/claude-pearson-vue/',
    en: '/en/resources/articles/claude-pearson-vue/',
  },
};
const ARTICLE_TEXT = {
  es: { action: 'Leer', chip: 'Artículo' },
  en: { action: 'Read', chip: 'Article' },
};
const RESOURCES_TEXT = {
  es: {
    h1: 'Bóveda de recursos',
    title: 'Recursos para aprender a desarrollar con IA | Felipe Cuevas',
  },
  en: { h1: 'Resource vault', title: 'Resources for Learning to Build with AI | Felipe Cuevas' },
};
console.log('\nArchivos locales de Recursos (ruta y temáticas)');
for (const [path, size] of Object.entries({ ...ROUTE_FILES, ...THEME_FILES })) {
  const file = join(DIST, path);
  check(existsSync(file) && statSync(file).size === size, `dist${path} (${size} bytes, AT-043)`);
}
const resources = {};
for (const [lang, info] of Object.entries(LANGS)) {
  const route = RESOURCES[lang];
  const other = RESOURCES[info.other];
  console.log(`\n/${route}/ (${info.code})`);
  if (!existsSync(join(DIST, route, 'index.html'))) {
    check(false, `existe dist/${route}/index.html`);
    continue;
  }
  const html = read(`${route}/index.html`);
  const head = html.slice(html.indexOf('<head'), html.indexOf('</head>'));
  const metas = tags(head, 'meta');
  const links = tags(head, 'link');
  const meta = (key) => metas.find((m) => m.name === key || m.property === key)?.content;
  const title = decode(/<title>([^<]*)<\/title>/.exec(head)?.[1] ?? '');
  const description = meta('description') ?? '';
  const canonical = `${SITE}/${route}/`;

  check(html.includes(`<html lang="${info.code}"`), `<html lang="${info.code}">`);
  check(title === RESOURCES_TEXT[lang].title, `title = «${RESOURCES_TEXT[lang].title}» (AT-037)`);
  check(
    description.length >= 50 && description.length <= 170,
    `description de 50 a 170 caracteres (${description.length})`,
  );
  check(links.find((l) => l.rel === 'canonical')?.href === canonical, `canonical = ${canonical}`);
  check(
    sameHreflang(links, { es: `${SITE}/${RESOURCES.es}/`, en: `${SITE}/${RESOURCES.en}/` }),
    HREFLANG_MESSAGE,
  );
  check(meta('og:url') === canonical && meta('og:locale') === info.og, 'og:url y og:locale');
  check(
    meta('og:title') === title && meta('twitter:title') === title,
    'og:title y twitter:title = title',
  );
  check(
    meta('og:description') === description && meta('twitter:description') === description,
    'og:description y twitter:description = description',
  );
  check((meta('og:image:alt') ?? '').length > 10, 'texto alternativo de la imagen OG');

  const body = html.slice(html.indexOf('<body'));
  const count = (re) => (body.match(re) ?? []).length;
  check(count(/<main[\s>]/g) === 1, 'un solo <main>');
  check(count(/<h1[\s>]/g) === 1, 'un solo <h1>');
  const mainHtml = body.slice(body.indexOf('<main'), body.indexOf('</main>'));
  const levels = [...mainHtml.matchAll(/<h([1-6])[\s>]/g)].map((m) => Number(m[1]));
  check(
    levels[0] === 1 && levels.every((level, i) => i === 0 || level - levels[i - 1] <= 1),
    `el <h1> abre el <main> y los encabezados no saltan`,
  );
  const text = (fragment) =>
    decode(fragment.replace(/<[^>]+>/g, ' '))
      .replace(/\s+/g, ' ')
      .trim();
  const h1 = text(/<h1[^>]*>([\s\S]*?)<\/h1>/.exec(mainHtml)?.[1] ?? '');
  check(h1 === RESOURCES_TEXT[lang].h1, `<h1> = «${RESOURCES_TEXT[lang].h1}» (AT-037)`);
  check(
    tags(body, 'a').some((a) => a.href === `/${other}/` && a.hreflang === LANGS[info.other].code),
    'el selector de idioma lleva a la página equivalente',
  );

  // Cabecera con campo de puntos y halo (E200-I14b, ADR-122), capas decorativas antes del h1.
  const resourcesHeader =
    /<div class="resources-header[^"]*"[^>]*>([\s\S]*?)<h1/.exec(mainHtml)?.[1] ?? '';
  check(
    /texture-dots[^"]*"[^>]*aria-hidden="true"/.test(resourcesHeader) &&
      /texture-halo[^"]*"[^>]*aria-hidden="true"/.test(resourcesHeader),
    'cabecera de Recursos con campo de puntos y halo (aria-hidden)',
  );

  // Catálogo de rutas (ADR-122): banda con curvas saddle, una tarjeta por ruta con enlace a su
  // página, progreso solo con JavaScript, sin pasos desplegados, sin Giscus y sin JSON-LD Course.
  const catalogTag = /<section[^>]*id="routes"[^>]*>/.exec(mainHtml)?.[0] ?? '';
  const catalogHtml = mainHtml.slice(
    mainHtml.indexOf(catalogTag),
    mainHtml.indexOf('<section class="themes'),
  );
  check(
    /texture-band-contour/.test(catalogTag) &&
      !/texture-band(?!-)/.test(catalogTag) &&
      /class="piece middle-left [^"]*shape-saddle/.test(catalogHtml) &&
      /<div class="contour-lines[^"]*"[^>]*aria-hidden="true"/.test(catalogHtml),
    'catálogo de rutas en banda con curvas saddle, sin retícula (ADR-122)',
  );
  const cards = [...catalogHtml.matchAll(/<li[^>]*data-route-card="([a-z0-9-]+)"/g)].map(
    (m) => m[1],
  );
  check(same(cards, ['desarrollo-web-ia']), 'una tarjeta por ruta (desarrollo-web-ia)');
  check(
    tags(catalogHtml, 'a').some((l) => l.href === `/${ROUTE_PAGE[lang]}/`),
    `la tarjeta enlaza a /${ROUTE_PAGE[lang]}/`,
  );
  check(
    /<div[^>]*data-card-progress[^>]*data-js-only/.test(catalogHtml),
    'el progreso de la tarjeta nace oculto (sin JavaScript, la tarjeta y su enlace funcionan)',
  );
  check(
    !/data-step=|type="checkbox"/.test(mainHtml),
    'Recursos ya no despliega los pasos de la ruta',
  );
  check(
    !/data-forum-thread|data-conversation-texture|giscus/i.test(mainHtml),
    'sin conversación de Giscus en Recursos (ADR-122)',
  );
  check(
    !/application\/ld\+json/.test(html),
    'sin JSON-LD en Recursos: el Course va en la página de su ruta',
  );
  check(
    mainHtml.indexOf('id="routes"') < mainHtml.indexOf('<section class="themes'),
    'orden: cabecera → catálogo → temáticas',
  );
  check(
    !/static\/js\/|rutas\.js|data-aos|animate-spin/.test(html),
    'sin JS de main, AOS ni spinner',
  );

  // Temáticas (E130-I02, ADR-081): grilla sobre bg-alt después del hilo, sin progreso.
  const themesHtml = mainHtml.slice(mainHtml.indexOf('<section class="themes'));
  check(
    /<section class="themes[^"]*"[^>]*aria-labelledby="themes-title"/.test(mainHtml),
    'temáticas en su sección',
  );
  const themeIds = [...themesHtml.matchAll(/data-theme="([a-z-]+)"/g)].map((m) => m[1]);
  check(
    same(
      themeIds,
      THEMES.map(([id]) => id),
    ),
    'temáticas Empleabilidad, Python, Java e Inteligencia Artificial en orden',
  );
  const themeItems = themesHtml
    .split(/data-theme="/)
    .slice(1)
    .map((chunk) => [...chunk.matchAll(/data-resource="(\d+)"/g)].map((m) => Number(m[1])));
  check(
    same(
      themeItems,
      THEMES.map(([, ids]) => ids),
    ),
    'recursos 1 al 8, 34 y 35 en su temática (el 8 solo en Java; 34 y 35 en Inteligencia Artificial)',
  );
  check(
    (themesHtml.match(/<h3[\s>]/g) ?? []).length === THEMES.length &&
      (themesHtml.match(/<h4[\s>]/g) ?? []).length === THEMES.flatMap(([, ids]) => ids).length,
    'un h3 por temática y un h4 por recurso',
  );
  check(!/type="checkbox"|data-step=/.test(themesHtml), 'las temáticas no tienen progreso');
  // «Más recursos» con logos (E200-I14b, ADR-122): logo decorativo, cantidad en texto y sin insignia.
  const logos = [
    ...themesHtml.matchAll(
      /<span class="logo[^"]*" aria-hidden="true" data-theme-logo="([a-z-]+)"[^>]*>\s*(<img[^>]*alt=""[^>]*>|<svg[\s\S]*?<\/svg>)/g,
    ),
  ].map((m) => m[1]);
  check(
    same(logos, ['linkedin', 'python', 'java', 'ai-chip']),
    'logos LinkedIn, Python, Java y el chip «AI» decorativos (aria-hidden)',
  );
  check(
    !/data-theme-logo="claude"|technologies\/claude/.test(themesHtml),
    'Inteligencia Artificial usa el ícono genérico, no el logo de Claude (ADR-130)',
  );
  // Tarjetas de artículo (ADR-130): enlace interno al artículo del mismo idioma, misma pestaña,
  // «Leer» / «Read» con el título para lectores de pantalla y chip de formato «Artículo» / «Article».
  for (const [id, paths] of Object.entries(ARTICLE_PAGES)) {
    const link = new RegExp(`<a href="${paths[lang]}"([^>]*)>([\\s\\S]*?)</a>`).exec(themesHtml);
    check(
      Boolean(link) &&
        link[1].includes(`data-article="${id}"`) &&
        !/target=|rel=/.test(link[1]) &&
        decode(link[2].replace(/<[^>]+>/g, ''))
          .trim()
          .startsWith(ARTICLE_TEXT[lang].action) &&
        !/external-link/.test(link[0]),
      `la tarjeta del artículo ${id} enlaza a ${paths[lang]} en la misma pestaña, con «${ARTICLE_TEXT[lang].action}» y sin aviso externo`,
    );
  }
  check(
    themesHtml.includes(ARTICLE_TEXT[lang].chip),
    `chip de formato «${ARTICLE_TEXT[lang].chip}» en la tarjeta del artículo`,
  );
  const counts = [
    ...themesHtml.matchAll(/<p class="count[^"]*" data-theme-count[^>]*>\s*([^<]+?)\s*<\/p>/g),
  ].map((m) => m[1]);
  check(
    counts.length === THEMES.length &&
      counts.every((text, i) => {
        const n = THEMES[i][1].length;
        return (
          text ===
          (n === 1 ? ['1 material', '1 resource'] : [`${n} materiales`, `${n} resources`]).find(
            (t) => t === text,
          )
        );
      }) &&
      !/<span class="count[^"]*" aria-hidden/.test(themesHtml),
    'cantidad en texto («N materiales» / «N resources»), sin insignia numérica',
  );
  for (const path of Object.keys(THEME_FILES)) {
    check(
      new RegExp(`<a href="${path.replace(/\./g, '\\.')}" download`).test(themesHtml),
      `descarga ${path.split('/').pop()}`,
    );
  }
  check(
    [...themesHtml.matchAll(/<a href="(https:[^"]+)"([^>]*)>/g)].length === 3,
    '3 videos externos en las temáticas',
  );

  // Peso visible y aviso de idioma junto a cada archivo local (AT-034).
  const downloads = [
    ...mainHtml.matchAll(
      /<a href="(\/static\/[^"]+)" download[^>]*data-bytes="(\d+)"[\s\S]*?<\/a>\s*<span class="file-meta[^"]*"[^>]*>([^<]*)<\/span>/g,
    ),
  ];
  const allFiles = THEME_FILES;
  check(
    downloads.length === Object.keys(allFiles).length &&
      downloads.every(([, path, bytes]) => allFiles[path] === Number(bytes)),
    `${Object.keys(allFiles).length} descargas con su peso exacto (data-bytes = archivo)`,
  );
  const sizeRe = lang === 'es' ? /\d+(,\d)? (MB|KB)/ : /\d+(\.\d)? (MB|KB)/;
  check(
    downloads.every(
      ([, path, , meta]) =>
        decode(meta).startsWith(path.split('.').pop().toUpperCase()) && sizeRe.test(meta),
    ),
    `tipo y peso visibles junto al enlace (${lang === 'es' ? '«6,0 MB»' : '«6.0 MB»'})`,
  );
  check(
    downloads.every(([, , , meta]) => meta.includes('In Spanish') === (lang === 'en')),
    lang === 'en' ? 'aviso «In Spanish» en cada archivo (AT-034)' : 'sin aviso de idioma en /es/',
  );

  resources[lang] = { levels, cards, themeItems };
}
check(same(resources.es?.levels, resources.en?.levels), 'misma estructura de encabezados');
check(same(resources.es?.cards, resources.en?.cards), 'mismas rutas en el catálogo de /es/ y /en/');
check(same(resources.es?.themeItems, resources.en?.themeItems), 'mismas temáticas en /es/ y /en/');

// --- Artículos de la bóveda (E210-I02, ADR-130): página por idioma, documento con índice ---
const ARTICLE = {
  id: 'especs',
  sections: [
    'problema',
    'skill',
    'como-trabaja',
    'niveles',
    'entrega',
    'instalacion',
    'primera-vez',
    'preguntas',
    'licencia',
  ],
  zip: 'https://github.com/ffelipecuevasc/especs/releases/download/v1.0.0/especs.zip',
  repo: 'https://github.com/ffelipecuevasc/especs',
  text: {
    es: {
      h1: 'SKILL especs: primero el plan, después el código',
      title: 'especs: Skill de Claude para planificar tu desarrollo | Felipe Cuevas',
      back: 'Más recursos',
      kicker: 'Inteligencia Artificial · SKILL para Claude',
      download: 'Descargar especs.zip',
      downloadName: 'Descargar especs.zip (v1.0.0, 168 KB)',
      repository: 'Ver en GitHub',
      notice: '(se abre en una pestaña nueva)',
    },
    en: {
      h1: 'especs SKILL: plan first, code second',
      title: 'especs: a Claude Skill to plan your project | Felipe Cuevas',
      back: 'More resources',
      kicker: 'Artificial Intelligence · SKILL for Claude',
      download: 'Download especs.zip',
      downloadName: 'Download especs.zip (v1.0.0, 168 KB)',
      repository: 'View on GitHub',
      notice: '(opens in a new tab)',
    },
  },
};
const articleInfo = {};
for (const [lang, info] of Object.entries(LANGS)) {
  const own = ARTICLE_PAGES[ARTICLE.id][lang];
  const other = ARTICLE_PAGES[ARTICLE.id][info.other];
  const text = ARTICLE.text[lang];
  console.log(`\n${own} (${info.code})`);
  if (!existsSync(join(DIST, own, 'index.html'))) {
    check(false, `existe dist${own}index.html`);
    continue;
  }
  const html = read(`${own.slice(1)}index.html`);
  const head = html.slice(html.indexOf('<head'), html.indexOf('</head>'));
  const links = tags(head, 'link');
  const metas = tags(head, 'meta');
  const meta = (key) => metas.find((m) => m.property === key || m.name === key)?.content;
  const canonical = `${SITE}${own}`;
  check(html.includes(`<html lang="${info.code}"`), `<html lang="${info.code}">`);
  check(
    decode(/<title>([^<]*)<\/title>/.exec(head)?.[1] ?? '') === text.title,
    `<title> = «${text.title}»`,
  );
  check((meta('description') ?? '').length >= 70, 'meta description propia (70 caracteres o más)');
  check(links.find((l) => l.rel === 'canonical')?.href === canonical, `canonical = ${canonical}`);
  check(
    sameHreflang(links, {
      es: `${SITE}${ARTICLE_PAGES[ARTICLE.id].es}`,
      en: `${SITE}${ARTICLE_PAGES[ARTICLE.id].en}`,
    }),
    HREFLANG_MESSAGE,
  );
  check(
    meta('og:url') === canonical && meta('og:locale') === info.og,
    'og:url y og:locale del idioma',
  );
  check(
    Boolean(meta('og:image')) &&
      (meta('og:image:alt') ?? '').length > 10 &&
      meta('og:image:alt') === meta('twitter:image:alt'),
    'imagen Open Graph con texto alternativo propio',
  );
  check(
    decode(meta('og:image:alt') ?? '') !== decode(articleInfo.es?.ogAlt ?? '') || lang === 'es',
    'el texto alternativo de la imagen Open Graph cambia por idioma',
  );
  const body = html.slice(html.indexOf('<body'));
  const mainHtml = body.slice(body.indexOf('<main'), body.indexOf('</main>'));
  const levels = [...mainHtml.matchAll(/<h([1-6])[\s>]/g)].map((m) => Number(m[1]));
  check(
    (body.match(/<h1[\s>]/g) ?? []).length === 1 &&
      levels[0] === 1 &&
      levels.every((level, i) => i === 0 || level - levels[i - 1] <= 1),
    'un solo <h1>, que abre el <main>, y encabezados sin saltos',
  );
  const plain = (s) =>
    decode(s.replace(/<[^>]+>/g, ' '))
      .replace(/\s+/g, ' ')
      .trim();
  check(
    plain(/<h1[^>]*>([\s\S]*?)<\/h1>/.exec(mainHtml)?.[1] ?? '') === text.h1,
    `<h1> = «${text.h1}»`,
  );
  check(
    tags(body, 'a').some((a) => a.href === other && a.hreflang === LANGS[info.other].code),
    'el selector de idioma lleva al artículo equivalente',
  );
  // Cabecera: volver a «Más recursos», rótulo de la temática, dl de 3 datos y nota de versión.
  const header =
    /<div class="article-header[^"]*"[^>]*>([\s\S]*?)<section/.exec(mainHtml)?.[1] ?? '';
  check(
    /texture-dots[^"]*"[^>]*aria-hidden="true"/.test(header) &&
      /texture-halo[^"]*"[^>]*aria-hidden="true"/.test(header),
    'cabecera con campo de puntos y halo (aria-hidden)',
  );
  const back = /<a [^>]*href="([^"]*)"[^>]*data-article-back[^>]*>([\s\S]*?)<\/a>/.exec(header);
  check(
    back?.[1] === `/${RESOURCES[lang]}/#themes-title` && plain(back?.[2] ?? '') === text.back,
    `enlace «${text.back}» a /${RESOURCES[lang]}/#themes-title`,
  );
  check(plain(header).includes(text.kicker), `rótulo «${text.kicker}»`);
  check((header.match(/<dt[\s>]/g) ?? []).length === 3, 'dl de 3 datos en la cabecera');
  const note = plain(/data-article-note[^>]*>([\s\S]*?)<\/p>/.exec(header)?.[1] ?? '');
  check(
    note.includes('v1.0.0') && note.includes('230869e'),
    'la nota indica la versión v1.0.0 y el commit 230869e',
  );
  check(
    lang === 'es' || /in Spanish/.test(note + plain(header)),
    lang === 'en'
      ? 'la versión en inglés avisa que la SKILL trabaja en español'
      : 'nota en español',
  );
  check(!/scroll-reveal/.test(header), 'la cabecera no se anima (ADR-129)');
  // E210-I04 (ADR-132): terminal ilustrativa (DESIGN.md 7.15) y botones de la cabecera (7.3).
  const terminal =
    /<figure class="terminal[^"]*"[^>]*data-article-terminal[^>]*>([\s\S]*?)<\/figure>/.exec(
      header,
    )?.[1];
  const termPre = /<pre class="terminal-body[^"]*"([^>]*)>/.exec(terminal ?? '')?.[1] ?? '';
  check(
    Boolean(terminal) &&
      /<figcaption[^>]*>[^<]{20,}<\/figcaption>/.test(terminal) &&
      /tabindex="0"/.test(termPre) &&
      /role="region"/.test(termPre) &&
      /aria-label="[^"]{10,}"/.test(termPre),
    'terminal: <figure> con <figcaption>, y <pre> con role="region", aria-label y tabindex="0"',
  );
  check(
    [...(terminal ?? '').matchAll(/<span class="sign[^"]*"([^>]*)>/g)].every((m) =>
      /aria-hidden="true"/.test(m[1]),
    ) && /class="bar[^"]*"[^>]*aria-hidden="true"/.test(terminal ?? ''),
    'terminal: signos y barra decorativos (aria-hidden)',
  );
  const headerLinks = tags(header, 'a');
  const headerZip = headerLinks.find((a) => a.href === ARTICLE.zip);
  check(
    Boolean(headerZip) &&
      /<a [^>]*href="[^"]*especs\.zip"[^>]*\sdownload[=\s>]/.test(header) &&
      decode(headerZip['aria-label'] ?? '') === text.downloadName &&
      /class="button primary/.test(header),
    `cabecera: botón primario «${text.download}» con atributo download y nombre «${text.downloadName}»`,
  );
  const headerRepo =
    /<a href="https:\/\/github\.com\/ffelipecuevasc\/especs"([^>]*)>([\s\S]*?)<\/a>/.exec(header);
  check(
    Boolean(headerRepo) &&
      /class="button secondary/.test(headerRepo[1]) &&
      /target="_blank"/.test(headerRepo[1]) &&
      /rel="noopener/.test(headerRepo[1]) &&
      plain(headerRepo[2]).includes(text.repository) &&
      plain(headerRepo[2]).includes(text.notice),
    `cabecera: botón secundario «${text.repository}», externo y avisado`,
  );
  check(!/class="button gold/.test(mainHtml), 'sin botón dorado en el artículo (7.3, ADR-112)');
  // Índice y secciones (documento con índice, 11.2).
  const nav = /<nav class="index[^"]*"[^>]*>([\s\S]*?)<\/nav>/.exec(mainHtml);
  const anchors = tags(nav?.[1] ?? '', 'a').map((a) => a.href);
  check(
    same(
      anchors,
      ARTICLE.sections.map((id) => `#${id}`),
    ),
    'índice con las 9 secciones en orden',
  );
  check(!/scroll-reveal/.test(nav?.[0] ?? 'scroll-reveal'), 'el índice no se anima (ADR-129)');
  const sections = [...mainHtml.matchAll(/<section class="([^"]*)"[^>]*id="([a-z-]+)"/g)].map(
    (m) => [m[2], m[1].includes('scroll-reveal')],
  );
  check(
    same(
      sections.map(([id]) => id),
      ARTICLE.sections,
    ),
    '9 secciones con h2 y su ancla',
  );
  check(sections[0]?.[1] === false, 'la sección 1 nunca se anima (ADR-129)');
  const PIECE_SECTIONS = ['como-trabaja', 'niveles', 'instalacion', 'primera-vez'];
  check(
    sections.every(([id, reveal], i) => i === 0 || reveal === !PIECE_SECTIONS.includes(id)),
    'secciones 2 a 9 animadas: en la sección (2, 5, 8 y 9) o en cada pieza (3, 4, 6 y 7), mapa de 8',
  );
  const pieces = (name) =>
    (
      new RegExp(`data-article-${name}[^>]*>([\\s\\S]*?)</${name === 'paths' ? 'ul' : 'ol'}>`).exec(
        mainHtml,
      )?.[1] ?? ''
    ).match(/<li class="scroll-reveal/g)?.length ?? 0;
  check(pieces('flow') === 4, 'flujo de pasos: 4 pasos animados en su li');
  check(pieces('paths') === 2, 'dos caminos de instalación, animados en su li');
  check(pieces('timeline') === 5, '«Tu primera vez»: 5 pasos animados en su li');
  check(
    /data-article-compare/.test(mainHtml) &&
      !/scroll-reveal/.test(
        /data-article-compare[^>]*>([\s\S]*?)<\/ul>\s*<\/li>\s*<\/ul>/.exec(mainHtml)?.[0] ?? '',
      ),
    '«Antes y después» en la sección 1, sin animación',
  );
  check(
    /href="#problema"/.test(nav?.[1] ?? '') && /:target\) \.index a\[href="#problema"\]/.test(html),
    'índice con estado activo solo por :target, sin JavaScript (B1)',
  );
  check(
    (mainHtml.match(/<li class="scroll-reveal[^"]*"[^>]*data-article-level/g) ?? []).length === 3,
    '3 tarjetas de niveles, animadas en su li',
  );
  // Bloques de código: región con nombre, foco de teclado y sin JavaScript ni botón de copiar.
  const pres = [...mainHtml.matchAll(/<pre class="code-block[^"]*"([^>]*)><code[^>]*>/g)].map(
    (m) => m[1],
  );
  check(
    pres.length === 2 &&
      pres.every(
        (a) =>
          /tabindex="0"/.test(a) && /role="region"/.test(a) && /aria-label="[^"]{10,}"/.test(a),
      ),
    '2 bloques de código con tabindex="0", role="region" y aria-label',
  );
  check(!/<button/.test(mainHtml), 'sin botones (sin «copiar»)');
  check(
    (mainHtml.match(/<details[\s>]/g) ?? []).length === 6 &&
      (mainHtml.match(/<summary[\s>]/g) ?? []).length === 6,
    '6 preguntas frecuentes en <details> nativo',
  );
  // Enlaces externos con aviso de pestaña nueva; descarga de especs.zip v1.0.0.
  const remote = tags(mainHtml, 'a').filter((a) => a.href?.startsWith('https://'));
  const downloads = remote.filter((a) => a.href === ARTICLE.zip);
  const external = remote.filter((a) => a.href !== ARTICLE.zip);
  check(
    external.length === 4 &&
      external.every((a) => a.target === '_blank' && /noopener/.test(a.rel ?? '')),
    '4 enlaces externos en pestaña nueva con rel noopener (GitHub de la cabecera y 3 de Licencia)',
  );
  check(
    (mainHtml.match(/class="external-link/g) ?? []).length === 3 &&
      mainHtml.split(text.notice).length - 1 === external.length,
    'cada enlace externo lleva su aviso de pestaña nueva',
  );
  check(
    downloads.length === 2 &&
      downloads.every((a) => !a.target && decode(a['aria-label'] ?? '') === text.downloadName) &&
      (mainHtml.match(/<a [^>]*href="[^"]*especs\.zip"[^>]*\sdownload[=\s>]/g) ?? []).length === 2,
    'descarga de especs.zip en la cabecera y en el camino A, con versión y peso en el nombre accesible',
  );
  check(
    external.some((a) => a.href === ARTICLE.repo),
    'enlace al repositorio',
  );
  // JSON-LD TechArticle (ADR-130).
  const blocks = [
    ...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g),
  ].map((m) => JSON.parse(m[1]));
  const ta = blocks.find((b) => b['@type'] === 'TechArticle');
  check(
    Boolean(ta) &&
      ta.url === canonical &&
      ta.headline === text.h1 &&
      ta.inLanguage === info.code &&
      /^\d{4}-\d{2}-\d{2}$/.test(ta.datePublished ?? '') &&
      ta.author?.['@id'] === `${SITE}/#felipe-cuevas` &&
      ta.about?.['@type'] === 'SoftwareSourceCode' &&
      ta.about?.codeRepository === ARTICLE.repo &&
      ta.about?.license === 'https://opensource.org/licenses/MIT',
    'JSON-LD TechArticle: url, headline, inLanguage, datePublished, autor por @id y about con repositorio y licencia MIT',
  );
  check(blocks.length === 1, 'un solo bloque JSON-LD en el artículo');
  check(
    !/<script(?![^>]*type="application\/ld\+json")[^>]*>[^<]+<\/script>/.test(mainHtml),
    'sin scripts propios en el <main>',
  );
  articleInfo[lang] = { levels, ogAlt: meta('og:image:alt'), sections: sections.map(([id]) => id) };
}
check(
  same(articleInfo.es?.levels, articleInfo.en?.levels),
  'artículo: misma estructura de encabezados en /es/ y /en/',
);

// E210-I12 (ADR-159): artículo «Tu primer examen con Pearson VUE», sin descarga ni terminal, con el
// pase de examen ilustrativo (DESIGN.md 7.19), la banda de fases con curvas en abanico (4.5) y la
// lista de verificación del cuerpo (11.11).
const PEARSON = {
  id: 'claude-pearson-vue',
  sections: [
    'mitos',
    'certificaciones',
    'registro',
    'equipo',
    'dia-del-examen',
    'resultado',
    'mi-experiencia',
    'preguntas',
    'enlaces',
  ],
  text: {
    es: {
      h1: 'Tu primer examen con Pearson VUE',
      title: 'Cómo rendir una certificación Claude en Pearson VUE | Felipe Cuevas',
      caption: 'Ilustración: no es un documento de Pearson VUE.',
    },
    en: {
      h1: 'Your first Pearson VUE exam',
      title: 'Taking a Claude certification exam with Pearson VUE | Felipe Cuevas',
      caption: 'Illustration: not a Pearson VUE document.',
    },
  },
};
const pearsonInfo = {};
const plainText = (s) =>
  decode(s.replace(/<[^>]+>/g, ' '))
    .replace(/\s+/g, ' ')
    .trim();
for (const [lang, info] of Object.entries(LANGS)) {
  const own = ARTICLE_PAGES[PEARSON.id][lang];
  const text = PEARSON.text[lang];
  console.log(`\n${own} (${info.code})`);
  if (!existsSync(join(DIST, own, 'index.html'))) {
    check(false, `existe dist${own}index.html`);
    continue;
  }
  const html = read(`${own.slice(1)}index.html`);
  const head = html.slice(html.indexOf('<head'), html.indexOf('</head>'));
  const links = tags(head, 'link');
  const metas = tags(head, 'meta');
  const meta = (key) => metas.find((m) => m.property === key || m.name === key)?.content;
  const canonical = `${SITE}${own}`;
  const mainHtml = html.slice(html.indexOf('<main'), html.indexOf('</main>'));
  check(html.includes(`<html lang="${info.code}"`), `<html lang="${info.code}">`);
  check(
    decode(/<title>([^<]*)<\/title>/.exec(head)?.[1] ?? '') === text.title,
    `<title> = «${text.title}»`,
  );
  const description = decode(meta('description') ?? '');
  check(
    description.length >= 70 && description.length <= 155,
    `meta description de 70 a 155 caracteres (${description.length})`,
  );
  check(links.find((l) => l.rel === 'canonical')?.href === canonical, `canonical = ${canonical}`);
  check(
    sameHreflang(links, {
      es: `${SITE}${ARTICLE_PAGES[PEARSON.id].es}`,
      en: `${SITE}${ARTICLE_PAGES[PEARSON.id].en}`,
    }),
    HREFLANG_MESSAGE,
  );
  const h1 = [...mainHtml.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/g)].map((m) => plainText(m[1]));
  check(h1.length === 1 && h1[0] === text.h1, `un solo <h1> = «${text.h1}»`);
  const header =
    /<div class="article-header[^"]*"[^>]*>([\s\S]*?)<section/.exec(mainHtml)?.[1] ?? '';
  check(
    !/\sdownload[=\s>]/.test(header) && !/data-article-terminal/.test(header),
    'cabecera sin descarga ni terminal (ADR-159)',
  );
  const ticket =
    /<figure class="ticket[^"]*"[^>]*data-article-ticket[^>]*>([\s\S]*?)<\/figure>/.exec(
      header,
    )?.[1];
  check(
    Boolean(ticket) &&
      plainText(/<figcaption[^>]*>([\s\S]*?)<\/figcaption>/.exec(ticket ?? '')?.[1] ?? '') ===
        text.caption &&
      (ticket?.match(/<dt[\s>]/g) ?? []).length === 4 &&
      /class="stub[^"]*"[^>]*aria-hidden="true"/.test(ticket ?? ''),
    'pase ilustrativo: 4 datos, talón decorativo y pie que lo declara ilustración (7.19)',
  );
  const phases =
    /<section[^>]*data-article-phases[^>]*>([\s\S]*?)<\/section>/.exec(mainHtml)?.[1] ?? '';
  const phaseLinks = [...phases.matchAll(/<a href="#([a-z0-9-]+)"/g)].map((m) => m[1]);
  check(
    (phases.match(/<li class="phase/g) ?? []).length === 3 &&
      /shape-fan/.test(phases) &&
      /class="contour-lines[^"]*"[^>]*aria-hidden="true"/.test(phases) &&
      !/texture-band"/.test(phases) &&
      phaseLinks.length > 0 &&
      phaseLinks.every((id) => PEARSON.sections.includes(id)),
    'banda de fases: 3 columnas, curvas en abanico decorativas y enlaces a secciones del artículo',
  );
  const sections = [
    ...mainHtml.matchAll(/<section[^>]*id="([a-z0-9-]+)"[^>]*data-article-section/g),
  ].map((m) => m[1]);
  check(same(sections, PEARSON.sections), `9 secciones en orden: ${PEARSON.sections.join(', ')}`);
  check(
    /class="article-document[^"]*after-band/.test(mainHtml),
    'el documento abre con el relleno de sección tras la banda (DESIGN.md 6)',
  );
  const checklist =
    /data-article-checklist[^>]*>([\s\S]*?)<\/div>\s*<\/section>/.exec(mainHtml)?.[1] ?? '';
  check(
    (checklist.match(/<input type="checkbox"/g) ?? []).length >= 2 &&
      (checklist.match(/<label/g) ?? []).length ===
        (checklist.match(/<input type="checkbox"/g) ?? []).length &&
      /class="stamp[^"]*"[^>]*aria-live="polite"/.test(checklist),
    'lista de verificación: una etiqueta por casilla y sello con aria-live',
  );
  // E210-I13 (ADR-160): bloques para leer de un vistazo.
  const callouts = [...mainHtml.matchAll(/data-article-callout="([a-z]+)"/g)].map((m) => m[1]);
  check(
    callouts.length === 9 &&
      ['alert', 'tip', 'key', 'lesson'].every((tone) => callouts.includes(tone)) &&
      (mainHtml.match(/class="callout[^"]*"[^>]*role="note"/g) ?? []).length === 9,
    '9 avisos destacados con role="note", con los 4 tonos (DESIGN.md 11.11)',
  );
  const figures = /<dl[^>]*data-article-figures[^>]*>([\s\S]*?)<\/dl>/.exec(mainHtml)?.[1] ?? '';
  check(
    (figures.match(/<dt/g) ?? []).length === 4 && (figures.match(/<dd/g) ?? []).length === 4,
    'cifras clave: 4 pares dt/dd en un dl',
  );
  const rules =
    /data-article-rules[^>]*>([\s\S]*?)<\/ul>\s*<\/div>\s*<\/div>/.exec(mainHtml)?.[1] ?? '';
  check(
    /rules-do/.test(rules) &&
      /rules-dont/.test(mainHtml) &&
      (rules.match(/<li/g) ?? []).length >= 3,
    'reglas «haz esto / evita esto» con sus dos columnas',
  );
  check(
    !/(TI debe permitir|IT must allow)/.test(mainHtml),
    'sin la frase de TI y dominios que contradecía la regla de redes (E210-I13)',
  );
  const ld = [...html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)]
    .flatMap((m) => {
      const data = JSON.parse(m[1]);
      return Array.isArray(data) ? data : [data];
    })
    .find((d) => d['@type'] === 'TechArticle');
  check(
    Boolean(ld) &&
      ld.headline === text.h1 &&
      ld.inLanguage === info.code &&
      !('about' in ld) &&
      Boolean(ld.image) &&
      Boolean(ld.dateModified),
    'TechArticle con headline = <h1>, idioma, image y dateModified, sin SoftwareSourceCode (ADR-159)',
  );
  check(
    !/<script(?![^>]*type="application\/ld\+json")[^>]*>[^<]+<\/script>/.test(mainHtml),
    'sin scripts propios en el <main>',
  );
  pearsonInfo[lang] = [...mainHtml.matchAll(/<(h[1-4])[\s>]/g)].map((m) => m[1]).join(',');
}
check(
  Boolean(pearsonInfo.es) && pearsonInfo.es === pearsonInfo.en,
  'artículo de Pearson VUE: misma estructura de encabezados en /es/ y /en/',
);

const routePages = {};
for (const [lang, info] of Object.entries(LANGS)) {
  const route = ROUTE_PAGE[lang];
  const other = ROUTE_PAGE[info.other];
  console.log(`\n/${route}/ (${info.code})`);
  if (!existsSync(join(DIST, route, 'index.html'))) {
    check(false, `existe dist/${route}/index.html`);
    continue;
  }
  const html = read(`${route}/index.html`);
  const head = html.slice(html.indexOf('<head'), html.indexOf('</head>'));
  const links = tags(head, 'link');
  const canonical = `${SITE}/${route}/`;
  check(html.includes(`<html lang="${info.code}"`), `<html lang="${info.code}">`);
  check(links.find((l) => l.rel === 'canonical')?.href === canonical, `canonical = ${canonical}`);
  check(
    sameHreflang(links, { es: `${SITE}/${ROUTE_PAGE.es}/`, en: `${SITE}/${ROUTE_PAGE.en}/` }),
    HREFLANG_MESSAGE,
  );
  const body = html.slice(html.indexOf('<body'));
  const mainHtml = body.slice(body.indexOf('<main'), body.indexOf('</main>'));
  const levels = [...mainHtml.matchAll(/<h([1-6])[\s>]/g)].map((m) => Number(m[1]));
  check(
    (body.match(/<h1[\s>]/g) ?? []).length === 1 &&
      levels[0] === 1 &&
      levels.every((level, i) => i === 0 || level - levels[i - 1] <= 1),
    'un solo <h1>, que abre el <main>, y encabezados sin saltos',
  );
  const h1 = decode(
    (/<h1[^>]*>([\s\S]*?)<\/h1>/.exec(mainHtml)?.[1] ?? '').replace(/<[^>]+>/g, ' '),
  )
    .replace(/\s+/g, ' ')
    .trim();
  check(h1 === ROUTE_TEXT[lang].h1, `<h1> = «${ROUTE_TEXT[lang].h1}»`);
  check(
    tags(body, 'a').some((a) => a.href === `/${other}/` && a.hreflang === LANGS[info.other].code),
    'el selector de idioma lleva a la página equivalente',
  );

  // Ruta: ficha en banda, pasos en orden, etapas y progreso solo con JavaScript.
  check(
    /<div class="route-header[^"]*"[^>]*>[\s\S]*data-route-progress/.test(mainHtml),
    'la cabecera de la ruta lleva el progreso',
  );
  check(
    tags(mainHtml, 'a').some((l) => l.href === `/${RESOURCES[lang]}/#routes`),
    'enlace para volver a todas las rutas',
  );
  check(
    /<dl class="facts[^"]*"[^>]*>/.test(mainHtml) &&
      (mainHtml.match(/<dt[\s>]/g) ?? []).length === 3,
    'ficha con 3 datos en <dl>',
  );
  const sectionTag = /<section[^>]*data-route="[^"]*"[^>]*>/.exec(mainHtml)?.[0] ?? '';
  const section = attrs(sectionTag);
  check(section['data-route'] === 'desarrollo-web-ia', 'data-route = desarrollo-web-ia (ADR-023)');
  check(section['data-total'] === String(ROUTE_STEPS.length), `data-total = ${ROUTE_STEPS.length}`);
  const stepIds = [...mainHtml.matchAll(/data-step="(\d+)"/g)].map((m) => Number(m[1]));
  check(same(stepIds, ROUTE_STEPS), 'pasos 9 al 33 en el orden de main');
  check(
    (mainHtml.match(/data-stage="stage-\d+"/g) ?? []).length === ROUTE_STAGES,
    `${ROUTE_STAGES} etapas`,
  );
  check(
    (mainHtml.match(/<input type="checkbox" value="(\d+)"/g) ?? []).length === ROUTE_STEPS.length,
    'una casilla por paso, con el id como valor',
  );
  check(
    [
      ...mainHtml.matchAll(
        /<[^>]*data-(step-check|stage-count|stage-pager|route-progress)[\s>][^>]*>/g,
      ),
    ].every((m) => /data-js-only/.test(m[0]) && !/\shidden/.test(m[0])) &&
      !/<section[^>]*data-stage="[^"]*"[^>]*\shidden/.test(mainHtml),
    'casillas, contadores, botones y progreso con data-js-only (sin CLS); todas las etapas visibles sin JavaScript',
  );
  const starts = [...mainHtml.matchAll(/<ol class="steps[^"]*" start="(\d+)"/g)].map((m) =>
    Number(m[1]),
  );
  check(starts.length === ROUTE_STAGES && starts[0] === 1, 'numeración de pasos de corrido');
  for (const path of Object.keys(ROUTE_FILES)) {
    check(
      new RegExp(`<a href="${path.replace(/\./g, '\\.')}" download`).test(mainHtml),
      `descarga ${path.split('/').pop()}`,
    );
  }
  const routeHtml = mainHtml.slice(mainHtml.indexOf('data-stages'));
  const external = [...routeHtml.matchAll(/<a href="(https:[^"]+)"([^>]*)>/g)];
  const anchors = [...mainHtml.matchAll(/<section[^>]*id="([a-z]+-\d+)"[^>]*data-stage=/g)].map(
    (m) => m[1],
  );
  check(
    anchors.length === ROUTE_STAGES &&
      anchors.every((id, i) => id === `${ROUTE_TEXT[lang].anchor}${i}`) &&
      anchors.every((id) => tags(mainHtml, 'a').some((l) => l.href === `#${id}`)),
    `índice de etapas con anclas ${ROUTE_TEXT[lang].anchor}N compartibles`,
  );
  check(!/data-forum-thread|giscus/i.test(mainHtml), 'sin conversación de Giscus en la ruta');
  check(
    external.length === ROUTE_STEPS.length - Object.keys(ROUTE_FILES).length &&
      external.every(([, , rest]) => rest.includes('target="_blank" rel="noopener noreferrer"')),
    'pasos externos con pestaña nueva avisada',
  );
  // Peso exacto de las descargas de la ruta (AT-034).
  const downloads = [
    ...mainHtml.matchAll(/<a href="(\/static\/[^"]+)" download[^>]*data-bytes="(\d+)"/g),
  ];
  check(
    downloads.length === Object.keys(ROUTE_FILES).length &&
      downloads.every(([, path, bytes]) => ROUTE_FILES[path] === Number(bytes)),
    `${Object.keys(ROUTE_FILES).length} descargas con su peso exacto (data-bytes = archivo)`,
  );

  // JSON-LD (ADR-082): un solo Course para la ruta, sin ItemList.
  const blocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
  let course;
  try {
    course = JSON.parse(blocks[0]?.[1] ?? '{}');
  } catch {
    course = {};
  }
  check(blocks.length === 1 && course['@type'] === 'Course', 'un solo JSON-LD, de tipo Course');
  check(
    course['@context'] === 'https://schema.org' &&
      course['@id'] === `${canonical}#curso` &&
      course.url === canonical,
    'Course: @context, @id y url de la página de la ruta',
  );
  check(
    [course.name, course.description, course.teaches, course.coursePrerequisites].every(
      (value) => typeof value === 'string' && value.length > 0,
    ),
    'Course: name, description, teaches y coursePrerequisites',
  );
  check(
    course.inLanguage === 'es-CL' && course.isAccessibleForFree === true,
    'Course: inLanguage es-CL en los dos idiomas (materiales en español, ADR-157) y gratuito',
  );
  const personId = `${SITE}/#felipe-cuevas`;
  check(
    course.provider?.['@id'] === personId &&
      course.hasCourseInstance?.['@type'] === 'CourseInstance' &&
      course.hasCourseInstance?.courseMode === 'online' &&
      course.hasCourseInstance?.courseWorkload === 'PT8H' &&
      course.hasCourseInstance?.instructor?.['@id'] === personId,
    'Course: proveedor e instructor = Person de la portada; CourseInstance en línea, PT8H',
  );
  check(!/ItemList/.test(html), 'sin ItemList (las temáticas no se describen)');

  routePages[lang] = { stepIds, levels, starts };
}
check(
  same(routePages.es?.stepIds, routePages.en?.stepIds) &&
    same(routePages.es?.starts, routePages.en?.starts),
  'mismos pasos y etapas en la ruta de /es/ y /en/',
);
check(
  same(routePages.es?.levels, routePages.en?.levels),
  'misma estructura de encabezados en la ruta',
);

// --- Contacto (E140-I01, ADR-035 y ADR-083): metadatos, estructura, formulario y terceros ---
const CONTACT_ROUTES = { es: 'es/contacto', en: 'en/contact' };
const CONTACT_TEXT = {
  es: { h1: 'Contáctame', privacy: '/es/privacidad/', submit: 'Enviar mensaje' },
  en: { h1: 'Get in touch', privacy: '/en/privacy/', submit: 'Send message' },
};
// Canales de main:contacto.html, en orden, sin Discord (ADR-044).
const CONTACT_CHANNELS = [
  'mailto:contacto@felipecuevas.dev',
  'https://www.linkedin.com/in/ffelipecuevasc/',
  'https://github.com/ffelipecuevasc',
  'https://chilefacilitadores.cl/users/detail/ffelipecuevasc',
];
/*
 * Rutas que se aceptan como enlace interno aunque aún no tengan página. Sin excepciones vigentes:
 * E155-I01 publicó /es/privacidad/ y /en/privacy/ y vació esta lista (ADR-083, ADR-087).
 */
const PENDING_ROUTES = [];
const CONTACT_FIELDS = [
  'contact-name',
  'contact-email',
  'contact-subject',
  'contact-message',
  'contact-consent',
];
const contact = {};
for (const [lang, info] of Object.entries(LANGS)) {
  const route = CONTACT_ROUTES[lang];
  const other = CONTACT_ROUTES[info.other];
  console.log(`\n/${route}/ (${info.code})`);
  if (!existsSync(join(DIST, route, 'index.html'))) {
    check(false, `existe dist/${route}/index.html`);
    continue;
  }
  const html = read(`${route}/index.html`);
  const head = html.slice(html.indexOf('<head'), html.indexOf('</head>'));
  const metas = tags(head, 'meta');
  const links = tags(head, 'link');
  const meta = (key) => metas.find((m) => m.name === key || m.property === key)?.content;
  const title = decode(/<title>([^<]*)<\/title>/.exec(head)?.[1] ?? '');
  const description = meta('description') ?? '';
  const canonical = `${SITE}/${route}/`;

  check(html.includes(`<html lang="${info.code}"`), `<html lang="${info.code}">`);
  check(title.length > 0 && title.length <= 70, `title de hasta 70 caracteres (${title.length})`);
  check(
    description.length >= 50 && description.length <= 170,
    `description de 50 a 170 caracteres (${description.length})`,
  );
  check(links.find((l) => l.rel === 'canonical')?.href === canonical, `canonical = ${canonical}`);
  check(
    sameHreflang(links, {
      es: `${SITE}/${CONTACT_ROUTES.es}/`,
      en: `${SITE}/${CONTACT_ROUTES.en}/`,
    }),
    HREFLANG_MESSAGE,
  );
  check(meta('og:url') === canonical && meta('og:locale') === info.og, 'og:url y og:locale');
  check(
    meta('og:title') === title && meta('og:description') === description,
    'og:title y og:description = title y description',
  );
  check((meta('og:image:alt') ?? '').length > 10, 'texto alternativo de la imagen OG');
  check(!head.includes('application/ld+json'), 'sin JSON-LD (main no lo tenía)');

  const body = html.slice(html.indexOf('<body'));
  const count = (re) => (body.match(re) ?? []).length;
  check(count(/<main[\s>]/g) === 1, 'un solo <main>');
  check(count(/<h1[\s>]/g) === 1, 'un solo <h1>');
  const mainHtml = body.slice(body.indexOf('<main'), body.indexOf('</main>'));
  const levels = [...mainHtml.matchAll(/<h([1-6])[\s>]/g)].map((m) => Number(m[1]));
  check(
    levels[0] === 1 && levels.every((level, i) => i === 0 || level - levels[i - 1] <= 1),
    `el <h1> abre el <main> y los encabezados no saltan (${levels.join(',')})`,
  );
  const text = (fragment) =>
    decode(fragment.replace(/<[^>]+>/g, ' '))
      .replace(/\s+/g, ' ')
      .trim();
  check(
    text(/<h1[^>]*>([\s\S]*?)<\/h1>/.exec(mainHtml)?.[1] ?? '') === CONTACT_TEXT[lang].h1,
    `<h1> = «${CONTACT_TEXT[lang].h1}»`,
  );
  check(
    tags(body, 'a').some((a) => a.href === `/${other}/` && a.hreflang === LANGS[info.other].code),
    'el selector de idioma lleva a la página equivalente',
  );

  // Canales en banda → formulario → agenda (ADR-083 y ADR-143).
  const channels = /<ul[^>]*data-channels[^>]*>([\s\S]*?)<\/ul>/.exec(mainHtml)?.[1] ?? '';
  const channelLinks = tags(channels, 'a');
  check(
    same(
      channelLinks.map((a) => a.href),
      CONTACT_CHANNELS,
    ),
    'los 4 canales de main sin Discord, en orden (ADR-044)',
  );
  check(
    channelLinks.every((a) =>
      a.href.startsWith('mailto:')
        ? !a.target
        : a.target === '_blank' && a.rel === 'noopener noreferrer',
    ),
    'los canales externos abren pestaña nueva; el correo no',
  );
  check(
    /texture-band[^>]*>[\s\S]*data-channels/.test(mainHtml),
    'los canales van en una banda (7.8)',
  );
  const order = ['data-channels', 'data-contact-form', 'data-agenda-form'].map((m) =>
    mainHtml.indexOf(m),
  );
  check(
    order.every((pos, i) => pos > 0 && (i === 0 || pos > order[i - 1])),
    'orden: canales → formulario → agenda',
  );

  // Formulario: destino, campos con etiqueta, consentimiento y versión de la política.
  const formTag = attrs(/<form[^>]*data-contact-form[^>]*>/.exec(mainHtml)?.[0] ?? '');
  const formHtml = /<form[^>]*data-contact-form[\s\S]*?<\/form>/.exec(mainHtml)?.[0] ?? '';
  check(
    formTag.action === '/api/contacto' && formTag.method === 'post',
    'envía por POST a /api/contacto',
  );
  for (const id of CONTACT_FIELDS) {
    const control = /<(input|textarea)\b[^>]*>/g;
    const tag = [...formHtml.matchAll(control)]
      .map((m) => m[0])
      .find((t) => t.includes(`id="${id}"`));
    check(
      new RegExp(`<label[^>]*for="${id}"`).test(formHtml) && /\srequired/.test(tag ?? ''),
      `${id}: etiqueta visible y obligatorio`,
    );
    check(formHtml.includes(`id="${id}-error"`), `${id}: mensaje de error propio`);
  }
  check(
    /id="contact-consent"[^>]*type="checkbox"/.test(formHtml),
    'el consentimiento es un checkbox',
  );
  check(
    tags(formHtml, 'a').some((a) => a.href === CONTACT_TEXT[lang].privacy),
    `el checkbox enlaza a ${CONTACT_TEXT[lang].privacy} (ADR-035)`,
  );
  const version = tags(formHtml, 'input').find((i) => i.name === 'versionPolitica');
  check(
    version?.type === 'hidden' && version.value === PRIVACY_POLICY_VERSION,
    `versión de la política = ${PRIVACY_POLICY_VERSION} (constante única, ADR-083)`,
  );
  check(
    /<button[^>]*type="submit"/.test(formHtml) &&
      !/<button[^>]*type="submit"[^>]*\sdisabled/.test(formHtml),
    'botón de envío presente y no deshabilitado (ADR-035)',
  );
  check(!/<(input|textarea)[^>]*\sdisabled/.test(formHtml), 'ningún campo nace deshabilitado');
  check(/<noscript>[\s\S]*data-contact-noscript/.test(formHtml), 'aviso sin JavaScript');
  check(/role="status"[^>]*data-form-status/.test(formHtml), 'región de estado del envío');

  // Fondos y botón de E200-I13 (ADR-121): puntos en la cabecera, curvas lobes sin retícula en
  // «Canales de contacto» y capas decorativas del botón de envío, todas aria-hidden.
  const contactHeader =
    /<div class="contact-header[^"]*"[^>]*>([\s\S]*?)<h1/.exec(mainHtml)?.[1] ?? '';
  check(
    /texture-dots layer[^>]*aria-hidden="true"/.test(contactHeader) &&
      /texture-halo layer[^>]*aria-hidden="true"/.test(contactHeader),
    'cabecera con campo de puntos y halo (aria-hidden)',
  );
  const channelsTag = /<section[^>]*id="contact-channels"[^>]*>/.exec(mainHtml)?.[0] ?? '';
  const channelsHtml = mainHtml.slice(
    mainHtml.indexOf(channelsTag),
    mainHtml.indexOf('data-channels'),
  );
  const channelShapes = [
    ...channelsHtml.matchAll(/class="piece ([a-z-]+) [^"]*shape-([a-z]+)/g),
  ].map((m) => `${m[1]}:${m[2]}`);
  check(
    /texture-band-contour/.test(channelsTag) &&
      !/texture-band(?!-)/.test(channelsTag) &&
      same(channelShapes, ['top-left:lobes', 'top-right:lobes']) &&
      /<div class="contour-lines[^"]*"[^>]*aria-hidden="true"/.test(channelsHtml),
    `«Canales de contacto» con curvas lobes y sin retícula (${channelShapes.join('+') || '-'})`,
  );
  const sendButton =
    /<button[^>]*type="submit"[^>]*>([\s\S]*?)<\/button>/.exec(formHtml)?.[1] ?? '';
  check(
    /send-fill"[^>]*aria-hidden="true"/.test(sendButton) &&
      /send-trace"[^>]*aria-hidden="true"/.test(sendButton) &&
      /<rect[^>]*pathLength="100"/.test(sendButton) &&
      /send-icons"[^>]*aria-hidden="true"/.test(sendButton) &&
      (html.match(/id="contact-send-gradient"/g) ?? []).length === 1 &&
      sendButton.replace(/<[^>]+>/g, '').trim() === CONTACT_TEXT[lang].submit,
    'botón de envío: capas aria-hidden, degradado de id único y el mismo texto',
  );

  // Terceros diferidos: Turnstile no se carga en el HTML (AT-024), en ninguno de los dos widgets.
  check(
    !/<script[^>]*challenges\.cloudflare\.com/.test(html) && !/<iframe[\s>]/.test(mainHtml),
    'Turnstile no se carga en el HTML',
  );
  const widgets = [...mainHtml.matchAll(/<div[^>]*data-turnstile[^>]*>/g)].map((m) => attrs(m[0]));
  check(
    widgets.length === 2 && widgets.every((widget) => widget['data-language'] === lang),
    `dos widgets de Turnstile en el idioma de la página (${lang}): formulario y agenda`,
  );
  check(
    !/(client_secret|TURNSTILE_SECRET|CF_EMAIL_TOKEN|api[_-]?key|token=)/i.test(html),
    'sin claves privadas ni tokens en el HTML',
  );

  // Enlaces internos: todos existen, salvo la excepción temporal de la política (E155-I01).
  const internal = [
    ...new Set(
      tags(mainHtml, 'a')
        .map((a) => a.href)
        .filter((h) => h?.startsWith('/')),
    ),
  ];
  // Sin el ancla: la de la política (`#agenda`) la exige la lista de secciones de Privacidad.
  const unresolved = internal.filter(
    (h) => !routeExists(h.split('#')[0]) && !PENDING_ROUTES.includes(h),
  );
  check(
    unresolved.length === 0,
    `enlaces internos existentes (${unresolved.join(', ') || 'todos'})`,
  );

  contact[lang] = { levels, channels: channelLinks.map((a) => a.href) };
}
check(same(contact.es?.levels, contact.en?.levels), 'Contacto: misma estructura de encabezados');
check(same(contact.es?.channels, contact.en?.channels), 'Contacto: mismos canales en /es/ y /en/');

// --- Función de envío (E140-I02, ADR-084): Worker solo para /api/*, política y redirección ---
console.log('\nFunción de envío /api/contacto');
const SRC = fileURLToPath(new URL('../src/', import.meta.url));
const srcText = (path) => readFileSync(join(SRC, path), 'utf8');
const workerEntry = srcText('worker/index.ts');
const workerContact = srcText('worker/contact.ts');
check(
  workerEntry.includes("'/api/contacto'") && workerEntry.includes('handleContact'),
  'src/worker/index.ts atiende /api/contacto',
);
check(
  /import \{ PRIVACY_POLICY_VERSION \} from '\.\.\/data\/privacy-policy\.ts'/.test(workerContact) &&
    !/PRIVACY_POLICY_VERSION\s*=/.test(workerContact),
  'el Worker importa PRIVACY_POLICY_VERSION y no la redefine (ADR-083)',
);
const versionDefinitions = [
  'data/privacy-policy.ts',
  'worker/contact.ts',
  'worker/index.ts',
  'scripts/contact.ts',
  'data/contact.ts',
].filter((path) => /PRIVACY_POLICY_VERSION\s*=/.test(srcText(path)));
check(
  same(versionDefinitions, ['data/privacy-policy.ts']),
  'una sola definición de la versión de la política',
);
check(
  /raw\.consentimiento !== true/.test(workerContact) &&
    /raw\.versionPolitica !== PRIVACY_POLICY_VERSION/.test(workerContact),
  'el Worker exige consentimiento y la versión vigente (ADR-035)',
);
check(
  workerContact.includes('challenges.cloudflare.com/turnstile/v0/siteverify'),
  'el Worker verifica Turnstile en el servidor',
);
check(
  !/(0x4AAAAAA[A-Za-z0-9_-]{6,}|Bearer [A-Za-z0-9]{20,}|secret\s*[:=]\s*['"][^'"]{8,})/.test(
    workerEntry + workerContact,
  ),
  'sin claves ni tokens escritos en el Worker',
);
check(!/console\.(log|error)\([^)]*fields\./.test(workerContact), 'los registros no usan campos');
check(!existsSync(join(DIST, 'functions')), 'dist/ no incluye functions/ de Pages');
// La página de agradecimiento (ruta interna) está en el mapa; la publicó E150-I01 (AT-099, ADR-086).
const routesSource = srcText('i18n/routes.ts');
// Artículos de la bóveda (E210-I02, ADR-130): el mapa los genera desde articles.json, con slug sin traducir.
check(
  routesSource.includes("from '../content/resources/articles.json'") &&
    routesSource.includes(
      '{ es: `/es/recursos/articulos/${id}/`, en: `/en/resources/articles/${id}/` }',
    ) &&
    routesSource.includes('...articleRoutes'),
  'routes.ts genera los artículos: /es/recursos/articulos/<id>/ ↔ /en/resources/articles/<id>/',
);
for (const [lang, path] of Object.entries({ es: '/es/agradecimiento/', en: '/en/thank-you/' })) {
  check(
    routesSource.includes(`thankYou: { es: '/es/agradecimiento/', en: '/en/thank-you/' }`),
    `thankYou.${lang} = ${path} en el mapa de rutas`,
  );
  check(
    sameHreflang(
      tags(read(`${path.slice(1)}index.html`), 'link'),
      { es: `${SITE}/es/agradecimiento/`, en: `${SITE}/en/thank-you/` },
      { indexable: false },
    ),
    `noindex: ${path} con es-CL, en-US y x-default, sin es ni en`,
  );
  const formHtml = read(`${CONTACT_ROUTES[lang]}/index.html`);
  check(
    attrs(/<form[^>]*data-contact-form[^>]*>/.exec(formHtml)?.[0] ?? '')['data-thank-you'] === path,
    `el formulario /${lang}/ redirige a ${path} tras un envío correcto`,
  );
}

// --- Worker fuera de /api/* (E140-I03, ADR-085, AT-102): las rutas inexistentes van a los assets ---
console.log('\nWorker: rutas fuera de /api/*');
{
  const worker = (await import('../src/worker/index.ts')).default;
  const assetsCalls = [];
  const env = {
    ASSETS: {
      fetch: async (request) => {
        assetsCalls.push(new URL(request.url).pathname);
        return new Response('<!doctype html><title>404</title>', {
          status: 404,
          headers: { 'Content-Type': 'text/html; charset=utf-8' },
        });
      },
    },
  };
  for (const path of ['/es/agradecimiento/', '/en/thank-you/', '/favicon.ico', '/es/no-existe/']) {
    const res = await worker.fetch(new Request(`https://site.dev${path}`), env);
    const type = res.headers.get('Content-Type') ?? '';
    check(
      assetsCalls.at(-1) === path && !type.includes('application/json'),
      `${path} lo responden los assets (no JSON)`,
    );
  }
  const apiRes = await worker.fetch(new Request('https://site.dev/api/otra'), env);
  check(
    apiRes.status === 404 &&
      (apiRes.headers.get('Content-Type') ?? '').includes('application/json') &&
      assetsCalls.length === 4,
    '/api/otra responde 404 JSON sin pasar por los assets',
  );
}

// --- Política de privacidad (E155-I01, ADR-035 y ADR-087): página, versión, pie y avisos ---
const PRIVACY_ROUTES = { es: 'es/privacidad', en: 'en/privacy' };
const PRIVACY_SECTIONS = [
  'responsable',
  'datos',
  'analitica',
  'formulario',
  'agenda',
  'turnstile',
  'conversaciones',
  'navegador',
  'cambios',
];
// Cada tratamiento de ADR-035 y ADR-141 debe nombrarse en la página (texto en minúsculas).
const PRIVACY_TERMS = [
  'turnstile',
  'google calendar',
  'google meet',
  'giscus',
  'github',
  'cloudflare',
  'web analytics',
  'theme',
  'perfil-hero',
  'rutas-progreso',
];
const PRIVACY_DISCLAIMER = { es: 'no constituye asesoría legal', en: 'not legal advice' };
// Lo que hace la interfaz de la agenda (E240-I05): consulta al abrir y Turnstile con el foco.
const PRIVACY_AGENDA = {
  es: [
    'cuando abres una página de servicio o la de contacto',
    'en cada uno de los dos formularios se carga',
  ],
  en: ['when you open a service page or the contact page', 'on both forms, it loads'],
};
const privacy = {};
for (const [lang, info] of Object.entries(LANGS)) {
  const route = PRIVACY_ROUTES[lang];
  const other = PRIVACY_ROUTES[info.other];
  console.log(`\n/${route}/ (${info.code})`);
  if (!existsSync(join(DIST, route, 'index.html'))) {
    check(false, `existe dist/${route}/index.html`);
    continue;
  }
  const html = read(`${route}/index.html`);
  const head = html.slice(html.indexOf('<head'), html.indexOf('</head>'));
  const metas = tags(head, 'meta');
  const links = tags(head, 'link');
  const meta = (key) => metas.find((m) => m.name === key || m.property === key)?.content;
  const title = decode(/<title>([^<]*)<\/title>/.exec(head)?.[1] ?? '');
  const description = meta('description') ?? '';
  const canonical = `${SITE}/${route}/`;
  check(html.includes(`<html lang="${info.code}"`), `<html lang="${info.code}">`);
  check(title.length > 0 && title.length <= 70, `title de hasta 70 caracteres (${title.length})`);
  check(
    description.length >= 50 && description.length <= 170,
    `description de 50 a 170 caracteres (${description.length})`,
  );
  check(links.find((l) => l.rel === 'canonical')?.href === canonical, `canonical = ${canonical}`);
  check(
    sameHreflang(links, {
      es: `${SITE}/${PRIVACY_ROUTES.es}/`,
      en: `${SITE}/${PRIVACY_ROUTES.en}/`,
    }),
    HREFLANG_MESSAGE,
  );
  check(meta('og:url') === canonical && meta('og:locale') === info.og, 'og:url y og:locale');
  check(
    meta('og:title') === title && meta('og:description') === description,
    'og:title y og:description = title y description',
  );
  check(!meta('robots'), 'indexable: sin metaetiqueta robots (ADR-087)');
  check(!head.includes('application/ld+json'), 'sin JSON-LD');

  const body = html.slice(html.indexOf('<body'));
  const count = (re) => (body.match(re) ?? []).length;
  check(count(/<main[\s>]/g) === 1, 'un solo <main>');
  check(count(/<h1[\s>]/g) === 1, 'un solo <h1>');
  const mainHtml = body.slice(body.indexOf('<main'), body.indexOf('</main>'));
  const levels = [...mainHtml.matchAll(/<h([1-6])[\s>]/g)].map((m) => Number(m[1]));
  check(
    levels[0] === 1 && levels.every((level, i) => i === 0 || level - levels[i - 1] <= 1),
    `el <h1> abre el <main> y los encabezados no saltan (${levels.join(',')})`,
  );
  const mainText = decode(mainHtml.replace(/<[^>]+>/g, ' '))
    .replace(/\s+/g, ' ')
    .toLowerCase();

  // Versión y vigencia visibles; la versión sale de la constante única (no se duplica).
  check(
    new RegExp(`<dd[^>]*data-policy-version[^>]*>${PRIVACY_POLICY_VERSION}</dd>`).test(mainHtml),
    `versión visible = constante (${PRIVACY_POLICY_VERSION})`,
  );
  check(
    mainHtml.includes(`<time datetime="${PRIVACY_POLICY_VERSION}"`),
    'fecha de vigencia visible con <time datetime>',
  );
  check(mainText.includes(PRIVACY_DISCLAIMER[lang]), 'declara que no es asesoría legal');
  check(
    PRIVACY_AGENDA[lang].every((phrase) => mainText.includes(phrase)),
    'dice cuándo se consultan los horarios y cuándo se carga Turnstile',
  );

  // Índice con anclas: una por sección y cada una existe.
  const indexHtml = /<nav[^>]*class="index[^"]*"[\s\S]*?<\/nav>/.exec(mainHtml)?.[0] ?? '';
  const anchors = [...indexHtml.matchAll(/href="#([^"]+)"/g)].map((m) => m[1]);
  check(same(anchors, PRIVACY_SECTIONS), `índice con las ${PRIVACY_SECTIONS.length} secciones`);
  check(
    anchors.every((id) => new RegExp(`<section[^>]*id="${id}"`).test(mainHtml)),
    'cada ancla del índice tiene su sección',
  );
  // Mapa de datos (E210-I19, ADR-164): 5 nodos que llevan a sus secciones y los logos de marca
  // de Cloudflare, Google y GitHub, decorativos (el nombre del servicio va en texto).
  const mapHtml = /<nav[^>]*class="map[^"]*"[\s\S]*?<\/nav>/.exec(mainHtml)?.[0] ?? '';
  const mapAnchors = [...mapHtml.matchAll(/href="#([^"]+)"/g)].map((m) => m[1]);
  check(
    mapAnchors.length === 5 && mapAnchors.every((id) => PRIVACY_SECTIONS.includes(id)),
    `mapa de datos con 5 nodos que llevan a sus secciones (${mapAnchors.length})`,
  );
  const mapLogos = tags(mapHtml, 'img');
  check(
    same(
      mapLogos.map((img) => /\/_astro\/([a-z]+)\./.exec(img.src ?? '')?.[1]),
      ['cloudflare', 'google', 'github'],
    ) && mapLogos.every((img) => img.alt === ''),
    'el mapa lleva los logos de Cloudflare, Google y GitHub, decorativos (alt vacío)',
  );
  const missing = PRIVACY_TERMS.filter((term) => !mainText.includes(term));
  check(
    missing.length === 0,
    `cubre los tratamientos de ADR-035 (${missing.join(', ') || 'todos'})`,
  );
  const externals = tags(mainHtml, 'a').filter((a) => a.href?.startsWith('https://'));
  check(
    externals.length > 0 &&
      externals.every((a) => a.target === '_blank' && /noopener/.test(a.rel ?? '')),
    'enlaces externos con rel="noopener noreferrer"',
  );
  check(
    tags(html, 'a').some((a) => a.hreflang === LANGS[info.other].code && a.href === `/${other}/`),
    'el selector de idioma lleva a la política del otro idioma',
  );
  // Cabecera con curvas de nivel propias, sin retícula (E210-I20, ADR-165).
  const headerTag = /<div[^>]*class="privacy-header[^"]*"[^>]*>/.exec(mainHtml)?.[0] ?? '';
  const headerEnd = mainHtml.indexOf('</div>', mainHtml.indexOf('class="contour-lines'));
  const headerShapes = [
    ...mainHtml.slice(0, headerEnd).matchAll(/class="piece ([a-z-]+) shape-([a-z]+)"/g),
  ].map((m) => `${m[1]}:${m[2]}`);
  check(
    /texture-band-contour/.test(headerTag) &&
      !/texture-band(?!-)/.test(headerTag) &&
      same(headerShapes, ['bottom-left:eddy', 'top-right:whorl']),
    `cabecera con curvas eddy y whorl, sin retícula (${headerShapes.join(', ') || 'ninguna'})`,
  );
  // Marcador en riel (E210-I20, ADR-165): cada ficha lleva solo su número de dos cifras.
  const sheetNumbers = [
    ...mainHtml.matchAll(/<p class="sheet-number"[^>]*aria-hidden="true"[^>]*>([^<]*)<\/p>/g),
  ].map((m) => m[1].trim());
  check(
    same(
      sheetNumbers,
      PRIVACY_SECTIONS.map((_, i) => String(i + 1).padStart(2, '0')),
    ),
    `marcador por ficha 01 a ${String(PRIVACY_SECTIONS.length).padStart(2, '0')}, decorativo (${sheetNumbers.length})`,
  );
  privacy[lang] = { levels, anchors };
}
check(same(privacy.es?.levels, privacy.en?.levels), 'Privacidad: misma estructura de encabezados');
check(
  same(privacy.es?.anchors, privacy.en?.anchors),
  'Privacidad: mismas secciones en /es/ y /en/',
);

// La versión vive solo en la constante: no se repite en componentes, contenido ni páginas.
console.log('\nVersión única de la política');
{
  const literal = new RegExp(PRIVACY_POLICY_VERSION);
  const files = ['components', 'content', 'pages', 'worker', 'scripts'].flatMap((dir) =>
    readdirSync(join(SRC, dir), { recursive: true, withFileTypes: true })
      .filter((f) => f.isFile())
      .map((f) => join(f.parentPath, f.name)),
  );
  // Solo cuentan los archivos que también nombran la política: una fecha igual en otro contenido
  // (por ejemplo, `datePublished` de un artículo) no es una copia de la versión (E210-I03).
  const duplicated = files.filter((file) => {
    const text = readFileSync(file, 'utf8');
    return literal.test(text) && /privacy|privacidad/i.test(text);
  });
  check(
    duplicated.length === 0,
    `la versión no se repite fuera de la constante (${duplicated.length})`,
  );
}

// Pie (E200-I04, ADR-112): en todas las páginas, el enlace `mailto:` muestra la etiqueta del
// diccionario y no la dirección, y «Descargar CV» usa la variante Dorado.
console.log('\nPie: correo y botón del CV (E200-I04)');
{
  const FOOTER_EMAIL = { es: 'Correo electrónico', en: 'Email' };
  const pages = readdirSync(DIST, { recursive: true })
    .map((f) => String(f).replaceAll('\\', '/'))
    .filter((f) => /^(es|en)\/.*index\.html$/.test(f));
  const badEmail = [];
  const badCv = [];
  for (const file of pages) {
    const lang = file.startsWith('es/') ? 'es' : 'en';
    const footer = /<footer class="footer"[\s\S]*<\/footer>/.exec(read(file))?.[0] ?? '';
    const mail = /<a\b[^>]*href="mailto:contacto@felipecuevas\.dev"[^>]*>([\s\S]*?)<\/a>/.exec(
      footer,
    );
    const text = (mail?.[1] ?? '')
      .replace(/<[^>]+>/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
    if (text !== FOOTER_EMAIL[lang]) badEmail.push(`${file} («${text}»)`);
    const cvLink = /<a\b[^>]*\sdownload[=\s>][^>]*>/.exec(footer)?.[0] ?? '';
    const cvFile = lang === 'en' ? 'CV_Felipe_Cuevas_2026_EN.pdf' : 'CV_Felipe_Cuevas_2026_ES.pdf';
    if (!/class="[^"]*\bgold\b/.test(cvLink) || !cvLink.includes(`href="/static/${cvFile}"`))
      badCv.push(file);
  }
  check(pages.length >= 24, `páginas revisadas (${pages.length})`);
  check(
    badEmail.length === 0,
    `el correo del pie dice «Correo electrónico» / «Email» (${badEmail.join(', ') || 'todas'})`,
  );
  check(
    badCv.length === 0,
    `«Descargar CV» del pie es dorado y lleva el CV del idioma (${badCv.join(', ') || 'todas'})`,
  );
}

// CV por idioma (E210-I15, ADR-161): el pie de todas las páginas (también las 404) y el cierre de
// Educación descargan el PDF de su idioma, con su nombre accesible, y los dos PDF están en dist/.
console.log('\nCV por idioma (E210-I15)');
{
  const CV = {
    es: { file: 'CV_Felipe_Cuevas_2026_ES.pdf', label: 'Descargar CV (PDF)' },
    en: { file: 'CV_Felipe_Cuevas_2026_EN.pdf', label: 'Download CV (PDF)' },
  };
  for (const { file } of Object.values(CV)) {
    const path = join(DIST, 'static', file);
    check(
      existsSync(path) && readFileSync(path).subarray(0, 4).toString() === '%PDF',
      `dist/static/${file} existe y empieza con %PDF`,
    );
  }
  /** ¿Hay un solo enlace al CV en `source` y es el del idioma, con su descarga y su nombre? */
  const isOwnCv = (source, lang) => {
    const links = tags(source, 'a').filter((a) => a.href?.startsWith('/static/CV_'));
    return (
      links.length === 1 &&
      links[0].href === `/static/${CV[lang].file}` &&
      links[0].download === CV[lang].file &&
      links[0]['aria-label'] === CV[lang].label
    );
  };
  const pages = readdirSync(DIST, { recursive: true })
    .map((f) => String(f).replaceAll('\\', '/'))
    .filter((f) => f.endsWith('.html'));
  const withFooter = [];
  const badFooter = [];
  for (const file of pages) {
    const html = read(file);
    const footer = /<footer class="footer"[\s\S]*<\/footer>/.exec(html)?.[0];
    if (!footer) continue;
    withFooter.push(file);
    const lang = html.includes('<html lang="en-US"') ? 'en' : 'es';
    if (!isOwnCv(footer, lang)) badFooter.push(file);
  }
  check(withFooter.length >= 24, `páginas con pie revisadas (${withFooter.length})`);
  check(
    badFooter.length === 0,
    `el pie descarga el CV del idioma de la página (${badFooter.join(', ') || 'todas'})`,
  );
  for (const [lang, file] of [
    ['es', 'es/educacion/index.html'],
    ['en', 'en/education/index.html'],
  ]) {
    const html = read(file);
    const main = html.slice(html.indexOf('<main'), html.indexOf('</main>'));
    check(isOwnCv(main, lang), `${file}: el cierre descarga ${CV[lang].file}`);
  }
}

// El pie de todas las páginas (también agradecimiento) enlaza a la política del idioma activo, la
// navbar no cambia y el aviso de Giscus del Foro y de Recursos la enlaza.
console.log('\nEnlace a la política (pie y avisos)');
{
  const pages = readdirSync(DIST, { recursive: true })
    .map((f) => String(f).replaceAll('\\', '/'))
    .filter((f) => /^(es|en)\/.*index\.html$/.test(f));
  const withoutFooterLink = [];
  const navbarWithLink = [];
  for (const file of pages) {
    const lang = file.startsWith('es/') ? 'es' : 'en';
    const html = read(file);
    // El pie del sitio es `<footer class="footer">`; las tarjetas de testimonio también usan <footer>.
    const footer = /<footer class="footer"[\s\S]*<\/footer>/.exec(html)?.[0] ?? '';
    const header = /<header[\s\S]*?<\/header>/.exec(html)?.[0] ?? '';
    const href = `/${PRIVACY_ROUTES[lang]}/`;
    if (!tags(footer, 'a').some((a) => a.href === href)) withoutFooterLink.push(file);
    if (tags(header, 'a').some((a) => a.href === href)) navbarWithLink.push(file);
  }
  check(pages.length >= 24, `páginas revisadas (${pages.length})`);
  check(
    withoutFooterLink.length === 0,
    `el pie enlaza a la política en todas las páginas (${withoutFooterLink.join(', ') || 'todas'})`,
  );
  check(navbarWithLink.length === 0, 'la navbar no enlaza a la política');
  for (const [lang, file] of [
    ['es', 'es/foro/index.html'],
    ['en', 'en/forum/index.html'],
  ]) {
    const notice = /<p[^>]*data-forum-notice[\s\S]*?<\/p>/.exec(read(file))?.[0] ?? '';
    check(
      tags(notice, 'a').some((a) => a.href === `/${PRIVACY_ROUTES[lang]}/`),
      `/${file.replace('/index.html', '')}/: el aviso de Giscus enlaza a la política`,
    );
  }
  const routesText = srcText('i18n/routes.ts');
  check(
    routesText.indexOf('privacy:') < routesText.indexOf('export const internalRoutes'),
    'privacy está en `routes` (indexable) y no en `internalRoutes`',
  );
}

// --- Barra, menú móvil y pie (E230-I05, ADR-138; DESIGN.md 2.1, 7.2 y 7.9), en todas las páginas ---
// El menú esperado se escribe aquí y no se lee de nav-items.ts, para que un cambio accidental
// falle; los nombres de los servicios salen de sus datos, para que el menú no diverja de las páginas.
console.log('\nBarra, menú móvil y pie (E230-I05)');
{
  const service = (category, lang) => [
    JSON.parse(readFileSync(new URL(`../src/content/services/${category}.json`, import.meta.url)))
      .name[lang],
    {
      desarrollo: {
        es: '/es/servicios/desarrollo-software/',
        en: '/en/services/software-development/',
      },
      ia: { es: '/es/servicios/asesoria-ia/', en: '/en/services/ai-consulting/' },
      capacitacion: { es: '/es/servicios/capacitacion/', en: '/en/services/training/' },
    }[category][lang],
  ];
  const services = (lang) => ['desarrollo', 'ia', 'capacitacion'].map((c) => service(c, lang));
  const MENU = {
    es: [
      ['Inicio', '/es/'],
      ['Educación', '/es/educacion/'],
      [
        'Experiencia',
        [
          ['Resumen', '/es/experiencia/'],
          ['Desarrollador', '/es/desarrollador/'],
          ['Docente Universitario', '/es/docente/'],
          ['Instructor REUF', '/es/instructor/'],
          ['Talento Digital', '/es/talento-digital/'],
        ],
      ],
      [
        'Comunidad',
        [
          ['Foro', '/es/foro/'],
          ['Recursos', '/es/recursos/'],
        ],
      ],
      ['Servicios', services('es')],
      ['Contacto', '/es/contacto/'],
    ],
    en: [
      ['Home', '/en/'],
      ['Education', '/en/education/'],
      [
        'Experience',
        [
          ['Overview', '/en/experience/'],
          ['Developer', '/en/developer/'],
          ['University Lecturer', '/en/lecturer/'],
          ['REUF Instructor', '/en/instructor/'],
          ['Talento Digital', '/en/talento-digital/'],
        ],
      ],
      [
        'Community',
        [
          ['Forum', '/en/forum/'],
          ['Resources', '/en/resources/'],
        ],
      ],
      ['Services', services('en')],
      ['Contact', '/en/contact/'],
    ],
  };
  const FOOTER = {
    es: [
      ['Inicio', '/es/'],
      ['Educación', '/es/educacion/'],
      ['Experiencia', '/es/experiencia/'],
      ['Recursos', '/es/recursos/'],
      ['Servicios', '/es/servicios/desarrollo-software/'],
      ['Contacto', '/es/contacto/'],
      ['Política de privacidad', '/es/privacidad/'],
    ],
    en: [
      ['Home', '/en/'],
      ['Education', '/en/education/'],
      ['Experience', '/en/experience/'],
      ['Resources', '/en/resources/'],
      ['Services', '/en/services/software-development/'],
      ['Contact', '/en/contact/'],
      ['Privacy policy', '/en/privacy/'],
    ],
  };
  const plain = (html) =>
    decode(html.replace(/<[^>]+>/g, ' '))
      .replace(/\s+/g, ' ')
      .trim();
  // Enlaces, disparadores y rótulos de grupo de un menú, en el orden del documento.
  const entries = (html) =>
    [...html.matchAll(/<(a|button|p)\b[^>]*>([\s\S]*?)<\/\1>/g)].map((m) => [
      plain(m[2]),
      m[1] === 'a' ? attrs(m[0].slice(0, m[0].indexOf('>') + 1)).href : null,
    ]);
  const flat = (menu) =>
    menu.flatMap(([label, target]) =>
      Array.isArray(target) ? [[label, null], ...target] : [[label, target]],
    );

  const pages = readdirSync(DIST, { recursive: true })
    .map((f) => String(f).replaceAll('\\', '/'))
    .filter((f) => /^(es|en)\/.*index\.html$/.test(f) || /^((es|en)\/)?404\.html$/.test(f));
  const bad = { desktop: [], aria: [], mobile: [], current: [], footer: [] };
  for (const file of pages) {
    const lang = file.startsWith('en/') ? 'en' : 'es';
    const html = read(file);
    const desktop = /<nav class="navbar-menu"[\s\S]*?<\/nav>/.exec(html)?.[0] ?? '';
    const mobile = /<nav id="mobile-menu"[\s\S]*?<\/ul>\s*<div class="prefs"/.exec(html)?.[0] ?? '';
    const footerNav =
      /<footer class="footer"[\s\S]*?<nav\b[^>]*>([\s\S]*?)<\/nav>/.exec(html)?.[1] ?? '';

    if (!same(entries(desktop), flat(MENU[lang]))) bad.desktop.push(file);
    if (!same(entries(mobile), flat(MENU[lang]))) bad.mobile.push(file);
    // El rótulo «Explorar» también es un <p>: del pie solo se comparan los enlaces.
    if (
      !same(
        entries(footerNav).filter(([, href]) => href),
        FOOTER[lang],
      )
    )
      bad.footer.push(file);

    const triggers = tags(desktop, 'button');
    const panels = tags(desktop, 'ul').map((ul) => ul.id);
    if (
      !same(
        triggers.map((b) => b['aria-controls']),
        ['nav-experience', 'nav-community', 'nav-services'],
      ) ||
      triggers.some((b) => b['aria-expanded'] !== 'false' || !panels.includes(b['aria-controls']))
    ) {
      bad.aria.push(file);
    }

    // Página activa: enlace marcado en los dos menús y subrayado solo en el grupo que la contiene.
    const path = `/${file.replace(/index\.html$/, '')}`;
    const isService = services(lang).some(([, href]) => href === path);
    const servicesTrigger = triggers.find((b) => b['aria-controls'] === 'nav-services');
    const marked = [desktop, mobile].map((nav) =>
      tags(nav, 'a')
        .filter((a) => a['aria-current'] === 'page')
        .map((a) => a.href),
    );
    if (
      /\bactive\b/.test(servicesTrigger?.class ?? '') !== isService ||
      (isService && !same(marked, [[path], [path]]))
    ) {
      bad.current.push(file);
    }
  }
  const list = (files) =>
    files.length === 0
      ? 'todas'
      : `${files.slice(0, 3).join(', ')}${files.length > 3 ? ` y ${files.length - 3} más` : ''}`;
  check(pages.length >= 35, `páginas revisadas (${pages.length})`);
  check(bad.desktop.length === 0, `barra: opciones, orden y destinos (${list(bad.desktop)})`);
  check(bad.aria.length === 0, `barra: aria-expanded y aria-controls (${list(bad.aria)})`);
  check(bad.mobile.length === 0, `menú móvil: opciones, orden y destinos (${list(bad.mobile)})`);
  check(bad.current.length === 0, `página activa en «Servicios» (${list(bad.current)})`);
  check(
    bad.footer.length === 0,
    `pie: 7 enlaces, con «Servicios» antes de «Contacto» (${list(bad.footer)})`,
  );
}

// --- Página 404 (E160-I01, ADR-088 y ADR-089): tres 404.html con el nombre que busca Cloudflare ---
console.log('\n404 (raíz, /es/ y /en/)');
{
  const NOT_FOUND = {
    root: {
      file: '404.html',
      code: 'es-CL',
      og: 'es_CL',
      h1: 'Página no encontrada',
      home: '/es/',
      contact: '/es/contacto/',
      switchTo: '/en/404/',
    },
    es: {
      file: 'es/404.html',
      code: 'es-CL',
      og: 'es_CL',
      h1: 'Página no encontrada',
      home: '/es/',
      contact: '/es/contacto/',
      switchTo: '/en/404/',
    },
    en: {
      file: 'en/404.html',
      code: 'en-US',
      og: 'en_US',
      h1: 'Page not found',
      home: '/en/',
      contact: '/en/contact/',
      switchTo: '/es/404/',
    },
  };
  const canonical404 = { root: `${SITE}/es/404/`, es: `${SITE}/es/404/`, en: `${SITE}/en/404/` };
  // Cloudflare solo reconoce archivos llamados exactamente 404.html (ADR-037): nada de carpetas.
  check(
    !existsSync(join(DIST, 'es/404')) && !existsSync(join(DIST, 'en/404')),
    'sin carpetas es/404 ni en/404 (las movió scripts/place-404.mjs)',
  );
  const packageJson = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'));
  check(
    /node scripts\/place-404\.mjs/.test(packageJson.scripts.build),
    'el script build ejecuta scripts/place-404.mjs',
  );
  const notFoundHtml = {};
  for (const [name, info] of Object.entries(NOT_FOUND)) {
    console.log(`  ${info.file}`);
    if (!existsSync(join(DIST, info.file))) {
      check(false, `existe dist/${info.file}`);
      continue;
    }
    const html = read(info.file);
    notFoundHtml[name] = html;
    const head = html.slice(html.indexOf('<head'), html.indexOf('</head>'));
    const metas = tags(head, 'meta');
    const links = tags(head, 'link');
    const meta = (key) => metas.find((m) => m.name === key || m.property === key)?.content;
    const title = decode(/<title>([^<]*)<\/title>/.exec(head)?.[1] ?? '');
    const description = meta('description') ?? '';
    const other = name === 'en' ? 'es' : 'en';
    check(html.includes(`<html lang="${info.code}"`), `<html lang="${info.code}">`);
    check(title.length > 0 && title.length <= 70, `title de hasta 70 caracteres (${title.length})`);
    check(
      description.length >= 50 && description.length <= 170,
      `description de 50 a 170 caracteres (${description.length})`,
    );
    check(meta('robots') === 'noindex, follow', 'robots = noindex, follow');
    check(
      links.find((l) => l.rel === 'canonical')?.href === canonical404[name],
      `canonical = ${canonical404[name]}`,
    );
    check(
      sameHreflang(links, { es: `${SITE}/es/404/`, en: `${SITE}/en/404/` }, { indexable: false }),
      'noindex: hreflang es-CL, en-US y x-default hacia /es/404/ y /en/404/, sin es ni en',
    );
    check(
      meta('og:url') === canonical404[name] && meta('og:locale') === info.og,
      'og:url y og:locale',
    );
    check(
      meta('og:title') === title && meta('og:description') === description,
      'og:title y og:description = title y description',
    );
    check((meta('og:image:alt') ?? '').length > 10, 'texto alternativo de la imagen OG');
    check(!head.includes('application/ld+json'), 'sin JSON-LD');
    const body = html.slice(html.indexOf('<body'));
    const count = (re) => (body.match(re) ?? []).length;
    check(count(/<main[\s>]/g) === 1 && count(/<h1[\s>]/g) === 1, 'un solo <main> y un solo <h1>');
    const mainHtml = body.slice(body.indexOf('<main'), body.indexOf('</main>'));
    check(
      new RegExp(`<h1[^>]*>${info.h1}</h1>`).test(mainHtml),
      `h1 = «${info.h1}» dentro del <main>`,
    );
    const buttons = tags(mainHtml, 'a').map((a) => a.href);
    check(same(buttons, [info.home, info.contact]), `botones → ${info.home} y ${info.contact}`);
    // AT-004: ninguna URL relativa, para que la 404 funcione a cualquier profundidad de ruta.
    const relative = [...html.matchAll(/\s(?:href|src)="([^"]*)"/g)]
      .map((m) => decode(m[1]))
      .filter((u) => u && !/^(\/|#|https?:|mailto:|data:)/.test(u));
    check(
      relative.length === 0,
      `todas las URL son absolutas (${relative.join(', ') || 'ninguna relativa'})`,
    );
    const stylesheets = tags(html, 'link').filter((l) => l.rel === 'stylesheet');
    check(
      stylesheets.every((l) => l.href.startsWith('/')) &&
        (/<style/.test(html) || stylesheets.length > 0),
      'estilos por ruta absoluta o en línea',
    );
    // AT-003: el logotipo es el mismo componente y su script anima.
    check(
      /data-typewriter=/.test(html),
      'el logotipo lleva su máquina de escribir (data-typewriter)',
    );
    check(
      tags(html, 'script').some((s) => /Logo\.astro_astro_type_script/.test(s.src ?? '')),
      'carga el script del logotipo',
    );
    const footer = /<footer class="footer"[\s\S]*<\/footer>/.exec(html)?.[0] ?? '';
    const privacyHref = `/${PRIVACY_ROUTES[name === 'en' ? 'en' : 'es']}/`;
    check(
      tags(footer, 'a').some((a) => a.href === privacyHref),
      `el pie enlaza a ${privacyHref}`,
    );
    check(
      tags(html, 'a').some(
        (a) =>
          a.hreflang === NOT_FOUND[other === 'es' ? 'es' : 'en'].code && a.href === info.switchTo,
      ),
      `el selector de idioma lleva a ${info.switchTo}`,
    );
  }
  // La 404 raíz y la de /es/ son la misma página; la de /en/ difiere solo en el idioma.
  check(
    notFoundHtml.root !== undefined &&
      notFoundHtml.es !== undefined &&
      notFoundHtml.root === notFoundHtml.es,
    '404 raíz = 404 de /es/ (misma página en español)',
  );
  const routesText404 = srcText('i18n/routes.ts');
  check(
    routesText404.indexOf('notFound:') > routesText404.indexOf('export const internalRoutes') &&
      routesText404.includes("notFound: { es: '/es/404/', en: '/en/404/' }"),
    'notFound está en `internalRoutes` (fuera del sitemap)',
  );
}

// --- Sin retícula (E210-I20, ADR-165): las bandas usan solo curvas de nivel ---
console.log('\nSin retícula en las bandas');
{
  const htmlFiles = readdirSync(DIST, { recursive: true, withFileTypes: true })
    .filter((f) => f.isFile() && f.name.endsWith('.html'))
    .map((f) => join(f.parentPath, f.name));
  const withGrid = htmlFiles.filter((file) =>
    /class="[^"]*\btexture-band(?![\w-])/.test(readFileSync(file, 'utf8')),
  );
  check(
    withGrid.length === 0,
    `ninguna página usa texture-band (${withGrid.map((f) => f.slice(DIST.length)).join(', ') || 'ninguna'})`,
  );
  const css = readdirSync(join(DIST, '_astro'))
    .filter((name) => name.endsWith('.css'))
    .map((name) => readFileSync(join(DIST, '_astro', name), 'utf8'))
    .join('');
  check(!/--grid-line|\.texture-band\{/.test(css), 'el CSS no define la retícula');
  const bands = [
    ['es/privacidad', 'privacy-header', ['eddy', 'whorl']],
    ['en/privacy', 'privacy-header', ['eddy', 'whorl']],
    ['es/servicios/asesoria-ia', 'service-credentials', ['basin']],
    ['en/services/ai-consulting', 'service-credentials', ['basin']],
    ['es/recursos/articulos/especs', 'levels-band', ['knoll']],
  ];
  for (const [route, band, expected] of bands) {
    const html = read(`${route}/index.html`);
    const start = html.search(new RegExp(`class="${band} texture-band-contour"`));
    const shapes =
      start < 0
        ? []
        : [
            ...html
              .slice(start, html.indexOf('</div>', html.indexOf('class="contour-lines', start)))
              .matchAll(/class="piece [a-z-]+ shape-([a-z]+)"/g),
          ].map((m) => m[1]);
    check(same(shapes, expected), `/${route}/: ${band} con curvas ${expected.join(' y ')}`);
  }
}

// --- Paridad entre idiomas ---
console.log('\nParidad es / en');
const { es, en } = pages;
if (es?.person && en?.person) {
  check(
    es.person['@id'] === en.person['@id'] && es.website['@id'] === en.website['@id'],
    '@id compartidos entre /es/ y /en/',
  );
  check(es.person.url === en.person.url, 'Person url igual en /es/ y /en/');
  check(es.website.url === en.website.url, 'WebSite url igual en /es/ y /en/');
  check(es.profile?.['@id'] !== en.profile?.['@id'], 'ProfilePage con @id distinto en /es/ y /en/');
  check(es.person.description !== en.person.description, 'Person description distinta por idioma');
  check(!same(es.person.jobTitle, en.person.jobTitle), 'jobTitle distinto por idioma');
  check(
    same(es.person.hasCredential, en.person.hasCredential),
    'hasCredential idéntico (nombres propios, ADR-025)',
  );
  check(
    same(es.person.sameAs, en.person.sameAs) && es.person.email === en.person.email,
    'sameAs y correo iguales',
  );
  check(
    es.person.knowsAbout.length === en.person.knowsAbout.length,
    'knowsAbout con el mismo largo',
  );
} else {
  check(false, 'falta Person en alguno de los idiomas');
}

// --- Presupuesto de peso (E170-I02, AT-032): imagen OG, imágenes y fuentes ---
console.log('\nPresupuesto de peso');
const OG_MAX_KB = 200;
const IMAGE_MAX_KB = 150;
const FONTS_MAX_KB = 120;
const kb = (path) => statSync(path).size / 1024;
for (const [lang, route] of [
  ['es', 'es'],
  ['en', 'en'],
]) {
  const ogPath = /property="og:image"\s+content="https:\/\/felipecuevas\.dev([^"]+)"/.exec(
    read(`${route}/index.html`),
  )?.[1];
  const ogKb = ogPath && existsSync(join(DIST, ogPath)) ? kb(join(DIST, ogPath)) : Infinity;
  check(
    ogKb <= OG_MAX_KB,
    `imagen OG de /${lang}/ de hasta ${OG_MAX_KB} KB (${ogKb.toFixed(1)} KB)`,
  );
}
const filesUnder = (dir, extensions) =>
  existsSync(join(DIST, dir))
    ? readdirSync(join(DIST, dir), { recursive: true })
        .map((name) => join(DIST, dir, name))
        .filter((file) => statSync(file).isFile() && extensions.test(file))
    : [];
const heaviest = filesUnder('_astro', /\.(png|jpe?g|webp|avif|gif|svg)$/i)
  .map((file) => ({ file, size: kb(file) }))
  .sort((a, b) => b.size - a.size)[0];
check(
  Boolean(heaviest) && heaviest.size <= IMAGE_MAX_KB,
  `ninguna imagen de _astro/ pasa de ${IMAGE_MAX_KB} KB (la mayor: ${heaviest?.size.toFixed(1)} KB)`,
);
const fontsKb = filesUnder('_astro/fonts', /\.woff2?$/i).reduce((sum, file) => sum + kb(file), 0);
check(
  fontsKb > 0 && fontsKb <= FONTS_MAX_KB,
  `fuentes de hasta ${FONTS_MAX_KB} KB en total (${fontsKb.toFixed(1)} KB)`,
);

// --- Sitemap, robots.txt y canónicas (E180-I02, ADR-094) ---
// El sitemap debe listar exactamente las páginas indexables del `dist/` (las que no llevan `noindex`),
// sin la raíz `/` (E180-I03), con las alternativas de ADR-155 recíprocas que coincidan con los
// `hreflang` de cada página y con la canónica propia.
console.log('\nSitemap, robots.txt y canónicas');
{
  const SM_DIST = DIST.replace(/\\/g, '/');
  const smWalk = (dir) =>
    readdirSync(dir, { withFileTypes: true }).flatMap((entry) =>
      entry.isDirectory()
        ? smWalk(join(dir, entry.name))
        : entry.name.endsWith('.html')
          ? [join(dir, entry.name)]
          : [],
    );
  const pages = new Map();
  for (const file of smWalk(DIST)) {
    const rel = file.replace(/\\/g, '/').slice(SM_DIST.length);
    const path = `/${rel.replace(/index\.html$/, '')}`;
    const head = readFileSync(file, 'utf8').split('</head>')[0];
    const links = tags(head, 'link');
    pages.set(path, {
      rel,
      noindex: /<meta name="robots" content="noindex/.test(head),
      canonical: links.find((l) => l.rel === 'canonical')?.href,
      alternates: links.filter((l) => l.rel === 'alternate'),
    });
  }
  // `/` (raíz con meta refresh) y los `404.html` físicos no son páginas indexables (E180-I03, ADR-088).
  const indexable = [...pages.entries()].filter(
    ([path, page]) => path !== '/' && !page.noindex && page.rel !== '404.html',
  );

  // @astrojs/sitemap (ADR-095) genera sitemap-index.xml, que enumera los sitemap-N.xml.
  check(existsSync(join(DIST, 'sitemap-index.xml')), 'dist/sitemap-index.xml existe');
  const sitemapIndex = existsSync(join(DIST, 'sitemap-index.xml')) ? read('sitemap-index.xml') : '';
  const sitemapFiles = [...sitemapIndex.matchAll(/<sitemap>\s*<loc>([^<]*)<\/loc>/g)].map((m) =>
    m[1].startsWith(`${SITE}/`) ? m[1].slice(SITE.length + 1) : m[1],
  );
  check(
    sitemapFiles.length > 0 && sitemapFiles.every((f) => /^sitemap-\d+\.xml$/.test(f)),
    `el índice enumera sus sitemaps con URL absoluta de ${SITE} (${sitemapFiles.join(', ')})`,
  );
  check(
    sitemapFiles.every((f) => existsSync(join(DIST, f))),
    'cada sitemap del índice existe en dist/',
  );
  check(
    !existsSync(join(DIST, 'sitemap.xml')),
    'ya no hay dist/sitemap.xml (endpoint propio retirado, ADR-095)',
  );
  const sitemaps = sitemapFiles.filter((f) => existsSync(join(DIST, f))).map((f) => read(f));
  const sitemap = sitemaps.join('\n');
  check(
    sitemaps.length > 0 &&
      sitemaps.every(
        (xml) =>
          xml.includes('xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"') &&
          xml.includes('xmlns:xhtml="http://www.w3.org/1999/xhtml"'),
      ),
    'cada sitemap con los espacios de nombres sitemap y xhtml',
  );
  const entries = [...sitemap.matchAll(/<url>([\s\S]*?)<\/url>/g)].map((m) => ({
    loc: /<loc>([^<]*)<\/loc>/.exec(m[1])?.[1],
    alternates: [...m[1].matchAll(/<xhtml:link\b([^>]*)\/>/g)].map((a) => attrs(a[0])),
  }));
  const locs = entries.map((e) => e.loc);
  check(
    entries.length === 34,
    `el sitemap lista 34 URL (11 páginas, 3 de servicio, 1 ruta de aprendizaje y 2 artículos × 2 idiomas, ADR-122, ADR-130, ADR-136 y ADR-159); hay ${entries.length}`,
  );
  check(new Set(locs).size === locs.length, 'sin URL repetidas en el sitemap');
  check(
    locs.every((loc) => loc?.startsWith(`${SITE}/`) && loc.endsWith('/') && !loc.includes('.html')),
    'toda URL del sitemap es absoluta, con barra final y sin .html (ADR-047)',
  );
  check(!locs.includes(`${SITE}/`), 'el sitemap no lista la raíz / (E180-I03)');
  check(
    !/<lastmod>|<changefreq>|<priority>/.test(sitemap),
    'sitemap sin lastmod, changefreq ni priority (opcionales y sin fecha real, ADR-094)',
  );
  // ADR-098 y ADR-155: cada URL lleva las cinco alternativas (32 × 5 = 160 enlaces).
  const totalLinks = entries.reduce((sum, e) => sum + e.alternates.length, 0);
  check(
    totalLinks === entries.length * HREFLANG.length,
    `el sitemap tiene ${HREFLANG.length} alternativas por URL: ${totalLinks} enlaces en ${entries.length} URL`,
  );
  check(
    same([...locs].sort(), indexable.map(([path]) => `${SITE}${path}`).sort()),
    `el sitemap lista exactamente las ${indexable.length} páginas del dist sin noindex (sin 404, agradecimiento ni muestra)`,
  );
  for (const [path, page] of pages) {
    if (page.noindex || path === '/') {
      check(!locs.includes(`${SITE}${path}`), `${path} (noindex o raíz) fuera del sitemap`);
    }
  }
  for (const entry of entries) {
    const path = entry.loc?.slice(SITE.length);
    const page = pages.get(path);
    check(Boolean(page), `${path}: la URL del sitemap existe en dist/`);
    if (!page) continue;
    check(page.canonical === entry.loc, `${path}: canonical = URL del sitemap`);
    const pairs = (list) => list.map((a) => `${a.hreflang}=${a.href}`).sort();
    const hreflangs = entry.alternates.map((a) => a.hreflang).sort();
    const hrefOf = (code) => entry.alternates.find((a) => a.hreflang === code)?.href;
    check(
      sameHreflang(entry.alternates, { es: hrefOf('es-CL'), en: hrefOf('en-US') }),
      `${path}: alternativas es-CL, es, en-US, en y x-default (${hreflangs.join(', ')})`,
    );
    // ADR-019, ADR-098: x-default apunta a la versión /es/ de la misma página (la misma URL que es-CL).
    const esAlt = entry.alternates.find((a) => a.hreflang === 'es-CL')?.href;
    const defaultAlt = entry.alternates.find((a) => a.hreflang === 'x-default')?.href;
    check(
      Boolean(defaultAlt) && defaultAlt === esAlt && defaultAlt.startsWith(`${SITE}/es/`),
      `${path}: x-default apunta a la versión /es/ (${defaultAlt?.slice(SITE.length)})`,
    );
    check(
      entry.alternates.some((a) => a.href === entry.loc),
      `${path}: la alternativa incluye la propia URL`,
    );
    check(
      same(pairs(entry.alternates), pairs(page.alternates)),
      `${path}: alternativas del sitemap = hreflang de la página`,
    );
    // Reciprocidad: la entrada de cada alternativa lista el mismo conjunto.
    for (const alt of entry.alternates) {
      const other = entries.find((e) => e.loc === alt.href);
      check(
        Boolean(other) && same(pairs(other.alternates), pairs(entry.alternates)),
        `${path}: ${alt.hreflang} (${alt.href.slice(SITE.length)}) es recíproca`,
      );
    }
  }

  check(existsSync(join(DIST, 'robots.txt')), 'dist/robots.txt existe');
  const robots = existsSync(join(DIST, 'robots.txt')) ? read('robots.txt') : '';
  const robotsLines = robots
    .split(/\r?\n/)
    .map((line) => line.replace(/#.*/, '').trim())
    .filter(Boolean);
  check(robotsLines.includes('User-agent: *'), 'robots.txt: User-agent: *');
  check(robotsLines.includes('Allow: /'), 'robots.txt: Allow: /');
  check(
    robotsLines.includes(`Sitemap: ${SITE}/sitemap-index.xml`),
    'robots.txt apunta al sitemap con URL absoluta',
  );
  // AT-103: bloquear con Disallow una página `noindex` impide que se lea su directiva.
  const disallows = robotsLines.filter(
    (line) => /^disallow:/i.test(line) && !/^disallow:\s*$/i.test(line),
  );
  check(
    disallows.length === 0,
    `robots.txt sin Disallow: las páginas noindex deben poder rastrearse (AT-103; hay ${disallows.length})`,
  );
  const nonIndexable = [...pages.entries()].filter(([, page]) => page.noindex).length;
  check(
    nonIndexable > 0,
    `hay páginas noindex en el dist (${nonIndexable}) para las que aplica AT-103`,
  );
}

// --- Cifras del Resumen de Inicio (E210-I06, ADR-134): valor final en el HTML y copia visual ---
{
  console.log('\nCifras del Resumen de Inicio (ADR-134)');
  const FIGURES = {
    es: ['+10', '+3', '+150', '+10', '+3.500'],
    en: ['+10', '+3', '+150', '+10', '+3,500'],
  };
  const DATA_VALUES = ['10', '3', '150', '10', '3500'];
  for (const [lang, expected] of Object.entries(FIGURES)) {
    const html = read(`${lang}/index.html`);
    const dl = /<dl\b[^>]*\sdata-stats\b[^>]*>([\s\S]*?)<\/dl>/.exec(html)?.[1] ?? '';
    const figures = [...dl.matchAll(/<dd\b[^>]*>([\s\S]*?)<span class="context"/g)].map(
      (m) => m[1],
    );
    const pick = (pattern) => figures.map((figure) => pattern.exec(figure)?.[1] ?? '');
    const real = pick(/<span class="sr-only"[^>]*>([^<]*)<\/span>/);
    check(
      same(real, expected),
      `${lang}: valor real ${expected.join(' / ')} en sr-only (${real.join(' / ')})`,
    );
    // La copia que anima el script es la que va dentro del `span` con aria-hidden.
    const copies = pick(
      /<\/span><span aria-hidden="true"[^>]*>((?:<span class="sign"[^>]*>\+<\/span>)?<span class="count" [\s\S]*)<\/span>\s*<\/span>/,
    );
    const hidden = copies.filter(Boolean).length;
    check(hidden === 5, `${lang}: las 5 copias visuales llevan aria-hidden="true" (${hidden})`);
    for (const layer of ['count-measure', 'count-text']) {
      const shown = figures.map(
        (figure) =>
          (/<span class="sign"[^>]*>\+<\/span>/.test(figure) ? '+' : '') +
          (new RegExp(`<span class="${layer}"[^>]*>([^<]*)</span>`).exec(figure)?.[1] ?? ''),
      );
      check(
        same(shown, expected),
        `${lang}: copia visual (${layer}) ${expected.join(' / ')} (${shown.join(' / ')})`,
      );
    }
    const values = pick(/\sdata-value="([^"]*)"/);
    check(
      same(values, DATA_VALUES),
      `${lang}: data-value ${DATA_VALUES.join(' / ')} (${values.join(' / ')})`,
    );
  }
}

// --- Sin Calendly (E240-I07, ADR-143): ninguna página ni archivo publicado lo nombra ---
{
  console.log('\nSin Calendly (ADR-143)');
  const named = readdirSync(DIST, { recursive: true }).filter(
    (file) => /\.(html|js|css|xml|txt|json)$/.test(file) && /calendly/i.test(read(file)),
  );
  check(named.length === 0, `ningún archivo de dist/ nombra a Calendly (${named.length})`);
}

// --- Cabeceras de seguridad (E170-I03, ADR-092): hashes de la CSP frente a los scripts en línea ---
// `public/_headers` lo pega Felipe (ADR-033). Mientras no exista, el control informa «pendiente»
// y no falla. `HEADERS_FILE` permite revisar otro archivo (por ejemplo, el bloque de la bitácora).
console.log('\nCabeceras de seguridad (CSP)');
const headersPath =
  process.env.HEADERS_FILE ?? fileURLToPath(new URL('../public/_headers', import.meta.url));
if (!existsSync(headersPath)) {
  console.log('  · pendiente: no existe public/_headers (lo pega Felipe, ADR-033); sin controles');
} else {
  const headersText = readFileSync(headersPath, 'utf8');
  const csp = /^\s*Content-Security-Policy:\s*(.+)$/m.exec(headersText)?.[1] ?? '';
  const scriptSrc = /(?:^|;)\s*script-src\s+([^;]*)/.exec(csp)?.[1] ?? '';
  check(!/calendly/i.test(csp), 'la CSP no autoriza a Calendly (ADR-143)');
  const declared = new Set([...scriptSrc.matchAll(/'sha256-([A-Za-z0-9+/=]+)'/g)].map((m) => m[1]));
  // Scripts en línea que el navegador ejecuta: sin `src` y que no sean datos (JSON-LD).
  const inline = new Map();
  const walk = (dir) =>
    readdirSync(dir, { withFileTypes: true }).flatMap((entry) =>
      entry.isDirectory()
        ? walk(join(dir, entry.name))
        : entry.name.endsWith('.html')
          ? [join(dir, entry.name)]
          : [],
    );
  for (const file of walk(DIST)) {
    for (const m of readFileSync(file, 'utf8').matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/g)) {
      if (/\ssrc=/.test(m[1]) || /type="application\/ld\+json"/.test(m[1])) continue;
      const hash = createHash('sha256').update(m[2], 'utf8').digest('base64');
      inline.set(hash, (inline.get(hash) ?? 0) + 1);
    }
  }
  const missing = [...inline.keys()].filter((hash) => !declared.has(hash));
  const extra = [...declared].filter((hash) => !inline.has(hash));
  check(
    csp.length > 0 && scriptSrc.length > 0,
    'public/_headers define Content-Security-Policy con script-src',
  );
  check(
    !/'unsafe-inline'|'unsafe-eval'/.test(scriptSrc),
    "script-src sin 'unsafe-inline' ni 'unsafe-eval'",
  );
  check(
    missing.length === 0,
    `todo script en línea del dist tiene su hash en la CSP (${inline.size} scripts; faltan ${missing.length})`,
  );
  check(
    extra.length === 0,
    `ningún hash de la CSP sobra (${declared.size} declarados; sobran ${extra.length})`,
  );
  if (missing.length > 0 || extra.length > 0) {
    console.log('  hashes esperados para script-src:');
    console.log(
      `  ${[...inline.keys()]
        .sort()
        .map((hash) => `'sha256-${hash}'`)
        .join(' ')}`,
    );
  }
}

// --- Páginas de servicio (E230-I02, ADR-136 y ADR-137): datos, casos, JSON-LD y agenda ---
{
  // Cantidad de servicios aprobada por categoría (catálogo de E230).
  const EXPECTED_SERVICES = { desarrollo: 5, ia: 4, capacitacion: 5 };
  // Cursos para empresas con ficha (ADR-152), casos externos y bajadas con la cifra de docencia.
  const EXPECTED_COURSES = { capacitacion: [10, 11] };
  const EXPECTED_EXTERNAL = { capacitacion: { 14: 'https://www.linkedin.com/in/ffelipecuevasc/' } };
  const WITH_TEACHING_YEARS = ['capacitacion'];
  const REMOTE_MODE = { es: 'Remota y en vivo', en: 'Remote and live' };
  const ON_SITE = /presencial|in[- ]person|on[- ]site|face[- ]to[- ]face/i;
  const ALLIANCE = /alianza|aliad[oa]|partner|en colaboración con Anthropic/i;
  // Bloque «Credenciales» (ADR-151): categoría de certificaciones que muestra cada página.
  const EXPECTED_CREDENTIALS = { ia: 'ai' };
  // Idiomas y hora de trabajo (ADR-161): en las preguntas de servicio y en la ficha de Contacto.
  const WORKING_TERMS = {
    es: ['en español o en inglés', 'hora de Chile'],
    en: ['in Spanish or English', 'Chile time'],
  };
  const CONTACT_LANGUAGES = {
    es: 'Español e inglés · hora de Chile',
    en: 'Spanish and English · Chile time',
  };
  const json = (path) =>
    JSON.parse(readFileSync(fileURLToPath(new URL(`../src/${path}`, import.meta.url)), 'utf8'));
  const routesSource = readFileSync(
    fileURLToPath(new URL('../src/i18n/routes.ts', import.meta.url)),
    'utf8',
  );
  const routeOf = (key) => {
    const found = new RegExp(`\\b${key}:\\s*\\{\\s*es:\\s*'([^']+)',\\s*en:\\s*'([^']+)'`).exec(
      routesSource,
    );
    return found ? { es: found[1], en: found[2] } : {};
  };
  const shared = json('content/services/shared.json');
  const seoEntries = readdirSync(fileURLToPath(new URL('../src/content/pages/', import.meta.url)))
    .filter((name) => name.endsWith('.json'))
    .map((name) => json(`content/pages/${name}`));
  const text = (html) =>
    decode(html.replace(/<span class="sr-only"[^>]*>[\s\S]*?<\/span>/g, ''))
      .replace(/<[^>]*>/g, ' ')
      .replace(/&#x27;/g, "'")
      .replace(/\s+/g, ' ')
      .trim();
  const all = (source, pattern) => [...source.matchAll(pattern)].map((m) => m[1]);
  /** Contenido de la primera etiqueta `tag` cuya clase incluye `name`. */
  const byClass = (source, tag, name) =>
    all(
      source,
      new RegExp(`<${tag}\\b[^>]*class="[^"]*\\b${name}\\b[^"]*"[^>]*>([\\s\\S]*?)</${tag}>`, 'g'),
    );
  const fileOf = (path) => `${path.slice(1)}index.html`;
  const scriptsOf = (html) =>
    [...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/g)]
      .filter((m) => !/application\/ld\+json/.test(m[1]))
      .map((m) => attrs(`<script ${m[1]}>`).src ?? m[2]);

  // Agenda (ADR-142): lo que comparten las páginas de servicio y Contacto (ADR-143).
  const checkAgendaForm = (agendaSection, { lang, category, name }) => {
    const openTag = (name) =>
      new RegExp(`<[a-z]+\\b[^>]*\\b${name}\\b[^>]*>`).exec(agendaSection)?.[0] ?? '';
    check(
      attrs(openTag('data-agenda'))['data-category'] === category,
      '#agenda declara su categoría',
    );

    check(
      attrs(openTag('data-agenda-form')).method === 'dialog',
      'el formulario no se envía sin JavaScript',
    );
    check(
      /\sdata-js-only\b/.test(openTag('data-agenda-app')),
      'la agenda se oculta sin JavaScript',
    );
    const controls = all(agendaSection, /(<(?:input|textarea)\b[^>]*>)/g);
    const control = (id) => controls.find((tag) => attrs(tag).id === id) ?? '';
    const fields = {
      nombre: 'agenda-name',
      telefono: 'agenda-phone',
      correo: 'agenda-email',
      empresa: 'agenda-company',
      asunto: 'agenda-subject',
      nota: 'agenda-note',
    };
    const wrong = Object.entries(fields).filter(([name, id]) => {
      const tag = control(id);
      return !(
        attrs(tag).name === name &&
        attrs(tag).maxlength === String(BOOKING_LIMITS[name]) &&
        /\srequired\b/.test(tag) === (name !== 'nota') &&
        agendaSection.includes(`<label for="${id}"`)
      );
    });
    check(
      wrong.length === 0,
      `campos con etiqueta, maxlength del servidor y obligatoriedad (${wrong.map(([name]) => name).join(', ') || 'todos'})`,
    );
    const fixedTag = control('agenda-category');
    check(
      /\sreadonly\b/.test(fixedTag) && attrs(fixedTag).value === name,
      'categoría visible y fija',
    );
    const consent = control('agenda-consent');
    check(
      attrs(consent).type === 'checkbox' && /\srequired\b/.test(consent),
      'casilla de la política obligatoria',
    );
    check(
      controls.some(
        (tag) =>
          attrs(tag).name === 'versionPolitica' && attrs(tag).value === PRIVACY_POLICY_VERSION,
      ),
      `versión de la política = constante (${PRIVACY_POLICY_VERSION})`,
    );
    const policy = tags(agendaSection, 'a').find(
      (a) => a.href === `${routeOf('privacy')[lang]}#agenda`,
    );
    check(policy?.target === '_blank', 'la política se abre en pestaña nueva, en su sección');
    check(
      attrs(openTag('data-turnstile'))['data-script']?.startsWith(
        'https://challenges.cloudflare.com/',
      ) === true,
      'Turnstile declarado para cargarse desde la interfaz',
    );
  };
  const checkAgendaScript = (script) => {
    if (!script?.startsWith('/_astro/')) return;
    const code = read(script.slice(1));
    check(/action:\s*["'`]agenda["'`]/.test(code), 'Turnstile con la acción «agenda»');
    check(
      !/localStorage|sessionStorage|document\.cookie|indexedDB/.test(code),
      'la agenda no guarda nada en el navegador',
    );
  };
  for (const [category, expected] of Object.entries(EXPECTED_SERVICES)) {
    const data = json(`content/services/${category}.json`);
    const paths = routeOf(data.route);
    const seo = seoEntries.find((entry) => entry.route === data.route);
    const shape = {};
    check(data.services.length === expected, `${category}: ${expected} servicios en los datos`);
    check(Boolean(seo), `${category}: entrada de SEO en content/pages/`);
    for (const [lang, info] of Object.entries(LANGS)) {
      const path = paths[lang];
      console.log(`\n${path} (${info.code})`);
      if (!path || !existsSync(join(DIST, fileOf(path)))) {
        check(false, `existe la página de ${category} en ${lang}`);
        continue;
      }
      const html = read(fileOf(path));
      const head = html.slice(html.indexOf('<head'), html.indexOf('</head>'));
      const main = html.slice(html.indexOf('<main'), html.indexOf('</main>'));
      const links = tags(head, 'link');
      const metas = tags(head, 'meta');
      const meta = (key) => metas.find((m) => m.name === key || m.property === key)?.content;

      check(html.includes(`<html lang="${info.code}"`), `<html lang="${info.code}">`);
      check(links.find((l) => l.rel === 'canonical')?.href === SITE + path, 'canonical propio');
      check(sameHreflang(links, { es: SITE + paths.es, en: SITE + paths.en }), HREFLANG_MESSAGE);
      check(
        decode(/<title>([^<]*)<\/title>/.exec(head)?.[1] ?? '') === seo?.title[lang],
        'title de los datos',
      );
      check(meta('description') === seo?.description[lang], 'description de los datos');
      check(
        Boolean(meta('og:image')) && Boolean(meta('og:image:alt')),
        'imagen Open Graph con texto alternativo',
      );

      const headings = all(main, /<h([1-6])\b/g).map(Number);
      check(headings.filter((level) => level === 1).length === 1, 'un solo <h1>');
      check(
        headings[0] === 1 && headings.every((level, i) => i === 0 || level <= headings[i - 1] + 1),
        `encabezados sin saltos (${headings.join(' ')})`,
      );
      check(
        text(/<h1\b[^>]*>([\s\S]*?)<\/h1>/.exec(main)?.[1] ?? '') ===
          `${data.header.titleLead[lang]} ${data.header.titleAccent[lang]}`,
        'h1 en dos partes, igual a los datos',
      );

      // Bajada: la cifra de docencia sale de stats.json (ADR-053), no se escribe a mano.
      const teaching = json('content/home/stats.json').items.find(
        (item) => item.id === 'teaching-years',
      );
      check(
        text(byClass(main, 'p', 'lead')[0] ?? '') ===
          data.header.lead[lang].replaceAll('{teachingYears}', String(teaching?.value)),
        'bajada igual a los datos, con la cifra de stats.json',
      );
      if (WITH_TEACHING_YEARS.includes(category)) {
        const raw = data.header.lead[lang];
        check(
          raw.includes('{teachingYears}') && !/\d/.test(raw.replace('{teachingYears}', '')),
          'la bajada usa {teachingYears} y no trae cifras escritas a mano',
        );
      }

      const stripes = [
        ...main.matchAll(/<section\b([^>]*data-service="\d+"[^>]*)>([\s\S]*?)<\/section>/g),
      ].map((m) => ({ id: attrs(`<section ${m[1]}>`).id, html: m[2] }));
      check(
        stripes.length === expected &&
          same(
            stripes.map((s) => s.id),
            data.services.map((s) => `s${s.number}`),
          ),
        `${expected} franjas de servicio en orden (${stripes.map((s) => s.id).join(', ')})`,
      );
      const visible = {};
      data.services.forEach((service, index) => {
        const stripe = stripes[index]?.html ?? '';
        const where = `s${service.number}`;
        visible[where] = text(byClass(stripe, 'p', 'description')[0] ?? '');
        check(
          text(/<h2\b[^>]*>([\s\S]*?)<\/h2>/.exec(stripe)?.[1] ?? '') === service.name[lang],
          `${where}: h2`,
        );
        check(
          visible[where] === service.description[lang],
          `${where}: muestra la descripción de los datos`,
        );
        check(
          text(byClass(stripe, 'p', 'audience')[0] ?? '') === service.audience[lang],
          `${where}: «para quién es»`,
        );
        const items = (name) =>
          all(byClass(stripe, 'ul', name)[0] ?? '', /<li\b[^>]*>([\s\S]*?)<\/li>/g).map(text);
        check(
          same(
            items('includes'),
            service.includes.map((i) => i[lang]),
          ),
          `${where}: lo que incluye`,
        );
        check(
          same(
            items('technologies'),
            service.technologies.map((i) => i[lang]),
          ),
          `${where}: tecnologías`,
        );
        const anchors = [
          ...(byClass(stripe, 'ul', 'cases')[0] ?? '').matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/g),
        ];
        const cases = anchors.map((m) => ({
          ...attrs(`<a ${m[1]}>`),
          html: m[2],
          text: text(m[2]),
        }));
        check(cases.length >= 1 && cases.length <= 3, `${where}: de 1 a 3 casos (${cases.length})`);
        check(
          same(
            cases.map((c) => [c.text, c.href]),
            service.cases.map((c) => [c.text[lang], c.href[lang]]),
          ),
          `${where}: casos con el texto y el destino de los datos`,
        );
        // Ficha del curso (ADR-152): solo en los cursos para empresas, completa y remota.
        const sheets = byClass(stripe, 'dl', 'course');
        const hasCourse = (EXPECTED_COURSES[category] ?? []).includes(service.number);
        check(
          sheets.length === (hasCourse ? 1 : 0) && Boolean(service.course) === hasCourse,
          `${where}: ${hasCourse ? 'con' : 'sin'} ficha de curso`,
        );
        if (hasCourse && service.course) {
          const fields = ['mode', 'duration', 'syllabus'];
          check(
            same(
              all(sheets[0] ?? '', /<dt\b[^>]*>([\s\S]*?)<\/dt>/g).map(text),
              fields.map((field) => shared.course[field][lang]),
            ) &&
              same(
                all(sheets[0] ?? '', /<dd\b[^>]*>([\s\S]*?)<\/dd>/g).map(text),
                fields.map((field) => service.course[field][lang]),
              ),
            `${where}: modalidad, duración y temario de los datos`,
          );
          check(
            service.course.mode[lang] === REMOTE_MODE[lang],
            `${where}: modalidad solo remota y en vivo`,
          );
          const at = stripe.search(/<dl\b/);
          check(
            at > stripe.search(/<ul\b[^>]*\bincludes\b/) &&
              at < stripe.search(/<ul\b[^>]*\btechnologies\b/),
            `${where}: la ficha va entre lo que incluye y las tecnologías`,
          );
        }
        const external = EXPECTED_EXTERNAL[category]?.[service.number];
        if (external) {
          check(
            cases.length === 1 && cases[0].href === external,
            `${where}: enlace externo a ${external}`,
          );
        }
        for (const item of cases) {
          if (item.href?.startsWith('https://')) {
            check(
              item.target === '_blank' &&
                /noopener/.test(item.rel ?? '') &&
                /class="sr-only"/.test(item.html),
              `${where}: caso externo en pestaña nueva y con aviso`,
            );
            continue;
          }
          const [target, hash] = (item.href ?? '').split('#');
          const exists = Boolean(target) && existsSync(join(DIST, fileOf(target)));
          check(
            exists && (!hash || read(fileOf(target)).includes(`id="${hash}"`)),
            `${where}: el destino ${item.href} existe, con su ancla`,
          );
        }
      });

      const index = /<nav\b[^>]*data-service-index[^>]*>([\s\S]*?)<\/nav>/.exec(main)?.[1] ?? '';
      check(
        same(
          tags(index, 'a').map((a) => a.href),
          data.services.map((s) => `#s${s.number}`),
        ),
        'el índice enlaza a cada franja',
      );
      check(
        all(main, /<details\b([^>]*)>/g).length === data.faq.length,
        `${data.faq.length} preguntas en <details>`,
      );
      // ADR-161: una misma respuesta dice en qué idiomas se trabaja y en qué hora.
      check(
        all(main, /<details\b[^>]*>([\s\S]*?)<\/details>/g).some((answer) =>
          WORKING_TERMS[lang].every((term) =>
            text(answer).toLowerCase().includes(term.toLowerCase()),
          ),
        ),
        `una pregunta frecuente dice «${WORKING_TERMS[lang].join('» y «')}»`,
      );
      const steps = all(main, /<ol\b[^>]*>([\s\S]*?)<\/ol>/g).at(-1) ?? '';
      check(
        all(steps, /<h3\b[^>]*>([\s\S]*?)<\/h3>/g).length === data.steps.length,
        `${data.steps.length} pasos`,
      );

      // Credenciales (ADR-151): solo donde corresponde, con las certificaciones de su categoría.
      const wanted = EXPECTED_CREDENTIALS[category];
      const blocksFound = [
        ...main.matchAll(/<section\b([^>]*data-service-credentials[^>]*)>([\s\S]*?)<\/section>/g),
      ];
      if (!wanted) {
        check(blocksFound.length === 0 && !data.credentials, 'sin bloque «Credenciales»');
      } else {
        const block = blocksFound[0]?.[2] ?? '';
        const own = certifications
          .filter((c) => c.category === wanted)
          .sort((a, b) => a.position - b.position);
        check(
          blocksFound.length === 1 && data.credentials?.category === wanted,
          `un bloque «Credenciales» de la categoría ${wanted}`,
        );
        const at = main.indexOf('data-service-credentials');
        check(
          at > main.lastIndexOf('data-service=') && at < main.indexOf('id="service-steps-title"'),
          '«Credenciales» va después de las franjas y antes de «Cómo trabajo»',
        );
        check(/\btexture-band\b/.test(blocksFound[0]?.[1] ?? ''), '«Credenciales» con fondo band');
        check(
          Boolean(data.credentials) &&
            block.includes(data.credentials.kicker[lang]) &&
            text(/<h2\b[^>]*>([\s\S]*?)<\/h2>/.exec(block)?.[1] ?? '') ===
              data.credentials.title[lang],
          '«Credenciales»: rótulo y h2 de los datos',
        );
        const items = all(block, /<li\b[^>]*data-cert[\s>]([\s\S]*?)<\/li>/g);
        check(
          same(
            items.map((item) => text(/<h3\b[^>]*>([\s\S]*?)<\/h3>/.exec(item)?.[1] ?? '')),
            own.map((c) => c.name),
          ),
          `${own.length} credenciales «${wanted}» de certifications.ts, en orden y con h3`,
        );
        const verify = json('content/education/page.json').certifications.verify[lang];
        const newTab = json('content/education/page.json').certifications.newTab[lang];
        own.forEach((certification, i) => {
          const item = items[i] ?? '';
          const found = [...item.matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/g)];
          const link = attrs(`<a ${found[0]?.[1] ?? ''}>`);
          // Nombre accesible: el contenido del enlace (el ícono es aria-hidden y no tiene texto).
          const label = decode(
            (found[0]?.[2] ?? '').replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' '),
          ).trim();
          check(
            found.length === 1 &&
              link.href?.replace(/&amp;/g, '&') === certification.url &&
              link.target === '_blank' &&
              /noopener/.test(link.rel ?? ''),
            `${certification.id}: un enlace a su URL de verificación, en pestaña nueva`,
          );
          check(
            !('aria-label' in link) && label === `${verify} ${certification.name} ${newTab}`,
            `${certification.id}: el nombre accesible del enlace incluye la certificación («${label}»)`,
          );
          check(
            /<img[^>]*loading="lazy"/.test(item) &&
              /<img[^>]*width="\d+"[^>]*height="\d+"/.test(item),
            `${certification.id}: insignia con carga diferida, width y height`,
          );
        });
      }

      // Agenda (E240-I05, ADR-142): tarjeta, formulario y respaldo sin JavaScript.
      const contact = routeOf('contact')[lang];
      const agendaSection =
        /<section\b[^>]*id="agenda"[^>]*>[\s\S]*?<\/section>/.exec(main)?.[0] ?? '';
      const card = main.slice(
        main.indexOf('data-booking-card'),
        main.indexOf('data-service-index'),
      );
      check(
        tags(card, 'a').some((a) => a.href === '#agenda'),
        'el botón de la tarjeta lleva a #agenda',
      );
      check(
        ['data-card-nav', 'data-card-date', 'data-card-slots'].every((name) =>
          new RegExp(`\\b${name}\\b[^>]*\\shidden\\b`).test(card),
        ) && all(card, /<p\b[^>]*data-card-static[^>]*>([\s\S]*?)<\/p>/g).length === 2,
        'tarjeta en estado estático en el HTML, con lo de la disponibilidad oculto',
      );
      checkAgendaForm(agendaSection, { lang, category, name: data.name[lang] });
      check(
        /<noscript>[\s\S]*?<\/noscript>/.test(agendaSection) &&
          tags(agendaSection, 'a').some((a) => a.href === contact) &&
          tags(agendaSection, 'a').some((a) => a.href === `mailto:contacto@felipecuevas.dev`),
        'sin JavaScript: aviso, Contacto y correo',
      );
      const outside = main
        .replace(agendaSection, '')
        .replace(/<div\b[^>]*data-card-nav[^>]*>[\s\S]*?<\/div>/, '');
      check(
        !/<button|<input|<select|<dialog|<textarea/.test(outside),
        'sin otros controles que dependan de JavaScript',
      );

      const base = scriptsOf(read(fileOf(routeOf('privacy')[lang])));
      const own = scriptsOf(html).filter((script) => !base.includes(script));
      check(
        own.length === 1 && own[0].startsWith('/_astro/Agenda.'),
        `un solo script propio y externo (${own.length})`,
      );
      check(
        scriptsOf(html).every((script) => !/^(https?:)?\/\//.test(script)),
        'sin scripts de terceros en el HTML',
      );
      if (own.length === 1) checkAgendaScript(own[0]);

      // Marca (ADR-136): Claude como herramienta, sin alianza; Anthropic solo como emisor de
      // las credenciales. Cursos y mentoría solo remotos (E230-I04). Sin Course (ADR-136).
      check(!ALLIANCE.test(text(main)), 'sin frases que sugieran alianza');
      if (!wanted) check(!/Anthropic/i.test(main), 'el contenido no nombra a Anthropic');
      if (category === 'capacitacion') {
        const offer = [text(main), meta('description'), ...all(head, /<title>([^<]*)</g)].join(' ');
        check(!ON_SITE.test(offer), 'no ofrece modalidad presencial');
      }
      check(!/"@type":\s*"Course(Instance)?"/.test(html), 'sin Course en el JSON-LD');

      // JSON-LD: un Service por servicio, igual a lo visible.
      const blocks = all(head, /<script type="application\/ld\+json">([\s\S]*?)<\/script>/g);
      let graph = [];
      try {
        graph = blocks
          .flatMap((b) => JSON.parse(b)['@graph'] ?? [])
          .filter((n) => n['@type'] === 'Service');
      } catch (error) {
        check(false, `JSON-LD con sintaxis válida: ${error.message}`);
      }
      check(graph.length === expected, `${expected} Service en el JSON-LD (${graph.length})`);
      data.services.forEach((service, i) => {
        const node = graph[i] ?? {};
        const where = `s${service.number}`;
        check(
          node.name === service.name[lang] && node.url === `${SITE}${path}#${where}`,
          `${where}: Service name y url`,
        );
        check(
          node.description === visible[where],
          `${where}: description del Service = la visible`,
        );
      });
      check(
        graph.every(
          (n) =>
            n.provider?.['@id'] === `${SITE}/#felipe-cuevas` &&
            n.provider?.url === `${SITE}/es/` &&
            n.serviceType === data.name[lang] &&
            same(
              n.areaServed?.map((a) => a.name),
              [...shared.areaServed.countries.map((c) => c[lang]), shared.areaServed.region[lang]],
            ) &&
            same(n.availableChannel?.availableLanguage, ['es-CL', 'en-US']) &&
            !('offers' in n),
        ),
        'Service con provider, serviceType, areaServed e idiomas, y sin Offer',
      );
      shape[lang] = stripes.map((s) => [s.id, all(s.html, /<li\b([^>]*)>/g).length]);
    }
    check(same(shape.es, shape.en), `${category}: misma estructura en es y en`);
  }

  // Contacto (E240-I07, ADR-143): la misma agenda, con «General», debajo del formulario.
  const { agenda: contactAgenda } = json('content/contact/page.json');
  for (const lang of Object.keys(LANGS)) {
    const path = routeOf('contact')[lang];
    console.log(`\nAgenda de Contacto, ${path}`);
    const html = read(fileOf(path));
    const main = html.slice(html.indexOf('<main'), html.indexOf('</main>'));
    const agendaSection =
      /<section\b[^>]*id="agenda"[^>]*>[\s\S]*?<\/section>/.exec(main)?.[0] ?? '';
    checkAgendaForm(agendaSection, {
      lang,
      category: 'general',
      name: contactAgenda.category[lang],
    });
    const facts = all(byClass(main, 'ul', 'facts')[0] ?? '', /<li\b[^>]*>([\s\S]*?)<\/li>/g).map(
      text,
    );
    check(
      facts.length === 3 && facts[2] === CONTACT_LANGUAGES[lang],
      `ficha con 3 elementos y el tercero «${CONTACT_LANGUAGES[lang]}» (${facts.length})`,
    );
    check(!main.includes('data-booking-card'), 'sin tarjeta de reserva');
    check(
      agendaSection.length > 0 && !agendaSection.includes('scroll-reveal'),
      'el encabezado no aparece al hacer scroll (mapa de DESIGN.md 8)',
    );
    const off = contactAgenda.off[lang];
    const noscript = /<noscript>([\s\S]*?)<\/noscript>/.exec(agendaSection)?.[1] ?? '';
    const offPanel = /data-panel="off"[^>]*>\s*<p\b[^>]*>([\s\S]*?)<\/p>/.exec(agendaSection)?.[1];
    const texts = /data-texts="([^"]*)"/.exec(agendaSection)?.[1] ?? '';
    check(
      text(noscript) === off &&
        text(offPanel ?? '') === off &&
        texts !== '' &&
        JSON.parse(decode(texts)).off === off,
      'sin JavaScript y apagada: el mismo aviso, que no manda al formulario',
    );
    check(
      tags(agendaSection, 'a').some((a) => a.href === 'mailto:contacto@felipecuevas.dev'),
      'ofrece el correo',
    );
    check(
      /<div\b[^>]*data-js-only[^>]*>\s*<a\b[^>]*href="#contact-form-section"/.test(agendaSection) &&
        /<section\b[^>]*id="contact-form-section"/.test(main),
      'botón al formulario, oculto sin JavaScript',
    );
    check(
      !tags(agendaSection, 'a').some((a) => a.href === path),
      'la agenda no enlaza a su propia página',
    );
    const ids = all(html, /\sid="([^"]+)"/g);
    const repeated = ids.filter((id, i) => ids.indexOf(id) !== i);
    check(
      repeated.length === 0,
      `sin ids repetidos con los dos formularios (${repeated.join(', ') || 'ninguno'})`,
    );
    const base = scriptsOf(read(fileOf(routeOf('privacy')[lang])));
    const own = scriptsOf(html).filter((script) => !base.includes(script));
    const agendaScript = own.find((script) => script.startsWith('/_astro/Agenda.'));
    check(
      own.length === 2 && Boolean(agendaScript),
      `dos scripts propios, el del formulario y el de la agenda (${own.length})`,
    );
    check(
      scriptsOf(html).every((script) => !/^(https?:)?\/\//.test(script)),
      'sin scripts de terceros en el HTML',
    );
    checkAgendaScript(agendaScript);
  }

  // Frases de respaldo de los casos (E230-I01): sin ellas, E230 no se publica.
  console.log('\nFrases de respaldo de los casos de servicio');
  const SUPPORT = {
    'es/desarrollador': ['Antes de desarrollarlo, audité el sitio anterior de la florería.'],
    'en/developer': ['Before building it, I audited the flower shop’s previous website.'],
    'es/instructor': [
      'y en Costa Rica llevé un proyecto piloto con Spec-Driven Development y Scrum.',
      'Enseñé automatización de procesos con Claude a los grupos de todos los países y la apliqué con ellos.',
    ],
    'en/instructor': [
      'and in Costa Rica I led a pilot project with Spec-Driven Development and Scrum.',
      'I taught process automation with Claude to the teams in every country and applied it with them.',
    ],
  };
  for (const [page, sentences] of Object.entries(SUPPORT)) {
    const html = read(`${page}/index.html`);
    // Solo lo visible: el JSON-LD del portafolio también lleva la descripción.
    const body = text(html.slice(html.indexOf('<main'), html.indexOf('</main>')));
    for (const sentence of sentences) {
      check(body.includes(sentence), `/${page}/ muestra «${sentence.slice(0, 60)}…»`);
    }
  }
}

// --- Aparición al hacer scroll (E210-I01, ADR-129 y AT-171): solo con movimiento permitido y soporte ---
{
  console.log('\nAparición al hacer scroll (ADR-129)');
  /**
   * Devuelve las reglas del CSS que animan con el scroll o aplican scroll-reveal sin la doble guarda:
   * un @media con prefers-reduced-motion:no-preference y un @supports con animation-timeline y
   * animation-range entre sus antepasados. Se permiten `animation: none` (impresión y foco) y
   * `animation-timeline: auto` (regla global de movimiento reducido, AT-171).
   */
  const scrollGuardViolations = (css) => {
    const found = [];
    const stack = [];
    let buffer = '';
    for (const char of css.replace(/\/\*[\s\S]*?\*\//g, '')) {
      if (char === '{') {
        stack.push({ prelude: buffer.trim(), body: '' });
        buffer = '';
      } else if (char === '}') {
        const frame = stack.pop();
        if (!frame) continue;
        const body = frame.body + buffer;
        buffer = '';
        if (frame.prelude.startsWith('@')) continue;
        const ancestors = stack.map((item) => item.prelude.replace(/\s+/g, ''));
        const guarded =
          ancestors.some(
            (p) => p.startsWith('@media') && /prefers-reduced-motion:no-preference/.test(p),
          ) &&
          ancestors.some(
            (p) =>
              p.startsWith('@supports') &&
              /animation-timeline:view\(\)/.test(p) &&
              /animation-range/.test(p),
          );
        const timeline = [...body.matchAll(/animation-timeline\s*:\s*([^;]+)/g)].some(
          (m) => !/^auto\b/.test(m[1].trim()),
        );
        const reveal =
          /\.scroll-reveal\b/.test(frame.prelude) &&
          [...body.matchAll(/(?:^|;|\s)animation\s*:\s*([^;]+)/g)].some(
            (m) => !/^none\b/.test(m[1].trim()),
          );
        if ((timeline || reveal) && !guarded) found.push(frame.prelude.slice(0, 80));
      } else if (char === ';' && stack.length > 0) {
        stack[stack.length - 1].body += `${buffer};`;
        buffer = '';
      } else {
        buffer += char;
      }
    }
    return found;
  };
  // Prueba negativa: un caso roto conocido debe detectarse (si no, la comprobación no sirve).
  const broken = '.scroll-reveal{animation:a 1ms;animation-timeline:view()}';
  const guardedSample =
    '@media (prefers-reduced-motion:no-preference){@supports (animation-timeline:view()) and (animation-range:entry){.scroll-reveal{animation:a 1ms;animation-timeline:view()}}}';
  check(
    scrollGuardViolations(broken).length === 1 && scrollGuardViolations(guardedSample).length === 0,
    'el verificador de la guarda detecta un caso roto y acepta uno guardado',
  );
  const cssSources = [];
  const astroDir = join(DIST, '_astro');
  for (const name of readdirSync(astroDir).filter((n) => n.endsWith('.css'))) {
    cssSources.push([`_astro/${name}`, readFileSync(join(astroDir, name), 'utf8')]);
  }
  const htmlFiles = (dir) =>
    readdirSync(dir, { withFileTypes: true }).flatMap((entry) =>
      entry.isDirectory()
        ? htmlFiles(join(dir, entry.name))
        : entry.name.endsWith('.html')
          ? [join(dir, entry.name)]
          : [],
    );
  for (const file of htmlFiles(DIST)) {
    for (const m of readFileSync(file, 'utf8').matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/g)) {
      cssSources.push([file.slice(DIST.length), m[1]]);
    }
  }
  const all = cssSources.map(([, css]) => css).join('\n');
  check(
    /\.scroll-reveal\{/.test(all) && /\.scroll-reveal-figure\{/.test(all),
    'las utilidades scroll-reveal y scroll-reveal-figure existen en el CSS del dist',
  );
  const violations = cssSources.flatMap(([source, css]) =>
    scrollGuardViolations(css).map((rule) => `${source}: ${rule}`),
  );
  check(
    violations.length === 0,
    `toda animación con el scroll está dentro de no-preference y @supports (${violations.length} fuera)`,
  );
  for (const v of violations.slice(0, 10)) console.log(`  fuera de la guarda: ${v}`);
}

// --- SEO de las páginas interiores (E210-I10): Instructor, descripciones, enlaces en el texto
// (DESIGN.md 7.18) y JSON-LD. Los valores esperados se escriben aquí, aparte de los datos. ---
console.log('\nSEO de las páginas interiores (E210-I10)');
{
  const pageHtml = (route) =>
    existsSync(join(DIST, route, 'index.html')) ? read(`${route}/index.html`) : '';
  const headOf = (html) => html.slice(html.indexOf('<head'), html.indexOf('</head>'));
  const metaOf = (html, key) =>
    tags(headOf(html), 'meta').find((m) => m.name === key || m.property === key)?.content ?? '';
  const titleOf = (html) => decode(/<title>([^<]*)<\/title>/.exec(html)?.[1] ?? '');
  const mainOf = (html) => html.slice(html.indexOf('<main'), html.indexOf('</main>'));
  const plain = (fragment) =>
    decode(fragment.replace(/<[^>]+>/g, ''))
      .replace(/\s+/g, ' ')
      .trim();
  const jsonLd = (html, type) =>
    [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
      .map((m) => JSON.parse(m[1]))
      .filter((d) => d['@type'] === type);

  // Instructor: textos aprobados.
  const INSTRUCTOR_SEO = {
    es: {
      title: 'Instructor de programación e IA | Felipe Cuevas',
      description:
        'Instructor REUF de SENCE: bootcamps de Talento Digital en Java, Python, Datos e IA, cursos en Alura Latam y un programa corporativo con Claude Code.',
      lead: 'Acá reúno los bootcamps, cursos y relatorías de programación e IA que he dictado: desde mi registro en el REUF de SENCE y los bootcamps de Talento Digital hasta un programa corporativo con Claude y Claude Code.',
    },
    en: {
      title: 'Programming and AI Instructor | Felipe Cuevas',
      description:
        'SENCE REUF instructor: Talento Digital bootcamps in Java, Python, Data and AI, Alura Latam courses and a corporate program on Claude Code.',
      lead: 'Here I gather the programming and AI bootcamps, courses and trainings I have taught: from my registration in the SENCE REUF and the Talento Digital bootcamps to a corporate program on Claude and Claude Code.',
    },
  };
  for (const [lang, expected] of Object.entries(INSTRUCTOR_SEO)) {
    const html = pageHtml(INSTRUCTOR[lang]);
    check(
      [titleOf(html), metaOf(html, 'og:title'), metaOf(html, 'twitter:title')].every(
        (t) => t === expected.title,
      ),
      `${INSTRUCTOR[lang]}: title, og:title y twitter:title aprobados`,
    );
    check(
      metaOf(html, 'description') === expected.description,
      `${INSTRUCTOR[lang]}: description aprobada`,
    );
    check(
      plain(/<p[^>]*data-lead[^>]*>([\s\S]*?)<\/p>/.exec(mainOf(html))?.[1] ?? '') ===
        expected.lead,
      `${INSTRUCTOR[lang]}: bajada aprobada`,
    );
  }

  // Descripciones de las páginas indexables que no son Inicio: 155 caracteres o menos.
  const inner = [...read('sitemap-0.xml').matchAll(/<loc>([^<]*)<\/loc>/g)]
    .map((m) => new URL(m[1]).pathname)
    .filter((path) => !Object.values(LANGS).some((info) => info.path === path));
  check(inner.length === 32, `32 páginas indexables que no son Inicio (${inner.length})`);
  for (const path of inner) {
    const length = [...metaOf(pageHtml(path.slice(1)), 'description')].length;
    check(
      length > 0 && length <= 155,
      `${path}: description de 155 caracteres o menos (${length})`,
    );
  }

  // Enlaces dentro del texto (7.18): misma pestaña, sin ícono y en la página del mismo idioma.
  const INLINE_LINKS = [
    {
      page: INSTRUCTOR,
      links: {
        es: [
          ['/es/talento-digital/', 'Talento Digital', false],
          ['/es/servicios/capacitacion/', 'programa corporativo', false],
        ],
        en: [
          ['/en/talento-digital/', 'Talento Digital', false],
          ['/en/services/training/', 'corporate program', false],
        ],
      },
    },
    {
      page: TALENTO,
      links: {
        es: [['/es/instructor/#titular', 'instructor titular', true]],
        en: [['/en/instructor/#titular', 'lead instructor', true]],
      },
    },
    {
      page: DEVELOPER,
      links: {
        es: [['/es/talento-digital/', 'Talento Digital para Chile', true]],
        en: [['/en/talento-digital/', 'Talento Digital para Chile', true]],
      },
    },
    {
      page: ARTICLE_PAGES[ARTICLE.id],
      links: {
        es: [['/es/', 'Felipe Cuevas', false]],
        en: [['/en/', 'Felipe Cuevas', false]],
      },
    },
  ];
  for (const { page, links } of INLINE_LINKS) {
    for (const [lang, expected] of Object.entries(links)) {
      const route = page[lang].replace(/^\/|\/$/g, '');
      const main = mainOf(pageHtml(route));
      const found = [...main.matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/g)]
        .map((m) => ({ ...attrs(m[1]), inner: m[2], at: m.index }))
        .filter((a) => a.class === 'text-link');
      check(
        found.length === expected.length,
        `${route}: ${expected.length} enlace(s) dentro del texto (${found.length})`,
      );
      for (const [href, label, strong] of expected) {
        const link = found.find((a) => a.href === href && plain(a.inner) === label);
        const before = main.slice(0, link?.at ?? 0);
        const bold =
          before.lastIndexOf('<strong') > before.lastIndexOf('</strong>') && Boolean(link);
        check(
          Boolean(link) && !link.target && !/<svg/.test(link.inner) && bold === strong,
          `${route}: «${label}» → ${href}, sin target ni ícono${strong ? ', dentro del énfasis' : ''}`,
        );
      }
    }
  }
  for (const route of Object.values(INSTRUCTOR)) {
    check(/\sid="titular"/.test(pageHtml(route)), `${route}: existe el ancla #titular`);
  }

  // Entradas internas de «Licencia y enlaces»: al final, sin ícono, aviso ni target.
  const INTERNAL_ENTRIES = {
    es: [
      ['/es/recursos/rutas/desarrollo-web-ia/', 'Ruta Desarrollo Web & IA'],
      ['/es/servicios/capacitacion/', 'Capacitación en desarrollo e IA'],
    ],
    en: [
      ['/en/resources/paths/desarrollo-web-ia/', 'Web Development & AI learning path'],
      ['/en/services/training/', 'Software and AI training'],
    ],
  };
  for (const [lang, expected] of Object.entries(INTERNAL_ENTRIES)) {
    const route = ARTICLE_PAGES[ARTICLE.id][lang].replace(/^\/|\/$/g, '');
    const list = /<ul class="links"[^>]*>([\s\S]*?)<\/ul>/.exec(pageHtml(route))?.[1] ?? '';
    const items = [...list.matchAll(/<li[^>]*>([\s\S]*?)<\/li>/g)].map((m) => m[1]);
    const last = items.slice(-expected.length);
    check(
      items.length === 5 &&
        expected.every(([href, label], i) => {
          const link = /^\s*<a\b([^>]*)>([^<]*)<\/a>\s*$/.exec(last[i] ?? '');
          const a = attrs(link?.[1] ?? '');
          return (
            a.class === 'internal-link' &&
            a.href === href &&
            !a.target &&
            decode(link[2]).trim() === label
          );
        }),
      `${route}: 2 entradas internas al final de la lista, sin ícono, aviso ni target`,
    );
  }

  // Ninguna marca de enlace queda a la vista: «[» se busca solo en el texto visible.
  const walk = (dir) =>
    readdirSync(dir, { withFileTypes: true }).flatMap((entry) =>
      entry.isDirectory()
        ? walk(join(dir, entry.name))
        : entry.name.endsWith('.html')
          ? [join(dir, entry.name)]
          : [],
    );
  const raw = [];
  const brackets = [];
  for (const file of walk(DIST)) {
    const html = readFileSync(file, 'utf8');
    const name = file.slice(DIST.length).replaceAll('\\', '/');
    if (html.includes('](@')) raw.push(name);
    const visible = html
      .replace(/<!--[\s\S]*?-->/g, '')
      .replace(/<(script|style)\b[\s\S]*?<\/\1>/g, '')
      .replace(/<(?:[^>"']|"[^"]*"|'[^']*')*>/g, ' ');
    if (visible.includes('[')) brackets.push(name);
  }
  check(raw.length === 0, `ninguna marca «](@» en el HTML del build (${raw.join(', ')})`);
  check(brackets.length === 0, `ningún «[» en el texto visible (${brackets.join(', ')})`);

  // BreadcrumbList en las 3 páginas de servicio: Inicio y la página actual.
  const SERVICE_ROUTES = {
    es: ['desarrollo-software', 'asesoria-ia', 'capacitacion'].map((s) => `es/servicios/${s}`),
    en: ['software-development', 'ai-consulting', 'training'].map((s) => `en/services/${s}`),
  };
  const HOME_NAME = { es: 'Inicio', en: 'Home' };
  for (const [lang, routes] of Object.entries(SERVICE_ROUTES)) {
    for (const route of routes) {
      const html = pageHtml(route);
      const crumbs = /<ol class="crumbs"[^>]*>([\s\S]*?)<\/ol>/.exec(mainOf(html))?.[1] ?? '';
      const current = plain([...crumbs.matchAll(/<li[^>]*>([\s\S]*?)<\/li>/g)].at(-1)?.[1] ?? '');
      const lists = jsonLd(html, 'BreadcrumbList');
      const step = (position, name, path) => ({
        '@type': 'ListItem',
        position,
        name,
        item: `${SITE}${path}`,
      });
      check(
        lists.length === 1 &&
          current !== '' &&
          same(lists[0].itemListElement, [
            step(1, HOME_NAME[lang], LANGS[lang].path),
            step(2, current, `/${route}/`),
          ]),
        `${route}: BreadcrumbList con Inicio y «${current}»`,
      );
    }
  }

  // TechArticle: imagen de og:image y fecha de modificación. Ruta: título con la marca.
  for (const [lang, path] of Object.entries(ARTICLE_PAGES[ARTICLE.id])) {
    const html = pageHtml(path.replace(/^\/|\/$/g, ''));
    const ta = jsonLd(html, 'TechArticle')[0] ?? {};
    check(
      Boolean(ta.image?.startsWith(`${SITE}/`)) &&
        ta.image === metaOf(html, 'og:image') &&
        existsSync(join(DIST, new URL(ta.image).pathname)),
      `TechArticle (${lang}): image absoluta, la misma de og:image`,
    );
    check(
      ta.datePublished === '2026-12-08' && ta.dateModified === '2026-12-09',
      `TechArticle (${lang}): datePublished 2026-12-08 y dateModified 2026-12-09`,
    );
  }
  const ROUTE_TITLES = {
    es: 'Desarrollo Web & IA · Ruta de aprendizaje | Felipe Cuevas',
    en: 'Web Development & AI · Learning path | Felipe Cuevas',
  };
  for (const [lang, expected] of Object.entries(ROUTE_TITLES)) {
    const html = pageHtml(ROUTE_PAGE[lang]);
    check(
      titleOf(html) === expected && metaOf(html, 'og:title') === expected,
      `${ROUTE_PAGE[lang]}: title y og:title con la marca (${titleOf(html)})`,
    );
  }
}

// --- Títulos según el mapa de palabras clave (E210-I11): Capacitación, Asesoría de IA, Recursos,
// artículo de especs, descripción de Educación y encabezado del primer curso de Capacitación.
// Los valores esperados se escriben aquí, aparte de los datos. ---
console.log('\nTítulos del mapa de palabras clave (E210-I11)');
{
  const pageHtml = (route) =>
    existsSync(join(DIST, route, 'index.html')) ? read(`${route}/index.html`) : '';
  const headOf = (html) => html.slice(html.indexOf('<head'), html.indexOf('</head>'));
  const metaOf = (html, key) =>
    tags(headOf(html), 'meta').find((m) => m.name === key || m.property === key)?.content ?? '';
  const titleOf = (html) => decode(/<title>([^<]*)<\/title>/.exec(html)?.[1] ?? '');
  const plain = (fragment) =>
    decode(fragment.replace(/<[^>]+>/g, ''))
      .replace(/\s+/g, ' ')
      .trim();
  const MAP_SEO = [
    {
      route: 'es/servicios/capacitacion',
      title: 'IA en Empresas y Cursos de Claude Code | Felipe Cuevas',
      description:
        'Cursos de Claude Code, agentes de IA y automatización con Claude para empresas, bootcamps para OTEC y mentoría, con un instructor REUF. A cotizar.',
      h2: 'Curso para empresas: Claude Code y agentes de IA',
    },
    {
      route: 'en/services/training',
      title: 'AI for Companies and Claude Code Courses | Felipe Cuevas',
      description:
        'Company courses on Claude Code, AI agents and Claude automation, bootcamps for training providers and mentoring by a REUF instructor. Quoted per project.',
      h2: 'Company course: Claude Code and AI agents',
    },
    {
      route: 'es/servicios/asesoria-ia',
      title: 'Asesoría en IA y Claude para empresas | Felipe Cuevas',
    },
    {
      route: 'en/services/ai-consulting',
      title: 'AI and Claude Consulting for Companies | Felipe Cuevas',
    },
    {
      route: 'es/recursos',
      title: 'Recursos para aprender a desarrollar con IA | Felipe Cuevas',
      description:
        'Guías, plantillas y una ruta para programar con agentes de IA: Claude Code, Skills, AGENTS.md y Spec-Driven Development, con tu progreso guardado.',
      card: 'especs: Skill de Claude para planificar tu desarrollo',
    },
    {
      route: 'en/resources',
      title: 'Resources for Learning to Build with AI | Felipe Cuevas',
      description:
        'Guides, templates and a learning path for coding with AI agents: Claude Code, Skills, AGENTS.md and spec-driven development, with saved progress.',
      card: 'especs: a Claude Skill to plan your project',
    },
    {
      route: 'es/recursos/articulos/especs',
      title: 'especs: Skill de Claude para planificar tu desarrollo | Felipe Cuevas',
    },
    {
      route: 'en/resources/articles/especs',
      title: 'especs: a Claude Skill to plan your project | Felipe Cuevas',
    },
    {
      route: 'es/educacion',
      description:
        'Ingeniería en Informática, cuatro diplomados y certificaciones de Anthropic (Claude Certified Developer), Oracle, AWS y Python Institute.',
    },
    {
      route: 'en/education',
      description:
        'Computer Engineering degree, four diplomas and certifications from Anthropic (Claude Certified Developer), Oracle, AWS and Python Institute.',
    },
  ];
  for (const page of MAP_SEO) {
    const html = pageHtml(page.route);
    if (page.title) {
      check(
        titleOf(html) === page.title &&
          metaOf(html, 'og:title') === page.title &&
          metaOf(html, 'twitter:title') === page.title,
        `/${page.route}/: title, og:title y twitter:title (${titleOf(html)})`,
      );
    }
    if (page.description) {
      const description = metaOf(html, 'description');
      check(
        description === page.description &&
          metaOf(html, 'og:description') === page.description &&
          description.length <= 155,
        `/${page.route}/: description nueva, igual en og:description y de 155 caracteres o menos (${description.length})`,
      );
    }
    if (page.h2) {
      const h2s = [...html.matchAll(/<h2\b[^>]*>([\s\S]*?)<\/h2>/g)].map((m) => plain(m[1]));
      check(h2s.includes(page.h2), `/${page.route}/: <h2> «${page.h2}»`);
      const services = [
        ...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g),
      ]
        .map((m) => JSON.stringify(JSON.parse(m[1])))
        .join(' ');
      check(
        services.includes(JSON.stringify(page.h2)),
        `/${page.route}/: el JSON-LD nombra el curso igual que el <h2>`,
      );
    }
    if (page.card) {
      check(
        plain(html).includes(page.card),
        `/${page.route}/: la tarjeta del artículo usa «${page.card}»`,
      );
    }
  }
}

console.log(`\n${checks - failures} de ${checks} comprobaciones correctas`);
if (failures > 0) {
  console.error(`${failures} con error`);
  process.exit(1);
}
