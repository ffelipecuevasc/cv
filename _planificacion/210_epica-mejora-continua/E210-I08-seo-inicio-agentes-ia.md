# E210-I08 · Inicio: SEO y posicionamiento como instructor de desarrollo con agentes de IA
- **Estado:** [x] Terminada (28-12-2026; en `main`, `3b79e96`; PageSpeed de Inicio sin regresión; quedan abiertos dos criterios, con su motivo)
- **Épica:** E210 · Mejora continua · **Tipo:** Mejora · **Prioridad:** P1 · **Tamaño:** M (textos de Inicio, JSON-LD, `Seo.astro`, sitemap y controles de `verify:seo`)
- **Depende de:** E210-I07 (orden de la tabla) · **Hallazgos que cierra:** — · **ADR relacionados:** ADR-001, ADR-016, ADR-019, ADR-047, ADR-053, ADR-058, ADR-094, ADR-095, ADR-098, ADR-111; registra ADR-155
- **Redactada:** 28-12-2026, sobre `main` en `249d8edcf497a9e6c0b2050e7c2c491caf124868`, a partir de la auditoría SEO de Inicio (primer tramo de la auditoría del sitio).

> Estados posibles: [ ] Pendiente · [~] En curso · [x] Terminada · [!] Bloqueada

## Objetivo
Que Inicio (`/es/` y `/en/`) posicione a Felipe, en es-CL y en-US, como **instructor de desarrollo con agentes de IA** (Claude, Claude Code y Gemini), sin dejar de ser su CV (Java, Python, docencia y bootcamps), y que los hispanohablantes fuera de Chile y los anglohablantes fuera de EE. UU. reciban la versión de su idioma.

## Decisiones de Felipe (28-12-2026)
- **Título de Inicio:** opción A, «Felipe Cuevas | Instructor de desarrollo con agentes de IA» (es) y «Felipe Cuevas | Agentic AI Development Instructor» (en). Se descartaron «Instructor de IA, Java y Python» y mantener el título actual.
- **Paquete completo aprobado:** frase y párrafo del perfil Instructor, nombre en el rótulo (opción 1 para el `<h1>`, que no cambia de estructura), hreflang genéricos `es` y `en` con ADR nuevo, JSON-LD y texto alternativo de la imagen OG.
- **Vista previa:** copia compilada de la portada antes y después (artefacto privado de Felipe, 28-12-2026). Felipe la revisa en claro, oscuro, móvil y escritorio; si pide ajustes, se anotan aquí antes de ejecutar.

## Contexto (evidencia de la auditoría, 28-12-2026)
- **Lo que está bien y no se toca:** canónica, hreflang recíprocos, `x-default` → `/es/`, Open Graph y Twitter completos (1200 × 630), `robots.txt` sin bloqueos (igual en producción), sitemap de 32 URL, un solo `<h1>`, `verify:seo` 2.152 de 2.152 y `check:i18n` sin errores.
- **Título y descripción** (`src/content/pages/home.json`): no mencionan IA, agentes, Claude ni Gemini.
- **Hero, perfil Instructor** (`src/content/hero/profiles/instructor.json`): la frase que queda en el HTML, en el `sr-only` y sin JavaScript es la primera del arreglo, hoy «Bootcamps de Programación». El párrafo no nombra Claude, Claude Code ni Gemini.
- **`<h1>`:** reúne los tres titulares de perfil y las copias de medida de la máquina de escribir; leído como texto queda repetido y sin el nombre. La accesibilidad está bien (los perfiles inactivos usan `visibility: hidden` y salen del árbol), por eso no se cambia su estructura: el nombre entra en el rótulo.
- **hreflang** (`src/components/seo/Seo.astro` y `astro.config.mjs`): solo `es-CL`, `en-US` y `x-default`. Un usuario en español fuera de Chile o en inglés fuera de EE. UU. no coincide con ninguna región y, según la guía de Google, cae en `x-default` (`/es/`). Conclusión inferida de la guía, no medida.
- **JSON-LD** (`src/content/seo/person.json`, `src/components/seo/structured-data.ts`, `HomeJsonLd.astro`): `jobTitle`, `description` y `knowsAbout` sin IA agéntica; sin `ProfilePage`; `Person` y `WebSite` usan el mismo `@id` en `/es/` y `/en/` con `url` distinta.
- **Respaldo de los textos nuevos (no se inventa nada):**
    - `src/content/instructor/page.json`, experiencia destacada de Alun: programa corporativo «Desarrollando con Inteligencia: IA para Desarrolladores», por encargo de Alun y Vela LATAM, centrado en Claude, Claude Code y arneses agénticos; desarrollo agéntico y Spec-Driven Development.
    - `src/content/services/capacitacion.json`: cursos con Gemini (Mine-Class y Gtd Chile).
    - `src/data/certifications.ts`: Claude Certified Developer – Foundations y – Professional, y Agentic AI Certified Foundations Associate (Oracle).
    - `src/content/instructor/page.json` y `talento-digital/page.json`: consumo de modelos por API, orquestación de agentes y RAG.

## Textos aprobados (se copian tal cual; el agente no los reescribe)

### `src/content/pages/home.json`
- `title.es`: «Felipe Cuevas | Instructor de desarrollo con agentes de IA» (58 caracteres)
- `title.en`: «Felipe Cuevas | Agentic AI Development Instructor» (49)
- `description.es`: «Instructor de desarrollo con agentes de IA (Claude, Claude Code y Gemini), Java y Python. Bootcamps SENCE y Alura Latam, y docente universitario en Chile.» (154)
- `description.en`: «Instructor in software development with AI agents (Claude, Claude Code and Gemini), Java and Python. SENCE and Alura Latam bootcamps, university lecturer.» (154)
- `ogImageAlt.es`: «Felipe Cuevas, instructor de desarrollo con agentes de IA, con las insignias de sus certificaciones de Oracle, AWS, Python Institute y Anthropic»
- `ogImageAlt.en`: «Felipe Cuevas, agentic AI development instructor, with the badges of his Oracle, AWS, Python Institute and Anthropic certifications»

### `src/content/hero/shared.json`
- `kicker.es`: «Felipe Cuevas · Ingeniero Informático»
- `kicker.en`: «Felipe Cuevas · Computer Engineer»

### `src/content/hero/profiles/instructor.json`
- `phrases.es`: «Desarrollo con Agentes de IA», «Bootcamps de Programación», «Bootcamps de Talento Digital», «Bootcamps Full Stack» (sale «Bootcamps de IA»)
- `phrases.en`: «AI Agent Development», «Programming Bootcamps», «Talento Digital Bootcamps», «Full Stack Bootcamps» (sale «AI Bootcamps»)
- `paragraph.es` (292 caracteres sin marcas; el anterior tenía 292): «Instructor senior de desarrollo con agentes de IA: programas corporativos con **Claude y Claude Code**, cursos con Gemini y bootcamps de **Talento Digital — SENCE** (Gobierno de Chile) en Java, Python y JavaScript. También instructor senior de Java en **Alura Latam**, como Oracle Developer Professional.»
- `paragraph.en` (309; el anterior tenía 302): «Senior instructor in software development with AI agents: corporate programs with **Claude and Claude Code**, courses with Gemini, and **Talento Digital — SENCE** bootcamps (Government of Chile) in Java, Python and JavaScript. Also senior Java instructor at **Alura Latam**, certified as an Oracle Developer Professional.»

### `src/content/seo/person.json`
- `jobTitle.es`: «Instructor de desarrollo con agentes de IA», «Instructor Senior», «Docente Universitario», «Ingeniero Informático»
- `jobTitle.en`: «Agentic AI Development Instructor», «Senior Instructor», «University Lecturer», «Computer Engineer»
- `description.es`: «Instructor de desarrollo con agentes de IA (Claude, Claude Code y Gemini), instructor senior en bootcamps de Talento Digital SENCE y Alura Latam, docente universitario e ingeniero informático. Más de 10 años formando profesionales en Java, Python y JavaScript.»
- `description.en`: «Agentic AI development instructor (Claude, Claude Code and Gemini), senior instructor in Talento Digital SENCE and Alura Latam bootcamps, university lecturer and computer engineer. Over 10 years training professionals in Java, Python and JavaScript.»
- `knowsAbout`: agregar al inicio, en este orden, es: «Agentes de IA», «Desarrollo agéntico», «Claude», «Claude Code», «Google Gemini», «Modelos de lenguaje (LLM)», «Spec-Driven Development»; en: «AI Agents», «Agentic Development», «Claude», «Claude Code», «Google Gemini», «Large Language Models (LLM)», «Spec-Driven Development». El resto de la lista queda igual.

## Alcance
1. **ADR-155** registrado con el texto de abajo (Felipe ya aprobó el contenido el 28-12-2026; pasa a Aceptada al registrarlo).
2. **Textos** de la sección anterior en los cuatro archivos de contenido.
3. **hreflang genéricos:** cada página indexable emite, además de `es-CL`, `en-US` y `x-default`, `hreflang="es"` hacia su versión `/es/` y `hreflang="en"` hacia su versión `/en/`. Va en `Seo.astro` (todas las páginas) y en el `serialize` del sitemap (`astro.config.mjs`). `lang` de `<html>`, `og:locale` y `langCodes` no cambian. Las páginas `noindex` (404 y agradecimiento) siguen la misma regla que hoy para sus alternativas.
4. **JSON-LD de Inicio:**
    - `ProfilePage` con `@id` por idioma (`<url de la página>#perfil`), `url` de la página, `inLanguage` del idioma, `mainEntity: { "@id": "https://felipecuevas.dev/#felipe-cuevas" }` e `isPartOf: { "@id": "https://felipecuevas.dev/#sitio" }`. Sin `dateCreated` ni `dateModified` mientras no haya una fecha real (mismo criterio que `lastmod`, ADR-094).
    - `Person` y `WebSite` con `url` fija `https://felipecuevas.dev/es/` en las dos versiones (es la de `x-default`), y `WebSite.inLanguage` con `["es-CL", "en-US"]`. Así el mismo `@id` no declara dos `url` distintas. `buildEducationPerson` y `buildServices` usan la misma `url` fija para `Person`.
    - `Person.jobTitle`, `description` y `knowsAbout` con los textos aprobados.
5. **`verify:seo`:** una sola función auxiliar para el conjunto esperado de hreflang (`es-CL`, `es`, `en-US`, `en`, `x-default`), usada por los 17 controles que comparan ese conjunto: 15 del `<head>` (líneas 123, 311, 534, 726, 905, 1141, 1455, 1941, 2186, 2473, 2727, 2933, 3279, 3693 y 4265 antes del cambio) y 2 del sitemap (3926 y 3947). El de la 404 (3693) es `noindex` y espera solo `es-CL`, `en-US` y `x-default`; agradecimiento suma un control con esa misma regla. Controles adaptados, además: `jobTitle` con 4 cargos (eran 3), `knowsAbout` con 20 temas (eran 13), 3 bloques JSON-LD (eran 2), `url` de `Person` y `WebSite` fija en `/es/` (también el `Person` de Educación y el `provider` de los servicios) y `WebSite.inLanguage` como arreglo. El título ≤ 60 y la descripción ≤ 160 son solo de Inicio; las demás páginas conservan 70 y 170. Controles nuevos: `ProfilePage` en Inicio con `mainEntity` hacia el `@id` de `Person`; `url` de `Person` y `WebSite` igual en `/es/` y `/en/`; la primera frase del perfil Instructor en el `sr-only` del `<h1>`; título y descripción de Inicio con sus largos (título ≤ 60 y descripción ≤ 160). Cada control nuevo o adaptado debe fallar ante un caso roto.
6. **Medición del hero** en la matriz de ADR-016 (4 áreas × 2 idiomas × 2 temas × 3 perfiles, como E40-I04): el contenido sigue cabiendo en el área visible menos 76 px. Bajo 640 px, el rótulo puede partirse en dos líneas (cálculo: «FELIPE CUEVAS · INGENIERO INFORMÁTICO» mide unos 330 px con la regla dorada); se acepta si no se corta ninguna palabra y no hay CLS.
7. **Bloque de `DESIGN.md` 7.4** en la bitácora (lo aplica Felipe, ADR-033); está también en el `LEEME.md` de entrega.

## Fuera de alcance
- Cambiar la estructura del `<h1>`, el conmutador, la máquina de escribir o la matriz de ADR-016.
- Llamados a la acción o enlaces nuevos en el hero (ADR-058). Los enlaces internos desde el contenido de Inicio van a la tarea de diseño de Inicio.
- Datos estructurados de reseñas (`Review` o `AggregateRating`) para los testimonios: Google no acepta reseñas propias.
- Títulos y descripciones de las demás páginas (tramo siguiente de la auditoría).
- `lastmod` en el sitemap (sigue ADR-094).
- `apple-touch-icon` y manifiesto (hallazgo bajo; otra iteración si Felipe la pide).
- Search Console, Bing Webmaster Tools y el ajuste de rastreadores de IA en Cloudflare: los hace Felipe, sin código.

## Tareas
- [x] **Registrar ADR-155** con el texto de abajo.
- [x] **Rama** `e210-i08-seo-inicio-agentes-ia` desde `main`, con autorización de Felipe.
- [x] **Textos aprobados** en `home.json`, `shared.json`, `instructor.json` y `person.json`.
- [x] **hreflang genéricos** en `Seo.astro` y en el `serialize` de `astro.config.mjs`.
- [x] **JSON-LD:** `ProfilePage`, `url` fija y textos de `Person` (`structured-data.ts` y `HomeJsonLd.astro`).
- [x] **`verify:seo`:** función auxiliar de hreflang y controles nuevos; probar que fallan ante un caso roto.
- [x] **Medir el hero** en la matriz de ADR-016 y a 320, 360 y 390 px en móvil, `es`/`en`, claro y oscuro, en los tres perfiles.
- [x] **Validar el JSON-LD** de `/es/` y `/en/` (sintaxis con `verify:seo`; si Felipe quiere, en la prueba de resultados enriquecidos de Google después del merge).
- [x] **Medición:** PageSpeed de `/es/` y `/en/` en producción después del merge, con `scripts/psi.mjs`, contra la última medición (E210-I06, 22-12-2026).
- [x] **Bloque para `DESIGN.md` 7.4** en la bitácora.

## Archivos previstos
- `src/content/pages/home.json`, `src/content/hero/shared.json`, `src/content/hero/profiles/instructor.json`, `src/content/seo/person.json`.
- `src/components/seo/Seo.astro`, `src/components/seo/structured-data.ts`, `src/components/seo/HomeJsonLd.astro`.
- `astro.config.mjs` (solo el `serialize` del sitemap).
- `scripts/verify-seo.mjs`.
- `src/components/seo/EducationJsonLd.astro` y `src/components/services/ServicePage.astro` (cambia la firma de `buildEducationPerson` y `buildServices`; no estaban previstos).
- No cambian `public/_headers`, `public/_redirects` ni `wrangler.jsonc`: el JSON-LD es un script de datos y el script en línea del hero no cambia, así que los hashes de la CSP siguen iguales (si `verify:seo` dice otra cosa, el `_headers` nuevo lo pega Felipe, ADR-092).

## Criterios de aceptación (verificables)
- [x] `/es/` y `/en/` sirven el título, la descripción y el texto alternativo de la imagen OG aprobados, también en `og:` y `twitter:`. _(Comprobado en producción el 28-12-2026 contra `home.json`.)_
- [x] El `<h1>` de las dos versiones trae «Desarrollo con Agentes de IA» / «AI Agent Development» en el `sr-only` y como frase inicial de la máquina de escribir; sin JavaScript se ve esa frase. _(Producción: 28-12-2026; sin JavaScript: medido en local en el Tramo B.)_
- [x] El rótulo muestra el nombre en las dos versiones; el hero cabe en la matriz de ADR-016 en los 48 casos; CLS 0 al cambiar de perfil y durante la máquina de escribir. _(Medido en local en el Tramo B.)_
- [x] Todas las páginas indexables y el sitemap llevan `es-CL`, `es`, `en-US`, `en` y `x-default`, recíprocos y con barra final; `verify:seo` lo controla. _(Además, en producción: 32 URL con las 5 alternativas iguales a las del sitemap.)_
- [x] Inicio trae `ProfilePage`, `Person` y `WebSite` válidos; `url` de `Person` y `WebSite` igual en `/es/` y `/en/`; `hasCredential` sigue derivado de los datos (ADR-053). _(«Válidos» = sintaxis y estructura; la prueba de resultados enriquecidos de Google queda pendiente.)_
- [ ] Ningún texto nuevo afirma algo que no esté en el contenido del sitio (sección «Respaldo»). _(Abierto: el plural «programas corporativos» / «corporate programs» lo dijo Felipe y no está verificado en el sitio. Además, la sección «Respaldo» atribuye a `talento-digital/page.json` consumo por API, agentes y RAG, y la revisión previa no lo encontró ahí; ningún texto publicado depende de eso.)_
- [x] PageSpeed de `/es/` y `/en/` en producción sin regresión frente a E210-I06 (100 en móvil y escritorio, CLS 0, TBT 0 ms).
- [x] `pnpm build`, `pnpm check`, `pnpm lint`, `pnpm format:check`, `pnpm verify`, `pnpm check:i18n`, `pnpm verify:seo` y `pnpm check:redirects` sin errores.
- [ ] Cumple la Definition of Done global. _(Abierto: la accesibilidad solo tiene la medición automática (PageSpeed, 100); teclado y foco no se revisaron a mano en I08, y lector de pantalla, Safari y Firefox no se probaron.)_

## Verificación
- Comandos de arriba.
- Navegador de ADR-109 en local (`pnpm build && pnpm preview`): matriz de ADR-016, móvil a 320, 360 y 390 px, JavaScript desactivado y movimiento reducido.
- Lectura del `<head>` y del JSON-LD del build de `/es/` y `/en/`.

## ADR a registrar (texto para `decisiones.md`)

### ADR-155 · Inicio orientado a la IA agéntica y hreflang genéricos `es` y `en` (sustituye en parte a ADR-047, ADR-095 y ADR-098)
- **Contexto:** auditoría SEO de Inicio (28-12-2026). Felipe quiere posicionarse en LatAm y EE. UU., en es-CL y en-US, como instructor de desarrollo con agentes de IA, con foco en Java, Python, Claude y Gemini, sin dejar de tener un CV. El título, la descripción, el hero y el JSON-LD de Inicio no nombraban la IA agéntica, aunque el sitio ya la respalda (programa de Alun y Vela LATAM con Claude y Claude Code, cursos con Gemini y las certificaciones Claude Certified Developer – Foundations y – Professional). El sitio solo declaraba `hreflang` regionales (`es-CL`, `en-US`) y `x-default` → `/es/`, así que, según la guía de Google, un usuario en español fuera de Chile o en inglés fuera de EE. UU. no coincide con ninguna versión y cae en `x-default`.
- **Decisión (de Felipe, 28-12-2026):**
    - título de Inicio «Felipe Cuevas | Instructor de desarrollo con agentes de IA» / «Felipe Cuevas | Agentic AI Development Instructor», y descripción, rótulo del hero, primera frase y párrafo del perfil Instructor, `ogImageAlt` y `Person` con los textos de E210-I08;
    - el rótulo del hero lleva el nombre («Felipe Cuevas · Ingeniero Informático»); la estructura del `<h1>` no cambia;
    - todas las páginas indexables y el sitemap declaran además `hreflang="es"` → versión `/es/` y `hreflang="en"` → versión `/en/`; `lang`, `og:locale` y los códigos de `langCodes` siguen en `es-CL` y `en-US`;
    - Inicio suma `ProfilePage` con `mainEntity` hacia `Person`; `Person` y `WebSite` usan una `url` fija (`/es/`) en las dos versiones.
- **Sustituye en parte:** ADR-047 y ADR-095 en el conjunto de `hreflang` por página y en el sitemap (se suman `es` y `en`); ADR-098 en los enlaces del sitemap (cinco por URL en vez de tres). `x-default` → `/es/` (ADR-019 y ADR-098) sigue vigente. `DESIGN.md` 7.4, punto 1 (texto del rótulo).
- **Consecuencias:** `verify:seo` controla el conjunto nuevo en todas las páginas y en el sitemap. Felipe aplica en `DESIGN.md` 7.4 el bloque de la bitácora (ADR-033). Las demás páginas revisan sus títulos y descripciones en el tramo siguiente de la auditoría, sin repetir el título de Inicio (para no competir con Capacitación ni Asesoría de IA).
- **Origen:** E210-I08, decisión de Felipe, 28-12-2026. **Estado:** Aceptada (al registrarla).

## Bloque propuesto para `DESIGN.md` 7.4 (lo aplica Felipe, ADR-033)
Reemplazar el punto 1 de «Columna de texto, en orden»:

```
  1. Rótulo "Felipe Cuevas · Ingeniero Informático" (`en-US`: "Felipe Cuevas · Computer Engineer"), kicker con regla dorada. Bajo 640 px puede partirse en dos líneas (ADR-155).
```

## Riesgos y notas
- **Matriz de ADR-016:** la frase nueva («Desarrollo con Agentes de IA», 28 caracteres) mide lo mismo que la más larga actual («Bootcamps de Talento Digital»); el párrafo en es-CL mide lo mismo que el anterior (292) y el de en-US es 7 caracteres más largo (309 frente a 302), así que se mide. Si un caso no cabe, se ajustan separaciones o el tope del `<h1>` como dice `DESIGN.md` 7.4, sin quitar elementos.
- **hreflang:** cambia todas las páginas, no solo Inicio. Es el control más grande de `verify:seo`; conviene la función auxiliar antes de tocar `Seo.astro`.
- **Título en inglés:** «Agentic AI Development Instructor» lo redactó el agente y Felipe lo aprobó (ADR-017).
- **Numeración:** esta iteración toma ADR-155 (último registrado: ADR-154, 26-12-2026). No reserva hallazgo; si necesita uno, toma el siguiente libre al ejecutarse (hoy AT-195; AT-180 y AT-181 siguen reservados para E220).

## Cierre obligatorio
- [x] Actualizar estado en este archivo, en `epica.md`, en `_planificacion/README.md` y en `00_producto/registro-log.md`
- [x] Registrar hallazgos nuevos en `auditoria-tecnica.md` y decisiones nuevas en `decisiones.md`
- [x] Escribir la bitácora en `99_bitacora/`
- [x] Sugerir mensaje de commit (máx. 200 caracteres)
