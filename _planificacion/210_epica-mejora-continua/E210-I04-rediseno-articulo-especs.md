# E210-I04 · Rediseño del artículo de la SKILL especs

- **Épica:** E210 · Mejora continua
- **Tipo:** Mejora · **Prioridad:** P1 · **Tamaño:** M · **Depende de:** E210-I03
- **Estado:** `[x]` Terminada (09-12-2026). Revisión previa y tramos A, B y C hechos; ajustes de la barra de desplazamiento y de la terminal aprobados y commiteados; Felipe revisó y aprobó el rediseño en la Preview (dicho por Felipe, 09-12-2026). Abre AT-175. Pendiente: PageSpeed del artículo en producción tras el merge, contra su línea base del 08-12-2026 (rendimiento 100, LCP 1,5 s en móvil y 0,4 s en escritorio, CLS 0). Bitácora: `99_bitacora/2026-12-09_E210-I04.md`.
- **Peso del zip (Tramo B):** 171.749 bytes (168 KB), medido el 09-12-2026 en la API pública de GitHub Releases (`repos/ffelipecuevasc/especs/releases/tags/v1.0.0`, recurso `especs.zip`); coincide con los «168 KB» que ya mostraba el artículo.
- **Rama:** `e210-i04-articulo-especs` (creada desde `main` el 09-12-2026 con autorización de Felipe; nunca en `main`)
- **Redactada por:** Claude (chat del proyecto), a pedido de Felipe, 09-12-2026; ajustada por el agente en el Tramo A con las decisiones de Felipe del mismo día.
- **Numeración:** ADR-132 (registrado en el Tramo A; era el siguiente libre después de ADR-131). AT-175 pasa a esta iteración (E210-I03 no lo usó) y se registró al cerrar (09-12-2026): M2 (sección 7).

## 1. Problema

La página `/es/recursos/articulos/especs/` ↔ `/en/resources/articles/especs/` (ADR-130) resulta plana y poco atractiva para el público al que apunta: desarrolladores junior que empiezan con IA. Evidencia (revisión en producción del 09-12-2026, sesión de Felipe con Claude):

1. Las 9 secciones repiten el mismo ritmo de h2, párrafo y lista sobre el mismo fondo, sin un ancla visual que separe una de otra.
2. La cabecera no muestra qué es la skill ni ofrece una acción: la descarga aparece recién en la sección 6 («Instalación»).
3. El `<h1>` actual, «especs: planifica tu proyecto web antes de pedirle a una IA que lo programe», tiene 12 palabras y ocupa 3 líneas en escritorio. Además, no dice que se trata de una SKILL.

## 2. Decisiones de Felipe

**Del 09-12-2026, al redactar:**
- **D1 · Propuesta visual aprobada:** la del lienzo «Rediseño del artículo especs» (https://claude.ai/artifact/9MVi9UJ6q5HmiNsMSNpsS9), en tema claro. Es la referencia de composición; `DESIGN.md` sigue siendo la única fuente de verdad (ADR-010) y prevalece sobre el lienzo.
- **D2 · Titular es-CL:** «SKILL especs: primero el plan, después el código».
- **D3 · Forma de trabajo:** antes de implementar, el agente revisa esta iteración. Si no encuentra nada grave, se implementa; si encuentra algo, lo explica y Felipe decide.

**Del 09-12-2026, después de la revisión previa del agente:**
- **B1 · Índice:** solo con `:target`, sin JavaScript ni seguimiento del scroll. El estado activo es el de la sección a la que se llegó por el índice.
- **P1 · Titular en-US:** «especs SKILL: plan first, code second».
- **P2 · Botón dorado:** no se usa; el botón primario va en la cabecera y en el camino de Claude de Instalación (7.3 y ADR-112 no cambian).
- **P3 · Franja de cierre oscura:** no se hace. El artículo termina en la sección 9.
- **I1 · Terminal:** se mantiene, como única superficie oscura del tema claro, con variables de componente (`DESIGN.md` 7.15, ADR-046).
- **P4 · `<title>` y JSON-LD:** el `<title>` no cambia (`seoTitle`); el `headline` del `TechArticle` toma el `<h1>` (hoy ambos salen de `title`, así que cambian juntos sin código extra).
- **I2 · Tamaño de la terminal:** IBM Plex Mono 400 de 14 px, como el bloque de código.
- **I3 · Contorno de «Con especs»:** `primary` al 25 % (oscuro: `vibrant` al 30 %), los valores del chip (7.7).
- **Rama:** autorizada `e210-i04-articulo-especs` desde `main`.
- **DESIGN.md:** Felipe copió en la rama el bloque del ADR-132 (5.1, 7.15, 8, 11.2 y 11.11) antes del Tramo A.

## 3. Alcance

### Tramo A · Documentación (hecho el 09-12-2026)
1. **ADR-132 · Patrones del artículo de la bóveda**, en `decisiones.md`: sustituye en parte a ADR-115 (disponibilidad de la línea de tiempo) y a ADR-130 (composición del artículo); recoge los patrones de `DESIGN.md` 7.15 y 11.2.
2. **`DESIGN.md`:** lo aplicó Felipe (5.1, 7.15, 8, 11.2 y 11.11). El agente no lo edita; las observaciones van en la sección 7.
3. **Registro:** E210-I04 en `README.md`, `registro-log.md` y `epica.md` (86 iteraciones, 85 terminadas); reserva de AT-175 y anotación del ADR-132 en `epica.md`.

### Tramo B · Implementación (solo con la instrucción de Felipe)
1. **Cabecera 7 + 5** (`ArticleHeader.astro`): rótulo con temática y tipo, `<h1>` nuevo (D2 y P1), bajada, botón primario «Descargar especs.zip» (atributo de descarga, ícono y peso en el nombre accesible) y secundario «Ver en GitHub» (externo y avisado), nota de versión, terminal ilustrativa (7.15) y `dl` de 3 datos en tira con bordes.
2. **Secciones 1 a 9** con los patrones de `DESIGN.md` 11.11 (ADR-132), sin cambiar el contenido ni los hechos del artículo: solo se reordena, se acorta la redacción para que quepa en los patrones nuevos y se agregan rótulos. Toda frase nueva o acortada va en es-CL y en-US con paridad, y la revisa Felipe (ADR-017).
3. **Índice** «En este artículo» pegajoso desde 1.024 px, como hoy, con el estado activo solo por `:target` (B1).
4. **`src/content.config.ts`:** tipos de bloque y campos nuevos, todos con textos `es`/`en` (`localized()`): terminal (nombre de sesión, líneas y pie), antes y después, flujo de pasos, medidor por nivel, dos caminos, definición destacada, bloque «Protegido por defecto», pasos de «Tu primera vez» con su cita, y los textos de los botones de la cabecera. Los datos nuevos van en `src/content/resources/articles.json` (y los textos de interfaz que falten, en el diccionario de Recursos).
5. **Peso del zip:** dato nuevo en `source` (por ejemplo `downloadSize`, en bytes o como texto por idioma), para mostrarlo en el nombre accesible del botón y en la nota de versión (7.3). El valor se toma del release v1.0.0 de GitHub; no se inventa.
6. **`scripts/verify-seo.mjs`:**
   - aserciones que cambian: `<h1>` es/en (líneas 2250 y 2256), `headline` del JSON-LD, cantidad de enlaces externos (hoy 4: suma «Ver en GitHub»), regex y texto de la descarga (ahora también en la cabecera), rótulo de la cabecera (incluye el tipo), regla de animación por sección (ahora la clase va en el `li` o la tarjeta de cada patrón, no en la sección; mapa de 8) y conteo de las tarjetas de niveles;
   - aserciones nuevas: terminal como `<figure>` con `<figcaption>`, `<pre>` con `role="region"`, `aria-label` y `tabindex="0"`, sin `scroll-reveal` y con los adornos `aria-hidden`; botones de la cabecera (descarga con atributo `download` y peso en el nombre accesible; GitHub con `target="_blank"`, `rel` con `noopener` y aviso); ningún botón dorado en el artículo; índice sin JavaScript; `<title>` sin cambios.
7. Sin JavaScript nuevo, sin dependencias nuevas y sin cambios de URL.

### Tramo C · Verificación
Ver criterios de aceptación.

## 4. Criterios de aceptación
- Paridad es/en: `pnpm check:i18n` en verde; ningún texto visible queda solo en un idioma.
- Tema claro y oscuro con el mismo nivel de terminación (`DESIGN.md` 2.3 y 10); contrastes de los patrones nuevos medidos y anotados en el ADR-132 (umbrales de 4.4).
- **Cómo se mide el contraste (M1):** el proyecto no tiene un script de contraste. Se miden los colores computados de cada pareja texto/fondo y elemento no textual/fondo (terminal, antes y después, nodos del flujo, medidor, caminos, definición, índice en `:target`) con la fórmula de luminancia relativa de WCAG 2.2, componiendo la transparencia sobre el fondo real, igual que la tabla 4.4. Los colores se leen en el navegador de ADR-109 con `browser_evaluate` (pide confirmación a Felipe) en es y en, claro y oscuro; si no se autoriza, se calculan a mano desde los tokens. axe sirve de apoyo, no de prueba, en degradados y texturas (AT-113).
- Revisión visual en 360, 768, 1.024, 1.280, 1.366 y 1.920 px, en es y en, claro y oscuro, sin desbordes; la terminal y los bloques de código se desplazan en horizontal dentro de su caja.
- Sin JavaScript, todo el contenido se ve; CLS 0 (la terminal reserva su alto mientras llega IBM Plex Mono, 7.15).
- Animación (ADR-129, mapa de 8): nada anima en la cabecera, la terminal, el índice ni la sección 1; en las secciones 2 a 9, la clase va en el `li` o la tarjeta de cada patrón.
- Accesibilidad: un solo `<h1>`; jerarquía h2/h3 sin saltos; zonas táctiles de 44 px; foco visible; adornos con `aria-hidden`; la terminal se lee en orden como figura con su pie; los números de los nodos son decorativos y el orden lo da la `<ol>`.
- `pnpm format:check`, `check`, `lint`, `verify` y `verify:seo` en verde; el sitemap sigue con 26 URL.
- PageSpeed (con `psi.mjs` y la clave solo desde el entorno) en las dos URL del artículo, móvil y escritorio. **Línea base del artículo** (08-12-2026, `README.md:9`): rendimiento 100 en móvil y escritorio, LCP 1,5 s y 0,4 s, CLS 0. No debe empeorar más allá de la variación de una corrida; si empeora, se repite la medición antes de concluir. Se mira en especial el LCP de la cabecera (la terminal queda en la primera pantalla e IBM Plex Mono no se precarga).

## 5. Fuera de alcance
- Cambiar el contenido técnico de especs, sus enlaces o su versión (v1.0.0, commit 230869e).
- Otras páginas de Recursos y el catálogo de temáticas, incluido el título de la tarjeta del artículo en `items.json` (M2, candidato a AT-175).
- Nuevas animaciones o efectos en bucle; JavaScript para el índice (B1).
- Franja de cierre oscura (P3) y botón dorado (P2).

## 6. Riesgos
- **Superficie oscura en tema claro** (terminal): tensiona el principio de «paleta original»; se acota a la terminal con variables de componente (7.15) y no sienta precedente fuera del artículo.
- **Textos más cortos:** al acortar puede perderse un matiz o una condición (por ejemplo, Python 3 y Git Bash en Windows). Ninguna condición de instalación se elimina.
- **Inglés más largo:** los patrones en columnas (tira de datos, flujo de 4 pasos, dos caminos) deben aguantar textos en-US más largos (principio 7).
- **Fuente de la terminal:** IBM Plex Mono sin precarga en la primera pantalla; riesgo de LCP y de cambio de fuente (se mide).
- **Atributo `download`:** el zip está en GitHub (otro origen) y el navegador ignora el atributo; el enlace sigue funcionando porque GitHub entrega el archivo como descarga.

## 7. Revisión previa y observaciones sobre `DESIGN.md` (09-12-2026)
Resultado de la revisión previa: con un bloqueo (B1, resuelto por Felipe) y observaciones I1 a I9 y M1 a M5, resueltas en la sección 2 o incorporadas al alcance. Al leer el `DESIGN.md` que Felipe copió en la rama, el agente encontró estas observaciones, que no edita (las decide Felipe antes del Tramo B):

1. **Banda dentro del documento con índice (11.11, sección 4, «Los tres niveles»):** una banda 7.8 es de ancho completo, pero el cuerpo del artículo ocupa 8 de 12 columnas junto al índice pegajoso. O la banda se limita a la columna del cuerpo (fondo `band` con retícula dentro de la columna, sin ancho completo), o corta el índice. **Recomendación:** fondo `band` solo en la columna del cuerpo, y decirlo en 11.11.
2. **Lista con regla superior (11.11, sección 1):** se usa en el artículo, pero en 11.2 su columna «Disponible para» solo nombra Desarrollador y Talento Digital. **Recomendación:** agregar «artículo de la bóveda (tipos de documento)».
3. **«Antes y después» (11.2):** dice «dos tarjetas `surface`», y luego «Sin plan» va sobre `bg-alt`. **Recomendación:** «dos tarjetas en paralelo: “Sin plan” sobre `bg-alt` …; “Con especs” sobre `surface` …».
4. **Tamaños fuera de la escala 5.2:** h1 del artículo `clamp(2.25rem, 4.2vw, 3.5rem)`, h2 de la definición 1,6 rem, h3 de los caminos 1,25 rem, textos de 15,5 px y pie de figura de 13 px. DESIGN.md 9 exige que los tamaños fuera de los tokens estén justificados. **Recomendación:** una fila «h1 del artículo» en 5.2 y llevar 15,5 px a 15 o 16 px; o anotar la justificación en el ADR-132 (hecho: el ADR los recoge como parte del patrón).
5. **Rótulo de la cabecera:** 11.11 escribe «Inteligencia artificial · SKILL para Claude», con minúscula, pero la temática se llama «Inteligencia Artificial» (`themes`, ADR-130) y `verify:seo` comprueba ese texto. **Recomendación:** «Inteligencia Artificial · SKILL para Claude» / «Artificial Intelligence · SKILL for Claude», tomando la temática del dato.
6. **Animación de las secciones 2, 5, 8 y 9:** con el mapa nuevo de 8, la clase va en el `li` o la tarjeta de los patrones listados (flujo, niveles, caminos y «Tu primera vez»); la definición (2), «Qué te entrega» (5), las preguntas (8) y la licencia (9) quedan sin animación. Es coherente, pero cambia el comportamiento de E210-I02. **Recomendación:** confirmarlo; si se quiere conservar, agregar esas secciones al mapa.

**Decisiones de Felipe sobre los 6 puntos (09-12-2026, aplicadas por él en `DESIGN.md`):**
1. El fondo `band` de «Los tres niveles» va solo dentro de la columna del cuerpo, con relleno de 40 × 32 px.
2. La lista con regla superior queda disponible en el artículo (11.2).
3. «Antes y después» son dos tarjetas en paralelo («Sin plan» sobre `bg-alt`; «Con especs» sobre `surface`).
4. 5.2 suma la fila «h1 de artículo de la bóveda».
5. Rótulo «Inteligencia Artificial · SKILL para Claude» / «Artificial Intelligence · SKILL for Claude».
6. Las secciones 2 a 9 siguen animadas: la clase va en cada pieza (flujo, niveles, caminos y «Tu primera vez») o en la sección (2, 5, 8 y 9), según el mapa de 8.

## 8. Orden de trabajo
Revisión previa del agente (hecha) → respuestas de Felipe (hechas) → Tramo A (hecho) → aprobación de Felipe y respuestas a la sección 7 → Tramo B → Tramo C → cierre (README, registro-log, auditoría, decisiones y bitácora).
