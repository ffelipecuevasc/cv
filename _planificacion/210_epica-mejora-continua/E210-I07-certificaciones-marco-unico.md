# E210-I07 · Educación: franjas de certificaciones dentro de un marco único y Claude Certified Developer – Professional
- **Estado:** [x] Terminada (22-12-2026). Revisada y aprobada por Felipe el 22-12-2026. Mergeada en `main` (`c1b540a`) el 22-12-2026; PageSpeed de Educación hecho el mismo día, sin regresión. Pendientes explícitos: lector de pantalla real, Safari y Firefox. Bitácora: `99_bitacora/2026-12-22_E210-I07.md`.
- **Épica:** E210 · Mejora continua · **Tipo:** Mejora · **Prioridad:** P1 · **Tamaño:** M (la sección de certificaciones, sus textos, los datos, una insignia nueva y controles de `verify:seo`)
- **Depende de:** E210-I05 (orden de la tabla). Es independiente de E210-I06 (otra página): puede ejecutarse antes o después, sin cambiar la numeración reservada · **Hallazgos que cierra:** — · **ADR relacionados:** ADR-005, ADR-015, ADR-017, ADR-025, ADR-033, ADR-036, ADR-053, ADR-061, ADR-062, ADR-109, ADR-114, ADR-129; registra ADR-135
- **Rama sugerida:** `e210-i07-certificaciones-marco-unico`, creada desde `main` con autorización de Felipe; nunca se trabaja en `main`.
- **Redactada por:** Claude (chat del proyecto), a pedido de Felipe, 22-12-2026, sobre `main` en `9403c98` (verificado en el repositorio).
- **Insumos:** `insumos/claude_developer_professional.png` (insignia de 600 × 600 px que entregó Felipe). Se **copia** a `src/assets/badges/claude_developer_professional.png`; la carpeta de insumos queda como registro, sin modificarse. **Actualización (22-12-2026):** la insignia ya está en `src/assets/badges/` desde E210-I06 (`ad86e6b`): no hace falta copiarla. La carpeta `insumos/` no está en el repositorio.

> Estados posibles: [ ] Pendiente · [~] En curso · [x] Terminada · [!] Bloqueada

## Objetivo
1. Que las tres subsecciones de «Certificaciones Profesionales» (Inteligencia artificial, Tecnología Cloud y Desarrollo y datos) **se lean como partes de esa sección** y no como secciones independientes, sin perder sus fondos: curvas de nivel en las de tono `band` y campo de puntos en la de tono `bg`.
2. Sumar la certificación nueva **Claude Certified Developer – Professional** (Anthropic), junto a la Foundations.

## Problema (verificado en `main`, `9403c98`)
- `CertificationsSection.astro` monta un `SectionHeader` (rótulo «Validación Oficial», h2 «Certificaciones Profesionales» y bajada) y debajo tres `ThemeStripe` a ancho completo, cada una con su propio `SectionHeader`: regla dorada, rótulo «Certificaciones» repetido y un h3 al mismo tamaño que un h2 de sección (`clamp(1.875rem, 3.6vw, 2.75rem)`, `SectionHeader.astro`).
- Cada franja va a todo el ancho con sus bordes de `band` y alterna en zigzag (`reverse` y `mirror`, ADR-062). Visualmente, cada subsección tiene el mismo peso que la sección madre y no hay nada que las agrupe (captura de Felipe del 22-12-2026).

## Decisiones de Felipe (22-12-2026)
- **Composición:** «Marco único», elegida entre tres propuestas de la vista previa del 22-12-2026 (las otras eran «Hilo conductor» y «Encabezado que acompaña»). Las tres franjas pasan a ser filas de un mismo panel, con sus fondos intactos.
- **Se conservan** las curvas de nivel en relieve (`ai`) y en cordillera (`dev-data`) y el campo de puntos con halo (`cloud`), tal como hoy (ADR-114).
- **Certificación nueva:** Claude Certified Developer – Professional. La vista previa la muestra primera en Inteligencia artificial y **conviviendo** con la Foundations (supuesto del agente, que Felipe no corrigió al elegir; se confirma al iniciar la iteración).

## Especificación del marco único (valores de la vista previa; se ajustan en la revisión con Felipe)
### Encabezado de la sección
- Sin cambios de texto ni de alineación: rótulo, h2 y bajada a la izquierda (`DESIGN.md` 7.5). Mantiene su `scroll-reveal` (ADR-129).
- Detrás del encabezado y del panel, el campo de puntos y el halo de la cabecera de Educación (`texture-dots` y `texture-halo`, 4.5), como en la vista previa. Si Felipe lo prefiere liso en la revisión, se quita sin ADR nuevo.

### Panel
- A **56 px** de la bajada (`DESIGN.md` 6: bajada → contenido 48–56 px), dentro del contenedor (1.280 px, márgenes laterales del sitio).
- Lenguaje de tarjeta (`DESIGN.md` 7.6): fondo `surface`, borde de 1 px `border`, sombra `card`, **línea superior de 2 px con el degradado `gold` → `vibrant`, inserta 34 px desde los lados**, sin radio y `overflow: hidden`. **Sin elevación al pasar el cursor:** el panel no es interactivo.
- Dentro, las tres filas en el orden actual (`ai`, `cloud`, `dev-data`), a todo el ancho del panel, separadas por un divisor de 1 px `border`. Sin los bordes superior e inferior propios de `band` entre filas.

### Filas
- Cada fila conserva su tono y su textura: `ai` con `band` y curvas en relieve (`hill`); `cloud` con `bg`, campo de puntos y halo; `dev-data` con `band` y curvas en cordillera (`range`). En oscuro, `band` mantiene su degradado de 160°.
- **Sin zigzag:** el título va siempre a la izquierda. Se retiran `reverse` y `mirror` en esta sección (ADR-062, punto 3).
- Desde 1.024 px, dos columnas `4fr` / `8fr` con 48 px de separación y relleno de 48 px. Entre 768 y 1.023 px, una columna (título arriba) con relleno de 32 px. Bajo 768 px, una columna con relleno de 24 px.
- **Título de la fila** (reemplaza al `SectionHeader` de la franja):
  - número de orden «01», «02» y «03» en Sora 400 de 28 px, en `primary` en claro y `gold` en oscuro (la regla de los signos de cifras, 4.3, a tamaño de display), seguido de «/ 03» en el estilo de rótulo (IBM Plex Mono 500, 12 px, mayúsculas, `kicker`; en `band` oscuro, `gold`). Es decorativo: `aria-hidden="true"`;
  - h3 con el nombre de la categoría en Sora 600 de **1,625 rem** (26 px), alto de línea 1,2, `heading`, `text-wrap: balance`;
  - línea «6 credenciales» (`en-US`: «6 credentials») en 14 px `text-soft`, con singular para 1. El número sale de los datos, nunca a mano (ADR-053).
- Se retira el rótulo «Certificaciones» repetido en cada franja (`stripeKicker` de `page.json`).
- **Insignias:** igual que hoy (72 px, nombre, emisor y fecha, «Ver detalle» y `<dialog>`), en la grilla de `auto-fill` con mínimo de 15 rem: 2 columnas en la columna `8fr`.

### Componentes
- **No se cambia `ThemeStripe`**: lo usan Talento Digital, Docente y otras páginas. Las filas se arman en Educación (dentro de `CertificationsSection.astro` o en un componente nuevo de `src/components/education/`, a criterio del agente), reutilizando `texture-band-contour`, `texture-dots`, `texture-halo` y `ContourLines`.
- Cada fila sigue siendo un `<section id="certs-<categoría>" aria-labelledby="…">`, para que el control de `verify:seo` de las 3 franjas y los anclajes sigan valiendo.
- Jerarquía de encabezados sin saltos: h2 de la sección, h3 de cada fila, h4 de cada credencial (ADR-005).

### Máscaras de las curvas (atención)
- Las máscaras de `hill` y `range` se midieron para franjas a ancho completo (ADR-114: peor caso de `text-soft` 4,50:1). En el panel, el borde de la fila queda a 48 px del contenido y la cordillera pasa bajo la columna del título. Hay que **volver a medir** el contraste de `text-soft` (metadatos de las insignias y la línea «N credenciales») donde lo cruza una curva, en claro y oscuro, de 360 a 1.920 px, y ajustar la elipse de cada máscara si baja de 4,5:1. Si el ajuste cambia la composición, se anota en ADR-135.

### Movimiento
- Sin animaciones nuevas. El mapa de ADR-129 no cambia: el encabezado de `CertificationsSection` conserva su aparición; el panel y las filas no se animan.

## Certificación nueva (datos verificados el 22-12-2026)
Fuentes: certificado PDF que entregó Felipe y su insignia pública en Credly (`https://www.credly.com/badges/589ffd03-1a2c-47a1-a797-15d8110d3868/public_url`).

Entrada para `src/data/certifications.ts`, **al final del arreglo** (el orden del arreglo define `hasCredential` y no se reordena, ADR-062):

```ts
{
  id: 'claude-developer-professional',
  name: 'Claude Certified Developer – Professional',
  issuer: 'anthropic',
  issuedAt: '2026-12-21',
  expiresAt: '2027-12-21',
  url: 'https://www.credly.com/badges/589ffd03-1a2c-47a1-a797-15d8110d3868/public_url',
  category: 'ai',
  position: 1,
  badge: 'claude_developer_professional',
  skills: {
    es: 'Sistemas Multiagente, Evaluaciones, Costo y Latencia, Seguridad de Agentes',
    en: 'Multi-agent Systems, Evaluations, Cost and Latency, Agent Security',
  },
  description: {
    es: 'Acredita la capacidad de llevar a producción sistemas construidos con Claude y responder por su confiabilidad, calidad, costo y seguridad: orquestación de sistemas multiagente, integraciones y recuperación de información, evaluaciones que deciden un lanzamiento, monitoreo, respuesta a incidentes y operación de agentes de código a escala.',
    en: 'Attests to the ability to take systems built with Claude into production and to answer for their reliability, quality, cost and security: multi-agent orchestration, integrations and retrieval, release-gating evaluations, monitoring, incident response and running coding agents at scale.',
  },
},
```

- **Nombre:** el del certificado usa un guion («Claude Certified Developer - Professional»); se escribe con raya (–) como la Foundations, por consistencia. Nombre propio: no se traduce (ADR-025).
- **Habilidades y descripción:** redactadas por Claude a partir de las 8 áreas que describe Credly (la insignia no trae lista de habilidades aparte). Felipe valida el texto en `es-CL` y el `en-US` (ADR-017).
- **Orden en Inteligencia artificial** (campo `position`): 1 Claude Certified Developer – Professional, 2 Claude Certified Developer – Foundations, 3 Oracle AI Associate, 4 Oracle AI Professional, 5 AWS AI Practitioner y 6 Agentic AI Certified Foundations Associate.
- **Insignia:** ya está en `src/assets/badges/claude_developer_professional.png` desde E210-I06 (antes: copiarla desde `insumos/`). Astro la optimiza a 72 px (1x y 2x), como las demás (ADR-061).
- **Efectos que salen solos de los datos (ADR-053):** 12 credenciales en Educación y en el JSON-LD (`hasCredential`); la cifra del hero y de `StatsBand` sigue en «+10» (`getCountDisplay(12)`); el párrafo del perfil Desarrollador no cambia. El emisor `anthropic` ya existe (`issuerOrganizations`) y la bajada de la página ya nombra a Anthropic.
- **Vencimientos:** no se muestran (ADR-061). `expiresAt` queda solo como dato.

## Alcance
- ADR-135 aprobado por Felipe antes de programar.
- Panel y filas de la sección de certificaciones en `/es/educacion/` y `/en/education/`, en claro y oscuro.
- Textos de `src/content/education/page.json`: se retira `stripeKicker` y se suma el texto de conteo por fila (es/en, singular y plural).
- Certificación nueva en `src/data/certifications.ts`, con su insignia, y `position` de las demás de IA corrida en 1.
- Comentarios de cabecera de los archivos tocados al día (ADR-135).
- Controles de `verify:seo` (ver Tareas).
- Bloques de `DESIGN.md` 7.8 y 11.4 en la bitácora, para que los aplique Felipe (ADR-033).

## Fuera de alcance
- `ThemeStripe` y las franjas temáticas de otras páginas (Talento Digital, Docente, Instructor y demás).
- La formación académica, la cabecera de Educación, el bloque REUF y el cierre.
- El diálogo de detalle (`src/scripts/certifications.ts`) salvo lo que exija el marcado nuevo.
- Mostrar vencimientos o una marca de «nueva» en la credencial.
- Dependencias nuevas.

## Tareas
- [x] **Confirmar con Felipe** que la Professional convive con la Foundations (no la reemplaza) y el orden de IA. — *confirmado el 22-12-2026*
- [x] **Registrar ADR-135** con el texto de `ADR-135.md`, ajustado a lo que apruebe Felipe. — *aceptado el 22-12-2026*
- [x] **Rama** `e210-i07-certificaciones-marco-unico` desde `main`, con autorización de Felipe. — *creada desde `main` en `b99ccb2`*
- [x] **Datos:** entrada nueva al final de `certifications.ts`, `position` de IA corrida, insignia (ya está en `src/assets/badges/` desde E210-I06). — *12 credenciales; la nueva al final del arreglo*
- [x] **Textos:** `page.json` sin `stripeKicker` y con el conteo por fila (es/en). — *`count.one` y `count.other`; también cambió el esquema en `src/content.config.ts`. Textos de la credencial y del conteo aprobados por Felipe en es-CL y en-US (22-12-2026, ADR-017)*
- [x] **Marcado y CSS:** panel con línea superior, filas con su tono y textura, título de fila (número decorativo, h3 y conteo), sin zigzag, puntos de quiebre de 1.024 y 768 px. Sin tocar `ThemeStripe`. — *todo en `CertificationsSection.astro`*
- [x] **Máscaras:** medir `text-soft` sobre las curvas en el panel y ajustar las elipses si hace falta (peor caso ≥ 4,5:1). — *peor caso de `text-soft`: 4,53:1; elipses ajustadas*
- [x] **Controles en `verify:seo`:** 12 credenciales en las filas, en `/es/` y `/en/`; la nueva con su nombre y su URL; 3 filas `certs-ai`, `certs-cloud` y `certs-dev-data`; el conteo de cada fila igual al número de credenciales de su categoría (6, 2 y 4); `hasCredential` igual a los datos; sin el rótulo «Certificaciones» repetido; encabezados sin saltos. Probar que cada control nuevo falla ante un caso roto. — *1.435 de 1.435; 8 casos rotos, todos detectados*
- [x] **Revisión visual** con el protocolo de la épica, más: el diálogo de detalle (foco atrapado, Escape y retorno del foco) en la fila nueva, sin JavaScript (los 12 detalles en las filas) y teclado sobre los 12 botones. — *Chromium en local, por el agente (`6ca4ea8`), y revisión de Felipe (22-12-2026): el campo de puntos y el halo detrás del encabezado y del panel se quedan*
- [x] **Medición:** PageSpeed Insights de `/es/educacion/` y `/en/education/` en producción después del merge, con `scripts/psi.mjs`, contra la última medición de la página (E200-I06, 25-11-2026: móvil 97–99 y escritorio 100). — *hecho el 22-12-2026 en producción (`c1b540a`): rendimiento 100 en móvil y escritorio en las dos páginas, en dos rondas; LCP 1,05 s en móvil y 0,28–0,30 s en escritorio; CLS 0; TBT 0 ms; peso 177–178 KB en móvil y 233–238 KB en escritorio. Sin regresión frente a producción en E200-I06 (25-11-2026: `/es/educacion/` 99 / 99 y `/en/education/` 97 / 99 en móvil; 100 en escritorio). La línea base del 16-11-2026 no incluye Educación. Accesibilidad: 100 en móvil y escritorio (una ronda), con el aviso `label-content-name-mismatch`, que no resta puntaje: relacionado con AT-111 (logotipo), pero no verificado, porque el detalle guardado no indica qué elemento lo provoca; no se abre hallazgo*
- [x] **Bloques para `DESIGN.md`** en la bitácora. — *en la bitácora: 4.5, 7.8, 11.2 y 11.4; aplicados por Felipe el 22-12-2026 (`f279fdb`), que ajustó también 4.4 y la viñeta de fondos de 7.8*

## Archivos previstos
- `src/components/education/CertificationsSection.astro` (marcado y CSS; o un componente nuevo en `src/components/education/`).
- `src/content/education/page.json` (textos).
- `src/data/certifications.ts` (entrada nueva y `position`).
- `src/assets/badges/claude_developer_professional.png` (ya está en el repositorio desde E210-I06; no se crea en esta iteración).
- `scripts/verify-seo.mjs` (controles).

## Criterios de aceptación (verificables)
- [x] Las tres filas van dentro de un solo panel con borde, sombra `card` y línea superior `gold` → `vibrant`, debajo del encabezado de la sección, en `/es/` y `/en/`, claro y oscuro, a 360, 768, 1.366 y 1.920 px.
- [x] Cada fila conserva su fondo: relieve en IA, puntos y halo en Cloud, cordillera en Desarrollo y datos.
- [x] El título de cada fila es un h3 de 1,625 rem, visiblemente menor que el h2 «Certificaciones Profesionales»; el número de orden es decorativo y el conteo sale de los datos.
- [x] Sin zigzag: el título de las tres filas va a la izquierda; bajo 1.024 px, título arriba y grilla abajo.
- [x] La sección muestra 12 credenciales; Claude Certified Developer – Professional va primera en IA, con su insignia, «Anthropic · Emitida dic 2026» (`en-US`: «Issued Dec 2026») y su enlace de verificación de Credly.
- [x] La cifra de certificaciones del sitio sigue en «+10» y el JSON-LD de Inicio y Educación lista las 12.
- [x] `text-soft` mantiene 4,5:1 o más donde lo cruza una curva (peor caso medido y anotado en la bitácora).
- [x] `ThemeStripe` y las páginas que lo usan quedan idénticas a `main`.
- [x] Sin JavaScript se ven los 12 detalles y no aparecen los botones; con JavaScript, el diálogo funciona como hoy.
- [x] PageSpeed de Educación en producción sin regresión, con CLS 0. — *22-12-2026: 100 en móvil y escritorio, CLS 0 en las 8 mediciones de rendimiento*
- [x] `pnpm build`, `pnpm check`, `pnpm lint`, `pnpm format:check`, `pnpm verify`, `pnpm check:i18n`, `pnpm verify:seo` y `pnpm check:redirects` sin errores.
- [x] Cumple la Definition of Done global. — *LCP, CLS y TBT medidos en producción el 22-12-2026*

## Verificación
- Comandos de arriba.
- Navegador de ADR-109 en local (`pnpm build && pnpm preview`): matriz del protocolo, emulación sin JavaScript y de movimiento reducido, y medición de contraste sobre las curvas.
- Capturas del antes y el después en ambos temas (no se versionan).

## Bloques propuestos para `DESIGN.md` (los aplica Felipe, ADR-033)
- **7.8, «Franja temática (Educación…)»:** agregar al final: «En Educación, las tres franjas de certificaciones van como filas de un **marco único** (ADR-135): un panel con el lenguaje de tarjeta (7.6: `surface`, borde `border`, sombra `card` y línea superior `gold` → `vibrant` inserta 34 px), sin elevación al pasar el cursor, con las filas separadas por un divisor `border`. Cada fila conserva su tono y su textura, sin zigzag: título a la izquierda (número de orden decorativo, h3 de 1,625 rem y conteo de credenciales en `text-soft`) y grilla de insignias a la derecha desde 1.024 px. `ThemeStripe` no cambia para las demás páginas.»
- **11.4, Certificaciones:** reemplazar «debajo van tres franjas temáticas (7.8), cada una con el rótulo «Certificaciones», en este orden» por «debajo va un marco único (7.8, ADR-135) con tres filas, en este orden»; en el punto 1, «**Inteligencia artificial** (6): Claude Certified Developer – Professional, Claude Certified Developer – Foundations, Oracle AI Associate, Oracle AI Professional, AWS AI Practitioner y Agentic AI Certified Foundations Associate»; en el punto 2, quitar «Es la franja espejo (7.8)»; «la única lista de credenciales (12)»; «Fondos alternos `band` / `bg` y zigzag» pasa a «Fondos alternos `band` / `bg`, sin zigzag»; «los 11 detalles» pasa a «los 12 detalles».

## Riesgos y notas
- **Contraste sobre las curvas:** el riesgo principal (ver «Máscaras de las curvas»). Si no hay forma de mantener 4,5:1 con la composición actual, se decide con Felipe en la revisión.
- **Panel más pesado:** el marco suma sombra y borde a una sección larga. Si en la revisión se ve recargado, se puede bajar la sombra a la de reposo sin ADR nuevo.
- **Fondo de puntos de la sección:** en la vista previa, el encabezado y el panel van sobre el campo de puntos. Si se ve repetido con la cabecera de Educación, se deja liso.
- **Textos `en-US`:** los de la credencial nueva y el conteo los valida Felipe (ADR-017).
- **Numeración:** ADR-134 ya está registrado en `decisiones.md` (E210-I06, aceptado el 22-12-2026); esta iteración toma **ADR-135** y la tabla tentativa de E220 se corre desde **ADR-136**. Esta iteración no reserva hallazgo; si necesita uno, toma el siguiente libre al ejecutarse (al 22-12-2026, AT-179: E210-I06 usó AT-178) y E220 se corre al siguiente.

## Cierre (22-12-2026)
Lo que no estaba previsto en la ficha y aprobó Felipe:
- **Esquema:** `src/content.config.ts` cambia `stripeKicker` por `count` (`one` y `other`, es/en).
- **Relleno inferior:** la sección termina con 80 px (96 px desde 768 px); antes terminaba pegada a la última franja.
- **Título alineado arriba** en la columna de `4fr`.
- **Máscaras** en `CertificationsSection.astro`, sin tocar `ContourLines` (AT-165): el relieve queda en una elipse de 110 × 300 px desde 768 px y no se abre desde 1.792 px; la cordillera baja de 820 × 300 a 820 × 200 px desde 1.024 px. Bajo esas medidas no cambian.
- **Bloques de `DESIGN.md`:** se suman 4.5 y 11.2 a los de 7.8 y 11.4.

Decisiones de Felipe tras la revisión (22-12-2026): el campo de puntos y el halo se quedan; los textos de la credencial y del conteo quedan aprobados en es-CL y en-US (ADR-017); `DESIGN.md` está al día (`f279fdb`).

## Cierre obligatorio
- [x] Actualizar estado en este archivo, en `epica.md`, en `_planificacion/README.md` y en `00_producto/registro-log.md` (incluida la línea de E220: ahora se corre desde ADR-136)
- [x] Registrar hallazgos nuevos en `auditoria-tecnica.md` y decisiones nuevas en `decisiones.md`
- [x] Escribir la bitácora en `99_bitacora/`
- [x] Sugerir mensaje de commit (máx. 200 caracteres)
