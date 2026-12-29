# E210-I13 · Artículo de Pearson VUE para leer de un vistazo
- **Estado:** [x] Terminada
- **Épica:** E210 · Mejora continua · **Tipo:** Diseño + contenido · **Prioridad:** P1 · **Tamaño:** S (3 bloques nuevos del cuerpo, contenido de un artículo reorganizado y 4 controles de `verify:seo`)
- **Depende de:** E210-I12 · **Hallazgos que cierra:** — (los 2 detalles de la revisión de E210-I12 en producción) · **ADR relacionados:** ADR-129, ADR-130, ADR-159 y ADR-160 (nueva)
- **Redactada:** 29-12-2026, sobre `main` en `e5b3a9c`, con el diseño aprobado por Felipe en el canal sobre una vista previa compilada.

> Estados posibles: [ ] Pendiente · [~] En curso · [x] Terminada · [!] Bloqueada

## Objetivo
Que el cuerpo del artículo «Tu primer examen con Pearson VUE» se pueda leer de un vistazo, pensando en un dev junior al que le cuestan los textos largos: lo importante va en avisos, cifras y reglas, sin quitar texto. De paso, corregir los 2 detalles que dejó la revisión de E210-I12.

## Decisiones de Felipe (29-12-2026)
- **Todo el texto se queda;** solo cambia cómo se presenta. Diseño aprobado sobre la vista previa compilada, revisada con la skill impeccable (detector sin hallazgos).
- **Frase nueva aprobada** en el aviso del nombre: «Si el nombre de tu perfil no coincide con el de tu documento de identidad, Pearson no te deja rendir y pierdes lo que pagaste.» (fuente: página de Pearson VUE para Anthropic, leída el 29-12-2026). Los títulos cortos de los avisos son del agente del canal y van en la misma aprobación.
- **Detalle 1:** se quita «Si la prueba del sistema marca dominios bloqueados, TI debe permitir los de Pearson y OnVUE.» (y su versión en inglés), que contradecía la regla de no usar redes corporativas.
- **Detalle 2:** en oscuro, el talón del pase deja de verse verde oliva.

## Alcance
1. **Esquema (`content.config.ts`):** 3 bloques nuevos del cuerpo.
   - `callout`: `tone` (`alert`, `tip`, `key`, `lesson`), `label`, `title` y `text` (uno o más párrafos con `RichText`).
   - `figures`: de 2 a 4 pares `value` / `label`.
   - `rules`: `do` y `dont`, cada uno con `title` e `items`.
2. **`ArticleDocument.astro`:** render y estilos de los 3 bloques (DESIGN.md 11.11). El aviso es un `div` con `role="note"`, ícono decorativo (`alert`, `info`, `verified` o `flag`), rótulo, título y texto. Las cifras son un `dl` (el número va visualmente arriba con `column-reverse`, el orden del DOM queda `dt` → `dd`). Las reglas son dos paneles con lista e íconos `check` y `close`. Sin animación nueva: las secciones ya aparecen con el scroll (ADR-129).
3. **`ArticleTicket.astro`:** en oscuro, el talón usa un degradado de `orient-800` a `surface` en lugar del dorado al 18 %.
4. **Contenido de `claude-pearson-vue` (es y en):** 9 avisos (1 clave, 4 de atención, 2 consejos y 2 lecciones), 4 cifras (720 de 1.000, 12 meses, 14 · 30 · 90 días y 4 intentos, todas de las preguntas frecuentes de Partner Academy que el artículo ya cita) y 1 grupo de reglas, que reemplaza el párrafo largo de «Durante el examen» con los mismos datos. El resto del texto no cambia.
5. **`verify:seo`:** 4 controles nuevos en el bloque del artículo: 9 avisos con `role="note"` y los 4 tonos, 4 pares `dt` / `dd` en las cifras, reglas con sus 2 columnas, y sin la frase de TI y dominios.

## Fuera de alcance
- Usar los bloques nuevos en el artículo de especs.
- La tarea en cola «Diseño de la plantilla de artículo»: puede partir de estos bloques.

## Tareas
- [x] **Rama** `e210-i13-articulo-pearson-vue-lectura-visual` desde `main`, con autorización de Felipe.
- [x] **Código y contenido:** aplicar `E210-I13-insumos/E210-I13-propuesta-sobre-e5b3a9c.patch` (`git apply`). Trae `src/content.config.ts`, `ArticleDocument.astro`, `ArticleTicket.astro`, `articles.json` y `scripts/verify-seo.mjs`. El parche se borra de `E210-I13-insumos/` una vez aplicado.
- [x] **`dateModified`** del artículo a la fecha de ejecución (el texto cambió en 2 frases).
- [x] **Revisión del inglés** de los textos nuevos con Felipe (ADR-017): títulos y rótulos de avisos, cifras y reglas.
- [x] **Revisión visual** en local de `/es/recursos/articulos/claude-pearson-vue/` y `/en/resources/articles/claude-pearson-vue/`, claro y oscuro, a 360, 768, 1.024, 1.366 y 1.920 px: avisos sin desbordes, cifras en 2 columnas bajo 1.024 px y en 4 desde ahí, reglas en 2 columnas desde 768 px, talón del pase en oscuro, y especs sin cambios visibles.
- [x] **Contraste:** medir en claro y oscuro el rótulo de cada tono sobre su fondo (4,5:1) y los íconos sobre el suyo (3:1), y anotar el peor caso en la bitácora.
- [x] **ADR-160** en `decisiones.md` (texto en el `LEEME.md` de la entrega).
- [x] **Verificación** con los comandos de abajo y PageSpeed del artículo en producción contra su línea base de E210-I12 (100 en las 4 mediciones).

## Archivos previstos
- `src/content.config.ts`, `src/content/resources/articles.json`, `src/components/resources/ArticleDocument.astro`, `src/components/resources/ArticleTicket.astro`, `scripts/verify-seo.mjs`.
- No cambian `AGENTS.md`, `.claude/`, `public/_headers`, `public/_redirects` ni `wrangler.jsonc`. En `DESIGN.md`, Felipe aplica los bloques del `LEEME.md` de la entrega; el agente no lo edita.

## Criterios de aceptación (verificables)
- [x] Todo el texto del artículo publicado en E210-I12 sigue presente, salvo la frase de TI y dominios. Evidencia: comparación del texto plano antes y después, anotada en la bitácora.
- [x] Los 9 avisos, las 4 cifras y las reglas se ven y se leen igual en es y en. Evidencia: `verify:seo`.
- [x] El talón del pase en oscuro no se ve verde. Evidencia: captura en la bitácora.
- [x] `pnpm build`, `pnpm check`, `pnpm lint`, `pnpm format:check`, `pnpm verify`, `pnpm check:i18n`, `pnpm verify:seo`, `pnpm check:redirects` y `pnpm test` sin errores.
- [x] Cumple la Definition of Done global.

## Verificación
- Prueba previa del agente del canal sobre `e5b3a9c` con el parche aplicado (29-12-2026, Node 22 con `--config.engine-strict=false`): `build`, `check`, `lint`, `format:check`, `verify`, `check:i18n`, `check:redirects` (331), `test` y `verify:seo` 2.407 de 2.407, sin errores. Cada control nuevo falla ante su caso roto en una copia del build (probado). Detector de impeccable sin hallazgos en `ArticleDocument.astro` y `ArticleTicket.astro`. No hubo revisión del build final con navegador: Felipe revisó la vista previa compilada.

## Cierre (29-12-2026)
Publicada en `main`, `73fcd8b`, y comprobada en producción (`99_bitacora/2026-12-29_E210-I13.md`).
- **Inglés aprobado por Felipe el 29-12-2026**, con un cambio: la etiqueta de la cifra de 12 meses es «how long the certification lasts».
- **«14 · 30 · 90»** se queda como está (2 líneas en escritorio); no se cambian tamaños de cifras.
- **Contraste:** el aviso «consejo» pasó de 4,29:1 a 5,90:1 en claro (`kicker`, DESIGN.md 11.11).
- **PageSpeed:** 100 en las 4 categorías y las 4 mediciones; CLS 0 y TBT 0 ms. LCP igual a la línea base salvo en escritorio en inglés (0,31 frente a 0,28 s).
- **`BreadcrumbList`:** el artículo no lo trae, por diseño (no muestra migas).
- **Sin probar:** lector de pantalla, Safari, Firefox y teléfono real.

## Riesgos y notas
- **Cifras que cambian:** si Anthropic cambia el puntaje, la vigencia o los intentos, hay que actualizar el bloque `figures` y el texto de «Resultado» a la vez.
