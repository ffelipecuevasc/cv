# E230-I06 · Verificación, PageSpeed y salida a producción
- **Estado:** [~] En curso (desde el 24-12-2026; fase 1, verificación local, hecha; falta el merge y la medición en producción)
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
- No probado: lector de pantalla, Safari, Firefox ni movimiento reducido en equipo real.

## Pendientes heredados de E230-I02 (24-12-2026)
No se probaron en I02. Se prueban en las páginas de servicio, en es y en:
- [ ] Lector de pantalla real: migas, índice, listas de cada franja, casos y preguntas.
- [ ] Safari.
- [ ] Firefox.
- [ ] Movimiento reducido: sin aparición al hacer scroll y la flecha del botón no se mueve.

## Criterios de aceptación
- [ ] Páginas nuevas: rendimiento ≥ 99 en móvil y 100 en escritorio, CLS 0, en dos rondas.
- [ ] Inicio y Contacto sin regresión frente a su última medición.
- [ ] Producción sirve las tres páginas y la barra con «Servicios ▾» en es y en.
- [ ] Criterios de aceptación de la épica marcados y épica en estado Terminada.
- [ ] Cumple la Definition of Done global.

## Cierre obligatorio
- [ ] Actualizar estado en este archivo, en `epica.md`, en `_planificacion/README.md` y en `00_producto/registro-log.md`
- [ ] Registrar hallazgos nuevos en `auditoria-tecnica.md` y decisiones nuevas en `decisiones.md`
- [ ] Escribir la bitácora de cierre de la épica en `99_bitacora/`
- [ ] Sugerir mensaje de commit (máx. 200 caracteres)
