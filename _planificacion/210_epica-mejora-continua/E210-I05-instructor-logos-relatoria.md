# E210-I05 · Instructor: logos de los bootcamps, experiencia destacada de Alun y relatorías nuevas

- **Épica:** E210 · Mejora continua
- **Tipo:** Mejora · **Prioridad:** P1 · **Tamaño:** M · **Depende de:** E210-I04
- **Estado:** `[ ]` Pendiente. Redactada el 10-12-2026; espera la revisión previa del agente.
- **Rama sugerida:** `e210-i05-instructor-logos-relatoria`, creada desde `main` con autorización de Felipe; nunca se trabaja en `main`.
- **Redactada por:** Claude (chat del proyecto), a pedido de Felipe, 10-12-2026, sobre `main` en `122f8a4` (verificado en el repositorio).
- **Numeración:** ADR-133 (el siguiente libre después de ADR-132; se verifica en el Tramo A). AT-176 queda reservado por si la iteración abre un hallazgo.

## 1. Problema

En la página Instructor (`/es/instructor/` ↔ `/en/instructor/`), verificado en `main` (`122f8a4`):

1. **Íconos genéricos en «Bootcamps · Principales cursos».** Los 7 bootcamps llevan íconos de Material Symbols que no identifican la tecnología. Por ejemplo, Full Stack Java y Full Stack Python comparten `terminal` (`src/content/instructor/page.json:89` y `:96`). La tarjeta destacada (PF1822) no lleva ícono (`src/components/instructor/CoursesMosaic.astro:29-58`).
2. **Relatoría incompleta.** Faltan dos experiencias de 2026 que Felipe acredita con certificados (leídos el 10-12-2026):
   - **Alun** (Brasil, con Vela LATAM): instructor del programa corporativo «Desarrollando con Inteligencia: IA para Desarrolladores», presencial en Santiago de Chile, del 9 al 13 de noviembre de 2026. Fueron 38 horas: 30 de dictado y 8 de material, en 10 unidades. Los participantes eran de Chile, Argentina, Colombia y Costa Rica.
   - **OTEC Capacita Tu Futuro**: relator y diseñador instruccional del curso «IA Gemini y Google Workspace en entornos laborales» para Gtd Chile. Fueron 8 horas (7 al 14 de octubre de 2026) y 40 horas (23 de noviembre al 3 de diciembre de 2026), 48 en total.
3. **Íconos sin criterio en las OTEC.** Cada OTEC lleva un ícono distinto (`cast-for-education`, `table-chart`, `apps`, `page.json:181`, `:194`, `:210` y `:223`). Felipe quiere uno solo para todas: el que usa hoy OTEC Transversal.

## 2. Decisiones de Felipe (10-12-2026)

- **D1 · Logos de los bootcamps:** cada bootcamp lleva el logo de su tecnología (tabla del Tramo B). OpenAI, Apache Spark y Anaconda son SVG nuevos que entregó Felipe (anexo B); Java, Python, AWS, Claude y JavaScript ya están en `src/assets/technologies/`.
- **D2 · OpenAI y Claude:** se usan sus logos en Instructor, aunque ADR-130 dejó fuera el de Claude en Recursos. El riesgo se registra en el ADR-133 (sección 6). Recursos sigue con `ai-chip`.
- **D3 · Logos de Skillnest, Alura Latam y Alun:** se usará el SVG oficial de cada empresa, que consigue Felipe (kit de prensa o la propia empresa). Claude no redibuja logotipos de terceros. Mientras no lleguen, cada tarjeta lleva un ícono de Material Symbols. El modelo de datos queda listo para recibirlos (Tramo D).
- **D4 · Alun destacada:** va primera, a todo el ancho y por sobre Skillnest y Alura Latam.
- **D5 · Tarjeta impar:** con Alun a todo el ancho quedan 7 tarjetas compactas. La séptima (OTEC DEGASA) queda sola en la columna izquierda.
- **D6 · OTEC:** toda OTEC lleva `cast-for-education`, también la nueva.
- **D7 · Modalidad de Capacita Tu Futuro:** remoto sincrónico (dicho por Felipe; el certificado no la indica).
- **D8 · Forma de trabajo:** igual que en E210-I04. Antes de implementar, el agente revisa la iteración y el `DESIGN.md`; si no encuentra nada grave, se implementa; si encuentra algo, lo explica y Felipe decide.

## 3. Alcance

### Tramo A · Documentación
1. **ADR-133**, en `decisiones.md`. Título propuesto: «Instructor: logos de tecnología en los bootcamps, logos de instituciones y experiencia destacada en la relatoría (sustituye en parte a ADR-072 y ADR-073)». Recoge D1 a D7 y el riesgo de marca de D2 (sección 6). No sustituye a ADR-130: Recursos no cambia.
2. **`DESIGN.md`:** Felipe copia en la rama la versión entregada el 10-12-2026, que cambia el estado, 7.14, 9 (`--tech-plate-bg`), 11.2 (mosaico y grilla de Instructor) y 11.8 (puntos 3 y 4). El agente no lo edita; las observaciones van a la revisión previa.
3. **Registro:** E210-I05 en `README.md`, `registro-log.md` y `epica.md` (87 iteraciones, 86 terminadas); ADR-133 en la tabla de ADR previstos y reserva de AT-176.

### Tramo B · Logos de los bootcamps (solo con la instrucción de Felipe)
1. **SVG nuevos** en `src/assets/technologies/`: `openai.svg`, `apache-spark.svg` y `anaconda.svg`, copiados tal cual de los archivos del anexo B, sin cambiar trazados ni colores. Solo se permite agregar `width` y `height` en la raíz, como en los demás archivos de la carpeta.
2. **Modelo** (`src/content.config.ts`): en `courses.items`, `icon` (nombre de Material Symbols) pasa a `logo` (nombre de archivo en `src/assets/technologies/`). El build falla si el archivo no existe, igual que en `TechnologyWall.astro:29-30`. `courses.featured` suma `logo`.
3. **Datos** (`src/content/instructor/page.json`):

   | Bootcamp | Logo |
   |---|---|
   | Especialización en Desarrollo con IA (destacada) | `openai` |
   | Full Stack Java | `java` |
   | Full Stack Python | `python` |
   | Ingeniería de Datos | `apache-spark` |
   | Ciencia de Datos | `anaconda` |
   | Tecnología de la Nube | `aws` |
   | Inteligencia Artificial | `claude` |
   | Full Stack JavaScript | `javascript` |

4. **Componente** (`CoursesMosaic.astro`): la caja de ícono pasa a placa de logo según `DESIGN.md` 11.8, punto 3. La placa es de 44 px, con `--tech-plate-bg` y contorno `border-strong`, y lleva un `<img>` decorativo de 28 px con `alt=""`, ancho y alto declarados y carga diferida. En la destacada, una fila con la placa y el h3 al lado, entre el rótulo y el h3.

### Tramo C · Relatoría (solo con la instrucción de Felipe)
1. **Modelo:**
   - `teaching` suma `featured`, como `courses.featured`: `id`, `start`, `institution`, `badge`, `role`, `period`, `modality`, `text`, `facts` (4), `tags` (6) y la caja de ícono (`icon` o `logo`).
   - `teaching.items` pasa de `.length(6)` a `.length(7)`.
   - Cada experiencia lleva exactamente uno de `icon` (Material Symbols) o `logo` (archivo en `src/assets/institutions/`, carpeta nueva). Si el archivo no existe, el build falla.
   - El orden cronológico se sigue exigiendo con `start`, también entre `featured` y la primera de `items`.
   - `featured.id` no repite ningún `id` de `items`.
2. **Datos** (textos del anexo A, que Felipe aprueba en la revisión, ADR-017):
   - `featured` = Alun (`id: "alun"`, `start: "2026-11"`, `icon: "record-voice-over"` mientras no llegue el SVG oficial);
   - `items` en este orden: `otec-capacita-tu-futuro` (nueva, `2026-10`), `skillnest`, `alura-latam`, `otec-transversal`, `otec-planacap`, `otec-los-andes` y `otec-degasa`;
   - las 5 OTEC con `icon: "cast-for-education"` (D6); Skillnest (`smart-toy`) y Alura Latam (`code-blocks`) mantienen su ícono hasta el Tramo D.
3. **Ícono `public`** (globo, para el rótulo de Alun). Se copia de Material Symbols Light (colección `material-symbols-light` de Iconify, variante de contorno) a `icons.ts`, con su comentario de origen (7.14). Si no existe en esa colección, se usa `verified` y se avisa.
4. **Componente** (`TeachingGrid.astro`): la experiencia destacada es el primer `li` de la lista, a todo el ancho (`grid-column: 1 / -1`), con los estilos del destacado de Principales cursos. Sigue `DESIGN.md` 11.8, punto 4. Su `id="alun"` y su `data-experience="alun"` siguen la misma convención que las demás.
5. **Íconos huérfanos:** si `table-chart` deja de usarse, se borra de `icons.ts` solo si `lint` o `check` lo piden. Si no, se deja y se avisa. `apps` sigue en uso en Desarrollador (`Portfolio.astro:74`).
6. **`scripts/verify-seo.mjs`:**
   - cambian `TEACHING_IDS`, `TEACHING_INSTITUTIONS` y `TEACHING_YEARS` (8 experiencias: `alun`, `otec-capacita-tu-futuro`, `skillnest`, …), y el texto «6 experiencias» de las aserciones;
   - aserciones nuevas:
     - la destacada es la primera, con 4 datos y 6 etiquetas;
     - cada bootcamp lleva un `<img>` con `alt=""`, ancho y alto, y el `src` del logo esperado;
     - ningún bootcamp usa ya un ícono de Material Symbols;
     - las 5 OTEC usan `cast-for-education`;
     - paridad es/en de todo lo anterior.

### Tramo D · Logos oficiales de Skillnest, Alura Latam y Alun (cuando Felipe los entregue)
1. Felipe deja los SVG oficiales en `src/assets/institutions/` (por ejemplo `alun.svg`, `alura-latam.svg`, `skillnest.svg`) y confirma de dónde salió cada uno.
2. El agente cambia `icon` por `logo` en esas tres experiencias y revisa que cada logo se vea en claro y oscuro sobre la placa.
3. Si los SVG no llegan antes del cierre, la iteración cierra sin el Tramo D, y el Tramo D pasa al backlog de E210 como pendiente de Felipe.

### Verificación (al final de los tramos B y C)
Según los criterios de la sección 4.

## 4. Criterios de aceptación
- Paridad es/en: `pnpm check:i18n` en verde, mismas experiencias, cifras, chips y logos en los dos idiomas.
- Los 8 bootcamps muestran el logo de la tabla del Tramo B, en claro y oscuro, sobre la placa de ADR-069, sin deformarse y sin desbordar la caja de 44 px.
- La relatoría muestra Alun primera, a todo el ancho, con rótulo, 4 datos y 6 chips, seguida de 7 tarjetas compactas en orden cronológico descendente. Desde 1.024 px, la séptima queda sola en la columna izquierda.
- Las 5 OTEC llevan `cast-for-education`.
- Las anclas de `main` se conservan (`#skillnest`, `#alura-latam`, `#otec-…`) y se suman `#alun` y `#otec-capacita-tu-futuro`.
- Accesibilidad:
  - los logos son decorativos (`alt=""`), porque el nombre ya está en el h3;
  - un solo `<h1>` y encabezados sin saltos;
  - foco y zonas táctiles sin cambios;
  - el `dl` de Alun se lee en orden.
- Animación (ADR-129): la destacada lleva `scroll-reveal` como las demás tarjetas de la lista. Nada nuevo anima.
- Revisión visual en 360, 768, 1.024, 1.280, 1.366 y 1.920 px, en es y en, claro y oscuro, sin desbordes. Hay que mirar en especial los textos en-US, que son más largos, en los 4 datos y en los chips de Alun.
- Sin JavaScript nuevo, sin dependencias nuevas y sin cambios de URL. El sitemap sigue con 26 URL.
- `pnpm format:check`, `check`, `lint`, `check:i18n`, `verify`, `verify:seo` y `build` en verde.
- PageSpeed de `/es/instructor/` y `/en/instructor/` en producción tras el merge, con `scripts/psi.mjs` y la clave solo desde el entorno. La línea base se mide en `main` antes del merge, o se toma de la última medición registrada si existe (no verificado: no encontré una medición de Instructor en el README). Los 8 logos nuevos son `<img>` con carga diferida y no deben mover el LCP ni el CLS.

## 5. Fuera de alcance
- Redibujar o recrear logotipos de empresas (D3).
- Cambiar Recursos o su temática «Inteligencia Artificial» (`ai-chip`, ADR-130).
- Publicar los certificados de Alun o de Capacita Tu Futuro: contienen el RUN de Felipe.
- La `description` de Instructor (`src/content/pages/instructor.json:8`) y la de la portada, que nombran Alura Latam y Skillnest pero no Alun. Puede ser una iteración aparte si Felipe la pide.
- Cambiar los textos de los bootcamps, los planes SENCE o la banda titular.

## 6. Riesgos y avisos
- **Pautas de marca (D2, verificado el 10-12-2026):** según las pautas de Anthropic, sus marcas solo se usan donde Anthropic lo permite, en materiales que aprueba antes. Las de OpenAI piden usar su logo solo en relación directa con sus servicios y no usarlo sin permiso. PF1822 no es un curso de OpenAI. Felipe decidió usarlos igual; el logo de Claude ya aparece en Desarrollador (`src/content/developer/page.json:103`). Esto no es asesoría legal. Si alguna empresa lo pide, el cambio es una línea de datos por bootcamp (volver a un ícono).
- **Contradicción documental con ADR-130:** ADR-130 justificó `ai-chip` con las pautas de Anthropic. El ADR-133 debe decir de forma explícita que en Instructor se acepta ese riesgo por decisión de Felipe, para que los dos ADR no parezcan incoherentes.
- **Origen de los SVG nuevos:** los de Apache Spark y Anaconda coinciden con el formato de Simple Icons (`role="img"`, `<title>`, `viewBox="0 0 24 24"`); no verificado. El de OpenAI no trae color ni origen. Todos los entregó Felipe. El origen se anota en la bitácora como «dicho por Felipe».
- **OpenAI sin color de relleno:** se pinta negro. Sobre la placa clara de ADR-069 se ve en los dos temas; no se agrega `fill`.
- **Logos anchos:** un logotipo con texto (por ejemplo, una palabra sola) queda muy chico a 28 px de alto en una caja de 44 px. Conviene que Felipe consiga la versión cuadrada o isotipo de cada empresa.
- **Textos de Alun y de Capacita Tu Futuro:** salen de los certificados. Hay tres puntos que Felipe confirma en la revisión:
  - «arneses agénticos» lo dijo Felipe; no figura en el certificado;
  - el certificado de Capacita Tu Futuro dice «Gemini Notebook». No está claro si es NotebookLM;
  - las 8 y 40 horas se leen como dos ediciones del mismo curso.
- **Preview:** `epica.md` dice «sin URL de preview» (ADR-124) y `wrangler.jsonc` tiene `preview_urls: false`, pero en E210-I04 Felipe revisó en una Preview de rama que sí funcionó. No es un bloqueo para esta iteración, pero conviene que la revisión previa lo anote como discrepancia documental.

## 7. Orden de trabajo
Revisión previa del agente → respuestas de Felipe → Tramo A → Tramo B → Tramo C → verificación → Preview y revisión de Felipe → Tramo D si llegaron los SVG → cierre (README, registro-log, auditoría, decisiones y bitácora) → merge → PageSpeed en producción.

---

## Anexo A · Textos propuestos (Felipe los aprueba en la revisión, ADR-017)

### Alun (experiencia destacada)
| Campo | es-CL | en-US |
|---|---|---|
| `institution` | Alun | Alun |
| `badge` | Experiencia internacional | International experience |
| `role` | Instructor | Instructor |
| `period` | Noviembre 2026 | November 2026 |
| `modality` | Presencial (Santiago de Chile) | On-site (Santiago, Chile) |

**`text` es-CL:**
Instructor del programa corporativo **Desarrollando con Inteligencia: IA para Desarrolladores**, por encargo de **ALUN** y **Vela LATAM** (Brasil), centrado en el ecosistema de **Anthropic**: Claude, Claude Code y arneses agénticos. Dicté 30 horas presenciales en Santiago de Chile y desarrollé el material de sus 10 unidades, desde el desarrollo agéntico y Spec-Driven Development hasta la modernización de sistemas legados, la IA en pruebas y CI/CD, y la gobernanza de la IA, para ingenieros, jefes técnicos, directores y CEOs de empresas de Chile, Argentina, Colombia y Costa Rica.

**`text` en-US:**
Instructor of the corporate program **Desarrollando con Inteligencia: IA para Desarrolladores** (Developing with Intelligence: AI for Developers), commissioned by **ALUN** and **Vela LATAM** (Brazil) and focused on the **Anthropic** ecosystem: Claude, Claude Code and agentic harnesses. I taught 30 on-site hours in Santiago, Chile, and developed the materials for its 10 units, from agentic development and Spec-Driven Development to legacy system modernization, AI in testing and CI/CD, and AI governance, for engineers, technical leads, directors and CEOs from companies in Chile, Argentina, Colombia and Costa Rica.

**`facts`:**
| `value` | es-CL | en-US |
|---|---|---|
| 30 | Horas de clase | Teaching hours |
| 8 | Horas de material | Material hours |
| 10 | Unidades | Units |
| 4 | Países | Countries |

**`tags`:**
- es-CL: Claude · Claude Code · Arneses agénticos · Spec-Driven Development · Sistemas legados · Gobernanza de IA
- en-US: Claude · Claude Code · Agentic harnesses · Spec-Driven Development · Legacy systems · AI governance

### OTEC Capacita Tu Futuro
| Campo | es-CL | en-US |
|---|---|---|
| `id` | otec-capacita-tu-futuro | (mismo) |
| `start` | 2026-10 | (mismo) |
| `institution` | OTEC Capacita Tu Futuro | OTEC Capacita Tu Futuro |
| `icon` | cast-for-education | (mismo) |
| `role` | Relator y Diseñador Instruccional | Trainer and Instructional Designer |
| `period` | Octubre 2026 – Diciembre 2026 | October 2026 – December 2026 |
| `modality` | Remoto (sincrónico) | Remote (synchronous) |

**`text` es-CL:**
Relator y diseñador instruccional del curso **IA Gemini y Google Workspace en entornos laborales** para la empresa **Gtd Chile**, en dos ediciones de 8 y 40 horas (48 en total): IA generativa e ingeniería de prompts; Gemini, Gemas, Canvas y Gemini Notebook; creación de **SKILLS** para automatizar el trabajo diario, y contenido interactivo, análisis de datos y reportería con IA.

**`text` en-US:**
Trainer and instructional designer of the course **IA Gemini y Google Workspace en entornos laborales** (Gemini AI and Google Workspace at work) for the company **Gtd Chile**, in two editions of 8 and 40 hours (48 in total): generative AI and prompt engineering; Gemini, Gems, Canvas and Gemini Notebook; creating **SKILLS** to automate daily work, and interactive content, data analysis and AI reporting.

## Anexo B · SVG entregados por Felipe (10-12-2026)
Van como archivos aparte, `openai.svg`, `apache-spark.svg` y `anaconda.svg`, entregados junto con esta iteración. Se copian tal cual a `src/assets/technologies/`, sin cambiar trazados ni colores (Tramo B, paso 1).
