# E210-I00 · Registro de E210 y puesta al día documental tras E200 y ADR-127
- **Estado:** [x] Terminada (08-12-2026)
- **Épica:** E210 · Mejora continua · **Tipo:** Corrección · **Prioridad:** P0 · **Tamaño:** S (solo documentos)
- **Depende de:** — · **Hallazgos que cierra:** AT-170 (lo registra esta iteración) · **ADR relacionados:** ADR-033, ADR-056, ADR-107, ADR-124, ADR-127

> Estados posibles: [ ] Pendiente · [~] En curso · [x] Terminada · [!] Bloqueada

## Objetivo
Dejar E210 registrada en los documentos de planificación y corregir el desfase que dejaron el cierre de E200 y la limpieza de ADR-127, para que E210-I01 y E210-I02 partan de documentos que digan la verdad. **No se toca código.**

## Contexto y evidencia (revisada el 07-12-2026 sobre `main` en `b77a4fb`)
- `_planificacion/README.md` línea 10 y `registro-log.md` línea 6 dicen que producción está en `322f4e7` y que E200-I15 y el cierre final viven en `ajustes-visuales`. Pero `main` ya contiene `ca28e69` (E200-I15), `c8f07b7` y `51e57d1` (cierre de E200) y `b77a4fb` (limpieza de ADR-127).
- `AGENTS.md` sección 2 sigue describiendo la rama larga de E200 y `"preview_urls": true` «solo durante E200», y la sección 3 reserva ADR-114 a ADR-122 para E200. `wrangler.jsonc` líneas 6 y 20 ya tienen `"preview_urls": false`.
- `DESIGN.md` línea 399 (sección 8) todavía remite a «la utilidad de E20-I04», que ADR-127 retiró. El bloque de reemplazo está en `99_bitacora/2026-11-26_limpieza-proyecto.md` (línea 55 en adelante) y lo aplica Felipe (ADR-033).
- `DESIGN.md` línea 3 dice «actualizado el 12-11-2026», pero el archivo ya recibió bloques de E200 (commit `aea7ab2`).
- La sección «Organización de carpetas» de `_planificacion/README.md` no lista `210_epica-mejora-continua/`.

## Alcance
- Copiar en el repositorio la carpeta `_planificacion/210_epica-mejora-continua/` entregada por Felipe (esta iteración y las dos siguientes) y comprobar que los enlaces de `epica.md` abren.
- Registrar E210 en `_planificacion/README.md` y `registro-log.md`: épica actual, tabla de iteraciones, contador del plan (22 épicas; 84 iteraciones, 81 terminadas) y orden de ejecución con E210 al final.
- Mover los «Pendientes fuera de épica» al backlog de E210 en ambos archivos (la línea pasa a decir «Backlog de E210», con la misma lista).
- Corregir las líneas de «Producción» con el commit real que Felipe confirme.
- Registrar ADR-128 y AT-170 en `decisiones.md` y `auditoria-tecnica.md`.
- Revisar uno por uno los `AT-###` con «Estado: Abierto» y dejar en el backlog de `epica.md` solo los que sigan abiertos, citando la línea donde se comprueba.
- Entregar a Felipe, en la bitácora, los bloques exactos para `AGENTS.md` (secciones 2 y 3) y `DESIGN.md` (línea 3 y el bloque pendiente de ADR-127 en la sección 8). El agente no los edita.

## Fuera de alcance
- Cualquier cambio en `src/`, `public/`, `scripts/` o `wrangler.jsonc`.
- Resolver los pendientes del backlog: solo se listan.

## Tareas
- [x] Confirmar con Felipe el commit de `main` en producción y la autorización para crear la rama `e210-i00-registro`.
- [x] Copiar la carpeta de la épica y verificar los enlaces.
- [x] Actualizar `_planificacion/README.md` (estado, lista de épicas, carpetas) y `registro-log.md` (tabla de E210, resumen, backlog).
- [x] Registrar ADR-128 y AT-170 con el texto de abajo, comprobando antes que 128 y 170 sigan libres.
- [x] Revisar los `AT-###` abiertos y actualizar la tabla de backlog de `epica.md`.
- [x] Escribir en la bitácora los bloques para `AGENTS.md` y `DESIGN.md`.

## Archivos previstos
- Crear: `_planificacion/210_epica-mejora-continua/` (3 iteraciones y `epica.md`, ya redactados).
- Modificar: `_planificacion/README.md`, `_planificacion/00_producto/registro-log.md`, `decisiones.md`, `auditoria-tecnica.md`, `210_epica-mejora-continua/epica.md` (solo el backlog y el estado).
- Bitácora: `_planificacion/99_bitacora/AAAA-MM-DD_E210-I00.md`.

## Criterios de aceptación (verificables)
- [x] `README.md` y `registro-log.md` muestran E210 con sus 3 iteraciones y el mismo estado en los dos.
- [x] Ninguna línea de «Producción» nombra un commit que no sea el de `main`.
- [x] ADR-128 y AT-170 existen una sola vez en sus archivos.
- [x] El backlog de `epica.md` coincide con el de `registro-log.md`.
- [x] La bitácora trae los bloques exactos para `AGENTS.md` y `DESIGN.md`.
- [x] `git diff --stat` solo muestra archivos de `_planificacion/` y ninguno quedó vacío.

## Verificación
- `pnpm format:check` sin errores (los `.md` y `_planificacion/` están en `.prettierignore`, así que se revisan a mano: tablas completas y enlaces relativos que abren).
- `git diff --stat` antes y después de editar.
- Lectura cruzada de README y registro-log.

## ADR a registrar (texto para `decisiones.md`)

### ADR-128 · Épica permanente E210 · Mejora continua (sustituye en parte a ADR-056)
- **Contexto:** E200 cerró el 26-11-2026. Desde entonces los pendientes quedan «fuera de épica» y cada mejora o página nueva que pida Felipe no tiene dónde vivir con las reglas del plan (iteración, criterios, bitácora y ADR).
- **Decisión (de Felipe, 07-12-2026):**
    - se crea **E210 · Mejora continua** (`210_epica-mejora-continua/`), que **nunca se cierra**;
    - recibe tres tipos de iteración: corrección (bugs y pendientes), mejora (visual o estructural) y nueva (funcionalidad o página);
    - cada encargo es una iteración `E210-I<NN>` correlativa, con complementos `b` si no cabe en una sesión;
    - las iteraciones cerradas y sus bitácoras no se editan;
    - **rama corta por iteración** desde `main`, revisión en local y sin URL de preview (ADR-124 sigue vigente);
    - los pendientes fuera de épica pasan al backlog de E210.
- **Sustituye en parte:** ADR-056 en «No se crea una épica de arreglos», para el trabajo posterior a E200. ADR-107 no cambia: sus reglas eran solo para E200.
- **Consecuencias:** el contador del plan crece con cada iteración de E210; `registro-log.md` deja de tener «pendientes fuera de épica»; `AGENTS.md` sección 2 cambia (bloque en la bitácora, lo aplica Felipe por ADR-033).
- **Origen:** E210-I00, decisión de Felipe, 07-12-2026. **Estado:** Aceptada.

## Hallazgo a registrar (texto para `auditoria-tecnica.md`)

### AT-170 · Los documentos de estado no reflejan `main` tras el cierre de E200 y ADR-127
- **Severidad:** Baja · **Estado:** Abierto · **Resuelve:** E210-I00 (documentos de `_planificacion/`) y Felipe (`AGENTS.md` y `DESIGN.md`, ADR-033)
- **Evidencia:** `_planificacion/README.md:10` y `registro-log.md:6` (producción en `322f4e7`), `AGENTS.md` secciones 2 y 3 (rama larga, `preview_urls: true`, ADR reservados de E200), `DESIGN.md:3` (fecha) y `DESIGN.md:399` (utilidad retirada por ADR-127). `main` está en `b77a4fb`.
- **Riesgo:** un agente que lee estos documentos al empezar una iteración (AGENTS.md sección 1) parte de un estado falso: puede buscar una rama que ya no se usa o una utilidad que ya no existe.

## Riesgos y notas
- `AGENTS.md` y `DESIGN.md` los edita solo Felipe: si no aplica los bloques antes de E210-I01, el agente de I01 debe leer la bitácora de I00 junto con esos archivos.

## Cierre obligatorio
- [x] Actualizar estado en este archivo, en `epica.md`, en `_planificacion/README.md` y en `00_producto/registro-log.md`
- [x] Registrar hallazgos nuevos en `auditoria-tecnica.md` y decisiones nuevas en `decisiones.md`
- [x] Escribir la bitácora en `99_bitacora/`
- [x] Sugerir mensaje de commit (máx. 200 caracteres)
