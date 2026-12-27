# E240-I07 · Contacto con la agenda propia y retiro de Calendly (opcional)
- **Estado:** [x] Terminada (27-12-2026; publicada en `main`, `cbf5478`, y verificada en producción; lector de pantalla, Safari y Firefox sin probar)
- **Épica:** E240 · Agenda propia con Google Calendar y Meet · **Prioridad:** P1 · **Tamaño:** M
- **Depende de:** E240-I06 y el visto bueno de Felipe sobre la agenda en producción · **Hallazgos que cierra:** — · **ADR relacionados:** AT-024, ADR-083, ADR-092, ADR-139 a ADR-142; registra ADR-143
- **Rama:** corta desde `main` (propuesta: `agenda-contacto`).

> Estados posibles: [ ] Pendiente · [~] En curso · [x] Terminada · [!] Bloqueada

## Objetivo
Reemplazar el panel de Calendly de Contacto por la agenda propia y retirar Calendly del sitio.

## Alcance
- **Categoría de Contacto:** cuarta categoría fija «General» (`general`), decidida por Felipe el 26-12-2026 (ADR-143).
- Reemplazo de `CalendlyPanel.astro` y de `initCalendly` en `src/scripts/contact.ts` por el componente de I05.
- **CSP:** quitar `https://assets.calendly.com` de `script-src`, `style-src` e `img-src` y `https://calendly.com` de `frame-src` en `public/_headers`; el bloque exacto lo aplica Felipe (ADR-033).
- **Privacidad:** retirar la sección de Calendly y subir de versión la política.
- Textos de Contacto (`src/content/contact/page.json`) y datos (`src/data/contact.ts`) sin Calendly.
- PageSpeed de Contacto contra su última medición.

## Criterios de aceptación
- [x] Contacto agenda con la agenda propia en es y en. (Local: reserva «General» en es y en con confirmación y Meet, capturas de Felipe. Producción: reserva real en `/es/contacto/` (paso 8.2), correcta según Felipe, sin captura; el agente comprobó las dos páginas y la disponibilidad de `general`.)
- [x] Ningún archivo del sitio menciona `calendly.com` (salvo bitácoras e historial). (El nombre solo queda en `scripts/verify-seo.mjs`, en el control que comprueba que no vuelva.)
- [x] CSP sin entradas de Calendly en producción. (Igual a `public/_headers`, 27-12-2026.)
- [x] Contacto sin regresión en PageSpeed. (Puntaje, LCP y CLS iguales; el peso sube unos 17 KB.)
- [x] Cumple la Definition of Done global. (Accesibilidad: teclado correcto según Felipe y 100 en PageSpeed; **lector de pantalla no probado**, pendiente explícito por decisión de Felipe.)

## Avance
- 26-12-2026: código, textos, política, pruebas y controles listos y revisados en local con la API simulada. Detalle, bloques y guía de prueba en `99_bitacora/2026-12-26_E240-I07.md`.
- 27-12-2026: publicada (`cbf5478`, fast-forward desde `dc8fc21`; despliegue `e313a06a`) y cerrada.

## Cierre en producción (27-12-2026)
La evidencia de Felipe, las comprobaciones del agente, la vuelta atrás y los pendientes están en `99_bitacora/2026-12-26_E240-I07.md`.

### PageSpeed Insights (`scripts/psi.mjs --category performance`, dos rondas)
Entre paréntesis, E230-I06 (24-12-2026). Peso en bytes / 1.024.

| Página | Móvil R1 / R2 | Escritorio R1 / R2 | LCP móvil / escritorio | CLS | TBT | Peso móvil / escritorio (E230-I06) |
|---|---|---|---|---|---|---|
| `/es/contacto/` | 100 / 100 | 100 / 100 | 1,05 / 0,28 s | 0 | 0 ms | 167 / 183 KB (150 / 166) |
| `/en/contact/` | 100 / 100 | 100 / 100 | 1,05 / 0,28 s | 0 | 0 ms | 167 / 183 KB (150 / 166) |

**Sin regresión** de puntaje, LCP ni CLS (ADR-015). El peso sube unos 17 KB en móvil y en escritorio (E230-I06 no anotó su unidad: si era de 1.000 bytes, unos 21 kB). La subida no se desglosó y ADR-015 no fija umbral de peso. Accesibilidad y Recomendaciones (una ronda): 100 en móvil y escritorio en las dos; en escritorio sigue el aviso `label-content-name-mismatch` del enlace del logotipo (AT-111).

## Cierre obligatorio
- [x] Actualizar estado en este archivo, en `epica.md`, en `_planificacion/README.md` y en `00_producto/registro-log.md`
- [x] Registrar hallazgos nuevos en `auditoria-tecnica.md` y decisiones nuevas en `decisiones.md`
- [x] Escribir la bitácora de cierre de la épica en `99_bitacora/`
- [x] Sugerir mensaje de commit (máx. 200 caracteres)
