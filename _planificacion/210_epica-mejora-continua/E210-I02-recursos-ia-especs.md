# E210-I02 · Recursos: categoría «Inteligencia Artificial» y artículo pedagógico de la SKILL especs
- **Estado:** [x] Terminada (08-12-2026; tramo A y tramo B; mergeada en `main`, `0ac54cb`)
- **Épica:** E210 · Mejora continua · **Tipo:** Nueva · **Prioridad:** P1 · **Tamaño:** M (no se parte: una sola iteración con dos tramos, A · modelo y temática y B · página del artículo, y un solo merge al final; decisión de Felipe, 08-12-2026)
- **Depende de:** E210-I01 · **Hallazgos que cierra:** — (registra AT-172) · **ADR relacionados:** ADR-017, ADR-020, ADR-023, ADR-025, ADR-069, ADR-079, ADR-081, ADR-082, ADR-092, ADR-094, ADR-095, ADR-122, ADR-129; registra ADR-130 · **Backlog:** abre BL-09 (primer artículo de la bóveda)

> Estados posibles: [ ] Pendiente · [~] En curso · [x] Terminada · [!] Bloqueada

## Objetivo
1. Sumar a «Más recursos» de Recursos (`/es/recursos/` y `/en/resources/`) la temática **«Inteligencia Artificial»** (`en-US`: «Artificial Intelligence»), con un ícono genérico de chip con «AI» en su placa (no el logo de Claude; decisión de Felipe, 08-12-2026).
2. Su primer recurso es una **página nueva** que presenta de forma pedagógica la SKILL **especs**, creada por Felipe Cuevas (`https://github.com/ffelipecuevasc/especs`), con la misma estructura y el mismo lenguaje visual del sitio.

## Decisión de Felipe (07-12-2026)
- La página es un **artículo de la bóveda**, con URL `/es/recursos/articulos/especs/` ↔ `/en/resources/articles/especs/`, generada desde los datos igual que las páginas de ruta (ADR-122). Es el primer artículo de BL-09: deja el modelo listo para los siguientes.

## Decisiones de Felipe (08-12-2026, tras la fase 1)
- **Ícono:** no se usa el logo de Claude (`claude.svg`) en esta temática. Va un ícono genérico de chip con «AI», en `currentColor`, creado por Felipe junto con Claude en otro chat; es de su autoría, sin problema de licencia (dicho por Felipe, 08-12-2026). El riesgo de marca queda cerrado.
- **Sin partición:** una sola iteración, con el tramo A (modelo y temática) y el tramo B (página del artículo), y un solo merge al final. En el tramo A la tarjeta enlaza a una página que aún no existe: es esperado.
- **Aprobado de la propuesta:** temática al final, después de Java; modelo con `src/content/resources/articles.json` aparte; documento con índice, tarjetas de niveles, `<details>` y bloque de código sin botón de copiar; JSON-LD `TechArticle`; los textos `es-CL` y `en-US` propuestos; enlace a `especs.zip` v1.0.0 indicando la versión. La sección 1 del artículo nunca se anima; el resto, solo si la medición de primera pantalla de ADR-129 lo permite.

## Contexto y evidencia (revisada el 07-12-2026)
**Recursos hoy**
- «Más recursos» se arma con `src/components/resources/ThemeGrid.astro` desde `themes.groups` de `src/content/resources/page.json` (Empleabilidad, Python y Java). El logo sale de `src/assets/technologies/<logo>.svg` por `import.meta.glob` (`ThemeGrid.astro:22-27`), o de un ícono de marca si no hay SVG.
- ~~El logo de Claude (`src/assets/technologies/claude.svg`) en la placa.~~ Descartado por Felipe el 08-12-2026: las pautas de marca de Anthropic (https://www.anthropic.com/legal/trademark-guidelines) piden aprobación previa para usar sus logos. Va el ícono genérico `ai-chip` en `src/components/ui/icons.ts`, pintado por `Icon` en `currentColor` (`--color-orient-600`) sobre la placa `--tech-plate-bg` (ADR-069): 6,35:1 en claro y 5,61:1 en oscuro.
- `getThemes()` (`resources-data.ts:63-76`) falla si una temática queda vacía: la categoría y su primer recurso entran juntos.
- La cantidad se muestra en texto: con un recurso, «1 material» / «1 resource» (`countOne`).

**El modelo ya prevé artículos, pero no los puede enlazar** (AT-172)
- El esquema de `items.json` (`src/content.config.ts:770-802`) admite `kind: "article"` y `format: "article"`, y `ui.actions.article` ya dice «Leer» / «Read». Ningún recurso es artículo hoy.
- Pero `url` solo acepta `https://…` o `/static/…` (`content.config.ts:787`) y es **una sola** para los dos idiomas, y `ResourceAction.astro` solo sabe descargar un archivo local o abrir un enlace externo en otra pestaña. Una página propia necesita una URL por idioma y un enlace interno, en la misma pestaña.
- Los ids de `items.json` son los de `main` (último: 33). El artículo sería el id 34, el primero sin equivalente en el sitio antiguo.

**Rutas, sitemap y controles**
- Las páginas de ruta se generan desde `page.json` (`src/pages/es/recursos/rutas/[slug].astro`) y entran solas al mapa (`learningPathRoutes`, `src/i18n/routes.ts:52`), al sitemap (`astro.config.mjs:108`) y a `check:i18n` (`scripts/check-i18n.mjs:42-61`, `EXPECTED_PAIRS = 12` más las rutas). El artículo debe seguir el mismo camino (`articleRoutes`).
- `verify:seo` revisa la página de ruta con una lista propia (`scripts/verify-seo.mjs:1926`); el artículo necesita sus comprobaciones.

**La SKILL especs (repositorio leído el 07-12-2026, commit `230869e`, del 04-12-2026, «Versión inicial de la SKILL especs»)**
- `README.md`: qué es una skill; qué hace especs (entrevista, decide cuánto proceso hace falta, genera la documentación y la revisa con un validador); requisitos (cuenta de Claude con ejecución de código, Python 3 en Claude Code y Git Bash en Windows); instalación en Claude (subir `especs.zip` desde Releases en Customize → Skills) y en Claude Code (copiar `skills/especs` a `~/.claude/skills/` y probar con `/especs`); primer uso en 5 pasos; qué entrega (`AGENTS.md`, `DESIGN.md`, `README.md`, `.claude/` y `_planificacion/`); los tres niveles (pequeño, mediano y complejo); preguntas frecuentes; licencia MIT.
- `skills/especs/SKILL.md`: combina Spec-Driven Development y prácticas útiles de Scrum sin Scrum formal; trabaja en el chat (entrega un `.zip`) y en Claude Code (escribe en el repositorio); siete reglas que no se negocian, entre ellas **español en todo** y no inventar datos (`PENDIENTE_CLIENTE` / `PENDIENTE_DESARROLLADOR`).
- `docs/guia-completa.md`: 16 secciones, con glosario y la explicación por dentro.
- **Releases (comprobado el 08-12-2026 con la API de GitHub):** versión `v1.0.0` «especs v1.0.0», publicada el 05-12-2026, no borrador ni preliminar, con `especs.zip` (171.749 B, sha256 `99b08554…`) en `https://github.com/ffelipecuevasc/especs/releases/download/v1.0.0/especs.zip`. El último commit sigue siendo `230869e`. La página enlaza a esa descarga indicando la versión.
- **Ojo con `/en/`:** la SKILL documenta siempre en español (regla 1 de `SKILL.md`). La página en inglés lo dice con claridad, para que nadie espere documentos en inglés.

## Diseño de la página (propuesta para aprobar en la tarea 1)
Patrones existentes de `DESIGN.md` 11.2, sin inventar otros sin documentarlos primero (11.1):
1. **Cabecera** alineada a la izquierda sobre `bg` con el campo de puntos y el halo (4.5), como Recursos: enlace «Más recursos» de vuelta, rótulo «Inteligencia Artificial», `<h1>` «especs: planifica tu proyecto web antes de pedirle a una IA que lo programe» (texto final a validar), bajada y `dl` de 3 datos (Para quién, Qué necesitas, Licencia).
2. **Cuerpo con índice** (patrón «Documento con índice», como Privacidad y las rutas): índice pegajoso a la izquierda desde 1.024 px y secciones con h2:
   1. El problema que resuelve.
   2. Qué es una skill (con una analogía para principiantes).
   3. Cómo trabaja: entrevista → diagnóstico de nivel → genera → valida.
   4. Los tres niveles (pequeño, mediano y complejo): tres tarjetas (aprobado).
   5. Qué te entrega: el árbol de carpetas.
   6. Instalación en Claude y en Claude Code.
   7. Tu primera vez, en 5 pasos (lista ordenada).
   8. Preguntas frecuentes (`<details>` nativo, sin JavaScript).
   9. Licencia, autoría y enlaces al repositorio y a la guía completa.
3. **Banda de cierre** opcional (7.8) con el llamado «Ver el repositorio en GitHub» (enlace externo con su aviso).

**Patrón nuevo que hay que documentar:** bloque de código (comandos de instalación y el árbol de carpetas). Propuesta: `<pre><code>` en IBM Plex Mono 400 de 14 px, fondo `surface`, contorno `border`, sin radio, desplazamiento horizontal propio y sin botón de copiar (evita JavaScript). Felipe lo aprueba y el agente entrega el bloque para `DESIGN.md` 11.2.

**Animaciones:** las de E210-I01 (ADR-129) en las secciones del cuerpo y las tarjetas de niveles; nunca en la cabecera ni en el índice pegajoso.

**Datos estructurados (propuesta):** `TechArticle` con `author` = la `Person` del sitio (`@id` de `src/content/seo/person.json`), `inLanguage` por idioma y `about` = la skill. Recursos sigue sin JSON-LD (ADR-122). Se decide en la tarea 1.

## Alcance
- ADR-130 aprobado antes de programar.
- Modelo: artículos con URL interna por idioma, sin romper los recursos existentes.
- Temática «Inteligencia Artificial» con el ícono de chip «AI» y el artículo como primer recurso.
- Página del artículo en `es-CL` y `en-US`, generada desde datos.
- Mapa de rutas, selector de idioma, sitemap, `check:i18n` y `verify:seo` al día.
- Bloques de `DESIGN.md` (11.2 y 11.11) para Felipe.

## Fuera de alcance
- Otros artículos de la bóveda (el resto de BL-09 sigue en backlog).
- Cambiar la SKILL o su repositorio.
- Cambios en la navbar o el pie: el artículo se llega desde Recursos.
- Scripts de cliente: la página no lleva JavaScript propio.

## Tareas
- [x] **Diseño de la solución (visto bueno de Felipe, 08-12-2026), en una lista corta:**
    - posición de la temática en «Más recursos» (supuesto: al final, después de Java);
    - forma del modelo de artículos (propuesta: en `page.json` una lista `articles` con `id`, textos por idioma y secciones, que genera la página y su entrada en el mapa, y en `items.json` el recurso id 34 con `kind: "article"` y la referencia al artículo en lugar de `url`);
    - composición de la página y bloque de código;
    - JSON-LD sí o no;
    - textos de la cabecera y de la tarjeta en `es-CL` (el agente redacta `en-US` y Felipe lo valida, ADR-017).
- [x] **Registrar ADR-130 y AT-172** con los textos de abajo, ajustados a lo aprobado (tramo A).
- [x] **Modelo (tramo A):** esquema de artículos en `content.config.ts`; `articleRoutes` en `routes.ts` (`/es/recursos/articulos/<id>/` ↔ `/en/resources/articles/<id>/`, slug sin traducir, ADR-025); la validación de rutas duplicadas cubre las nuevas.
- [x] **Enlace interno (tramo A):** `ResourceAction.astro` suma el caso «artículo»: enlace en la misma pestaña, al artículo del idioma activo, con «Leer» / «Read» y el título para lectores de pantalla; sin el aviso de enlace externo.
- [x] **Temática (tramo A):** grupo `inteligencia-artificial` con `logo: "ai-chip"` en `page.json`; ícono comprobado en claro y oscuro sobre la placa.
- [x] **Página del artículo (tramo B)** (`src/pages/es/recursos/articulos/[slug].astro` y su par en `/en/`, más sus componentes en `src/components/resources/`), con el contenido de la SKILL sacado del repositorio en el commit `230869e`, citado en la bitácora.
- [x] **Enlaces externos:** repositorio, guía completa y Releases (este último solo si se comprueba que existe); todos con el aviso de pestaña nueva.
- [x] **SEO y controles:** título, descripción y texto alternativo de la imagen Open Graph por idioma; sitemap con alternativas es/en y `x-default` como el resto (ADR-098); `check:i18n` y `verify:seo` reconocen el artículo y se prueba que fallan ante un caso roto.
- [x] **Revisión visual** con el protocolo de la épica en Recursos y en el artículo, más sin JavaScript y con movimiento reducido.
- [x] **Bloques para `DESIGN.md`** 11.2 (bloque de código y artículo en el patrón documento con índice) y 11.11 (temática nueva y página de artículo) en la bitácora.

## Archivos previstos
- Modificar: `src/content/resources/page.json`, `src/content/resources/items.json`, `src/content.config.ts`, `src/components/resources/resources-data.ts`, `ResourceAction.astro`, `ThemeGrid.astro` (si hace falta), `src/i18n/routes.ts`, `astro.config.mjs` (sitemap), `scripts/check-i18n.mjs`, `scripts/verify-seo.mjs`.
- Crear: `src/content/resources/articles.json` (tramo A); las dos páginas dinámicas del artículo y sus componentes (por ejemplo `ArticlePage.astro`, `ArticleHeader.astro` y `CodeBlock.astro`), y su JSON-LD si se aprueba.

## Criterios de aceptación (verificables)
- [x] «Más recursos» muestra «Inteligencia Artificial» / «Artificial Intelligence» con el ícono de chip «AI» en la placa de 44 px, «1 material» / «1 resource» y la tarjeta del artículo, en claro y oscuro.
- [x] La tarjeta lleva el chip de formato «Artículo» / «Article» y su enlace «Leer» / «Read» abre el artículo del mismo idioma en la misma pestaña.
- [x] `/es/recursos/articulos/especs/` y `/en/resources/articles/especs/` existen, se enlazan entre sí con el selector de idioma y están en el sitemap con sus alternativas.
- [x] El contenido explica la SKILL sin datos inventados: cada afirmación se puede rastrear al repositorio en `230869e`; lo no verificado (por ejemplo, Releases) no se publica como hecho.
- [x] La página en inglés avisa que la SKILL trabaja y documenta en español.
- [x] Sin JavaScript, todo el artículo se lee; con movimiento reducido, nada se anima.
- [x] Un `<h1>`, encabezados sin saltos, índice navegable con teclado y foco visible; contraste de `DESIGN.md` 4.4.
- [x] Los recursos existentes (descargas y enlaces externos) funcionan igual que antes.
- [x] Sin dependencias nuevas, sin scripts en línea nuevos ni hashes nuevos en `public/_headers`, CLS 0.
- [x] `pnpm build`, `pnpm check`, `pnpm lint`, `pnpm format:check`, `pnpm verify`, `pnpm check:i18n`, `pnpm verify:seo` y `pnpm check:redirects` sin errores.
- [x] Cumple la Definition of Done global.

## Verificación
- Comandos de arriba.
- Navegador de ADR-109 en local: Recursos y el artículo en la matriz de la épica, sin JavaScript y con movimiento reducido.
- Después del merge, PageSpeed Insights del artículo en producción (sin línea base previa: queda como la suya). Hecho el 08-12-2026 (ver «Resultado»).

## ADR a registrar (texto para `decisiones.md`)

### ADR-130 · Recursos: temática «Inteligencia Artificial», enlaces internos y páginas de artículo de la bóveda (sustituye en parte a ADR-079 y ADR-122)
- **Contexto:** E210-I02. Felipe quiere una temática de Inteligencia Artificial en «Más recursos» y una página que presente su SKILL especs. El modelo de la bóveda (ADR-079) prevé artículos, pero un recurso solo admite una URL externa o un archivo local, la misma para los dos idiomas (AT-172).
- **Decisión (de Felipe, 07-12-2026 y 08-12-2026):**
    - «Más recursos» suma, al final y después de Java, la temática «Inteligencia Artificial» / «Artificial Intelligence» con el ícono genérico `ai-chip` (chip con «AI», en `currentColor`) en la placa de ADR-069; no se usa el logo de Claude, porque las pautas de marca de Anthropic piden aprobación previa; el ícono lo creó Felipe junto con Claude en otro chat y es de su autoría, sin problema de licencia (dicho por Felipe, 08-12-2026);
    - los artículos viven en `src/content/resources/articles.json` y tienen página propia en `/es/recursos/articulos/<id>/` ↔ `/en/resources/articles/<id>/`, generada desde datos y con slug sin traducir (ADR-025); un artículo nuevo se agrega con datos, sin código de página;
    - un recurso de `items.json` lleva `url` o `article` (exactamente uno; `article` es el id de `articles.json` y el build falla si no existe); el de tipo artículo enlaza a su página en el idioma activo, en la misma pestaña y sin el aviso de enlace externo;
    - el primer artículo presenta la SKILL especs.
- **Sustituye en parte:** ADR-079 en el modelo de URL de los recursos (suma el enlace interno por idioma); ADR-122 en las temáticas de «Más recursos» (pasan a cuatro). El resto de ambos sigue vigente.
- **Consecuencias:** las páginas de artículo entran al mapa de rutas, al sitemap y a los controles; BL-09 queda abierto para los artículos siguientes; Felipe aplica en `DESIGN.md` 11.2 y 11.11 los bloques de la bitácora (ADR-033).
- **Origen:** E210-I02, decisión de Felipe, 07-12-2026 y 08-12-2026. **Estado:** Aceptada.

## Hallazgo a registrar (texto para `auditoria-tecnica.md`)

### AT-172 · El modelo de recursos prevé artículos pero no puede enlazar una página propia por idioma
- **Severidad:** Baja · **Estado:** Resuelto (E210-I02, 08-12-2026) · **Resuelve:** E210-I02
- **Evidencia:** `src/content.config.ts:774-787` (admite `kind: "article"`, pero `url` solo acepta `https://` o `/static/` y es única) y `src/components/resources/ResourceAction.astro` (solo descarga o abre en otra pestaña).

## Riesgos y notas
- **Marca:** cerrado (08-12-2026). La temática no usa el logo de Claude sino el ícono genérico `ai-chip`. El chip de tecnología «Claude» de la tarjeta es texto, como en los pasos de la ruta.
- **Contenido vivo:** la SKILL puede cambiar después del commit `230869e`. La página indica la versión o fecha de lo que describe y se revisa en una iteración de E210 cuando el repositorio cambie.
- **Tamaño:** es la iteración más grande de la épica hasta ahora; se hizo en dos tramos y un solo merge (sin `E210-I02b`). Con el tramo B, todos los controles quedan en verde.

## Cierre obligatorio
- [x] Actualizar estado en este archivo, en `epica.md`, en `_planificacion/README.md` y en `00_producto/registro-log.md`
- [x] Registrar hallazgos nuevos en `auditoria-tecnica.md` y decisiones nuevas en `decisiones.md`
- [x] Escribir la bitácora en `99_bitacora/`
- [x] Sugerir mensaje de commit (máx. 200 caracteres)

## Resultado (08-12-2026)
- Bitácora: `99_bitacora/2026-12-08_E210-I02.md` (fuentes del contenido, mediciones de primera pantalla, bloques para `DESIGN.md` 8, 11.2 y 11.11, y textos `en-US` para validar).
- **PageSpeed Insights del artículo (hecho, 08-12-2026, 15:37 GMT-3, Lighthouse 13.7.0, dicho por Felipe):** `/es/recursos/articulos/especs/`, móvil (4G lenta) 100 · 100 · 92 · 100 (rendimiento, accesibilidad, recomendaciones, SEO), LCP 1,5 s (el h1), CLS 0, TBT 0 ms; escritorio 100 · 100 · 92 · 100, LCP 0,4 s, CLS 0, TBT 0 ms. Cumple ADR-015 (LCP ≤ 2,5 s y CLS ≤ 0,1; INP no se mide en laboratorio). Sin línea base previa: queda como la suya. Recomendaciones (92) marca «errores del navegador en la consola» y problemas en el panel Issues; el único error de consola que se reproduce es el de AT-168, presente en todas las páginas revisadas (actualización de AT-168 del 08-12-2026). Que sea la única causa del 92 no está verificado.
- **Textos `en-US`:** aprobados por Felipe el 08-12-2026 (ADR-017), según la lista de la bitácora.
- **Sigue no verificado:** los pasos de instalación en Claude (requieren una cuenta con skills para probarlos; se publican tal como los dicen el `README.md` y las notas de `v1.0.0`) y el panel Issues de DevTools (Playwright no tiene acceso a él).
