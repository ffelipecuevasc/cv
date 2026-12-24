# E230-I06 · Verificación, PageSpeed y salida a producción
- **Estado:** [ ] Pendiente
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
