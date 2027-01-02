# Decisiones de arquitectura (ADR)

Reglas del registro:
- Una decisión **no se revierte ni se edita**: se sustituye con un ADR nuevo, y la original pasa a estado "Sustituida por ADR-###".
- Se lee al inicio de cada iteración.
- Las decisiones D-01 a D-13 fueron cerradas por Felipe Cuevas en el prompt maestro. Las ADR-014 en adelante derivan de la auditoría y del punto de control del 28-09-2026.
- Al final hay una sección aparte de **propuestas pendientes**, que no son vinculantes hasta ser aceptadas.

---

## ADR-001 · Idiomas y rutas (D-01)
- **Contexto:** el sitio actual existe solo en español (`lang="es"`, `og:locale` `es_CL`) y no tiene `hreflang`.
- **Decisión:** sitio completo en español de Chile (`es-CL`) bajo `/es/` y en inglés de EE. UU. (`en-US`) bajo `/en/`. Un botón visible en la barra superior cambia todo el sitio de idioma y lleva a la página equivalente. Toda página existe en ambos idiomas.
- **Consecuencias:** ninguna iteración se cierra sin paridad; se requiere mapa de rutas equivalentes (ADR-020), `hreflang` y sitemap bilingüe.
- **Origen:** D-01, prompt maestro. **Estado:** Aceptada.

## ADR-002 · Framework y runtime (D-02)
- **Contexto:** Astro no publica versiones LTS; su documentación indica que da mantenimiento extendido solo con correcciones de seguridad a la mayor anterior. Node.js sí tiene LTS.
- **Decisión:** "Última LTS" de Astro se interpreta como **última versión mayor estable**: Astro 7.x (7.3.5 al 28-09-2026, verificado en docs.astro.build/en/upgrade-astro). Node.js: **Active LTS vigente, v24** (24.21.0 al 28-09-2026, verificado en nodejs.org). Astro 7.3.5 exige Node >= 22.12.
- **Consecuencias:** actualizaciones menores y parches de Astro se aceptan dentro de 7.x; un cambio de mayor requiere ADR nuevo. Node 26 pasará a LTS durante el proyecto: se reevalúa en BL-02.
- **Origen:** D-02. **Estado:** Aceptada. La versión de Node.js fue sustituida parcialmente por ADR-027.

## ADR-003 · Gestor de paquetes PNPM estricto (D-03)
- **Contexto:** el sitio actual usa npm con `package-lock.json` (AT-020). PNPM vigente al 28-09-2026: 12.6.0. Desde PNPM 11, los scripts de compilación de dependencias se controlan con `allowBuilds` en `pnpm-workspace.yaml`, las opciones antiguas (`onlyBuiltDependencies` y similares) fueron eliminadas y PNPM ya no lee el campo `pnpm` de `package.json`.
- **Decisión:** PNPM obligatorio. Prohibidos npm, yarn y bun. Mecanismos: campo `packageManager` con versión exacta, `engines` para node y pnpm, bloqueo de otros gestores en la instalación, `pnpm-lock.yaml` versionado, `allowBuilds` explícito y revisado con `pnpm approve-builds`, `strictDepBuilds` activo.
- **Consecuencias:** cualquier dependencia que ejecute scripts de instalación necesita aprobación explícita. El mecanismo exacto de bloqueo se registra en E10-I02.
- **Origen:** D-03. **Estado:** Aceptada.

## ADR-004 · Tailwind CSS v4 con @tailwindcss/vite (D-04)
- **Contexto:** el sitio actual usa Tailwind 3.4.19 con `tailwind.config.js` (AT-019). Verificado el 28-09-2026: `tailwindcss` y `@tailwindcss/vite` 4.3.3; el plugin declara compatibilidad con Vite 5 a 8, y Astro 7.3.5 usa Vite `^8.0.13`.
- **Decisión:** Tailwind CSS v4 compilado localmente con Node.js y PNPM mediante `@tailwindcss/vite`. La integración `@astrojs/tailwind` está obsoleta y no se usa. Tokens en `@theme`. Fuentes de escaneo restringidas a `src/`.
- **Consecuencias:** la compatibilidad se prueba en E10-I03 antes de dar la decisión por cumplida; si falla, se registra un ADR nuevo.
- **Origen:** D-04. **Estado:** Aceptada. Compatibilidad verificada en E10-I03 (ver ADR-029).

## ADR-005 · HTML5 semántico (D-05)
- **Decisión:** HTML5 semántico en todo el sitio: landmarks correctos, un único `<main>` con todo el contenido principal, jerarquía de encabezados sin saltos, controles nativos.
- **Consecuencias:** corrige AT-012 (contenido fuera de `<main>` en la portada).
- **Origen:** D-05. **Estado:** Aceptada.

## ADR-006 · IDE WebStorm (D-06)
- **Decisión:** WebStorm de JetBrains. Configuración inicial planificada en E10-I05: plugin oficial de Astro (Marketplace) y Astro Language Server, intérprete de Node, PNPM como gestor, soporte de Tailwind, Prettier y ESLint para Astro, configuraciones de ejecución y política de versionado de `.idea/`.
- **Origen:** D-06. **Estado:** Aceptada.

## ADR-007 · Una épica por página (D-07)
- **Decisión:** cada archivo HTML del sitio actual es una épica independiente con al menos una iteración. Son 13: `index`, `educacion`, `experiencia`, `desarrollador`, `docente`, `instructor`, `talento-digital`, `eventos`, `foro`, `recursos`, `contacto`, `agradecimiento` y `404` (E40 a E160).
- **Origen:** D-07. **Estado:** Aceptada.

## ADR-008 · Barra de navegación y logotipo (D-08)
- **Decisión:** rediseño total del diseño y estilo de la barra, manteniendo exactamente las mismas opciones de menú (ver auditoría, área D). El logotipo (ícono SVG + texto con efecto máquina de escribir) se conserva idéntico en apariencia y comportamiento. La barra incluye el botón de apariencia (claro/oscuro) y el botón de idioma.
- **Consecuencias:** cualquier cambio del logotipo exige un ADR que sustituya a este. La especificación exacta está en `DESIGN.md`.
- **Origen:** D-08. **Estado:** Aceptada. Sustituida en parte por ADR-049 (composición y tipografía del logotipo, logotipo como enlace).

## ADR-009 · Hero de la portada (D-09)
- **Decisión:** rediseño libre, incluso completo, del hero para que en escritorio se vea entero al cargar, sin scroll, incluidas las 3 certificaciones (Oracle, AWS, Python Institute) y las redes sociales.
- **Consecuencias:** se mide con la matriz de ADR-016. No se elimina ningún elemento de la lista de conservación (E40-I01) sin ADR.
- **Origen:** D-09. **Estado:** Aceptada.

## ADR-010 · DESIGN.md como única fuente de verdad (D-10)
- **Decisión:** `DESIGN.md`, en la raíz del proyecto, es la única fuente de verdad del diseño. Es un archivo nuevo, distinto del antiguo. Nace como esqueleto y se completa en E20-I01, antes de la navbar y del hero.
- **Origen:** D-10. **Estado:** Aceptada.

## ADR-011 · AGENTS.md como instrucciones para agentes (D-11)
- **Decisión:** se usa `AGENTS.md` en la raíz del proyecto (no `CLAUDE.md`). Es un archivo nuevo, distinto del antiguo.
- **Consecuencias:** ver ADR-024.
- **Origen:** D-11. **Estado:** Aceptada.

## ADR-012 · Git: el agente no hace commit, push ni merge (D-12)
- **Decisión:** el agente de IA nunca hace commit, push ni merge; los hace siempre el desarrollador. Puede crear ramas nuevas solo tras consultar. Nunca trabaja sobre `main`.
- **Consecuencias:** `.claude/settings.json` debe denegar esos comandos (E10-I06). El `.claude/settings.json` antiguo los dejaba en "preguntar" (AT-021).
- **Origen:** D-12. **Estado:** Aceptada.

## ADR-013 · Estrategia de ramas (D-13)
- **Decisión:** el proyecto nuevo se construye completo en una sub-rama, sin trabajar en `main`, hasta que esté terminado. Después el desarrollador realiza la migración completa a la rama principal.
- **Origen:** D-13. **Estado:** Aceptada.

## ADR-014 · La rama de migración parte desde main
- **Contexto:** pregunta abierta 1 del punto de control.
- **Decisión:** la rama de migración se crea desde `main`. Nombre propuesto: `migracion-astro` (se confirma en E10-I01). Los archivos del sitio antiguo permanecen en la rama como referencia de solo lectura y se retiran en E190-I03. Los archivos antiguos que el proyecto nuevo reemplaza (`package.json`, `package-lock.json`, `tailwind.config.js`, `.gitignore`, `.claude/settings.json`, `README.md`, `AGENTS.md`, `DESIGN.md`) se sustituyen en la rama; sus versiones originales siguen disponibles con `git show main:<ruta>`.
- **Consecuencias:** el cutover es un merge normal. `git log main --not HEAD` permite detectar contenido publicado en producción durante la migración (E190-I01). Tailwind debe restringir su escaneo a `src/` (ADR-004).
- **Origen:** respuesta de Felipe en el punto de control, 28-09-2026. **Estado:** Aceptada.

## ADR-015 · Umbrales de rendimiento y plan de CWV
- **Contexto:** el archivo del proyecto es el plan de refactorización de septiembre (etapas 0 a 6, cerradas). El plan de Core Web Vitals de agosto ya se completó y el sitio en producción vive con su resultado; Cloudflare aún no emite informes suficientes.
- **Decisión:** no hay trabajo de CWV pendiente que absorber. Umbrales para la Definition of Done: valores "buenos" de Google en percentil 75 (LCP ≤ 2,5 s, INP ≤ 200 ms, CLS ≤ 0,1) y, en laboratorio, ninguna página con puntaje de rendimiento inferior a su línea base (`docs/linea-base/2026-08-12/resumen-lighthouse.md` del sitio actual). Los informes de Cloudflare se revisan a fines de octubre de 2026 (BL-01) y, si mejoran la línea base, se registra un ADR que la actualice.
- **Consecuencias:** resuelve AT-035.
- **Origen:** respuesta de Felipe en el punto de control, 28-09-2026. **Estado:** Aceptada.

## ADR-016 · Matriz de viewports de referencia del hero
- **Decisión:** 1366×768, 1440×900, 1536×864 y 1920×1080, descontando 130 px por la barra de tareas y la interfaz del navegador. Áreas visibles a verificar: 1366×638, 1440×770, 1536×734 y 1920×950 px, en ambos temas y ambos idiomas.
- **Origen:** respuesta de Felipe en el punto de control, 28-09-2026. **Estado:** Aceptada.

## ADR-017 · Estrategia de contenido en inglés
- **Decisión:** el agente redacta la versión `en-US` y Felipe la valida en cada iteración. Los testimonios se muestran traducidos con la indicación "traducido del español". Los PDFs (CV, certificado REUF y recursos) quedan en español con un aviso en `/en/` hasta que Felipe entregue versiones en inglés (BL-04).
- **Origen:** respuesta de Felipe en el punto de control, 28-09-2026. **Estado:** Aceptada.

## ADR-018 · Salida estática
- **Decisión:** Astro con salida 100 % estática, sin adaptador de renderizado en servidor. La única lógica de servidor es la función de contacto, que vive fuera de Astro según la plataforma que resuelva D-14.
- **Consecuencias:** estados dependientes de la fecha (eventos) se calculan en el cliente con estado base del build (AT-039).
- **Origen:** supuesto declarado en el punto de control, sin objeción. **Estado:** Aceptada.

## ADR-019 · Comportamiento de la raíz y x-default
- **Decisión:** `/` responde 301 hacia `/es/`. `x-default` apunta a la versión `/es/` de cada página. No se detecta el idioma del navegador.
- **Consecuencias:** comportamiento cacheable y predecible. Se implementa en E180-I03.
- **Origen:** supuesto declarado en el punto de control, sin objeción. **Estado:** Aceptada.

## ADR-020 · Slugs traducidos en inglés
- **Decisión:** las rutas en `/en/` usan slugs en inglés según el mapa de la auditoría (área L); por ejemplo `/en/education`, `/en/experience`, `/en/developer`, `/en/lecturer`, `/en/contact`. "Talento Digital" e "Instructor" se mantienen. El mapa se cierra en E30-I02 con validación de Felipe.
- **Consecuencias:** cambiar un slug después del cutover exige 301.
- **Origen:** supuesto declarado en el punto de control, sin objeción. **Estado:** Aceptada.

## ADR-021 · Ubicación de apariencia y CV en la barra
- **Decisión:** el botón "Apariencia" pasa del pie a la barra (hoy en `index.html:898`). "Descargar CV" se conserva en la barra como parte de sus opciones.
- **Origen:** supuesto declarado en el punto de control, sin objeción; deriva de ADR-008. **Estado:** Aceptada.

## ADR-022 · Foro compartido entre idiomas
- **Decisión:** Giscus usa el mismo término `foro-general` en `/es/foro` y `/en/forum`; solo cambia el idioma de su interfaz.
- **Consecuencias:** una sola comunidad y ninguna conversación huérfana.
- **Origen:** supuesto declarado en el punto de control, sin objeción. **Estado:** Aceptada.

## ADR-023 · Claves de almacenamiento local independientes del idioma
- **Decisión:** se conservan las claves actuales de `localStorage`: `theme`, `perfil-hero` y `rutas-progreso`, con el mismo formato de valor, y son compartidas por ambos idiomas.
- **Consecuencias:** los visitantes actuales conservan su tema, su perfil del hero y su progreso en las rutas de aprendizaje.
- **Origen:** hallazgo AT-028. **Estado:** Aceptada.

## ADR-024 · Sin CLAUDE.md ni GEMINI.md
- **Contexto:** Claude Code 2.1.277 lee `AGENTS.md` solo cuando no hay `CLAUDE.md` en el directorio de trabajo ni en los superiores. En Antigravity, `GEMINI.md` tiene precedencia sobre `AGENTS.md`.
- **Decisión:** no se crea `CLAUDE.md` ni `GEMINI.md` en ninguna ruta del proyecto. La carga de `AGENTS.md` se verifica en E10-I06 con la línea de arranque o preguntando al agente por sus instrucciones, no con `/memory` (AT-036).
- **Origen:** verificación web del 28-09-2026; deriva de ADR-011. **Estado:** Aceptada.

## ADR-025 · Idioma del código y de los comentarios
- **Contexto:** propuesta P-02. El sitio actual usa identificadores en español (por ejemplo `leerProgreso` y `rutasUI` en `static/js/rutas.js`), mientras que las API de Astro y del ecosistema están en inglés.
- **Decisión:**
  - Identificadores de código en **inglés**: variables, funciones, tipos, componentes, carpetas y archivos dentro de `src/` (salvo las excepciones).
  - Comentarios, JSDoc, documentación, bitácoras y mensajes de commit en **español de Chile**.
  - **Excepciones que no se traducen:**
    1. los slugs de ruta en español bajo `src/pages/es/` (ADR-020), por ejemplo `recursos.astro`;
    2. las claves de `localStorage` `theme`, `perfil-hero` y `rutas-progreso`, con su formato de valor (ADR-023);
    3. los nombres propios de dominio, por ejemplo `talento-digital` o `reuf`.
- **Consecuencias:**
  - Los nombres previstos en español en los archivos de iteración se ajustan al inglés (`Logotipo.astro` pasa a `Logo.astro` y `components/inicio` pasa a `components/home`).
  - Los textos visibles para el visitante no se ven afectados: siguen en `es-CL` y `en-US` según ADR-001.
- **Origen:** propuesta P-02, aprobada por Felipe el 24-10-2026. **Estado:** Aceptada.

## ADR-026 · Reglas de protección para los agentes de IA
- **Contexto:** propuesta P-04. `AGENTS.md` tenía cinco reglas marcadas como "derivadas", pendientes de aprobación. Tres ya tenían respaldo (ADR-003, la regla de dependencias y las reglas del registro de decisiones y de la auditoría); dos eran nuevas.
- **Decisión:** las cinco reglas pasan a ser vinculantes, con dos ajustes:
  1. **Historial y ramas:** el agente no reescribe el historial (`rebase`, `reset --hard`, `push --force` ni equivalentes) ni elimina ramas. **Ajuste:** puede eliminar una rama local temporal que él mismo creó en la sesión, solo después de consultar a Felipe y recibir su autorización. Nunca elimina ramas remotas.
  2. **Gestor de paquetes:** solo `pnpm` y `pnpm dlx`. Prohibidos npm, yarn, bun y `npx` (amplía ADR-003, que no mencionaba `npx`).
  3. **Dependencias:** no se agrega ninguna dependencia sin un ADR aceptado en `decisiones.md`.
  4. **Despliegue:** no se toca la configuración de despliegue sin consultar a Felipe. **Ajuste:** incluye Cloudflare (panel y API), Wrangler y sus archivos de configuración (`wrangler.toml`, `wrangler.json`, `wrangler.jsonc`), `_headers`, `_redirects`, `.dev.vars`, variables de entorno y secretos.
  5. **Registros:** no se borran entradas de la auditoría ni se revierten ADR; todo cambio se hace con una entrada nueva que sustituye a la anterior.
- **Consecuencias:**
  - En `AGENTS.md`, la subsección "Reglas derivadas" se reemplaza por "Reglas de protección (ADR-026)", sin la marca "derivada".
  - E10-I06 usa estas reglas como base para las denegaciones de `.claude/settings.json`, incluidas `npx` y la escritura en archivos de Wrangler y `.dev.vars`.
- **Origen:** propuesta P-04, aprobada por Felipe el 24-10-2026 con los ajustes a las reglas 1 y 4. **Estado:** Aceptada.

## ADR-027 · Node.js 24 durante la construcción; migración a Node 26 agendada
- **Contexto:** ADR-002 fijó Node.js 24 por ser la Active LTS al 28-09-2026. Al 27-10-2026, según endoflife.date y fuentes secundarias (no verificado aún en nodejs.org), Node 24 pasó a Maintenance LTS el 20-10-2026 y Node 26 pasa a Active LTS el 28-10-2026. Node 24 mantiene soporte de seguridad hasta el 30-04-2028.
- **Decisión:** la construcción del proyecto continúa con Node 24 (rama 24.x). La migración a Node 26 se agenda en BL-02, antes de E190-I01, previa verificación de compatibilidad con Astro 7, Tailwind CSS v4, PNPM y la plataforma de despliegue (P-01).
- **Consecuencias:**
  - `engines` y el archivo de versión de Node de E10-I02 usan 24.x.
  - La migración a Node 26 requerirá un ADR nuevo que sustituya a este.
  - ADR-002 queda parcialmente sustituida en lo referente a la versión de Node.js; la parte sobre Astro 7.x sigue vigente.
- **Origen:** consulta de E10-I02 (BL-02), decisión de Felipe el 27-10-2026. **Estado:** Aceptada.

## ADR-028 · Versiones fijadas y mecanismo de bloqueo de gestores
- **Contexto:** ADR-003 dejó el mecanismo exacto de bloqueo para E10-I02. Las versiones de ADR-002 y ADR-003 eran del 28-09-2026; el 27-10-2026 se volvieron a verificar en registry.npmjs.org y nodejs.org/dist: Astro 7.4.2 (exige Node >= 22.23.4 y usa Vite `^8.3.4`), PNPM 12.15.0, Node 24.22.1 (LTS "Krypton") y `create-astro` 5.3.1.
- **Decisión:**
  - `astro` queda fijado en la versión exacta `7.4.2` y es la única dependencia del proyecto (cubierta por ADR-002). Se usó la plantilla `minimal` sin integraciones, sin `.vscode/`, sin los favicons de ejemplo y sin el `AGENTS.md` ni el `README.md` de la plantilla.
  - `packageManager: "pnpm@12.15.0"`; `engines` con `node: "24.x"` y `pnpm: "12.x"` (ADR-027); `engineStrict: true` en `pnpm-workspace.yaml`.
  - El archivo de versión de Node es `.nvmrc` con el valor `24`, para aceptar cualquier 24.x.
  - **Bloqueo en dos capas, sin dependencias:**
    1. Corepack rechaza yarn por el campo `packageManager`.
    2. El script `preinstall` ejecuta `scripts/only-pnpm.mjs`, que revisa `npm_config_user_agent` y termina con código 1 y un mensaje en español si el gestor no es PNPM.
  - Se descarta `only-allow`, porque se ejecuta con `npx` (prohibido por ADR-026) y agrega una dependencia.
  - `strictDepBuilds: true` y `allowBuilds: {}`. La instalación no requiere ningún script de compilación: Vite 8 usa Rolldown en lugar de esbuild, y `sharp` 0.35.5 (dependencia opcional de Astro) no tiene script `install` y usa los binarios precompilados `@img/*`. `pnpm approve-builds` informa que no hay paquetes por aprobar.
  - Sin `.npmrc`: desde PNPM 11 la configuración vive en `pnpm-workspace.yaml`, y no hay autenticación ni registro que declarar.
- **Consecuencias:**
  - Cualquier dependencia futura con scripts de compilación hará fallar la instalación hasta que se revise y se agregue a `allowBuilds`.
  - Las subidas de versión de Astro dentro de 7.x se hacen cambiando la versión exacta.
- **Origen:** E10-I02, 27-10-2026. **Estado:** Aceptada.

## ADR-029 · Dependencias de Tailwind CSS v4 y verificación de compatibilidad
- **Contexto:** ADR-004 dejó la prueba de compatibilidad para E10-I03. Verificado el 27-10-2026 en registry.npmjs.org: `tailwindcss` y `@tailwindcss/vite` siguen en 4.3.3, y el plugin declara peer `vite ^5.2.0 || ^6 || ^7 || ^8`. `pnpm why vite` muestra una sola versión, `vite@8.3.5`, traída por `astro@7.4.2`.
- **Decisión:**
  - Se agregan como `devDependencies`, con versión exacta, `tailwindcss` 4.3.3 y `@tailwindcss/vite` 4.3.3 (`pnpm add -D -E`). Son las únicas dependencias nuevas.
  - El plugin se registra en `vite.plugins` de `astro.config.mjs`. No se usa `@astrojs/tailwind` ni `tailwind.config.js` (este se eliminó de la rama; el original sigue en `main`).
  - La hoja global `src/styles/global.css` usa `@import "tailwindcss" source(none);` y `@source "../../src";`: se desactiva la detección automática desde la raíz y el escaneo queda limitado a `src/`.
  - `allowBuilds` sigue vacío: `@tailwindcss/oxide` usa binarios precompilados y `pnpm approve-builds` no informa paquetes por aprobar.
  - **No se instala `@tailwindcss/forms`.** Los formularios del sitio nuevo (E140-I01) se estilizarán con utilidades y tokens de `@theme`. Si E140-I01 lo necesita, se propone con un ADR nuevo. `@tailwindcss/container-queries` tampoco se instala: las container queries son nativas en v4.
- **Verificación:** `pnpm build` sin advertencias de peer dependencies; la utilidad arbitraria `text-[13.37px]` de `src/pages/index.astro` aparece en el CSS de `dist/`, y `backdrop-blur-md` y `tracking-tight` (presentes solo en los HTML antiguos) no. Prueba de control: sin `source(none)`, esas clases antiguas sí aparecen.
- **Consecuencias:** las subidas de versión de Tailwind se hacen cambiando ambas versiones exactas a la vez. Los tokens llegan en E20-I02.
- **Origen:** E10-I03, 27-10-2026. **Estado:** Aceptada.

## ADR-030 · Dependencias de calidad de código: astro check, ESLint y Prettier
- **Contexto:** E10-I04 traía versiones del 28-09-2026. El 27-10-2026 se volvieron a verificar en registry.npmjs.org (`pnpm view`): `@astrojs/check` 0.9.12 (peer `typescript ^5 || ^6`), `eslint-plugin-astro` 3.2.1 (peer `eslint >=10`, Node `^22.22.3 || ^24.16.0`), `prettier-plugin-astro` 1.1.2 (peer `prettier ^3.5.3`, Node `>=22.12`), ESLint 10.13.0 (solo configuración plana), `typescript-eslint` 8.72.x (peer `typescript <6.1.0`). La última TypeScript es 7.0.2, que **no** es compatible con `@astrojs/check` ni con `typescript-eslint` (AT-044). PNPM 12 aplica `minimumReleaseAge` y rechazó `typescript-eslint` 8.72.1 (publicada el 26-10-2026) agregando excepciones automáticas a `pnpm-workspace.yaml`.
- **Decisión:**
  - Se agregan como `devDependencies` exactas (`pnpm add -D -E`), y son las únicas nuevas:
    1. `@astrojs/check` 0.9.12: script `check` (`astro check`).
    2. `typescript` 6.0.3: peer obligatorio de `@astrojs/check`; se fija en 6.x por AT-044.
    3. `eslint` 10.13.0: script `lint` con `eslint.config.js` (configuración plana, `defineConfig` y `globalIgnores` de `eslint/config`).
    4. `@eslint/js` 10.0.1: reglas recomendadas de JavaScript.
    5. `typescript-eslint` 8.72.0: analiza TypeScript en `.ts` y en el frontmatter de `.astro`; se usa 8.72.0 y no 8.72.1 para respetar `minimumReleaseAge` sin excepciones.
    6. `eslint-plugin-astro` 3.2.1: configuración `recommended`.
    7. `globals` 17.13.0: globales de Node para `scripts/` y archivos `*.config.*` (PNPM estricto no permite importar la copia transitiva).
    8. `prettier` 3.9.10 y `prettier-plugin-astro` 1.1.2: scripts `format` y `format:check`.
  - **No se instalan:** `eslint-plugin-jsx-a11y` (peer opcional; la accesibilidad se revisa en E170-I01), `prettier-plugin-tailwindcss` (ordenar clases requiere un ADR propio), `@typescript-eslint/parser` por separado (lo trae `typescript-eslint`).
  - Prettier: comillas simples, comas finales, ancho 100 y `endOfLine: "auto"` (Git en Windows con `autocrlf` deja CRLF en la copia de trabajo).
  - El sitio antiguo (`/*.html`, `static/`, `functions/`, `docs/`, `sitemap.xml`, `robots.txt`, `_redirects`, `linkinator.config.json`) queda excluido de ESLint y Prettier. También se excluyen de Prettier los Markdown (`*.md`, `_planificacion/`), que se redactan a mano, `pnpm-lock.yaml` y `.claude/`.
  - `pnpm-workspace.yaml` no cambia: `allowBuilds` sigue vacío y `pnpm approve-builds` no informa paquetes por aprobar; no hay excepciones a `minimumReleaseAge`.
- **Consecuencias:** TypeScript no sube a 7.x hasta que `@astrojs/check` y `typescript-eslint` lo admitan (ADR nuevo). Las subidas de versión respetan `minimumReleaseAge`.
- **Origen:** E10-I04, 27-10-2026. **Estado:** Aceptada.

## ADR-031 · Configuración de WebStorm fuera de `.idea/`
- **Contexto:** AT-022. `.gitignore` ignoraba `.idea/`, pero `.idea/.gitignore` estaba versionado. E10-I05 proponía versionar `.idea/runConfigurations/`.
- **Decisión:** no se versiona nada de `.idea/` (decisión de Felipe, 27-10-2026). `.idea/.gitignore` sale del índice (`git rm --cached`; el archivo local se conserva). Las configuraciones de ejecución compartidas (`pnpm dev`, `pnpm build` y `pnpm check`) se versionan en `.run/` de la raíz, la carpeta estándar de JetBrains para configuraciones guardadas como archivo de proyecto. Los ajustes del IDE se documentan en `_planificacion/00_producto/guia-webstorm.md`.
- **Consecuencias:** cada desarrollador configura WebStorm siguiendo la guía; `.run/` es la única configuración de IDE versionada.
- **Origen:** E10-I05, 27-10-2026; verificada por Felipe en WebStorm 2026.2.3 con el plugin de Astro 262.10968.63. **Estado:** Aceptada.

## ADR-032 · Fin de línea LF en el repositorio
- **Contexto:** sugerencia de E10-I04. El repositorio ya guarda LF, pero con `core.autocrlf=true` la copia de trabajo en Windows queda con CRLF, por lo que Prettier usaba `endOfLine: "auto"`.
- **Decisión:** `.gitattributes` con `* text=auto eol=lf` y binarios marcados (`png`, `jpg`, `webp`, `avif`, `gif`, `ico`, `pdf`, `woff`, `woff2`). Prettier pasa a `endOfLine: "lf"` (sustituye ese punto de ADR-030). Los archivos del sitio antiguo no se reescriben: su contenido en el repositorio ya es LF y su copia local se normaliza en el próximo checkout.
- **Consecuencias:** los archivos nuevos y editados quedan en LF en cualquier sistema operativo; WebStorm debe usar LF como separador de línea (ver la guía).
- **Origen:** E10-I05, aprobada por Felipe el 27-10-2026. **Estado:** Aceptada.

## ADR-033 · Permisos de Claude Code en `.claude/settings.json`
- **Contexto:** AT-021. El archivo antiguo permitía npm y dejaba `git commit` en `ask`, contra ADR-003 y ADR-012. AT-045 documenta los límites de las reglas.
- **Decisión:** `.claude/settings.json` versionado con tres niveles:
  - `allow`: scripts `pnpm dev|build|preview|check|lint|format|format:check|test` (también con `pnpm run`) y lecturas de git (`status`, `diff`, `log`, `show`, rama actual);
  - `ask`: instalar o quitar dependencias, `pnpm dlx`, `git add|checkout|switch|restore|stash|rm|mv|clean|reset|tag|cherry-pick|revert`, `rm` y edición de `package.json`, `pnpm-workspace.yaml`, `pnpm-lock.yaml` y `astro.config.mjs`;
  - `deny` (en Bash y PowerShell): `git commit|push|merge|pull|rebase|reset --hard`, borrado de ramas, reescritura de historial, `npm`, `npx`, `yarn`, `bun`, `bunx` y `wrangler`; edición de `.claude/`, `AGENTS.md`, `DESIGN.md`, `CLAUDE.md`, `GEMINI.md`, archivos de Wrangler, `.dev.vars`, `_headers`, `_redirects` y archivos del sitio antiguo; lectura de `.env` y `.dev.vars`.
  - `autoMemoryEnabled: false`. Los ajustes personales van en `.claude/settings.local.json`, ignorado por git.
- **Consecuencias:** el agente no puede editar sus propios permisos ni `AGENTS.md`; Felipe los cambia a mano. Se recomienda el modo de permisos predeterminado, porque en modo automático las acciones en `ask` pueden ejecutarse sin confirmación (AT-045).
- **Origen:** E10-I06, 27-10-2026; verificada por Felipe en Claude Code 2.1.311. **Estado:** Aceptada.

## ADR-034 · Configuración i18n nativa y tratamiento provisorio de `/`
- **Contexto:** E10-I07. API verificada el 28-10-2026 en los tipos de Astro 7.4.2 y en docs.astro.build/en/guides/internationalization. Con `prefixDefaultLocale: true`, la opción `redirectToDefaultLocale` exige una `src/pages/index.astro` (error `MissingIndexForInternationalization`).
- **Decisión:**
  - `i18n.locales` como objetos: `{ path: 'es', codes: ['es-CL', 'es'] }` y `{ path: 'en', codes: ['en-US', 'en'] }`; `defaultLocale: 'es'`; `routing.prefixDefaultLocale: true`.
  - Sin `i18n.fallback`: una página que falte en un idioma responde 404, nunca el contenido del otro idioma (ADR-001).
  - El atributo `lang` se toma de `Astro.currentLocale`, que entrega el primer código del idioma (`es-CL` o `en-US`).
  - Las páginas viven en `src/pages/es/` y `src/pages/en/`; no hay páginas en la raíz de `src/pages/`.
  - `/` se trata con `redirects: { '/': '/es/' }`: en salida estática genera `dist/index.html` con meta refresh, `noindex` y canónica a `/es/`. Es **provisorio**: la 301 de producción se implementa en E180-I03 (ADR-019).
  - No se usa middleware ni adaptador: todo se resuelve en el build (ADR-018).
- **Consecuencias:** E30-I01 y E30-I02 parten de `Astro.currentLocale` y de las funciones de `astro:i18n`. E180-I03 debe reemplazar o complementar la redirección de `/` con una 301 de la plataforma (AT-046).
- **Origen:** E10-I07, 28-10-2026. **Estado:** Aceptada.

## ADR-035 · Política de privacidad y consentimiento en el formulario (Ley 21.719)
- **Contexto:** AT-047. La Ley 21.719 de protección de datos personales entra en vigor en Chile el 1 de diciembre de 2026. El sitio actual no tiene política de privacidad y su formulario de contacto no pide consentimiento.
- **Decisión:**
  - Se crea una página de política de privacidad en una épica nueva, **E155 · Política de privacidad**. **Amplía ADR-007** (una épica por página), que pasa a cubrir 14 páginas; ADR-007 no se edita.
  - Slugs: `/es/privacidad` y `/en/privacy` (coherente con ADR-020).
  - El enlace a la política va en el **pie de todas las páginas**. No va en la navbar, que se mantiene sin cambios.
  - El formulario de contacto incorpora un **checkbox obligatorio** de aceptación de la política, con un enlace a ella.
  - El botón de envío **permanece siempre activo**. Si se intenta enviar sin marcar el checkbox, se muestra un error accesible asociado al checkbox, porque un botón deshabilitado no recibe foco ni explica el motivo.
  - La función de envío valida en el servidor que el consentimiento venga marcado y registra como evidencia la fecha y hora y la versión de la política aceptada (trazabilidad del consentimiento). No se usa base de datos ni dependencia nueva: la evidencia viaja en el correo que recibe Felipe.
  - La política cubre, en forma breve, todos los tratamientos del sitio: formulario de contacto, Turnstile, Calendly, Giscus (GitHub), el progreso guardado en el navegador (E130, ADR-023) y la preferencia de tema.
  - El texto de la política lo valida un especialista externo antes del cutover. Ninguna iteración lo presenta como asesoría legal.
- **Consecuencias:** se agregan E155 y E155-I01 (14 páginas, 28 con ambos idiomas). Se ajustan E30-I02 (mapa de rutas), E140 (checkbox, función de envío y constante única de versión de la política en E140-I02), E155-I01 (página y enlace en el pie de todas las páginas), E170 (totales y CSP), E180-I02 (sitemap: la política es indexable salvo que se decida `noindex`) y E190-I01 (precondiciones). Se mantiene el orden numérico: E140 no depende de E155 y E155 depende de E140-I02. La validación del especialista queda como pendiente de Felipe antes de E190 (BL-08). Si se agrega un servicio de terceros nuevo, la política se actualiza y cambia de versión.
- **Origen:** aprobada por Felipe el 28-10-2026. **Estado:** Aceptada.

## ADR-036 · Sistema común con composición propia por página
- **Contexto:** el sitio actual repite la misma estructura visual en todas las páginas; en Educación, las certificaciones se muestran en una línea de tiempo con igual protagonismo.
- **Decisión:**
  - E20 define un **sistema común**: paletas clara y oscura (se mantienen las actuales), tipografía, espaciados, movimiento y primitivas.
  - Cada página tiene una **composición propia** que arma esas piezas con un patrón distinto (zigzag, mosaico, línea de tiempo, etc.). No todas las páginas se ven iguales.
  - Todo patrón de composición se documenta en `DESIGN.md`, que sigue siendo la única fuente de verdad del diseño (ADR-010).
  - E20-I01 define la regla general y los patrones de **Inicio** y **Educación**. Los patrones del resto de las páginas se definen al inicio de la primera iteración de cada épica de página, con validación de Felipe, y se agregan a `DESIGN.md`.
  - **Educación:** las certificaciones se agrupan por categoría en **franjas de ancho completo**, llamativas, con el título de la categoría y las insignias en tamaño pequeño. Las franjas alternan la orientación (zigzag: título a la izquierda e insignias a la derecha, luego al revés). En móvil se apilan en una sola columna.
  - Se agrega un campo de categoría a los datos de certificaciones. No se elimina contenido: solo se reorganiza.
  - Clasificación **propuesta, por validar por Felipe**: Inteligencia artificial (AWS AI Practitioner, Oracle AI Associate, Oracle AI Professional); Cloud (AWS Cloud Practitioner, AWS Developer Associate, Oracle OCI Associate); Desarrollo y datos (Python Institute PCEP, Oracle Developer Professional, Oracle Data Science Professional).
- **Consecuencias:** `DESIGN.md` incorpora la sección "Composición por página" en E20-I01 (el agente no edita `DESIGN.md` fuera de esa iteración, ADR-033). E20-I05 agrega la primitiva "franja temática". La primera iteración de cada épica de página incluye definir y validar su patrón; E40-I01 y E50-I01 aplican el definido en E20-I01. La clasificación de certificaciones queda por validar (BL-07) y bloquea esa parte de E50-I02 hasta que Felipe la confirme.
- **Origen:** aprobada por Felipe el 28-10-2026. **Estado:** Aceptada.

## ADR-037 · D-14: Cloudflare Workers con assets estáticos
- **Contexto:** propuesta P-01. Verificado el 28-10-2026 en developers.cloudflare.com: Workers Builds permite elegir la rama de producción y activar o no las previews de otras ramas; `not_found_handling: "404-page"` sirve el `404.html` más cercano con estado 404; la carpeta `functions/` de Pages se compila o se reescribe; un Custom Domain exige borrar antes el CNAME existente y no cubre `www` por sí solo; el build image usa Node 24.22.1 por defecto y respeta `packageManager`. Detalle en `99_bitacora/2026-10-28_E10-I09.md`.
- **Decisión:**
  - Worker nuevo **`felipecuevas-dev`** con assets estáticos (`./dist`), conectado al repositorio por Workers Builds.
  - **Rama de producción del Worker: `migracion-astro`** hasta el cutover. Sin rutas ni dominio: solo responde en workers.dev. **Preview Builds desactivado.**
  - Build `pnpm build`; deploy `pnpm exec wrangler deploy` (sin `npx`, ADR-026).
  - `wrangler.jsonc` en la raíz: `name`, `compatibility_date`, `assets.directory` y `assets.not_found_handling: "404-page"`; sin `main`.
  - El proyecto Pages `felipe-cuevas-cv` sigue sirviendo producción desde `main` hasta E190-I02; sus previews pasan a "None".
  - Plan posterior: la función de contacto se reescribe como Worker en E140-I02 (con secretos cargados de nuevo); en E190-I02 la rama de producción pasa a `main`, se borra el CNAME del apex, se agrega el Custom Domain y `www` se resuelve con registro de relleno con proxy y redirección 301. Email Routing no se toca. Reversa: quitar el Custom Domain y devolver el dominio al proyecto Pages.
- **Consecuencias:** resuelve AT-042. AT-029 queda para E140-I02. Hasta E160-I01 no hay `404.html` en `dist/` y el Worker responde un 404 genérico. La URL de workers.dev es pública (AT-048).
- **Complemento (28-10-2026, antes del primer commit del ADR):** Felipe agregó a mano en `wrangler.jsonc` `"workers_dev": true` (la URL de workers.dev queda activa de forma explícita) y `"preview_urls": false` (sin URL de preview por versión). URL desplegada: https://felipecuevas-dev.felipe-cuevas.workers.dev (Node 24.22.1, pnpm 12.15.0, build sin errores).
- **Origen:** P-01, decisión de Felipe el 28-10-2026 (E10-I09). **Estado:** Aceptada.

## ADR-038 · Wrangler como devDependency exacta
- **Contexto:** Workers Builds usa el Wrangler de `package.json`; sin él, el deploy requeriría `npx` (ADR-026). Al 28-10-2026 la última versión es 4.154.0 (publicada el 27-10-2026, a menos de un día), que no cumple `minimumReleaseAge`.
- **Decisión:**
  - `wrangler` **4.153.0** exacta (`pnpm add -D -E`), publicada el 26-10-2026; cumple el mínimo de 4.135.0 y `minimumReleaseAge` sin excepciones.
  - Scripts de instalación: `esbuild` 0.28.2 y `workerd` 1.20261023.1 traen un `postinstall` que solo valida el binario o lo descarga si falta la dependencia opcional de la plataforma. Ambos binarios llegan como dependencias opcionales y se comprobó que funcionan sin el script. Se declaran **denegados** en `allowBuilds` (`esbuild: false`, `workerd: false`); `strictDepBuilds` sigue activo y `pnpm approve-builds` no informa pendientes.
  - El agente no ejecuta `wrangler` (deny en `.claude/settings.json`); solo lo usa Workers Builds.
- **Consecuencias:** si un build en Cloudflare falla por un binario no validado, se reevalúa aprobar el script con un ADR nuevo. Las subidas de versión respetan `minimumReleaseAge`.
- **Origen:** E10-I09, aprobada por Felipe el 28-10-2026. **Estado:** Aceptada.

## ADR-039 · Dirección visual: prototipos aprobados como referencia de DESIGN.md v1
- **Contexto:** E20-I01 preveía proponer dos o tres direcciones visuales. Felipe entregó el 29-10-2026 dos prototipos HTML del index (modo claro y modo oscuro) con su nueva identidad, que respetan la paleta original. Los prototipos incluyen secciones que el index no tiene (Trayectoria, Especialización y Contacto), un logotipo distinto del vigente, opciones de menú distintas de ADR-008, un hero que no cumple la lista de conservación de E40-I01 ni la matriz de ADR-016, contenido ficticio y dependencias externas (Google Fonts, Tailwind por CDN v3 y una foto de Unsplash).
- **Decisión:**
  - Los prototipos son la **referencia visual** de `DESIGN.md` v1. Se guardan en `_planificacion/20_epica-sistema-diseno/prototipos/` y no se publican ni se compilan.
  - `DESIGN.md` v1 los plasma y **prevalece sobre ellos** si difieren (ADR-010).
  - No son referencia de: el contenido (se toma de `main`), el logotipo (ADR-008 sigue vigente sin cambios), las opciones de la navbar (ADR-008), las secciones Trayectoria, Especialización y Contacto (patrones reservados que solo se reutilizan con aprobación de Felipe por página) ni sus dependencias externas.
  - El hero conserva el lenguaje visual del prototipo y se recompone para incluir todos los elementos de E40-I01 y cumplir ADR-016, sin eliminar ninguno (ADR-009).
  - `DESIGN.md` v1 lo redacta el asesor del proyecto y Felipe lo copia a la raíz. El agente no edita `DESIGN.md` (ADR-033 sin cambios); en E20-I01 lo verifica y cierra la documentación.
  - Educación: las franjas temáticas de ADR-036 reutilizan el tratamiento de la banda de cifras del prototipo.
- **Consecuencias:** se sustituye la tarea de E20-I01 "proponer dos o tres direcciones visuales". E20-I02 a E20-I05 se ajustan a `DESIGN.md` v1. AT-050 a AT-053 registran los problemas de los prototipos.
- **Origen:** decisión de Felipe el 29-10-2026. **Estado:** Aceptada.

## ADR-040 · Tonos de apoyo de la paleta
- **Contexto:** ADR-036 mantiene las paletas actuales. Los prototipos usan la escala `orient`, `primary`, `vibrant` y `accent-gold` originales, más `stone` `#F5F9FC` y `surface` `#001A26`, que no existen en `main:tailwind.config.js`, y dos tonos casi iguales a la escala original: `#00222F` (`orient-900` es `#00212F`) y `#00384F` (`orient-800` es `#003B51`).
- **Decisión:**
  - Se usan los valores originales `orient-900` y `orient-800` en lugar de `#00222F` y `#00384F`.
  - Se agregan dos tonos de apoyo: `stone` `#F5F9FC` (fondo alterno en claro) y `orient-925` `#001A26` (fondo alterno en oscuro; `surface` en el prototipo).
  - Se mantiene `gold-deep` `#7A5C00` (`accent-gold-deep` original) para el trazo de las estrellas en claro.
  - Reglas de contraste: texto con opacidad mínima del 60 %; foco `primary` en claro y `vibrant` en oscuro; `vibrant` y `gold` nunca son texto sobre fondo claro; avatares de iniciales sin `orient-400` de fondo.
- **Consecuencias:** amplía ADR-036 en lo referente a la paleta; ADR-036 no se edita. Los tokens y la tabla de contrastes están en `DESIGN.md` 4. Resuelve AT-051 al verificarse en E20-I01.
- **Origen:** decisión de Felipe el 29-10-2026. **Estado:** Aceptada.

## ADR-041 · Familias tipográficas
- **Contexto:** el sitio actual usa solo Lexend desde Google Fonts (AT-017). Los prototipos usan Cinzel para títulos y Josefin Sans para texto, también desde Google Fonts. `DESIGN.md` 3.2 exige Lexend 700 para el logotipo.
- **Decisión:**
  - **Cinzel** (OFL 1.1) en titulares y cifras, pesos 400, 500 y 600.
  - **Josefin Sans** (OFL 1.1) en texto, pesos 300, 400 y 600, y cursiva 300 y 400. Los párrafos van en 300, como en el prototipo.
  - **Lexend** 700 **solo** en el logotipo.
  - Las tres se autoalojan; ninguna se carga desde Google Fonts. El mecanismo de carga se decide en E20-I03 con su propio ADR.
- **Consecuencias:** el sitio carga tres familias; E20-I03 limita pesos y subconjuntos y mide el efecto en LCP frente a ADR-015. La legibilidad de Josefin Sans 300 en tamaños pequeños se revisa en E170-I01.
- **Origen:** decisión de Felipe el 29-10-2026. **Estado:** Aceptada. Sustituida en parte por ADR-049: Lexend se retira.

## ADR-042 · Tema oscuro por clase y semánticos como variables
- **Contexto:** E20-I02. `DESIGN.md` 9 pide la variante oscura por clase o atributo en `<html>` y semánticos que cambien de valor según el tema. El sitio actual usa la clase `dark` en `<html>` y guarda `theme` con los valores `dark` o `light` (`main:index.html:57-62`, `main:static/js/servicios/tema.js:56`).
- **Decisión:**
  - Variante `dark` por **clase** `.dark` en `<html>` (`@custom-variant dark (&:where(.dark, .dark *))`), con la misma clave y los mismos valores de `theme` (ADR-023). El script anti-parpadeo queda en E30-I01.
  - Los semánticos se declaran en `@theme` con su valor claro y el bloque `.dark` los redefine; los componentes no usan `dark:` para el color.
  - `--color-*: initial` anula la paleta de Tailwind: solo existen los tokens de `DESIGN.md` 4.1, más `black` (solo en sombras oscuras), `transparent` y `current`.
  - Las transparencias usan `color-mix(in srgb, …)`. `border-strong` usa 25 %, el extremo alto del rango 20–25 % de 4.2.
  - Contenedor `--container-page` (1.280 px, `max-w-page`); quiebre `--breakpoint-cards` (1.100 px).
  - Texturas de 4.5 como utilidades `texture-dots`, `texture-halo`, `texture-band` (en oscuro fija `kicker` dorado), `texture-frame` y `texture-portrait`. La máscara del campo de puntos se desvanece del 30 % al 75 % (4.5 no fija el alcance).
  - Muestra interna en `/es/muestra-diseno/` y `/en/design-sample/` con `noindex, nofollow`; E180-I02 la excluye del sitemap.
- **Consecuencias:** E30-I01 solo agrega o quita la clase `dark`. Todo color nuevo exige un token en `DESIGN.md`.
- **Origen:** E20-I02, 29-10-2026. **Estado:** Aceptada (validada el 29-10-2026). Sustituida en parte por ADR-091: la muestra interna se retiró en E190-I03 (15-11-2026, ADR-102).

## ADR-043 · Fuentes con la API de fuentes de Astro (proveedor local) e íconos SVG propios
- **Contexto:** E20-I03, ADR-041. Verificado el 29-10-2026 en https://docs.astro.build/en/guides/fonts/, https://docs.astro.build/en/reference/configuration-reference/ y https://docs.astro.build/en/reference/font-provider-reference/: la API de fuentes es estable desde astro@6.0.0 (opción `fonts` de primer nivel), tiene proveedor local `fontProviders.local()`, el componente `<Font />` de `astro:assets` con `preload` filtrable, genera respaldos métricos a partir del último respaldo genérico y copia los archivos a `_astro/fonts`. AT-016: el sitio actual carga Material Symbols completo para unos 57 íconos.
- **Decisión:**
  - **Fuentes:** API de fuentes de Astro con `fontProviders.local()`, sin dependencias nuevas. Archivos WOFF2 **variables**, subconjunto latino (U+0000–00FF y signos comunes; cubre á é í ó ú ü ñ ¿ ¡), descargados una sola vez del repositorio de Google Fonts y versionados en `src/assets/fonts/` con su `OFL-*.txt`. Ni el build ni el sitio hacen solicitudes externas.
    - Cinzel: un archivo variable acotado a `400 600` (cubre 400, 500 y 600), 25,3 KB.
    - Josefin Sans: normal `300 600` (27,9 KB) y cursiva `300 400` (30,4 KB).
    - Lexend: 700 (14,5 KB), solo para el logotipo.
    - Total: 98 KB.
  - **Respaldos:** Georgia → `serif` (Cinzel), `system-ui` → `sans-serif` (Josefin) y `sans-serif` (Lexend), con `optimizedFallbacks` activo (Astro genera `size-adjust` y los ajustes de ascendente y descendente contra CLS). `font-display: swap`.
  - **Precarga:** solo Josefin normal (texto) y Cinzel (h1). Lexend y la cursiva no se precargan; E30-I03 reevalúa Lexend si el logotipo produce CLS o un FOUT visible.
  - Tokens `--font-display`, `--font-sans` y `--font-logo` apuntan a las variables que genera Astro. `<Font />` va en el `<head>`; E30-I01 lo traslada al `BaseLayout`.
  - **Íconos:** componente `src/components/ui/Icon.astro`, decorativo por defecto (`aria-hidden`, `focusable="false"`) y con `label` opcional (`role="img"`). Datos en `src/components/ui/icons.ts`: íconos de línea **propios** en retícula de 24 px y trazo de 1,6 px (DESIGN.md 7.14), y los 5 SVG de marca del sitio actual (LinkedIn, GitHub, REUF, correo y Discord, tomados de `main:index.html`), con `currentColor`.
  - **Inventario:** el conjunto base cubre los íconos de sistema de `DESIGN.md` 7 (menu, close, chevron-down, flechas, download, external-link, sun, moon, check, info, alert, star y mail). Los íconos propios de cada página del inventario de Material Symbols (`school`, `verified`, `workspace_premium`, `history_edu`, `groups`, `event_*`, `forum`, `terminal`, etc.) se dibujan en la épica de esa página y se agregan a `icons.ts`. Ninguna página carga Material Symbols.
- **Consecuencias:** resuelve AT-016 y AT-017. Cada épica de página suma sus íconos al mismo módulo. Una actualización de las fuentes exige descargar de nuevo y actualizar este ADR.
  - Nota (ADR-044): el SVG de marca de Discord se retiró de `icons.ts`; las redes de marca son 4 (LinkedIn, GitHub, REUF y correo). 
- **Origen:** E20-I03 y E20-I04, 29-10-2026. **Estado:** Aceptada (validada el 29-10-2026).

## ADR-044 · Discord sale de las redes del sitio
- **Contexto:** `DESIGN.md` v1 (ADR-039) y el sitio actual listan 5 redes: LinkedIn, GitHub, REUF, correo y Discord. Felipe Cuevas decide dejar de publicar el vínculo a Discord.
- **Decisión:**
  - Las redes del sitio son 4: LinkedIn, GitHub, REUF y correo.
  - Se retiran el enlace, el ícono y toda mención en texto de un servidor o canal de Discord, en el sitio nuevo y en la planificación.
  - Se retira el SVG de Discord de `Icon.astro` y de la página de muestra.
- **Consecuencias:** modifica `DESIGN.md` 7 (tabla), 7.4 (riel) y 7.9 (pie), que Felipe edita a mano (ADR-033). Ajusta E30-I06, E40-I01 y la visión de producto. La comunidad conserva eventos, foro (GitHub Discussions) y recursos. No se edita ADR-039.
- **Origen:** decisión de Felipe el 29-10-2026. **Estado:** Aceptada.

## ADR-045 · Movimiento sin AOS: aparición con IntersectionObserver y CSS
- **Contexto:** E20-I04. AT-018 (AOS sin mantenimiento) y AT-040 (guardián en línea de 1.500 ms que revela todo si AOS no arranca). `DESIGN.md` 8: sin animaciones de entrada en Inicio, contenido visible sin JavaScript, sin CLS, respeto de `prefers-reduced-motion` y tokens de duración y curva.
- **Decisión:**
  - **Utilidad de aparición:** módulo `src/scripts/reveal.ts` (`initReveal()`) con `IntersectionObserver` y atributo `data-reveal`. Sin dependencias.
  - **Visible por defecto:** el CSS solo oculta `[data-reveal]` cuando `<html>` tiene la clase `reveal-ready`, que pone el propio script. Sin JavaScript, sin `IntersectionObserver` o si el script falla, nada queda oculto, así que no hace falta guardián.
  - **Sin parpadeo:** lo que ya está en pantalla al iniciar se marca visible antes de activar el modo.
  - **Movimiento:** opacidad y 4 px con `translate` (dentro del rango de 2 a 4 px de `DESIGN.md` 8), duración `--duration-slow` y curva `--ease-out-soft`. `translate` no desplaza el layout, así que no suma CLS.
  - **Movimiento reducido:** el script no se activa, y una regla global anula transiciones, animaciones y desplazamiento suave. El desplazamiento suave entre anclas solo se aplica con `no-preference`.
  - **Inicio:** no importa el módulo ni usa `data-reveal` (`DESIGN.md` 8). Las páginas que lo necesiten lo importan en su épica.
  - **Tokens:** `@theme static`, para que se emitan todas las variables aunque ninguna clase las use (la muestra y los estilos en línea las leen; ver AT-055).
- **Consecuencias:** resuelve AT-018 y la parte de movimiento de AT-040. El script de tema único del `<head>` sigue en E30-I01. No se vuelve a usar AOS.
  - Punto de prueba: confirmar en la primera página que use `data-reveal` que, al imprimir, ningún bloque queda oculto.
- **Origen:** E20-I03 y E20-I04, 29-10-2026. **Estado:** Aceptada (validada el 29-10-2026).

## ADR-046 · Primitivas de componentes y variables de componente por tema
- **Contexto:** E20-I05. `DESIGN.md` 7.3, 7.6 y 7.7 fijan valores distintos por tema que no equivalen a un semántico de 4.2: fondo de hover del botón de ícono, colores de la flecha, contorno de la tarjeta en oscuro, colores de la etiqueta y trazo de la estrella. La sección 9 prohíbe `dark:` para el color.
- **Decisión:**
  - **Primitivas** en `src/components/ui/`, sin JavaScript de cliente:
    - `Container`, `GoldRule`, `Tag`, `SectionHeader` (`left`, `center` y `band`, con `level` para no saltar niveles), `Button` (`primary`, `secondary` y `gold`; enlace o `<button>`; `size="bar"` de 44 px), `IconButton` (`icon` 44 × 44 y `arrow` 54 × 54, con `label` obligatorio), `Card`, `TestimonialCard`, `Band`, `ThemeStripe` y `ExternalLink`;
    - estilos con `<style>` acotado al componente y solo variables de tokens.
  - **Variables de componente:**
    - Se declaran en `global.css` (`:root` y `.dark`) con valores tomados de la paleta y de `DESIGN.md` 7: `--button-primary-*`, `--button-icon-hover-bg`, `--button-arrow-hover-*`, `--card-outline*`, `--chip-*` y `--star-stroke`. No son tokens nuevos de diseño: traducen a CSS los valores por tema que `DESIGN.md` ya fija.
    - **Convención de nombre:** `--<componente>-<propiedad>[-<estado>]`, en inglés (ADR-025).
    - **Regla de origen:** solo se declara una variable de componente cuando `DESIGN.md` 7 fija un valor por tema que no equivale a un semántico de 4.2, y el comentario de la variable cita la sección de `DESIGN.md` de la que sale. Si el valor sí equivale a un semántico, se usa el semántico.
    - **Alcance:** una variable de componente no se reutiliza en otro componente. Un color nuevo, con o sin variable, exige primero su entrada en `DESIGN.md`.
  - **Equivalencias con semánticos:**
    - el primario usa `text` y `bg` invertidos (claro `orient-950`/blanco, oscuro `orient-50`/`orient-950`) y `accent` al pasar;
    - el texto del secundario al pasar usa `heading`.
  - **Foco global:** `:focus-visible` con 2 px `focus` y 2 px de separación (7.3).
  - **Franja temática:** `reverse` reordena las zonas con la grilla desde 1.024 px; el HTML siempre va título → contenido. Proporción 5/12 y 7/12, y fondo `band` (retícula) o `bg`.
  - **Testimonio:** en `en-US` agrega "Translated from Spanish" (ADR-017); la nota de 5 estrellas va en texto para lectores de pantalla.
  - **Enlace externo:** se usa sobre `bg` o `surface`. Sobre `band` lleva `text` y no `accent`, porque es texto pequeño (4.3).
  - **Impresión:** `[data-reveal]` siempre visible en `@media print` (punto de prueba de ADR-045).
- **Consecuencias:** resuelve AT-052. Amplía ADR-042 sin modificarlo: los semánticos siguen siendo la vía principal y las variables de componente son la excepción acotada. Riel social, selector de idioma, botón de apariencia, navbar, pie, formularios, aviso y carrusel se construyen en E30, E40 y E140 sobre estas primitivas, con la misma regla de origen. `DESIGN.md` 9 lo reconoce en una oración.
- **Origen:** E20-I05, 29-10-2026. **Estado:** Aceptada (validada el 29-10-2026).

## ADR-047 · Dominio del sitio y barra final en todas las rutas
- **Contexto:** E30-I01. `canonical`, `hreflang` y `og:url` necesitan URL absolutas, y cada página debe tener una sola forma de URL. Astro genera `dist/<ruta>/index.html` (formato `directory`).
- **Decisión:**
  - `site: 'https://felipecuevas.dev'` en `astro.config.mjs`: base de toda URL absoluta (`Astro.site`).
  - `trailingSlash: 'always'`: toda ruta termina en barra (`/es/`, `/en/design-sample/`), coherente con el formato `directory` y con lo que sirven los assets estáticos de Cloudflare.
  - `canonical`, `hreflang` (es-CL, en-US, x-default → versión `/es/`, ADR-019) y `og:url` se escriben siempre con barra final.
- **Consecuencias:** los enlaces internos se escriben con barra final; en desarrollo, una ruta sin barra da 404. El mapa de rutas de E30-I02 y las 301 de E180-I01 usan la misma forma.
- **Origen:** E30-I01, 29-10-2026. **Estado:** Aceptada (validada el 29-10-2026).
- **Sustituida en parte por ADR-155** (28-12-2026): el conjunto de `hreflang` por página (se suman `es` y `en`).

## ADR-048 · Diccionario de interfaz, mapa de rutas y colecciones bilingües
- **Contexto:** E30-I02. ADR-001 exige paridad es-CL / en-US; ADR-020 deja el cierre del mapa de slugs para esta iteración; AT-026 pide un modelo de contenido con validación de paridad.
- **Decisión:**
  - **Idiomas** en `src/i18n/lang.ts`: claves `es` y `en`, códigos `es-CL` / `en-US` y `es_CL` / `en_US`.
  - **Diccionario** en `src/i18n/ui.ts`: textos del armazón (skip link, navegación de `DESIGN.md` 2.1, apariencia, idioma, pie y volver arriba). El tipo de `en` se deriva de `es`: si falta o sobra una clave, `pnpm check` falla. Se lee con `useTranslations(lang)`.
  - **Mapa de rutas** en `src/i18n/routes.ts`, validado por Felipe: las 12 páginas navegables del área L de la auditoría más `/es/privacidad/` ↔ `/en/privacy/` (ADR-035), todas con barra final (ADR-047) y sin `.html` (AT-005). `getRoute`, `routePaths`, `routeKeyFromPath` y `getEquivalentPath`. Al construir se valida prefijo de idioma, barra final, ausencia de `.html` y unicidad; un error rompe `pnpm build`. Las páginas internas (muestra de tokens) van en `internalRoutes`, fuera de la navegación.
  - **404:** no entra al mapa porque no es una URL navegable; `getEquivalentPath` de una ruta desconocida devuelve la portada del otro idioma. La 404 por idioma se resuelve en E160-I01.
  - **Colecciones** en `src/content.config.ts` (API de colecciones de Astro, sin dependencias nuevas): todo texto visible se declara con `localized()`, un objeto `{ es, en }` estricto con ambos idiomas obligatorios y no vacíos. Una entrada incompleta hace fallar `pnpm build`. Primera colección: `pages` (título y descripción de SEO por clave de ruta), con la portada.
  - `BaseLayout` recibe `route` (clave del mapa) en lugar de rutas escritas a mano.
- **Consecuencias:** cada épica de página agrega su colección con `localized()` y su entrada en `pages`. Los textos `en-US` del diccionario los redacta el agente y Felipe los valida (ADR-017). Cambiar un slug del mapa después del cutover exige 301 (ADR-020).
- **Origen:** E30-I02, 29-10-2026. **Estado:** Aceptada (validada el 29-10-2026), incluidos la exclusión de la 404 del mapa y los textos `en-US` del diccionario.

## ADR-049 · Logotipo en dos renglones y enlace a la portada
- **Contexto:** E30-I03. Felipe rediseñó la composición del logotipo en `DESIGN.md` 3: el nombre pasa a ser fijo y las frases rotan debajo. ADR-008 exigía un logotipo idéntico al actual, y la propuesta P-03 (logotipo como enlace) estaba pendiente.
- **Decisión:**
  - **Sustituye en parte a ADR-008** en lo que toca al logotipo. Se conservan el ícono (`main:static/img/favicon.svg` como máscara de 32 × 32), sus colores (`orient-600` / `orient-400`, 300 ms), la separación de 12 px y el ritmo del efecto (1.400 / 84 + 0–34 / 42 / 3.600 / 500 ms).
  - Cambian la composición y la tipografía:
    - renglón 1, "Felipe Cuevas" fijo en Cinzel;
    - renglón 2, frases con máquina de escribir en Josefin Sans, oculto bajo 640 px.
    - Las frases son "Instructor Dev", "Dev Full Stack" e "Instructor IA" en `es-CL`; en `en-US` las propone el agente y las valida Felipe.
  - **Acepta P-03:** el logotipo es un enlace a la portada del idioma activo (`getRoute('home', lang)`), con nombre accesible "Felipe Cuevas, inicio" / "Felipe Cuevas, home".
  - El nombre usa el semántico `heading`, que da los valores que fija `DESIGN.md` 3.2 (`#00131D` / `#FFFFFF`; ver AT-057).
  - **Lexend se retira:** sin uso tras el cambio, sale de `astro.config.mjs`, de `src/assets/fonts/` (archivo y licencia), del `<Font />` de `BaseLayout` y de `--font-logo`. Sustituye en parte a ADR-041 (Lexend solo en el logotipo) y a ADR-043 (tres familias). El sitio carga dos familias. `DESIGN.md` 5.1 y 9 aún la nombran (AT-058).
  - **Motor reutilizable** `src/scripts/typewriter.ts`, sin dependencias, para el logotipo y el hero (E40-I01):
    - cada frase se copia invisible en la misma celda, para reservar el ancho de la más ancha;
    - el cursor se dibuja como fondo del texto, lo que deja CLS 0;
    - pausa con la pestaña oculta o fuera de pantalla;
    - con movimiento reducido o sin JavaScript queda la primera frase fija.
- **Consecuencias:**
  - Resuelve AT-009. AT-003 avanza: un único componente en el layout; la 404 lo recibe en E160-I01.
  - Cualquier cambio del ícono, sus colores o el ritmo exige un ADR que sustituya a este (`DESIGN.md` 3.5).
  - ADR-008 sigue vigente para la barra de navegación.
- **Origen:** E30-I03, 29-10-2026; composición decidida por Felipe en `DESIGN.md` 3. **Estado:** Aceptada (validada el 29-10-2026), incluidas las frases `en-US`.

## ADR-050 · El CV vive en `public/static/` con la misma URL
- **Contexto:** AT-059. "Descargar CV" enlaza a `/static/CV_Felipe_Cuevas_2026.pdf` (URL de producción), pero Astro no copiaba el archivo al build y las previews daban 404.
- **Decisión:** el PDF se copia sin cambios a `public/static/CV_Felipe_Cuevas_2026.pdf`. Astro publica `public/` tal cual en la raíz de `dist/`, así que la URL no cambia y no hace falta 301. El original en `static/` no se toca (sitio antiguo, referencia de solo lectura hasta E190-I03). El CV sigue solo en español (ADR-017).
- **Consecuencias:** `public/static/` solo contiene lo que el sitio nuevo sirve con su URL de siempre; cada épica de página agrega allí lo que necesite (por ejemplo, los PDFs de recursos en E130-I02). Hasta E190-I03 el archivo existe duplicado en `static/` y en `public/static/`.
- **Origen:** E30-I05, 29-10-2026. **Estado:** Aceptada (decidida por Felipe el 29-10-2026).

## ADR-051 · Menú móvil: tema e idioma pasan al panel bajo 420 px
- **Contexto:** E30-I05. `DESIGN.md` 7.2 oculta bajo 1.280 px solo el menú y "Descargar CV", y deja en la barra el botón de apariencia y el selector de idioma. El logotipo (vinculante, `DESIGN.md` 3) ocupa unos 156 px, el selector de idioma 91 px y cada botón 44 px: con el botón de menú, la barra necesita unos 400 px y a 360 y 390 px desborda.
- **Decisión:**
  - Desde 420 px, tema e idioma van en la barra, junto al botón de menú (como en `DESIGN.md` 7.2).
  - Bajo 420 px van al final del panel del menú, después de "Descargar CV", separados por una línea `border`.
  - Es el mismo componente en dos lugares, y solo uno se muestra a la vez (el otro queda con `display: none`, fuera del árbol de accesibilidad). Los botones de tema se sincronizan entre sí.
  - El logotipo no cambia ni se achica. El selector de idioma mantiene sus 44 px.
  - Alternativa descartada: llevar tema e idioma al panel en todos los anchos. Eso vaciaría la barra en tableta (768 px) sin necesidad.
- **Consecuencias:** `DESIGN.md` 7.2 no menciona esta excepción; queda como AT-061 para que Felipe la incorpore. El umbral de 420 px se midió con el logotipo en español y en inglés (ocupan lo mismo); si el logotipo cambia, se revisa.
- **Origen:** E30-I05, 29-10-2026. **Estado:** Aceptada (validada el 29-10-2026).

## ADR-052 · Pie: navegación, redes y volver arriba
- **Contexto:** E30-I06. `DESIGN.md` 7.9 deja a esta iteración cerrar la lista exacta de enlaces de navegación, y 7.11 define el botón de volver arriba.
- **Decisión:**
  - **Navegación:** los 11 enlaces del menú, en su orden y con las etiquetas de `nav-items.ts` (Inicio, Educación, Resumen, Desarrollador, Docente Universitario, Instructor REUF, Talento Digital, Eventos, Foro, Recursos, Contacto), en una sola lista. Incluye Recursos (AT-008).
  - **Redes (ADR-044):** LinkedIn, GitHub, REUF y correo. Las URL son las del sitio antiguo: LinkedIn, GitHub y correo, de su pie; REUF, de su riel social (`main:index.html:618`), porque el pie antiguo no la traía. Las tres externas abren en pestaña nueva con `rel="noopener noreferrer"` y aviso para lectores de pantalla. El correo muestra la dirección.
  - **Frase de la marca (decidida por Felipe):** es "Instructor de Desarrollo Fullstack e IA." (40 caracteres); en "Teaching AI and Fullstack Development." (38).
  - **Marca del pie:** el `Logo` con `animated={false}`: ícono y nombre, sin frases ni efecto.
  - **Barra inferior:** "© año Felipe Cuevas". El año se imprime en el build y un script lo actualiza al del visitante. Reserva un contenedor de la altura de una línea para el enlace a la política de privacidad, que llega con E155-I01 (ADR-035); por ahora no se enlaza.
  - **Volver arriba:** enlace `#top` con estilo de la flecha del carrusel y 44 × 44 px, fijo a 24 px del borde inferior derecho (más la zona segura). Aparece tras desplazarse una pantalla. Con movimiento reducido el desplazamiento es instantáneo; al terminar, el foco pasa al logotipo para no perderse cuando el botón se oculta. Sin JavaScript queda siempre visible.
  - **Pie al fondo:** `BaseLayout` hace que el `<main>` ocupe el alto sobrante, así que con contenido corto el pie queda al borde inferior de la ventana.
- **Consecuencias:** resuelve AT-008. El pie de escritorio mide unos 740 px por la lista de 11 enlaces (AT-062). E155-I01 agrega el enlace de privacidad en el contenedor reservado, sin tocar el resto.
- **Origen:** E30-I06, 29-10-2026. **Estado:** Aceptada (validada por Felipe el 29-10-2026).

## ADR-053 · Cifra de certificaciones derivada de los datos
- **Contexto:** AT-014. El sitio antiguo mostraba cifras que no coincidían: "Nueve certificaciones" (`main:index.html:527`), la métrica "+10" (`:566`), la franja "8+" (`:680`) y 9 credenciales en el JSON-LD. El 30-10-2026 Felipe sumó 2 certificaciones, y los datos quedaron en 11.
- **Decisión:**
  - **Fuente única:** `src/data/certifications.ts`. Todo número de certificaciones del sitio se deriva de `certifications.length`; ninguna página lo escribe a mano. Para agregar una, basta sumar un objeto al arreglo.
  - **Regla de la cifra:**
    - menos de 10 → el número exacto;
    - desde 10 → "+" y el múltiplo de 10 hacia abajo (9 → `9`, 10 → `+10`, 11 → `+10`, 19 → `+10`, 20 → `+20`).
    - Hoy hay 11 y se muestra `+10`.
  - **En el texto corrido** (párrafo del perfil Desarrollador) el contenido lleva el marcador `{certifications}`, que se reemplaza por el número exacto bajo 10 y por "más de 10" / "more than 10" desde 10. El "+" se reserva para las cifras de display.
  - **Formato de cada entrada:** `id`, `name`, `issuer`, `issuedAt`, `url` y, si corresponde, `code` y `expiresAt`. Los nombres son propios y no se traducen (ADR-025). E50-I02 agrega categoría y descripción sobre el mismo arreglo.
- **Consecuencias:**
  - Resuelve AT-014 en el hero. Quedan por derivar de la misma fuente la cifra de la banda de Inicio (la "8+" del sitio antiguo, E40-I02) y el JSON-LD Person (E40-I03).
  - La regla no filtra por vencimiento: cuenta todas las entradas (AT-067).
- **Origen:** decisión de Felipe el 30-10-2026 (E40-I01). **Estado:** Aceptada.

## ADR-054 · Cuarta insignia del hero: Anthropic
- **Contexto:** ADR-009 y la lista de conservación de E40-I01 fijaban 3 certificaciones en el hero (Oracle, AWS y Python Institute). El 30-10-2026 Felipe agregó la certificación "Claude Certified Developer – Foundations" de Anthropic y entregó su insignia en `src/assets/insignias/insignia_anthropic.png` (601 × 601 px).
- **Decisión:**
  - **Amplía ADR-009** (que no se edita): el hero muestra 4 emisores (Oracle, AWS, Python Institute y Anthropic). La lista de conservación de E40-I01 y los criterios de E40-I01 y de la épica E40 pasan de 3 a 4. Sigue sin eliminarse ningún elemento.
  - Las insignias viven en `src/assets/insignias/`. Las tres antiguas (400 × 400 px, hasta 163 KB) se guardan optimizadas a 160 × 160 px en PNG con paleta (7 a 16 KB). Astro las sirve en WebP a 40 px y 80 px (1 a 3 KB).
  - **Tarjeta en 2 × 2:** `DESIGN.md` 7.4 admite 2 × 2 si una fila no cabe. En una fila de 4 la tarjeta se extendería hasta el riel social y lo taparía, así que va en 2 × 2. Bajo 640 px va estática y en una fila.
  - Las insignias llevan carga normal, no diferida (AT-013).
- **Consecuencias:** resuelve AT-013 en el hero. `DESIGN.md` 2.2 y 7.4 ya recogen las 4 insignias (edición de Felipe del 30-10-2026). El hero muestra la insignia del emisor, no la de cada certificación; las insignias por certificación llegan en E50-I02.
- **Origen:** decisión de Felipe el 30-10-2026 (E40-I01). **Estado:** Aceptada.

## ADR-055 · Datos estructurados y metadatos de la portada
- **Contexto:** E40-I03 y AT-006. El sitio antiguo tenía JSON-LD Person (9 credenciales escritas a mano, `knowsLanguage` solo en español) y WebSite con `inLanguage` `es-CL`, sin `hreflang` ni metadatos por idioma. ADR-053 dejó pendiente derivar el JSON-LD de los datos de certificaciones.
- **Decisión (de Felipe, 30-10-2026):**
  - `knowsLanguage` declara `es-CL` y `en-US`. Sin `alternateName`: el nombre es «Felipe Cuevas».
  - `hasCredential` se genera siempre desde `src/data/certifications.ts` (hoy 11) y coincide con la cifra del hero (ADR-053). `sameAs` y el correo salen de `social-links.ts` (LinkedIn, GitHub y REUF).
- **Decisión (de implementación):**
  - **Dos bloques** JSON-LD por página, Person y WebSite, como en el sitio antiguo. Los `@id` se conservan (`https://felipecuevas.dev/#felipe-cuevas` y `/#sitio`) y son iguales en `/es/` y `/en/`: es la misma entidad. `url` es la portada del idioma; `inLanguage` del WebSite es `es-CL` o `en-US`.
  - Los idiomas se declaran con su código BCP 47 como texto (`"es-CL"`), no con objetos `Language`; así tampoco hace falta `alternateName` ahí. `availableLanguage` del `contactPoint` lleva los mismos dos.
  - Los textos que cambian con el idioma (cargos, descripción, temas de `knowsAbout`, tipo de contacto) viven en `src/content/seo/person.json` con paridad obligatoria (`localized()`); organizaciones y credenciales son nombres propios y no se traducen (ADR-025). El emisor de cada credencial sale de un mapa con tipo exhaustivo: un emisor nuevo en los datos hace fallar `pnpm check` hasta que se agregue.
  - **Imagen Open Graph:** una sola para los dos idiomas, con `og:image:alt` por idioma. Se optimiza a 1200 × 630 px en el build desde `src/assets/og-portada.jpg`, la imagen que aportó Felipe (30-10-2026, cierra AT-069); lleva su nombre y las insignias oficiales, sin frases traducibles.
  - **Verificación sin red:** `pnpm verify:seo` (`scripts/verify-seo.mjs`, sin dependencias) lee `dist/` y comprueba sintaxis, estructura, `canonical`, `hreflang`, `x-default`, Open Graph, paridad entre idiomas y que `hasCredential` coincida con los datos y con la cifra impresa.
- **Consecuencias:** resuelve AT-006 para la portada y cierra la derivación pendiente de AT-014. Cada página con datos estructurados (E50-I02, E70-I02, E130-I02) reutiliza `JsonLd.astro` y las funciones de `structured-data.ts`, y `verify:seo` se amplía por página. La Prueba de resultados enriquecidos y el validador de schema.org los corre Felipe con las URL de preview.
- **Origen:** decisiones de Felipe el 30-10-2026 (E40-I03). **Estado:** Aceptada.

## ADR-056 · Iteraciones de ajuste tras la revisión en la preview
- **Contexto:** el 30-10-2026, con la portada publicada en la preview del Worker, Felipe revisó la navbar, el pie y la portada, y encontró defectos de implementación y cambios de diseño. Se evaluaron tres caminos: editar las iteraciones cerradas, crear iteraciones nuevas al final de cada épica o juntar todo en una épica de arreglos al final (E165).
- **Decisión:**
  - Los ajustes se agregan como iteraciones nuevas al final de su épica: **E30-I07** (navbar y pie) y **E40-I04** (portada). Se ejecutan en ese orden, antes de cerrar E40 y antes de E50.
  - Las iteraciones cerradas y sus bitácoras no se editan.
  - Los detalles que aparezcan en páginas futuras se corrigen en la épica de esa página mientras esté abierta; los transversales van a E170.
  - No se crea una épica de arreglos.
- **Consecuencias:** el plan pasa de 53 a 55 iteraciones y E30 vuelve a [~] hasta cerrar E30-I07. Se descarta E165 porque duplicaría a E170 y obligaría a revisar todas las páginas si la navbar o el pie cambiaran al final.
- **Origen:** decisión de Felipe, 30-10-2026. **Estado:** Aceptada.

## ADR-057 · Navbar y pie tras la revisión en la preview
- **Contexto:** E30-I07. En la preview, el ícono del logotipo se ve grueso frente al estilo fino del sitio, el cursor del logotipo no sigue al texto, "Descargar CV" aprieta la barra, el pie mide unos 740 px por sus 11 enlaces (AT-062) y la columna de redes alineada a la derecha no le gusta a Felipe.
- **Decisión:**
  - **Ícono del logotipo:** «terminal» de Material Symbols Light (Google, licencia Apache 2.0), `viewBox="0 0 24 24"`, con el mismo render por máscara de 32 × 32 y los mismos colores (`DESIGN.md` 3.1). Se conserva el aviso de licencia (comentario en el SVG y crédito en el `README.md` de la raíz). El favicon no cambia, porque un trazo fino se pierde a 16 px.
  - **Cursor del logotipo:** acompaña al último carácter escrito, como el del hero. Es una corrección de implementación de `DESIGN.md` 3.3; el ritmo no cambia.
  - **CV:** "Descargar CV" sale de la barra de escritorio y del panel móvil. Vive solo en el pie, como botón secundario bajo la frase de la marca, con atributo de descarga y nombre accesible "Descargar CV (PDF)" / "Download CV (PDF, Spanish)" (ADR-017). La URL no cambia (ADR-050).
  - **Pie, navegación:** 6 enlaces en vez de 11: Inicio, Educación, Experiencia (a Resumen), Recursos, Contacto y Política de privacidad. El último lo agrega E155-I01 cuando exista la página; hasta entonces son 5. El enlace de privacidad deja la barra inferior y pasa a esta columna.
  - **Pie, redes:** columna alineada a la izquierda en todos los anchos; el ícono va antes del texto.
- **Sustituye en parte:** ADR-021 (CV en la barra), ADR-049 (ícono del logotipo; el nombre, las frases y el ritmo siguen igual) y ADR-052 (lista de 11 enlaces, redes a la derecha y contenedor de privacidad en la barra inferior).
- **Consecuencias:** resuelve AT-062. El CV queda menos visible, solo al final de cada página: es una decisión de Felipe, tomada tras la advertencia del asesor. El quiebre de 1.280 px de la barra se mantiene y E30-I07 informa la nueva holgura. E155-I01 agrega el enlace de privacidad en la columna de navegación del pie. Felipe edita `DESIGN.md` 2.1, 3, 7.2 y 7.9 (ADR-033).
- **Origen:** E30-I07, decisión de Felipe, 30-10-2026. **Estado:** Aceptada.

## ADR-058 · Hero simplificado y separadores de la banda de cifras
- **Contexto:** E40-I04. En la preview, Felipe ve el hero recargado y la tarjeta de certificaciones tapa cerca del 50 % del retrato. En la banda, los divisores finos se confunden con la retícula del fondo.
- **Decisión:**
  - **Hero:** se quitan los dos llamados a la acción de cada perfil y las 3 métricas por perfil. Se conservan el rótulo, el conmutador de 3 perfiles (`perfil-hero` y `?perfil=`), el `<h1>` con máquina de escribir, el párrafo, el retrato y el riel social.
  - **Certificaciones:** en el lugar de los botones y las métricas va el rótulo "Profesional certificado" ("Certified professional") con las 4 insignias de 40 px y su nombre (Oracle, AWS, Python y Anthropic), sin contenedor. "Python" abrevia "Python Institute"; el nombre completo sigue en el JSON-LD y en Educación. La tarjeta sobre el retrato desaparece.
  - **Alto:** desde 1.024 px, el hero ocupa el alto visible menos la barra (76 px) y el contenido va centrado en vertical. Sigue cumpliendo la matriz de ADR-016.
  - **Banda de cifras:** el borde superior y los divisores finos del `dl` se reemplazan por barras verticales con el degradado `gold` → `vibrant` de la regla dorada (`DESIGN.md` 7.5). El titular pasa de "Impacto medido" a "Resumen" ("Overview").
- **Sustituye en parte:** ADR-009 y la lista de conservación de E40-I01 (llamados a la acción y métricas por perfil) y ADR-054 (las insignias dejan la tarjeta sobre el retrato).
- **Consecuencias:** el hero ya no enlaza a Instructor, Docente ni Desarrollador, ni al CV; esas páginas se alcanzan desde el menú y el CV desde el pie (ADR-057). La cifra de certificaciones (ADR-053) sigue en la banda y en el JSON-LD. Hay que volver a medir los 48 casos de la matriz. Los textos en inglés retirados salen de la revisión de E40. Felipe edita `DESIGN.md` 5.2, 7.4, 7.8, 9 y 11.2 (ADR-033).
- **Origen:** E40-I04, decisión de Felipe, 30-10-2026. **Estado:** Aceptada.

## ADR-059 · Favicon del sitio nuevo
- **Contexto:** AT-073. ADR-057 dejó el favicon sin cambios (`static/img/favicon.svg`, de trazo grueso), pero el sitio de la rama de migración no lo publicaba: `public/` solo traía el CV y el `<head>` no declaraba ningún ícono. Ninguna iteración planificada lo portaba, y el cutover (E190) lo habría dejado sin favicon.
- **Decisión (de Felipe, 30-10-2026):**
  - El favicon se resuelve en E40-I04, no en E170 ni en E190.
  - Se copia `main:static/img/favicon.svg` a `public/static/img/favicon.svg`, con la misma URL del sitio antiguo (`/static/img/favicon.svg`), y se declara `<link rel="icon" type="image/svg+xml" href="/static/img/favicon.svg">` en el `<head>` desde `BaseLayout.astro`, así que llega a todas las páginas.
  - No cambia el diseño del ícono: sigue siendo el de trazo grueso, distinto del logotipo (ADR-057).
- **Consecuencias:** resuelve AT-073. `pnpm verify:seo` comprueba el `<link>` y que el archivo exista en `dist/`. Un respaldo para navegadores sin soporte de SVG queda como AT-074.
- **Origen:** decisión de Felipe, 30-10-2026 (E40-I04). **Estado:** Aceptada.

## ADR-060 · Educación: composición de la formación académica
- **Contexto:** E50-I01. `DESIGN.md` 11.4 dejaba el patrón de la formación «por validar al iniciar E50-I01». El sitio antiguo mostraba la formación en un mosaico («bento») con filtros por categoría, un conmutador de orden (jerarquía o cronología) y tres pesos de tarjeta, todo dibujado con JavaScript.
- **Decisión (de Felipe, 31-10-2026):**
  - Mosaico **sin conmutador ni filtros**, con **orden fijo por peso** (`major`, `standard`, `minor`; dentro de cada peso, el más reciente primero) y **sin JavaScript**: se genera en el build y el contenido es legible sin scripts.
  - Las distinciones (3) son **tarjetas chicas**, al final del mismo mosaico.
  - El diploma de la Universidad de Chile se titula «Diplomado en Estrategias Metodológicas y Evaluativas para la Formación Laboral» (el sitio antiguo mostraba «Diplomado en Andragogía» en el mosaico y «Diploma en Estrategias…» en `<noscript>`).
- **Decisión (de implementación):**
  - Datos en `src/content/education/entries/*.json` (9), con el esquema `educationEntries` (`localized()`, paridad obligatoria, AT-026); instituciones y años son nombres propios y cifras. Los textos de la página, en `page.json`; el SEO, en `src/content/pages/education.json`.
  - Una sola lista (`<ul>`) con 9 tarjetas bajo un `<h2>`; cada tarjeta lleva su `<h3>`. Una columna bajo 768 px y 12 columnas desde 768 px: `major` a todo el ancho; `standard` de 2 por fila (3 desde 1.024 px) y `minor` igual. Las tarjetas que sobran de una fila completa van primero y se reparten el ancho (5 estándar en 3 por fila: 6, 6, 4, 4, 4), para que ninguna fila quede coja.
  - Reutiliza `Card` (con el tamaño nuevo `compact` para las distinciones) y `Tag`. `SectionHeader` acepta `level={1}` para el `<h1>` de la página.
  - **Íconos por categoría**, no por entrada (universitaria, diplomado, técnica, reconocimiento): se dibujaron 4 íconos de línea propios (ADR-043) y se dejó de usar un ícono distinto por formación del sitio antiguo.
  - Sin animación de entrada ni `data-reveal` (`DESIGN.md` 8).
  - Fondo del encabezado `bg` y de la formación `bg-alt`, para que las tarjetas (`surface`) se distingan.
  - La imagen Open Graph es la misma de la portada (nombre e insignias, sin frases traducibles; AT-069).
  - `pnpm verify:seo` comprueba ahora las dos páginas de Educación: metadatos, `hreflang` recíprocos, un solo `<h1>` y `<main>`, encabezados sin saltos, 9 tarjetas, ausencia de controles y de scripts, y mismo mosaico en ambos idiomas.
- **Consecuencias:** `DESIGN.md` 11.4 debe reflejar el patrón (bloque en la bitácora de E50-I01; Felipe lo edita, ADR-033). E50-I02 agrega las franjas de certificaciones debajo de la formación. Los textos `en-US` los valida Felipe (ADR-017). El bloque «Instructor REUF» y el cierre con CV del sitio antiguo quedan en AT-076.
- **Origen:** decisiones de Felipe el 31-10-2026 (E50-I01). **Estado:** Aceptada.
- **Sustituida en parte por ADR-156** (28-12-2026): las distinciones como tarjetas chicas, el orden y el ancho del mosaico y el control de «9 tarjetas» de `verify:seo`.

## ADR-061 · Educación: certificaciones por categoría, detalle en diálogo y bloque REUF
- **Contexto:** E50-I02. ADR-036 dejó la clasificación por validar (BL-07); AT-067 pedía decidir sobre vencimientos y AT-076, sobre el bloque «Instructor REUF» y el cierre del sitio antiguo.
- **Decisión (de Felipe, 31-10-2026):**
  - **3 categorías**, en este orden: **Inteligencia artificial** (AWS AI Practitioner, Oracle AI Associate, Oracle AI Professional, Claude Certified Developer – Foundations y Agentic AI Certified Foundations Associate); **Cloud** (AWS Cloud Practitioner, AWS Developer Associate y Oracle OCI Associate); **Desarrollo y datos** (Python Institute PCEP, Oracle Developer Professional y Oracle Data Science Professional). Cierra BL-07.
  - **Franjas en zigzag** (`ThemeStripe`, fondo `band` / `bg` alternado), bajo un encabezado de sección.
  - **Detalle en `<dialog>` nativo** con `showModal()` (resto de la página inerte, foco atrapado), Escape y retorno del foco al botón. Sin JavaScript, el detalle se ve en la franja y el botón no aparece.
  - **Sin vencimientos:** no se muestran ni se filtran; la cifra cuenta todas las entradas (cierra AT-067; ADR-053 sin cambios).
  - **Se migran** el bloque «Instructor REUF» y el cierre «Descargar CV» / «Envíame un mensaje» (cierra AT-076). **Amplía ADR-057** solo en Educación: el CV también aparece en ese cierre; el pie no cambia.
  - El `<h1>` se mantiene y la bajada nombra los 4 emisores.
- **Decisión (de implementación):**
  - `src/data/certifications.ts` sigue siendo la única lista: suma `category`, `badge`, `skills` y `description` (es/en). No se importa ninguna imagen desde ese archivo, para que `scripts/verify-seo.mjs` lo siga leyendo con Node.
  - Insignias en `src/assets/badges/` (copia de `main:static/img/logos/`), optimizadas por Astro a 72 px (1x y 2x, WebP de 2 a 3 KB), `loading="lazy"` con `width` y `height`. Las dos sin insignia usan la del emisor (AT-077).
  - JSON-LD: un Person con el `@id` de la portada y `hasCredential` derivado de los datos, igual en `/es/` y `/en/` e igual al de la portada.
  - Cifra de módulos REUF tomada de `src/content/home/stats.json`.
  - URL de Oracle sin cambios (AT-075 abierto).
- **Consecuencias:** E50 terminada. `DESIGN.md` 11.4 debe recoger franjas, diálogo, REUF y cierre (bloque en la bitácora; Felipe lo edita, ADR-033). Textos `en-US` y descripciones de las 2 credenciales nuevas por validar (ADR-017).
- **Origen:** decisiones de Felipe el 31-10-2026 (E50-I02). **Estado:** Aceptada.

## ADR-062 · Educación: ajustes de las franjas de certificaciones tras la preview
- **Contexto:** E50-I03. Al revisar E50-I02 en la preview, Felipe pidió cuatro ajustes (31-10-2026). Siguiendo ADR-056, se agregan como una iteración nueva al final de la épica, que se reabrió y se cerró el mismo día; E50-I02 y su bitácora no se editan.
- **Decisión (de Felipe, 31-10-2026), sobre ADR-061:**
  1. **Orden en IA:** AWS AI Practitioner y Claude Certified Developer – Foundations intercambian de lugar: Claude primero y AWS AI cuarto (Claude, Oracle AI Associate, Oracle AI Professional, AWS AI Practitioner y Agentic AI Certified Foundations Associate).
  2. **Titular de Cloud:** «Tecnología Cloud» (es) y «Cloud Technology» (en).
  3. **Alineación de Cloud:** en esa franja, titular, rótulo y barra van a la derecha (espejo de IA, con la barra a la derecha del rótulo) desde 1.024 px; bajo esa medida, a la izquierda.
  4. **Reclasificación:** AWS Developer Associate pasa de Cloud a Desarrollo y datos. Cloud queda con 2 (AWS Cloud Practitioner y Oracle OCI Associate) y Desarrollo y datos con 4 (AWS Developer Associate, Python Institute PCEP, Oracle Data Science Professional y Oracle Developer Professional). Siguen 11 credenciales, ninguna duplicada.
- **Decisión (de implementación):**
  - `src/data/certifications.ts` suma `position` (lugar dentro de la franja). El orden del arreglo no cambia: de él salen `hasCredential` y la cifra (ADR-053, ADR-055), que no deben cambiar. `category` ya no está en el JSON-LD, así que la reclasificación no lo afecta.
  - La alineación se resuelve con dos propiedades opcionales: `align="end-lg"` en `SectionHeader` y `mirror` en `ThemeStripe`, que `CertificationsSection` activa en las franjas inversas (hoy, solo Cloud). Sin ellas, ambos componentes se ven igual que antes.
- **Consecuencias:** modifica `DESIGN.md` 7.8 (la franja inversa alinea su encabezado a la derecha) y 11.4 (clasificación y orden); bloque en la bitácora, que Felipe edita (ADR-033). Sustituye en parte a ADR-061 en la composición de las categorías; ADR-061 no se edita. La cifra y el JSON-LD no cambian.
- **Origen:** decisiones de Felipe el 31-10-2026 (E50-I03). **Estado:** Aceptada.

## ADR-063 · Íconos de contorno de Material Symbols Light
- **Contexto:** E20-I06. Los íconos del sistema eran de línea propios, con trazo de 1,6 px (ADR-043). Felipe pidió reemplazarlos por Material Symbols Light (31-10-2026), como el ícono del logotipo (ADR-057). Siguiendo ADR-056, se agrega como una iteración nueva al final de E20, que se reabrió y se cerró el mismo día; E20-I03 no se edita.
- **Decisión (de Felipe, 31-10-2026):** colección `material-symbols-light` de Iconify (Google): peso 200, tamaño óptico 24 y grado 0. Variante de contorno (`-outline`); sin sufijo el ícono es relleno y no se usa. Mismo nombre que en `main` cuando existe. Quedan fuera los SVG de tecnologías, LinkedIn, GitHub, Gmail y REUF.
- **Decisión (de implementación):**
  - Solo se copian los trazados a `src/components/ui/icons.ts` (`symbolIcons`, un trazado por ícono, con el ícono de origen en un comentario); el aviso de Apache 2.0 va en el encabezado del archivo y en los créditos del `README.md`. Sin dependencias ni solicitudes externas en ejecución.
  - `Icon.astro` dibuja todos los íconos rellenos con `currentColor`; `name`, `size` y `label` no cambian. `lineIcons` pasa a `symbolIcons` y `LineIconName` a `SymbolIconName`.
  - Nombres: se conservan los del sitio. `check` pasa a `check-circle-outline` (el `check_circle` de `main`), `chevron-down` a `expand-more` (no existe variante `-outline`) y `alert` a `error-outline`. `sun` y `moon` usan `light-mode-outline` y `dark-mode-outline`: `main` usaba `contrast` para ambos y la navbar nueva muestra uno u otro.
  - Las estrellas de testimonios usan `star-outline` en dorado; las apagadas, con opacidad 0,35. Se retira el token `--star-stroke`.
- **Consecuencias:** modifica `DESIGN.md` 7.14 (bloque en la bitácora; lo edita Felipe, ADR-033). Sustituye en parte a ADR-043 (íconos de línea propios); ADR-043 no se edita. Con 1 px de trazo en una retícula de 24 px, un ícono de 16 px dibuja 0,67 px: los de 14 a 16 px se ven tenues, sobre todo en oscuro (detalle en la bitácora). El `terminal` del sistema viene de la versión actual de Iconify y difiere en las esquinas del `terminal-icon.svg` del logotipo, que no se toca.
- **Origen:** decisión de Felipe el 31-10-2026 (E20-I06). **Estado:** Aceptada.

## ADR-064 · Estrellas encendidas rellenas en los testimonios
- **Contexto:** E20-I07. Con ADR-063, las estrellas de los testimonios pasaron a la variante de contorno, que a 15 px dibuja 0,63 px de trazo y se veía tenue (bitácora de E20-I06). Siguiendo ADR-056, se agrega una iteración nueva al final de E20, que se reabrió y se cerró el mismo día; E20-I06 y su bitácora no se editan.
- **Decisión (de Felipe, 31-10-2026):** las estrellas **encendidas** de `TestimonialCard` usan la variante rellena (`material-symbols-light:star`); las **apagadas** siguen de contorno, con opacidad 0,35. Los demás íconos tenues se aceptan tal cual.
- **Decisión (de implementación):**
  - El trazado se copia a `icons.ts` como `star-filled` (el comentario indica el ícono de origen; el aviso de Apache 2.0 del archivo lo cubre). `star` sigue siendo el de contorno, ahora solo para las apagadas.
  - El color sale de un token de componente nuevo, `--star-fill` (`gold-deep` en claro y `gold` en oscuro, como pide `DESIGN.md` 4.3), que reemplaza a `--color-gold` fijo en ambos temas. Las apagadas usan el mismo color con opacidad 0,35.
  - Se mantienen 15 px, 5 estrellas y la nota «Calificación: N de 5» / «Rating: N out of 5» para lectores de pantalla.
- **Consecuencias:** modifica `DESIGN.md` 4.3, 4.4 y 7.6 (bloque en la bitácora; lo edita Felipe, ADR-033). Aclara ADR-063 en las estrellas: ya no son todas de contorno. Contraste medido de la estrella encendida: 6,25:1 en claro (sobre `surface` blanco) y 10,97:1 en oscuro (sobre `surface` `orient-900`), iguales a los de 4.4. ADR-063 no se edita.
- **Origen:** decisión de Felipe el 31-10-2026 (E20-I07). **Estado:** Aceptada.

## ADR-065 · Experiencia: grilla de perfiles y enlaces a páginas futuras
- **Contexto:** E60-I01. `DESIGN.md` 11.2 dejaba la «grilla simétrica de tarjetas» sin asignar, y ADR-036 pide definir y validar el patrón de cada página al inicio de su épica. Las páginas a las que enlaza el resumen (Desarrollador, Docente, Instructor y Talento Digital) las crean E70, E80, E90 y E100, después de E60. El criterio original de la iteración pedía «páginas de prueba» para que los enlaces resolvieran.
- **Decisión (de Felipe, 31-10-2026):**
  - **Patrón «grilla simétrica de tarjetas»:** tres tarjetas iguales con foto, rótulo, título, instituciones, texto, etiquetas y enlace; tres columnas desde 1.024 px y una bajo esa medida. Encabezado centrado.
  - **Perfiles:** Docente Universitario, Instructor de Bootcamps y Desarrollador Full Stack. Instructor lleva dos enlaces (Instructor REUF y Talento Digital); los otros, uno. Son tres perfiles y cuatro destinos.
  - **Enlaces a rutas futuras:** salen de `src/i18n/routes.ts` y apuntan a las páginas reales aunque den 404 hasta E70 a E100. No se crean páginas de prueba, que se habrían tenido que borrar y habrían entrado al sitemap por error.
  - **Docente dice «más de 10 años»** en lugar de «unos 8».
  - **Sin «Descargar CV»** en la página (ADR-057; ADR-061 lo permite solo en Educación).
- **Decisión (de implementación):**
  - **Excepción de `verify:seo`:** el script no tenía control de enlaces. Se agrega uno acotado al `<main>` de las dos páginas de Experiencia: cada enlace debe existir en `dist/` o estar en `PENDING_PROFILE_ROUTES`, una **lista cerrada de 8 rutas** (4 destinos × 2 idiomas) que vale solo para esa comprobación. Si una ruta de la lista ya existe en `dist/`, el control **falla** hasta que se retire: E70 retira `/desarrollador/` y `/developer/`, E80 `/docente/` y `/lecturer/`, E90 `/instructor/` (es y en) y E100 `/talento-digital/` (es y en). Cualquier otro enlace roto sigue fallando; el control global es E170-I04.
  - **Contenido del sitio antiguo:** se conserva el periodo y la modalidad de cada perfil (2013 - Actualidad, 2011 - 2020 y 2023 - Actualidad; semipresencial, presencial y a distancia) en una línea de metadatos bajo las instituciones. Se descartan la mini línea de tiempo de tres tarjetas, que repetía los títulos y daba años distintos a los de las tarjetas detalladas (Docente 2023 frente a 2013 y Desarrollador «Actualidad» frente a 2011 - 2020), y el subtítulo «Resumen de Experiencia Laboral por Perfil», que repetía el `<h1>` y la bajada. Felipe confirma o corrige.
  - **Nombre accesible:** los tres «Más Detalles» del sitio antiguo eran idénticos; ahora llevan «Más detalles: <perfil>». Los dos enlaces de Instructor se distinguen por su texto visible.
  - **Datos:** `src/content/experience/page.json` con la colección `experiencePage` (paridad obligatoria, rutas por clave del mapa) y metadatos en `src/content/pages/experience.json`. Las fotos del sitio antiguo se copian a `src/assets/experience/` (Astro las sirve en WebP de 320 y 640 px, de 6 a 41 KB frente a 69 a 358 KB) y llevan `alt` en ambos idiomas; los textos `alt` en español son los del sitio antiguo. La primera foto carga con prioridad y las otras se difieren.
- **Consecuencias:** `DESIGN.md` 11.2 y una sección 11.5 deben recoger el patrón (bloque en la bitácora; Felipe lo edita, ADR-033). Mientras E70 a E100 no existan, los cuatro enlaces dan 404 en la preview. Los textos `en-US` los valida Felipe (ADR-017).
- **Origen:** decisiones de Felipe el 31-10-2026 (E60-I01). **Estado:** Aceptada.

## ADR-066 · Experiencia: línea de tiempo restaurada y tarjeta Desarrollador vigente
- **Contexto:** E60-I02. Al revisar Experiencia en la preview (31-10-2026), Felipe pidió recuperar la mini línea de tiempo que ADR-065 había descartado. Siguiendo ADR-056, se agrega como una iteración nueva al final de E60, que se reabrió y se cerró el mismo día; E60-I01 y su bitácora no se editan. Felipe validó el inglés de la página de Experiencia el 31-10-2026 (ADR-017).
- **Decisión (de Felipe, 31-10-2026), que sustituye en parte a ADR-065:**
  - **Línea de tiempo restaurada**, en el orden de `main`: Instructor Certificado · Talento Digital para Chile · 2023 - Actualidad; Docente Universitario · INACAP | Duoc UC | IPLACEX · 2013 - Actualidad; Desarrollador Full Stack · INACAP · 2011 - Actualidad.
  - **Subtítulo h2** «Resumen de Experiencia Laboral por Perfil»: sigue descartado, porque repite el `<h1>` y la bajada.
  - **Periodo y modalidad** de las tarjetas: se conservan.
  - **Tarjeta Desarrollador vigente hasta hoy:** el hito 3 dice «Actualidad», así que su periodo pasa de «2011 - 2020» a «2011 - Actualidad» (en: «2011 - Present») y los verbos de su texto pasan al presente («Me desempeño…», «trabajo»; en: «I work…»), sin agregar contenido. «UTECH Inacap» del sitio antiguo se escribe «INACAP».
- **Decisión (de implementación):**
  - Componente `ExperienceTimeline.astro`, entre el encabezado y la grilla, sin título visible (el `<h1>` la presenta) y con nombre accesible «Hitos de mi trayectoria» / «Career milestones». Es el patrón «línea de tiempo» de `DESIGN.md` 11.2 en versión compacta: lista ordenada vertical de 36 rem de ancho, con un riel de 1 px (`border-strong`) entre los marcadores. Cada hito lleva un marcador circular de 44 px (`surface`, contorno `border-strong`, ícono `icon`), título (Cinzel), instituciones y periodo en mayúsculas. Sin JavaScript, sin animación y sin enlaces (no entra en el tabulador).
  - **Íconos de ADR-063, sin trazados nuevos:** `certificate` (workspace-premium-outline), `graduation-cap` (school-outline) y `terminal` (terminal-outline), que Educación ya usa. Los del sitio antiguo eran SVG en línea rellenos; estos son sus equivalentes de contorno.
  - Datos en `src/content/experience/page.json` (`timeline`), con paridad es/en y el ícono validado contra `icons.ts` en el esquema. Instituciones, como nombres propios, sin traducir (ADR-025).
  - `pnpm verify:seo` comprueba la lista (3 hitos, íconos decorativos, periodos 2023, 2013 y 2011 hasta hoy), que la tarjeta Desarrollador sea vigente y que no quede «2020» en la página.
- **Consecuencias:** modifica `DESIGN.md` 11.2 (la línea de tiempo pasa a estar asignada) y 11.5 (bloque en la bitácora; lo edita Felipe, ADR-033). Sustituye en parte a ADR-065 (descarte de la línea de tiempo y periodo «2011 - 2020»); ADR-065 no se edita. Los periodos viven en dos lugares de `page.json` (hitos y tarjetas): AT-081. No había otro «2020» ligado a esa tarjeta en datos, JSON-LD ni descripciones.
- **Origen:** decisiones de Felipe el 31-10-2026 (E60-I02). **Estado:** Aceptada.

## ADR-067 · Desarrollador: composición, cabecera y muro de tecnologías
- **Contexto:** E70-I01. ADR-036 pide definir y validar el patrón de cada página al inicio de su épica. La cabecera de `main:desarrollador.html` decía «UTECH INACAP | Duoc UC», «Ene 2011 — Actualidad» y «Semipresencial», lo que contradecía el hito y la tarjeta Desarrollador de Experiencia (ADR-066: «INACAP», «2011 - Actualidad», «Modalidad presencial»).
- **Decisión (de Felipe, 01-11-2026):**
  - **Composición:** aspectos técnicos con el patrón reservado «lista de servicios a dos columnas con regla superior» (aprobado para esta página); las 36 tecnologías en una sola **banda de ancho completo**, con las 5 categorías apiladas, cada una con rótulo kicker (h3) y retícula de fichas.
  - **Cabecera:** «Desarrollador Full Stack», institución «INACAP» (igual a Experiencia), «2011 - Actualidad» y «Modalidad presencial» (igual a la tarjeta de Experiencia). Se quita «UTECH INACAP | Duoc UC» y se deja de mostrar «Semipresencial» y el mes «Ene».
- **Decisión (de implementación):**
  - Colección `developerPage` (`src/content/developer/page.json`) con `localized()`; el esquema exige 4 aspectos, 5 categorías con 4/12/9/6/5 tecnologías y 36 íconos únicos. Metadatos en `src/content/pages/developer.json` (los de `main`).
  - Los 36 SVG se copian sin cambios de `main:static/img/iconos/` a `src/assets/technologies/` y se emiten como archivos (`?no-inline`): sin `?no-inline`, Vite incrustaba 29 como data URI y el HTML subía de 51 a 108 KB. Van en `<img alt="">` (el nombre está en el texto) de 28 × 28 con carga diferida.
  - Íconos de los aspectos de `icons.ts` (ADR-063), con los nombres de `main`: `api`, `account-tree`, `sync` y `cloud-upload`.
  - Los roles se traducen; nombres de tecnologías e instituciones, no (ADR-025). La bajada del muro cambia el «:» final por punto.
  - `verify:seo` retira `/es/desarrollador/` y `/en/developer/` de `PENDING_PROFILE_ROUTES` y suma controles de la página (cabecera, 4 aspectos, 36 tecnologías por categoría, logos en `dist/` y paridad).
- **Consecuencias:** `DESIGN.md` 11.2 (la lista a dos columnas deja de estar reservada para Desarrollador) y una sección nueva de Desarrollador: bloque en la bitácora (lo edita Felipe, ADR-033). Textos `en-US` por validar (ADR-017).
- **Origen:** decisiones de Felipe el 01-11-2026 (E70-I01). **Estado:** Aceptada.

## ADR-068 · Desarrollador: portafolio en mosaico, filtros y JSON-LD
- **Contexto:** E70-I02. `main` generaba el portafolio con JavaScript (`portafolio.js`, `portafolio.datos.js`, `portafolio.config.js`): sin JavaScript la grilla quedaba vacía. ADR-036 pide validar el patrón con Felipe.
- **Decisión (de Felipe, 01-11-2026):**
  - **Patrón:** «mosaico por peso» con el ritmo de `main`: 7/5, 5/7 y 6/6 en 12 columnas desde 1.024 px, repetido cada seis tarjetas; una columna bajo esa medida.
  - **Etiquetas con el ícono de 10 px** de `main` (mismo mapa de `portafolio.config.js`; sin entrada, solo texto).
  - **JSON-LD:** barra final solo en las URL del sitio (`@id` `…/es/desarrollador/#portfolio` y `url` de la página); las URL externas quedan como en `main`.
- **Decisión (de implementación):**
  - Colección `portfolioPage` (`src/content/portfolio/page.json`): 12 proyectos en el orden de `main`, con `localized()`; las tarjetas, los filtros y el ItemList salen de ahí.
  - Las tarjetas se generan al construir: sin JavaScript se ven las 12 y el grupo de filtros queda oculto (`hidden`). `src/scripts/portfolio.ts` (850 B en línea) lo muestra; los filtros son `<button>` nativos con `aria-pressed`, ocultan con `hidden`, recalculan el ritmo sobre las visibles y anuncian «Mostrando N de 12 proyectos: …» en una región `aria-live="polite"`. Sin animaciones.
  - El enlace del proyecto está siempre visible (en `main` solo aparecía al pasar el cursor), con «Ver repositorio» o «Ver proyecto» según el destino y el título y «se abre en una pestaña nueva» para lectores de pantalla.
  - Imágenes: los 12 WebP de `main:static/img/portafolio/` se copian a `src/assets/portfolio/`; Astro emite 480, 800 y 1.200 px, con ancho y alto declarados y carga diferida. El ItemList usa la de 1.200 px.
  - Íconos nuevos en `icons.ts` (ADR-063): `apps`, `web`, `layers` y `code`.
  - Se descartan la animación AOS, el zoom de la imagen al pasar el cursor, los colores propios por categoría (la pastilla usa los valores del idioma actual, 7.2) y las cursivas `<em>` de «crimson» y «cover flow» (el contenido usa solo `**`); los textos se conservan.
  - El ItemList suma `inLanguage` y `url`; `codeRepository` solo en los 5 repositorios de GitHub, como en `main`.
- **Consecuencias:** `DESIGN.md` 11.2 y 11.6 (bloque en la bitácora; lo edita Felipe, ADR-033). El HTML de la página sube de 51 a 102 KB (17 KB gzip): AT-084. Textos `en-US` por validar (ADR-017).
- **Origen:** decisiones de Felipe el 01-11-2026 (E70-I02). **Estado:** Aceptada.

## ADR-069 · Desarrollador: placa clara de los logos en oscuro y logo de OCI
- **Contexto:** E70-I03. En tema oscuro, los logos de marca negros o muy oscuros del muro de tecnologías casi no se veían (AT-083). Los SVG no se pueden tocar (DESIGN.md 7.14). Además, en `main` OCI usa el mismo SVG que Oracle Database. Siguiendo ADR-056, se agrega como una iteración nueva al final de E70; E70-I01, E70-I02 y sus bitácoras no se editan. Felipe validó el inglés de los 12 proyectos y de los filtros el 01-11-2026 (ADR-017).
- **Decisión (de Felipe, 01-11-2026):**
  - **Placa en oscuro:** solo en tema oscuro, cada logo del muro va sobre una placa clara pequeña. El tema claro no cambia y los 36 SVG se mantienen idénticos a `main`.
  - **OCI:** conserva el mismo SVG que Oracle Database, como en `main`; el nombre de la ficha los distingue.
- **Decisión (de implementación):** variable de componente `--tech-plate-bg` en `global.css` (ADR-046): `bg` en claro (el valor anterior) y `orient-50` en oscuro. La usa la caja de 44 px del logo en `TechnologyWall.astro`. Contraste de la placa: 14,75:1 contra la ficha (`surface`, `orient-900`) y 10,64:1 contra la banda (`orient-800`). `verify:seo` comprueba el valor en cada tema y que la caja la use. Las etiquetas de 10 px del portafolio no cambian.
- **Consecuencias:** `DESIGN.md` 9 (lista de variables de componente) y 11.6 (ficha de tecnología); bloque en la bitácora (lo edita Felipe, ADR-033). Resuelve AT-083.
- **Origen:** decisiones de Felipe el 01-11-2026 (E70-I03). **Estado:** Aceptada.

---

## ADR-070 · Docente: grilla 2 × 2, zigzag por institución y cifras derivadas
- **Contexto:** E80-I01. ADR-036 pide definir y validar el patrón de la página al inicio de su épica. `main:docente.html` decía «UTECH INACAP | Duoc UC | IPLACEX», «Ene 2013 — Ene 2024» y «Presencial», en contradicción con la tarjeta y el hito Docente de Experiencia («2013 - Actualidad», «Modalidad semipresencial»). El Examen Final de Competencias figuraba en 2014 (texto de INACAP) y en 2015 (Cargos Especiales), y la tutoría decía «8 Años» frente a «+10 años» del resto del sitio.
- **Decisión (de Felipe, 01-11-2026):**
  - **Composición (opción B):** asignaturas en **grilla simétrica de tarjetas** en variante 2 × 2 sin foto; experiencia por institución en **zigzag**, una franja por institución (IPLACEX, Duoc UC, INACAP), con la foto de INACAP en su franja; tutoría en **banda** con 3 cifras; cargos especiales en lista.
  - **Cabecera:** «2013 - Actualidad», «Semipresencial» (como Experiencia) e «INACAP | Duoc UC | IPLACEX», sin UTECH.
  - **EFC:** un solo hito, 2015; el texto de INACAP deja de citar el año.
  - **Tutor de alumnos:** «más de 10 años» y «+2.000 alumnos» se derivan de `src/content/home/stats.json` (ADR-053), igual que la cifra «Docente con +10 años de experiencia».
  - **Hero de la portada:** el perfil Docente pierde «donde ejerzo actualmente» (en: «where I currently teach») y queda con redacción neutra.
  - **«Ver más información»:** enlace externo a LinkedIn en pestaña nueva, avisado a lectores de pantalla.
- **Decisión (de implementación):**
  - Colección `lecturerPage` (`src/content/lecturer/page.json`) con `localized()`; metadatos en `src/content/pages/lecturer.json` (los de `main`). El esquema exige 4 asignaturas, 3 instituciones, 3 cifras y 2 cargos.
  - Las cifras de `stats.json` reciben un `id` obligatorio (`reuf-years`, `reuf-modules`, `teaching-years`, `students`); Docente las lee por id, no por posición.
  - El periodo y la modalidad de la cabecera se leen del perfil `lecturer` de Experiencia: no se escriben otra vez (AT-081).
  - El `<button>` sin acción «Docente con +10 años de Experiencia» pasa a texto destacado. La tarjeta «Instituciones» de `main` pasa a un índice `<nav>` en la cabecera con enlaces a `#iplacex`, `#duoc` e `#inacap`.
  - Los tres «Ver más información» llevan el nombre de la institución en texto oculto, para no repetir el mismo nombre accesible.
  - Franjas con `ThemeStripe` (h3 bajo el h2 de la sección), fondos `bg` / `band` / `bg` y la del medio en espejo. Foto de INACAP en `src/assets/lecturer/` (WebP de 480, 800 y 1.200 px, de 20 a 75 KB frente a 358 KB), con carga diferida.
  - «UTECH INACAP» se escribe «INACAP» (como ADR-066 y ADR-067). Sin íconos nuevos: `graduation-cap`, `medal` y `certificate` de ADR-063. Sin JavaScript ni animaciones (se descarta AOS, ADR-045).
  - `verify:seo` retira `/es/docente/` y `/en/lecturer/` de `PENDING_PROFILE_ROUTES` y suma controles de la página (metadatos, cabecera, índice, 4 asignaturas, 3 franjas con enlace externo avisado, foto, cifras 10 y 2.000, cargos 2015 y 2018, sin controles ni scripts y paridad).
- **Consecuencias:** `DESIGN.md` 11.2 (grilla y zigzag pasan a estar disponibles para Docente; variante 2 × 2) y una sección 11.7 nueva: bloque en la bitácora (lo edita Felipe, ADR-033). Textos `en-US` por validar (ADR-017).
- **Origen:** decisiones de Felipe el 01-11-2026 (E80-I01). **Estado:** Aceptada.

## ADR-071 · Docente: un solo enlace a LinkedIn y textos de E80-I01 aceptados
- **Contexto:** AT-087 (E80-I01): los tres «Ver más información» de Docente llevan a la misma página general de experiencia de LinkedIn. ADR-070 dejó por validar algunos textos de la página.
- **Decisión (de Felipe, 01-11-2026):**
  - Se descartan los tres enlaces por institución: Docente deja **un solo enlace general a LinkedIn**.
  - El cambio no se hace en E90-I01: va en una iteración de ajuste al final de E80 (ADR-056), que se crea cuando Felipe la agende.
  - Se aceptan el texto destacado «Docente con +10 años» y el índice de instituciones de la cabecera.
- **Consecuencias:** AT-087 queda resuelto por esta decisión; la implementación queda pendiente de la iteración de ajuste de E80. ADR-070 sigue vigente salvo en el punto «Ver más información», que esta entrada sustituye.
- **Origen:** decisión de Felipe el 01-11-2026, comunicada al inicio de E90-I01. **Estado:** Aceptada.

## ADR-072 · Instructor: mosaico de cursos, línea de tiempo de planes y cifras derivadas
- **Contexto:** E90-I01. ADR-036 pide definir y validar el patrón de la página al inicio de su épica. Se propusieron tres composiciones (A: mosaico + línea de tiempo; B: lista a dos columnas + zigzag; C: grilla simétrica). En `main:instructor.html`, PF1822 aparece como tarjeta destacada y como primer plan aprobado, y Educación escribía a mano «10+ Años» y «5+ Bootcamps».
- **Decisión (de Felipe, 01-11-2026):**
  - **Composición A:** cabecera alineada a la izquierda (fondo `bg`); **banda** «Instructor Titular» con 2 cifras y la descarga del certificado; «Principales Cursos» en **mosaico por peso** (PF1822 a todo el ancho y 7 bootcamps con el ritmo 7/5, 5/7, 6/6 y el último a todo el ancho, fondo `bg`); «Últimos Planes Formativos SENCE Aprobados» en **línea de tiempo compacta** agrupada por fecha (fondo `bg-alt`).
  - PF1822 se mantiene en ambos lugares, como en `main`.
  - Los bootcamps de Educación se guardan en una lista aparte de `stats.json` (`facts`), que la banda de Inicio no pinta.
- **Decisión (de implementación):**
  - Colección `instructorPage` (`src/content/instructor/page.json`) con `localized()`; metadatos en `src/content/pages/instructor.json` (los de `main`). El esquema exige 2 cifras, 4 datos y 7 bootcamps.
  - «+3» y «+150» se leen por id (`reuf-years`, `reuf-modules`). Nuevo `FACT_IDS = ['bootcamps']` (valor 5). El lector `getStat` pasa a `src/data/stats.ts` y lo comparten Docente, Instructor y Educación. En Educación, `{teaching-years}` y `{bootcamps}` se reemplazan por la cifra con «+» al final, como en `main`.
  - El certificado se copia sin cambios a `public/static/` (misma URL, AT-043), con atributo de descarga, botón dorado y nombre accesible con formato; en `en-US` dice «(PDF, Spanish)» y un aviso visible «The certificate is in Spanish.» (ADR-017).
  - Íconos nuevos copiados de `main` con su nombre (ADR-063): `code-blocks`, `storage`, `query-stats`, `cloud`, `new-releases` y `task-alt`. Python e IA usaban en `main` símbolos inexistentes (AT-088): se usan `terminal` y `api`. Las etiquetas de PF1822 van como chip de 7.7, sin el microícono de `main`.
  - Planes: fecha como h3 y plan como h4; PF1822 con ícono `new-releases` y borde dorado. Sin JavaScript ni animaciones (se descarta AOS, ADR-045).
  - `verify:seo` retira `/es/instructor/` y `/en/instructor/` de `PENDING_PROFILE_ROUTES` y suma controles de la página y de los destacados de Educación.
- **Consecuencias:** `DESIGN.md` 11.2 (mosaico, banda y línea de tiempo disponibles para Instructor) y una sección 11.8 nueva: bloque en la bitácora (lo edita Felipe, ADR-033). Textos `en-US` por validar (ADR-017).
- **Origen:** decisiones de Felipe el 01-11-2026 (E90-I01). **Estado:** Aceptada.

## ADR-073 · Instructor: relatoría en grilla simétrica de 2 columnas
- **Contexto:** E90-I02. En `main`, las 6 experiencias de relatoría (Skillnest, Alura Latam, OTEC Transversal, OTEC Planacap, OTEC Los Andes y OTEC DEGASA) se pintaban en el navegador con `relatoria.js`, desde `relatoria.datos.js`, con `<strong>` con clases y AOS. Se propusieron tres composiciones coherentes con ADR-072: A, grilla de 2 columnas; B, lista a dos columnas con regla superior; C, banda con línea de tiempo.
- **Decisión (de Felipe, 01-11-2026):** **composición A.** La sección «Otros Cursos, Capacitaciones y Bootcamps impartidos» va entre «Principales Cursos» y los planes SENCE, en **grilla simétrica** de 6 tarjetas compactas (7.6), 2 columnas desde 1.024 px y una bajo esa medida, fondo `bg-alt`. Los planes SENCE pasan de `bg-alt` a `bg` para que los fondos sigan alternando (sustituye ese punto de ADR-072).
- **Decisión (de implementación):**
  - Datos en `src/content/instructor/page.json` (`teaching`), con claves en inglés (ADR-025), `localized()` en cargo, periodo, modalidad y texto, e institución sin traducir. El campo `start` (AAAA-MM), que no se muestra, permite que el esquema exija el orden descendente y 6 entradas con `id` únicos. El énfasis va con `**` (ADR-068).
  - Se renderiza al construir (`TeachingGrid.astro`): sin JavaScript, sin AOS y sin estado vacío (el esquema exige 6). Cada tarjeta conserva su ancla de `main` (`#skillnest`, `#alura-latam`…).
  - Tarjeta: caja de ícono de 44 px, institución en h3, cargo en chip (7.7), periodo · modalidad con el ícono `event` y texto.
  - Íconos de Material Symbols Light con el mismo nombre que en `main` (ADR-063): `smart-toy`, `table-chart`, `cast-for-education` y `event` son nuevos; `code-blocks` y `apps` ya estaban. No hizo falta ningún equivalente. El ícono `hub` del h2 de `main` no se usa: los encabezados de sección del sistema no llevan ícono (7.5).
  - Descripción de la página revisada para que coincida con lo que muestra (cierra AT-090); el título no cambia.
  - Los nombres de cursos en español (Moodle Intermedio, Excel Básico y los de Alura Latam) se conservan en `en-US` con una glosa entre paréntesis.
- **Consecuencias:** `DESIGN.md` 11.2 (grilla simétrica disponible para Instructor) y un punto nuevo en 11.8: bloque en la bitácora (lo edita Felipe, ADR-033). Textos `en-US` por validar (ADR-017).
- **Origen:** decisión de Felipe el 01-11-2026 (E90-I02). **Estado:** Aceptada.

## ADR-074 · Talento Digital: zigzag por bootcamp, horas de fuente única y «2.000 horas» derivada
- **Contexto:** E100-I01. ADR-036 pide definir y validar el patrón de la página al inicio de su épica. `main:talento-digital.html` tiene 3 secciones: hero con foto, 6 tarjetas de bootcamps y «Logros». «2.000 horas» se escribía a mano dos veces y no estaba en `stats.json`. PF1163 (472 h) aparece también en los planes SENCE de Instructor (ADR-072). Se propusieron tres composiciones: A (grilla con portada + banda), B (zigzag por bootcamp) y C (línea de tiempo).
- **Decisión (de Felipe, 01-11-2026):**
  - **Composición B:** cabecera alineada a la izquierda y sin foto (rótulo «Instructor Senior», `<h1>` «Talento Digital para Chile», bajada con énfasis y 3 insignias como chips 7.7). Debajo, una **franja en zigzag** (7.8) por bootcamp, 6 en total, con espejo alterno como en Docente (ADR-070). Cada una lleva portada SVG en `<img>` con alt bilingüe, pastilla, h3, texto, etiquetas, «Logros» y «horas | años». Sin AOS ni JavaScript.
  - **Corte:** E100-I01 = estructura, metadatos, cabecera y las 6 franjas con sus 5 SVG; E100-I02 = Logros, comparación completa con `main` y JSON-LD si corresponde.
  - **«2.000 horas»:** nuevo fact `class-hours` (2000, `plus`) en `stats.json`, leído por id (ADR-053).
  - **PF1163:** una sola fuente de horas, que leen Talento Digital y los planes de Instructor; `verify:seo` compara ambas páginas.
  - **Insignia del diploma:** nombre largo, como en Educación (`DESIGN.md` 11.4).
  - **`bootcamp-javascript-v1.svg`:** se copia sin cambios, como los demás (AT-091).
- **Decisión (de implementación):**
  - Colección `talentoDigitalPage` (`src/content/talento-digital/page.json`) con `localized()`; metadatos en `src/content/pages/talento-digital.json` (el loader `glob` pasa los id a minúsculas, por eso el archivo no se llama `talentoDigital.json`; `route` sigue siendo `talentoDigital`). El esquema exige el título literal «Talento Digital para Chile», el marcador `{class-hours}` en ambos idiomas, 3 insignias y 6 bootcamps con id únicos.
  - Horas en `src/data/training-plans.ts` (`TRAINING_PLAN_HOURS`, las de los 5 planes de la página). El plan PF1163 de Instructor gana el campo `plan` y su texto usa `{hours}`; el esquema exige que `plan` y `{hours}` vayan juntos.
  - La insignia del diploma lee su nombre de la entrada `02-diplomado-formacion-laboral` de Educación (`educationEntry`): no se escribe dos veces. A 375 px ocupa 2 renglones sin desbordar (AT-092).
  - `FACT_IDS` pasa a `['bootcamps', 'class-hours']`. La bajada usa la cifra con separador de miles del idioma («2.000» / «2,000»), sin «+», porque el texto ya dice «más de».
  - Las franjas usan `ThemeStripe` con una opción nueva, `labelWithLead`, que suma la bajada («Plan formativo PF1164 · Primera ejecución»…) al nombre accesible, porque hay dos titulares repetidos (Python y JavaScript). `SectionHeader` acepta `leadId`.
  - Portadas en `public/static/img/` con la URL de `main` (AT-043), 1000 × 400 declarados y carga diferida. Íconos nuevos de Material Symbols Light (ADR-063): `verified` y `timer`; el del diploma es `graduation-cap` (`school` en `main`).
  - El texto `en-US` lo redacta el agente y queda por validar por Felipe (ADR-017).
- **Consecuencias:** `DESIGN.md` 11.2 (zigzag disponible para Talento Digital) y una sección 11.9 nueva: bloque en la bitácora (lo edita Felipe, ADR-033). Contenido y código de Instructor cambian (campo `plan` y `{hours}`) sin editar documentos de E90 (ADR-056).
- **Origen:** decisiones de Felipe el 01-11-2026 (E100-I01). **Estado:** Aceptada.

## ADR-075 · `verify:seo`: se retira la lista cerrada de rutas pendientes de ADR-065
- **Contexto:** ADR-065 creó `PENDING_PROFILE_ROUTES`, una lista de rutas de perfil aún inexistentes que el control de enlaces de Experiencia aceptaba, y un control que fallaba si una ruta de la lista ya existía. Con E100-I01 existen las 4 páginas de perfil.
- **Decisión (de Felipe, 01-11-2026):** se eliminan `PENDING_PROFILE_ROUTES` y su verificación de rutas existentes. El control de enlaces de Experiencia queda estricto: todo enlace del `<main>` debe existir en `dist/`.
- **Consecuencias:** sustituye en parte a ADR-065 (la excepción de `verify:seo`); ADR-065 no se edita. El control global de enlaces sigue siendo E170-I04.
- **Origen:** decisión de Felipe el 01-11-2026 (E100-I01). **Estado:** Aceptada.

## ADR-076 · Talento Digital: Logros, insignia del diploma aceptada y sin JSON-LD
- **Contexto:** E100-I02, segunda mitad de la página (corte de ADR-074). La sección «Logros» de `main` tiene el rótulo «Alianzas Estratégicas», un párrafo, 3 logros con ícono y 3 cifras escritas a mano («2.000+ Horas de Clase», «5+ Bootcamps» y «Registro REUF · Más de 150 módulos aprobados»). AT-092 dejó abierta la insignia del diploma, que ocupa 2 renglones a 375 px. `main` no tenía JSON-LD en esta página.
- **Decisión (de Felipe, 02-11-2026):**
  - **AT-092:** la insignia del diploma queda con el nombre largo, en 2 renglones a 375 px.
  - **JSON-LD:** no se agrega, porque `main` no lo tenía; se registra AT-093 para valorarlo después.
  - **Logros**, con la composición B ya elegida (ADR-074): las 3 alianzas en **lista a dos columnas con regla superior** (`DESIGN.md` 11.2, como Desarrollador) y las 3 cifras en una **banda** (7.8) al cierre.
- **Decisión (de implementación):**
  - Datos en `achievements` de `src/content/talento-digital/page.json`. Las cifras se leen por id de `stats.json` (`class-hours`, `bootcamps` y `reuf-modules`, ADR-053) y el esquema exige 3 alianzas y 3 cifras.
  - Encabezado alineado a la izquierda sobre `bg` (h2 «Logros» / «Achievements») con bajada con énfasis. Las alianzas no llevan h3: el texto de `main` es una frase corta y se muestra en Cinzel, sin inventar títulos. Íconos: `terminal` (ya estaba), y `cloud-done` y `record-voice-over`, nuevos, copiados de Material Symbols Light (ADR-063).
  - La banda de cifras es un `dl` sin encabezado visible, con nombre accesible «Logros en cifras» / «Achievements in numbers». El signo va delante y en `--metric-sign` («+2.000», «+5», «+150»), como en el resto del sitio (4.3), no detrás como en `main` («2.000+»). «Registro REUF · Más de 150 módulos aprobados» pasa a la etiqueta «Registro REUF · Módulos aprobados» con la cifra «+150». Se descarta el ícono decorativo `award_star` de esa cifra.
  - Ritmo de fondos: la última franja (`band`) → Logros en `bg` → banda de cifras (`band`) → pie. Sin JavaScript ni AOS (ADR-045).
  - `verify:seo` suma controles de Logros (rótulo, h2, énfasis, 3 alianzas con ícono decorativo y en orden, cifras de `stats.json` dentro de una banda, sin JSON-LD) y los agrega a la paridad es/en.
- **Consecuencias:** cierra E100. `DESIGN.md`: el punto 3 de 11.9 y la fila «Lista a dos columnas» de 11.2 pasan a incluir Talento Digital (bloque en la bitácora; lo edita Felipe, ADR-033). Textos `en-US` por validar (ADR-017).
- **Origen:** decisiones de Felipe el 02-11-2026 (E100-I02). **Estado:** Aceptada.

## ADR-077 · Eventos sale del sitio personal
- **Contexto:** el 02-11-2026, al iniciar E110-I01 («Página de eventos con estado por fecha»), Felipe decide que los eventos ya no se publican en felipecuevas.dev: viven ahora en el sitio de su comunidad, Pulso Devs.
- **Decisión (de Felipe, 02-11-2026):**
  - La página Eventos no se migra. E110-I01 se reconvierte en «Retiro de Eventos» (ADR-056: la iteración no estaba cerrada, así que se reescribe en lugar de agregar una nueva).
  - `/eventos`, `/eventos.html`, `/es/eventos/` y `/en/events/` responden **404**, sin redirección.
  - Por ahora no se enlaza a Pulso Devs desde el sitio.
  - No se agrega JSON-LD `Event`: BL-03 queda descartado y AT-038 sin objeto.
- **Decisión (de implementación):**
  - Se retiran la opción «Eventos» / «Events» de `nav-items.ts` (navbar de escritorio y menú móvil), la clave `events` de `src/i18n/routes.ts` y `nav.events` de `src/i18n/ui.ts`. El pie no la tenía. `verify:seo` no tenía controles de eventos. El ícono `event` se conserva: lo usa la relatoría de Instructor.
  - El menú Comunidad queda con Foro y Recursos.
- **Sustituye en parte a:**
  - **ADR-008 / D-08** (y `DESIGN.md` 2.1): las opciones de menú ya no son «exactamente las mismas» del sitio actual; Comunidad pierde Eventos.
  - **ADR-044:** la comunidad conserva foro y recursos, ya no eventos.
  - **ADR-048:** el mapa de rutas deja de tener el par `/es/eventos/` ↔ `/en/events/`; pasa a 11 páginas navegables más privacidad.
  - También ADR-007 (13 épicas de página) y ADR-018 (estado de eventos en el cliente) en lo que tocan a eventos. Ninguno de esos ADR se edita.
- **Consecuencias:** el sitio pasa de 14 a 13 páginas por idioma (26 en total). E180-I01 no escribe 301 para `/eventos`: documenta el 404. AT-039 se resuelve por esta decisión. `DESIGN.md` 2.1, 7.2 (menú móvil: «Comunidad» con 2 opciones) y 7.9 se ajustan con el bloque de la bitácora `2026-11-02_E110-I01.md` (lo edita Felipe, ADR-033). Cierra E110.
- **Origen:** decisión de Felipe el 02-11-2026 (E110-I01). **Estado:** Aceptada.

## ADR-078 · Foro: composición A, Giscus diferido por idioma y aviso de transparencia
- **Contexto:** E120-I01. ADR-036 pide definir y validar el patrón de la página al inicio de su épica. `main:foro.html` tiene cabecera, 3 pasos, 4 categorías y la conversación de Giscus (repo `ffelipecuevasc/comunidad`, categoría «Dudas por ruta», término `foro-general`) con idioma fijo `es` (AT-027), spinner giratorio, AOS y un aviso que prometía «sin rastreo de terceros».
- **Decisión (de Felipe, 02-11-2026):**
  - El foro se queda en este sitio, con el mismo repo de Giscus y el hilo `foro-general` en `/es/foro/` y `/en/forum/` (ADR-022). Se conservan los identificadores públicos de `main`.
  - **Composición A**, sin patrones nuevos: cabecera alineada a la izquierda (`bg`) → banda (7.8) con 3 pasos, 3 columnas desde 1.024 px → categorías en grilla 2 × 2 sin foto (`bg-alt`) → «Conversación» con aviso, panel de Giscus y enlace a GitHub (`bg`).
  - Paso 2: «Ocho reglas breves» (AT-094).
  - Aviso: «La conversación se aloja en GitHub Discussions y se muestra con Giscus (código abierto, sin publicidad). Al cargarla, tu navegador se conecta a giscus.app y a GitHub.», con hueco para enlazar a la política de privacidad (ADR-035). La meta description no dice «sin rastreo de terceros».
  - No se migran Eventos ni Discord (ADR-044, ADR-077), AOS (ADR-045) ni el spinner giratorio (`DESIGN.md` 8): el marcador de carga es estático.
- **Decisión (de implementación):**
  - Colección `forumPage` (`src/content/forum/page.json`) con `localized()`; metadatos en `src/content/pages/forum.json`. El esquema exige 3 pasos y 4 categorías, y que un paso con enlace use `{link}` en ambos idiomas. Identificadores de Giscus en `src/data/giscus.ts` (públicos, no secretos).
  - `src/scripts/giscus.ts`: inyecta `client.js` con IntersectionObserver y margen de 400 px (sin él, de inmediato); retira el marcador al aparecer el iframe; `data-lang` por página; tema en vivo observando la clase `.dark` de `<html>` y enviando `setConfig` por `postMessage` (también al cargar el iframe). Temas de `main`: `light` y `transparent_dark`.
  - Panel `surface` con alto mínimo de 520 px para no desplazar el contenido. Sin JavaScript, un `<style>` dentro de `<noscript>` oculta el panel y se muestra un bloque con enlace a las discusiones.
  - El hueco de la política es la prop opcional `privacy` de `Conversation.astro`; E155-I01 la pasa desde las dos páginas.
  - Íconos nuevos de Material Symbols Light (ADR-063), copiados del tarball npm de `@iconify-json/material-symbols-light` 1.2.98 sin instalarlo: `account-circle` (outline), `rule` (sin variante outline) y `forum` (outline).
  - Sin JSON-LD, como en `main`. `verify:seo` suma controles de estructura, metadatos, Giscus, `<noscript>`, ausencia de claves privadas y paridad es/en (602 comprobaciones).
  - El texto `en-US` lo redacta el agente y queda por validar por Felipe (ADR-017).
- **Consecuencias:** cierra E120 y AT-027. `DESIGN.md` 11.2 (banda y grilla simétrica disponibles para el Foro) y sección 11.9 nueva: bloque en la bitácora `2026-11-02_E120-I01.md` (lo edita Felipe, ADR-033). E170-I03: la CSP debe permitir `giscus.app` en `script-src` y `frame-src`. Con Giscus cargado, el panel crece con los comentarios: CLS medido de 0,051 a 375 px y 0,013 a 1.280 px (bajo 0,1, ADR-015).
- **Origen:** decisiones de Felipe el 02-11-2026 (E120-I01). **Estado:** Aceptada.

## ADR-079 · Recursos: bóveda mixta con una sola ruta con progreso
- **Contexto:** al iniciar E130-I01, el 03-11-2026. En `main` la página era «solo rutas» (decisión D-07 del sitio antiguo, en `static/js/rutas.js`: las rutas reemplazaban al catálogo filtrable). Había 4 rutas (`desarrollo-web-ia`, `python`, `empleabilidad` y `java`), 33 recursos y un hilo de Giscus por ruta. El `<title>` decía «Rutas de Aprendizaje» y el `<h1>`, «Bóveda de Recursos» (AT-037).
- **Decisión (de Felipe, 03-11-2026):**
  - La página pasa de «solo rutas» a **bóveda mixta**: una ruta con progreso, solo `desarrollo-web-ia` (pasos 9 al 33, como en `main`: el «34» del pedido no existe), y los demás recursos agrupados por temática, sin progreso: Empleabilidad (1, 3), Python (2, 4, 5, 6, 7) y Java (8). **Sustituye a D-07** del sitio antiguo en esta página.
  - Las rutas `python`, `empleabilidad` y `java` dejan de existir como rutas; sus recursos siguen en la bóveda. Sus hilos de Giscus (`ruta-python`, `ruta-empleabilidad` y `ruta-java`) dejan de mostrarse en el sitio y siguen en GitHub.
  - La ruta reutiliza el Giscus de E120 con el hilo `ruta-desarrollo-web-ia`, igual en es y en (ADR-022).
  - **Corte:** E130-I01 = página, modelo y ruta («Bóveda mixta: página, modelo y ruta Web & IA»); E130-I02 = recursos 1 al 8, archivos en `public/static/recursos`, aviso de idioma, peso visible y JSON-LD («Bóveda mixta: temáticas, descargables y JSON-LD»). La épica y las dos iteraciones se reescriben (ADR-056).
  - Los 10 archivos locales de la ruta se copian en E130-I01 (AT-095).
  - AT-037: título y `<h1>` «Bóveda de recursos» (`en-US`: «Resource vault»).
  - **Artículos:** el modelo y el diseño prevén el tipo «artículo», sin páginas ni contenido. Backlog BL-09, posterior al cutover.
- **Decisión (de implementación):**
  - `rutas-progreso` conserva el formato `{"ruta": [ids]}`; la página lee y escribe solo `desarrollo-web-ia`, relee la clave antes de escribir y nunca borra otras claves. Un id que ya no es paso se ignora al contar y no se borra. «Reiniciar progreso» quita solo los pasos de la ruta. `?ruta=desarrollo-web-ia` lleva a la ficha de la ruta; otro valor se ignora.
  - Colecciones `resources` (`items.json`, loader `file`, id = id de `main`) y `resourcesPage`. Formatos `pdf`, `video`, `link`, `repo`, `template` y `article`; dificultades `basic`, `intermediate` y `advanced`. Cada recurso lleva `stage` (ruta) o `theme` (bóveda), nunca ambos.
  - Se conserva el buscador de `main` dentro de la ruta. Casillas, contadores, barra y buscador nacen `hidden` y los muestra el script: sin JavaScript la ruta se lee completa con sus enlaces.
  - Colores de formato y dificultad solo de tokens: ícono de formato en `icon` y dificultad con 3 marcas en `accent` / `border-strong` más su nombre en texto (los colores rojo, verde y amarillo de `main` no existen en la paleta, `DESIGN.md` 4.1).
  - La sección de Giscus del Foro pasa a ser un componente común (`GiscusSection`) con el término como prop.
  - Íconos nuevos de Material Symbols Light (ADR-063): `pdf`, `play-circle`, `link`, `description`, `flag`, `checklist`, `schedule`, `restart`, `search` y `more-horiz`.
  - El texto `en-US` lo redacta el agente y queda por validar por Felipe (ADR-017).
- **Consecuencias:** cierra AT-028 y AT-037; registra AT-095 y BL-09. ADR-007 no cambia (la página sigue siendo una épica). `verify:seo` suma 95 controles (697 en total).
- **Origen:** decisiones de Felipe el 03-11-2026 (E130-I01). **Estado:** Aceptada.

## ADR-080 · Recursos: composición A (ficha en banda y línea de tiempo por etapas)
- **Contexto:** ADR-036 pide validar la composición al inicio de la épica. Se propusieron 3, todas con patrones de `DESIGN.md` 11.2: **A**, ficha de la ruta en banda y pasos en línea de tiempo por etapas, con temáticas en grilla simétrica; **B**, zigzag con una franja por etapa y temáticas en mosaico; **C**, dos columnas con ficha pegajosa y temáticas en zigzag.
- **Decisión (de Felipe, 03-11-2026):** **composición A.** Cabecera alineada a la izquierda (`bg`) → banda (7.8) con la ficha de la ruta (resumen, `dl` «Qué logras / Conocimientos previos / Duración estimada», progreso y «Reiniciar progreso») → «Pasos de la ruta» en **línea de tiempo compacta** (`bg`): un hito por etapa (marcador de 44 px con el número de la etapa, h3 «Etapa N» + título y contador), y sus pasos en lista ordenada con numeración de corrido, en bloques `surface` con borde izquierdo de 2 px (`border-strong`; `gold` al completar) → hilo de Giscus de la ruta (`bg`) → temáticas en **grilla simétrica de tarjetas** sobre `bg-alt` (E130-I02).
- **Consecuencias:** `DESIGN.md` 11.2 (banda, línea de tiempo y grilla simétrica disponibles para Recursos) y una sección nueva de Recursos en 11: bloque en la bitácora `2026-11-03_E130-I01.md` (lo edita Felipe, ADR-033).
- **Origen:** elección de Felipe el 03-11-2026 (E130-I01). **Estado:** Aceptada.

## ADR-081 · Recursos: temáticas en grilla por grupo y peso como dato
- **Contexto:** E130-I02 (ADR-036) pidió 3 composiciones para las temáticas, coherentes con la composición A (ADR-080): **1**, grilla por grupo (un h3 por temática y sus tarjetas); **2**, una sola grilla con filtro por temática (solo con JavaScript); **3**, una columna por temática con lista compacta. También había que decidir el grupo del recurso 8, que en `main` estaba en las rutas Python y Java.
- **Decisión (de Felipe, 03-11-2026):**
  - **Composición 1.** Sección «Más recursos» (`bg-alt`) después del hilo de la ruta, con encabezado 7.5 a la izquierda. Debajo, un h3 por temática (Cinzel 1,3 rem con el número de recursos al lado, oculto a lectores de pantalla) y sus tarjetas `surface` con contorno `border`, en grilla de 1, 2 y 3 columnas (desde 768 y 1.024 px). Cada tarjeta lleva los chips de la ruta, un h4, la descripción y el enlace. Sin progreso ni JavaScript.
  - Grupos: Empleabilidad (1, 3), Python (2, 4, 5, 6, 7) y Java (8). **El recurso 8 va solo en Java.**
  - El id 34 no se migra: existe solo en la copia antigua de la rama.
- **Decisión (de implementación):**
  - Los chips y el enlace pasan a componentes comunes (`ResourceChips` y `ResourceAction`) que usan la ruta y las temáticas.
  - Junto a cada descarga local: tipo y peso en `text-soft` de 14 px («PDF · 6,0 MB» en es-CL, «PDF · 6.0 MB» en en-US, base 1.024) y, en /en/, «In Spanish» (AT-034). Lo mismo vale para los 10 pasos locales de la ruta.
  - El peso se guarda como dato (`bytes` en `items.json`, obligatorio para `/static/` y prohibido para lo externo), porque el proyecto no tiene tipos de Node para leer el archivo al compilar y no se agregan dependencias. `verify:seo` compara cada `data-bytes` con el archivo en `dist/`.
  - Los 5 archivos de los recursos 1 al 8 se copian desde `main` con la misma URL, idénticos en bytes (AT-043).
  - Temáticas en `page.json` (`themes.groups`, en orden); el build falla si un recurso apunta a una temática inexistente o si una queda vacía.
- **Consecuencias:** cierra AT-034 (para Recursos) y la parte de recursos de AT-043; registra AT-096 y AT-097. `DESIGN.md` 11.2 y la sección de Recursos, con el bloque de la bitácora `2026-11-03_E130-I02.md` (lo aplica Felipe, ADR-033).
- **Origen:** elección de Felipe el 03-11-2026 (E130-I02). **Estado:** Aceptada.

## ADR-082 · Recursos: JSON-LD `Course` solo para la ruta
- **Contexto:** `main:recursos.html` tenía un `ItemList` de 3 `Course`, uno por ruta (python, empleabilidad y java, con `CourseInstance` en línea de 8 horas). No incluía `desarrollo-web-ia`. ADR-079 retiró esas 3 rutas. La iteración pedía evaluar `Course` solo para la ruta, `ItemList` u omitirlo (ver AT-093).
- **Decisión (del agente, dentro del alcance de E130-I02):**
  - Un solo bloque `Course` para la ruta `desarrollo-web-ia`, con `@id` `<canonical>#ruta-desarrollo-web-ia`, `url` con `?ruta=desarrollo-web-ia`, `name` y `description` en el idioma de la página, `teaches` y `coursePrerequisites` desde la ficha, `inLanguage: "es"` en ambas versiones (los materiales están en español), `isAccessibleForFree`, `provider` e `instructor` como el `Person` de la portada por `@id`, y `CourseInstance` en línea con `courseWorkload` `PT8H`.
  - Sin `ItemList`: con una sola ruta no aporta, y las temáticas son materiales sueltos, no un curso.
  - Se usa `coursePrerequisites` (la propiedad de schema.org); `main` escribía `coursePrerequisite`, que no existe.
- **Consecuencias:** `verify:seo` valida la estructura del bloque (743 controles en total). El validador de schema.org y la prueba de resultados enriquecidos de Google los pasa Felipe.
- **Origen:** E130-I02, 03-11-2026. **Estado:** Aceptada.
- **Sustituida en parte por ADR-157** (28-12-2026): el valor de `inLanguage` del `Course`.

## ADR-083 · Contacto: composición A, constante de la política y carga diferida de terceros
- **Contexto:** E140-I01. ADR-036 pide validar la composición al inicio de la épica; ADR-035 dejaba la constante de versión de la política en E140-I02, pero el formulario de I01 ya debe enviarla. Se propusieron 3 composiciones con patrones de `DESIGN.md` 11.2: **A**, banda con los canales y formulario + Calendly en dos columnas; **B**, ficha pegajosa con los canales y Calendly en banda aparte; **C**, línea de tiempo de tres pasos.
- **Decisión (de Felipe, 03-11-2026):**
  1. **Composición A.** Cabecera alineada a la izquierda (`bg`) → banda (7.8) «Canales directos» / «Canales de contacto» con los canales de `main` → sección `bg-alt` con el formulario en 7 columnas (panel `surface` con la ficha de ubicación y tiempo de respuesta) y Calendly en 5 desde 1.024 px; una columna bajo esa medida.
  2. **Constante única de versión de la política** en `src/data/privacy-policy.ts` (`PRIVACY_POLICY_VERSION`, formato AAAA-MM-DD, hoy `2026-11-03`). La define E140-I01; E140-I02 y E155-I01 la importan. Sustituye en ese punto a ADR-035 (que la asignaba a E140-I02); ADR-035 no se edita.
  3. El formulario envía por POST JSON a `/api/contacto` (E140-I02) los campos de `main` más `consentimiento`, `versionPolitica` e `idioma`. Si falla, el error se anuncia en una región `role="status"` asociada al botón con `aria-describedby`, y el botón sigue activo.
  4. ADR-035 se aplica tal cual: checkbox obligatorio, botón siempre activo (nunca `disabled`), error bajo cada campo con ícono y `aria-describedby`, y foco en el primer error.
  5. El checkbox enlaza a `/es/privacidad/` y `/en/privacy/`, que publica E155-I01. `verify:seo` los acepta como **excepción temporal** (`PENDING_ROUTES`) que E155-I01 debe retirar.
  6. **Calendly se carga al hacer clic** en «Cargar el calendario», con aviso de servicio externo y enlace directo siempre visible (cierra la parte de Calendly de AT-024).
  7. **Turnstile se carga al primer foco** en el formulario (o al enviar). Sin JavaScript el formulario se ve, el navegador valida y un aviso ofrece el correo y LinkedIn; no se deshabilitan campos como en `main`.
  8. AT-097 se valora en E170. La migración a Node 26 (BL-02) se hace en **E190-I01**.
- **Decisión (del agente, dentro del alcance):** Discord no está entre los canales (ADR-044): son 4 (correo, LinkedIn, GitHub y REUF). Las preguntas de la ronda de composición mostraban 5 por error; se corrigió antes del cierre. Los textos del formulario viven en el diccionario (`contactForm` en `src/i18n/ui.ts`); el resto, en `src/content/contact/page.json`. Sin dependencias nuevas.
- **Consecuencias:** `DESIGN.md` 11.2 (banda disponible para Contacto) y una sección nueva 11.12 Contacto: bloque en la bitácora `2026-11-03_E140-I01.md` (lo edita Felipe, ADR-033). E140-I02 importa la constante en vez de definirla. `verify:seo` suma los controles de Contacto (829 en total). Inglés por validar por Felipe (ADR-017).
- **Origen:** elección de Felipe el 03-11-2026 (E140-I01). **Estado:** Aceptada.

## ADR-084 · Función de contacto: Worker propio solo para /api/*
- **Contexto:** E140-I02 y AT-029. La función de `main` (`functions/api/contacto.js`) usa el formato de Pages Functions; ADR-037 dejó el Worker `felipecuevas-dev` solo con assets y sin `main`. El formulario de E140-I01 envía JSON a `/api/contacto` con el contrato de ADR-083.
- **Decisión (de Felipe, 06-11-2026):**
  1. **Worker propio solo para `/api/*`:** un archivo de entrada, `src/worker/index.ts`, que atiende `/api/contacto` y responde 404 JSON al resto de `/api/*`. `assets.run_worker_first` se limita a `["/api/*"]`: todo lo demás lo sirven los assets estáticos sin pasar por el Worker. No se usa la carpeta `functions/`. Felipe aplica a mano el bloque de `wrangler.jsonc` (`main` y `assets`) que está en la bitácora `2026-11-06_E140-I02.md` (ADR-033).
  2. No se instala `wrangler`: ya es devDependency desde E10-I09 (4.153.0), así que no hizo falta un ADR de dependencia.
  3. Tras un envío correcto el cliente redirige a la ruta `thankYou` del mapa (`/es/agradecimiento/`, `/en/thank-you/`). Hasta E150-I01 esa ruta da 404 y se acepta (AT-099). No se crea ni se adelanta la página.
- **Decisión (del agente, dentro del alcance):**
  - `src/worker/contact.ts` valida en el servidor: solo POST (405 con `Allow`), mismo origen si llega `Origin` (403), `Content-Type: application/json` (415), cuerpo de hasta 16 KB (413), campos de texto obligatorios con los topes del formulario (nombre 120, correo 254, asunto 150, mensaje 5.000), correo con el mismo patrón del cliente, `consentimiento === true` y `versionPolitica === PRIVACY_POLICY_VERSION` (importada de `src/data/privacy-policy.ts`, sin redefinirla). Errores en el idioma de `idioma` (o del `Referer`), con `{ ok: false, error }`.
  - Turnstile se verifica con `siteverify` antes de entregar (403 si falla). El correo sale por la misma API de correo de Cloudflare y el mismo remitente de `main` (el proveedor no cambia) e incluye la evidencia del consentimiento: versión de la política y fecha y hora en `America/Santiago` y en UTC. Asunto y nombre sin saltos de línea (evita inyección de cabeceras).
  - Registros solo con códigos (`rejected_consent`, `turnstile_rejected`, `email_rejected status=…`, `config_missing <nombres>`), sin datos personales. Respuestas con `Cache-Control: no-store` y `X-Content-Type-Options: nosniff`.
  - Secretos que Felipe configura en el panel, sin valores en el repositorio: `CF_ACCOUNT_ID`, `CF_EMAIL_TOKEN`, `TURNSTILE_SECRET_KEY` y `CONTACTO_DESTINO`. Si falta alguno, responde 500 con el error de entrega.
  - El Worker vive en `src/worker/` para que `astro check` y ESLint lo revisen; Astro no lo compila (no está en `src/pages/`) y Wrangler lo empaqueta en el despliegue. `.wrangler/` se agrega a `.gitignore`.
- **Consecuencias:** resuelve AT-029. Completa ADR-037 (que dejaba el Worker sin `main`); ADR-037 no se edita. `verify:seo` suma 12 controles (841 en total). La prueba de envío real en la preview la hace Felipe tras aplicar el bloque de `wrangler.jsonc`, cargar los secretos y autorizar el hostname de workers.dev en Turnstile (AT-100). La CSP de E170-I03 debe permitir `challenges.cloudflare.com` y `calendly.com`.
- **Origen:** decisión de Felipe el 06-11-2026 (E140-I02). **Estado:** Aceptada.

## ADR-085 · El Worker devuelve a los assets todo lo que no es /api/*
- **Contexto:** E140-I03 y AT-102. ADR-084 supuso que, con `run_worker_first: ["/api/*"]`, el Worker solo recibiría `/api/*`. En la preview, Cloudflare también le entrega toda URL que no existe en `dist/`, y el Worker respondía 404 JSON en lugar de la página 404 del sitio.
- **Decisión:** se agrega `"binding": "ASSETS"` en `assets` de `wrangler.jsonc` (lo aplica Felipe, ADR-033). `src/worker/index.ts` atiende `/api/contacto`, responde 404 JSON solo en `/api` y `/api/*`, y para todo lo demás devuelve `env.ASSETS.fetch(request)`, con lo que vuelve a aplicar `not_found_handling: "404-page"`. Tipos propios (`AssetsBinding`, `WorkerEnv`), sin `@cloudflare/workers-types`.
- **Consecuencias:** complementa ADR-084 (no lo edita): sigue sin usarse `functions/` y los assets existentes se sirven sin pasar por el Worker. `verify:seo` ejecuta el Worker con `ASSETS` simulado (5 controles, 846 en total). Sin el binding, las rutas inexistentes darían 500: código y bloque se aplican juntos. Resuelve AT-102.
- **Origen:** prueba de Felipe en la preview y prompt de E140-I03, 06-11-2026. **Estado:** Aceptada.

## ADR-086 · Agradecimiento: composición B «Confirmación centrada» y ruta interna
- **Contexto:** E150-I01 y AT-099. ADR-036 pide validar la composición de cada página al inicio de su épica. La página confirma el envío del formulario de Contacto (ADR-083) y debe ser `noindex, follow` y quedar fuera del sitemap.
- **Decisión (de Felipe, 06-11-2026):** composición **B «Confirmación centrada»**: encabezado centrado de `DESIGN.md` 7.5 con el rótulo «Contacto» (`en-US`: «Contact»), ícono de sobre de contorno (`mail`, 7.14, color `icon`, decorativo), `<h1>`, texto, botón primario «Volver al inicio» y botón secundario «Enviar otro mensaje» (a Contacto), todo centrado sobre `bg`, sin tarjeta, sin animación de entrada y sin colores nuevos. Se conserva el texto actual (respuesta en 24-48 horas); no se replican el verde ni `icon-animate` del sitio antiguo. El `en-US` lo redacta el agente y Felipe lo valida (ADR-017).
- **Decisión (del agente, dentro del alcance):**
  1. **`noindex, follow`:** `Seo` y `BaseLayout` suman la opción `follow`; con `noindex` sola sigue saliendo `noindex, nofollow` (la muestra de diseño no cambia).
  2. **Fuera del sitemap:** `thankYou` pasa de `routes` a `internalRoutes` de `src/i18n/routes.ts`, que es el mecanismo existente para páginas «noindex, fuera del sitemap y de la navegación». Aún no hay sitemap en el proyecto (lo genera E180-I02) y no se agrega ninguna dependencia. `getRoute`, `routePaths` y `getEquivalentPath` siguen resolviéndola, así que la redirección del formulario y el selector de idioma no cambian. E180-I02 arma el sitemap solo con `routes`: 11 rutas × 2 = 22 URL.
  3. **Rutas con barra final** (`/es/agradecimiento/`, `/en/thank-you/`), idénticas a `data-thank-you` del formulario, que no se tocó.
  4. **`SectionHeader`** suma el slot opcional `after-kicker` para poner el ícono entre el rótulo y el `<h1>`, sin cambiar sus usos actuales.
  5. **Textos y metadatos en el diccionario** (`thankYou` en `src/i18n/ui.ts`), no en la colección `pages`, cuyo esquema exige una clave de `routes`. Sin JSON-LD, sin AOS y sin JavaScript. Imagen Open Graph de la portada, con su texto alternativo por idioma.
  6. Título en minúsculas de oración («¡Mensaje enviado!»), como el resto del sitio; ícono de 56 px, el tamaño del sitio antiguo.
- **Consecuencias:** `DESIGN.md` suma el patrón «Confirmación centrada» (11.2), la nota del slot en 7.5 y la sección 11.13: el bloque está en la bitácora `2026-11-07_E150-I01.md` y lo aplica Felipe (ADR-033). Cierra AT-099 y AT-030 en su parte de agradecimiento; registra AT-103 (`noindex` frente al `Disallow` de `robots.txt`, para E180-I02). Inglés por validar por Felipe.
- **Origen:** elección de Felipe el 06-11-2026 y prompt de E150-I01. **Estado:** Aceptada.

## ADR-087 · Privacidad: composición A «Documento con índice», indexable y texto solo con hechos
- **Contexto:** E155-I01, ADR-035 y AT-047. ADR-036 pide validar la composición al inicio de la épica y `DESIGN.md` no fijaba ninguna para esta página. Se propusieron tres con piezas existentes: **A**, documento con índice lateral; **B**, resumen en banda y tarjetas por tratamiento; **C**, texto continuo de una columna. Ni la iteración ni el sitio actual traen texto de política.
- **Decisión (de Felipe, 07-11-2026):**
  1. **Composición A «Documento con índice»:** cabecera alineada a la izquierda (7.5) con la ficha de versión y vigencia; debajo, índice de anclas y secciones con h2. Desde 1.024 px el índice va a la izquierda, pegajoso bajo la barra; bajo esa medida va arriba.
  2. **Indexable y en el sitemap:** sin `noindex`, `privacy` queda en `routes` (11 rutas × 2 = 22 URL para E180-I02).
  3. **Texto solo con hechos del sitio:** describe únicamente lo que el código hace; sin plazos de conservación, base legal, domicilio ni lista de derechos, que agrega el especialista (BL-08, AT-105). La página declara que es informativa y no asesoría legal.
  4. **Versión:** `PRIVACY_POLICY_VERSION` sube a la fecha del texto, `2026-11-07`; la página muestra «Versión» y «Vigente desde» con ese valor. El formulario y el Worker la importan de la misma constante, así que no hay valores desfasados.
- **Decisión (del agente, dentro del alcance):**
  - Reparto de la retícula: índice en 4 columnas y texto en 8 (en la propuesta se mostró 5 y 7; 4 y 8 deja el texto en 62 caracteres sin desperdiciar ancho).
  - 8 secciones, en este orden: responsable, datos que recibe el sitio (incluye el alojamiento en Cloudflare), formulario, Turnstile, Calendly, Giscus y GitHub, almacenamiento local y versión y cambios. Cada tercero enlaza a su propia política; los enlaces externos abren en pestaña nueva con aviso.
  - El texto vive en `src/content/privacy/page.json` (colección `privacyPage` con paridad y `id` únicos); los metadatos, en `src/content/pages/privacy.json`. La versión no se escribe en ningún archivo de contenido: `verify:seo` lo comprueba.
  - **Enlace a la política:** sexto enlace de `footer-links.ts` (todas las páginas, y la 404 de E160 lo hereda) y enlace por defecto en el aviso de `GiscusSection`, que sirve al Foro y a la ruta de Recursos (el hueco de ADR-078 se llena en el componente común y no por página). La navbar no cambia.
  - `PENDING_ROUTES` de `verify:seo` queda vacía (cumple ADR-083) y se suman controles de la política, del pie y de los avisos.
- **Consecuencias:** complementa ADR-035 y ADR-083 sin editarlos. `DESIGN.md` suma 11.2, 7.9 (sin cambios: ya decía 6 enlaces) y la sección 11.14: el bloque está en la bitácora `2026-11-07_E155-I01.md` y lo aplica Felipe (ADR-033). Cierra AT-047 en lo técnico; registra AT-104 y AT-105. E180-I02 debe incluir las dos rutas en el sitemap. Inglés por validar por Felipe (ADR-017).
- **Origen:** elección de Felipe el 07-11-2026 (E155-I01). **Estado:** Aceptada.

## ADR-088 · 404: composición A «Confirmación centrada», ruta interna y componente compartido
- **Contexto:** E160-I01, AT-003 y AT-004. ADR-036 pide validar la composición al inicio de la épica. Se propusieron tres sobre la base de ADR-086: **A**, confirmación centrada con ícono; **B**, cifra «404» tipográfica; **C**, centrada más destinos frecuentes.
- **Decisión (de Felipe, 11-11-2026):** composición **A «Confirmación centrada»** (la misma pieza de Agradecimiento): rótulo «Error 404» (`en-US`: «Error 404») entre reglas doradas, ícono `search` de 56 px en `icon`, `<h1>` «Página no encontrada» («Page not found»), texto de `main:404.html` y dos botones: primario «Volver al inicio» («Back to home») y secundario «Contactar» («Contact»). Sin animación de entrada, sin colores nuevos y sin JavaScript propio.
- **Decisión (de Felipe, 09-11-2026):** el botón de idioma lleva a la 404 del otro idioma (`/es/404/` ↔ `/en/404/`); la 404 es `noindex, follow` y va fuera del sitemap (ruta interna); title, description, canonical, hreflang y OG propios en ambos idiomas.
- **Decisión (del agente, dentro del alcance):**
  1. `notFound: { es: '/es/404/', en: '/en/404/' }` va en `internalRoutes` (mismo mecanismo que ADR-086). `routeKeyFromPath('/404/')` devuelve `notFound`, de modo que el selector de idioma de la 404 de la raíz lleva a `/en/404/` y no a la portada.
  2. La 404 de la raíz (`src/pages/404.astro`) es la misma página en español; su `canonical` apunta a `/es/404/`.
  3. La composición pasa a un componente común, `CenteredMessage` (`src/components/ui/`), que usan Agradecimiento (`ThankYou`) y la 404 (`NotFound`). Se comprobó que las medidas de Agradecimiento no cambian.
  4. Textos y metadatos en el diccionario (`notFound`); los de `es-CL` salen de `main:404.html`. Todos los enlaces son rutas absolutas del mapa (AT-004); el logotipo es el componente `Logo` del layout (AT-003).
- **Consecuencias:** `DESIGN.md` suma 11.15 y la fila «Confirmación centrada» de 11.2 (bloque en la bitácora `2026-11-11_E160-I01.md`, lo aplica Felipe, ADR-033). Cierra AT-003 y AT-004; registra AT-106. Inglés por validar por Felipe (ADR-017).
- **Origen:** elecciones de Felipe del 09-11-2026 y del 11-11-2026 (E160-I01). **Estado:** Aceptada.

## ADR-089 · 404 de idioma: archivo `404.html` mediante un script posterior al build
- **Contexto:** E160-I01. La iteración dice «según la plataforma de ADR D-14»: D-14 es la decisión de plataforma y quedó resuelta por **ADR-037** (Cloudflare Workers con assets estáticos; P-01 sustituida), con `not_found_handling: "404-page"` ya en `wrangler.jsonc`. No hay contradicción: solo era una mención desactualizada y no se necesita cambio de plataforma. Según la documentación de Cloudflare (página de generación de sitios estáticos, 25-08-2026), `404-page` sirve «the nearest `404.html`» con estado 404 y solo se documenta ese nombre. La prueba del build en una copia aparte mostró que Astro 7.4.2 genera `dist/404.html` para `src/pages/404.astro`, pero `dist/es/404/index.html` y `dist/en/404/index.html` para las de idioma.
- **Decisión (de Felipe, 11-11-2026):** un **script posterior al build**, `scripts/place-404.mjs`, mueve `dist/es/404/index.html` a `dist/es/404.html` y lo mismo en `en`, y se ejecuta desde el script `build` de `package.json` (`astro build && node scripts/place-404.mjs`). No se cambia `build.format` ni la configuración de Astro, no se agregan dependencias y no se toca `wrangler.jsonc`.
- **Decisión (de Felipe, 09-11-2026):** `/es/404/` y `/en/404/` pueden responder 200 si se piden directo; se acepta y se documenta (AT-107).
- **Decisión (del agente, dentro del alcance):** el script falla (código 1) si falta `dist/404.html` o alguna de las dos fuentes, y borra la carpeta solo si queda vacía. `verify:seo` comprueba que existan los tres `404.html`, que no queden las carpetas y que el script `build` lo ejecute. Rutas descartadas: `404.html.astro` (genera una carpeta `404.html/`), un endpoint `404.html.ts` con la API Container (genera el archivo, pero sin la hoja de estilos global enlazada, lo que repetiría AT-004), `build.format: 'file'` (global) y un hook en `astro.config.mjs`.
- **Consecuencias:** complementa ADR-037, ADR-084 y ADR-085 sin editarlos: con el binding `ASSETS`, el Worker devuelve la 404 más cercana a toda ruta que no sea `/api/*`, y según la documentación las navegaciones del navegador ni siquiera invocan al Worker con `compatibility_date` ≥ 2025-04-01 (hoy `2026-10-23`). La ruta `/x` cae en la 404 de la raíz (español) y `/es/x/y/z` en la de `/es/`. Registra AT-107 y AT-108. **No verificado:** el comportamiento real en Cloudflare (la búsqueda del «más cercano» es deducción del diagrama de la documentación); lo prueba Felipe en workers.dev.
- **Origen:** decisiones de Felipe del 09-11-2026 y del 11-11-2026 (E160-I01). **Estado:** Aceptada.

## ADR-090 · E170: reparto de la épica, E170-I05 «Limpieza técnica», orden de ejecución y herramientas de medición
- **Contexto:** E170-I01 (11-11-2026). El archivo de la iteración mezclaba la auditoría de accesibilidad con cuatro limpiezas técnicas (AT-079, AT-080, AT-081 y AT-089) que no son accesibilidad, y su alcance hablaba de «26 páginas (13 × 2)», cifra que no coincide con el sitio actual (Eventos salió por ADR-077). ADR-056 manda que los ajustes transversales vayan a E170 y que las iteraciones se agreguen al final de su épica sin renumerar.
- **Decisión (de Felipe, 11-11-2026):**
  1. **E170-I01 queda solo con accesibilidad:** AT-060, AT-065, AT-082, AT-086, AT-098 (valorar), AT-056, la legibilidad de Josefin Sans 300 (ADR-041) y la verificación de AT-054.
  2. **Se crea E170-I05 «Limpieza técnica»** (P1, S) con AT-079, AT-080, AT-081 y AT-089. El plan pasa de 63 a 64 iteraciones.
  3. **Orden de ejecución de la épica: I01, I05, I02, I03, I04.** Los IDs no se renumeran; I05 se ejecuta segunda.
  4. **Superficie medida: 26 URL** (22 indexables, Agradecimiento ×2 y `/es/404` y `/en/404` sin barra final, AT-109), en móvil y escritorio.
  5. **Medición automática con `scripts/psi.mjs`:** sin dependencias, con `fetch` nativo y la API de PageSpeed Insights (categoría accesibilidad). La clave se lee solo de `process.env.PSI_API_KEY`: no se pide, no se imprime y no se escribe en archivos; si falta, el script se detiene. PSI mide el tema claro (el de un visitante sin preferencia guardada).
  6. **Herramienta de reglas (aprobada por Felipe el 12-11-2026):** `pa11y@10.0.0` con `--runner axe` (axe-core 4.13), ejecutada con `pnpm dlx` y versión fija, sin tocar `package.json` y sin ADR de dependencia, porque no es una dependencia del proyecto (ADR-026). Versión verificada en el registro de npm con `pnpm view` el 11-11-2026 (publicada el 09-10-2026; Node `^22.13 || >=24`). Se usa el Chrome local del equipo de Felipe (`PUPPETEER_SKIP_DOWNLOAD=1` y `PUPPETEER_EXECUTABLE_PATH`), de modo que no se descarga Chromium; si falla con Chrome o Puppeteer, se consulta antes de descargar uno. Se aplica a las 22 URL indexables en tema claro y oscuro y, además, a Educación con el diálogo abierto y a Contacto con los errores del formulario visibles. Los scripts de la corrida viven en el scratchpad de la sesión, no en el proyecto.
  7. **Tema oscuro en la herramienta:** se fuerza con el propio botón de apariencia sobre un perfil temporal de Chrome (guarda `theme` en `localStorage`), porque el flag `--blink-settings=preferredColorScheme` no activó `.dark`. Así el tema carga oscuro antes de pintar y no hay transiciones de color que ensucien la medición.
  8. **AT-065 (decisión de Felipe, 12-11-2026):** el cursor del titular del hero no se dibuja bajo 640 px; en escritorio no cambia nada y no hay CLS. El ajuste de `DESIGN.md` 7.4 va como bloque en la bitácora (ADR-033).
  9. **AT-056 (decisión de Felipe, 12-11-2026):** la muestra de tokens se retira en E190-I03 y no se corrige su destello; ver ADR-091.
  10. **AT-098 (decisión de Felipe, 12-11-2026):** cerrado sin token de error. En el recorrido con NVDA distingue con claridad el campo con error del campo con foco, y la prueba automática da 0 violaciones.
  11. **Josefin Sans 300 (decisión de Felipe, 12-11-2026): opción A.** Se mantiene el peso (ADR-041 sin cambio) y la combinación 300, 16 px o menos y `text-soft` queda prohibida hacia adelante (`DESIGN.md` 5.3, ya aplicado). La verificación posterior halló un solo caso vivo, la frase del pie (AT-115), que Felipe decidió corregir pasándola a `text-muted`; confirmado en la preview el 12-11-2026.
- **Consecuencias:** complementa ADR-056 sin editarlo. Actualiza epica.md, el README de `_planificacion/` y `registro-log.md`. Los AT-079, AT-080, AT-081 y AT-089 pasan a «Resuelve: E170-I05» (también en `auditoria-tecnica.md`). La re-medición con PSI y la repetición de pa11y se hacen sobre la preview publicada con el push de Felipe (`89b637f`), porque la preview solo refleja lo publicado; la primera pasada de pa11y se corrió sobre el build local (`pnpm preview`). Los AT de esta iteración son AT-110 a AT-115. **E170-I01 se cerró el 12-11-2026 con pa11y + axe sobre la preview (versión `d0539e7d`, commit `3bd3e13`): 56 corridas, 0 violaciones.** ADR-090 y ADR-091 quedan completos y Aceptados, sin pendientes.
  12. **Verificación de enlaces y paridad (decisión de Felipe, 13-11-2026, E170-I04):** scripts propios sin dependencias y sin linkinator: `scripts/verify-links.mjs` (`pnpm verify`) y `scripts/check-i18n.mjs` (`pnpm check:i18n`), sobre `dist/`. No agrega dependencia, así que no necesita ADR nuevo (ADR-026). Los enlaces externos no se consultan por red (AT-124).
- **Origen:** prompt de E170-I01 reescrita (11-11-2026) y decisiones de Felipe del 12-11-2026 y del 13-11-2026. **Estado:** Aceptada.

## ADR-091 · La muestra de tokens se retira en E190-I03 y queda fuera de las auditorías de E170
- **Contexto:** E170-I01, AT-056. ADR-042 creó una muestra interna de tokens en `/es/muestra-diseno/` y `/en/design-sample/` (`noindex, nofollow`) y encargó a E180-I02 excluirla del sitemap. Su script quita `.dark` de `<html>` después del primer pintado y puede destellar en oscuro (AT-056). Arreglarlo en línea sumaría otro script al CSP de E170-I03.
- **Decisión (de Felipe, 12-11-2026):**
  1. La muestra **se retira del sitio en E190-I03** (antes del cutover): páginas `src/pages/es/muestra-diseno.astro` y `src/pages/en/design-sample.astro`, su componente y la ruta interna en `src/i18n/routes.ts`, con sus controles de `verify:seo` si los hubiera.
  2. **No se corrige el destello** de AT-056.
  3. Mientras exista, la muestra **queda excluida de las auditorías de E170** (accesibilidad, rendimiento, cabeceras y enlaces) y, como ya decía ADR-042, fuera del sitemap (E180-I02).
- **Decisión (del agente, dentro del alcance):** anotar el retiro en `E190-I03` y la exclusión en `E180-I02`, y registrar la decisión en AT-056 (Aceptado, resuelve E190-I03). La muestra no se tocó en E170-I01 y E170-I01 no la midió.
- **Consecuencias:** sustituye en parte a ADR-042 (la muestra deja de ser una herramienta permanente); ADR-042 no se edita más que su estado. Los tokens siguen verificados por la tabla de `DESIGN.md` 4.4 (AT-055). E190-I03 debe comprobar que ninguna ruta o enlace depende de la muestra al retirarla.
- **Origen:** decisión de Felipe el 12-11-2026 (E170-I01). **Estado:** Aceptada.

## ADR-092 · Política de seguridad de contenido (CSP) estricta con hashes y cabeceras de seguridad
- **Contexto:** E170-I03, AT-023 y AT-024. El sitio no publicaba cabeceras de seguridad. `_headers` funciona de forma nativa con assets estáticos en Workers (ADR-037) y lo pega Felipe (ADR-033). Los terceros reales, derivados del código y comprobados con Chromium, son Turnstile, Calendly y Giscus.
- **Decisión (de Felipe, 13-11-2026):**
  1. **CSP estricta, sin `Report-Only`.**
  2. **Scripts en línea con hash exacto** en `script-src 'self'` y **sin `'unsafe-inline'` ni `'unsafe-eval'` en scripts**; `style-src` con `'unsafe-inline'`. No se mueve el script anti-parpadeo del tema.
  3. El contenido de `public/_headers` se entrega completo en la bitácora de E170-I03 y lo pega Felipe; el agente no toca `_headers`.
  4. HSTS y la configuración de la zona quedan fuera de esta iteración.
- **Decisión (del agente, dentro del alcance):**
  - Orígenes (derivados de `src/data/contact.ts`, `src/data/giscus.ts` y `src/scripts/*.ts`, y confirmados con una corrida en Chromium sobre las 26 URL): `script-src` suma `https://challenges.cloudflare.com` (Turnstile), `https://assets.calendly.com` (widget de Calendly) y `https://giscus.app` (cliente de Giscus); `frame-src` suma `https://challenges.cloudflare.com`, `https://calendly.com` y `https://giscus.app`; `connect-src` es `'self'` más `https://challenges.cloudflare.com`; `style-src` suma `https://assets.calendly.com` y `https://giscus.app` (Giscus inyecta `default.css`); `img-src` es `'self' data:` más `https://assets.calendly.com` (los íconos con `mask` usan `data:` en el CSS). El resto: `default-src 'self'`, `font-src 'self'`, `object-src 'none'`, `base-uri 'self'`, `form-action 'self'`, `frame-ancestors 'none'` y `upgrade-insecure-requests`.
  - Otras cabeceras: `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy` con cámara, micrófono, geolocalización, pagos, USB y `browsing-topics` desactivados, `X-Content-Type-Options: nosniff`, y `Cache-Control: public, max-age=31536000, immutable` en `/_astro/*` (archivos con hash).
  - `verify:seo` compara los hashes de la CSP con los scripts en línea del `dist/` (sin falta ni sobra, y sin `unsafe-inline` en scripts). Mientras no exista `public/_headers`, informa «pendiente» y no falla. `HEADERS_FILE` permite revisar otro archivo. Si cambia un script en línea (el del tema o el del perfil del hero, por ejemplo), el control falla y lista los hashes esperados.
- **Consecuencias:** cada cambio a un script en línea exige actualizar el hash en `public/_headers` (AT-119). Al retirar la muestra de tokens en E190-I03 (ADR-091) sobrará un hash. El HTML de la 404 y de todas las páginas queda cubierto por `/*`. Las respuestas del Worker (`/api/*`) ya llevan `X-Content-Type-Options` y `Cache-Control: no-store` desde `src/worker/contact.ts`. No hay dependencias nuevas.
- **Origen:** decisión de Felipe el 13-11-2026 (E170-I03). **Estado:** Aceptada. La verificación en la preview es de Felipe.
## ADR-093 · Redirecciones 301 de las URL antiguas: reglas estáticas, destinos con barra final y un solo salto
- **Contexto:** E180-I01, AT-005, AT-031 y AT-043. El sitio antiguo servía 13 .html en la raíz con rutas limpias y variantes .html, además de /comunidad. Cloudflare admite 2.000 reglas estáticas, 100 dinámicas y 1.000 caracteres por regla, con 302 por defecto.
- **Decisión (de Felipe, dicha por el desarrollador, 14-11-2026):**
  1. **Un solo salto:** cada URL antigua va directo a su destino final; /comunidad y /comunidad.html van directo a /es/foro/, sin pasar por /foro.
  2. **Sin regla** para /eventos ni /eventos.html (404, ADR-077) ni para /static/... (misma ruta, AT-043).
- **Decisión (del agente, dentro del alcance):**
  - **Destinos con barra final** (/es/educacion/), porque es la URL canónica (ADR-047); sin ella Cloudflare sumaría otro salto.
  - **/index.html lleva regla** hacia /es/; no es lo mismo que /, que corresponde a E180-I03.
  - **Solo reglas estáticas con 301 explícito:** 23 (/index.html, 10 páginas × 2 variantes y /comunidad × 2), sin comodines.
  - **pnpm check:redirects** (scripts/check-redirects.mjs, sin dependencias) valida el archivo y, con --base, las respuestas de la preview.
- **Consecuencias:** al agregar una página con URL antigua hay que sumar sus dos reglas. No toca _headers ni wrangler.*. Sin dependencias nuevas. Complementa ADR-019, ADR-020 y ADR-077 sin editarlos.
- **Origen:** decisión de Felipe el 14-11-2026 (E180-I01). **Estado:** Aceptada. La verificación en la preview dio 448 de 448 el 14-11-2026. Sustituida por ADR-098 en lo de `/` (que sí lleva regla) y en lo de los destinos con barra final (`/sitemap.xml` va a un archivo) (15-11-2026).

## ADR-094 · Sitemap bilingüe generado por un endpoint propio y robots.txt sin Disallow
- **Contexto:** E180-I02, AT-030, AT-103, AT-106 y AT-109. La iteración preveía `@astrojs/sitemap` (3.7.4, que exigía ADR), pero esta iteración se ejecuta sin dependencias nuevas, y una integración que lista las páginas generadas incluiría 404, agradecimiento y la muestra de tokens (AT-106). Sintaxis y regla verificadas en la documentación de Google el 14-11-2026 (`localized-versions`, `block-indexing`, `robots_txt`) y en sitemaps.org.
- **Decisión (del agente, dentro del alcance; Felipe puede objetar):**
  1. **Endpoint propio** `src/pages/sitemap.xml.ts`, estático, armado solo con `routes` (11 páginas × 2 idiomas = 22 URL). Lo que vive en `internalRoutes` queda fuera sin lista aparte. Sin dependencias.
  2. **hreflang en el sitemap:** cada `<url>` lleva `xhtml:link rel="alternate"` con `es-CL` y `en-US`, incluida ella misma (Google exige listarse a sí misma) y recíprocas.
  3. **Sin `lastmod`, `changefreq` ni `priority`:** son opcionales y no hay una fecha de modificación real por página (`lastmod` debe ser real; el de `main` estaba desactualizado, AT-030).
  4. **Sin `x-default` y sin `/`:** son de E180-I03 (ADR-019). Las páginas ya emiten `x-default`; el sitemap no (AT-130).
  5. **`public/robots.txt`:** `User-agent: *`, `Allow: /` y `Sitemap:` con URL absoluta; **sin `Disallow`**. Google no lee un `noindex` en una página bloqueada por `robots.txt`; es la opción (a) de AT-103. Agradecimiento y las 404 quedan con `noindex, follow`.
  6. **`verify:seo`** compara el sitemap con las páginas del `dist/` sin `noindex` (22), la canónica y los `hreflang` de cada página, la reciprocidad y el `robots.txt` (176 controles nuevos).
- **Consecuencias:** al agregar una página en `routes` entra sola al sitemap. Si Felipe prefiere `@astrojs/sitemap`, hay que registrar un ADR que sustituya a este. No toca `_headers`, `_redirects` ni `wrangler.*`. Complementa ADR-019, ADR-035 y ADR-087 sin editarlos.
- **Origen:** E180-I02, 14-11-2026. **Estado:** Sustituida por ADR-095 (14-11-2026).
## ADR-095 · Sitemap con @astrojs/sitemap (sustituye a ADR-094)
- **Contexto:** E180-I02b. Felipe decidió el 14-11-2026 usar la integración oficial en lugar del endpoint propio de ADR-094. AGENTS.md exige un ADR para toda dependencia nueva. Verificado el 14-11-2026: última versión **3.7.5** (`pnpm view @astrojs/sitemap dist-tags.latest`, publicada el 13-11-2026 según el informe de la lectura web), sin `peerDependencies`, con dependencias `zod ^4.6.7` y `sitemap ^10.0.0`; el changelog no menciona Astro 7, así que la compatibilidad se comprobó en la práctica (build y `pnpm check` correctos con Astro 7.4.2). Documentación: genera `sitemap-index.xml` y `sitemap-0.xml`, no emite `x-default` y admite `filter` y `serialize`.
- **Decisión (de Felipe, 14-11-2026):** usar `@astrojs/sitemap`. **Es la única dependencia nueva de esta iteración.**
- **Decisión (del agente, dentro del alcance):**
  1. **Versión exacta `3.7.5`** en `dependencies` (como `astro`), instalada con `pnpm add -E`. Arrastra `sitemap@10.0.0` y `@types/sax` (y reordena en el lockfile las variantes que dependen de `@types/node@26.6.6`).
  2. **Configuración en `astro.config.mjs`:** `i18n` (es → es-CL, en → en-US), `filter` que deja fuera `/`, `/404/` y todo `internalRoutes` (404, agradecimiento y muestra de tokens), y **`serialize`** que fija las alternativas desde `routes`. Sin `lastmod`, `changefreq`, `priority` ni `x-default`.
  3. **Por qué `serialize`:** con solo `i18n` y `filter` la integración empareja idiomas cambiando el segmento de la ruta y solo logra las alternativas en las 3 páginas con el mismo slug (`/en/`, `instructor`, `talento-digital`); las 8 con slug traducido (`/en/contact/` ↔ `/es/contacto/`) salían sin alternativas. `serialize` es opción oficial de la misma integración y toma los pares del mapa de rutas (ADR-020), única fuente.
  4. **Archivos:** `sitemap-index.xml` y `sitemap-0.xml` (22 URL y 44 alternativas). Se retira `src/pages/sitemap.xml.ts`. `public/robots.txt` apunta a `https://felipecuevas.dev/sitemap-index.xml`, sin `Disallow` (AT-103).
  5. **`pnpm-workspace.yaml`:** `pnpm add` agregó `minimumReleaseAgeExclude: ['@astrojs/sitemap@3.7.5']` porque la versión tenía un día de antigüedad (AT-133).
  6. **`verify:seo`** lee el índice y cada sitemap que enumera, y mantiene todos los controles de ADR-094 (1149 de 1149).
- **Consecuencias:** la URL `/sitemap.xml` del sitio antiguo deja de existir (AT-132). `x-default` y `/` siguen siendo de E180-I03 (AT-130). Si una versión futura de la integración cambia el formato, `verify:seo` falla. Mantiene ADR-019, ADR-035 y ADR-087 sin editarlos.
- **Origen:** decisión de Felipe el 14-11-2026 (E180-I02b). **Estado:** Aceptada. Sustituye a ADR-094. Sustituida por ADR-096 en lo de la versión y la excepción (14-11-2026) y por ADR-098 en lo de `x-default` (15-11-2026).
- **Sustituida en parte por ADR-155** (28-12-2026): el conjunto de `hreflang` del sitemap (se suman `es` y `en`).
## ADR-096 · `@astrojs/sitemap` 3.7.5 sin excepción de antigüedad (sustituye a ADR-095 en lo de la versión y la excepción)
- **Contexto:** E180-I02c. ADR-095 (punto 5) aceptó que pnpm agregara `minimumReleaseAgeExclude` para la 3.7.5, publicada el 13-11-2026 y con menos de un día al instalarla. Felipe decidió el 14-11-2026 (dicho por el desarrollador) cumplir el filtro de antigüedad sin excepción.
- **Verificado el 15-11-2026:**
  - Fechas de publicación (`pnpm view @astrojs/sitemap time`): 3.7.5 el 13-11-2026 18:57 UTC, 3.7.4 el 31-08-2026, 3.7.3 el 26-05-2026, 3.7.2 el 26-03-2026.
  - El filtro por defecto de pnpm es `minimumReleaseAge` de 1440 minutos (1 día), según su documentación; el proyecto no lo redefine. A la hora de la prueba, la 3.7.5 tenía unos 2.740 minutos.
  - En una copia temporal fuera del repo, `pnpm install --lockfile-only` resolvió `@astrojs/sitemap@3.7.5` y todo su árbol con `minimumReleaseAge: 1440` explícito (modo estricto) y falló con `minimumReleaseAge: 4000` (`ERR_PNPM_NO_MATURE_MATCHING_VERSION`), así que la prueba discrimina.
  - Quitada la excepción, `pnpm install --frozen-lockfile` en el proyecto dice que el lockfile cumple las políticas de cadena de suministro (532 entradas).
- **Decisión (de Felipe, dicha por el desarrollador, 14-11-2026):** sin excepción de antigüedad.
- **Decisión (del agente, dentro del alcance):**
  1. **Versión: se mantiene `3.7.5` exacta.** Es la más reciente y ya cumple el filtro; no hace falta bajar a la 3.7.4. Sin `^` ni `~`.
  2. **Se elimina `minimumReleaseAgeExclude`** de `pnpm-workspace.yaml` (AT-133 resuelto).
  3. El resto de ADR-095 sigue vigente: `filter`, `serialize` con las alternativas desde `routes`, sin `x-default` ni `/`, `robots.txt` hacia `sitemap-index.xml` y los controles de `verify:seo`.
- **Consecuencias:** `package.json`, el lockfile, `sitemap-index.xml`, `robots.txt` y el `dist/` no cambian. Como el valor por defecto de `minimumReleaseAge` es no estricto, pnpm podría aceptar en silencio una versión inmadura (AT-135). Complementa ADR-003 y ADR-095 sin editar su texto.
- **Origen:** decisión de Felipe el 14-11-2026 (E180-I02c). **Estado:** Aceptada. Sustituye a ADR-095 en lo de la versión y la excepción.
## ADR-097 · `minimumReleaseAge: 1440` declarado en `pnpm-workspace.yaml` (estricto)
- **Contexto:** E180-I03, AT-135, ADR-003 y ADR-096. El proyecto usaba el valor integrado de pnpm, que no es estricto. Lectura de la documentación de pnpm el 15-11-2026 (`https://pnpm.io/settings/dependency-resolution`, leída por un subagente): `minimumReleaseAge` por defecto **1440** minutos; `minimumReleaseAgeStrict` es `true` si `minimumReleaseAge` se configura explícitamente y `false` si no, y el valor integrado es no estricto «por compatibilidad». **Límite de la fuente:** la página no indica desde qué versión de pnpm rige ni muestra una etiqueta de versión, y no pude leer el changelog de 12.15.0 (el `CHANGELOG.md` de GitHub dio 404 y la página de releases llegó truncada). Evidencia propia con pnpm 12.15.0 (verificada): el 14-11-2026 bloqueó `@astrojs/sitemap@3.7.5` con unos 1.000 minutos de antigüedad y el 15-11-2026 la aceptó con unos 2.740, lo que es coherente con 1440.
- **Decisión (de Felipe, dicha por el desarrollador, 15-11-2026):** declarar `minimumReleaseAge: 1440` en `pnpm-workspace.yaml`, sin tocar `minimumReleaseAgeExclude` ni las dependencias.
- **Decisión (del agente, dentro del alcance):** el valor es el mismo que el integrado (1 día); declararlo lo vuelve **estricto**: si ninguna versión del rango cumple, la instalación falla en vez de caer en una versión inmadura. Con el valor declarado y pnpm 12.15.0, en una copia limpia (fuera del repo) `pnpm install --frozen-lockfile --ignore-scripts` instala todo el lockfile; con `4000` la verificación del lockfile falla.
- **Consecuencias:** una instalación o actualización puede fallar durante un día tras publicarse una versión; la solución es esperar, no agregar excepciones (ADR-096). No cambian `package.json`, el lockfile ni las dependencias. No hay ADR que sustituir: complementa ADR-003 y ADR-096.
- **Origen:** E180-I03, 15-11-2026. **Estado:** Aceptada.
## ADR-098 · Raíz `/` y `/sitemap.xml` con 301, y `x-default` en el sitemap (sustituye lo que corresponde de ADR-093 y ADR-095)
- **Contexto:** E180-I03, AT-006, AT-130 y AT-132. ADR-019 manda que `/` responda 301 a `/es/` y que `x-default` apunte a la versión `/es/` de cada página. ADR-093 dejó `/` sin regla («es de E180-I03») y exigía destinos con barra final. ADR-095 dejó el sitemap sin `x-default`. Verificado el 15-11-2026: antes de la regla, `/` respondía 200 con la página de redirección de Astro (`meta refresh`) y `/sitemap.xml` daba 404. Lectura de Google (`localized-versions`, por un subagente): `x-default` es el valor de reserva para idiomas sin coincidencia, pensado para páginas selectoras; la página no describe qué pasa si el sitemap y el HTML difieren.
- **Decisión (de Felipe, dicha por el desarrollador, 15-11-2026):**
  1. Reglas `/ /es/ 301` y `/sitemap.xml /sitemap-index.xml 301` en `public/_redirects`, pegadas por Felipe (ADR-033; commit `c0b2743`).
  2. **`x-default` en el sitemap, opción B:** hacia la versión `/es/` de cada página, igual que las etiquetas del HTML.
- **Decisión (del agente, dentro del alcance):**
  1. **`/` lleva regla** y responde 301 a `/es/` en un solo salto; sustituye a ADR-093 en lo de que `/` no tiene regla. `/index.html` conserva la suya. El `meta refresh` de Astro queda como respaldo.
  2. **`/sitemap.xml` va a `/sitemap-index.xml`** (destino sin barra: es un archivo); es la excepción a «destinos con barra final» de ADR-093. Un solo salto, sin cadenas.
  3. **Conjunto exacto de 25 reglas** (23 + `/` + `/sitemap.xml`): `scripts/check-redirects.mjs` falla si falta una, sobra una o cambia un código o destino; se quita la tolerancia a `/ → /es/` de ADR-093.
  4. **`serialize` de `@astrojs/sitemap`** agrega un tercer enlace `x-default` hacia la versión `/es/`: 22 URL × 3 = 66 enlaces. `verify:seo` exige es-CL, en-US y `x-default` por URL, que `x-default` sea la versión `/es/` y que el conjunto sea igual a los `hreflang` de la página (1194 controles).
  5. **`/` sigue fuera del sitemap** (es un 301).
- **Consecuencias:** `check:redirects` exige hoy 25 reglas; agregar o quitar una exige actualizarlo. El resto de ADR-093 y de ADR-095 sigue vigente. No hay dependencias nuevas.
- **Origen:** decisión de Felipe el 15-11-2026 (E180-I03). **Estado:** Aceptada. Sustituye a ADR-093 en lo de `/` y a ADR-095 en lo de `x-default`.
- **Sustituida en parte por ADR-155** (28-12-2026): los enlaces del sitemap son cinco por URL en vez de tres; `x-default` → `/es/` sigue vigente.
## ADR-099 · Cutover con la política de privacidad vigente; la validación del especialista pasa a BL-08 (sustituye una precondición de ADR-035)
- **Contexto:** E190-I01, AT-105 y BL-08. ADR-035 exige que el texto de la política lo valide un especialista externo antes del cutover. La política vigente es el borrador de E155-I01 (ADR-087): describe solo hechos del sitio y no trae conservación, base legal, domicilio ni derechos de los titulares. El formulario ya exige el checkbox y envía fecha, hora y versión de la política (ADR-035, ADR-084). Estado de la Ley 21.719 según Felipe el 15-11-2026 (dicho por el desarrollador, **no verificado en fuente oficial**; ver bitácora de E190-I01): el Senado aprobó el 28-10-2026 postergar la vigencia al 15-10-2027 y la Comisión de Constitución de la Cámara lo aprobó en general el 05-11-2026 y lo remitió a Hacienda; mientras no se publique como ley rige el 01-12-2026.
- **Decisión (de Felipe, dicha por el desarrollador, 15-11-2026):**
  1. El cutover se hace con la política vigente (E155-I01, `PRIVACY_POLICY_VERSION`).
  2. La precondición de ADR-035 «el texto lo valida un especialista antes del cutover» **queda sustituida**, solo para E190-I01, por «política publicada y consentimiento registrado por el formulario». ADR-035 no se edita; el resto de ADR-035 sigue vigente.
  3. BL-08 pasa a «antes de la entrada en vigencia real de la Ley 21.719».
  4. Antes del cutover, Felipe reconfirma el estado de la ley.
- **Consecuencias:** se ajustan la tarea y el criterio de privacidad de E190-I01 y de la épica E190. Si la ley rige el 01-12-2026 y no se publica la postergación, el riesgo de publicar un texto sin validar lo asume Felipe. Al cambiar el texto, se sube `PRIVACY_POLICY_VERSION` y se mantiene el en-US en paridad (AT-105).
- **Complemento (E190-I01 Fase 2, 15-11-2026, dicho por Felipe; el agente no lo verificó en fuente oficial):** el Senado aprobó la postergación el 28-10-2026; la Comisión de Constitución de la Cámara la aprobó en general el 05-11-2026 y pasó a Hacienda; el Diario Constitucional (opinión, 09-11-2026) dice «no es aún ley», y la ley rige el 01-12-2026 mientras no se publique la postergación. Felipe la reconfirma antes del cutover. La decisión no cambia.
- **Origen:** decisión de Felipe el 15-11-2026 (E190-I01). **Estado:** Aceptada. Sustituye a ADR-035 solo en la precondición de validación previa al cutover.
## ADR-100 · Se mantiene Node 24 hasta después del cutover (BL-02)
- **Contexto:** E190-I01, BL-02 y ADR-027, que agendó la migración a Node 26 antes de E190-I01. Consulta del agente el 15-11-2026, solo en documentación oficial de Cloudflare: la página de la build image de Workers Builds (`https://developers.cloudflare.com/workers/ci-cd/builds/build-image/`, «Last updated Oct 29, 2026») dice que preinstala Node.js **22.23.4 y 24.22.1**, con 24.22.1 por defecto; la versión se elige con `NODE_VERSION`, `.nvmrc` o `.node-version`. **Node 26 no se menciona.** La página de Workers Builds (actualizada el 28-10-2026) no habla de Node y en las entradas del changelog del 11 al 13-11-2026 (la parte leída) no hay ninguna sobre Workers Builds ni Node; el changelog más antiguo no se revisó. (El Tech Lead citó 22.23.2 y 24.18.0 del changelog del 30-07-2026; la página vigente muestra versiones más recientes y confirma que Node 26 no está.) Política de la página: las actualizaciones mayores pasan a la siguiente LTS estable con aviso de 3 meses.
- **Decisión (de Felipe, 15-11-2026, aplicada por el agente según el resultado):** Node 26 no está disponible; el proyecto **mantiene Node 24** (`engines` `24.x`) hasta después del cutover. No se migra en esta iteración y no se toca el despliegue. ADR-027 no se edita.
- **Consecuencias:** BL-02 sigue abierto, ahora como «después del cutover» y condicionado a que Workers Builds ofrezca Node 26; la migración exigirá un ADR que sustituya a ADR-027. Node 24 mantiene soporte de seguridad hasta el 30-04-2028 (ADR-027). Antes de migrar se vuelve a consultar la página de la build image.
- **Origen:** E190-I01 (decisión 1 de Felipe, 15-11-2026). **Estado:** Aceptada. Aplaza lo agendado en ADR-027 sin sustituirla.
## ADR-101 · Procedimiento de cutover: orden, workers.dev, HSTS, Web Analytics y Observability (complementa ADR-037)
- **Contexto:** E190-I02. ADR-037 dejó el plan base (rama de producción a `main`, borrar el CNAME del apex, Custom Domain, `www` con registro de relleno y 301, reversa devolviendo el dominio a Pages). En la documentación oficial de Cloudflare leída el 15-11-2026 (detalle y fechas en `190_epica-cutover/E190-I02-procedimiento-cutover.md`): un Custom Domain no se puede crear sobre un hostname con un CNAME existente; workers.dev solo se apaga con `workers_dev: false` (no hay `noindex` documentado); HSTS admite 1 a 12 meses y `includeSubDomains` deja inaccesibles los subdominios sin HTTPS; Pages despliega cada push a su rama de producción (no verificado qué haría con el código nuevo de `main`).
- **Decisión (de Felipe, dicha por el desarrollador, 15-11-2026):**
  1. **Orden:** ley reconfirmada, pausar Pages (desactivar los despliegues automáticos de producción), merge a `main`, rama de producción de Workers Builds a `main`, liberar el dominio (borrar el CNAME del apex y quitarlo de Pages) y agregar el Custom Domain al Worker, `www` con registro de relleno y 301, y después de ~48 h HSTS y apagado de workers.dev.
  2. **workers.dev (AT-048):** se apaga tras verificar el dominio propio, con `"workers_dev": false` en un commit posterior (~48 h). Reversa: `true`.
  3. **Web Analytics (AT-121):** no se activa en el cutover; si se quiere después, iteración propia con ADR, CSP en `_headers` y nueva versión de la política (ADR-092, ADR-035).
  4. **Observability (AT-123):** no se activa. AT-123 sigue cerrado como «no reproducible»; si reaparecen excepciones, se vuelve a decidir.
  5. **HSTS (AT-122):** en la zona, max-age de 1 mes, sin `includeSubDomains`, sin preload y sin no-sniff; subir a 6 meses tras 2 semanas sin incidentes.
- **Decisión (del agente, dentro del alcance):** la ventana recomendada es un fin de semana temprano en la mañana (hora de Chile), con 2 horas libres y no el día del cambio de vigencia de la ley; los pasos, los tiempos (estimados) y la reversa sin el agente quedan en el procedimiento; `public/_headers` y `public/_redirects` no cambian (la redirección de `www` y HSTS viven en la zona); el único bloque para Felipe es la línea `workers_dev` de `wrangler.jsonc`.
- **Consecuencias:** complementa ADR-037 (agrega pausar Pages y quitar el dominio de Pages antes del Custom Domain). Riesgos abiertos, no verificados: AT-138 (Pages ante el merge), AT-139 (quitar un Custom Domain de Workers y coexistencia con Pages) y AT-140 (hostname de Turnstile). Si el procedimiento cambia tras la lectura conjunta, se registra una entrada nueva que lo sustituya.
- **Complemento (E190-I02, 15-11-2026, lectura conjunta; decisiones de Felipe, dichas por el desarrollador):** (a) el cambio `"workers_dev": false` (paso 9b) se hace en una rama corta posterior al cutover, creada desde `main`, que Felipe mergea y Workers Builds despliega; nunca se commitea directo en `main`. (b) Tras el paso 6 se agrega «Purge Everything» de la caché de la zona (paso 6b), una inferencia del agente no verificada en la documentación. (c) Ventana: sábado 21 o domingo 22-11-2026, temprano; **sin ensayo con subdominio**, directo al apex; AT-139 y AT-140 siguen abiertos y se comprueban en la ventana; la ley (P2) y Turnstile (P4) se cumplen antes.
- **Origen:** decisiones de Felipe el 15-11-2026 (E190-I02). **Estado:** Aceptada. La fecha de la ventana fue sustituida por ADR-104.
## ADR-102 · Retiro del sitio antiguo y de la muestra de tokens; `docs/` se conserva; tag de retorno; listas de ignorar
- **Contexto:** E190-I03. ADR-014 dejó el sitio antiguo en la raíz como referencia hasta E190-I03; ADR-091 decidió retirar la muestra de tokens. Evidencia del 15-11-2026 (grep en `src/`, `scripts/`, `astro.config.mjs`, `package.json`, `wrangler.jsonc`, `eslint.config.js`, `tsconfig.json`): ninguna ruta ni script lee los `*.html`, `static/`, `functions/`, `sitemap.xml`, `robots.txt`, `_redirects` ni `linkinator.config.json` de la raíz; los scripts leen `public/` y `dist/`; `src/worker/` reemplaza a `functions/` (ADR-084). De los 157 archivos de `static/`, 24 están idénticos en `public/static/` (AT-126) y 133 no se sirven por decisión de Felipe del 14-11-2026 (AT-096). La muestra solo se referenciaba entre sí (páginas, `src/components/dev/DesignSample.astro` y la ruta `designSample`).
- **Decisión (de Felipe, dicha por el desarrollador, 15-11-2026):**
  1. **Se retira todo el sitio antiguo y la muestra** con `git rm`: 13 `*.html` de la raíz, `sitemap.xml`, `robots.txt`, `_redirects` y `linkinator.config.json` de la raíz, `functions/`, `static/` (157 archivos) y la muestra (2 páginas, componente y ruta interna). Queda todo en el historial.
  2. **`docs/` se conserva** hasta E190-I04, que registra la línea base nueva (ADR-015); ahí se decide si se mueve o se retira.
  3. **Punto de retorno del código antiguo:** Felipe crea un tag anotado en `main` antes del merge (por ejemplo `sitio-antiguo-2026-11`); el README lo cita.
  4. **AT-129 entra en I03:** se quitan de `eslint.config.js` y `.prettierignore` las entradas del sitio antiguo y se agrega `.wrangler/`.
- **Decisión (del agente, dentro del alcance):** `EXPECTED_PAIRS` de `scripts/check-i18n.mjs` pasa de 13 a 12 (el mapa pierde la muestra); no se tocan `public/_headers`, `AGENTS.md` ni `.claude/` (bloques para Felipe en la bitácora). Lo que cambia en el sitio: 12 páginas por idioma más la 404.
- **Consecuencias:** `main` ya no contiene el sitio antiguo tras el merge; reconstruirlo exige el tag o el historial, y con el despliegue automático de Pages desactivado (ADR-101) no se vuelve a construir solo. La CSP de `public/_headers` conservaba un hash de script en línea que ya no se usaba (AT-141); Felipe lo quitó el 15-11-2026 (commit d853c8e) y `verify:seo` volvió a 1192/1192. Sustituye en parte a ADR-014 (referencia de solo lectura hasta E190-I03).
- **Origen:** decisiones de Felipe el 15-11-2026 (E190-I03). **Estado:** Aceptada.
## ADR-103 · La Ley 21.719 deja de ser precondición del cutover
- **Contexto:** ADR-099 ya decidió salir con la política vigente y llevar la validación del especialista a BL-08. El procedimiento de E190-I02 mantenía P2 (reconfirmar el estado de la Ley 21.719 en fuente oficial, antes de la ventana). El agente no pudo reconfirmarlo en E190-I01 (senado.cl y camara.cl dieron 403, bcn.cl no cargó).
- **Decisión (de Felipe, 15-11-2026, dicha por el desarrollador):** P2 deja de ser precondición. El plazo legal no debe bloquear el sitio; se sale con la política vigente (ADR-099). Felipe abrirá una iteración nueva cuando la ley se publique; BL-08 sigue «antes de la entrada en vigencia real».
- **Consecuencias:** en el procedimiento, P2 queda «cerrada por decisión de Felipe, ADR-103». ADR-099 no se modifica ni se revierte: ADR-103 lo complementa. Riesgo aceptado por Felipe: el sitio sale sin una reconfirmación fechada del estado de la ley.
- **Origen:** decisión de Felipe el 15-11-2026 (preparación de la ventana de E190). **Estado:** Aceptada.

## ADR-104 · Ventana del cutover adelantada al domingo 15-11-2026 (sustituye la fecha de ADR-101)
- **Contexto:** ADR-101 (complemento c) fijó la ventana el sábado 21 o domingo 22-11-2026, temprano en la mañana. P2 dejó de ser precondición (ADR-103) y P4 y el paso 2 ya estaban hechos el 15-11-2026.
- **Decisión (de Felipe, dicha por el desarrollador):** la ventana se adelantó al **domingo 15-11-2026 ~23:30 CLT** (fin ~00:35 del 16-11). El orden, la reversa y el resto de ADR-101 no cambian. El procedimiento ya está **ejecutado en los pasos 1 a 8**; los pasos 9 y 10 siguen pendientes (HSTS y `workers_dev: false` desde ~18-11-2026).
- **Punto de reversa anotado (dicho por Felipe):** Pages `felipe-cuevas-cv`, deployment `5d4464c8-8994-4e6c-bd13-652fc5dcc220` (26-09-2026, `main` en `b49a5bb`); Worker, versión `74f92e49`; DNS exportado aparte; tag `sitio-antiguo-2026-11` = `b49a5bb` (verificado en local por el agente el 16-11-2026; en origin, no verificado desde esta máquina).
- **Consecuencias:** el procedimiento queda con el registro de ejecución. Reversa: al volver `www` a Pages hay que agregarlo de nuevo como dominio del proyecto (hoy no figura, motivo no verificado). Workers Builds no disparó un build por sí solo al cambiar la rama; se usó «Retry build» (versión `5ae7e60e`), y el push a `main` como disparador queda por probar con la rama corta del paso 9b.
- **Origen:** decisión de Felipe, 15-11-2026 (ejecución del cutover E190). **Estado:** Aceptada.

## ADR-105 · Se retira `docs/`; las líneas base viven en `_planificacion/00_producto/linea-base/`
- **Contexto:** ADR-102 conservó `docs/` hasta E190-I04, que registra la línea base nueva (ADR-015). Esa línea base se midió el 16-11-2026 en producción.
- **Decisión (de Felipe, 16-11-2026, dicha por el desarrollador):** se retira `docs/`. Las líneas base viven en `_planificacion/00_producto/linea-base/` (Felipe movió `docs/linea-base` con `git mv`). La de noviembre de 2026 (`2026-11-16/`, sitio Astro en producción) **sustituye a la de agosto de 2026** como referencia de ADR-015; la de agosto queda como histórica.
- **Consecuencias:** complementa ADR-015 y ADR-102 sin editarlos: donde ADR-015 cita `docs/linea-base/2026-08-12/resumen-lighthouse.md`, la ruta actual es `_planificacion/00_producto/linea-base/2026-08-12/resumen-lighthouse.md`. Las bitácoras y las iteraciones históricas conservan la ruta antigua.
- **Origen:** decisión de Felipe el 16-11-2026 (E190-I04). **Estado:** Aceptada.

## ADR-106 · Paso 9b: `workers_dev: false` sin declarar `preview_urls`; AT-100 pospuesto (complementa ADR-101)
- **Contexto:** ADR-101 fijó apagar workers.dev tras verificar el dominio propio (paso 9b) cambiando solo la línea `"workers_dev": true`, lo que dejaba `"preview_urls": false` declarado. Para E200 (aún sin registrar, AT-146) se prevé `"preview_urls": true` con URL de preview por rama, y AT-100 pide retirar workers.dev de Turnstile; ambas cosas chocan (AT-147).
- **Decisión (de Felipe, 23-11-2026, dicha por el desarrollador):**
    - el paso 9b se hace en la rama corta `config-workers-dev-off`, desde `main`, con `"workers_dev": false`, **sin declarar `preview_urls`** (se elimina la línea) y con el comentario de cabecera de `wrangler.jsonc` corregido; el bloque exacto está en `190_epica-cutover/E190-I04-verificacion-post-cutover.md`;
    - con `workers_dev: false`, `preview_urls` queda en `false`: el esquema de Wrangler 4.153.0 lo da por defecto (`node_modules/wrangler/config-schema.json:73-77`) y E200-I01 cita la documentación oficial según la cual toma el valor de `workers_dev` (no contrastada hoy en vivo; ambas lecturas dan `false`);
    - E200-I01 solo deberá agregar `"preview_urls": true`;
    - AT-100 queda **pospuesto**: el hostname de workers.dev sigue autorizado en Turnstile hasta la decisión de E200-I01 (AT-147).
- **Consecuencias:** complementa ADR-101 sin editarlo. El primer ADR libre para E200 es ADR-107: sus 16 ADR (104 a 119 en sus archivos) se renumeran al registrarse (AT-145). El push a `main` de esta rama es la primera prueba del disparador de Workers Builds, que ADR-104 dejó pendiente. Reversa: `"workers_dev": true` por la misma vía (rama corta, merge y despliegue).
- **Resultado (24-11-2026, E190-I04):** `wrangler.jsonc` en `main` (`17135e9`, «E190-I04: apagar workers.dev (9b).») tiene `"workers_dev": false` y no declara `preview_urls` (`wrangler.jsonc:17`); `https://felipecuevas-dev.felipe-cuevas.workers.dev/es/` responde 404 `text/plain` de 17 bytes (verificado por el agente). Felipe dice que el push a `main` disparó el build de Workers Builds sin «Retry build» (2 builds; versión activa `53b3bdd2`, anterior `820f4862`), con lo que el disparador por push queda probado en esa medida (dicho por Felipe, no verificado en el panel). ADR-104 dejaba esa prueba pendiente.
- **Origen:** decisión de Felipe, 23-11-2026 (E190-I04). **Estado:** Aceptada.

## ADR-107 · Épica abierta de ajustes visuales posterior al cutover (sustituye en parte a ADR-056)
- **Contexto:** ADR-056 descartó una épica de arreglos (E165) porque duplicaba a E170 y las épicas de página seguían abiertas. Con el cutover hecho (merge `d58393c`, 15-11-2026), todas las épicas de página están cerradas, el sitio está en producción y Felipe encuentra ajustes visuales transversales y por página.
- **Decisión (de Felipe, 16-11-2026; reconfirmada el 24-11-2026 en E200-I01):**
    - Se crea **E200 · Ajustes visuales** (`200_epica-ajustes-visuales/`). E200-I00 registra la épica y renumera sus ADR; E200-I01 es estructural; desde E200-I02, una iteración por tema transversal o por página.
    - Las iteraciones cerradas y sus bitácoras no se editan (se mantiene de ADR-056).
    - La épica queda **abierta** hasta que Felipe la cierre de forma expresa, registrado en `registro-log.md`.
    - Todo ajuste se aplica en `es-CL` y `en-US`.
    - Rama de trabajo `ajustes-visuales`, **rama larga** creada desde `main` con autorización expresa de Felipe en la fase 2 de E200-I01 (nunca se trabaja en `main`); merge a `main` por lotes que Felipe aprueba en la preview; tras cada merge, Felipe actualiza la rama desde `main`.
- **Sustituye en parte:** ADR-056 en «No se crea una épica de arreglos», solo para el trabajo posterior al cutover.
- **Consecuencias:** el plan pasa a 21 épicas y 79 iteraciones (E200-I00 a E200-I14); el contador crece con cada iteración que se agregue a E200. La rama larga es una excepción a «ramas cortas» de `AGENTS.md` (sección 2): Felipe actualiza `AGENTS.md` con el bloque de la bitácora de E200-I01 (ADR-033). Los ADR de E200 se numeran de ADR-107 a ADR-122 (AT-145; tabla en `epica.md`).
- **Origen:** decisión de Felipe, 16-11-2026 (E200-I01; numeración fijada por E200-I00). **Estado:** Aceptada.

## ADR-108 · URL de preview por rama y workers.dev apagado (complementa ADR-101 y ADR-106)
- **Contexto:** sin preview, cada merge a `main` sale directo a producción. `wrangler.jsonc` tiene `"workers_dev": false` (paso 9b de E190, hecho en E190-I04) y no declara `preview_urls`, que por eso queda en `false` (`node_modules/wrangler/config-schema.json:73-77`, según ADR-106). La documentación oficial de Cloudflare (leída el 16-11-2026) indica que `preview_urls` toma el valor de `workers_dev` si no se declara y que las preview URL solo existen en workers.dev; se vuelve a leer en la fase 2 de E200-I01.
- **Decisión (de Felipe, 16-11-2026):** `"workers_dev": false` y `"preview_urls": true` explícito. Los builds de ramas que no son producción se activan en Workers Builds (control de ramas del panel, que ejecuta Felipe). El cambio de `wrangler.jsonc` llega a `main` por una rama corta (ADR-101, ADR-033), no al final de E200.
- **Consecuencias:** cada rama tiene su URL `<rama>-felipecuevas-dev.felipe-cuevas.workers.dev`, pública para quien tenga el enlace (nombre exacto según el panel). Si la preview no trae `noindex`, o si manda correos reales, o si Turnstile no la cubre, Felipe decide entre aceptar el riesgo, un destino de prueba, un widget aparte, validar el `hostname` en el Worker o protegerla con Cloudflare Access (ADR nuevo en cada caso): tareas 5b y 5c de E200-I01, que además deciden AT-100 y AT-147. El paso 9b de E190 ya estaba cerrado.
- **Origen:** E200-I01, decisión de Felipe, 16-11-2026. **Estado:** Aceptada. **Pendiente de aplicar:** el bloque de `wrangler.jsonc` (lo pega Felipe; verificación en la fase 2).

## ADR-109 · Navegador para los agentes: Playwright MCP
- **Contexto:** la revisión visual de E200 exige estados que una captura estática no muestra (hover, foco, cambio de tema e idioma) en varios anchos. Felipe pidió que el agente revise solo con un navegador.
- **Decisión (de Felipe, 16-11-2026):** Playwright MCP declarado en `.mcp.json` de la raíz (servidor `playwright`), en versión exacta que cumpla `minimumReleaseAge` (ADR-097), ejecutado con `pnpm dlx` (ADR-003). No se agrega a `package.json` ni al lockfile. Los permisos los agrega Felipe en `.claude/settings.json` (ADR-033): el servidor entra en `enabledMcpjsonServers`, sus herramientas en `allow` con `mcp__playwright__*` y las que ejecutan código o tocan archivos en `ask`, que prevalece sobre `allow`.
- **Consecuencias:** el agente revisa en local y en la URL de rama con la matriz de la épica; las capturas no se versionan. Antigravity usa su navegador propio con la misma matriz. Una herramienta distinta exige un ADR nuevo. La versión exacta del servidor, los nombres reales de sus herramientas y si en Windows hace falta `cmd /c` se registran al probarlo en la fase 2 de E200-I01; si no funciona, se registra un AT y decide Felipe.
- **Resultado (E200-I01 fase 2, 24-11-2026):** `.mcp.json` declara `pnpm dlx @playwright/mcp@0.0.85` (publicada el 09-11-2026, 14,8 días de antigüedad, cumple `minimumReleaseAge`) con `--browser chrome` (usa el Chrome instalado: no descarga navegadores), `--isolated`, `--headless` y `--output-dir .playwright-mcp` (ignorado por git). `claude mcp list` lo da `✔ Connected` con `pnpm` directo: **no hace falta `cmd /c`** en esta máquina (un `spawn` crudo de Node sí falla con `ENOENT`, pero Claude Code resuelve `pnpm.CMD`). `enabledMcpjsonServers: ["playwright"]` surte efecto. El servidor trae 25 herramientas; los nombres de las que ejecutan código o leen archivos son `browser_evaluate`, `browser_run_code_unsafe`, `browser_file_upload` y `browser_drop`; **no existen** `browser_run_code` ni `browser_install` (AT-154: el bloque de permisos de la fase 1 usaba esos nombres). `package.json` y el lockfile no cambiaron. Una captura con `filename` se guarda en el directorio actual, no en `--output-dir`: se usa sin `filename` o con una ruta dentro de `.playwright-mcp/`.
- **Origen:** E200-I01, decisión de Felipe, 16-11-2026. **Estado:** Aceptada.

## ADR-123 · Worker Previews con bloque `previews` vacío, `preview_urls: false` en experimento y prueba del formulario en E200-I13 (sustituye en parte a ADR-108)
- **Contexto:** E200-I01 fase 2 (P-06). El panel usa Worker Previews (`npx wrangler preview`), no las Version URLs en que se basó ADR-108. Con `"preview_urls": true`, las versiones de producción quedaron públicas en workers.dev (AT-155). Los dos builds de preview de `ajustes-visuales` fallaron con «Your Wrangler configuration is missing a previews block» (AT-156); la documentación (Previews > Configuration, 22-09-2026) dice que el bloque «is required, but it can be empty». Las previews no heredan secretos, variables ni bindings de producción.
- **Decisión (de Felipe, 24-11-2026):**
    - `wrangler.jsonc` suma `"previews": {}` y pasa a `"preview_urls": false` explícito, por una rama corta desde `main` (ADR-033); el bloque exacto está en la bitácora `2026-11-24_E200-I01.md`.
    - Es un **experimento**: si la preview de `ajustes-visuales` funciona y las URL de versión (`53b3bdd2`, `820f4862`, `b4a0ae27`) dejan de responder, queda retirado `"preview_urls": true` (se completa este ADR con el resultado); si no, Felipe vuelve a decidir con las opciones de P-06.
    - La prueba de Turnstile y del formulario real (tareas 5b y 5c de E200-I01) pasa a E200-I13, porque las previews no heredan secretos. AT-100 sigue pospuesto.
- **Sustituye en parte:** ADR-108 en `"preview_urls": true` y en la premisa de que la URL de rama es una Version URL; la decisión del 24-11-2026 sobre las tareas 5b y 5c en E200-I01. Se mantienen de ADR-108: `"workers_dev": false`, la preview por rama en workers.dev y el cambio por rama corta. ADR-108 no se edita.
- **Consecuencias:** el formulario no se puede probar en una preview mientras no tenga secretos propios (`wrangler preview secret put`, de Felipe). Las previews son públicas y llevan `noindex` según la documentación. Que `preview_urls: false` no apague también las URL de las previews es una incógnita: la documentación no lo dice y se verifica en la parte B de E200-I01.
- **Resultado parcial (E200-I01 fase 2 parte B, 24-11-2026):** en `main` desde `00400eb` (verificado con `git`). Las URL de versión de producción dejaron de responder (AT-155 resuelto). La URL esperada de la preview de `ajustes-visuales` también da 404 `text/plain` de 17 bytes, la misma respuesta que todo el subdominio del Worker: no se sabe si falló el build, si la preview tiene otro nombre o si `"preview_urls": false` apagó también las URL de las previews. Falta el estado y la URL del panel (Felipe). El experimento sigue abierto.
- **Origen:** P-06, decisión de Felipe, 24-11-2026 (E200-I01). **Estado:** Aceptada (experimento en curso).

## ADR-124 · `"preview_urls": true` solo durante E200, con bloque `previews` vacío (sustituye a ADR-123 en `preview_urls`)
- **Contexto:** resultado del experimento de ADR-123 (E200-I01 fase 2, 24-11-2026). Con `"preview_urls": false` en `main` (`00400eb`), las URL de versión de producción dan 404 (AT-155), pero las Worker Previews tampoco tienen URL: el panel muestra «No URLs enabled» y los builds de preview de `ajustes-visuales` pasan («Ready») sin URL (dicho por Felipe). Con `true` existen las dos en workers.dev, públicas y con `noindex` (verificado antes en vivo para las URL de versión; para las previews, según la documentación). `"previews": {}` sigue siendo obligatorio (AT-156).
- **Decisión (de Felipe, 24-11-2026, P-06):**
    - `wrangler.jsonc` vuelve a `"preview_urls": true` y conserva `"previews": {}`, **solo durante E200**, por una rama corta desde `main` (ADR-033); el bloque exacto está en la bitácora `2026-11-24_E200-I01.md` («Fase 2, parte A2»).
    - **Riesgo aceptado:** las URL de versión de cada despliegue de producción y las de las previews son públicas en workers.dev, con `X-Robots-Tag: noindex`, y sirven el mismo sitio público. Las URL de versión usan los recursos de producción (secretos incluidos). **Sin verificar:** cómo responde `/api/*` en esas URL; se mide en la parte B de E200-I01 solo con GET y OPTIONS, sin enviar el formulario.
    - **Al cerrar E200** se apaga `preview_urls` (`false` o se quita la clave) por una rama corta, y se comprueba que las URL de versión vuelvan a 404. Es tarea de cierre de la épica (`epica.md`).
- **Sustituye:** ADR-123 en `"preview_urls": false` (el experimento terminó: con `false` no hay previews). Se mantienen de ADR-123: `"previews": {}`, el traslado de 5b y 5c a E200-I13 y que las previews no heredan secretos. Se mantienen de ADR-108: `"workers_dev": false`, la preview por rama y el cambio por rama corta. ADR-108 y ADR-123 no se editan.
- **Consecuencias:** AT-155 pasa a «aceptado hasta el cierre de E200». AT-100 sigue pospuesto (las URL de versión usan Turnstile de producción con el hostname `workers.dev`); se decide en E200-I13 o al cerrar E200. Si la parte B muestra que `/api/*` responde de forma riesgosa en las URL de versión, Felipe vuelve a decidir (Cloudflare Access u otra opción de P-06).
- **Resultado (E200-I01 parte B, 24-11-2026, verificado con `curl`):** en `main` desde `67bf3c7`. La preview `ajustes-visuales-felipecuevas-dev.felipe-cuevas.workers.dev` responde 200 en `/es/` y `/en/` con `X-Robots-Tag: noindex`; las URL de versión `53b3bdd2`, `820f4862` y `b4a0ae27` volvieron a 200 (la versión de la preview, `07cd21a5`, también tiene URL). **Incógnita de `/api/*` cerrada:** GET y OPTIONS a `/api/contacto` dan 405 `Allow: POST` con `Cache-Control: no-store` y sin cabeceras CORS, igual en la preview, en `b4a0ae27` y en producción; no exponen datos. El POST en una URL de versión usa los secretos de producción y queda dentro del riesgo aceptado. La no herencia de secretos en la preview no se ve en solo lectura (405 antes de leerlos): se comprueba en E200-I13.
- **Origen:** P-06, decisión de Felipe, 24-11-2026 (E200-I01). **Estado:** Aceptada (vigente hasta el cierre de E200).

## ADR-110 · Transición de tema con barrido diagonal (View Transitions)
- **Contexto:** E200-I02. El cambio entre tema claro y oscuro era instantáneo. Felipe entregó el 16-11-2026 un efecto de barrido diagonal con la API View Transitions para todo el sitio. `DESIGN.md` §8 no permitía «animar el fondo de la página al cambiar de tema» y §1.5 limita el movimiento a respuestas a la interacción.
- **Decisión (de Felipe, 16-11-2026; excepción a §8 aceptada el 24-11-2026):** al alternar el tema, `document.startViewTransition` anima la vista nueva con un `clip-path` diagonal: hacia oscuro desde la esquina superior izquierda (`reveal-dark`) y hacia claro desde la inferior derecha (`reveal-light`), en 700 ms con curva *expo out* (tokens `--duration-theme: 700ms` y `--ease-expo-out: cubic-bezier(0.16, 1, 0.3, 1)`). La vista anterior queda quieta debajo. Sin animación con `prefers-reduced-motion: reduce` o sin soporte de la API (el tema cambia al instante, con `return` en el respaldo). Mientras dura el barrido, la clase `theme-switching` en `<html>` apaga las transiciones propias de los componentes (sin un segundo fundido); el rechazo de `transition.ready` al omitirse un barrido por clics seguidos se captura para no ensuciar la consola.
- **Sustituye:** solo para el cambio de tema, la restricción «animar el fondo de la página al cambiar de tema» de `DESIGN.md` §8. El resto de §8 sigue vigente.
- **Consecuencias:** el script del botón de tema cambia y con él su hash: Felipe actualiza `public/_headers` (ADR-092, ADR-033). `DESIGN.md` 1.5, 2.3, 8 y 9 describen la transición (bloques en la bitácora de E200-I02). No hay dependencias nuevas. Soporte según MDN (BCD 8.1.10, 24-11-2026): Chrome y Edge 111, Safari 18, Firefox 144; Baseline 2025.
- **Origen:** E200-I02, decisión de Felipe, 16-11-2026 y 24-11-2026. **Estado:** Aceptada.
- **Resultado (E200-I02 fase 2, 24-11-2026):** verificado en la preview de rama (`38410c7`): barrido en ambas direcciones en Inicio, Foro y 404, en es y en, a 360 y 1.920 px; movimiento reducido sin animación; CLS 0; CSP al día y sin violaciones.

## Propuestas pendientes (no vinculantes hasta ser aceptadas)

### P-01 · D-14: Cloudflare Pages o Workers con assets estáticos
- **Estado:** Sustituida por ADR-037 (28-10-2026).
- **Evidencia al 28-09-2026:** la guía oficial de migración (actualizada el 22-09-2026) indica que:
  - Workers ofrece más funciones que Pages y que la inversión nueva de Cloudflare se concentra en Workers;
  - `_headers` y `_redirects` funcionan de forma nativa en ambos;
  - una carpeta `functions/` de Pages debe compilarse en un único script de Worker o reescribirse;
  - los alias de rama personalizados en Workers figuran como "próximamente".
- **Propuesta:** Worker nuevo con assets estáticos, conectado solo a la rama de migración.
  - Producción sigue en el proyecto Pages actual hasta el cutover.
  - El cutover mueve el dominio al Worker.
  - La reversa lo devuelve a Pages.

### P-02 · Convención de idioma para código y comentarios
- **Estado:** Aceptada el 24-10-2026. Ver ADR-025.
- **Propuesta:** comentarios y documentación en español de Chile. Identificadores de código en inglés, por coherencia con Astro y el ecosistema, salvo nombres de dominio propios (por ejemplo `talento-digital`). Alternativa: mantener identificadores en español como en el sitio actual.

### P-03 · Logotipo como enlace al inicio
- **Estado:** Aceptada el 29-10-2026. Ver ADR-049.
- **Propuesta:** el logotipo pasa a ser un enlace a la portada del idioma activo, sin cambiar su apariencia ni su animación. Requiere aprobación porque ADR-008 exige comportamiento idéntico.

### P-04 · Reglas derivadas de AGENTS.md
- **Estado:** Aceptada el 24-10-2026 con ajustes. Ver ADR-026.
- **Contenido:** las reglas marcadas como "derivada" en `AGENTS.md`: no reescribir historial ni eliminar ramas; no usar npm, yarn ni bun; no agregar dependencias sin ADR; no tocar la configuración de despliegue sin consultar; no borrar entradas de la auditoría ni revertir ADR sin una entrada nueva que lo sustituya.
- **Vigencia:** reemplazada por ADR-026.

### P-05 · Marca "fecudev"
- **Estado:** Descartada el 31-12-2026 (E210-I18; BL-05): la comunidad es Comunidad Pulso Devs, comunidadpulso.dev (dicho por Felipe).
- **Contexto:** el término no aparece en el sitio actual.
- **Propuesta:** tratarlo como nombre de la comunidad (foro, eventos, recursos y Discord; Discord salió por ADR-044 y eventos por ADR-077) en textos de contenido, sin cambiar la etiqueta "Comunidad" del menú (ADR-008).

### P-06 · Preview por rama: Worker Previews y `preview_urls` (propuesta para sustituir a ADR-108)
- **Estado:** Decidida el 24-11-2026 (ADR-124): el experimento de la opción 3 (ADR-123) mostró que con `"preview_urls": false` las previews no tienen URL; Felipe eligió la opción 1 (aceptar) solo durante E200, con `preview_urls` apagado al cerrar la épica. Antes: experimento en curso, opción 3 elegida el 24-11-2026, registrada como ADR-123. Texto original: pendiente de decisión. No vinculante. Si se acepta, se registra como ADR-123 (número provisional: ADR-110 a ADR-122 están reservados en `epica.md` para E200-I02 a I14) y sustituye a ADR-108 en lo que corresponda; ADR-108 no se edita.
- **Contexto (hechos del 24-11-2026):**
    - El panel de Felipe usa **Worker Previews** («Builds for Preview branches»; comando `npx wrangler preview`), no las Version URLs en que se basó ADR-108. La documentación de Cloudflare (leída el 24-11-2026; Previews actualizada el 24-09-2026, Version URLs el 19-11-2026) dice: «Version URLs are not Previews»; una Preview tiene «its own variables, secrets, bindings, and URL», no hereda la configuración de producción y exige un bloque `previews` en la configuración de Wrangler (puede ir vacío); su URL de workers.dev lleva `X-Robots-Tag: noindex` y requiere Wrangler 4.135.0 o posterior (el proyecto usa 4.153.0); las previews son públicas por defecto y se protegen con Cloudflare Access.
    - `preview_urls` «Enables Version URLs and workers.dev Preview URLs»; si falta, su valor inicial depende de `workers_dev`. La documentación no dice que `preview_urls: true` sea necesario para las Worker Previews.
    - **Verificado en vivo (`Invoke-WebRequest`):** con `"preview_urls": true` en `main`, las versiones de producción `53b3bdd2` y `820f4862` (anteriores al cambio) responden 200 con el sitio completo en `https://<prefijo>-felipecuevas-dev.felipe-cuevas.workers.dev/es/`, con `X-Robots-Tag: noindex`; un prefijo inventado y la URL de rama aún sin push dan 404, y `workers.dev` sin prefijo sigue en 404 de 17 bytes (AT-155). La documentación dice que estas URL usan los recursos de producción y que apagar la ruta workers.dev no las desactiva.
- **Premisas de ADR-108 que no se cumplen:** (1) que la URL de rama sea una Version URL de `wrangler versions upload`; (2) que la preview sea una copia del Worker de producción (no hereda variables, secretos ni bindings, y `wrangler.jsonc` no tiene bloque `previews`: no verificado que el primer build de preview funcione); (3) que `workers_dev: false` deje a workers.dev sin servir el sitio (las Version URL de cada versión de producción son públicas).
- **Opciones para decidir:**
    1. **Aceptar y documentar.** Dejar `"preview_urls": true`. Las URL de versión y de preview son públicas pero llevan `noindex` y son el mismo sitio público; el formulario no manda correos desde una preview (no hereda secretos). Costo: workers.dev vuelve a servir cada versión (también las antiguas) y AT-100 queda sin sentido. Esfuerzo: ninguno.
    2. **Proteger con Cloudflare Access** las URL de workers.dev del Worker (previews y versiones). Cierra la exposición y mantiene el flujo. Costo: Felipe inicia sesión en cada dispositivo (también desde el celular) y el agente no puede revisar la preview con Playwright sin un token de servicio o una sesión guardada (revisaría en local). Esfuerzo: configuración en Zero Trust, de Felipe, y un ADR.
    3. **Experimento previo: `"preview_urls": false` explícito** en una rama corta (una línea de `wrangler.jsonc`, de Felipe). Responde si las Worker Previews funcionan sin la clave y si las Version URL dejan de responder. Si las previews siguen funcionando, es la mejor opción; si dejan de existir, se vuelve a la opción 1 o 2. Costo: un ciclo de merge y despliegue.
    4. **Previews en dominio propio** (por ejemplo, un subdominio comodín con la función de Custom Domains de las previews) con `preview_urls: false`: sin workers.dev. Costo: configuración de DNS y de dominio, sin `noindex` automático (Cloudflare solo lo añade en workers.dev; habría que agregarlo y Access sería recomendable). No leí esa página completa.
    5. **Sin preview.** `preview_urls: false`, revisión local (`pnpm build && pnpm preview`) y merge por lotes sin URL de rama. Pierde la revisión desde el celular que pidió Felipe.
- **Recomendación del agente:** primero el push de `ajustes-visuales` con la configuración actual (es inocuo respecto del hallazgo) para confirmar la creación de la preview, su URL, el `noindex` y que no hereda secretos; después la opción 3 (experimento). Si las previews exigen `preview_urls: true`, aceptar (opción 1) mientras no haya motivos para más, sabiendo que Access (opción 2) es la salida si Felipe quiere cerrar la exposición. Dependiendo del resultado, AT-100 se cierra como «sin efecto» o se redefine, y AT-147 se resuelve (la preview no manda correos reales).
- **Origen:** E200-I01 fase 2, 24-11-2026 (premisa de ADR-108 verificada en vivo y contra la documentación). **Estado:** Pendiente.

### P-07 · ADR-144 (número reservado) · Analizador de CV: arquitectura, modelo y gasto
- **Estado:** Pendiente. No vinculante. La decide E220-I01.
- **Contexto:** E220 publica en Recursos una herramienta que analiza un CV en PDF con la API de Claude. Claude Pro no incluye API (hecho citado en `220_epica-analizador-cv/epica.md`; no verificado por el agente).
- **Propuesta:** ruta `/api/analizar-cv` en el Worker existente, `fetch` directo sin SDK ni dependencias, modelo fijo `claude-haiku-5-5`, sin almacenamiento, clave de la Console como secreto del Worker, workspace con tope de gasto e interruptor `CV_ANALYZER_ENABLED`.
- **Decisión de Felipe (24-12-2026, pendiente de registrar como ADR):** el endpoint va en el mismo Worker y el ADR de I01 complementa a ADR-084, sin editarlo. Wrangler sigue denegado al agente: el agente escribe pruebas con `fetch` simulado y Felipe ejecuta Wrangler. Las preview siguen apagadas (ADR-124): se prueba en local y en producción con `CV_ANALYZER_ENABLED` apagado y sin enlace visible hasta activar.
- **A resolver al decidir:** el texto con que complementa a ADR-084 y ADR-085, que solo describen `/api/contacto` y el 404 JSON del resto de `/api/*`. Secretos y `wrangler.jsonc` los aplica Felipe (ADR-033).

### P-08 · ADR-145 (número reservado) · Uso de marcas de terceros (Claude, Harvard y LinkedIn)
- **Estado:** Pendiente. No vinculante. La decide E220-I01.
- **Contexto:** la página quiere mostrar el SVG de Claude. ADR-130 dejó ese logo fuera de la temática de IA de Recursos porque las pautas de Anthropic piden aprobación previa; en Instructor se usa por riesgo aceptado (ADR-133).
- **Propuesta:** SVG de Claude sin alterar, en placa clara en tema oscuro, con texto que no sugiera respaldo; Harvard citada y enlazada, sin copiar su plantilla; SVG de LinkedIn existente. Plan B: solo el nombre en texto.
- **Decisión de Felipe (24-12-2026, pendiente de registrar como ADR):** (1) E220 usa el SVG de Claude sin alterarlo. **La aprobación de Anthropic todavía no existe** y sus pautas la exigen antes del uso: Felipe asume el riesgo y envía la solicitud. El ADR sustituye en parte a ADR-130. (2) E220 usa `--tech-plate-bg` y el ADR amplía el alcance de ADR-069.
- **A resolver al decidir:** el texto de la sustitución parcial de ADR-130 (la temática «Inteligencia Artificial» conserva `ai-chip`) y el de la ampliación de ADR-069, incluida su relación con la regla de alcance de ADR-046 y con ADR-133; `DESIGN.md` 9 lo edita Felipe. Correo a marketing@anthropic.com: pendiente de Felipe, sin fecha de envío ni respuesta.

### P-09 · ADR-146 (número reservado) · Rúbrica Harvard y esquema de la respuesta
- **Estado:** Pendiente. No vinculante. La decide E220-I02.
- **Contexto:** el análisis necesita criterios fijos y una salida que la página pueda dibujar sin interpretar texto libre.
- **Propuesta:** criterios con identificador, redactados en palabras propias; categorías Crítico, Importante, Leve y Fortalezas; esquema JSON fijo; sin puntajes, veredictos ni CV reescrito.
- **Decisión de Felipe (24-12-2026, pendiente de registrar como ADR):** la prueba real contra la API la hace Felipe, con un CV ficticio. El agente prepara el script sin pedir, leer ni imprimir la clave.
- **A resolver al decidir:** cómo tratar foto, RUT y edad en el contexto chileno (decisión de Felipe) y validar la calidad de Haiku 5.5 con CV ficticios.

### P-10 · ADR-147 (número reservado) · Defensas del endpoint del analizador
- **Estado:** Pendiente. No vinculante. La decide E220-I03.
- **Contexto:** cada análisis cuesta dinero y recibe un archivo de un tercero.
- **Propuesta:** controles del más barato al más caro (interruptor, método, origen, tamaño, firma `%PDF-`, consentimiento, Turnstile con `action`, límite por visitante, llamada y validación de la respuesta); registros sin contenido.
- **Decisión de Felipe (24-12-2026, pendiente de registrar como ADR):** mismo Worker (ADR de I01). El agente prueba con `fetch` simulado y Felipe ejecuta Wrangler. Con las preview apagadas (ADR-124), se prueba en local y en producción con `CV_ANALYZER_ENABLED` apagado.
- **A resolver al decidir:** mecanismo del límite por visitante (binding de Rate Limiting o KV), tamaño máximo según la medición de AT-181 y plan de Workers. Con el interruptor apagado el Worker responde antes de leer el archivo, así que medir la CPU en producción exige que Felipe lo encienda un momento, sin enlace visible.

### P-11 · ADR-148 (número reservado) · Datos del analizador y nueva versión de la política
- **Estado:** Pendiente. No vinculante. La decide E220-I04.
- **Contexto:** un CV trae datos personales y se envía a Anthropic (ADR-035, ADR-083, ADR-087).
- **Propuesta:** finalidad única, sin almacenamiento propio, sección nueva en la política en es y en, consentimiento obligatorio, aviso de IA y subida de `PRIVACY_POLICY_VERSION`.
- **Decisión de Felipe (24-12-2026, pendiente de registrar como ADR):** la política suma una sección nueva para el analizador, con su cambio en `DESIGN.md` 11.14 (lo edita Felipe), en la lista de secciones de `verify:seo` y en la versión de la política. Se prueba en local y en producción (sin preview, ADR-124).
- **A resolver al decidir:** plazo de retención de la API (por leer), posición de la sección nueva y orden frente a E240-I04, que sube la misma versión.

### P-12 · ADR-149 (número reservado) · Composición de la página del analizador y vista de resultados
- **Estado:** Pendiente. No vinculante. La decide E220-I01 (antes I05; decisión de Felipe del 24-12-2026).
- **Contexto:** ADR-036 pide una composición validada por Felipe y documentada en `DESIGN.md`.
- **Propuesta:** cabecera, cómo funciona, formulario y apartado de LinkedIn; tras analizar, el contenido de `<main>` cambia a la vista de resultados. Rutas `/es/recursos/analizador-cv/` ↔ `/en/resources/resume-analyzer/`.
- **Decisión de Felipe (24-12-2026, pendiente de registrar como ADR):** se cumple ADR-036: composición y colores se definen y validan al inicio de I01, y I05 los implementa. En Recursos, el analizador va como bloque destacado propio en «Empleabilidad»; no es un recurso de `items.json` ni se fuerza en `url` o `article`.
- **A resolver al decidir:** las 2 o 3 composiciones que se le presentan a Felipe (página, vista de resultados y bloque destacado); el bloque de `DESIGN.md` 11 que él aplica antes de I05.

### P-13 · ADR-150 (número reservado) · Tokens de severidad
- **Estado:** Pendiente. No vinculante. La decide E220-I01 (antes I05; decisión de Felipe del 24-12-2026).
- **Contexto:** `DESIGN.md` 4.1 no admite otros colores y 7.10 declara que no hay color de error (AT-098).
- **Propuesta:** cuatro tokens semánticos por tema (crítico, importante, leve y fortaleza), con contraste medido, usados en bordes, íconos y fondos suaves.
- **Decisión de Felipe (24-12-2026, pendiente de registrar como ADR):** tokens nuevos por tema, con contraste AA y con ícono y rótulo además del color. El agente propone los valores en I01 y Felipe edita `DESIGN.md`.
- **A resolver al decidir:** los valores y su contraste medido; el color entra primero en `DESIGN.md` (ADR-046) y el cambio sustituiría en parte a `DESIGN.md` 4.1 y 7.10.

## ADR-111 · Tipografía Sora, Work Sans e IBM Plex Mono (sustituye a ADR-041 y en parte a ADR-049)
- **Contexto:** E200-I03. Felipe comparó en el chat tres sistemas aplicados al hero (16-11-2026): Sora + Work Sans + IBM Plex Mono, Newsreader + Hanken Grotesk + JetBrains Mono, y Geist + Geist Mono. Cinzel en mayúsculas romanas cuesta en titulares largos y en inglés, y Josefin 300 obligó a reglas de contraste propias (AT-115).
- **Decisión (de Felipe, 16-11-2026; roles, escala, fuentes y precarga validados el 24-11-2026):**
  - Sora (variable `300 600`) para titulares, cifras, nombre del logotipo y frase destacada del hero; Work Sans (variable `400 600`) para el texto; IBM Plex Mono 400 y 500 (estáticas) para rótulos, `dt` de cifras, chips, pestañas del hero y el renglón 2 del logotipo. Tokens `--font-display`, `--font-sans` y el nuevo `--font-mono`.
  - Las tres con licencia OFL 1.1, autoalojadas con la API de fuentes de Astro (ADR-043): WOFF2 con el subconjunto latino que sirve la API CSS2 de Google Fonts y `OFL.txt` de `google/fonts`. Total 113.520 B (110,9 KiB) en `_astro/fonts`, bajo el tope de 120 KiB. Sin cursivas cargadas.
  - Precarga solo de Sora y Work Sans; Plex Mono sin precarga (antes: Josefin normal y Cinzel).
  - Sora 300 solo en 28 px o más; el texto de cuerpo va en Work Sans 400 o más.
  - h1 del hero: `clamp(2rem, 3vw, 2.75rem)`. Medido con Playwright: «Docente Universitario en» cabe en 680 px hasta 3,46 rem y la frase destacada más larga («Bootcamps de Talento Digital», Sora 300) hasta 2,98 rem; se conserva el tope de 2,75 rem.
- **Sustituye:** ADR-041 (Cinzel y Josefin Sans) y ADR-049 en la tipografía del logotipo (ícono, frases, ritmo y comportamiento no cambian).
- **Consecuencias:** el sitio usa la misma tipografía que la identidad visual de Felipe. Se retira la regla de Josefin 300 de `DESIGN.md` 5.3. El logotipo pasa de unos 156 a 161 px bajo 640 px y la barra no desborda a 360, 419 ni 420 px (ADR-051 sin cambios). Felipe edita `DESIGN.md` y `AGENTS.md` con los bloques de `99_bitacora/2026-11-24_E200-I03.md` (ADR-033).
- **Origen:** E200-I03, decisión de Felipe, 16-11-2026 y 24-11-2026. **Estado:** Aceptada.

## ADR-112 · Pie: frase de marca, botón dorado, flecha en los enlaces y etiqueta del correo (sustituye en parte a ADR-057)
- **Contexto:** E200-I04. Revisión de Felipe en producción el 16-11-2026: frase de una línea, botón de CV inadvertido (contorno sobre el mismo fondo), hover pobre en las columnas de enlaces y la dirección de correo completa como texto.
- **Decisión (de Felipe, 16-11-2026, sobre la vista previa del chat; reconfirmada el 25-11-2026):**
  - frase de la marca de dos oraciones (opción A), con ancho máximo de 44 caracteres, en Work Sans 400 y `text-muted`;
  - «Descargar CV» en la variante Dorado en ambos temas (antes secundario), con el mismo `href`, atributo de descarga, ícono y nombre accesible;
  - flecha decorativa (`aria-hidden`) al pasar el puntero o con foco en los 6 enlaces de navegación y los 4 de redes: → en los internos y el correo, ↗ (`arrow-outward` de Material Symbols Light) en LinkedIn, GitHub y REUF; aparece con opacidad y se desliza 6 px en `--duration-base`; con movimiento reducido aparece sin moverse. El texto del enlace pasa a `text` (antes `accent`);
  - el correo del pie se muestra como «Correo electrónico» / «Email» (`footer.email` del diccionario); el `mailto:` no cambia y `social-links.ts` deja de tener etiqueta para el correo (el riel del hero ya usaba la suya).
- **Sustituye en parte:** ADR-057 en la variante del botón de CV. La ubicación, la URL y el nombre accesible del CV no cambian.
- **Consecuencias:** la variante Dorado pasa a tener dos usos (Instructor y pie). En claro, el dorado frente a `orient-50` mide 1,34:1; el botón se identifica por su texto (12,43:1) y en la revisión del 25-11-2026 destaca en ambos temas. `verify:seo` suma 3 controles (correo del pie y botón dorado en todas las páginas). Felipe edita `DESIGN.md` 7.3 y 7.9 (ADR-033).
- **Complemento (25-11-2026, decisión de Felipe, AT-160):** la frase ocupa 3 líneas o menos desde 1.280 px; entre 768 y 1.279 px puede ocupar hasta 6 (medido de 4 a 6, sin desbordes). Sin cambios de código.
- **Origen:** E200-I04, decisión de Felipe, 16-11-2026. **Estado:** Aceptada.

## ADR-113 · Banda de cifras de Inicio: curvas de nivel y cifras centradas (complementa ADR-058)
- **Contexto:** E200-I05. En la banda de cifras de Inicio, la cuadrícula del fondo se suma a las barras verticales y a la regla del encabezado, y la sección queda sobrecargada de figuras cuadradas (revisión de Felipe en producción, 16-11-2026). Las cifras están alineadas a la izquierda.
- **Decisión (de Felipe, 16-11-2026, entre 6 texturas comparadas en el chat):**
  - la banda de cifras de Inicio cambia la cuadrícula por **curvas de nivel**: dos grupos de curvas suavizadas en las esquinas inferior izquierda y superior derecha, cada quinta curva en dorado, desvanecidas hacia el centro;
  - el contenido de las 5 celdas (rótulo, cifra y contexto) va **centrado**, con la misma estructura de 5 columnas y las mismas barras;
  - las demás bandas del sitio conservan la cuadrícula.
- **Implementación (E200-I05, 25-11-2026):**
  - componente reutilizable `src/components/ui/ContourLines.astro`: recibe `pieces` (esquina y forma de cada grupo) y `mask`; cada pieza es un SVG en línea de 360 × 320 px anclado a su esquina, con 12 curvas cerradas Bézier (Catmull-Rom → cúbica) separadas 23 px y deformadas, la 5.ª y la 10.ª en dorado; las otras esquinas reflejan la forma con `transform`. 6,3 KB de SVG en la portada, sin JavaScript ni dependencias; `aria-hidden`, `focusable="false"` y `pointer-events: none`;
  - tokens `--contour-line` (claro: `primary` al 20 %; oscuro: `vibrant` al 14 %) y `--contour-accent` (`gold` al 55 % / 40 %) en `global.css`; trazo de 0,85 px;
  - utilidad nueva `texture-band-contour` (mismo fondo `band`, degradado oscuro, bordes y kicker dorado de `texture-band`, sin líneas) y opción `texture="contour"` de `Band.astro` con el slot `decor`; `texture-band` no cambia;
  - máscara radial elíptica que despeja el centro (transparente hasta el 45 % y opaca al 95 %; bajo 640 px, 55 % → 100 %) y desvanecido de cada pieza desde su esquina. Es más fuerte que la de la vista previa para que `text-soft` no baje de 4,5:1 donde lo cruza una curva (AT-161);
  - celdas con `grid-template-rows: subgrid` (rótulo, cifra y contexto en filas comunes) y `text-align: center`.
- **Consecuencias:** `DESIGN.md` 4.5 suma la textura «curvas de nivel» con su uso exclusivo en Inicio, y 7.8 cambia «Texto alineado a la izquierda» por «centrado». Las barras de ADR-058 no cambian. Felipe edita `DESIGN.md` (ADR-033). Llevar la textura a otras bandas exige una iteración propia (la primera es E200-I06, en Educación), que puede necesitar otra máscara según dónde quede su texto.
- **Verificación (E200-I05 fase 2, 25-11-2026, preview `2976451`):** Felipe aprobó las curvas y las cifras en la preview sin subir el trazo; hero sin scroll en 1366×638 y 1920×950, CLS 0, sin JavaScript ni peticiones nuevas y PageSpeed sin regresión (`/es/` 98 y 100, `/en/` 100 y 100). `DESIGN.md` 4.4, 4.5, 7.8, 11.2 y 11.3 actualizado por Felipe (`2976451`).
- **Origen:** E200-I05, decisión de Felipe, 16-11-2026. **Estado:** Aceptada.

## ADR-114 · Educación: puntos en la cabecera, curvas de nivel por franja y panel de cifras en el bloque REUF
- **Contexto:** E200-I06. Revisión de Felipe en producción el 16-11-2026: la cabecera de Educación no comparte el fondo del hero, las franjas de certificaciones usan la cuadrícula y el bloque REUF deja vacío cerca del 35 % derecho de la tarjeta en escritorio.
- **Decisión (de Felipe, 16-11-2026):**
  - la cabecera de Educación usa el campo de puntos y el halo del hero (4.5);
  - las franjas `ai` y `dev-data` cambian la cuadrícula por curvas de nivel, con una composición propia cada una (relieve en el borde derecho y cordillera desde la esquina inferior izquierda); la franja `cloud`, de fondo liso, lleva el campo de puntos de la cabecera;
  - el bloque REUF pasa a dos columnas desde 1.024 px, con un panel de 3 cifras a la derecha (módulos aprobados, años de experiencia y bootcamps), elegido entre 3 vistas previas (alternativa A); la fila de destacados se retira.
- **Implementación (E200-I06, parte A, 25-11-2026):**
  - la cabecera de Educación está alineada a la izquierda; `EducationHeader.astro` monta las capas `texture-dots` y `texture-halo` (absolutas, `aria-hidden`, `z-index: -1` en un contenedor con `isolation`). Sin variable nueva: `global.css` no cambia;
  - `ThemeStripe.astro` suma `texture`: `grid` (por defecto, sin cambios), `contour` (solo con tono `band`: `texture-band-contour` y slot `decor`) y `dots` (solo con tono `bg`: capas de puntos y halo); una combinación inválida corta el build. Disponible para Docente (E200-I09) y las demás páginas;
  - `ContourLines.astro` suma las formas `hill` (440 × 560 px, 14 curvas, centro fuera del borde derecho, anclada en `center-right`) y `range` (960 × 300 px, 13 curvas alargadas 3,1 veces en horizontal, anclada en `bottom-left`), cada quinta curva en dorado, con lienzo y máscara propios por forma; 5,7 KB y 8,7 KB de SVG. En las franjas se usan con `mask="none"`;
  - máscaras medidas: `hill` solo asoma una franja junto al borde mientras el contenido llega cerca de él (elipse de 150 × 300 px; 90 px bajo 768 px y 56 px bajo 480 px) y se abre a 440 × 330 px desde 1.792 px; `range` se achata a 560 × 120 px bajo 1.024 px. Peor caso de `text-soft` en las insignias: 4,50:1.
- **Implementación (E200-I06, parte B, 25-11-2026):**
  - `page.json`: `reuf.highlights` pasa a `reuf.figures`, 3 entradas `{ source, label }` (`reuf-modules`, `teaching-years` y `bootcamps`; «Módulos aprobados / Approved modules», «Años de experiencia / Years of experience» y «Bootcamps de Talento Digital / Talento Digital bootcamps»); valor y «+» desde `getStat` (ADR-053), con el «+» antepuesto como en Inicio;
  - `ReufClosing.astro`: `dl` con cifras en `font-display` (2,5 rem, signo `--metric-sign`) y rótulos en `font-mono` 12 px `text-soft`. Desde 1.024 px, columna de 15 a 18 rem a la derecha con barra vertical de 2 px gold → vibrant (ADR-058) y divisores `border`; entre 768 y 1.023 px, fila de 3 bajo el texto con la barra en horizontal arriba, divisores verticales y `subgrid`; bajo 768 px, apiladas;
  - `verify-seo.mjs` reemplaza el control de destacados por el del panel (rótulos, cifras derivadas de `stats.json` y ausencia de la fila de destacados). El campo de puntos bajo texto pequeño se acepta como en el hero (AT-162).
- **Verificación (E200-I06, parte C, 25-11-2026, preview `147752f`):** Felipe aprobó Educación en la preview en ambos temas; 20 combinaciones correctas, hero sin scroll, CLS 0, sin JavaScript ni peticiones nuevas; curvas de 5.692 y 8.671 B; PageSpeed de `/es/educacion/` y `/en/education/` en la preview, móvil 98–99 y escritorio 100, frente a producción a la misma hora (97–99 y 100): sin regresión.
- **Consecuencias:** el campo de puntos deja de ser exclusivo del hero y `ThemeStripe` gana dos variantes de fondo (curvas de nivel y puntos); las curvas de nivel se usan en Inicio y en dos franjas de Educación, siempre con una composición distinta. Las cifras del panel salen de los datos compartidos (ADR-053). Felipe edita `DESIGN.md` 4.5, 7.8 y 11.4 (ADR-033). El contraste del campo de puntos bajo texto pequeño queda en AT-162.
- **Origen:** E200-I06, decisión de Felipe, 16-11-2026. **Estado:** Aceptada.

## ADR-115 · Experiencia: línea de tiempo horizontal con hitos y campo de puntos (sustituye en parte a ADR-066)
- **Contexto:** E200-I07. En Experiencia, la línea de tiempo vertical compacta de E60-I02 (ADR-066) ocupa unos 380 px de un contenedor de 1.280 px y deja la sección casi vacía (revisión de Felipe en producción, 16-11-2026).
- **Decisión (de Felipe, 16-11-2026, entre 4 alternativas y una segunda vista previa en el chat):**
  - los 3 hitos pasan a una línea de tiempo horizontal con tarjetas en orden cronológico (2011, 2013 y 2023), cada una con el año de inicio como fondo tipográfico;
  - sobre la línea, un nodo por hito con su año de inicio, unido a su tarjeta, y al final «Hoy» con un punto vivo;
  - no se muestran cifras de tiempo transcurrido, porque quedan obsoletas;
  - la sección (encabezado y línea de tiempo) lleva el campo de puntos y el halo del hero;
  - bajo 1.024 px, la línea es vertical.
- **Excepción de movimiento (decisión de Felipe, 25-11-2026):** el pulso en bucle del punto vivo se acepta como **excepción acotada a ese punto** a `DESIGN.md` 8 («animaciones en bucle salvo el cursor de la máquina de escribir») y 1.5 («solo respuestas a la interacción»). Condiciones: es la única animación infinita de la página; es CSS (`opacity` y `scale` de un pseudoelemento de 10 px, ciclo de 2,4 s), sin JavaScript ni CLS; es decorativo (`aria-hidden`); con `prefers-reduced-motion: reduce` no se dibuja y queda un halo quieto. No sienta precedente: cualquier otra animación en bucle necesita su propio ADR.
- **Riesgo registrado (WCAG 2.2.2 «Poner en pausa, detener, ocultar», nivel A):** el criterio pide un mecanismo para detener el movimiento automático que dura más de 5 s y se muestra junto a otro contenido. El pulso no ofrece control propio; se apoya en `prefers-reduced-motion` y en que es un adorno pequeño y no esencial. Una auditoría estricta podría marcarlo; la salida, si se exige, es limitar el pulso a pocas iteraciones o dejarlo quieto (AT-164).
- **Implementación (E200-I07, parte A, 25-11-2026):**
  - `page.json` suma `timeline.since` («Desde» / «Since») y `timeline.today` («Hoy» / «Today»), exigidos por `content.config.ts`. Los hitos siguen saliendo de `timeline.items` y de su perfil (AT-081): `ExperienceTimeline.astro` extrae el año de inicio del periodo, toma estado y modalidad de la tarjeta, ordena de forma ascendente y corta el build con un mensaje claro si un periodo no empieza con un año de 4 dígitos (probado);
  - desde 1.024 px, `<ol data-timeline>` de 3 columnas (separación de 18 px) con tarjetas `bg` y contorno `border`: ícono en caja circular de 40 px, «Desde {año}» en `font-mono` 12 px (`gold-deep` en claro, 6,25:1; `gold` en oscuro, 12,43:1; variable de componente `--timeline-since`), título en Sora 1,15 rem, instituciones (15 px, `text-muted`) y «modalidad · estado» (13 px, `text-soft`). El año translúcido (Sora 300, 5,25 rem, `accent` al 12 %) va cortado en la esquina inferior derecha sobre un relleno inferior reservado, sin cruzar el texto (queda 25 a 29 px bajo la modalidad). Sobre las tarjetas: tramo punteado `border-strong`, línea de 2 px `gold` → `vibrant`, nodos de 16 px (núcleo `accent`, anillo `gold`), tallos de 1 px con degradado, años en `font-mono` sobre los nodos, flecha `arrow-right`, punto vivo y «Hoy»; todo `aria-hidden`. El nodo se alinea con el centro del ícono por cálculo (borde + relleno + media caja): 0 px de desvío medido de 1.024 a 1.920 px;
  - bajo 1.024 px, tarjetas apiladas con la línea vertical a la izquierda, el nodo y el año sobre cada tarjeta y, al final, la flecha hacia abajo con el punto vivo y «Hoy»;
  - `ExperienceIntro.astro` envuelve el encabezado y la línea de tiempo con las capas `texture-dots` y `texture-halo` (absolutas, `aria-hidden`, `z-index: -1` con `isolation`) y anula solo el fondo propio del encabezado dentro del envoltorio; `ExperienceHeader.astro` no cambia. Sin variable nueva y sin tocar `global.css`, `texture-dots`, `texture-halo` ni `Hero.astro` (la máscara 60 % / 45 % y el halo 78 % / 40 % funcionan sobre el bloque centrado), así que no corre la matriz del hero;
  - los hitos usan `data-start-year`, no `data-year`, porque el script del pie reemplaza el texto de todo `[data-year]` (AT-163);
  - `verify-seo.mjs` exige 3 hitos con un solo ícono decorativo cada uno, orden 2011, 2013 y 2023 en «Desde {año}», año del nodo y año translúcido decorativos e iguales al del hito, línea y adornos `aria-hidden`, año igual al del periodo de la tarjeta y «modalidad · estado» iguales a los de la tarjeta (AT-081), y mantiene «página sin controles ni scripts». Probado con un año roto, el orden invertido y un `<script>` agregado: los tres fallan.
- **Sustituye en parte:** ADR-066 en la forma de la línea de tiempo (vertical y compacta) y en el orden de los hitos. Los hitos, sus íconos y la regla de tomar el periodo de la tarjeta (AT-081) se mantienen.
- **Consecuencias:** `DESIGN.md` 11.2 suma la variante horizontal del patrón «Línea de tiempo», 11.5 describe la sección, 4.5 suma Experiencia como tercer uso del campo de puntos y 1.5 y 8 registran la excepción del pulso. Felipe edita `DESIGN.md` (ADR-033); los bloques están en la bitácora `2026-11-25_E200-I07.md`.
- **Origen:** E200-I07, decisión de Felipe, 16-11-2026 (diseño) y 25-11-2026 (excepción del pulso). **Estado:** Aceptada.
- **Verificación (E200-I07, parte B, 25-11-2026, preview `1d32bec`):** Felipe aprobó Experiencia en la preview en ambos temas; Playwright en 24 combinaciones (es y en, claro y oscuro, 360 a 1.920 px): orden 2011, 2013 y 2023, nodos alineados, sin scroll horizontal y CLS 0; con movimiento reducido, halo quieto. Sin JavaScript nuevo; una hoja CSS más que producción (8,8 KB, AT-165, aceptada). PageSpeed de `/es/experiencia/` y `/en/experience/` en dos corridas: preview móvil 99–100 y escritorio 100, igual que producción a la misma hora.

## ADR-116 · Desarrollador: campo de puntos en la sección principal y curvas de nivel en la banda de tecnologías
- **Contexto:** E200-I08. La sección principal de Desarrollador va sobre fondo liso y la banda «Conjunto de Tecnologías» usa la cuadrícula, a diferencia de las páginas ya ajustadas en E200 (revisión de Felipe en producción, 16-11-2026).
- **Decisión (de Felipe, 16-11-2026):**
  - la cabecera y «Aspectos técnicos» llevan el campo de puntos y el halo del hero, como una sola sección;
  - la banda «Conjunto de Tecnologías» cambia la cuadrícula por curvas de nivel con una composición propia: un relieve que cae desde el borde superior, centrado detrás del encabezado de la banda y desvanecido antes de la grilla.
- **Implementación (E200-I08, parte A, 25-11-2026):**
  - `DeveloperIntro.astro` envuelve `DeveloperHeader` y `TechnicalAspects` en las dos páginas, con las capas `texture-dots` y `texture-halo` (absolutas, `aria-hidden`, sin eventos de puntero, `z-index: -1` con `isolation`), y anula solo el fondo `bg` propio de los dos componentes dentro del envoltorio. Sin variable nueva: la máscara (60 % / 45 %) y el halo (78 % / 40 %) de las utilidades ya se cargan a la derecha, donde está el espacio libre de la cabecera alineada a la izquierda. No se tocaron `global.css`, `texture-dots`, `texture-halo` ni `Hero.astro`, así que no corre la matriz del hero;
  - contraste de «Aspectos técnicos» y la cabecera (criterio de AT-162 y `DESIGN.md` 4.4, fondo promedio): mínimo 4,98:1 en claro y 5,57:1 en oscuro. Peor punto aislado (un punto bajo una letra, máscara al 100 %): 4,29:1 en claro (punto `primary` al 30 %) y 3,23:1 en oscuro (punto dorado al 50 %; 2,63:1 en la bajada en inglés a 360 px), iguales a los valores teóricos de AT-162 para el hero y Educación;
  - `ContourLines.astro` suma la forma `summit` (1.520 × 340 px, 8.000 B de trazos) y el anclaje `top-center`: 13 curvas abiertas en U (superelipses de exponente 6, separadas unos 30 px en horizontal y 23 px en vertical, deformadas como relieve) que cuelgan del borde superior con el centro sobre él; la 5.ª y la 10.ª, en dorado. El encabezado de la banda (texto hasta ±252 px del centro y 243 px de alto) queda dentro de la curva interna, sin cruzarla, y la pieza se desvanece en vertical (opaca hasta 200 px y transparente a 290 px; bajo 640 px baja 40 px y se desvanece de 220 a 296 px) antes de la grilla. Sin la máscara central de Inicio (`mask="none"`);
  - `TechnologyWall.astro` usa `Band` con `texture="contour"` y la pieza por el slot `decor`: sin cuadrícula; fondo `band`, degradado oscuro y bordes sin cambios;
  - peor cruce medido de las curvas con texto: ninguno con el encabezado de la banda desde 768 px; solo el h3 «Inteligencia artificial» a 640 px (es y en) y a 360 px (en), con la curva al 17–25 % de la máscara: 5,28:1 en claro y 7,47:1 en oscuro. Las fichas de tecnología quedan fuera de la zona visible de la pieza.
- **Consecuencias:** el campo de puntos queda como fondo común de las secciones principales (Inicio, Educación, Experiencia y Desarrollador) y las curvas de nivel suman un cuarto uso con composición propia (`summit`). Felipe edita `DESIGN.md` 4.5 y 11.6 (ADR-033); los bloques están en la bitácora `2026-11-25_E200-I08.md`.
- **Origen:** E200-I08, decisión de Felipe, 16-11-2026. **Estado:** Aceptada.
- **Verificación (E200-I08, parte B, 25-11-2026, preview `63c4968`):** Felipe aprobó Desarrollador en la preview en ambos temas, con la composición `summit`. Playwright en 20 combinaciones (es y en, claro y oscuro, 360 a 1.920 px): puntos en la cabecera y «Aspectos técnicos», curvas sin cuadrícula, 36/36 logos cargados, filtros 12/6/4/2, sin scroll horizontal y CLS 0. Mismas hojas, scripts (8) y precargas que producción: no aparece otra hoja CSS aparte (sin patrón AT-165). El `<main>` de Inicio, Educación y Experiencia es idéntico al de E200-I07 parte B (`464b44b`). PageSpeed de `/es/desarrollador/` y `/en/developer/` en dos corridas: preview móvil 98 y 100, escritorio 100; producción a la misma hora, móvil 97–99, escritorio 100.

## ADR-117 · Docente: puntos en las secciones lisas, curvas de nivel en las bandas y cargos especiales en dos columnas
- **Contexto:** E200-I09. En Docente, las secciones de fondo liso no llevan textura, las de banda usan la cuadrícula y los dos cargos especiales están apilados en una columna angosta (revisión de Felipe en producción, 16-11-2026).
- **Decisión (de Felipe, 16-11-2026):**
  - campo de puntos en la cabecera, en el encabezado de «Experiencia por institución» con la franja de IPLACEX, y en la franja de INACAP;
  - curvas de nivel con composición propia en la franja de Duoc UC (ladera desde la esquina superior izquierda) y en «Tutor de Alumnos» (loma desde el borde inferior);
  - los dos cargos especiales en una fila de dos columnas desde 1.024 px.
- **Implementación (E200-I09, parte A, 25-11-2026):**
  - `LecturerHeader.astro` monta `texture-dots` y `texture-halo` en capas absolutas (`aria-hidden`, sin eventos de puntero, `z-index: -1` con `isolation`), como la cabecera de Educación;
  - `InstitutionsZigzag.astro` envuelve el encabezado de la sección y la franja de IPLACEX en `.dots-zone`, con una sola capa de puntos y halo y el fondo propio de la franja anulado dentro del envoltorio: no hay corte entre ambos. La franja se extrajo a `InstitutionStripe.astro` (mismo marcado, texto, foto y enlace) para poder envolver la primera sin duplicar el código. INACAP usa `texture="dots"` de `ThemeStripe` y Duoc UC `texture="contour"`. La foto de INACAP queda por encima de la capa;
  - sin variable nueva: no se tocaron `global.css`, `texture-dots`, `texture-halo` ni `Hero.astro`, así que no corre la matriz del hero;
  - `ContourLines.astro` suma dos formas y el anclaje `bottom-center`:
    - **`slope`** (ladera, Duoc UC): 900 × 520 px, 4.617 B. Son 13 terrazas abiertas y casi rectas que bajan en diagonal desde la esquina superior izquierda, cada vez más separadas, con la 5.ª y la 10.ª en dorado. Se dibuja para `bottom-left` y `top-left` la refleja. Su máscara elíptica sigue el margen libre del contenedor: radios de `max(140px, 50vw − 520px)` × `clamp(90px, 50vw − 640px, 300px)`, y de 140 × 64 px bajo 768 px;
    - **`mound`** (loma, «Tutor de Alumnos»): 1.600 × 360 px, 7.536 B. Son 13 arcos de elipse (∩), centrados bajo el borde inferior, que suben hacia el centro, con la 5.ª y la 10.ª en dorado. Asoma en la franja libre bajo el contenido: opaca hasta 16 px y transparente a 52 px del borde (el texto termina a 58 px en móvil y a 69 px en escritorio);
    - las dos son distintas de las de Inicio (grupos cerrados en esquinas opuestas), Educación (relieve en el borde derecho y cordillera horizontal) y Desarrollador (U que cuelga del borde superior);
  - `MentoringBand.astro` usa `Band` con `texture="contour"` y la pieza `mound`;
  - `SpecialRoles.astro`: desde 1.024 px, `grid-template-columns: repeat(2, minmax(0, 1fr))` y ancho máximo de 64 rem; las dos tarjetas quedan de igual alto. Bajo esa medida, una columna como antes. El año pasa a `data-role-year` (AT-163, resuelto) y `verify-seo.mjs` lo lee de ahí y exige que no haya `data-year` en el `<main>`;
  - contraste: ninguna curva cruza texto salvo la ladera a 1.366 y 1.920 px, al 3–17 % de su máscara (`text-muted`, 6,47:1 o más). Campo de puntos sobre el fondo promedio (criterio de AT-162): 4,62:1 en claro y 5,57:1 en oscuro. El peor punto aislado baja a 3,06:1 en claro (signo «+» de 22,4 px en `accent` sobre un punto `primary`) y a 2,11:1 en oscuro (rótulo kicker de 12 px sobre un punto dorado). Es el mismo caso que AT-162, ya aceptado.
- **Consecuencias:** en Docente se repite la regla de Educación: franjas de fondo liso con puntos y franjas de banda con curvas de nivel. «Asignaturas» queda lisa. Las curvas de nivel suman los usos quinto y sexto, cada uno con composición propia. Felipe edita `DESIGN.md` 4.5 y 11.7 (ADR-033); los bloques están en la bitácora `2026-11-25_E200-I09.md`.
- **Origen:** E200-I09, decisión de Felipe, 16-11-2026. **Estado:** Aceptada.
- **Verificación (E200-I09, parte B, 25-11-2026):** Felipe aprobó Docente en la preview en ambos temas, con la ladera y la loma. Playwright en 20 combinaciones (es y en, claro y oscuro, 360 a 1.920 px): puntos en las tres zonas, curvas sin cuadrícula, cargos en fila de igual alto desde 1.024 px, «2015 · INACAP» y «2018 · INACAP» con JavaScript (AT-163), sin scroll horizontal y CLS 0. «Asignaturas» y el `<main>` de Inicio, Educación, Experiencia y Desarrollador son idénticos a producción (lote B); mismas hojas, scripts y precargas, sin CSS aparte nuevo. PageSpeed de `/es/docente/` y `/en/lecturer/` en dos corridas: preview móvil 99–100 y escritorio 100; producción a la misma hora, móvil 98–100 y escritorio 100.

## ADR-118 · Instructor: puntos en cabecera, cursos y planes, curvas de nivel en «Instructor Titular» y planes SENCE a todo el ancho
- **Contexto:** E200-I10. En Instructor, las secciones de fondo liso no llevan textura, la banda «Instructor Titular» usa la cuadrícula y la lista de planes SENCE tiene un ancho máximo de 52 rem frente al contenedor de 1.280 px (revisión de Felipe en producción, 16-11-2026).
- **Decisión (de Felipe, 16-11-2026):** campo de puntos en la cabecera, en «Principales cursos» y en los planes SENCE; curvas de nivel con composición propia en «Instructor Titular»; planes SENCE a todo el ancho. La relatoría queda sin textura.
- **Propuesta del agente (la valida Felipe en la preview):** los planes de cada fecha en dos columnas desde 1.024 px, para llenar el ancho sin líneas de más de 75 caracteres.
- **Implementación (E200-I10, parte A, 25-11-2026):**
  - `InstructorHeader.astro`, `CoursesMosaic.astro` y `PlansTimeline.astro` montan cada uno su capa de `texture-dots` y `texture-halo` (absolutas, `aria-hidden`, sin eventos de puntero, `z-index: -1` con `isolation`). No son contiguas, así que no hay envoltorio común. Las tarjetas (`Card` y los planes) conservan su fondo `surface` sobre la capa. No se tocaron `global.css`, `texture-dots`, `texture-halo` ni `Hero.astro`;
  - `ContourLines.astro` suma la forma **`valley`** (460 × 700 px, 5.705 B) y los anclajes `middle-left` y `middle-right` (el derecho es el reflejo). Son 13 líneas abiertas, casi verticales y paralelas, que recorren todo el alto de la banda por cada borde, con entrantes de quebradas y un leve ensanche a media altura; la 5.ª y la 10.ª van en dorado. La máscara va del borde hacia adentro y se apaga en `max(32px, 50vw − 520px)`, antes del texto (el margen libre medido es de 171 px a 1.366 y de 448 px a 1.920). Bajo 768 px no se dibuja, porque el margen es de 16 px;
  - **por qué es distinta de las cinco anteriores:** Inicio usa dos grupos cerrados y concéntricos en esquinas opuestas; el relieve de Educación son anillos concéntricos en un solo borde; la cordillera de Educación, `summit` (Desarrollador), `slope` y `mound` (Docente) son arcos o terrazas alrededor de un centro. `valley` es la única hecha de líneas paralelas de borde a borde, sin centro ni anillos, y simétrica en los dos lados;
  - `TitularBand.astro` usa `Band` con `texture="contour"` y las dos piezas, sin cuadrícula. Ninguna curva cruza texto, el botón ni las barras degradadas de las cifras, en ningún ancho (medido de 640 a 1.920 px);
  - `PlansTimeline.astro`: se quita `max-width: 52rem`. Desde 1.024 px, `.items` usa `repeat(2, minmax(0, 1fr))`: las tarjetas de una fila quedan de igual alto y un plan impar ocupa una sola columna. Bajo esa medida, una columna. El texto del plan se limita a `35em`, para no pasar de unos 74 caracteres por línea en una columna entre 768 y 1.023 px; sin ese tope llegaba a 80. El HTML, el orden, PF1822 y las horas de PF1163 no cambian;
  - `verify-seo.mjs` no cambia: sus controles de planes dependen del HTML (6 planes, PF1822 destacado y primero, PF1163 segundo, horas de PF1163), que es el mismo. Probado con dos casos rotos en `dist/` (sin `featured` y con un plan menos): ambos fallan;
  - contraste del campo de puntos (criterio de AT-162): fondo promedio de 4,98:1 en claro y 5,57:1 en oscuro. Peor punto aislado: 4,20:1 en claro (kicker de 12 px a 360 px) y 1,47:1 en oscuro (kicker de 12 px sobre un punto dorado a 360 px; 2,92:1 en la bajada a 1.366 px). Se agrega al seguimiento de AT-162.
- **Consecuencias:** las curvas de nivel suman un séptimo uso, con una composición de líneas paralelas. El patrón «línea de tiempo» de Instructor pasa a tener tarjetas en dos columnas desde 1.024 px. Felipe edita `DESIGN.md` 4.5, 11.2 y 11.8 (ADR-033); los bloques están en la bitácora `2026-11-25_E200-I10.md`.
- **Origen:** E200-I10, decisión de Felipe, 16-11-2026. **Estado:** Aceptada.
- **Verificación (E200-I10, parte B, 25-11-2026, preview `569b39f`):** Felipe aprobó Instructor en la preview en ambos temas y aceptó los planes en dos columnas. Playwright en 20 combinaciones (es y en, claro y oscuro, 360 a 1.920 px): puntos en cabecera, cursos y planes; `valley` en 2 piezas desde 768 px y sin cruces con texto, botón ni barras; planes en dos columnas de igual alto desde 1.024 px y líneas de 74 caracteres o menos; PF1822 destacado y PF1163 con 472 horas; sin scroll horizontal y CLS 0. La relatoría y el `<main>` de Inicio, Educación, Experiencia y Desarrollador son idénticos a producción; mismas hojas, scripts y precargas, sin CSS aparte nuevo. PageSpeed de `/es/instructor/` y `/en/instructor/` en dos corridas: preview móvil 99–100 y escritorio 100; producción a la misma hora, móvil 97–99 y escritorio 100.

## ADR-119 · Talento Digital: puntos y curvas de nivel por franja, cifras centradas y OTEC en cada bootcamp
- **Contexto:** E200-I11. En Talento Digital, las franjas de fondo liso no llevan textura, las de banda y la banda final usan la cuadrícula, las 3 cifras finales están alineadas a la izquierda y solo dos bootcamps nombran su OTEC en la línea de contexto (revisión de Felipe en producción, 16-11-2026).
- **Decisión (de Felipe, 16-11-2026):**
    - campo de puntos en la cabecera, en «Bootcamps Realizados» con la franja de Java, en las franjas `pf1164-1` y `pf1479`, y en la parte lisa de «Logros»;
    - curvas de nivel con composición propia en las franjas `pf1487`, `pf1164-2` y `pf1163` y en la banda de cifras;
    - las 3 cifras finales centradas;
    - cada bootcamp nombra su OTEC: Edutecno (`pf1162`), OTEC ECAS (`pf1487` y `pf1164-2`), Skillnest (`pf1164-1`), ISEG Chile (`pf1479`) y Posiciona Capacitación (`pf1163`).
- **Implementación (E200-I11, parte A, 25-11-2026):**
  - `page.json`: `context` de `pf1162`, `pf1487`, `pf1164-1` y `pf1164-2` con «Plan formativo {plan} · {OTEC}» / «Training plan {plan} · {OTEC}»; las OTEC no se traducen (ADR-025). `pf1479` y `pf1163` no cambian;
  - campo de puntos con envoltorios y capas, sin variable propia y sin tocar `global.css`, `texture-dots`, `texture-halo` ni `Hero.astro` (no corresponde correr la matriz del hero): `TalentoDigitalHeader` monta su capa; `BootcampsZigzag` envuelve el encabezado y la franja de Java en `.dots-zone` (una sola capa, como Docente, ADR-117); `pf1164-1` y `pf1479` usan `texture="dots"` de `ThemeStripe`; `Achievements` monta la capa en `.intro`. Las capas son absolutas, `aria-hidden`, sin eventos de puntero y con `z-index: -1` bajo `isolation`, así que las portadas y el contenido quedan encima;
  - la franja de un bootcamp se extrajo a `BootcampStripe.astro` (como `InstitutionStripe`, ADR-117), sin cambios de HTML ni de contenido;
  - cifras de «Logros»: cada `.stat` es una grilla con `subgrid` de dos filas comunes (rótulo arriba y cifra debajo, como Inicio), centrada. Estas cifras no tienen línea de contexto en `page.json` y no se agregó texto, así que las filas son dos. Antes la cifra iba sobre el rótulo (`column-reverse`); ahora el orden visual coincide con el del HTML (`dt`, `dd`). Siguen en 3 columnas en todos los anchos y conservan `clamp(1.625rem, 3vw, 2.6rem)`. Relleno lateral de 24 px desde 768 px, 16 px desde 480 px, 8 px bajo 480 px y 0 bajo 360 px. La banda conserva la retícula hasta la parte B;
  - `verify-seo.mjs` suma el control de la línea de contexto de las 6 franjas (prefijo por idioma, plan y OTEC, en orden). Falla con dos casos rotos en `dist/` («Primera ejecución» en es y la OTEC quitada en en). `check-i18n.mjs` no depende de la línea de contexto ni de las cifras (cuenta encabezados, que no cambian);
  - medido (Playwright, local, es y en, claro y oscuro, 320 a 1.920 px): sin scroll horizontal, CLS 0, las 3 cifras en la misma línea y centradas en su celda. AT-158: a 320 px «+2.000» cabe en su columna con 1,4 px por lado y queda a 32 px de la cifra vecina; a 360 px, 8 px por lado y 46 px. Contraste sobre el fondo promedio (AT-162): claro, `text-soft` 4,98:1 y kicker 6,33:1; oscuro, peor kicker 5,00:1 (360 px, halo al 11 %) y peor bajada `text-soft` 5,63:1. La hoja `Achievements.css` ya existía en producción: no hay CSS aparte nuevo.
- **Consecuencias:** Talento Digital sigue la regla de Educación y Docente: fondo liso con puntos y banda con curvas de nivel. Las líneas «Primera ejecución» y «Segunda ejecución» desaparecen de la línea de contexto (el párrafo de `pf1164-2` conserva la mención). Felipe edita `DESIGN.md` 4.5, 7.8 y 11.9 (ADR-033); los bloques están en la bitácora `2026-11-25_E200-I11.md`.
- **Implementación (E200-I11, parte B, 25-11-2026):**
  - `ContourLines.astro` suma cuatro formas, generadas una vez (Catmull-Rom → Bézier cúbica) y versionadas como trazos, de 10 KB o menos cada una, con 13 curvas y la 5.ª y la 10.ª en dorado: **`dunes`** (780 × 420 px, 7.786 B), **`twin`** (440 × 300 px, 8.422 B), **`ravine`** (380 × 460 px, 4.952 B) y **`spurs`** (460 × 260 px, 8.173 B). Se pasan como parámetros (`shape` y `corner`), sin un SVG por página;
  - **qué las distingue** de las ocho anteriores (Inicio `a`/`b`, Educación `hill`/`range`, Desarrollador `summit`, Docente `slope`/`mound`, Instructor `valley`) y entre sí:
    - `dunes` (`pf1487`, esquina superior derecha): crestas onduladas, paralelas y de separación constante (25 px), en diagonal. La ladera `slope` de Docente, su espejo aparente, son terrazas casi rectas cada vez más separadas que bajan desde un punto; las dunas no tienen centro ni abanico, ondulan y mantienen el paso;
    - `twin` (`pf1164-2`, esquina inferior derecha): el único relieve con **dos cimas y un collado**: 3 y 2 anillos cerrados alrededor de cada cima y 8 envolventes. Inicio (`a`/`b`) y `hill` tienen una sola cima;
    - `ravine` (`pf1163`, borde izquierdo, mitad inferior): 13 **V redondeadas** abiertas al borde, con la punta aguas arriba (arriba a la derecha), como curvas de nivel que cruzan una quebrada. `valley` de Instructor son líneas paralelas casi verticales de borde a borde, sin puntas;
    - `spurs` (banda de cifras, esquinas superior izquierda e inferior derecha): curvas abiertas de borde a borde de la esquina con **dos lóbulos** (espolones) que apuntan al centro. Inicio usa anillos cerrados en la otra diagonal; aquí ni la forma (abierta y lobulada) ni la diagonal se repiten;
  - posición y máscara de cada pieza en el lado libre de texto. `dunes`: sobre el titular de la franja espejo, elipse de 760 × 260 px; bajo 1.024 px, solo en el relleno superior (`min(60vw, 420px)` × 50 px). `twin`: bajo el titular, elipse de 400 × 250 px; bajo 1.024 px, 230 × 100 px; bajo 640 px, 140 × 50 px, solo en el relleno inferior (a 320 y 360 px, la de 230 × 100 rozaba la línea de horas: 4,77:1 frente a 4,81:1 sin curvas). `ravine`: el contenido de la franja espejo va a la izquierda, así que la pieza solo se ve en el margen libre (`max(28px, 50vw − 600px)`) y en el relleno inferior (unión de dos máscaras); bajo 768 px no se dibuja. `spurs`: elipse `clamp(100px, 50vw − 440px, 520px)` × 220 px desde la esquina, antes de la cifra más cercana; bajo 1.024 px, 25vw × 50 px en el relleno;
  - `BootcampsZigzag` pasa la composición de cada franja `band` a `BootcampStripe` (`pieces`), que monta `ContourLines` con `mask="none"`; una franja `contour` sin composición corta el build. `Achievements` usa `Band` con `texture="contour"` y las dos piezas `spurs`. Las franjas `bg` y los puntos de la parte A no cambian;
  - **CSS (AT-165):** con las reglas nuevas, `ContourLines.css` pasaba del límite para insertarse en el HTML y se volvía una hoja aparte en las 7 páginas con curvas (Instructor pedía 3 hojas frente a 2 en producción). Las reglas de posición y máscara de las cuatro formas viven en `BootcampsZigzag.astro` y `Achievements.astro`; `ContourLines` solo suma los trazos. Todas las páginas vuelven a pedir 2 hojas, como producción;
  - `verify-seo.mjs` suma dos controles: la composición de cada franja (`dunes`, `twin` y `ravine` en las `band`, ninguna curva en las `bg`, sin retícula) y la banda de cifras con `spurs` arriba a la izquierda y abajo a la derecha, sin retícula. Cada uno falla con su caso roto en `dist/` (`twin` cambiado por `a`, y la banda de cifras con `texture-band`): 1.212 y 1.211 de 1.213 (el segundo caso también rompió el hash CSP de un script en línea, porque la reescritura de prueba cambió los saltos de línea del archivo). Con el original restaurado vuelve a 1.213 de 1.213;
  - medido (Playwright, local, es y en, claro y oscuro, 320, 360, 639, 768, 1.024, 1.366 y 1.920 px; 28 combinaciones, un contexto nuevo por caso): ninguna curva cruza texto, portadas ni chips (comparación por píxel con y sin curvas, con el texto oculto); sin scroll horizontal; CLS 0 (un 0,001 aislado a 639 px en oscuro no se repitió en 3 corridas, y producción da 0 en el mismo caso). Como no hay cruces, el peor contraste de texto en las zonas con curvas es el del fondo liso de la banda: `text-soft` 4,81:1 en claro y 5,15:1 en oscuro;
  - puntos de la parte A, peor punto aislado (AT-162): 4,19:1 en claro (kicker de 12 px de `pf1162` a 360 px) y 1,73:1 en oscuro (kicker «Instructor Senior» sobre un punto dorado, a 360 px); el fondo promedio da 5,00:1 y 5,10:1;
  - ritmo: recorrí la página completa a 1.366 px (claro y oscuro) y a 360 px (oscuro). Se lee ordenada, con puntos y curvas alternos, y las curvas son discretas; no se ve cargada.
- **Origen:** E200-I11, decisión de Felipe, 16-11-2026. **Estado:** Aceptada.
- **Verificación (E200-I11, parte C, 25-11-2026, preview `ef65d8b`):** Felipe aprobó Talento Digital en ambos temas tras la parte B. Playwright en la preview, 24 combinaciones (es y en, claro y oscuro, 320, 360, 768, 1.024, 1.366 y 1.920 px): 5 capas de puntos; `dunes`, `twin` y `spurs` en todos los anchos y `ravine` desde 768 px; ninguna curva cruza texto, portadas ni chips (comparación por píxel con y sin curvas); las 6 líneas de contexto con su OTEC; las 3 cifras centradas y en una misma línea; sin scroll horizontal; CLS 0 (un 0,0143 aislado en oscuro, en, 360 px no se repitió en 4 corridas, igual que producción). El `<main>` de Inicio, Educación, Desarrollador y Experiencia (es y en) es idéntico a producción pese al cambio de `ContourLines.astro`. Talento Digital pide las mismas 2 hojas, los mismos scripts y precargas que producción, sin JavaScript nuevo. PageSpeed de `/es/talento-digital/` y `/en/talento-digital/` en tres rondas a la misma hora: preview móvil 100/100, 100/98 y 100/100 y escritorio 100; producción móvil 99/99, 100/100 y 99/100 y escritorio 100. Sin regresión (el 98 no se repitió). CLS 0 y TBT 0 en todos los casos; LCP móvil de 0,93–0,95 s en la preview frente a 1,53 s en producción; peso +15 KB por los SVG en línea.

## ADR-120 · Foro: campo de puntos en la cabecera y en «Conversación», y curvas de nivel en «Participar en tres pasos»
- **Contexto:** E200-I12. En Foro, la cabecera y «Conversación» van sobre fondo liso y «Participar en tres pasos» usa la cuadrícula, a diferencia de las páginas ya ajustadas en E200 (revisión de Felipe en producción, 16-11-2026).
- **Decisión (de Felipe, 16-11-2026):**
    - campo de puntos en la cabecera y en la parte superior de «Conversación», con los comentarios de Giscus siempre sobre fondo liso;
    - curvas de nivel con composición propia en «Participar en tres pasos»: un sendero que sube en diagonal desde la esquina inferior izquierda.
- **Implementación (E200-I12, 26-11-2026):**
  - `ForumHeader.astro`: `texture-dots` y `texture-halo` en capas absolutas `aria-hidden` detrás del contenido, como en Instructor, sin variable propia.
  - `GiscusSection.astro`: prop `texture` (`'none'` por defecto, `'dots'`) y atributo `data-conversation-texture`. Con `'dots'`, las dos capas cubren los primeros 400 px de la sección (encabezado y aviso) y se desvanecen hacia abajo (opacas hasta el 55 %, transparentes al 100 %), combinadas con la máscara radial de `texture-dots`. El panel `surface` sólido queda encima, así que los comentarios nunca llevan puntos. Solo `Conversation.astro` pasa `texture="dots"`; Recursos (`RouteThread.astro`) no cambia.
  - `ContourLines.astro`: forma `trail` (lienzo de 1.600 × 520 px, anclada en `bottom-left`, 10.015 B de trazos): 13 curvas en U anidadas alrededor de un eje que sube en diagonal desde la esquina inferior izquierda, con las puntas redondeadas arriba a la derecha; la 5.ª y la 10.ª en dorado. Se generó una vez (Catmull-Rom → Bézier) y se versiona solo el resultado.
  - `StepsBand.astro`: `Band` con `texture="contour"`, sin retícula. La máscara vive aquí (AT-165), sobre la capa completa: columna del margen izquierdo hasta 20 px antes del contenido (`max(16px, 50vw − 600px)`), relleno inferior desde la izquierda (elipse de 60vw × 60 px) y, desde 1.024 px, la esquina superior derecha junto al encabezado centrado (elipse de `clamp(200px, 50vw − 290px, 40vw)` × 230 px). Bajo 1.024 px, solo el relleno inferior (70vw × 52 px).
  - Configuración de Giscus, `CategoriesGrid`, `public/_headers` y `wrangler.jsonc`: sin cambios. Sin JavaScript ni dependencias.
- **Verificación (local, Playwright, 26-11-2026):** es y en, claro y oscuro, 360, 768, 1.024, 1.366 y 1.920 px: ninguna curva cruza textos, íconos ni enlaces (comparación píxel a píxel con las curvas ocultas, dentro de las cajas de cada línea de texto), sin scroll horizontal y CLS 0. Puntos: fondo promedio de 4,86:1 o más en todo texto; peor punto aislado 3,30:1 (rótulo «Comunidad» en oscuro a 360 px, AT-162). Giscus carga con su tema y su idioma; con giscus.app bloqueado se ve el marcador. Foro y Recursos piden las mismas hojas y scripts que producción.
- **Consecuencias:** `GiscusSection` gana una opción de fondo con puntos que solo usa Foro; el hilo de Recursos no cambia. Las categorías quedan lisas. Felipe edita `DESIGN.md` 4.5 y 11.10 (ADR-033) con los bloques de `99_bitacora/2026-11-26_E200-I12.md`.
- **Origen:** E200-I12, decisión de Felipe, 16-11-2026. **Estado:** Aceptada.

## ADR-121 · Contacto: fondos de la épica y envío con contorno trazado
- **Contexto:** E200-I13. En Contacto, la cabecera va sobre fondo liso y «Canales de contacto» usa la cuadrícula. Al enviar el formulario aparece sobre el botón el texto «Enviando tu mensaje…», que Felipe considera burdo (revisión en producción, 16-11-2026).
- **Decisión (de Felipe, 16-11-2026, entre 3 vistas previas en el chat):**
    - campo de puntos en la cabecera y curvas de nivel con composición propia en «Canales de contacto» (dos lóbulos en el borde superior);
    - el envío se muestra en el propio botón con la opción «Contorno que se traza»: contorno con un trazo `gold` → `vibrant` que recorre el perímetro mientras se envía, y relleno dorado con ✓ al terminar bien;
    - la frase de envío deja de verse, pero se sigue anunciando a los lectores de pantalla;
    - la redirección a Agradecimiento espera 600 ms para que se vea la confirmación (inmediata con movimiento reducido).
- **Excepción de movimiento en bucle (DESIGN.md 1.5 y 8):** el trazo del botón es la segunda animación en bucle del sitio, después de ADR-115. Es una excepción acotada: solo existe mientras el botón está en `data-state="sending"` (lo que tarda la respuesta del servidor), es decorativa (`aria-hidden`), solo CSS y sin CLS, y con `prefers-reduced-motion: reduce` el trazo queda fijo alrededor del botón. No sienta precedente.
- **Relleno dorado y «sin color de éxito» (DESIGN.md 7.10 y 11.13):** el relleno usa el botón dorado del sistema (7.3, `orient-950` sobre `gold`, 12,43:1), no un color de éxito. El éxito se comunica con el ✓, la redirección y la página de Agradecimiento; el sistema sigue sin color de éxito ni de error.
- **Implementación (E200-I13, 26-11-2026):**
  - `ContactHeader.astro`: `texture-dots` y `texture-halo` en capas absolutas `aria-hidden`, como en el Foro, sin variable propia.
  - `ContourLines.astro`: forma `lobes` (lienzo de 640 × 240 px, 5.227 B de trazos): 13 curvas abiertas anidadas, algo deformadas y recostadas hacia el centro, con la 5.ª y la 10.ª en dorado; se dibuja para `bottom-left` y se usa en `top-left` y `top-right`.
  - `ChannelsBand.astro`: `Band` con `texture="contour"`, sin retícula. La máscara vive aquí (AT-165): dos elipses en las esquinas superiores de `clamp(120px, 50vw − 250px, 620px)` × 190 px, que dejan libre el centro del encabezado y se apagan antes de las tarjetas; bajo 1.024 px, solo el relleno superior (42vw × 52 px).
  - `ContactForm.astro`: el botón (`Button` primario con la clase `send-button`) suma tres capas `aria-hidden`: el relleno dorado (`scaleX` de 0 a 1 en 550 ms), un SVG con un `rect` de `pathLength="100"` y el degradado `contact-send-gradient`, y el par de íconos `send` / `check`. El texto y el nombre accesible no cambian. Los estados `data-state="sending"` y `"done"` no usan colores sueltos ni tienen hover.
  - `contact.ts`: `aria-busy="true"` y `data-state` durante el envío; desde que el formulario es válido, un segundo clic o Enter no hace nada (también mientras se descarga Turnstile); la región `role="status"` con `data-form-status` recibe «Enviando tu mensaje…» con `sr-only` y solo se ve si hay un error; al volver desde Agradecimiento con «Atrás» (bfcache), el botón se reinicia.
  - `verify-seo.mjs`: controles de los fondos y de las capas del botón. El script en línea de Contacto cambia de hash: Felipe actualiza `public/_headers` (ADR-092).
- **Verificación (local, Playwright, 26-11-2026, todo simulado por decisión de Felipe):** fondos en es y en, claro y oscuro, a 360, 768, 1.024, 1.366 y 1.920 px, sin scroll horizontal y sin curvas sobre el encabezado ni las tarjetas. Estados con Turnstile y `/api/contacto` interceptados en el navegador: enviando, enviado (redirección a los 600 ms), error 500 (botón normal, error visible y anunciado) y cuatro clics o Enter seguidos con un solo POST; con movimiento reducido, trazo fijo y redirección inmediata. El botón no cambia de tamaño en ningún estado.
- **Consecuencias:** el botón de envío deja de ser un `Button` primario sin estados. Felipe edita `DESIGN.md` 1.5, 4.5, 7.3, 7.10, 8 y 11.12 (ADR-033) con los bloques de `99_bitacora/2026-11-26_E200-I13.md`. La prueba con el formulario real queda para Felipe en producción (AT-100 y AT-147).
- **Origen:** E200-I13, decisión de Felipe, 16-11-2026. **Estado:** Aceptada.

## ADR-122 · Recursos: catálogo de rutas, página propia por ruta y «Más recursos» con logos (sustituye en parte a ADR-079, ADR-080 y ADR-081)
- **Contexto:** E200-I14. La sección de la ruta despliega sus 25 pasos completos, empuja «Más recursos» muy abajo y está atada a una sola ruta. La conversación de la ruta no se mantendrá por ruta, y «Más recursos» muestra la cantidad de materiales en una insignia poco atractiva (revisión de Felipe en producción, 16-11-2026).
- **Decisión (de Felipe, 16-11-2026, sobre un lienzo de diseño con 3 alternativas y 3 vistas previas en el chat):**
    - Recursos muestra un catálogo de rutas en tarjetas (alternativa A);
    - cada ruta tiene su propia página, con índice de etapas y detalle de la etapa elegida (diseño de la alternativa C);
    - se elimina la conversación de la ruta;
    - «Más recursos» lleva el logo oficial de cada temática y tarjetas (opción 1);
    - la cabecera usa el campo de puntos y el catálogo usa curvas de nivel.
- **Diseño de la solución (visto bueno de Felipe, 26-11-2026, E200-I14 tarea 1):**
    - **URL:** `/es/recursos/rutas/<id>/` ↔ `/en/resources/paths/<id>/`; el slug es el id de la ruta (el mismo de `rutas-progreso`), sin traducir (ADR-025). Cada etapa tiene un ancla compartible: `#etapa-N` / `#stage-N`.
    - **Generación desde los datos:** en `src/content/resources/page.json`, `route` pasa a la lista `routes`. Una página dinámica `[slug].astro` por idioma con `getStaticPaths`; `routes.ts` deriva `learningPathRoutes` de los mismos datos, así que cada ruta entra sola al selector de idioma, al sitemap con sus alternativas (`astro.config.mjs`) y a `check:i18n`. Una ruta nueva se agrega con datos, sin código.
    - **Compatibilidad:** `?ruta=<id>` en Recursos lleva a la página de la ruta con `location.replace` (el `_redirects` de Workers no distingue la query: no hay línea nueva). Sin JavaScript, `?ruta=` muestra Recursos con la tarjeta de la ruta. `rutas-progreso` conserva su formato `{"<id>": [ids]}`, sin migración. El JSON-LD `Course` pasa a la página de su ruta (`@id` `<página>#curso`, `url` = la página) y Recursos queda sin JSON-LD.
    - **Reparto:** E200-I14 (parte A) y E200-I14b («Más recursos», campo de puntos en la cabecera, revisión completa y cierre).
- **Implementación, parte A (E200-I14, 26-11-2026):**
  - `RouteCatalog.astro` (reemplaza a `RouteBand` y `RouteSteps` en Recursos): banda con curvas de nivel en collado (`saddle`, ContourLines: 13 curvas de un punto de silla en el borde izquierdo a media altura, lienzo de 560 × 640 px, 4.639 B), máscara en el componente (margen libre del contenedor hasta 20 px antes de las tarjetas; bajo 1.024 px no se dibuja, AT-165). Una tarjeta `surface` por ruta (rótulo, h3, resumen, duración y conocimientos previos, «6 etapas · 25 pasos», progreso y botón «Ver la ruta» / «Continuar la ruta») y un espacio de contorno discontinuo para las próximas rutas. 2 columnas desde 1.024 px.
  - `RoutePage.astro`, `RouteHeader.astro` y `RouteExplorer.astro`: cabecera con «Todas las rutas», h1, resumen, 3 datos y progreso; índice de etapas (pegajoso a la izquierda desde 1.024 px, arriba bajo esa medida) con avance por etapa, y detalle con los pasos de la etapa elegida y enlaces de etapa anterior y siguiente. La etapa visible la decide el CSS con `:target` (sin ancla, la primera), solo con JavaScript (`@media (scripting: enabled)`): no hay CLS ni al abrir un enlace a una etapa, y atrás y adelante funcionan sin código. Se retira el buscador de la ruta, que no encaja con el detalle por etapa.
  - Controles que solo existen con JavaScript (casillas, contadores, progreso y botones de etapa): atributo `data-js-only`, ocultos con `@media (scripting: none)` en `global.css` y presentes desde el primer pintado con JavaScript (CLS 0).
  - `RouteThread` retirado; `GISCUS_TERMS` queda en `foro-general`. El hilo `ruta-desarrollo-web-ia` sigue en GitHub Discussions. Política de privacidad: «El Foro usa Giscus…» y `PRIVACY_POLICY_VERSION` sube a `2026-11-26` (ADR-087); lo valida Felipe antes del merge.
  - AT-165: al retirar `RouteThread`, el CSS de `GiscusSection` deja de compartirse y el del Foro pasaba de 4 KB (4.496 B). Se recortó sin cambio visual (posición de las capas y grillas con utilidades de la hoja global, máscara de `StepsBand` con variables): el Foro vuelve a pedir una sola hoja, como producción.
  - Controles: `check:i18n` suma las páginas de ruta desde `page.json`; `verify-seo` revisa el catálogo, la página de ruta, el sitemap (24 URL) y el `Course`, y se comprobó que falla ante casos rotos.
- **Implementación, parte B (E200-I14b, 26-11-2026):**
  - «Más recursos» (opción 1): cada encabezado lleva el logo oficial a la izquierda en una placa de 44 px (`--tech-plate-bg`, ADR-069; `python.svg` y `java.svg` de `src/assets/technologies/` como `<img>` decorativos, y el ícono `linkedin` en `orient-600`), el h3 y, a la derecha, la cantidad en texto `text-soft` de 13 px («2 materiales» / «2 resources»; singular «1 material»), sin la insignia oculta. Las tarjetas no cambian. En `page.json`, `logo` por temática y `count` / `countOne`.
  - `ResourcesHeader` con el campo de puntos y el halo (4.5), como el Foro y Contacto.
  - `verify-seo` revisa logos, cantidades y capas de la cabecera (probado ante casos rotos). Recursos sigue pidiendo 2 hojas y el Foro 1 (AT-165); sin hashes nuevos.
- **Sustituye en parte:** ADR-079 y ADR-080 en la composición de la ruta dentro de Recursos y en su conversación; ADR-081 en la presentación de las temáticas. La clave `rutas-progreso`, el enlace `?ruta=` (ahora hacia la página de la ruta) y el JSON-LD `Course` (ahora en la página de la ruta, ADR-082) se mantienen.
- **Consecuencias:**
    - aparecen páginas nuevas por ruta, que entran al mapa de rutas, al sitemap y a los controles;
    - una ruta nueva se agrega con datos, sin código de página nuevo;
    - Giscus queda solo en Foro, y la política de privacidad se actualiza con su regla de versión (ADR-087);
    - Felipe quita de `public/_headers` el hash del script en línea retirado de Recursos;
    - Felipe edita `DESIGN.md` 4.5, 11.2 y 11.11 (ADR-033) con los bloques de la bitácora de E200-I14b.
- **Origen:** E200-I14 y E200-I14b, decisión de Felipe, 16-11-2026 y 26-11-2026. **Estado:** Aceptada (implementada el 26-11-2026).

## ADR-125 · Miniatura Open Graph nueva y «> whoami» decorativo sin traducir (sustituye en parte el criterio de `DESIGN.md` 2.4)
- **Contexto:** E200-I15. La miniatura Open Graph anterior (1.424 × 752 px) no seguía el lenguaje visual de E200. `DESIGN.md` 2.4 establece que la imagen solo lleva el nombre propio y las insignias, para que sirva a los dos idiomas.
- **Decisión (de Felipe, 26-11-2026):**
    - nueva imagen Open Graph de estilo tecnológico sobre campo de puntos: retrato del hero en un panel tipo ventana a la izquierda; «> whoami» en IBM Plex Mono; «Felipe» y «Cuevas» en Sora 700 («Cuevas» sobre un bloque `vibrant`), y las 4 insignias de certificación del hero. Sin enlaces ni dominio;
    - fuente de 2.400 × 1.260 px en `src/assets/og-portada.jpg`; el build sigue entregando 1.200 × 630 px (`home-og-image.ts`, `verify:seo`);
    - «> whoami» es texto decorativo (un comando de terminal) que no se traduce, como el nombre propio y las insignias: la misma imagen sirve a `/es/` y `/en/`, y el texto alternativo se sigue declarando por idioma.
- **Sustituye:** en parte el criterio de `DESIGN.md` 2.4 («solo lleva el nombre propio y las insignias»): se admite además «> whoami». El resto de 2.4 se mantiene. Felipe actualiza `DESIGN.md` con el bloque de la bitácora `99_bitacora/2026-11-26_E200-I15.md`.
- **Consecuencias:** ningún otro texto visible entra en la imagen sin un ADR nuevo. Si cambia la imagen, se revisa `ogImageAlt` en `src/content/pages/*.json`.

## ADR-126 · Permissions-Policy sin `browsing-topics` (sustituye en parte a ADR-092)
- **Contexto:** cierre de E200, AT-169. Chrome avisa «Unrecognized feature: browsing-topics» por la `Permissions-Policy` que fijó ADR-092 en `public/_headers`. La API Topics ya no la reconoce el navegador, así que la directiva no aporta protección y solo ensucia la consola.
- **Decisión (de Felipe, 26-11-2026):** quitar `browsing-topics=()` de `Permissions-Policy`. Se mantienen cámara, micrófono, geolocalización, pagos y USB desactivados. Felipe aplicó el cambio en `public/_headers` (ADR-033) en el commit `322f4e7`.
- **Verificación (26-11-2026, dicho por Felipe, `curl` a producción):** `https://felipecuevas.dev` responde 200 y su `Permissions-Policy` ya no trae `browsing-topics`.
- **Sustituye:** en parte a ADR-092, solo en la lista de funciones de `Permissions-Policy`. El resto de ADR-092 (CSP con hashes y demás cabeceras) sigue vigente. ADR-092 no se edita.
- **Consecuencias:** AT-169 queda resuelto. Agregar de nuevo una directiva a `Permissions-Policy` exige un ADR.

## ADR-127 · Se retira la utilidad de aparición al hacer scroll `reveal.ts` (sustituye en parte a ADR-045)
- **Contexto:** auditoría de limpieza del 26-11-2026 (rama `limpieza-proyecto`). `src/scripts/reveal.ts` (`initReveal()`) y las reglas CSS de `[data-reveal]` nacieron en E20-I04 (ADR-045) para páginas que necesitaran aparición al hacer scroll. Ninguna página la adoptó: ningún módulo importa `initReveal`, ningún marcado usa `data-reveal` y la clase `reveal-ready` no aparece en `dist/`. La sección 8 de `DESIGN.md` sigue describiéndola como utilidad disponible.
- **Decisión (de Felipe, 26-11-2026):** retirar `src/scripts/reveal.ts`, las reglas `.reveal-ready [data-reveal]` y la regla de impresión `[data-reveal]` de `src/styles/global.css`. Los tokens de movimiento (`--duration-slow`, `--ease-out-soft`) no se tocan: siguen en `@theme static` (ADR-045).
- **Sustituye:** en parte a ADR-045, solo en la «utilidad de aparición» (el módulo, el atributo `data-reveal`, la clase `reveal-ready` y su punto de prueba de impresión). El resto de ADR-045 (sin AOS, movimiento reducido y tokens) sigue vigente. ADR-045 no se edita.
- **Consecuencias:** si una página necesita aparición al hacer scroll, se vuelve a diseñar con un ADR nuevo. Felipe actualiza `DESIGN.md` 8 (ADR-033) con el bloque de la bitácora `99_bitacora/2026-11-26_limpieza-proyecto.md`. No se quitó ninguna dependencia: la auditoría confirmó que las 14 declaradas en `package.json` tienen uso.
- **Origen:** auditoría de limpieza, decisión de Felipe, 26-11-2026. **Estado:** Aceptada.

## ADR-128 · Épica permanente E210 · Mejora continua (sustituye en parte a ADR-056)
- **Contexto:** E200 cerró el 26-11-2026. Desde entonces los pendientes quedan «fuera de épica» y cada mejora o página nueva que pida Felipe no tiene dónde vivir con las reglas del plan (iteración, criterios, bitácora y ADR).
- **Decisión (de Felipe, 07-12-2026):**
    - se crea **E210 · Mejora continua** (`210_epica-mejora-continua/`), que **nunca se cierra**;
    - recibe tres tipos de iteración: corrección (bugs y pendientes), mejora (visual o estructural) y nueva (funcionalidad o página);
    - cada encargo es una iteración `E210-I<NN>` correlativa, con complementos `b` si no cabe en una sesión;
    - las iteraciones cerradas y sus bitácoras no se editan;
    - **rama corta por iteración** desde `main`, revisión en local y sin URL de preview (ADR-124 sigue vigente);
    - los pendientes fuera de épica pasan al backlog de E210.
- **Sustituye en parte:** ADR-056 en «No se crea una épica de arreglos», para el trabajo posterior a E200. ADR-107 no cambia: sus reglas eran solo para E200.
- **Consecuencias:** el contador del plan crece con cada iteración de E210; `registro-log.md` deja de tener «pendientes fuera de épica»; `AGENTS.md` sección 2 cambia (bloque en la bitácora, lo aplica Felipe por ADR-033).
- **Origen:** E210-I00, decisión de Felipe, 07-12-2026. **Estado:** Aceptada.

## ADR-129 · Animaciones de aparición y salida al hacer scroll con CSS (sustituye en parte a ADR-127 y a `DESIGN.md` 1.5 y 8)
- **Contexto:** E210-I01. Felipe quiere que los elementos importantes de cada página aparezcan y se desvanezcan al hacer scroll, sin sumar JavaScript. `DESIGN.md` prohibía las animaciones de entrada al hacer scroll en Inicio y limitaba los desplazamientos a 2–4 px; ADR-127 retiró la utilidad con `IntersectionObserver` y pide un ADR nuevo para volver a tener aparición al hacer scroll. Las animaciones vinculadas al scroll son Baseline «newly available» desde Firefox 159 (27-10-2026). Firefox exige una duración distinta de cero aunque el tiempo no controle el avance. La regla global de movimiento reducido podría no apagarlas (AT-171).
- **Decisión (de Felipe, 07-12-2026 y 08-12-2026):**
    - aparición y salida **solo con CSS** (`animation-timeline: view()` y `animation-range`), declaradas con `@theme` (`--animate-*` con sus `@keyframes`) y las utilidades `scroll-reveal` y `scroll-reveal-figure` en `src/styles/global.css`; sin JavaScript ni dependencias;
    - opacidad y 12 px de desplazamiento vertical; en cifras, además, escala de 0,98 a 1; curva `linear`; sin desenfoque, parallax ni bucles;
    - entrada de `entry 0%` a `entry 60%` y salida de `exit 40%` a `exit 100%`; `animation-fill-mode: none`, así que en reposo no hay animación aplicada;
    - escalonado solo en cifras, con `--reveal-index` y un 6 % del rango por índice;
    - la clase va en el envoltorio (`li` o celda), no en la tarjeta, para no pisar el `translate` del hover; con foco dentro (`:focus-within`) no hay animación;
    - todo dentro de `@media (prefers-reduced-motion: no-preference)` y `@supports ((animation-timeline: view()) and (animation-range: entry))`; animación apagada en `print`; `animation-timeline` se declara después del atajo `animation` y la duración no es cero;
    - solo en los elementos del mapa de `DESIGN.md` 8; nunca en la primera pantalla, el hero, controles pegajosos, iframes ni carriles con scroll propio.
- **Sustituye en parte:** ADR-127 en «si una página necesita aparición al hacer scroll, se vuelve a diseñar con un ADR nuevo» (este es ese ADR; `reveal.ts` no vuelve); `DESIGN.md` 1.5 y 8 en la prohibición de animaciones de entrada al hacer scroll en Inicio y en el tope de 4 px para estas animaciones; las líneas «sin animaciones de entrada» de `DESIGN.md` 11.5 y 11.7 a 11.12. ADR-045 (sin AOS) sigue vigente.
- **Consecuencias:** Felipe aplicó en `DESIGN.md` los bloques de la fase 1 (ADR-033). Una página nueva que quiera estas animaciones usa la misma utilidad y suma sus elementos al mapa de `DESIGN.md` 8.
- **Origen:** E210-I01, decisión de Felipe, 07-12-2026 (amplitud) y 08-12-2026 (mapa, rango, nombres y escalonado). **Estado:** Aceptada.
- **Actualización (E210-I01, fase 2B, 08-12-2026; decisión de Felipe y regla de la primera pantalla):**
    - **Regla «nunca en la primera pantalla», medida:** un elemento animado debe empezar bajo el borde inferior de la ventana al cargar y tener opacidad 1, en 360 × 740, 768 × 1.024, 1.280 × 800 y 1.366 × 638 y en la matriz de ADR-016 (1.440 × 770, 1.536 × 734 y 1.920 × 950), en `es` y en `en`. Si no lo cumple, sale del mapa.
    - **Evidencia que sacó elementos del mapa:** `StepsBand` de Foro (1.366 × 638: borde superior en 650 px y opacidad 0 al cargar; 360 × 740 en `/en/forum/`: 629 px y 0,71); `RouteCatalog` de Recursos (1.280 × 800: 644–672 px y 0,41–0,50; 360 × 740: 662 px y 0,24); `ChannelsBand` de Contacto (1.366 × 638: 619–650 px y 0 a 0,31); `ProfilesGrid` de Experiencia (1.920 × 950: 883 px y 0,15).
    - **Mapa final:** Inicio (cifras de `StatsBand`, escalonadas, y encabezado de `Testimonials`); Educación (`FormationSection` desde la 2.ª celda, encabezado de `CertificationsSection` y cifras de `ReufClosing`, escalonadas); Desarrollador (`TechnologyWall` y `Portfolio`); Docente (`InstitutionsZigzag` desde la 2.ª franja y `SpecialRoles`); Instructor (`CoursesMosaic`, `PlansTimeline` y `TeachingGrid`); Talento Digital (`BootcampsZigzag` desde la 2.ª franja y cifras de `Achievements`, escalonadas); Foro (`CategoriesGrid`); Recursos (`ThemeGrid`). Experiencia, Contacto, Privacidad, Agradecimiento, 404 y la página de ruta no llevan.
    - **Franjas:** la clase va en el contenedor interno de `ThemeStripe` (prop `reveal`), así que el fondo de la franja queda quieto. Donde la tarjeta era el propio `li` o la pieza de la grilla (`CategoriesGrid`, `TeachingGrid` y `CoursesMosaic`), se agregó un envoltorio que la contiene.
    - **Rango de salida:** no cambia (decisión de Felipe). La línea de tiempo `view()` respeta el `scroll-padding-top` de 76 px (medido), así que la salida ocurre casi entera bajo la barra pegajosa.
- **Actualización (cierre de E210-I01, 08-12-2026; decisión de Felipe):** «nunca en la primera pantalla» se mide en la matriz de ADR-016 (1.366 × 638, 1.440 × 770, 1.536 × 734 y 1.920 × 950) y a 360, 768 y 1.280 px, en `es` y `en`. Fuera de esos tamaños (ventanas de 1.080 px o más de alto), una pieza puede cargar a medio aparecer y llega a reposo al bajar: se acepta (AT-173, aceptado). La regla no cambia en lo demás.

## ADR-130 · Recursos: temática «Inteligencia Artificial», enlaces internos y páginas de artículo de la bóveda (sustituye en parte a ADR-079 y ADR-122)
- **Contexto:** E210-I02. Felipe quiere una temática de Inteligencia Artificial en «Más recursos» y una página que presente su SKILL especs. El modelo de la bóveda (ADR-079) prevé artículos, pero un recurso solo admite una URL externa o un archivo local, la misma para los dos idiomas (AT-172).
- **Decisión (de Felipe, 07-12-2026 y 08-12-2026):**
    - «Más recursos» suma, al final y después de Java, la temática «Inteligencia Artificial» / «Artificial Intelligence» con el ícono genérico `ai-chip` (chip con «AI», en `currentColor`) en la placa de ADR-069; no se usa el logo de Claude, porque las pautas de marca de Anthropic piden aprobación previa; el ícono lo creó Felipe junto con Claude en otro chat y es de su autoría, sin problema de licencia (dicho por Felipe, 08-12-2026);
    - los artículos viven en `src/content/resources/articles.json` y tienen página propia en `/es/recursos/articulos/<id>/` ↔ `/en/resources/articles/<id>/`, generada desde datos y con slug sin traducir (ADR-025); un artículo nuevo se agrega con datos, sin código de página;
    - un recurso de `items.json` lleva `url` o `article` (exactamente uno; `article` es el id de `articles.json` y el build falla si no existe); el de tipo artículo enlaza a su página en el idioma activo, en la misma pestaña y sin el aviso de enlace externo;
    - el primer artículo presenta la SKILL especs.
- **Sustituye en parte:** ADR-079 en el modelo de URL de los recursos (suma el enlace interno por idioma); ADR-122 en las temáticas de «Más recursos» (pasan a cuatro). El resto de ambos sigue vigente.
- **Consecuencias:** las páginas de artículo entran al mapa de rutas, al sitemap y a los controles; BL-09 queda abierto para los artículos siguientes; Felipe aplica en `DESIGN.md` 11.2 y 11.11 los bloques de la bitácora (ADR-033).
- **Origen:** E210-I02, decisión de Felipe, 07-12-2026 y 08-12-2026. **Estado:** Aceptada.
- **Actualización (cierre de E210-I02, tramo B, 08-12-2026):** el artículo `especs` se publica con el patrón «Documento con índice» (cabecera con campo de puntos y halo, índice pegajoso desde 1.024 px y 9 secciones con h2), un bloque de código nuevo (`CodeBlock.astro`: `<pre><code>` en IBM Plex Mono 400 de 14 px, fondo `surface`, borde `border`, sin radio, `overflow-x: auto`, `tabindex="0"`, `role="region"` y `aria-label`; sin botón de copiar), preguntas frecuentes en `<details>` nativo y JSON-LD `TechArticle` (autor = Person por `@id`, `inLanguage` por idioma, `datePublished` y `about` = `SoftwareSourceCode` con repositorio, versión y licencia MIT). Animación (ADR-129): la sección 1, la cabecera y el índice nunca se animan; las secciones 2 a 9 (salvo la de niveles) y las 3 tarjetas de niveles sí, medidas bajo la primera pantalla en todos los tamaños de la regla. Sitemap con 26 URL. Felipe aplica en `DESIGN.md` 8, 11.2 y 11.11 los bloques de la bitácora (ADR-033).
## ADR-131 · Cloudflare Web Analytics con inyección automática, CSP y política de privacidad nueva (sustituye en parte a ADR-101 y ADR-092)
- **Contexto:** E210-I03 y AT-168. Cloudflare inyecta en el borde el beacon de Web Analytics (`static.cloudflareinsights.com/beacon.min.js`) en todas las páginas, y la CSP de `public/_headers` lo bloquea: es el único error de consola y la causa del 92 en Recomendaciones de PageSpeed Insights. ADR-101 (punto 3) dejó Web Analytics para una iteración propia con ADR, CSP y nueva versión de la política. La documentación de Cloudflare (FAQ, leída el 08-12-2026) pide el script en `script-src` y `'self'` en `connect-src` para la inyección automática.
- **Decisión (de Felipe, 08-12-2026):** se activa Cloudflare Web Analytics porque le interesan sus estadísticas (Search Console no mide el tráfico del sitio). (1) inyección automática en el borde, con el host `https://static.cloudflareinsights.com` completo en `script-src`; (2) visitantes de la UE excluidos con el ajuste del panel, que hace Felipe antes del merge; (3) solo se informa en la política, sin banner ni consentimiento, sin asesoría legal y con la validación del especialista en BL-08; (4) sin páginas excluidas; (5) `PRIVACY_POLICY_VERSION` y «Vigente desde» con la fecha real del despliegue, que Felipe fijó en `2026-12-09`; (6) `scripts/psi.mjs` suma la categoría `best-practices`.
- **Decisión (del agente, dentro del alcance):** el host completo se justifica porque el `src` inyectado lleva un tramo después de `beacon.min.js`, que un *source* terminado en archivo no cubre; `connect-src` no cambia (ya tiene `'self'` y los datos van a `/cdn-cgi/rum` del propio dominio). La política suma la sección «Estadísticas de visitas (Cloudflare Web Analytics)» (destinatario, finalidad, categorías de datos, exclusión de la UE y, «según Cloudflare», sin cookies ni almacenamiento local) y deja de decir que el sitio no usa analítica. Orden: ajuste de la UE en el panel, luego un solo merge con política y CSP. `verify:seo` suma la sección `analitica` a la lista de secciones de la política y el término «web analytics». `public/_headers` lo pega Felipe con el bloque de la bitácora (ADR-033; decisión de Felipe del 08-12-2026). Sin dependencias nuevas.
- **Consecuencias:** cierra AT-168. Sustituye en parte a ADR-101 (punto 3: Web Analytics deja de estar sin activar) y a ADR-092 (lista de orígenes de `script-src`). `verify:seo` no cambia: la lista de hashes es la misma. **Reversa:** quitar el host de `script-src` (Felipe, `_headers`) o desactivar la inyección en el panel de Cloudflare. Solo quitar el host deja de enviar datos pero vuelve el error de AT-168; desactivar la inyección lo evita. En ambos casos, una versión nueva de la política quita la sección.
- **Origen:** decisión de Felipe el 08-12-2026 (E210-I03). **Estado:** Aceptada (decisiones del 08-12-2026); registrado el 08-12-2026 en el tramo A de E210-I03.
## ADR-132 · Patrones del artículo de la bóveda: terminal ilustrativa, antes y después, flujo de pasos, medidor de niveles, dos caminos y definición destacada (sustituye en parte a ADR-115 y ADR-130)
- **Contexto:** E210-I04. La página del artículo especs (ADR-130) se lee plana: 9 secciones con el mismo ritmo, sin acción en la cabecera y con un `<h1>` de 12 palabras que no dice que es una SKILL. Felipe aprobó una propuesta visual (lienzo del 09-12-2026) y `DESIGN.md` 11.1 exige documentar los patrones nuevos antes de implementarlos.
- **Decisión (de Felipe, 09-12-2026):**
    - **Cabecera 7 + 5** desde 1.024 px: rótulo con temática y tipo, `<h1>` corto («SKILL especs: primero el plan, después el código» / «especs SKILL: plan first, code second»), bajada, botón **primario** «Descargar especs.zip» (con el peso en el nombre accesible) y **secundario** «Ver en GitHub», nota de versión, terminal ilustrativa y `dl` de 3 datos en tira con bordes. Sin botón dorado: 7.3 y ADR-112 no cambian. El `<title>` no cambia; el `headline` del `TechArticle` toma el `<h1>`.
    - **Terminal ilustrativa** (`DESIGN.md` 7.15): `<figure>` con `<figcaption>` visible que la declara ejemplo; panel sin radio, línea superior `gold` de 2 px y sombra `card`; es la **única superficie oscura del tema claro** y se declara con variables de componente (ADR-046): `--terminal-bg` (`orient-950` / `orient-900`), `--terminal-border` (ninguno / `orient-50` al 10 %), `--terminal-text` (`orient-50`: 16,71:1 / 14,75:1), `--terminal-muted` (`orient-50` al 75 %: 9,60:1 / 8,74:1), `--terminal-prompt` (`gold`: 12,43:1) y `--terminal-ok` (`vibrant`: 7,54:1 / 6,65:1). Cuerpo en `<pre><code>` IBM Plex Mono 400 de 14 px con `overflow-x: auto`, `role="region"`, `aria-label` y `tabindex="0"`. Solo muestra lo que el artículo afirma. No anima y reserva su alto (IBM Plex Mono no se precarga).
    - **Antes y después** (11.2): dos tarjetas en paralelo, «Sin plan» sobre `bg-alt` con contorno `border` y «Con especs» sobre `surface` con contorno `primary` al 25 % (oscuro: `vibrant` al 30 %, valores del chip 7.7) y sombra `card`; sin degradado superior ni elevación.
    - **Flujo de pasos** (11.2, variante de la línea de tiempo): `<ol>` de 4 pasos bajo una línea `gold` → `vibrant` de 2 px con nodos circulares de 40 px; el último, relleno `gold` con número `orient-950` (12,43:1). Números decorativos; el orden lo da la lista. Sin tarjetas ni punto vivo.
    - **Medidor de niveles** (11.2): tres tramos de 6 px con el degradado de la barra de progreso de Recursos; vacíos en `orient-950` al 8 % (oscuro: `orient-50` al 10 %). Decorativo (`aria-hidden`).
    - **Dos caminos** (11.2): dos tarjetas `surface` con contorno `border` y línea superior de 2 px (`gold` en Claude, `vibrant` en Claude Code), una columna bajo 768 px. Ninguna condición de instalación se omite.
    - **Definición destacada** (11.2): bloque `bg-alt` con contorno `border`, caja de ícono de 64 px y párrafo con énfasis.
    - **Índice:** el estado activo es solo el de `:target` (regla de 2 px `accent` y texto `text` 600); sin JavaScript ni seguimiento del scroll.
    - **Sin franja de cierre oscura:** el artículo termina en la sección 9.
    - **Tamaños propios del patrón:** h1 del artículo `clamp(2.25rem, 4.2vw, 3.5rem)`, h2 de la definición 1,6 rem, h3 de los caminos 1,25 rem y pie de figura de 13 px, justificados por la composición de `DESIGN.md` 11.11 (regla 9).
- **Animación (ADR-129, `DESIGN.md` 8):** nunca en la cabecera, la terminal, el índice ni la sección 1; en las secciones 2 a 9, la clase va en el `li` o la tarjeta de cada patrón (flujo, niveles, caminos y «Tu primera vez»), no en la sección.
- **Sustituye en parte:** ADR-115, en la disponibilidad de la línea de tiempo (se suma el artículo de la bóveda: flujo de pasos horizontal y lista vertical de «Tu primera vez»); ADR-130, en la composición de la página del artículo (cabecera, patrones del cuerpo, animación por elemento y `headline`). El resto de ambos sigue vigente.
- **Consecuencias:** `src/content.config.ts` suma tipos de bloque con textos `es`/`en`; `articles.json` suma los datos (incluido el peso del zip); `scripts/verify-seo.mjs` cambia sus aserciones del artículo y suma las de la terminal y los botones. Sin JavaScript nuevo, sin dependencias y sin cambios de URL. Felipe aplicó en `DESIGN.md` 5.1, 7.15, 8, 11.2 y 11.11 el bloque de este ADR (ADR-033). Los contrastes medidos en la implementación se anotan en este ADR al cierre.
- **Origen:** E210-I04, decisiones de Felipe del 09-12-2026 (D1–D3, B1, P1–P4, I1–I3). **Estado:** Aceptada; registrado el 09-12-2026 en el tramo A de E210-I04. **Cierre:** E210-I04 terminada el 09-12-2026 (rediseño revisado y aprobado por Felipe en la Preview, según lo que él dijo). Queda pendiente el PageSpeed del artículo en producción tras el merge, contra su línea base del 08-12-2026 (rendimiento 100, LCP 1,5 s en móvil y 0,4 s en escritorio, CLS 0). **Nota (23-12-2026):** ese PageSpeed quedó hecho el 09-12-2026 (`scripts/psi.mjs`, `/es/` y `/en/`): rendimiento, accesibilidad y recomendaciones 100 en móvil y escritorio; LCP 1,1 s en móvil y 0,3 s en escritorio; CLS 0; TBT 0 ms; sin regresión.
- **Contrastes medidos (tramo C, 09-12-2026):** fórmula de WCAG 2.2 sobre los colores computados por el navegador (Playwright, `browser_evaluate` autorizado por Felipe), con la transparencia compuesta sobre el fondo real, a 1.280 px en `/es/`. Claro / oscuro:
    - **Terminal (7.15):** texto 16,71 / 14,75; atenuado y nombre de sesión 9,52 / 8,70 (7.15 anotaba 9,60 / 8,74, calculado desde los tokens; la diferencia es del redondeo del color compuesto); `›` en `gold` 12,43 / 10,97; `✓` en `vibrant` 7,54 / 6,65. Pie de figura 5,01 / 6,44. Foco con teclado: 2 px `focus` con separación de 2 px, sobre el panel y sobre la página.
    - **Antes y después:** rótulo de «Sin plan» 4,89 / 6,28; orden 17,86 / 15,79; viñetas 7,06 / 9,15 («Sin plan») y 7,23 / 8,70 («Con especs»); rótulo kicker de «Con especs» 6,35 / 4,92. Contorno `primary` al 25 % (oscuro: `vibrant` al 30 %): 1,40 / 1,73, decorativo como todo borde de 1 px (4.4).
    - **Lista con regla superior:** texto 7,23 / 9,52.
    - **Definición destacada:** énfasis 17,86 / 15,79; párrafo 7,06 / 9,15; ícono 6,35 / 4,92.
    - **Flujo de pasos:** número del nodo 4,62 / 6,65; número del último nodo sobre `gold` 12,43 / 12,43; texto 7,23 / 9,52.
    - **Niveles (banda en la columna):** ejemplo `text-soft` 5,01 / 6,05; qué incluye 7,23 / 8,70. Tramo vacío del medidor 1,18 / 1,31: decorativo (`aria-hidden`), el nivel lo dice el texto.
    - **Entrega:** «Protegido por defecto» 7,06 / 9,15; ícono `lock` 6,00 / 5,26.
    - **Dos caminos:** rótulo kicker 6,35 / 4,92.
    - **Línea de tiempo vertical:** número 4,62 / 6,65; último sobre `gold` 12,43 / 12,43; cita 17,86 / 15,79.
    - **Cabecera:** `dt` 5,01 / 6,05; `dd` 18,90 / 14,75; nota de versión 5,01 / 6,44; botón primario 18,90 / 16,71; secundario 18,90 / 16,71. Índice: enlace 7,23 / 9,52.
    - Todo texto cumple 4,5:1 y todo elemento no textual informativo, 3:1.
- **Barra de desplazamiento (decisión de Felipe, 09-12-2026; `DESIGN.md` 11.2, fila «Bloque de código»):** todo `overflow-x: auto` del artículo (bloques de código y terminal) usa la utilidad `scrollbar-thin` de la hoja global: `scrollbar-width: thin`, pista transparente y pulgar `border-strong` (al pasar, `accent`: `primary` en claro y `vibrant` en oscuro), sin radio, con `::-webkit-scrollbar` de 6 px para Safari; en la terminal, el pulgar es `orient-50` al 25 % (`--scrollbar-thumb`). El foco con teclado y el desplazamiento con flechas no cambian.
## ADR-133 · Instructor: logos de tecnología en los bootcamps, logos de instituciones y experiencia destacada en la relatoría (sustituye en parte a ADR-072 y ADR-073)
- **Contexto:** E210-I05. En Instructor, los 7 bootcamps de «Principales Cursos» llevan íconos genéricos de Material Symbols (Full Stack Java y Full Stack Python comparten `terminal`, `src/content/instructor/page.json:84` y `:92`) y la tarjeta destacada PF1822 no lleva ícono. A la relatoría le faltan dos experiencias de 2026 acreditadas con certificado (Alun con Vela LATAM y OTEC Capacita Tu Futuro para Gtd Chile), y las OTEC llevan íconos sin criterio (`cast-for-education`, `table-chart` en Planacap y DEGASA, `apps`; `page.json:178`, `:194`, `:210` y `:223`). Los SVG de entrada están en `_planificacion/210_epica-mejora-continua/E210-I05-insumos/` (`technologies/` e `institutions/`), que queda como registro y no se modifica.
- **Decisión (de Felipe, 10-12-2026):**
    - **Logos de tecnología con placa:** cada bootcamp lleva el logo de su tecnología, con `logo` (nombre de archivo de `src/assets/technologies/`) en lugar de `icon`: PF1822 → `openai`; Full Stack Java → `java`; Full Stack Python → `python`; Ingeniería de Datos → `apache-spark`; Ciencia de Datos → `anaconda`; Tecnología de la Nube → `aws`; Inteligencia Artificial → `claude`; Full Stack JavaScript → `javascript`. `openai.svg`, `apache-spark.svg` y `anaconda.svg` se copian tal cual desde los insumos (solo se permite agregar `width` y `height` en la raíz; es opcional, porque el `<img>` ya declara su tamaño). Placa de 44 px con `--tech-plate-bg` (ADR-069) y contorno 1 px `border-strong`, con `<img>` decorativo (`alt=""`) de 28 px, ancho y alto declarados y carga diferida. En la destacada, una fila con la placa y el h3 al lado **reemplaza la posición del h3** (entre el rótulo y el texto).
    - **Logos de institución sin placa:** Alun, Alura Latam y Skillnest usan los SVG de `institutions/` de los insumos, que Felipe obtuvo con los encargados de cada empresa (dicho por Felipe), copiados tal cual a `src/assets/institutions/`. Traen fondo propio y son cuadrados, así que van **sin placa clara**: caja cuadrada de 44 px (64 px en la destacada de Alun) con contorno 1 px `border-strong` y el SVG a todo el tamaño de la caja, como `<img>` decorativo (`alt=""`) con ancho y alto declarados y carga diferida.
    - **Experiencia destacada:** Alun va primera, a todo el ancho, como tarjeta base con los estilos del destacado de Principales cursos: rótulo «Experiencia internacional» / «International experience» con ícono `public` (Material Symbols Light, existe en `material-symbols-light`; `public-outline` es alias del mismo trazado), fila con la caja de logo de 64 px, institución en h3 y cargo en chip; periodo · modalidad; texto con énfasis; `dl` de 4 datos y 6 chips. Le siguen 7 tarjetas compactas en orden cronológico descendente; desde 1.024 px la séptima (OTEC DEGASA) queda sola en la columna izquierda.
    - **OTEC:** las 5 OTEC (Capacita Tu Futuro, Transversal, Planacap, Los Andes y DEGASA) llevan `cast-for-education`. Capacita Tu Futuro es remoto sincrónico (dicho por Felipe).
    - **Íconos retirados:** los que queden sin uso en todo `src/` tras el cambio se borran de `icons.ts`, cada uno verificado con búsqueda. Candidatos según la revisión previa: `table-chart`, `query-stats`, `storage` (el `storage` de `src/scripts/resources.ts` es el evento del navegador), `code-blocks` y `smart-toy`. `terminal`, `cloud`, `api` y `apps` siguen en uso en otras páginas.
    - **Riesgo de marca (distinto de ADR-130):** en Instructor se usan los logos de OpenAI y Claude por decisión de Felipe, aunque las pautas de Anthropic piden aprobación previa y las de OpenAI limitan su logo a la relación directa con sus servicios (PF1822 no es un curso de OpenAI). ADR-130 dejó Recursos con `ai-chip` por esas pautas, y eso no cambia. Felipe acepta el riesgo solo en Instructor; si una empresa lo pide, se vuelve a un ícono con una línea de datos por bootcamp. No es asesoría legal.
- **Decisión (de implementación):**
    - **Modelo (`src/content.config.ts`):** `courses.items[].icon` pasa a `logo`; `courses.featured` suma `logo`. `teaching` suma `featured` (`id`, `start`, `institution`, `badge`, `role`, `period`, `modality`, `text`, `facts` con `.length(4)`, `tags` con `localizedList()` y exactamente uno de `icon` o `logo`); `teaching.items` pasa a `.length(7)`, cada una con exactamente uno de `icon` o `logo`. Con `refine`: `featured.start` ≥ `items[0].start`, `featured.id` no repite ningún id de `items` y el orden descendente sigue exigido. El build falla si falta un logo, con un mensaje que nombra la carpeta esperada (`src/assets/technologies/` para los cursos, `src/assets/institutions/` para la relatoría), como en `TechnologyWall.astro:28-30`.
    - **`verify:seo`:** `TEACHING_IDS`, `TEACHING_INSTITUTIONS` y `TEACHING_YEARS` pasan a 8 experiencias (`alun`, `otec-capacita-tu-futuro`, `skillnest`, …) y el texto «6 experiencias», a 8. Aserciones nuevas: la destacada es la primera, con 4 datos y 6 etiquetas; cada bootcamp lleva un `<img>` con `alt=""`, ancho y alto, y un `src` que empieza por `/_astro/<logo>.` (el nombre lleva hash); ningún bootcamp usa un ícono de Material Symbols, excluido el `new-releases` del rótulo de la destacada; las 5 OTEC usan `cast-for-education`; Alun, Alura Latam y Skillnest llevan su `<img>` de `institutions`; la placa de ADR-069 se comprueba también en Instructor; el periodo de la destacada se lee aunque su `<p>` lleve más de una clase; paridad es/en de todo lo anterior.
    - **Animación (ADR-129):** la destacada lleva `scroll-reveal` en su `li`, como las demás. Nada nuevo anima.
- **Sustituye en parte:** ADR-072 en la caja de ícono de los bootcamps y en la tarjeta destacada sin ícono; ADR-073 en el número de experiencias (6 → 8), en la grilla sin destacada y en los íconos de las OTEC. ADR-069 se extiende a Instructor sin cambios en sus valores. ADR-130 sigue vigente en Recursos.
- **Consecuencias:** `DESIGN.md` 7.14, 9, 11.2 y 11.8 (los edita Felipe, ADR-033). La `description` de Instructor y la de la portada no cambian (fuera de alcance). AT-176 queda reservado.
- **Origen:** E210-I05, decisiones de Felipe del 10-12-2026 (iteración y respuesta a la revisión previa). **Estado:** Aceptada.
- **Cierre (E210-I05, 10-12-2026):** implementado y mergeado en `main` (`0ef1870` tramos B y C; `b57fb8e` ajuste posterior). Alcance: 3 SVG de tecnología y 3 de institución copiados sin cambios (comprobado con `cmp`); `logos.ts` con las URL; modelo con `logo` en los cursos y `teaching.featured` más 7 experiencias, con los `refine` de este ADR (el build falla con «Falta src/assets/<carpeta>/<nombre>.svg», comprobado con una prueba negativa revertida); `CoursesMosaic.astro` con placa de 44 px y `<img>` de 28 px; `TeachingGrid.astro` con Alun destacada (caja de 64 px sin placa) y compactas con caja de 44 px sin placa o ícono; `public` agregado a `icons.ts` y `code-blocks`, `storage`, `query-stats`, `smart-toy` y `table-chart` retirados (cada uno buscado en todo `src/`, sin usos); `verify:seo` con 8 experiencias y las aserciones de logos, placa, OTEC y paridad (1.415 de 1.415). Sin desborde en es/en, claro/oscuro, a 360, 768, 1.024, 1.280 y 1.920 px. Pendientes y no verificado: `registro-log.md` (PageSpeed de Instructor, Safari y Firefox, lector de pantalla, movimiento reducido, validación de marca). Abre AT-176. Que producción corresponda a `b57fb8e` lo dijo Felipe (no verificado).
- **Nota (ajuste de composición de Alun, 10-12-2026; `DESIGN.md` 11.8.4, «Composición del contenido», aplicado por Felipe):** con E210-I05 en producción, la tarjeta de Alun dejaba vacía la mitad derecha desde 1.024 px. Desde esa medida, el contenido va en dos columnas `minmax(0, 3fr) minmax(0, 2fr)` con 32 px de separación: el texto (tope de 62 ch) a la izquierda; los 4 datos en 2 × 2 y los chips, a la derecha y alineados con el borde superior del texto. Bajo 1.024 px y en PF1822 no cambia nada. Solo CSS; no revierte ni sustituye nada de este ADR. Se eligió 3fr / 2fr porque `62ch 1fr` dejaba una columna derecha de 188 px a 1.024 px (medido). Hallazgo registrado y resuelto como AT-177 (`b57fb8e`).

## ADR-134 · Conteo de las cifras de Inicio con barras doradas y brillo, en JavaScript puro (sustituye en parte a ADR-129 y a `DESIGN.md` 8)
- **Contexto:** E210-I06. Felipe quiere que las cifras de «Trayectoria profesional · Resumen» en Inicio tengan una animación elegante y llamativa sin perder el rendimiento actual (línea base del 16-11-2026: 99 en móvil y 100 en escritorio, LCP 1,68 s y 0,47 s, CLS 0, TBT 0 ms; ADR-015). ADR-129 dejó las cifras con aparición al hacer scroll solo con CSS y «sin JavaScript», y `DESIGN.md` 8 no incluye el conteo de cifras entre las animaciones permitidas. Se compararon una isla React (el proyecto no usa React; unos 45 KB de runtime más la hidratación), una solución solo con CSS (`@property` y `counter()`: el número queda en un pseudoelemento, mal para lectores de pantalla y sin separador de miles por idioma) y JavaScript puro con mejora progresiva, como `typewriter.ts`. Felipe vio las tres variantes del efecto en una vista previa (21-12-2026).
- **Decisión (de Felipe, 21-12-2026):**
    - las 5 cifras de `StatsBand` **cuentan de 0 a su valor** una sola vez por carga de página, cuando la franja entra en pantalla, con *expo out* y escalonadas de izquierda a derecha; todas duran lo mismo;
    - mientras cuentan, **los separadores dorados se dibujan de arriba abajo** (`scale` del pseudoelemento) y, al terminar cada conteo, **un brillo dorado cruza el número una sola vez**; no hay bucles;
    - **JavaScript puro (ES6+)** en un `<script>` de Astro, sin dependencias, con un presupuesto de 1 KB minificado y comprimido;
    - **mejora progresiva:** el HTML del build trae el valor final; el conteo se dibuja en una copia visual `aria-hidden` y el valor real queda para lectores de pantalla; sin JavaScript, con `prefers-reduced-motion: reduce`, al imprimir o con la franja ya a la vista al cargar, no hay animación;
    - **sin CLS:** el ancho de cada cifra queda reservado durante el conteo;
    - la aparición al hacer scroll de ADR-129 se mantiene y el conteo se suma a ella.
- **Sustituye en parte:** ADR-129 en «sin JavaScript» para las cifras de `StatsBand` (el resto de ADR-129 sigue vigente, incluidas las cifras de `ReufClosing` y `Achievements`, que siguen solo con CSS); `DESIGN.md` 8 en la lista de animaciones permitidas, que suma este conteo. ADR-045 (sin AOS) sigue vigente.
- **Consecuencias:** Felipe aplica en `DESIGN.md` 8 (y 7.8 si corresponde) los bloques de la bitácora (ADR-033). Si cambia un hash de la CSP, Felipe pega el `public/_headers` nuevo (ADR-092). Otra franja de cifras que quiera el mismo efecto necesita su propia iteración y una nota en este ADR. E220 corre su numeración tentativa desde ADR-136 (ADR-135 lo tomó E210-I07).
- **Origen:** E210-I06, decisión de Felipe, 21-12-2026. **Estado:** Aceptada (22-12-2026).
- **Nota (ajustes aprobados por Felipe al iniciar la iteración, 22-12-2026):**
  1. El script importa `prefersReducedMotion()` desde `src/scripts/typewriter.ts`, aunque por eso Astro lo publique como archivo externo y no en línea. Confirmado en el build (22-12-2026): sale como archivo de `/_astro/` (1.098 B; unos 650 B con gzip), no suma scripts en línea, la CSP no cambia y **no hubo que pegar `_headers`**.
  2. El disparo ocurre cuando el borde superior de la franja pasa el 75 % del alto de la ventana. Reemplaza al umbral 0,35–0,6 de la ficha, que en ventanas bajas o con mucho zoom podía no alcanzarse (bajo 1.024 px la franja tiene 3 filas).
  3. (Revisión local de Felipe, 22-12-2026.) El conteo usa **ease-out cúbica**, `1 − (1 − t)³`, en lugar de *expo out*, con la misma duración (1,5 s) y escalonado (140 ms): con *expo out*, +3 y +10 se veían terminados a los 0,4 y 0,65 s, mucho antes del brillo; ahora llegan a su valor a los 0,69 y 0,97 s (medido). Las barras siguen con *expo out*. El brillo usa `--metric-shine`: **`gold-deep` en claro** (5,53:1 sobre `band`; `gold` daba 1,34:1 y la letra desaparecía bajo el brillo) y `gold` en oscuro (7,92:1). La cifra sigue alineada a la izquierda dentro del ancho reservado mientras cuenta.
- **Cierre (E210-I06, 22-12-2026):** implementado en la rama `e210-i06-cifras-barras-brillo` (`ad86e6b` y los ajustes de la nota 3, con AT-178 resuelto) y mergeado en `main` (`8cd0b68`, 22-12-2026). Alcance: `src/scripts/stats-count.ts` (externo en `/_astro/`, 1.090 B, 643 B con gzip; CSP y `_headers` sin cambios), `StatsBand.astro`, la variable `--metric-shine` en `global.css` y los controles de `verify:seo`. CLS 0 y reposo idéntico a `main`. PageSpeed de `/es/` y `/en/` en producción, 22-12-2026: 100 en móvil y escritorio, LCP 1,07 y 1,05 s en móvil y 0,38 y 0,40 s en escritorio, CLS 0 en móvil y 0,0004 en escritorio, TBT 0 ms; sin regresión frente a la línea base del 16-11-2026. Pendiente: lector de pantalla real, Safari y Firefox.

## ADR-135 · Educación: franjas de certificaciones dentro de un marco único y Claude Certified Developer – Professional (sustituye en parte a ADR-061, ADR-062 y ADR-114)
- **Contexto:** E210-I07. En Educación, cada franja de certificaciones repite el rótulo «Certificaciones», lleva un h3 al tamaño de un h2 de sección y va a ancho completo en zigzag (ADR-061 y ADR-062), así que se lee como una sección independiente y no como parte de «Certificaciones Profesionales» (revisión de Felipe en producción, 22-12-2026). Felipe quiere conservar los fondos de las franjas (curvas de nivel y campo de puntos, ADR-114). Se compararon tres propuestas en una vista previa, en claro y oscuro, con el contenido real: «Hilo conductor» (una línea dorada que une el encabezado con las franjas), «Marco único» (las franjas como filas de un panel) y «Encabezado que acompaña» (el encabezado fijo en una columna lateral). Ese mismo día Felipe obtuvo la certificación Claude Certified Developer – Professional (Anthropic, emitida el 21-12-2026).
- **Decisión (de Felipe, 22-12-2026):**
    - las tres franjas de certificaciones pasan a ser **filas de un marco único**: un panel con el lenguaje de tarjeta de `DESIGN.md` 7.6 (`surface`, borde `border`, sombra `card` y línea superior `gold` → `vibrant` inserta 34 px), sin elevación al pasar el cursor, con las filas separadas por un divisor `border`;
    - cada fila **conserva su tono y su textura** (relieve en `ai`, campo de puntos y halo en `cloud`, cordillera en `dev-data`);
    - **sin zigzag:** el título de cada fila va a la izquierda, con un número de orden decorativo, un h3 de 1,625 rem y el conteo de sus credenciales, derivado de los datos; se retira el rótulo «Certificaciones» de cada franja;
    - `ThemeStripe` no cambia: las filas se arman en Educación;
    - **Inteligencia artificial suma Claude Certified Developer – Professional** en el primer lugar; la Foundations pasa al segundo y convive con ella (supuesto del agente que Felipe confirma al iniciar la iteración). Quedan 12 credenciales.
- **Sustituye en parte:** ADR-061 («franjas en zigzag» y la lista de Inteligencia artificial) y ADR-062 (punto 1, orden de IA; punto 3, alineación en espejo de Cloud, que se retira en Educación; `mirror` y `align="end-lg"` siguen disponibles en los componentes); ADR-114 solo en la medida de las máscaras de `hill` y `range`, que se vuelven a medir dentro del panel. ADR-053 sigue vigente: la cifra de certificaciones sigue en «+10». ADR-129 no cambia.
- **Consecuencias:** Felipe aplica en `DESIGN.md` 7.8 y 11.4 los bloques de la bitácora (ADR-033). El contraste de `text-soft` sobre las curvas se mide de nuevo dentro del panel (peor caso ≥ 4,5:1). Felipe valida los textos `en-US` de la credencial nueva y del conteo (ADR-017). E220 corre su numeración tentativa desde ADR-136.
- **Origen:** E210-I07, decisión de Felipe, 22-12-2026. **Estado:** Aceptada (22-12-2026). Felipe confirmó la convivencia de la Professional con la Foundations y el orden de Inteligencia artificial: Claude Certified Developer – Professional, Claude Certified Developer – Foundations, Oracle AI Associate, Oracle AI Professional, AWS AI Practitioner y Agentic AI Certified Foundations Associate.
- **Implementación (E210-I07, 22-12-2026):** todo en `CertificationsSection.astro`; `ThemeStripe` y `ContourLines` no cambian. Título de fila alineado arriba y relleno inferior de la sección de 80 px (96 px desde 768 px). **Máscaras medidas dentro del panel:** relieve en una elipse de 110 × 300 px desde 768 px, sin la apertura de 1.792 px; cordillera en 820 × 200 px desde 1.024 px (antes 820 × 300 px); bajo esas medidas siguen las de ADR-114. Peor caso de `text-soft` sobre una curva: 4,53:1 (de 360 a 1.920 px, es/en, claro y oscuro). El campo de puntos y el halo detrás del encabezado y del panel quedan sujetos a la revisión visual de Felipe.
- **Cierre (E210-I07, 22-12-2026):** implementado en la rama `e210-i07-certificaciones-marco-unico` (`6ca4ea8`; `DESIGN.md` en `f279fdb`); mergeado en `main` el 22-12-2026 (`c1b540a`). Alcance: `CertificationsSection.astro`, los textos de `page.json` y su esquema en `content.config.ts`, la credencial nueva en `certifications.ts` (12 en total; la cifra sigue en «+10») y los controles de `verify:seo`. Peor contraste de `text-soft` sobre una curva: 4,53:1. Decisiones de Felipe tras la revisión: el campo de puntos y el halo detrás del encabezado y del marco **se quedan**, y los textos de la credencial y del conteo quedan aprobados en es-CL y en-US (ADR-017). `DESIGN.md` 4.4, 4.5, 7.8, 11.2 y 11.4 aplicado por Felipe. PageSpeed de `/es/educacion/` y `/en/education/` en producción (22-12-2026): rendimiento 100 en móvil y escritorio en las dos páginas, en dos rondas; LCP 1,05 s en móvil y 0,28–0,30 s en escritorio; CLS 0; TBT 0 ms; peso 177–178 KB en móvil y 233–238 KB en escritorio. Sin regresión frente a producción en E200-I06 (25-11-2026: `/es/educacion/` 99 / 99 y `/en/education/` 97 / 99 en móvil; 100 en escritorio). La línea base del 16-11-2026 no incluye Educación. Accesibilidad: 100 en móvil y escritorio (una ronda), con el aviso `label-content-name-mismatch`, que no resta puntaje: relacionado con AT-111 (logotipo), pero no verificado, porque el detalle guardado no indica qué elemento lo provoca; no se abre hallazgo. Pendiente: lector de pantalla real, Safari y Firefox.

## ADR-136 · Sección Servicios: tres páginas por categoría, fuente única de datos y llamado a agendar provisorio
- **Contexto:** E230-I01. Felipe quiere ofrecer servicios profesionales desde el sitio, con una opción «Servicios» en la barra y tres menús: Desarrollo de Software, Asesoría de IA y Capacitación (decisión del 23-12-2026). Aprobó un catálogo de 14 servicios el 24-12-2026 (`230_epica-servicios/epica.md`). La agenda propia de cada página es E240 (ADR-139); hasta entonces la única agenda del sitio es la de Contacto (Calendly, ADR-083).
- **Decisión (de Felipe, 23-12-2026 y 24-12-2026):**
    - tres páginas nuevas por idioma, una por categoría: `/es/servicios/desarrollo-software/` ↔ `/en/services/software-development/`, `/es/servicios/asesoria-ia/` ↔ `/en/services/ai-consulting/` y `/es/servicios/capacitacion/` ↔ `/en/services/training/` (ADR-047, barra final);
    - sin página índice: `/es/servicios/` y `/en/services/` quedan en 404;
    - categorías con identificador fijo `desarrollo`, `ia` y `capacitacion`, compartidas con E240;
    - fuente única: una entrada por categoría en `src/content/services/`, con esquema en `content.config.ts`; ninguna página repite textos a mano;
    - llamado a agendar provisorio: botón «Agenda una reunión» hacia la agenda de Contacto y enlace al correo; E240 lo reemplaza por la agenda propia en el ancla `#agenda`;
    - marca Claude: se nombra en el texto como herramienta de trabajo; se pueden mostrar las insignias de certificación de Anthropic que ya usa Educación; sin el logotipo de Claude ni frases que sugieran alianza o respaldo de Anthropic;
    - precios: «a cotizar»;
    - 14 servicios: los dos cursos para empresas son dos servicios;
    - las tres páginas llevan rótulo, pasos de trabajo (3 a 4) y preguntas frecuentes (3 a 5) (`DESIGN.md` 11.16);
    - cada franja muestra la descripción del servicio y de 1 a 3 enlaces a casos reales; los externos se abren en pestaña nueva y con aviso;
    - Felipe trabaja solo en remoto: ningún servicio ofrece modalidad presencial (la experiencia pasada no cambia);
    - la tarjeta de reserva estática se titula «Horario de reuniones» / «Meeting hours» y su horario coincide con el Calendly de Felipe;
    - publicación: E230 y E240 salen a `main` como dicen sus fichas; después Felipe lleva `main` a `e220-i01`;
    - sin JavaScript de terceros ni dependencias nuevas.
- **Sustituye en parte:** —. ADR-008 (barra) cambia en E230-I05 con su propio ADR.
- **Consecuencias:** el mapa de rutas suma tres claves; el sitemap y los controles de paridad crecen; `DESIGN.md` suma una composición de página de servicio (E230-I02, bloque que aplica Felipe por ADR-033). **Numeración:** ADR-137 queda reservado para E230-I02 (composición de la página de servicio) y ADR-138 para E230-I05 (grupo «Servicios» en la barra); E240 usa ADR-139 a ADR-143; E220 corre su numeración tentativa desde ADR-144.
- **Origen:** E230-I01, decisiones de Felipe del 23-12-2026 y 24-12-2026. **Estado:** Aceptada (24-12-2026; registrada como Propuesta antes de iniciar E230-I01). Textos es-CL y en-US aprobados por Felipe (`99_bitacora/2026-12-24_E230-I01-revision-textos.md`). E230 no se publica sin las dos frases de respaldo de La Jardinera y Alun (E230-I02).
- **Publicación (E230-I06, decisión de Felipe, 24-12-2026):** E230 se publica ahora, sola, con el llamado a agendar provisorio hacia Contacto; E240 lo reemplazará. Publicada el 24-12-2026 (`cf0d3c3`) y verificada en producción.

## ADR-137 · Composición de las páginas de servicio («Tarjeta tipo invitación») e íconos de servicio propios
- **Contexto:** E230-I02. Felipe revisó siete vistas previas el 24-12-2026 y eligió la B3, «Tarjeta tipo invitación»; el diseño quedó en `DESIGN.md` 5.2, 5.3, 7.3, 7.14, 7.16, 11.2 y 11.16 (aplicado por Felipe). La vista previa no está en el repositorio ni es insumo. Las tres categorías de ADR-136 comparten la plantilla.
- **Decisión (de Felipe, 24-12-2026):**
    - plantilla única en `src/components/services/`, con los textos desde la colección `services` (una entrada por categoría) y `shared.json` para lo común; una categoría nueva no exige cambios en la plantilla;
    - composición: cabecera con migas, rótulo, h1 en dos partes, bajada y tarjeta de reserva; índice con íconos; una franja por servicio, alternando `band` con curvas de nivel y `bg` con puntos; pasos; preguntas en `<details>`; y cierre en `#agenda`;
    - tarjeta de reserva **estática** hasta E240-I05, con las filas reservadas para que el cambio de estado no produzca CLS: «Horario de reuniones», «Lunes, miércoles y viernes» y «8:00 a 11:00», con botón hacia `#agenda`. En `en-US` la fecha es «Mon, Wed and Fri» (el texto largo ocupaba 3 líneas a 360 px);
    - **excepción a Material Symbols Light (sustituye en parte a ADR-063):** íconos propios de servicio y de calendario, de trazo con degradado y detalle dorado (`DESIGN.md` 7.14), como `ai-chip`. «Llaves con escudo» son llaves de código con un escudo dentro. `videocam` sí es de Material Symbols Light;
    - botón primario grande (`DESIGN.md` 7.3) y tres formas de curvas nuevas (`strata`, `ripples` y `mesa`), que se repiten por posición en las franjas con `band`;
    - «Para quién es» se ve; «Qué incluye», «Tecnologías», «Casos reales» y «Ruta de navegación» solo los leen los lectores de pantalla;
    - `mode`, `duration` y `syllabus` quedan en el esquema y no se muestran: antes de publicar Capacitación hay que definir en `DESIGN.md` 11.16 dónde van (E230-I04);
    - JSON-LD: un `Service` por servicio, con `provider` = `Person`, `serviceType` = categoría, `areaServed` = Chile y Latinoamérica, y canal de contacto en es-CL y en-US; sin `Offer`;
    - frases de respaldo de los casos en el portafolio (La Jardinera) y en Instructor (Alun, solo países, sin empresas cliente).
- **Consecuencias:** suma la ruta `servicesDevelopment` y 2 URL al sitemap (28); `verify:seo` controla las páginas de servicio y las frases de respaldo, y acepta `DIST_DIR` para probar casos rotos. Cada categoría nueva (I03 e I04) agrega sus datos, íconos, dos páginas, su ruta, su entrada de SEO y su cantidad en `verify:seo`, y sube los conteos de `verify:seo`, `check:i18n` y `psi.mjs`. Sin dependencias ni JavaScript nuevos.
- **Origen:** E230-I02; revisión visual aprobada por Felipe el 24-12-2026. **Estado:** Aceptada.

## ADR-138 · Grupo «Servicios» en la barra y enlace en el pie (sustituye en parte a ADR-008 y ADR-057)
- **Contexto:** E230-I05. Las tres páginas de servicio (ADR-136) existen y se abrían solo por su URL. ADR-008 obliga a mantener las mismas opciones de menú y ADR-057 fija 6 enlaces en el pie, así que sumar «Servicios» exige una decisión nueva. `DESIGN.md` 2.1, 7.2 y 7.9 ya la describen (aplicado por Felipe).
- **Decisión (de Felipe, 24-12-2026):**
    - grupo **«Servicios ▾»** / «Services ▾» entre «Comunidad» y «Contacto», con Desarrollo de Software, Asesoría de IA y Capacitación («Software Development», «AI Consulting» y «Training»), en la barra y en el menú móvil desde la estructura única de `nav-items.ts`;
    - mismo comportamiento que los otros grupos: clic, Enter, Espacio y cursor lo abren; Escape lo cierra y devuelve el foco; en móvil el rótulo no es navegable;
    - el pie suma un séptimo enlace, «Servicios» / «Services», antes de «Contacto», que lleva a Desarrollo de Software porque no hay página índice (ADR-136);
    - ancho: si no cabe a 1.280 px, la separación baja hasta 20 px y, si no basta, sube el quiebre del menú móvil. Medido el 24-12-2026: cabe con los 30 px actuales y el quiebre sigue en 1.280 px;
    - el logotipo y su máquina de escribir no cambian (`DESIGN.md` 3).
- **Consecuencias:** `verify:seo` controla en todas las páginas las opciones, el orden y los destinos de la barra, el menú móvil y el pie, `aria-expanded` y `aria-controls`, y la página activa. Una opción nueva en el menú exige actualizar ese control. Sin dependencias ni JavaScript nuevos.
- **Origen:** E230-I05, decisión de Felipe, 24-12-2026. **Estado:** Aceptada.

## ADR-139 · Agenda propia con Google Calendar y Meet: arquitectura y reglas de horario
- **Contexto:** E240-I01. Felipe quiere que cada página de servicio de E230 tenga su propia agenda para reuniones de 15 minutos con enlace de Google Meet, sin pagar Calendly Standard (el plan gratis permite un solo tipo de evento activo) ni un plan de Google (decisión del 23-12-2026). Con Gmail personal no sirve una cuenta de servicio (exige delegación de dominio de Workspace); el modo personal de Google Auth Platform permite una app restringida a la cuenta de Felipe, sin verificación ni vencimiento de 7 días del token (support.google.com/cloud/answer/15544987, leído el 23-12-2026). Google no dice si una cuenta personal puede crear conferencias `hangoutsMeet` desde la API: se prueba en E240-I01 antes de construir, creando un evento (los alcances mínimos no permiten leer los tipos de conferencia del calendario). El calendario es de una cuenta Gmail personal (24-12-2026).
- **Decisión (de Felipe, 23-12-2026; alcances, zona, tope, largos y teléfono confirmados el 24-12-2026 en E240-I01):**
    - endpoints `/api/agenda/disponibilidad` y `/api/agenda/reservar` en el Worker existente, con `fetch` directo a la API de Google Calendar, sin SDK ni dependencias nuevas;
    - proyecto de Google en modo personal; la cuenta de Felipe autoriza una sola vez con los alcances mínimos `calendar.freebusy` y `calendar.events.owned`;
    - secretos del Worker: `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `GOOGLE_REFRESH_TOKEN` y `GOOGLE_CALENDAR_ID`; el interruptor `AGENDA_ENABLED` también es un secreto del panel de Cloudflare, no una variable (en `false` hasta E240-I06);
    - cada reserva crea un evento en el calendario de Felipe con `conferenceDataVersion=1` y `createRequest` (enlace de Meet) y la persona como invitada, con `sendUpdates=all`; no hay base de datos propia;
    - reglas: reuniones de 15 minutos; solo lunes, miércoles y viernes; inicios de 8:00 a 10:45 (12 por día) en hora de Chile (`America/Santiago`, con el desfase de cada fecha); primer día reservable = el primer lunes, miércoles o viernes desde «hoy + 2 días» (martes → viernes); último día = hoy + 28 días, como el ejemplo de Felipe del 23-12-2026 → 20-01-2027 (se descartó el mes calendario); nunca un horario que se cruce con un evento ocupado del calendario;
    - formulario obligatorio: nombre (máx. 120), teléfono en formato internacional, correo, empresa (máx. 150), categoría fija y visible según la página, asunto (máx. 100) y nota opcional (máx. 1.000); consentimiento y Turnstile;
    - las tres categorías de ADR-136 (`desarrollo`, `ia`, `capacitacion`) comparten el mismo calendario;
    - teléfono: regla propia de formato internacional (E.164: «+», código de país y de 8 a 15 dígitos en total; se aceptan espacios, guiones, puntos y paréntesis, que se quitan al validar), sin librería. No comprueba que el número exista ni el largo propio de cada país.
- **Sustituye en parte:** —. ADR-083 (Calendly en Contacto) sigue vigente hasta E240-I07.
- **Prueba (E240-I01, 24-12-2026):** con la cuenta Gmail personal y los dos alcances, `events.insert` entregó el enlace de Meet de inmediato, el evento se borró y `freebusy.query` sobre `primary` detectó un evento ocupado.
- **Consecuencias:** el Worker suma dos rutas y cinco secretos; la política de privacidad sube de versión en E240-I04; Felipe mantiene el acceso de Google (si lo revoca o pasan 6 meses sin uso, hay que autorizar de nuevo). **Numeración:** ADR-140 a ADR-143 quedan reservados para E240-I03 (defensas), E240-I04 (datos), E240-I05 (composición de la agenda) y E240-I07 (Contacto sin Calendly).
- **Origen:** E240-I01, decisiones de Felipe del 23 y 24-12-2026. **Estado:** Aceptada (24-12-2026; registrada ese día como Propuesta, antes de la prueba).

## ADR-151 · Páginas de servicio: bloque «Credenciales» con insignias compartidas con Educación (complementa ADR-137)
- **Contexto:** E230-I03. Asesoría de IA respalda sus servicios con las certificaciones de IA. En Educación, el enlace de verificación está dentro de un `<dialog>` que usa JavaScript, y las páginas de servicio no tienen JavaScript propio (ADR-137).
- **Decisión (de Felipe, 24-12-2026; `DESIGN.md` 11.16, punto 4, aplicado por Felipe):**
    - bloque opcional `credentials` en los datos de la categoría (`category`, `kicker` y `title`), después de las franjas, con fondo `band`; hoy solo lo declara `ia`, con `ai`;
    - rótulo «Credenciales» / «Credentials» y h2 «Certificaciones de IA que puedes verificar» / «AI certifications you can verify»;
    - todas las certificaciones de la categoría, leídas de `src/data/certifications.ts` (ADR-053), en el orden de `position`, en versión corta: insignia, nombre (h3), emisor, fecha y «Verificar credencial» a la vista, sin diálogo ni JavaScript; 1, 2 o 3 columnas;
    - el nombre accesible de cada enlace incluye el de la certificación;
    - la ficha de la insignia (`CertificationCard`), el enlace de verificación (`CertificationVerifyLink`) y la preparación de los datos (`certification-items.ts`) viven en `src/components/ui/` y los usan Educación y las páginas de servicio. «Emitida», «Verificar» y el aviso de pestaña nueva salen de los textos de Educación.
- **Consecuencias:** `verify:seo` comprueba en Asesoría de IA la lista, el orden, los enlaces, sus nombres accesibles y la posición del bloque, y que Desarrollo de Software no lo tenga. Educación no cambia: mismo HTML y mismas capturas. Sin dependencias ni JavaScript nuevos.
- **Numeración:** ADR-138 y ADR-140 a ADR-150 siguen reservados (E230-I05, E240 y E220). El siguiente libre es **ADR-152**.
- **Origen:** E230-I03. **Estado:** Aceptada (24-12-2026).

## ADR-152 · Páginas de servicio: ficha de los cursos para empresas (complementa ADR-137)
- **Contexto:** E230-I04. Los dos cursos para empresas tienen modalidad, duración y temario aprobados en E230-I01. El esquema los aceptaba como tres campos sueltos (`mode`, `duration` y `syllabus`) y la plantilla no los mostraba (ADR-137).
- **Decisión (de Felipe, 24-12-2026; `DESIGN.md` 11.16, punto 3, aplicado por Felipe):**
    - ficha `dl` siempre visible en la franja, bajo «lo que incluye», con «Modalidad», «Duración orientativa» y «Temario» (`en-US`: «Format», «Estimated length» y «Syllabus»); apilada bajo 640 px y en dos columnas desde ahí;
    - en el esquema, un objeto opcional `course` con `mode`, `duration` y `syllabus` obligatorios, que reemplaza a los tres campos sueltos: no puede publicarse una ficha a medias;
    - los rótulos viven en `shared.json`;
    - cursos solo remotos y en vivo.
- **Sustituye en parte:** —. Cierra el punto de ADR-137 que dejaba esos campos sin mostrar.
- **Consecuencias:** `verify:seo` comprueba que la ficha esté solo en los servicios 10 y 11, con los datos, en su lugar y con modalidad remota. En las otras dos páginas de servicio el HTML no cambia; la hoja de estilos suma reglas que no se usan en ellas. Sin dependencias ni JavaScript nuevos.
- **Numeración:** ADR-138 y ADR-140 a ADR-150 siguen reservados (E230-I05, E240 y E220). El siguiente libre es **ADR-153**.
- **Origen:** E230-I04. **Estado:** Aceptada (24-12-2026).

## ADR-140 · Agenda propia: defensas de la disponibilidad y de la reserva
- **Contexto:** E240-I02. Los dos endpoints de la agenda son públicos y gastan cuota de Google; el de reserva además envía invitaciones a correos que escribe el visitante (riesgo «Abuso de invitaciones», `240_epica-agenda/epica.md`). Felipe decide las defensas antes de programarlas, sin iteraciones nuevas.
- **Decisión (de Felipe, 24-12-2026):**
    - disponibilidad (E240-I02): límite por visitante y una sola caché de rangos ocupados, que ignora los parámetros de la URL;
    - reserva (E240-I03): tope de 4 reservas nuevas por día de creación (hora de Chile); el HTML de los campos se neutraliza en el evento; Turnstile exige éxito, acción `agenda` y dominio del sitio;
    - pruebas y salida (E240-I06): se prueban esos cinco puntos y, antes de encender la agenda, Felipe configura una regla WAF sobre `/api/agenda/` que no afecta a Contacto.
- **Límite y caché (E240-I02, aprobados por Felipe el 24-12-2026):**
    - límite con el binding `ratelimits` de Workers (`AGENDA_RATE_LIMITER`): 30 solicitudes por 60 s por IP, y por bloque `/64` en IPv6; si el binding falta o falla, la respuesta es «no disponible»; al superarlo, 429;
    - orden en disponibilidad: interruptor, validación, límite y recién después la caché o Google;
    - una sola caché de 60 s (Cache API), solo con los rangos ocupados y el tramo que cubren; un error nunca se guarda y las reglas se recalculan en cada solicitud.
- **Riesgos aceptados:** el tope diario puede excederse levemente con solicitudes simultáneas (no hay base de datos). El límite de Workers es aproximado y por ubicación de Cloudflare; la documentación no dice si está en el plan gratis (se confirma al desplegar, E240-I06).
- **Reserva (E240-I03, aprobada por Felipe el 25-12-2026):**
    - **orden de controles:** interruptor; método, `Origin` y `Content-Type`; tamaño (16 KB) y JSON; campos; consentimiento y versión; secretos; límite por visitante; reglas de horario; Turnstile; tope del día y correo repetido; `freebusy.query` sin caché; creación. El límite y las reglas van antes de Turnstile (cambia el orden de la ficha);
    - **tope:** cada reserva lleva la propiedad privada `agenda=reserva`; se listan las futuras (`events.list`, alcance `calendar.events.owned`) y se cuentan las creadas hoy (`created`, hora de Chile). Con 4, responde 429. Un evento borrado deja de contar. **El tope de 4 puede excederse con solicitudes simultáneas;**
    - **una reserva futura vigente por correo:** se compara con los invitados de la misma lista, sin guardar ningún dato nuevo. Se libera cuando Felipe borra el evento (rechazar la invitación no basta);
    - **contenido del evento (opción «A+»; reemplaza lo que dice la ficha E240-I03):** la persona invitada solo ve un título y una descripción fijos en su idioma, sin empresa, nombre ni texto libre, y sin poder invitar, modificar ni ver invitados. Nombre, teléfono, empresa, categoría, asunto, nota, idioma y evidencia del consentimiento van en `extendedProperties.private` (nunca en `shared`), sin `<` ni `>` y repartidos en varias propiedades para no superar los 1.024 caracteres por valor, que Google recorta sin avisar. El correo a Felipe lleva todos los datos;
    - **horario y duplicados:** el id del evento sale del horario (`agenda<AAAAMMDDhhmm>v<n>`, `n` de 0 a 4; `v1` en adelante solo si la reserva anterior de ese id se borró o se movió). Google rechaza el id repetido (409), pero su documentación no garantiza detectarlo siempre;
    - **sin reintento al crear:** ante corte, demora, error 5xx o respuesta ilegible se consulta el evento por id y código de la solicitud (`agendaSolicitud`); si no se confirma, responde 502 `incierto` y avisa a Felipe con un correo «REVISAR»;
    - **Turnstile:** exige éxito, acción `agenda` y que el dominio del token sea el de la solicitud, dentro de una lista fija (`felipecuevas.dev` y `localhost`). Sin variables ni atajos. En local se usa un segundo widget con dominio `localhost` (`scripts/agenda-turnstile-local.mjs`, que no se publica);
    - **límite de la reserva:** binding aparte `AGENDA_BOOKING_RATE_LIMITER`, 5 por 60 s por IP o bloque `/64`; sin binding o caído, «no disponible»;
    - **después de crear:** si el correo falla, un reintento y la reserva sigue siendo un éxito (los datos quedan en las propiedades privadas); Meet pendiente: una consulta más y, si sigue igual, éxito sin enlace; Meet fallido: éxito y correo marcado «SIN ENLACE DE MEET»; se borra la caché de ocupados (solo en la ubicación de Cloudflare que atendió; en otras dura hasta 60 s).
- **Riesgos aceptados (E240-I03):** con solicitudes simultáneas puede haber más de 4 reservas en el día o dos del mismo correo; alguien puede agotar los 4 cupos del día o enviar hasta 4 invitaciones de texto fijo a terceros; las variantes de un correo (`+algo`) cuentan como correos distintos; el rechazo por correo repetido revela que ese correo tiene una reserva.
- **Sustituye en parte:** —.
- **Sustituida en parte por ADR-153** (25-12-2026): el reintento del correo a Felipe.
- **Numeración:** ADR-140 estaba reservado para E240-I03 (ADR-139); se registra en E240-I02 y se completa en E240-I03.
- **Origen:** E240-I02 e I03, decisiones de Felipe. **Estado:** Aceptada (24-12-2026; límite y caché probados en E240-I02; reserva completada el 25-12-2026 y probada en local por Felipe).

## ADR-153 · Agenda: el correo a Felipe va en segundo plano y con un solo intento (sustituye en parte a ADR-140)
- **Contexto:** AT-190. En la prueba local de E240-I03, 6 reservas dejaron 12 correos y cada una tardó unos 12 s: el envío se cortaba a los 5 s y se reintentaba, aunque la API ya lo había recibido. La documentación de Email Sending no publica latencia, plazo ni clave de idempotencia (leída el 25-12-2026).
- **Decisión (de Felipe, 25-12-2026):**
    - **un solo intento** por reserva, sin reintentos, tampoco ante un rechazo;
    - **en segundo plano** con `ctx.waitUntil`: la persona no espera el correo. Cloudflare deja hasta 30 s después de enviar la respuesta y luego cancela;
    - **plazo de 20 s**, para registrar el resultado antes de esa cancelación;
    - el aviso «REVISAR» del caso `incierto` sigue las mismas reglas;
    - **registro sin datos personales:** `correo_enviado ms=…`, `correo_rechazado status=… codigo=… ms=…` (la API contestó que no) y `correo_no_confirmado motivo=plazo|red|respuesta … ms=…` (no se sabe si salió);
    - **Contacto no cambia:** comparte solo la llamada a la API, sin plazo ni reintento.
- **Si el correo no llega:** los datos del visitante solo están en `extendedProperties.private` del evento; Google Calendar no las muestra en pantalla. Se consultan con la cuenta del calendario, sin claves de la aplicación:
    1. abrir https://developers.google.com/workspace/calendar/api/v3/reference/events/list y usar el panel **Try it**;
    2. completar `calendarId` = `primary` (o el ID del calendario de la agenda, si es otro), `privateExtendedProperty` = `agenda=reserva`, `singleEvents` = `true` y `timeMin` = una fecha anterior a la reunión, como `2026-12-25T00:00:00Z`;
    3. **Execute**, iniciar sesión y buscar la reunión por `start` o `attendees`.
- **Riesgos aceptados:** un rechazo o un envío sin confirmar no se repite y Felipe puede quedarse sin aviso, aunque el evento sigue en su calendario. En el caso `incierto`, si el evento no llegó a crearse y el aviso «REVISAR» tampoco sale, los datos no quedan en ninguna parte; la respuesta le pide a la persona escribir a contacto@felipecuevas.dev.
- **Sustituye en parte:** ADR-140, solo en «si el correo falla, un reintento». El resto sigue vigente.
- **Origen:** E240-I03, AT-190. **Estado:** Aceptada (25-12-2026); probada en local (4 reservas en 2,1 a 2,8 s; envíos de 4,6 a 7,3 s; un correo por reserva). Sin medir en producción.

## ADR-141 · Agenda: tratamiento de datos y versión nueva de la política (sustituye en parte a ADR-087)
- **Contexto:** E240-I04. La agenda propia (ADR-139, ADR-140 y ADR-153) recibe nombre, teléfono, correo, empresa, categoría, asunto, nota y horario; deja un evento en el Google Calendar de Felipe y le envía un correo. La política no la describía y `AGENDA_ENABLED` sigue en `false` mientras no lo haga. ADR-087 pide un texto sin plazos de conservación hasta que lo valide un especialista (BL-08).
- **Decisión (de Felipe, 25-12-2026):**
    - **conservación:** el evento y el correo de aviso se guardan 6 meses después de la reunión y se borran a mano; quien quiera que se borren antes escribe a contacto@felipecuevas.dev;
    - **10 secciones:** «Agenda de reuniones» (nueva, ancla `agenda`) y «Calendly» (la anterior, ancla `calendly`, se retira en E240-I07). Orden: `responsable`, `datos`, `analitica`, `formulario`, `agenda`, `turnstile`, `calendly`, `conversaciones`, `navegador`, `cambios`;
    - **texto:** solo hechos comprobados en el código, más dos dichos por Felipe: la persona invitada ve como organizador el Gmail del calendario (observado en la prueba local de E240-I03) y Google aloja el correo donde recibe el aviso (el destino es un secreto; no se comprueba en el repositorio);
    - **casilla de la agenda:** «Leí y acepto la política de privacidad, que explica cómo se usan mis datos para agendar la reunión.» / «I have read and accept the privacy policy, which explains how my data is used to book the meeting.», en `bookingForm` de `src/i18n/ui.ts`;
    - **versión:** `PRIVACY_POLICY_VERSION = '2026-12-25'`. La política se publica recién al integrar `agenda` a `main`; en E240-I06, antes del merge, la fecha se ajusta a la de publicación (la constante y la sección «Versión y cambios»);
    - **Turnstile en la agenda:** E240-I05 lo carga como Contacto (al hacer foco o al enviar) y, antes de publicar, la sección «Verificación de seguridad» lo dice de los dos formularios. Mientras la interfaz no exista, el texto solo lo afirma de Contacto.
- **Sustituye en parte:** ADR-087, punto 3, solo en «sin plazos de conservación» y solo para la agenda (y suma el canal para pedir el borrado). Siguen sin base legal, domicilio ni lista de derechos (BL-08).
- **Riesgos aceptados:** el borrado depende de que Felipe lo haga (BL-11); los mensajes de Contacto siguen sin plazo y la política no dice dónde se guardan (BL-08); el texto no está validado por un especialista (BL-08, AT-105).
- **Ley 21.719:** su vigencia es el **15-10-2027**, verificado el 25-12-2026 en fuente oficial: Ley 21.855, artículo único, numeral 2 (Diario Oficial núm. 44.606, 23-11-2026, CVE 2907953, https://www.diariooficial.interior.gob.cl/publicaciones/2026/11/23/44606/01/2907953.pdf).
- **Consecuencias:** `verify:seo` controla las 10 secciones y que se nombren Google Calendar y Google Meet. `DESIGN.md` 11.14 pasa a 10 secciones: el bloque está en la bitácora `2026-12-25_E240-I04.md` y lo aplica Felipe (ADR-033). Tras publicar, una página de Contacto abierta con la versión anterior recibe «La política de privacidad cambió» y debe recargarse. Sin dependencias ni JavaScript nuevos.
- **Origen:** E240-I04. **Estado:** Aceptada (25-12-2026).

## ADR-142 · Agenda: composición de la tarjeta, la sección y el formulario
- **Contexto:** E240-I05. La disponibilidad y la reserva existen desde E240-I02 e I03 y la política desde I04; faltaba la interfaz en las tres páginas de servicio, con la tarjeta de ADR-137 en su estado estático.
- **Decisión (de Felipe, 25-12-2026):**
    - **sección `#agenda`:** desde 1.024 px, día y horario a la izquierda y formulario a la derecha; bajo esa medida, una columna. Días agrupados por semana (lunes, miércoles y viernes en su columna) y horarios como botones de radio nativos;
    - **tarjeta:** los **primeros 4 horarios libres** del día, siempre en hora de Chile; las flechas cambian de día y dan la vuelta. «Agendar a las …» deja ese día y horario elegidos en la sección, con el foco en el horario;
    - **zonas horarias:** la sección muestra la hora local y la de Santiago; si coinciden, una sola vez. Si la fecha local difiere de la de Chile, la fecha local acompaña a la hora y aparece en el resumen y la confirmación. Los días se agrupan por fecha de Chile;
    - **disponibilidad:** se pide después de cargar la página, una sola vez para la tarjeta y la sección, sin afectar el LCP;
    - **«No pude confirmar»:** panel aparte, sin invitar a reintentar, con el texto `incierto` del servidor (también ante un corte de red o el plazo vencido);
    - **política:** el enlace de la casilla se abre en pestaña nueva y lo avisa, para no borrar lo escrito;
    - **confirmación (tras la prueba local de Felipe):** «Reunión agendada» y «No pude confirmar» son una invitación compacta, centrada y del ancho de la tarjeta de la cabecera, con su marco, fecha grande, regla y botón primario. No conserva el alto del formulario. Queda bajo la barra, con el foco en el título;
    - **«Reservando tu reunión…»:** con la validación correcta y el token listo, antes de enviar, una tarjeta con el mismo marco reemplaza al formulario y ocupa ya el alto de la confirmación; los tres estados comparten ese alto. Si la reserva se rechaza, vuelve el formulario con lo escrito, el aviso y el foco (el aviso de horario, sobre la lista).
- **Consecuencias:** `src/components/services/Agenda.astro` reemplaza a `ServiceAgenda.astro`; scripts `agenda.ts`, `agenda-card.ts`, `agenda-logic.ts` (puro, con pruebas) y `turnstile.ts` (carga compartida con Contacto). El texto `incierto` pasa a `src/worker/agenda/uncertain.ts`, que usan el Worker y la página. El script de Contacto deja de ir en línea, así que la CSP tiene un hash que sobra (lo quita Felipe, ADR-033). Marco, fecha grande y regla son componentes compartidos por la tarjeta y la confirmación (`InvitationFrame`, `InvitationDate`, `InvitationRule`). Los avisos sin enlace de Meet pasan a `src/worker/agenda/meet-notices.ts`, para que la página reserve el alto del más largo. Sin almacenamiento en el navegador, dependencias ni orígenes nuevos. La confirmación muestra el enlace de Meet; la invitación llega por correo (el servidor no entrega un enlace a ella, como preveía la ficha).
- **Riesgos aceptados:** la lista de días reserva 5 semanas bajo 1.024 px para no mover nada al cargar, así que con 4 queda un espacio libre; desde 1.024 px no reserva y, con 4 semanas, los horarios suben si alguien ya mira la sección mientras carga.
- **CLS:** al confirmar o no poder confirmar, 0 a 360, 1.366 y 1.920 px (respuesta simulada a 3 s): el cambio grande ocurre dentro de los 500 ms del clic y no cuenta. **Al rechazar queda un salto** porque vuelve el formulario: 0,90, 0,28 y 0,17, sobre el 0,1 de ADR-015 en esa visita. La carga no cambia. «Reservando» y «No pude confirmar» quedan con aire, por compartir alto.
- **Excepción aceptada (Felipe, 25-12-2026):** se acepta ese salto al rechazar una reserva, como excepción al criterio «Sin CLS» de E240-I05 y al umbral de CLS de ADR-015. Solo para ese caso: la carga, la confirmación y «No pude confirmar» siguen sin CLS.
- **`DESIGN.md`:** 7.1, 7.10, 7.16, 7.17 (nueva) y 11.16 cambian; los bloques están en la bitácora `2026-12-25_E240-I05.md` y Felipe los aplicó (`04260de`).
- **Origen:** E240-I05. **Estado:** Aceptada (25-12-2026); probada en local por Felipe con reservas reales.

## ADR-154 · Agenda: los feriados no se bloquean (sustituye la precondición de E240-I02 e I06)
- **Contexto:** E240-I02 dejó como precondición, y E240-I06 recogió, marcar los feriados (ej. 01-01-2027) como «Ocupado» en el calendario principal antes de encender la agenda.
- **Decisión (de Felipe, 26-12-2026):** no se bloquean: el sitio es internacional, los feriados cambian según el país y Felipe puede atender esos días.
- **Sustituye:** esa precondición operativa, en las notas de I02 e I06, en el registro y en la regla «Ocupado» de `240_epica-agenda/epica.md`. El texto anterior no se borra. ADR-139 no cambia: un horario que se cruza con un evento ocupado no se ofrece.
- **Consecuencias:** la agenda ofrece los feriados (el 01-01-2027 aparece en producción, comprobado el 26-12-2026). Sin cambios de código. Para no atender un día puntual, Felipe lo marca como «Ocupado» (los eventos de día completo suelen nacer como «Disponible»).
- **Riesgo aceptado:** pueden entrar reservas en feriados de Chile; si Felipe no puede, reagenda por correo.
- **Origen:** E240-I06. **Estado:** Aceptada (26-12-2026).

## ADR-143 · Contacto con la agenda propia y retiro de Calendly (sustituye en parte a ADR-083 y ADR-092)
- **Contexto:** E240-I07. La agenda propia está publicada en las páginas de servicio y Contacto seguía con Calendly (ADR-083).
- **Decisión (de Felipe, 26-12-2026):**
    - se hace I07; la agenda en producción está aprobada;
    - Contacto usa una cuarta categoría fija, **«General»** (`general`);
    - la agenda va en **una sección propia bajo el formulario**, con el componente de I05, no en la columna angosta;
    - formulario sobre `bg`, en 5 + 7 columnas desde 1.024 px (encabezado y ficha; panel);
    - bajo la agenda, «Envíame un mensaje» / «Send me a message» (secundario), que sube al formulario;
    - con la agenda apagada o sin JavaScript el texto no manda al formulario, que sin JavaScript tampoco envía: «La agenda no está disponible. Escríbeme por correo.» / «Scheduling is not available. Email me instead.»;
    - la excepción de CLS al rechazar una reserva (ADR-142) se extiende a Contacto;
    - Felipe desactiva el evento de Calendly después de verificar producción.
- **Sustituye:** en ADR-083, el panel de Calendly y la composición de las dos columnas; en ADR-092, los orígenes de Calendly en la CSP. El texto anterior no se borra.
- **Consecuencias:** `general` es válida solo en la agenda (`AGENDA_CATEGORIES`); las categorías de servicio no cambian. `CalendlyPanel.astro` se elimina. Turnstile se descarga una vez para los dos formularios y el de Contacto reserva su alto. La agenda de Contacto no aparece al hacer scroll. Sin JavaScript no se muestra el botón al formulario. La política pierde la sección de Calendly (9 secciones) y sube a la versión `2026-12-26`. La CSP la aplica Felipe (ADR-033). Sin dependencias ni orígenes nuevos.
- **`DESIGN.md`:** cambian 7.1, 7.17, 8, 11.12 y 11.14; los bloques están en la bitácora `2026-12-26_E240-I07.md` y los aplica Felipe.
- **Origen:** E240-I07. **Estado:** Aceptada (26-12-2026).
- **Nota (27-12-2026):** la política se publicó el 27-12-2026 con la versión `2026-12-27` (`cbf5478`), no con la `2026-12-26` que dice «Consecuencias». La decisión no cambia.

## ADR-155 · Inicio orientado a la IA agéntica y hreflang genéricos `es` y `en` (sustituye en parte a ADR-047, ADR-095 y ADR-098)
- **Contexto:** auditoría SEO de Inicio (28-12-2026). Felipe quiere posicionarse en LatAm y EE. UU., en es-CL y en-US, como instructor de desarrollo con agentes de IA, con foco en Java, Python, Claude y Gemini, sin dejar de tener un CV. El título, la descripción, el hero y el JSON-LD de Inicio no nombraban la IA agéntica, aunque el sitio ya la respalda (programa de Alun y Vela LATAM con Claude y Claude Code, cursos con Gemini y las certificaciones Claude Certified Developer – Foundations y – Professional). El sitio solo declaraba `hreflang` regionales (`es-CL`, `en-US`) y `x-default` → `/es/`, así que, según la guía de Google, un usuario en español fuera de Chile o en inglés fuera de EE. UU. no coincide con ninguna versión y cae en `x-default`.
- **Decisión (de Felipe, 28-12-2026):**
    - título de Inicio «Felipe Cuevas | Instructor de desarrollo con agentes de IA» / «Felipe Cuevas | Agentic AI Development Instructor», y descripción, rótulo del hero, primera frase y párrafo del perfil Instructor, `ogImageAlt` y `Person` con los textos de E210-I08;
    - el rótulo del hero lleva el nombre («Felipe Cuevas · Ingeniero Informático»); la estructura del `<h1>` no cambia;
    - todas las páginas indexables y el sitemap declaran además `hreflang="es"` → versión `/es/` y `hreflang="en"` → versión `/en/`; `lang`, `og:locale` y los códigos de `langCodes` siguen en `es-CL` y `en-US`;
    - Inicio suma `ProfilePage` con `mainEntity` hacia `Person`; `Person` y `WebSite` usan una `url` fija (`/es/`) en las dos versiones.
- **Sustituye en parte:** ADR-047 y ADR-095 en el conjunto de `hreflang` por página y en el sitemap (se suman `es` y `en`); ADR-098 en los enlaces del sitemap (cinco por URL en vez de tres). `x-default` → `/es/` (ADR-019 y ADR-098) sigue vigente. `DESIGN.md` 7.4, punto 1 (texto del rótulo).
- **Consecuencias:** `verify:seo` controla el conjunto nuevo en todas las páginas y en el sitemap. Felipe aplica en `DESIGN.md` 7.4 el bloque de la bitácora (ADR-033). Las demás páginas revisan sus títulos y descripciones en el tramo siguiente de la auditoría, sin repetir el título de Inicio (para no competir con Capacitación ni Asesoría de IA).
- **Origen:** E210-I08, decisión de Felipe, 28-12-2026. **Estado:** Aceptada (28-12-2026).
- **Cierre (28-12-2026):** implementada completa y en `main` (`3b79e96`): textos de Inicio, `hreflang` `es` y `en` en las 32 páginas indexables y en el sitemap (160 enlaces), `ProfilePage`, `url` fija `/es/` en `Person` y `WebSite`, `WebSite.inLanguage` con los dos idiomas y controles de `verify:seo` (2.241 de 2.241). `DESIGN.md` 7.4 aplicado por Felipe (`480cb54`). Las páginas `noindex` (404 y agradecimiento) conservan `es-CL`, `en-US` y `x-default`. Quedan sustituidos en parte ADR-047, ADR-095 y ADR-098; el resto de cada uno sigue vigente.
- **Numeración:** esta iteración toma ADR-155 (último registrado: ADR-154, 26-12-2026). No reserva hallazgo; si necesita uno, toma el siguiente libre al ejecutarse (hoy AT-195; AT-180 y AT-181 siguen reservados para E220).

## ADR-156 · Educación: formación académica en dos niveles, destacadas y panel por institución (sustituye en parte a ADR-060)
- **Contexto:** revisión de diseño de Educación (28-12-2026). En «Formación Académica» las 9 tarjetas tenían la misma forma y no se distinguía qué pesaba más; las 3 distinciones repetían logros de las tarjetas de Ingeniería y del Técnico.
- **Decisión (de Felipe, 28-12-2026, alternativa «Destacadas y panel» de la vista previa):**
    - primer nivel: las formaciones `major` (Ingeniería y el diplomado de la Universidad de Chile) como tarjetas destacadas, 7 + 5 columnas desde 1.024 px; la de término más reciente lleva la marca «Más reciente» / «Most recent», calculada desde los datos;
    - las entradas con `parent` se dibujan dentro de su entrada madre: el Técnico como bloque anidado y las 3 distinciones como sellos con medalla (relleno `--star-fill`) y borde izquierdo `gold`;
    - segundo nivel: las formaciones `standard` sin `parent`, agrupadas por institución en un panel plano (contorno `border-strong`, sin sombra, sin línea degradada y sin elevación), en filas;
    - los logros repetidos con las distinciones salen de los datos;
    - sin JavaScript ni controles, como en ADR-060.
- **Sustituye en parte:** ADR-060 en «las distinciones (3) son tarjetas chicas, al final del mismo mosaico», en el orden y el ancho del mosaico (Ingeniería a todo el ancho; estándar 2 o 3 por fila) y en el control de «9 tarjetas» de `verify:seo`. Siguen vigentes: sin conmutador ni filtros, un ícono por categoría, el nombre del diploma de la Universidad de Chile y los datos en `src/content/education/entries/`. `DESIGN.md` 11.2 (fila «Mosaico por peso») y 11.4 (bloque «Formación académica y diplomados»).
- **Consecuencias:** `verify:seo` controla 2 destacadas, 1 panel, 3 sellos, 6 `<h3>` y una sola marca de «Más reciente». `--star-fill` se usa también en la medalla de los sellos (mismo valor que las estrellas, sin variable nueva). Felipe aplica en `DESIGN.md` 11.2 y 11.4 los bloques de la bitácora (ADR-033). El mapa de animaciones de `DESIGN.md` 8 no cambia.
- **Origen:** E210-I09, decisión de Felipe, 28-12-2026. **Estado:** Aceptada (28-12-2026).
- **Precisiones (28-12-2026, decisiones de Felipe en el Tramo B):** la marca «Más reciente» se calcula sobre todas las formaciones sin `parent`, no solo las `major` (si le toca a una del panel, se ve en su fila); el rótulo «Diplomados en educación» y los textos `en-US` quedan aprobados; la frase «Titulado con Honores» sale del sitio y no se repone.
- **Cierre (28-12-2026):** implementada y en `main` (`4f30a14`). Felipe aplicó `DESIGN.md` 11.2 y 11.4 y también ajustó el mapa de animaciones de la sección 8 (`406d723`), aunque «Consecuencias» decía que no cambiaba: en Educación solo anima el panel de segundo nivel. `verify:seo` 2.251 de 2.251 y PageSpeed de Educación sin regresión.

## ADR-157 · Ruta de aprendizaje: `Course.inLanguage` en `es-CL` (sustituye en parte a ADR-082)
- **Contexto:** auditoría SEO de las páginas interiores (28-12-2026). El `Course` de la ruta declara `inLanguage: "es"` (ADR-082), y el resto del JSON-LD del sitio usa `es-CL` y `en-US`.
- **Decisión (de Felipe, 28-12-2026):** `inLanguage: "es-CL"` en `/es/` y en `/en/`. No se usa `en-US` en la versión en inglés porque los materiales de la ruta están en español (AT-034).
- **Sustituye en parte:** ADR-082 en el valor de `inLanguage`. El resto de ADR-082 no cambia por esta decisión.
- **Consecuencias:** se implementa en el Tramo B de E210-I10 (`ResourcesJsonLd.astro` y el control de `verify:seo`).
- **Origen:** E210-I10, decisión de Felipe, 28-12-2026. **Estado:** Aceptada (28-12-2026).

## ADR-158 · El `<title>` del artículo de especs se toma de `seoTitle` (sustituye en parte a ADR-132)
- **Contexto:** E210-I11. ADR-132 (cabecera del artículo) y `DESIGN.md` 11.11 dicen «El `<title>` no cambia», escrito para el rediseño de E210-I04. E210-I11 cambia el `<title>` de especs para que nombre a Claude, según el mapa de temas y palabras clave.
- **Decisión (de Felipe, 29-12-2026):** el `<title>` del artículo de especs se toma de `seoTitle` (`src/content/resources/articles.json`), no del `<h1>`, y puede cambiar sin cambiar el `<h1>`.
- **Sustituye en parte:** ADR-132 y `DESIGN.md` 11.11, solo en la frase «El `<title>` no cambia». El resto de ADR-132 sigue vigente, incluido que el `headline` del `TechArticle` toma el `<h1>`.
- **Consecuencias:** `seoTitle` pasa a «especs: Skill de Claude para planificar tu desarrollo | Felipe Cuevas» / «especs: a Claude Skill to plan your project | Felipe Cuevas», y `verify:seo` controla esos textos. No cambia el código: `ArticlePage.astro` ya toma el título de `seoTitle`. Felipe aplica en `DESIGN.md` 11.11 el bloque de la bitácora (ADR-033).
- **Origen:** E210-I11, decisión de Felipe, 29-12-2026. **Estado:** Aceptada (29-12-2026).

## ADR-159 · Artículos de la bóveda sin descarga: pase de examen, banda de fases y lista de verificación (sustituye en parte a ADR-130 y ADR-132)
- **Contexto:** E210-I12. La plantilla de artículo (ADR-130, ADR-132) exige botón de descarga, repositorio y terminal ilustrativa, que solo tienen sentido para una SKILL. El primer artículo de la cola de Recursos, «Tu primer examen con Pearson VUE», es una guía sin nada que descargar.
- **Decisión (de Felipe, 29-12-2026):** `actions` y `source` pasan a ser opcionales y van juntos; la cabecera lleva `terminal` o `ticket`, exactamente uno. Un artículo puede llevar una banda de fases (`phases`) con curvas de nivel en abanico y el bloque `checklist`. Sin `source`, el `TechArticle` no lleva `about`. Diseño «Pase de examen», elegido entre 3 opciones con vista previa compilada; la banda usa curvas de nivel (no la retícula) y el documento abre con el relleno de sección tras ella.
- **Sustituye en parte:** ADR-130 y ADR-132, solo en que la descarga, el repositorio y la terminal son obligatorios. El artículo de especs no cambia.
- **Consecuencias:** componentes nuevos `ArticleTicket` y `ArticlePhases`; forma `fan` en `ContourLines`; `verify:seo` controla el artículo nuevo, el sitemap de 34 URL y 32 páginas indexables que no son Inicio. Felipe aplica en `DESIGN.md` los bloques de 4.5, 7.1, 7.19, 8 y 11.11 (ADR-033).
- **Origen:** E210-I12, decisión de Felipe, 29-12-2026. **Estado:** Aceptada (29-12-2026). **Cierre:** E210-I12 terminada el 29-12-2026 (publicada en `main`, `5d5aea8`).

## ADR-160 · Bloques del cuerpo de los artículos para leer de un vistazo: aviso destacado, cifras clave y reglas
- **Contexto:** E210-I13. El cuerpo del artículo «Tu primer examen con Pearson VUE» es denso para su lector: un dev junior que nunca rindió un examen supervisado y al que le cuestan los párrafos largos. La revisión de E210-I12 dejó además 2 detalles: una frase de TI y dominios que contradecía la regla de no usar redes corporativas, y el talón del pase verde oliva en oscuro.
- **Decisión (de Felipe, 29-12-2026):** el cuerpo de un artículo puede llevar los bloques `callout` (4 tonos: atención, consejo, clave y lección), `figures` (2 a 4 cifras) y `rules` («haz esto / evita esto»). Ordenan el texto, no lo resumen ni lo reemplazan. En el artículo de Pearson VUE: 9 avisos, 4 cifras y 1 grupo de reglas, sin quitar texto salvo la frase de TI y dominios, y con una frase nueva sobre el nombre del perfil (página de Pearson para Anthropic). En oscuro, el talón del pase usa `orient-800`. Diseño aprobado sobre una vista previa compilada revisada con la skill impeccable.
- **Consecuencias:** los avisos llevan `role="note"` y sus íconos son decorativos; las cifras son un `dl`; no hay animación nueva (ADR-129). `verify:seo` controla los 9 avisos con sus 4 tonos, las 4 cifras, las reglas y la ausencia de la frase quitada. Cualquier cambio de puntaje, vigencia o intentos en las fuentes obliga a cambiar a la vez las cifras y el texto de «Resultado».
- **Estado:** Aceptada.

## ADR-161 · CV por idioma, español e inglés con la hora de Chile, y Estados Unidos en los servicios (sustituye en parte a ADR-017, ADR-050 y ADR-057)
- **Contexto:** E210-I15. La comparativa de instructores de LatAm con público en EE. UU. (29-12-2026) mostró que los sitios bilingües dicen en qué idioma se trabaja; `/en/` no lo decía y ofrecía el CV en español.
- **Decisión:** el CV es un PDF por idioma: `CV_Felipe_Cuevas_2026.pdf` (sin cambio de URL) y `CV_Felipe_Cuevas_2026_EN.pdf`; el pie y el cierre de Educación descargan el del idioma de la página, y el nombre accesible en inglés pasa a «Download CV (PDF)». Las páginas de servicio dicen en sus preguntas frecuentes que se trabaja en español o en inglés y en hora de Chile, y la ficha de Contacto suma «Español e inglés · hora de Chile». El `areaServed` de los `Service` declara Chile, Estados Unidos y Latinoamérica. El certificado REUF y los PDF de recursos siguen en español con su aviso (ADR-017).
- **Consecuencias:** cuando cambie el CV en español hay que actualizar también el de inglés. BL-04 queda abierto solo para el certificado REUF y los PDF de recursos.
- **Origen:** decisión de Felipe en el canal, 29-12-2026. **Estado:** Aceptada. **Cierre:** E210-I15 terminada el 29-12-2026 (publicada en `main`, `a975919`).

## ADR-162 · Datos del sitio iguales a los del CV (sustituye en parte a ADR-066, ADR-067, ADR-070 y ADR-114)
- **Contexto:** E210-I16. La revisión de Felipe del 30-12-2026 encontró 12 datos distintos entre el sitio y el CV (diplomado, perfil Desarrollador, Alura, Alun, años, INACAP, Técnico, Skillnest, IACC, ubicación, alumnos y certificaciones).
- **Decisión:** el sitio y los 2 CV usan los mismos datos, decididos por Felipe el 30-12-2026. Cambia lo que fijaban ADR anteriores: el perfil Desarrollador dice «INACAP | Duoc UC | IPLACEX» y «Modalidad semipresencial y remota» (ADR-066 y ADR-067); Docente y Experiencia parten en 2012 (ADR-066 y ADR-070); el panel del bloque REUF de Educación muestra «+3 Años como relator» (`reuf-years`) en lugar de «+10 Años de experiencia» (ADR-114). Los alumnos pasan a +3.500 en `stats.json`.
- **Consecuencias:** cuando cambie un dato del sitio o del CV, se cambia en los 3 lugares (sitio, CV en español y CV en inglés). Felipe actualiza `DESIGN.md` 5.2, 11.4, 11.5, 11.6 y 11.7, y su línea de estado.
  - El CV en español pasa a `CV_Felipe_Cuevas_2026_ES.pdf`, igual que el de inglés con `_EN` (ajuste del 30-12-2026); sustituye en parte el nombre de archivo de ADR-050 y ADR-161.
  - La URL anterior, `/static/CV_Felipe_Cuevas_2026.pdf`, responde 301 al archivo nuevo desde `public/_redirects`; es la única regla bajo `/static/` y la única de un archivo además del sitemap, y sustituye en parte a ADR-093.
- **Origen:** decisión de Felipe en el canal, 30-12-2026. **Estado:** Aceptada. **Cierre:** E210-I16 terminada el 31-12-2026 (publicada en `main`, `15c1669`).

## ADR-163 · Ficha de credencial en el diálogo de certificaciones de Educación (complementa ADR-061 y ADR-135)
- **Contexto:** E210-I17. El diálogo de detalle de las certificaciones solo mostraba el nombre, las habilidades en una línea, la descripción y el enlace de verificación; la insignia se veía únicamente en 72 px en la página. Felipe comparó 6 propuestas en una vista previa privada el 30-12-2026.
- **Decisión:** el diálogo pasa a ser una ficha de credencial (DESIGN.md 7.20): insignia de 210 px sobre la banda con curvas de nivel, el verificador, la categoría, el emisor y la fecha, las habilidades como etiquetas y «Verificar credencial» como botón primario. El rótulo lleva solo el nombre de la categoría, sin posición dentro de la fila, para no mantener otra cifra. La insignia grande se descarga solo al abrir la ficha. Siguen sin mostrarse los vencimientos (ADR-061).
- **Alternativas descartadas:** vitrina con la miniatura que crece hasta el diálogo (pedía una excepción de movimiento en 8), galería navegable, panel lateral, pase de credencial y terminal.
- **Consecuencias:** una credencial con un dominio de verificación nuevo obliga a sumarlo en `certification-items.ts` (la compilación falla si falta). El script del diálogo cambia su hash de la CSP, que Felipe actualiza en `public/_headers` (ADR-033). Felipe actualiza `DESIGN.md` 7.1, 7.20, 8 y 11.4, y su línea de estado.
- **Origen:** decisión de Felipe en el canal, 30-12-2026. **Estado:** Aceptada.
- **Ajuste (31-12-2026):** la separación entre la insignia y «Verificable en …» es de 24 px (el parche traía 14). Con 14 px, la sombra de la insignia más una curva de nivel dejaban el texto en 4,43:1 en claro (AT-165); con 24 px, el peor caso medido es 4,53:1. La sombra no cambia. Decisión de Felipe.
- **Validación (31-12-2026):** Felipe validó el inglés («Badge:» y «Verifiable on», ADR-017) y aceptó los 24 px entre la insignia y «Verificable en …».

## ADR-164 · Privacidad: mapa de datos, barra de índice pegajosa y logos de marca en colores originales (sustituye en parte a ADR-087, a ADR-129 y a `DESIGN.md` 1, 8, 9, 11.2 y 11.14)
- **Contexto:** E210-I19. La política de privacidad era una página plana (ADR-087: documento con índice lateral, sin JavaScript ni animaciones). Felipe pidió revisar su diseño y comparó 2 propuestas en una vista previa compilada el 31-12-2026: A «Lectura guiada» y B «Mapa de datos».
- **Decisión:** se adopta la B: cabecera en banda con un mapa de datos (tu navegador, el sitio y los servicios de Cloudflare, Google y GitHub, cada nodo enlazado a su sección) cuyas conexiones se trazan una sola vez al cargar; barra de índice pegajosa con una chip por sección, la chip activa marcada por un script de mejora progresiva y una línea de avance de lectura en CSS; secciones en fichas numeradas con los servicios que participan; claves del navegador en una ventana ilustrativa; enlaces a terceros como botones con contorno. Cloudflare, Google y GitHub llevan sus logos de marca en colores originales sobre la placa de logo (ADR-069), solo en esta página (decisión de Felipe). El texto de la política no cambia.
- **Alternativas descartadas:** A «Lectura guiada» (resumen en 4 frases junto al título e índice lateral con regla de avance), más sobria pero sin ayuda para recorrer la página en el celular.
- **Consecuencias:** un script en línea más, cuyo hash Felipe pega en `public/_headers` (ADR-033). El trazo del mapa es una excepción acotada al principio 5 y a la sección 8 de `DESIGN.md` (movimiento en la primera pantalla al cargar), sin bucle, sin CLS y anulada con movimiento reducido; no sienta precedente. Las fichas de la 2.ª a la 9.ª entran en el mapa de aparición al hacer scroll. Felipe actualiza `DESIGN.md` (estado, 1, 8, 9, 11.2 y 11.14).
- **Ajuste antes del merge (01-01-2027, AT-195 y AT-196):** las fichas de Privacidad solo aparecen, sin la salida de ADR-129 (son bloques largos y quedaban atenuados al leerlos); en las demás páginas la salida no cambia. La chip que recibe el foco de teclado se desplaza dentro de la barra hasta verse completa, sin mover la página; mientras la barra tiene ese foco no lleva el desvanecido del borde derecho ni se recentra con la lectura. Cambia el script, así que Felipe pegó un hash nuevo en `public/_headers`.
- **Origen:** decisión de Felipe en el canal, 31-12-2026, y su encargo sobre AT-195 y AT-196, 01-01-2027. **Estado:** Aceptada.

## ADR-165 · Curvas de nivel como única textura de banda y marcador en riel en las fichas de Privacidad (sustituye en parte a ADR-113, ADR-114, ADR-129, ADR-164 y a `DESIGN.md` 1, 4.2, 4.4, 4.5, 7.8, 8, 11.2, 11.11, 11.14 y 11.16)
- **Contexto:** E210-I20. Tras E210-I19, Felipe vio en producción que la cabecera de Privacidad usaba la retícula de cuadros de 48 px, que rompía con las curvas de nivel del resto de las bandas, y que el número grande en contorno de cada ficha se veía mal. La retícula seguía además en las credenciales de Asesoría de IA y en la banda de niveles del artículo de especs.
- **Decisión:** toda banda `band` lleva curvas de nivel (`texture-band-contour`) y la retícula (`texture-band`) se retira del código y de `DESIGN.md`. Cuatro composiciones nuevas: 2 remolinos (`eddy` y `whorl`) en esquinas opuestas de la cabecera de Privacidad, la cuenca (`basin`) en las credenciales de Asesoría de IA y la colina (`knoll`) en la banda de niveles de especs. Donde las curvas pasan bajo texto de 14 px en `text-soft`, sus piezas van al 60 % de opacidad. `ThemeStripe` exige curvas con tono `band` y usa `plain` por defecto con tono `bg`. En las fichas de Privacidad, el número pasa a un marcador circular de 44 px en IBM Plex Mono unido por un riel vertical desde 768 px, relleno con los colores del perfil activo en la sección en lectura (decisión de Felipe entre 3 propuestas con vista previa).
- **Alternativas descartadas:** para la cabecera, dejar la retícula solo en Privacidad (rompe la identidad). Para el número: A «Rótulo de sección» (número en el estilo kicker con regla dorada) y B «Cifra maciza» (Sora 3,5 rem rellena al 16 %, `accent` en lectura).
- **Consecuencias:** 4 formas más en `ContourLines` (unos 6,5 KB de HTML comprimido en Privacidad); sin hojas CSS nuevas ni cambios en la CSP. Una franja `band` nueva necesita siempre su composición. `verify:seo` controla que ninguna página vuelva a usar la retícula. Felipe reemplaza `DESIGN.md` por la versión de la entrega.
- **Ajuste antes del merge (02-01-2027, AT-197):** en las fichas de Privacidad, `scroll-reveal` va en `.sheet-body` y no en la ficha, porque la aparición desplazaba y atenuaba también su tramo del riel y dejaba un corte momentáneo. Sustituye en parte a ADR-129 en «la clase va en el envoltorio (`li` o celda)», solo en Privacidad, y a `DESIGN.md` 8, que Felipe ya actualizó junto con 11.14. El divisor pasa al cuerpo en todos los anchos, para que aparezca con él. Siguen la falta de salida (ADR-164) y la anulación con `:focus-within`, con movimiento reducido, sin soporte y al imprimir. La utilidad global, el script del índice y la CSP no cambian.
- **Origen:** pedido y elección de Felipe en el canal, 01-01-2027; ajuste pedido por Felipe el 02-01-2027. **Estado:** Aceptada.
