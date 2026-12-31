# E210-I18 · Cierre de pendientes
- **Estado:** [x] Terminada (31-12-2026; sin commit ni merge, que hace Felipe)
- **Épica:** E210 · Mejora continua · **Tipo:** Corrección · **Prioridad:** P2 · **Tamaño:** XS (comentarios, una línea de configuración de ESLint, verificaciones de solo lectura y documentos)
- **Depende de:** E210-I17 · **Hallazgos que cierra:** AT-131 y AT-105, si las comprobaciones lo permiten; BL-05 y BL-08 · **ADR relacionados:** ADR-026, ADR-033, ADR-037, ADR-101, ADR-109
- **Redactada:** 31-12-2026, sobre `main` en `13049e2`, a partir del encargo de Felipe.

> Estados posibles: [ ] Pendiente · [~] En curso · [x] Terminada · [!] Bloqueada

## Objetivo
Cerrar con su fuente los pendientes que ya tienen respuesta, corregir los comentarios del código con datos viejos, comprobar en producción lo que quedó sin mirar y dejar escrito lo que sigue en manos de Felipe.

## Datos de Felipe (31-12-2026)
| Ítem | Dato | Fuente |
|---|---|---|
| AT-131 | `sitemap-index.xml` enviado y leído el 29-12-2026, «Correcto», 34 páginas | Verificado (captura de Felipe) |
| Pages de reversa | Proyecto `felipe-cuevas-cv` retirado | Dicho por Felipe |
| Turnstile | `felipe-cuevas-cv.pages.dev` quitado del widget «Formulario de contacto - felipecuevas.dev»; queda solo `felipecuevas.dev` | Verificado (captura de Felipe) |
| BL-08 y AT-105 | La política la validó un especialista, colega de Felipe, que la aprobó sin pedir cambios | Dicho por Felipe |
| BL-05 | La comunidad es Comunidad Pulso Devs (comunidadpulso.dev), no «fecudev» | Dicho por Felipe |
| Ramas viejas | Felipe las borró; GitHub aún las listaba | Dicho por Felipe |

## Alcance
1. **Rama** `e210-i18-cierre-pendientes` desde `main` (autorizada), con árbol limpio y `13049e2` incluido.
2. **Comentarios del código**, sin cambiar otra cosa: los años de la línea de tiempo (`ExperienceTimeline.astro`, `content.config.ts`) y la cifra de alumnos (`content.config.ts`, `MentoringBand.astro`, `lecturer-data.ts`, `StatsBand.astro`), confirmadas contra los datos.
3. **ESLint** ignora `.playwright-mcp/` (`eslint.config.js`).
4. **Comprobaciones de solo lectura:** cabeceras HTTP de producción frente a `public/_headers` (BL-10, AT-168 y AT-169); documentación oficial de Workers Builds sobre Node 26 (BL-02); `git fetch --prune` y ramas remotas; «fecudev» en `src`, `public` y los documentos vivos, sin cambiarlo.
5. **Revisión en producción con Playwright (ADR-109):** hover de las entradas internas del artículo, movimiento reducido en la tarjeta de Alun de Instructor, Instructor a 768 px en es-CL, y teclado y foco de Inicio.
6. **Cierre documental:** cada ítem con su fuente.

## Fuera de alcance
- Borrar ramas o marcar resuelto el pendiente de ramas (ADR-026).
- Editar `DESIGN.md`, `AGENTS.md`, `.claude/`, `public/_headers` y `public/_redirects`.
- Hallazgos y dependencias nuevas.
- Cambiar «fecudev» donde aparezca.

## Tareas
- [x] Rama desde `main` y alta en `epica.md`, `README.md` y `registro-log.md`.
- [x] Comentarios del código y ESLint.
- [x] Comprobaciones de solo lectura.
- [x] Revisión en producción con Playwright.
- [x] Cierre documental.
- [x] Verificación con los comandos de abajo.

## Criterios de aceptación (verificables)
- [x] `git diff` de `src/` muestra solo líneas de comentario.
- [x] `pnpm lint` pasa, también con un archivo de prueba en `.playwright-mcp/`, que se borra después.
- [x] Cada ítem queda anotado con su fuente («verificado» o «dicho por Felipe»).
- [x] `pnpm build`, `pnpm check`, `pnpm lint`, `pnpm format:check`, `pnpm test`, `pnpm verify`, `pnpm check:i18n`, `pnpm verify:seo` (2.427) y `pnpm check:redirects` sin errores, en Node 24.
- [x] Sin dependencias, AT ni ADR nuevos. Sin commit, push ni merge.

## Verificación
- Comandos de arriba.

## Resultado (31-12-2026)
La tabla con cada ítem y su fuente está en `00_producto/registro-log.md` («E210-I18 terminada»), y el detalle, en `99_bitacora/2026-12-31_E210-I18.md`.

## Cierre obligatorio
- [x] Actualizar estado en este archivo, en `epica.md`, en `_planificacion/README.md` y en `00_producto/registro-log.md`
- [x] Registrar los cierres en `auditoria-tecnica.md`
- [x] Escribir la bitácora en `99_bitacora/`
- [x] Sugerir mensaje de commit (máx. 200 caracteres)
