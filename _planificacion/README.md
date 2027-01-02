# Planificación · Migración de felipecuevas.dev a Astro

Este README describe **el trabajo de migración**. No es el `README.md` de la raíz del proyecto, que documenta el proyecto en sí.

> Si este archivo y `00_producto/registro-log.md` discrepan, **prevalece `registro-log.md`**.

## Estado actual
- **Rama de trabajo:** `migracion-astro` (confirmada en E10-I01) quedó mergeada en `main` (`d58393c`, 15-11-2026). El trabajo posterior al cutover se hace en ramas cortas desde `main` (por ejemplo `cierre-cutover-e190`); nunca se trabaja directo en `main`.
- **Épica actual:** **E210 · Mejora continua** (`210_epica-mejora-continua/`, épica permanente que nunca se cierra, ADR-128); **E210-I20 `[~]` en curso**, implementada en local el 02-01-2027 (ADR-165; abre y resuelve AT-197); **E210-I19 `[x]` terminada** el 01-01-2027; E210-I18 `[x]` terminada el 31-12-2026; E210-I17 `[x]` terminada el 31-12-2026; E210-I16 `[x]` terminada el 31-12-2026; E210-I15 `[x]` terminada el 29-12-2026; E210-I14 `[x]` terminada el 29-12-2026; E210-I13 `[x]` terminada el 29-12-2026; E210-I12 `[x]` terminada el 29-12-2026; E210-I11 `[x]` terminada el 29-12-2026; E210-I10 `[x]` terminada el 29-12-2026; E210-I09 `[x]` terminada el 28-12-2026; E210-I08 `[x]` terminada el 28-12-2026; E210-I00 `[x]` terminada el 08-12-2026; E210-I01 `[x]` terminada el 08-12-2026 (PageSpeed Insights hecho el 08-12-2026: Inicio, Desarrollador y Foro con 99 en móvil y 100 en escritorio, LCP 1,7 s y 0,5 s; sin regresión frente a E190-I04); E210-I02 `[x]` terminada el 08-12-2026 y mergeada en `main` (`0ac54cb`); PageSpeed Insights del artículo hecho el 08-12-2026: 100 en rendimiento en móvil y escritorio, LCP 1,5 s y 0,4 s, CLS 0; sin línea base previa, queda como la suya. E210-I03 `[x]` terminada el 08-12-2026 (Cloudflare Web Analytics, ADR-131; cierra AT-168). E210-I04 `[x]` terminada el 09-12-2026 (rediseño del artículo de especs, ADR-132; abre AT-175). E210-I05 `[x]` terminada el 10-12-2026 (Instructor: logos de los bootcamps, experiencia destacada de Alun y relatorías nuevas, ADR-133; ajuste posterior: tarjeta de Alun en dos columnas desde 1.024 px; abre AT-176; PageSpeed de Instructor pendiente). E210-I06 `[x]` terminada el 22-12-2026 (conteo de las cifras de Inicio con barras doradas y brillo, ADR-134; abre y resuelve AT-178; mergeada en `main`, `8cd0b68`; PageSpeed de Inicio hecho, sin regresión). E210-I07 `[x]` terminada el 22-12-2026 (marco único de certificaciones y credencial nueva, ADR-135; mergeada en `main`, `c1b540a`; PageSpeed de Educación hecho, sin regresión). PageSpeed Insights del artículo en producción tras el rediseño (09-12-2026, verificado por el agente con `scripts/psi.mjs`, `/es/` y `/en/`): rendimiento, accesibilidad y recomendaciones 100 en móvil y escritorio; LCP 1,1 s en móvil y 0,3 s en escritorio, CLS 0 y TBT 0 ms; sin regresión frente a la línea base (100, LCP 1,5 s y 0,4 s, CLS 0). SEO no se midió (`psi.mjs` no tiene esa categoría). Antes: **E200 · Ajustes visuales `[x]` terminada el 26-11-2026** (cierre final: `99_bitacora/2026-11-26_E200-cierre.md`; 17 iteraciones, E200-I00 a E200-I15). `preview_urls` apagado en `main` (ADR-124) y Turnstile sin workers.dev (AT-100).
- **Producción:** `main` en `7f4e0bc` (31-12-2026): E210-I17 publicada; comprobado el mismo día, por HTTP contra el build de ese commit y con navegador en `/es/educacion/` y `/en/education/`. Antes: `main` en `15c1669` (31-12-2026): E210-I16 publicada; comprobado el mismo día que las 39 páginas tienen el título, la descripción, el `<main>`, el pie y el JSON-LD idénticos al build local de ese commit. Antes: `main` en `a975919` (29-12-2026): E210-I15 publicada; comprobado el mismo día que las 39 páginas tienen el `<main>`, el pie y el JSON-LD idénticos al build local de ese commit. Antes: `main` en `e339ee8` (29-12-2026): E210-I14 publicada; las 2 páginas del artículo y las 2 de especs tienen el `<main>` idéntico al build local de ese commit. Antes: `main` en `73fcd8b` (29-12-2026): E210-I13 publicada; las 2 páginas del artículo y las 2 de especs tienen el `<main>` idéntico al build local de ese commit. Antes: `main` en `5d5aea8` (29-12-2026): E210-I12 publicada; el artículo, el índice de Recursos y especs de producción son idénticos en contenido al build local de ese commit. Antes: `main` en `38e8f1f` (29-12-2026): E210-I11 publicada, comprobada por contenido el mismo día. Antes: `main` en `415db6a` (29-12-2026): E210-I10 publicada, comprobada por contenido el mismo día. Antes: `main` en `4f30a14` (28-12-2026): E210-I09 publicada y la composición nueva de la formación comprobada en producción el mismo día. Antes: `main` en `3b79e96` (28-12-2026; que el despliegue coincide con ese commit es dicho por Felipe): E210-I08 publicada; título, `hreflang` y JSON-LD comprobados en producción el 28-12-2026. Antes: `main` en `cbf5478` (27-12-2026, fast-forward desde `dc8fc21`; despliegue `e313a06a`): E240 completa, con la agenda en Contacto y sin Calendly, política `2026-12-27`. Antes: `main` en `b4f4106` (25-12-2026): E240 I01 a I06 publicada y agenda encendida. Antes: `main` en `cf0d3c3` (24-12-2026): E230 publicada y verificada. Antes: `main` en `c1b540a` (22-12-2026; confirmado con `git rev-parse --short HEAD` en `main` tras el `git pull --ff-only` de Felipe): E210-I00 a E210-I07 mergeadas. E210-I07 verificada en producción el 22-12-2026: `/es/educacion/` y `/en/education/` sirven el marco único, los 3 conteos y la credencial Professional. E210-I06 verificada en producción el 22-12-2026: `/es/` y `/en/` sirven las 5 cifras con `data-value` y el script de `StatsBand` del build. La rama larga `ajustes-visuales` ya no se usa: E210 trabaja en ramas cortas por iteración (ADR-128).
- **Iteración actual:** **E210-I20 `[~]` en curso** (rama `e210-i20-privacidad-curvas-riel`; implementada y verificada en local el 02-01-2027, falta merge, producción y PageSpeed), redactada el 01-01-2027 (Privacidad: curvas de nivel en la cabecera, marcador en riel en las fichas y retiro de la retícula de las bandas (ADR-165); parche sobre `e623599`). Última terminada: **E210-I19 `[x]` terminada** el 01-01-2027 (Privacidad con mapa de datos, ADR-164; `main` en `9bcbd8b`; `verify:seo` 2.431, `check:i18n` 481, `check:redirects` 344 y `test` 86; PageSpeed 100 en las 16 mediciones; lectura en producción sin diferencias). Antes: **E210-I18 `[x]` terminada** el 31-12-2026 (cierre de pendientes: comentarios, ESLint y documentos; `verify:seo` 2.427; detalle en `registro-log.md`). Antes: **E210-I17 `[x]` terminada** el 31-12-2026 (ficha de credencial en Educación, ADR-163; `verify:seo` 2.427, `check:i18n` 481, `check:redirects` 344 y `test` 86; PageSpeed 100 en las 16 mediciones; lectura en producción por HTTP y con navegador sin diferencias). Antes: **E210-I16 `[x]` terminada** el 31-12-2026 (coherencia de datos entre el sitio y los CV, ADR-162; `main` en `15c1669`; 39 páginas, sitemap de 34 URL, `verify:seo` 2.421, `check:i18n` 481, `check:redirects` 344 y `test` 86; PageSpeed 100 en Rendimiento, Accesibilidad, Prácticas recomendadas y SEO en Inicio e Instructor (32 mediciones), LCP 1,05 s en móvil y 0,40 s o menos en escritorio; pendientes en `registro-log.md`). Antes: **E210-I15 `[x]` terminada** el 29-12-2026 (CV en inglés, idioma y alcance, ADR-161; `main` en `a975919`; 39 páginas, sitemap de 34 URL, `verify:seo` 2.421, `check:i18n` 481, `check:redirects` 331 y `test` 86; PageSpeed 100 en Rendimiento, Accesibilidad, Recomendaciones y SEO en las 4 páginas medidas (32 mediciones), LCP 1,05 s en móvil y 0,28 s en escritorio; pendientes en `registro-log.md`). Antes: **E210-I14 `[x]` terminada** el 29-12-2026 (aviso de atención en oscuro y cifras clave del artículo de Pearson VUE, sin ADR nuevo; `main` en `e339ee8`; 39 páginas, sitemap de 34 URL, `verify:seo` 2.407, `check:i18n` 481, `check:redirects` 331 y `test` 86; PageSpeed 100 en las 4 mediciones; pendientes en `registro-log.md`). Antes: **E210-I13 `[x]` terminada** el 29-12-2026 (artículo de Pearson VUE para leer de un vistazo, ADR-160; `main` en `73fcd8b`; 39 páginas, sitemap de 34 URL, `verify:seo` 2.407, `check:i18n` 481, `check:redirects` 331 y `test` 86; PageSpeed 100 en las 4 mediciones; pendientes en `registro-log.md`). Antes: **E210-I12 `[x]` terminada** el 29-12-2026 (artículo «Tu primer examen con Pearson VUE» y plantilla de artículo sin descarga, ADR-159; `main` en `5d5aea8`; 39 páginas, sitemap de 34 URL (32 indexables que no son Inicio), `verify:seo` 2.399, `check:i18n` 481, `check:redirects` 331 y `test` 86; PageSpeed 100 en las 4 mediciones; pendientes en `registro-log.md`). Antes: **E210-I11 `[x]` terminada** el 29-12-2026 (títulos y descripciones según el mapa de palabras clave, ADR-158; `main` en `38e8f1f`; producción comprobada; pendientes en `registro-log.md`). Antes: **E210-I10 `[x]` terminada** el 29-12-2026 (SEO de las páginas interiores, ADR-157; `main` en `415db6a`; PageSpeed de Instructor y del artículo sin regresión; pendientes en `registro-log.md`). Antes: **E210-I09 `[x]` terminada** el 28-12-2026 (Educación: formación académica en destacadas y panel, ADR-156; `main` en `4f30a14`; PageSpeed de Educación sin regresión; pendientes en `registro-log.md`). Antes: **E210-I08 `[x]` terminada** el 28-12-2026 (Inicio como instructor de desarrollo con agentes de IA, hreflang `es` y `en`, ADR-155; `main` en `3b79e96`; PageSpeed de Inicio sin regresión; pendientes en `registro-log.md`). Antes: **E240-I07 `[x]` terminada** el 27-12-2026 y con ella la épica **E240 · Agenda** (publicada en `cbf5478` y verificada en producción; PageSpeed de Contacto sin regresión; lector de pantalla pendiente). **Siguiente paso, anotado y sin ejecutar:** llevar `main` a `e220-i01` y retomar E220-I01. Antes: **E240-I06 `[x]` terminada** el 26-12-2026 (agenda publicada en `main`, `b4f4106`, y verificada en producción; PageSpeed 100 en las 6 páginas de servicio; ADR-154; guía de mantención en su bitácora). Antes: **E240-I05 `[x]` terminada** el 25-12-2026 (rama `agenda`; agenda propia en las tres páginas de servicio, probada en local con reservas reales; ADR-142, con excepción aceptada de CLS al rechazar; resuelve AT-192; `AGENDA_ENABLED` sigue en `false` en producción). Antes: **E240-I04 `[x]` terminada** el 25-12-2026 (rama `agenda`; política con la agenda, 10 secciones y versión `2026-12-25`; ADR-141; resuelve AT-179 y abre AT-192; la política se publica recién al integrar a `main`). Antes: **E240-I03 `[x]` terminada** el 25-12-2026 (rama `agenda`; reserva probada en local; ADR-140 y ADR-153; abre AT-188 y AT-189, resuelve AT-190 y AT-191; `AGENDA_ENABLED` sigue en `false` en producción). Antes: **E240-I02 `[x]` terminada** el 25-12-2026 (rama `agenda`; endpoint de disponibilidad probado contra Google Calendar real; ADR-140; abre AT-187). Antes: **E240-I01 `[x]` terminada** el 24-12-2026 (rama `agenda`; ADR-139 Aceptada; E220 en pausa hasta cerrar E240). Antes: **E230-I06 `[x]` terminada** el 24-12-2026 y con ella la épica **E230 · Servicios** (`cf0d3c3`; Felipe decidió publicarla sola, con el llamado a agendar provisorio hacia Contacto, que E240 reemplazará). Antes: ninguna (E210-I07 · Educación: marco único de certificaciones y Claude Certified Developer – Professional terminada el 22-12-2026 en la rama `e210-i07-certificaciones-marco-unico` y mergeada en `main` (`c1b540a`) el mismo día; ADR-135; revisada y aprobada por Felipe; sin hallazgos nuevos; PageSpeed de `/es/educacion/` y `/en/education/` en producción, 22-12-2026: rendimiento 100 en móvil y escritorio en las dos páginas, en dos rondas; LCP 1,05 s en móvil y 0,28–0,30 s en escritorio; CLS 0; TBT 0 ms; peso 177–178 KB en móvil y 233–238 KB en escritorio; sin regresión frente a E200-I06 (25-11-2026); pendientes: lector de pantalla real, Safari y Firefox; la próxima, cuando Felipe la pida). Antes (E210-I06 · Inicio: conteo de las cifras del Resumen con barras doradas y brillo terminada el 22-12-2026 en la rama `e210-i06-cifras-barras-brillo` y mergeada en `main` (`8cd0b68`) el mismo día; ADR-134; abre y resuelve AT-178; PageSpeed de `/es/` y `/en/` en producción, 22-12-2026: 100 en móvil y escritorio, LCP 1,07 y 1,05 s en móvil y 0,38 y 0,40 s en escritorio, CLS 0 en móvil y 0,0004 en escritorio, TBT 0 ms; sin regresión frente a la línea base del 16-11-2026; pendientes en `registro-log.md`: lector de pantalla, Safari y Firefox). Antes (E210-I05 · Instructor: logos de los bootcamps, experiencia destacada de Alun y relatorías nuevas terminada el 10-12-2026 en la rama `e210-i05-instructor-logos-relatoria`, mergeada en `main` con su ajuste posterior (`b57fb8e`); ADR-133; abre AT-176; pendientes en `registro-log.md`, entre ellos el PageSpeed de Instructor; la próxima, cuando Felipe la pida). Antes: E210-I04 · Rediseño del artículo de la SKILL especs terminada el 09-12-2026 en la rama `e210-i04-articulo-especs`, aprobada por Felipe en la Preview; abre AT-175; PageSpeed del artículo en producción hecho el 09-12-2026, sin regresión frente a su línea base del 08-12-2026; la próxima, cuando Felipe la pida. Antes: E210-I03 · Cloudflare Web Analytics terminada el 08-12-2026 y verificada en producción; ajustes finales del mismo día: política con fecha `2026-12-08`, `DESIGN.md` 11.14 aplicado por Felipe, UE excluida en el panel (ajuste comprobado por Felipe con captura del panel (08-12-2026)) y revisión visual de Privacidad; la próxima, cuando Felipe la pida.
- **Backlog de E210** (ADR-128; antes «Pendientes fuera de épica»): AT-157 (reenvío redundante del tema a Giscus, backlog), AT-168 resuelto en E210-I03 (08-12-2026), BL-02 (Node 26), BL-09 (artículos en la bóveda), BL-10 (HSTS a 6 meses, desde el 08-12-2026), y las ramas viejas del remoto (las borra Felipe, ADR-026). AT-131 y el retiro del proyecto Pages de reversa se cerraron en E210-I18 (31-12-2026). AT-170 resuelto (bloques aplicados por Felipe en `e53f470`; cierre registrado el 08-12-2026 al iniciar E210-I01). Detalle y AT abiertos revisados en `210_epica-mejora-continua/epica.md` (E210-I00).
- **Épicas registradas y pendientes (24-12-2026):** E220 · Analizador de CV con IA (6 iteraciones), E230 · Servicios (6) y E240 · Agenda propia con Google Calendar y Meet (7). **E230-I01 `[x]` terminada** el 24-12-2026 (rama `servicios`; ADR-136 Aceptada; abre AT-182), y **E230-I02 `[x]` terminada** el 24-12-2026 (plantilla de página de servicio y Desarrollo de Software, ADR-137; abre AT-183); **E230-I03 `[x]` terminada** el 24-12-2026 (página Asesoría de IA con «Credenciales», ADR-151; cierra AT-182) y **E230-I04 `[x]` terminada** el 24-12-2026 (página Capacitación con la ficha de los cursos, ADR-152), y **E230-I05 `[x]` terminada** el 24-12-2026 (grupo «Servicios» en la barra, el menú móvil y el pie, ADR-138) y **E230-I06 `[x]` terminada** el 24-12-2026 (verificación y salida a producción; E230 cerrada), en paralelo con E220-I01 (rama `e220-i01`, sin merge); después va E240. E230 y E240 salen a `main` como dicen sus fichas y luego Felipe lleva `main` a `e220-i01` (decisión del 24-12-2026). **E240 `[x]` terminada** el 27-12-2026: E220 puede retomarse.
- **Orden de ejecución de épicas:** numérico, E10 → E20 → … → E140 → E150 → E155 → E160 → E170 → E180 → E190 → E200 → E210 (épica permanente, al final; detalle en `registro-log.md`). Desde el 24-12-2026, E220, E230 y E240 siguen el orden numérico; si Felipe adelanta una, se anota en `registro-log.md`.
- **Terminadas:** 114 de 121 (E10-I01, E10-I02, E10-I03, E10-I04, E10-I05, E10-I06, E10-I07, E10-I08, E10-I09, E20-I01, E20-I02, E20-I03, E20-I04, E20-I05, E20-I06, E20-I07, E30-I01, E30-I02, E30-I03, E30-I04, E30-I05, E30-I06, E30-I07, E30-I08, E40-I01, E40-I02, E40-I03, E40-I04, E50-I01, E50-I02, E50-I03, E60-I01, E60-I02, E70-I01, E70-I02, E70-I03, E70-I04, E80-I01, E90-I01, E90-I02, E100-I01, E100-I02, E110-I01, E120-I01, E130-I01, E130-I02, E140-I01, E140-I02, E140-I03, E150-I01, E155-I01, E160-I01, E170-I01, E170-I05, E170-I02, E170-I03, E170-I04, E180-I01, E180-I02, E180-I03, E190-I01, E190-I02, E190-I03, E190-I04, E200-I00, E200-I01, E200-I02, E200-I03, E200-I04, E200-I05, E200-I06, E200-I07, E200-I08, E200-I09, E200-I10, E200-I11, E200-I12, E200-I13, E200-I14, E200-I14b, E200-I15, E210-I00, E210-I01, E210-I02, E210-I03, E210-I04, E210-I05, E210-I06, E210-I07, E210-I08, E210-I09, E210-I10, E210-I11, E210-I12, E210-I13, E210-I14, E210-I15, E210-I16, E210-I17, E210-I18, E210-I19, E230-I01, E230-I02, E230-I03, E230-I04, E230-I05, E230-I06, E240-I01, E240-I02, E240-I03, E240-I04, E240-I05, E240-I06, E240-I07). Épicas E10, E20, E30, E40, E50, E60, E70, E80, E90, E100, E110, E120, E130, E140, E150, E155, E160, E170, E180, E190, E200, E230 y E240 terminadas (23 de 25; E230 cerrada el 24-12-2026 y E240 el 27-12-2026; E210 es permanente y no se cierra, ADR-128). Pendientes: 7 (E210-I20 y las 6 de E220).

## Iteraciones terminadas y pendientes
**E10 · Fundaciones técnicas** (`10_epica-fundaciones/`)
- [x] E10-I01 · Preparación de la rama de migración (P0, S)
- [x] E10-I02 · Proyecto Astro desde cero con PNPM estricto (P0, M)
- [x] E10-I03 · Tailwind CSS v4 con @tailwindcss/vite y prueba de compatibilidad (P0, S)
- [x] E10-I04 · Calidad de código: astro check, ESLint y Prettier (P0, S)
- [x] E10-I05 · Configuración de WebStorm (P1, S)
- [x] E10-I06 · Entorno agéntico: AGENTS.md en Claude Code y Antigravity (P0, S)
- [x] E10-I07 · i18n base: enrutamiento /es/ y /en/ (P0, M)
- [x] E10-I08 · README.md de la raíz, versión 1 (P1, S)
- [x] E10-I09 · Despliegue en Cloudflare: decisión D-14 y previews de la sub-rama (P0, M)

**E20 · Sistema de diseño** (`20_epica-sistema-diseno/`)
- [x] E20-I01 · Definición del DESIGN.md v1 (P0, M)
- [x] E20-I02 · Tokens en @theme y tema claro/oscuro (P0, M)
- [x] E20-I03 · Tipografía autoalojada e iconografía SVG (P0, M)
- [x] E20-I04 · Sistema de movimiento sin AOS (P0, M)
- [x] E20-I05 · Primitivas de componentes (P0, M)
- [x] E20-I06 · Íconos Material Symbols Light (P1, M)
- [x] E20-I07 · Estrellas rellenas en testimonios (P1, S)

**E30 · Layout global** (`30_epica-layout-global/`)
- [x] E30-I01 · BaseLayout, head/SEO y tema sin parpadeo (P0, M)
- [x] E30-I02 · Diccionario de interfaz, rutas equivalentes y contenido bilingüe (P0, M)
- [x] E30-I03 · Logotipo: ícono SVG y máquina de escribir con paridad exacta (P0, M)
- [x] E30-I04 · Navbar de escritorio rediseñada (P0, M)
- [x] E30-I05 · Navbar móvil (P0, M)
- [x] E30-I06 · Pie de página rediseñado y volver arriba (P0, S)
- [x] E30-I07 · Ajustes de navbar y pie tras la revisión en la preview (P0, M)
- [x] E30-I08 · Botón de menú móvil oculto desde 1.280 px (P1, S)

**E40 · Página Inicio (index.html)** (`40_epica-inicio/`)
- [x] E40-I01 · Hero rediseñado sin scroll en escritorio (P0, M)
- [x] E40-I02 · Franja de trayectoria y testimonios (P1, M)
- [x] E40-I03 · SEO y datos estructurados de la portada (P1, S)
- [x] E40-I04 · Hero simplificado y separadores de la banda (P0, M)

**E50 · Página Educación (educacion.html)** (`50_epica-educacion/`)
- [x] E50-I01 · Formación académica y diplomados (P1, M)
- [x] E50-I02 · Gabinete de certificaciones y JSON-LD (P1, M)
- [x] E50-I03 · Ajustes de certificaciones tras la revisión en la preview (P1, S)

**E60 · Página Experiencia (experiencia.html)** (`60_epica-experiencia/`)
- [x] E60-I01 · Página de resumen de experiencia (P1, M)
- [x] E60-I02 · Ajustes de Experiencia tras la revisión en la preview (P1, S)

**E70 · Página Desarrollador (desarrollador.html)** (`70_epica-desarrollador/`)
- [x] E70-I01 · Aspectos técnicos y muro de tecnologías (P1, M)
- [x] E70-I02 · Portafolio filtrable y JSON-LD (P1, M)
- [x] E70-I03 · Ajustes de Desarrollador tras la revisión en la preview (P1, S)
- [x] E70-I04 · Ajuste del JSON-LD del portafolio (P1, S)

**E80 · Página Docente (docente.html)** (`80_epica-docente/`)
- [x] E80-I01 · Página de docencia universitaria (P1, M)

**E90 · Página Instructor (instructor.html)** (`90_epica-instructor/`)
- [x] E90-I01 · Trayectoria como instructor REUF (P1, M)
- [x] E90-I02 · Trayectoria como relator (capa de datos) (P2, S)

**E100 · Página Talento Digital (talento-digital.html)** (`100_epica-talento-digital/`)
- [x] E100-I01 · Talento Digital, primera mitad de secciones (P1, M)
- [x] E100-I02 · Talento Digital, segunda mitad de secciones (P1, M)

**E110 · Retiro de Eventos** (`110_epica-eventos/`, ADR-077)
- [x] E110-I01 · Retiro de Eventos (P1, S)

**E120 · Página Foro (foro.html)** (`120_epica-foro/`)
- [x] E120-I01 · Página del foro con Giscus bilingüe (P1, M)

**E130 · Página Recursos (recursos.html)** (`130_epica-recursos/`)
- [x] E130-I01 · Bóveda mixta: página, modelo y ruta Web & IA (P1, M)
- [x] E130-I02 · Bóveda mixta: temáticas, descargables y JSON-LD (P1, M)

**E140 · Página Contacto (contacto.html)** (`140_epica-contacto/`)
- [x] E140-I01 · Página, formulario, Turnstile y Calendly (P1, M)
- [x] E140-I02 · Función de envío del formulario (P1, M)
- [x] E140-I03 · Corrección: el Worker no atiende los 404 del sitio (P1, S)

**E150 · Página Agradecimiento (agradecimiento.html)** (`150_epica-agradecimiento/`)
- [x] E150-I01 · Página de agradecimiento (P2, S)

**E155 · Página Política de privacidad** (`155_epica-privacidad/`)
- [x] E155-I01 · Página de política de privacidad (P0, S)

**E160 · Página 404 (404.html)** (`160_epica-404/`)
- [x] E160-I01 · Página 404 por idioma (P1, S)

**E170 · Calidad transversal** (`170_epica-calidad-transversal/`, orden de ejecución I01, I05, I02, I03, I04, ADR-090)
- [x] E170-I01 · Revisión de accesibilidad global (P1, M)
- [x] E170-I05 · Limpieza técnica (P1, S)
- [x] E170-I02 · Rendimiento y Core Web Vitals (P1, M)
- [x] E170-I03 · Cabeceras de seguridad (P1, M)
- [x] E170-I04 · Enlaces rotos y paridad es/en automatizada (P1, S)

**E180 · Migración de URLs y SEO** (`180_epica-migracion-urls/`)
- [x] E180-I01 · Mapa de URLs y redirecciones 301 (P0, S)
- [x] E180-I02 · Sitemap bilingüe, robots.txt y canónicas (P0, S)
- [x] E180-I03 · Comportamiento de / y x-default (P0, S)

**E190 · Despliegue y cutover** (`190_epica-cutover/`)
- [x] E190-I01 · Checklist de precondiciones y ensayo en preview (P0, S)
- [x] E190-I02 · Plan de cambio de despliegue y plan de reversa (P0, M)
- [x] E190-I03 · README final y retiro de archivos del sitio antiguo (P0, S)
- [x] E190-I04 · Verificación posterior al cutover (P0, S)

**E200 · Ajustes visuales** (`200_epica-ajustes-visuales/`, terminada el 26-11-2026)
- [x] E200-I00 · Registro de E200 y renumeración de sus ADR (P0, S)
- [x] E200-I01 · Preparación estructural: preview por rama, workers.dev, navegador y documentos (P0, M) — terminada el 24-11-2026 (ADR-123 y ADR-124)
- [x] E200-I02 · Transición de tema con barrido diagonal (P1, S) — terminada el 24-11-2026 (ADR-110)
- [x] E200-I03 · Tipografía: Sora, Work Sans e IBM Plex Mono (P1, M)
- [x] E200-I04 · Ajustes del pie de página (P1, S)
- [x] E200-I05 · Inicio: curvas de nivel y cifras centradas en la banda de Resumen (P1, S) — terminada el 25-11-2026 (ADR-113)
- [x] E200-I06 · Educación: puntos, curvas de nivel por franja y bloque REUF con panel de cifras (P1, M) — terminada el 25-11-2026 (ADR-114)
- [x] E200-I07 · Experiencia: hitos con el año como protagonista, línea de tiempo horizontal y campo de puntos (P1, M) — terminada el 25-11-2026 (ADR-115)
- [x] E200-I08 · Desarrollador: campo de puntos y curvas de nivel en «Conjunto de Tecnologías» (P1, S) — terminada el 25-11-2026 (ADR-116)
- [x] E200-I09 · Docente: campo de puntos y curvas de nivel por sección, y cargos especiales en dos columnas (P1, M) — terminada el 25-11-2026 (ADR-117)
- [x] E200-I10 · Instructor: campo de puntos por sección, curvas de nivel en «Instructor Titular» y planes SENCE a todo el ancho (P1, M) — terminada el 25-11-2026 (ADR-118)
- [x] E200-I11 · Talento Digital: puntos y curvas de nivel por franja, cifras centradas y OTEC en cada bootcamp (P1, M) — terminada el 25-11-2026 (ADR-119)
- [x] E200-I12 · Foro: campo de puntos en la cabecera y en «Conversación», y curvas de nivel en «Participar en tres pasos» (P1, S) — terminada el 26-11-2026 (ADR-120)
- [x] E200-I13 · Contacto: campo de puntos en la cabecera, curvas de nivel en «Canales de contacto» y envío con contorno trazado (P1, M)
- [x] E200-I14 · Recursos: catálogo de rutas con página propia por ruta, «Más recursos» con logos y fondos de la épica (P1, M)
- [x] E200-I14b · Recursos: «Más recursos» con logos, campo de puntos en la cabecera y cierre de la épica (P1, S)
- [x] E200-I15 · Miniatura Open Graph: retrato en panel tipo ventana, «> whoami», nombre e insignias (P1, S)

**E210 · Mejora continua** (`210_epica-mejora-continua/`, épica permanente, ADR-128)
- [x] E210-I00 · Registro de E210 y puesta al día documental tras E200 y ADR-127 (P0, S, corrección) — terminada el 08-12-2026
- [x] E210-I01 · Animaciones de aparición y salida al hacer scroll, solo con CSS y Tailwind (P1, M, mejora) — terminada el 08-12-2026
- [x] E210-I02 · Recursos: categoría «Inteligencia Artificial» y artículo pedagógico de la SKILL especs (P1, M, nueva) — terminada el 08-12-2026 (ADR-130, AT-172)
- [x] E210-I03 · Cloudflare Web Analytics: CSP, política de privacidad nueva y cierre de AT-168 (P1, S, mejora) — terminada el 08-12-2026 (ADR-131; cierra AT-168)
- [x] E210-I04 · Rediseño del artículo de la SKILL especs (P1, M, mejora) — terminada el 09-12-2026 (ADR-132; abre AT-175)
- [x] E210-I05 · Instructor: logos de los bootcamps, experiencia destacada de Alun y relatorías nuevas (P1, M, mejora) — terminada el 10-12-2026 (ADR-133; abre AT-176)
- [x] E210-I06 · Inicio: conteo de las cifras del Resumen con barras doradas y brillo, en JavaScript puro (P1, S, mejora) — terminada el 22-12-2026 (ADR-134; abre y resuelve AT-178)
- [x] E210-I07 · Educación: franjas de certificaciones dentro de un marco único y Claude Certified Developer – Professional (P1, M, mejora) — terminada el 22-12-2026 (ADR-135)
- [x] E210-I08 · Inicio: SEO y posicionamiento como instructor de desarrollo con agentes de IA, con hreflang genéricos (P1, M, mejora) — terminada el 28-12-2026 (ADR-155)
- [x] E210-I09 · Educación: jerarquía de la Formación Académica en dos niveles, destacadas y panel (P1, M, mejora) — terminada el 28-12-2026 (ADR-156)
- [x] E210-I10 · SEO de las páginas interiores: Instructor orientado a la IA, enlaces internos y metadatos (P1, M, mejora) — terminada el 29-12-2026 (ADR-157)
- [x] E210-I11 · Títulos y descripciones según el mapa de palabras clave: Capacitación, Asesoría de IA, Recursos, especs y Educación (P1, S, mejora) — terminada el 29-12-2026 (ADR-158)
- [x] E210-I12 · Artículo «Tu primer examen con Pearson VUE» y plantilla de artículo sin descarga (P1, M, contenido y diseño) — terminada el 29-12-2026 (ADR-159)
- [x] E210-I13 · Artículo de Pearson VUE para leer de un vistazo: avisos destacados, cifras clave y reglas (P1, S, mejora) — terminada el 29-12-2026 (ADR-160)
- [x] E210-I14 · Ajustes del artículo de Pearson VUE: aviso de atención en oscuro y cifras clave en una línea (P1, XS, mejora) — terminada el 29-12-2026 (sin ADR nuevo)
- [x] E210-I15 · Idioma y alcance: CV en inglés, español e inglés con la hora de Chile y Estados Unidos en los servicios (P1, S, mejora) — terminada el 29-12-2026 (ADR-161)
- [x] E210-I16 · Coherencia de datos entre el sitio y los CV: CV en español e inglés rehechos, Alura, Alun, Desarrollador, INACAP, Skillnest, alumnos y cifra REUF de Educación (P1, S, corrección) — terminada el 31-12-2026 (ADR-162)
- [x] E210-I17 · Ficha de credencial en el diálogo de certificaciones de Educación: insignia grande sobre la banda con curvas de nivel, categoría, emisor y fecha, habilidades como etiquetas y «Verificar credencial» como botón (P2, S, mejora) — redactada el 30-12-2026 e implementada el 31-12-2026 (ADR-163); terminada el 31-12-2026, leída en producción por HTTP y con navegador
- [x] E210-I18 · Cierre de pendientes: comentarios del código, comprobaciones en producción y cierres documentales (P2, XS, corrección) — terminada el 31-12-2026
- [x] E210-I19 · Privacidad: mapa de datos en la cabecera, barra de índice pegajosa con avance de lectura, fichas numeradas y logos de Cloudflare, Google y GitHub en sus colores (P2, M, mejora) — redactada el 31-12-2026, terminada el 01-01-2027 (ADR-164)
- [~] E210-I20 · Privacidad: curvas de nivel en la cabecera, marcador en riel en las fichas y retiro de la retícula de las bandas (P2, S, corrección) — redactada el 01-01-2027 (ADR-165)

**E220 · Analizador de CV con IA** (`220_epica-analizador-cv/`, registrada el 24-12-2026)
- [ ] E220-I01 · Decisiones, cuenta de API y uso de marcas (P0, S)
- [ ] E220-I02 · Rúbrica Harvard, instrucciones y esquema de respuesta (P0, M)
- [ ] E220-I03 · Endpoint `/api/analizar-cv` con defensas (P0, M)
- [ ] E220-I04 · Privacidad, consentimiento y aviso de IA (P0, S)
- [ ] E220-I05 · Página del analizador y vista de resultados (P1, L)
- [ ] E220-I06 · Pruebas de abuso, verificación y salida a producción (P0, M)

**E230 · Servicios** (`230_epica-servicios/`, registrada el 24-12-2026)
- [x] E230-I01 · Decisiones, catálogo y textos de los servicios (P0, S) — terminada el 24-12-2026 (ADR-136, AT-182)
- [x] E230-I02 · Plantilla de página de servicio y Desarrollo de Software (P1, M) — terminada el 24-12-2026 (ADR-137, AT-183)
- [x] E230-I03 · Página Asesoría de IA (P1, S) — terminada el 24-12-2026 (ADR-151; cierra AT-182)
- [x] E230-I04 · Página Capacitación (P1, S) — terminada el 24-12-2026 (ADR-152)
- [x] E230-I05 · Grupo «Servicios» en la barra de navegación (P1, S) — terminada el 24-12-2026 (ADR-138)
- [x] E230-I06 · Verificación, PageSpeed y salida a producción (P0, S) — terminada el 24-12-2026

**E240 · Agenda propia con Google Calendar y Meet** (`240_epica-agenda/`, registrada el 24-12-2026)
- [x] E240-I01 · Prueba técnica con Google, reglas y cuenta (P0, S) — terminada el 24-12-2026 (ADR-139)
- [x] E240-I02 · Módulo de reglas y endpoint de disponibilidad (P0, M) — terminada el 25-12-2026 (ADR-140, AT-187)
- [x] E240-I03 · Endpoint de reserva con defensas y evento con Meet (P0, M) — terminada el 25-12-2026 (ADR-140, ADR-153, AT-188 a AT-191)
- [x] E240-I04 · Privacidad y consentimiento de la agenda (P0, S) — terminada el 25-12-2026 (ADR-141)
- [x] E240-I05 · Interfaz de la agenda en las tres páginas de servicio (P1, L) — terminada el 25-12-2026 (ADR-142; excepción de CLS al rechazar; AT-192 resuelto)
- [x] E240-I06 · Pruebas de abuso, verificación y salida a producción (P0, M) — terminada el 26-12-2026 (publicada; ADR-154; AT-193 resuelto y AT-194 abierto)
- [x] E240-I07 · Contacto con la agenda propia y retiro de Calendly, opcional (P1, M) — terminada el 27-12-2026 (ADR-143; publicada en `cbf5478`; lector de pantalla, Safari y Firefox sin probar)

## Organización de carpetas
`AGENTS.md` y `DESIGN.md` viven en la **raíz del proyecto**, fuera de `_planificacion/`.

```
<raíz del proyecto>/
├── AGENTS.md            ← instrucciones para agentes (obligatorio)
├── DESIGN.md            ← única fuente de verdad del diseño
├── README.md            ← documentación del proyecto (versión 1 en E10-I08; final en E190-I03)
└── _planificacion/
    ├── README.md        ← este archivo
    ├── 00_producto/
    │   ├── registro-log.md      ← fuente única de verdad de lo que falta
    │   ├── auditoria-tecnica.md ← hallazgos AT-### (solo agregar)
    │   ├── decisiones.md        ← ADR y propuestas pendientes
    │   └── vision-producto.md
│   ├── 10_epica-fundaciones/
│   ├── 20_epica-sistema-diseno/
│   ├── 30_epica-layout-global/
│   ├── 40_epica-inicio/
│   ├── 50_epica-educacion/
│   ├── 60_epica-experiencia/
│   ├── 70_epica-desarrollador/
│   ├── 80_epica-docente/
│   ├── 90_epica-instructor/
│   ├── 100_epica-talento-digital/
│   ├── 110_epica-eventos/
│   ├── 120_epica-foro/
│   ├── 130_epica-recursos/
│   ├── 140_epica-contacto/
│   ├── 150_epica-agradecimiento/
│   ├── 155_epica-privacidad/
│   ├── 160_epica-404/
│   ├── 170_epica-calidad-transversal/
│   ├── 180_epica-migracion-urls/
│   ├── 190_epica-cutover/
│   ├── 200_epica-ajustes-visuales/
│   ├── 210_epica-mejora-continua/  ← épica permanente (ADR-128)
│   ├── 220_epica-analizador-cv/
│   ├── 230_epica-servicios/
│   ├── 240_epica-agenda/
    └── 99_bitacora/     ← AAAA-MM-DD_E10-I01.md
```

Cada carpeta de épica contiene `epica.md` y un archivo por iteración (`E10-I01-<slug>.md`). Los IDs son estables y nunca se renumeran.

## Forma de trabajo
1. **Revisión de los archivos markdown antes de comenzar cada iteración:** `AGENTS.md`, `DESIGN.md`, este README, `decisiones.md`, `registro-log.md`, el `epica.md` correspondiente y el archivo de la iteración.
2. **El agente de IA (Claude Code y/o Antigravity) implementa la iteración mediante código**, solo dentro del alcance de la iteración.
3. **Actualización de los markdown** para dejar registrado el avance (estado de la iteración, este README, `registro-log.md`, auditoría y decisiones si corresponde).
4. **Sugerencia de mensaje de commit** (máximo 200 caracteres) para que Felipe Cuevas haga el commit.
5. **El agente escribe una bitácora** en `99_bitacora/AAAA-MM-DD_<ID>.md` usando la plantilla, para cerrar el trabajo.

### Mini prompt de arranque de iteración
```
Lee AGENTS.md y ejecuta la iteración E10-I01.
```
Para las siguientes, cambia el ID por el de la iteración actual indicada arriba.

### Antes del primer prompt (lo hace Felipe)
1. Crear la rama desde `main` con el nombre acordado, o autorizar explícitamente al agente para crearla.
2. Copiar el contenido del paquete de planificación en la raíz de la rama (`AGENTS.md`, `DESIGN.md` y `_planificacion/`), reemplazando los `AGENTS.md` y `DESIGN.md` antiguos.
3. Confirmar que no existe `CLAUDE.md` ni `GEMINI.md` en el proyecto ni en carpetas superiores.

## Definition of Done global (toda iteración la hereda)
- `pnpm build` y `astro check` (`pnpm check`) sin errores. Excepción: E10-I01 no tiene proyecto aún, y `pnpm check` existe desde E10-I04.
- HTML semántico.
- Accesibilidad revisada (teclado, foco, contraste, landmarks, textos alternativos).
- Paridad `es-CL` / `en-US`: ninguna página queda en un solo idioma.
- Core Web Vitals sin empeorar respecto de los umbrales de ADR-015.
- Sin dependencias nuevas sin ADR.
- Trabajo realizado solo en la rama de migración.
- Mensaje de commit sugerido de 200 caracteres o menos.
- Bitácora escrita.
- Documentos actualizados.
