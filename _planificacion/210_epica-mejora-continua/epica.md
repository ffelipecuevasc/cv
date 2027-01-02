# E210 · Mejora continua
- **Prioridad de la épica:** P1 · **Estado:** [~] En curso (E210-I20, empezada el 01-01-2027; la última terminada, E210-I19, el 01-01-2027) · **Tipo:** épica permanente (nunca se cierra; ADR-128, aceptada el 08-12-2026 en E210-I00)
- **Creada:** 07-12-2026, a pedido de Felipe, sobre `main` en `b77a4fb` (cierre de E200 y limpieza de ADR-127).

> Estados posibles: [ ] Pendiente · [~] En curso · [x] Terminada · [!] Bloqueada

## Objetivo
Dar un lugar fijo, con las mismas reglas que el resto del plan, a todo el trabajo posterior a E200:
1. **Correcciones:** bugs y pendientes de iteraciones anteriores o que hoy viven fuera de toda épica (los `AT-###` abiertos y el backlog `BL-##`).
2. **Mejoras visuales o estructurales** que dicte Felipe.
3. **Funcionalidades y páginas nuevas** que dicte Felipe.

Todo cambio respeta `DESIGN.md`, los ADR vigentes y la Definition of Done global, en `es-CL` y `en-US` y en claro y oscuro.

## Por qué una épica permanente
- E200 cerró el 26-11-2026 (ADR-107) y desde entonces los pendientes quedan como «fuera de épica» en `registro-log.md` (AT-131, AT-157, AT-168, BL-02, BL-09, BL-10 y el retiro del proyecto Pages de reversa).
- ADR-056 descartó en su día una épica de arreglos porque duplicaba a E170; ADR-107 lo sustituyó en parte solo para E200. Una épica permanente necesita su propio ADR (ADR-128), que la registra E210-I00.

## Reglas de la épica (las fija ADR-128)
- **Nunca se cierra.** El estado de la épica es `[~] En curso` mientras tenga una iteración abierta y `[ ] Pendiente` cuando no. El contador de iteraciones del plan crece con cada iteración nueva.
- **Una iteración por encargo.** Cada pedido de Felipe o cada pendiente que se decida atacar se convierte en una iteración `E210-I<NN>` correlativa, con su archivo, criterios verificables y bitácora. Los IDs nunca se reutilizan ni se renumeran. Si una iteración no cabe en una sesión, se parte en un complemento (`E210-I<NN>b`), como E200-I14b.
- **Tres tipos de iteración**, que se indican en la tabla: `Corrección`, `Mejora` o `Nueva`.
- **Prioridad:** la fija Felipe. Por defecto, una corrección de seguridad o accesibilidad va antes que una mejora, y una mejora antes que una página nueva.
- **Las iteraciones cerradas y sus bitácoras no se editan** (se mantiene de ADR-056 y ADR-107).
- **Backlog de la épica:** los pendientes fuera de épica pasan a la tabla «Backlog de E210» de este archivo. `registro-log.md` sigue siendo la fuente única de verdad; esta tabla es su vista para la épica.

## Rama y despliegue (decisión de Felipe, 07-12-2026)
- **Rama corta por iteración**, creada desde `main` con autorización de Felipe (nombre sugerido: `e210-i<NN>-<slug>`). Nunca se trabaja en `main`.
- **Sin URL de preview:** `"preview_urls": false` sigue vigente (ADR-124, AT-155). La revisión visual se hace en local con `pnpm build && pnpm preview` y el navegador de ADR-109. No se toca `wrangler.jsonc`.
- **Merge:** Felipe mergea cada rama a `main` cuando aprueba la iteración; producción se verifica después del merge en `https://felipecuevas.dev`.
- Si una iteración necesitara preview pública, se decide con un ADR nuevo que sustituya en esa parte a ADR-124.

## Fuera de alcance
- Cambiar la barra de navegación contra `DESIGN.md` 2.1, el logotipo (sección 3) o la matriz sin scroll del hero (ADR-016) sin un ADR nuevo.
- Dependencias nuevas sin ADR (ADR-003 y regla 6 del proyecto).
- Cambios de despliegue que no ejecute Felipe (ADR-033).

## Páginas cubiertas
Todas (12 por idioma, las páginas de ruta, la 404 y las que se creen en la épica).

## Dependencias
E200 terminada (26-11-2026) y la limpieza de ADR-127 (`b77a4fb`, en `main`).

## Iteraciones
| ID | Iteración | Tipo | Prioridad | Tamaño | Depende de | Estado |
|---|---|---|---|---|---|---|
| [E210-I00](E210-I00-registro.md) | Registro de E210 y puesta al día documental tras E200 y ADR-127 (solo documentos) | Corrección | P0 | S | — | [x] Terminada (08-12-2026) |
| [E210-I01](E210-I01-animaciones-scroll.md) | Animaciones de aparición y salida al hacer scroll, solo con CSS y Tailwind | Mejora | P1 | M | E210-I00 | [x] Terminada (08-12-2026; PageSpeed de Inicio, Desarrollador y Foro hecho, sin regresión) |
| [E210-I02](E210-I02-recursos-ia-especs.md) | Recursos: categoría «Inteligencia Artificial» y artículo pedagógico de la SKILL especs | Nueva | P1 | M | E210-I01 | [x] Terminada (08-12-2026; mergeada en `0ac54cb`; PageSpeed del artículo hecho: 100 en móvil y escritorio) |
| [E210-I03](E210-I03-web-analytics.md) | Cloudflare Web Analytics: CSP, política de privacidad nueva y cierre de AT-168 | Mejora | P1 | S | E210-I02 | [x] Terminada (08-12-2026; verificada en producción: consola limpia, Recomendaciones 100; cierra AT-168) |
| [E210-I04](E210-I04-rediseno-articulo-especs.md) | Rediseño del artículo de la SKILL especs: cabecera 7 + 5, terminal ilustrativa y patrones nuevos (ADR-132) | Mejora | P1 | M | E210-I03 | [x] Terminada (09-12-2026; aprobada por Felipe en la Preview; abre AT-175; PageSpeed del artículo en producción hecho el 09-12-2026, sin regresión) |
| [E210-I05](E210-I05-instructor-logos-relatoria.md) | Instructor: logos de los bootcamps, experiencia destacada de Alun y relatorías nuevas (ADR-133) | Mejora | P1 | M | E210-I04 | [x] Terminada (10-12-2026; mergeada con su ajuste posterior en `b57fb8e`; abre AT-176; PageSpeed de Instructor pendiente) |
| [E210-I06](E210-I06-cifras-barras-brillo.md) | Inicio: conteo de las cifras del Resumen con barras doradas y brillo, en JavaScript puro (ADR-134) | Mejora | P1 | S | E210-I05 | [x] Terminada (22-12-2026; mergeada en `8cd0b68`; abre y resuelve AT-178; PageSpeed de Inicio hecho: 100 en móvil y escritorio, sin regresión) |
| [E210-I07](E210-I07-certificaciones-marco-unico.md) | Educación: franjas de certificaciones dentro de un marco único y Claude Certified Developer – Professional (ADR-135) | Mejora | P1 | M | E210-I05 | [x] Terminada (22-12-2026; revisada y aprobada por Felipe; mergeada en `c1b540a`; PageSpeed de Educación: 100 en móvil y escritorio, sin regresión; pendientes: lector de pantalla real, Safari y Firefox) |
| [E210-I08](E210-I08-seo-inicio-agentes-ia.md) | Inicio: SEO y posicionamiento como instructor de desarrollo con agentes de IA, con hreflang genéricos `es` y `en` (ADR-155) | Mejora | P1 | M | E210-I07 | [x] Terminada (28-12-2026; `main` en `3b79e96`; PageSpeed de Inicio: 100 en móvil y escritorio, CLS 0, sin regresión; pendientes en `registro-log.md`) |
| [E210-I09](E210-I09-educacion-formacion-jerarquia.md) | Educación: jerarquía de la Formación Académica en dos niveles, destacadas y panel (ADR-156) | Mejora | P1 | M | E210-I08 | [x] Terminada (28-12-2026; `main` en `4f30a14`; revisada por Felipe; PageSpeed de Educación sin regresión) |
| [E210-I10](E210-I10-seo-paginas-interiores.md) | SEO de las páginas interiores: Instructor orientado a la IA, enlaces internos y metadatos (ADR-157) | Mejora | P1 | M | E210-I09 | [x] Terminada (29-12-2026; `main` en `415db6a`; PageSpeed de Instructor y del artículo sin regresión; pendientes en `registro-log.md`) |
| [E210-I11](E210-I11-seo-titulos-mapa-palabras-clave.md) | Títulos y descripciones según el mapa de palabras clave: Capacitación, Asesoría de IA, Recursos, especs y Educación | Mejora | P1 | S | E210-I10 | [x] Terminada (29-12-2026; `main` en `38e8f1f`; ADR-158; producción comprobada; pendientes en `registro-log.md`) |
| [E210-I12](E210-I12-articulo-pearson-vue.md) | Artículo «Tu primer examen con Pearson VUE» y plantilla de artículo sin descarga | Contenido + diseño | P1 | M | E210-I11 | [x] Terminada (29-12-2026; `main` en `5d5aea8`; ADR-159; producción comprobada; PageSpeed 100 sin regresión; pendientes en `registro-log.md`) |
| [E210-I13](E210-I13-articulo-pearson-vue-lectura-visual.md) | Artículo de Pearson VUE para leer de un vistazo: avisos destacados, cifras clave y reglas, con los 2 detalles de la revisión de E210-I12 | Mejora | P1 | S | E210-I12 | [x] Terminada (29-12-2026; `main` en `73fcd8b`; ADR-160; producción comprobada; PageSpeed 100 en las 4 mediciones; pendientes en `registro-log.md`) |
| [E210-I14](E210-I14-ajustes-avisos-cifras.md) | Ajustes del artículo de Pearson VUE: aviso de atención sin verde oliva en oscuro y cifras clave en una línea | Mejora | P1 | XS | E210-I13 | [x] Terminada (29-12-2026; `main` en `e339ee8`; sin ADR nuevo; producción comprobada; PageSpeed 100 en las 4 mediciones; pendientes en `registro-log.md`) |
| [E210-I15](E210-I15-idioma-alcance-cv-ingles.md) | Idioma y alcance: CV en inglés, español e inglés con la hora de Chile y Estados Unidos en los servicios | Mejora | P1 | S | E210-I14 | [x] Terminada (29-12-2026; `main` en `a975919`; ADR-161; producción comprobada; PageSpeed 100 en las 4 categorías; pendientes en `registro-log.md`) |
| [E210-I16](E210-I16-coherencia-cv-sitio.md) | Coherencia de datos entre el sitio y los CV: CV en español e inglés rehechos, Alura, Alun, Desarrollador, INACAP, Skillnest, alumnos y cifra REUF de Educación | Corrección | P1 | S | E210-I15 | [x] Terminada (31-12-2026; `main` en `15c1669`; ADR-162; producción comprobada; PageSpeed 100 en las 4 categorías; pendientes en `registro-log.md`) |
| [E210-I17](E210-I17-ficha-certificaciones.md) | Ficha de credencial en el diálogo de certificaciones de Educación: insignia grande, categoría, emisor y fecha, habilidades como etiquetas y «Verificar credencial» como botón | Mejora | P2 | S | E210-I16 | [x] Terminada (31-12-2026; `main` en `7f4e0bc`; ADR-163; producción comprobada por HTTP y con navegador; PageSpeed 100 en las 16 mediciones; pendientes en `registro-log.md`) |
| [E210-I18](E210-I18-cierre-pendientes.md) | Cierre de pendientes: comentarios del código, comprobaciones en producción y cierres documentales | Corrección | P2 | XS | E210-I17 | [x] Terminada (31-12-2026; comentarios, ESLint y documentos; sin cambios visibles en el sitio) |
| [E210-I19](E210-I19-privacidad-mapa-de-datos.md) | Privacidad: mapa de datos en la cabecera, barra de índice pegajosa con avance de lectura, fichas numeradas y logos de Cloudflare, Google y GitHub en sus colores (ADR-164) | Mejora | P2 | M | E210-I18 | [x] Terminada |
| [E210-I20](E210-I20-privacidad-curvas-marcador-riel.md) | Privacidad: curvas de nivel en la cabecera, marcador en riel en las fichas y retiro de la retícula de las bandas (ADR-165) | Corrección | P2 | S | E210-I19 | [~] En curso |

Orden de ejecución: el de la tabla. E210-I02 va después de E210-I01 para que la página nueva nazca con la utilidad de animación ya definida y no haya que volver sobre ella. E210-I03 va después de E210-I02 (redactada el 08-12-2026): la CSP y la política de privacidad nueva salen en el mismo merge. E210-I06 (redactada el 21-12-2026) suma el conteo de las cifras de Inicio sobre la aparición al hacer scroll de E210-I01, que no cambia. E210-I07 (redactada el 22-12-2026) toca solo Educación y no depende de E210-I06: puede ejecutarse antes o después sin cambiar la numeración reservada. E210-I08 (redactada el 28-12-2026) toca Inicio y, por los hreflang, el `<head>` y el sitemap de todas las páginas; va después de E210-I07. E210-I09 (redactada el 28-12-2026) toca solo la formación de Educación; va después de E210-I08. E210-I10 (redactada el 28-12-2026) toca textos, enlaces y metadatos de las páginas interiores; va después de E210-I09. E210-I11 (redactada el 29-12-2026) toca títulos y descripciones de Capacitación, Asesoría de IA, Recursos, el artículo de especs y Educación; va después de E210-I10. E210-I12 (redactada el 29-12-2026) generaliza la plantilla de artículo y publica el primer artículo de la cola; va después de E210-I11. E210-I13 (redactada el 29-12-2026) reorganiza el cuerpo de ese artículo con avisos, cifras y reglas; va después de E210-I12. E210-I14 (redactada el 29-12-2026) corrige 2 detalles que dejó la revisión de E210-I13 en producción; va después de E210-I13. E210-I15 (redactada el 29-12-2026; antes, E210-I13 sobre `e5b3a9c`) suma el CV en inglés y dice el idioma y la hora de Chile en servicios y Contacto; va después de E210-I14. E210-I16 (redactada el 30-12-2026) deja iguales los datos del sitio y de los 2 CV, según la revisión y las decisiones de Felipe del 30-12-2026; va después de E210-I15. E210-I19 (redactada el 31-12-2026) rediseña la política de privacidad sin cambiar su texto; va después de E210-I18. E210-I20 (redactada el 01-01-2027) corrige 2 detalles de E210-I19 en Privacidad y deja las curvas de nivel como única textura de banda; va después de E210-I19.

**Cierre de E210-I19 (01-01-2027):** publicada en `main`, `9bcbd8b`. Totales en ese commit: 39 páginas, `verify:seo` 2.431, `check:i18n` 481, `check:redirects` 344 y `test` 86. Producción sin diferencias y PageSpeed 100 en las 16 mediciones de Privacidad. AT-195 y AT-196 resueltos; el siguiente libre es AT-197.

**Cierre de E210-I18 (31-12-2026):** comentarios del código al día, ESLint ignora `.playwright-mcp/`, y cierres de AT-131, AT-105, BL-05, BL-08 y del retiro del proyecto Pages. Totales: 39 páginas, `verify:seo` 2.427, `check:i18n` 481, `check:redirects` 344 y `test` 86. Sin AT nuevo: el siguiente libre sigue siendo AT-195. Detalle en `registro-log.md`.

**Cierre de E210-I17 (31-12-2026):** publicada en `main`, `7f4e0bc`. Totales en ese commit: 39 páginas, sitemap de 34 URL, `verify:seo` 2.427, `check:i18n` 481, `check:redirects` 344 y `test` 86. Sin AT nuevo: el siguiente libre sigue siendo AT-195.

**Cierre de E210-I16 (31-12-2026):** publicada en `main`, `15c1669`. Totales en ese commit: 39 páginas, sitemap de 34 URL, `verify:seo` 2.421, `check:i18n` 481, `check:redirects` 344 y `test` 86. Sin AT nuevo: el siguiente libre sigue siendo AT-195.

**Cierre de E210-I15 (29-12-2026):** publicada en `main`, `a975919`. Totales en ese commit: 39 páginas, sitemap de 34 URL, `verify:seo` 2.421, `check:i18n` 481, `check:redirects` 331 y `test` 86. Sin AT nuevo: el siguiente libre sigue siendo AT-195.

**Cierre de E210-I14 (29-12-2026):** publicada en `main`, `e339ee8`. Totales en ese commit: 39 páginas, sitemap de 34 URL, `verify:seo` 2.407, `check:i18n` 481, `check:redirects` 331 y `test` 86. Sin ADR ni AT nuevo: el siguiente libre sigue siendo AT-195.

**Cierre de E210-I13 (29-12-2026):** publicada en `main`, `73fcd8b`. Totales en ese commit: 39 páginas, sitemap de 34 URL, `verify:seo` 2.407, `check:i18n` 481, `check:redirects` 331 y `test` 86. Sin AT nuevo: el siguiente libre sigue siendo AT-195.

**Cierre de E210-I12 (29-12-2026):** publicada en `main`, `5d5aea8`. Totales en ese commit: 39 páginas, sitemap de 34 URL (32 indexables que no son Inicio), `verify:seo` 2.399, `check:i18n` 481, `check:redirects` 331 y `test` 86.

## Cola de artículos de Recursos (mapa de palabras clave, 29-12-2026)
Decisión de Felipe (29-12-2026): después de E210-I11, un artículo por iteración, en este orden. Cada uno se redacta como iteración propia cuando Felipe lo pida y con su experiencia; ninguno usa contenido de exámenes. Detalle en `E210-I11-insumos/mapa-temas-palabras-clave.md`.
1. Tu primer examen con Pearson VUE (certificaciones Claude): publicado el 29-12-2026 como E210-I12, con esquema, diseño y texto aprobados por Felipe.
2. Del vibe coding a la ingeniería con IA (a partir del PDF de la bóveda; confirmar que es material propio y adaptable).
3. AGENTS.md, CLAUDE.md y Skills: cómo darle contexto a un agente.
4. Lo que aprendí enseñando Claude Code a un equipo (necesita la experiencia de Felipe).
5. Claude y Gemini en la empresa: qué enseño con cada uno (necesita el criterio de Felipe).
- Java y agentes de IA queda fuera mientras el sitio no muestre esa experiencia.

## ADR previstos
| ADR | Tema | Iteración |
|---|---|---|
| ADR-128 | Épica permanente E210 · Mejora continua (sustituye en parte a ADR-056 y extiende la idea de ADR-107) | E210-I00 |
| ADR-129 | Animaciones de aparición y salida al hacer scroll con CSS (sustituye en parte a ADR-127, a la sección 8 y al principio 5 de `DESIGN.md`) | E210-I01 (registrado el 08-12-2026) |
| ADR-130 | Recursos: categoría «Inteligencia Artificial», enlaces internos y páginas de artículo de la bóveda (sustituye en parte a ADR-079 y ADR-122) | E210-I02 |
| ADR-131 | Cloudflare Web Analytics con inyección automática, CSP y política nueva (sustituye en parte a ADR-101 y ADR-092) | E210-I03 (reservado el 08-12-2026) |
| ADR-132 | Patrones del artículo de la bóveda: terminal ilustrativa, antes y después, flujo de pasos, medidor, dos caminos y definición destacada (sustituye en parte a ADR-115 y ADR-130) | E210-I04 (registrado el 09-12-2026, Tramo A) |
| ADR-133 | Instructor: logos de tecnología en los bootcamps, logos de instituciones y experiencia destacada en la relatoría (sustituye en parte a ADR-072 y ADR-073) | E210-I05 (registrado el 10-12-2026, Tramo A; cierre el 10-12-2026) |
| ADR-134 | Conteo de las cifras de Inicio con barras doradas y brillo, en JavaScript puro (sustituye en parte a ADR-129 y a `DESIGN.md` 8) | E210-I06 (reservado el 21-12-2026; aceptado el 22-12-2026) |
| ADR-135 | Educación: franjas de certificaciones dentro de un marco único y Claude Certified Developer – Professional (sustituye en parte a ADR-061, ADR-062 y ADR-114) | E210-I07 (reservado y aceptado el 22-12-2026) |
| ADR-155 | Inicio orientado a la IA agéntica y hreflang genéricos `es` y `en` (sustituye en parte a ADR-047, ADR-095 y ADR-098) | E210-I08 (reservado y aceptado el 28-12-2026) |
| ADR-156 | Educación: formación académica en dos niveles, destacadas y panel por institución (sustituye en parte a ADR-060) | E210-I09 (reservado y aceptado el 28-12-2026) |
| ADR-157 | `Course.inLanguage` de la ruta en `es-CL` (sustituye en parte a ADR-082) | E210-I10 (registrado y aceptado el 28-12-2026) |
| ADR-158 | El `<title>` del artículo de especs se toma de `seoTitle` (sustituye en parte a ADR-132) | E210-I11 (registrado y aceptado el 29-12-2026) |
| ADR-159 | Artículos de la bóveda sin descarga: figura de pase ilustrativo, banda de fases con curvas en abanico y lista de verificación (sustituye en parte a ADR-130 y ADR-132) | E210-I12 (registrado y aceptado el 29-12-2026) |
| ADR-160 | Bloques del cuerpo de los artículos para leer de un vistazo: aviso destacado en 4 tonos, cifras clave y reglas «haz esto / evita esto» | E210-I13 (registrado el 29-12-2026) |
| ADR-161 | CV por idioma, español e inglés con la hora de Chile, y Estados Unidos en los servicios (sustituye en parte a ADR-017, ADR-050 y ADR-057) | E210-I15 (registrado el 29-12-2026) |
| ADR-162 | Datos del sitio iguales a los del CV (sustituye en parte a ADR-066, ADR-067, ADR-070 y ADR-114) | E210-I16 (registrado el 30-12-2026) |
| ADR-163 | Ficha de credencial en el diálogo de certificaciones de Educación (complementa ADR-061 y ADR-135) | E210-I17 (registrado el 31-12-2026) |
| ADR-164 | Privacidad: mapa de datos, barra de índice pegajosa y logos de marca en colores originales (sustituye en parte a ADR-087, a ADR-129 y a `DESIGN.md` 1, 8, 9, 11.2 y 11.14) | E210-I19 (reservado y registrado el 31-12-2026; ajustado el 01-01-2027) |
| ADR-165 | Curvas de nivel como única textura de banda y marcador en riel en las fichas de Privacidad (sustituye en parte a ADR-113, ADR-114, ADR-129, ADR-164 y a `DESIGN.md` 1, 4.2, 4.4, 4.5, 7.8, 8, 11.2, 11.11, 11.14 y 11.16) | E210-I20 (reservado el 01-01-2027; registrado el 01-01-2027) |

**Hallazgos reservados:** AT-172 queda reservado para E210-I02 (reservado el 08-12-2026 en E210-I01, que registró AT-171 y AT-173); registrado el 08-12-2026 en el tramo A de E210-I02. El siguiente libre era AT-174; lo usó el cierre de PageSpeed de E210-I01 (08-12-2026). AT-175 quedó reservado para E210-I03 (08-12-2026), que no lo usó; pasa a E210-I04 (09-12-2026), que lo registró al cerrar (09-12-2026): el título de la tarjeta del artículo en `items.json` no coincide con el `<h1>` nuevo (M2 de la revisión previa). AT-176 quedó reservado para E210-I05 (10-12-2026), que lo registró al cerrar (10-12-2026): legibilidad de los logos de institución a 44 px y su fondo en tema oscuro (decisión de Felipe). AT-177 lo usó el ajuste posterior de E210-I05 (10-12-2026, tarjeta de Alun, `b57fb8e`). E210-I06 no reservó hallazgo y usó AT-178 (22-12-2026, barras a medio dibujar al imprimir; resuelto en la misma iteración). E210-I07 tampoco reserva hallazgo: si necesita uno, toma el siguiente libre al ejecutarse (al 22-12-2026, AT-179).

**E210-I02 (decisión de Felipe, 08-12-2026):** no se parte en `E210-I02b`; se hace en dos tramos (A · modelo y temática, B · página del artículo) con un solo merge al final. La temática usa el ícono genérico `ai-chip`, no el logo de Claude (ADR-130).

Los números se verifican contra `decisiones.md` al ejecutar cada iteración (en ese archivo los ADR no siempre están en orden). Al 07-12-2026 el último registrado es ADR-127 y el último hallazgo es AT-169. Al 21-12-2026 el último ADR registrado es ADR-133 y el último hallazgo es AT-177. Un número reservado aquí no lo usa otra iteración.

**ADR-134 para E210-I06 (21-12-2026):** la tabla tentativa de E220 se iba a correr desde ADR-134 (`registro-log.md`, pendientes de E210-I05). Como E210-I06 lo tomó, y ADR-135 lo tomó E210-I07, E220 se corre desde **ADR-136** (y desde **AT-179**); `registro-log.md` quedó actualizado al cerrar E210-I06 (22-12-2026).

**ADR-164 para E210-I19 (31-12-2026):** último ADR registrado al redactarla: ADR-163 (E210-I17; E210-I18 no registró ADR). E210-I19 no reserva hallazgo: si necesita uno, toma el siguiente libre al ejecutarse (hoy AT-195; AT-180 y AT-181 siguen reservados para E220). Si otra iteración redactada en paralelo (Docente, artículo de vibe coding) se integra antes, esta toma el siguiente ID y el siguiente ADR libres al empezar.

**ADR-165 para E210-I20 (01-01-2027):** último ADR registrado al redactarla: ADR-164 (E210-I19). E210-I20 no reserva hallazgo: si necesita uno, toma el siguiente libre al ejecutarse (hoy AT-197; AT-180 y AT-181 siguen reservados para E220). Si otra iteración redactada en paralelo (Docente, artículo de vibe coding) se integra antes, esta toma el siguiente ID y el siguiente ADR libres al empezar.

**E210-I20 implementada (02-01-2027):** en la rama `e210-i20-privacidad-curvas-riel` (`6cdebee`). Registra ADR-165 y abre AT-197 (corte momentáneo del riel mientras una ficha aparece), resuelto antes del merge: la aparición pasa al cuerpo de cada ficha. El siguiente libre es AT-198.

**Hallazgos de E210-I19 (31-12-2026):** registra AT-195 (fichas largas atenuadas al leerlas) y AT-196 (chip a medio ver al recibir el foco), los dos resueltos antes del merge (01-01-2027). El siguiente libre es AT-197.

**ADR-161 para E210-I15 (29-12-2026):** último ADR registrado al redactarla: ADR-160 (E210-I13; E210-I14 no registró ADR). E210-I15 no reserva hallazgo: si necesita uno, toma el siguiente libre al ejecutarse (hoy AT-195; AT-180 y AT-181 siguen reservados para E220).

**ADR-160 para E210-I13 (29-12-2026):** último ADR registrado al redactarla: ADR-159 (E210-I12). E210-I13 no reserva hallazgo: si necesita uno, toma el siguiente libre al ejecutarse (hoy AT-195; AT-180 y AT-181 siguen reservados para E220).

**ADR-156 para E210-I09 (28-12-2026):** último ADR registrado al redactarla: ADR-155 (E210-I08). E210-I09 no reserva hallazgo: si necesita uno, toma el siguiente libre al ejecutarse (hoy AT-195; AT-180 y AT-181 siguen reservados para E220).

**ADR-155 para E210-I08 (28-12-2026):** último ADR registrado al redactarla: ADR-154 (E240-I06). E210-I08 no reserva hallazgo: si necesita uno, toma el siguiente libre al ejecutarse (hoy AT-195; AT-180 y AT-181 siguen reservados para E220).

**ADR-135 para E210-I07 (22-12-2026):** E210-I07 toma ADR-135, así que E220 se corre desde **ADR-136**; `registro-log.md` quedó actualizado el 22-12-2026.

## Backlog de E210 (pendientes fuera de épica al 07-12-2026)
Copiados de `registro-log.md` y `auditoria-tecnica.md`. Cada uno se convierte en iteración solo cuando Felipe lo pide.

| Origen | Pendiente | Responsable | Nota |
|---|---|---|---|
| AT-131 | Sitemap sin enviar ni comprobar en Search Console | Felipe | Resuelto en E210-I18 (31-12-2026) |
| AT-157 | Giscus reenvía el tema al iframe con cada cambio de clase de `<html>` | Agente | Corrección candidata, tamaño S |
| AT-168 | La CSP bloquea Web Analytics (todas las páginas, no solo Agradecimiento) | — | Resuelto en E210-I03 (08-12-2026, ADR-131) |
| BL-02 | Node 24 → Node 26 | Agente + Felipe | Verificar primero Workers Builds |
| BL-09 | Artículos de la bóveda | Felipe + agente | Abierto: E210-I02 publicó el primero (`/es/recursos/articulos/especs/`) y dejó el modelo en `articles.json`; el resto sigue en backlog |
| BL-10 | HSTS a 6 meses | Felipe | Desde el 08-12-2026 (panel de Cloudflare) |
| ADR-037 | Retiro del proyecto Pages `felipe-cuevas-cv` y de su dominio en Turnstile | Felipe | Hecho; cerrado en E210-I18 (31-12-2026) |
| ADR-026 | Ramas viejas del remoto | Felipe | Pendiente: GitHub aún las lista (31-12-2026, E210-I18) |
| AT-173 | Elementos animados en la primera pantalla de ventanas de 1.080 px o más de alto | — | Aceptado por Felipe (08-12-2026); documentado en `DESIGN.md` 8 y ADR-129 |
| AT-170 | Desfase documental tras el cierre de E200 y ADR-127 | — | Resuelto: Felipe aplicó los bloques en `e53f470`; cierre en la auditoría (08-12-2026) |

### Otros `AT-###` con estado «Abierto» (revisados en E210-I00, 08-12-2026)
Método: `grep` de cada ID en `00_producto/auditoria-tecnica.md` buscando una entrada posterior que lo cierre. **Ninguno de los 25 tiene una entrada posterior que lo cierre**, así que todos siguen abiertos en la auditoría. «No verificado» significa que la iteración que debía resolverlo ya terminó y es probable que esté superado en el código, pero la auditoría no lo registra y E210-I00 (solo documentos) no lo comprobó. Se cierran con una entrada nueva en una iteración futura, nunca editando la original.

| AT | Línea del estado | Situación según la auditoría | Clasificación |
|---|---|---|---|
| AT-026 | `auditoria-tecnica.md:337` | Resuelve E30-I02 y cada épica de página | No verificado |
| AT-044 | `auditoria-tecnica.md:534` | Mitigado en E10-I04; se reevalúa en cada subida de versión | Vigente (seguimiento) |
| AT-045 | `auditoria-tecnica.md:540` | Mitigado en E10-I06; revisión continua | Vigente (seguimiento) |
| AT-046 | `auditoria-tecnica.md:546` | Resuelve E180-I03 | No verificado |
| AT-053 | `auditoria-tecnica.md:290` | Resuelve E30-I04 | No verificado |
| AT-063 | `auditoria-tecnica.md:626` | Resuelve E170-I03 | No verificado |
| AT-066 | `auditoria-tecnica.md:648` | Resuelve E170-I03 | No verificado |
| AT-070 | `auditoria-tecnica.md:681` | Resuelve E140-I01 | No verificado |
| AT-074 | `auditoria-tecnica.md:715` | Por decidir con Felipe | Vigente |
| AT-084 | `auditoria-tecnica.md:779` | Resuelve E170-I02 | No verificado |
| AT-091 | `auditoria-tecnica.md:825` | Sin agendar | Vigente |
| AT-093 | `auditoria-tecnica.md:837` | Sin agendar | Vigente |
| AT-097 | `auditoria-tecnica.md:863` | Valorar con BL-04 | Vigente |
| AT-104 | `auditoria-tecnica.md:911` | Resuelve E190-I01 (valorar con BL-08) | No verificado |
| AT-105 | `auditoria-tecnica.md:917` | La validación pasa a BL-08 (ADR-099) | Resuelto en E210-I18 (31-12-2026) |
| AT-108 | `auditoria-tecnica.md:936` y `:942` | Mitigado; «sigue abierto en lo de las 404» | Vigente |
| AT-124 | `auditoria-tecnica.md:1039` | Revisión manual antes de E190-I01 | No verificado |
| AT-131 | `auditoria-tecnica.md:1083` y `:1087` | «Sigue ABIERTO» (Search Console) | Resuelto en E210-I18 (31-12-2026) |
| AT-137 | `auditoria-tecnica.md:1128` | Sin iteración (limpieza menor) | Vigente |
| AT-143 | `auditoria-tecnica.md:1166` | Documental, sin iteración | Vigente |
| AT-148 | `auditoria-tecnica.md:1202` | Sin iteración asignada | Vigente |
| AT-150 | `auditoria-tecnica.md:1215` | Documental, sin iteración | Vigente |
| AT-154 | `auditoria-tecnica.md:1246` | Resuelve E200-I01 (bloque que pega Felipe); `:1208` lo cita sin cerrarlo | No verificado |
| AT-157 | `auditoria-tecnica.md:1270` | Backlog | Vigente (ya en el backlog) |
| AT-168 | `auditoria-tecnica.md:1362` | Decisión de Felipe | Vigente; asignado a E210-I03 (08-12-2026) |

## Protocolo de revisión visual (toda iteración de E210 lo hereda)
- **Dónde:** en local (`pnpm build && pnpm preview`) con el navegador de ADR-109; después del merge, en producción.
- **Matriz:** 360, 768, 1.366 y 1.920 px × tema claro y oscuro × `/es/` y `/en/`, en cada página que toque la iteración.
- **Estados:** reposo, hover, foco con teclado (`:focus-visible`), `prefers-reduced-motion: reduce` y sin JavaScript cuando aplique.
- **Hero:** si la iteración afecta a la portada, se repite la matriz sin scroll de ADR-016.
- **Antes y después:** cada cambio se describe en la bitácora, en ambos temas. Las capturas no se versionan.

## Criterios de aceptación de la épica (se revisan en cada iteración, no al cierre)
- [ ] Cada iteración cumple sus criterios, el protocolo de revisión visual y la Definition of Done global.
- [ ] Ningún cambio queda en un solo idioma.
- [ ] Core Web Vitals sin regresión frente a la línea base de E190-I04 (`_planificacion/00_producto/linea-base/2026-11-16/`, ADR-015 y ADR-105).
- [ ] La tabla de iteraciones y el backlog de este archivo coinciden con `registro-log.md`.

## Riesgos
- **Épica sin fin = documentos sin fin.** Se mitiga con una iteración por encargo, la tabla de backlog y la regla de no editar lo cerrado.
- **Sin preview pública,** Felipe no puede revisar desde el celular antes del merge. Se mitiga con la revisión local a 360 px y la verificación en producción tras el merge.
- **Cambios transversales** (como E210-I01) obligan a revisar todas las páginas: van antes que los cambios de una sola página.
