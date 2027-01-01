# E210-I19 · Privacidad: mapa de datos y barra de índice
- **Estado:** [x] Terminada (01-01-2027; en `main`, `9bcbd8b`)
- **Épica:** E210 · Mejora continua · **Tipo:** Mejora · **Prioridad:** P2 · **Tamaño:** M (2 componentes reescritos, un script nuevo, 3 logos, datos y esquema, 4 controles de `verify:seo`)
- **Depende de:** E210-I18 · **Hallazgos que cierra:** AT-195 y AT-196 (abiertos en la misma iteración) · **ADR relacionados:** ADR-033, ADR-035, ADR-069, ADR-087, ADR-092, ADR-129, ADR-131, ADR-134
- **Redactada:** 31-12-2026, sobre `main` en `6d0efa0`, a partir de la vista previa privada «Privacidad: dos propuestas de diseño» y de la elección de Felipe en el canal.

> Estados posibles: [ ] Pendiente · [~] En curso · [x] Terminada · [!] Bloqueada

## Objetivo
Que la política de privacidad deje de ser una página plana: que se entienda de un vistazo adónde van los datos y que se pueda recorrer en cualquier ancho. Hoy la cabecera no tiene figura, el índice no está numerado y, bajo 1.024 px, queda arriba y se pierde al bajar; las 9 secciones son bloques de texto iguales. **El texto de la política no cambia.**

## Decisión de Felipe (31-12-2026)
De 2 propuestas con vista previa compilada (A «Lectura guiada» y B «Mapa de datos») eligió la **B**, con un cambio: donde se nombra a Cloudflare, Google y GitHub van sus logos de marca en sus colores originales, solo en esta página. Los SVG son los que entregó Felipe.

## Alcance
1. **Cabecera** (`src/components/privacy/PrivacyHeader.astro`): banda (7.8) con retícula y borde inferior `border`. Desde 1.024 px, 5 + 7 columnas: a la izquierda el rótulo, el `<h1>`, la bajada, la ficha de versión y vigencia (sin cambios) y el aviso de que no es asesoría legal; a la derecha el **mapa de datos**, una `<nav>` «Mapa de tus datos» / «Map of your data»:
   - nodos «Tu navegador» (ícono `web`) → «felipecuevas.dev» (ícono `terminal`, línea dorada superior) → bus con Cloudflare, Google y GitHub; cada nodo es un enlace a su sección (`#navegador`, `#datos`, `#analitica`, `#agenda`, `#conversaciones`) con nombre y una línea de descripción;
   - los servicios llevan su logo sobre la placa de logo (`--tech-plate-bg`, ADR-069), 64 × 40 px, decorativo (`alt=""`);
   - bajo 1.024 px el mapa se apila bajo el texto, con conexiones verticales.
2. **Trazo único al cargar** (solo CSS, solo con `prefers-reduced-motion: no-preference`): las 2 conexiones se trazan (700 ms, *expo out*) y un punto `vibrant` recorre cada una una vez; luego el bus y los tramos de cada servicio, y los 3 servicios pasan de 35 % de opacidad y −4 px a reposo (escalonados 120 ms). Total, unos 2,2 s. Sin bucle y sin CLS. Al pasar, cada nodo sube 2 px con `shadow-card-hover` y borde `vibrant`.
3. **Barra de índice** (`src/components/privacy/PrivacyDocument.astro`): pegajosa a 76 px (bajo la barra del sitio), a todo el ancho, fondo `bg` al 92 % con desenfoque y borde inferior `border`. Una chip por sección (número en IBM Plex Mono y título; 44 px de alto), desplazable en horizontal si no cabe, con desvanecido en el borde derecho. La chip de la sección en lectura usa los colores del perfil activo (`--profile-current-bg` / `--profile-current-fg`). Debajo, una **línea de avance** de 2 px, `gold` → `vibrant`, que crece con la lectura (línea de tiempo de vista, solo CSS, con la doble guarda de ADR-129).
4. **Script del índice** (`src/scripts/privacy-index.ts`, mejora progresiva): `IntersectionObserver` que marca la chip con `aria-current="true"` y la sección con `data-reading`, y centra la chip activa moviendo solo la barra. La chip que recibe el foco de teclado se desplaza hasta verse completa; mientras la barra tiene ese foco no lleva desvanecido ni se recentra. Sin JavaScript, las anclas funcionan igual.
5. **Fichas**: una columna de hasta 920 px. Desde 768 px, número grande en contorno (Sora 3,5 rem, `text-stroke` `border-strong`) a la izquierda, que pasa a `vibrant` en la sección en lectura, en `:target` y al pasar; h2 en Sora 1,6 rem; chips de los servicios que participan (rótulo accesible «Servicios que participan»), con el logo en una placa de 22 px (Giscus, con el ícono `forum`); párrafos como hoy. Las claves del navegador van en una ventana ilustrativa (barra con 3 puntos y «localStorage», clave en `accent` y su texto). Los enlaces a terceros y el `mailto:` pasan a botones con contorno `border-strong` (44 px), que suben 2 px al pasar. Aparición al hacer scroll (ADR-129), sin salida, de la 2.ª a la 9.ª ficha.
6. **Logos** en `src/assets/privacy/` (`cloudflare.svg`, `google.svg`, `github.svg`), tal cual los entregó Felipe; `privacyLogo(nombre)` en `privacy-data.ts` los sirve como archivo (`?no-inline`).
7. **Datos y esquema** (`src/content/privacy/page.json`, `src/content.config.ts`): `header.map` (rótulo y 5 nodos con `kind`, `name`, `caption`, `section` y uno de `icon` o `logo`; la compilación falla si falta el SVG), `providersLabel` y `sections[].providers`.
8. **`verify:seo`:** 2 controles nuevos por idioma: el mapa tiene 5 nodos que llevan a secciones existentes, y lleva los 3 logos con `alt` vacío.
9. **CSP:** el script del índice queda en línea; su hash entra en `public/_headers` (bloque del LEEME, ADR-033).

## Fuera de alcance
- El texto de la política: `PRIVACY_POLICY_VERSION` sigue en `2026-12-27` y la validación de BL-08 sigue valiendo.
- La propuesta A (resumen en 4 frases, índice lateral con regla de avance).
- Los logos fuera de Privacidad: el resto del sitio sigue con sus íconos y logos actuales.

## Alta en la planificación (al empezar)
Esta entrega ya trae `epica.md`, `README.md` y `registro-log.md` con E210-I19 como pendiente, sobre `6d0efa0`. Si `main` cambió antes de empezar (otra iteración integrada), no los copies encima: suma a mano la fila, la línea de la lista y la nota de redacción, y toma el siguiente ID y ADR libres.

## Tareas
- [x] **Rama** `e210-i19-privacidad-mapa-de-datos` desde `main`, con autorización de Felipe.
- [x] **Estado** `[~] En curso` en este archivo, `epica.md`, `README.md` y `registro-log.md`.
- [x] **Cambios:** aplicar `E210-I19-insumos/E210-I19-propuesta-sobre-6d0efa0.patch` con `git apply`. Si no aplica, hacer los cambios del alcance a mano a partir del parche. El parche se borra de `E210-I19-insumos/` una vez aplicado.
- [x] **ADR-164:** registrar el texto de abajo en `decisiones.md` (verificar antes el último número).
- [x] **CSP:** Felipe pega en `public/_headers` el hash nuevo (bloque del LEEME). Si el hash del build no coincide, `pnpm verify:seo` imprime el esperado: se le entrega a Felipe.
- [x] **DESIGN.md:** Felipe aplica los bloques del LEEME (estado, 1, 8, 9, 11.2 y 11.14).
- [x] **Revisión visual** en local (ADR-109), en es y en, claro y oscuro, a 360, 768, 1.280 y 1.920 px: el mapa sin desbordes ni textos cortados; el trazo al cargar; la barra pegajosa bajo la barra del sitio, con la chip activa correcta al bajar y al usar el índice; la línea de avance; los logos legibles en ambos temas; teclado y foco en nodos, chips y botones; movimiento reducido (todo quieto y completo) y sin JavaScript (anclas sin resalte).
- [x] **Verificación** con los comandos de abajo.

## Criterios de aceptación (verificables)
- [x] La cabecera muestra el mapa con 5 nodos enlazados a sus secciones y los logos de Cloudflare, Google y GitHub en sus colores, sobre la placa, en es y en, claro y oscuro.
- [x] Las conexiones se trazan una sola vez al cargar; con movimiento reducido no hay trazo, punto ni línea de avance, y nada queda oculto.
- [x] La barra de índice queda fija bajo la barra del sitio en todos los anchos, marca la sección en lectura y lleva a cada ficha sin que el título quede tapado.
- [x] Sin JavaScript, el índice funciona con anclas y no hay contenido oculto.
- [x] El texto de las 9 secciones es idéntico al de `main` (mismo `page.json` salvo las claves nuevas).
- [x] `pnpm build`, `pnpm check`, `pnpm lint`, `pnpm format:check`, `pnpm test`, `pnpm verify`, `pnpm check:i18n`, `pnpm verify:seo` y `pnpm check:redirects` sin errores (con `public/_headers` actualizado).
- [x] Cumple la Definition of Done global. Sin dependencias nuevas. PageSpeed de Privacidad sin regresión frente a ADR-015.

## Verificación
- Comandos de arriba.
- Prueba previa del agente del canal (31-12-2026) sobre `6d0efa0` con el parche, en Node 22 y `--config.engine-strict=false`: los 9 comandos sin errores; 39 páginas; `verify:seo` 2.431 de 2.431 con el hash nuevo de la CSP (2.427 + 4 controles nuevos); `check:i18n` 481; `check:redirects` 344; `test` 86; `check` con 0 errores. Sin el hash, `verify:seo` da 2.430 de 2.431.
- Capturas con Chromium local (antes y después, 1.440 y 390 px, claro y oscuro, al abrir y leyendo «Agenda», y el trazo del mapa en `.webp`) en la carpeta del canal `privacidad-diseno/capturas/`.

## Riesgos y notas
- **CSP:** sin el hash en `public/_headers`, el script del índice no corre en producción: la página se ve igual, sin el resalte de la chip activa (mejora progresiva). La línea de avance y el trazo son CSS y no dependen de él.
- **Movimiento en la primera pantalla:** el trazo del mapa es la primera animación al cargar fuera del logotipo y del hero; por eso ADR-164 sustituye en parte el principio 5 y la sección 8 de `DESIGN.md`. No sienta precedente.
- **Logos de marca:** van solo en Privacidad, sin cambiar sus colores. El GitHub negro y el blanco interior de Cloudflare se ven gracias a la placa clara en ambos temas (`--tech-plate-bg`).
- **Barra pegajosa:** las fichas usan `scroll-margin-top` de 72 px además del `scroll-padding-top` de 76 px del `html`. Si cambia el alto de la barra, revisar ese valor y el margen del observador en el script.
- **Inglés (ADR-017):** «Map of your data», «Services involved» y las 5 descripciones del mapa, validados por Felipe (01-01-2027).
- **Numeración:** reserva ADR-164. Docente y el artículo de vibe coding tienen propuestas en curso sin ID fijo: la que se integre después toma el siguiente libre. Sin hallazgo reservado (hoy AT-195).

## Texto propuesto para ADR-164
```
## ADR-164 · Privacidad: mapa de datos, barra de índice pegajosa y logos de marca en colores originales (sustituye en parte a ADR-087 y a `DESIGN.md` 1, 8 y 11.14)
- **Contexto:** E210-I19. La política de privacidad era una página plana (ADR-087: documento con índice lateral, sin JavaScript ni animaciones). Felipe pidió revisar su diseño y comparó 2 propuestas en una vista previa compilada el 31-12-2026: A «Lectura guiada» y B «Mapa de datos».
- **Decisión:** se adopta la B: cabecera en banda con un mapa de datos (tu navegador, el sitio y los servicios de Cloudflare, Google y GitHub, cada nodo enlazado a su sección) cuyas conexiones se trazan una sola vez al cargar; barra de índice pegajosa con una chip por sección, la chip activa marcada por un script de mejora progresiva y una línea de avance de lectura en CSS; secciones en fichas numeradas con los servicios que participan; claves del navegador en una ventana ilustrativa; enlaces a terceros como botones con contorno. Cloudflare, Google y GitHub llevan sus logos de marca en colores originales sobre la placa de logo (ADR-069), solo en esta página (decisión de Felipe). El texto de la política no cambia.
- **Alternativas descartadas:** A «Lectura guiada» (resumen en 4 frases junto al título e índice lateral con regla de avance), más sobria pero sin ayuda para recorrer la página en el celular.
- **Consecuencias:** un script en línea más, cuyo hash Felipe pega en `public/_headers` (ADR-033). El trazo del mapa es una excepción acotada al principio 5 y a la sección 8 de `DESIGN.md` (movimiento en la primera pantalla al cargar), sin bucle, sin CLS y anulada con movimiento reducido; no sienta precedente. Las fichas de la 2.ª a la 9.ª entran en el mapa de aparición al hacer scroll. Felipe actualiza `DESIGN.md` (estado, 1, 8, 9, 11.2 y 11.14).
- **Origen:** decisión de Felipe en el canal, 31-12-2026. **Estado:** Aceptada.
```

## Resultado en local (31-12-2026)
Detalle en `99_bitacora/2026-12-31_E210-I19.md`. El parche aplicó limpio y los 9 comandos pasan (`verify:seo` 2.431 de 2.431). La revisión visual encontró 5 defectos del parche, corregidos solo con CSS (el script y su hash no cambian):
1. A 1.024 px el mapa se salía de la ventana (las tarjetas de servicios, cortadas).
2. Bajo 1.024 px la conexión se cortaba entre el sitio y el bus, y desde 1.024 px el bus sobraba 17 px.
3. A 320 y 360 px las chips largas quedaban cortadas al centrarse (número incluido).
4. Sin JavaScript, la barra de índice dejaba un hueco de 76 px por donde pasaba el texto.
5. En inglés a 1.920 × 950, la 2.ª ficha asomaba 3 px en la primera pantalla.

Quedaron abiertos AT-195 (fichas largas atenuadas al leerlas) y AT-196 (chip a medio ver al recibir el foco).

## Ajuste antes del merge (01-01-2027)
Sobre `2a4ef4a`. AT-195 (solo CSS, solo en Privacidad) y AT-196 (script) quedan resueltos, con 2 fallas más del script corregidas: el centrado de la chip activa y el recentrado con una chip enfocada. Felipe pegó el hash nuevo de la CSP; los 9 comandos pasan (`verify:seo` 2.431 de 2.431) y la revisión en local no encontró diferencias. La evidencia está en `auditoria-tecnica.md`.

## Cierre (01-01-2027)
En `main`, `9bcbd8b`. La lectura en producción de `/es/privacidad/` y `/en/privacy/` no encontró diferencias y PageSpeed dio 100 en las 16 mediciones. Felipe validó el inglés. Detalle en la bitácora.
