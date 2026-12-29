# E210-I11 · Títulos y descripciones según el mapa de palabras clave: Capacitación, Asesoría de IA, Recursos, especs y Educación
- **Estado:** [x] Terminada el 29-12-2026 (rama `e210-i11-seo-titulos-mapa`, en `main` en `38e8f1f` por fast-forward el 29-12-2026; producción comprobada por contenido el mismo día)
- **Épica:** E210 · Mejora continua · **Tipo:** Mejora · **Prioridad:** P1 · **Tamaño:** S (textos de 7 archivos de contenido y controles de `verify:seo`)
- **Depende de:** E210-I10 · **Hallazgos que cierra:** — · **ADR relacionados:** ADR-017, ADR-130, ADR-132, ADR-136, ADR-152, ADR-155, ADR-157, ADR-158
- **Redactada:** 29-12-2026, sobre `main` en `33d9edb` (E210-I10 cerrada), a partir del mapa de temas y palabras clave en es-CL y en-US (`E210-I11-insumos/mapa-temas-palabras-clave.md`). Si el mapa y esta ficha difieren en un título, vale esta ficha: los títulos finales los eligió Felipe.

> Estados posibles: [ ] Pendiente · [~] En curso · [x] Terminada · [!] Bloqueada

## Objetivo
Que las páginas que responden a las búsquedas comerciales e informativas sobre Claude, Claude Code y agentes de IA las nombren en el título y la descripción: Capacitación, Asesoría de IA, Recursos y el artículo de especs. Educación nombra la credencial Claude Certified Developer en su descripción. No cambia ningún `<h1>`, ruta ni componente.

## Decisiones de Felipe (29-12-2026)
- **Alternativa:** metadatos ahora y artículos en cola, uno por iteración (alternativa 1 del mapa). Se descartaron solo artículos y una página nueva «Claude Code para equipos».
- **Títulos en español, elegidos por Felipe** entre tres opciones por pieza, con sus propias palabras: Capacitación «IA en Empresas y Cursos de Claude Code»; Asesoría «Asesoría en IA y Claude para empresas»; Recursos «Recursos para aprender a desarrollar con IA»; artículo «especs: Skill de Claude para planificar tu desarrollo»; encabezado del primer curso «Curso para empresas: Claude Code y agentes de IA».
- **Inglés:** lo redactó el agente y Felipe lo valida (ADR-017).

## Contexto (evidencia, build de `33d9edb`)
- Capacitación: título «Capacitación en desarrollo e IA | Felipe Cuevas»; el primer curso se llama «Curso para empresas: aplicaciones con Claude» aunque su temario es la API de Claude, Claude Code, agentes y Spec-Driven Development (`src/content/services/capacitacion.json`).
- Asesoría: en inglés, «AI Consulting for Companies» no nombra Claude.
- Recursos: título «Bóveda de recursos | Felipe Cuevas»; la descripción no nombra Claude Code, Skills ni AGENTS.md, que la bóveda tiene (plantilla de AGENTS.md, cursos de Claude Code, artículo de especs).
- Artículo de especs: el título no dice «Claude».
- Educación: la descripción dice «Anthropic», no «Claude Certified Developer».
- No hay volúmenes de búsqueda; la competencia se estimó con resultados leídos el 29-12-2026 (detalle en el mapa).

## Textos aprobados (se copian tal cual)

| Archivo | Campo | es-CL | en-US |
|---|---|---|---|
| `src/content/pages/services-training.json` | `title` | IA en Empresas y Cursos de Claude Code \| Felipe Cuevas (54) | AI for Companies and Claude Code Courses \| Felipe Cuevas (56) |
| `src/content/pages/services-training.json` | `description` | Cursos de Claude Code, agentes de IA y automatización con Claude para empresas, bootcamps para OTEC y mentoría, con un instructor REUF. A cotizar. (146) | Company courses on Claude Code, AI agents and Claude automation, bootcamps for training providers and mentoring by a REUF instructor. Quoted per project. (153) |
| `src/content/services/capacitacion.json` | `services[0].name` (servicio 10) | Curso para empresas: Claude Code y agentes de IA | Company course: Claude Code and AI agents |
| `src/content/pages/services-ai.json` | `title` | Asesoría en IA y Claude para empresas \| Felipe Cuevas (53) | AI and Claude Consulting for Companies \| Felipe Cuevas (54) |
| `src/content/pages/resources.json` | `title` | Recursos para aprender a desarrollar con IA \| Felipe Cuevas (59) | Resources for Learning to Build with AI \| Felipe Cuevas (55) |
| `src/content/pages/resources.json` | `description` | Guías, plantillas y una ruta para programar con agentes de IA: Claude Code, Skills, AGENTS.md y Spec-Driven Development, con tu progreso guardado. (146) | Guides, templates and a learning path for coding with AI agents: Claude Code, Skills, AGENTS.md and spec-driven development, with saved progress. (145) |
| `src/content/resources/articles.json` | `seoTitle` de especs | especs: Skill de Claude para planificar tu desarrollo \| Felipe Cuevas (69) | especs: a Claude Skill to plan your project \| Felipe Cuevas (59) |
| `src/content/resources/items.json` | título de la tarjeta de especs | especs: Skill de Claude para planificar tu desarrollo | especs: a Claude Skill to plan your project |
| `src/content/pages/education.json` | `description` | Ingeniería en Informática, cuatro diplomados y certificaciones de Anthropic (Claude Certified Developer), Oracle, AWS y Python Institute. (137) | Computer Engineering degree, four diplomas and certifications from Anthropic (Claude Certified Developer), Oracle, AWS and Python Institute. (140) |

## Alcance
1. Los textos de la tabla. `og:title`, `twitter:title`, `og:description` y `twitter:description` los toma `BaseLayout` de los mismos campos.
2. El nombre del servicio 10 cambia el `<h2>` de la tarjeta y el `name` del servicio en el JSON-LD de Capacitación (`ServicePage.astro` arma los dos desde `services[].name`); el índice de la cabecera de Capacitación también lo muestra.
3. La tarjeta de especs en Recursos pasa a seguir el título del artículo, sin la marca, por decisión de Felipe del 29-12-2026 (antes de esta iteración decía «especs: la SKILL que planifica tu proyecto web»). AT-175 (tarjeta distinta del `<h1>`) sigue abierto: esta iteración no lo cierra.
4. `verify:seo`: se actualizan los títulos esperados de Recursos y del artículo, y se suma el bloque «Títulos del mapa de palabras clave (E210-I11)»: título y `og:`/`twitter:` de las 8 páginas; descripción nueva, igual en `og:description` y de 155 caracteres o menos en Capacitación, Recursos y Educación; `<h2>` del curso y su nombre en el JSON-LD; tarjeta de especs en Recursos. Cada control nuevo debe fallar ante un caso roto.

## Fuera de alcance
- Los `<h1>` (fijados por `DESIGN.md`) y los textos visibles de cabeceras, salvo el `<h2>` del servicio 10.
- La etiqueta «Capacitación en desarrollo e IA» / «Software and AI training» de la lista de enlaces del artículo de especs: nombra la página y no se pidió cambiarla.
- Artículos nuevos: van uno por iteración, en el orden de la cola de `epica.md`.
- Página nueva «Claude Code para equipos» (alternativa descartada).

## Tareas
- [x] **Rama** `e210-i11-seo-titulos-mapa` desde `main`, con autorización de Felipe (29-12-2026, sobre `33d9edb`).
- [x] **Textos:** aplicar `E210-I11-insumos/E210-I11-propuesta-sobre-33d9edb.patch` (`git apply`), que trae los 7 archivos de contenido y `scripts/verify-seo.mjs`, o copiar los textos de la tabla a mano. El parche se borra de `E210-I11-insumos/` una vez aplicado; `mapa-temas-palabras-clave.md` se versiona (`epica.md` lo cita). Aplicado con `git apply` y borrado el 29-12-2026.
- [x] **Revisión visual** en local de la cabecera y la tarjeta del servicio 10 en Capacitación (es y en; 360 y 1.366 px) y de la tarjeta de especs en Recursos: el texto nuevo no debe partir mal ni desbordar.
- [x] **Verificación** con los comandos de abajo.

## Archivos previstos
- `src/content/pages/services-training.json`, `services-ai.json`, `resources.json`, `education.json`.
- `src/content/services/capacitacion.json`, `src/content/resources/articles.json`, `src/content/resources/items.json`.
- `scripts/verify-seo.mjs`.
- No cambian `AGENTS.md`, `.claude/`, `public/_headers`, `public/_redirects` ni `wrangler.jsonc`. En `DESIGN.md` 11.11, Felipe aplica el bloque de la bitácora (ADR-158); el agente no lo edita.

## Criterios de aceptación (verificables)
- [x] Las 8 páginas sirven los títulos de la tabla, iguales en `og:title` y `twitter:title`. Evidencia: `verify:seo`.
- [x] Capacitación, Recursos y Educación sirven las descripciones de la tabla, de 155 caracteres o menos. Evidencia: `verify:seo`.
- [x] El `<h2>` del primer curso de Capacitación y su `name` en el JSON-LD coinciden con el texto aprobado. Evidencia: `verify:seo`.
- [x] Ningún `<h1>` cambia. Evidencia: controles existentes de `<h1>` en `verify:seo`.
- [x] Ningún texto nuevo afirma algo que no esté ya en el sitio. Evidencia: los temas nombrados (Claude Code, agentes, Skills, AGENTS.md, Spec-Driven Development, la credencial) ya están en Capacitación, Recursos, el artículo y Educación.
- [x] `pnpm build`, `pnpm check`, `pnpm lint`, `pnpm format:check`, `pnpm verify`, `pnpm check:i18n`, `pnpm verify:seo` y `pnpm check:redirects` sin errores.
- [ ] Cumple la Definition of Done global. Sin cambios de diseño ni de JavaScript: no se espera efecto en PageSpeed, y no se mide salvo que Felipe lo pida. **Sin marcar:** no se comprobó la accesibilidad con teclado ni lector de pantalla, ni se midieron los Core Web Vitals (PageSpeed quedó fuera por decisión de Felipe). El resto se cumple: `build` y `check` sin errores, paridad es/en, sin dependencias, bitácora y documentos.

## Verificación
- Comandos de arriba. Prueba previa del agente del canal sobre `33d9edb` con el parche aplicado (29-12-2026, Node 22 con `--config.engine-strict=false`): los 8 comandos sin errores, `verify:seo` 2.344 de 2.344, y 5 controles fallan al romper a mano el `<h2>` y la tarjeta en el HTML del build.
- Lectura del `<head>` y del JSON-LD de Capacitación en es y en.
- Resultado de la iteración (29-12-2026, rama `e210-i11-seo-titulos-mapa`, Node 24.16.0, sin `engine-strict=false`): los 8 comandos sin errores, `verify:seo` 2.344 de 2.344 y los 20 controles nuevos fallan ante su caso roto en una copia del build.
- Cierre (29-12-2026, `main` en `38e8f1f`): los 8 comandos sin errores (`verify:seo` 2.344 de 2.344). En `https://felipecuevas.dev`, las 8 páginas de la tabla y las 2 de Educación sirven los textos aprobados e iguales a los del build de `main`; el `<h2>` y el JSON-LD de Capacitación y la tarjeta de especs, también.

## Riesgos y notas
- **Título del artículo en español: 69 caracteres.** Pasa el control general de `verify:seo` (70 o menos), pero Google suele mostrar unos 60, así que en los resultados se cortará « | Felipe Cuevas». Felipe eligió ese texto; si prefiere que se vea completo, la salida es acortarlo o quitarle la marca solo a este título.
- **Mayúsculas:** «IA en Empresas y Cursos de Claude Code» va con mayúsculas iniciales, como lo escribió Felipe; el resto de los títulos de servicio va en minúscula salvo nombres propios.
- **Numeración:** registra ADR-158 (el `<title>` del artículo de especs sale de `seoTitle`; sustituye en parte a ADR-132) y no registra AT (siguiente libre: AT-195; AT-180 y AT-181 reservados para E220).

## Cierre obligatorio
- [x] Actualizar estado en este archivo, en `epica.md`, en `_planificacion/README.md` y en `00_producto/registro-log.md`
- [x] Registrar hallazgos nuevos en `auditoria-tecnica.md` y decisiones nuevas en `decisiones.md` (ADR-158; sin hallazgos nuevos)
- [x] Versionar `E210-I11-insumos/mapa-temas-palabras-clave.md` (el parche ya se borró)
- [x] Escribir la bitácora en `99_bitacora/`
- [x] Sugerir mensaje de commit (máx. 200 caracteres)
