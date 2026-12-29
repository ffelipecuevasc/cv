# E210-I10 · SEO de las páginas interiores: Instructor orientado a la IA, enlaces internos y metadatos
- **Estado:** [x] Terminada el 29-12-2026 (rama `e210-i10-seo-paginas-interiores`, en `main` en `415db6a` por fast-forward el 29-12-2026; PageSpeed en producción sin regresión)
- **Épica:** E210 · Mejora continua · **Tipo:** Mejora · **Prioridad:** P1 · **Tamaño:** M (textos de 7 páginas, un analizador de enlaces en el texto, JSON-LD y controles de `verify:seo`)
- **Depende de:** E210-I09 (orden de la tabla; no comparten archivos de código) · **Hallazgos que cierra:** — · **ADR relacionados:** ADR-017, ADR-020, ADR-053, ADR-072, ADR-130, ADR-132, ADR-136, ADR-137, ADR-155, ADR-157 (registrado en el Tramo A)
- **Redactada:** 28-12-2026, sobre `main` en `4f30a1469d4cd23ec57e17f57e1e0e4050b08f13` (base real de la rama: `b09b51c`, que sobre `4f30a14` solo cambia documentos), a partir del tramo 2 de la auditoría SEO (las 15 páginas indexables que no son Inicio, en `es-CL` y `en-US`).

> Estados posibles: [ ] Pendiente · [~] En curso · [x] Terminada · [!] Bloqueada

## Objetivo
Llevar a las páginas interiores el posicionamiento de E210-I08 (instructor de desarrollo con agentes de IA, con Java y Python) sin repetir el título de Inicio: que Instructor hable de programación e IA y no solo del REUF, que las páginas se enlacen entre sí desde el texto y que los metadatos no se corten en Google.

## Decisiones de Felipe (28-12-2026)
- **Instructor, opción 1:** cambian el título, la descripción y la bajada. El `<h1>` sigue siendo «Instructor REUF» / «REUF Instructor» (`DESIGN.md` 11.8, cabecera de Instructor, y ADR-072), así que no hace falta ADR. Se descartaron cambiar también el `<h1>` (opción 2, con ADR) y no tocar Instructor.
- **Resto del paquete:** enlaces internos dentro de textos que ya existen, sin componentes nuevos; `BreadcrumbList` en las páginas que muestran migas; imagen y fecha de modificación del artículo; descripciones de 155 caracteres o menos; título y `inLanguage` de la ruta.
- **Enlaces dentro de texto:** color `text`, peso 600 y subrayado, como los externos de Docente y Foro; se documenta en `DESIGN.md` (bloque en la bitácora, antes del Tramo B).
- **`Course.inLanguage` de la ruta:** `es-CL` en los dos idiomas, porque los materiales están en español (AT-034). Hoy vale `es` (ADR-082; lo sustituye en ese punto ADR-157).

## Contexto (evidencia de la auditoría, 28-12-2026, build de `4df83a4`)
- **Instructor:** título «Instructor REUF de SENCE | Felipe Cuevas», bajada «Acá detallo todo lo relacionado con mi registro en el REUF de SENCE…». La página tiene la mejor evidencia de IA del sitio (programa corporativo de Alun y Vela LATAM con Claude y Claude Code; plan formativo «Especialización en Desarrollo con IA»), pero el título y la bajada no la nombran. Fuera de Chile «REUF» no dice nada.
- **Enlaces internos en `<main>`:** 0 en Instructor, Talento Digital, Docente, Desarrollador, el artículo de especs y la ruta (solo barra y pie). El texto del sitio no tiene hoy una forma de enlazar: `parseEmphasis()` (`src/components/home/hero-text.ts`) solo reconoce `**negrita**`.
- **Migas visibles:** solo en las tres páginas de servicio (`ServiceHeader.astro`: Inicio (enlace) › Servicios (sin enlace, no hay índice) › página). El artículo y la ruta tienen un enlace de vuelta, no migas.
- **TechArticle de especs:** sin `image` ni `dateModified`. Último cambio de contenido de `articles.json`: 09-12-2026 (E210-I04, `9aa2884`).
- **Descripciones sobre 155 caracteres:** Desarrollador (es 164, en 170), Docente (es 161), Experiencia (es 158, en 161) y Educación en inglés (159).
- **Ruta Desarrollo Web & IA:** título sin «| Felipe Cuevas» y `Course.inLanguage` en `es` (el resto del sitio usa `es-CL` y `en-US`).
- **Sin problema:** los `alt` vacíos son insignias decorativas con el nombre al lado; `FAQPage` no aplica (Google lo limita a sitios de gobierno y salud).

## Textos aprobados (se copian tal cual)

### `src/content/pages/instructor.json`
- `title.es`: «Instructor de programación e IA | Felipe Cuevas» (47)
- `title.en`: «Programming and AI Instructor | Felipe Cuevas» (45)
- `description.es`: «Instructor REUF de SENCE: bootcamps de Talento Digital en Java, Python, Datos e IA, cursos en Alura Latam y un programa corporativo con Claude Code.» (148)
- `description.en`: «SENCE REUF instructor: Talento Digital bootcamps in Java, Python, Data and AI, Alura Latam courses and a corporate program on Claude Code.» (138)

### `src/content/instructor/page.json`, `header.lead`
- es: «Acá reúno los bootcamps, cursos y relatorías de programación e IA que he dictado: desde mi registro en el **REUF** de SENCE y los bootcamps de [Talento Digital](@talentoDigital) hasta un programa corporativo con **Claude y Claude Code**.»
- en: «Here I gather the programming and AI bootcamps, courses and trainings I have taught: from my registration in the SENCE **REUF** and the [Talento Digital](@talentoDigital) bootcamps to a corporate program on **Claude and Claude Code**.»

### Descripciones acortadas (`src/content/pages/*.json`; mismo contenido)
- `developer.json` es: «Desarrollo full stack en Java con Spring Boot y Python con Django: APIs REST, despliegue en AWS y Oracle Cloud (OCI) y portafolio de proyectos web reales.» (154)
- `developer.json` en: «Full stack development in Java with Spring Boot and Python with Django: REST APIs, AWS and Oracle Cloud (OCI) deployment and real web projects.» (143)
- `lecturer.json` es: «Docencia universitaria en INACAP, Duoc UC e IPLACEX: asignaturas de programación y desarrollo de aplicaciones, tutoría de alumnos y cargos académicos.» (150)
- `experience.json` es: «Trayectoria de Felipe Cuevas en sus tres perfiles: instructor certificado REUF, docente universitario y desarrollador full stack en Java y Python.» (146)
- `experience.json` en: «Felipe Cuevas's track record across three profiles: REUF-certified instructor, university lecturer and full stack developer in Java and Python.» (143)
- `education.json` en: «Computer Engineering degree, four diplomas in workforce training and instructional design, and Oracle, AWS, Python Institute and Anthropic certifications.» (154)

## Alcance
1. **Textos** de la sección anterior.
2. **Enlaces en el texto:** extender `parseEmphasis()` (o una función hermana en el mismo archivo) para reconocer `[texto](@claveDeRuta)` y `[texto](@claveDeRuta#ancla)`, donde la clave es una de `routes` (`src/i18n/routes.ts`), resuelta por idioma con `getRoute()` (ADR-020). Una clave inexistente rompe el build (error claro), nunca deja un enlace roto. Los enlaces se dibujan como `<a>` normales del sitio (sin `target="_blank"`, estilo de enlace de `DESIGN.md`). Los componentes que hoy pintan `part.strong` pintan también `part.href`. Sin dependencias nuevas.
3. **Enlaces que se agregan** (en es y en; se enlaza una frase que ya existe salvo en la bajada nueva de Instructor):
    - Instructor, bajada: «Talento Digital» → `@talentoDigital` (texto de arriba).
    - Instructor, tarjeta destacada de Alun (`teaching.featured.text`): «programa corporativo» / «corporate program» → `@servicesTraining`.
    - Talento Digital, `bootcamps.lead`: «instructor titular» / «lead instructor» → `@instructor#titular`.
    - Desarrollador, bajada del portafolio (`src/content/portfolio/page.json`, `header.lead`): «Talento Digital para Chile» (ya en negrita) → `@talentoDigital`. La bajada de «Aspectos técnicos» no se toca: la pinta `SectionHeader.astro`, que es compartido, y no tiene una frase natural hacia Desarrollo de Software; ese enlace queda para la tarea de diseño de Desarrollador.
    - Artículo de especs, bloque `licencia`: «Felipe Cuevas» → `@home`; y en su lista de enlaces, dos entradas internas al final: «Ruta Desarrollo Web & IA» / «Web Development & AI learning path» (ruta de la ruta de aprendizaje) y «Capacitación en desarrollo e IA» / «Software and AI training» (`@servicesTraining`). Las entradas internas no abren pestaña nueva ni llevan el ícono de enlace externo.
4. **`BreadcrumbList`** en las tres páginas de servicio, con dos elementos (Inicio con su URL y la página actual), porque «Servicios» no tiene página y Google exige URL en los elementos intermedios. `name` en el idioma de la página. Va junto al `@graph` de `Service` o como bloque aparte, a elección del agente.
5. **TechArticle de especs:** `image` con la URL absoluta de la imagen OG del artículo (la misma de `og:image`) y `dateModified: "2026-12-09"` (último cambio de contenido, E210-I04). `datePublished` no cambia.
6. **Ruta Desarrollo Web & IA:** título con «| Felipe Cuevas» al final en los dos idiomas (si pasa de 60 caracteres, se acorta la parte «Ruta de aprendizaje» / «Learning path» y se anota aquí), y `Course.inLanguage` en `es-CL` en los dos idiomas (ADR-157). Con la marca quedan en 57 (es) y 52 (en) caracteres: no hay que acortar nada.
7. **`verify:seo`:** controles nuevos: título e `og:title` de Instructor; las 15 páginas indexables que no son Inicio con descripción de 155 caracteres o menos; cada enlace nuevo del punto 3 presente en `<main>` con su `href` por idioma; ningún `[` ni `](@` suelto en el HTML del build; `BreadcrumbList` en las 3 páginas de servicio; `image` y `dateModified` en el TechArticle; `inLanguage` de la ruta (`es-CL` en es y en). Cada control nuevo debe fallar ante un caso roto.

## Fuera de alcance
- El `<h1>` de Instructor y la etiqueta «Instructor REUF» de la barra (opción 2, descartada).
- Componentes nuevos de enlaces relacionados («Sigue explorando» o similares): si Felipe los quiere, van a la tarea de diseño de cada página.
- Enlaces internos en Inicio (tarea de diseño de Inicio, ADR-058).
- `BreadcrumbList` en páginas sin migas visibles, y migas nuevas.
- Artículos nuevos en Recursos (tareas del mapa de temas y del artículo de certificaciones).
- JSON-LD nuevo en Instructor, Talento Digital, Docente, Experiencia, Contacto, Recursos y Foro (bajo impacto; queda en el backlog si Felipe lo pide).
- Search Console, Bing Webmaster Tools y Cloudflare (pasos de Felipe, sin código).

## Tareas
- [x] **Rama** `e210-i10-seo-paginas-interiores` desde `main`, con autorización de Felipe, después del merge de E210-I09.
- [x] **Textos aprobados** de Instructor y descripciones acortadas.
- [x] **Analizador de enlaces** en `hero-text.ts` y su uso en los componentes que pintan los textos del punto 3.
- [x] **Enlaces** del punto 3 en es y en.
- [x] **JSON-LD:** `BreadcrumbList` en servicios, `image` y `dateModified` del TechArticle, `inLanguage` de la ruta.
- [x] **Título de la ruta** con la marca.
- [x] **`verify:seo`:** controles nuevos; probar que fallan ante un caso roto.
- [x] **Revisión visual** en local de Instructor (cabecera con la bajada nueva, que es más larga), Talento Digital, Desarrollador y el artículo: es y en, claro y oscuro, 360, 768, 1.366 y 1.920 px; foco visible y contraste de los enlaces nuevos (4,5:1 sobre su fondo, `DESIGN.md` 4.4).
- [x] **Medición:** PageSpeed de Instructor y del artículo en producción después del merge, con `scripts/psi.mjs` (Instructor tenía su PageSpeed pendiente desde E210-I05). Hecha el 29-12-2026 (bitácora, «Cierre»).

## Archivos previstos
- `src/content/pages/instructor.json`, `developer.json`, `lecturer.json`, `experience.json`, `education.json`.
- `src/content/instructor/page.json`, `src/content/talento-digital/page.json`, `src/content/portfolio/page.json`, `src/content/resources/articles.json` y el archivo de textos de la ruta (`src/content/resources/page.json` u otro, según dónde se arme su título).
- `src/components/home/hero-text.ts` y los componentes que pintan esos textos (`InstructorHeader.astro`, `TeachingGrid.astro`, `BootcampsZigzag.astro`, `Portfolio.astro`, y el bloque de enlaces del artículo).
- `src/components/seo/ArticleJsonLd.astro`, el JSON-LD de la ruta, `src/components/services/ServicePage.astro` (o `structured-data.ts`).
- `scripts/verify-seo.mjs`.
- `DESIGN.md` suma el enlace dentro de texto (lo aplica Felipe). No cambian `AGENTS.md`, `.claude/`, `public/_headers`, `public/_redirects` ni `wrangler.jsonc`.

## Criterios de aceptación (verificables)
- [x] Instructor sirve el título, la descripción y la bajada aprobados en es y en (también en `og:` y `twitter:`); el `<h1>` no cambia. Evidencia: controles de `verify:seo` y título y bajada comprobados en producción el 29-12-2026.
- [x] Las 15 páginas indexables que no son Inicio tienen descripción de 155 caracteres o menos, en los dos idiomas. Evidencia: `verify:seo` sobre las 30 URL del sitemap que no son Inicio.
- [x] Los enlaces del punto 3 existen en `<main>`, llevan a la página del mismo idioma y `pnpm verify` no encuentra enlaces rotos. Evidencia: `verify:seo` y `pnpm verify` (los externos no se comprueban).
- [x] Ninguna marca `[…](@…)` queda visible en el HTML; una clave de ruta inexistente rompe el build. Evidencia: controles de `](@` y `[`, y 5 marcas malas probadas, que cortan el build.
- [x] `BreadcrumbList` válido en las tres páginas de servicio; TechArticle con `image` y `dateModified`; ruta con `inLanguage` `es-CL` en los dos idiomas y título con la marca. Evidencia: estructura exigida por `verify:seo`. **No** se probó en la prueba de resultados enriquecidos de Google.
- [x] Ningún texto nuevo afirma algo que no esté ya en el sitio. Evidencia: bajada aprobada por Felipe; las 2 entradas usan nombres de páginas que ya existen.
- [x] Contraste de los enlaces nuevos de 4,5:1 o más en claro y oscuro; foco visible. Evidencia: local, 14,75:1 o más dentro de texto y 4,62:1 o más en las entradas internas; foco visible en 112 enlaces.
- [x] PageSpeed de Instructor y del artículo sin regresión (Instructor queda con su primera medición como línea base). Evidencia: 29-12-2026, 8 mediciones con 100 en rendimiento, accesibilidad y recomendaciones, CLS 0 y TBT 0 ms.
- [x] `pnpm build`, `pnpm check`, `pnpm lint`, `pnpm format:check`, `pnpm verify`, `pnpm check:i18n`, `pnpm verify:seo` y `pnpm check:redirects` sin errores. Evidencia: tabla de la bitácora (Tramo B); `verify:seo` 2.324 de 2.324.
- [x] Cumple la Definition of Done global. Evidencia: bitácora y documentos; CLS 0 y LCP de 1,05 s como máximo (ADR-015; INP no se mide en laboratorio). Lector de pantalla pendiente.

## Verificación
- Comandos de arriba.
- Navegador de ADR-109 en local (`pnpm build && pnpm preview`).
- Lectura del `<head>`, de los enlaces de `<main>` y del JSON-LD del build en es y en.

## Riesgos y notas
- **Bajada de Instructor más larga** (unos 215 caracteres en es frente a 125): la cabecera no tiene la matriz sin scroll de Inicio, pero se mira que no quede desbalanceada contra el campo de puntos; si se ve larga, el agente lo anota y Felipe decide en la revisión.
- **Analizador nuevo:** lo usan varios componentes; un error de formato rompería textos en varias páginas. Por eso el control de `verify:seo` que busca marcas sueltas.
- **Títulos en inglés:** los redactó el agente y Felipe los aprobó (ADR-017).
- **Numeración:** E210-I09 tomó ADR-156. Esta iteración registra ADR-157 (el siguiente libre es ADR-158). No reserva hallazgo (siguiente libre: AT-195; AT-180 y AT-181 reservados para E220).

## Revisión previa (28-12-2026): notas para el Tramo B
- **Archivos que faltan en «Archivos previstos»:** `src/components/resources/RichText.astro` (pinta el párrafo de `licencia`; no usa `parseEmphasis()`), `ArticleDocument.astro`, `src/content.config.ts` (las entradas `links` solo aceptan `href` con `https://`) y `RoutePage.astro` (arma el título de la ruta).
- **Ruta de aprendizaje en la lista del artículo:** su clave es `path:desarrollo-web-ia`, que no está en `routes`. Propuesta: el analizador y las entradas `links` internas aceptan cualquier clave del mapa (`AnyRouteKey`), con error explícito si no existe.
- **Marcas anidadas:** la frase de Desarrollador ya está en negrita, así que el analizador debe leer `**[texto](@clave)**`.
- **Control de marcas sueltas:** debe mirar el texto visible; un `[` suelto en todo el HTML también aparece en CSS, scripts y JSON-LD.
- **PageSpeed de Instructor:** ya hay medición en producción del 10-12-2026 (AT-177: 100 en rendimiento, accesibilidad y recomendaciones, móvil y escritorio; sin LCP, CLS ni TBT anotados). La medición de esta iteración se compara con esa.
- **Confirmado por Felipe (28-12-2026):** `dateModified` queda en `2026-12-09` y las 2 entradas internas de la lista del artículo se ven como sus vecinas, sin ícono.

## Cierre obligatorio
- [x] Actualizar estado en este archivo, en `epica.md`, en `_planificacion/README.md` y en `00_producto/registro-log.md`
- [x] Registrar hallazgos nuevos en `auditoria-tecnica.md` y decisiones nuevas en `decisiones.md`
- [x] Escribir la bitácora en `99_bitacora/`
- [x] Sugerir mensaje de commit (máx. 200 caracteres)
