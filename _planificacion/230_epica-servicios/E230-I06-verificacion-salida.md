# E230-I06 · Verificación, PageSpeed y salida a producción
- **Estado:** [x] Terminada (24-12-2026; publicada en `main`, `cf0d3c3`)
- **Épica:** E230 · Servicios · **Prioridad:** P0 · **Tamaño:** S
- **Depende de:** E230-I05 · **Hallazgos que cierra:** — · **ADR relacionados:** ADR-015, ADR-033, ADR-124, ADR-136 a ADR-138
- **Rama:** `servicios`.

> Estados posibles: [ ] Pendiente · [~] En curso · [x] Terminada · [!] Bloqueada

## Objetivo
Verificar la épica completa en local, mergearla a `main` (lo hace Felipe) y medir en producción.

## Alcance
- Revisión final en local (`pnpm build && pnpm preview`, navegador de ADR-109) de las tres páginas y la barra: es/en, claro y oscuro, 360 a 1.920 px, teclado, sin JavaScript.
- Todos los scripts del proyecto sin errores.
- Merge de `servicios` a `main` por Felipe, cuando apruebe. Felipe decide si E230 sale sola, con el llamado a agendar provisorio hacia Contacto, o si espera a E240.
- Después del merge: PageSpeed Insights con `scripts/psi.mjs` de las tres páginas nuevas en `/es/` y `/en/`, y de Inicio y Contacto contra su última medición.
- Sitemap enviado de nuevo en Search Console (lo hace Felipe; relacionado con AT-131).
- Lector de pantalla real, Safari y Firefox: si no se pueden hacer, quedan como pendiente explícito, como en E210-I06 y E210-I07.

**Decisión de Felipe (24-12-2026):** E230 se publica ahora, sola, con el llamado a agendar provisorio hacia Contacto; E240 lo reemplazará.

## Fase 1 · Verificación local (24-12-2026, `2228f38`)
- `build` (37 páginas), `check` (193 archivos, 0 errores), `lint`, `format:check`, `verify` (2.551 enlaces internos sin roturas), `verify:seo` (2.040 de 2.040), `check:i18n` (456) y `check:redirects` (331 de 331, sin red): sin errores.
- `pnpm preview` con Chromium: 6 páginas × 12 anchos (360 a 1.920 px) × 2 temas, sin desborde, CLS 0 y sin peticiones a terceros ni errores de consola. Barra (1.280 a 1.920 px), menú móvil (360 a 1.279 px), pie, teclado, sin JavaScript y movimiento reducido **emulado**: sin defectos.
- Enlaces externos: Credly y Oracle responden 200; LinkedIn responde 999 (bloquea la consulta automática, contenido no verificado).

## Fase 2 · Producción (24-12-2026, `cf0d3c3`)
- Las 6 páginas responden 200 y su HTML, igual que el de `/es/`, `/en/`, `/es/contacto/` y `/en/contact/`, es idéntico al del build local de `main` (comparado sin diferencias de espacios ni comentarios).
- «Servicios ▾» / «Services ▾» en la barra y en el menú móvil, con sus 3 opciones, y enlace en el pie. `/es/servicios/` y `/en/services/` responden 404. Sitemap con 32 URL, 6 de servicios.
- En las 6 páginas: CSP presente, sin errores de consola, sin desborde y CLS 0 en navegador (360 px claro y 1.366 px oscuro). La única petición a terceros es el beacon de Cloudflare Web Analytics, que el borde inyecta en todo el sitio (ADR-131).
- `check:redirects --base https://felipecuevas.dev`: 483 de 483.

### PageSpeed Insights (`scripts/psi.mjs --category performance`, dos rondas)
| Página | Móvil R1 / R2 | Escritorio R1 / R2 | LCP móvil / escritorio | CLS | Peso móvil / escritorio |
|---|---|---|---|---|---|
| `/es/servicios/desarrollo-software/` | 100 / 100 | 100 / 100 | 1,05 / 0,28–0,29 s | 0 | 173 / 173 KB |
| `/en/services/software-development/` | 100 / 100 | 100 / 100 | 1,05 / 0,28–0,29 s | 0 | 172–173 / 161–173 KB |
| `/es/servicios/asesoria-ia/` | 100 / 100 | 100 / 100 | 1,05 / 0,28–0,29 s | 0 (0,0003 en escritorio R2) | 170 / 197 KB |
| `/en/services/ai-consulting/` | 100 / 100 | 100 / 100 | 1,05 / 0,28–0,29 s | 0 | 170 / 197 KB |
| `/es/servicios/capacitacion/` | 100 / 100 | 100 / 100 | 1,05 / 0,28 s | 0 | 172 / 172 KB |
| `/en/services/training/` | 100 / 100 | 100 / 100 | 1,05 / 0,28 s | 0 | 172 / 172 KB |
| `/es/` | 99 / 100 (R3: 100) | 100 / 100 (R3: 100) | 2,26 / 1,05 (R3: 1,05) · 0,39–0,42 s | 0 móvil; 0,0004–0,0007 escritorio | 260 / 252 KB |
| `/en/` | 100 / 100 | 100 / 100 | 1,05–1,08 / 0,38 s | 0 | 260 / 252 KB |
| `/es/contacto/` | 100 / 100 | 100 / 100 | 1,05 / 0,28 s | 0 | 150 / 166 KB |
| `/en/contact/` | 100 / 100 | 100 / 100 | 1,05 / 0,28–0,29 s | 0 (0,0001 en escritorio R1) | 150 / 166 KB |

TBT 0 ms en todas las mediciones.

- **Inicio, sin regresión** frente a E210-I06 (22-12-2026, producción, `registro-log.md`: 100 y 100, LCP 1,07 y 1,05 s en móvil y 0,38 y 0,40 s en escritorio, CLS 0 y 0,0004, 266 y 257 KB). El 99 con LCP 2,26 s de `/es/` móvil en R1 no se repitió en R2 ni en R3 (tercera ronda, fuera de lo pedido).
- **Contacto:** no existía medición en producción. La última es la de E170-I02 (13-11-2026, preview, `99_bitacora/2026-11-13_E170-I02.md`: 100 y 100, LCP 0,90 y 0,24 s, CLS 0,000). Ahora: mismo puntaje y CLS; LCP 0,15 s y 0,04 s mayor, en otro entorno y con los cambios de E200 entre medio (causa no verificada). Esta queda como su línea base de producción.
- **Accesibilidad** (PageSpeed, una ronda, 6 páginas nuevas): 100 en móvil y escritorio; aviso `label-content-name-mismatch` del enlace del logotipo (AT-111), que no resta puntaje.

## Pendientes heredados de E230-I02 (24-12-2026)
No se probaron. Siguen pendientes, en las páginas de servicio, en es y en:
- [ ] Lector de pantalla real: migas, índice, listas de cada franja, casos y preguntas; y la barra, el menú móvil y el pie.
- [ ] Safari.
- [ ] Firefox.
- [ ] Movimiento reducido en equipo real (solo emulado): sin aparición al hacer scroll y la flecha del botón no se mueve.

Además, de Felipe: enviar el sitemap en Search Console (AT-131).

## Criterios de aceptación
- [x] Páginas nuevas: rendimiento ≥ 99 en móvil y 100 en escritorio, CLS 0, en dos rondas.
- [x] Inicio y Contacto sin regresión frente a su última medición.
- [x] Producción sirve las tres páginas y la barra con «Servicios ▾» en es y en.
- [x] Criterios de aceptación de la épica marcados y épica en estado Terminada.
- [x] Cumple la Definition of Done global.

## Cierre obligatorio
- [x] Actualizar estado en este archivo, en `epica.md`, en `_planificacion/README.md` y en `00_producto/registro-log.md`
- [x] Registrar hallazgos nuevos en `auditoria-tecnica.md` y decisiones nuevas en `decisiones.md`
- [x] Escribir la bitácora de cierre de la épica en `99_bitacora/`
- [x] Sugerir mensaje de commit (máx. 200 caracteres)
