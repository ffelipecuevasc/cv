# E230-I03 · Página Asesoría de IA
- **Estado:** [ ] Pendiente
- **Épica:** E230 · Servicios · **Prioridad:** P1 · **Tamaño:** S
- **Depende de:** E230-I02 · **Hallazgos que cierra:** — · **ADR relacionados:** ADR-017, ADR-053, ADR-130, ADR-135, ADR-136, ADR-137
- **Rama:** `servicios`.

> Estados posibles: [ ] Pendiente · [~] En curso · [x] Terminada · [!] Bloqueada

## Objetivo
Publicar con la plantilla de E230-I02 la página **Asesoría de IA** en `es-CL` y `en-US`, con los servicios 6 a 9 del catálogo.

## Contexto y referencias
- Catálogo de `epica.md` (servicios 6 a 9) y textos aprobados en E230-I01.
- Respaldo: certificaciones de Anthropic (Claude Certified Developer – Professional y Foundations, `src/data/certifications.ts`, ADR-135), Oracle AI, AWS AI Practitioner, acreditación REUF «Transformación Digital basada en IA», programa de 30 horas para Alun y Vela LATAM (Instructor), artículo de la SKILL especs (Recursos, ADR-130).

## Alcance
- Entrada `ia` en `src/content/services/` y páginas `src/pages/es/servicios/asesoria-ia.astro` ↔ `src/pages/en/services/ai-consulting.astro`.
- Bloque opcional «Credenciales» con las insignias de IA que ya usa Educación, leídas de `certifications.ts` (ADR-053), sin duplicar datos.
- Enlaces internos al artículo de especs y a la experiencia de Alun en Instructor.
- Rótulo, pasos de trabajo y preguntas frecuentes, como las otras dos páginas (ADR-136, `DESIGN.md` 11.16).
- JSON-LD `Service` por servicio; SEO; controles de `verify:seo` para 4 servicios.

## Fuera de alcance
- El logotipo de Claude o de Anthropic fuera de las insignias de certificación (ADR-136).
- La agenda propia (E240).

## Tareas
- [ ] Datos `ia` y páginas es/en.
- [ ] Bloque de credenciales desde `certifications.ts`.
- [ ] Revisión de los textos de marca contra ADR-136: nada que sugiera alianza o respaldo de Anthropic.
- [ ] Controles en `verify:seo` y revisión visual.

## Criterios de aceptación
- [ ] La página existe en `/es/` y `/en/` con paridad y los 4 servicios salen de los datos.
- [ ] Las insignias mostradas coinciden con las credenciales de IA de `certifications.ts`.
- [ ] `build`, `check`, `lint`, `format:check`, `verify`, `verify:seo` y `check:i18n` sin errores.
- [ ] Cumple la Definition of Done global.

## Cierre obligatorio
- [ ] Actualizar estado en este archivo, en `_planificacion/README.md` y en `00_producto/registro-log.md`
- [ ] Registrar hallazgos nuevos en `auditoria-tecnica.md` y decisiones nuevas en `decisiones.md`
- [ ] Escribir la bitácora en `99_bitacora/`
- [ ] Sugerir mensaje de commit (máx. 200 caracteres)
