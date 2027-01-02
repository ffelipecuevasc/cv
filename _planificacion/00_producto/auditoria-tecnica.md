# Auditoría técnica del sitio actual (referencia)

- **Fecha:** 28-09-2026.
- **Fuente auditada:** repositorio `ffelipecuevasc/cv`, rama `main`, commit `b49a5bb` (26-09-2026), en solo lectura.
- **Mediciones:** el hero se midió con Chromium sin cabeza sobre un servidor local. Se usó la fuente de respaldo porque Google Fonts no era accesible desde el entorno de auditoría.
- **Archivos excluidos:** `README.md`, `DESIGN.md` y `AGENTS.md` antiguos no se auditaron.

**Reglas del archivo:**
- Es de **solo agregar**. Los hallazgos resueltos se marcan como resueltos, indicando la iteración o ADR que los cerró; nunca se borran.
- Los hallazgos nuevos continúan la numeración desde AT-064.
- Todas las rutas y líneas citadas se refieren a `main` y se consultan con `git show main:<ruta>`.

Severidades: Crítica · Alta · Media · Baja. Estados: Abierto · Resuelto (con referencia).

---

## A. Inventario

- **Páginas (13):** `index.html` (919 líneas), `educacion.html` (640), `experiencia.html` (583), `desarrollador.html` (1.194), `docente.html` (699), `instructor.html` (940), `talento-digital.html` (768), `eventos.html` (363), `foro.html` (479), `recursos.html` (487), `contacto.html` (539), `agradecimiento.html` (372) y `404.html` (362).
- **JavaScript (ES modules, sin bundler):**
  - `static/js/paginas/*` (puntos de entrada);
  - `static/js/servicios/*` (tema, navegación, animación, resiliencia, reactividad, renderizado, filtros, sitio);
  - `static/js/datos/*` (contenido) y `static/js/config/*` (presentación);
  - motores: `hero.js`, `maquina-escribir.js`, `testimonios.js`, `portafolio.js`, `certificaciones.js`, `formacion.js`, `eventos.js`, `rutas.js`, `relatoria.js`, `comunidad.js`, `contacto.js`;
  - AOS vendorizado en `static/js/aos.js`.
- **CSS:**
  - `static/css/index.css` (736 líneas, fuente);
  - `static/css/tailwind.css` (84 KB, compilado y versionado);
  - `static/css/aos.css` (26 KB).
- **Imágenes:**
  - 10 SVG propios en `static/img/`;
  - 32 íconos SVG en `static/img/iconos/`;
  - 44 imágenes raster (webp y png) en `static/img/`, `logos/`, `portafolio/`, `testimonios/` y `eventos/`.
- **Descargables:**
  - `static/CV_Felipe_Cuevas_2026.pdf`;
  - `static/Certificado_REUF_Aprobados_Felipe_Cuevas_2026.pdf`;
  - 17 archivos en `static/recursos/` (PDF, TXT, YML), el mayor de 12 MB.
- **`package.json`:**
  - scripts `dev`, `serve`, `build`, `clean` y `verify` (linkinator);
  - devDependencies: tailwindcss ^3.4.19, @tailwindcss/forms, @tailwindcss/container-queries, http-server, linkinator, rimraf;
  - dependencies: aos ^2.3.4;
  - `engines.node` 24.16.0.
- **Tailwind:** `tailwind.config.js` con `darkMode: "class"`, paleta `orient` (50 a 950), `primary` #007EA7, `primary-vibrant` #00B0E8, `accent-gold` #f8cd46 y fuente `display` Lexend.
- **Despliegue:**
  - Cloudflare Pages por integración Git;
  - `_redirects` (2 reglas);
  - `functions/api/contacto.js` (Pages Function);
  - sin `_headers`, sin configuración de Wrangler y sin workflows de GitHub.
- **SEO:** `robots.txt`, `sitemap.xml` con 11 URLs, favicon `static/img/favicon.svg`; sin manifest.
- **Otros:**
  - `.claude/settings.json`;
  - `linkinator.config.json`;
  - `docs/linea-base/2026-08-12/resumen-lighthouse.md`;
  - `.idea/.gitignore`.

## B. Duplicación

### AT-002 · Armazón duplicado a mano en 13 páginas
- **Severidad:** Alta · **Estado:** Resuelto en E30-I06 (`BaseLayout` incluye `<head>`, navbar, menú móvil, pie y volver arriba; las páginas solo pasan su contenido) · **Resuelve:** E30-I01, E30-I04, E30-I05, E30-I06
- **Evidencia:** `<head>`, `<header>`, menú móvil, `<footer>` y botón volver arriba repetidos en los 13 HTML. Comparación normalizada: los headers solo difieren en el estado activo (`aria-current`), y el pie es idéntico en las 13.
- **Impacto:** cada cambio global exige 13 ediciones, con riesgo de divergencia.
- **Recomendación:** layout y componentes compartidos de Astro.
- **Avance (E30-I01):** el `<head>` vive solo en `BaseLayout.astro` y `Seo.astro`. Sigue abierto: header, menú móvil, pie y volver arriba (E30-I04 a E30-I06).
- **Avance (E30-I04):** el `<header>` con la navbar de escritorio vive solo en `Navbar.astro`, incluido por `BaseLayout`. Sigue abierto: menú móvil (E30-I05), pie y volver arriba (E30-I06).
- **Avance (E30-I05):** el menú móvil (`MobileMenuButton.astro` y `MobileMenuPanel.astro`) también vive en el layout y comparte la estructura de `nav-items.ts` con escritorio. Sigue abierto: pie y volver arriba (E30-I06).
- **Avance (E30-I06):** el pie (`Footer.astro`) y el botón de volver arriba (`BackToTop.astro`) viven en `BaseLayout`. Cierra el hallazgo; las páginas que faltan (incluida la 404, E160-I01) usan el mismo layout.

### AT-040 · Script en línea del `<head>` duplicado
- **Severidad:** Media · **Estado:** Resuelto en E20-I04 (movimiento sin guardián, ADR-045) y E30-I01 (script de tema único en `BaseLayout.astro`) · **Resuelve:** E30-I01, E20-I04
- **Evidencia:** `index.html` `<head>`. Hay un guardián que revela todo a los 1.500 ms si AOS no arranca y un script de tema anti-parpadeo, repetidos en cada página.
- **Impacto:** mantenimiento duplicado; el guardián existe solo por AOS.
- **Recomendación:** un único script de tema en el layout y un sistema de movimiento que no necesite guardián.

## C. Logotipo (debe preservarse)

**Comportamiento documentado:**
- **Ícono:** `static/img/favicon.svg` (48×48, `viewBox="-2 -2 52 52"`). Es una ventana de terminal con barra superior, dos puntos y chevrons `< >`, definida como máscara. Se pinta con un `div` de 32×32 px (`w-8 h-8`) usando `mask-image` y color de fondo `orient-600` (#00678A) en claro y `orient-400` (#0096C7) en oscuro, con transición de color de 300 ms (`index.html:287-289`).
- **Texto:** `<span data-maquina="logotipo">` con "Felipe Cuevas", `text-xl`, `font-bold`, `tracking-tight`, fuente Lexend, color `orient-950` (#00131D) en claro y blanco en oscuro. La separación con el ícono es `gap-3` (12 px) (`index.html:290-292`).
- **Efecto máquina de escribir:** no usa tipografía monoespaciada; es un efecto de tecleo sobre Lexend. Está implementado en `static/js/maquina-escribir.js`, `static/js/config/maquina-escribir.config.js` y `static/js/datos/maquina-escribir.datos.js`, con estilos en `static/css/index.css` (sección 18, líneas 596–676).
  - **Frases, en orden circular:** "Felipe Cuevas", "Instructor Dev", "Dev Full Stack", "Instructor IA". La primera debe coincidir con el marcado.
  - **Ritmo del logotipo:** arranque 1.400 ms; escritura 84 ms más variación aleatoria de 0 a 34 ms por carácter; borrado 42 ms por carácter; espera con la frase completa 3.600 ms; espera vacía 500 ms.
  - **Estructura:**
    - un `span.sr-only` con el nombre fijo, que es el nombre accesible;
    - un `span` invisible con la frase más larga, que reserva el ancho para que el CLS sea 0;
    - un `span` visible con el texto tecleado (`aria-hidden`);
    - todo con `white-space: nowrap`.
  - **Cursor:** pseudo-elemento de 0,07 em × 0,95 em en `currentColor`. Parpadea con 1,05 s `steps(1, end)` y queda fijo mientras se teclea.
  - **Pausa:** se detiene con la pestaña oculta (`visibilitychange`) o fuera de pantalla (IntersectionObserver).
- **`prefers-reduced-motion`:** el motor no arranca (`movimientoReducido()` en `static/js/servicios/animacion.js:24`), y una regla CSS deja el cursor fijo como segunda red. Sin JavaScript, el texto se ve estático.
- **Dependencias:** ninguna externa, salvo la fuente Lexend desde Google Fonts.

### AT-003 · Logotipo sin animación en la 404
- **Severidad:** Media · **Estado:** Resuelto en E160-I01 (11-11-2026, ADR-088): las 404 de la raíz, /es/ y /en/ usan `BaseLayout` y el componente `Logo`; verificado que el texto del renglón 2 cambia con el tiempo · **Resuelve:** E30-I03, E160-I01
- **Evidencia:** `404.html:87`, el `span` del logotipo no tiene `data-maquina="logotipo"`.
- **Impacto:** comportamiento inconsistente del logotipo.
- **Recomendación:** un único componente de logotipo para todas las páginas.
- **Avance (E30-I03):** un único componente `Logo.astro` en `BaseLayout`, con el mismo motor en todas las páginas que usan el layout. Sigue abierto hasta que la 404 por idioma use el layout (E160-I01).

### AT-009 · El logotipo no es un enlace
- **Severidad:** Baja · **Estado:** Resuelto en E30-I03 (enlace a la portada del idioma activo, P-03 aceptada en ADR-049) · **Resuelve:** E30-I03 (según P-03)
- **Evidencia:** el logotipo está envuelto en un `div` (`index.html:286`).
- **Impacto:** convención de usabilidad no cumplida.
- **Recomendación:** convertirlo en enlace a la portada del idioma activo si Felipe aprueba P-03.

## D. Barra de navegación actual

**Opciones exactas (idénticas en las 13 páginas):**
- **Escritorio:** Inicio (`index.html`) · Educación (`educacion.html`) · **Experiencia ▾** (botón con `aria-haspopup`, panel `#menu-experiencia`, `index.html:306`) con Resumen (`experiencia.html`), Desarrollador, Docente Universitario, Instructor REUF y Talento Digital · **Comunidad ▾** (panel `#menu-comunidad`) con Eventos, Foro y Recursos · Contacto. Además, el llamado a la acción "Descargar CV" (`index.html:345`).
- **Móvil:** botón hamburguesa `#mobile-menu-btn`. El menú `#mobile-menu` (`index.html:350`, con `inert` cuando está cerrado) contiene: Inicio, Educación, rótulo "Experiencia" (Resumen, Desarrollador, **Docente**, Instructor REUF, Talento Digital), rótulo "Comunidad" (Eventos, Foro, Recursos), Contacto y Descargar CV.
- **Estado activo:** `aria-current="page"` estático en el enlace hijo; el disparador padre recibe estilo de pastilla.

### AT-007 · El botón de apariencia está en el pie
- **Severidad:** Media · **Estado:** Resuelto en E30-I04 (botón de apariencia en la barra, `ThemeToggle.astro`) · **Resuelve:** E30-I04
- **Evidencia:** `#theme-toggle` en el pie (`index.html:898`).
- **Impacto:** no cumple D-08, que lo exige en la barra.
- **Recomendación:** ADR-021.

### AT-008 · Etiquetas inconsistentes entre menús
- **Severidad:** Media · **Estado:** Resuelto en E30-I06 (menú de escritorio, menú móvil y pie leen las mismas etiquetas de `nav-items.ts`; el pie incluye Recursos) · **Resuelve:** E30-I05, E30-I06
- **Evidencia:**
  - el menú móvil dice "Docente" (`index.html:360`) y escritorio "Docente Universitario";
  - la columna Explorar del pie usa "Certificaciones" para `educacion.html` (`404.html:261`) y "Experiencia" para `experiencia.html`, y no incluye Recursos.
- **Impacto:** confusión y traducción inconsistente.
- **Recomendación:** etiquetas únicas desde el diccionario de interfaz.
- **Avance (E30-I04):** las etiquetas del menú de escritorio salen del diccionario (`src/i18n/ui.ts`), con "Docente Universitario" como etiqueta única. Sigue abierto: menú móvil (E30-I05) y pie (E30-I06) deben usar las mismas claves.
- **Avance (E30-I05):** el menú móvil usa las mismas etiquetas que escritorio ("Docente Universitario") desde `nav-items.ts` y el diccionario. Sigue abierto: la columna de navegación del pie (E30-I06).
- **Avance (E30-I06):** el pie usa los 11 enlaces de `nav-items.ts`, incluido Recursos, con las mismas etiquetas que la navbar. Cierra el hallazgo.

### AT-010 · Desplegables sin cierre con Escape
- **Severidad:** Media · **Estado:** Resuelto en E30-I04 (patrón de divulgación con `aria-expanded`, Escape con retorno de foco, clic y foco fuera cierran; `src/scripts/navbar.ts`) · **Resuelve:** E30-I04
- **Evidencia:** apertura por `group-hover` y `group-focus-within` de CSS; `static/js/servicios/navegacion.js:55-73` solo sincroniza `aria-expanded`.
- **Impacto:** accesibilidad de teclado incompleta.
- **Recomendación:** patrón de botón de divulgación con Escape y retorno de foco.

### AT-011 · Menú móvil con altura máxima fija
- **Severidad:** Baja · **Estado:** Resuelto en E30-I05 (panel sin tope en px: crece con el contenido y se desplaza con `max-height: calc(100dvh - 76px)`) · **Resuelve:** E30-I05
- **Evidencia:** `static/js/servicios/navegacion.js:28` agrega `max-h-[800px]`.
- **Impacto:** riesgo de cortar ítems al crecer el menú o el texto en inglés.
- **Recomendación:** altura sin tope fijo.

## E. Hero de la portada

**Elementos (todos se conservan salvo ADR):**
- rótulo "Ingeniero Informático";
- conmutador de 3 perfiles (`#hero-conmutador`, `role="tablist"`, oculto sin JavaScript, perfil recordado en `localStorage` con la clave `perfil-hero`);
- `<h1>` con tres titulares superpuestos (Instructor, Docente, Desarrollador), cada uno con máquina de escribir en su parte destacada (frases en `maquina-escribir.datos.js`);
- párrafo por perfil;
- dos llamados a la acción por perfil ("Conoce mis programas" / "Conoce mi experiencia docente" / "Revisa mi portafolio", y "Revisa mi CV");
- 3 métricas por perfil;
- retrato `static/img/felipe_cuevas.webp` (420×560, `fetchpriority="high"` y `preload`);
- franja de 3 certificaciones (Oracle, AWS, Python Institute);
- 5 redes (LinkedIn, GitHub, REUF en chilefacilitadores.cl, correo, Discord).

**Interacciones:**
- cambio de perfil con fundido;
- máquina de escribir gobernada por el perfil visible;
- efectos hover en retrato, credenciales y redes.

### AT-001 · El hero no cabe en escritorio sin scroll
- **Severidad:** Crítica · **Estado:** Resuelto en E40-I01 (30-10-2026): el hero completo (barra + hero + 4 certificaciones + redes) cabe en las 4 áreas visibles de ADR-016, en ambos temas, idiomas y perfiles (48 casos); margen mínimo de 11 px en 1366×638 · **Resuelve:** E40-I01
- **Evidencia (medida):**
  - en todos los anchos de escritorio medidos, la barra mide 73 px;
  - el bloque barra + hero + certificaciones + redes termina en ~1.052 px en tema claro y ~1.101 px en oscuro;
  - la mayor área visible de la matriz de ADR-016 es de 950 px;
  - causas: retrato 3:4 de 555 px de alto (`max-w-[420px]`), `py-20` de `main` (80 px arriba y abajo, `index.html:380`), franja de certificaciones bajo el retrato con `mt-10`, y la columna de texto con métricas y redes apiladas.
- **Impacto:** no cumple D-09.
- **Recomendación:** rediseño estructural de la composición, no ajuste de espaciados.

### AT-012 · Contenido de la portada fuera de `<main>`
- **Severidad:** Alta · **Estado:** Resuelto en E40-I02 (30-10-2026): hero, franja de cifras y testimonios están dentro del único `<main>` de la portada; un solo `<h1>` y encabezados sin saltos (h1, h2, h2) · **Resuelve:** E40-I02
- **Evidencia:** `</main>` en `index.html:654`; la franja `#expertitud-metricas` (`:661`) y la sección de testimonios (`:732`) quedan fuera.
- **Impacto:** landmarks incorrectos para tecnologías asistivas.
- **Recomendación:** todo el contenido principal dentro de `<main>`.

### AT-013 · Insignias del hero con carga diferida y sobredimensionadas
- **Severidad:** Media · **Estado:** Resuelto en E40-I01 (30-10-2026): insignias con carga normal, WebP de 40 px y 80 px (1 a 3 KB) desde fuentes de 160 px en `src/assets/insignias/` (ADR-054); E170-I02 solo vuelve a medir · **Resuelve:** E40-I01, E170-I02
- **Evidencia:** `index.html:405-407`, imágenes con `loading="lazy"` sobre el pliegue; PNG de 400×400 (`insignia_oracle.png` 163 KB) mostrados a 40 px.
- **Impacto:** peso innecesario y retraso visual.
- **Recomendación:** carga normal, formato moderno y tamaño acorde.
- **Cierre (E170-I02, 13-11-2026):** confirmado al medir: las insignias del hero cargan con `loading="eager"`, en WebP de 40 y 80 px, y el LCP de la portada es de 0,93 s (local, móvil) y 0,92 s (preview). Sin cambios de código.

### AT-014 · Cifras inconsistentes de certificaciones
- **Severidad:** Media · **Estado:** Resuelto en E40-I01 (30-10-2026) para el hero: cifra derivada de `src/data/certifications.ts` con la regla de ADR-053 (hoy 11 → `+10`). La banda de Inicio (E40-I02, 30-10-2026) también la deriva de esa fuente, y el JSON-LD Person (E40-I03, 30-10-2026) genera `hasCredential` de ella (11 credenciales; `pnpm verify:seo` la compara con la cifra impresa) · **Resuelve:** E40-I01 (validación de Felipe)
- **Evidencia:** "Nueve certificaciones" (`index.html:527`), métrica "+10" (`:566`), franja "8+" (`:680`) y 9 credenciales en el JSON-LD Person.
- **Impacto:** credibilidad del CV.
- **Recomendación:** una sola cifra validada, derivada de los datos.

## F. Archivos excluidos

`README.md`, `DESIGN.md` y `AGENTS.md` del sitio actual quedan fuera del alcance y no se auditaron.

## G. Plan de Core Web Vitals

**Estado:**
- El archivo del proyecto (`Plan_de_Trabajo_-_felipecuevas_dev_-_SEP_2026.md`) es el plan de refactorización de septiembre. Sus etapas 0 a 6 están cerradas según el historial: commits `151ff75` (Etapa 1) a `c8e6a7a` (Etapa 6).
- El plan de CWV de agosto (Fases 0 a 5, hallazgos `H-01`…) está completado según Felipe, y producción vive con su resultado.

**Línea base de laboratorio (12-08-2026):**
- Rendimiento móvil de 53 a 58.
- Rendimiento de escritorio de 72 a 98.
- Accesibilidad de 91 a 96.
- Buenas prácticas de 77 (contacto) a 100.
- SEO de 91 a 92.

**Reexpresión en la arquitectura nueva:**
- La salida estática de Astro, las fuentes autoalojadas, los íconos SVG, el movimiento sin AOS, el CSS por página y la optimización de imágenes atacan las causas típicas del puntaje móvil.
- Los umbrales y la revisión de informes de Cloudflare quedan en ADR-015 y BL-01.

### AT-015 · Rendimiento móvil bajo en la línea base
- **Severidad:** Alta · **Estado:** Resuelto en E170-I02 (13-11-2026), en laboratorio; los datos de campo siguen en BL-01 · **Resuelve:** E170-I02
- **Evidencia:** `docs/linea-base/2026-08-12/resumen-lighthouse.md`, móvil entre 53 y 57 en casi todas las páginas (máximo 58, en `recursos.html`).
- **Impacto:** experiencia móvil y posicionamiento.
- **Recomendación:** medir el sitio nuevo contra ADR-015 y los informes de Cloudflare (BL-01).
- **Cierre (E170-I02, 13-11-2026):** las 26 URL en móvil y escritorio, sobre el build local (Lighthouse 13.6, rendimiento mínimo 99) y sobre la preview (PageSpeed Insights, mínimo 98 salvo una corrida aislada, AT-117), superan la línea base de agosto (móvil 53–58, escritorio 72–98) y los umbrales de ADR-015 (LCP ≤ 1,69 s local y ≤ 1,35 s en la preview; CLS ≤ 0,0004; TBT ≤ 10 ms). Tabla completa en `99_bitacora/2026-11-13_E170-I02.md`. Los valores de laboratorio no reemplazan los datos de campo de Cloudflare (BL-01).

### AT-035 · El plan cargado en el proyecto no es un plan de CWV con umbrales
- **Severidad:** Baja · **Estado:** Resuelto por ADR-015 (punto de control, 28-09-2026)
- **Evidencia:** el título del archivo del proyecto es "Plan de Trabajo — Refactorización felipecuevas.dev", sin umbrales de CWV.
- **Impacto:** la Definition of Done no tenía umbral explícito.
- **Recomendación:** umbrales fijados en ADR-015.

## H. Rendimiento, accesibilidad y SEO

### AT-006 · Sin hreflang ni metadatos por idioma
- **Severidad:** Alta · **Estado:** Resuelto en E40-I03 (30-10-2026) para la portada: metadatos y JSON-LD por idioma, `hreflang` y `x-default` verificados sobre `dist/`. Sitemap bilingüe (E180-I02) y comportamiento de `/` (E180-I03) siguen en sus iteraciones · **Resuelve:** E30-I01, E40-I03, E180-I02, E180-I03
- **Evidencia:** `lang="es"` (`index.html:3`), `og:locale` `es_CL` (`:14`), `inLanguage` `es-CL` (`:270`); no hay `hreflang` en ninguna página.
- **Impacto:** los buscadores no relacionarán las versiones de idioma.
- **Recomendación:** `hreflang` recíprocos con `x-default` (ADR-019).
- **Avance:** E10-I07 deja `lang="es-CL"` y `lang="en-US"` por página. Sigue abierto: faltan `hreflang`, `x-default` y metadatos por idioma.
- **Avance (E30-I01):** `hreflang` recíprocos es-CL / en-US con `x-default` a `/es/`, `og:locale` y `og:locale:alternate` por idioma. Sigue abierto: `inLanguage` del JSON-LD (E40-I03) y sitemap bilingüe (E180-I02).
- **Avance (E180-I03, 15-11-2026, verificado en la preview):** `/` responde 301 a `/es/` en un solo salto (ADR-098) y el sitemap lleva `x-default` en el `dist/` local. Con esto se cierra lo de E180 que quedaba en este hallazgo.
- **Avance (E40-I03):** JSON-LD Person y WebSite por idioma con `@id` compartidos e `inLanguage` `es-CL` / `en-US`; metadatos Open Graph por idioma con imagen de 1200 × 630 px y texto alternativo por idioma (ADR-055). `pnpm verify:seo` comprueba 90 puntos sobre `dist/` sin red. Resta lo propio de E180: sitemap bilingüe, `robots.txt` y la 301 de `/`.

### AT-016 · Fuente de íconos completa
- **Severidad:** Media · **Estado:** Resuelto en E20-I03 (componente `Icon.astro` con SVG en línea; sin Material Symbols, ADR-043) · **Resuelve:** E20-I03
- **Evidencia:** `index.html:36` carga Material Symbols Outlined con ejes `wght` 100–700 y `FILL` 0–1, para ~57 íconos distintos.
- **Impacto:** peso y bloqueo de render.
- **Recomendación:** íconos SVG en línea.

### AT-017 · Lexend con 7 pesos desde Google Fonts
- **Severidad:** Media · **Estado:** Resuelto en E20-I03 (Lexend solo en 700, autoalojada con la API de fuentes; sin Google Fonts, ADR-043) · **Resuelve:** E20-I03
- **Evidencia:** `index.html:34`.
- **Impacto:** solicitudes a terceros y peso.
- **Recomendación:** autoalojar los pesos necesarios.

### AT-032 · Imagen Open Graph única y pesada
- **Severidad:** Baja · **Estado:** Resuelto en E170-I02 (13-11-2026) · **Resuelve:** E30-I01, E170-I02
- **Evidencia:** `static/img/felipe_cuevas_cv.png` (350 KB, 1920×1080) en todas las páginas, solo en español.
- **Impacto:** vista previa lenta y no localizada.
- **Recomendación:** imagen por idioma optimizada.
- **Avance (E30-I01):** `Seo.astro` acepta `ogImage` por idioma (opcional; sin ella no se emite imagen y Twitter usa `summary`). Sigue abierto: imágenes por idioma optimizadas (E170-I02).
- **Cierre (E170-I02, 13-11-2026):** la imagen OG es un solo JPG de 100,7 KB (1200 × 630), sin texto que dependa del idioma (nombre y credenciales), con texto alternativo por idioma desde `Seo.astro` y `ogImageAlt`. `verify:seo` exige ≤ 200 KB por idioma (+2 controles).

### AT-033 · Imagen sin referencia
- **Severidad:** Baja · **Estado:** Resuelto en E170-I02 (13-11-2026) · **Resuelve:** E170-I02
- **Evidencia:** `static/img/logos/python_institute.png` no se referencia en HTML, JS ni CSS.
- **Impacto:** peso muerto.
- **Recomendación:** no migrarla.
- **Cierre (E170-I02, 13-11-2026):** `python_institute.png` no se migró: no está en `src/` ni en `dist/`. Solo queda en `static/img/logos/` del sitio antiguo, que se retira en E190-I03.

### AT-037 · Título y encabezado inconsistentes en recursos
- **Severidad:** Baja · **Estado:** Resuelto en E130-I01 (03-11-2026): `<title>` y `<h1>` dicen «Bóveda de recursos» / «Resource vault» (decisión de Felipe, ADR-079) · **Resuelve:** E130-I01
- **Evidencia:** `<title>` "Rutas de Aprendizaje" (`recursos.html:7`) frente a `<h1>` "Bóveda de Recursos" (`recursos.html:267`).
- **Impacto:** señal de SEO confusa.
- **Recomendación:** alinear con Felipe.

### AT-038 · Eventos sin datos estructurados
- **Severidad:** Baja · **Estado:** Descartado por ADR-077 (02-11-2026): la página Eventos no se migra y BL-03 queda descartado · **Resuelve:** backlog BL-03
- **Evidencia:** `eventos.html` no tiene JSON-LD.
- **Impacto:** oportunidad de resultados enriquecidos perdida.
- **Recomendación:** JSON-LD Event cuando se agende.

### AT-051 · Pares de color de los prototipos bajo el contraste AA
- **Severidad:** Media · **Estado:** Resuelto en E20-I01 (29-10-2026: tabla 4.4 recalculada, diferencia máxima 0,04; ningún par bajo AA) · **Resuelve:** E20-I01 (tokens corregidos en `DESIGN.md` v1, ADR-040)
- **Evidencia (calculada el 29-10-2026 con la fórmula de WCAG 2.2, componiendo la transparencia):**
  - claro: `#00131D` al 55 % sobre blanco (4,20:1) y sobre `#E4F3FF` (4,06:1), y al 50 % (3,57:1 y 3,47:1), en texto de 11,5 a 14 px (`prototipos/felipe-cuevas-ia.html:121`, `:209`, `:327`, `:450`);
  - claro: contorno de foco `#00B0E8` sobre blanco (2,51:1, se exige 3:1) (`:101`);
  - claro: estrellas `#F8CD46` con trazo `#D9AE2C` sobre blanco (1,52:1 y 2,09:1) (`:318`);
  - oscuro: texto blanco sobre avatar `#0096C7` (3,39:1) en 14 px (`prototipos/felipe-cuevas-ia-oscuro.html:324`).
- **Impacto:** incumplimiento de WCAG 2.2 AA (1.4.3 y 1.4.11) si se copian tal cual.
- **Recomendación:** opacidad mínima del 60 % para texto, foco `primary` en claro, trazo `gold-deep` en las estrellas y avatares sin `orient-400` (ADR-040).

### AT-052 · Controles de los prototipos bajo la zona táctil mínima
- **Severidad:** Baja · **Estado:** Resuelto en E20-I05 (`Button` mide 46 px y 44 px en la barra, `IconButton` 44 × 44 y la flecha 54 × 54; verificado en Chrome en ambos temas e idiomas, ADR-046) · **Resuelve:** E20-I05 (especificado en `DESIGN.md` v1, 7.2 y 7.3)
- **Evidencia:** el botón de apariencia (`.icon-btn`), el selector de idioma (`.lang`) y "CV (PDF)" (`!h-10`) miden 40 px de alto (`prototipos/felipe-cuevas-ia.html:53`, `:55`, `:131`).
- **Impacto:** `DESIGN.md` 7 exige una zona táctil de al menos 44 px.
- **Recomendación:** 44 × 44 px como mínimo en todos los controles.

### AT-053 · Selector de idioma de los prototipos como botones
- **Severidad:** Media · **Estado:** Abierto · **Resuelve:** E30-I04 (especificado en `DESIGN.md` v1, 7.2)
- **Evidencia:** el selector usa dos `<button>` con `aria-pressed` (`prototipos/felipe-cuevas-ia.html:135-138`).
- **Impacto:** ADR-001 exige que el cambio de idioma lleve a la página equivalente; un botón no es un enlace ni expone el destino.
- **Recomendación:** enlace a la ruta equivalente con `hreflang` y `lang`, e idioma actual marcado con `aria-current`.

## I. Dependencias externas

**Equivalentes en Astro:**
- AOS → movimiento propio (E20-I04).
- Google Fonts → fuente autoalojada (E20-I03).
- Material Symbols → SVG (E20-I03).
- Turnstile, Calendly y Giscus se mantienen (E140, E120).
- No se detectó analítica en el HTML. Si existe analítica de Cloudflare inyectada a nivel de zona, no fue verificada.

### AT-018 · AOS sin mantenimiento
- **Severidad:** Media · **Estado:** Resuelto en E20-I04 (utilidad propia `reveal.ts` con IntersectionObserver y CSS, sin dependencias; ADR-045) · **Resuelve:** E20-I04
- **Evidencia:** última publicación de `aos` en npm el 13-06-2022; vendorizado en `static/js/aos.js` y `static/css/aos.css` (26 KB), y además declarado en `package.json:28` sin usarse desde `node_modules`.
- **Impacto:** deuda y peso.
- **Recomendación:** reemplazo sin dependencias.

### AT-019 · Tailwind 3 con configuración JS y plugins
- **Severidad:** Media · **Estado:** Resuelto en E20-I02 (tokens de `DESIGN.md` en `@theme` de `src/styles/global.css`; antes, E10-I03 sin `tailwind.config.js`, ADR-029) · **Resuelve:** E10-I03, E20-I02
- **Evidencia:** `package.json:25` (tailwindcss ^3.4.19), `tailwind.config.js` (content `./*.html` y `./static/js/**/*.js`), plugins `forms` y `container-queries`; CSS compilado versionado.
- **Impacto:** no aplica al proyecto nuevo.
- **Recomendación:** Tailwind v4 con tokens en `@theme` (ADR-004).

### AT-020 · npm y versión de Node fija
- **Severidad:** Media · **Estado:** Resuelto en E10-I02 (ADR-028) · **Resuelve:** E10-I02
- **Evidencia:** `package-lock.json`; `package.json:6` fija `"node": "24.16.0"`.
- **Impacto:** contradice D-03.
- **Recomendación:** ADR-003.

### AT-041 · Node 26 pasará a LTS durante el proyecto
- **Severidad:** Media · **Estado:** Resuelto en E10-I02 por ADR-027 (migración a Node 26 agendada en BL-02) · **Resuelve:** backlog BL-02
- **Evidencia:** nodejs.org al 28-09-2026: v24 LTS (24.21.0); v26 en fase Current desde mayo de 2026.
- **Impacto:** la "Active LTS vigente" cambiará.
- **Recomendación:** reevaluar con ADR nuevo cuando ocurra.

### AT-050 · Dependencias externas y contenido ficticio en los prototipos
- **Severidad:** Media · **Estado:** Resuelto en E20-I01 y E20-I03 (`DESIGN.md` 12 documenta las exclusiones; los prototipos no llegan a `dist/` y Prettier, ESLint y Tailwind no los procesan); y E20-I03 verificó cero solicitudes externas en `dist/` (fuentes en `_astro/fonts`) · **Resuelve:** E20-I01 (documentado en `DESIGN.md` v1, 12) y E20-I03 (verificación de cero solicitudes externas)
- **Evidencia:** los prototipos cargan Cinzel y Josefin Sans desde Google Fonts (`prototipos/felipe-cuevas-ia.html:9-11`), Tailwind Play CDN 3.4.17 con configuración en línea (`:12-28`) y un retrato de Unsplash (`:174`). Sus textos, cifras, empresas, correo y testimonios son ficticios (por ejemplo `:153`, `:194`, `:390`).
- **Impacto:** copiarlos contradiría E20-I03, ADR-004 y ADR-029, y publicaría contenido falso.
- **Recomendación:** tomar de los prototipos solo el diseño; contenido desde `main`, Tailwind 4 local y fuentes autoalojadas (ADR-041).

## J. Internacionalización

### AT-026 · Texto incrustado en JavaScript y funciones
- **Severidad:** Alta · **Estado:** Abierto · **Resuelve:** E30-I02 y cada épica de página
- **Evidencia (estimación heurística):**
  - ~2.000 palabras en `static/js/datos/*` y `config/*`: testimonios 459, recursos 428, formación 272, rutas 217, certificaciones 196, portafolio 155, eventos 107, entre otros;
  - ~170 palabras en `functions/api/contacto.js`;
  - mensajes en `static/js/servicios/*` y `contacto.js`;
  - ~3.300 palabras en el HTML (el `<main>` más ~81 del armazón), más `aria-label`, `alt` y `placeholder`.
- **Impacto:** ~5.800 palabras por traducir; riesgo de dejar textos sin traducir.
- **Recomendación:** modelo de contenido bilingüe con validación de paridad (E30-I02).
- **Avance:** E30-I02 creó el modelo y la validación de paridad. Textos migrados: la portada (E40) y la página de Educación (E50-I01 y E50-I02, 31-10-2026: formación en `src/content/education/` y textos de certificaciones es/en en `src/data/certifications.ts`). El hallazgo sigue abierto hasta que lo hagan las demás páginas.
- **Avance (E30-I02):** modelo bilingüe con `localized()` en `src/content.config.ts`: una entrada sin uno de los idiomas hace fallar `pnpm build`; diccionario tipado del armazón en `src/i18n/ui.ts`. Sigue abierto: migrar los textos de `static/js/datos/`, `config/` y de la función de contacto en cada épica de página.

### AT-027 · Giscus con idioma fijo
- **Severidad:** Media · **Estado:** Resuelto en E120-I01 (02-11-2026): `data-lang` sale del idioma de la página (`es` en `/es/foro/`, `en` en `/en/forum/`) con el mismo término `foro-general` (ADR-022, ADR-078); `verify:seo` lo comprueba · **Resuelve:** E120-I01
- **Evidencia:** `static/js/config/comunidad.config.js:17` (`idioma: "es"`); término `foro-general` en `foro.html:289`.
- **Impacto:** interfaz en español dentro de `/en/`.
- **Recomendación:** idioma por página y término compartido (ADR-022).

### AT-028 · Claves de `localStorage` que deben conservarse
- **Severidad:** Media · **Estado:** Resuelto en E130-I01 (03-11-2026): `theme` (E30-I01), `perfil-hero` (E40-I01) y `rutas-progreso` (E130-I01) se conservan con el formato de main · **Resuelve:** E30-I01, E40-I01, E130-I01
- **Evidencia:** `theme` (`static/js/servicios/tema.js`), `perfil-hero` (`static/js/config/perfiles.config.js:10`) y `rutas-progreso` (`static/js/config/rutas.config.js:10`).
- **Impacto:** los visitantes perderían sus preferencias y su progreso.
- **Recomendación:** ADR-023.
- **Avance (E30-I01):** la clave `theme` se conserva con los mismos valores (`dark`/`light`) en el script de tema. Siguen `perfil-hero` (E40-I01) y `rutas-progreso` (E130-I01).
- **Avance (E130-I01, 03-11-2026):** `rutas-progreso` conserva el formato `{"ruta": [ids numéricos]}`; la página solo lee y escribe `desarrollo-web-ia` y nunca borra las demás claves (python, empleabilidad, java), aunque ya no se muestren (ADR-079). Probado con un valor precargado.
- **Avance (E40-I01, 30-10-2026):** `perfil-hero` se conserva con los mismos valores (`instructor`, `docente`, `desarrollador`) y `?perfil=` se lee y se refleja con `replaceState`; `?perfil=` prevalece sobre la clave y un valor inválido se ignora. Falta `rutas-progreso` (E130-I01).

### AT-034 · Descargables pesados y solo en español
- **Severidad:** Media · **Estado:** Resuelto en E130-I02 (03-11-2026) para Recursos: las 15 descargas muestran tipo y peso, y en /en/ el aviso «In Spanish»; la traducción de los PDF sigue en BL-04, y el CV y el certificado REUF quedan como están · **Resuelve:** E130-I02, BL-04
- **Evidencia:** `static/recursos/python/taller-despliegue-plataforma-google-cloud.pdf` (12 MB), `static/recursos/empleabilidad/manual-optimizar-perfil-linkedin.pdf` (6,1 MB); CV y certificado REUF solo en español.
- **Impacto:** experiencia en `/en/` y consumo de datos.
- **Recomendación:** aviso de idioma y peso visible (ADR-017).

## K. Tema claro/oscuro

**Existe hoy:**
- estrategia de clase `dark` en `<html>`;
- preferencia guardada en `localStorage` con la clave `theme`, con respaldo en `prefers-color-scheme`;
- script en línea en el `<head>` para evitar parpadeo, protegido ante almacenamiento bloqueado;
- servicio `static/js/servicios/tema.js`, que emite el evento `tema:cambiado` (lo usa Giscus);
- transición de 400 ms con la clase `theme-transitioning`;
- botón "Apariencia" en el pie.

**Cobertura:** AT-007 y AT-040.

## L. Migración de URLs y SEO

**Mapa de URLs (las URLs actuales son rutas limpias; también responden con `.html`):**

| URL actual | Nueva `es-CL` | Nueva `en-US` |
|---|---|---|
| `/` | `/es/` | `/en/` |
| `/educacion` | `/es/educacion` | `/en/education` |
| `/experiencia` | `/es/experiencia` | `/en/experience` |
| `/desarrollador` | `/es/desarrollador` | `/en/developer` |
| `/docente` | `/es/docente` | `/en/lecturer` |
| `/instructor` | `/es/instructor` | `/en/instructor` |
| `/talento-digital` | `/es/talento-digital` | `/en/talento-digital` |
| `/eventos` | 404, sin redirección (ADR-077, 02-11-2026) | — |
| `/foro` | `/es/foro` | `/en/forum` |
| `/recursos` | `/es/recursos` | `/en/resources` |
| `/contacto` | `/es/contacto` | `/en/contact` |
| `/agradecimiento` (noindex) | `/es/agradecimiento` | `/en/thank-you` |
| `/comunidad`, `/comunidad.html` | `/es/foro` (301 directo, sin cadena) | — |
| 404 | 404 por idioma | 404 por idioma |
| `/static/...` (PDF, TXT, YML, imágenes enlazables) | misma ruta | misma ruta |

**Reglas:**
- Cada URL actual y su variante `.html` responden 301 a su versión `/es/`, en un solo salto.
- `/` responde 301 a `/es/` (ADR-019).
- `hreflang` recíprocos con `x-default` a `/es/`.
- Canónica propia por idioma.
- Sitemap bilingüe generado en el build.

### AT-004 · La 404 usa rutas relativas
- **Severidad:** Alta · **Estado:** Resuelto en E160-I01 (11-11-2026, ADR-088 y ADR-089): las tres 404 no tienen ninguna URL relativa (`verify:seo` lo comprueba) y se probaron a uno, dos y tres niveles de profundidad con una emulación de Cloudflare; falta la prueba en workers.dev · **Resuelve:** E160-I01
- **Evidencia:** `404.html:37` (`static/css/tailwind.css`) y `:98` (`index.html`) son relativas.
- **Impacto:** en una ruta inexistente anidada (por ejemplo `/a/b`) los estilos y enlaces fallan; será más frecuente con `/es/` y `/en/`.
- **Recomendación:** rutas absolutas y 404 por idioma.

### AT-005 · Enlaces internos con `.html` frente a canónicas limpias
- **Severidad:** Media · **Estado:** Resuelto en E180-I01 (14-11-2026) · **Resuelve:** E30-I02, E180-I01
- **Evidencia:** la navegación enlaza `index.html`, `educacion.html`… (`404.html:98`), mientras canónicas y sitemap usan rutas sin `.html`.
- **Impacto:** posible salto de redirección en cada navegación interna (no verificado en producción).
- **Recomendación:** enlaces internos siempre a la ruta canónica.
- **Avance (E30-I02):** el mapa de rutas (`src/i18n/routes.ts`) genera todas las rutas internas con barra final y sin `.html`, y el build falla si alguna lleva `.html`; en `dist/` no queda ningún `href` con `.html`. 
- **Avance (E180-I01, 14-11-2026, verificado en la preview):** las 10 páginas con `.html` y `/index.html` redirigen con un 301 a su destino con barra (ADR-093). Resuelto; la variante `/educacion/` queda en AT-127.

### AT-030 · Sitemap manual y desactualizado
- **Severidad:** Baja · **Estado:** Resuelto en E150-I01 (07-11-2026, ADR-086) en lo que toca a agradecimiento: las páginas nuevas llevan `noindex, follow` y su ruta es interna, así que queda fuera del sitemap que se genere (confirmado en E180-I02). La generación del sitemap con `hreflang` y el `robots.txt` siguen en E180-I02 (AT-103) · **Resuelve:** E180-I02, E150-I01
- **Evidencia:** `sitemap.xml:5` (`lastmod` 2026-08-13), sin alternativas de idioma; `robots.txt:5` bloquea `/agradecimiento`.
- **Impacto:** señales de SEO desactualizadas.
- **Recomendación:** sitemap generado con `hreflang`.
- **Nota (E155-I01, 07-11-2026):** cierre parcial en E150-I01: agradecimiento queda `noindex, follow` y fuera del sitemap por ser ruta interna. El sitemap con `hreflang` y el `robots.txt` se completan en E180-I02, que además debe respetar `internalRoutes` (las páginas `thankYou` no van en el sitemap) y resolver AT-103.

### AT-031 · Redirección existente que debe preservarse
- **Severidad:** Media · **Estado:** Resuelto en E180-I01 (14-11-2026) · **Resuelve:** E180-I01
- **Evidencia:** `_redirects` contiene `/comunidad.html → /foro` y `/comunidad → /foro` (301).
- **Impacto:** enlaces compartidos antiguos.
- **Recomendación:** redirigir directo a `/es/foro`, sin cadena.
- **Avance (E180-I01, 14-11-2026, verificado en la preview):** `/comunidad` y `/comunidad.html` dan un 301 directo a `/es/foro/` (ADR-093).

### AT-043 · Rutas públicas de descargables
- **Severidad:** Alta · **Estado:** Resuelto en parte: el certificado REUF se sirve desde `public/static/` con la misma URL desde E90-I01 (01-11-2026), como el CV desde ADR-050, y los 15 archivos de `static/recursos/**` desde E130-I01 y E130-I02 (03-11-2026, idénticos en bytes y comprobados en `verify:seo`); en la preview, 23 archivos de `/static/` responden 200 (E180-I01, 14-11-2026, verificado); falta repetirlo tras el cutover (E190-I01) · **Resuelve:** E90-I01 (certificado), E130-I02, E180-I01
- **Evidencia:** `static/CV_Felipe_Cuevas_2026.pdf`, `static/Certificado_REUF_Aprobados_Felipe_Cuevas_2026.pdf` y `static/recursos/**`, enlazados desde el sitio y probablemente compartidos fuera de él (no verificado).
- **Impacto:** enlaces externos rotos tras el cutover.
- **Recomendación:** servirlos desde las mismas rutas en `public/static/`.

## M. Seguridad y privacidad básica

**Estado actual:**
- **Destino del formulario:** `POST` a `functions/api/contacto.js`. La función valida Turnstile en el servidor y envía con la API de correo de Cloudflare.
- **Secretos:** se leen de variables de entorno (`CF_ACCOUNT_ID`, `CF_EMAIL_TOKEN`, `TURNSTILE_SECRET_KEY`, `CONTACTO_DESTINO`). No hay claves privadas en el repositorio.
- **Clave pública:** la de Turnstile está en `contacto.html:327`, lo que es correcto.

### AT-021 · Permisos del agente contradicen las decisiones nuevas
- **Severidad:** Alta · **Estado:** Resuelto en E10-I06 (27-10-2026): `.claude/settings.json` nuevo con PNPM permitido y commit, push, merge, npm, yarn, bun y npx denegados (ADR-033) · **Resuelve:** E10-I06
- **Evidencia:** `.claude/settings.json` permite `Bash(npm run build)` y deja `git commit` en `ask`.
- **Impacto:** contradice D-03 y D-12.
- **Recomendación:** reemplazarlo (E10-I06).

### AT-022 · Política de `.idea/` incoherente
- **Severidad:** Baja · **Estado:** Resuelto en E10-I05 (ADR-031) · **Resuelve:** E10-I05
- **Evidencia:** `.gitignore:22` ignora `.idea/`, pero `.idea/.gitignore` está versionado.
- **Impacto:** configuración ambigua del IDE.
- **Recomendación:** ADR de versionado de `.idea/`.

### AT-023 · Sin cabeceras de seguridad propias
- **Severidad:** Media · **Estado:** Resuelto en E170-I03 (13-11-2026) · **Resuelve:** E170-I03
- **Evidencia:** no existe `_headers`; configuración de zona no verificada.
- **Impacto:** sin CSP ni políticas de referer y permisos definidas por el proyecto.
- **Recomendación:** `_headers` con CSP compatible.
- **Avance (E170-I03, 13-11-2026):** CSP y cabeceras redactadas (ADR-092) y probadas en local con Chromium: 0 violaciones en las 26 URL. Sigue abierto hasta que Felipe pegue `public/_headers`, despliegue la preview y verifique las cabeceras reales.
- **Cierre (E170-I03, 13-11-2026):** `public/_headers` presente con CSP estricta, `Referrer-Policy`, `Permissions-Policy`, `X-Content-Type-Options` y caché de un año en `/_astro/*` (ADR-092). Verificado: `verify:seo` 970/970, MDN HTTP Observatory A+ 115/100 y SecurityHeaders A (14-11-2026 00:19 UTC); el único faltante es HSTS (AT-122).

### AT-024 · Terceros y envío de nombres a un servicio externo
- **Severidad:** Media · **Estado:** Resuelto en E170-I03 (13-11-2026) · **Resuelve:** E140-I01, E40-I02, E170-I03
- **Evidencia:**
  - Calendly (`contacto.html:365`) carga su widget al abrir la página;
  - `static/js/servicios/resiliencia.js:39` envía el `alt` (nombre de la persona) a `ui-avatars.com` cuando falla una foto;
  - también se usan Turnstile, Giscus y Google Fonts.
- **Impacto:** privacidad y peso.
- **Recomendación:** Calendly bajo demanda y respaldo local sin terceros.
- **Avance (E170-I03, 13-11-2026):** la CSP permite solo los orígenes de Turnstile, Calendly y Giscus (ADR-092) y no hay terceros de más: en las 26 URL no se contactó ningún otro origen. Sigue abierto hasta la prueba en la preview.
- **Cierre (E170-I03, 13-11-2026):** con la CSP de ADR-092 solo se permiten los orígenes de Turnstile, Calendly y Giscus; los demás puntos ya estaban resueltos (ui-avatars retirado en E40-I02; Calendly por clic y Turnstile al primer foco en E140-I01). Verificado: 0 violaciones en 26 URL en local. Dicho por el desarrollador: recorrido de las páginas con la consola sin violaciones y envío real del formulario hasta Agradecimiento.

### AT-025 · Testimonios con datos personales
- **Severidad:** Media · **Estado:** Resuelto (E190-I01 Fase 2, 15-11-2026): riesgo aceptado por Felipe · **Resuelve:** E40-I02, BL-06
- **Evidencia:** 12 fotos en `static/img/testimonios/` con nombres en `testimonios.datos.js`.
- **Impacto:** consentimiento por validar; la traducción altera citas de terceros.
- **Recomendación:** ADR-017 (indicación "traducido del español") y confirmación de consentimiento.
- **Cierre (E190-I01, 15-11-2026, dicho por Felipe):** los 12 testimonios son recomendaciones públicas de su LinkedIn y ya estaban en `main`. Felipe acepta el riesgo de publicar nombres y fotos; cierra BL-06 y AT-025.
### AT-029 · Función de contacto ligada a Pages
- **Severidad:** Media · **Estado:** Resuelto en E140-I02 (06-11-2026): la función se reescribió como Worker en `src/worker/`, solo para `/api/*` (ADR-084); falta que Felipe aplique el bloque de `wrangler.jsonc` y cargue los secretos · **Resuelve:** E10-I09, E140-I02
- **Evidencia:** `functions/api/contacto.js` usa el formato de Pages Functions; la guía oficial indica compilarla o reescribirla para Workers.
- **Impacto:** trabajo adicional según D-14; los secretos deben reconfigurarse.
- **Recomendación:** resolver D-14 antes de E140-I02.

### AT-047 · Sin política de privacidad ni consentimiento en el formulario de contacto
- **Severidad:** Alta · **Estado:** Resuelto en lo técnico por E140-I01 (checkbox), E140-I02 (consentimiento y evidencia en el servidor) y E155-I01 (política publicada, 07-11-2026, ADR-087). Queda la validación del texto por un especialista antes del cutover (BL-08, AT-105) · **Resuelve:** E140-I01, E140-I02, E155-I01
- **Evidencia:**
  - el formulario `contacto.html:289-354` (`<form id="contacto-formulario" method="POST">`) pide datos personales (`nombre` en `:294`, `email` en `:300`, `asunto` en `:305` y `mensaje` en `:309`), con Turnstile en `:326` y el botón de envío en `:349`, pero no tiene checkbox de consentimiento ni enlace a una política;
  - el sitio actual no tiene página de privacidad: no hay archivo de privacidad en la raíz de `main` (`git ls-tree --name-only main`) y el pie (`contacto.html:376` en adelante) no la enlaza;
  - el sitio trata datos con terceros: Turnstile, Calendly, Giscus (GitHub) y almacenamiento local (AT-024, AT-028).
- **Impacto:** la Ley 21.719 entra en vigor el 1 de diciembre de 2026; sin política ni registro del consentimiento, el sitio no informa los tratamientos ni puede demostrar la aceptación.
- **Recomendación:** ADR-035 y épica E155 (política bilingüe con versión y fecha de vigencia), enlace en el pie, checkbox obligatorio en el formulario y registro del consentimiento en la función de envío. El texto lo valida un especialista externo antes del cutover.

## N. Riesgos de la migración

### AT-036 · El criterio antiguo para verificar AGENTS.md ya no sirve
- **Severidad:** Media · **Estado:** Resuelto en E10-I06 (27-10-2026): en Claude Code 2.1.311 la línea de arranque no es visible y la carga se confirmó preguntando al agente; en Antigravity ACP 1.3.0 la regla se observó activa, aunque su documentación oficial no confirma la lectura de `AGENTS.md` · **Resuelve:** E10-I06
- **Evidencia:** el plan de septiembre proponía verificar con `/memory`. Según el changelog de Claude Code 2.1.277 y la documentación del mod `agents-md`, `AGENTS.md` no aparece en `/memory` ni en `/context`.
- **Impacto:** falsa conclusión de que no se cargó.
- **Recomendación:** verificar con la línea de arranque o preguntando al agente (ADR-024).

### AT-039 · Estado de eventos dependiente de la fecha
- **Severidad:** Media · **Estado:** Resuelto por ADR-077 en E110-I01 (02-11-2026): la página Eventos sale del sitio, así que no hay estado que calcular · **Resuelve:** E110-I01
- **Evidencia:** `static/js/eventos.js` calcula "Próximo" o "Finalizado" comparando con la fecha actual.
- **Impacto:** con salida estática, calcularlo solo en el build dejaría estados obsoletos.
- **Recomendación:** estado base en el build y recálculo en el cliente.

### AT-042 · Previews de la sub-rama y configuración de producción
- **Severidad:** Media · **Estado:** Resuelto en E10-I09 (Worker separado, ADR-037) · **Resuelve:** E10-I09
- **Evidencia:** la configuración de compilación de Pages es por proyecto (no verificado en el panel de Felipe). El proyecto nuevo usa otro comando (`pnpm build`) y otro directorio de salida (`dist/`).
- **Impacto:** cambiar la configuración del proyecto Pages actual podría afectar las compilaciones de producción.
- **Recomendación:** proyecto de Cloudflare separado para la rama (propuesta P-01).

**Otros riesgos de convivencia de la rama con `main` hasta el cutover:**

| Riesgo | Mitigación |
|---|---|
| Contenido nuevo publicado en `main` durante la migración | Revisión con `git log main --not HEAD` en E190-I01 |
| Edición accidental de archivos antiguos | Regla de solo lectura en `AGENTS.md` |
| Escaneo de HTML antiguos por Tailwind | Fuentes restringidas a `src/` (E10-I03) |
| Pérdida de URLs | E180 |
| Regresión del logotipo | Especificación exacta en `DESIGN.md` y comparación lado a lado en E30-I03 |

### AT-044 · TypeScript 7 no es compatible con las herramientas de calidad
- **Severidad:** Baja · **Estado:** Abierto (mitigado en E10-I04) · **Resuelve:** se reevalúa en cada subida de versión
- **Evidencia:** al 27-10-2026, `typescript` 7.0.2 es la versión `latest`, pero `@astrojs/check` 0.9.12 declara peer `typescript ^5.0.0 || ^6.0.0` y `typescript-eslint` 8.72.x declara `typescript >=4.8.4 <6.1.0` (registry.npmjs.org).
- **Impacto:** instalar TypeScript 7 rompería `pnpm check` y `pnpm lint`.
- **Recomendación:** fijar `typescript` 6.0.3 (ADR-030) y subir a 7.x con un ADR nuevo cuando ambos paquetes lo admitan.

### AT-045 · Límites de las reglas `deny` de Claude Code
- **Severidad:** Media · **Estado:** Abierto (mitigado en E10-I06) · **Resuelve:** revisión continua; se reevalúa con cada cambio de `.claude/settings.json`
- **Evidencia:** las reglas `Bash(...)` y `PowerShell(...)` comparan el texto del comando por prefijo: variantes como `git -C . commit`, `cmd /c npm ...` o un script que invoque esos comandos no calzan con el patrón. `Edit(...)` no impide escribir el mismo archivo desde la shell. Las pruebas de E10-I06 corrieron con Claude Code en "auto mode on", donde un clasificador automático decide muchas aprobaciones que en el modo predeterminado pedirían confirmación. En la prueba de `npm --version`, el agente se negó por `AGENTS.md` y la regla `Bash(npm *)` no se ejercitó.
- **Impacto:** los permisos son una barrera de conveniencia, no de seguridad; en modo automático, acciones en `ask` (por ejemplo `pnpm add`, `git add` o `rm`) pueden ejecutarse sin que Felipe las confirme.
- **Recomendación:** trabajar en el modo de permisos predeterminado (no en modo automático) y mantener `AGENTS.md` como regla principal. Revisar `git status` antes de cada commit. No guardar secretos en la carpeta del proyecto.

### AT-046 · La redirección provisoria de `/` no es una 301
- **Severidad:** Media · **Estado:** Abierto (mitigado en E10-I07) · **Resuelve:** E180-I03
- **Evidencia:** `redirects: { '/': '/es/' }` en `astro.config.mjs` genera `dist/index.html` con `<meta http-equiv="refresh" content="0;url=/es/">`, `noindex` y canónica a `/es/`. Un sitio estático sin adaptador no emite códigos HTTP 301 desde Astro.
- **Impacto:** ADR-019 exige una 301. Si la rama se publica en producción sin E180-I03, `/` respondería 200 con meta refresh, lo que es más lento y menos claro para buscadores.
- **Recomendación:** en E180-I03, declarar la 301 de `/` en la plataforma que resuelva P-01 (por ejemplo `_redirects`), con consulta previa a Felipe, y decidir si se conserva el `dist/index.html` como respaldo.

### AT-048 · URL de workers.dev pública sin noindex verificado
- **Severidad:** Media · **Estado:** Resuelto en E190-I04 (24-11-2026): `workers_dev: false` desplegado y `https://felipecuevas-dev.felipe-cuevas.workers.dev/es/` responde 404 `text/plain` de 17 bytes (ADR-101, ADR-106) · **Resuelve:** E190-I01
- **Evidencia:** la documentación de Worker Previews (24-09-2026) indica que las URL son públicas por defecto y que las de *preview* envían `X-Robots-Tag: noindex`; no se verificó que la URL de producción del Worker en workers.dev (`felipecuevas-dev.<subdominio>.workers.dev`) envíe esa cabecera.
- **Impacto:** tras el cutover, el sitio quedaría duplicado en workers.dev y podría indexarse.
- **Verificación (28-10-2026):** `curl -I https://felipecuevas-dev.felipe-cuevas.workers.dev/es/` responde 200 **sin** `X-Robots-Tag`. `wrangler.jsonc` tiene `workers_dev: true` (URL activa a propósito hasta el cutover) y `preview_urls: false` (sin URL por versión, lo que reduce la superficie).
- **Recomendación:** en E190-I01, pasar `workers_dev` a `false` o asegurar `noindex` en esa URL, con consulta previa a Felipe.
- **Decisión (E190-I01, 15-11-2026, de Felipe, dicha por el desarrollador):** la URL de workers.dev sigue activa durante el ensayo. Apagarla (`workers_dev: false`) o darle `noindex` es un paso del cutover y se planifica en E190-I02, con su reversa. `wrangler.jsonc` lo edita solo Felipe (ADR-033). El estado de `X-Robots-Tag` en la preview se registra en la Fase 2 de E190-I01.
- **Avance (23-11-2026):** el bloque del paso 9b (`"workers_dev": false`, sin declarar `preview_urls`) quedó entregado a Felipe para la rama corta `config-workers-dev-off` (ADR-106, `E190-I04-verificacion-post-cutover.md`). Sigue **abierto** hasta comprobar que workers.dev ya no responde el sitio tras el despliegue.
- **Cierre (24-11-2026, E190-I04):** comprobado por el agente con `curl` (solo lectura): `https://felipecuevas-dev.felipe-cuevas.workers.dev/es/` → `404 text/plain; charset=UTF-8`, 17 bytes; `wrangler.jsonc` en `main` (`17135e9`) tiene `"workers_dev": false` y no declara `preview_urls` (`wrangler.jsonc:17`). Solo se probó `/es/`. **No verificado:** que el panel (Domains & Routes) muestre workers.dev deshabilitado.
- **Verificación (E190-I01 Fase 2, 15-11-2026, `curl -I`):** `https://felipecuevas-dev.felipe-cuevas.workers.dev/es/` responde 200 **sin `X-Robots-Tag`**; tampoco lo traen `/robots.txt`, `/en/` ni `/x`. La URL sigue activa y indexable hasta que E190-I02 decida `workers_dev: false` o `noindex`.
- **Decisión (E190-I02, 15-11-2026, ADR-101, de Felipe):** `"workers_dev": false` en un commit posterior al cutover (~48 h), con reversa `true`. La documentación oficial (06-11-2026) no ofrece `noindex` para workers.dev. Bloque exacto en `E190-I02-procedimiento-cutover.md`, sección 7. Se verifica en E190-I04.
### AT-049 · `public/.gitkeep` se publica en el sitio
- **Severidad:** Baja · **Estado:** Resuelto en E20-I03 (se eliminó `public/.gitkeep` y la carpeta vacía; las fuentes viven en `src/assets/fonts/`, y `dist/` ya no publica el archivo) · **Resuelve:** E20-I03 (primer archivo real en `public/`) o E170-I04
- **Evidencia:** `public/.gitkeep` (de E10-I02) se copia a `dist/.gitkeep`; `https://felipecuevas-dev.felipe-cuevas.workers.dev/.gitkeep` responde 200.
- **Impacto:** un archivo vacío e inútil queda público; sin riesgo de seguridad.
- **Recomendación:** borrar `public/.gitkeep` cuando `public/` tenga su primer archivo real (favicon o fuentes), o excluirlo de `assets` con un `.assetsignore` (consulta previa: es configuración de despliegue).

### AT-054 · Texto sobre las líneas de la retícula en la banda oscura bajo AA
- **Severidad:** Baja · **Estado:** Resuelto en E20-I03 (29-10-2026): retícula oscura al 5 % (`text-soft` 4,57) y `accent` sobre `band` solo en texto grande (4,42 ≥ 3), según `DESIGN.md` 4.3, 4.4 y 4.5; se agregó `--color-heading` (4.2 y 9) · **Resuelve:** por decidir con el asesor (corrección en `DESIGN.md` 4.4/4.5, ADR-033); se verifica en E20-I05 y E170-I01
- **Evidencia (E20-I02, 29-10-2026, fórmula de WCAG 2.2 componiendo la transparencia):** en oscuro, la banda es un degradado `orient-800` → `orient-925` con líneas `vibrant` al 8 % cada 48 px (`DESIGN.md` 4.5, `src/styles/global.css`, utilidad `texture-band`). Sobre una línea y en el punto más claro del degradado, `text-soft` da **4,41:1** y `accent` **4,20:1** (en liso, 4,86 y 4,80). El kicker dorado (6,93) y el blanco al 60 % (4,84) cumplen. En claro, `text-soft` sobre una línea de la retícula da 4,63 y cumple.
- **Impacto:** los píxeles de texto que caen sobre una línea de 1 px quedan bajo 4,5:1 (1.4.3). El efecto es local y pequeño, pero la tabla 4.4 no lo refleja.
- **Recomendación:** que el asesor elija una de estas opciones en `DESIGN.md`: bajar las líneas oscuras al 5 % (o menos), usar `orient-50` al 70 % como texto secundario dentro de la banda oscura, o limitar `accent` en la banda oscura a texto grande. El agente no cambia el token hasta que `DESIGN.md` lo indique.
- **Verificación (E170-I01, 12-11-2026):** en claro, PSI no la reprodujo (portada 100) y pa11y no da violaciones. En oscuro, axe no puede evaluar el texto sobre la retícula (`bgGradient`, ver AT-113), así que **no hay medición independiente en el navegador**; sigue valiendo la medición por fórmula de E20-I02 (`text-soft` 4,57:1; `DESIGN.md` 4.4). No se reabre.

### AT-055 · Tailwind v4 eliminaba variables de `@theme` sin uso en clases
- **Severidad:** Media · **Estado:** Resuelto en E20-I04 (`@theme static`, ADR-045) · **Resuelve:** E20-I04
- **Evidencia:** al probar la muestra en Chrome (E20-I04, 29-10-2026), la tabla de contrastes del tema claro mostraba 1,00 en `focus` y `gold-deep`. Tailwind v4 solo emite las variables de `@theme` que alguna clase usa, y esos tokens solo se leían desde estilos en línea y desde el script de la muestra. Las mediciones "en la muestra" de E20-I02 y E20-I03 quedaron incompletas por esto. Los valores calculados con script (E20-I01 a E20-I03) eran correctos.
- **Impacto:** un token usado solo en `style=""` o en JavaScript no existía en el CSS publicado.
- **Recomendación:** mantener `@theme static`. Tras la corrección, las 56 filas de la muestra cumplen en Chrome y coinciden con `DESIGN.md` 4.4 (diferencia máxima de 0,01).

### AT-056 · La muestra de tokens puede destellar en oscuro al cargar
- **Severidad:** Baja · **Estado:** Resuelto por retiro en E190-I03 (15-11-2026): la muestra ya no existe (ADR-091, ADR-102) · **Resuelve:** E190-I03 (retiro) y E180-I02 (fuera del sitemap mientras exista)
- **Evidencia (E30-I01, 29-10-2026):** `src/components/dev/DesignSample.astro` quita `.dark` de `<html>` en un script de módulo, que corre después del primer pintado. Con tema oscuro guardado o del sistema, el script de tema de `BaseLayout` pone `.dark` antes de pintar y la mitad "clara" de la muestra puede verse oscura un instante.
- **Impacto:** solo en la muestra interna (`noindex`); no afecta páginas del sitio.
- **Recomendación:** que la mitad clara declare sus tokens claros con una clase propia, o que la muestra indique al layout que no aplique el tema.
- **Decisión (de Felipe, 12-11-2026, E170-I01; ADR-091):** no se corrige el destello. La muestra (`src/pages/es/muestra-diseno.astro`, `src/pages/en/design-sample.astro` y su componente) se retira en E190-I03, antes del cutover. Mientras exista, queda **excluida de las auditorías de E170** (accesibilidad, rendimiento, cabeceras y enlaces) y fuera del sitemap (E180-I02). Un arreglo en línea, además, habría sumado otro script al CSP de E170-I03.
- **Cierre (E190-I03, 15-11-2026):** se retiraron `src/pages/es/muestra-diseno.astro`, `src/pages/en/design-sample.astro`, `src/components/dev/DesignSample.astro` y la ruta `designSample` de `routes.ts`. `dist/` pierde `es/muestra-diseno/index.html` y `en/design-sample/index.html`; `check:i18n` pasa de 13 a 12 pares. Ver también AT-141 (hash de CSP sobrante).
### AT-057 · DESIGN.md 3.2 nombra el token `text` con los valores de `heading`
- **Severidad:** Baja · **Estado:** Resuelto antes de E30-I04 (Felipe corrigió `DESIGN.md` 3.2 a `heading`) · **Resuelve:** edición de `DESIGN.md` por Felipe
- **Evidencia (E30-I03, 29-10-2026):** `DESIGN.md` 3.2 dice "Color `text` (`#00131D` en claro, `#FFFFFF` en oscuro)". En 4.2, `text` vale `orient-50` en oscuro; el semántico que da `#00131D` / `#FFFFFF` es `heading`.
- **Impacto:** ambigüedad en la fuente de verdad del diseño.
- **Recomendación:** cambiar `text` por `heading` en 3.2. Con la validación de Felipe, `Logo.astro` ya usa `heading` (ADR-049).

### AT-058 · DESIGN.md 5.1 y 9 aún nombran Lexend y `--font-logo`
- **Severidad:** Baja · **Estado:** Resuelto antes de E30-I04 (Felipe quitó Lexend y `--font-logo` de `DESIGN.md` 5.1 y 9) · **Resuelve:** edición de `DESIGN.md` por Felipe
- **Evidencia (E30-I03, 29-10-2026):** el logotipo pasó a Cinzel (3.2) y Lexend se retiró del proyecto (ADR-049), pero la tabla de 5.1 conserva la fila `font-logo` / Lexend, la frase "Las tres se autoalojan" y la sección 9 lista `--font-logo`.
- **Impacto:** `DESIGN.md` describe una familia que el sitio ya no carga.
- **Recomendación:** quitar la fila de 5.1, ajustar "Las tres" a "Las dos" y quitar `--font-logo` de 9.

### AT-059 · El CV no llega al build nuevo
- **Severidad:** Alta · **Estado:** Resuelto en E30-I05 (copia en `public/static/`, misma URL, ADR-050) · **Resuelve:** E30-I05
- **Evidencia (E30-I04, 29-10-2026):** "Descargar CV" enlaza a `/static/CV_Felipe_Cuevas_2026.pdf`, la ruta de producción, sin mover el archivo (encargo de E30-I04). El PDF sigue en `static/` del sitio antiguo y Astro no lo copia: `dist/static/` no existe. En las previews el enlace da 404.
- **Impacto:** tras el cutover, el CV no se descargaría si nadie lo incorpora al build.
- **Recomendación:** decidir dónde vive el PDF en el proyecto nuevo (por ejemplo `public/static/`, para conservar la URL y evitar una 301) y agendarlo antes de E190-I01.

### AT-060 · Botón de apariencia sin efecto sin JavaScript
- **Severidad:** Baja · **Estado:** Resuelto en E170-I01 (12-11-2026) en el código y verificado en el build local con JavaScript desactivado; confirmado en la preview (pa11y + axe y Chrome, versión `d0539e7d`, commit `3bd3e13`, 12-11-2026) · **Resuelve:** E170-I01
- **Cierre (E170-I01, 12-11-2026):** `BaseLayout.astro` suma al `<noscript>` existente `[data-theme-toggle] { visibility: hidden }` (la barra conserva el espacio, sin CLS) y `display: none` dentro del menú móvil. Verificado con Chrome sin JavaScript a 1.280 y 390 px: `visibility: hidden` en los dos botones; en escritorio el de la barra mantiene 44 × 44 px. Comparte el hash pendiente de AT-063 (E170-I03).
- **Evidencia (E30-I04, 29-10-2026):** el botón se muestra siempre para no causar CLS. Sin JavaScript no corre el script de tema: la página queda en claro y el clic en el botón no hace nada.
- **Impacto:** control visible que no responde para quien navega sin JavaScript.
- **Recomendación:** evaluar ocultarlo sin JS reservando su espacio (por ejemplo, con `<noscript>` y `visibility: hidden`), sin romper la CSP de E170-I03.

### AT-061 · DESIGN.md 7.2 no recoge dónde van tema e idioma bajo 420 px
- **Severidad:** Baja · **Estado:** Resuelto (edición de Felipe en `DESIGN.md` 7.2, 29-10-2026; recoge ADR-051) · **Resuelve:** edición de `DESIGN.md` por Felipe
- **Evidencia (E30-I05, 29-10-2026):** `DESIGN.md` 7.2 deja tema e idioma en la barra bajo 1.280 px. A 360 y 390 px no caben junto al logotipo y al botón de menú (la barra necesita unos 400 px). ADR-051 los pasa al final del panel bajo 420 px.
- **Impacto:** la fuente de verdad del diseño no describe el comportamiento real.
- **Recomendación:** agregar a 7.2 una frase: "Bajo 420 px, el botón de apariencia y el selector de idioma pasan al final del panel del menú". Si Felipe prefiere otra solución (por ejemplo, un logotipo más angosto), se sustituye ADR-051.

### AT-062 · El pie de escritorio es alto por la lista de 11 enlaces
- **Severidad:** Baja · **Estado:** Resuelto en E30-I07 (30-10-2026): el pie tiene 5 enlaces y mide 474 px (antes 738 px) de 768 a 1.920 px; ADR-057 · **Resuelve:** por decidir con Felipe (revisión en E170-I01)
- **Evidencia (E30-I06, 29-10-2026):** la columna de navegación apila los 11 enlaces con la zona táctil de 44 px y el pie mide unos 740 px a 1.280 px de ancho (la lista de enlaces mide unos 485 px). La marca y las redes ocupan menos de 300 px de alto, así que el resto de esas dos columnas queda vacío.
- **Impacto:** el pie ocupa casi toda una pantalla de 800 px de alto; es un asunto de proporción, no de funcionamiento.
- **Recomendación:** si Felipe lo prefiere más compacto, repartir la lista en dos columnas desde 1.024 px o agrupar por "Experiencia" y "Comunidad"; se registraría en `DESIGN.md` 7.9 y se ajustaría el componente.

### AT-063 · Estilos en línea en `<noscript>` para la futura CSP
- **Severidad:** Baja · **Estado:** Abierto · **Resuelve:** E170-I03
- **Evidencia (E30-I06, 29-10-2026):** `BaseLayout.astro` lleva un `<noscript><style>` con las reglas que dejan el menú móvil desplegado y el botón de volver arriba visible sin JavaScript (E30-I05 y E30-I06). Una política de seguridad que restrinja `style-src` puede bloquearlo.
- **Impacto:** si se bloquea, sin JavaScript el menú móvil no se podría abrir.
- **Recomendación:** al definir la CSP de E170-I03, incluir el hash de ese bloque, o mover las reglas a la hoja global con un selector que dependa de una clase puesta por un script en línea (que ya tiene hash por el tema).

### AT-064 · DESIGN.md: ajustes de 5.2 y 7.4 que dejó el hero
- **Severidad:** Baja · **Estado:** Resuelto (edición de Felipe en `DESIGN.md` 5.2 y 7.4, 30-10-2026) · **Resuelve:** edición de `DESIGN.md` por Felipe
- **Evidencia (E40-I01, 30-10-2026):**
  - 4.3 pone el signo "+" de las cifras en `gold` en oscuro y 7.4 dice "signo en `accent`" (en oscuro, `vibrant`). El hero sigue 4.3, que es la regla específica.
  - El h1 de 5.2 (tope 3,5 rem) no cabe en la matriz de ADR-016 en español: con la columna de texto de 680 px, "Docente Universitario en" pasa a dos líneas desde unos 46 px y el hero se pasa del área visible. El hero usa tope de 2,75 rem.
  - 7.4 no fija el tamaño de la cifra de las métricas ni su orden (rótulo arriba o abajo), ni su disposición bajo 640 px.
- **Impacto:** la fuente de verdad del diseño no coincide con lo implementado.
- **Recomendación:** incorporar el bloque que entrega la bitácora de E40-I01 a `DESIGN.md` 5.2 y 7.4.

### AT-065 · Cursor del titular del hero separado del texto si la frase se parte
- **Severidad:** Baja · **Estado:** Resuelto en E170-I01 (12-11-2026, decisión de Felipe): el cursor del titular del hero no se dibuja bajo 640 px; escritorio sin cambios y sin CLS. Confirmado en la preview (Chrome, versión `d0539e7d`, 12-11-2026) · **Resuelve:** E170-I01
- **Cierre (E170-I01, 12-11-2026):** `Hero.astro` suma `@media (max-width: 39.99rem) { .accent .typewriter-text { background-image: none } }`. El cursor es el fondo de la caja del texto, así que quitarlo no mueve nada. Verificado en Chrome: a 360 px la frase se parte en 2 líneas y el fondo es `none` (es y en); a 639 px, `none`; desde 640 px y a 1.280 px sigue el degradado del cursor. El bloque de `DESIGN.md` 7.4 va en la bitácora `2026-11-11_E170-I01.md` (ADR-033).
- **Evidencia (E40-I01, 30-10-2026):** el cursor de la máquina de escribir se dibuja como fondo de la caja del texto (CLS 0). Si la frase destacada no cabe en una línea (a 360 px de ancho, por ejemplo "Programming Bootcamps"), la caja ocupa todo el ancho y el cursor queda al borde derecho, no al final de la última línea. En escritorio la frase cabe en una línea y el cursor queda pegado.
- **Impacto:** detalle visual en móvil; no afecta contenido ni CLS.
- **Recomendación:** revisar en un móvil real; si molesta, ocultar el cursor bajo 640 px o dibujarlo con un elemento en línea que no mueva nada.

### AT-066 · Script en línea del hero y la futura CSP
- **Severidad:** Baja · **Estado:** Abierto · **Resuelve:** E170-I03
- **Evidencia (E40-I01, 30-10-2026):** `Hero.astro` lleva un script en línea (`is:inline`) que elige el perfil (`?perfil=` y `perfil-hero`) y muestra el conmutador antes del primer pintado, para que no haya destello ni CLS. Una política de seguridad que restrinja `script-src` lo bloquearía.
- **Impacto:** con el script bloqueado, el módulo `src/scripts/hero.ts` hace la misma resolución, pero después del primer pintado: un visitante con otro perfil guardado vería un destello del Instructor y el conmutador aparecería desplazando el contenido.
- **Recomendación:** al definir la CSP de E170-I03, incluir el hash de este script, junto al del tema (AT-040) y al bloque `<noscript>` (AT-063).

### AT-067 · La cifra de certificaciones no filtra por vencimiento
- **Severidad:** Baja · **Estado:** Resuelto en E50-I02 (31-10-2026): Felipe decidió no mostrar ni filtrar vencimientos; la cifra cuenta todas las entradas y se actualizan los datos al renovar (ADR-061) · **Resuelve:** E50-I02
- **Evidencia (E40-I01, 30-10-2026):** `src/data/certifications.ts` guarda `expiresAt` en las 2 certificaciones nuevas (la primera vence el 30-10-2027), pero ADR-053 cuenta todas las entradas. El hero dice "vigentes".
- **Impacto:** desde el 30-10-2027 el sitio contaría una credencial vencida como vigente, salvo que se renueve o se quite.
- **Recomendación:** al ampliar los datos en E50-I02, decidir con Felipe si la cifra excluye las vencidas (el sitio es estático, así que la fecha se evaluaría al construir) o si basta actualizar los datos al renovar.

### AT-068 · DESIGN.md: ajustes de 7.6, 7.8 y 7.12 que dejó la franja de cifras y el carrusel
- **Severidad:** Baja · **Estado:** Resuelto (edición de Felipe en `DESIGN.md` 5.2, 7.6, 7.8, 7.12 y 9, 30-10-2026) · **Resuelve:** edición de `DESIGN.md` por Felipe
- **Evidencia (E40-I02, 30-10-2026):**
  - 5.2 fija la cifra en `clamp(2.2rem, 4.4vw, 3.4rem)`, pero con 5 columnas desde 1.024 px "+2.000" no cabe (a 1.024 px la cifra mediría 45 px). La banda usa `clamp(2.2rem, 3vw, 3rem)`.
  - 7.8 fija el rótulo `dt` en 12,5 px y 0,16 em; bajo 480 px, con 2 columnas de unos 140 px, "Certificaciones" desborda. Bajo 480 px usa 12 px y 0,1 em.
  - 7.12 pone el indicador de líneas siempre; con una tarjeta por página (bajo 768 px, 12 páginas) mide unos 340 px y no cabe junto a las flechas. Bajo 640 px queda solo el contador.
  - 7.12 no dice si las flechas dan la vuelta ni cuántas páginas hay según el ancho. Las flechas dan la vuelta (nunca se deshabilitan) y las páginas son 4 (3 tarjetas), 6 (2 tarjetas) o 12 (1 tarjeta).
  - 7.6 muestra el "programa" de cada testimonio, pero los datos de `main` no lo traen: la línea no se muestra.
  - 7.8 no fija los textos del encabezado de la banda ni de los testimonios: se usaron "Trayectoria profesional" / "Impacto medido" y "Testimonios" / "Lo que dicen mis alumnos" (y su equivalente en inglés), tomados del prototipo y del sitio actual.
- **Impacto:** la fuente de verdad del diseño no coincide con lo implementado.
- **Recomendación:** incorporar el bloque que entrega la bitácora de E40-I02 a `DESIGN.md` 5.2, 7.6, 7.8 y 7.12.

### AT-069 · Imagen Open Graph provisoria y común a los dos idiomas
- **Severidad:** Baja · **Estado:** Resuelto (30-10-2026): Felipe aportó la imagen `src/assets/og-portada.jpg` y reemplaza al recorte provisorio. Queda una nota de diseño (ver el cierre) · **Resuelve:** E170-I02 (con decisión de Felipe)
- **Evidencia (E40-I03, 30-10-2026):** el sitio antiguo usaba `static/img/felipe_cuevas_cv.png`, una captura de su propio hero con texto en español dentro de la imagen. No sirve para `en-US` y `DESIGN.md` 2.4 prohíbe texto dentro de imágenes. La portada usa `src/assets/og/og-home.jpg` (1200 × 630 px, 50 KB), un recorte del retrato sin texto, igual en `/es/` y `/en/`; solo cambia el `og:image:alt`. Es provisoria: el recorte deja el rostro a la izquierda y no lleva marca.
- **Impacto:** al compartir el enlace, ambos idiomas muestran la misma foto; se ve bien, pero no es una pieza de diseño.
- **Recomendación:** decidir con Felipe si basta el recorte o se diseña una imagen de marca (sin texto, o una por idioma). `DESIGN.md` no trata la imagen Open Graph: hay una sugerencia de bloque en la bitácora de E40-I03 (2.4).
- **Cierre (E40, 30-10-2026):** la imagen de Felipe (1424 × 752 px, 1,1 MB, JPEG) queda como fuente en `src/assets/og-portada.jpg`; `src/components/seo/home-og-image.ts` la optimiza en el build a 1200 × 630 px (unos 100 KB) con `astro:assets`, igual para `/es/` y `/en/`; el `og:image:alt` sigue por idioma. `pnpm verify:seo` comprueba ahora el tamaño real del archivo y que pese 300 KB o menos. Se eliminó `src/assets/og/og-home.jpg`.
  - **Nota de diseño:** la imagen lleva el nombre «Felipe Cuevas» y las insignias oficiales (AWS, Oracle, Python Institute, Claude), que son texto no traducible; no hay frases en español, así que sirve a los dos idiomas. Es una excepción razonable a «sin texto» de `DESIGN.md` 2.4: el bloque de la bitácora de revisión del inglés la recoge.
  - Las cuatro insignias de la imagen son una muestra, no los 11 certificados; si cambia el conjunto de emisores, la imagen es manual.

### AT-070 · `contactPoint.url` apunta a una página que aún no existe
- **Severidad:** Baja · **Estado:** Abierto · **Resuelve:** E140-I01
- **Evidencia (E40-I03, 30-10-2026):** el JSON-LD Person declara `contactPoint.url` como `https://felipecuevas.dev/es/contacto/` (y `/en/contact/`), tomada del mapa de rutas. La página llega con E140-I01; hasta entonces da 404 en las previews. El enlace de Contacto del menú tiene el mismo estado.
- **Impacto:** ninguno en producción mientras el cutover ocurra con todas las páginas; una preview analizada antes de E140-I01 verá una URL sin respuesta.
- **Recomendación:** ninguna acción; comprobarlo al cerrar E140-I01 y en E190-I01.

### AT-071 · Título y descripción de la portada heredados del sitio antiguo
- **Severidad:** Baja · **Estado:** Resuelto en el cierre de E40 (aplicado el 31-10-2026, validado por Felipe el 30-10-2026): título B y descripción A, en es y en, en `src/content/pages/home.json`; mencionan los 4 emisores y los títulos miden 57 caracteres · **Resuelve:** decisión de Felipe
- **Evidencia (E40-I03, 30-10-2026):** el título en español mide 63 caracteres (Google suele cortar cerca de 60); el inglés mide 58. Ambas descripciones dicen "certificaciones de Oracle y AWS" / "certified by Oracle and AWS", pero el hero y la franja ya muestran 4 emisores (Python Institute y Anthropic, ADR-054). Se conservaron tal cual para no cambiar el posicionamiento sin que Felipe lo decida.
- **Impacto:** la descripción queda corta frente a lo que muestra la página; el título en español podría cortarse en los resultados.
- **Recomendación:** al validar el inglés, decidir si se mencionan los 4 emisores y si se acorta el título en español (`src/content/pages/home.json`, un solo archivo).
- **Opciones propuestas (E40, 30-10-2026). Felipe eligió el título B y la descripción A; ver el cierre abajo.** Títulos de 60 caracteres o menos y descripciones de 160 o menos, con los 4 emisores. Detalle y largos en la sección 6 de `99_bitacora/2026-10-30_E40-revision-ingles.md`.
  - Título es: **A** «Felipe Cuevas | Instructor de Bootcamps y Docente TI» (52) · **B** «Felipe Cuevas | Instructor Senior y Docente Universitario» (57).
  - Título en: **A** «Felipe Cuevas | Bootcamp Instructor and Lecturer» (48) · **B** «Felipe Cuevas | Senior Instructor and University Lecturer» (57).
  - Descripción es: **A** «Instructor senior en bootcamps de Talento Digital SENCE y Alura Latam y docente universitario. Certificado por Oracle, AWS, Python Institute y Anthropic.» (153) · **B** «Ingeniero informático, instructor de bootcamps y docente universitario. Certificaciones vigentes de Oracle, AWS, Python Institute y Anthropic.» (142)
  - Descripción en: **A** «Senior bootcamp instructor for Talento Digital SENCE and Alura Latam, and university lecturer. Certified by Oracle, AWS, Python Institute and Anthropic.» (152) · **B** «Computer engineer, bootcamp instructor and university lecturer. Current certifications from Oracle, AWS, Python Institute and Anthropic.» (136)
  - Ninguna lleva la cifra de certificaciones, para que no se desfase (ADR-053).
- **Cierre (E40, 31-10-2026):** `og:title`, `og:description`, `twitter:title` y `twitter:description` coinciden con el `<title>` y la `meta description` de cada idioma (`pnpm verify:seo`, 98 de 98).

### AT-072 · Reglas del cursor y de la barra que quedan redundantes o sin uso
- **Severidad:** Baja · **Estado:** Resuelto en E40-I04 (30-10-2026): se borró la regla repetida de `Hero.astro`, `cv` pasó de `nav-items.ts` a `footer-links.ts` (solo lo usa el pie) y se retiró `size="bar"` del botón y de la página de pruebas · **Resuelve:** E40-I04
- **Evidencia (E30-I07, 30-10-2026):**
  - `Hero.astro` declara `.accent :global(.typewriter-text) { justify-self: start }`. Desde E30-I07 la regla vive en `global.css` para todo el motor (así el cursor del logotipo acompaña al texto), así que la del hero es redundante. No se quitó para no tocar el hero fuera de alcance.
  - El botón del hero "Revisa mi CV" y `cv` de `nav-items.ts` siguen en uso hasta que E40-I04 quite los llamados a la acción (ADR-058); después `cv` solo lo usa el pie.
  - `Button.astro` conserva la variante `size="bar"` (44 px), que ya no usa la navbar; solo la muestra la página de pruebas del sistema de diseño. `DESIGN.md` 7.3 todavía dice "(44 px en la barra)" para el botón secundario.
- **Impacto:** código y texto de diseño redundantes; sin efecto visible.
- **Recomendación:** al cerrar E40-I04, borrar la regla del hero; decidir si se retira `size="bar"` y ajustar la frase de 7.3 (bloque en la bitácora de E30-I07).

### AT-073 · El sitio nuevo todavía no publica favicon
- **Severidad:** Baja · **Estado:** Resuelto en E40-I04 (30-10-2026): `public/static/img/favicon.svg` (copia de `main:static/img/favicon.svg`, misma URL) y `<link rel="icon" type="image/svg+xml">` en `BaseLayout.astro`; `pnpm verify:seo` lo comprueba · **Resuelve:** decisión de Felipe (E40-I04)
- **Evidencia (E30-I07, 30-10-2026):** ADR-057 deja el favicon como está, `static/img/favicon.svg` del sitio antiguo, pero `public/` de la rama de migración solo trae el CV y el `<head>` no declara ningún `<link rel="icon">` (se comprobó en `dist/`). Ninguna iteración planificada porta el archivo. El favicon, de trazo grueso, ya no coincide con el ícono fino del logotipo (decisión de Felipe: a 16 px un trazo fino se pierde).
- **Impacto:** la preview y el sitio nuevo se ven sin ícono de pestaña; el cutover (E190) lo dejaría sin favicon.
- **Recomendación:** agregar una tarea a E170-I02 o a E190-I03: copiar `static/img/favicon.svg` desde `main` a `public/` y declararlo en `BaseLayout`. Requiere que Felipe decida qué iteración lo asume.

### AT-074 · El favicon es solo SVG, sin respaldo para navegadores que no lo admiten
- **Severidad:** Baja · **Estado:** Abierto · **Resuelve:** por decidir con Felipe (E170-I02)
- **Evidencia (E40-I04, 30-10-2026):** el favicon se porta igual que en el sitio antiguo: un único SVG (`static/img/favicon.svg`), sin `apple-touch-icon`, sin `.ico` ni PNG, y sin manifest (auditoría original, área de SEO). Algunos navegadores, según su versión, no muestran favicons SVG y los de iOS esperan un `apple-touch-icon`. No se probó en esos navegadores (el entorno solo tiene Chrome).
- **Impacto:** la pestaña o el acceso directo pueden verse sin ícono en esos navegadores; no afecta el funcionamiento.
- **Recomendación:** comprobarlo en Safari y en iOS durante E170-I02 o E190-I01 y, si falta, agregar un PNG de 180 × 180 px (`apple-touch-icon`) y un `.ico`, derivados del mismo ícono. Requiere una decisión de Felipe sobre el trazo (el favicon es de trazo grueso, el logotipo ya es fino; ADR-057).

### AT-075 · La URL de verificación de la última certificación de Oracle usa otra ruta que las demás
- **Severidad:** Baja · **Estado:** Resuelto (31-10-2026): validado por Felipe, sin cambios; las dos rutas, `/pls/certview/…` y `/ords/certview/…`, abren la credencial y no se tocó ninguna URL · **Resuelve:** cierre de E50 (`99_bitacora/2026-10-31_E50-cierre.md`)
- **Evidencia (cierre de E40, 31-10-2026):** en `src/data/certifications.ts`, las 5 certificaciones de Oracle anteriores llevan la ruta `https://catalog-education.oracle.com/ords/certview/sharebadge?id=…`, y `oracle-agentic-ai-foundations` (agregada el 30-10-2026) lleva `https://catalog-education.oracle.com/pls/certview/sharebadge?id=…`. Las dos rutas pueden ser válidas; no se pudo comprobar (el entorno no tiene red). En el cierre de E40, Felipe pidió no tocar ninguna URL de Oracle.
- **Impacto:** si una ruta no abre la credencial, fallan el `url` de ese `hasCredential` en el JSON-LD y el enlace de verificación que mostrará la página de Educación.
- **Recomendación:** Felipe abre las dos formas con una credencial real y se deja una sola ruta en los datos, junto con la tarea de validar enlaces de E50-I02 (Credly, Oracle y OpenEDG).

### AT-076 · El bloque «Instructor REUF» y el cierre con CV del `<main>` antiguo de Educación no se migraron
- **Severidad:** Baja · **Estado:** Resuelto en E50-I02 (31-10-2026): ambos bloques migrados por decisión de Felipe (ADR-061); la cifra de módulos sale de `src/content/home/stats.json` · **Resuelve:** E50-I02
- **Evidencia (E50-I01, 31-10-2026):** `main:educacion.html` termina su `<main>` con (1) un bloque «Instructor REUF» («más de 150 módulos aprobados», «10+ Años de Experiencia», «5+ Bootcamps de Talento Digital») y (2) un cierre «¿Interesado en mi CV completo?» con «Descargar CV» y «Envíame un mensaje». El alcance de E50-I01 era el encabezado y la formación; el bloque (1) no figura en ninguna iteración de E50 y el (2) choca con ADR-057 (el CV vive solo en el pie). La épica E50 pide no eliminar contenido salvo por un ADR.
- **Impacto:** contenido del sitio actual sin destino. El bloque (1) repite cifras que la portada ya muestra (años como relator, módulos REUF) y que la página Instructor REUF (E90) desarrollará, con el riesgo de que se desfasen (ADR-053).
- **Recomendación:** decidir en E50-I02: descartar ambos bloques con un ADR (el CV está en el pie y el contacto en el menú; REUF queda en E90), o migrar el (1) con sus cifras tomadas de la misma fuente que la portada.

### AT-077 · Faltan las insignias propias de dos certificaciones
- **Severidad:** Baja · **Estado:** Resuelto (31-10-2026): Felipe dejó los dos PNG en `src/assets/badges/` (`claude_developer_foundations.png` y `oracle_agentic_ai_foundations.png`) y el campo `badge` de cada credencial apunta a su archivo; el build y la página los muestran · **Resuelve:** cierre de E50 (`99_bitacora/2026-10-31_E50-cierre.md`)
- **Evidencia (E50-I02, 31-10-2026):** `main:static/img/logos/` trae 9 insignias por certificación, pero no las de «Claude Certified Developer – Foundations» (Anthropic) ni «Agentic AI Certified Foundations Associate» (Oracle). En `src/data/certifications.ts` llevan `badge: null` y la página muestra como marcador la insignia del emisor (`src/assets/insignias/`).
- **Impacto:** esas dos credenciales se ven con el logo del emisor, no con su insignia oficial.
- **Recomendación:** Felipe entrega los PNG (Credly / Oracle), se guardan en `src/assets/badges/` y se cambia `badge` en los datos; nada más cambia.

### AT-078 · El botón del menú móvil sigue visible desde 1.280 px
- **Severidad:** Baja · **Estado:** Resuelto en E30-I08 (31-10-2026): la regla que lo oculta ahora es `:global(.icon-button.icon.mobile-menu-toggle)` (0,3,0), sin `!important` · **Resuelve:** E30-I08
- **Evidencia (E20-I06, 31-10-2026):** a 1.280 px, claro y oscuro, la navbar muestra los enlaces y el botón de hamburguesa a la vez. `MobileMenuButton.astro` lo oculta con `.mobile-menu-toggle { display: none }` desde 80 rem, pero `IconButton.astro` fija `display: inline-flex` con `.icon-button[data-astro-cid]`, de mayor especificidad y anterior en la hoja. No lo causa E20-I06: ni `IconButton` ni la navbar cambiaron.
- **Impacto:** duplica la navegación en escritorio y ocupa espacio en la barra.
- **Recomendación:** subir la especificidad de la regla de ocultar (por ejemplo `.icon-button.mobile-menu-toggle`) y comprobarlo a 1.279 y 1.280 px en la iteración que corresponda.

### AT-079 · Respaldo por emisor sin uso en `CertificationsSection`
- **Severidad:** Baja · **Estado:** Resuelto en E170-I05 (13-11-2026) · **Resuelve:** E170-I05 (reasignado desde E170-I01 por ADR-090), o antes si se toca el componente
- **Evidencia (31-10-2026):** en `src/components/education/CertificationsSection.astro`, `badgeFor` (líneas 47-53) elige la insignia del emisor (`issuerBadges`, líneas 37-39, y `issuerFile`, líneas 41-46) cuando `badge` es `null` (rama `: issuerBadges[…]` de la línea 50); los comentarios de las líneas 8 y 40 lo describen como marcador (AT-077). Desde AT-077, las 11 credenciales de `src/data/certifications.ts` tienen `badge` propio, así que esa rama no se ejecuta. El tipo `badge: string | null` (línea 46 de `certifications.ts`) todavía permite el `null`. `src/assets/insignias/` sigue en uso por `HeroCertifications.astro`, de modo que los PNG no son código muerto.
- **Impacto:** código muerto en un componente de página: un glob de 4 imágenes, un mapa emisor → archivo y una rama que no se alcanza. No cambia lo que se ve ni el rendimiento.
- **Recomendación:** borrar `issuerBadges`, `issuerFile` y la rama del `null` en E170-I01 o al tocar el componente, y valorar si `badge` pasa a ser `string` obligatorio. No se borra ahora.
- **Cierre (E170-I05, 13-11-2026):** se borraron `issuerBadges`, `issuerFile`, la rama del `null` de `badgeFor` y el import de `CertificationIssuer` en `CertificationsSection.astro`; `badgeFor(badge: string)`. En `src/data/certifications.ts`, `badge: string` es obligatorio (comentario actualizado). `src/assets/insignias/` sigue en uso por `HeroCertifications.astro` y no se tocó. El `dist/` no cambió por este AT.

### AT-080 · Un botón de ícono con clase propia puede perder por especificidad frente a `IconButton`
- **Severidad:** Baja · **Estado:** Resuelto en E170-I05 (13-11-2026) · **Resuelve:** E170-I05 (reasignado desde E170-I01 por ADR-090), o antes si se toca otro botón de ícono
- **Evidencia (31-10-2026):** es el mismo origen de AT-078. `IconButton.astro` fija `display: inline-flex` con `.icon-button[data-astro-cid]` (especificidad 0,2,0, y anterior en la hoja), de modo que la clase de un componente que lo usa (con un solo selector de clase) pierde cuando quiere cambiar `display`. AT-078 se resolvió subiendo la especificidad solo en `MobileMenuButton.astro` (`:global(.icon-button.icon.mobile-menu-toggle)`). No se detectó otro uso de `IconButton` que hoy falle (`ThemeToggle`, `BackToTop` y las flechas de `Testimonials`), pero no se revisó cada regla de `display` de sus contenedores.
- **Impacto:** el próximo componente que oculte, muestre o reordene un `IconButton` con una regla de clase simple no tendrá efecto y no avisará.
- **Recomendación:** o bien `IconButton` baja la especificidad de sus reglas base con `:where()`, o bien acepta una propiedad `hidden` o `class` documentada; decidir en E170-I01 y probar a los anchos de cambio de la navbar.
- **Cierre (E170-I05, 13-11-2026):** la regla base de `IconButton.astro` pasa a `:where(.icon-button)` (publicada como `[data-astro-cid-…]:where(.icon-button)`, 0,1,0), con un comentario que explica el motivo. Los botones publicados llevan dos atributos `data-astro-cid-` (el de `IconButton` y el del componente que lo usa), así que una regla acotada de ese componente (0,2,0) le gana sin `:global`. No se tocaron `.icon:hover`, `.arrow`, `.arrow:hover` ni los `:global(...)` de ThemeToggle, BackToTop y MobileMenuButton. Cambio en el `dist/`: una sola regla de `_astro/SectionHeader.*.css` (la hoja cambia de nombre) y la referencia en 29 `.html`. Comprobado con Chromium sin cabeza: estilos calculados de todos los `.icon-button` (tema, menú, flechas, volver arriba y cierre del diálogo) en `/es/`, `/en/`, `/es/educacion/`, `/es/experiencia/` y `/es/instructor/`, a 375, 1.279, 1.280 y 1.440 px, claro y oscuro, en reposo y con puntero encima: 330 comparaciones, 0 diferencias.

### AT-081 · Los periodos de la línea de tiempo y de las tarjetas de Experiencia se escriben dos veces
- **Severidad:** Baja · **Estado:** Resuelto en E170-I05 (13-11-2026) · **Resuelve:** E170-I05 (reasignado desde E170-I01 por ADR-090), o antes si se vuelve a tocar `src/content/experience/page.json`
- **Evidencia (31-10-2026):** en `page.json`, el periodo de cada perfil aparece en `timeline.items[].period` y en `profiles[].period`. Hoy coinciden en Instructor (2023), Docente (2013) y Desarrollador (2011). Esa duplicación fue el origen de la contradicción que se encontró en E60-I02: el sitio antiguo traía «2011 - Actualidad» en el hito y «2011 - 2020» en la tarjeta.
- **Impacto:** si se edita uno y no el otro, la página vuelve a contradecirse. `verify:seo` solo comprueba los periodos de los hitos, que la tarjeta Desarrollador diga «2011 - hoy» y que no quede «2020».
- **Nota (E80-I01, 01-11-2026):** el periodo «2013 - Actualidad» y la modalidad del perfil Docente aparecen también en la cabecera de `/es/docente/` y `/en/lecturer/`, pero no se copian: `LecturerHeader.astro` los lee de `profiles[id=lecturer]` de `src/content/experience/page.json`. El hito Docente de la línea de tiempo sigue con su propia copia. Los periodos por institución (2024 - Actualidad, 2023 - 2024 y 2013 - 2020) viven solo en `src/content/lecturer/page.json`.
- **Recomendación:** que el hito tome el periodo del perfil (un campo `profile` en cada hito, con el id de la tarjeta) y que `verify:seo` compare ambos. No se hizo ahora porque los títulos e instituciones de hitos y tarjetas no coinciden del todo («Instructor Certificado» frente a «Instructor de Bootcamps», «INACAP» frente a «INACAP | Duoc UC | IPLACEX»).
- **Cierre (E170-I05, 13-11-2026):** cada hito de `timeline.items` lleva `profile` (`z.enum(['lecturer','developer','instructor'])` en `src/content.config.ts`) en lugar de `period`; `ExperienceTimeline.astro` toma el periodo de `profiles` y falla al compilar si el perfil no existe. Títulos e instituciones de los hitos no se tocaron. `verify:seo` compara, por idioma, los periodos de los hitos con los de las tarjetas (+2 controles). El `dist/` no cambió. Prueba de mutación: 2013 → 2014 en la tarjeta Docente del `dist/` hace fallar el control.

### AT-082 · Redacción de la tarjeta Desarrollador de Experiencia
- **Severidad:** Baja · **Estado:** Resuelto en E170-I01 (11-11-2026): Felipe aprobó las alternativas y se aplicaron en `src/content/experience/page.json` («mientras trabajo como docente universitario» y «alongside my work as a university lecturer»; en `es-CL` con coma antes de «creando») · **Resuelve:** E170-I01
- **Evidencia (E70-I01, 01-11-2026):** en `src/content/experience/page.json`, el texto de la tarjeta Desarrollador dice «… en **Java y Python** a lo largo de todo el tiempo que trabajo como docente universitario …» (`es-CL`) y «… in **Java and Python** throughout my time as a university lecturer …» (`en-US`). Tras ADR-066 (verbos en presente), «a lo largo de todo el tiempo que trabajo» queda forzado. Felipe validó el inglés de la línea de tiempo el 01-11-2026; esta frase queda aparte.
- **Impacto:** redacción poco natural en una tarjeta visible; sin efecto funcional.
- **Recomendación:** alternativas: «mientras trabajo como docente universitario» (`es-CL`) y «alongside my work as a university lecturer» (`en-US`). Felipe elige en E170-I01; no se cambia en E70-I01.

### AT-083 · Logos de tecnologías oscuros que casi no se ven en el tema oscuro
- **Severidad:** Baja · **Estado:** Resuelto en E70-I03 (01-11-2026): en oscuro, cada logo va sobre una placa `orient-50` (`--tech-plate-bg`, contraste 14,75:1 contra la ficha); los 36 SVG no cambian. OCI conserva el mismo SVG que Oracle Database, como en `main`, y el nombre de la ficha los distingue (ADR-069) · **Resuelve:** E70-I03
- **Evidencia (E70-I01, 01-11-2026):** los SVG se copiaron sin cambios de `main` (DESIGN.md 7.14). En oscuro, sobre el fondo de 44 px (`bg`), los logos negros o muy oscuros de Express.js, GitHub, Maven y Sequelize/Hibernate se distinguen poco; Express.js se ve tenue también en claro. Además, `oracle-cloud-infrastructure.svg` y `oracle-database.svg` son idénticos en `main` (mismo archivo), así que OCI muestra el logo de Oracle. No se midió el contraste: los logos son decorativos (el nombre va en texto).
- **Impacto:** visual; el contenido sigue legible porque el nombre y el rol están en texto.
- **Recomendación:** dar a la caja del logo un fondo claro fijo en ambos temas, o pedir a Felipe versiones claras de esos SVG y un logo propio de OCI.

### AT-084 · El HTML de Desarrollador duplica su peso con el portafolio
- **Severidad:** Baja · **Estado:** Abierto · **Resuelve:** E170-I02
- **Evidencia (E70-I02, 01-11-2026):** `dist/es/desarrollador/index.html` pasa de 51 KB (E70-I01) a 102 KB (17 KB gzip). Lo explican los `srcset` de 12 portadas en 3 anchos y unas 90 etiquetas con su `<img>` de 10 px. Todas las imágenes son diferidas; no se midieron Core Web Vitals.
- **Impacto:** más bytes de HTML en la carga inicial; sin efecto visible.
- **Recomendación:** medir en E170-I02 frente a ADR-015; si hace falta, bajar a 2 anchos o pintar los íconos de etiqueta como fondo CSS.

### AT-085 · El proyecto 1 del portafolio describe el sitio antiguo
- **Severidad:** Baja · **Estado:** Resuelto en E190-I01 (15-11-2026) · **Resuelve:** E190-I01 (decisión de Felipe antes del cutover)
- **Evidencia (E70-I04, 01-11-2026):** en `src/content/portfolio/page.json`, el proyecto `cv` («Felipe Cuevas · Sitio Web Profesional, CV Online y Portafolios») dice «HTML5 semántico, Tailwind CSS y JavaScript Vanilla», «animaciones con AOS» y «despliegue en Cloudflare Pages» (en inglés: «vanilla JavaScript», «AOS animations», «Cloudflare Pages»), y sus etiquetas incluyen AOS y Cloudflare Pages. El sitio nuevo usa Astro, no usa AOS (ADR-045) y su destino en Cloudflare se define en el cutover (ADR-037). El texto se migró tal cual desde `main` (ADR-068) y también alimenta el JSON-LD ItemList.
- **Impacto:** tras el cutover, el portafolio describiría con datos desactualizados al propio sitio, en la página y en los datos estructurados.
- **Recomendación:** Felipe redacta el texto nuevo (es y en) y las etiquetas antes del cutover; no se cambia ahora.
- **Avance (E190-I01, 15-11-2026):** aplicado el texto aprobado por Felipe (opción A) en `src/content/portfolio/page.json`, proyecto `cv`: descripción es/en con «Astro, Tailwind CSS y TypeScript» y despliegue en Cloudflare Workers; etiquetas Astro, TypeScript, HTML5, CSS3, Tailwind CSS, Cloudflare Workers, Cloudflare Turnstile y PNPM; `programmingLanguage` TypeScript. Sin AOS ni Cloudflare Pages en este proyecto. Astro y TypeScript no tienen ícono en `TAG_ICONS` (aceptado; íconos al backlog si Felipe los quiere).
- **Verificación (E190-I01 Fase 2, 15-11-2026):** en la preview, `/es/desarrollador/` y `/en/developer/` muestran «Astro, Tailwind CSS y TypeScript» y «Astro, Tailwind CSS and TypeScript», el JSON-LD con `programmingLanguage` TypeScript y 0 «AOS»; el único «Cloudflare Pages» de las páginas es de otro proyecto.
- **Cierre (E190-I01, 15-11-2026):** Felipe confirmó las etiquetas y el lenguaje (dicho por el desarrollador). Texto aplicado en el código y contrastado en la preview (Fase 2).
### AT-086 · El logo de Express.js se ve tenue en ambos temas
- **Severidad:** Baja · **Estado:** Resuelto en E170-I01 (12-11-2026): medido, sin problema de contraste; no se cambia nada · **Resuelve:** E170-I01
- **Cierre (E170-I01, 12-11-2026):** `expressjs.svg` tiene un solo relleno `#222` (no es gris claro, como decía la evidencia): 15,91:1 sobre la placa clara (`bg`, `#FFFFFF`) y 14,06:1 sobre la placa del tema oscuro (`orient-50`), con la fórmula de WCAG 2.2 (no se midió con herramienta: el logo es una imagen). La impresión de «tenue» viene del trazo fino del logotipo a 28 px. En la etiqueta de 10 px del portafolio el logo es decorativo (`alt=""`) y el nombre va en texto, así que 1.4.11 no aplica; en oscuro esa etiqueta no lleva placa y el logo se ve poco, solo estético (`DESIGN.md` 7.14).
- **Evidencia (E70-I04, 01-11-2026):** `src/assets/technologies/expressjs.svg` es un logo gris claro. Se ve tenue en el muro de tecnologías en claro (placa `bg`) y en oscuro (placa `orient-50`, ADR-069), y en la etiqueta de 10 px del portafolio. Los SVG de marca no se tocan (`DESIGN.md` 7.14). No se midió el contraste.
- **Impacto:** visual; el nombre «Express.js» va en texto, así que el contenido no se pierde.
- **Recomendación:** medir con herramienta en E170-I01 y, si no alcanza, decidir con Felipe una placa más oscura solo para ese logo o una versión de marca con más contraste.

### AT-087 · Los tres «Ver más información» de Docente llevan a la misma página de LinkedIn
- **Severidad:** Baja · **Estado:** Resuelto por ADR-071 (01-11-2026): Felipe descarta los enlaces por institución y deja un solo enlace general a LinkedIn; el cambio se implementa en una iteración de ajuste al final de E80 (ADR-056) · **Resuelve:** ADR-071 (decisión); iteración de ajuste de E80 (implementación)
- **Evidencia (E80-I01, 01-11-2026):** en `main:docente.html`, las tres instituciones enlazan a `https://www.linkedin.com/in/ffelipecuevasc/details/experience/`. Se migró igual (`institutions.moreInfoUrl`, ADR-070). El nombre accesible ya distingue cada enlace, pero el destino es el mismo y no lleva a la experiencia de cada institución.
- **Impacto:** quien abre el enlace desde IPLACEX, Duoc UC o INACAP llega a la misma lista general; no es un enlace roto.
- **Recomendación:** si LinkedIn ofrece una URL estable por cargo, usar una por institución; si no, dejar un solo enlace al final de la sección.

### AT-088 · Dos bootcamps de Instructor usaban íconos que no existían en `main`
- **Severidad:** Baja · **Estado:** Resuelto en E90-I01 (01-11-2026): Python usa `terminal` y Artificial Intelligence usa `api` (ADR-072) · **Resuelve:** E90-I01
- **Evidencia (E90-I01, 01-11-2026):** `main:instructor.html` usa `#ico-terminal-2` (Full Stack Python) y `#ico-robot-2` (Inteligencia Artificial), pero esos `<symbol>` no están en su colección: en el sitio antiguo esas dos tarjetas se veían sin ícono.
- **Impacto:** visual; se eligieron íconos ya presentes en `icons.ts`.
- **Recomendación:** si Felipe quiere íconos propios para Python e IA, copiar los trazos de Material Symbols Light (`terminal-2` no existe en la colección; `robot-2-outline` sí) en una iteración de ajuste.

### AT-089 · PF1822 se describe dos veces en el contenido de Instructor
- **Severidad:** Baja · **Estado:** Resuelto en E170-I05 (13-11-2026) · **Resuelve:** E170-I05 (reasignado desde E170-I01 por ADR-090), o antes si cambia el plan
- **Evidencia (E90-I01, 01-11-2026):** en `src/content/instructor/page.json`, PF1822 está en `courses.featured` (190 horas, 9 módulos, 2026) y en `plans.groups[0].items[0]` («190 horas y nueve módulos»). Felipe pidió mantener ambos (ADR-072). `verify:seo` comprueba los datos de la tarjeta, no los del texto del plan.
- **Impacto:** si se edita uno y no el otro, la página se contradice (como AT-081 en Experiencia).
- **Recomendación:** que el plan tome horas y módulos de la tarjeta, o que `verify:seo` compare ambos.
- **Cierre (E170-I05, 13-11-2026):** el texto del plan dice «nueve» en palabras, así que leerlo de la tarjeta («9») habría cambiado lo visible. Se tomó la vía del control: `verify:seo` comprueba, por idioma, que el texto del plan PF1822 contiene las horas y los módulos de la tarjeta (con el mapa 9 → nueve / nine) (+2 controles). El contenido no se tocó y el `dist/` no cambió. Prueba de mutación: 190 → 180 en el texto del plan del `dist/` hace fallar el control.

### AT-090 · La descripción de Instructor nombra a Alura Latam y Skillnest, que la página aún no muestra
- **Severidad:** Baja · **Estado:** Resuelto en E90-I02 (01-11-2026): la relatoría muestra Skillnest y Alura Latam, y la descripción se reescribió para nombrar bootcamps de Talento Digital, cursos para Alura Latam y Skillnest y relatorías para OTEC (ADR-073) · **Resuelve:** E90-I02
- **Evidencia (E90-I01, 01-11-2026):** la `description` (copiada de `main`) dice «bootcamps de Talento Digital SENCE, Alura Latam y Skillnest». El contenido visible de E90-I01 solo nombra Talento Digital, ISEG Chile y Posiciona Capacitación; en `main`, el resto venía de la relatoría cargada con JavaScript.
- **Impacto:** el resultado de búsqueda promete algo que la página no muestra hasta E90-I02.
- **Recomendación:** comprobar en E90-I02 que la relatoría nombra a Alura Latam y Skillnest; si no, ajustar la descripción con Felipe.

### AT-091 · `bootcamp-javascript-v1.svg` es un duplicado casi exacto de `bootcamp-javascript.svg`
- **Severidad:** Baja · **Estado:** Abierto · **Resuelve:** sin agendar (iteración de ajuste de E100 si Felipe lo pide)
- **Evidencia (E100-I01, 02-11-2026):** los dos SVG de `main` pesan 13.613 bytes y solo difieren en una línea: el código de plan «PF1479» frente a «PF1163». Ambos se usan en Talento Digital y se copiaron sin cambios a `public/static/img/` (ADR-074).
- **Impacto:** dos archivos casi iguales que mantener; un cambio de diseño en uno puede olvidarse en el otro.
- **Recomendación:** dejar un solo SVG sin código de plan y mostrar el código en el texto, o generar las portadas desde una plantilla.

### AT-092 · La insignia del diploma ocupa dos renglones a 375 px
- **Severidad:** Baja · **Estado:** Resuelto por ADR-076 (02-11-2026): Felipe acepta el nombre largo en 2 renglones a 375 px · **Resuelve:** E100-I02 (decisión)
- **Evidencia (E100-I01, 02-11-2026):** con el nombre largo de Educación (ADR-074), el chip mide 343 × 65 px a 375 px, en es y en, y en ambos temas. No desborda: el ancho de página es 375 px y no hay desplazamiento horizontal. Desde 768 px ocupa un solo renglón.
- **Impacto:** visual; el chip de 7.7 está pensado para un renglón.
- **Recomendación:** que Felipe decida si lo acepta así, si prefiere el nombre corto «Diploma U. de Chile» solo en el chip o si el diploma sale del grupo de chips.

### AT-093 · Talento Digital no tiene datos estructurados
- **Severidad:** Baja · **Estado:** Abierto · **Resuelve:** sin agendar (valorar en E170 o E180)
- **Evidencia (E100-I02, 02-11-2026):** ni `main:talento-digital.html` ni la página migrada tienen JSON-LD (ADR-076). Las 6 ejecuciones de bootcamp, con plan, horas y años, podrían describirse como `Course` / `CourseInstance` enlazados al `Person` de la portada.
- **Impacto:** se pierde la opción de resultados enriquecidos; no es un error.
- **Recomendación:** valorarlo junto con el JSON-LD `Course` de Recursos (E130-I02) para no duplicar el modelo.
- **Avance (E130-I02, 03-11-2026):** Recursos ya publica un `Course` con `provider`, `instructor` y `CourseInstance` (ADR-082); Talento Digital puede reutilizar ese molde.

### AT-094 · El foro de `main` dice «Siete reglas» y la comunidad tiene ocho
- **Severidad:** Baja · **Estado:** Resuelto en E120-I01 (02-11-2026): el paso 2 dice «Ocho reglas breves» / «Eight short rules» (decisión de Felipe, ADR-078) · **Resuelve:** E120-I01
- **Evidencia:** `main:foro.html`, paso «2 · Lee las normas»: «Siete reglas breves…». Según Felipe, el `README.md` del repositorio `ffelipecuevasc/comunidad` publica 8 reglas.
- **Impacto:** el sitio contradecía las normas que enlaza.
- **Recomendación:** si cambia el número de reglas de la comunidad, actualizar `src/content/forum/page.json` y el texto esperado en `verify:seo`.

### AT-095 · Los pasos de la ruta Web & IA enlazan archivos locales que E130-I02 iba a copiar
- **Severidad:** Baja · **Estado:** Resuelto en E130-I01 (03-11-2026): por decisión de Felipe se copiaron en esta iteración · **Resuelve:** E130-I01
- **Evidencia:** 10 pasos de la ruta (ids 9, 12, 17, 18, 20, 21, 23, 24, 25 y 28) apuntan a `/static/recursos/ia/desarrollo-web/`: 7 PDF (unos 5,4 MB), 2 `.txt` y 1 `.yml`. El corte de ADR-079 dejaba los archivos para E130-I02.
- **Impacto:** sin copiarlos, esos enlaces quedaban rotos entre I01 e I02.
- **Recomendación:** aplicada. Se copiaron desde `main` con la misma URL (AT-043) y `verify:seo` compara su peso en bytes. E130-I02 copia los 5 archivos de los recursos 1 al 8 y suma el peso visible también a estos pasos.

### AT-096 · Las imágenes, CSS y JS de `main` no se sirven con su URL antigua
- **Severidad:** Baja · **Estado:** Valorado en E180-I01 (14-11-2026); sigue abierto solo en AT-126 · **Resuelve:** E180-I01 (valorar)
- **Evidencia (E130-I02, 03-11-2026):** al comparar los 157 archivos de `main:static/` con `dist/`, faltan 142: `static/img/**` (íconos, logos, portafolio, testimonios y fotos), `static/css/*` y `static/js/**`. Todos los de `static/recursos/**` están.
- **Impacto:** CSS y JS no importan tras el cutover. Alguna imagen podría estar enlazada desde fuera (por ejemplo, `static/img/felipe_cuevas_cv.png` como vista previa compartida): no verificado.
- **Recomendación:** en E180-I01, revisar con las analíticas o el registro de Cloudflare qué URL de `static/img/` reciben visitas externas y servirlas o redirigirlas.
- **Valoración (E180-I01, 14-11-2026):** de los 157 archivos, 23 están y 134 faltan. Decisión de Felipe: no se redirigen ni se sirven (sin regla para `/static/`); solo `felipe_cuevas_cv.png` se copia en E190-I01 (AT-126). Sin analíticas de Cloudflare consultadas: no verificado.

### AT-097 · Los videos de Recursos están en español y en /en/ no lo avisan
- **Severidad:** Baja · **Estado:** Abierto · **Resuelve:** E170 (valorar con BL-04; decisión de Felipe en E140-I01, ADR-083)
- **Evidencia (E130-I02, 03-11-2026):** el aviso «In Spanish» (AT-034) cubre los 15 archivos locales. Los 3 videos de YouTube de las temáticas (ids 6, 7 y 8) y algunos enlaces externos de la ruta también están en español, pero solo muestran «Watch» / «Learn more».
- **Impacto:** un visitante de /en/ puede abrir un video que no entiende.
- **Recomendación:** decidir si se agrega un campo `language` al modelo `resources` para avisar también en los enlaces externos.

### AT-098 · El sistema no tiene un color de error para los formularios
- **Severidad:** Baja · **Estado:** Cerrado en E170-I01 (12-11-2026), sin token de error: la prueba no halló un problema real · **Resuelve:** E170-I01 (valorar)
- **Evidencia (E140-I01, 03-11-2026):** `DESIGN.md` 4.1 no tiene un tono de error y 9 prohíbe colores fuera de los tokens. El formulario de Contacto marca el error con ícono `alert` en `accent`, texto 600 en `text`, `aria-invalid` y contorno de 2 px en `focus`, el mismo color del foco.
- **Impacto:** el error se distingue por el ícono y el texto, no por el color; cumple «ícono además del color» de 7.10, pero el campo con error y el campo con foco se ven parecidos.
- **Recomendación:** decidir en E170-I01 si se agrega un token de error con contraste AA en ambos temas (ADR nuevo y `DESIGN.md` 4).
- **Avance (E170-I01, 12-11-2026):** pa11y con axe (`pa11y@10.0.0`) sobre `/es/contacto/` y `/en/contact/` con el formulario enviado vacío (errores visibles, `aria-invalid`), en tema claro y oscuro: **0 violaciones**. Lo que la herramienta no puede juzgar es si el campo con error se distingue del campo con foco: queda pendiente de la respuesta de Felipe al punto 4 de Contacto del checklist manual (bitácora, sección 6). **Sigue abierto** hasta tenerla; no se propone token de error sin un problema real.
- **Cierre (E170-I01, 12-11-2026):** Felipe hizo el recorrido manual con NVDA en la preview (punto 4 de Contacto) y **distingue con claridad el campo con error del campo con foco**. Con la prueba automática en 0 violaciones, no hay un problema real que justifique un token de error: se cierra sin cambio de `DESIGN.md` (7.10 conserva «el sistema no tiene color de error»). Si una revisión futura lo reabre, entra por un ADR nuevo.

### AT-099 · Tras un envío correcto el formulario redirige a una página que aún no existe
- **Severidad:** Baja · **Estado:** Resuelto en E150-I01 (07-11-2026, ADR-086): `/es/agradecimiento/` y `/en/thank-you/` existen en `dist/` y coinciden con el `data-thank-you` del formulario de cada idioma; antes, aceptado hasta E150-I01 (decisión de Felipe en E140-I02, 06-11-2026, ADR-084) · **Resuelve:** E150-I01
- **Evidencia (E140-I01, 03-11-2026):** `src/scripts/contact.ts` redirige a la ruta `thankYou` del mapa (`/es/agradecimiento/` o `/en/thank-you/`), que publica E150-I01. La función de envío llega en E140-I02.
- **Impacto:** si E140-I02 se publica antes que E150, un envío correcto termina en la 404.
- **Recomendación:** publicar E140-I02 y E150-I01 juntos en la preview, o probar el envío de E140-I02 sabiendo que la redirección da 404 hasta E150.

### AT-100 · Turnstile debe autorizar el hostname de workers.dev para probar el envío en la preview
- **Severidad:** Media · **Estado:** Resuelto en el cierre final de E200 (26-11-2026: Felipe retiró workers.dev del widget de Turnstile, que queda con `felipecuevas.dev` y `felipe-cuevas-cv.pages.dev`). Antes: Abierto (cierre de E200, 26-11-2026): la prueba en la preview ya no hace falta (la real se hizo en producción, AT-147). Se cierra cuando Felipe retire el hostname de workers.dev del widget de Turnstile; antes: resuelto en E140-I03 (06-11-2026) al autorizarlo · **Resuelve:** Felipe, en el panel de Turnstile (procedimiento en `99_bitacora/2026-11-26_E200-cierre.md`)
- **Evidencia (E140-I02, 06-11-2026):** el widget usa la clave de sitio de `main` (`src/data/contact.ts`). Turnstile solo funciona en los hostnames autorizados del widget; la preview responde en `felipecuevas-dev.felipe-cuevas.workers.dev` (ADR-037). Sin ese hostname el widget falla, el formulario muestra «La verificación de seguridad no está disponible» y no se puede probar el envío.
- **Impacto:** la prueba de envío real en la preview queda bloqueada hasta configurarlo.
- **Recomendación:** agregar el hostname de workers.dev al widget en el panel de Turnstile (y conservar `felipecuevas.dev` para el cutover), o probar con las claves de prueba de Turnstile sin publicarlas en `main`. Retirar el hostname de workers.dev tras E190-I04 si se desactiva esa URL.
- **Pospuesto (23-11-2026, decisión de Felipe, ADR-106):** el hostname de workers.dev **no se retira** de Turnstile tras `workers_dev: false`; se decide en E200-I01 junto con las preview URL por rama (AT-147). Hasta entonces el widget conserva `felipecuevas.dev`, `pages.dev` y `workers.dev`.
- **Avance (E200-I01 fase 2, 24-11-2026):** el panel de Felipe usa Worker Previews, que no heredan variables, secretos ni bindings de producción (documentación de Cloudflare, 24-11-2026): el formulario de una preview no puede mandar correos reales. Pero las URL de versión de producción en workers.dev están públicas (AT-155) y usan los recursos de producción, de modo que retirar `workers.dev` de Turnstile las dejaría sin formulario. Sigue pospuesto hasta que Felipe decida P-06.
- **Avance (24-11-2026, ADR-124):** P-06 decidida: `"preview_urls": true` solo durante E200, así que las URL de versión de producción vuelven a usar Turnstile con el hostname `workers.dev`. Sigue pospuesto hasta E200-I13 o el cierre de E200.

### AT-101 · CONTACTO_DESTINO debe ser una dirección verificada en Email Routing
- **Severidad:** Media · **Estado:** Resuelto en E140-I03 (06-11-2026, configuración de Felipe) · **Resuelve:** E140-I03
- **Evidencia (prueba de Felipe en la preview, 06-11-2026):** en el plan Free, la API de correo de Cloudflare solo entrega a direcciones verificadas en Email Routing → Destination addresses; con otra dirección en `CONTACTO_DESTINO` el envío falla con 403 y el Worker responde 502.
- **Impacto:** el formulario parece roto aunque el código esté bien.
- **Recomendación:** usar en `CONTACTO_DESTINO` solo una dirección verificada (nota corregida en la bitácora `2026-11-06_E140-I03.md`).

### AT-102 · El Worker respondía JSON en todas las URL que no existen en dist/
- **Severidad:** Alta · **Estado:** Resuelto en E140-I03 (06-11-2026, ADR-085) · **Resuelve:** E140-I03
- **Evidencia (prueba de Felipe en la preview, 06-11-2026):** con `main` en `wrangler.jsonc`, Cloudflare entrega al Worker toda petición que no coincide con un asset, aunque `run_worker_first` se limite a `/api/*`. `src/worker/index.ts` respondía `{"ok":false,"error":"Not found"}` en `/es/agradecimiento/`, `/en/thank-you/` y `/favicon.ico`; `not_found_handling: "404-page"` dejaba de aplicar, en contra de ADR-084.
- **Impacto:** el visitante veía JSON en lugar de la página 404 del sitio.
- **Recomendación:** aplicada: fuera de `/api/*` el Worker devuelve `env.ASSETS.fetch(request)` (binding `ASSETS`); `verify:seo` lo comprueba.

### AT-103 · El Disallow de robots.txt impide que se lea el noindex de agradecimiento
- **Severidad:** Baja · **Estado:** Resuelto en E180-I02 (14-11-2026), opción (a) · **Resuelve:** E180-I02
- **Evidencia (E150-I01, 07-11-2026):** `main:robots.txt` tiene `Disallow: /agradecimiento`, una ruta antigua sin `/es/` ni `/en/`. Las páginas nuevas (`/es/agradecimiento/` y `/en/thank-you/`) llevan `noindex, follow`.
- **Impacto:** un rastreador que obedece el `Disallow` no descarga la página, así que no ve el `noindex` ni sigue sus enlaces (`follow`); si otro sitio enlaza la URL, el buscador puede listarla sin contenido. Además, la regla antigua no cubre las rutas nuevas.
- **Recomendación:** decidir en E180-I02 entre (a) quitar el `Disallow` y dejar solo `noindex, follow` (recomendada: es la forma en que el buscador puede leer la directiva) o (b) escribir `Disallow` para las dos rutas nuevas y aceptar que el `noindex` no se lea. En ambos casos, el sitemap las excluye porque son rutas internas (ADR-086).
- **Avance (E180-I02, 14-11-2026):** `public/robots.txt` sin `Disallow` y con la línea `Sitemap:` absoluta (ADR-094). Verificado en la documentación de Google (un `noindex` en una página bloqueada no se lee) y con `verify:seo`, que falla si aparece un `Disallow`.

### AT-104 · El widget de Calendly oculta su propio aviso de consentimiento
- **Severidad:** Baja · **Estado:** Abierto · **Resuelve:** E190-I01 (valorar con BL-08)
- **Evidencia (E155-I01, 07-11-2026):** `src/data/contact.ts` carga Calendly con `hide_gdpr_banner=1`, parámetro heredado de `main`. El visitante ve antes un aviso propio y la política (E140-I01, E155-I01), pero el widget no le muestra el suyo.
- **Impacto:** si el especialista considera que Calendly debe pedir su propio consentimiento, ocultar su aviso podría no bastar.
- **Recomendación:** que el especialista de BL-08 lo revise; si hace falta, quitar el parámetro en una iteración nueva (cambia el widget, no la política).

### AT-105 · La política es un borrador sin conservación, base legal, domicilio ni derechos
- **Severidad:** Media · **Estado:** Abierto; la validación pasa a BL-08 (antes de la vigencia real de la Ley 21.719) por ADR-099 · **Resuelve:** E190-I01 (precondición, BL-08)
- **Evidencia (E155-I01, 07-11-2026):** por decisión de Felipe (ADR-087), el texto describe solo hechos verificables del código: datos del formulario, Turnstile, Calendly, Giscus, almacenamiento local y alojamiento. No incluye plazos de conservación del correo, base legal del tratamiento, domicilio del responsable ni la lista de derechos de los titulares, que ni la iteración ni el sitio actual proporcionaban.
- **Impacto:** la Ley 21.719 rige desde el 01-12-2026; sin esas cláusulas, validadas por un especialista, la política puede no cumplirla.
- **Recomendación:** que el especialista agregue esas secciones antes de E190; al cambiar el texto, subir `PRIVACY_POLICY_VERSION` (ADR-083) y mantener el en-US en paridad. La estructura de la página admite secciones nuevas en `src/content/privacy/page.json` sin tocar componentes.
- **Decisión (E190-I01, 15-11-2026, ADR-099):** deja de ser precondición del cutover. El cutover usa la política vigente y la validación del especialista se hace antes de la entrada en vigencia real de la ley (BL-08).
### AT-106 · El sitemap de E180-I02 debe excluir las 404 (y agradecimiento)
- **Severidad:** Baja · **Estado:** Resuelto en E180-I02 (14-11-2026) · **Resuelve:** E180-I02
- **Evidencia (E160-I01, 11-11-2026):** `notFound` (`/es/404/` y `/en/404/`) y `thankYou` viven en `internalRoutes` de `src/i18n/routes.ts`, y la 404 de la raíz (`/404/`) se resuelve como `notFound`. Aún no hay sitemap en el proyecto. Si E180-I02 usa una integración que lista las páginas generadas (por ejemplo `@astrojs/sitemap`, que exige un ADR), esas páginas aparecerían aunque `routes` no las incluya.
- **Impacto:** URL de error en el sitemap, con `noindex`, que Google trata como una contradicción.
- **Recomendación:** armar el sitemap solo con `routes` (22 URL) o filtrar `/404/`, `/es/404/`, `/en/404/`, `/es/agradecimiento/` y `/en/thank-you/`; comprobar `dist/sitemap*.xml`. No listar las 404 en `robots.txt` (AT-103).
- **Avance (E180-I02, 14-11-2026, verificado):** el sitemap se arma solo con `routes` (22 URL) y `verify:seo` comprueba que no aparezcan las 404, agradecimiento, la muestra ni `/` (4 mutaciones lo hacen fallar).

### AT-107 · /es/404/ y /en/404/ responden 200 si se piden directo
- **Severidad:** Baja · **Estado:** Aceptado (decisión de Felipe, 09-11-2026, ADR-089); **no verificado en Cloudflare** · **Resuelve:** E190-I04 (verificar)
- **Evidencia (E160-I01, 11-11-2026):** la documentación de `html_handling` (por defecto `auto-trailing-slash`, página de Cloudflare actualizada el 23-04-2026) indica que `/file` responde 200 con `file.html` y `/file/` redirige 307 a `/file`. Aplicado por analogía a `dist/es/404.html`, `/es/404/` redirigiría a `/es/404` y respondería 200; la documentación no trata `404.html` como caso especial. El enlace del selector de idioma de la 404 usa la ruta con barra final (`/en/404/`), así que añade ese salto 307.
- **Impacto:** quien pida `/es/404` ve la 404 con estado 200 (sin efecto de SEO: `noindex, follow` y fuera del sitemap).
- **Recomendación:** comprobar con `curl -I` en la preview y tras el cutover; si importa el estado 404 en esa URL, se resolvería en E180-I01 con una regla propia.

### AT-108 · Las 404 de idioma dependen de un paso posterior al build
- **Severidad:** Baja · **Estado:** Abierto (mitigado: `verify:seo` lo comprueba) · **Resuelve:** E190-I01 (precondición)
- **Evidencia (E160-I01, 11-11-2026):** con el `build.format` por defecto, Astro genera `dist/es/404/index.html` y `dist/en/404/index.html`; Cloudflare solo reconoce `404.html`. `scripts/place-404.mjs` los mueve y corre en el script `build` (`astro build && node scripts/place-404.mjs`). Workers Builds ejecuta `pnpm build` (ADR-037), pero `pnpm astro build` o un cambio de `build.format` dejarían las 404 sin nombre válido.
- **Impacto:** sin el script, `/es/x/y` y `/en/x/y` caerían en la 404 de la raíz, en español.
- **Recomendación:** no ejecutar `astro build` directo para publicar; si cambia `build.format`, revisar el script; `verify:seo` falla si faltan `dist/es/404.html` o `dist/en/404.html` o si quedan las carpetas. Confirmarlo en el ensayo de E190-I01.

### AT-109 · Las 404 de idioma se sirven sin barra final
- **Severidad:** Baja · **Estado:** Aceptado (E190-I01, 15-11-2026) · **Resuelve:** E180-I02 (canónicas; sigue abierto en lo de las 404) · **Relacionados:** AT-107 (la confirma y precisa), AT-108
- **Evidencia (E160-I01, prueba de Felipe del 11-11-2026 en `https://felipecuevas-dev.felipe-cuevas.workers.dev`, con `Invoke-WebRequest` y capturas; dicho por Felipe, no repetido por el agente):** `/es/404` responde 200 y `/es/404/` responde 307 hacia `/es/404`. Es la consecuencia de `scripts/place-404.mjs` (`es/404/index.html` pasa a `es/404.html`) con el `html_handling` por defecto de Cloudflare. Sin probar: `/en/404` y `/en/404/` (se espera lo mismo) y la animación del logotipo. En el sitio, el selector de idioma de la 404 (`/es/404/` ↔ `/en/404/`) y el canonical y los hreflang de las 404 usan la ruta con barra final.
- **Impacto:** (a) una redirección 307 extra al cambiar de idioma desde una 404; (b) el canonical y los hreflang de las 404 apuntan a una URL que redirige. Es una página `noindex, follow` y fuera del sitemap, así que no afecta al SEO.
- **Recomendación:** decidirlo en E180 (canónicas, sitemap y robots): alinear el selector, el canonical y los hreflang de las 404 a la URL sin barra (`/es/404`, `/en/404`) o ajustar el script. Si cambia una decisión vigente (ADR-088 y ADR-089), registrar un ADR nuevo. No edita AT-107 ni AT-108.
- **Avance (E180-I02, 14-11-2026, verificado):** el sitemap y `robots.txt` no listan las 404 y las canónicas de las 22 páginas indexables coinciden con el sitemap. **Sigue abierto:** alinear el canonical, los hreflang y el selector de las 404 a la URL sin barra cambia ADR-088 y ADR-089, así que se deja para una decisión de Felipe (AGENTS.md, sección 6).
- **Decisión (E190-I01, 15-11-2026, de Felipe, dicha por el desarrollador):** se acepta tal cual y se cierra aquí. Las 404 de idioma se sirven sin barra final, el selector, el canonical y los hreflang apuntan a la ruta con barra que redirige, y es una página `noindex, follow` fuera del sitemap. **Sin cambios a ADR-088 ni a ADR-089** y sin ADR nuevo (no sustituye ninguna decisión).
### AT-110 · El enlace directo a Calendly de Contacto da 4,36:1 sobre `bg-alt`
- **Severidad:** Baja · **Estado:** Resuelto en E170-I01 (12-11-2026) en el código y verificado con axe en el build local; confirmado en la preview (pa11y + axe y Chrome, versión `d0539e7d`, commit `3bd3e13`, 12-11-2026) · **Resuelve:** E170-I01
- **Evidencia (E170-I01, 11-11-2026, PageSpeed Insights sobre la preview, `/es/contacto/` y `/en/contact/`, móvil y escritorio: 96 en las cuatro):** el enlace «Abrir el calendario en Calendly» (`a.external-link` dentro de `p.direct`, `CalendlyPanel.astro`) iba en `accent` (`#007ea7`) sobre `bg-alt` (`#f5f9fc`), 15 px y 600: **4,36:1** (mínimo 4,5). `DESIGN.md` 4.3 y 4.4 ya decían que `accent` sobre `bg-alt` (4,37) solo vale para texto grande.
- **Impacto:** regla `color-contrast` de WCAG 1.4.3 en ambos idiomas; baja el puntaje de accesibilidad de Contacto a 96.
- **Cierre:** el enlace pasa a `text`, subrayado y 600, como los enlaces del Foro (11.10). Aplica la regla 4.4; sin cambio de `DESIGN.md`. Con el build local, pa11y/axe no da violaciones en Contacto, en claro ni en oscuro, ni con los errores del formulario visibles.

### AT-111 · `label-content-name-mismatch` del logotipo (regla experimental de Lighthouse)
- **Severidad:** Baja · **Estado:** Aceptado (E170-I01, 12-11-2026): no se cambia; el logotipo es vinculante · **Resuelve:** E170-I01 (decisión)
- **Evidencia (E170-I01, 11-11-2026, PageSpeed Insights, 26 URL):** el enlace `a.logo` tiene nombre accesible fijo «Felipe Cuevas, inicio» / «Felipe Cuevas, home» (`DESIGN.md` 3.3, ADR-049) y la regla compara contra todo el texto visible, que incluye la frase animada del renglón 2 (decorativa, `aria-hidden`). Aparece en las 26 páginas.
- **Impacto:** ninguno real: el nombre contiene «Felipe Cuevas», la etiqueta visible estable, y la frase que rota no puede formar parte del nombre accesible. La regla es experimental y no cuenta en el puntaje.
- **Recomendación:** dejarlo así. Solo se revisaría si un ADR nuevo cambiara el logotipo (`DESIGN.md` 3.5).

### AT-112 · El carril de testimonios no se podía desplazar con teclado (`scrollable-region-focusable`)
- **Severidad:** Media · **Estado:** Resuelto en E170-I01 (12-11-2026) en el código y verificado con axe en el build local; confirmado en la preview (pa11y + axe y Chrome, versión `d0539e7d`, commit `3bd3e13`, 12-11-2026) · **Resuelve:** E170-I01
- **Evidencia (E170-I01, 12-11-2026, `pa11y@10.0.0` con axe 4.13 sobre el build local, 22 URL en claro y oscuro):** única violación real de toda la medición, impacto «serio», en `/es/` y `/en/` y en ambos temas: `ul.track[data-carousel-track]` desplaza en horizontal y ninguna tarjeta tiene un control enfocable. PageSpeed Insights no la había marcado.
- **Impacto:** WCAG 2.1.1: con el teclado solo se llegaba a las flechas, no al carril. Las flechas dan la misma función, pero axe lo exige y las flechas del teclado dentro del carril son lo esperado.
- **Cierre:** `src/scripts/testimonials.ts` pone `track.tabIndex = 0` al iniciar el carrusel (solo con JavaScript; sin él no hay carril sino grilla, y no se agrega una parada inútil). El anillo de foco es el global (`:focus-visible`, 2 px `focus`). Tras la corrección, la portada da 0 violaciones en claro y oscuro, es y en. Queda por mirar a ojo con `Tab` (checklist, Portada punto 9): el anillo rodea el carril completo, que tiene relleno vertical (8 px arriba, 48 px abajo).

### AT-113 · axe no puede evaluar el contraste de unos 47 nodos por página
- **Severidad:** Baja · **Estado:** Aceptado (E170-I01, 12-11-2026): límite de la herramienta, no del sitio · **Resuelve:** E170-I04 o E190-I01 (repetir la comprobación en la preview final)
- **Evidencia (E170-I01, 12-11-2026):** en la portada, `color-contrast` queda «incompleto» (`needsFurtherReview`) en 47 nodos, por tres motivos que axe informa: `bgGradient` 30 (texto sobre fondos con degradado o textura, y el propio cursor del logotipo, que es un degradado), `pseudoContent` 16 (texto bajo pseudoelementos, como el logotipo y la barra) y `shortTextContent` 1 (la cifra). Es el mismo patrón en las 22 páginas y en los dos temas; incluye la banda oscura de AT-054. Las corridas con el diálogo de Educación abierto y con los errores del formulario de Contacto no tienen violaciones.
- **Impacto:** la herramienta no puede dar un veredicto automático sobre el contraste de ese texto. No hay un fallo conocido: los pares están calculados con la fórmula de WCAG 2.2 en `DESIGN.md` 4.4 (comprobado con la muestra de tokens en Chrome en E20-I04, AT-055: las 56 filas coinciden) y PageSpeed Insights midió el tema claro sin fallas de contraste salvo AT-110.
- **Recomendación:** no marcar la ausencia de violaciones de axe como prueba de contraste en oscuro. Para el tema oscuro y las bandas, valerse de 4.4 y de la revisión visual de Felipe (checklist, sección 6 de la bitácora); si se quiere una prueba automática, habría que medir con capturas de pantalla, fuera del alcance de esta épica.

### AT-114 · El enlace «Ver más información» de Docente da 4,09:1 en la franja `band` (tema claro)
- **Severidad:** Baja · **Estado:** Resuelto en E170-I01 (12-11-2026) en el código y verificado en Chrome; confirmado en la preview (pa11y + axe y Chrome, versión `d0539e7d`, commit `3bd3e13`, 12-11-2026) · **Resuelve:** E170-I01
- **Evidencia (E170-I01, 12-11-2026, build local de `89b637f`, Chrome 157, 1.280 px):** en `/es/docente/` el enlace externo «Ver más información» (`InstitutionsZigzag.astro`, componente `ExternalLink`: `accent`, subrayado, Josefin 400 de 15 px) mide **4,62:1** sobre `bg` (IPLACEX e INACAP) y **4,09:1 sobre `band` (`orient-50`, Duoc UC)**. En oscuro: 7,54:1 sobre `bg` y 4,80:1 sobre `band`. Es el único texto con contraste bajo el umbral en un barrido de las 11 páginas `es` y la portada `en` (texto y fondos planos, en claro y oscuro; texturas tratadas como color plano). `DESIGN.md` 11.7 prescribe `accent` en este enlace y 4.3 reserva `accent` sobre `band` al texto grande. Ni axe (AT-113: la franja tiene textura de retícula) ni PSI lo habían marcado.
- **Impacto:** WCAG 1.4.3 (AA) en la franja de Duoc UC, en ambos idiomas y solo en claro. La retícula de la franja (líneas al 7 %) lo empeora un poco en esos píxeles.
- **Recomendación:** (a) **recomendada:** en este enlace usar `text`, 600 y subrayado, como en AT-110 y el Foro (11.10), y ajustar 11.7 (punto 3) en un bloque de `DESIGN.md`; o (b) mantener `accent` solo sobre `bg` y usar `text` en las franjas `band`. Felipe eligió (a).
- **Cierre (E170-I01, 12-11-2026):** `InstitutionsZigzag.astro` pone el enlace en `text` y 600 (el subrayado ya lo traía `ExternalLink`). Medido en Chrome, es y en: **18,90:1** sobre `bg` y **16,71:1** sobre `band` en claro; **16,71:1** y **10,64:1** en oscuro. Bloque de `DESIGN.md` 11.7 en la bitácora (sección 9).

### AT-115 · La frase del pie usa Josefin 300 de 15,5 px con `text-soft`, combinación prohibida por 5.3
- **Severidad:** Baja · **Estado:** Resuelto en E170-I01 (12-11-2026) en el código y verificado en Chrome; confirmado en la preview (pa11y + axe y Chrome, versión `d0539e7d`, commit `3bd3e13`, 12-11-2026) · **Resuelve:** E170-I01
- **Evidencia (E170-I01, 12-11-2026, build local de `89b637f`):** `.tagline` de `Footer.astro` (frase bajo el logotipo: «Instructor de Desarrollo Fullstack e IA.») usa Josefin 300, 15,5 px y `text-soft`, como dice `DESIGN.md` 7.9. El barrido de las 12 páginas `es` y la portada `en`, con la regla «300, 16 px o menos, `text-soft`» y todas las zonas, da **un solo caso: esta frase** (unos 40 caracteres por página). Contraste: 4,78:1 en claro y 6,47:1 en oscuro (cumple AA). La medición original de la bitácora dio «0 caracteres» en el pie porque buscaba `document.querySelector('footer')`, que devuelve el primer `<footer>` de la página (el de una tarjeta de testimonio), no el pie del sitio; se corrigió en la sección 7 de la bitácora.
- **Impacto:** no es una falla de contraste, sino una inconsistencia entre 7.9 y la nota de 5.3 aplicada el 12-11-2026 («prohibida hacia adelante»).
- **Recomendación:** (a) **recomendada:** pasar la frase a `text-muted` (7,15:1 en claro y 9,60:1 en oscuro; una línea en `Footer.astro`) y ajustar 7.9 en un bloque; o (b) dejarla y anotar la excepción en 5.3 y 7.9. Es un cambio visible mínimo. Felipe eligió (a).
- **Cierre (E170-I01, 12-11-2026):** `Footer.astro`, `.tagline` pasa a `text-muted` (peso y tamaño sin cambio). Medido en Chrome: **6,73:1** en claro y **9,60:1** en oscuro (antes 4,78 y 6,47). Barrido de Josefin 300 de 16 px o menos con `text-soft` sobre todo el `body` (barra, `main` y pie; 13 páginas, claro y oscuro, 1.280 y 390 px): **0 casos**. Bloques de `DESIGN.md` 7.9, 5.3 y 4.2 en la bitácora (sección 9).

### AT-116 · El método de la huella del `dist/` no estaba documentado
- **Severidad:** Baja · **Estado:** Resuelto en E170-I05 (13-11-2026) por documentación del método · **Resuelve:** E170-I05
- **Evidencia (E170-I05, 12 y 13-11-2026):** la nota de E170-I01 registró la huella `bcae4302f5d8f3ae` como línea base del `dist/`, pero no decía cómo se calculó, y ningún método razonable la reproduce sobre `69b391b`. Con el método descrito abajo, el `dist/` de `69b391b` da `628994afbec63292` (207 archivos, 30 `.html`) tanto en un build en Windows como en uno en Linux, hecho por Felipe; el build en Windows de esta iteración la reprodujo igual.
- **Impacto:** sin método, la línea base no era comparable entre sesiones ni entre sistemas, y la comparación «antes y después» de las iteraciones de limpieza dependía de una copia local del `dist/`.
- **Método (PowerShell 7, desde la raíz, después de `pnpm build`):** lista de archivos de `dist/` con ruta relativa y `/`, orden ordinal; una línea `ruta<TAB>sha256 en minúsculas` por archivo; líneas unidas con `\n`; sha256 UTF-8 del texto; 16 primeros caracteres hexadecimales. El código completo está en `99_bitacora/2026-11-13_E170-I05.md`.
- **Cierre (E170-I05, 13-11-2026):** método documentado en la bitácora de E170-I05. La huella histórica `bcae4302f5d8f3ae` se da por reemplazada por `628994afbec63292` (antes de I05) y esta por `6d6e25a0e8865015` (después de I05).

### AT-117 · CLS de 0,158 en una corrida de PageSpeed Insights sobre `/en/` (escritorio)
- **Severidad:** Baja · **Estado:** Aceptado (E170-I02, 13-11-2026): no reproducible · **Resuelve:** E170-I04 o E190-I01 (repetir en la preview final)
- **Evidencia (E170-I02, 13-11-2026):** en la barrida de 52 corridas sobre la preview, `/en/` en escritorio dio rendimiento 93 y CLS 0,158, con el elemento `section.hero > div.container-page`. Cuatro repeticiones seguidas de la misma página dieron 100 y CLS de 0 a 0,0004; el resto de las 51 corridas y las 52 locales dieron CLS ≤ 0,0004. Las fuentes ya llevan respaldo con métricas ajustadas (`size-adjust`) y dos de tres están precargadas.
- **Impacto:** una corrida de laboratorio fuera de umbral sin causa reproducible; ADR-015 pide el percentil 75, no una corrida.
- **Recomendación:** repetir la medición en E190-I01 sobre la preview final y, si reaparece, medir el cambio de fuente en el hero (la cursiva de Josefin Sans es el único archivo sin precarga).

### AT-118 · Insights de PageSpeed recurrentes sin acción: CSS que bloquea el render y reflujo forzado
- **Severidad:** Baja · **Estado:** Aceptado (E170-I02, 13-11-2026) · **Resuelve:** —
- **Evidencia (E170-I02, 13-11-2026):** en la preview, casi todas las páginas listan `render-blocking-insight` y `network-dependency-tree-insight`, y varias `forced-reflow-insight` e `image-delivery-insight`, con rendimiento de 98 a 100. En local no hay oportunidades pendientes salvo el 99 de `/es/educacion/` en móvil.
- **Impacto:** puntaje ya entre 98 y 100 y LCP de 0,9 a 1,35 s; no hay mejora medible a cambio del riesgo de tocar lo visible. Se registra para el futuro.
- **Recomendación:** no actuar ahora. Si el campo de Cloudflare (BL-01) muestra un LCP o INP malo, empezar por el CSS crítico en línea y por el reflujo forzado de los scripts de Educación y Foro.

### AT-119 · Los hashes de la CSP dependen del contenido exacto de los scripts en línea
- **Severidad:** Baja · **Estado:** Aceptado (E170-I03, 13-11-2026), controlado por `verify:seo` · **Resuelve:** —
- **Evidencia (E170-I03, 13-11-2026):** el build publica 12 scripts en línea distintos (10 módulos de Astro y 2 normales: el del tema, en `BaseLayout.astro`, y el del perfil del hero en `/es/` y `/en/`). `script-src` los permite por hash, así que cualquier cambio de un byte (también de un script del bundle de Astro o del formato) cambia el hash.
- **Impacto:** si alguien cambia uno de esos scripts y no actualiza `public/_headers`, el navegador lo bloquea en producción. Al retirar la muestra de tokens (E190-I03, ADR-091) sobrará un hash.
- **Cierre:** `verify:seo` falla si falta o sobra un hash y imprime la lista esperada para pegar. Es un costo de mantenimiento aceptado por Felipe al elegir hashes en lugar de `unsafe-inline` (ADR-092).

### AT-120 · `style-src` conserva `'unsafe-inline'`
- **Severidad:** Baja · **Estado:** Aceptado (E170-I03, 13-11-2026) · **Resuelve:** —
- **Evidencia (E170-I03, 13-11-2026):** el HTML publicado tiene unos 400 atributos `style=""`, bloques `<style>` en línea (también dentro de los `<noscript>` de la barra y del foro) y las librerías de terceros inyectan estilos. Decisión de Felipe: `style-src 'unsafe-inline'`.
- **Impacto:** un atacante que inyecte HTML podría alterar estilos o filtrar datos mediante CSS; la inyección de scripts sigue bloqueada. Riesgo bajo en un sitio estático sin entrada del usuario en el HTML.
- **Recomendación:** no actuar ahora. Si se quisiera endurecer, habría que mover los atributos `style` a clases y poner un `nonce` o hash a los `<style>`, lo que exige cambiar los componentes.

### AT-121 · Web Analytics de Cloudflare exigiría un ADR y la política de privacidad si se activa en el dominio propio
- **Severidad:** Baja · **Estado:** Resuelto por decisión (E190-I02, 15-11-2026, ADR-101): Web Analytics no se activa en el cutover · **Resuelve:** E190-I02 (precondición del cutover; no bloquea E170-I03)
- **Evidencia (E170-I03, 13-11-2026, reformulado tras la preview):** en la preview no hay beacon de Web Analytics: está **desactivado hoy**. La CSP de ADR-092 no permite `static.cloudflareinsights.com`.
- **Impacto:** si se activa Web Analytics en el dominio propio después del cutover, la CSP bloquearía el beacon (violación en la consola) y el sitio trataría datos de visitantes que la política de privacidad no menciona (ADR-035).
- **Recomendación:** antes de activarlo, un ADR que agregue `https://static.cloudflareinsights.com` a `script-src` (y `connect-src` si la versión del beacon lo pide) y una actualización de la política de privacidad con cambio de `PRIVACY_POLICY_VERSION`. Revisar Rocket Loader y la ofuscación de correos en la zona al mismo tiempo. Es precondición de E190-I02.
- **Decisión (E190-I02, 15-11-2026, ADR-101, de Felipe):** no se activa. Si se quisiera después, iteración propia con ADR, `https://static.cloudflareinsights.com` en la CSP (`_headers`) y nueva versión de la política. La documentación leída no explica cómo se activa ni si inyecta ese script (no verificado).
### AT-122 · HSTS ausente en la preview de workers.dev
- **Severidad:** Baja · **Estado:** Resuelto en E190-I04 (24-11-2026): HSTS de 1 mes sin subdominios ni preload activo en la zona (paso 9a, ADR-101). La subida a 6 meses queda pendiente y es decisión de Felipe (BL-10) · **Resuelve:** E190-I02
- **Evidencia (E170-I03, 13-11-2026):** SecurityHeaders califica la preview con **A** (14-11-2026 00:19 UTC) y el único faltante es `Strict-Transport-Security`. HSTS no se declara en `_headers` por decisión de Felipe (la zona queda fuera de E170-I03, ADR-092).
- **Impacto:** sin HSTS el navegador puede intentar HTTP en la primera visita; no es una vulnerabilidad en `workers.dev`, que ya fuerza HTTPS.
- **Recomendación:** activarlo en la zona de Cloudflare del dominio propio en E190-I02, con `max-age=31536000; includeSubDomains` (a evaluar: `includeSubDomains` afecta a todos los subdominios, como `api` o el sitio de la comunidad; empezar con un `max-age` corto y subirlo, y no usar `preload` sin decisión aparte).
- **Decisión (E190-I02, 15-11-2026, ADR-101, de Felipe):** en la zona, max-age de 1 mes (el mínimo que ofrece la documentación del 15-10-2026), sin `includeSubDomains`, sin preload y sin no-sniff, ~48 h después del cutover; subir a 6 meses tras 2 semanas sin incidentes. Se verifica en E190-I04.
- **Cierre (24-11-2026, E190-I04):** verificado por el agente con `curl -I https://felipecuevas.dev/sitemap-index.xml`: cabecera `Strict-Transport-Security: max-age=2592000` (1 mes), sin `includeSubDomains` ni `preload`. Felipe también la verificó (dicho por el desarrollador). La opción «no-sniff» de HSTS en el panel **no se puede distinguir por cabecera**: la respuesta ya trae `X-Content-Type-Options: nosniff` desde `public/_headers:8`; que esté desactivada en el panel es dicho por Felipe, no verificado. **Pendiente (BL-10):** subir a 6 meses tras 2 semanas sin incidentes desde el 24-11-2026, es decir, no antes del 08-12-2026; decisión de Felipe.
### AT-123 · Métricas del Worker con respuestas 4xx y excepciones no capturadas (no verificado)
- **Severidad:** Media (por el dato, sin causa conocida) · **Estado:** Cerrado como «no reproducible» (E190-I01); Observability no se activa (ADR-101) · **Resuelve:** antes de E190
- **Evidencia (E170-I03, 13-11-2026, dicho por el desarrollador, sin captura en el repositorio):** las métricas del Worker muestran 6 respuestas 4xx hacia `api.cloudflare.com` y 20 excepciones no capturadas en la versión `2f39c966`. No se conoce el origen: pueden venir de pruebas del formulario (Turnstile o envío de correo), de la verificación de Turnstile (`src/worker/contact.ts`), de un secreto o destino mal configurado, o de otra causa.
- **Impacto:** si las excepciones ocurren en `/api/contacto`, un visitante podría ver fallar el envío sin que el sitio lo muestre.
- **Recomendación:** no asumir el origen. Revisar los registros del Worker (Observability, filtrando por excepciones y por la versión `2f39c966`), reproducir con el formulario en la preview y separar las excepciones de las pruebas de las de visitantes reales. Resolver antes de E190.
- **E190-I01 (15-11-2026):** el agente no accede al panel de Cloudflare. Queda como ítem manual del checklist: revisar Observability (excepciones y 4xx de la versión `2f39c966` y de la actual), reproducir con el formulario y anotar el origen. Se resuelve solo con la evidencia que Felipe entregue; si no se puede resolver, Felipe decide si bloquea el cutover.
- **Cierre (E190-I01 Fase 2, 15-11-2026, PDF de Metrics de 7 días del 15-11-2026 17:38, verificado por el Tech Lead):** las versiones `d1fc8452` y `980c6939` (activa) tienen 0 errores y 0 excepciones no capturadas. `2f39c966` no aparece en el periodo y Observability está desactivada, así que no hay registros para determinar el origen de las 4xx y las excepciones de E170-I03. Se cierra como no reproducible, **no como resuelta**. Además, en la Fase 2 un POST con `consentimiento: false` y datos ficticios dio 400 controlado. E190-I02 decide si se activa Observability.
- **Decisión (E190-I02, 15-11-2026, ADR-101, de Felipe):** Observability no se activa. Sin registros no habrá forma de investigar nuevas excepciones; si reaparecen, se decide otra vez (activarla exige editar `wrangler.jsonc`, que edita Felipe).
### AT-124 · Los enlaces externos no se consultan por red
- **Severidad:** Baja · **Estado:** Abierto · **Resuelve:** revisión manual antes de E190-I01
- **Evidencia (E170-I04, 13-11-2026, verificado):** `pnpm verify` lista 52 enlaces externos únicos en 20 dominios (GitHub, LinkedIn, Credly, Oracle, YouTube, entre otros) y solo valida su formato (URL válida, https). No hace `fetch`: es decisión de Felipe (sin red, sin dependencias, resultado repetible).
- **Impacto:** un enlace externo que muera después no lo detecta ningún script; solo se vería al visitarlo.
- **Recomendación:** repasar a mano la lista que imprime `pnpm verify` en el ensayo de E190-I01. Si se quisiera automatizar, sería una iteración nueva con su propia decisión (por ejemplo, una opción `--external` que haga HEAD con tiempo máximo).

### AT-125 · `check-i18n` lee el mapa de rutas como texto
- **Severidad:** Baja · **Estado:** Aceptado y controlado · **Resuelve:** —
- **Evidencia (E170-I04, 13-11-2026, verificado):** `src/i18n/routes.ts` importa `./lang` sin extensión y Node no lo resuelve, así que `scripts/check-i18n.mjs` extrae los pares `{ es, en }` del texto del archivo con una expresión regular.
- **Impacto:** si cambia el formato del mapa, la extracción podría perder pares.
- **Control:** el script falla si el mapa no tiene exactamente 13 pares de páginas más la 404 (`EXPECTED_PAIRS`) o si el par de privacidad no es `/es/privacidad/` ↔ `/en/privacy/`; además revisa en sentido inverso que `dist/` no tenga páginas fuera del mapa. Al agregar una página, se actualiza la constante.

### AT-126 · Las URL de `static/img/` que usaba `main` dan 404
- **Severidad:** Media · **Estado:** Resuelto (E190-I01 Fase 2, 15-11-2026) · **Resuelve:** E190-I01
- **Evidencia (E180-I01, 14-11-2026, verificado):** las 13 páginas de `main` usan `/static/img/felipe_cuevas_cv.png` como `og:image` y `desarrollador.html` usa 12 imágenes `static/img/portafolio/*.webp`. De los 157 archivos de `main:static/`, 23 están en `public/static/` idénticos y 134 faltan; en la preview `/static/img/felipe_cuevas_cv.png` da 404.
- **Impacto:** las vistas previas ya compartidas con esa URL se rompen; las del portafolio solo si alguien enlazó esas imágenes (no verificado).
- **Decisión (de Felipe, 14-11-2026):** copiar `felipe_cuevas_cv.png` a `public/static/img/` con la misma ruta, en E190-I01. Las demás no se sirven (AT-096).
- **Recomendación:** agregarla a la lista de verificación de E190-I01 y comprobarla con `check:redirects` (hoy figura en su informe).
- **Resolución (E190-I01, 15-11-2026):** `public/static/img/felipe_cuevas_cv.png` copiado con hash SHA-256 idéntico al de `main` (`54016ca235965ce886baade6480d2a1708563ceeea720c7c9b4cf07054607c81`). `scripts/check-redirects.mjs` no tiene un conteo fijo de archivos de `public/static/` (los lee del disco), así que no cambia; su informe «sin regla» sigue listando esa URL, ahora redundante (AT-137).
- **Verificación (E190-I01 Fase 2, 15-11-2026):** en la preview, `/static/img/felipe_cuevas_cv.png` responde 200 `image/png`; `check:redirects --base` 483/483.
### AT-127 · `/educacion/` con barra final da 404
- **Severidad:** Baja · **Estado:** Aceptado (E190-I03, 15-11-2026): no se redirige · **Resuelve:** —
- **Evidencia (E180-I01, 14-11-2026, verificado):** en la preview `/educacion/` responde 404 (`/educacion` y `/educacion.html` sí redirigen). No verificado si el sitio antiguo atendía la variante con barra.
- **Decisión (de Felipe, 14-11-2026):** no redirigir; queda abierto.
- **Impacto:** un enlace antiguo con barra final llegaría a la 404.
- **Decisión (E190-I03, 15-11-2026, de Felipe, dicha por el desarrollador):** se acepta y no se redirige; un enlace antiguo con barra final (`/educacion/`) llega a la 404. `check:redirects` lo sigue listando solo como informe.
### AT-128 · El área L escribe destinos sin barra final
- **Severidad:** Baja · **Estado:** Resuelto en E180-I01 (14-11-2026) · **Resuelve:** E180-I01
- **Evidencia:** el mapa del área L lista destinos como `/es/educacion` sin barra.
- **Resolución:** prevalece ADR-047; `public/_redirects` usa destinos con barra final (ADR-093).

### AT-129 · `wrangler dev` crea `.wrangler/` y `pnpm lint` falla con 12 errores
- **Severidad:** Baja · **Estado:** Resuelto como precaución en E190-I03 (15-11-2026); no se reprodujo · **Resuelve:** —
- **Evidencia (E180-I01, 14-11-2026, dicho por el desarrollador):** tras ejecutar `wrangler dev` aparece `.wrangler/` y `pnpm lint` falla con 12 errores. No reproducido en esta sesión.
- **Recomendación:** ignorar `.wrangler/` en ESLint (no se hizo: fuera de alcance).
- **Cierre (E190-I03, 15-11-2026, ADR-102):** `.wrangler/` queda ignorada en `eslint.config.js` (y en `.prettierignore`, que ya la heredaba de `.gitignore`). El 15-11-2026 `.wrangler/` existía en el equipo de Felipe y `pnpm lint` pasaba, así que los 12 errores nunca se reprodujeron.
### AT-130 · Las páginas emiten `x-default` y el sitemap no
- **Severidad:** Baja · **Estado:** Resuelto en E180-I03 (15-11-2026, ADR-098) · **Resuelve:** E180-I03
- **Evidencia (E180-I02, 14-11-2026, verificado):** `Seo.astro` emite `hreflang="x-default"` hacia `/es/` en cada página; las alternativas del sitemap son solo es-CL y en-US, y `verify:seo` falla si aparece `x-default` en él. Google lo declara opcional.
- **Impacto:** ninguno funcional; la señal es la misma, pero las dos fuentes no son idénticas.
- **Recomendación:** decidir en E180-I03, con `/` y ADR-019, si el sitemap suma `x-default` (y la raíz) o se mantiene así; en ese caso actualizar el control.
- **Estado (E180-I03, 15-11-2026):** **a la espera de la decisión de Felipe.** Opciones y recomendación presentadas en la bitácora `2026-11-15_E180-I03.md` (A: dejar el sitemap sin `x-default`; B: sumarlo hacia la versión `/es/` de cada página, igual que las etiquetas; C: apuntar a `/`, que contradice ADR-019). No implementado.
- **Resolución (E180-I03, 15-11-2026):** Felipe eligió la opción B (dicho por el desarrollador). `serialize` agrega `x-default` hacia la versión `/es/`: 22 URL con 66 enlaces; `verify:seo` lo exige y 6 mutaciones lo hacen fallar (verificado en el `dist/` local). La preview aún no lo refleja hasta desplegar este cambio.

### AT-131 · Sitemap sin enviar ni comprobar en producción
- **Severidad:** Baja · **Estado:** Abierto (E190-I04 se cierra con este hallazgo abierto; seguimiento de Felipe en Search Console, 25 y 26-11-2026) · **Resuelve:** sin iteración asignada (antes E190-I01 y E190-I04)
- **Evidencia (E180-I02, 14-11-2026):** `/sitemap.xml` y `/robots.txt` están en el `dist/` pero no en la preview, porque no están commiteados. No verificado: la respuesta de Cloudflare (tipo de contenido, 200) ni el envío a Search Console.
- **Recomendación:** tras el commit, abrir ambas URL en la preview; tras el cutover, enviar el sitemap en Search Console y repetirlo en E190.
- **Estado (E180-I03, 15-11-2026):** abierto **solo por Search Console** (enviar `sitemap-index.xml` y repetir las comprobaciones en producción tras el cutover, E190). La respuesta de Cloudflare en la preview ya está verificada.
- **Avance (24-11-2026, E190-I04; sigue ABIERTO, sin reenviar):** Felipe envió `sitemap-index.xml` el 24-11-2026 y Search Console lo muestra con tipo «Desconocido», «No se ha podido obtener» y 0 páginas, sin lectura aún; `sitemap.xml` sigue en «Correcto» con 22 páginas (lectura del 17-11-2026) (todo dicho por Felipe, no verificado por el agente). Comprobado por el agente (solo lectura): `curl -I https://felipecuevas.dev/sitemap-index.xml` → `200 OK`, `Content-Type: application/xml`; el cuerpo es un `sitemapindex` válido que apunta a `https://felipecuevas.dev/sitemap-0.xml` (200 `application/xml`, 22 `<loc>`); `/sitemap.xml` → 301 a `/sitemap-index.xml` (AT-132); `robots.txt` (200 `text/plain`) declara `Sitemap: https://felipecuevas.dev/sitemap-index.xml`. El servidor responde bien, así que no hay hallazgo nuevo: el estado de Search Console es el de un primer envío sin procesar (no verificado). Felipe revisa Search Console en 24 a 48 h (25 y 26-11-2026); si sigue en error con el servidor en 200, se abre un hallazgo nuevo. AT-131 se cierra cuando Search Console lo lea «Correcto».
- **Avance (16-11-2026):** sitemap y robots verificados en producción (`/sitemap.xml` 301 a `/sitemap-index.xml`, `/robots.txt` 200). Sigue abierto solo el envío a Search Console (pendiente de Felipe).
- **Avance (E180-I03, 15-11-2026, verificado en la preview `https://felipecuevas-dev.felipe-cuevas.workers.dev`):** `/sitemap-index.xml` y `/sitemap-0.xml` responden 200 `application/xml` (22 URL y 44 alternativas) y `/robots.txt` 200 `text/plain`. Sigue abierto el envío a Search Console y repetirlo en producción.

### AT-132 · `/sitemap.xml` del sitio antiguo ya no existe
- **Severidad:** Baja · **Estado:** Resuelto en E180-I03 (15-11-2026, ADR-098) · **Resuelve:** E180-I03 (la regla la pegó Felipe)
- **Evidencia (E180-I02b, 14-11-2026, verificado en `dist/`):** `main` publicaba `/sitemap.xml` y su `robots.txt` lo declaraba. `@astrojs/sitemap` genera `/sitemap-index.xml` y `/sitemap-0.xml`; no existe `/sitemap.xml`. Buscadores y Search Console que lo tengan registrado recibirían 404.
- **Impacto:** el sitemap viejo registrado deja de leerse hasta que se reenvíe el nuevo.
- **Estado (E180-I03, 15-11-2026):** línea entregada a Felipe: `/sitemap.xml /sitemap-index.xml 301`. Cuando la confirme, `scripts/check-redirects.mjs` pasa a las reglas esperadas con 24 (o 25 con `/`) y se prueba con casos rotos. En la preview, hoy `/sitemap.xml` da 404 (verificado).
- **Resolución (E180-I03, 15-11-2026, verificado en la preview):** Felipe pegó `/sitemap.xml /sitemap-index.xml 301` (commit `c0b2743`). `/sitemap.xml` responde 301 con `Location: /sitemap-index.xml` y ese destino 200 `application/xml`, en un solo salto. `check:redirects` exige ahora 25 reglas. Queda pendiente enviar el sitemap nuevo en Search Console (AT-131).
- **Propuesta (no aplicada: `public/_redirects` lo edita Felipe):** agregar `/sitemap.xml /sitemap-index.xml 301` al bloque de `_redirects` (a la vez, actualizar la cuenta de reglas esperada de `check:redirects`, hoy 23, y su informe) y enviar `sitemap-index.xml` en Search Console tras el cutover (AT-131).

### AT-133 · `minimumReleaseAgeExclude` en `pnpm-workspace.yaml` para una versión de un día
- **Severidad:** Baja · **Estado:** Resuelto en E180-I02c (15-11-2026, ADR-096) · **Resuelve:** —
- **Evidencia (E180-I02b, 14-11-2026, verificado):** al instalar `@astrojs/sitemap@3.7.5` (publicada el 13-11-2026) pnpm agregó `minimumReleaseAgeExclude: ['@astrojs/sitemap@3.7.5']` en `pnpm-workspace.yaml`, que salta el filtro de antigüedad mínima de versiones.
- **Impacto:** esa versión se instaló sin esperar el plazo de seguridad. Es una excepción acotada a una versión exacta.
- **Recomendación:** que Felipe confirme que la acepta; la entrada puede borrarse cuando la versión cumpla el plazo, sin efecto en el lockfile.
- **Resolución (E180-I02c, 15-11-2026, verificado):** Felipe decidió no aceptar la excepción. La 3.7.5 ya tenía más de un día, se quitó `minimumReleaseAgeExclude` y el lockfile cumple las políticas; no hizo falta cambiar de versión (ADR-096).

### AT-134 · Las alternativas del sitemap dependen de `serialize` y del mapa de rutas
- **Severidad:** Baja · **Estado:** Aceptado y controlado · **Resuelve:** —
- **Evidencia (E180-I02b, 14-11-2026, verificado):** la opción `i18n` de `@astrojs/sitemap` no empareja páginas con slugs traducidos; las alternativas salen de `serialize` en `astro.config.mjs`, que importa `src/i18n/routes.ts`.
- **Control:** `verify:seo` exige 22 URL, alternativas es-CL y en-US recíprocas, iguales a los `hreflang` de cada página y a su canonical (7 mutaciones lo hacen fallar).
- **Avance (E180-I03, 15-11-2026, verificado en el `dist/` local):** `serialize` suma `x-default` hacia la versión `/es/` (ADR-098): 22 URL y 66 enlaces; `verify:seo` 1194 de 1194. Sigue aceptado y controlado.
- **Avance (E180-I02c, 15-11-2026, verificado):** sin la excepción de antigüedad, con la misma 3.7.5, el build sigue dando 22 URL con 44 alternativas (22 es-CL y 22 en-US), sin `/`, 404, agradecimiento ni muestra, y `verify:seo` pasa 1149 de 1149: `serialize` funciona igual. Sigue aceptado y controlado.

### AT-135 · `minimumReleaseAge` por defecto es no estricto y no está declarado en el proyecto
- **Severidad:** Baja · **Estado:** Resuelto en E180-I03 (15-11-2026, ADR-097) · **Resuelve:** E180-I03
- **Evidencia (E180-I02c, 15-11-2026):** el proyecto no define `minimumReleaseAge` en `pnpm-workspace.yaml` y usa el valor integrado de pnpm (1440 minutos). Según su documentación (lectura web de un subagente, sin etiqueta de versión en la página), el valor integrado es no estricto «por compatibilidad»: si ninguna versión del rango cumple, pnpm puede instalar una inmadura sin fallar. En una copia temporal, con el valor declarado explícitamente sí fue estricto y falló con 4000 minutos (verificado).
- **Impacto:** la protección de ADR-003 podría no frenar una instalación futura demasiado reciente.
- **Recomendación (no aplicada: fuera del alcance y es configuración de pnpm):** declarar `minimumReleaseAge: 1440` en `pnpm-workspace.yaml` para que sea estricto, con su ADR.
- **Resolución (E180-I03, 15-11-2026, verificado):** `minimumReleaseAge: 1440` declarado en `pnpm-workspace.yaml` (ADR-097). En una copia limpia con pnpm 12.15.0, el lockfile completo se instala con 1440 y falla con 4000. `pnpm config get minimumReleaseAge` devuelve 1440 y `minimumReleaseAgeExclude` sigue sin definir.

### AT-136 · `robots.txt` se sirve como `text/plain` sin charset y sus comentarios con tildes se ven rotos
- **Severidad:** Baja · **Estado:** Resuelto (E190-I01 Fase 2, 15-11-2026) · **Resuelve:** E190-I01 (junto con AT-109 y AT-126)
- **Evidencia (E180-I03, 15-11-2026):** la preview responde `/robots.txt` con `Content-Type: text/plain` sin `charset` (verificado en las cabeceras). Felipe vio en el navegador «propÃ³sito» (dicho por el desarrollador). `public/robots.txt` tiene 6 bytes fuera de ASCII, todos en dos líneas de comentario (verificado).
- **Impacto:** cosmético: los rastreadores ignoran los comentarios y las reglas (`User-agent`, `Allow`, `Sitemap`) son ASCII.
- **Propuesta:** dejar los comentarios de `public/robots.txt` en ASCII (sin tildes), en E190-I01. Alternativa: una regla de cabecera con `charset=utf-8` en `_headers`, que edita Felipe. No se aplicó nada en E180-I03.
- **Resolución (E190-I01, 15-11-2026):** los comentarios de `public/robots.txt` quedan en ASCII (proposito, paginas, pagina); 0 bytes fuera de ASCII; las reglas `User-agent`, `Allow` y `Sitemap` no cambian.
- **Verificación (E190-I01 Fase 2, 15-11-2026):** `/robots.txt` en la preview, 200 `text/plain`, 0 bytes fuera de ASCII; sigue sin `charset` en la cabecera, pero ya no importa porque el contenido es ASCII.
### AT-137 · El informe «sin regla» de `check:redirects` sigue listando `/static/img/felipe_cuevas_cv.png`
- **Severidad:** Baja · **Estado:** Abierto · **Resuelve:** sin iteración (limpieza menor)
- **Evidencia (E190-I01, 15-11-2026):** `INFO_ONLY` en `scripts/check-redirects.mjs` incluye `/static/img/felipe_cuevas_cv.png` como URL sin regla que solo se informa. Desde AT-126 el archivo está en `public/static/img/` y ya lo comprueba (200) el bucle de archivos de `/static/`, así que el informe lo repite.
- **Impacto:** cosmético: una línea redundante en el informe, sin efecto en el resultado.
- **Recomendación:** quitar esa entrada de `INFO_ONLY` cuando se toque el script; no se hizo porque la iteración solo autorizaba ajustar un conteo fijo.

### AT-138 · No se verificó qué hace Pages con el código nuevo de `main` tras el merge
- **Severidad:** Alta (si ocurriera, afecta a producción) · **Estado:** Resuelto en el cutover (15-11-2026): Pages pausado, `main` `d58393c` sin deployment (dicho por Felipe) y la producción siguió en el deployment `5d4464c8` hasta el cambio de dominio · **Resuelve:** E190-I02 (paso 2) y E190-I04
- **Evidencia (E190-I02, 15-11-2026):** la documentación oficial de Pages dice que despliega cada push a la rama de producción, pero no describe el merge ni qué haría con este repositorio. El proyecto `felipe-cuevas-cv` se alimenta de `main`.
- **Impacto:** si Pages reconstruyera con el código nuevo antes de mover el dominio, podría publicar o fallar y degradar producción.
- **Mitigación:** el paso 2 pausa los despliegues automáticos de producción de Pages antes del merge; el último deployment sigue sirviendo el sitio antiguo y es la reversa. En el paso 3 se comprueba que no aparece un deployment nuevo.

### AT-139 · La documentación no cubre cómo quitar un Custom Domain de Workers ni si convive con Pages
- **Severidad:** Media · **Estado:** Resuelto en el cutover (15-11-2026, dicho por Felipe): el apex se quitó de Pages, se borró el CNAME y el Custom Domain se creó en el Worker, con un hueco de minutos (no medido). La convivencia con Pages no se probó y la reversa no se ejecutó · **Resuelve:** E190-I02 y E190-I04
- **Evidencia (E190-I02, 15-11-2026):** la página de Custom Domains (12-11-2026) dice que no se puede crear sobre un hostname con un CNAME existente y que al quitarlo el certificado no se borra solo, pero no describe los pasos para quitarlo ni si un dominio puede estar a la vez en Pages y en un Worker. La reversa del procedimiento depende de ello.
- **Impacto:** un paso de reversa podría no funcionar como está escrito.
- **Mitigación:** el procedimiento quita el dominio de Pages antes de crear el Custom Domain y describe la reversa con el panel; Felipe lo valida en la lectura conjunta y deja anotada cualquier diferencia que vea en el panel.

### AT-140 · El widget de Turnstile debe autorizar el dominio propio antes del cutover (no verificado)
- **Severidad:** Alta (el formulario fallaría en producción) · **Estado:** Resuelto en el cutover (16-11-2026): el envío real desde `felipecuevas.dev` funcionó (correo a las 00:33 CLT, política `2026-11-07`, dicho por Felipe) · **Resuelve:** precondición P4 del procedimiento de E190-I02
- **Evidencia (E190-I02, 15-11-2026):** el Worker verifica Turnstile (`src/worker/contact.ts`); el ensayo del 15-11-2026 se hizo en workers.dev (AT-100). No hay evidencia en el repositorio de que `felipecuevas.dev` esté en la lista de hostnames del widget.
- **Impacto:** tras mover el dominio, el formulario podría rechazar todos los envíos.
- **Recomendación:** Felipe confirma en el panel de Turnstile que `felipecuevas.dev` (y `www` si corresponde) figura en los hostnames, antes de la ventana. Quitar workers.dev se hace después (AT-100, E190-I04).

### AT-141 · `public/_headers` conserva un hash de CSP que ya no corresponde a ningún script
- **Severidad:** Baja · **Estado:** Resuelto en E190-I03 (15-11-2026) · **Resuelve:** E190-I03 (Felipe edita `public/_headers`, ADR-033)
- **Evidencia (E190-I03, 15-11-2026, verificado):** tras retirar la muestra, `pnpm verify:seo` falla 1 de 1192 controles: «ningún hash de la CSP sobra (12 declarados; sobran 1)». El hash sobrante es `'sha256-vEIGBz263muMSlIibMLKBx8+AOeP+/H+Q/A1Snqcj0Y='`: es el único de `script-src` que el build ya no genera (se deduce por exclusión que era el script en línea de la muestra; no se recalculó sobre el `dist/` antiguo).
- **Impacto:** `verify:seo` queda en rojo y la CSP permite el hash de un script que no existe. Sin efecto visible.
- **Propuesta (no aplicada: `public/_headers` lo edita Felipe):** quitar `'sha256-vEIGBz263muMSlIibMLKBx8+AOeP+/H+Q/A1Snqcj0Y='` de la directiva `script-src` de la línea de `Content-Security-Policy` (línea 5), dejando los otros 11 hashes. Después, `pnpm build && pnpm verify:seo` debe dar 1192/1192.
- **Cierre (E190-I03, 15-11-2026):** Felipe quitó el hash de `script-src` en el commit d853c8e. Verificado: `pnpm build && pnpm verify:seo` da 1192 de 1192.
- **Avance (15-11-2026, dicho por Felipe, con capturas):** el widget autoriza `felipecuevas.dev`, `pages.dev` y `workers.dev` (3 de 10 hostnames). No se cierra hasta enviar el formulario en el apex (paso 8 del procedimiento).

### AT-142 · La épica enlaza el archivo de la iteración I02 y no el procedimiento vigente
- **Severidad:** Baja · **Estado:** Resuelto (16-11-2026): `epica.md` enlaza ahora el procedimiento vigente · **Resuelve:** E190-I04 (documental)
- **Evidencia (15-11-2026, verificado):** `190_epica-cutover/epica.md` enlaza `E190-I02-plan-despliegue-reversa.md` (el archivo de la iteración, que solo lista tareas y referencias). El procedimiento vigente, que es lo que se usa en la ventana, es `E190-I02-procedimiento-cutover.md`, y `epica.md` no lo enlaza.
- **Impacto:** quien abre la épica en la ventana llega al archivo de la iteración y debe buscar el procedimiento. Sin efecto en el sitio.
- **Recomendación:** enlazar el procedimiento desde `epica.md` o desde el archivo de la iteración. No se renombró nada.

### AT-143 · La regla «Redirect from WWW to root» ya existía en la zona y no estaba documentada
- **Severidad:** Baja · **Estado:** Abierto (documental) · **Resuelve:** sin iteración asignada (valorar en E190-I04)
- **Evidencia (cutover, 15-11-2026, dicho por Felipe):** en el paso 7 la zona ya tenía la regla «Redirect from WWW to root» (`https://www.*` → `https://${1}`, 301, con query), que se dejó. El procedimiento (ADR-101) suponía crearla. Verificado por el agente el 16-11-2026: `https://www.felipecuevas.dev/es/` responde 301 a `https://felipecuevas.dev/es/`.
- **Impacto:** si la regla se borra o cambia en la zona, `www` deja de redirigir sin que ningún archivo del repositorio lo muestre. Sin efecto hoy.
- **Recomendación:** dejar la regla anotada en el procedimiento (hecho: «Registro de ejecución») y, en la reversa, recordar que `www` debe volver a agregarse como dominio de Pages (hoy no figura; motivo no verificado).

### AT-144 · Caché DNS negativa en el router de Felipe tras mover el dominio
- **Severidad:** Baja · **Estado:** Aceptado (observación) · **Resuelve:** —
- **Evidencia (cutover, 15-11-2026, dicho por Felipe):** tras el hueco del dominio, el router de Felipe siguió sin resolver `felipecuevas.dev` cerca de 1 h por caché DNS negativa. No se midió con otra red. El agente observó el 16-11-2026 un solo `curl` a `/es/` con código 000 que no se repitió (3 de 3 en 200); no se atribuye a esta causa.
- **Impacto:** quien consultó el dominio durante el hueco pudo no resolverlo un tiempo. Sin efecto en el sitio.
- **Recomendación:** para un cambio de dominio futuro, avisar que la caché negativa del resolutor puede alargar el hueco para algunos usuarios.

### AT-145 · E200-I01 asigna ADR-104, ADR-105 y ADR-106 y los de E200 chocan con el correlativo real
- **Severidad:** Media · **Estado:** Resuelto en E200-I00 (24-11-2026) · **Resuelve:** E200-I01 (antes de registrar sus ADR); cerrado por E200-I00
- **Evidencia (23-11-2026):** `decisiones.md:1127` es ADR-104 (ventana del cutover) y `decisiones.md:1134` es ADR-105 (retiro de `docs/`); el último ADR real era ADR-105. `E200-I01-preparacion-estructural.md:100`, `:112` y `:118` redactan otros tres ADR con los números 104, 105 y 106, y E200-I02 a E200-I14 siguen con ADR-107 a ADR-119 (16 ADR en total, de ADR-104 a ADR-119; por ejemplo `E200-I02-transicion-tema.md:125` y `E200-I14-recursos.md:118`). Los campos «ADR relacionados» de E200-I02 en adelante citan «ADR-104» con el sentido de «épica abierta», no el de la ventana del cutover.
- **Impacto:** al registrar los ADR de E200 con esos números, `decisiones.md` tendría ADR-104 y ADR-105 duplicados y las referencias cruzadas de las 14 iteraciones apuntarían a la decisión equivocada. Hoy no hay efecto en el sitio.
- **Recomendación:** al ejecutar E200-I01, renumerar los 16 ADR de E200 desde el primer número libre, **ADR-107** (ADR-106 lo toma el paso 9b de E190-I04), y corregir todas las referencias cruzadas; verificar el último número en `decisiones.md` antes de asignar. Esta iteración no renumeró ni registró nada de E200 (instrucción de Felipe).
- **Actualización (24-11-2026, decisión de Felipe):** el registro de E200 y la renumeración de sus ADR los hace **E200-I00**, no E200-I01, y **ADR-107 queda reservado** para esa iteración. E200-I00 no existe todavía como archivo (no verificado su alcance); `E200-I01-preparacion-estructural.md:30` y `:42` siguen diciendo que lo hace E200-I01 y deberán corregirse cuando E200-I00 se cree.
- **Cierre (E200-I00, 24-11-2026):** los 16 ADR de E200 se renumeraron +3 (ADR-104 a ADR-119 pasan a ADR-107 a ADR-122) en `epica.md` y E200-I01 a E200-I14, con la tabla «antiguo → nuevo» en `epica.md`; los ADR-104 a ADR-106 reales no cambiaron y `decisiones.md` no se tocó. Los textos de ADR-107 a ADR-122 siguen sin registrarse: cada iteración registra el suyo.

### AT-146 · E200 existe en el árbol sin registrar en `registro-log.md` ni en `_planificacion/README.md`, y su carpeta no sigue la convención
- **Severidad:** Baja · **Estado:** Resuelto en E200-I00 (24-11-2026) · **Resuelve:** E200-I01; cerrado por E200-I00
- **Evidencia (23-11-2026):** el commit `fe69d42` agregó `_planificacion/200-epica-ajustes-visuales/` con 15 archivos (`epica.md` y E200-I01 a E200-I14, todas `[ ]`; verificado con `git ls-files`). `E200` no aparece en `_planificacion/README.md`, `registro-log.md`, `auditoria-tecnica.md` ni `decisiones.md` (0 coincidencias); el resumen del registro sigue en «20 épicas · 64 iteraciones» y el árbol del README termina en `190_epica-cutover/`. Las demás carpetas son `NNN_epica-<slug>` (guion bajo tras el número); esta es `200-epica-...` (guion medio), y el ADR-104 de E200 la nombra con guion bajo (`E200-I01-preparacion-estructural.md:103`).
- **Impacto:** `registro-log.md`, que es la fuente única de verdad, no refleja la épica; quien lo lea no verá E200. No verificado: que algún script o enlace dependa del patrón `NNN_epica-`.
- **Recomendación:** E200-I01 la registra (21 épicas y 78 iteraciones, ya previsto en `E200-I01-preparacion-estructural.md:42`) y Felipe decide si renombra la carpeta a `200_epica-ajustes-visuales/` con `git mv`. No se registró ni renombró en esta iteración (instrucción de Felipe).
- **Actualización (24-11-2026, decisión de Felipe):** el registro lo hace E200-I00 (no E200-I01); hasta entonces `_planificacion/README.md` y `registro-log.md` indican E200 como siguiente trabajo, sin registrarla. El renombre de la carpeta sigue siendo decisión de Felipe.
- **Cierre (E200-I00, 24-11-2026):** E200 quedó registrada en `registro-log.md` y `_planificacion/README.md` con 15 iteraciones (E200-I00 a E200-I14; 21 épicas y 79 iteraciones, recuento verificado: 64 IDs únicos en archivos y en el registro más los 15 de E200), y la carpeta se renombró con `git mv` a `200_epica-ajustes-visuales/` (instrucción de Felipe). Las menciones a la ruta antigua en esta entrada, en AT-145 y en las bitácoras de E190 se conservan como evidencia histórica.

### AT-147 · Las preview URL de E200 (`preview_urls: true`) chocan con AT-100 y no está confirmado que Turnstile las cubra
- **Severidad:** Media · **Estado:** Resuelto (cierre de E200, 26-11-2026): la prueba real del envío se hizo en producción, con Turnstile funcionando (dicho por Felipe); la preview no se usó para enviar, así que la cobertura de Turnstile en las previews deja de importar · **Resuelve:** E200-I13 (trasladado desde E200-I01 por ADR-123); cerrado en el cierre de E200
- **Evidencia (23-11-2026):** `E200-I01-preparacion-estructural.md:112-115` decide `"preview_urls": true` con URL de rama `<rama>-felipecuevas-dev.felipe-cuevas.workers.dev`; AT-100 (`auditoria-tecnica.md:884`) recomienda retirar el hostname de workers.dev de Turnstile tras `workers_dev: false`; el widget autoriza `felipecuevas.dev`, `pages.dev` y `workers.dev` (`E190-I02-procedimiento-cutover.md:32`, dicho por Felipe). `src/worker/contact.ts:125-139` solo exige `success === true` en siteverify y no revisa el `hostname` de la respuesta. **No verificado:** que la entrada `workers.dev` del widget cubra los subdominios de preview, y que ninguna tarea de E200-I01 pruebe el formulario en la URL de rama.
- **Impacto:** sin `workers.dev` en Turnstile el formulario no se puede probar en las previews; con él, cualquier subdominio de workers.dev podría mostrar el widget con la clave pública (inferencia, no verificada). Sin efecto en producción hoy.
- **Recomendación:** E200-I01 agrega una tarea para probar el formulario en la URL de rama y decidir entre mantener `workers.dev` en el widget, usar un widget aparte para previews o validar `hostname` en el Worker (cambio de código, con ADR). **AT-100 queda pospuesto** hasta esa decisión (Felipe, 23-11-2026, ADR-106). E200-I01 solo deberá agregar `"preview_urls": true` en `wrangler.jsonc`.
- **Avance (E200-I01 parte B, 24-11-2026):** la preview responde con `X-Robots-Tag: noindex` (verificado). Turnstile y el envío se prueban en E200-I13 (ADR-123); el hallazgo pasa a esa iteración.
- **Avance (E200-I01 fase 2, 24-11-2026):** según la documentación de Cloudflare (Previews actualizada el 24-09-2026), una Worker Preview parte sin variables ni secretos de producción y su URL de workers.dev lleva `X-Robots-Tag: noindex`; falta confirmarlo en vivo con la primera preview (requiere el push de `ajustes-visuales`). No está verificado que la entrada `workers.dev` de Turnstile cubra los subdominios de preview. Depende de P-06.

### AT-148 · `git fetch` y `git ls-remote` fallan con error de certificado SSL en esta máquina
- **Severidad:** Baja · **Estado:** Abierto · **Resuelve:** sin iteración asignada
- **Evidencia (23-11-2026):** `git ls-remote` sin opciones → `fatal: unable to access 'https://github.com/ffelipecuevasc/cv.git/': SSL certificate problem: unable to get local issuer certificate`. Con `git -c http.sslBackend=schannel fetch --all --prune` (autorizado una vez por Felipe) terminó con código 0 y `main` = `origin/main` = `fe69d42`. El mismo fallo se registró el 16-11-2026 (`E190-I02-procedimiento-cutover.md:94`: el tag `sitio-antiguo-2026-11` quedó sin verificar en origin).
- **Impacto:** el agente no puede consultar origin sin una opción manual; el estado remoto que informa es el de la última sincronización y el tag de retorno en origin sigue sin verificarse desde esta máquina.
- **Recomendación:** Felipe decide si fija `http.sslBackend=schannel` o el paquete de certificados correcto en su configuración de git. El agente no toca la configuración de git ni los certificados; mientras tanto, usa la opción `-c http.sslBackend=schannel` solo con autorización.

### AT-149 · `.claude/settings.json` no permite los scripts de verificación y permite un `pnpm test` que no existe
- **Severidad:** Baja · **Estado:** Resuelto (24-11-2026, commit `041745e` de Felipe; ver AT-154 por los nombres de herramientas de Playwright) · **Resuelve:** E200-I01 (bloque de `.claude/settings.json` para Felipe, ADR-033)
- **Evidencia (24-11-2026, verificado):** `AGENTS.md:34` permite ejecutar `pnpm test` y los scripts `verify`, `verify:seo`, `check:i18n` y `check:redirects`. `.claude/settings.json:5-28` solo tiene en `allow` `dev`, `build`, `preview`, `check`, `lint`, `format`, `format:check` y `test` (también con `pnpm run`): faltan los cuatro scripts de verificación, que `package.json:21-24` sí define. A la inversa, `settings.json:13` y `:21` permiten `pnpm test` y `package.json:11-25` no tiene un script `test`. Relacionado: `decisiones.md:231` (ADR-033) dice que los archivos de Wrangler van en `deny`, pero `settings.json:56-58` los deja en `ask`.
- **Impacto:** el agente pide permiso en cada iteración para los comandos de regresión que E200-I01 a E200-I14 exigen; `pnpm test` no hace nada útil. Sin efecto en el sitio.
- **Recomendación:** Felipe agrega a `allow` `pnpm verify`, `pnpm verify:seo`, `pnpm check:i18n` y `pnpm check:redirects` (con y sin `pnpm run`) y decide si quita `test` de `settings.json` y de `AGENTS.md:34` o define el script. El agente no edita `.claude/` ni `AGENTS.md`.
- **Avance (E200-I01 fase 1, 24-11-2026):** el bloque exacto de `.claude/settings.json` (agrega los cuatro scripts de verificación, con y sin `pnpm run`; quita `pnpm test`; suma `mcp__playwright__*` con `ask` para `browser_evaluate`, `browser_run_code`, `browser_file_upload` y `browser_install`, y `enabledMcpjsonServers: ["playwright"]`; `deny` idéntico) está en `99_bitacora/2026-11-24_E200-I01.md`. Sigue abierto hasta que Felipe lo pegue; la fase 2 verifica los nombres reales de las herramientas de Playwright MCP. Falta además decidir si se quita `test` de `AGENTS.md:34` (el bloque de `AGENTS.md` lo quita).

### AT-150 · BL-07 está cerrado pero no figura en la tabla del backlog
- **Severidad:** Baja · **Estado:** Abierto (documental) · **Resuelve:** sin iteración asignada
- **Evidencia (24-11-2026, verificado):** `decisiones.md:577` y `:579` (ADR-061) dicen que la clasificación de certificaciones quedó por validar en BL-07 y que ADR-061 «Cierra BL-07». La sección «Backlog no agendado» de `registro-log.md` lista BL-01 a BL-06 y BL-08 a BL-10, y deja tachados BL-03 y BL-06 al cerrarlos, pero no tiene fila de BL-07.
- **Impacto:** quien lea el backlog ve un hueco en la numeración y no sabe si BL-07 se perdió. Sin efecto en el sitio.
- **Recomendación:** agregar una fila `~~BL-07~~` con su cierre (ADR-061, E50-I02) en una próxima edición documental. No se agregó en E200-I00 por quedar fuera de su alcance.

### AT-151 · E200-I06 reutiliza las utilidades del campo de puntos del hero y no repite la matriz de ADR-016
- **Severidad:** Media · **Estado:** Resuelto (E200-I06, parte A, 25-11-2026) · **Resuelve:** E200-I06 (tarea nueva al ejecutarla)
- **Evidencia (24-11-2026):** `texture-dots` y `texture-halo` son utilidades de `src/styles/global.css:224-242` que hoy usa solo `Hero.astro`. `E200-I06-educacion.md` (tarea «Cabecera») pide ajustar la máscara y el halo «con una variable y no con una copia de las utilidades», es decir, tocar las utilidades que alimentan al hero; su revisión visual y su criterio de aceptación no incluyen la matriz sin scroll del hero (1366×638, 1440×770, 1536×734 y 1920×950, ADR-016), que `epica.md` exige solo «si la iteración afecta a la portada». Las iteraciones E200-I07 a I14 reutilizan la misma variable.
- **Impacto:** un cambio en la máscara o el halo podría mover o cubrir algo del hero sin que ninguna iteración lo mida (el hero debe verse completo sin scroll, `DESIGN.md:38`).
- **Recomendación:** E200-I06 agrega una tarea que repita la matriz del hero en ambos temas, idiomas y los 3 perfiles, o que compare los estilos calculados de `texture-dots` y `texture-halo` en el hero antes y después. Las iteraciones siguientes la repiten si cambian esas utilidades.
- **Avance (E200-I05, 25-11-2026):** E200-I05 no tocó `texture-dots` ni `texture-halo`; aun así se midió el hero sin scroll en 1366×638 y 1920×950 en la preview (correcto). Sigue abierto: E200-I06 debe agregar la tarea de la matriz completa al empezar.
- **Resolución (E200-I06, parte A, 25-11-2026):** la cabecera de Educación está alineada a la izquierda y la máscara del hero (60 % / 45 %) deja los puntos a la derecha del texto, así que no hizo falta variable: `global.css` y `Hero.astro` no cambiaron (`git diff --stat`). Comparación del `dist/` antes y después: en `/es/` y `/en/` solo cambia el empaquetado del CSS de las curvas y la clase `shape-a`/`shape-b` de sus piezas (tamaño calculado 360 × 320 y máscara idénticos); el CSS del hero no cambia. Por la regla de la tarea, la matriz completa no se repite; la próxima iteración que toque `texture-dots` o `texture-halo` la corre.
- **Verificación (E200-I06, parte C, 25-11-2026, preview `147752f`):** hero sin scroll en 1366×638 y 1920×950, es y en, claro y oscuro (contenido hasta 581 y 740 px).

### AT-152 · E200-I03 puede superar el presupuesto de 120 KB de fuentes
- **Severidad:** Media · **Estado:** Resuelto (E200-I03, fase 2, 24-11-2026) · **Resuelve:** E200-I03
- **Medición (E200-I03 fase 1, 24-11-2026):** WOFF2 latinos servidos por la API CSS2 de Google Fonts: Sora `wght 300..600` 33.652 B, Work Sans `wght 400..600` 50.316 B, IBM Plex Mono 400 14.648 B y 500 14.904 B; total 113.520 B (110,9 KiB), bajo el tope de 120 KiB con 9,1 KiB de holgura. Sigue abierto hasta medir `_astro/fonts` en el `dist/` (fase 2).
- **Resolución (E200-I03 fase 2, 24-11-2026):** `dist/_astro/fonts` con los cuatro WOFF2 suma 113.520 B (110,9 KiB); `verify:seo` 1192/1192 con el control de 120 KB en verde. Sin subir el límite.
- **Evidencia (24-11-2026):** `scripts/verify-seo.mjs:2743` fija `FONTS_MAX_KB = 120` y mide `_astro/fonts` en KiB (`:2744`, `:2771`). Las fuentes actuales de `src/assets/fonts/` suman 85.576 bytes (83,6 KiB: Cinzel 25.904, Josefin Sans 28.528 y su cursiva 31.144). E200-I03 las reemplaza por Sora y Work Sans variables y dos archivos estáticos de IBM Plex Mono (400 y 500), sin cursivas. **No verificado:** el peso de esos WOFF2 con subconjunto latino ni el del `dist/` actual.
- **Impacto:** `verify:seo` fallaría si el total supera 120 KiB, y más peso de fuentes empeora el LCP frente a la línea base de ADR-015 (`/es/` móvil 1,68 s).
- **Recomendación:** medir los cuatro archivos antes de fijar la escala (tarea «Fuentes» de E200-I03, que ya manda detenerse y consultar a Felipe si se pasa). Si no caben, reducir pesos o el subconjunto; no subir el límite sin un ADR.

### AT-153 · `pnpm format:check` falla en `main` por `wrangler.jsonc` sin salto de línea final
- **Severidad:** Baja · **Estado:** Resuelto (24-11-2026, commit `08ec010` de Felipe; `pnpm format:check` pasa) · **Resuelve:** E200-I01 (el bloque de `wrangler.jsonc` que recibe Felipe debe terminar con salto de línea) o Felipe antes
- **Evidencia (24-11-2026, verificado en E200-I00):** `pnpm format:check` termina con código 1 y una sola advertencia: `wrangler.jsonc`. El archivo es idéntico al de `main` (`git diff main -- wrangler.jsonc` vacío) y Prettier solo agregaría un salto de línea tras la `}` de la línea 18 (el archivo termina sin él). El último commit que lo modificó es `17135e9` (E190-I04, paso 9b). **No verificado:** desde cuándo falla; la Definition of Done de E190-I04 no registra este fallo.
- **Impacto:** `format:check` queda en rojo para todas las iteraciones de E200 y oculta fallos reales. Sin efecto en el sitio.
- **Recomendación:** Felipe agrega el salto de línea final al aplicar el bloque de E200-I01 (o en un commit propio); el agente no edita `wrangler.jsonc` (ADR-033). Mientras no se corrija, cada iteración anota este fallo previo en vez de confundirlo con uno propio.
- **Avance (E200-I01 fase 1, 24-11-2026):** el bloque de `wrangler.jsonc` de la bitácora `2026-11-24_E200-I01.md` termina con salto de línea y se validó: `prettier --stdin-filepath wrangler.jsonc` no produce diferencias sobre el contenido propuesto. `pnpm format:check` en el árbol actual sigue fallando solo por ese archivo. Se cierra cuando Felipe aplique el bloque y `format:check` dé verde.
- **Cierre (E200-I01 fase 2, 24-11-2026):** Felipe aplicó el bloque (commit `08ec010`); `pnpm format:check` pasa («All matched files use Prettier code style!»).

### AT-154 · El bloque de permisos de Playwright MCP usa nombres de herramientas que no existen y deja sin confirmación `browser_run_code_unsafe`
- **Severidad:** Media · **Estado:** Abierto · **Resuelve:** E200-I01 (Felipe pega el bloque corregido de la bitácora `2026-11-24_E200-I01.md`)
- **Evidencia (24-11-2026, verificado):** `tools/list` de `@playwright/mcp@0.0.85` (25 herramientas, protocolo 2024-11-05) incluye `browser_run_code_unsafe` (descripción: «Unsafe: executes arbitrary JavaScript in the Playwright server process and is RCE-equivalent»), `browser_evaluate`, `browser_file_upload` y `browser_drop` (lee archivos del disco), y **no** incluye `browser_run_code` ni `browser_install`. `.claude/settings.json:70` y `:72` (hoy en `main`) ponen en `ask` esos dos nombres inexistentes y `permissions.allow` tiene `mcp__playwright__*`. Como `ask` solo prevalece sobre `allow` en los nombres que coinciden, `browser_run_code_unsafe` y `browser_drop` quedan permitidos sin confirmación. `AGENTS.md:35` repite los nombres equivocados. La causa fue un nombre supuesto por el agente en la fase 1 y no verificado.
- **Impacto:** una sesión podría ejecutar JavaScript arbitrario en el proceso del servidor de Playwright o leer archivos del disco sin pedir confirmación. Sin efecto en el sitio; el agente no ha usado esas herramientas (no están cargadas en esta sesión).
- **Recomendación:** Felipe pega el bloque corregido (`ask`: `browser_evaluate`, `browser_run_code_unsafe`, `browser_file_upload` y `browser_drop`) y la línea corregida de `AGENTS.md:35`. Cada cambio de versión del servidor exige repetir `tools/list`.

### AT-155 · `"preview_urls": true` publica en workers.dev las URL de cada versión de producción (premisa de ADR-108)
- **Severidad:** Media · **Estado:** Resuelto en el cierre final de E200 (26-11-2026: `main` en `322f4e7` con `"preview_urls": false`; URL de versión, preview de rama y workers.dev en 404, producción en 200). Antes: Aceptado hasta el cierre de E200 (ADR-124, 24-11-2026; antes: resuelto en E200-I01 fase 2 parte B con ADR-123) · **Resuelve:** cierre de E200 (apagar `preview_urls`, tarea de `epica.md`)
- **Evidencia (24-11-2026, verificado en vivo con `Invoke-WebRequest`):** `https://53b3bdd2-felipecuevas-dev.felipe-cuevas.workers.dev/es/` y `https://820f4862-felipecuevas-dev.felipe-cuevas.workers.dev/es/` (las dos versiones de producción anotadas en E190-I04, anteriores a `preview_urls: true`) responden 200 `text/html` de 78.411 bytes con `X-Robots-Tag: noindex`. Un prefijo inventado (`deadbeef-…`) y la URL de la rama aún sin push (`ajustes-visuales-felipecuevas-dev.felipe-cuevas.workers.dev`) responden el 404 genérico de Cloudflare (19.986 bytes); `https://felipecuevas-dev.felipe-cuevas.workers.dev/es/` sigue en 404 `text/plain` de 17 bytes. Documentación de Cloudflare (Version URLs, actualizada el 19-11-2026): «If Version URLs are enabled, the URL is public and available after version creation»; usan «the resources configured for that Worker version»; workers.dev: «Disabling your workers.dev route does not disable Version URLs, Preview URLs, or Deployment URLs.»; Wrangler: `preview_urls` «Enables Version URLs and workers.dev Preview URLs». **No verificado:** si la URL de la versión activa actual también responde (se desconoce su ID) ni si `/api/*` responde en esos hosts.
- **Impacto:** workers.dev «apagado» (ADR-101, paso 9b de E190) vuelve a servir el sitio completo en una URL por cada versión desplegada, con los recursos de producción; las versiones antiguas, con sus textos y políticas, quedan públicas de forma permanente mientras el ajuste siga activo. Con `noindex` el riesgo de duplicados en buscadores es bajo y no hay datos nuevos expuestos (es el mismo sitio público), pero contradice la intención de AT-100 y de ADR-101.
- **Recomendación:** Felipe decide entre las opciones de P-06 (aceptar, Cloudflare Access, experimento con `"preview_urls": false`, previews en dominio propio o sin preview).
- **Avance (24-11-2026):** Felipe eligió el experimento (ADR-123): bloque de `wrangler.jsonc` con `"preview_urls": false` y `"previews": {}` en la bitácora de E200-I01. La versión activa de producción es `b4a0ae27` (dato de Felipe). Se cierra si en la parte B las tres URL de versión dan 404.
- **Cierre (24-11-2026, verificado en vivo):** con `"preview_urls": false` en `main` (`00400eb`), `53b3bdd2`, `820f4862` y `b4a0ae27` responden 404 `text/plain` de 17 bytes en `/es/` y `/en/`; producción sigue en 200.
- **Reabierto y aceptado (24-11-2026, ADR-124):** con `false`, las Worker Previews tampoco tienen URL («No URLs enabled» en el panel, dicho por Felipe). Felipe decidió volver a `"preview_urls": true` solo durante E200: las URL de versión vuelven a ser públicas, con `noindex`. Riesgo aceptado; `/api/*` en esas URL se mide en la parte B (solo GET y OPTIONS). Se cierra cuando, al terminar E200, `preview_urls` se apague y las URL de versión vuelvan a 404.
- **Estado verificado (24-11-2026, parte B, `curl`):** con `"preview_urls": true` en `main` (`67bf3c7`), `53b3bdd2`, `820f4862` y `b4a0ae27` responden de nuevo 200 `text/html` en `/es/` (78.411 bytes; `b4a0ae27` también en `/en/`) con `noindex`; la versión de la preview, `07cd21a5`, también. `/api/contacto` en `b4a0ae27` responde 405 a GET y OPTIONS (sin CORS). Aceptado hasta el cierre de E200 (ADR-124).

### AT-156 · Los builds de preview fallan porque `wrangler.jsonc` no tiene bloque `previews`
- **Severidad:** Media · **Estado:** Resuelto (24-11-2026, E200-I01 fase 2; dicho por Felipe: los builds de preview de `ajustes-visuales` pasan, «Ready») · **Resuelve:** E200-I01 (bloque de `wrangler.jsonc` de ADR-123, que aplicó Felipe)
- **Evidencia (24-11-2026, dicho por Felipe; no visto en el panel por el agente):** los dos builds de preview de `ajustes-visuales` fallaron en `npx wrangler preview` con «Your Wrangler configuration is missing a previews block» (Wrangler 4.153.0); `pnpm build` pasó y producción no se afectó. La documentación (Previews > Configuration, actualizada el 22-09-2026) dice que el bloque «is required, but it can be empty». `wrangler.jsonc` (`main`, `08ec010`) no lo tiene. ADR-108 y la fase 1 no lo previeron. Validado: `"previews": {}` cumple `node_modules/wrangler/config-schema.json` (`PreviewsConfig`, línea 4431) y `"previews": 5` falla.
- **Impacto:** no hay preview de rama; la revisión de E200 en la URL de rama queda bloqueada. Sin efecto en producción.
- **Recomendación:** aplicar el bloque de ADR-123 y repetir el push de `ajustes-visuales`.
- **Avance (24-11-2026):** el bloque está en `main` (`00400eb`) y `ajustes-visuales` (`009eeb0`) lo contiene y está en `origin`. El estado del nuevo build de preview no se conoce (el mensaje de Felipe llegó sin los datos del panel); la URL esperada da 404. Sigue abierto hasta ver el build.
- **Cierre (24-11-2026, dicho por Felipe):** con `"previews": {}` los builds de preview pasan («Ready»); la falta de URL se debe a `"preview_urls": false`, no a este hallazgo (ADR-124).

### AT-157 · Giscus reenvía el tema al iframe con cada cambio de clase de `<html>`, también con `theme-switching`
- **Severidad:** Baja · **Estado:** Abierto (backlog) · **Detectado en:** E200-I02 fase 1 (24-11-2026, lectura de `src/scripts/giscus.ts`)
- **Evidencia:** `initGiscus` observa el atributo `class` de `<html>` y llama a `sendTheme` en cada mutación. Desde ADR-110, cada cambio de tema agrega y quita `theme-switching`, con dos `postMessage` extra con el mismo tema. En local, Giscus cambió bien de claro a oscuro (captura de Playwright).
- **Impacto:** ninguno visible; mensajes redundantes al iframe.
- **Recomendación:** si se vuelve a tocar `giscus.ts`, enviar el tema solo cuando cambie `.dark` (guardar el último valor enviado). Fuera del alcance de E200-I02.
- **Avance (E200-I02 fase 2, 24-11-2026, preview de rama):** con el iframe de Giscus aún sin cargar (carga diferida), cada cambio de tema deja en la consola la advertencia «Failed to execute 'postMessage' on 'DOMWindow': The target origin provided ('https://giscus.app') does not match the recipient window's origin» (4 veces en el recorrido). Sin efecto visible: con el iframe cargado, el tema cambia bien (`light.css` ↔ `transparent_dark.css`). La misma recomendación lo resuelve: no enviar si el iframe no ha cargado.



### AT-158 · Con Sora, «+2.000» choca con la cifra vecina a 360 px en Docente (E200-I03)
- **Severidad:** Media · **Estado:** Resuelto (E200-I03, fase 5, 25-11-2026) · **Resuelve:** E200-I03
- **Evidencia (24-11-2026, preview `0d4ab31`, Playwright):** a 360 px las bandas de cifras de 3 columnas (`MentoringBand.astro` en `/es/docente/` y `/en/lecturer/`; `Achievements.astro` en `/es/talento-digital/` y `/en/talento-digital/`) usan `clamp(1.9rem, 3vw, 2.6rem)` = 30,4 px; «+2.000» en Sora 400 mide 109 px en una columna de 109 px con 77 px de contenido. En Docente se lee «+2.0001» (toca el «1» de la celda siguiente); en Talento Digital cabe sin tocar a la vecina (16 px de separación). Desde 768 px solo invade el relleno (7–9 px), sin choque. Con Cinzel no pasaba: sus cifras eran más angostas.
- **Impacto:** criterio «sin desbordes» de E200-I03 incumplido en móvil; lectura errónea de la cifra.
- **Recomendación:** bajar el mínimo del `clamp()` de esas `dd` a 1,75 rem (28 px; «+2.000» ≈ 100 px) o menor, sin tocar la composición. Lo decide Felipe.
- **Fase 4 (24-11-2026, local, `clamp(1.75rem, 3vw, 2.6rem)` aprobado por Felipe):** no alcanza. Con 28 px, «+2.000» mide 100 px: a 360 px queda a 9 px del «1» en Docente/Lecturer (criterio: 12 px) y a 320 px es más ancho que su columna (100 > 96) y choca (−4,3 px). Talento Digital: 25 px a 360 y 11,7 px a 320. Escritorio sin cambios (41 px desde 1.366). Sigue abierto; opciones en la bitácora.
- **Resolución (E200-I03 fase 5, 25-11-2026):** Felipe elige `clamp(1.625rem, 3vw, 2.6rem)` en `MentoringBand.astro` y `Achievements.astro`. Medido en local (es y en, claro y oscuro): «+2.000» mide 93,2 px; a 360 px la separación mínima es de 16,2 px (Docente/Lecturer) y 32,2 px (Talento Digital); a 320 px cabe en su columna (93,2 / 96 px) con 2,8 px de separación en Docente/Lecturer y 18,8 px en Talento Digital. «+150» mide 69,3 px. Escritorio sin cambios (41 px a 1.366 y 41,6 px a 1.920).

### AT-159 · Con Work Sans, la grilla de tecnologías de Desarrollador desborda a 320 px (E200-I03)
- **Severidad:** Baja · **Estado:** Resuelto (E200-I03, fase 5, 25-11-2026) · **Resuelve:** E200-I03
- **Evidencia (24-11-2026, local, Playwright):** a 320 px `/es/desarrollador/` y `/en/developer/` tienen scroll horizontal (`scrollWidth` 329 y 327). Lo causa `TechnologyWall.astro`: en mosaicos de 2 columnas, el texto del rol («Authentication» y similares, Work Sans 400 de 13 px) mide 93 px en una etiqueta de 58 px y empuja la grilla. Producción, todavía con Josefin, da 321 y 320 px: el desborde existía en 1 px y E200-I03 lo amplía a 7–9 px. A 360 px no hay scroll.
- **Impacto:** scroll horizontal en móviles de 320 px (iPhone SE de 1.ª generación y similares), fuera de la matriz de E200 (360 px es el ancho mínimo revisado hasta ahora).
- **Recomendación:** permitir el corte de palabra en el rol (`overflow-wrap: anywhere` o `min-width: 0` en la etiqueta) sin cambiar tamaños; lo decide Felipe.
- **Resolución (E200-I03 fase 5, 25-11-2026):** `overflow-wrap: anywhere` en `.role` de `TechnologyWall.astro` (decisión de Felipe). A 320 px «Authentication» se parte en 2 líneas («Authenti / cation») dentro de su etiqueta de 58 px y Desarrollador/Developer ya no tiene scroll horizontal. Los nombres de los mosaicos («PostgreSQL», «Oracle Database») ya se partían igual en producción, porque su `overflow-wrap: anywhere` es anterior.

### AT-160 · La frase del pie ocupa más de 3 líneas entre 768 y 1.279 px (E200-I04)
- **Severidad:** Baja · **Estado:** Resuelto (E200-I04, decisión de Felipe, 25-11-2026) · **Resuelve:** E200-I04
- **Evidencia (25-11-2026, local, Playwright):** con 3 columnas desde 768 px, la columna de marca mide 213 px a 768, 257 a 900, 299 a 1.024, 357 a 1.200 y 384 desde 1.280. La frase (opción A, Work Sans 400 de 15,5 px, 44 caracteres de ancho máximo) ocupa 6 líneas a 768, 5 a 900 y 1.024 (4 en inglés a 1.024), 4 a 1.100 y 1.200, y 3 desde 1.280, en es y en. A 320 y 360 px (una columna) ocupa 5 y 4 líneas, sin desbordes.
- **Impacto:** el criterio de E200-I04 «3 líneas o menos desde 768 px» no se cumple; el pie se ve correcto, pero la columna de marca queda más alta que las otras entre 768 y 1.279 px.
- **Recomendación:** ver las opciones en `99_bitacora/2026-11-25_E200-I04.md`; lo decide Felipe.
- **Resolución (25-11-2026):** Felipe elige la opción 1: el criterio pasa a «3 líneas o menos desde 1.280 px; entre 768 y 1.279 px puede ocupar hasta 6». Entre 768 y 1.279 px la frase ocupa de 4 a 6 líneas, sin desbordes; desde 1.280 px, 3. Sin cambios de código.

### AT-161 · Con la máscara de la vista previa, las curvas bajan `text-soft` a 3,67:1 en oscuro (E200-I05)
- **Severidad:** Media · **Estado:** Resuelto (E200-I05, fase 1, 25-11-2026) · **Resuelve:** E200-I05
- **Evidencia (25-11-2026, local, Playwright):** con una máscara que despejaba solo el 25 % central, el peor píxel dentro de las cajas de `dt` y contexto (texto oculto, fondo capturado y compuesto con el color del texto) daba 3,67:1 en oscuro a 360 px, 3,95 a 1.366 y 3,96 a 1.024, sobre una curva dorada (`gold` al 40 % sobre `orient-800`). En teoría, una curva dorada sin máscara bajo `text-soft` da 2,65:1. En claro, el texto pequeño cumplía.
- **Impacto:** el criterio «contrastes de 4.4 donde lo cruza una curva» no se cumplía en oscuro.
- **Resolución:** máscara transparente hasta el 45 % y opaca al 95 % (bajo 640 px, 55 % → 100 %), más un desvanecido de cada pieza desde su esquina. Peor caso medido en 20 combinaciones (es/en, claro/oscuro, 360 a 1.920 px): texto pequeño 4,51:1 (contexto, claro, 768 px); en oscuro 4,57:1 (1.366 px); signo «+» 3,87:1 (texto grande, umbral 3). Las curvas siguen visibles en las esquinas.

### AT-162 · El campo de puntos baja el contraste de texto pequeño donde un punto cae bajo una letra (heredado del hero, E200-I06)
- **Severidad:** Media · **Estado:** Aceptado (decisión de Felipe, 25-11-2026, opción a; confirmado por Felipe en el cierre final de E200, 26-11-2026) · **Resuelve:** decisión de Felipe (E200-I06, parte B)
- **Evidencia (25-11-2026, local, Playwright, mismo método de peor píxel que AT-161):** con `texture-dots`, el peor píxel bajo texto pequeño da en la cabecera de Educación 4,32:1 (bajada, claro) y 2,25:1 (bajada, oscuro), y 1,23:1 en el rótulo de la franja `cloud` en oscuro (un punto dorado al 50 % bajo una letra). **El hero de Inicio en producción mide lo mismo o peor:** 4,19:1 en claro y 1,35:1 en oscuro en sus párrafos. Teoría: un punto `primary` al 30 % bajo `text-soft` en claro da 4,29:1 y un punto dorado al 50 % en oscuro, 2,63:1. Los puntos son de 1,1 y 1,2 px: el fondo medio del texto cumple, solo fallan píxeles aislados.
- **Impacto:** el criterio «el texto mantiene los contrastes de 4.4» se cumple en promedio, pero no en el peor píxel, que es como se midieron las curvas (AT-161). Afecta a toda página que reciba el campo de puntos en E200-I07 a I14.
- **Recomendación:** que Felipe decida el criterio: (a) aceptar el campo de puntos como en el hero, con la nota en `DESIGN.md` 4.4 de que se mide sobre el fondo medio, o (b) una variable de máscara por uso (`--dots-mask`) que despeje la zona del texto, lo que obliga a correr la matriz del hero (AT-151).
- **Decisión (Felipe, 25-11-2026):** opción (a). Se acepta el campo de puntos como en el hero, sin cambios de código ni nueva matriz del hero. `DESIGN.md` 4.4 suma la nota de que los puntos se miden sobre el fondo promedio (bloque en la bitácora `2026-11-25_E200-I06.md`, lo pega Felipe).
- **Seguimiento (E200-I09, 25-11-2026; para revisar juntos al cerrar la épica):** peores contrastes aislados del campo de puntos medidos hasta ahora (un punto bajo una letra, máscara real de la capa); en todas las páginas el fondo promedio cumple 4.4.
  | Página | Claro (peor punto) | Oscuro (peor punto) | Texto afectado | Fondo promedio (mín.) |
  |---|---|---|---|---|
  | Inicio (hero, referencia en producción) | 4,19:1 | 1,35:1 | párrafos del hero | cumple |
  | Educación (E200-I06) | 4,32:1 | 2,25:1 (cabecera); 1,23:1 (rótulo de la franja `cloud`, punto dorado) | bajada y rótulo kicker | cumple |
  | Experiencia (E200-I07; medido en E200-I10) | 4,29:1 (bajada de 17 px) | 2,63:1 (bajada a 1.366 px); 2,78–2,83:1 (rótulo kicker de 12 px a 360 px) | bajada y rótulo del encabezado | 4,98:1 / 5,57:1 |
  | Desarrollador (E200-I08) | 4,29:1 | 3,23:1; 2,63:1 (bajada en inglés a 360 px) | bajada y texto de «Aspectos técnicos» | 4,98:1 / 5,57:1 |
  | Docente (E200-I09) | 3,06:1 (signo «+» de 22,4 px en `accent`) | 2,11:1 (rótulo kicker de 12 px, punto dorado) | cifra de la cabecera y rótulos | 4,62:1 / 5,57:1 |
  | Instructor (E200-I10) | 4,20:1 (kicker de 12 px a 360 px) | 1,47:1 (kicker de 12 px, punto dorado, a 360 px); 2,92:1 (bajada a 1.366 px) | rótulos y bajada | 4,98:1 / 5,57:1 |
  | Talento Digital (E200-I11; medido en la parte B) | 4,19:1 (kicker de 12 px de `pf1162` a 360 px) | 1,73:1 (kicker de 12 px «Instructor Senior», punto dorado, a 360 px) | rótulos kicker de la cabecera y de las franjas | 5,00:1 / 5,10:1 |
  | Foro (E200-I12) | 4,53:1 (kicker «Comunidad» a 360 px) | 3,30:1 (kicker «Comunidad» a 360 px); 4,37:1 (bajada a 1.366 px) | rótulos y bajada de la cabecera; encabezado de «Conversación» ≥ 4,70:1 | 6,33:1 / 4,86:1 |
  El peor caso de la épica es el punto dorado al 50 % bajo un rótulo kicker en oscuro (1,23:1 en Educación). Si al cierre se quiere mejorar, la opción (b) de este hallazgo (`--dots-mask` por uso) es la vía; obliga a correr la matriz del hero.

### AT-163 · El script del pie reemplaza el texto de todo `[data-year]`, incluido «año · INACAP» de Cargos especiales en Docente (E200-I07)
- **Severidad:** Media · **Estado:** Resuelto en E200-I09 (25-11-2026) · **Resuelve:** E200-I09
- **Evidencia (25-11-2026):** `Footer.astro:107` recorre `document.querySelectorAll('[data-year]')` y cambia su texto por el año actual. `SpecialRoles.astro:34` marca `<p class="meta" data-year>{item.year} · {item.institution}</p>`, así que con JavaScript ese renglón muestra «2026» y pierde el año real y la institución. En E200-I07, la primera versión de la línea de tiempo usó `data-year` en cada hito y la página mostró «2026» en lugar de las tarjetas; se cambió a `data-start-year`.
- **Impacto:** dato incorrecto visible en Docente con JavaScript (sin JavaScript se ve bien) y una trampa para cualquier componente que use `data-year`.
- **Recomendación:** que el script del pie use un atributo propio (por ejemplo `[data-current-year]`) o se limite al pie (`footer [data-year]`), quitar `data-year` de `SpecialRoles.astro` y agregar a `verify:seo` que `data-year` solo aparezca en el pie.
- **Decisión (Felipe, 25-11-2026):** se corrige en E200-I09 renombrando el atributo de `SpecialRoles.astro` (por ejemplo, `data-role-year`), **sin tocar el script del pie ni la CSP** (el hash del script en línea no cambia). Tarea agregada en `E200-I09-docente.md`; no se corrige en E200-I07.
- **Resolución (E200-I09, parte A, 25-11-2026):** `SpecialRoles.astro` usa `data-role-year`; el script del pie y la CSP no cambiaron. Con JavaScript, «Cargos especiales» muestra «2015 · INACAP» y «2018 · INACAP» en `/es/docente/` y `/en/lecturer/`. `verify-seo.mjs` lee el año de `data-role-year` y exige que no haya `data-year` en el `<main>` de Docente. Llega a producción con el lote C.

### AT-164 · El pulso en bucle del punto vivo de Experiencia no tiene control para detenerlo (WCAG 2.2.2) (E200-I07)
- **Severidad:** Baja · **Estado:** Aceptado como riesgo (decisión de Felipe, 25-11-2026, ADR-115) · **Resuelve:** —
- **Evidencia:** el punto vivo de la línea de tiempo de Experiencia pulsa de forma infinita (ciclo de 2,4 s) sin control de pausa. Con `prefers-reduced-motion: reduce` no se anima (medido el 25-11-2026: sin `::after` y con un halo quieto de 4 px).
- **Impacto:** WCAG 2.2.2 (nivel A) pide poder detener el movimiento automático de más de 5 s que se muestra junto a otro contenido. Es un adorno de 10 px, decorativo y no esencial, pero una auditoría estricta podría marcarlo.
- **Recomendación:** si se exige el cumplimiento estricto, limitar el pulso a pocas iteraciones (`animation-iteration-count: 3`) o dejarlo quieto; es un cambio de una línea en `ExperienceTimeline.astro`.

### AT-165 · Experiencia pide una hoja CSS más que producción: el CSS propio de la página supera el límite de 4 KB para insertarse en el HTML (E200-I07)
- **Severidad:** Baja · **Estado:** Aceptado (decisión de Felipe, 25-11-2026) · **Resuelve:** decisión de Felipe (E200-I07, parte B)
- **Evidencia (25-11-2026, preview `1d32bec` frente a producción):** `/es/experiencia/` y `/en/experience/` cargan `/_astro/ProfilesGrid._T_JroyB.css` (8.835 B: estilos de `ExperienceHeader`, `ExperienceIntro`, `ExperienceTimeline` y de la grilla de perfiles), que en producción no existe como archivo aparte. Con `inlineStylesheets: 'auto'` (valor por defecto), Astro solo inserta en el HTML las hojas de menos de 4 KB; la línea de tiempo nueva lleva el CSS de la página sobre ese límite. Es una petición nueva que bloquea el renderizado. Los scripts son los mismos (6 en preview y en producción) y no hay JavaScript nuevo.
- **Impacto:** PageSpeed sin regresión en dos corridas a la misma hora (preview: móvil 99–100 y 99–99, escritorio 100; producción: móvil 99–100, escritorio 100), pero no se cumple el criterio literal «mismas peticiones que producción».
- **Recomendación:** que Felipe elija: (a) aceptar la petición extra; (b) reducir el CSS de `ExperienceTimeline.astro` bajo el límite (difícil: hoy duplica medidas entre móvil y escritorio); o (c) ajustar `inlineStylesheets` en `astro.config.mjs`, un cambio global que afecta a todas las páginas y pide un ADR.
- **Decisión (Felipe, 25-11-2026):** opción (a). Se acepta el CSS de Experiencia como archivo aparte, porque PageSpeed no cambia. Sin cambios de código.
- **Seguimiento (E200-I11, 25-11-2026):** en la parte B, las reglas de las cuatro formas nuevas hacían pasar `ContourLines.css` del límite y lo volvían una hoja aparte en las 7 páginas con curvas. Se evitó moviéndolas a `BootcampsZigzag.astro` y `Achievements.astro`. En la preview (parte C), Talento Digital, Docente, Instructor, Inicio, Educación, Desarrollador y Experiencia piden las mismas hojas que producción; la única hoja aparte aceptada sigue siendo la de Experiencia.
- **Seguimiento (E200-I12, 26-11-2026):** la forma `trail` suma 10.015 B de trazos al componente, pero su máscara vive en `StepsBand.astro`, así que la hoja de `ContourLines` sigue incrustada. Foro y Recursos piden las mismas hojas que producción (`home-og-image` y, en Recursos, `ResourcesJsonLd`), y Talento Digital, Instructor y Docente siguen igual que producción.

### AT-166 · El error del envío aparece sobre el botón y lo desplaza (CLS 0,0025) (E200-I13)
- **Severidad:** Baja · **Estado:** Aceptado (decisión de Felipe, 26-11-2026) · **Resuelve:** decisión de Felipe (E200-I14)
- **Evidencia (26-11-2026, local, envío simulado con respuesta 500):** el texto de error se escribe en la región `role="status"`, sobre el botón, y lo baja unas dos líneas; el `PerformanceObserver` mide 0,0025 de CLS, 1,5 s después del clic (fuera de la ventana de entrada reciente). Antes de E200-I13, el texto «Enviando tu mensaje…» también lo desplazaba; ahora solo lo hace el error.
- **Impacto:** mínimo (bajo el umbral de ADR-015 y solo tras un fallo), pero no es CLS 0.
- **Recomendación:** que Felipe decida si (a) se acepta; o (b) se mueve la región de estado bajo el botón o se le reserva alto, en una iteración propia.
- **Decisión (Felipe, 26-11-2026):** opción (a). Se acepta el desplazamiento al mostrar el error; sin cambios de código.

### AT-167 · Al subir la versión de la política, un formulario de Contacto abierto con la versión anterior se rechaza (E200-I14)
- **Severidad:** Baja · **Estado:** Aceptado (decisión de Felipe, 26-11-2026) · **Resuelve:** decisión de Felipe (E200-I14b)
- **Evidencia (26-11-2026):** E200-I14 cambia el texto de la política (Giscus ya no se usa en Recursos) y, por ADR-087, `PRIVACY_POLICY_VERSION` pasa de `2026-11-07` a `2026-11-26`. El formulario envía la versión desde el HTML (`versionPolitica`) y el Worker exige que sea igual a la suya (`src/worker/contact.ts:119`).
- **Impacto:** quien tenga Contacto abierto (o una copia en caché) desde antes del despliegue y envíe después recibe el error de política y debe recargar. El HTML y el Worker se publican juntos, así que la ventana es corta.
- **Recomendación:** que Felipe elija: (a) aceptarlo; o (b) que el Worker acepte también la versión anterior durante unos días, con un ADR.

### AT-168 · En Agradecimiento, la CSP bloquea el script de Cloudflare Web Analytics (cierre de E200)
- **Severidad:** Baja · **Estado:** Abierto · **Resuelve:** decisión de Felipe (sin iteración asignada)
- **Evidencia (26-11-2026, dicho por Felipe, consola del navegador en producción):** en `/es/agradecimiento/` la consola muestra que la CSP (`script-src`) bloquea `https://static.cloudflareinsights.com/beacon.min.js`. **Causa probable, no verificada:** Cloudflare inyecta Web Analytics automáticamente en el HTML (ADR-101 dejó Web Analytics sin activar, AT-121). No está verificado en otras páginas.
- **Impacto:** un error en consola y una petición bloqueada; el sitio funciona y no se envían datos de analítica.
- **Opciones:** (a) apagar la inyección automática de Web Analytics en el panel de Cloudflare; o (b) permitir el script en la CSP de `public/_headers`. Esto agrega un tercero, así que exige un ADR y una nueva versión de la política de privacidad (ADR-035, ADR-087 y ADR-092). Sin decidir.

### AT-168 · Actualización (cierre documental de E210-I02, 08-12-2026)
- **Evidencia nueva (08-12-2026, Chromium de Playwright, solo lectura en producción):** la consola de `/es/recursos/articulos/especs/`, `/en/resources/articles/especs/`, `/es/recursos/` y `/es/agradecimiento/` muestra el mismo error: la CSP (`script-src`) bloquea `https://static.cloudflareinsights.com/beacon.min.js/vce701823e78c4301a35b7e07294d87301792088814092` (petición fallida por `csp`). No se limita a Agradecimiento: aparece en todas las páginas revisadas, y es el único error de consola que se reproduce en el artículo, cuyo informe de PageSpeed Insights marca «errores del navegador en la consola» (recomendaciones 92 en móvil y escritorio; que sea la única causa del 92 no está verificado).
- **Origen:** el script no está en `src/`, `public/` ni `dist/` (0 coincidencias de `cloudflareinsights`), pero sí en el HTML que producción entrega a un navegador (`<script type="module" src="https://static.cloudflareinsights.com/beacon.min.js/…" integrity="sha512-…">`). Esto respalda que lo inyecta Cloudflare en el borde. Sigue sin verificar qué opción del panel lo activa.
- **Panel Issues de DevTools:** no verificado (Playwright no tiene acceso a él).
- Estado y opciones sin cambios: la decisión sigue siendo de Felipe.

### AT-168 · Actualización (cierre de PageSpeed de E210-I01, 08-12-2026)
- **Evidencia nueva (dicha por Felipe, PageSpeed Insights en producción, Lighthouse 13.7.0):** los informes de `/es/`, `/es/desarrollador/` y `/es/foro/`, en móvil y escritorio, dan Recomendaciones 92 por «errores del navegador en la consola» y problemas en el panel Issues, igual que el artículo de especs. No se abrió la consola de esas 3 páginas: que el error sea el mismo bloqueo del beacon de Cloudflare es probable, pero **no verificado** para ellas.
- Estado y opciones sin cambios: la decisión sigue siendo de Felipe.

### AT-169 · Chrome avisa «Unrecognized feature: browsing-topics» por la Permissions-Policy (cierre de E200)
- **Severidad:** Baja · **Estado:** Resuelto en el commit `322f4e7` (26-11-2026, ADR-126): `browsing-topics=()` salió de `Permissions-Policy`; verificado con `curl` en producción · **Resuelve:** cierre final de E200
- **Evidencia (26-11-2026, dicho por Felipe, consola de Chrome en producción):** el aviso sale de `Permissions-Policy` en `public/_headers`, línea 7: `camera=(), microphone=(), geolocation=(), payment=(), usb=(), browsing-topics=()`.
- **Impacto:** solo un aviso en consola; el resto de la política se aplica.
- **Opción:** quitar `browsing-topics=()` de esa línea. Es un cambio en `public/_headers` que aplica Felipe (ADR-033). `verify:seo` no revisa `browsing-topics`. Sin decidir.

### AT-170 · Los documentos de estado no reflejan `main` tras el cierre de E200 y ADR-127
- **Severidad:** Baja · **Estado:** Abierto · **Resuelve:** E210-I00 (documentos de `_planificacion/`) y Felipe (`AGENTS.md` y `DESIGN.md`, ADR-033)
- **Evidencia:** `_planificacion/README.md:10` y `registro-log.md:6` (producción en `322f4e7`), `AGENTS.md` secciones 2 y 3 (rama larga, `preview_urls: true`, ADR reservados de E200), `DESIGN.md:3` (fecha) y `DESIGN.md:399` (utilidad retirada por ADR-127). `main` está en `b77a4fb`.
- **Riesgo:** un agente que lee estos documentos al empezar una iteración (AGENTS.md sección 1) parte de un estado falso: puede buscar una rama que ya no se usa o una utilidad que ya no existe.
- **Avance (E210-I00, 08-12-2026; sigue ABIERTO hasta que Felipe aplique los bloques):** resuelto en `_planificacion/README.md` y `registro-log.md` (producción en `b77a4fb`, E210 registrada). Pendiente de Felipe: `AGENTS.md` secciones 2 y 3, y `DESIGN.md` líneas 3 y 399, con los bloques de `99_bitacora/2026-12-08_E210-I00.md`.

### AT-170 · Cierre (mantenimiento previo de E210-I01, 08-12-2026)
- **Estado:** Resuelto. Felipe aplicó los 7 bloques de `99_bitacora/2026-12-08_E210-I00.md` en el commit `e53f470` (`git diff --stat c41beb1 e53f470`: `AGENTS.md` y `DESIGN.md`, 7 líneas cambiadas). Verificado: `AGENTS.md:27`, `:29`, `:35`, `:37` y `:45` (bloques 1 a 5) y `DESIGN.md:3` y `:399` (bloques 6 y 7). La entrada original de AT-170 se conserva.

### AT-171 · La regla global de movimiento reducido podría no apagar las animaciones vinculadas al scroll
- **Severidad:** Media · **Estado:** Abierto (se mide en E210-I01) · **Resuelve:** E210-I01
- **Evidencia:** `src/styles/global.css:211-218` solo fuerza `animation-duration: 0.01ms` y `animation-iteration-count: 1`. En una animación con `animation-timeline: view()` el avance lo da el scroll, no el tiempo, y una duración distinta de cero la deja activa (nota de MDN sobre Firefox 159). Hipótesis inferida, pendiente de medir.
- **Mitigación prevista:** las animaciones de ADR-129 solo existen dentro de `prefers-reduced-motion: no-preference`.

### AT-171 · Medición y corrección (E210-I01, fase 2A, 08-12-2026)
- **Estado:** Resuelto en E210-I01 (pendiente del commit de Felipe).
- **Medición (Chromium de Playwright MCP, ADR-109, `pnpm preview`, 1.280 × 800, `/es/`):** se inyectó una animación de prueba **sin** el guardia `no-preference` (`animation: scroll-reveal-in 1ms linear none; animation-timeline: view(); animation-range: entry 0% entry 60%`) en la primera cifra de `StatsBand`, ubicada al 30 % de su entrada. Con `prefers-reduced-motion: reduce` emulado: opacidad `0.498`, `translate: 0px 6.02px`, `animation-duration: 1e-05s`. **Hipótesis confirmada:** la regla global reduce la duración, pero la animación sigue avanzando con el scroll.
- **Corrección:** `src/styles/global.css:254` agrega `animation-timeline: auto !important` a la regla global de movimiento reducido; la animación vuelve al tiempo, dura 0,01 ms y, con `fill-mode: none`, deja el elemento en reposo. Después del cambio, la misma prueba da opacidad `1`, `translate: none` y `animation-timeline: auto`.
- **Doble defensa:** las utilidades `scroll-reveal` y `scroll-reveal-figure` solo existen dentro de `no-preference` y `@supports`. Con `reduce`, las 5 cifras de Inicio y los 3 pasos de Foro dan opacidad `1`, `translate: none` y `scale: none` a mitad de la entrada.

### AT-171 · Cierre (E210-I01, fase 2B, 08-12-2026)
- **Estado:** Resuelto en E210-I01. La corrección de `src/styles/global.css:254` (`animation-timeline: auto !important` en la regla de movimiento reducido) y la doble guarda de las utilidades se mantienen. Medición final: con `reduce` emulado, la prueba sin guarda da opacidad `1` y `animation-timeline: auto`, y las cifras y las tarjetas del mapa dan opacidad `1`, `translate: none` y `scale: none` a mitad de la entrada. `scripts/verify-seo.mjs` (sección «Aparición al hacer scroll») falla si una regla con `animation-timeline` distinto de `auto`, o una `.scroll-reveal*` con `animation` distinto de `none`, queda fuera de `no-preference` y `@supports`. Se comprobó con un caso roto (`@utility scroll-reveal-roto` sin guarda: «1278 de 1279», código de salida 1), que después se revirtió (1279 de 1279).

### AT-173 · En ventanas muy altas, algunos elementos animados quedan en la primera pantalla (E210-I01)
- **Severidad:** Baja · **Estado:** Aceptado (decisión de Felipe, 08-12-2026) · **Resuelve:** decisión de Felipe (cierre de E210-I01)
- **Evidencia (08-12-2026, Chromium, `pnpm preview`):** fuera de los tamaños de la regla de ADR-129 (que se cumplen todos), a 1.920 × 1.080 la 2.ª y la 3.ª celda de `FormationSection` (Educación) empiezan en 1.029 px con opacidad 0,19 al cargar, y la pieza destacada de `CoursesMosaic` (Instructor) en 1.011–1.033 px con 0,22–0,30. A 2.560 × 1.300, las celdas de Educación cargan con 0,87; en Instructor y Foro empiezan en la primera pantalla pero cargan con opacidad 1.
- **Impacto:** al cargar en pantallas de 1.080 px o más de alto, el borde inferior muestra una tarjeta a medio aparecer, que se completa al hacer scroll. Nada queda oculto: al seguir bajando, el elemento llega a reposo.
- **Opciones:** (a) aceptarlo; (b) sacar del mapa la 2.ª y la 3.ª celda de Educación y la pieza destacada de Instructor; (c) sumar 1.920 × 1.080 a los tamaños de la regla.
- **Decisión (Felipe, 08-12-2026):** opción (a). Se acepta: «nunca en la primera pantalla» se mide en la matriz de ADR-016 y a 360, 768 y 1.280 px; en ventanas más altas, una pieza puede cargar a medio aparecer y llega a reposo al bajar. Sin cambios de código. `DESIGN.md` 8 lo documenta (versión de Felipe).

### AT-172 · El modelo de recursos prevé artículos pero no puede enlazar una página propia por idioma
- **Severidad:** Baja · **Estado:** Resuelto (E210-I02, 08-12-2026) · **Resuelve:** E210-I02
- **Evidencia:** `src/content.config.ts:774-787` (admite `kind: "article"`, pero `url` solo acepta `https://` o `/static/` y es única) y `src/components/resources/ResourceAction.astro` (solo descarga o abre en otra pestaña).
- **Corrección (tramo A, 08-12-2026, ADR-130):** `src/content/resources/articles.json` y su colección `articles`; cada recurso lleva `url` o `article`, exactamente uno, y el build falla si el artículo no existe (`resources-data.ts`); `articleRoutes` en `src/i18n/routes.ts` (`/es/recursos/articulos/<id>/` ↔ `/en/resources/articles/<id>/`), en el sitemap y en `check:i18n`; `ResourceAction.astro` enlaza al artículo del idioma activo en la misma pestaña, con «Leer» / «Read». Probado con casos rotos (artículo inexistente, `url` y `article` a la vez, enlace externo en lugar de artículo): fallan el build o `verify:seo`.

### AT-172 · Cierre (E210-I02, tramo B, 08-12-2026)
- Las páginas `/es/recursos/articulos/especs/` y `/en/resources/articles/especs/` existen y se generan desde `articles.json` (`src/pages/*/[slug].astro` y `ArticlePage.astro`); la tarjeta de Recursos las enlaza en la misma pestaña. `pnpm verify`, `pnpm check:i18n` y `pnpm verify:seo` (1.373 de 1.373) en verde; sitemap con 26 URL. Probado con casos rotos (página en inglés ausente, nota sin commit, sección 1 animada): fallan `check:i18n` o `verify:seo`.

### AT-174 · Desarrollador: PageSpeed Insights sugiere mejorar la entrega de las portadas del portafolio (E210-I01)
- **Severidad:** Baja · **Estado:** Abierto · **Resuelve:** sin iteración asignada (backlog de E210)
- **Evidencia (08-12-2026, dicha por Felipe; PageSpeed Insights en producción, Lighthouse 13.7.0, `/es/desarrollador/` en escritorio):** la oportunidad «Mejora la entrega de imágenes» estima un ahorro de 49 KiB en las portadas del portafolio; entre ellas, la de «API REST con OAuth2, JWT y 2FA» pesa 28,2 KiB, con 20,7 KiB de ahorro, y se sirve más grande que su tamaño visible. No tiene puntaje: el rendimiento es 100.
- **Impacto:** bytes de más en escritorio; sin efecto medido en LCP (0,5 s) ni en el puntaje.
- **No verificado:** el detalle del resto de las portadas y si ocurre en móvil o en `/en/developer/` (no se midió).

### AT-168 · Cierre en código (E210-I03, tramo A, 08-12-2026)
- **Estado:** Resuelto en código en E210-I03 (ADR-131); la evidencia en producción queda para el tramo B, tras el despliegue del 09-12-2026. Si el tramo B encuentra el error, esta entrada se sustituye por otra.
- **Evidencia corregida (08-12-2026, agente, `curl` con cabeceras de navegador):** el beacon se inyecta en todas las páginas revisadas (`/es/`, `/en/`, `/es/agradecimiento/`, `/es/recursos/articulos/especs/`, `/es/desarrollador/`, `/es/foro/`), no solo en Agradecimiento. La causa ya no es «probable»: es la inyección automática de Web Analytics en el borde, bloqueada por `script-src` (`public/_headers:5`).
- **Cambio:** bloque de `public/_headers` con `https://static.cloudflareinsights.com` en `script-src` (lo pega Felipe, ADR-033); `connect-src 'self'` ya cubre `/cdn-cgi/rum`. La política de privacidad (versión `2026-12-09`) declara la analítica. `verify:seo` con el bloque: 1373 de 1373; caso roto (un hash menos): falla y lista los hashes esperados.
- **Pendiente (tramo B):** consola sin errores en las 10 URL, beacon cargado y `/cdn-cgi/rum` con 2xx, cookies y `localStorage`, y PageSpeed con `best-practices`.

### AT-168 · Cierre (E210-I03, tramo B, 08-12-2026)
- **Estado:** Resuelto en E210-I03 (ADR-131), verificado en producción tras el despliegue (CSP con `https://static.cloudflareinsights.com` y política `2026-12-09` servidas, comprobado con `curl`).
- **Evidencia (agente, Chromium de Playwright, solo lectura):** consola sin errores ni avisos en las 10 URL (`/es/` y `/en/` de Inicio, Desarrollador, Foro, artículo de especs y Agradecimiento); `beacon.min.js` cargado (200) y envío `POST /cdn-cgi/rum` con 204. Sin cookies (`document.cookie` vacío y sin `Set-Cookie` en la página, el beacon ni `/cdn-cgi/rum`), sin claves de `localStorage` ni `sessionStorage` tras la visita. Panel Issues: no verificado (Playwright no lo alcanza).
- **PageSpeed (`psi.mjs`, Lighthouse en producción):** Recomendaciones 100 en móvil y escritorio en `/es/`, `/es/desarrollador/`, `/es/foro/` y `/es/recursos/articulos/especs/`, sin auditorías fallidas (antes 92 por errores de consola).

### AT-175 · Recursos: el título de la tarjeta del artículo especs no coincide con el `<h1>` nuevo (E210-I04)
- **Severidad:** Baja (M2 de la revisión previa de E210-I04) · **Estado:** Abierto · **Resuelve:** sin iteración asignada (backlog de E210). No se corrigió en E210-I04: estaba fuera de su alcance, y el título de la tarjeta y el `<title>` del artículo se dejaron sin cambios a propósito (P4, decisión de Felipe del 09-12-2026).
- **Evidencia (verificado en documentos y código por el agente, 09-12-2026, rama `e210-i04-articulo-especs`; `items.json` es igual en `main`):**
    - `src/content/resources/items.json:687-690`: el título de la tarjeta es «especs: la SKILL que planifica tu proyecto web» (`en`: «especs: the skill that plans your web project»); la tarjeta enlaza al artículo con `"article": "especs"` (línea 695).
    - `src/content/resources/articles.json:6-9`: el `<h1>` (y el `headline` del JSON-LD, ADR-132) es «SKILL especs: primero el plan, después el código» (`en`: «especs SKILL: plan first, code second»).
    - `src/content/resources/articles.json:14-17`: el `<title>` (`seoTitle`) sigue siendo «especs, la SKILL que planifica tu proyecto web | Felipe Cuevas», alineado con la tarjeta y no con el `<h1>`.
- **Impacto:** quien llega desde «Más recursos» lee un título en la tarjeta y otro en el `<h1>` de la página; sin efecto en accesibilidad ni en SEO técnico (`verify:seo` en verde).
- **No verificado:** si el desalineado afecta el clic o la búsqueda (no hay datos), y cómo muestra Google el título del artículo en producción.
- **Corrección propuesta (sin aplicar):** alinear la tarjeta con el `<h1>` en `items.json` («SKILL especs: primero el plan, después el código» / «especs SKILL: plan first, code second»), con la aprobación de Felipe de los textos (ADR-017), y decidir aparte si el `<title>` también se alinea (cambia la aserción de `<title>` en `scripts/verify-seo.mjs`). Es una iteración de tamaño S.

### AT-176 · Instructor: logos de institución poco legibles a 44 px y con fondo que se confunde con la tarjeta en tema oscuro (E210-I05)
- **Severidad:** Baja · **Estado:** Abierto · **Resuelve:** sin iteración asignada (backlog de E210). Registrado al cerrar E210-I05 (10-12-2026), por decisión de Felipe, con el número que estaba reservado para la iteración.
- **Evidencia (medida por el agente el 10-12-2026; fuente: `99_bitacora/2026-12-10_E210-I05.md`):**
    - Los SVG de `src/assets/institutions/` (Alun, Alura Latam y Skillnest) son cuadrados con fondo oscuro propio y van sin placa (ADR-133; `DESIGN.md` 7.14 y 11.8.4).
    - Alto del texto de la marca a 44 px / 64 px: «ALUN» 8,2 / 11,9 px, «LATAM» 6,0 / 8,7 px y «Skillnest» 5,8 / 8,4 px. Las formas grandes sí se leen: la «a» de Alura mide 17,8 px y las barras de Skillnest 12,1 px a 44 px.
    - Contraste del fondo del logo contra `surface`: en claro, entre 18,9:1 y 21:1; en oscuro, 1,26:1 (Alun), 1,20:1 (Alura Latam) y 1,13:1 (Skillnest). En oscuro, el contorno `border-strong` es lo que dibuja la caja.
- **Impacto:** visual. Los logos son decorativos (`alt=""`) y el nombre está en el h3, así que no afecta la accesibilidad ni el contenido. En las tarjetas compactas (44 px), el texto chico de Alura Latam y Skillnest casi no se lee.
- **No verificado:** cómo se percibe en pantallas de alta densidad y en móviles reales; revisión a la vista en es-CL y a 768 px.
- **Corrección propuesta (sin aplicar):** pedir a las empresas una versión de isotipo (sin texto ni fondo), o subir la caja compacta a 64 px. Cualquiera de las dos necesita una decisión de Felipe y cambia `DESIGN.md` 11.8.4 y ADR-133. Los SVG no se modifican (ADR-133).

> **Estado de la numeración (cierre de E210-I05, 10-12-2026):** AT-175 sigue abierto (backlog de E210). AT-176 queda registrado arriba. El siguiente libre es **AT-177**.

### AT-177 · Instructor: la tarjeta destacada de Alun dejaba vacía la mitad derecha en escritorio (E210-I05)
- **Severidad:** Baja · **Estado:** Resuelto en E210-I05, ajuste posterior al merge (`b57fb8e`) · **Detectado:** 10-12-2026 · **Cerrado:** 10-12-2026.
- **Hallazgo:** en `/es/instructor/`, desde 1.024 px, la tarjeta destacada de Alun ocupa todo el ancho, pero el contenido (texto, 4 datos y chips) quedaba apilado a la izquierda y dejaba vacía la mitad derecha.
- **Cómo se detectó:** en la revisión de Felipe en producción, después del merge de E210-I05. Las verificaciones de la iteración (desborde con `scrollWidth`/`clientWidth`, `check`, `lint`, `verify:seo` y `build`) estaban en verde y no lo detectaron.
- **Causa:** el tope de 62 ch del texto de `DESIGN.md` 11.8.4 (heredado del destacado de Principales cursos) se aplicó a una tarjeta a todo el ancho sin pensar la composición del contenido en anchos de escritorio.
- **Corrección:** `b57fb8e` (según `git log`), solo CSS en `src/components/instructor/TeachingGrid.astro`. Desde 1.024 px, el contenido va en dos columnas `minmax(0, 3fr) minmax(0, 2fr)` con 32 px de separación: el texto (tope de 62 ch) a la izquierda; los 4 datos en 2 × 2 y los chips, a la derecha. Bajo 1.024 px y en PF1822 no cambia nada. Sigue `DESIGN.md` 11.8.4 («Composición del contenido»), que actualizó Felipe, y la nota del ajuste en ADR-133.
- **Verificación:**
    - Medidas de la bitácora (`99_bitacora/2026-12-10_E210-I05.md`, «Ajuste posterior al merge»): sin desborde en las 20 combinaciones (es/en, claro/oscuro, a 360, 768, 1.024, 1.280 y 1.920 px). Desde 1.024 px, el borde superior del `dl` coincide con el del texto (0 px), los datos van en 2 × 2 sin cortes y la columna derecha mide 338 px a 1.024 px y 440 px a 1.280 y 1.920 px. PF1822 queda igual antes y después.
    - PageSpeed en producción (10-12-2026, `scripts/psi.mjs`): `/es/instructor/` y `/en/instructor/` con 100 en rendimiento, accesibilidad y recomendaciones, en móvil y escritorio.
- **No verificado:** revisión en Safari y Firefox, y a 1.366 px.
- **Lección:** las verificaciones automáticas medían desborde, no composición ni espacio vacío en anchos de escritorio. Una tarjeta a todo el ancho con un tope de medida de línea necesita una revisión a la vista de su composición desde 1.024 px antes del merge.

> **Estado de la numeración (10-12-2026):** AT-177 queda registrado arriba. El siguiente libre es **AT-178**. La tabla tentativa de E220 se corre desde AT-178 (antes apuntaba a AT-177).

### AT-178 · Inicio: las barras de las cifras quedaban a medio dibujar al imprimir o activar el movimiento reducido durante el conteo (E210-I06)
- **Severidad:** Baja · **Estado:** Resuelto en E210-I06 · **Detectado:** 22-12-2026 · **Cerrado:** 22-12-2026.
- **Hallazgo:** si se pasaba a impresión, o se activaba `prefers-reduced-motion: reduce`, mientras las barras se dibujaban (hasta unos 1,7 s desde el disparo), los valores se veían finales, pero la transición de `scale` ya iniciada seguía corriendo: las barras salían incompletas, la de la quinta celda incluso sin dibujar.
- **Cómo se detectó:** al repetir la verificación de impresión en el cierre; a los 350 ms del disparo las barras medían `scale` 0,79, 0,47 y 0 con la transición en curso. La primera verificación de E210-I06 había informado «barras completas», pero en esa prueba la transición ya había terminado.
- **Causa:** la regla que arma la transición deja de aplicar fuera de `screen` y `no-preference`, pero `transition-property` vuelve a su valor inicial (`all`), que no cancela una transición en curso.
- **Corrección:** `transition: none` en el `::before` dentro de `@media print, (prefers-reduced-motion: reduce)`, en `src/components/home/StatsBand.astro`.
- **Verificación:** con el build final, a 360 y 1.366 px y en `es` y `en`: en impresión a mitad del conteo, valores finales, barras completas y ninguna transición en curso; en movimiento reducido (armado, a mitad del conteo y durante el brillo), valores finales, barras completas y sin cambios 1,5 s después. Emulado en Chromium: impresión real, no verificada.

> **Estado de la numeración (cierre de E210-I06, 22-12-2026):** AT-178 queda registrado arriba. El siguiente libre es **AT-179**. La tabla tentativa de E220 se corre desde AT-179.

### AT-179 · Los documentos dan la Ley 21.719 vigente desde el 01-12-2026 y habría sido postergada al 15-10-2027
- **Severidad:** Media · **Estado:** Resuelto (E240-I04, 25-12-2026; confirmación al final de este archivo) · **Resuelve:** confirmación de Felipe en el Diario Oficial; la política, en E220-I04 y BL-08. Registrado el 24-12-2026 al registrar E220 (en la épica figuraba como AT-170).
- **Dato:** según Garrigues, la Ley 21.855 (D. O. 23-11-2026) posterga la vigencia de la Ley 21.719 al **15-10-2027**. **No verificado** por el agente ni en el Diario Oficial (fuente citada en `220_epica-analizador-cv/epica.md`, «Hechos verificados»).
- **Menciones de la fecha anterior (24-12-2026, por `grep`):**
    - `_planificacion/00_producto/auditoria-tecnica.md:500` (AT-047) y `:919` (AT-105);
    - `_planificacion/00_producto/decisiones.md:249` (ADR-035), `:1085`, `:1091` y `:1092` (ADR-099);
    - `_planificacion/140_epica-contacto/E140-I01-formulario.md:16`;
    - `_planificacion/155_epica-privacidad/epica.md:5` (E155) y `E155-I01-pagina-completa.md:55`;
    - `_planificacion/190_epica-cutover/E190-I01-precondiciones.md:18` y `:112`;
    - `_planificacion/99_bitacora/2026-11-07_E155-I01.md:52` y `2026-11-15_E190-I01.md:23` (esta última ya anota el cambio de vigencia como no confirmado).
- **Sin menciones** en `DESIGN.md`, `AGENTS.md`, `README.md`, `src/` ni `public/`.
- **Impacto en BL-08:** la validación del especialista tiene como plazo la «vigencia real» de la ley (ADR-099). Si se confirma la postergación, el plazo pasa al 15-10-2027; la tarea no cambia. ADR-099 ya la describía como en trámite, así que no se revierte.
- **Recomendación:** que Felipe confirme la publicación en el Diario Oficial y entonces registrar la confirmación con una entrada nueva aquí; las entradas, ADR y bitácoras anteriores no se editan.

> **Estado de la numeración (24-12-2026):** AT-179 queda registrado arriba. AT-180 (E220-I02) y AT-181 (E220-I03) quedan reservados. El siguiente libre es **AT-182**.

### AT-182 · Instructor: el plan «Transformación Digital basadas en IA» tiene una discordancia de número en es-CL
- **Severidad:** Baja · **Estado:** Resuelto (E230-I03, 24-12-2026) · **Resuelve:** E230-I03. Registrado el 24-12-2026 en E230-I01.
- **Dato:** `src/content/instructor/page.json`, `plans.groups`, muestra «Transformación Digital basadas en IA»; lo esperable es «basada». En en-US dice «AI-Based Digital Transformation», sin el problema.
- **Por confirmar:** si es el nombre oficial del plan en SENCE, se mantiene como está (no verificado).
- **Recomendación:** que Felipe confirme el nombre oficial; si la errata es del sitio, corregirla.
- **Resolución (E230-I03):** Felipe confirmó que el nombre correcto es «Transformación Digital basada en IA»; corregido en `src/content/instructor/page.json`.

> **Estado de la numeración (24-12-2026, E230-I01):** AT-182 queda registrado arriba. AT-180 y AT-181 siguen reservados para E220. El siguiente libre es **AT-183**.

### AT-183 · Servicios: a 320 px la fecha estática en es-CL ocupa 3 líneas
- **Severidad:** Baja · **Estado:** Abierto · **Resuelve:** sin agendar (candidata: E240-I05, que llena esa fila). Registrado el 24-12-2026 en E230-I02.
- **Dato:** en la tarjeta de reserva, «Lunes, miércoles y viernes» ocupa 2 líneas desde 360 px y 3 a 320 px; la fila pasa de 83,2 a 96,6 px. No hay desborde. `DESIGN.md` 5.2 pide hasta 2 líneas. En en-US («Mon, Wed and Fri») ocupa 2 líneas a 320 px y 1 desde 360 px.
- **Recomendación:** al construir la tarjeta dinámica, reservar el alto de 3 líneas bajo 360 px o aceptar un texto corto en ese ancho.

> **Estado de la numeración (24-12-2026, E230-I02):** AT-183 queda registrado arriba. AT-180 y AT-181 siguen reservados para E220. El siguiente libre es **AT-184**.

### AT-184 · Barra: con mouse, el clic cierra el desplegable que el cursor acaba de abrir
- **Severidad:** Baja · **Estado:** Abierto · **Resuelve:** sin agendar (backlog de E210). Registrado el 24-12-2026 en E230-I06.
- **Dato:** en la barra de escritorio, al pasar el cursor el grupo se abre (`aria-expanded="true"`) y el primer clic en el disparador lo cierra; el segundo lo abre. Pasa en «Experiencia», «Comunidad» y «Servicios»; comprobado con Chromium en local y, para los dos primeros, en producción antes de publicar E230. Con teclado (Enter y Espacio) funciona bien. Es anterior a E230.
- **Recomendación:** que el clic no cierre un grupo recién abierto por el cursor.

### AT-185 · Servicios: el caso del servicio 7 habla de planificación «por épicas» y el artículo enlazado no usa esa palabra
- **Severidad:** Baja · **Estado:** Abierto · **Resuelve:** sin agendar. Registrado el 24-12-2026 en E230-I06.
- **Dato:** en Asesoría de IA, el servicio 7 incluye «Planificación por épicas con criterios de aceptación» y su caso dice «La SKILL especs, que genera esa planificación». El artículo (`/es/recursos/articulos/especs/` y su par en inglés) habla de lista de pendientes, etapas y criterios de aceptación, pero no de «épicas» ni «epics».
- **Recomendación:** si se toca el artículo, nombrar las épicas donde corresponda según el nivel. Los textos actuales están aprobados (E230-I01).

### AT-186 · README de la raíz: el conteo de páginas por idioma está desactualizado
- **Severidad:** Baja · **Estado:** Abierto · **Resuelve:** sin agendar (backlog de E210). Registrado el 24-12-2026 en E230-I06.
- **Dato:** `README.md` dice «12 páginas por idioma (11 indexables y Agradecimiento) más la 404». El sitemap de producción tiene 32 URL, 16 por idioma.
- **Recomendación:** actualizar la frase al tocar el README.

> **Estado de la numeración (24-12-2026, E230-I06):** AT-184 a AT-186 quedan registrados arriba. AT-180 y AT-181 siguen reservados para E220. El siguiente libre es **AT-187**.

### AT-187 · Pruebas: los tipos de Node llegan de forma indirecta
- **Severidad:** Baja · **Estado:** Abierto · **Resuelve:** sin agendar (backlog de E210). Registrado el 24-12-2026 en E240-I02.
- **Dato:** las pruebas (`src/worker/agenda/*.test.ts`) importan `node:test` y `node:assert`. `pnpm check` reconoce sus tipos gracias a `@types/node` 26.6.6, que no está declarado en `package.json`: llega como dependencia transitiva (`pnpm why @types/node`: vite, sharp y sitemap). Además es de Node 26 y el proyecto corre en Node 24.
- **Riesgo:** si una actualización deja de traerlos, `pnpm check` falla; y puede dar por buena una API que Node 24 no tiene.
- **Recomendación:** declarar `@types/node` 24 como dependencia de desarrollo, con su ADR. Sin cambios por ahora (decisión de Felipe, 24-12-2026).

> **Estado de la numeración (24-12-2026, E240-I02):** AT-187 queda registrado arriba. AT-180 y AT-181 siguen reservados para E220. El siguiente libre es **AT-188**.

> **Estado de la numeración (25-12-2026):** AT-180 y AT-181 siguen reservados para E220.

### AT-188 · Agenda: en el plan gratis el Worker no puede escribir a la persona que reserva
- **Severidad:** Baja · **Estado:** Abierto · **Resuelve:** sin agendar. Registrado el 25-12-2026 en E240-I03.
- **Dato:** en el plan Workers Free, Cloudflare Email Sending solo envía a direcciones de destino verificadas de la cuenta; para cualquier otro destinatario pide el plan Workers Paid (developers.cloudflare.com/email-service/, leído el 25-12-2026).
- **Efecto:** el código de verificación por correo que E240-I03 dejó fuera de alcance no es posible sin plan pagado. La persona solo recibe la invitación de Google.
- **Recomendación:** evaluarlo solo si las pruebas de I06 muestran abuso.

### AT-189 · Contacto no comprueba la acción ni el dominio del token de Turnstile
- **Severidad:** Baja · **Estado:** Abierto · **Resuelve:** sin agendar (backlog de E210). Registrado el 25-12-2026 en E240-I03.
- **Dato:** `src/worker/contact.ts` solo exige `success`; la agenda exige además `action` y `hostname`. Contacto usa el mismo widget, así que acepta un token pedido para la agenda.
- **Riesgo:** bajo: el token sigue siendo de un solo uso y emitido para los dominios del widget.
- **Recomendación:** si se toca Contacto (E240-I07), sumar la comprobación de dominio y de una acción propia. Sin cambios en E240-I03.

> **Estado de la numeración (25-12-2026, E240-I03):** AT-188 y AT-189 quedan registrados arriba. El siguiente libre es **AT-190**.

### AT-190 · Agenda: cada reserva deja dos correos porque el envío se aborta antes de saber si salió
- **Severidad:** Media · **Estado:** Resuelto en E240-I03 (25-12-2026). Registrado el 25-12-2026 con la prueba local de Felipe.
- **Dato:** 6 reservas y 12 correos, 2 por id de evento; `email_unreachable` en las 6 y `reserva_correo_no_enviado` en 5, con los correos recibidos. Cada reserva tardó unos 12 s.
- **Causa:** `notify` (`src/worker/agenda/booking.ts`) corta el envío con `AbortSignal.timeout(5000)` y lo reintenta. Cortar la espera no anula el envío que la API ya recibió. Reproducido con un envío lento simulado: dos intentos con `email_unreachable` y dos correos recibidos.
- **Además:** si el 200 llega y el cuerpo se demora, `sendEmail` (`src/worker/contact.ts`) lo registra como `email_rejected status=200`. La persona espera el envío antes de recibir su respuesta.
- **No verificado:** cuánto demora la API real; su documentación no publica latencia, plazo ni clave de idempotencia (developers.cloudflare.com/email-service/, leído el 25-12-2026).
- **Contacto:** no reintenta ni corta, así que no duplica; la persona sí espera el envío. Sin cambios.
- **Corrección (25-12-2026, ADR-153):** un solo intento, en segundo plano y con plazo de 20 s; probada con respuestas lentas simuladas.
- **Prueba local (25-12-2026, commit `36f2094`):** 4 reservas con 200 en 2,1 a 2,8 s; 4 `correo_enviado` (7261, 5662, 5260 y 4588 ms), ningún reintento y un solo correo por reserva (la conversación en Gmail pasó de 12 a 16). En producción aún no se ha medido (E240-I06).

> **Estado de la numeración (25-12-2026, E240-I03):** AT-190 queda registrado arriba. El siguiente libre es **AT-191**.

### AT-191 · Agenda: el ejemplo de la prueba del tope usaba direcciones que podían ser de un tercero
- **Severidad:** Media · **Estado:** Resuelto en E240-I03 (25-12-2026).
- **Dato:** la bitácora de E240-I03 sugería «variantes de tu correo» con el ejemplo literal `nombre+1@gmail.com`. La prueba 7 se ejecutó con `nombre+1`, `nombre+2` y `nombre+3` `@gmail.com`, que pueden ser de un tercero.
- **Efecto:** ese tercero puede haber recibido hasta 3 invitaciones reales, con el título y la descripción fijos, el enlace de Meet y el Gmail de Felipe como organizador; sin datos de ningún visitante.
- **Corrección:** el ejemplo usa `@example.com` y la bitácora advierte que toda dirección que reciba una invitación debe ser propia o de `@example.com`.

> **Estado de la numeración (25-12-2026, E240-I03):** AT-191 queda registrado arriba. El siguiente libre es **AT-192**.

### AT-192 · `DESIGN.md` 11.14 da 12,5 px a los rótulos de la cabecera de Privacidad y el código usa 12 px
- **Severidad:** Baja · **Estado:** Resuelto (25-12-2026): Felipe aplicó el bloque de 11.14 en `7f8f9a9`; verificado al cerrar E240-I05 (11.14 dice 12 px, igual que `PrivacyHeader.astro`). Registrado el 25-12-2026.
- **Dato:** 11.14 decía «`dt` de 12,5 px»; `src/components/privacy/PrivacyHeader.astro` usa 12 px en IBM Plex Mono, como la escala de `DESIGN.md` 5.2 para los rótulos `dt`. Es anterior a E240.
- **Recomendación:** cambiar 11.14 a 12 px (ya va en el bloque de la bitácora).

### Confirmación de AT-179 y nota a AT-105 (25-12-2026, E240-I04)
- **AT-179, confirmado en fuente oficial:** la Ley 21.855 (Diario Oficial núm. 44.606, 23-11-2026, CVE 2907953), artículo único, numeral 2, reemplaza en el artículo primero transitorio de la Ley 21.719 la frase «día primero del mes vigésimo cuarto posterior a la publicación de esta ley en el Diario Oficial» por **«15 de octubre de 2027»**. Las menciones anteriores de la fecha no se editan.
- **AT-105, avance parcial:** la política ya dice el plazo de conservación de la agenda (ADR-141). Sigue abierto: los mensajes de Contacto no tienen plazo ni se dice dónde se guardan, y faltan base legal, domicilio y derechos (BL-08).

> **Estado de la numeración (25-12-2026, E240-I04):** AT-192 queda registrado arriba. AT-180 y AT-181 siguen reservados para E220. El siguiente libre es **AT-193**.

### AT-193 · Agenda: la guía de pruebas pedía armar variantes del correo y salieron invitaciones a direcciones ajenas
- **Severidad:** Media · **Estado:** Resuelto en E240-I06 (25-12-2026). Relacionado con AT-191.
- **Dato:** la guía de la fase 1 pedía usar «otra dirección tuya» con `+agenda1`, `+agenda2`, etc. La instrucción no era clara y en las pruebas reales 1 y 2 se escribieron las variantes sin el «+», que forman direcciones que no son de Felipe.
- **Efecto:** Google envió invitaciones reales fuera de las cuentas de Felipe, sin datos del formulario (título y descripción fijos, ADR-140), pero con el enlace de Meet y el Gmail del calendario como organizador. Felipe borró los eventos enviando la cancelación y repitió la prueba 1 con un correo propio.
- **Corrección:** la guía de la bitácora usa dos direcciones propias que ya existen, escritas completas. Regla para toda guía de pruebas: la dirección que reciba una invitación es propia y se escribe completa, sin variantes que haya que armar.

> **Estado de la numeración (25-12-2026, E240-I06):** AT-193 queda registrado arriba. AT-180 y AT-181 siguen reservados para E220. El siguiente libre es **AT-194**.

### AT-194 · Agenda: la CPU de reservar no se pudo confirmar por separado y el gráfico muestra un pico cercano a 19 ms
- **Severidad:** Baja · **Estado:** Abierto. Registrado en E240-I06 (26-12-2026).
- **Dato (métricas de Cloudflare, leídas por Felipe):** con 108 invocaciones, P50 1,5 ms, P90 3,4 ms y P99 8 ms, con un pico en el gráfico cercano a 19 ms; con 281, P99 entre 4,2 y 6,2 ms según el panel. Errores 0 %. Las métricas vistas no separan por endpoint.
- **Efecto:** no se puede afirmar que `/api/agenda/reservar` queda bajo los 10 ms de CPU del plan gratis (alcance de E240-I06). No se observaron errores ni cortes. A qué solicitud corresponde el pico: no verificado.
- **Acción propuesta:** tras varias reservas reales, revisar la CPU por invocación en los registros o métricas del Worker (qué vista la separa: no verificado) y, si reservar pasa de 10 ms de forma repetida, decidir.

> **Estado de la numeración (26-12-2026, E240-I06):** AT-194 queda registrado arriba. AT-180 y AT-181 siguen reservados para E220. El siguiente libre es **AT-195**.

> **Estado de la numeración (28-12-2026, cierre de E210-I08):** E210-I08 no abrió ni cerró hallazgos. AT-180 y AT-181 siguen reservados para E220. El siguiente libre sigue siendo **AT-195**.

> **Estado de la numeración (28-12-2026, cierre de E210-I09):** E210-I09 no abrió ni cerró hallazgos. AT-180 y AT-181 siguen reservados para E220. El siguiente libre sigue siendo **AT-195**.

### AT-131 · Cierre (E210-I18, 31-12-2026)
- **Estado:** Resuelto.
- **Fuente (Felipe, con captura; el agente no vio la captura):** `sitemap-index.xml` enviado y leído en Search Console el 29-12-2026, «Correcto», con 34 páginas.
- **Fuente (agente, verificado el 31-12-2026, solo lectura):** `/sitemap-index.xml` y `/sitemap-0.xml` responden 200 `application/xml`, y el segundo trae 34 `<loc>`.

### AT-105 · Cierre (E210-I18, 31-12-2026)
- **Estado:** Resuelto, junto con BL-08.
- **Fuente (dicho por Felipe, no verificado):** la política la validó un especialista, colega de Felipe, que la aprobó sin pedir cambios.
- **Qué no cambia:** el texto y `PRIVACY_POLICY_VERSION` quedan igual. Siguen sin estar la base legal, el domicilio, la lista de derechos y el plazo de los mensajes de Contacto, que este hallazgo señalaba; se cierra por la aprobación del especialista.
- **Vigencia de la ley (se conserva):** la Ley 21.719 rige desde el 15-10-2027 (AT-179). Si la ley o el tratamiento de datos cambian antes, conviene revisar de nuevo el texto.

> **Estado de la numeración (31-12-2026, E210-I18):** E210-I18 no abrió hallazgos. AT-180 y AT-181 siguen reservados para E220. El siguiente libre sigue siendo **AT-195**.

### AT-195 · Privacidad: las fichas largas quedan atenuadas mientras se lee su parte final
- **Severidad:** Media · **Estado:** Resuelto en E210-I19 (01-01-2027). Registrado el 31-12-2026.
- **Dato (agente, en local, Chromium):** con el borde inferior de una ficha a media pantalla, su opacidad es 0,73 a 0,74 a 360 × 740 (7 de las 9), 0,74 a 1.280 × 800 (la de Agenda) y 0,72 a 0,95 a 1.366 × 638 (7 de las 9). A 0,74, el texto `text-muted` en claro queda cerca de 3,8:1 (calculado), bajo el 4,5:1 de `DESIGN.md` 8.
- **Causa:** la salida de ADR-129 (`exit 40 %` a `exit 100 %`) se pensó para piezas más bajas que la ventana; las fichas de la política son bloques de texto largos. La ficha de E210-I19 y `DESIGN.md` 8 piden aparición al hacer scroll en las fichas 2.ª a 9.ª, y así quedó.
- **Acción propuesta:** en Privacidad, dejar solo la aparición y quitar la salida (cambio de CSS; necesita decisión de Felipe porque ajusta ADR-129 y `DESIGN.md` 8).
- **Resolución (decisión de Felipe):** la ficha anula `--animate-scroll-reveal-out` (solo CSS, en `PrivacyDocument.astro`), así que conserva las guardas de la utilidad. Felipe ajustó `DESIGN.md` 8 y 11.14.
- **Evidencia (en local, Chromium):** con el final de cada una de las 9 fichas a 0,5, 0,25 y 0,1 del alto de la ventana, la opacidad es 1 en es y en, claro y oscuro, a 320, 360, 768, 1.280 y 1.920 px. La aparición sigue (0,20 y 0,21 con la 2.ª ficha recién entrada) y Educación mantiene la entrada y la salida.

### AT-196 · Privacidad: una chip del índice puede recibir el foco de teclado a medio ver
- **Severidad:** Baja · **Estado:** Resuelto en E210-I19 (01-01-2027). Registrado el 31-12-2026.
- **Dato (agente, en local, Chromium, 1.280 × 800, `en`):** al tabular, la chip 06 recibe el foco entre 1.159 y 1.386 px; la barra termina cerca de 1.244 px y desvanece los últimos 48. El navegador no desplaza un enlace que ya se ve en parte. `scroll-padding` no lo cambia (probado).
- **Efecto:** el foco se ve en parte (cumple 2.4.11 en nivel AA, «no tapado por completo»), pero no entero.
- **Acción propuesta:** centrar la chip al recibir el foco desde `privacy-index.ts`; cambia el hash de la CSP, así que Felipe tendría que pegarlo de nuevo.
- **Resolución:** al recibir el foco de teclado, el script desplaza solo la barra hasta ver completa la chip y su contorno; mientras haya ese foco, la barra no lleva desvanecido ni se recentra. Al probarlo aparecieron 2 fallas del mismo script, corregidas en el mismo cambio: la chip activa no quedaba centrada (356 px fuera del centro a 1.920 px, porque usaba `offsetLeft`) y, si la página se movía, el centrado podía sacar de la vista la chip enfocada. Felipe pegó el hash nuevo.
- **Evidencia (en local, Chromium):** las 9 chips con Tab y Shift+Tab, en es y en, a 320, 360, 768, 1.280 y 1.920 px, con y sin movimiento reducido (20 casos): completas, sin nada encima y sin mover la página entre chips. Entrando desde las fichas, la chip 9 se ve completa, también después de mover la página. La chip activa queda centrada entre 320 y 2.560 px. Con la CSP de `public/_headers` simulada, el script corre; con el hash anterior se bloquea.
- **Límite:** sin JavaScript manda el navegador y una chip puede quedar a medio ver.

> **Estado de la numeración (01-01-2027, E210-I19):** AT-195 y AT-196 quedan registrados y resueltos arriba. AT-180 y AT-181 siguen reservados para E220. El siguiente libre es **AT-197**.

### AT-197 · Privacidad: el riel muestra un corte mientras una ficha aparece
- **Severidad:** Baja · **Estado:** Resuelto en E210-I20 (02-01-2027). Registrado el 02-01-2027 (E210-I20).
- **Dato (agente, en local, Chromium, 1.280 × 800, `es`, claro):** el riel es un tramo por ficha (`.sheet::before`) y la aparición de ADR-129 desplaza y atenúa la ficha entera (2.ª a 9.ª). Con la 9.ª entrando por abajo, el corte entre su tramo y el anterior mide 11,9 px (opacidad 0,01), 9,3 px (0,23), 6,6 px (0,45) y 3,9 px (0,68); desde que su borde superior está a 600 px de alto (opacidad 1) es 0.
- **Efecto:** solo visual y momentáneo, en los últimos 180 px de la ventana. En reposo el riel es continuo (comprobado de 768 a 1.920 px, es y en, claro y oscuro). Con movimiento reducido o sin soporte de animación por scroll no ocurre.
- **Acción propuesta:** mover `scroll-reveal` de la ficha a `.sheet-body` en Privacidad, para que el marcador y el riel queden quietos. Cambia el mapa de `DESIGN.md` 8 y la regla de ADR-129 sobre el envoltorio, así que lo decide Felipe.
- **Resolución:** Felipe aprobó la acción. En las fichas 2.ª a 9.ª, `scroll-reveal` va en `.sheet-body`; la `section` conserva `id` y el anclaje, y el divisor es del cuerpo en todos los anchos (ADR-165, ajuste del 02-01-2027). `DESIGN.md` 8 y 11.14 los actualizó Felipe.
- **Evidencia (en local, Chromium, `es` y `en`):**
    - al bajar (claro y oscuro, 320, 360, 768, 1.024, 1.280 y 1.920 px; 24 casos y 1.970 posiciones): fichas y marcadores sin atenuarse ni moverse, corte máximo entre tramos del riel de 0,004 px y cada cuerpo en opacidad 1 al leer su final;
    - índice (108 clics, medidos al detenerse el desplazamiento) y `:target` (108 cargas con `#`): título visible bajo la barra de índice (mínimo 54 px) y cuerpo en opacidad 1;
    - el foco en un enlace de un cuerpo a medio aparecer anula la animación (de 0,27 a 1);
    - el cuerpo de la 2.ª ficha queda bajo la primera pantalla en la matriz de ADR-016 y a 360, 768 y 1.280 px (mínimo 41 px, en `en` a 1.920 × 950);
    - con movimiento reducido, al imprimir y sin JavaScript, opacidad 1;
    - en reposo, 23 de 24 capturas de página completa idénticas byte a byte a las de `6cdebee`; la otra (claro, 360 px, `en`) difiere en 159 píxeles por 1 sobre 255, con la misma altura.

> **Estado de la numeración (02-01-2027, E210-I20):** AT-197 queda registrado y resuelto arriba. AT-180 y AT-181 siguen reservados para E220. El siguiente libre es **AT-198**.
