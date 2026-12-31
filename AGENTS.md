# AGENTS.md · felipecuevas.dev (migración a Astro)

Instrucciones obligatorias para cualquier agente de IA que trabaje en este proyecto, en particular Claude Code y Antigravity. Idioma de trabajo: **español de Chile** (tuteo, sin voseo), tanto en las respuestas como en los archivos que generes.

## 1. Lectura obligatoria antes de empezar CUALQUIER trabajo

Antes de escribir código, ejecutar comandos o responder sobre el proyecto, **lee completos** estos dos archivos:

1. **`DESIGN.md`** (raíz del proyecto): única fuente de verdad del diseño.
2. **`_planificacion/README.md`**: estado del trabajo, forma de trabajo y Definition of Done.

> El `README.md` obligatorio es el de **`_planificacion/`**, no el `README.md` de la raíz del proyecto.

Luego, **al inicio de cada iteración**, lee en este orden:

3. `_planificacion/00_producto/decisiones.md` (ADR vigentes y propuestas pendientes).
4. `_planificacion/00_producto/registro-log.md` (fuente única de verdad de lo que falta; prevalece sobre `_planificacion/README.md` si discrepan).
5. El `epica.md` de la épica y el archivo de la iteración (`_planificacion/<NN>_epica-<slug>/<ID>-<slug>.md`).
6. Los hallazgos `AT-###` que la iteración cierra, en `_planificacion/00_producto/auditoria-tecnica.md`.

No uses como insumo el `README.md`, `DESIGN.md` ni `AGENTS.md` antiguos del sitio (los de `main`).

## 2. Contexto del proyecto

- **Producto:** sitio personal de Felipe Cuevas (CV online, portafolio y comunidad). Producción: https://felipecuevas.dev. Repositorio: https://github.com/ffelipecuevasc/cv.
- **Objetivo:** proyecto nuevo en Astro 7.x, bilingüe (`/es/` en `es-CL` y `/en/` en `en-US`), con Tailwind CSS v4, PNPM, HTML5 semántico y salida estática.
- **Rama:** nunca se trabaja directo en `main`. El trabajo posterior al cutover se hace en ramas cortas creadas desde `main` con autorización explícita de Felipe; en E210 (épica permanente, ADR-128), una rama corta por iteración (`e210-i<NN>-<slug>`), revisada en local y sin URL de preview (ADR-124). La rama larga `ajustes-visuales` de E200 (ADR-107) ya no se usa: E200 cerró el 26-11-2026 y está en `main`. La rama de migración `migracion-astro` (E10-I01, ADR-014) se mergeó a `main` en E190 (15-11-2026, ADR-104).
- **Sitio antiguo:** se retiró de la rama en E190-I03 (ADR-102). Sus archivos (`*.html`, `static/`, `functions/`, `sitemap.xml`, `robots.txt`, `_redirects`, `linkinator.config.json`) ya no están en el árbol de trabajo; se consultan solo en el historial con `git show sitio-antiguo-2026-11:<ruta>` (o `git show main:<ruta>` antes del merge) y nunca se editan. `docs/` se retiró en E190-I04 (ADR-105): la línea base de rendimiento vive en `_planificacion/00_producto/linea-base/`.
- **Despliegue:** la plataforma está resuelta (D-14, ADR-037): Cloudflare Workers con assets estáticos. Producción: Worker `felipecuevas-dev` con Custom Domain `felipecuevas.dev`, desde `main` (cutover del 15-11-2026, ADR-104); atiende solo `/api/*` (ADR-084 y ADR-085) y sirve el resto como assets. `workers.dev` está apagado (paso 9b, E190-I04, ADR-106) y las URL de preview por rama están apagadas (`"preview_urls": false` en `wrangler.jsonc`, ADR-124): la revisión se hace en local. El proyecto Pages `felipe-cuevas-cv`, que servía de reversa, se retiró en diciembre de 2026 (E210-I18). El merge y todos los cambios en Cloudflare los ejecuta Felipe.

## 3. Lo que el agente PUEDE hacer

- Leer, crear y editar archivos **dentro del alcance de la iteración en curso**.
- Ejecutar scripts de `pnpm`: `dev`, `build`, `preview`, `check`, `lint`, `format`, `format:check` y los de verificación del proyecto (`verify`, `verify:seo`, `check:i18n`, `check:redirects`).
- Usar el navegador declarado en `.mcp.json` (Playwright MCP 0.0.85, servidor `playwright`, ADR-109) para la revisión visual: solo contra `http://localhost` y `https://felipecuevas.dev`. Se ejecuta con `pnpm dlx` sin agregarlo a `package.json`; las capturas se guardan en `.playwright-mcp/` (ignorada por git; sin pasar `filename` con otra ruta) y no se versionan; `browser_evaluate`, `browser_run_code_unsafe`, `browser_file_upload` y `browser_drop` piden confirmación.
- Actualizar los documentos de `_planificacion/`.
- Agregar entradas nuevas a `auditoria-tecnica.md` y a `decisiones.md` (ADR nuevos) con la numeración correlativa que sigue a la última existente en cada archivo. Antes de asignar un número, verifica el último en el propio archivo (en `decisiones.md` los ADR no siempre están en orden numérico) y en la tabla de ADR reservados del `epica.md` de la épica en curso: un número reservado para otra iteración no se usa. Los ADR reservados de E200 (ADR-114 a ADR-122) ya están registrados. En E210, ADR-129 está reservado para E210-I01 y ADR-130 para E210-I02.
- Escribir la bitácora de la iteración en `_planificacion/99_bitacora/`.
- Sugerir el mensaje de commit (máximo 200 caracteres).
- Crear ramas nuevas **solo después de consultar a Felipe y recibir su autorización explícita**.

## 4. Lo que el agente NO PUEDE hacer

- **No hacer commits, push ni merges.** Los hace siempre el desarrollador (ADR-012).
- **No trabajar sobre `main`.** La implementación vive en una rama corta desde `main` (sección 2). Si la rama activa es `main`, detente y avisa.

### Reglas de protección (ADR-026)
- No reescribir el historial (`rebase`, `reset --hard`, `push --force` ni equivalentes) ni eliminar ramas. Excepción: una rama local temporal creada por el propio agente en la sesión, solo con autorización de Felipe. Nunca se eliminan ramas remotas.
- No usar npm, yarn, bun ni `npx`; usar solo `pnpm` y `pnpm dlx` (ADR-003).
- No agregar dependencias sin un ADR aceptado en `decisiones.md`.
- No tocar la configuración de despliegue sin consultar: Cloudflare (panel y API), Wrangler y sus archivos (`wrangler.toml`, `wrangler.json`, `wrangler.jsonc`), `_headers`, `_redirects`, `.dev.vars`, variables de entorno y secretos. Cuando una iteración requiera un cambio en `public/_headers`, `public/_redirects` o `wrangler.jsonc`, entrega a Felipe el bloque exacto para que lo aplique (ADR-033).
- No borrar entradas de la auditoría ni revertir ADR sin una entrada nueva que lo sustituya.

### Otras restricciones vinculantes
- No crear `CLAUDE.md` ni `GEMINI.md` en ninguna ruta del proyecto (ADR-024).
- No editar `AGENTS.md`, `DESIGN.md` ni `.claude/`: los edita Felipe. Si una iteración exige un cambio en ellos, entrégale el bloque exacto en la bitácora.
- No recrear ni editar archivos del sitio antiguo (sección 2).
- No escribir secretos ni valores de variables de entorno en archivos versionados, y no pedirlos ni imprimirlos.
- No trabajar fuera del alcance de la iteración: lo que encuentres fuera de él se registra como hallazgo o como backlog.

## 5. Protocolo de trabajo por iteración

1. **Revisión:** lee los documentos de la sección 1 y confirma que las dependencias de la iteración están terminadas en `registro-log.md`.
2. **Estado inicial:** marca la iteración como `[~] En curso` en su archivo, en `_planificacion/README.md` y en `registro-log.md`.
3. **Implementación:** ejecuta las tareas de la iteración mediante código, sin salir de su alcance.
4. **Verificación:** ejecuta los comandos de la sección "Verificación" y comprueba cada criterio de aceptación y la Definition of Done global.
5. **Documentación:**
    - marca la iteración `[x] Terminada` (o `[!] Bloqueada` con el motivo);
    - actualiza `_planificacion/README.md` (épica actual, iteración actual, lista) y `registro-log.md`;
    - marca como resueltos los `AT-###` cerrados, indicando la iteración;
    - registra los ADR nuevos;
    - ejecuta `git diff --stat` antes y después de editar documentos y confirma que ninguno quedó vacío.
6. **Commit sugerido:** propone un mensaje de 200 caracteres o menos, en español de Chile.
7. **Bitácora:** escribe `_planificacion/99_bitacora/AAAA-MM-DD_<ID>.md` con la plantilla `_plantilla-bitacora.md`.
8. **Entrega:** resume a Felipe lo hecho, lista **todos** los archivos cambiados (documentos incluidos, para que ninguno quede fuera del commit) y el mensaje de commit, y **espera**: no avances a la iteración siguiente sin que te lo pidan.
- En las guías de prueba, toda dirección que reciba correo o invitaciones es propia y se escribe completa, sin variantes que haya que armar (AT-193).

## 6. Detenerse y preguntar

Detente y pregunta a Felipe, sin suponer, cuando:
- dos documentos se contradigan (por ejemplo `DESIGN.md` y un ADR, o una iteración y `decisiones.md`);
- una tarea exija una decisión que no esté en `decisiones.md`;
- una tarea requiera una dependencia nueva, un cambio de despliegue o crear una rama;
- una verificación de la Definition of Done no se pueda cumplir;
- falte un insumo marcado "por validar" que bloquee la iteración.

Agrupa las preguntas en una sola ronda y propón una recomendación para cada una.

## 7. Estándares técnicos

- **HTML5 semántico:** un `<main>`, landmarks correctos y encabezados sin saltos (ADR-005).
- **i18n:** toda página existe en `es-CL` y `en-US` con paridad; textos de interfaz desde el diccionario; rutas desde el mapa de rutas equivalentes (ADR-001, ADR-020). El agente redacta `en-US` y Felipe lo valida (ADR-017).
- **Estilos:** Tailwind CSS v4 con tokens de `DESIGN.md` declarados en `@theme`. Sin colores sueltos y sin `@astrojs/tailwind` (ADR-004).
- **JavaScript:** mínimo, modular, sin dependencias innecesarias y con mejora progresiva. El contenido debe ser legible sin JavaScript.
- **Movimiento:** respetar siempre `prefers-reduced-motion`.
- **Logotipo:** ícono, colores, frases y ritmo del efecto según `DESIGN.md` 3 (ADR-008, ADR-049 y ADR-057); nombre en Sora y renglón 2 en IBM Plex Mono (ADR-111). Sin cambios de comportamiento ni CLS.
- **Almacenamiento local:** conservar las claves `theme`, `perfil-hero` y `rutas-progreso` (ADR-023).
- **Rendimiento:** no empeorar los umbrales de ADR-015.
- **Idioma del código:** identificadores en inglés; comentarios y documentación en español de Chile. No se traducen los slugs de `/es/`, las claves de `localStorage` ni los nombres propios de dominio (ADR-025).

## 8. Herramientas de agente

- **Claude Code:**
    - lee este archivo solo si no existe `CLAUDE.md` en el proyecto ni en carpetas superiores;
    - la opción de instrucciones del proyecto está en `/config`;
    - la carga se confirma con la línea de arranque o preguntándole por sus instrucciones, porque `AGENTS.md` no aparece en `/memory` (AT-036).
- **Antigravity:** lee este archivo como regla del workspace. Si existiera `GEMINI.md`, tendría precedencia, por eso no se crea.
- Los permisos de Claude Code viven en `.claude/settings.json` (se redefine en E10-I06).

## 9. Arranque

Prompt de inicio de iteración:

```
Lee AGENTS.md y ejecuta la iteración <ID>.
```

La iteración actual está en `_planificacion/README.md`, y `registro-log.md` prevalece si discrepan.