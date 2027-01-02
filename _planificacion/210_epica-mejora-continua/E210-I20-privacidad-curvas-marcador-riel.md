# E210-I20 · Privacidad: curvas de nivel en la cabecera, marcador en riel y retiro de la retícula
- **Estado:** [~] En curso (implementada y verificada en local el 02-01-2027, con el ajuste de AT-197; falta que Felipe revise el ajuste, haga el commit y el merge y confirme la lectura en producción y PageSpeed)
- **Épica:** E210 · Mejora continua · **Tipo:** Corrección · **Prioridad:** P2 · **Tamaño:** S (4 formas nuevas en `ContourLines`, 3 bandas con curvas, la utilidad `texture-band` retirada, el número de las fichas rehecho y 11 controles de `verify:seo`)
- **Depende de:** E210-I19 · **Hallazgos que cierra:** AT-197 · **ADR relacionados:** ADR-069, ADR-113, ADR-114, ADR-116 a ADR-122, ADR-129, ADR-137, ADR-164, ADR-165
- **Redactada:** 01-01-2027, sobre `main` en `e623599`, a partir de la revisión de Felipe de E210-I19 en producción y de la vista previa privada «Privacidad: curvas y números de sección».

> Estados posibles: [ ] Pendiente · [~] En curso · [x] Terminada · [!] Bloqueada

## Objetivo
Corregir 2 detalles visuales que dejó E210-I19 en Privacidad y, con el primero, dejar el sitio con una sola textura de banda:
1. La cabecera usa la retícula de cuadros de 48 px, que rompe con las curvas de nivel del resto de las bandas. Pasa a curvas de nivel propias, y la retícula se retira del sitio y de `DESIGN.md`.
2. El número grande en contorno de cada ficha (Sora 3,5 rem, `text-stroke`) se ve mal. Pasa al **marcador en riel**.

**El texto de la política no cambia:** `PRIVACY_POLICY_VERSION` sigue en `2026-12-27`.

## Decisión de Felipe (01-01-2027)
- Curvas de nivel en la cabecera de Privacidad y ningún rastro de la retícula en `DESIGN.md`.
- De 3 diseños de número con vista previa compilada (A «Rótulo de sección», B «Cifra maciza» y C «Marcador en riel»), eligió la **C**.

## Dónde estaba la retícula
Al redactar, la retícula (`texture-band`) se dibujaba en 3 lugares (6 páginas): la cabecera de Privacidad, las credenciales de Asesoría de IA (`ServiceCredentials`, 11.16) y la banda de niveles del artículo de especs (`ArticleDocument`, 11.11). Las certificaciones de Educación ya tenían curvas de nivel (ADR-135) y no cambian. Los 3 lugares pasan a curvas, así que la utilidad se retira sin dejar bandas sin textura.

## Alcance
1. **Formas nuevas** en `src/components/ui/ContourLines.astro`: `eddy` (620 × 420), `whorl` (520 × 420), `basin` (520 × 520) y `knoll` (480 × 280). Anillos cerrados y suavizados (Bézier), 12 por grupo, la 5.ª y la 10.ª en dorado, como las demás. Cada una es única de su banda. Las máscaras viven en el componente que la usa (AT-165).
2. **Cabecera de Privacidad** (`PrivacyHeader.astro`): `texture-band-contour` con `eddy` en la esquina inferior izquierda y `whorl` en la superior derecha. Máscara elíptica desde cada esquina (460 × 250 px y 460 × 340 px; 280 × 140 y 220 × 170 px bajo 1.024 px) y las 2 piezas al 60 % de opacidad.
3. **Credenciales de Asesoría de IA** (`ServiceCredentials.astro`): `texture-band-contour` con `basin` a media altura del borde derecho (elipse de 230 × 340 px; 110 × 300 px bajo 1.024 px), al 60 %.
4. **Banda de niveles de especs** (`ArticleDocument.astro`): `texture-band-contour` con `knoll` en la esquina inferior derecha de la columna (elipse de 420 × 220 px).
5. **Retiro de la retícula** (`src/styles/global.css`): se borra `@utility texture-band` y `--grid-line`; `--grid-edge` y `--grid-fill` pasan a `--band-edge` y `--band-fill`. `Band.astro` solo admite `texture="contour"` (por defecto). `ThemeStripe.astro`: `texture` es `'plain' | 'contour' | 'dots'`, `'plain'` por defecto, y `contour` es obligatorio con tono `band` (la compilación falla si no). Las franjas `bg` de Docente y Talento Digital que usaban `grid` pasan a `plain`, sin cambio visible.
6. **Marcador en riel** (`PrivacyDocument.astro`): el número va en un círculo de 44 px (IBM Plex Mono 500 de 13 px, `text-soft`, contorno `border-strong`, fondo `bg`). Desde 768 px, columna de 72 px y un riel de 1 px `border` que une los marcadores por su centro, del primero al último; el divisor de cada ficha va solo bajo su cuerpo. Bajo 768 px, el marcador sobre el `<h2>`, sin riel. Al pasar y en `:target`, contorno `vibrant` y número `accent`; en la sección en lectura, relleno con `--profile-current-bg` y `--profile-current-fg`, como su chip en la barra de índice. Solo transición de color y contorno; el script del índice no cambia.
7. **`verify:seo`:** 11 controles nuevos. Por idioma en Privacidad: la cabecera lleva `eddy` y `whorl` sin retícula, y cada ficha lleva su número de 01 a 09, decorativo. En todo el sitio: ninguna página usa `texture-band`, el CSS no define la retícula y las 5 bandas corregidas llevan su forma.

## Fuera de alcance
- El texto de la política y su versión.
- Las propuestas A y B del número.
- Las demás bandas y composiciones de curvas, que no cambian.
- La palabra «retícula» en los comentarios del código: queda solo donde explica el retiro.

## Alta en la planificación (al empezar)
Esta entrega ya trae `epica.md`, `README.md` y `registro-log.md` con E210-I20 como pendiente, sobre `e623599`. Si `main` cambió antes de empezar (otra iteración integrada, como Docente o el artículo de vibe coding), no los copies encima: suma a mano la fila, la línea de la lista y la nota de redacción, y toma el siguiente ID y ADR libres.

## Tareas
- [x] **Rama** `e210-i20-privacidad-curvas-riel` desde `main`, con autorización de Felipe.
- [x] **Estado** `[~] En curso` en este archivo, `epica.md`, `README.md` y `registro-log.md`.
- [x] **Cambios:** aplicar `E210-I20-insumos/E210-I20-propuesta-sobre-e623599.patch` con `git apply`. Si no aplica, hacer los cambios del alcance a mano a partir del parche. El parche se borra de `E210-I20-insumos/` una vez aplicado.
- [x] **ADR-165:** registrar el texto de abajo en `decisiones.md` (verificar antes el último número) y su fila en `epica.md`.
- [x] **DESIGN.md:** Felipe lo reemplaza por el que trae el ZIP (archivo protegido; ver LEEME).
- [x] **Búsqueda de restos:** `rg -n --pcre2 'texture-band(?!-)|--grid-(line|edge|fill)' src` solo debe encontrar comentarios, y `rg -i 'retícula' DESIGN.md` no debe encontrar nada.
- [x] **Revisión visual** en local (ADR-109), en es y en, claro y oscuro, a 360, 768, 1.024, 1.280 y 1.920 px: las curvas de la cabecera de Privacidad, de las credenciales de Asesoría de IA y de la banda de niveles de especs, sin tapar el mapa de datos ni los textos; el riel continuo del primer al último marcador desde 768 px; el marcador relleno en la sección en lectura y con contorno `vibrant` al pasar y con `:target`; las franjas de Docente y Talento Digital sin cambios.
- [x] **Contraste:** medir `text-soft` donde una curva pasa bajo el texto (peor píxel, como pide 4.4 de `DESIGN.md`).
- [x] **Verificación** con los comandos de abajo.

## Criterios de aceptación (verificables)
- [x] Ninguna página del build usa `texture-band` ni el CSS define la retícula; las 3 bandas corregidas llevan su composición.
- [x] La cabecera de Privacidad se ve como las demás bandas, con los 2 remolinos en esquinas opuestas, en es y en, claro y oscuro.
- [x] Las fichas llevan el marcador en riel; con movimiento reducido no hay transiciones; sin JavaScript el marcador queda en reposo y las anclas funcionan.
- [x] `text-soft` mantiene 4,5:1 en el peor píxel bajo las curvas, en claro y en oscuro.
- [x] `pnpm build`, `pnpm check`, `pnpm lint`, `pnpm format:check`, `pnpm test`, `pnpm verify`, `pnpm check:i18n`, `pnpm verify:seo` y `pnpm check:redirects` sin errores.
- [ ] Cumple la Definition of Done global. Sin dependencias nuevas. PageSpeed de Privacidad, Asesoría de IA y el artículo de especs sin regresión frente a ADR-015.

## Ajuste antes del merge: AT-197 (pedido de Felipe, 02-01-2027)
Sobre `6cdebee`. La aparición de ADR-129 movía la ficha entera y dejaba un corte momentáneo en el riel.
- [x] `scroll-reveal` (fichas 2.ª a 9.ª) pasa de `.sheet` a `.sheet-body`; la `section` conserva `id` y el anclaje. El divisor es del cuerpo en todos los anchos. Sin cambios en la utilidad global ni en el script.
- [x] Marcador y riel quietos y continuos al bajar; cuerpo y divisor aparecen juntos; opacidad 1 al leer el final de cada ficha.
- [x] Sin salida, anulación con `:focus-within`, movimiento reducido, impresión y sin JavaScript. Sin soporte, la guarda `@supports` no cambia (controlada por `verify:seo`).
- [x] El cuerpo de la 2.ª ficha no se anima en la primera pantalla (ADR-016), y con el índice o `:target` el título no queda tapado.
- [x] Los 9 comandos sin errores (`verify:seo` 2.442, sin ajustar controles) y sin cambios en la CSP.

La evidencia está en AT-197 y en la bitácora. `DESIGN.md` 8 y 11.14 los actualizó Felipe.

## Verificación
- Comandos de arriba.
- Prueba previa del agente del canal (01-01-2027) sobre `e623599` con el parche, en Node 22 y `--config.engine-strict=false`: los 9 comandos sin errores; 39 páginas; `verify:seo` 2.442 de 2.442 (2.431 + 11 controles nuevos); `check` con 0 errores. Sin cambios en la CSP: el script del índice es el mismo.
- Contraste medido con Chromium local (es y en, claro y oscuro, 360, 390, 768, 1.024, 1.280, 1.366, 1.440 y 1.920 px), en el peor píxel del fondo bajo cada texto: `text-soft` 4,53:1 en claro (metadatos de las credenciales) y 4,61:1 en oscuro; la banda de niveles, 4,98:1. Con las piezas al 100 %, el peor píxel bajaba a 4,34:1 en claro y a 3,81:1 en oscuro: por eso van al 60 %.
- Peso: las mismas hojas CSS por página que en `main` (las formas no sacan `ContourLines` del HTML, AT-165). El HTML comprimido crece unos 6,5 KB en Privacidad, 3 KB en Asesoría de IA y 3 KB en el artículo de especs, por los trazados SVG.

## Riesgos y notas
- **`ThemeStripe`:** ahora falla la compilación si una franja `band` no trae `texture="contour"`. Cualquier franja nueva con tono `band` necesita su composición de curvas.
- **Peso del HTML:** los remolinos de Privacidad son los trazados más largos del sitio. Si PageSpeed baja, se pueden simplificar los anillos (menos puntos por anillo) sin cambiar el dibujo.
- **Numeración:** reserva ADR-165. Sin hallazgo reservado (hoy AT-197). Docente y el artículo de vibe coding tienen propuestas en curso sin ID fijo: la que se integre después toma el siguiente libre.

## Texto propuesto para ADR-165
```
## ADR-165 · Curvas de nivel como única textura de banda y marcador en riel en las fichas de Privacidad (sustituye en parte a ADR-113, ADR-114, ADR-164 y a `DESIGN.md` 1, 4.2, 4.4, 4.5, 7.8, 11.2, 11.11, 11.14 y 11.16)
- **Contexto:** E210-I20. Tras E210-I19, Felipe vio en producción que la cabecera de Privacidad usaba la retícula de cuadros de 48 px, que rompía con las curvas de nivel del resto de las bandas, y que el número grande en contorno de cada ficha se veía mal. La retícula seguía además en las credenciales de Asesoría de IA y en la banda de niveles del artículo de especs.
- **Decisión:** toda banda `band` lleva curvas de nivel (`texture-band-contour`) y la retícula (`texture-band`) se retira del código y de `DESIGN.md`. Cuatro composiciones nuevas: 2 remolinos (`eddy` y `whorl`) en esquinas opuestas de la cabecera de Privacidad, la cuenca (`basin`) en las credenciales de Asesoría de IA y la colina (`knoll`) en la banda de niveles de especs. Donde las curvas pasan bajo texto de 14 px en `text-soft`, sus piezas van al 60 % de opacidad. `ThemeStripe` exige curvas con tono `band` y usa `plain` por defecto con tono `bg`. En las fichas de Privacidad, el número pasa a un marcador circular de 44 px en IBM Plex Mono unido por un riel vertical desde 768 px, relleno con los colores del perfil activo en la sección en lectura (decisión de Felipe entre 3 propuestas con vista previa).
- **Alternativas descartadas:** para la cabecera, dejar la retícula solo en Privacidad (rompe la identidad). Para el número: A «Rótulo de sección» (número en el estilo kicker con regla dorada) y B «Cifra maciza» (Sora 3,5 rem rellena al 16 %, `accent` en lectura).
- **Consecuencias:** 4 formas más en `ContourLines` (unos 6,5 KB de HTML comprimido en Privacidad); sin hojas CSS nuevas ni cambios en la CSP. Una franja `band` nueva necesita siempre su composición. `verify:seo` controla que ninguna página vuelva a usar la retícula. Felipe reemplaza `DESIGN.md` por la versión de la entrega.
- **Origen:** pedido y elección de Felipe en el canal, 01-01-2027. **Estado:** Aceptada.
```
