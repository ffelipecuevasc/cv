# E210-I14 · Ajustes del artículo de Pearson VUE: aviso de atención en oscuro y cifras clave
- **Estado:** [x] Terminada (29-12-2026; `main` en `e339ee8`)
- **Épica:** E210 · Mejora continua · **Tipo:** Diseño · **Prioridad:** P1 · **Tamaño:** XS (solo CSS de un componente)
- **Depende de:** E210-I13 · **Hallazgos que cierra:** — (los 2 detalles de la revisión de E210-I13 en producción) · **ADR relacionados:** ADR-159 y ADR-160 (sin ADR nuevo: no cambia ninguna decisión, solo dos valores de diseño)
- **Redactada:** 29-12-2026, sobre `main` en `ae02cba` (E210-I13 cerrada), a pedido de Felipe en el canal.

> Estados posibles: [ ] Pendiente · [~] En curso · [x] Terminada · [!] Bloqueada

## Objetivo
Corregir los 2 detalles que dejó la revisión de E210-I13 en producción (navegador a 1.440 y 500 px, claro y oscuro, 29-12-2026).

## Hallazgos
1. **Aviso de atención en oscuro:** el fondo, dorado al 9 % sobre `surface` (`orient-900`), se ve verde oliva, el mismo problema que tenía el talón del pase antes de E210-I13.
2. **Cifras clave en escritorio ancho:** desde 1.024 px van en 4 columnas angostas; a 1.440 px «12 meses» se parte en dos líneas y «14 · 30 · 90» deja el punto al final de la primera línea.

## Alcance (solo `ArticleDocument.astro`)
1. **Aviso de atención en oscuro:** fondo `surface` y el dorado en el contorno (`gold` al 55 %), la caja del ícono y el rótulo. En claro no cambia.
2. **Cifras clave:** siempre en 2 columnas (se quitan las 4 columnas desde 1.024 px y los tamaños fijos por ancho). La cifra va en una sola línea (`white-space: nowrap`) y su tamaño sigue el ancho de su tarjeta con unidades de contenedor: `container-type: inline-size` en la tarjeta y `font-size: clamp(1,25rem, 17cqi, 2,4rem)`. La cifra más larga, «14 · 30 · 90», mide unos 5,6 em en Sora 600, así que cabe desde 360 px (unos 20 px de tamaño) hasta el máximo de 2,4 rem.

## Fuera de alcance
- Contenido del artículo: no cambia ningún texto.
- Los demás tonos de aviso, las reglas y el artículo de especs.

## Tareas
- [x] **Rama** `e210-i14-ajustes-avisos-cifras` desde `main`, con autorización de Felipe.
- [x] **Código:** aplicar `E210-I14-insumos/E210-I14-propuesta-sobre-ae02cba.patch` (`git apply`) y borrarlo de insumos.
- [x] **Revisión visual** en local de `/es/recursos/articulos/claude-pearson-vue/` y `/en/resources/articles/claude-pearson-vue/`, claro y oscuro, a 360, 768, 1.024, 1.366 y 1.920 px: cada cifra en una sola línea y sin desborde (con «12 months» en inglés), y los 4 avisos de atención en oscuro sin tinte verde.- [x] **Contraste:** en oscuro, el rótulo `gold` sobre `surface` (4,5:1) y el contorno al 55 % (3:1 contra `bg`, si aplica); anota el resultado. Rótulo 10,97:1 y contorno 4,63:1.
- [x] **Verificación** con los comandos de abajo y PageSpeed del artículo en producción contra la línea base de E210-I13 (100 en las 4 mediciones). PageSpeed 100 en las 4 categorías y las 4 mediciones.

## Archivos previstos
- `src/components/resources/ArticleDocument.astro`.
- No cambian `AGENTS.md`, `.claude/`, `public/_headers`, `public/_redirects` ni `wrangler.jsonc`. En `DESIGN.md`, Felipe aplica los 3 bloques del `LEEME.md` de la entrega; el agente no lo edita.

## Criterios de aceptación (verificables)
- [x] Ninguna cifra se parte en dos líneas ni desborda su tarjeta de 360 a 1.920 px, en es y en. Evidencia: capturas en la bitácora.
- [x] En oscuro, los avisos de atención tienen el mismo fondo que las demás tarjetas `surface`. Evidencia: captura en la bitácora.
- [x] `pnpm build`, `pnpm check`, `pnpm lint`, `pnpm format:check`, `pnpm verify`, `pnpm check:i18n`, `pnpm verify:seo` (2.407), `pnpm check:redirects` y `pnpm test` sin errores.
- [x] Cumple la Definition of Done global (sin cambios de marcado ni de controles; lector de pantalla sin probar, anotado como pendiente).

## Verificación
- Prueba previa del agente del canal sobre `ae02cba` con el parche aplicado (29-12-2026, Node 22 con `--config.engine-strict=false`): `build`, `check`, `lint`, `format:check`, `verify`, `check:i18n`, `check:redirects` (331), `test` y `verify:seo` 2.407 de 2.407, sin errores; detector de impeccable sin hallazgos. El ancho de las cifras se midió con las métricas de Sora; no hubo revisión con navegador del build local.

## Riesgos y notas
- **Unidades de contenedor (`cqi`):** las soportan todos los navegadores actuales (desde 2023). Un respaldo de tamaño fijo no sirve: el minificador de CSS lo elimina porque los navegadores objetivo del proyecto ya las soportan.
- **Numeración:** la entrega de idioma, CV en inglés y hora de Chile (ZIP `E210-I13_idioma-alcance-cv-ingles.zip`, sin aplicar) usaría ahora E210-I15 y ADR-161.
