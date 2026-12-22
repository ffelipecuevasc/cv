# E210-I06 · Inicio: conteo de las cifras del Resumen con barras doradas y brillo (JavaScript puro)
- **Estado:** [x] Terminada (22-12-2026). Mergeada en `main` (`8cd0b68`) y con PageSpeed hecho el mismo día. Pendientes explícitos: lector de pantalla real, Safari y Firefox. Ajustes aprobados (ADR-134, nota): disparo al pasar el 75 % del alto de la ventana, script externo sin cambios en `_headers`, curva ease-out cúbica y brillo `gold-deep` en claro. Abre y resuelve AT-178. Bitácora: `99_bitacora/2026-12-22_E210-I06.md`.
- **Épica:** E210 · Mejora continua · **Tipo:** Mejora · **Prioridad:** P1 · **Tamaño:** S (un componente, un script y la hoja del componente)
- **Depende de:** E210-I05 (orden de la tabla) y E210-I01 (aparición al hacer scroll de las cifras, ADR-129) · **Hallazgos que cierra:** — · **ADR relacionados:** ADR-015, ADR-016, ADR-033, ADR-045, ADR-053, ADR-058, ADR-092, ADR-109, ADR-113, ADR-129; registra ADR-134

> Estados posibles: [ ] Pendiente · [~] En curso · [x] Terminada · [!] Bloqueada

## Objetivo
Que las 5 cifras de «Trayectoria profesional · Resumen» (`StatsBand`) en Inicio **cuenten desde cero hasta su valor** cuando la franja entra en pantalla, mientras **los separadores dorados se dibujan de arriba abajo**, y que al terminar cada conteo **un brillo dorado cruce el número una sola vez**. Debe verse elegante y llamativo **sin bajar del rendimiento actual**: el número final ya viene en el HTML y el efecto es una mejora progresiva escrita en JavaScript puro (ES6+), sin dependencias.

## Decisiones de Felipe (21-12-2026)
- **Técnica:** JavaScript puro (ES6+) en un `<script>` de Astro, como la máquina de escribir del hero (`src/scripts/typewriter.ts`). Se descartan una isla React (el proyecto no usa React y sumaría unos 45 KB de runtime más la hidratación) y la solución solo con CSS (`@property` y `counter()` dejan el número en un pseudoelemento, con problemas para lectores de pantalla y sin separador de miles por idioma).
- **Efecto elegido:** «Barras doradas y brillo», tal como se vio en la vista previa del 21-12-2026 (las otras dos opciones eran «Conteo con frenado» y «Odómetro»).
- **Ubicación:** iteración de E210 (ADR-128), con ADR propio (ADR-134), porque `DESIGN.md` 8 no incluye el conteo entre las animaciones permitidas y ADR-129 dejó las cifras animadas «sin JavaScript».

## Contexto del proyecto (evidencia)
- **Rendimiento de partida:** línea base del 16-11-2026 (`00_producto/linea-base/2026-11-16/resumen-psi-produccion.md`): `/es/` y `/en/` con 99 en móvil y 100 en escritorio, LCP 1,68 s y 0,47 s, CLS 0 y TBT 0 ms. E210-I01 (08-12-2026) lo confirmó tras la aparición al hacer scroll: 99 y 100, LCP 1,7 s y 0,5 s. ADR-015: LCP ≤ 2,5 s, INP ≤ 200 ms y CLS ≤ 0,1 en el percentil 75, y ninguna página bajo su línea base.
- **Componente:** `src/components/home/StatsBand.astro`. Un `dl.stats` con 5 celdas `.stat` (`dt`, `dd` con `.figure` y `.context`), 2 columnas bajo 1.024 px (la quinta a todo el ancho) y 5 desde esa medida. Los separadores son el `::before` de cada celda (2 px, degradado `gold` → `vibrant`, ADR-058): bajo 1.024 px solo en las celdas pares; desde 1.024 px en todas salvo la primera. El comentario de cabecera del archivo aún dice «Sin animación de entrada (DESIGN.md 8)», que quedó desactualizado con ADR-129.
- **Valores:** salen de `src/content/home/stats.json` y de `certificationCount()` (`src/data/certifications.ts`, ADR-053): hoy +10, +3, +150, +10 y +2.000. Se formatean en el build con `formatNumber()` (`hero-text.ts`): `Intl.NumberFormat` con `useGrouping: 'always'` (`2.000` en `es-CL`, `2,000` en `en-US`). La cifra usa Sora 400 con `tabular-nums lining-nums` y el signo «+» en `--metric-sign`.
- **Aparición actual (ADR-129):** cada `.stat` lleva `scroll-reveal-figure` con `--reveal-index`: opacidad, 12 px y escala 0,98 a 1 entre `entry 0%` y `entry 60%`, escalonado un 6 % por índice, solo con `prefers-reduced-motion: no-preference` y `@supports`. El conteo se suma a esa aparición, no la reemplaza.
- **Patrón a imitar:** `typewriter.ts` (mejora progresiva, `prefersReducedMotion()`, `IntersectionObserver`, copia de medida que reserva el ancho para CLS 0) y la carga con `<script>` + `import` de `Hero.astro`.
- **CSP (ADR-092):** `script-src` con hashes exactos de los scripts en línea; `verify:seo` compara los hashes de `public/_headers` con el build (`scripts/verify-seo.mjs:3753` en adelante). Si Astro inserta el script nuevo en línea, cambia o se suma un hash, y el contenido nuevo de `_headers` lo pega Felipe (ADR-092, punto 3).
- **Regla de movimiento reducido:** `src/styles/global.css` anula transiciones y animaciones con `prefers-reduced-motion: reduce` (incluye `animation-timeline: auto`, AT-171).

## Especificación del efecto (valores de la vista previa; se ajustan en la revisión con Felipe)
1. **Disparo:** una sola vez por carga de página, cuando la franja de cifras está a la vista en buena parte (punto de partida: `IntersectionObserver` sobre el `dl` con umbral cercano a 0,35–0,6, para que la aparición de ADR-129 ya vaya avanzada). Después se desconecta el observador.
2. **Conteo:** cada cifra sube de 0 a su valor en unos **1,5 s** con curva *expo out* (la misma forma que `--ease-expo-out`), con `requestAnimationFrame`. Escalonado de unos **140 ms** por índice, de izquierda a derecha, en el mismo orden que `--reveal-index`. Todas las cifras duran lo mismo, también +3 y +10, para que terminen en cascada. Cada paso se formatea con `Intl.NumberFormat(<idioma del documento>, { useGrouping: 'always' })`, así que se ve `2.000` en español y `2,000` en inglés.
3. **Barras:** el separador de cada celda pasa de `scale: 1 0` a `scale: 1 1` con `transform-origin: top`, en unos **1,1 s** con *expo out* y el mismo retraso de su cifra. Solo `scale` en un pseudoelemento: sin recalcular el diseño.
4. **Brillo:** al terminar el conteo de una cifra, un degradado (texto en `heading` → `gold` → `heading`, recortado al texto con `background-clip: text`) cruza el número **una sola vez**, en unos **1,1 s**. Al final el número queda en su color normal. No es un bucle.
5. **Signo «+»:** no se anima; queda en `--metric-sign` desde el principio.
6. **Estado de reposo:** al terminar, el DOM visible y el CSS quedan exactamente como hoy (mismos colores, mismo texto y separadores completos).

## Mejora progresiva y accesibilidad (obligatorio)
- **El número real nunca se toca:** el HTML del build trae el valor final, como hoy. El conteo se dibuja en una copia visual con `aria-hidden="true"` y el valor real queda disponible para lectores de pantalla (por ejemplo, en un `sr-only`, clase que ya usa el sitio). Google, quien navega sin JavaScript y quien imprime ven siempre el valor final.
- **Armado solo si corresponde:** el script deja las cifras en cero y las barras recogidas **solo** si hay `prefers-reduced-motion: no-preference` y la franja todavía no está a la vista al cargar. Si ya está a la vista (ventanas altas, AT-173), no anima y se ve el valor final. Sin JavaScript no se arma nada: no hay ningún estado oculto en el CSS por defecto.
- **Movimiento reducido:** ni conteo, ni barras que se dibujan, ni brillo. Valores finales y quietos.
- **CLS 0:** el ancho de cada cifra queda reservado durante el conteo (copia de medida con el valor final, como en `typewriter.ts`, o una caja con el ancho del valor final). Los números tabulares de Sora mantienen fijo el ancho de cada dígito.
- **Sin efecto en LCP ni TBT:** la franja está fuera de la primera pantalla (regla medida de ADR-129) y el trabajo empieza después de la carga, solo cuando la franja entra en pantalla.
- **Contraste:** en reposo no cambia nada (`DESIGN.md` 4.4). Durante el brillo, el dorado pasa un instante sobre `band`; es decorativo y transitorio. Si en tema claro se ve débil, Felipe decide en la revisión entre `gold` y `gold-deep` para el brillo en claro.
- **Impresión:** sin armado ni animación (`@media print`, o el script no arma si la página se imprime antes del disparo).

## Técnica propuesta (boceto orientativo: el agente la ajusta con el código a la vista)
- `src/scripts/stats-count.ts` (nombre sugerido), sin dependencias, cargado desde `StatsBand.astro` con `<script>` + `import`, como `Hero.astro`. Reutiliza `prefersReducedMotion()` de `typewriter.ts` (o la copia, si importarlo arrastra código que no hace falta).
- **No importar `hero-text.ts` en el cliente:** importa `src/data/certifications.ts` y llevaría datos del build al bundle. El script lee el valor de un atributo `data-value` en cada cifra y el idioma de `document.documentElement.lang`.
- **Estado en un atributo** del `dl` (por ejemplo `data-count="armed"` y `data-count="run"`) para que el CSS del componente maneje barras y brillo. Nada de estilos en línea por cifra salvo el retraso escalonado, que puede reutilizar `--reveal-index`.
- **Presupuesto:** el script del conteo no pasa de **1 KB** minificado y comprimido (referencia: `portfolio.ts`, 850 B en línea, ADR-068). La hoja del componente sigue bajo el tope de 4 KB de AT-165.
- `requestAnimationFrame` se pausa solo con la pestaña oculta; al volver, el conteo sigue y termina en el valor exacto.

## Alcance
- ADR-134 aprobado por Felipe antes de programar.
- Script del conteo, marcado y CSS de `StatsBand.astro` (barras, brillo, `sr-only` y atributos), en `/es/` y `/en/`.
- Comentario de cabecera de `StatsBand.astro` al día (ADR-129 y ADR-134).
- Controles nuevos en `verify:seo` (ver Tareas).
- Si cambian los hashes de la CSP: contenido nuevo de `public/_headers` en la bitácora, para que lo pegue Felipe.
- Bloques de `DESIGN.md` 8 (y 7.8 si corresponde) en la bitácora, para que los aplique Felipe (ADR-033).

## Fuera de alcance
- Otras franjas de cifras (`ReufClosing` de Educación, `Achievements` de Talento Digital, banda titular de Instructor). Si Felipe quiere el mismo efecto allí, es otra iteración que reutiliza el script.
- Cambiar la aparición al hacer scroll de ADR-129, el hero, la matriz de ADR-016, los testimonios o el resto de Inicio.
- Dependencias nuevas (librerías de conteo como CountUp.js incluidas), React u otro framework de islas.
- Bucles: el brillo ocurre una vez por carga de página.

## Tareas
- [x] **Registrar ADR-134** con el texto de abajo, ajustado a lo que apruebe Felipe. — *aceptado el 22-12-2026, con nota y cierre en `decisiones.md`*
- [x] **Rama** `e210-i06-cifras-barras-brillo` desde `main`, con autorización de Felipe. — *creada desde `main` con autorización de Felipe*
- [x] **Marcado:** valor real accesible y copia visual `aria-hidden` en cada cifra, `data-value` con el número sin formato y el atributo de estado en el `dl`. Sin cambios en el texto que se ve sin JavaScript. — *`StatsBand.astro`; `verify:seo` lo controla en `/es/` y `/en/`*
- [x] **Script:** disparo único, armado condicionado (movimiento reducido, franja ya visible, impresión), conteo con `requestAnimationFrame` y formato por idioma. — *`src/scripts/stats-count.ts`, externo en `/_astro/`*
- [x] **CSS del componente:** barras con `scale` y `transform-origin: top`, brillo único con `background-clip: text`, todo dentro de `prefers-reduced-motion: no-preference`, y reposo idéntico a hoy. — *reposo idéntico a `main` por píxel; `--metric-shine` en `global.css`*
- [x] **CLS:** reservar el ancho de cada cifra y medirlo con `PerformanceObserver` (`layout-shift`) durante el conteo, a 360 y 1.366 px. — *0 a 360 y 1.366 px, `es`/`en`, claro y oscuro, con el build final*
- [x] **Controles en `verify:seo`:** las 5 cifras de Inicio salen en el HTML con su valor final por idioma (`+10`, `+3`, `+150`, `+10`, `+2.000` / `+2,000`); la copia visual lleva `aria-hidden="true"`; cada cifra tiene `data-value` numérico igual a su valor; la CSP sigue cuadrando con los scripts en línea. Probar que cada control falla ante un caso roto. — *1.425 de 1.425; cada control nuevo y el adaptado fallaron ante su caso roto*
- [x] **Revisión visual** con el protocolo de la épica, más: scroll lento y rápido, recarga con la franja ya a la vista, pestaña oculta durante el conteo, movimiento reducido, sin JavaScript, vista de impresión y lector de pantalla (NVDA o VoiceOver) leyendo las 5 cifras. — *Chromium en local y revisión de Felipe (22-12-2026). Recarga, pestaña congelada, movimiento reducido, sin JavaScript e impresión emulada comprobados; lector de pantalla real pendiente*
- [x] **Medición:** PageSpeed Insights de `/es/` y `/en/` en producción después del merge, con `scripts/psi.mjs`, contra la línea base del 16-11-2026 y la medición de E210-I01 (08-12-2026). — *22-12-2026: 100 en móvil y escritorio en ambas; LCP 1,07 s (`/es/`) y 1,05 s (`/en/`) en móvil, 0,38 s y 0,40 s en escritorio; CLS 0 en móvil y 0,0004 en escritorio; TBT 0 ms. Una corrida por página y estrategia*
- [x] **Bloques para `DESIGN.md`** en la bitácora. — *en la bitácora (7.8, 8 y 9); los aplica Felipe*

## Archivos previstos
- `src/components/home/StatsBand.astro` (marcado, CSS y carga del script).
- `src/scripts/stats-count.ts` (nuevo).
- `scripts/verify-seo.mjs` (controles nuevos).
- `public/_headers` solo si cambia un hash (lo pega Felipe).

## Criterios de aceptación (verificables)
- [x] Con soporte y sin movimiento reducido, al bajar hasta la franja las 5 cifras cuentan desde cero hasta su valor, escalonadas de izquierda a derecha; los separadores se dibujan de arriba abajo con su cifra; al terminar, un brillo cruza cada número una sola vez. En `/es/` y `/en/`, claro y oscuro, a 360, 768, 1.366 y 1.920 px. — *matriz en 360, 768, 1.366 y 1.920 px antes de los ajustes; 360 y 1.366 px con el build final*
- [x] El efecto corre una sola vez por carga de página; subir y volver a bajar no lo repite. — *al volver a la franja no se repite*
- [x] Al terminar, las cifras, los colores y los separadores quedan idénticos a `main` (comparación por píxel en reposo). — *capturas iguales a `main` byte a byte*
- [x] Con `prefers-reduced-motion: reduce`, sin JavaScript, al imprimir y al cargar con la franja ya a la vista, las cifras se ven con su valor final y sin movimiento. — *valores finales y quietos; impresión corregida con AT-178 (emulada)*
- [ ] El HTML del build trae las 5 cifras finales con el separador de miles de cada idioma; un lector de pantalla lee el valor final y no los pasos del conteo. — *HTML y árbol de accesibilidad comprobados; falta el lector de pantalla real*
- [x] CLS 0 durante el conteo, medido con `PerformanceObserver` a 360 y 1.366 px. — *`PerformanceObserver`*
- [x] Script del conteo de 1 KB o menos minificado y comprimido; sin dependencias nuevas; hoja del componente bajo 4 KB (AT-165). — *643 B con gzip; CSS del componente 3.730 B; sin dependencias*
- [x] PageSpeed de `/es/` y `/en/` en producción sin regresión: 99 o más en móvil y 100 en escritorio, CLS 0, TBT 0 ms y LCP sin empeorar frente a la línea base. — *cumple; el CLS de escritorio (0,0004) es el mismo de la línea base*
- [x] La aparición al hacer scroll de ADR-129 sigue igual (opacidad, 12 px, escala y escalonado). — *mismos `opacity`, `translate` y `scale` que `main`*
- [x] `pnpm build`, `pnpm check`, `pnpm lint`, `pnpm format:check`, `pnpm verify`, `pnpm check:i18n`, `pnpm verify:seo` y `pnpm check:redirects` sin errores. — *los 8 sin errores con el build final*
- [x] Cumple la Definition of Done global. — *Core Web Vitals medidos en producción (laboratorio) el 22-12-2026*

## Verificación
- Comandos de arriba.
- Navegador de ADR-109 en local (`pnpm build && pnpm preview`): emulación de movimiento reducido, de impresión y de JavaScript desactivado; `PerformanceObserver` para CLS; pestaña Rendimiento durante el conteo para confirmar que no hay tareas largas.
- Capturas en mitad del conteo y en reposo (no se versionan).

## ADR a registrar (texto para `decisiones.md`)

### ADR-134 · Conteo de las cifras de Inicio con barras doradas y brillo, en JavaScript puro (sustituye en parte a ADR-129 y a `DESIGN.md` 8)
- **Contexto:** E210-I06. Felipe quiere que las cifras de «Trayectoria profesional · Resumen» en Inicio tengan una animación elegante y llamativa sin perder el rendimiento actual (línea base del 16-11-2026: 99 en móvil y 100 en escritorio, LCP 1,68 s y 0,47 s, CLS 0, TBT 0 ms; ADR-015). ADR-129 dejó las cifras con aparición al hacer scroll solo con CSS y «sin JavaScript», y `DESIGN.md` 8 no incluye el conteo de cifras entre las animaciones permitidas. Se compararon una isla React (el proyecto no usa React; unos 45 KB de runtime más la hidratación), una solución solo con CSS (`@property` y `counter()`: el número queda en un pseudoelemento, mal para lectores de pantalla y sin separador de miles por idioma) y JavaScript puro con mejora progresiva, como `typewriter.ts`. Felipe vio las tres variantes del efecto en una vista previa (21-12-2026).
- **Decisión (de Felipe, 21-12-2026):**
    - las 5 cifras de `StatsBand` **cuentan de 0 a su valor** una sola vez por carga de página, cuando la franja entra en pantalla, con *expo out* y escalonadas de izquierda a derecha; todas duran lo mismo;
    - mientras cuentan, **los separadores dorados se dibujan de arriba abajo** (`scale` del pseudoelemento) y, al terminar cada conteo, **un brillo dorado cruza el número una sola vez**; no hay bucles;
    - **JavaScript puro (ES6+)** en un `<script>` de Astro, sin dependencias, con un presupuesto de 1 KB minificado y comprimido;
    - **mejora progresiva:** el HTML del build trae el valor final; el conteo se dibuja en una copia visual `aria-hidden` y el valor real queda para lectores de pantalla; sin JavaScript, con `prefers-reduced-motion: reduce`, al imprimir o con la franja ya a la vista al cargar, no hay animación;
    - **sin CLS:** el ancho de cada cifra queda reservado durante el conteo;
    - la aparición al hacer scroll de ADR-129 se mantiene y el conteo se suma a ella.
- **Sustituye en parte:** ADR-129 en «sin JavaScript» para las cifras de `StatsBand` (el resto de ADR-129 sigue vigente, incluidas las cifras de `ReufClosing` y `Achievements`, que siguen solo con CSS); `DESIGN.md` 8 en la lista de animaciones permitidas, que suma este conteo. ADR-045 (sin AOS) sigue vigente.
- **Consecuencias:** Felipe aplica en `DESIGN.md` 8 (y 7.8 si corresponde) los bloques de la bitácora (ADR-033). Si cambia un hash de la CSP, Felipe pega el `public/_headers` nuevo (ADR-092). Otra franja de cifras que quiera el mismo efecto necesita su propia iteración y una nota en este ADR. E220 corre su numeración tentativa desde ADR-135.
- **Origen:** E210-I06, decisión de Felipe, 21-12-2026. **Estado:** Propuesta (pasa a Aceptada cuando Felipe la apruebe al iniciar la iteración).

## Bloque propuesto para `DESIGN.md` 8 (lo aplica Felipe, ADR-033)
- En **Permitido**, agregar al final: «el conteo de las cifras de `StatsBand` en Inicio, con sus separadores que se dibujan y un brillo único al terminar (ADR-134)».
- Agregar después de la excepción de ADR-121: «**Conteo de cifras (ADR-134):** las 5 cifras de `StatsBand` cuentan de 0 a su valor una sola vez, cuando la franja entra en pantalla (unos 1,5 s, *expo out*, escalonado de unos 140 ms); los separadores se dibujan de arriba abajo y un brillo dorado cruza cada número una vez al terminar. JavaScript puro, sin dependencias. El valor final está siempre en el HTML; el conteo es una copia visual `aria-hidden`. Sin CLS.»
- En **Con `prefers-reduced-motion: reduce`**, agregar: «las cifras de Inicio no cuentan y los separadores y el brillo no se animan».
- En el mapa de elementos animados, fila Inicio: «`StatsBand` (cifras, escalonadas, con conteo, barras y brillo, ADR-134); encabezado de `Testimonials`».

## Riesgos y notas
- **Doble animación:** el conteo coincide con la aparición de ADR-129. Si el conjunto se siente recargado, el ajuste es el umbral del disparo (que el conteo empiece cuando la aparición casi terminó), sin ADR nuevo.
- **Brillo en tema claro:** el dorado sobre `band` claro tiene poco contraste durante el instante del brillo. Se decide en la revisión si se usa `gold-deep` en claro.
- **CSP:** un script en línea nuevo cambia los hashes; `verify:seo` lo detecta y el `_headers` nuevo depende de Felipe antes del merge.
- **Valores pequeños:** +3 y +10 cuentan pocos pasos; por eso todas las cifras tienen la misma duración.
- **Numeración:** esta iteración toma ADR-134, que la tabla tentativa de E220 tenía como punto de partida (`registro-log.md`, pendientes de E210-I05). E220 se corre desde ADR-135 (corregido el 22-12-2026: desde ADR-136, porque ADR-135 lo tomó E210-I07). Esta iteración no reserva hallazgo; si necesita uno, toma el siguiente libre al ejecutarse (hoy AT-178) y E220 se corre al siguiente (lo usó: E220 queda desde AT-179).

## Cierre (22-12-2026)
- **Ajustes de la revisión de Felipe:** curva ease-out cúbica; brillo `gold-deep` en claro (5,53:1) y `gold` en oscuro (7,92:1); la cifra sigue alineada a la izquierda mientras cuenta.
- **Momento en que cada cifra llega a su valor** (desde el inicio de su propio conteo; el brillo parte a los 1,50 s): +10 certificaciones 0,96 s · +3 0,69 s · +150 1,30 s · +10 años 0,98 s · +2.000 1,44 s. Desde el disparo, con el escalonado: 0,96 · 0,83 · 1,58 · 1,40 · 2,00 s.
- **Sumados a la iteración por decisión de Felipe** (en `ad86e6b`, sin editarlos aquí): el PDF nuevo del CV, `public/static/CV_Felipe_Cuevas_2026.pdf` (337.554 → 332.360 B), y `src/assets/badges/claude_developer_professional.png` (600 × 600 px, 73.129 B). La insignia aún no se usa (la usa E210-I07); el build ya la copia a `/_astro/` porque Educación importa toda la carpeta.
- **Hallazgo:** AT-178, resuelto.

## Cierre obligatorio
- [x] Actualizar estado en este archivo, en `epica.md`, en `_planificacion/README.md` y en `00_producto/registro-log.md` (incluida la línea de E220: ahora se corre desde ADR-135)
- [x] Registrar hallazgos nuevos en `auditoria-tecnica.md` y decisiones nuevas en `decisiones.md`
- [x] Escribir la bitácora en `99_bitacora/`
- [x] Sugerir mensaje de commit (máx. 200 caracteres)
