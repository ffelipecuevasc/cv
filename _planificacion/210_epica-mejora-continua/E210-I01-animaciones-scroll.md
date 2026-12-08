# E210-I01 · Animaciones de aparición y salida al hacer scroll, solo con CSS y Tailwind
- **Estado:** [x] Terminada (08-12-2026; PageSpeed Insights en producción hecho el 08-12-2026, sin regresión)
- **Épica:** E210 · Mejora continua · **Tipo:** Mejora · **Prioridad:** P1 · **Tamaño:** M (transversal: toca casi todas las páginas)
- **Depende de:** E210-I00 · **Hallazgos que cierra:** — (registra AT-171) · **ADR relacionados:** ADR-004, ADR-015, ADR-016, ADR-045, ADR-092, ADR-110, ADR-115, ADR-121, ADR-127; registra ADR-129

> Estados posibles: [ ] Pendiente · [~] En curso · [x] Terminada · [!] Bloqueada

## Objetivo
Que algunos elementos importantes de cada página **aparezcan al entrar en pantalla y se desvanezcan al salir** mientras el visitante hace scroll, de forma elegante y discreta, **sin JavaScript nuevo**: solo CSS, con los mecanismos de Tailwind CSS v4 (tema, utilidades y variantes) y las animaciones vinculadas al scroll del navegador. Ejemplo pedido por Felipe: las cifras de «Trayectoria profesional · Resumen» en Inicio.

## Decisiones de Felipe (07-12-2026)
- **Amplitud moderada:** opacidad y hasta 12 px de desplazamiento vertical; en las cifras, además, escala de 0,98 a 1. Sin desenfoque (`blur`), sin parallax y sin giros.
- **Entrada y salida:** los elementos aparecen al entrar y se desvanecen al salir.
- **Solo elementos importantes**, no todo: el mapa de la tarea 1 propone cuáles y Felipe lo aprueba antes de programar.
- **Sin JavaScript** para no sumar peso ni trabajo al hilo principal.

## Qué ofrece Tailwind CSS v4.3 (documentación oficial, leída el 07-12-2026)
- **Utilidades de animación incluidas:** `animate-spin`, `animate-ping`, `animate-pulse`, `animate-bounce` y `animate-none`, más `animate-[<valor>]` y `animate-(<variable>)`. Las cuatro primeras son animaciones **en bucle**, pensadas para cargas e insignias: ninguna sirve para aparecer al hacer scroll y `DESIGN.md` 8 prohíbe los bucles salvo excepciones con ADR. **No se usan.**
- **Animaciones propias:** se declaran en `@theme` con una variable `--animate-<nombre>` y su `@keyframes` dentro del mismo bloque; así Tailwind genera la utilidad `animate-<nombre>` y solo emite el `@keyframes` si se usa.
- **Utilidades propias:** `@utility <nombre> { … }` crea una clase que funciona con todas las variantes (`lg:`, `dark:`, `motion-safe:`…).
- **Variantes útiles:** `motion-safe:` (`prefers-reduced-motion: no-preference`), `motion-reduce:`, `supports-[…]:` (`@supports`), `not-supports-[…]:`, `noscript:` (`scripting: none`), `print:` y `starting:` (`@starting-style`).
- **Lo que Tailwind no trae:** la documentación de animación de v4.3 no menciona `animation-timeline` ni `animation-range`. Esas propiedades se escriben como CSS dentro de una `@utility` propia o como propiedad arbitraria (`[animation-timeline:view()]`). Existen plugins de terceros para esto, pero **no se agregan** (dependencia nueva sin ADR, y uno de ellos es para Tailwind v3).

## Qué ofrece la plataforma (verificado en la web el 07-12-2026)
- Las **animaciones vinculadas al scroll** (`animation-timeline: view()` y `scroll()`, más `animation-range`) corren en el hilo del compositor, sin JavaScript.
- Pasaron a **Baseline «newly available»** con Firefox 159 (27-10-2026): Chrome y Edge desde 115, Safari desde 26 y Firefox desde 159. Un navegador anterior no las entiende: por eso todo va dentro de `@supports`, y sin soporte el contenido se ve quieto y completo (mejora progresiva).
- Buenas prácticas de Chrome: detectar soporte con `@supports ((animation-timeline: view()) and (animation-range: entry))` y declarar `animation-timeline` **después** del atajo `animation`, porque el atajo lo reinicia.

## Contexto del proyecto (evidencia)
- `DESIGN.md` 1.5 y 8 prohíben hoy las «animaciones de entrada al hacer scroll en Inicio» y limitan los desplazamientos a 2–4 px; 11.11 a 11.15 repiten «sin AOS ni animaciones de entrada» en Recursos, Contacto, Agradecimiento, Privacidad y 404. Por eso esta iteración **necesita ADR-129** antes de programar.
- ADR-127 (26-11-2026) retiró `src/scripts/reveal.ts` (`IntersectionObserver`) porque ninguna página lo usaba, y pide un ADR nuevo si una página necesita aparición al hacer scroll. Esta iteración no lo revive: la técnica nueva no usa JavaScript.
- Tokens de movimiento en `src/styles/global.css:85-92` (`--duration-*`, `--ease-out-soft`, `--ease-expo-out`) dentro de `@theme static`.
- Regla global de movimiento reducido en `src/styles/global.css:211-218`: fuerza `animation-duration: 0.01ms !important` y `animation-iteration-count: 1`. **Inferido, no verificado:** en una animación vinculada al scroll la duración en tiempo no decide el avance, así que esa regla podría no apagarla. Por eso las animaciones nuevas se escriben **solo dentro de** `prefers-reduced-motion: no-preference` (AT-171).
- CSP estricta con hashes para los scripts en línea (ADR-092, `public/_headers`): como no hay scripts nuevos, no cambia ningún hash.
- AT-165: el CSS propio de una página no debe pasar de 4 KB para seguir insertándose en el HTML. La utilidad va en la hoja global, no en los componentes.

## Técnica propuesta (boceto orientativo: el agente la ajusta con el código a la vista)
1. En `@theme` de `src/styles/global.css`, dos animaciones propias con sus `@keyframes`: una de **entrada** (de opacidad 0 y `translate: 0 12px` a reposo) y una de **salida** (de reposo a opacidad 0 y `translate: 0 -12px`), y una variante para cifras con `scale: 0.98`. Se usan `translate` y `scale` (propiedades individuales) para no pisar `transform` de otros componentes.
2. Una utilidad propia (nombre sugerido `scroll-reveal`, y `scroll-reveal-figure` para cifras) que solo aplica la animación dentro de `@media (prefers-reduced-motion: no-preference)` y `@supports ((animation-timeline: view()) and (animation-range: entry))`, con:
   - dos animaciones en paralelo (entrada y salida), `animation-timeline: view(), view()` y `animation-range: entry 0% entry 100%, exit 0% exit 100%` (rango de cada una por separado, para no depender de nombres de rango dentro de `@keyframes`);
   - curva `linear` (en una animación vinculada al scroll, la curva la pone el gesto del usuario) o `--ease-out-soft` si se ve mejor; se decide en la revisión.
3. **Escalonado** en grupos (cifras, tarjetas): una variable por elemento (por ejemplo `--reveal-index`) que adelanta un poco el inicio del rango de cada uno. Sin `nth-child` largos.
4. `@media print`: sin animación (todo visible al imprimir).
5. Se aplica en el marcado con la clase, en los componentes de la tarea 1. Nada se oculta por defecto: si la animación no corre, el elemento está en reposo y visible.

Ejemplo ilustrativo (**no es código del proyecto**; solo muestra la forma):
```css
@utility scroll-reveal {
  @media (prefers-reduced-motion: no-preference) {
    @supports ((animation-timeline: view()) and (animation-range: entry)) {
      animation: var(--animate-reveal-in), var(--animate-reveal-out);
      animation-timeline: view(), view();
      animation-range: entry 0% entry 100%, exit 0% exit 100%;
    }
  }
}
```
**No verificado:** que Tailwind 4.3.3 acepte `@media` y `@supports` anidados dentro de `@utility`. Si no los acepta, la utilidad se escribe como CSS normal en la hoja global con el mismo resultado.

## Mapa de elementos (propuesta para aprobar en la tarea 1)
Criterio: solo bloques que dan identidad a la sección, nunca lo que está en la primera pantalla al cargar.

| Página | Se anima | No se anima (motivo) |
|---|---|---|
| Inicio | Las 5 cifras de `StatsBand` (variante cifra, escalonadas) y el encabezado de Testimonios | Hero (primera pantalla, LCP y ADR-016); tarjetas del carrusel (su contenedor se desplaza en horizontal: `view()` tomaría el carril como contenedor) |
| Educación | Piezas del mosaico de formación, encabezados de las franjas de certificaciones y panel de cifras REUF | Cabecera |
| Experiencia | Tarjetas de hito de la línea de tiempo y tarjetas de perfiles | Punto vivo (ADR-115), cabecera |
| Desarrollador | Entradas de aspectos técnicos, cada categoría del muro (el bloque, no cada mosaico) y tarjetas del portafolio | Cabecera; los filtros del portafolio deben seguir funcionando igual |
| Docente | Franjas por institución, tarjetas de asignaturas y cargos especiales | Cabecera |
| Instructor | Piezas del mosaico de cursos, hitos de planes SENCE y tarjetas de relatoría | Cabecera |
| Talento Digital | Franjas de bootcamp y las 3 cifras de Logros (variante cifra) | Cabecera |
| Foro | Los 3 pasos y las 4 categorías | Conversación (iframe de Giscus), cabecera |
| Recursos | Tarjetas del catálogo de rutas y bloques de temática | Cabecera |
| Página de ruta | — | Índice pegajoso y etapa elegida con `:target`: cualquier animación competiría con la navegación |
| Contacto | Los 4 canales | Formulario, botón con trazo (ADR-121) y Calendly |
| Privacidad, Agradecimiento y 404 | — | Documento y confirmación centrada: `DESIGN.md` 11.13 a 11.15 los quieren sin animación |
| Artículo de especs (E210-I02) | Lo decide E210-I02 con esta misma utilidad | — |

## Alcance
- ADR-129 aprobado por Felipe antes de programar.
- Utilidad o utilidades de animación en la hoja global, con movimiento reducido, soporte e impresión resueltos.
- Aplicación en los componentes del mapa aprobado, en `/es/` y `/en/`.
- Comprobación de AT-171 (regla global de movimiento reducido frente a animaciones vinculadas al scroll).
- Bloques de `DESIGN.md` 1.5, 8 y las líneas «sin animaciones de entrada» de 11.x para Felipe.

## Fuera de alcance
- JavaScript nuevo, `IntersectionObserver` o volver a `reveal.ts`.
- Dependencias nuevas (plugins de Tailwind para scroll incluidos).
- Animaciones en bucle, parallax, animaciones del fondo o de las texturas (puntos, curvas de nivel).
- Cambiar el hero, la navbar, el logotipo o el barrido del cambio de tema.

## Tareas
- [x] **Diseño de la solución (esperar el visto bueno de Felipe):** confirmar el mapa de elementos, la amplitud (12 px y escala 0,98), el rango de entrada y salida y el nombre de las utilidades. Si ayuda, mostrar una demostración en local en dos páginas (Inicio y Foro) antes de aplicarla al resto.
- [x] **Registrar ADR-129** con el texto de abajo, ajustado a lo aprobado.
- [x] **Utilidad:** animaciones en `@theme`, utilidad propia con `motion-safe` y `@supports`, escalonado y regla de impresión, en `src/styles/global.css`.
- [x] **AT-171:** comprobar con `prefers-reduced-motion: reduce` emulado en el navegador (ADR-109) que ningún elemento se mueve ni cambia de opacidad al hacer scroll. Registrar el resultado en el hallazgo.
- [x] **Aplicación** en los componentes del mapa aprobado.
- [x] **Controles:** si `verify:seo` mide el tamaño de las hojas o la cantidad de hojas por página, comprobar que nada sube de su tope; agregar una comprobación de que la utilidad solo existe dentro de `prefers-reduced-motion: no-preference` y de `@supports`, y probar que falla ante un caso roto.
- [x] **Revisión visual** con el protocolo de la épica, más: scroll lento y rápido, subir y bajar, un navegador sin soporte (o el soporte desactivado) y la vista de impresión.
- [x] **Medición:** PageSpeed Insights de Inicio, Desarrollador y Foro en producción después del merge, comparado con la línea base de E190-I04. Hecho el 08-12-2026 (dicho por Felipe): `/es/` 99 y 100, LCP 1,7 s y 0,5 s; `/es/desarrollador/` 99 y 100, LCP 1,7 s y 0,5 s; `/es/foro/` 99 y 100, LCP 1,7 s y 0,5 s, CLS 0,001 en móvil. Sin regresión; detalle en la bitácora (sección del 08-12-2026, cierre de PageSpeed). Registra AT-174.
- [x] **Bloques para `DESIGN.md`** en la bitácora (1.5, 8 y 11.x).

## Archivos previstos
- `src/styles/global.css` (utilidad, animaciones y regla de impresión).
- Componentes del mapa aprobado, por ejemplo `src/components/home/StatsBand.astro`, `src/components/forum/StepsBand.astro`, `src/components/contact/ChannelsBand.astro`, `src/components/resources/RouteCatalog.astro` y `ThemeGrid.astro`, y los de Educación, Experiencia, Desarrollador, Docente, Instructor y Talento Digital.
- `scripts/verify-seo.mjs` si se suma la comprobación.

## Criterios de aceptación (verificables)
- [x] En un navegador con soporte, cada elemento del mapa aparece al entrar en pantalla y se desvanece al salir, en `/es/` y `/en/`, claro y oscuro, a 360, 768, 1.366 y 1.920 px.
- [x] En Inicio, las 5 cifras aparecen escalonadas con opacidad, 12 px de desplazamiento y escala de 0,98 a 1.
- [x] Con `prefers-reduced-motion: reduce`, nada se mueve ni cambia de opacidad al hacer scroll.
- [x] Sin soporte de `animation-timeline`, sin JavaScript y al imprimir, todo el contenido se ve completo y quieto.
- [x] El hero, la primera pantalla de cada página y la matriz sin scroll de ADR-016 no cambian.
- [x] Cero scripts nuevos y cero hashes nuevos en `public/_headers`; sin dependencias nuevas.
- [ ] CLS 0 en las páginas tocadas; LCP y TBT sin regresión frente a la línea base de E190-I04.
- [x] El foco con teclado sigue visible y ningún control queda transparente mientras recibe el foco (una tarjeta que entra con foco no debe quedar a medio aparecer).
- [x] `pnpm build`, `pnpm check`, `pnpm lint`, `pnpm format:check`, `pnpm verify`, `pnpm check:i18n`, `pnpm verify:seo` y `pnpm check:redirects` sin errores.
- [ ] Cumple la Definition of Done global.

## Verificación
- Comandos de arriba.
- Navegador de ADR-109 en local: emulación de movimiento reducido, de impresión y de JavaScript desactivado.
- Capturas en la mitad del rango de entrada para comprobar la amplitud (no se versionan).

## ADR a registrar (texto para `decisiones.md`)

### ADR-129 · Animaciones de aparición y salida al hacer scroll con CSS (sustituye en parte a ADR-127 y a `DESIGN.md` 1.5 y 8)
- **Contexto:** E210-I01. Felipe quiere que los elementos importantes de cada página aparezcan y se desvanezcan al hacer scroll, sin sumar JavaScript. `DESIGN.md` prohíbe las animaciones de entrada al hacer scroll en Inicio y limita el desplazamiento a 2–4 px; ADR-127 retiró la utilidad con `IntersectionObserver` y pide un ADR nuevo para volver a tener aparición al hacer scroll. Las animaciones vinculadas al scroll son Baseline desde el 27-10-2026 (Firefox 159).
- **Decisión (de Felipe, 07-12-2026):**
    - aparición y salida al hacer scroll **solo con CSS** (`animation-timeline: view()` y `animation-range`), declaradas con los mecanismos de Tailwind CSS v4 (`@theme` con `--animate-*` y `@utility`); sin JavaScript ni dependencias;
    - opacidad y hasta 12 px de desplazamiento vertical; en cifras, además, escala de 0,98 a 1; sin desenfoque, parallax ni bucles;
    - solo en los elementos del mapa aprobado en E210-I01; nunca en la primera pantalla de una página, en el hero, en controles pegajosos ni en iframes;
    - solo con `prefers-reduced-motion: no-preference` y con soporte del navegador; sin soporte, al imprimir o sin JavaScript, todo se ve en reposo.
- **Sustituye en parte:** ADR-127 en «si una página necesita aparición al hacer scroll, se vuelve a diseñar con un ADR nuevo» (este es ese ADR; no vuelve `reveal.ts`); `DESIGN.md` 1.5 y 8 en la prohibición de animaciones de entrada al hacer scroll en Inicio y en el tope de 4 px para estas animaciones; las líneas «sin animaciones de entrada» de `DESIGN.md` 11.11 y 11.12. ADR-045 (sin AOS) sigue vigente.
- **Consecuencias:** Felipe aplica en `DESIGN.md` los bloques de la bitácora (ADR-033). Una página nueva que quiera estas animaciones usa la misma utilidad y suma sus elementos al mapa en `DESIGN.md` 8.
- **Origen:** E210-I01, decisión de Felipe, 07-12-2026. **Estado:** Aceptada.

## Hallazgo a registrar (texto para `auditoria-tecnica.md`)

### AT-171 · La regla global de movimiento reducido podría no apagar las animaciones vinculadas al scroll
- **Severidad:** Media · **Estado:** Abierto (se verifica en E210-I01) · **Resuelve:** E210-I01
- **Evidencia:** `src/styles/global.css:211-218` reduce la duración de toda animación a 0,01 ms. En una animación con `animation-timeline: view()` el avance lo da el scroll, no el tiempo (inferido de la especificación; no verificado en los tres motores).
- **Mitigación prevista:** las animaciones de ADR-129 solo existen dentro de `prefers-reduced-motion: no-preference`, sin depender de la regla global.

## Riesgos y notas
- **LCP:** un elemento con opacidad baja al cargar puede retrasar el LCP. Por eso nada de la primera pantalla se anima.
- **Carrusel de testimonios:** `view()` usa el contenedor desplazable más cercano; en el carril horizontal el resultado no sería el esperado. Queda fuera del mapa.
- **Desarrollador:** los filtros del portafolio ocultan y muestran tarjetas; revisar que una tarjeta que vuelve a mostrarse no quede a medio animar.
- **Elegancia vs. ruido:** si al revisar todas las páginas el efecto se siente repetitivo, Felipe puede recortar el mapa en la misma iteración, sin ADR nuevo.

## Cierre obligatorio
- [x] Actualizar estado en este archivo, en `epica.md`, en `_planificacion/README.md` y en `00_producto/registro-log.md`
- [x] Registrar hallazgos nuevos en `auditoria-tecnica.md` y decisiones nuevas en `decisiones.md`
- [x] Escribir la bitácora en `99_bitacora/`
- [x] Sugerir mensaje de commit (máx. 200 caracteres)
