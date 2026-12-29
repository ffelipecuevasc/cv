# E210-I12 · Artículo «Tu primer examen con Pearson VUE» y plantilla de artículo sin descarga
- **Estado:** [x] Terminada (29-12-2026; rama `e210-i12-articulo-pearson-vue`, creada desde `main` en `ed8219b`; publicada en `main`, `5d5aea8`; producción comprobada y PageSpeed sin regresión)
- **Épica:** E210 · Mejora continua · **Tipo:** Contenido + diseño · **Prioridad:** P1 · **Tamaño:** M (artículo bilingüe nuevo, plantilla de artículo generalizada, 2 componentes y controles de `verify:seo`)
- **Depende de:** E210-I11 · **Hallazgos que cierra:** — (avanza BL-09, artículos en la bóveda) · **ADR relacionados:** ADR-017, ADR-113, ADR-122, ADR-129, ADR-130, ADR-132, ADR-158 y ADR-159 (nueva)
- **Redactada:** 29-12-2026, sobre `main` en `f1aea0b` (E210-I11 cerrada), con el esquema, el diseño y el texto aprobados por Felipe en el canal el 29-12-2026. Primer artículo de la cola de `epica.md` (tema T6 del mapa de palabras clave).

> Estados posibles: [ ] Pendiente · [~] En curso · [x] Terminada · [!] Bloqueada

## Objetivo
Publicar en Recursos › Inteligencia Artificial el artículo «Tu primer examen con Pearson VUE» / «Your first Pearson VUE exam»: cómo es rendir una certificación Claude (Claude Certified Developer) con Pearson VUE para quien nunca ha rendido un examen supervisado: registro, equipo, check-in, reglas y resultado, con la experiencia de Felipe. Sin nada del contenido de los exámenes. Para eso, la plantilla de artículo deja de exigir descarga y terminal.

## Decisiones de Felipe (29-12-2026)
- **Enfoque:** la experiencia del proceso en Pearson VUE, no el temario. Se preparó con el material oficial de Anthropic (una ruta de aprendizaje por certificación).
- **Esquema de 9 secciones:** lo que muchos creen; las certificaciones Claude en breve; registro paso a paso; tu equipo y tu espacio; el día del examen; resultado, insignia y vigencia; lo que me hubiera gustado saber; preguntas frecuentes; enlaces oficiales.
- **Diseño «Pase de examen»** (elegido entre 3 opciones con vista previa compilada): pase ilustrativo en la cabecera, banda «antes, durante y después» y lista de verificación con sello. Ajustes pedidos: la banda usa curvas de nivel (no la retícula), con una composición propia, y respira más respecto del documento.
- **Texto aprobado** en es-CL y en-US, con sus dos experiencias (Foundations: documento de identidad; Professional: conexión). Se omitió la nacionalidad y el acento del supervisor y la comparación Brasil/Chile quedó como experiencia propia, no como afirmación general.

## Alcance
1. **Plantilla de artículo sin descarga (ADR-159):** en `articles.json`, `actions` y `source` pasan a ser opcionales y van juntos; la cabecera lleva `terminal` o `ticket`, exactamente uno. Sin `source`, la cabecera no tiene botones y el `TechArticle` no lleva `about` (`SoftwareSourceCode`). especs no cambia.
2. **Pase de examen ilustrativo** (`ArticleTicket.astro`, DESIGN.md 7.19): figura de la cabecera con rótulo, nombre, 4 datos y talón decorativo separado por una perforación con muescas; su pie lo declara ilustración. No anima.
3. **Banda de fases** (`ArticlePhases.astro`, 11.11): opcional (`phases` en `articles.json`), entre la cabecera y el documento. Fondo `band` con curvas de nivel en **abanico** (`fan`, 4.5): 13 arcos elípticos ondulados desde las esquinas superior izquierda e inferior derecha, la 5.ª y la 10.ª en dorado; la máscara (en el componente, AT-165) los deja ver solo en el relleno y en los márgenes del contenedor. Relleno de banda 56 / 64 px; con banda, el documento abre con el relleno de sección, 80 / 96 px (DESIGN.md 6). Aparición al hacer scroll en cada columna.
4. **Bloque `checklist`** del cuerpo: casillas nativas con su etiqueta, visto que se traza y sello «Listo para el check-in» cuando todas están marcadas, solo con CSS (`:has`). No guarda estado. Sin animación con `prefers-reduced-motion`.
5. **Contenido:** artículo `claude-pearson-vue` (rutas `/es/recursos/articulos/claude-pearson-vue/` y `/en/resources/articles/claude-pearson-vue/`) y su tarjeta, recurso 35, en Inteligencia Artificial.
6. **`verify:seo`:** temática Inteligencia Artificial con 34 y 35; sitemap de 34 URL; 32 páginas indexables que no son Inicio; y el bloque del artículo nuevo (título, descripción de 70 a 155 caracteres, canonical, hreflang, un `<h1>`, cabecera sin descarga ni terminal, pase con 4 datos y pie, banda con 3 columnas, abanico decorativo y enlaces a secciones existentes, 9 secciones en orden, documento tras la banda, lista con una etiqueta por casilla y sello con `aria-live`, `TechArticle` sin `about`, misma estructura de encabezados en es y en).

## Fuera de alcance
- Imagen Open Graph propia del artículo (usa la de Inicio, como especs).
- Precios de los exámenes: cambian y dependen del nivel de partner de la empresa.
- La tarea en cola «Diseño de la plantilla de artículo»: parte de esta plantilla generalizada, no se hace aquí.
- Guardar el estado de la lista de verificación.

## Tareas
- [x] **Rama** `e210-i12-articulo-pearson-vue` desde `main`, con autorización de Felipe (29-12-2026, sobre `ed8219b`).
- [x] **Código y contenido:** aplicar `E210-I12-insumos/E210-I12-propuesta-sobre-f1aea0b.patch` (`git apply`). Trae `src/content.config.ts`, los componentes de artículo, `ArticleTicket.astro`, `ArticlePhases.astro`, la forma `fan` de `ContourLines`, `ArticleJsonLd`, `articles.json`, `items.json` y `scripts/verify-seo.mjs`. El parche se borra de `E210-I12-insumos/` una vez aplicado. Hecho el 29-12-2026; además se corrigió el sello, que se leía antes de marcar las casillas.
- [x] **Revisión del texto en inglés** con Felipe (ADR-017). Felipe aprobó el inglés el 29-12-2026.
- [x] **Revisión visual** en local de `/es/recursos/articulos/claude-pearson-vue/` y `/en/resources/articles/claude-pearson-vue/`, claro y oscuro, a 360, 768, 1.024, 1.366 y 1.920 px: pase sin desbordes (talón y muescas), banda con las curvas solo en el relleno y los márgenes, lista y sello, y especs sin cambios visibles. Hecha el 29-12-2026 (bitácora).
- [x] **Contraste de las curvas:** medir en el peor píxel (4.5) donde el abanico queda más cerca del texto de la banda, en claro y oscuro; ninguna curva debe cruzar texto, íconos ni enlaces de 360 a 1.920 px. Enlace 4,62:1 en claro y 6,65:1 en oscuro; curvas a 31,5 px o más del texto en 46 anchos.
- [x] **Controles nuevos de `verify:seo`:** cada uno debe fallar ante su caso roto en una copia del build. 69 roturas, 69 detectadas.
- [x] **Teclado:** las casillas se marcan con Espacio y el foco se ve en la caja.
- [x] **Verificación** con los comandos de abajo y PageSpeed del artículo nuevo en producción (línea base propia). Hecho el 29-12-2026: 100 en las cuatro categorías en las 4 mediciones.

## Archivos previstos
- `src/content.config.ts`, `src/content/resources/articles.json`, `src/content/resources/items.json`.
- `src/components/resources/ArticleDocument.astro`, `ArticleHeader.astro`, `ArticlePage.astro`, `ArticleTerminal.astro`, `resources-data.ts`, y nuevos `ArticleTicket.astro` y `ArticlePhases.astro`.
- `src/components/ui/ContourLines.astro`, `src/components/seo/ArticleJsonLd.astro`, `scripts/verify-seo.mjs`.
- No cambian `AGENTS.md`, `.claude/`, `public/_headers`, `public/_redirects` ni `wrangler.jsonc`. En `DESIGN.md`, Felipe aplica los bloques del `LEEME.md` de la entrega (4.5, 7.1, 7.19, 8 y 11.11); el agente no lo edita.

## Criterios de aceptación (verificables)
- [x] Las dos páginas nuevas existen, son indexables y están en el sitemap (34 URL). Evidencia: `verify:seo`. Cumplido (2.399 de 2.399).
- [x] El artículo de especs se ve y valida igual que antes. Evidencia: sus controles de `verify:seo` sin cambios. Cumplido; `<main>` idéntico al de producción.
- [x] Ninguna afirmación del artículo sale de algo distinto de las páginas oficiales de Anthropic y Pearson VUE (leídas el 29-12-2026) o de lo que contó Felipe; nada del contenido de los exámenes. Evidencia: revisión de Felipe. Cumplido: revisión de hechos del 29-12-2026 (abajo) y experiencia de Felipe.
- [x] Las curvas en abanico no cruzan texto en ningún ancho, y el texto de la banda cumple 4,5:1 en el peor píxel. Evidencia: medición anotada en la bitácora. Cumplido (bitácora 2026-12-29).
- [x] `pnpm build`, `pnpm check`, `pnpm lint`, `pnpm format:check`, `pnpm verify`, `pnpm check:i18n`, `pnpm verify:seo`, `pnpm check:redirects` y `pnpm test` sin errores. Cumplido el 29-12-2026 con Node 24.16.0.
- [x] Cumple la Definition of Done global. Cumplida el 29-12-2026: Core Web Vitals medidos en producción (LCP 1,05 s en móvil y 0,28 s en escritorio, CLS 0, TBT 0 ms).

## Verificación
- Prueba previa del agente del canal sobre `f1aea0b` con el parche aplicado (29-12-2026, Node 22 con `--config.engine-strict=false`): `build`, `check`, `lint`, `format:check`, `verify` (331 de 331), `check:i18n`, `check:redirects`, `test` (86) y `verify:seo` 2.399 de 2.399, sin errores. No se probó que cada control nuevo falle ante su caso roto, ni hubo revisión visual del build final con navegador (la vista previa compilada de la opción elegida la revisó Felipe).

## Riesgos y notas
- **Datos que cambian:** plazos para reprogramar (Pearson dice hasta 1 hora antes en línea; las preguntas frecuentes de Partner Academy, 24 horas). El artículo recomienda más de 24 horas y revisar el correo de confirmación. Felipe decidió mantener las 24 horas (29-12-2026). Si las páginas oficiales cambian, actualizar el texto y `dateModified`.
- **Fecha de publicación:** `datePublished` y `dateModified` van en `2026-12-29` (decisión de Felipe).
- **Identificador:** `claude-pearson-vue`, neutro para las dos rutas (el de especs también lo es).
- **Numeración:** registra ADR-159 (texto en el `LEEME.md` de la entrega) y no registra AT (siguiente libre: AT-195; AT-180 y AT-181 reservados para E220).

## Ajustes finales (29-12-2026)
- **Sello de la lista (corrección del agente):** se leía con lector de pantalla antes de marcar las casillas; ahora su texto queda oculto hasta marcarlas y la región `aria-live` sigue siempre presente.
- **Documento de identidad:** «Otras credenciales» / «the other credentials option» parecía la etiqueta oficial de Pearson y la página de OnVUE no la tiene. Quedó «la opción para otros tipos de documento» / «the option for other kinds of ID», en los 3 lugares de cada idioma.
- **Licencia plástica:** «La lección» de Foundations suma que Pearson la lista como válida, que en el caso de Felipe el supervisor no la aceptó y que conviene llevar un segundo documento.
- **Fecha:** `datePublished` y `dateModified` pasan de `2026-12-30` a `2026-12-29`.
- **Red:** el punto de «Tu equipo y tu espacio» decía solo que TI puede tener que permitir dominios; OnVUE prohíbe VPN y redes corporativas, públicas o compartidas, y el texto ahora lo dice.
- **Oficina (29-12-2026, aprobado por Felipe):** por coherencia con la regla de red de OnVUE (sin VPN ni redes corporativas, públicas o compartidas), la lección de Professional en es recomienda «una buena conexión de hogar» (sin «u oficina»; el inglés no la mencionaba) y el paso 4 del registro dice «desde tu casa u otro lugar privado» / «from home or another private place».
- **Reprogramación (decisión de Felipe):** se mantiene «con más de 24 horas de anticipación». Pearson VUE da hasta 1 hora antes en línea y 48 horas antes en un centro; las preguntas frecuentes de Partner Academy, 24 horas.
- **Texto en inglés (ADR-017):** Felipe aprobó el inglés el 29-12-2026, con los ajustes de este turno.

## Revisión de hechos (29-12-2026)
Hecha por Claude en el canal de planificación contra las páginas oficiales (Pearson VUE de Anthropic, requisitos de OnVUE y preguntas frecuentes de Partner Academy):
- Puntaje mínimo de 720 en escala de 100 a 1.000.
- Vigencia de 12 meses y renovación gratuita sin supervisión; si vence, hay que repetir el examen.
- Pago con tarjeta; el correo personal no sirve; no hay usuario ni clave de Pearson aparte.
- 6 Mbps de bajada y 2 de subida; Windows 10 o macOS 14.
- 120 minutos de examen y unos 135 en total.
- Reintentos a los 14, 30 y 90 días, con 4 intentos por cada 12 meses.
- Check-in 30 minutos antes, con fotos y recorrido de 360°.
- La licencia de conducir plástica figura como documento aceptado.

**No verificado:** lector de pantalla real, Safari, Firefox y teléfono real.

## Cierre obligatorio
- [x] Actualizar estado en este archivo, en `epica.md`, en `_planificacion/README.md` y en `00_producto/registro-log.md`
- [x] Registrar decisiones nuevas en `decisiones.md` (ADR-159) y hallazgos nuevos en `auditoria-tecnica.md` ADR-159 registrada; sin hallazgos nuevos.
- [x] Escribir la bitácora en `99_bitacora/`
- [x] Sugerir mensaje de commit (máx. 200 caracteres)
