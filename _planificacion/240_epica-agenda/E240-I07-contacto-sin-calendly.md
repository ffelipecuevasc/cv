# E240-I07 · Contacto con la agenda propia y retiro de Calendly (opcional)
- **Estado:** [ ] Pendiente
- **Épica:** E240 · Agenda propia con Google Calendar y Meet · **Prioridad:** P1 · **Tamaño:** M
- **Depende de:** E240-I06 y el visto bueno de Felipe sobre la agenda en producción · **Hallazgos que cierra:** — · **ADR relacionados:** AT-024, ADR-083, ADR-092, ADR-139 a ADR-142; registra ADR-143 (tentativo)
- **Rama:** corta desde `main` (propuesta: `agenda-contacto`).

> Estados posibles: [ ] Pendiente · [~] En curso · [x] Terminada · [!] Bloqueada

## Objetivo
Reemplazar el panel de Calendly de Contacto por la agenda propia y retirar Calendly del sitio.

## Alcance
- **Categoría de Contacto:** Felipe decide si Contacto usa una cuarta categoría («General», `general`) o deja elegir entre las tres de servicio; se refleja en ADR-143 y en la validación del servidor.
- Reemplazo de `CalendlyPanel.astro` y de `initCalendly` en `src/scripts/contact.ts` por el componente de I05.
- **CSP:** quitar `https://assets.calendly.com` de `script-src`, `style-src` e `img-src` y `https://calendly.com` de `frame-src` en `public/_headers`; el bloque exacto lo aplica Felipe (ADR-033).
- **Privacidad:** retirar la sección de Calendly y subir de versión la política.
- Textos de Contacto (`src/content/contact/page.json`) y datos (`src/data/contact.ts`) sin Calendly.
- PageSpeed de Contacto contra su última medición.

## Criterios de aceptación
- [ ] Contacto agenda con la agenda propia en es y en.
- [ ] Ningún archivo del sitio menciona `calendly.com` (salvo bitácoras e historial).
- [ ] CSP sin entradas de Calendly en producción.
- [ ] Contacto sin regresión en PageSpeed.
- [ ] Cumple la Definition of Done global.

## Cierre obligatorio
- [ ] Actualizar estado en este archivo, en `epica.md`, en `_planificacion/README.md` y en `00_producto/registro-log.md`
- [ ] Registrar hallazgos nuevos en `auditoria-tecnica.md` y decisiones nuevas en `decisiones.md`
- [ ] Escribir la bitácora de cierre de la épica en `99_bitacora/`
- [ ] Sugerir mensaje de commit (máx. 200 caracteres)
