# E210-I09 · Educación: jerarquía de la Formación Académica en dos niveles (destacadas y panel)
- **Estado:** [x] Terminada (28-12-2026; `main` en `4f30a14`; ADR-156; revisada por Felipe; PageSpeed de Educación sin regresión)
- **Épica:** E210 · Mejora continua · **Tipo:** Mejora · **Prioridad:** P1 · **Tamaño:** M (componentes y datos de la formación, textos de `page.json`, esquema de contenido y controles de `verify:seo`; una sola página)
- **Depende de:** E210-I08 (orden de la tabla). Toca solo Educación: no choca con el `<head>` ni el sitemap de E210-I08 · **Hallazgos que cierra:** — · **ADR relacionados:** ADR-005, ADR-015, ADR-017, ADR-025, ADR-033, ADR-036, ADR-043, ADR-046, ADR-053, ADR-060, ADR-109, ADR-129, ADR-135; registra ADR-156
- **Rama sugerida:** `e210-i09-educacion-formacion-jerarquia`, creada desde `main` con autorización de Felipe; nunca se trabaja en `main`.
- **Redactada por:** Claude (chat del proyecto), a pedido de Felipe, 28-12-2026, sobre `main` en `4df83a44546ab65e0551b303a013c9d5cca2ca30` (verificado en el repositorio).
- **Insumos:** `E210-I09-insumos/propuesta-destacadas-y-panel.patch`: prototipo de referencia que se compiló para la vista previa, ya con los controles de `verify:seo`. Se aplica con `git apply` sobre `4df83a4` sin conflictos. Es una referencia: el agente lo revisa, lo corrige donde la revisión visual lo pida y es responsable del resultado. _(Cierre, 28-12-2026: no se versionó y ya no está en el árbol de trabajo.)_

> Estados posibles: [ ] Pendiente · [~] En curso · [x] Terminada · [!] Bloqueada

## Objetivo
Que en «Formación Académica» de `/es/educacion/` y `/en/education/` se vea de un vistazo **qué pesa más**: hoy las 9 tarjetas tienen la misma forma (fondo `surface`, línea degradada, sombra y elevación), los 3 diplomados de IPLACEX compiten con el título universitario y las distinciones repiten logros que ya están en las tarjetas.

## Problema (verificado en producción y en `main`, 28-12-2026)
- `FormationSection.astro` arma un mosaico de 9 celdas: Ingeniería a todo el ancho; 5 tarjetas estándar (U. de Chile, 3 IPLACEX y Técnico) en 6, 6, 4, 4, 4 desde 1.024 px; 3 distinciones compactas en 4, 4, 4.
- Todas usan `Card` con la misma línea superior y la misma sombra: no hay segundo nivel visual.
- Repeticiones de datos: «Titulado con Honores — Mejor Ingeniero» y «Alumno Tutor Académico» (logros de Ingeniería) y «Titulado con Honores — Mejor Técnico» (logro del Técnico) son también las 3 distinciones.

## Decisión de Felipe (28-12-2026)
Elegida «Destacadas y panel» entre tres alternativas de la vista previa del 28-12-2026 (las otras eran «Peso visual sin cambios» y «Línea de tiempo en dos carriles»). La vista previa es un artefacto privado de Felipe con la copia compilada antes y después, en claro, oscuro, `es` y `en`.

## Especificación (valores del prototipo; se ajustan en la revisión con Felipe)
### Nivel 1 · Destacadas
- Las formaciones de peso `major`: **Ingeniería en Informática** (INACAP) y el **Diplomado de la Universidad de Chile** (pasa de `standard` a `major`).
- Desde 1.024 px, en una fila: Ingeniería en **7** columnas y U. de Chile en **5**. Bajo 1.024 px, una columna, Ingeniería primero.
- `Card` base (`DESIGN.md` 7.6), sin cambios en el lenguaje de tarjeta. Arriba: rótulo de categoría con ícono (ADR-060) y año de término en Sora a 2,25 rem; título en Sora 600 `clamp(1.35rem, 2.4vw, 1.75rem)`; institución, periodo y horas; descripción; logros; etiquetas; estado al pie.
- **Marca «Más reciente»** (`en-US`: «Most recent») con `Tag` (7.7), junto al año, en la formación de primer nivel con el año de término más alto. Sale de los datos, nunca a mano (hoy: U. de Chile, 2026).
- **Dentro de la tarjeta de Ingeniería** (entradas con `parent`):
  - **Distinciones** (rótulo «Distinciones» / «Distinctions» en IBM Plex Mono 400 de 12 px, `text-soft`): las 3 como sellos en una fila de 3 columnas desde 640 px (una columna bajo esa medida). Cada sello: fondo `bg-alt`, borde izquierdo de 2 px `gold`, ícono `medal` de 26 px con el relleno de estrella (`--star-fill`: `gold-deep` en claro y `gold` en oscuro, 4.3), título en Sora 600 de 15 px `heading` y periodo en IBM Plex Mono 400 de 12 px `text-soft`. El dorado nunca es texto (4.3).
  - **Técnico Analista Programador**, en un bloque anidado con regla superior `border`: rótulo «Técnica» con su ícono, h3 en Sora 600 de 1,1 rem, periodo y estado, descripción, logro y etiquetas.
- Orden dentro de la tarjeta de Ingeniería: resumen → logros → etiquetas → distinciones → técnico → estado.

### Nivel 2 · Panel plano
- Las formaciones `standard` sin `parent`, **agrupadas por institución** (hoy, solo IPLACEX con 3 diplomados), en un panel a todo el ancho.
- Sin sombra, sin línea degradada y sin elevación: contorno de 1 px `border-strong`, fondo transparente sobre `bg-alt`. Cabecera con rótulo «Diplomados en educación» / «Education diplomas» (ícono `certificate`, estilo kicker) y la institución en 15 px `text-muted`, separada por un divisor `border`.
- Filas: h3 en Sora 600 de 1,05 rem, metadatos «periodo · horas · estado» en el estilo de `meta`, descripción en 15 px `text-muted` y etiquetas. Una columna bajo 1.024 px con divisores horizontales `border`; desde 1.024 px, 3 columnas con divisores verticales.
- Al pasar el cursor, la fila toma fondo `surface` (cambio de color, `--duration-base`).

### Distinciones sin entrada madre
- Si en el futuro hay una distinción sin `parent`, se dibuja como tarjeta compacta (`size="compact"`) en 4 columnas, como hoy. Hoy no hay ninguna.

### Datos (no se inventa nada)
- Esquema `educationEntries` (`src/content.config.ts`): campo opcional `parent` (id de la entrada madre, el nombre del archivo sin `.json`).
- `02-diplomado-formacion-laboral.json`: `weight` pasa a `major`.
- `06-tecnico-analista-programador.json`, `07`, `08` y `09`: `parent: "01-ingenieria-informatica"`.
- Logros que salen por repetidos: en `01`, «Titulado con Honores — Mejor Ingeniero» y «Alumno Tutor Académico» (quedan como distinciones); en `06`, «Titulado con Honores — Mejor Técnico». Se conservan la tesis y «Mejor calificación en el Examen Final».
- Esquema `educationPage`: `formation.honorsLabel`, `formation.latestLabel` y `formation.groupLabel`, con paridad es/en.

### Textos nuevos (`src/content/education/page.json`; el inglés lo valida Felipe, ADR-017)
| Clave | es-CL | en-US |
|---|---|---|
| `formation.honorsLabel` | Distinciones | Distinctions |
| `formation.latestLabel` | Más reciente | Most recent |
| `formation.groupLabel` | Diplomados en educación | Education diplomas |

### Accesibilidad y semántica
- Una sola lista (`<ul>`) con nombre accesible, como hoy: 2 celdas destacadas y 1 celda por panel. El panel lleva su propia lista de filas.
- Encabezados sin saltos: h2 de la sección y un h3 por formación (6: Ingeniería, Técnico, U. de Chile y 3 IPLACEX). Las distinciones dejan de ser h3: son texto dentro de una lista.
- Sin JavaScript ni controles (ADR-060).

### Movimiento (ADR-129, sin cambios de regla)
- Las 2 destacadas no se animan (primera fila). El panel lleva `scroll-reveal` en su `li`; el mapa de `DESIGN.md` 8 («`FormationSection` desde la 2.ª fila») no cambia de texto.
- Además: elevación de las destacadas al pasar el cursor (la de `Card`) y cambio de fondo de las filas del panel. Con `prefers-reduced-motion: reduce`, nada se anima.
- Hay que **medir** la regla «nunca en la primera pantalla» para el panel en la matriz de ADR-016 y a 360, 768 y 1.280 px, en `es` y `en`.

## Alcance
- ADR-156 registrado (texto abajo; pasa a Aceptada al registrarlo, porque Felipe eligió la alternativa el 28-12-2026).
- `src/components/education/FormationSection.astro`, `FormationCard.astro` y el componente nuevo `FormationGroup.astro`.
- Datos y textos de `src/content/education/` y el esquema en `src/content.config.ts`.
- Controles de `verify:seo` (ver Tareas).
- Bloques de `DESIGN.md` 11.2 y 11.4 en la bitácora y en el `LEEME.md` de entrega (los aplica Felipe, ADR-033).

## Fuera de alcance
- La cabecera de Educación, las certificaciones, el bloque REUF y el cierre (otra tarea de diseño).
- `Card`, `Tag` y demás primitivas: no cambian.
- El JSON-LD de Educación (`alumniOf` y `hasCredential` no dependen de la composición).
- Dependencias nuevas.

## Tareas
- [x] **Registrar ADR-156** con el texto de abajo.
- [x] **Rama** `e210-i09-educacion-formacion-jerarquia` desde `main`, con autorización de Felipe.
- [x] **Datos y esquema:** `parent`, `weight` de U. de Chile, logros sin repetir y las 3 claves nuevas de `page.json` (es/en). _(`486fc46`.)_
- [x] **Componentes:** destacadas, sellos de distinción, técnico anidado y panel por institución, según la especificación. Comentarios de cabecera al día (ADR-156).
- [x] **Controles en `verify:seo`** (reemplazan el de «9 tarjetas»): 2 celdas `data-formation="featured"`, 1 `data-formation="group"`, ninguna `data-formation="minor"`, 3 `data-honor` dentro de la formación, 6 `<h3>` en la formación y una sola marca «Más reciente» / «Most recent», en `/es/` y `/en/`; se mantiene «sin controles ni scripts». Probar que cada control falla ante un caso roto. _(2.251 de 2.251; 8 casos rotos, cada uno falla solo en su control.)_
- [x] **Revisión visual** con el protocolo de la épica (360, 768, 1.366 y 1.920 px; claro y oscuro; `es` y `en`; reposo, hover, foco con teclado, movimiento reducido y sin JavaScript), con **capturas antes y después** en `.playwright-mcp/` (no se versionan). Atención a: la altura desigual de las dos destacadas en la fila de 7 + 5 (el estado queda al pie de la tarjeta de U. de Chile); los títulos largos en inglés del panel en 3 columnas; la fila de sellos a 640–1.023 px. _(Hecha por el agente y revisada por Felipe el 28-12-2026, con tres observaciones aceptadas sin cambios. La sección no tiene elementos enfocables.)_
- [x] **Contraste:** `text-soft` del periodo de los sellos sobre `bg-alt` dentro de `surface`, en claro y oscuro (tabla 4.4); ícono de medalla ≥ 3:1. _(Periodo 4,89 y 6,28; medalla 5,91 y 11,75.)_
- [x] **Primera pantalla:** el panel cumple ADR-129 en la matriz. _(Holgura mínima 574 px, `en` a 1.920 × 950.)_
- [x] **Medición:** PageSpeed Insights de `/es/educacion/` y `/en/education/` en producción después del merge, con `scripts/psi.mjs`, contra E210-I07 (22-12-2026: 100 en móvil y escritorio, LCP 1,05 s y 0,28–0,30 s, CLS 0). _(Hecha el 28-12-2026; cifras en la bitácora, «Cierre».)_
- [x] **Bloques para `DESIGN.md`** 11.2 y 11.4 en la bitácora. _(Aplicados por Felipe en `406d723`.)_

## Archivos previstos
- `src/components/education/FormationSection.astro`, `src/components/education/FormationCard.astro`, `src/components/education/FormationGroup.astro` (nuevo).
- `src/content.config.ts`.
- `src/content/education/page.json` y `src/content/education/entries/01`, `02`, `06`, `07`, `08` y `09`.
- `scripts/verify-seo.mjs`.
- No cambian `public/_headers`, `public/_redirects` ni `wrangler.jsonc`: la sección no tiene scripts.

## Criterios de aceptación (verificables)
- [x] En `/es/educacion/` y `/en/education/`, la formación muestra 2 destacadas (7 + 5 desde 1.024 px) y 1 panel de IPLACEX; el técnico y las 3 distinciones están dentro de la tarjeta de Ingeniería. _(A 1.366: 687 y 481 px de ancho; panel de 1.200 px.)_
- [x] Ningún dato se pierde: las 9 entradas siguen visibles (6 formaciones y 3 distinciones), con sus etiquetas, salvo los 3 logros repetidos que se retiran a propósito. _(39 de 39 textos de las entradas en el HTML, en `es` y en `en`; los sellos muestran título y periodo.)_
- [x] La marca «Más reciente» sale de los datos y aparece una vez. _(Se probó con un año cambiado y revertido: pasa a la fila del panel.)_
- [x] Encabezados sin saltos; sin controles ni scripts en la formación; contenido completo sin JavaScript. _(6 `<h3>`, 3 sellos y la marca con JavaScript desactivado.)_
- [x] Paridad visual en claro y oscuro y sin desbordes en inglés, de 360 a 1.920 px. _(Sin desborde de 320 a 1.920 px.)_
- [x] El panel no se anima en la primera pantalla (ADR-129) y con movimiento reducido nada se anima.
- [x] PageSpeed de Educación sin regresión frente a E210-I07. _(28-12-2026, producción: 100 en las 4 categorías en las 4 mediciones; LCP 1,05 s en móvil y 0,28 s en escritorio; CLS 0; TBT 0 ms.)_
- [x] `pnpm build`, `pnpm check`, `pnpm lint`, `pnpm format:check`, `pnpm verify`, `pnpm check:i18n`, `pnpm verify:seo` y `pnpm check:redirects` sin errores. _(28-12-2026, con el código del Tramo B; `verify:seo` 2.251 de 2.251.)_
- [x] Cumple la Definition of Done global. _(Verificaciones sin errores; 6 `<h3>` y listas con nombre; contrastes sobre su mínimo y sin elementos enfocables en la sección; paridad es/en; Core Web Vitals sin regresión; sin dependencias nuevas; Tramos A y B en la rama de la iteración y este cierre en `main` con autorización de Felipe. El lector de pantalla real sigue pendiente.)_

## Verificación
- Comandos de arriba.
- Navegador de ADR-109 en local (`pnpm build && pnpm preview`), con el protocolo de la épica.

## ADR a registrar (texto para `decisiones.md`)

### ADR-156 · Educación: formación académica en dos niveles, destacadas y panel por institución (sustituye en parte a ADR-060)
- **Contexto:** revisión de diseño de Educación (28-12-2026). En «Formación Académica» las 9 tarjetas tenían la misma forma y no se distinguía qué pesaba más; las 3 distinciones repetían logros de las tarjetas de Ingeniería y del Técnico.
- **Decisión (de Felipe, 28-12-2026, alternativa «Destacadas y panel» de la vista previa):**
    - primer nivel: las formaciones `major` (Ingeniería y el diplomado de la Universidad de Chile) como tarjetas destacadas, 7 + 5 columnas desde 1.024 px; la de término más reciente lleva la marca «Más reciente» / «Most recent», calculada desde los datos;
    - las entradas con `parent` se dibujan dentro de su entrada madre: el Técnico como bloque anidado y las 3 distinciones como sellos con medalla (relleno `--star-fill`) y borde izquierdo `gold`;
    - segundo nivel: las formaciones `standard` sin `parent`, agrupadas por institución en un panel plano (contorno `border-strong`, sin sombra, sin línea degradada y sin elevación), en filas;
    - los logros repetidos con las distinciones salen de los datos;
    - sin JavaScript ni controles, como en ADR-060.
- **Sustituye en parte:** ADR-060 en «las distinciones (3) son tarjetas chicas, al final del mismo mosaico», en el orden y el ancho del mosaico (Ingeniería a todo el ancho; estándar 2 o 3 por fila) y en el control de «9 tarjetas» de `verify:seo`. Siguen vigentes: sin conmutador ni filtros, un ícono por categoría, el nombre del diploma de la Universidad de Chile y los datos en `src/content/education/entries/`. `DESIGN.md` 11.2 (fila «Mosaico por peso») y 11.4 (bloque «Formación académica y diplomados»).
- **Consecuencias:** `verify:seo` controla 2 destacadas, 1 panel, 3 sellos, 6 `<h3>` y una sola marca de «Más reciente». `--star-fill` se usa también en la medalla de los sellos (mismo valor que las estrellas, sin variable nueva). Felipe aplica en `DESIGN.md` 11.2 y 11.4 los bloques de la bitácora (ADR-033). El mapa de animaciones de `DESIGN.md` 8 no cambia.
- **Origen:** E210-I09, decisión de Felipe, 28-12-2026. **Estado:** Aceptada (al registrarla).

## Bloques propuestos para `DESIGN.md` (los aplica Felipe, ADR-033)
### 11.2 · fila «Mosaico por peso»
Reemplazar «Educación (formación), » por nada en la columna «Disponible para», y agregar esta fila después de «Mosaico por peso»:

```
| Destacadas y panel (ADR-156) | Primer nivel en tarjetas destacadas (7 + 5 desde 1.024 px) con entradas anidadas y sellos de distinción; segundo nivel en un panel plano por institución, con filas y sin sombra, sin JavaScript | Educación (formación) |
```

### 11.4 · bloque «Formación académica y diplomados»
Reemplazar las líneas 1 y 2 del bloque (desde «- Patrón **mosaico por peso**» hasta «no uno por entrada.») por:

```
- Patrón **destacadas y panel** (11.2, ADR-156), sin conmutador, filtros ni JavaScript. Primer nivel: Ingeniería en Informática (7 columnas) y el diplomado de la Universidad de Chile (5 columnas) en tarjetas base (7.6); una columna bajo 1.024 px. La formación de término más reciente lleva la marca «Más reciente» (`en-US`: «Most recent») con una etiqueta (7.7), calculada desde los datos.
- Dentro de la tarjeta de Ingeniería: el Técnico Analista Programador como bloque anidado con regla superior `border`, y las 3 distinciones como sellos (rótulo «Distinciones»): fondo `bg-alt`, borde izquierdo de 2 px `gold`, medalla de 26 px con `--star-fill`, título en Sora 600 de 15 px y periodo en IBM Plex Mono de 12 px `text-soft`; 3 columnas desde 640 px.
- Segundo nivel: los diplomados de IPLACEX en un panel a todo el ancho, con contorno `border-strong`, sin sombra, sin línea degradada y sin elevación; cabecera con el rótulo «Diplomados en educación» y la institución; filas con h3, metadatos, descripción y etiquetas, una columna bajo 1.024 px y 3 con divisores `border` desde esa medida. Al pasar el cursor, la fila toma fondo `surface`.
- Un ícono por categoría (universitaria, diplomado, técnica y reconocimiento), no uno por entrada.
```

## Riesgos y notas
- **Altura desigual en la fila de 7 + 5:** la tarjeta de Ingeniería es más alta (técnico y sellos). La de U. de Chile se estira y su estado queda al pie; si en la revisión se ve vacía, se ajusta sin ADR nuevo (por ejemplo, alinear el contenido arriba y el estado al pie, como hoy).
- **Capturas del después:** la vista previa del 28-12-2026 no pudo capturarse fuera del navegador de Felipe; las capturas antes y después se toman en esta iteración, en local.
- **Rótulo «Diplomados en educación»:** lo propuso el agente; Felipe lo valida en es-CL y en-US.
- **Numeración:** esta iteración toma **ADR-156** (último registrado: ADR-155, E210-I08; ADR-144 a ADR-150 siguen reservados para E220). No reserva hallazgo; si necesita uno, toma el siguiente libre al ejecutarse (hoy **AT-195**; AT-180 y AT-181 siguen reservados para E220).

## Cierre obligatorio
- [x] Actualizar estado en este archivo, en `epica.md`, en `_planificacion/README.md` y en `00_producto/registro-log.md`
- [x] Registrar hallazgos nuevos en `auditoria-tecnica.md` y decisiones nuevas en `decisiones.md`
- [x] Escribir la bitácora en `99_bitacora/`
- [x] Sugerir mensaje de commit (máx. 200 caracteres)
