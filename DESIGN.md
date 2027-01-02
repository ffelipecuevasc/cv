# DESIGN.md · felipecuevas.dev

> **Estado: v1 (E20-I01, 29-10-2026); actualizado el 12-11-2026 con los bloques de E100, E110, E120, E130, E140-I01, E150-I01, E155-I01, E160-I01 y E170-I01, después con los de E200 (hasta el 26-11-2026) y el 08-12-2026 con el retiro de la utilidad de aparición (ADR-127), con la aparición y salida al hacer scroll (ADR-129) y con la novena sección de la política de privacidad, por la analítica de Cloudflare (ADR-131); el 09-12-2026 con los patrones del artículo de la bóveda (ADR-132); el 10-12-2026 con los logos y la experiencia destacada de Instructor (ADR-133); el 22-12-2026 con el conteo de las cifras de Inicio (ADR-134) y el marco único de certificaciones de Educación (ADR-135); el 24-12-2026 con la composición de las páginas de servicio, su tarjeta de reserva y sus íconos (ADR-137, E230-I02), y ese mismo día con el rótulo, los pasos de trabajo y las preguntas frecuentes de esas páginas (ADR-137, E230-I01), y con la descripción de cada servicio, hasta 3 casos reales y el título de la tarjeta estática (ADR-137, E230-I01), y con su bloque de credenciales y su fila del mapa de animaciones (ADR-137, E230-I03), y con la ficha de los cursos para empresas (E230-I04), y con el grupo «Servicios» en la barra y su enlace en el pie (ADR-138, E230-I05); el 25-12-2026 con la agenda propia: la tarjeta de reserva con disponibilidad real y la sección 7.17 (ADR-142, E240-I05); el 26-12-2026 con la agenda en Contacto, categoría «General» (ADR-143, E240-I07); el 28-12-2026 con el rótulo del hero, que lleva el nombre (ADR-155, E210-I08), y con la formación de Educación en destacadas y panel (ADR-156, E210-I09) y con el enlace dentro de texto (7.18, E210-I10), y con el título del artículo de especs, que sale de `seoTitle` (ADR-158, E210-I11); el 29-12-2026 con los artículos sin descarga: pase de examen ilustrativo, banda de fases con curvas en abanico y lista de verificación (ADR-159, E210-I12), y con los avisos, las cifras clave y las reglas del cuerpo de los artículos (ADR-160, E210-I13), con el aviso de atención sin dorado de fondo en oscuro y las cifras clave en una línea (E210-I14), con el CV por idioma en el pie y los idiomas en la ficha de Contacto (ADR-161, E210-I15), con los datos del sitio iguales a los de los CV (ADR-162, E210-I16), y con la ficha de credencial del diálogo de certificaciones de Educación (ADR-163, E210-I17); el 31-12-2026 con la política de privacidad con mapa de datos, barra de índice pegajosa y logos de marca (ADR-164, E210-I19); el 01-01-2027 con las curvas de nivel como única textura de las bandas, las composiciones de la cabecera de Privacidad, de las credenciales de Asesoría de IA y de la banda de niveles de especs, y el marcador en riel de las fichas de Privacidad (ADR-165, E210-I20).** Plasma los prototipos aprobados por Felipe Cuevas (ADR-039), que están en `_planificacion/20_epica-sistema-diseno/prototipos/`.
> Este archivo es la **única fuente de verdad del diseño** (ADR-010). Si un prototipo y este archivo difieren, **prevalece este archivo**.
> Las secciones "Restricciones cerradas" y "Logotipo que se conserva" son **vinculantes** y solo cambian con un ADR nuevo.
> Nombres de tokens en inglés (ADR-025); textos en español de Chile.

## 1. Principios de diseño
1. **Elegante y tecnológico.** Titulares geométricos (Sora) sobre una base técnica: curvas de nivel, campos de puntos, reglas finas y números tabulares.
2. **Paleta original.** Escala `orient`, `primary`, `vibrant` y dorado del sitio actual, con dos tonos de apoyo (ADR-040). El dorado es un acento escaso: reglas, comillas, estrellas, cifras y un botón; nunca texto pequeño sobre fondo claro.
3. **Geometría recta.** Sin esquinas redondeadas, salvo puntos, avatares e indicadores circulares. Contornos de 1 px y sombras largas y difusas.
4. **Jerarquía por rótulo.** Toda sección abre con regla dorada + rótulo en mayúsculas + titular.
5. **Movimiento discreto.** Respuestas a la interacción (color, subrayado, elevación leve), el barrido diagonal al cambiar de tema (ADR-110) y la aparición y salida al hacer scroll, solo con CSS y solo en los elementos del mapa de 8 (ADR-129); nunca en la primera pantalla, salvo el trazo único del mapa de datos de Privacidad al cargar (ADR-164, en 8). Única excepción en bucle: el pulso del punto vivo de la línea de tiempo de Experiencia (ADR-115) y el trazo del botón «Enviar mensaje» de Contacto mientras se envía (ADR-121), ambos en 8.
6. **Dos temas al mismo nivel.** Cada componente se especifica en claro y oscuro.
7. **Holgura para el inglés.** Ningún componente depende del largo del texto en español.

## 2. Restricciones cerradas

### 2.1 Barra de navegación (ADR-008 · D-08)
- Rediseño total de diseño y estilo, con las opciones de menú del sitio actual, salvo Eventos (ADR-077):
  - Inicio;
  - Educación;
  - **Experiencia ▾**: Resumen, Desarrollador, Docente Universitario, Instructor REUF, Talento Digital;
  - **Comunidad ▾**: Foro, Recursos (Eventos salió del sitio, ADR-077);
  - **Servicios ▾**: Desarrollo de Software, Asesoría de IA, Capacitación (ADR-138);
  - Contacto;
  - el llamado a la acción "Descargar CV" (ADR-021) no va en la barra: vive en el pie (7.9, ADR-057).
- En móvil, "Experiencia", "Comunidad" y "Servicios" son rótulos de grupo no navegables.
- Incluye el **botón de apariencia** (claro/oscuro), que se mueve desde el pie (ADR-021), y el **botón de idioma**, que lleva a la página equivalente (ADR-001).
- El **logotipo se conserva sí o sí** (sección 3).
- Criterios de aceptación:
  - el toggle de tema no produce parpadeo ni CLS;
  - el toggle de idioma lleva a la ruta equivalente;
  - funciona en móvil y con teclado (Escape cierra los desplegables).

### 2.2 Hero de la portada (ADR-009 · D-09)
- Rediseño libre, incluso completo.
- En escritorio, navbar + hero + las **4 certificaciones** (Oracle, AWS, Python Institute y Anthropic) + las **redes sociales** deben verse completos al cargar, sin scroll.
- Matriz de verificación (ADR-016), en área visible: 1366×638, 1440×770, 1536×734 y 1920×950 px, en ambos temas y ambos idiomas.
- No se elimina ningún elemento de la lista de conservación de E40-I01 sin ADR.
- El h1 del hero usa `clamp(2rem, 3vw, 2.75rem)` en Sora 600 (5.2, ADR-111); la matriz se verificó completa el 24-11-2026.

### 2.3 Tema claro y oscuro
- Ambos temas son obligatorios y tienen el mismo nivel de terminación.
- Preferencia guardada en `localStorage` con la clave `theme`, con respaldo en `prefers-color-scheme` (ADR-023).
- Sin parpadeo al cargar y sin CLS al alternar.
- Al alternar, el tema nuevo entra con un barrido diagonal (View Transitions, ADR-110): hacia oscuro desde la esquina superior izquierda y hacia claro desde la inferior derecha, en `--duration-theme` con `--ease-expo-out`; la vista anterior queda quieta debajo. Con movimiento reducido o sin soporte de la API, el cambio es instantáneo.

### 2.4 Internacionalización
- Todo componente funciona con textos en `es-CL` y `en-US`. Los textos en inglés suelen ser más largos: diseñar con holgura.
- Ningún texto visible vive dentro de imágenes.
- La imagen Open Graph (1.200 × 630 px) solo lleva el nombre propio «Felipe Cuevas» y las insignias de certificación, que no se traducen, así que sirve a los dos idiomas; el título y la descripción viajan en las metaetiquetas de cada idioma y el texto alternativo se declara por idioma.

## 3. Logotipo (vinculante)

Los colores y el ritmo del efecto se conservan del sitio actual (auditoría, área C). La composición cambia según ADR-049 y la tipografía según ADR-111, que sustituye en parte a ADR-008, y el ícono cambia según ADR-057.

### 3.1 Ícono
- **Fuente:** ícono «terminal» de Material Symbols Light (Google, licencia Apache 2.0; se conserva el aviso de licencia, ADR-057): ventana con barra superior, chevron `>` y guion, de trazo fino, en `viewBox="0 0 24 24"`. Reemplaza en el logotipo al ícono de `static/img/favicon.svg`, que sigue siendo el favicon del sitio.
- **Render:**
  - contenedor de **32×32 px** pintado con el color de fondo y el SVG aplicado como máscara (`mask-image`, `mask-size: contain`, sin repetición);
  - se oculta a tecnologías asistivas (`aria-hidden`).
- **Color:** `#00678A` en tema claro y `#0096C7` en tema oscuro (`orient-600` y `orient-400`), con transición de color de 300 ms.
- **Separación con el texto:** 12 px.

### 3.2 Texto en dos renglones
- **Renglón 1, nombre fijo:** "Felipe Cuevas", en Sora 600 (`font-display`), mayúsculas, 14 px con interletraje de 0,04 em; desde 640 px, 18 px con 0,08 em. Color `heading` (`#00131D` en claro, `#FFFFFF` en oscuro). No se anima y nunca se parte en dos líneas.
- **Renglón 2, frases:** IBM Plex Mono 400 (`font-mono`), mayúsculas, 11 px, interletraje de 0,12 em, color `text-soft` y 4 px de separación con el nombre. Aquí corre el efecto máquina de escribir. Bajo 640 px este renglón se oculta (`display: none`).
- El renglón 2 usa una monoespaciada por identidad visual (ADR-111); el efecto se reconoce por su animación de tecleo.

### 3.3 Efecto máquina de escribir (renglón 2)
- **Frases, en ciclo circular y por idioma:**
  - en `es-CL`: "Instructor Dev", "Dev Full Stack", "Instructor IA";
  - en `en-US`: las propone el agente en E30-I03 y las valida Felipe (ADR-017).
- **Ritmo:**
  | Paso | Valor |
  |---|---|
  | Arranque antes del primer borrado | 1.400 ms |
  | Escritura por carácter | 84 ms + variación aleatoria de 0 a 34 ms |
  | Borrado por carácter | 42 ms |
  | Espera con la frase completa | 3.600 ms |
  | Espera con el texto vacío | 500 ms |
- **Estructura accesible:**
  - el logotipo es un enlace a la portada del idioma activo (P-03, ADR-049), con nombre accesible fijo "Felipe Cuevas, inicio" / "Felipe Cuevas, home";
  - las frases tecleadas son decorativas (`aria-hidden`);
  - una copia invisible de la frase más larga reserva el ancho del renglón 2, para que el CLS sea 0.
- **Cursor:**
  - barra de 0,07 em × 0,95 em en `currentColor`, con separación de 0,06 em y radio de 1 px;
  - parpadea cada 1,05 s de forma escalonada y queda fijo mientras se teclea.
  - va pegado al último carácter escrito y se mueve con él al escribir y al borrar; con el renglón vacío queda al inicio. La copia invisible solo reserva el ancho del renglón, no fija la posición del cursor.
- **Pausa:** se detiene con la pestaña oculta o con el logotipo fuera de pantalla, y retoma sin perder su estado.
- **Presencia:** el logotipo anima en **todas** las páginas, incluida la 404 (AT-003).

### 3.4 Movimiento reducido y sin JavaScript
- Con `prefers-reduced-motion: reduce` o sin JavaScript, el renglón 2 muestra la primera frase fija y el cursor no parpadea. El nombre siempre está visible.

### 3.5 Cambios
- Cualquier cambio del ícono, de sus colores o del ritmo requiere un ADR nuevo que sustituya a ADR-049 o a ADR-057.

## 4. Color

### 4.1 Paleta base (ADR-040)
| Token | Valor | Origen |
|---|---|---|
| `orient-50` | `#E4F3FF` | Escala original |
| `orient-100` | `#B9E2FF` | Escala original |
| `orient-200` | `#5DC9FF` | Escala original |
| `orient-300` | `#00B0E8` | Escala original (= `vibrant`) |
| `orient-400` | `#0096C7` | Escala original (ícono del logotipo en oscuro) |
| `orient-500` | `#007EA7` | Escala original (= `primary`) |
| `orient-600` | `#00678A` | Escala original (ícono del logotipo en claro) |
| `orient-700` | `#005471` | Escala original |
| `orient-800` | `#003B51` | Escala original (en el prototipo, `deep` `#00384F`) |
| `orient-900` | `#00212F` | Escala original (en el prototipo, `abyss`/`panel` `#00222F`) |
| `orient-925` | `#001A26` | **Nuevo** (en el prototipo, `surface`) |
| `orient-950` | `#00131D` | Escala original |
| `stone` | `#F5F9FC` | **Nuevo** |
| `primary` | `#007EA7` | Original |
| `vibrant` | `#00B0E8` | Original (`primary-vibrant`) |
| `gold` | `#F8CD46` | Original (`accent-gold`) |
| `gold-deep` | `#7A5C00` | Original (`accent-gold-deep`) |
| `white` | `#FFFFFF` | — |

No se usan otros colores. Los degradados del prototipo (`#8CC8E8`, `#3E95BF`) y el trazo `#D9AE2C` se reemplazan por tonos de esta tabla.
`black` solo se usa dentro de las sombras (7.13), siempre con transparencia. La máscara del campo de puntos del hero se desvanece del 30 % al 75 % (4.5).

### 4.2 Tokens semánticos
| Token | Claro | Oscuro | Uso |
|---|---|---|---|
| `bg` | `white` | `orient-950` | Fondo de página, hero, pie oscuro |
| `bg-alt` | `stone` | `orient-925` | Secciones alternas (testimonios) |
| `surface` | `white` | `orient-900` | Tarjetas, riel social, menús desplegables |
| `band` | `orient-50` + curvas de nivel | degradado + curvas de nivel (4.5) | Franjas de ancho completo |
| `footer` | `orient-50` | `orient-950` | Pie |
| `text` | `orient-950` | `orient-50` | Texto principal |
| `heading` | `orient-950` | `white` | Titulares (h1 a h3) |
| `text-muted` | `orient-950` al 70 % | `orient-50` al 75 % | Párrafos y descripciones (incluido el texto de 300 de 16 px o menos y la frase del pie) |
| `text-soft` | `orient-950` al 60 % | `orient-50` al 60 % | Bajadas (400, 17 px), cargos, metadatos y notas de 12 a 15 px (peso 400 o más), rótulos `dt` y etiquetas, barra inferior del pie. **Es la opacidad mínima para texto.** El texto de cuerpo va en peso 400 o más (5.3). |
| `accent` | `primary` | `vibrant` | Parte destacada del titular, enlaces destacados |
| `kicker` | `orient-600` | `orient-400` (en `band`: `gold`) | Rótulos en mayúsculas |
| `icon` | `orient-600` | `orient-400` | Íconos de línea |
| `icon-rail` | `orient-600` | `vibrant` | Íconos del riel social |
| `border` | `orient-950` al 10 % | `orient-50` al 10 % | Reglas y divisores |
| `border-strong` | `orient-950` al 20–25 % | `orient-50` al 20–25 % | Contorno de botones secundarios y de íconos |
| `focus` | `primary` | `vibrant` | Contorno de foco |
| `gold` | `gold` | `gold` | Reglas, comillas, estrellas, signos de cifras, botón dorado |

### 4.3 Reglas de uso
- El texto nunca baja de la opacidad de `text-soft`.
- `vibrant` nunca es texto ni foco sobre fondo claro (2,51:1).
- `gold` nunca es texto sobre fondo claro; en claro, las estrellas encendidas llevan relleno `gold-deep` (token `--star-fill`).
- Signos "+", "%" y "/ 5" de las cifras: `primary` en claro y `gold` en oscuro, siempre a tamaño de display.
- Avatares de iniciales: fondo `orient-800`, `primary` u `orient-600`, con texto blanco. No se usa `orient-400` de fondo con texto blanco (3,39:1).
- `accent` sobre `band`, en claro y en oscuro, se usa solo en texto grande (24 px o más, o 18,66 px en negrita). En texto pequeño dentro de la banda se usa `text` o `text-soft`.

### 4.4 Contrastes WCAG 2.2 (verificados el 29-10-2026)
Fórmula de luminancia relativa de WCAG 2.2, con la transparencia compuesta sobre el fondo real. Umbral: 4,5:1 texto normal; 3:1 texto grande (≥ 24 px, o ≥ 18,66 px en negrita) y elementos no textuales.

**Tema claro**
| Texto o elemento | Fondo | Contraste | Umbral | Resultado |
|---|---|---|---|---|
| `text` | `bg` / `bg-alt` / `band` | 18,90 / 17,86 / 16,71 | 4,5 | Cumple |
| `text-muted` | `bg` / `bg-alt` | 7,15 / 6,96 | 4,5 | Cumple |
| `text-soft` | `bg` / `bg-alt` / `band` | 4,98 / 4,89 / 4,78 | 4,5 | Cumple |
| `accent` | `bg` | 4,62 | 4,5 | Cumple |
| `accent` | `bg-alt` / `band` | 4,37 / 4,09 | 3 (solo texto grande) | Cumple |
| `kicker` e `icon` | `bg` / `bg-alt` / `band` | 6,35 / 6,00 / 5,61 | 4,5 | Cumple |
| Etiqueta (`orient-800`) | `bg` | 12,04 | 4,5 | Cumple |
| Blanco | botón primario `orient-950` / al pasar `primary` | 18,90 / 4,62 | 4,5 | Cumple |
| `orient-950` | botón dorado | 12,43 | 4,5 | Cumple |
| Blanco | avatar `orient-800` / `primary` / `orient-600` | 12,04 / 4,62 / 6,35 | 4,5 | Cumple |
| `focus` | `bg` / `bg-alt` / `band` | 4,62 / 4,37 / 4,09 | 3 | Cumple |
| Relleno de estrella `gold-deep` | `surface` | 6,25 | 3 | Cumple |

**Tema oscuro**
| Texto o elemento | Fondo | Contraste | Umbral | Resultado |
|---|---|---|---|---|
| `text` | `bg` / `bg-alt` / `surface` | 16,71 / 15,79 / 14,75 | 4,5 | Cumple |
| Titulares blancos | `bg` | 18,90 | 4,5 | Cumple |
| `text-muted` | `bg` / `surface` | 9,60 / 8,74 | 4,5 | Cumple |
| `text-soft` | `bg` / `bg-alt` / `surface` / `band` (`orient-800`, en el peor píxel bajo una curva de nivel, E210-I20) | 6,47 / 6,29 / 6,05 / 4,61 | 4,5 | Cumple |
| `accent` | `bg` / `bg-alt` / `surface` | 7,54 / 7,12 / 6,65 | 4,5 | Cumple |
| `accent` | `band` en su punto más claro (las curvas se desvanecen antes del texto) | 4,80 | 3 (solo texto grande) | Cumple |
| `kicker` e `icon` | `bg` / `bg-alt` / `surface` | 5,57 / 5,26 / 4,92 | 4,5 | Cumple |
| `kicker` dorado | `band` en su punto más claro | 7,92 | 4,5 | Cumple |
| Etiqueta (`orient-50` al 85 %) | blanco al 4 % sobre `bg` / `bg-alt` / `surface` | 11,30 / 10,65 / 9,95 | 4,5 | Cumple |
| Blanco al 60 % | `band` | 5,34 | 4,5 | Cumple |
| `orient-950` | botón primario `orient-50` / al pasar `vibrant` / dorado | 16,71 / 7,54 / 12,43 | 4,5 | Cumple |
| Blanco | avatar `primary` / `orient-600` / `orient-800` | 4,62 / 6,35 / 12,04 | 4,5 | Cumple |
| `focus` | `bg` / `surface` | 7,54 / 6,65 | 3 | Cumple |
| Relleno de estrella `gold` | `surface` | 10,97 | 3 | Cumple |

Los bordes de 1 px (`border`, `border-strong`) son decorativos: los controles se identifican por su texto o su nombre accesible. El campo de puntos, las curvas de nivel, la regla dorada y el halo son decorativos (`aria-hidden`).
Donde el texto pasa sobre el campo de puntos (hero, cabecera de Educación, fila `cloud` del marco de certificaciones y franjas con `texture="dots"`), el contraste se mide sobre el fondo promedio, igual que en el hero: un punto aislado de 1,1 o 1,2 px bajo una letra no cuenta como fondo del texto (AT-162, decisión de Felipe del 25-11-2026). Las curvas de nivel sí se miden en el peor píxel.

### 4.5 Fondos con textura
- **Campo de puntos (hero, cabecera de Educación, sección de certificaciones de Educación (detrás del encabezado y del marco, ADR-135), apertura de Experiencia, sección principal de Desarrollador, cabecera de Docente, encabezado de «Experiencia por institución» con la franja de IPLACEX, cabecera, «Principales cursos» y planes SENCE de Instructor, cabecera, encabezado de «Bootcamps Realizados» con la franja de Java, franjas `pf1164-1` y `pf1479` y parte lisa de «Logros» de Talento Digital, cabecera y parte superior de «Conversación» de Foro, cabecera de Contacto, cabecera de Recursos, cabecera y franjas de tono `bg` de las páginas de servicio (ADR-137), y franjas de tono `bg` con `texture="dots"`, ADR-114 a ADR-122):** dos capas. Puntos de 1,1 px cada 22 px en `primary` al 30 % (oscuro: `vibrant` al 26 %) y puntos dorados de 1,2 px cada 132 px al 55 % (oscuro: 50 %), desplazados 11 px. Máscara radial elíptica centrada en 60 % / 45 %, que se desvanece hacia los bordes. Mismas utilidades (`texture-dots` y `texture-halo`) en capas absolutas, `aria-hidden`, detrás del contenido. En Experiencia y en Desarrollador, una sola capa cubre varias secciones seguidas (`ExperienceIntro` y `DeveloperIntro`), con la misma máscara y el mismo halo, sin variable propia. En Talento Digital, el encabezado de «Bootcamps Realizados» y la franja de Java comparten una sola capa, sin corte, como el encabezado y la franja de IPLACEX en Docente. En Foro (ADR-120), «Conversación» usa la opción `texture="dots"` de `GiscusSection` (por defecto, liso): las capas cubren los primeros 400 px de la sección (encabezado y aviso) y se desvanecen hacia abajo (opacas hasta el 55 %), así que los comentarios de Giscus quedan siempre sobre el panel `surface` liso. Es la única sección de Giscus del sitio (Recursos ya no tiene conversación, ADR-122).
- **Halo (solo oscuro, junto al campo de puntos):** degradado radial de 44 × 30 rem en 78 % / 40 %, `primary` al 22 %.
- **Fondo `band`:** claro, `orient-50`, con bordes superior e inferior `primary` al 14 %; oscuro, degradado de 160° `orient-800` → `orient-900` (60 %) → `orient-925`. Toda banda `band` lleva curvas de nivel (utilidad `texture-band-contour`, ADR-165), cada una con su composición.
- **Curvas de nivel (todas las bandas `band`: banda de cifras de Inicio, ADR-113; filas `ai` y `dev-data` del marco de certificaciones de Educación, ADR-114 y ADR-135; las composiciones de ADR-116 a ADR-122 y ADR-137; y las de ADR-165):** son la textura de toda banda; el fondo `band`, el degradado del tema oscuro y los bordes no cambian. Dos grupos de 12 curvas cerradas y suavizadas (Bézier), separadas unos 23 px y deformadas como relieve, que nacen en las esquinas inferior izquierda y superior derecha; la 5.ª y la 10.ª, en dorado. Cada grupo es una pieza SVG de 360 × 320 px de ancho fijo, anclada a su esquina y desvanecida desde ella. Trazo de 0,85 px: claro, `primary` al 20 % y `gold` al 55 %; oscuro, `vibrant` al 14 % y `gold` al 40 % (`--contour-line` y `--contour-accent`). Máscara radial elíptica que despeja el centro (transparente hasta el 45 % y opaca al 95 %; bajo 640 px, de 55 % a 100 %), para que `text-soft` mantenga 4,5:1 donde lo cruza una curva (peor caso medido: 4,51:1). Componente `ContourLines` (decorativo: `aria-hidden`, sin foco ni eventos de puntero). En Educación, cada fila del marco lleva un solo grupo con composición propia: **relieve** (`hill`, fila `ai`), 14 curvas en un lienzo de 440 × 560 px con el centro fuera del borde derecho y centrado en vertical, que solo asoma en una franja junto al borde (elipse de 110 × 300 px; 90 px bajo 768 px y 56 × 260 px bajo 480 px), sin abrirse en pantallas anchas, porque el contenido del marco único queda siempre cerca del borde (ADR-135); y **cordillera** (`range`, fila `dev-data`), 13 curvas estiradas 3,1 veces en horizontal en un lienzo de 960 × 300 px, ancladas a la esquina inferior izquierda y desvanecidas hacia la derecha (elipse de 820 × 200 px; 560 × 120 px bajo 1.024 px). Sin la máscara central de Inicio: el texto se protege con la máscara de cada pieza, que vive en `CertificationsSection` (AT-165; peor caso medido de `text-soft` dentro del marco: 4,53:1). En Desarrollador (ADR-116), la banda «Conjunto de Tecnologías» lleva la composición **cumbre** (`summit`): 13 curvas abiertas en U (superelipses), separadas unos 30 px en horizontal y 23 px en vertical, que cuelgan del borde superior con el centro sobre él, en un lienzo de 1.520 × 340 px centrado arriba. El encabezado de la banda queda dentro de la curva interna, sin que ninguna lo cruce, y la pieza se desvanece en vertical (opaca hasta 200 px y transparente a 290 px; bajo 640 px baja 40 px y se desvanece de 220 a 296 px) antes de la grilla. Sin la máscara central de Inicio. Peor caso medido: el h3 de la primera categoría a 640 px, con la curva al 25 % (5,28:1). En Docente (ADR-117), la franja de Duoc UC lleva la composición **ladera** (`slope`): 13 terrazas abiertas y casi rectas que bajan en diagonal desde la esquina superior izquierda, cada vez más separadas (lienzo de 900 × 520 px), con una máscara elíptica que sigue el margen libre del contenedor (`max(140px, 50vw − 520px)` × `clamp(90px, 50vw − 640px, 300px)`; 140 × 64 px bajo 768 px). La banda «Tutor de Alumnos» lleva la **loma** (`mound`): 13 arcos de elipse centrados bajo el borde inferior (lienzo de 1.600 × 360 px), que asoman en la franja libre bajo el contenido (opaca hasta 16 px y transparente a 52 px del borde). Ninguna curva cruza el texto salvo la ladera a 1.366 y 1.920 px, al 17 % como máximo (`text-muted` 6,47:1). En Instructor (ADR-118), la banda «Instructor Titular» lleva la composición **valle** (`valley`): los dos flancos de un valle, 13 líneas abiertas, casi verticales y paralelas, que recorren todo el alto de la banda por el borde izquierdo y, en espejo, por el derecho (lienzo de 460 × 700 px por lado, centrado en vertical), con entrantes de quebradas y un leve ensanche a media altura. Es la única composición de líneas paralelas de borde a borde, sin centro. La máscara va del borde hacia adentro y se apaga en `max(32px, 50vw − 520px)`, antes del texto, el botón y las barras degradadas; bajo 768 px no se dibuja. Ninguna curva cruza texto. En Talento Digital (ADR-119), cada franja `band` y la banda de cifras llevan una composición propia, dibujada ya en su orientación de pantalla, con 13 curvas y la 5.ª y la 10.ª en dorado. **Dunas** (`dunes`, franja `pf1487`): crestas onduladas, paralelas y a 25 px constantes, en diagonal desde la esquina superior derecha (lienzo de 780 × 420 px). Ocupan la franja libre sobre el titular de la franja espejo (elipse de 760 × 260 px) y, bajo 1.024 px, solo el relleno superior (`min(60vw, 420px)` × 50 px). **Dos cimas** (`twin`, franja `pf1164-2`): relieve de dos cimas pequeñas con su collado, con anillos propios en cada cima y envolventes comunes, en la esquina inferior derecha (440 × 300 px). Va bajo el titular (elipse de 400 × 250 px; 230 × 100 px bajo 1.024 px; 140 × 50 px bajo 640 px, solo en el relleno inferior). **Quebrada** (`ravine`, franja `pf1163`): V redondeadas abiertas al borde izquierdo, con la punta aguas arriba, en la mitad inferior (380 × 460 px). Como el contenido de la franja espejo va a la izquierda, solo se ve en el margen libre del contenedor (`max(28px, 50vw − 600px)`) y en el relleno inferior, y bajo 768 px no se dibuja. **Espolones** (`spurs`, banda de cifras): curvas abiertas con dos lóbulos que apuntan al centro, en las esquinas superior izquierda e inferior derecha (460 × 260 px; la segunda, girada 180°). Se desvanecen antes de la cifra más cercana (elipse `clamp(100px, 50vw − 440px, 520px)` × 220 px) y, bajo 1.024 px, quedan en el relleno (25vw × 50 px). La posición y las máscaras de estas cuatro piezas viven en los componentes de Talento Digital, para que la hoja de `ContourLines` siga insertándose en el HTML (AT-165). Ninguna curva cruza texto, portadas ni chips, en ningún ancho (medido de 320 a 1.920 px). En Foro (ADR-120), la banda «Participar en tres pasos» lleva la composición **sendero** (`trail`): 13 curvas en U anidadas alrededor de un eje que sube en diagonal desde la esquina inferior izquierda, con las puntas redondeadas arriba a la derecha (lienzo de 1.600 × 520 px anclado abajo a la izquierda). Es la única composición en U alargada sobre un eje diagonal ascendente, en el sentido de lectura de los pasos 1, 2 y 3. La máscara vive en `StepsBand` (AT-165) y deja ver las curvas solo en las zonas libres: la columna del margen izquierdo hasta 20 px antes del contenido, el relleno inferior desde la izquierda (60vw × 60 px) y, desde 1.024 px, la esquina superior derecha junto al encabezado centrado (`clamp(200px, 50vw − 290px, 40vw)` × 230 px). Bajo 1.024 px, solo el relleno inferior. Ninguna curva cruza textos, íconos ni enlaces (medido en es y en, claro y oscuro, de 360 a 1.920 px). En Contacto (ADR-121), la banda «Canales de contacto» lleva la composición **lóbulos** (`lobes`): un lóbulo de 13 curvas abiertas y anidadas, algo deformadas y recostadas hacia el centro (lienzo de 640 × 240 px), que asoma por el borde superior en la esquina izquierda y, en espejo, en la derecha. Es la única composición en dos piezas simétricas sobre el mismo borde, con el centro libre para el encabezado de la banda. La máscara vive en `ChannelsBand` (AT-165): dos elipses de `clamp(120px, 50vw − 250px, 620px)` × 190 px en las esquinas superiores, que se apagan antes de las tarjetas; bajo 1.024 px, solo el relleno superior (42vw × 52 px). Ninguna curva cruza el encabezado ni las tarjetas (es y en, claro y oscuro, de 360 a 1.920 px). En Recursos (ADR-122), la banda del catálogo de rutas lleva la composición **collado** (`saddle`): 13 curvas de un punto de silla (dos lomas enfrentadas y su paso entre ellas) en un lienzo de 560 × 640 px anclado al borde izquierdo y centrado en vertical. Es la única composición centrada en un borde lateral a media altura. La máscara vive en `RouteCatalog` (AT-165): sigue el margen libre del contenedor hasta 20 px antes de las tarjetas, y bajo 1.024 px no se dibuja. Ninguna curva cruza el encabezado ni las tarjetas (es y en, claro y oscuro, de 360 a 1.920 px). En las páginas de servicio (ADR-137), cada franja `band` lleva su propia composición de curvas, que E230-I02 define y mide; ninguna cruza el texto, los chips ni el enlace al caso real. En los artículos de la bóveda con banda de fases (ADR-159), la banda lleva la composición **abanico** (`fan`): 13 arcos elípticos abiertos y ondulados, a unos 22 px en vertical y dos veces más anchos que altos, que se abren desde la esquina inferior izquierda de su lienzo (640 × 300 px), con la 5.ª y la 10.ª en dorado. Se usa dos veces: en la esquina superior izquierda y, reflejada, en la inferior derecha. Es la única composición de arcos abiertos en abanico desde una esquina. Cada pieza se desvanece desde su esquina en elipse (640 × 300 px). La máscara de la banda vive en `ArticlePhases` (AT-165): la unión del relleno superior e inferior de la banda (visible hasta 28 px antes del contenido) y de los márgenes libres del contenedor (`max(40px, 50vw − 600px)`, desde 768 px); bajo 768 px, solo el relleno. Ninguna curva cruza el texto, los íconos ni los enlaces de las tarjetas. Cuatro composiciones más (ADR-165), generadas como anillos cerrados y suavizados (Bézier), 12 por grupo, con la 5.ª y la 10.ª en dorado, y con su máscara en el componente que las usa (AT-165). En la cabecera de Privacidad, dos **remolinos**: `eddy`, anillos ovalados y algo girados, con el centro junto a la esquina inferior izquierda (lienzo de 620 × 420 px; se desvanece en una elipse de 460 × 250 px, 280 × 140 px bajo 1.024 px), y `whorl`, más redondos y girados al otro lado, en la esquina superior derecha (520 × 420 px; elipse de 460 × 340 px, 220 × 170 px bajo 1.024 px). Son la única composición de dos grupos cerrados en esquinas opuestas con formas distintas. En las credenciales de Asesoría de IA (11.16), la **cuenca** (`basin`): anillos algo más altos que anchos, con el centro junto al borde derecho, a media altura (520 × 520 px), que asoman en una franja junto al borde (elipse de 230 × 340 px; 110 × 300 px bajo 1.024 px). En la banda de niveles del artículo de especs (11.11), la **colina** (`knoll`): anillos muy alargados en horizontal, anclados a la esquina inferior derecha de la columna (480 × 280 px; elipse de 420 × 220 px). En la cabecera de Privacidad y en las credenciales, las curvas pasan bajo texto de 14 px en `text-soft`, por lo que sus piezas van al 60 % de opacidad: peor píxel medido, 4,53:1 en claro y 4,61:1 en oscuro (es y en, de 360 a 1.920 px). En la banda de niveles ninguna curva baja del 4,98:1.
- **Marco del retrato:** panel `orient-800` con puntos de 1 px cada 18 px en `vibrant` al 35 % (oscuro: 40 %).
- **Fondo del retrato (mientras carga la imagen):** claro, degradado `orient-50` → `orient-200`; oscuro, `orient-800` → `primary` → `orient-400`.

## 5. Tipografía

### 5.1 Familias (ADR-111)
| Token | Familia | Pesos que se cargan | Uso | Respaldo |
|---|---|---|---|---|
| `font-display` | **Sora** (OFL 1.1), variable | 300 a 600 | Titulares, cifras, nombres en tarjetas, nombre del logotipo, frase destacada del hero | system-ui, sans-serif |
| `font-sans` | **Work Sans** (OFL 1.1), variable | 400 a 600 | Texto, navegación, botones, citas, selector de idioma | system-ui, sans-serif |
| `font-mono` | **IBM Plex Mono** (OFL 1.1), estáticas | 400 y 500 | Rótulos (kicker), `dt` de cifras, etiquetas (chips), pestañas del hero, renglón 2 del logotipo, bloques de código y terminal ilustrativa (ADR-130 y ADR-132) | ui-monospace, monospace |

- Las tres se autoalojan con la API de fuentes de Astro y el proveedor local, con subconjunto latino; nada se carga desde Google Fonts (ADR-043). Suman 110,9 KiB, bajo el tope de 120 KB de `verify:seo`.
- Se precargan Sora y Work Sans; IBM Plex Mono no. No se cargan cursivas.

### 5.2 Escala
| Rol | Familia y peso | Tamaño | Alto de línea | Interletraje | Otros |
|---|---|---|---|---|---|
| Cuerpo base | Work Sans 400 | 17 px | 1,6 | 0 | — |
| Párrafo y lead | Work Sans 400 | 1,0625 rem | 1,7 | 0 | Ancho máximo 56–62 caracteres |
| Descripción breve | Work Sans 400 | 16 px | 1,6 | 0 | — |
| Rótulo (kicker) | Plex Mono 500 | 12 px | 1,4 | 0,14 em | Mayúsculas |
| Rótulo `dt` de cifras | Plex Mono 400 | 12 px | 1,4 | 0,1 em | Mayúsculas |
| Navegación | Work Sans 400 | 15 px | 1 | 0 | — |
| Botón | Work Sans 600 | 13 px | 1 | 0,1 em | Mayúsculas |
| Etiqueta (chip) | Plex Mono 400 | 12 px | 1,3 | 0,06 em | Mayúsculas |
| Pestañas del hero | Plex Mono 500 | 12 px | 1 | 0,08 em | Mayúsculas |
| Selector de idioma | Work Sans 600 | 12,5 px | 1 | 0,12 em | — |
| Metadato (cargo) | Work Sans 400 | 13–14 px | 1,4 | 0 | — |
| h1 del hero | Sora 600 | `clamp(2rem, 3vw, 2.75rem)` | 1,1 | −0,02 em | Máximo 2 líneas en la matriz de ADR-016. Con la columna de 680 px, «Docente Universitario en» cabe hasta 3,46 rem y la frase destacada más larga hasta 2,98 rem (medido el 25-11-2026) |
| Frase destacada del hero | Sora 300, recta | La del h1 | 1,1 | −0,01 em | `accent` |
| h1 de artículo de la bóveda (ADR-132) | Sora 600 | `clamp(2.25rem, 4.2vw, 3.5rem)` | 1,08 | −0,02 em | Máximo 16 caracteres por línea y 3 líneas en la columna de 7 |
| h1 de página de servicio (ADR-137) | Sora 600 | `clamp(2.4rem, 4.4vw, 3.9rem)` | 1,06 | −0,025 em | Ancho máximo de 15ch. La segunda parte va en su propia línea, en Sora 300 recta, `accent`, interletraje −0,015 em, sin máquina de escribir |
| Número de los pasos de página de servicio (ADR-137) | Sora 300 | 2 rem | 1 | −0,02 em | Dos cifras («01»), `accent`, decorativo |
| Fecha de la tarjeta de reserva (ADR-137) | Sora 300 | 6,5 rem | 0,8 | −0,04 em | Números de altura de línea (`lining-nums`) |
| Fecha estática de la tarjeta de reserva (ADR-137) | Sora 300 | 1,75 rem | 1,15 | −0,02 em | Hasta 2 líneas, sin mes ni día al lado. Ocupa el mismo alto que la fecha numérica (mínimo 5,2 rem) |
| Horario de la tarjeta de reserva (ADR-137) | Sora 400 | 1,125 rem | 1 | 0 | Números tabulares |
| h2 de sección | Sora 600 | `clamp(1.875rem, 3.6vw, 2.75rem)` | 1,15 | −0,02 em | — |
| h2 de banda | Sora 600 | 1,75 rem; 2,125 rem desde 768 px | 1,2 | −0,01 em | — |
| h3 de tarjeta | Sora 600 | 1–1,2 rem | 1,3 | −0,01 em | — |
| Cifra | Sora 400 | `clamp(2rem, 2.8vw, 2.75rem)` | 1 | −0,01 em | Números tabulares. Tope de 2,75 rem para que "+3.500" quepa en una de las 5 columnas de la banda |
| Cifra de banda de página | Sora 400 | `clamp(1.625rem, 3vw, 2.6rem)` (Docente y Talento Digital); `clamp(1.9rem, 3vw, 2.6rem)` (Instructor) | 1 | −0,01 em | Números tabulares. A 360 px «+2.000» deja 16 px con la cifra vecina; a 320 px cabe en su columna con ~3 px (AT-158) |
| Cita de testimonio | Work Sans 400 | 1,0625 rem | 1,7 | 0 | — |
| Nota «traducido» | Work Sans 400 | 13 px | 1,4 | 0 | `text-muted`, sin cursiva |
| Comilla decorativa | Sora 600 | 3,4 rem | 0,6 | — | `gold`, `aria-hidden` |

### 5.3 Reglas
- h1, h2 y h3 con `text-wrap: balance`.
- Cifras, años y contadores con números tabulares y de altura de línea (`tabular-nums lining-nums`).
- Ningún texto en mayúsculas se escribe en mayúsculas en el contenido: se transforma por estilo, para que los lectores de pantalla y la traducción no se vean afectados.
- En los mosaicos de tecnologías de Desarrollador, el nombre y el rol pueden partirse dentro de la palabra (`overflow-wrap: anywhere`) para no desbordar en 320 px (AT-159).
- **Peso mínimo:** el texto de cuerpo va en peso 400 o más. Sora 300 se usa solo en 28 px o más: frase destacada del hero, segunda línea del h1 de las páginas de servicio, número de sus pasos y fecha de la tarjeta de reserva (ADR-137). No se cargan cursivas: lo que antes iba en cursiva se distingue por color o tamaño (ADR-111, que retira la regla de Josefin 300 de ADR-041 y AT-115).

## 6. Espaciado y layout
- **Escala de espaciado:** múltiplos de 4 px (escala por defecto de Tailwind). Valores frecuentes: 4, 8, 12, 16, 20, 24, 32, 40, 48, 56, 64, 80 y 96 px.
- **Contenedor:** ancho máximo de 1.280 px, centrado.
- **Márgenes laterales (gutter):** 16 px bajo 768 px y 40 px desde 768 px, respetando `env(safe-area-inset-*)`.
- **Grilla:** 12 columnas desde 1.024 px; separación de 48 px (hero) y 40 px (pie). Una columna bajo 1.024 px.
- **Puntos de quiebre:** `sm` 640, `md` 768, `lg` 1.024, `xl` 1.280 y uno propio, `cards`, en 1.100 px (testimonios).
- **Barra:** 76 px de alto en todos los anchos; pegajosa arriba.
- **Secciones:** relleno vertical de 80 px bajo 768 px y 96 px desde 768 px. Bandas: 56 px y 64 px.
- **Hero:** relleno vertical de 32 px desde 1.024 px y de 40 px arriba / 56 px abajo bajo 1.024 px (detalle en 7.4).
- **Anclas:** `scroll-margin-top` de 84 px (barra + 8 px).
- **Separación interna típica:** rótulo → titular 20 px; titular → bajada 20 px; bajada → contenido 48–56 px.

## 7. Componentes

### 7.1 Resumen
| Componente | Estado | Notas vinculantes |
|---|---|---|
| Navbar (escritorio y móvil) | Definido (7.2) | Sección 2.1 y logotipo de la sección 3 |
| Hero | Definido (7.4) | Sección 2.2 |
| Footer | Definido (7.9) | Etiquetas alineadas con la navbar e inclusión de Recursos (AT-008); enlace a privacidad (ADR-035) |
| Botones (primario, secundario, dorado, ícono, flecha) | Definido (7.3) | Foco visible, zona táctil de al menos 44 px |
| Tarjetas | Definido (7.6) | — |
| Formularios | Definido (7.10) | Etiquetas visibles y errores anunciados |
| Encabezado de sección | Definido (7.5) | — |
| Selector de idioma | Definido (7.2) | Indica el idioma actual y el destino |
| Botón de apariencia | Definido (7.2) | Nombre accesible que describe la acción |
| Banda / franja temática | Definido (7.8) | ADR-036 |
| Riel social | Definido (7.4) | 4 redes |
| Aviso (toast) y volver arriba | Definido (7.11) | — |
| Tarjeta de reserva | Definido (7.16) | Páginas de servicio (ADR-137); se llena con la agenda propia de E240 |
| Agenda de reuniones | Definido (7.17) | Sección `#agenda` de las páginas de servicio y de Contacto (ADR-142, ADR-143) |
| Enlace dentro de texto | Definido (7.18) | Internos, en bajadas, textos y notas (E210-I10) |
| Pase de examen ilustrativo | Definido (7.19) | Figura de la cabecera de un artículo sin terminal (ADR-159); su pie lo declara ilustración |
| Ficha de credencial | Definido (7.20) | Diálogo de detalle de las certificaciones de Educación (ADR-163) |

### 7.2 Navbar
- **Contenedor:** `<header>` pegajoso de 76 px. Fondo `bg` al 95 % en claro y `orient-950` al 88 % en oscuro, con desenfoque de 10–12 px y borde inferior `border`.
- **Distribución:** logotipo a la izquierda (sección 3, sin cambios); menú al centro; acciones a la derecha.
- **Escritorio (desde `xl`, 1.280 px):** Inicio, Educación, Experiencia ▾, Comunidad ▾, Servicios ▾ y Contacto (sección 2.1), en Work Sans 15 px, separados por 28–36 px (si no caben a 1.280 px, se reduce la separación hasta 20 px; si aun así no caben, el menú móvil se usa hasta un ancho mayor, ADR-138), color `text-muted`. Al pasar el cursor o con foco: color `text` y un subrayado de 2 px con degradado `vibrant` → `gold` que crece desde el centro en 350 ms. Página activa: subrayado fijo y `aria-current="page"`; el disparador del grupo de la página activa también lleva subrayado. El punto de quiebre se estima por el ancho de las opciones en ambos idiomas y E30-I04 lo confirma midiendo.
- **Desplegables:** panel `surface` sin radio, borde `border`, sombra `float` y línea superior de 2 px `gold` → `vibrant`. Opciones de 44 px de alto. Se abren con clic, Enter o Espacio y con el cursor; se cierran con Escape (devuelve el foco al disparador) y al salir. Chevron que gira 180° en 200 ms.
- **Acciones:** botón de apariencia de 44 × 44 y selector de idioma. "Descargar CV" no va en la barra (ADR-057, 7.9).
- **Botón de apariencia:** ícono de luna en claro y de sol en oscuro, en `icon` (en oscuro, `gold`). El nombre accesible dice la acción: "Activar tema oscuro" / "Activar tema claro" (y su equivalente en `en-US`).
- **Selector de idioma:** control segmentado de 44 px de alto con "ES" y "EN" (Work Sans 600, 12,5 px, interletraje 0,12 em) y divisor `border-strong`. El idioma actual va relleno (`orient-950` con texto blanco en claro; `orient-50` con texto `orient-950` en oscuro) y marcado con `aria-current="true"`. El otro idioma es un **enlace** a la página equivalente con `hreflang` y `lang`, y un nombre accesible del tipo "English version of this page" / "Versión en español de esta página". No se usan botones con `aria-pressed`.
- **Móvil y tableta (bajo 1.280 px):** se oculta el menú; aparece un botón de menú de 44 × 44 con el estilo del botón de ícono. El panel se despliega bajo la barra a todo el ancho, con fondo `bg` al 98 %, borde inferior `border` y relleno de 24 px. Contiene, en este orden: Inicio, Educación, rótulo de grupo "Experiencia" (no navegable) con sus 5 opciones, rótulo "Comunidad" con sus 2 opciones, rótulo "Servicios" con sus 3 opciones y Contacto. No lleva "Descargar CV" (ADR-057). Los rótulos de grupo usan el estilo kicker y las opciones hijas llevan una regla vertical `border` a la izquierda. Altura sin límite fijo (AT-011): el panel se desplaza si no cabe. Cerrado lleva `inert`. Escape lo cierra. Desde 420 px, el botón de apariencia y el selector de idioma quedan en la barra, junto al botón de menú; bajo 420 px pasan al final del panel del menú, después de Contacto y separados por una línea `border` (ADR-051). El logotipo no se achica.

### 7.3 Botones
| Variante | Claro | Oscuro | Medidas |
|---|---|---|---|
| Primario | Fondo `orient-950`, texto blanco; al pasar, fondo `primary` | Fondo `orient-50`, texto `orient-950`; al pasar, `vibrant` | Alto 46 px, relleno lateral 24 px |
| Primario grande (ADR-137) | Como el primario, con una flecha de 18 px a la derecha que se corre 5 px al pasar (350 ms, `--ease-out-soft`) | Como el primario | Alto 56 px, a todo el ancho de su contenedor. Un uso: tarjeta de reserva de las páginas de servicio (7.16). Con movimiento reducido la flecha no se mueve |
| Secundario | Contorno `border-strong`, texto `text`; al pasar, contorno `vibrant` | Contorno `border-strong`, texto `orient-50`; al pasar, contorno `vibrant` y texto blanco | Alto 46 px (44 px en la barra) |
| Dorado | Fondo `gold`, texto `orient-950`; al pasar, brillo +5 % | Igual | Alto 46 px. Dos usos: Instructor y «Descargar CV» del pie (ADR-112) |
| Ícono | 44 × 44, contorno `border-strong`, ícono `icon`; al pasar, contorno `vibrant` y fondo `stone` | Ícono según contexto; al pasar, fondo `orient-50` al 5 % | 44 × 44 |
| Flecha (carrusel) | 54 × 54, contorno `border-strong`, fondo `surface`; al pasar, fondo `orient-950` e ícono `gold` | Al pasar, fondo `gold` e ícono `orient-950` | 54 × 54 |

- **Botón de envío de Contacto (ADR-121):** el primario, con tres capas decorativas (`aria-hidden`) que no cambian su tamaño: relleno dorado, trazo SVG (`rect` con `pathLength="100"`) y el par de íconos `send` / `check`. **Enviando** (`data-state="sending"`, `aria-busy="true"`): fondo transparente, contorno `border`, texto `text`, sin efecto de hover, y un trazo de 2 px con el degradado `gold` → `vibrant` (28 % del perímetro) que lo recorre en bucle de 1,3 s. **Enviado** (`data-state="done"`): el `gold` lo llena de izquierda a derecha (`scaleX`, 550 ms, `--ease-out-soft`), texto `orient-950` (12,43:1) y `send` pasa a `check`. **Error:** vuelve al primario. Con movimiento reducido, el trazo queda fijo alrededor del botón, el relleno aparece sin desplazarse y el cambio de ícono es inmediato.

- Texto: Work Sans 600, 13 px, mayúsculas, interletraje 0,1 em. Ícono opcional de 16 px con 10 px de separación.
- Sin radio. Transición de color y borde en 250 ms.
- **Foco (todos los controles):** contorno de 2 px `focus` con separación de 2 px, solo con `:focus-visible`.
- Un enlace que descarga (CV) lleva el atributo de descarga y su peso o formato en el nombre accesible si se muestra.

### 7.4 Hero de Inicio
Lenguaje visual del prototipo, recompuesto para la lista de conservación de E40-I01 y la matriz de ADR-016.

- **Composición (desde 1.024 px):** grilla de 12 columnas; texto en 7 columnas y retrato en 5, centrados en vertical, con 48 px de separación. El hero ocupa el alto visible menos la barra (76 px) y el contenido va centrado en vertical (ADR-058). Fondo `bg` con campo de puntos (y halo en oscuro).
- **Columna de texto, en orden:**
  1. Rótulo "Felipe Cuevas · Ingeniero Informático" (`en-US`: "Felipe Cuevas · Computer Engineer"), kicker con regla dorada. Bajo 640 px puede partirse en dos líneas (ADR-155).
  2. Conmutador de 3 perfiles: control segmentado con el estilo del selector de idioma (44 px), `tablist` con flechas, Inicio y Fin; oculto sin JavaScript; recuerda el perfil en `perfil-hero` (ADR-023).
  3. `<h1>` con el titular del perfil (Sora 600). La parte destacada va en su propia línea, en Sora 300 recta, color `accent`, con máquina de escribir (motor de E30-I03); con movimiento reducido o sin JavaScript queda estática. Deja 16 px de separación con el rótulo y el conmutador. Bajo 640 px el cursor de la máquina de escribir de la parte destacada no se dibuja: la frase puede partirse en varias líneas y el cursor, que es el fondo de la caja del texto, quedaría al borde derecho y no al final de la última línea (AT-065). Desde 640 px y en escritorio no cambia, y quitarlo no mueve ninguna caja (CLS 0).
  4. Párrafo del perfil (`text-muted`): Work Sans 400, 1,0625 rem, interlineado 1,7, ancho máximo de 62 caracteres, a 16 px bajo el `<h1>`.
  5. Certificaciones, sin contenedor: rótulo "Profesional certificado" (`en-US`: "Certified professional") en estilo kicker y las 4 insignias de 40 px con su nombre al lado: Oracle, AWS, Python y Anthropic (ADR-054 y ADR-058). "Python" abrevia "Python Institute"; el nombre completo va en Educación y en el JSON-LD. Van en una fila; si bajo 640 px no caben, en 2 × 2. Las separaciones con el párrafo las mide y fija E40-I04. El hero no lleva llamados a la acción ni métricas por perfil (ADR-058).
- **Columna del retrato:**
  - Retrato `felipe_cuevas.webp` en proporción 4:5, **alto máximo de 440 px** desde 1.024 px, con carga prioritaria y dimensiones declaradas.
  - Marco desplazado (4.5) corrido 24 px a la derecha y abajo, desde 640 px.
  - **Riel social** sobre el borde derecho, centrado en vertical: 4 botones de 46 × 46 (LinkedIn, GitHub, REUF y correo) separados por 8 px, fondo `surface`, ícono de marca en `icon-rail`, contorno 1 px y sombra `rail`. Al pasar o con foco: fondo `orient-950` e ícono `gold` en claro; fondo `orient-400` e ícono blanco en oscuro; se corre 2 px a la izquierda. Globo de ayuda a la izquierda con el nombre (fondo `orient-950` en claro y `orient-50` en oscuro, 12 px, mayúsculas). Es una lista dentro de un `<nav>` con nombre accesible.
- **Medidas:** relleno vertical de 32 px desde 1.024 px y alto mínimo igual al área visible menos la barra. Presupuesto en la matriz de ADR-016: el contenido del hero debe caber en el área visible menos 76 px de barra (mínimo, 638 − 76 = 562 px en 1366×638). Si no cabe, se ajustan las separaciones y el tamaño del h1; nunca se quita un elemento sin ADR. E40-I04 vuelve a medir los 48 casos (4 áreas × 2 idiomas × 2 temas × 3 perfiles).
- **Móvil:** una columna en este orden: texto y luego retrato; riel social dentro del retrato, a 12 px del borde.

### 7.5 Encabezado de sección
- **Alineado a la izquierda:** regla dorada (48 × 2 px, degradado `gold` → `vibrant`) + rótulo kicker en una fila con 16 px de separación; titular h2 a 20 px; bajada opcional (`text-soft`, 300) a 20 px con ancho máximo de 52 caracteres.
- **Centrado:** rótulo entre dos reglas doradas simétricas (la derecha en espejo); titular y bajada centrados.
- **De banda:** rótulo centrado, h2 de banda y regla dorada bajo el titular, **en ambos temas**.
- **Con elemento decorativo:** `SectionHeader` admite un slot opcional entre el rótulo y el titular para un elemento decorativo (por ejemplo, el ícono de Agradecimiento, 11.13).

### 7.6 Tarjetas
- **Base:** fondo `surface`, sin radio, relleno de 40 × 34 px (arriba, lados) y 32 px abajo; línea superior de 2 px con degradado `gold` → `vibrant` inserta 34 px desde los lados; sombra `card`. Al pasar el cursor sube 4 px y pasa a sombra `card-hover` en 400 ms. En oscuro suma un contorno de 1 px `orient-50` al 6 % (al pasar, `vibrant` al 25 %).
- **Tarjeta de testimonio:** comilla decorativa, 5 estrellas de 15 px (las encendidas, rellenas con `gold-deep` en claro y `gold` en oscuro, token `--star-fill`; las apagadas, de contorno con opacidad 0,35) con la nota también en texto para lectores de pantalla, cita en `<blockquote>`, y pie con regla `border` a 32 px: foto circular de 48 px con anillo de 2 px del color de la tarjeta y 1 px `gold`; nombre en Sora 1 rem; cargo en `text-soft` 14 px. No se muestra el programa (los datos del sitio actual no lo traen). Si la foto no carga o no existe, se muestran las iniciales sobre `orient-800`, `primary` u `orient-600` (4.3); nunca se consulta un servicio externo (AT-024). En `en-US` lleva la marca "Translated from Spanish" (ADR-017).

### 7.7 Etiqueta (chip)
Contorno de 1 px `primary` al 25 % (oscuro: `vibrant` al 30 %), fondo `bg` al 80 % (oscuro: blanco al 4 %), texto `orient-800` (oscuro: `orient-50` al 85 %), relleno de 6 × 12 px, sin radio.

### 7.8 Banda y franja temática
- **Banda:** sección de ancho completo con fondo `band` y curvas de nivel (4.5), contenido en el contenedor y encabezado de banda (7.5).
- **Banda de cifras (Inicio):** fondo `band` con curvas de nivel (4.5, ADR-113); `dl` de 5 cifras, **5 columnas desde 1.024 px** y 2 columnas bajo esa medida (la quinta ocupa la fila completa). Sin borde superior ni divisores finos: las cifras se separan con barras verticales con el degradado `gold` → `vibrant` de la regla dorada (7.5), de 2 px de ancho y decorativas (`aria-hidden`); su alto lo fija E40-I04 (ADR-058). Las cifras cuentan de 0 a su valor una vez al entrar en pantalla, con las barras que se dibujan de arriba abajo y un brillo dorado al terminar (8, ADR-134); en reposo la banda se ve como se describe aquí. El brillo usa la variable de componente `--metric-shine`: `gold-deep` en claro (5,53:1 sobre `band`; `gold` daría 1,34:1) y `gold` en oscuro (7,92:1).
  - Encabezado de banda: rótulo "Trayectoria profesional" y titular "Resumen" (`en-US`: "Professional track record" y "Overview").
  - Las 5 cifras: certificaciones (derivada de `src/data/certifications.ts`, ADR-053), años como relator REUF, módulos REUF, años como docente y alumnos.
  - Cada cifra: `dt` arriba (12 px, interletraje 0,1 em, mayúsculas, `text-soft`), cifra a 12 px bajo él y línea de contexto de 14 px en `text-soft` a 10 px de la cifra. Texto centrado en cada celda (ADR-113). El rótulo, la cifra y el contexto de las 5 celdas ocupan tres filas comunes (`subgrid`): las cifras quedan en una misma línea aunque un rótulo o un contexto ocupe más líneas, como «Years as REUF instructor» en inglés. El signo "+" va antepuesto, en `primary` en claro y `gold` en oscuro (4.3).
- **Banda de cifras de Talento Digital (ADR-119):** fondo `band` con curvas de nivel en espolones (4.5). `dl` de 3 cifras en 3 columnas en todos los anchos, separadas por las barras degradadas de la banda de Inicio. Cada cifra va centrada, con el rótulo arriba y la cifra debajo, en dos filas comunes (`subgrid`): no hay línea de contexto. La cifra usa `clamp(1.625rem, 3vw, 2.6rem)` (5.2) y el relleno lateral de cada celda baja a 8 px bajo 480 px y a 0 bajo 360 px, para que «+2.000» quepa en su columna (AT-158).
- **Franja temática (Educación, ADR-036 y E20-I05):** variante de la banda con dos zonas: título de la categoría (encabezado alineado a la izquierda) y contenido (insignias pequeñas). Alterna la orientación en zigzag sin cambiar el orden del HTML. La franja espejo (`mirror` en `ThemeStripe`, `align="end-lg"` en `SectionHeader`) pone la zona del título a la derecha y alinea a la derecha el rótulo, el titular y la barra, con la barra después del rótulo. Las franjas alternan fondo `band` y fondo `bg` para que el zigzag se lea. Bajo 1.024 px se apila en una columna, título primero, y todo se alinea a la izquierda con la barra antes del rótulo. En Educación, las tres franjas de certificaciones van como filas de un **marco único** (ADR-135): un panel a 56 px de la bajada con el lenguaje de tarjeta (7.6: `surface`, borde `border`, sombra `card` y línea superior `gold` → `vibrant` inserta 34 px), sin elevación al pasar el cursor, con las filas separadas por un divisor `border`. Cada fila conserva su tono y su textura, sin zigzag: desde 1.024 px, título a la izquierda y arriba (4fr) y grilla de insignias a la derecha (8fr), con 48 px de separación y de relleno; bajo esa medida, una columna con relleno de 32 px (24 px bajo 768 px). Título: número de orden decorativo («01 / 03», Sora 400 de 28 px en `--metric-sign` y rótulo), h3 de 1,625 rem y conteo de credenciales en 14 px `text-soft`, derivado de los datos. `ThemeStripe` no cambia para las demás páginas.
  - Fondo (`texture` en `ThemeStripe`, ADR-114 y ADR-165): `plain` (por defecto, solo con fondo `bg`: sin textura propia, porque la lleva la sección que la contiene); `contour` (obligatorio con fondo `band`: curvas de nivel, con la composición por el slot `decor`); `dots` (solo con fondo `bg`: campo de puntos y halo, 4.5). En Educación, las filas del marco único (ADR-135) usan las mismas texturas sin `ThemeStripe`: `ai` con relieve, `cloud` con puntos y `dev-data` con cordillera. En Talento Digital (ADR-119), las franjas `bg` llevan puntos (la de Java, con la capa del encabezado) y las `band` llevan curvas: dunas (`pf1487`), dos cimas (`pf1164-2`) y quebrada (`pf1163`).

### 7.9 Pie
- **Fondo:** `footer` (`orient-50` en claro, `orient-950` en oscuro), con una línea superior de 2 px con degradado transparente → `gold` (20 %) → `vibrant` (80 %) → transparente.
- **Relleno:** 64 px arriba y 40 px abajo.
- **Columnas (3 desde 768 px; una bajo esa medida):**
  1. **Marca:** ícono del logotipo y "Felipe Cuevas" en el estilo de la sección 3, sin animación, más una frase de dos oraciones (`text-muted`, Work Sans 400, 15,5 px, interlineado 1,75, máximo 44 caracteres de ancho; 6,73:1 en claro y 9,60:1 en oscuro): «Ingeniero informático. Formo desarrolladores full stack en bootcamps y aulas universitarias, y construyo aplicaciones web con Java, Python e IA.» (`en-US`: «Computer engineer. I train full stack developers in bootcamps and university classrooms, and build web applications with Java, Python and AI.»). Bajo la frase, el botón dorado "Descargar CV" de 46 px (7.3, ADR-112) con ícono de descarga, atributo de descarga y nombre accesible "Descargar CV (PDF)" / "Download CV (PDF)". Cada idioma descarga su CV: `CV_Felipe_Cuevas_2026_ES.pdf` en `/es/` y `CV_Felipe_Cuevas_2026_EN.pdf` en `/en/` (ADR-057, ADR-161 y ADR-162). Es el acceso al CV de todo el sitio.
     - La frase ocupa 3 líneas o menos desde 1.280 px; entre 768 y 1.279 px puede ocupar hasta 6 (AT-160).
  2. **Navegación** (centrada): rótulo kicker con regla dorada corta (32 × 2 px) y 7 enlaces: Inicio, Educación, Experiencia (a la página Resumen), Recursos, Servicios (a Desarrollo de Software, ADR-138), Contacto y Política de privacidad (`en-US`: Home, Education, Experience, Resources, Services, Contact y Privacy policy). El enlace de privacidad es el séptimo y está en el pie de todas las páginas (E155-I01, ADR-087). No lleva Eventos (ADR-077).
  3. **Redes** (alineada a la izquierda en todos los anchos): rótulo y lista de las 4 redes; en cada una, el ícono de marca de 18 px en `icon` va antes del texto `text-muted`. El correo se muestra como «Correo electrónico» / «Email» (diccionario, `footer.email`) y abre `mailto:contacto@felipecuevas.dev`.
- **Enlaces de navegación y redes:** al pasar el puntero o con foco de teclado, el texto pasa a `text` y aparece a la derecha una flecha decorativa de 16 px (`aria-hidden`) que se desliza 6 px en `--duration-base`: → en los enlaces internos y el correo, ↗ en los que abren pestaña nueva (LinkedIn, GitHub y REUF). Con movimiento reducido, la flecha aparece sin moverse. En pantallas táctiles solo aparece con foco (ADR-112).
- **Barra inferior:** borde superior `primary` al 20 % (oscuro: `border`), 24 px de relleno; © con año y "Felipe Cuevas", en `text-soft` 14 px. El enlace de privacidad va en la columna de navegación (ADR-057).
- El botón de apariencia ya no está en el pie (ADR-021). Las columnas "Tecnologías" y "Certificaciones" del pie actual no forman parte del diseño nuevo.

### 7.10 Formularios (lenguaje base para E140)
Etiqueta visible sobre el campo (Work Sans 600, 12,5 px, mayúsculas, `text-soft`); campo de 48 px de alto, fondo `surface`, contorno 1 px `border-strong`, sin radio; foco con contorno `focus`; error en texto bajo el campo, asociado con `aria-describedby` y anunciado, con ícono además del color. El botón de envío es el primario y nunca se deshabilita (ADR-035). En Contacto (E140-I01), el error marca el campo con `aria-invalid`, contorno de 2 px en `focus` y, bajo el campo, ícono `alert` de 18 px en `accent` con texto 600 de 14 px en `text`. El sistema no tiene color de error (AT-098). En Contacto, el envío se muestra en el botón (7.3, ADR-121), que nunca se deshabilita: mientras se envía lleva `aria-busy="true"` e ignora otro clic. La región `role="status"` recibe «Enviando tu mensaje…» oculta a la vista (`sr-only`) y solo se ve cuando hay un error. El relleno dorado del botón al terminar bien es el del botón dorado (7.3), no un color de éxito: el sistema sigue sin color de éxito ni de error.

En la agenda (7.17, ADR-142): el campo de solo lectura (categoría) lleva contorno discontinuo `border-strong` sobre `bg-alt`; la ayuda va bajo el campo y el contador de caracteres a la derecha, ambos en `text-soft` 13 px. El resumen («Vas a agendar: …») va sobre el botón y el mensaje de envío bajo él, a la vista. El foco va al primer dato que falta o es inválido.

### 7.11 Aviso y volver arriba
- **Aviso (toast):** fijo abajo al centro, 24 px sobre la zona segura; fondo `orient-950` y texto blanco en claro, fondo `orient-50` y texto `orient-950` en oscuro; línea superior de 2 px (`vibrant` en claro, `gold` en oscuro); `role="status"`; desaparece a los 2,8 s.
- **Volver arriba:** botón de ícono de 44 × 44 fijo abajo a la derecha, con el estilo de la flecha del carrusel, visible tras desplazarse una pantalla.

### 7.12 Carrusel de testimonios
- Encabezado de la sección: rótulo "Testimonios" y titular "Lo que dicen mis alumnos" (`en-US`: "Testimonials" y "What my students say").
- Es un carril con ajuste por tarjeta (`scroll-snap`) en todos los anchos; barra de desplazamiento oculta. Desde 1.100 px muestra 3 tarjetas por página, desde 768 px 2, y bajo esa medida 1 (86 % de ancho). Las páginas son 4, 6 o 12 según el ancho. Separación de 24 px entre tarjetas (32 px desde 1.100 px).
- Controles centrados a 48 px: flecha anterior, indicador de líneas (activa de 32 × 2 px en `text`; resto de 16 × 2 px al 20 %), contador "01 / 04" en Sora 14 px tabular y flecha siguiente. Las flechas son de 54 × 54 px, dan la vuelta y nunca se deshabilitan.
- Bajo 640 px se oculta el indicador de líneas y quedan las flechas y el contador.
- **Sin avance automático.**
- Cada página nueva se anuncia de forma discreta (región `aria-live="polite"` con el contador) y el foco no salta.
- Sin JavaScript no hay carril ni controles: las 12 tarjetas se ven en una grilla de 1, 2 o 3 columnas.
- Con JavaScript, el carril es una parada de tabulación (`tabindex="0"`, con el nombre accesible «Testimonios de alumnos») y se desplaza con las flechas del teclado, con el contorno de foco de 2 px de 7.3 (AT-112). Sin JavaScript no hay carril y no hay parada extra.

### 7.13 Sombras (tokens)
| Token | Claro | Oscuro |
|---|---|---|
| `card` | `0 1px 0 orient-950/6 %, 0 24px 50px -36px orient-800/50 %` | `0 0 0 1px orient-50/6 %, 0 28px 50px -34px black/85 %` |
| `card-hover` | `0 1px 0 orient-950/6 %, 0 30px 60px -34px orient-800/60 %` | `0 0 0 1px vibrant/25 %, 0 34px 60px -32px black/90 %` |
| `float` | `0 20px 40px -20px orient-950/35 %` | `0 0 0 1px orient-50/8 %, 0 24px 44px -20px black/80 %` |
| `rail` | `0 0 0 1px orient-950/8 %, 0 10px 22px -12px orient-800/45 %` | `0 0 0 1px orient-50/10 %, 0 12px 24px -12px black/70 %` |

### 7.14 Iconografía
Íconos de contorno de **Material Symbols Light** (Google, licencia Apache 2.0; ADR-063), de la colección `material-symbols-light` de Iconify: peso 200, tamaño óptico 24, grado 0, variantes «-outline», con el mismo nombre que tenían en el sitio antiguo. Las rutas SVG se copian a `icons.ts` y se pintan rellenas en SVG en línea, con `viewBox="0 0 24 24"` y color `currentColor`. No hay paquetes ni fuentes de íconos (AT-016). Son decorativos (`aria-hidden`) salvo que sean el único contenido de un control (entonces el control lleva nombre accesible). Las redes y los SVG de tecnologías conservan sus SVG de marca propios, sin cambios. **Logos de instituciones (ADR-133):** en Instructor, Alun, Alura Latam y Skillnest llevan el SVG que entregó Felipe, en `src/assets/institutions/`, sin cambios y como `<img>` decorativo (`alt=""`). Como traen fondo propio y son cuadrados, van sin placa clara: caja cuadrada de 44 px (64 px en la experiencia destacada) con contorno 1 px `border-strong` y el logo a todo el tamaño de la caja. Las demás instituciones llevan un ícono de Material Symbols. El trazo de 1 px se validó a simple vista en Educación; el contraste de los íconos se midió en E170-I01 (12-11-2026): todos cumplen 3:1 sobre fondo plano; los controles que son solo ícono tienen 6,35:1 como mínimo en claro y 12,43:1 en oscuro; los íconos sobre degradados (hero y logotipo) no se midieron. **Excepción:** el ícono `ai-chip` (chip con «AI», temática Inteligencia Artificial de Recursos, ADR-130) no viene de Material Symbols; lo creó Felipe y es de su autoría. Se dibuja en el mismo lienzo de 24 px y con el relleno con `currentColor`. **Íconos de servicio (ADR-137):** las páginas de servicio llevan íconos propios, no de Material Symbols, uno por servicio y uno de calendario. Lienzo de 24 px, sin relleno, trazo de 1,25 px (1,3 px a 28 px o menos), puntas y uniones redondeadas. La forma principal lleva un trazo con degradado lineal de esquina a esquina, de `primary` a `orient-600` en claro y de `vibrant` a `orient-200` en oscuro; el detalle va en `gold-deep` en claro y `gold` en oscuro. Cada degradado tiene un `id` único en la página. Tamaños: 28 px en el índice, 56 px en las franjas y 22 px en la tarjeta de reserva. Son decorativos (`aria-hidden`). Viven en `icons.ts` aparte de `symbolIcons`, porque se pintan con trazo y no con relleno.

### 7.15 Terminal ilustrativa (ADR-132)
- `<figure>` con `<figcaption>` visible: «Ejemplo ilustrativo de una sesión; las preguntas reales cambian según tu proyecto.» (`en-US`: «Illustrative example of a session; the real questions depend on your project.»), 13 px, `text-soft`, a 10 px bajo el panel. Solo muestra lo que el artículo ya afirma (entrevista, nivel propuesto, archivos generados y validador); nunca una salida inventada como real.
- **Panel:** sin radio, línea superior de 2 px `gold`, sombra `card`. Es la única superficie oscura del tema claro y se declara con variables de componente (ADR-046):
  | Variable | Claro | Oscuro |
  |---|---|---|
  | `--terminal-bg` | `orient-950` | `orient-900` |
  | `--terminal-border` | ninguno | 1 px `orient-50` al 10 % |
  | `--terminal-text` | `orient-50` (16,71:1) | `orient-50` (14,75:1) |
  | `--terminal-muted` | `orient-50` al 75 % (9,60:1) | `orient-50` al 75 % (8,74:1) |
  | `--terminal-prompt` | `gold` (12,43:1) | `gold` |
  | `--terminal-ok` | `vibrant` (7,54:1) | `vibrant` (6,65:1) |
- **Barra superior:** 12 × 20 px de relleno, borde inferior `orient-50` al 10 %, nombre de la sesión en IBM Plex Mono 400 de 12 px en `--terminal-muted` y tres puntos decorativos de 8 px (`rounded-full`, el último `gold`), `aria-hidden`.
- **Cuerpo:** `<pre><code>` en IBM Plex Mono 400 de **14 px**, interlineado 1,75, relleno de 20 × 20 px, con `overflow-x: auto`, `role="region"`, `aria-label` y `tabindex="0"`, como el bloque de código (11.2). El signo `›` del prompt va en `--terminal-prompt` y es decorativo; las marcas ✓ van en `--terminal-ok` con su texto legible.
- Queda en la primera pantalla: no anima (8). IBM Plex Mono no se precarga (5.1): el panel reserva su alto para que el cambio de fuente no produzca CLS, y el LCP de la cabecera se mide en la iteración.

### 7.16 Tarjeta de reserva tipo invitación (ADR-137)
- Panel `surface` con sombra `card` y relleno de 10 px. Dentro, un marco de 1 px `border` con relleno de 30 × 32 px (arriba, lados) y 26 px abajo, y cuatro esquinas de 14 × 14 px en `gold-deep` (claro) o `gold` (oscuro), trazo de 1 px, superpuestas al marco.
- **Fila superior** (44 px como mínimo): ícono de calendario (7.14), «Próximo horario libre» en `text-soft` 14 px con interlínea de 22 px (hasta 2 líneas) y, a la derecha, los botones de día anterior y siguiente (`arrow-left` y `arrow-right` de 16 px, área de 44 × 36 px). Dan la vuelta al llegar al extremo y nunca se deshabilitan.
- **Fecha:** el número del día (5.2) con el mes (Sora 600, 1,25 rem, `heading`) y el día de la semana (`text-soft`, 15 px) a la derecha, alineados por abajo. La fecha va en una región `aria-live="polite"`, que se activa después del primer llenado.
- **Regla con rombo:** dos líneas de 1 px `border` y al centro un rombo de 7 px con contorno de 1 px en `gold-deep` (claro) o `gold` (oscuro); 24 px de margen arriba y abajo.
- **Horarios:** los primeros 4 libres del día, en hora de Chile y sin AM, como botones de radio en 4 columnas iguales con 4 px de separación, 44 px de alto, sin fondo, con borde inferior de 1 px `border`; el primero viene elegido. El elegido: texto `heading` y borde inferior de 2 px en `gold-deep` (claro) o `gold` (oscuro). Grupo con `role="radiogroup"` y nombre accesible.
- **Botón:** primario grande (7.3) a 26 px de los horarios: «Agendar a las 9:15» (`en-US`: «Book at 9:15 AM»). Lleva a `#agenda` con día y horario elegidos y el foco en ese horario.
- **Pie:** a 16 px, centrado: «Google Meet» y «15 minutos · hora de Chile», cada uno con su ícono de 15 px, `text-soft` 13 px.
- **Estado estático** (sin JavaScript, cargando, sin horarios, apagada o error): el título es «Horario de reuniones» (`en-US`: «Meeting hours»), la fecha muestra «Lunes, miércoles y viernes» (`en-US`: «Mon, Wed and Fri») con su propio tamaño (5.2), los horarios se reemplazan por «8:00 a 11:00», no hay flechas y el botón lleva a `#agenda`. El alto no cambia entre estados (CLS 0).

### 7.17 Agenda de reuniones (ADR-142, ADR-143)
- **Panel:** `surface` con contorno de 1 px `border` y sombra `card`; relleno de 24 × 16 px (desde 640 px, 40 × 34 px). Desde 1.024 px, dos columnas (5fr y 7fr, separación de 48 px): día y horario, y formulario. Bajo esa medida, una.
- **Día:** una fila por semana, con lunes, miércoles y viernes en su columna y un rótulo «Semana del …» (`text-soft` 13 px). **Horario:** 2 columnas, 3 desde 480 px, con celdas de 56 px como mínimo.
- **Opciones** (día y horario): botones de radio nativos con contorno de 1 px `border-strong`, 44 px como mínimo; al pasar, contorno `vibrant`; la elegida se invierte (fondo y texto del botón primario) y va en 600, así que no depende solo del color. Foco: contorno de 2 px `focus`.
- **Zonas horarias:** se indica la zona usada. Cada horario muestra la hora local y, si difiere, «… en Santiago»; si además cambia la fecha, también la fecha local. Los días se agrupan por fecha de Chile.
- **Carga:** bloques `border` sin animación, con el alto reservado.
- **Sin horarios, error con «Reintentar» y apagada:** reemplazan el formulario dentro del panel.
- **Tarjeta de reserva en curso y resultado:** al enviar (validación correcta y token de Turnstile), el panel desaparece y queda una tarjeta compacta con el marco de 7.16 (superficie, sombra y cuatro esquinas doradas), centrada y de 480 px como máximo. Tiene tres estados en el mismo alto, el de la confirmación. Arriba, siempre, ícono de 22 px en `accent` y h3 en Sora 600 1,375 rem:
    - **«Reservando tu reunión…»** (`en-US`: «Booking your meeting…»): ícono de calendario, título y regla con rombo, centrados en vertical. Sin animación.
    - **«Reunión agendada»:** fecha grande (5.2) con mes y día de la semana, hora en Sora 600 1,75 rem y, si el reloj difiere, «… en Santiago» en `text-soft` 14 px; la regla; «Entrar a Google Meet» (primario a todo el ancho, 56 px, ícono de enlace externo) o el aviso sin enlace; el correo de la invitación y el aviso de reagendamiento. La fecha grande es la local de la persona; para lectores de pantalla va en una frase.
    - **«No pude confirmar tu reserva»:** ícono de alerta, título, regla y el texto, centrados en vertical y sin fecha.
- En cada estado la tarjeta queda bajo la barra (16 px de aire) con el foco en su título; desplazamiento suave solo sin movimiento reducido.
- **Rechazo:** vuelve el formulario con lo escrito, el aviso junto a lo que hay que corregir (el de horario va sobre la lista) y el foco ahí; los avisos generales van bajo el botón, centrado en pantalla. Ese regreso mueve la página (CLS 0,17 a 0,90 medido en local): es el salto que queda.
- Bajo el panel o la tarjeta siempre quedan un botón secundario y el correo; con la tarjeta, centrados. En las páginas de servicio el botón es «Contacto»; en Contacto es «Envíame un mensaje» («Send me a message»), que sube al formulario.
- **Sin JavaScript:** el aviso y el correo; el panel no se muestra. En las páginas de servicio, además, «Contacto»; en Contacto no hay botón, porque el formulario tampoco envía.
- **En Contacto (ADR-143):** categoría fija «General» (`general`) y textos propios: «Videollamada» / «Agenda una reunión (15 min)» / «Elige día y horario para una videollamada de 15 minutos por Google Meet.». Sin tarjeta de reserva en la cabecera y sin aparición al hacer scroll. Apagada o sin JavaScript: «La agenda no está disponible. Escríbeme por correo.» («Scheduling is not available. Email me instead.»).

### 7.18 Enlace dentro de texto (E210-I10)
- Enlace interno escrito dentro de una bajada, un párrafo o una tarjeta. No es un botón, ni un enlace de navegación, del pie o de una lista de enlaces.
- Color `text`, peso 600 y subrayado (`text-underline-offset: 3px`), como los enlaces externos de Docente (11.7) y Foro (11.10). No usa `accent` (sobre `band` en claro da 4,09:1, AT-114). Al pasar, color `heading`. Foco: el de 7.3.
- Es un `<a>` normal a la página del mismo idioma: misma pestaña y sin ícono. Dentro de un texto en negrita se ve igual.
- Va en la línea del texto, así que queda exento de la zona táctil de 44 × 44 px de la sección 8.

### 7.19 Pase de examen ilustrativo (ADR-159)
- Figura de la cabecera de un artículo de la bóveda que no lleva terminal (11.11). `<figure>` con pie visible de 13 px en `text-soft` («Ilustración: no es un documento de Pearson VUE.» / «Illustration: not a Pearson VUE document.»). No imita un documento real: sin logos, códigos ni números de reserva.
- Dos piezas en fila: cuerpo (`1fr`) y talón (8,5 rem; 6,5 rem bajo 480 px), sobre `surface` con contorno `border` y borde superior de 2 px `gold`. Las une una perforación: línea discontinua de 2 px `border-strong` en el borde izquierdo del talón y muescas de 14 px de radio arriba y abajo, recortadas con máscara radial en las dos piezas. Sombra suave hacia abajo con `drop-shadow`, que sigue las muescas: `orient-950` al 14 % en claro y `black` al 45 % en oscuro.
- Cuerpo: rótulo en IBM Plex Mono 400 de 12 px en mayúsculas `kicker`, nombre en Sora 600 de 1,35 rem `heading` y `dl` de 4 datos en 2 columnas (una bajo 480 px) bajo una regla discontinua `border-strong`: `dt` en IBM Plex Mono 400 de 11 px en mayúsculas `text-soft` y `dd` de 15 px, 600, en `text`.
- Talón, decorativo (`aria-hidden`): degradado vertical de `gold` al 18 % sobre `surface` hasta `surface` (en oscuro, de `orient-800` a `surface`, porque el dorado sobre el azul oscuro se ve verde oliva), ícono `verified` de 28 px en `icon`, cifra en Sora 600 de 2,25 rem `heading` y rótulo en IBM Plex Mono 400 de 11 px `text-soft`. Lo que dice el talón ya está en los datos del cuerpo.
- Queda en la primera pantalla: no anima.

### 7.20 Ficha de credencial (ADR-163)
- Diálogo de detalle de las certificaciones de Educación (11.4): `<dialog>` nativo de 900 px como máximo (`100% − 32px`), sin radio, sobre `surface` con contorno `border`, línea superior de 2 px `gold` → `vibrant` y sombra `float`; el fondo de la página queda en `orient-950` al 60 %.
- Desde 768 px, dos columnas: 300 px para la insignia y el resto para los datos. Bajo 768 px, la insignia va arriba.
- Columna de la insignia: banda `band` con curvas de nivel (`ContourLines`, forma `a` en la esquina superior derecha, sin máscara central), insignia de 210 px (150 px bajo 768 px) con sombra suave hacia abajo (`drop-shadow`, `orient-950` al 18 % en claro y `black` al 55 % en oscuro) y, a 24 px bajo ella, «Verificable en {verificador}» (`en-US`: «Verifiable on») centrado, en IBM Plex Mono 400 de 12 px `text-soft`, con el ícono `verified` de 16 px en `icon`; si ocupa 2 líneas, también centradas. El verificador sale del dominio del enlace: Credly, Oracle CertView u OpenEDG.
- Columna de datos: rótulo con la regla dorada y el nombre de la categoría, sin posición ni conteo; nombre en h2, Sora 600 de 1,875 rem (1,625 rem bajo 768 px), con el guion largo unido a la palabra anterior (espacio de no separación) para que la línea no parta antes de él; emisor y fecha en 14 px `text-soft`; regla `border`; «Habilidades validadas» con las habilidades como etiquetas (7.7); la descripción y «Verificar credencial» como botón primario (7.3).
- Botón de ícono «Cerrar» (7.3) fijo en la esquina superior derecha, sobre `surface`: queda a la vista aunque la ficha se desplace (a 360 px la ficha es más alta que la ventana).
- La insignia grande y el verificador van en un `<template>` por credencial: se descargan solo al abrir la ficha. Texto alternativo «Insignia de {nombre}» (`en-US`: «Badge: {nombre}»).
- Entrada con opacidad y 4 px en `base` (8); con movimiento reducido, sin animación.

## 8. Movimiento y accesibilidad
- **Obligatorio:**
  - respetar `prefers-reduced-motion` (sin aparición al hacer scroll ni tecleo);
  - el contenido es visible sin JavaScript;
  - sin CLS por animaciones;
  - foco siempre visible;
  - contraste AA.
- **Duraciones (tokens):** `fast` 200 ms (globos, chevron), `base` 250 ms (color y borde), `medium` 350 ms (subrayado de la navbar), `slow` 400 ms (elevación de tarjetas), `theme` 700 ms (barrido del cambio de tema, ADR-110).
- **Curvas:** `ease` estándar para color; `cubic-bezier(.2, .7, .2, 1)` para desplazamientos y elevación; `cubic-bezier(.16, 1, .3, 1)` (*expo out*) para el barrido del cambio de tema.
- **Permitido:** cambios de color, borde y opacidad; desplazamientos de 2 a 4 px (12 px en la aparición al hacer scroll); 5 px en la flecha del botón primario grande (7.3); escalado del subrayado; giro del chevron; desplazamiento suave entre anclas; las máquinas de escribir del logotipo y del hero; el barrido diagonal al cambiar de tema (ADR-110), durante el cual se apagan las transiciones propias de los componentes; el pulso del punto vivo de Experiencia (ADR-115); la aparición y salida al hacer scroll de los elementos del mapa (ADR-129); el trazo del botón de envío de Contacto mientras se envía (ADR-121); el conteo de las cifras de `StatsBand` en Inicio, con sus separadores que se dibujan y un brillo único al terminar (ADR-134); el trazo único del mapa de datos de Privacidad al cargar y la línea de avance de su barra de índice (ADR-164).
- **No permitido:** aparición al hacer scroll fuera del mapa de 8 o en la primera pantalla; parallax; animaciones en bucle salvo el cursor de la máquina de escribir, el pulso del punto vivo de Experiencia y el trazo del botón de envío de Contacto; animar el fondo de la página al cambiar de tema, salvo el barrido diagonal de ADR-110.
- **Excepción acotada (ADR-115):** el punto vivo del final de la línea de tiempo de Experiencia pulsa en bucle (pseudoelemento de 10 px que crece hasta 2,6 veces y se desvanece, 2,4 s, `--ease-out-soft`). Es la única animación infinita de la página, solo CSS, decorativa (`aria-hidden`) y sin CLS. No sienta precedente: otra animación en bucle necesita su propio ADR. Riesgo aceptado: no tiene control de pausa propio (WCAG 2.2.2, AT-164).
- **Excepción acotada (ADR-121):** el trazo `gold` → `vibrant` recorre en bucle el perímetro del botón «Enviar mensaje» de Contacto (1,3 s, lineal) solo mientras dura el envío (`data-state="sending"`); termina con la respuesta del servidor. Es decorativo (`aria-hidden`), solo CSS y sin CLS. No sienta precedente.
- **Conteo de cifras (ADR-134):** las 5 cifras de `StatsBand` cuentan de 0 a su valor una sola vez por carga, cuando el borde superior de la franja pasa el 75 % del alto de la ventana (1,5 s, ease-out cúbica, 140 ms entre cifras); los separadores se dibujan de arriba abajo (1,1 s, *expo out*) y un brillo dorado cruza cada número una vez al terminar (1,1 s). JavaScript sin dependencias (`src/scripts/stats-count.ts`). El valor final está siempre en el HTML y el conteo es una copia visual `aria-hidden`. No se arma si la franja está a la vista al cargar; sin CLS.
- **Mapa de datos de Privacidad (ADR-164):** al cargar, las 2 conexiones del mapa se trazan una sola vez (700 ms, *expo out*, desde 250 ms y escalonadas 450 ms) y un punto `vibrant` de 7 px recorre cada una (900 ms); después se trazan el bus y los tramos de los servicios, y los 3 servicios pasan de 35 % de opacidad y −4 px a reposo (escalonados 120 ms); unos 2,2 s en total. Solo CSS, sin bucle, decorativo (`aria-hidden` en las conexiones) y sin CLS; los nodos son enlaces y nunca quedan ocultos. Es la única animación al cargar en la primera pantalla fuera del logotipo y del hero, y no sienta precedente. La barra de índice lleva una línea de avance de 2 px (`gold` → `vibrant`) que crece con la lectura, con línea de tiempo de vista y la doble guarda de ADR-129.
- **Con `prefers-reduced-motion: reduce`:** se anulan transiciones, desplazamiento suave y el barrido del cambio de tema (el tema cambia al instante), las máquinas de escribir no arrancan, el punto vivo de Experiencia queda quieto con un halo fijo, el trazo del botón de envío de Contacto queda fijo alrededor del botón, la redirección a Agradecimiento es inmediata, la aparición y salida al hacer scroll no corre (los elementos se ven completos y quietos), las cifras de Inicio no cuentan ni se animan sus separadores y su brillo, la ficha de credencial de Educación se abre sin animación, y el mapa de datos de Privacidad aparece completo, sin trazo ni punto, y su barra de índice no muestra la línea de avance.
- Zona táctil mínima de 44 × 44 px en todo control.
- No se usa AOS (E20-I04). Aparición y salida al hacer scroll con `scroll-reveal` y `scroll-reveal-figure` (ADR-129): opacidad y 12 px de desplazamiento vertical (las cifras, además, con escala 0,98 a 1), entrada `entry 0 %–60 %` y salida `exit 40 %–100 %`, solo con `prefers-reduced-motion: no-preference` y `@supports` (las fichas de Privacidad solo aparecen, sin salida, ADR-164), y nada queda oculto sin soporte, al imprimir ni sin JavaScript. La clase va en el envoltorio (`li` o celda), nunca en la tarjeta, y se anula con `:focus-within`. En las fichas de Privacidad va en el cuerpo de cada ficha, no en la ficha, para que el marcador y el riel queden quietos (ADR-165). Las cifras se escalonan con `--reveal-index` (6 % por índice). «Nunca en la primera pantalla» se mide en la matriz de ADR-016 y a 360, 768 y 1.280 px; en ventanas más altas algunas piezas pueden cargar a medio aparecer y llegan a reposo al bajar (AT-173, aceptado). Mapa de elementos animados:

| Página | Con aparición y salida | Sin animación |
|---|---|---|
| Inicio | `StatsBand` (cifras, escalonadas, con conteo, barras y brillo, ADR-134); encabezado de `Testimonials` | Hero y carril |
| Educación | `FormationSection` (solo el panel de segundo nivel, ADR-156); encabezado de `CertificationsSection`; cifras de `ReufClosing` | Hero y tarjetas destacadas de `FormationSection` |
| Experiencia | Ninguno | `ProfilesGrid` (empieza en la primera pantalla a 1.920 × 950) y `ExperienceTimeline` |
| Desarrollador | `TechnologyWall`; `Portfolio` | `TechnicalAspects` y filtros |
| Docente | `InstitutionsZigzag`; `SpecialRoles` | `CoursesGrid` |
| Instructor | `CoursesMosaic`; `PlansTimeline`; `TeachingGrid` | `TitularBand` |
| Talento Digital | `BootcampsZigzag` desde la 2.ª; `Achievements` (variante cifra) | Hero |
| Foro | `CategoriesGrid` | `StepsBand` (queda en la primera pantalla), Giscus |
| Recursos | `ThemeGrid`; artículo de la bóveda: secciones 2 a 9, como hoy. En las que tienen piezas repetidas (pasos del flujo, tarjetas de niveles, caminos de instalación y pasos de «Tu primera vez») la clase va en cada `li` o tarjeta; en las de un solo bloque (2, 5, 8 y 9) va en la sección. En un artículo con banda de fases (ADR-159), cada columna de la banda | `RouteCatalog` (queda en la primera pantalla), página de ruta, y en el artículo la cabecera (con la terminal o el pase de examen), el índice y la sección 1 (con «Antes y después») |
| Páginas de servicio | Encabezados de «Credenciales», de «Cómo trabajo», de «Preguntas frecuentes» y de `#agenda` | Cabecera, tarjeta, índice y franjas |
| Contacto | Ninguno | `ChannelsBand` (queda en la primera pantalla), formulario, botón y agenda |
| Privacidad | Cuerpo de las fichas de la 2.ª a la 9.ª, solo aparición, sin salida (ADR-164 y ADR-165) | Cabecera (salvo el trazo único del mapa al cargar), barra de índice, marcadores y riel |
| Agradecimiento y 404 | Ninguno | Todo |

## 9. Reglas de Tailwind CSS v4
- Los tokens se declaran en `@theme`, en la hoja global. No hay `tailwind.config.js`.
- El escaneo de fuentes se restringe a `src/` (ADR-004).
- La variante oscura se controla con la clase `.dark` en `<html>` (ADR-042), con la clave `theme` (ADR-023).
- No se usan colores, tamaños ni sombras arbitrarias fuera de los tokens, salvo con una justificación escrita en la iteración.
- **Convenciones de nombres (en inglés, ADR-025):**
  - paleta base: `--color-orient-50` … `--color-orient-950`, `--color-orient-925`, `--color-stone`, `--color-primary`, `--color-vibrant`, `--color-gold`, `--color-gold-deep`;
  - semánticos: `--color-bg`, `--color-bg-alt`, `--color-surface`, `--color-band`, `--color-footer`, `--color-text`, `--color-heading`, `--color-text-muted`, `--color-text-soft`, `--color-accent`, `--color-kicker`, `--color-icon`, `--color-icon-rail`, `--color-border`, `--color-border-strong`, `--color-focus`; cambian de valor según el tema y los componentes usan solo estos;  Los colores por tema que la sección 7 fija para un componente y que no son semánticos (hover del botón de ícono y de la flecha, contorno de tarjeta en oscuro, etiqueta, relleno de estrella) se declaran como variables de componente en la hoja global, con los valores exactos de la sección 7 (ADR-046). No se agrega ninguna otra sin que esté escrita en la sección 7.
  - variables de componente declaradas en la hoja global con los valores de la sección 7 (ADR-046): `--profile-current-bg` y `--profile-current-fg` (perfil activo del conmutador, mismos valores que el selector de idioma, 7.2), `--rail-hover-bg` y `--rail-hover-fg` (riel social al pasar, 7.4), `--metric-sign` (signo de toda cifra de display, 4.3), `--metric-shine` (dorado del brillo de las cifras de Inicio, 7.8: `gold-deep` en claro y `gold` en oscuro, ADR-134) y `--tech-plate-bg` (placa del logo de tecnología en Desarrollador, Recursos, Instructor (solo en Principales cursos; los logos de institución van sin placa) y Privacidad (logos de marca de Cloudflare, Google y GitHub, ADR-164): `bg` en claro y `orient-50` en oscuro, ADR-069 y ADR-133). Los separadores de la banda usan los tokens `gold` y `vibrant`, sin variable propia (ADR-058).
  - familias: `--font-display` (Sora), `--font-sans` (Work Sans) y `--font-mono` (IBM Plex Mono); sus variables de origen (`--font-sora`, `--font-work-sans` y `--font-ibm-plex-mono`) las genera la API de fuentes de Astro (ADR-111);
  - sombras: `--shadow-card`, `--shadow-card-hover`, `--shadow-float`, `--shadow-rail`;
  - duraciones y curvas: `--duration-fast|base|medium|slow|theme`, `--ease-out-soft`, `--ease-expo-out`;
  - punto de quiebre propio: `--breakpoint-cards` (1.100 px); contenedor: 1.280 px.
- Las esquinas redondeadas solo se usan como `rounded-full` (puntos, avatares).
- Los componentes de Astro van en inglés (`SectionHeader`, `Button`, `IconButton`, `Card`, `TestimonialCard`, `Band`, `ThemeStripe`, `SocialRail`, `LanguageSwitch`, `ThemeToggle`).

## 10. Criterios de calidad visual
- Paridad visual entre temas: todo elemento de un tema tiene su equivalente en el otro.
- Sin desbordes con textos en inglés.
- Revisión en 360, 768, 1366 y 1920 px de ancho.
- Matriz de la sección 2.2 para el hero.
- Fidelidad: cada componente se compara con el prototipo en ambos temas; las diferencias deben estar escritas en este archivo.
- Ningún valor de color, tamaño o sombra fuera de los tokens.
- Contraste de la sección 4.4 comprobado con herramienta en la implementación (E20-I02 y E170-I01).
- axe deja sin veredicto el contraste del texto sobre degradados, texturas y pseudoelementos (AT-113): para esas superficies, la prueba es la tabla 4.4 y la revisión visual, no la ausencia de violaciones de la herramienta.

## 11. Composición por página (ADR-036)

### 11.1 Regla general
Todas las páginas comparten el sistema común (paleta, tipografía, espaciado, movimiento y primitivas). Cada página arma esas piezas con una composición propia. Todo patrón nuevo se documenta aquí antes de implementarse, en la primera iteración de su épica y con validación de Felipe.

### 11.2 Catálogo de patrones
| Patrón | Descripción | Disponible para |
|---|---|---|
| Hero asimétrico 7 + 5 | Texto y retrato con marco desplazado y riel social sobre fondo de puntos; certificaciones bajo el texto, sin contenedor | Inicio |
| Banda de ancho completo | Franja con curvas de nivel (4.5), encabezado de banda y contenido en fila | Inicio (cifras), Desarrollador (tecnologías), Docente (tutoría), Instructor (titular), Talento Digital (cifras de Logros), Foro (pasos), Recursos (catálogo de rutas), Contacto (canales), Asesoría de IA (credenciales) |
| Zigzag | Franjas que alternan la orientación título / contenido, con variante espejo | Docente (una franja por institución), Talento Digital (una franja por bootcamp, con portada) |
| Marco único (ADR-135) | Panel con el lenguaje de tarjeta y filas separadas por un divisor `border`; cada fila con su tono y su textura, título a la izquierda y contenido a la derecha desde 1.024 px (7.8) | Educación (certificaciones) |
| Grilla simétrica de tarjetas | Encabezado centrado y tarjetas iguales en 3 columnas desde 1.024 px (una bajo esa medida), sin JavaScript. Cada tarjeta lleva foto, rótulo, título, instituciones, periodo y modalidad, texto, etiquetas y enlaces al pie | Experiencia (resumen), Docente (asignaturas, variante 2 × 2 sin foto: 2 columnas desde 1.024 px), Instructor (relatoría, variante sin foto: una tarjeta destacada a todo el ancho al inicio y tarjetas compactas en 2 columnas desde 1.024 px; una tarjeta impar al final queda sola en la columna izquierda; logos de institución sin placa, ADR-133), Foro (categorías, variante 2 × 2 sin foto, como Docente), Recursos (temáticas, una grilla por grupo) |
| Carril con ajuste | Fila desplazable con `scroll-snap`, 1, 2 o 3 tarjetas por página según el ancho | Inicio (testimonios, todos los anchos) |
| Mosaico por peso | Grilla de piezas de tamaños distintos según su peso (mayor, intermedio, menor), sin JavaScript | Desarrollador (portafolio, ritmo 7/5), Instructor (cursos: destacada a todo el ancho y ritmo 7/5, 5/7, 6/6, 12; logos de tecnología en placa, ADR-133) |
| Destacadas y panel (ADR-156) | Primer nivel en tarjetas destacadas (7 + 5 desde 1.024 px) con entradas anidadas y sellos de distinción; segundo nivel en un panel plano por institución, con filas y sin sombra, sin JavaScript | Educación (formación) |
| Línea de tiempo | Hitos en secuencia. Versión compacta: lista ordenada vertical con riel de 1 px y marcadores circulares con ícono. Versión horizontal (ADR-115): tarjetas de hito en 3 columnas desde 1.024 px bajo una línea con nodos, años y un final «Hoy»; vertical bajo esa medida. En Instructor (ADR-118), las tarjetas de cada hito van a todo el ancho y en dos columnas desde 1.024 px | Experiencia (resumen, versión horizontal), Instructor (planes SENCE agrupados por fecha, tarjetas en dos columnas), artículo de la bóveda (flujo de pasos, ADR-132: horizontal, sin tarjetas ni punto vivo; y lista vertical de «Tu primera vez») |
| Lista a dos columnas con regla superior | Entradas con regla de 1 px `border-strong` y tramo dorado de 48 px, ícono de 32 px, h3 en Sora y texto con énfasis; una columna bajo 768 px | Desarrollador (aspectos técnicos), Talento Digital (alianzas de Logros, sin h3: frase en Sora), artículo de la bóveda (tipos de documento de «El problema», 3 columnas desde 1.024 px, sin ícono, ADR-132) |
| Confirmación centrada | Encabezado centrado (7.5) con un ícono entre el rótulo y el `<h1>`, texto y dos botones, todo sobre `bg`, sin tarjeta ni animación | Agradecimiento, 404 |
| Documento con índice | Cabecera alineada a la izquierda con ficha de versión y vigencia, índice de anclas (lateral y pegajoso desde 1.024 px, arriba bajo esa medida) y secciones de texto con h2 | Privacidad (variante «Mapa de datos», ADR-164: cabecera en banda con el mapa de datos, barra de índice pegajosa de chips en lugar del índice lateral y secciones en fichas numeradas con marcador en riel, ADR-165), página de cada ruta de Recursos (variante: el índice muestra el avance de cada etapa y solo se ve la etapa elegida, con enlaces de etapa anterior y siguiente) y página de cada artículo de la bóveda (variante: cabecera con campo de puntos y halo, enlace «Más recursos», `dl` de 3 datos y nota de versión; el cuerpo admite h3, listas, bloques de código, tarjetas y preguntas en `<details>`) |
| Antes y después (ADR-132) | Dos tarjetas en paralelo (una columna bajo 640 px), sin degradado superior ni elevación: «Sin plan» sobre `bg-alt` con contorno `border`; «Con especs» sobre `surface` con contorno `primary` al 25 % (oscuro: `vibrant` al 30 %, los valores del chip, 7.7) y sombra `card`. Cada una: rótulo en IBM Plex Mono 400 de 12 px (`text-soft` / `kicker`), una orden de ejemplo en IBM Plex Mono 400 de 14 px y una lista de 3 puntos en 15,5 px `text-muted`. No anima | Artículo de la bóveda |
| Medidor de niveles (ADR-132) | En cada tarjeta de nivel, tres tramos de 6 px separados por 4 px: los llenos con el degradado `gold` → `vibrant` de la barra de progreso de Recursos y los vacíos en `orient-950` al 8 % (oscuro: `orient-50` al 10 %). Decorativo (`aria-hidden`): el h3 y el texto ya dicen el nivel | Artículo de la bóveda (niveles) |
| Dos caminos (ADR-132) | Dos tarjetas `surface` en paralelo desde 768 px (una columna bajo esa medida), contorno `border`, sin elevación, con línea superior de 2 px: `gold` en el primer camino y `vibrant` en el segundo. Rótulo kicker, h3 en Sora 1,25 rem, pasos en `<ol>`, y botón primario o bloque de código según el camino | Artículo de la bóveda (instalación) |
| Definición destacada (ADR-132) | Bloque `bg-alt` con contorno `border` y relleno de 32 px: caja de ícono de 64 px (`surface`, contorno `border-strong`, ícono de 30 px en `icon`), h2 en Sora 1,6 rem y un párrafo con énfasis en `text` | Artículo de la bóveda («Qué es una skill») |
| Bloque de código | `<pre><code>` en IBM Plex Mono 400 de 14 px, interlineado 1,7, fondo `surface`, contorno `border`, sin radio, relleno de 16 × 20 px y desplazamiento horizontal propio (`overflow-x: auto`); región con nombre (`role="region"` y `aria-label`) y foco de teclado (`tabindex="0"`). Sin botón de copiar ni JavaScript. **Barra de desplazamiento** (ADR-132): fina (`scrollbar-width: thin`), sin radio, con el pulgar en `border-strong` (al pasar, `primary` en claro y `vibrant` en oscuro) y la pista transparente; en WebKit, 6 px de alto con `::-webkit-scrollbar`. En la terminal (7.15) el pulgar es `orient-50` al 25 % sobre `--terminal-bg`. Es la misma para todo `overflow-x: auto` del artículo. El código en línea va en IBM Plex Mono 400 a 0,88 em con contorno `border-strong` | Artículo de la bóveda (ADR-130) |
| Cabecera con tarjeta de reserva (ADR-137) | Texto en 7 columnas y tarjeta de reserva (7.16) en 5 desde 1.024 px, centrados en vertical, sobre `bg` con campo de puntos y halo; ruta de migas y, bajo ella, rótulo kicker. Una columna bajo esa medida: texto y luego tarjeta | Páginas de servicio |
| Franjas de servicio escalonadas (ADR-137) | Una franja por servicio, con la misma orientación, que alternan `band` con curvas de nivel y `bg` con campo de puntos. Izquierda: ícono de servicio de 56 px, h2, descripción y «para quién es»; derecha: lista con viñetas de rombo, chips y de 1 a 3 enlaces a casos reales. Las precede un índice con enlaces a cada franja | Páginas de servicio |
| Pasos numerados y preguntas (ADR-137) | `<ol>` de 3 o 4 pasos con número grande y regla superior, sobre `bg-alt`, seguido de preguntas frecuentes en `<details>` sobre `bg`, sin JavaScript (11.16) | Páginas de servicio |
| **Reservados** (prototipo): pestañas verticales de trayectoria, cita destacada entre reglas, tarjeta de contacto | Patrones del prototipo que no están en el index | **Solo con aprobación de Felipe** para cada página |

### 11.3 Inicio
1. **Hero asimétrico** (7.4), fondo `bg`.
2. **Banda de cifras** (7.8), fondo `band` con curvas de nivel (4.5, ADR-113), dentro de `<main>` (AT-012).
3. **Testimonios** en carrusel con encabezado centrado (7.5, 7.6 y 7.12), fondo `bg-alt`, dentro de `<main>`.
4. **Pie** (7.9).

Ritmo de fondos: claro `white` → `orient-50` → `stone` → `orient-50`; oscuro `orient-950` → banda → `orient-925` → `orient-950`.

### 11.4 Educación
La página abre con el `<h1>` y su bajada, alineados a la izquierda, sobre el campo de puntos y el halo del hero (4.5, ADR-114); sigue con la formación y las certificaciones, y cierra con el bloque «Instructor REUF» y un llamado final con «Descargar CV» y «Envíame un mensaje» (ADR-061).

**Formación académica y diplomados** (encabezado alineado a la izquierda, ADR-060):
- Patrón **destacadas y panel** (11.2, ADR-156), sin conmutador, filtros ni JavaScript. Primer nivel: Ingeniería en Informática (7 columnas) y el diplomado de la Universidad de Chile (5 columnas) en tarjetas base (7.6); una columna bajo 1.024 px. La formación de término más reciente lleva la marca «Más reciente» (`en-US`: «Most recent») con una etiqueta (7.7), calculada desde los datos.
- Dentro de la tarjeta de Ingeniería: el Técnico Analista Programador como bloque anidado con regla superior `border`, y las 3 distinciones como sellos (rótulo «Distinciones»): fondo `bg-alt`, borde izquierdo de 2 px `gold`, medalla de 26 px con `--star-fill`, título en Sora 600 de 15 px y periodo en IBM Plex Mono de 12 px `text-soft`; 3 columnas desde 640 px.
- Segundo nivel: los diplomados de IPLACEX en un panel a todo el ancho, con contorno `border-strong`, sin sombra, sin línea degradada y sin elevación; cabecera con el rótulo «Diplomados en educación» y la institución; filas con h3, metadatos, descripción y etiquetas, una columna bajo 1.024 px y 3 con divisores `border` desde esa medida. Al pasar el cursor, la fila toma fondo `surface`.
- Un ícono por categoría (universitaria, diplomado, técnica y reconocimiento), no uno por entrada.
- El diploma de la Universidad de Chile se publica como «Diplomado en Andragogía y Formación Profesional» (ADR-162); el nombre técnico queda solo en el certificado.

**Certificaciones** (ADR-036, ADR-061, ADR-062 y ADR-135): la sección lleva su propio encabezado, con «Validación Oficial» y «Certificaciones Profesionales» (`es-CL`), y debajo va un marco único (7.8, ADR-135) con tres filas, en este orden:
1. **Inteligencia artificial** (6): Claude Certified Developer – Professional, Claude Certified Developer – Foundations, Oracle AI Associate, Oracle AI Professional, AWS AI Practitioner y Agentic AI Certified Foundations Associate.
2. **Tecnología Cloud** (`en-US`: Cloud Technology) (2): AWS Cloud Practitioner y Oracle OCI Associate.
3. **Desarrollo y datos** (4): AWS Developer Associate, Python Institute PCEP, Oracle Data Science Professional y Oracle Developer Professional.

- El orden dentro de cada fila lo fija el campo `position` de `src/data/certifications.ts`, que es la única lista de credenciales (12). La cifra del hero y el JSON-LD salen de esa lista (ADR-053) y no dependen de la fila.
- Fondos alternos `band` / `bg`, sin zigzag; en móvil, una columna. Cada fila lleva su textura (7.8, ADR-114): `ai`, curvas de nivel en relieve; `cloud`, campo de puntos; `dev-data`, curvas de nivel en cordillera.
- Cada insignia abre su detalle en un `<dialog>` nativo con forma de ficha de credencial (7.20, ADR-163), con foco atrapado, Escape que lo cierra y retorno del foco al botón. Sin JavaScript, los 12 detalles se ven en la propia fila, con las habilidades como etiquetas, y los botones no aparecen.
- En la página, las insignias van en tamaño pequeño (72 px), con carga diferida y ancho y alto declarados; en la ficha van a 210 px (150 px bajo 768 px) y se descargan solo al abrirla.
- No se muestran vencimientos.
- **Instructor REUF** (ADR-114): tarjeta con el ícono, el título y el párrafo, y un panel de 3 cifras en una lista de definiciones (`dl`): «+150 Módulos aprobados» (`reuf-modules`), «+3 Años como relator» (`reuf-years`, ADR-162) y «+5 Bootcamps de Talento Digital» (`bootcamps`); en `en-US`, «Approved modules», «Years as a trainer» y «Talento Digital bootcamps». Los valores y el «+» salen de `src/content/home/stats.json` por id (ADR-053), así que coinciden con Inicio. Cada cifra: rótulo arriba en IBM Plex Mono de 12 px, mayúsculas y `text-soft`; cifra en Sora de 2,5 rem con el «+» antepuesto en `primary` en claro y `gold` en oscuro (4.3).
- Desde 1.024 px, dos columnas: el texto a la izquierda y el panel a la derecha (15 a 18 rem), separado por una barra vertical de 2 px con el degradado `gold` → `vibrant` (ADR-058), con las cifras apiladas y divisores `border` entre ellas.
- Entre 768 y 1.023 px, el panel pasa bajo el texto como una fila de 3 cifras, con la barra en horizontal arriba, divisores verticales y rótulo y cifra en filas comunes (`subgrid`).
- Bajo 768 px, las 3 cifras apiladas bajo el texto, con la barra arriba y divisores horizontales.
- El párrafo no cambia y repite la cifra de módulos a propósito (lectura completa frente a lectura rápida).

### 11.5 Experiencia
La página abre con el `<h1>` «Experiencia Laboral» (`en-US`: «Work Experience»), centrado, con rótulo «Resumen de experiencia» y bajada, sobre fondo `bg` con el campo de puntos y el halo del hero (4.5), que cubren el encabezado y la línea de tiempo como una sola capa (ADR-115). Sigue la **línea de tiempo horizontal** y luego los tres perfiles en el patrón **grilla simétrica de tarjetas** (11.2, ADR-065 y ADR-066). Sin JavaScript, sin animación de entrada y sin «Descargar CV» (ADR-057): `ProfilesGrid` queda en la primera pantalla en ventanas altas (ADR-129, 8). No lleva subtítulo h2: el `<h1>` y la bajada ya presentan la página.

**Línea de tiempo** (ADR-115, que sustituye en parte a ADR-066; continuación del encabezado, sobre el campo de puntos): lista ordenada sin título visible y con nombre accesible «Hitos de mi trayectoria» (`en-US`: «Career milestones»). Tres hitos en orden cronológico, de izquierda a derecha: Desarrollador Full Stack · INACAP | Duoc UC | IPLACEX (2011), Docente Universitario · INACAP | Duoc UC | IPLACEX (2012) e Instructor Certificado · Talento Digital para Chile (2023). El año, la modalidad y el estado salen del periodo y la modalidad de la tarjeta de su perfil (AT-081); un periodo sin año de 4 dígitos al inicio corta el build. Sin cifras de tiempo transcurrido.
- **Tarjeta de hito:** fondo `bg` con contorno `border` y relleno de 24 px (20 px bajo 768 px; 44 px extra abajo). Arriba, el ícono (`terminal`, `graduation-cap` o `certificate`, ADR-063) de 22 px en una caja circular de 40 px (`bg`, contorno `border-strong`, `icon`) y el rótulo «Desde {año}» / «Since {año}» (IBM Plex Mono 500, 12 px, 0,14 em, mayúsculas; `gold-deep` en claro y `gold` en oscuro, `--timeline-since`). Debajo, título (Sora 600, 1,15 rem), instituciones (`text-muted`, 15 px) y «modalidad · estado» (13 px, mayúsculas, `text-soft`). El año de inicio va grande y translúcido como fondo tipográfico (Sora 300, 5,25 rem, `accent` al 12 %, decorativo), cortado por el borde inferior derecho y sin cruzar el texto.
- **Desde 1.024 px:** 3 columnas iguales que ocupan el contenedor (separación de 18 px). Sobre ellas, la línea: tramo punteado `border-strong` antes del primer hito; desde él, línea de 2 px con el degradado `gold` → `vibrant`; en cada hito, un nodo de 16 px (núcleo `accent`, anillo `gold`) alineado con el centro del ícono de su tarjeta y unido a ella por un tallo de 1 px con degradado; sobre cada nodo, solo su año (IBM Plex Mono 12 px, `text-soft`); al final, la flecha `arrow-right`, el punto vivo (10 px, `accent`) con su pulso (8) y el rótulo «Hoy» / «Today» (IBM Plex Mono 12 px, mayúsculas, `text-soft`).
- **Bajo 1.024 px:** tarjetas apiladas (28 px de separación) con la línea vertical a la izquierda, el nodo y el año sobre cada tarjeta y, al final, abajo, la flecha, el punto vivo y «Hoy».
- La línea y todos sus adornos son decorativos (`aria-hidden`): la lista mantiene sus 3 elementos legibles en orden. Los hitos no son enlaces.

**Grilla de perfiles** (fondo `bg-alt`): tarjetas `surface` de 7.6, de igual alto, en 3 columnas desde 1.024 px (separación de 32 px; 24 px bajo esa medida) y en una columna bajo ella. Cada tarjeta, de arriba abajo: foto en proporción 3:2 con contorno `border`, rótulo (kicker), título (Sora, 1,15 rem, `<h2>`), instituciones (`text-muted`, 15 px), línea de periodo y modalidad (13 px, mayúsculas, `text-soft`), texto (Work Sans 400, 16 px, con énfasis en `text`), etiquetas (7.7) y enlaces al pie, alineados abajo aunque el texto de cada tarjeta mida distinto. Los perfiles son Docente Universitario (2012 - Actualidad), Desarrollador Full Stack (2011 - Actualidad) e Instructor de Bootcamps (2023 - Actualidad), en ese orden.

**Enlaces de las tarjetas:** botones de ancho completo y 46 px (7.3), apilados con 12 px de separación. **Variante de un enlace** (Docente y Desarrollador): un botón primario «Más detalles» (`en-US`: «More details»), con nombre accesible «Más detalles: <perfil>». **Variante de dos enlaces** (Instructor): un botón primario «Instructor REUF» y debajo uno secundario «Talento Digital»; el texto visible de cada uno nombra su destino. Los destinos salen del mapa de rutas y pueden apuntar a páginas aún no publicadas.

### 11.6 Desarrollador
1. **Cabecera** alineada a la izquierda, fondo `bg` con el campo de puntos y el halo del hero (4.5, ADR-116), que comparte con «Aspectos técnicos» como una sola capa: rótulo «Perfil profesional», `<h1>` «Desarrollador Full Stack», instituciones «INACAP | Duoc UC | IPLACEX» (Sora) y «2011 - Actualidad · Modalidad semipresencial y remota» en mayúsculas, iguales a Experiencia (ADR-067 y ADR-162).
2. **Aspectos técnicos:** encabezado alineado a la izquierda y lista a dos columnas con regla superior (4 entradas), sobre el mismo campo de puntos de la cabecera.
3. **Tecnologías:** banda (7.8) con curvas de nivel en composición cumbre (4.5, ADR-116), con encabezado de banda y las 5 categorías apiladas; cada una con h3 en estilo kicker y regla dorada de 32 px, y grilla de fichas de 2, 3, 4 y 6 columnas (bajo 640, desde 640, 1.024 y 1.280 px). Ficha: fondo `surface`, contorno 1 px `border`, caja de logo de 44 px (`--tech-plate-bg`: `bg` en claro y placa `orient-50` en oscuro, para que los logos de marca oscuros se distingan; los SVG no cambian, ADR-069) con el SVG de marca a 28 px, nombre (600, 15 px) y rol (`text-soft`, 13 px). OCI usa el mismo SVG que Oracle Database, como en el sitio antiguo; el nombre de la ficha los distingue.
4. **Portafolio:** fondo `bg-alt`; encabezado alineado a la izquierda («Proyectos Reales», «Mi Portafolio Web») con bajada y, bajo ella, el grupo de filtros (Todos, Front-End, Full-Stack, Back-End): botones de 44 px con contorno `border-strong`, Work Sans 600 12,5 px en mayúsculas e ícono de 18 px; el activo usa los colores del idioma actual (7.2) y `aria-pressed`. Sin JavaScript el grupo no se muestra y se ven los 12 proyectos. Mosaico de 12 columnas desde 1.024 px con el ritmo 7/5, 5/7, 6/6 (se recalcula sobre las tarjetas visibles al filtrar); una columna bajo esa medida. Tarjeta base (7.6) con portada 16:9 y la pastilla de categoría arriba a la izquierda (colores del idioma actual), h3 en Sora, descripción con énfasis, etiquetas (7.7 reducida: 11,5 px, relleno 4 × 8) con logo de 10 px y enlace «Ver repositorio» / «Ver proyecto» en `accent`, siempre visible.

### 11.7 Docente
1. **Cabecera** alineada a la izquierda, fondo `bg` con el campo de puntos y el halo del hero (4.5, ADR-117): rótulo «Perfil profesional», `<h1>` «Docente Universitario», instituciones «INACAP | Duoc UC | IPLACEX» (Sora) y «2012 - Actualidad · Modalidad semipresencial» en mayúsculas, leídos del perfil de Experiencia (ADR-070). Debajo, «Docente con +10 años de experiencia» (cifra en Sora, signo en `--metric-sign`, derivada de `stats.json`) y un índice `<nav>` «Instituciones» con 3 enlaces de 44 px (`surface`, contorno 1 px `border`, ícono `graduation-cap`, nombre en Sora y resumen en 13 px `text-soft`) hacia las franjas; 3 columnas desde 768 px.
2. **Asignaturas impartidas:** fondo `bg-alt`, encabezado centrado y 4 tarjetas base (7.6) en 2 columnas desde 1.024 px (una bajo esa medida), con h3 en Sora, texto con énfasis y 2 etiquetas (7.7) alineadas abajo.
3. **Experiencia por institución:** encabezado alineado a la izquierda sobre `bg` y 3 franjas (7.8) en zigzag, de la más reciente a la más antigua: IPLACEX (`bg`), Duoc UC (`band`, espejo) e INACAP (`bg`). El encabezado y la franja de IPLACEX comparten una sola capa del campo de puntos, sin corte; Duoc UC lleva curvas de nivel en ladera e INACAP su propio campo de puntos (4.5, ADR-117). Rótulo: periodo; titular h3: nombre de la institución; contenido: foto 3:2 con pie (solo INACAP, sobre la capa de puntos), texto con énfasis y «Ver más información» a LinkedIn en `text`, 600 y subrayado (no `accent`: sobre `band` da 4,09:1 en claro, AT-114), externo y avisado.
4. **Tutor de alumnos:** banda (7.8) con curvas de nivel en loma (4.5, ADR-117) y encabezado de banda; texto «Docente Tutor» (h3) y 3 cifras en `dl` (+10 años, +3.500 alumnos y 1 hackatón), separadas por barras de 2 px con degradado `gold` → `vibrant`; 5/7 desde 1.024 px.
5. **Cargos especiales:** fondo `bg-alt`, encabezado centrado y 2 entradas (`surface`, contorno `border`, ícono de 32 px, h3 en Sora, detalle y «año · INACAP» en mayúsculas). Desde 1.024 px, una fila de dos columnas iguales y de igual alto, con 64 rem de ancho máximo; bajo esa medida, una columna de 52 rem como máximo (ADR-117). El año va en `data-role-year`, no en `data-year`, que es del script del pie (AT-163).

Sin JavaScript; solo `InstitutionsZigzag` y `SpecialRoles` aparecen al hacer scroll (ADR-129, 8).

### 11.8 Instructor
1. **Cabecera** alineada a la izquierda, fondo `bg` con el campo de puntos y el halo del hero (4.5, ADR-118): rótulo «Perfil profesional», `<h1>` «Instructor REUF» (`en-US`: «REUF Instructor») y bajada con énfasis (ADR-072).
2. **Instructor titular:** banda (7.8) con curvas de nivel en valle (4.5, ADR-118) y encabezado de banda «REUF - SENCE» / «Instructor Titular». Tres zonas desde 1.024 px (5fr 4fr 3fr; apiladas bajo esa medida): texto; `dl` de 2 cifras («+3» años y «+150» módulos, de `stats.json`, separadas por la barra degradada de la banda de cifras); botón dorado «Descargar Certificado REUF» con ícono de descarga y nota de 14 px. En `en-US` el nombre accesible dice «(PDF, Spanish)» y la nota avisa que el certificado está en español (ADR-017).
3. **Principales cursos:** encabezado alineado a la izquierda, fondo `bg` con el campo de puntos y el halo del hero detrás del mosaico (las tarjetas `surface` quedan por encima, ADR-118). Mosaico de 12 columnas desde 1.024 px (separación de 32 px; 24 px y una columna bajo esa medida). Tarjeta base (7.6) destacada a todo el ancho: rótulo con ícono `new-releases` en `accent` y el código del plan, h3 en Sora, texto con énfasis, `dl` de 4 datos (2 columnas bajo 640 px, 4 desde ahí) y chips (7.7) bajo una regla `border`. Siete tarjetas compactas con ritmo 7/5, 5/7, 6/6 y la última a todo el ancho; cada una con h3 en Sora 1,15 rem y texto con énfasis. **Logos (ADR-133):** la destacada cambia su h3 por una fila con la placa de logo y el h3 al lado, en la misma posición (entre el rótulo y el texto); cada tarjeta compacta cambia su caja de ícono por la placa. Placa de 44 px con `--tech-plate-bg` (ADR-069) y contorno 1 px `border-strong`, con el SVG de `src/assets/technologies/` como `<img>` decorativo (`alt=""`) de 28 px, sin cambios en el SVG. Logos: Especialización en Desarrollo con IA → `openai`; Full Stack Java → `java`; Full Stack Python → `python`; Ingeniería de Datos → `apache-spark`; Ciencia de Datos → `anaconda`; Tecnología de la Nube → `aws`; Inteligencia Artificial → `claude`; Full Stack JavaScript → `javascript`. En Instructor se usan los logos de OpenAI y Claude por decisión de Felipe (ADR-133); Recursos sigue con `ai-chip` (ADR-130).
4. **Relatoría:** encabezado alineado a la izquierda («Relatorías», «Otros Cursos, Capacitaciones y Bootcamps impartidos»), fondo `bg-alt`. Lista de 8 experiencias, de la más reciente a la más antigua, en 2 columnas desde 1.024 px (separación de 32 px; 24 px y una columna bajo esa medida). **Experiencia destacada (ADR-133):** la primera, Alun, es una tarjeta base (7.6) a todo el ancho, con los estilos del destacado de Principales cursos: rótulo «Experiencia internacional» / «International experience» con ícono `public` en `accent`; fila con la caja de logo de 64 px, institución en h3 (Sora `clamp(1.5rem, 2.6vw, 2rem)`) y cargo en chip (7.7), en la posición del h3; periodo · modalidad; texto con énfasis de 62 ch como máximo; `dl` de 4 datos y chips bajo una regla `border`. **Composición del contenido (ajuste de ADR-133, solo esta tarjeta):** bajo 1.024 px, una sola columna (texto, `dl` en 2 columnas bajo 640 px y 4 desde ahí, y chips). Desde 1.024 px, dos columnas dentro de la tarjeta, de modo que el contenido ocupe todo el ancho del contenedor: a la izquierda, el texto con su tope de 62 ch; a la derecha, los 4 datos en 2 × 2 y los chips debajo, bajo una regla `border`, alineados al borde superior del texto. Separación entre columnas de 32 px; el orden de lectura sigue siendo texto, datos y chips. La tarjeta destacada de Principales cursos no cambia. **Las otras 7** son tarjetas compactas (7.6); la séptima queda sola en la columna izquierda. Cada una: caja de ícono de 44 px, institución en h3 (Sora 1,15 rem), cargo en chip (7.7), periodo · modalidad (13 px, mayúsculas, `text-soft`) con ícono `event` de 16 px y texto con énfasis (ADR-073). **Caja de ícono:** si la institución tiene SVG (7.14: Alun, Alura Latam y Skillnest), caja cuadrada de 44 px (64 px en la destacada) sin placa, con contorno 1 px `border-strong` y el logo como `<img>` decorativo a todo el tamaño de la caja, sin deformarse; si no, el ícono de Material Symbols de 24 px con el mismo contorno. Toda OTEC lleva `cast-for-education`.
5. **Planes SENCE:** encabezado alineado a la izquierda, fondo `bg` con el campo de puntos y el halo del hero (ADR-118). Línea de tiempo compacta (riel de 1 px y marcadores de 44 px con `medal`), un hito por fecha (h3 de 13 px en mayúsculas) y, bajo él, los planes a todo el ancho del contenedor: en dos columnas iguales desde 1.024 px, con tarjetas de igual alto por fila (un plan impar ocupa una columna), y en una columna bajo esa medida. Cada plan es un bloque `surface` con contorno `border` y borde izquierdo de 2 px (`border-strong`; `gold` en el destacado), h4 en Sora con ícono `task-alt` (`new-releases` en el destacado) y texto de 15 px con un ancho máximo de 35 em (74 caracteres por línea o menos).

Ritmo de fondos: `bg` con puntos → `band` con curvas en valle → `bg` con puntos → `bg-alt` → `bg` con puntos. Sin JavaScript; aparición al hacer scroll solo en `CoursesMosaic`, `PlansTimeline` y `TeachingGrid` (ADR-129, 8).

### 11.9 Talento Digital
1. **Cabecera** alineada a la izquierda, fondo `bg` con el campo de puntos y el halo del hero (4.5, ADR-119), sin foto: rótulo «Instructor Senior» (`en-US`: «Senior Instructor»), `<h1>` «Talento Digital para Chile» (no se traduce), bajada con énfasis cuyo «2.000 horas» sale de `stats.json` (`class-hours`), y 3 insignias como chips (7.7) con ícono de 18 px: «Certificaciones Profesionales» y «Relator REUF» (`verified`) y el nombre largo del diplomado de Educación (`graduation-cap`), que ocupa dos renglones a 375 px (aceptado, ADR-076).
2. **Bootcamps realizados:** encabezado alineado a la izquierda sobre `bg` con bajada con énfasis, y 6 franjas (7.8) en zigzag, en el orden de `main`, con fondos `bg` / `band` y espejo en las pares (como Docente). El encabezado y la franja de Java comparten una sola capa del campo de puntos; las otras franjas `bg` (`pf1164-1` y `pf1479`) llevan su propio campo de puntos, y las `band` llevan curvas de nivel: dunas (`pf1487`), dos cimas (`pf1164-2`) y quebrada (`pf1163`) (4.5, ADR-119). Rótulo: pastilla de tecnologías; titular h3: bootcamp; bajada: «Plan formativo {plan} · {OTEC}» (`en-US`: «Training plan {plan} · {OTEC}»; las OTEC no se traducen), que se suma al nombre accesible. Las OTEC son Edutecno (`pf1162`), OTEC ECAS (`pf1487` y `pf1164-2`), Skillnest (`pf1164-1`), ISEG Chile (`pf1479`) y Posiciona Capacitación (`pf1163`). Contenido: portada SVG 5:2 con contorno `border` (sobre la textura), texto con énfasis, etiquetas (7.7), «Logros» (h4 en Sora 1,1 rem) con su texto y una línea `timer` · «horas | años» (13 px, mayúsculas, `text-soft`, números tabulares) bajo una regla `border`. Las horas salen de `src/data/training-plans.ts` (ADR-074).
3. **Logros:** encabezado alineado a la izquierda sobre `bg` con el campo de puntos («Alianzas Estratégicas», h2 «Logros») con bajada con énfasis; 3 alianzas en lista a dos columnas con regla superior (ícono de 32 px y frase en Sora 1,15 rem; una columna bajo 768 px). Al cierre, una banda (7.8) sin encabezado con curvas de nivel en espolones y un `dl` de 3 cifras de `stats.json` («+2.000» horas de clase, «+5» bootcamps y «+150» módulos REUF), centradas, con el rótulo arriba y la cifra debajo en filas comunes, signo en `--metric-sign` y barras degradadas `gold` → `vibrant` entre cifras (ADR-076 y ADR-119; detalle en 7.8).

Ritmo de fondos: `bg` con puntos → `bg` con puntos (encabezado y Java) / `band` con curvas, alternos en las 6 franjas → `bg` con puntos → `band` con curvas. Sin JavaScript; aparición al hacer scroll solo en `BootcampsZigzag` (desde la 2.ª franja) y `Achievements` (ADR-129, 8). Sin JSON-LD (AT-093).

### 11.10 Foro
1. **Cabecera** alineada a la izquierda, fondo `bg` con el campo de puntos y el halo del hero (4.5, ADR-120): rótulo «Comunidad» (`en-US`: «Community»), `<h1>` «Foro de Aprendizaje» («Learning Forum») y bajada (ADR-078).
2. **Participar en tres pasos:** banda (7.8) con curvas de nivel en sendero (4.5, ADR-120) y encabezado de banda («Cómo funciona» / «Participar en tres pasos»). Lista de 3 pasos, 3 columnas desde 1.024 px (separación de 40 px; una columna bajo esa medida). Cada paso: regla superior de 1 px `border-strong`, ícono de 32 px en `icon` (`account-circle`, `rule` y `forum`), h3 en Sora 1,15 rem y texto de 16 px en `text`. Los enlaces externos del texto van en `text`, 600 y subrayados (no `accent`, 4.3).
3. **Dónde publicar cada cosa:** fondo `bg-alt`, encabezado centrado y 4 tarjetas base (7.6) en 2 columnas desde 1.024 px, sin foto, con h3 en Sora y texto.
4. **Conversación:** fondo `bg`, encabezado alineado a la izquierda («Hilo general» / «Conversación»), con el campo de puntos y el halo detrás del encabezado y del aviso, desvanecidos antes del panel (4.5, ADR-120). Aviso de transparencia (fondo `bg-alt`, contorno `border`, ícono `info` de 20 px, 15 px, ancho máximo de 62 caracteres), con enlace a la política de privacidad (E155-I01). Panel `surface` sólido con contorno `border` y sombra `card`, alto mínimo de 520 px, con un marcador estático (ícono `forum` y «Cargando la conversación…», `role="status"`), sin spinner: los comentarios nunca van sobre los puntos. Giscus se carga a 400 px de la pantalla, con tema `light` / `transparent_dark` sincronizado en vivo. Debajo, «Abrir la conversación completa en GitHub», centrado. Sin JavaScript, el panel se oculta y un bloque `surface` enlaza a las discusiones.

Ritmo de fondos: `bg` con puntos → `band` con curvas en sendero → `bg-alt` → `bg` con puntos arriba. Sin AOS; aparición al hacer scroll solo en `CategoriesGrid` (ADR-129, 8); `StepsBand` no, porque queda en la primera pantalla.

### 11.11 Recursos
Bóveda mixta (ADR-079): un catálogo de rutas, cada ruta en su página, y recursos por temática (ADR-122, que sustituye en parte a ADR-080 y ADR-081).

**Recursos** (`/es/recursos/` ↔ `/en/resources/`):
1. **Cabecera** alineada a la izquierda, fondo `bg` con el campo de puntos y el halo del hero (4.5, ADR-122): rótulo «Comunidad», `<h1>` «Bóveda de recursos» (`en-US`: «Resource vault») y bajada.
2. **Catálogo de rutas:** banda (7.8) con curvas de nivel en collado (4.5), y encabezado de banda.
   - Una tarjeta `surface` por ruta, con contorno `border`. Lleva:
     - rótulo y h3 en Sora;
     - resumen;
     - duración y conocimientos previos;
     - «6 etapas · 25 pasos»;
     - progreso: texto, barra de 6 px con el degradado `gold` → `vibrant`;
     - botón «Ver la ruta», que pasa a «Continuar la ruta» con avance.
   - El progreso solo aparece con JavaScript.
   - Al final va un espacio de contorno discontinuo `border-strong` para las próximas rutas.
   - Dos columnas desde 1.024 px; una bajo esa medida.
   - `?ruta=<id>` lleva a la página de la ruta.
3. **Temáticas:** sección «Más recursos» sobre `bg-alt`, encabezado 7.5 a la izquierda («Por temática» / «More resources»).
   - Hay un bloque por grupo: Empleabilidad, Python, Java e Inteligencia Artificial (ADR-130). Su encabezado lleva:
     - a la izquierda, el logo oficial o un ícono: placa de 44 px `--tech-plate-bg` con contorno `border`, `aria-hidden`; los íconos de LinkedIn y `ai-chip` en `orient-600` (6,35:1 en claro y 5,61:1 en oscuro), y los SVG de Python y Java tal cual. Inteligencia Artificial no usa el logo de Claude;
     - el h3 en Sora 1,3 rem;
     - a la derecha, la cantidad en texto de 13 px `text-soft` («2 materiales» / «2 resources»; «1 material»). No hay insignia.
   - Debajo va una grilla simétrica de tarjetas: 1 columna, 2 desde 768 px y 3 desde 1.024 px, con separación de 24 y 32 px.
   - Cada tarjeta es `surface`, con contorno `border` y relleno de 24 px. Lleva chips de formato, nivel y tecnología, h4 en Sora 1,1 rem, descripción de 15 px y enlace con su tipo y peso; la tarjeta de un artículo enlaza a su página del mismo idioma, en la misma pestaña, con «Leer» / «Read».
   - Sin progreso ni JavaScript.

Ritmo de fondos: `bg` con puntos → `band` con curvas en collado → `bg-alt`. Sin JSON-LD.

**Página de cada ruta** (`/es/recursos/rutas/<id>/` ↔ `/en/resources/paths/<id>/`; se genera desde `page.json`):
1. **Cabecera** sobre `bg`:
   - enlace «Todas las rutas» al catálogo;
   - rótulo y `<h1>` con el nombre de la ruta, y resumen;
   - `dl` de 3 datos: Qué logras, Conocimientos previos y Duración estimada;
   - bloque de progreso: texto «N de 25 pasos completados», botón «Reiniciar progreso», barra de 6 px y aviso de almacenamiento local. Solo aparece con JavaScript.
2. **Índice y detalle** sobre `bg-alt` (patrón documento con índice, 11.2).
   - **Índice de etapas**, pegajoso a la izquierda desde 1.024 px y arriba bajo esa medida. Cada etapa lleva:
     - número y título;
     - contador «n / total» (con JavaScript);
     - marca de etapa completa;
     - `aria-current="step"` en la actual.
   - **Detalle de la etapa elegida:**
     - h3 con «Etapa N» y su título (bajo el h2 de la sección);
     - sus pasos en bloques `surface` con casilla (con JavaScript), chips, h4, descripción y enlace;
     - enlaces de etapa anterior y siguiente.
   - Cada etapa tiene un ancla compartible: `#etapa-N` / `#stage-N`. La etapa visible la decide el CSS con `:target` y, sin ancla, se ve la primera.
   - Sin JavaScript se ven todas las etapas seguidas, sin casillas ni contadores.
3. JSON-LD `Course` de la ruta (ADR-082).

**Página de cada artículo** (`/es/recursos/articulos/<id>/` ↔ `/en/resources/articles/<id>/`; se genera desde `articles.json`, ADR-130; composición de ADR-132, que sustituye en parte a ADR-130):
1. **Cabecera** sobre `bg` con el campo de puntos y el halo (4.5), en 7 + 5 desde 1.024 px (48 px de separación, centrada en vertical) y apilada bajo esa medida, texto primero:
   - enlace «Más recursos» a la sección de temáticas;
   - **columna de texto:** rótulo con la temática y el tipo («Inteligencia Artificial · SKILL para Claude» / «Artificial Intelligence · SKILL for Claude»; el nombre de la temática se escribe como en 11.11), `<h1>` corto en Sora 600 (`clamp(2.25rem, 4.2vw, 3.5rem)`, interlineado 1,08, máximo 16 caracteres por línea y 3 líneas; en especs: «SKILL especs: primero el plan, después el código» / «especs SKILL: plan first, code second»), bajada de 1,125 rem en `text-muted` con énfasis, y dos botones de 46 px (7.3) a 32 px: **primario** «Descargar especs.zip» con ícono de descarga y el peso en el nombre accesible, y **secundario** «Ver en GitHub», externo y avisado. No se usa el botón dorado (7.3, ADR-112). Debajo, la nota de versión de 14 px `text-soft` (versión, commit, fecha, peso y licencia; en `/en/`, aviso de que la SKILL trabaja en español);
   - **columna de la figura:** terminal ilustrativa (7.15);
   - a 48 px, el `dl` de 3 datos (en especs: Para quién, Qué necesitas y Licencia) en una tira `surface` con contorno `border` y divisores verticales `border`, en 3 columnas desde 768 px y apilada bajo esa medida; `dt` en IBM Plex Mono 400 de 12 px en mayúsculas `text-soft` y `dd` de 15,5 px.
2. **Documento con índice** sobre `bg` (11.2):
   - índice «En este artículo» pegajoso a la izquierda desde 1.024 px y arriba bajo esa medida. Sin JavaScript: el estado activo es solo el de `:target` (la sección a la que se llegó por el índice), con regla de 2 px `accent` y texto `text` 600; no hay seguimiento del scroll;
   - secciones con h2 de sección (5.2), separadas por 80 px, en este orden y con estos patrones:
     1. **El problema:** párrafo, **Antes y después** (11.2) y, debajo, los 3 tipos de documento en la lista con regla superior (11.2), en 3 columnas desde 1.024 px;
     2. **Qué es una skill:** **definición destacada** (11.2);
     3. **Cómo trabaja:** **flujo de pasos** (11.2, línea de tiempo): `<ol>` de 4 pasos en 4 columnas desde 1.024 px, 2 desde 640 px y una bajo esa medida; sobre ellos, desde 1.024 px, una línea de 2 px con el degradado `gold` → `vibrant` (decorativa) que une nodos circulares de 40 px (`surface`, contorno `border-strong`, número en Sora 600 `accent`; el último, relleno `gold` con número `orient-950`, 12,43:1). Los números son decorativos (`aria-hidden`): el orden lo da la `<ol>`. Cada paso: h3 en Sora 1,1 rem y texto de 15 px `text-muted`. Debajo, un párrafo de contexto;
     4. **Los tres niveles:** fondo `band` con curvas de nivel en colina (`knoll`, 4.5, ADR-165) **solo dentro de la columna del cuerpo**, no a todo el ancho (el índice pegajoso queda al lado), con relleno de 40 × 32 px, 3 tarjetas `surface` (1 columna, 3 desde 768 px) con h3, **medidor de niveles** (11.2), ejemplo de proyecto en 14 px `text-soft` y qué incluye;
     5. **Qué te entrega:** bloque de código del árbol de archivos (3 partes del ancho) junto a un bloque `bg-alt` «Protegido por defecto» con ícono `lock` de 28 px en `icon` (2 partes); apilados bajo 768 px;
     6. **Instalación:** **dos caminos** (11.2): Claude (web, escritorio o móvil), con el botón primario de descarga, y Claude Code, con su bloque de código y la comprobación con `/especs`. Ninguna condición de instalación se omite (Python 3, Git Bash en Windows, ejecución de código activada);
     7. **Tu primera vez, en 5 pasos:** línea de tiempo vertical compacta (riel de 1 px `border-strong`, marcadores circulares de 30 px; el último relleno `gold`), con h3 por paso y el ejemplo de prompt del paso 1 en un `<blockquote>` `bg-alt` con contorno `border`;
     8. **Preguntas frecuentes** en `<details>` con `<summary>` de 44 px como mínimo y un signo «+» decorativo en `icon`;
     9. **Licencia y enlaces**, con los enlaces externos avisados.
3. JSON-LD `TechArticle` (autor = Person por `@id`, `inLanguage` por idioma, `datePublished`, `headline` = el `<h1>` del idioma y `about` = `SoftwareSourceCode`). El `<title>` sale de `seoTitle`, no del `<h1>` (ADR-158, que sustituye en parte a ADR-132).

**Artículo sin descarga** (ADR-159, que sustituye en parte a ADR-130 y ADR-132; en `claude-pearson-vue`):
1. **Cabecera:** la misma, sin botones; la nota queda bajo la bajada. La figura es el pase de examen ilustrativo (7.19) en lugar de la terminal: un artículo lleva una de las dos. El `dl` de 3 datos no cambia (Para quién, Qué necesitas y Cuánto dura).
2. **Banda de fases** (opcional, `phases` en `articles.json`), entre la cabecera y el documento: fondo `band` con curvas de nivel en abanico (4.5), relleno de 56 px bajo 768 px y de 64 px desde 768 px. Lista ordenada de 3 columnas desde 768 px (una bajo esa medida, separación de 16 px); cada columna es `surface` con contorno `border`, relleno de 24 px y el tramo dorado de 48 px arriba: caja de ícono de 44 px (contorno `border-strong`, ícono de 24 px en `icon`), rótulo en IBM Plex Mono 400 de 12 px en mayúsculas `kicker` con su número decorativo, frase en Sora 600 de 1,15 rem y enlaces subrayados en `accent`, 600, a las secciones del artículo. La banda tiene un h2 solo para lectores de pantalla.
3. **Documento con índice:** como el de especs. Con banda de fases abre con el relleno de sección (80 px bajo 768 px y 96 px desde 768 px), no con 8 px. Suma el bloque **lista de verificación**: panel `surface` con contorno `border`, borde superior de 2 px `gold`, sombra `card` y relleno de 28 px; título en el estilo del rótulo; una casilla nativa por punto con su `<label>` (44 px de alto mínimo), caja de 24 px con contorno de 1,5 px `border-strong` que al marcarla se rellena de `gold` y traza el visto en `orient-950`; el texto marcado pasa a `text-soft`. Cuando todas están marcadas aparece un sello en IBM Plex Mono 600 de 12 px en mayúsculas, con contorno de 1,5 px y texto `gold-deep` (oscuro: `gold`), girado −2°, con `aria-live="polite"`. Solo CSS (`:has`); no guarda el estado. Suma además 3 bloques para leer de un vistazo (ADR-160), pensados para quien lee rápido: van donde hay algo que no se debe pasar por alto y nunca reemplazan texto, solo lo ordenan.
   - **Aviso destacado** (`callout`): `div` con `role="note"`, ancho máximo de 62 ch, relleno de 20 / 24 px, contorno de 1 px y una rejilla de ícono de 40 px y texto (separación de 16 px). Rótulo en IBM Plex Mono 500 de 12 px en mayúsculas, título en Sora 600 de 1,15 rem `heading` y texto de 16 px con interlineado 1,65 en `text`. 4 tonos, cada uno con su ícono decorativo: **atención** (`alert`; fondo `gold` al 14 % sobre `bg`, contorno `gold-deep` al 40 %, caja del ícono rellena de `gold` con el ícono en `orient-950`, rótulo `gold-deep`; en oscuro, fondo `surface`, contorno `gold` al 55 % y rótulo `gold`, porque el dorado mezclado con el azul se ve verde oliva), **consejo** (`info`; fondo `vibrant` al 8 % sobre `bg`, contorno `primary` al 30 %, rótulo e ícono `kicker`; en oscuro, rótulo e ícono `accent`, sobre `surface` con contorno `vibrant` al 35 %), **clave** (`verified`; `surface` con sombra `card`) y **lección** (`flag`; `bg-alt`). Sin franja lateral de color.
   - **Cifras clave** (`figures`): `dl` de 2 a 4 tarjetas `surface` con contorno `border`, relleno de 20 / 18 px y el tramo de 48 px en degradado de `gold` a `vibrant` arriba a la izquierda; siempre en 2 columnas, separación de 12 px. La cifra (`dd`) en Sora 600 con números tabulares, en una sola línea y con un tamaño que sigue el ancho de su tarjeta (unidades de contenedor: de 1,25 a 2,4 rem) va arriba visualmente (`column-reverse`) y la etiqueta (`dt`) de 14 px en `text-muted` debajo; en el DOM, `dt` antes que `dd`.
   - **Reglas** (`rules`): dos paneles `surface` con contorno `border` y relleno de 20 / 22 px, «Haz esto» con borde superior de 2 px `accent` e íconos `check` en `accent`, y «Evita esto» con borde superior de 2 px `gold` e íconos `close` en `gold-deep` (oscuro: `gold`). Título en Sora 600 de 1,05 rem; lista con separación de 12 px, ícono de 16 px en caja de 24 px y texto de 16 px. Una columna bajo 768 px y dos desde ahí.
4. **JSON-LD `TechArticle`** como el de especs, sin `about`: un artículo sin `source` no describe código.

Sin Giscus ni JavaScript propio. Animación (8): nunca en la cabecera, la terminal, el pase, el índice ni la sección 1. La lista de verificación traza el visto en 350 ms y muestra el sello con 250 ms de opacidad y 350 ms de escala al marcar la última casilla; con `prefers-reduced-motion`, sin transiciones. Los avisos, las cifras y las reglas no tienen animación propia: aparecen con su sección (ADR-129).

Sin conversación de Giscus (ADR-122). Los controles que solo existen con JavaScript llevan `data-js-only`: se ocultan con `@media (scripting: none)` y están desde el primer pintado (CLS 0). Sin AOS; aparición al hacer scroll solo en `ThemeGrid` y en el cuerpo de los artículos (ADR-129, 8); `RouteCatalog` no, porque queda en la primera pantalla; además cambian el color del borde y el ancho de la barra.

### 11.12 Contacto
Composición A (ADR-083).
1. **Cabecera** alineada a la izquierda, fondo `bg` con el campo de puntos y el halo del hero (4.5, ADR-121): rótulo «Contacto» (`en-US`: «Contact»), `<h1>` «Contáctame» («Get in touch») y bajada.
2. **Canales de contacto:** banda (7.8) con curvas de nivel en lóbulos (4.5, ADR-121) y encabezado de banda («Canales directos» / «Canales de contacto»). Lista de 4 canales de `main`, sin Discord (ADR-044): correo, LinkedIn, GitHub y REUF. 4 columnas desde 1.024 px, 2 desde 640 px y una bajo esa medida (separación de 16 px). Cada canal es un enlace `surface` con contorno `border`, alto mínimo de 76 px: caja de ícono de 44 px (contorno `border-strong`, ícono de marca de 22 px en `icon`), nombre en Sora 1 rem (`heading`) y detalle de 14 px en `text-soft`; los externos llevan el ícono `external-link` de 16 px y aviso para lectores de pantalla. Desde 1.024 px el contenido se apila y el ícono externo va arriba a la derecha. Al pasar: contorno `vibrant` y subida de 2 px.
3. **Formulario:** fondo `bg`. Grilla de 12 columnas desde 1.024 px (48 px de separación): a la izquierda, en 5, el encabezado («Formulario» / «Envíame un mensaje») y la ficha con ubicación (`location-on`), tiempo de respuesta (`schedule`) e idiomas con la hora de Chile (`public`, «Español e inglés · hora de Chile» / «Spanish and English · Chile time», ADR-161), íconos de 20 px en `icon` y texto de 15 px en `text-muted`; a la derecha, en 7, el panel. Bajo esa medida, una columna, con 32 px de separación.
   - **Panel:** `surface` con contorno `border` y sombra `card` (relleno de 40 × 34 px desde 768 px; 32 × 20 px bajo esa medida). Campos de 7.10: nombre y correo en dos columnas desde 640 px; asunto y mensaje (160 px de alto mínimo) a todo el ancho. Checkbox de 22 px con el texto «Leí y acepto la política de privacidad» (15 px, `text`) y el enlace en `accent`, 600 y subrayado. Turnstile (su alto de 65 px queda reservado antes de cargar), aviso sin JavaScript (`bg-alt`, contorno `border`), región de estado (solo visible con un error) y botón primario «Enviar mensaje» con ícono `send`, nunca deshabilitado (ADR-035), que muestra el envío con el contorno trazado y, al terminar bien, el relleno dorado y el ✓ (7.3, ADR-121); la redirección a Agradecimiento espera 600 ms (inmediata con movimiento reducido).
4. **Agenda** (7.17): sección `#agenda` sobre `bg-alt`, con la categoría «General». Bajo el panel, «Envíame un mensaje» (secundario, sube al formulario) y el correo.

Ritmo de fondos: `bg` con puntos → `band` con curvas en lóbulos → `bg` → `bg-alt`. Sin AOS ni animación de entrada (`ChannelsBand` queda en la primera pantalla, ADR-129); la única animación del formulario es el trazo del botón mientras se envía (8). Sin JSON-LD.

### 11.13 Agradecimiento
Composición B «Confirmación centrada» (ADR-086). Página `noindex, follow` y fuera del sitemap, a la que redirige el formulario de Contacto tras un envío correcto.
1. **Contenido único**, fondo `bg`, sin tarjeta, centrado en horizontal y en vertical entre la barra y el pie, con relleno vertical de 80 px (96 px desde 768 px) y ancho máximo de 40 rem:
   - encabezado centrado (7.5): rótulo «Contacto» (`en-US`: «Contact») entre dos reglas doradas;
   - ícono `mail` (sobre de contorno, 7.14) de 56 px en `icon`, decorativo, a 24 px del rótulo;
   - `<h1>` «¡Mensaje enviado!» («Message sent!») a 20 px del ícono;
   - texto (bajada de 7.5, `text-soft`, 300, máximo de 52 caracteres): «Gracias por contactarme. Recibí tu mensaje correctamente y me comprometo a responderte a la brevedad posible (usualmente dentro de 24-48 horas).» («Thank you for reaching out. I received your message and I will get back to you as soon as possible (usually within 24-48 hours).»).
2. **Botones**, a 40 px bajo el texto, de 46 px (7.3): primario «Volver al inicio» («Back to home»), a la portada del idioma, y secundario «Enviar otro mensaje» («Send another message»), a Contacto. Apilados y a todo el ancho bajo 640 px (12 px de separación); en fila centrada desde 640 px (16 px).

Sin color de éxito (el sistema no tiene), sin tarjeta, sin animación de entrada ni del ícono, sin AOS, sin JavaScript y sin JSON-LD.

### 11.14 Privacidad
Composición «Documento con índice», variante «Mapa de datos» (ADR-087 y ADR-164). Página indexable y en el sitemap, a la que enlazan el formulario de Contacto, el pie, el aviso de Giscus y la agenda.
1. **Cabecera:** banda (7.8) con curvas de nivel en remolinos (`eddy` y `whorl`, 4.5, ADR-165) y borde inferior `border`. Desde 1.024 px, 5 + 7 columnas, centradas en vertical; bajo esa medida, apiladas (texto y luego mapa).
   - **Texto:** rótulo «Privacidad» (`en-US`: «Privacy»), `<h1>` «Política de privacidad» («Privacy policy») y bajada (ancho máximo de 48 caracteres). Debajo, un `dl` con «Versión» y «Vigente desde» (`dt` de 12 px en mayúsculas, `text-soft`; `dd` en Sora 1,15 rem, números tabulares): la versión sale de la constante única `PRIVACY_POLICY_VERSION` y la fecha va en `<time datetime>`, en formato largo del idioma. Debajo, el aviso «Este texto es informativo y no constituye asesoría legal.» (14 px, `text-soft`).
   - **Mapa de datos:** `<nav>` «Mapa de tus datos» («Map of your data»), con el rótulo en el estilo kicker. Nodos `surface` con contorno `border` y sombra `card`, de 64 px de alto como mínimo, cada uno enlace a su sección: «Tu navegador» (ícono `web`, a `#navegador`) → «felipecuevas.dev» (ícono `terminal`, contorno `border-strong` y línea superior `gold` → `vibrant`, a `#datos`) → bus vertical `vibrant` con un tramo hacia Cloudflare (`#analitica`), Google (`#agenda`) y GitHub (`#conversaciones`). Ícono en caja de 40 px con contorno `border-strong`; los servicios, con su logo de marca en colores originales (`src/assets/privacy/`) sobre la placa de logo de 64 × 40 px (`--tech-plate-bg`, ADR-069), decorativo (`alt=""`). Nombre en Sora 15 px `heading` y descripción de 13 px `text-soft`. Desde 1.024 px, las conexiones entre columnas son horizontales (`gold` → `vibrant`, 1 px); bajo esa medida, verticales. Al pasar, el nodo sube 2 px, con contorno `vibrant` y sombra `card-hover`. El trazo al cargar está en 8. Las 3 tarjetas de servicios miden lo mismo y el bus va del primer al último tramo (bajo 1.024 px, desde la conexión que llega del sitio). Entre 1.024 y 1.279 px los servicios llevan el logo sobre el texto, como los otros nodos, y las conexiones entre columnas miden 24 px.
2. **Barra de índice** (`<nav>` «Contenido de la política»): pegajosa a 76 px, bajo la barra del sitio, en todos los anchos; fondo `bg` al 92 % con desenfoque de 8 px y borde inferior `border`. Lista ordenada de 9 chips de 44 px de alto (contorno `border`, número en IBM Plex Mono de 12 px `text-soft` y título de 14 px `text-muted`), en una fila desplazable en horizontal, sin barra visible y con desvanecido de 48 px en el borde derecho. Al pasar, contorno `vibrant` y texto `text`. La chip de la sección en lectura (`aria-current="true"`) usa `--profile-current-bg` y `--profile-current-fg`, y la barra se mueve sola para centrarla, sin mover la página (script de mejora progresiva; sin JavaScript, solo anclas). Debajo, la línea de avance (8). Bajo 640 px cada chip mide como máximo el ancho de la ventana menos 72 px y un título largo usa 2 líneas. Sin JavaScript la barra del sitio no es pegajosa, así que la de índice se pega a 0 px. Al recibir el foco con el teclado, la chip se desplaza dentro de la barra hasta verse completa, sin mover la página.
3. **Fichas** (9 secciones, fondo `bg`, una columna de hasta 920 px centrada, separadas por un divisor `border`, 48 px de relleno vertical; 40 px bajo 768 px). **Marcador en riel (ADR-165):** el número de la sección (IBM Plex Mono 500 de 13 px, números tabulares, `text-soft`, decorativo) va en un círculo de 44 px con contorno de 1 px `border-strong` y fondo `bg`. Desde 768 px, el marcador ocupa una columna de 72 px a la izquierda (24 px de separación) y los marcadores se unen con un riel vertical de 1 px `border` que pasa por su centro, del primero al último; el divisor `border` va solo bajo el cuerpo de cada ficha, no cruza el riel. Bajo 768 px, el marcador va sobre el `<h2>`, sin riel. Al pasar y en `:target`, contorno `vibrant` y número `accent`; en la sección en lectura, el círculo se rellena con `--profile-current-bg` y `--profile-current-fg`, como su chip en la barra de índice. Cambio de color y contorno en `--duration-medium`. `<h2>` en Sora 1,6 rem; chips de los servicios que participan (estilo de etiqueta, 7.7, con nombre accesible «Servicios que participan»), con el logo de marca en una placa de 22 px o el ícono `forum` para Giscus; párrafos de Work Sans 400, 1,08 rem, interlineado 1,75 y 66 caracteres de ancho en `text-muted`. Las claves de almacenamiento local (`theme`, `perfil-hero`, `rutas-progreso`) van en una ventana ilustrativa: `surface` con contorno `border-strong` y sombra `card`, barra `bg-alt` con 3 puntos (el primero `gold`) y «localStorage» en IBM Plex Mono, y una fila por clave (clave en IBM Plex Mono 14 px `accent` y su texto en 15 px), separadas por un divisor punteado. Los enlaces a las políticas de terceros (Google, Cloudflare y GitHub) y el `mailto:` son botones con contorno `border-strong` de 44 px, texto `accent` 600; los externos con ícono y aviso de pestaña nueva. Al pasar, contorno `vibrant`, texto `heading` y 2 px hacia arriba. Cada ficha tiene `id` para el índice y `scroll-margin-top` de 72 px sobre el `scroll-padding` de la barra del sitio.
   - Las 9 secciones, en orden: responsable, datos que recibe el sitio, estadísticas de visitas (Cloudflare Web Analytics), formulario de contacto, agenda de reuniones, Turnstile, Giscus y GitHub, lo que se guarda en el navegador, y versión y cambios.

Ritmo de fondos: `band` → `bg`. Movimiento: el trazo del mapa al cargar, la línea de avance y la aparición al hacer scroll, sin salida, del cuerpo de las fichas de la 2.ª a la 9.ª; los marcadores y el riel no se mueven (8). Único JavaScript propio: el del índice, en línea (hash en la CSP de `public/_headers`). Sin JSON-LD. El texto lo validó un especialista (BL-08, cerrado en E210-I18).

### 11.15 404
Composición A «Confirmación centrada» (ADR-088), la misma de Agradecimiento (11.13) sobre el componente `CenteredMessage`. Página `noindex, follow` y fuera del sitemap; hay tres archivos: `404.html` (raíz, en español), `es/404.html` y `en/404.html`, que Cloudflare sirve con estado 404 para las rutas inexistentes. El selector de idioma lleva a `/es/404/` ↔ `/en/404/`; en la 404 de la raíz lleva a `/en/404/`.
1. **Contenido único**, fondo `bg`, sin tarjeta, centrado en horizontal y en vertical entre la barra y el pie, con relleno vertical de 80 px (96 px desde 768 px) y ancho máximo de 40 rem:
   - encabezado centrado (7.5): rótulo «Error 404» (`en-US`: «Error 404») entre dos reglas doradas;
   - ícono `search` (lupa de contorno, 7.14) de 56 px en `icon`, decorativo, a 24 px del rótulo;
   - `<h1>` «Página no encontrada» («Page not found») a 20 px del ícono;
   - texto (bajada de 7.5, `text-soft`, 300, máximo de 52 caracteres): «La página que buscas no existe o fue movida. Revisa que la dirección esté bien escrita, o vuelve al inicio.» («The page you are looking for does not exist or has been moved. Check that the address is spelled correctly, or go back to the home page.»).
2. **Botones**, a 40 px bajo el texto, de 46 px (7.3): primario «Volver al inicio» («Back to home»), a la portada del idioma, y secundario «Contactar» («Contact»), a Contacto. Apilados y a todo el ancho bajo 640 px (12 px de separación); en fila centrada desde 640 px (16 px).

Todas las URL de la página son absolutas, para que funcione a cualquier profundidad de ruta (AT-004). El logotipo anima como en el resto del sitio (3.3, AT-003). Sin color de éxito ni de error, sin animación de entrada ni del ícono, sin AOS, sin JavaScript propio y sin JSON-LD.

### 11.16 Páginas de servicio
Composición B3 «Tarjeta tipo invitación» (ADR-137, elegida por Felipe el 24-12-2026). Plantilla común para Desarrollo de Software, Asesoría de IA y Capacitación (E230).
1. **Cabecera:** fondo `bg` con campo de puntos (4.5) y halo en oscuro. Ruta de migas («Inicio / Servicios / Desarrollo de Software»). A la izquierda (7 de 12 columnas), bajo la ruta a 24 px, el rótulo kicker con regla dorada (7.5); a 20 px, el h1 de página de servicio (5.2); y la bajada (`text-muted`, ancho máximo de 52 caracteres, a 28 px del h1). A la derecha (5 de 12), la tarjeta de reserva (7.16), centrada en vertical. Bajo 1.024 px, una columna: texto y luego tarjeta.
2. **Índice:** lista de los servicios de la página, cada uno con su ícono de 28 px (7.14) y enlace a su franja.
3. **Franjas de servicio:** una por servicio, alternando `band` con curvas de nivel y `bg` con campo de puntos (patrón de 11.2). Izquierda: ícono de 56 px con una regla de 1 px y hasta 120 px, de `gold-deep` (oscuro: `gold`) a transparente, el h2 (tamaño del h2 de banda), la descripción del servicio (16 px, `text`) y «para quién es». Derecha: lista de lo que incluye con viñetas de rombo (6 px, contorno de 1 px `gold-deep` / `gold`, girado 45°, a 3 px del borde y 22 px de sangría), ficha del curso cuando los datos la traen (cursos para empresas), tecnologías como chips (7.7) y de 1 a 3 enlaces a casos reales, uno por línea. La ficha es una `dl` siempre visible, bajo lo que incluye, con «Modalidad», «Duración orientativa» y «Temario» (`en-US`: «Format», «Estimated length» y «Syllabus»): reglas de 1 px `border` arriba y abajo, `dt` en el estilo de rótulo `dt` (5.2) y `text-soft`, y `dd` de 15 px `text`; desde 640 px, `dt` a la izquierda y `dd` a la derecha; bajo esa medida, apilados. Los externos se abren en pestaña nueva, con el ícono `arrow-outward` y el aviso de enlace externo del sitio.
4. **Credenciales (solo Asesoría de IA):** fondo `band` con curvas de nivel en cuenca (`basin`, 4.5, ADR-165), encabezado alineado a la izquierda (7.5) con rótulo y h2. Insignias de todas las certificaciones de categoría `ai` de `src/data/certifications.ts` (ADR-053), en versión corta: insignia, nombre (h3), emisor, fecha y enlace «Verificar credencial» (`en-US`: «Verify credential») a la vista, sin diálogo ni JavaScript. El nombre accesible de cada enlace incluye el de la certificación. La insignia se comparte como componente con Educación (11.4). Grilla de 1, 2 o 3 columnas que no desborda a 360 px. Bloque opcional de los datos.
5. **Cómo trabajo:** fondo `bg-alt`, encabezado alineado a la izquierda (7.5) con rótulo y h2. `<ol>` de 3 o 4 pasos, según los datos: desde 1.024 px, una columna por paso (separación de 40 px); desde 640 px, 2 columnas; una columna bajo esa medida. Cada paso: regla superior de 1 px `border-strong`, número (5.2) decorativo (`aria-hidden`: el orden lo da la `<ol>`), h3 en Sora 1,15 rem y texto de 16 px en `text-muted`.
6. **Preguntas frecuentes:** fondo `bg`, encabezado alineado a la izquierda (7.5) con rótulo y h2. De 3 a 5 preguntas en `<details>`, en una columna de hasta 720 px, separadas por un divisor `border`. `<summary>` de 44 px como mínimo, en Sora 1,1 rem `heading`, con un signo «+» decorativo en `icon` que pasa a «−» al abrir; respuesta en 16 px `text-muted`. Funciona sin JavaScript y sin animación de apertura.
7. **Agenda (`#agenda`):** fondo `bg-alt`; encabezado de sección y la agenda propia (7.17), con la categoría de la página fija.

Los rótulos, pasos y preguntas salen de la fuente de datos de cada categoría (ADR-136), en `es-CL` y `en-US`.

El dorado nunca es texto sobre fondo claro (4.3): en claro solo va en contornos, rombos, esquinas y reglas, con `gold-deep`. Movimiento: la aparición al hacer scroll de ADR-129 en los encabezados de sección y la flecha del botón primario grande (7.3); nada más. El único JavaScript propio es el de la agenda (7.16 y 7.17), que mejora un HTML ya legible. JSON-LD: un `Service` por servicio (E230-I02).

## 12. Prototipos de referencia
- **Ubicación:** `_planificacion/20_epica-sistema-diseno/prototipos/felipe-cuevas-ia.html` (claro) y `felipe-cuevas-ia-oscuro.html` (oscuro). No se publican ni se compilan.
- **Son referencia de:** paleta, tipografía, espaciado, bordes, sombras, texturas, botones, navbar (estilo), hero (lenguaje visual), banda de cifras, tarjetas de testimonio y pie.
- **No son referencia de:**
  - el **contenido** (textos, cifras, empresas, correos y personas son ficticios: el contenido viene de `main`);
  - el **logotipo** (rige la sección 3);
  - las **opciones de la navbar** (rige la sección 2.1);
  - las secciones **Trayectoria, Especialización y Contacto** (patrones reservados, 11.2);
  - sus **dependencias**: Google Fonts, Tailwind por CDN v3 y la foto de Unsplash no se usan.