# E210-I03 · Cloudflare Web Analytics: CSP, política de privacidad y cierre de AT-168
- **Estado:** [x] Terminada (08-12-2026; tramo A en la rama `e210-i03-web-analytics` y tramo B verificado en producción tras el despliegue)
- **Épica:** E210 · Mejora continua · **Tipo:** Mejora · **Prioridad:** P1 · **Tamaño:** S
- **Depende de:** E210-I02 (terminada y mergeada, `0ac54cb`) y las decisiones de Felipe de este archivo · **Hallazgos que cierra:** AT-168 · **ADR relacionados:** ADR-033, ADR-035, ADR-083, ADR-087, ADR-092, ADR-099, ADR-101, ADR-126; registra ADR-131 (reservado) · **Backlog:** BL-08 (validación legal, sigue abierto)

> Estados posibles: [ ] Pendiente · [~] En curso · [x] Terminada · [!] Bloqueada

## Objetivo
1. Dejar funcionando Cloudflare Web Analytics en `felipecuevas.dev`: la CSP de `public/_headers` permite el beacon que Cloudflare ya inyecta en el borde.
2. Publicar, **en el mismo merge**, una versión nueva de la política de privacidad (`es-CL` y `en-US`, con paridad) que declare la analítica.
3. Cerrar AT-168 (error de consola en todas las páginas y causa del 92 en Recomendaciones de PageSpeed Insights).

## Decisión de Felipe (08-12-2026, dicha en el chat)
- Autoriza Cloudflare Web Analytics porque le interesan sus estadísticas. Search Console no lo reemplaza: mide búsquedas de Google, no el tráfico del sitio.
- Esto activa lo que ADR-101 (punto 3) dejó escrito: iteración propia con ADR, CSP en `_headers` y nueva versión de la política (ADR-092, ADR-035, ADR-087).

## Decisiones de Felipe (08-12-2026, dichas en el chat)
| # | Tema | Decisión |
|---|---|---|
| D1 | Inyección | **Automática** en el borde (la actual). En `script-src` va el host completo `https://static.cloudflareinsights.com` (el `src` real lleva un tramo después de `beacon.min.js`). `connect-src` no cambia. |
| D2 | Visitantes de la UE | **Excluidos** con «Enable, excluding visitor data in the EU» en el panel. Lo hace Felipe, idealmente antes del merge. |
| D3 | Aviso | **Solo informar en la política**, sin banner ni consentimiento. No es asesoría legal; la validación del especialista sigue en BL-08. |
| D4 | Páginas excluidas | **Ninguna** (Agradecimiento incluida). |
| D5 | Versión de la política | `PRIVACY_POLICY_VERSION` y «Vigente desde» con la **fecha real del despliegue** en producción, no la del commit. |
| P1 | `scripts/psi.mjs` | **Sí:** sumar `best-practices` a las categorías, como tarea de esta iteración. |

## Contexto y evidencia (reverificada por el agente el 08-12-2026)
- **Inyección en el borde (verificado con `curl` y cabeceras de navegador):** el HTML de producción trae `<script type="module" src="https://static.cloudflareinsights.com/beacon.min.js/vce7018…" integrity="sha512-…" data-cf-beacon='…'>` en `/es/`, `/en/`, `/es/agradecimiento/`, `/es/recursos/articulos/especs/`, `/es/desarrollador/` y `/es/foro/`. Con un `curl` sin cabeceras de navegador **no** aparece (Cloudflare decide la inyección según la petición). El script no está en el repo (AT-168, actualización de E210-I02).
- **CSP actual:** `public/_headers:5`. `script-src` no incluye `https://static.cloudflareinsights.com`; `connect-src` ya es `'self' https://challenges.cloudflare.com`. La cabecera servida en producción coincide con el archivo (verificado con `curl -I` en `/es/`; sin `Set-Cookie`).
- **Documentación de Cloudflare (leída el 08-12-2026):**
  - FAQ, «What do I need to add to my CSP?» (`https://developers.cloudflare.com/web-analytics/faq/`): `script-src … https://static.cloudflareinsights.com/beacon.min.js`; con inyección automática, `connect-src` debe incluir `'self'`; con snippet manual, `cloudflareinsights.com`.
  - Get started (`https://developers.cloudflare.com/web-analytics/get-started/`): opción «Enable, excluding visitor data in the EU» («The JS Snippet will not be injected for visitors from the EU»); la automática necesita proxy y no funciona con `Cache-Control: no-transform`.
  - Rules (`https://developers.cloudflare.com/web-analytics/configuration-options/rules/`): reglas por hostname y ruta; sin sintaxis de comodines documentada.
  - Cookies y almacenamiento: `https://www.cloudflare.com/web-analytics/` (página comercial oficial) dice «does not use any client-side state, such as cookies or localStorage, to collect usage metrics» y que no hace *fingerprinting* por IP ni User-Agent. La documentación para desarrolladores no lo dice. Es una **afirmación de Cloudflare, no comprobada por el agente**: la política la presenta como «según Cloudflare» y la tarea 9 la contrasta en producción.
  - Datos que recoge: `https://developers.cloudflare.com/web-analytics/about/` («does not collect or use your visitors' personal data») y `…/data-metrics/dimensions/` (país, host, ruta, referente, tipo de dispositivo, navegador, sistema operativo, tipo de navegación) más métricas de tiempo de carga y Core Web Vitals (`…/data-origin-and-collection/`). Según la FAQ, no registra las *query strings*. Cómo trata la IP: **no documentado** en esas páginas.
- **Ajuste de la UE en el panel:** **no verificado** (el agente no tiene acceso al panel). Lo confirma Felipe con una captura o por escrito.
- **Ley 21.719:** su estado y el proyecto para aplazar su vigencia están **no verificados** en fuente oficial (ADR-103 ya dejó de exigir esa reconfirmación). No bloquea la iteración.
- **Ruta real del beacon:** el `src` inyectado es `…/beacon.min.js/vce…` (con un segmento de versión). Un *source* de CSP que termina en archivo (`…/beacon.min.js`) **no** cubre `…/beacon.min.js/vce…` según CSP3 (coincidencia exacta de ruta). Por eso se propone permitir el host `https://static.cloudflareinsights.com` completo o la ruta con barra final `https://static.cloudflareinsights.com/beacon.min.js/` (cubre lo que cuelga de ella). Se comprueba en la tarea 6.
- **`/cdn-cgi/rum`:** un `GET` y un `POST` vacío con `curl` dan 404 hoy (08-12-2026). Es esperable sin un beacon válido; que responda 204 a una petición real del beacon **no está verificado** y se comprueba en la tarea 7 desde el navegador.
- **PageSpeed:** los 9 informes del 08-12-2026 (Inicio, Desarrollador y Foro de E210-I01, y el artículo de E210-I02) dan Recomendaciones 92 por «errores del navegador en la consola» (AT-168). `/es/` móvil: rendimiento 99, LCP 1,7 s.
- **`scripts/psi.mjs`:** solo acepta `--category accessibility` o `performance` (`scripts/psi.mjs:50-51`); **no mide Recomendaciones** (`best-practices`). El cambio mínimo es sumar `'best-practices'` a esa lista (la lectura del puntaje en la línea 55 ya es genérica). Felipe lo autorizó (P1): es la tarea 5.
- **`verify:seo`:** el control de CSP (`scripts/verify-seo.mjs:3570-3626`) solo compara los hashes `sha256` de `script-src` con los scripts en línea del `dist/` y prohíbe `'unsafe-inline'`/`'unsafe-eval'`. Agregar un host **no** cambia la lista de hashes ni hace fallar el control (el beacon es externo, con `src`). Además, `PRIVACY_TERMS` (`:2987`) exige que la página nombre `cloudflare`, ya presente.
- **Política vigente:** `src/content/privacy/page.json:44-45` dice «no usa herramientas de analítica ni de publicidad» / «does not use analytics or advertising tools». Con Web Analytics activo eso es falso: hay que cambiarlo en el mismo merge.

## Alcance
- Bloque exacto de `public/_headers` para que lo pegue Felipe (ADR-033).
- Nueva versión de la política: `src/content/privacy/page.json` (secciones «datos» y «cambios», y una sección nueva «analitica») y `src/data/privacy-policy.ts`.
- ADR-131, cierre de AT-168 y documentos de `_planificacion/`.
- `scripts/psi.mjs`: sumar `best-practices` (P1).
- Ajuste del panel de Cloudflare (D2): lo ejecuta Felipe, antes del merge.

## Fuera de alcance
- Snippet manual en el código y banner de consentimiento (D1 y D3).
- Validación legal (BL-08), Search Console (AT-131) y cualquier otra cabecera de `_headers`.
- Editar `DESIGN.md` o `AGENTS.md`: si cambia `DESIGN.md` 11.14, el bloque va en la bitácora.

## Tareas
1. Revisión (AGENTS.md 1 y 5) y estado `[~]`; rama corta `e210-i03-web-analytics` desde `main`, con autorización de Felipe.
2. Registrar ADR-131 en `decisiones.md` (texto abajo).
3. **Política** (`src/content/privacy/page.json`, `es-CL` y `en-US` con paridad; el agente redacta `en-US` y Felipe lo valida, ADR-017):
   - sección «datos» (líneas 44-45): quitar «no usa herramientas de analítica» / «does not use analytics tools». Propuesta: «El sitio no instala cookies propias y no usa herramientas de publicidad. Usa Cloudflare Web Analytics para contar visitas (ver «Estadísticas de visitas»). Se sirve desde Cloudflare, …» / «The site does not set its own cookies and does not use advertising tools. It uses Cloudflare Web Analytics to count visits (see “Visit statistics”). It is served from Cloudflare, …».
   - sección nueva `id: "analitica"`, «Estadísticas de visitas (Cloudflare Web Analytics)» / «Visit statistics (Cloudflare Web Analytics)», después de «datos», que diga: **destinatario** (Cloudflare, que provee el servicio); **finalidad** (saber cuántas visitas reciben las páginas, de dónde llegan y cuánto tardan en cargar, para mejorar el sitio); **categorías de datos** (página visitada, sitio de origen, país, tipo de dispositivo, navegador y sistema operativo, y métricas de rendimiento de carga); **UE** (no se carga para visitantes de la Unión Europea); **almacenamiento**: «Según Cloudflare, no usa cookies ni almacenamiento local en tu navegador» / «According to Cloudflare, it does not use cookies or local storage in your browser»; y el enlace a la política de privacidad de Cloudflare.
   - sección «cambios»: anotar la versión nueva y qué cambió.
   - `src/data/privacy-policy.ts`: `PRIVACY_POLICY_VERSION` con la **fecha real del despliegue** (D5). Si el despliegue no cae el mismo día de la rama, Felipe confirma la fecha y se ajusta antes del merge.
4. Entregar a Felipe el bloque exacto de `public/_headers`: en `script-src`, agregar `https://static.cloudflareinsights.com` después de `https://giscus.app`. Nada más cambia.
5. `scripts/psi.mjs`: sumar `'best-practices'` a la lista de categorías válidas (`:51`) y al mensaje de error (`:52`); comprobar que la lectura del puntaje (`:55`) y de auditorías fallidas sirve sin cambios.
6. Local: `pnpm build`, `pnpm verify:seo` con `HEADERS_FILE` apuntando al bloque propuesto; **caso roto** (quitar un hash del bloque de prueba ⇒ falla y lista los hashes esperados; restaurarlo ⇒ pasa). La lista sigue con los mismos 10 hashes de `public/_headers:5`.
7. Revisión visual de Privacidad en la matriz de la épica.
8. **Orden de despliegue** (lo ejecuta Felipe): (1) ajuste de la UE en el panel; (2) un solo merge con política, `psi.mjs` y la línea de `_headers`; (3) verificación. Nunca la CSP sin la política.
9. Verificación en producción, solo lectura, y PageSpeed (ver Verificación).
10. Documentación, bitácora y entrega (Cierre obligatorio).

## Archivos previstos
- `public/_headers` (lo pega Felipe), `src/content/privacy/page.json`, `src/data/privacy-policy.ts`, `scripts/psi.mjs`.
- `_planificacion/00_producto/decisiones.md`, `auditoria-tecnica.md`, `registro-log.md`, `_planificacion/README.md`, `210_epica-mejora-continua/epica.md`, este archivo y `99_bitacora/AAAA-MM-DD_E210-I03.md`.
- **Efecto en `DESIGN.md` 11.14** (bloque para Felipe en la bitácora): «Las 8 secciones» pasa a 9 y la lista suma «estadísticas de visitas (Cloudflare Web Analytics)»; los enlaces a terceros siguen siendo Cloudflare, Calendly y GitHub.

## Criterios de aceptación (verificables)
- [ ] ADR-131 registrado y aceptado; sustituye en parte a ADR-101 (punto 3) y ADR-092 (orígenes de `script-src`).
- [ ] **Sin este texto no hay merge:** la política, en `es-CL` y `en-US` con paridad (9 y 9 secciones), ya no dice que el sitio no usa analítica, nombra a Cloudflare como destinatario e indica categorías de datos, finalidad y la exclusión de la UE; lo de cookies y almacenamiento local va como «según Cloudflare».
- [ ] `PRIVACY_POLICY_VERSION` y «Vigente desde» con la fecha real del despliegue.
- [ ] `public/_headers`: `script-src` suma `https://static.cloudflareinsights.com`; `connect-src` mantiene `'self'`; diff de una línea.
- [ ] `pnpm verify:seo` pasa con la misma lista de 10 hashes; el caso roto falla como se espera.
- [ ] `scripts/psi.mjs --category best-practices` funciona.
- [ ] `pnpm check:i18n`, `check`, `lint`, `format:check` y `verify` pasan.
- [ ] Política y CSP en el mismo merge; el ajuste de la UE del panel, antes (confirmado por Felipe).
- [ ] Producción: consola sin errores en Inicio, Desarrollador, Foro, artículo de especs y Agradecimiento, en `es` y `en`. **Panel Issues: no verificado** (Playwright no lo alcanza).
- [ ] Producción: el beacon se carga y su envío a `/cdn-cgi/rum` responde 2xx.
- [ ] Producción: sin cookies ni claves de `localStorage` nuevas (solo `theme`, `perfil-hero` y `rutas-progreso`, ADR-023).
- [ ] PageSpeed con `psi.mjs` y `PSI_API_KEY` del entorno (sin imprimirla ni escribirla): la auditoría «errores del navegador en la consola» deja de fallar y `/es/` móvil no empeora frente a 99 y LCP 1,7 s. No se compromete un puntaje de Recomendaciones.
- [ ] AT-168 cerrado con una entrada nueva.

## Verificación
- **Local:** `pnpm build`, `pnpm verify`, `pnpm verify:seo` (también con `HEADERS_FILE`), `pnpm check:i18n`, `pnpm check`, `pnpm lint`, `pnpm format:check`; revisión visual de Privacidad en la matriz de la épica (360, 768, 1.366 y 1.920 px × claro y oscuro × es y en).
- **Producción (solo lectura, ADR-109):** en las 10 URL (5 páginas × 2 idiomas): `browser_console_messages` sin errores; `browser_network_requests` muestra `beacon.min.js` cargado (200) y un envío a `/cdn-cgi/rum` (2xx); cookies y `localStorage` leídos con `browser_evaluate` (pide confirmación; solo lectura). El **panel Issues** de DevTools no está al alcance de Playwright: lo revisa Felipe en Chrome o se infiere del informe de PageSpeed.
- **PageSpeed:** con `PSI_API_KEY` desde el entorno de la máquina de Felipe (nunca se imprime, copia, registra ni escribe la clave ni su largo): `node scripts/psi.mjs --category performance --only /es/,/es/desarrollador/,/es/foro/,/es/recursos/articulos/especs/` y `--category best-practices` en las mismas rutas. Se compara con los informes del 08-12-2026 (Recomendaciones 92 por el error de consola; `/es/` móvil 99 y LCP 1,7 s): se informa el puntaje que salga, sin meta.

## ADR a registrar (texto para `decisiones.md`)
```markdown
## ADR-131 · Cloudflare Web Analytics con inyección automática, CSP y política de privacidad nueva (sustituye en parte a ADR-101 y ADR-092)
- **Contexto:** E210-I03 y AT-168. Cloudflare inyecta en el borde el beacon de Web Analytics (`static.cloudflareinsights.com/beacon.min.js`) en todas las páginas, y la CSP de `public/_headers` lo bloquea: es el único error de consola y la causa del 92 en Recomendaciones de PageSpeed Insights. ADR-101 (punto 3) dejó Web Analytics para una iteración propia con ADR, CSP y nueva versión de la política. La documentación de Cloudflare (FAQ, leída el 08-12-2026) pide el script en `script-src` y `'self'` en `connect-src` para la inyección automática.
- **Decisión (de Felipe, 08-12-2026):** se activa Cloudflare Web Analytics porque le interesan sus estadísticas (Search Console no mide el tráfico del sitio). (1) inyección automática en el borde, con el host `https://static.cloudflareinsights.com` completo en `script-src`; (2) visitantes de la UE excluidos con el ajuste del panel, que hace Felipe antes del merge; (3) solo se informa en la política, sin banner ni consentimiento, sin asesoría legal y con la validación del especialista en BL-08; (4) sin páginas excluidas; (5) `PRIVACY_POLICY_VERSION` y «Vigente desde» con la fecha real del despliegue; (6) `scripts/psi.mjs` suma la categoría `best-practices`.
- **Decisión (del agente, dentro del alcance):** el host completo se justifica porque el `src` inyectado lleva un tramo después de `beacon.min.js`, que un *source* terminado en archivo no cubre; `connect-src` no cambia (ya tiene `'self'` y los datos van a `/cdn-cgi/rum` del propio dominio). La política suma la sección «Estadísticas de visitas (Cloudflare Web Analytics)» (destinatario, finalidad, categorías de datos, exclusión de la UE y, «según Cloudflare», sin cookies ni almacenamiento local) y deja de decir que el sitio no usa analítica. Orden: ajuste de la UE en el panel, luego un solo merge con política y CSP. Sin dependencias nuevas.
- **Consecuencias:** cierra AT-168. Sustituye en parte a ADR-101 (punto 3: Web Analytics deja de estar sin activar) y a ADR-092 (lista de orígenes de `script-src`). `verify:seo` no cambia: la lista de hashes es la misma. **Reversa:** quitar el host de `script-src` (Felipe, `_headers`) o desactivar la inyección en el panel de Cloudflare. Solo quitar el host deja de enviar datos pero vuelve el error de AT-168; desactivar la inyección lo evita. En ambos casos, una versión nueva de la política quita la sección.
- **Origen:** decisión de Felipe el 08-12-2026 (E210-I03). **Estado:** Aceptada (decisiones del 08-12-2026); se registra al implementar E210-I03.
```

## Hallazgo a registrar (texto para `auditoria-tecnica.md`)
```markdown
### AT-168 · Cierre (E210-I03, AAAA-MM-DD)
- **Estado:** Resuelto en E210-I03 (ADR-131): la CSP permite el beacon de Cloudflare Web Analytics y la política de privacidad lo declara (versión con la fecha real del despliegue).
- **Evidencia corregida (08-12-2026, agente, `curl` con cabeceras de navegador):** el beacon se inyecta en todas las páginas revisadas (`/es/`, `/en/`, `/es/agradecimiento/`, `/es/recursos/articulos/especs/`, `/es/desarrollador/`, `/es/foro/`), no solo en Agradecimiento; la causa ya no es «probable»: es la inyección automática de Web Analytics en el borde, bloqueada por `script-src` (`public/_headers:5`).
- **Evidencia del cierre:** consola sin errores en las 10 URL de producción; beacon cargado y `/cdn-cgi/rum` con 2xx; sin cookies ni `localStorage` nuevos; la auditoría de errores de consola de PageSpeed deja de fallar (Recomendaciones: 92 → <resultado>).
```
Un AT nuevo solo corresponde si la verificación encuentra algo fuera del alcance (por ejemplo, que el beacon sí use almacenamiento local, o que `/cdn-cgi/rum` falle). AT-175 queda reservado para ese caso; si no se usa, sigue libre.

## Riesgos y notas
- **Política desfasada:** si la CSP se mergea sin la política, el sitio analiza visitas mientras dice que no lo hace. Por eso van juntas.
- **Ruta del beacon:** si Cloudflare cambia el host del beacon, la CSP vuelve a bloquear (reaparece AT-168). Se nota en la consola y en PageSpeed.
- **Inyección y caché:** la automática no funciona con `Cache-Control: no-transform`; hoy `_headers` no lo usa.
- **Legal:** la política es informativa y no es asesoría legal (BL-08, ADR-099). El estado de la Ley 21.719 y su posible aplazamiento: no verificado.
- **Afirmación de terceros:** lo de cookies y almacenamiento lo dice Cloudflare; si la tarea 9 encuentra estado del lado del cliente, se registra AT-175 y la política se corrige antes de cerrar.
- **UE:** si Felipe no alcanza a hacer el ajuste antes del merge, la política diría algo que aún no ocurre; en ese caso se espera el ajuste para mergear.
- **Clave de PSI:** se lee solo del entorno; nunca aparece en archivos, mensajes ni bitácora.

## Cierre obligatorio
Estado `[x]` (o `[!]` con motivo) en este archivo, `epica.md`, `README.md` y `registro-log.md`; AT-168 cerrado con entrada nueva; ADR-131 aceptado; bitácora con la plantilla, con el bloque de `public/_headers` y el de `DESIGN.md` 11.14 para Felipe; `git diff --stat` antes y después; lista completa de archivos y mensaje de commit de 200 caracteres o menos. Luego se espera a Felipe.

## Decisiones de Felipe al implementar (08-12-2026)
- Fecha de despliegue y de la política: **2026-12-09**.
- `public/_headers`: **solo el bloque** en la bitácora; lo pega Felipe (ADR-033).
- Rama `e210-i03-web-analytics` creada **desde `e210-i03-registro`** (un solo merge a `main`).

## Resultado del tramo A (08-12-2026)
- Política (`page.json`): frase de «datos» corregida, sección `analitica` nueva (9 secciones por idioma) y nota de la versión en «cambios»; `PRIVACY_POLICY_VERSION = '2026-12-09'`.
- `scripts/psi.mjs`: categoría `best-practices` (y su rótulo «Recomendaciones»); la lectura de la clave no cambió.
- `scripts/verify-seo.mjs`: sección `analitica` en `PRIVACY_SECTIONS` y término `web analytics` en `PRIVACY_TERMS` (sin esto el control del índice fallaba con 9 secciones).
- Verificación: `format:check`, `build`, `check` (0 errores), `lint`, `check:i18n` (381, paridad correcta), `check:redirects` (331/331), `verify` y `verify:seo` (1373/1373; con el bloque de `_headers` también 1373/1373; caso roto con exit 1). Sitemap idéntico antes y después.
- Pendiente: tramo B y la revisión visual de Privacidad en la matriz de la épica.

## Resultado del tramo B (08-12-2026, producción)
- Despliegue comprobado con `curl`: CSP con `https://static.cloudflareinsights.com` y política `2026-12-09` (sección `analitica`) en `/es/privacidad/` y `/en/privacy/`.
- Consola sin errores ni avisos en las 10 URL; beacon 200 y `POST /cdn-cgi/rum` 204.
- Sin cookies ni `Set-Cookie`, y sin claves de `localStorage` ni `sessionStorage` tras la visita: coincide con lo que afirma Cloudflare.
- PageSpeed (`psi.mjs`): Recomendaciones 100 en móvil y escritorio en las 4 páginas, sin auditorías fallidas. Rendimiento: `/es/` 99 móvil (LCP 1,95 s) y 100 escritorio (0,40 s); Desarrollador y Foro 100/100 (LCP 1,05 s y 0,28 s); especs 100/100 (0,90 s y 0,24 s); CLS 0 o casi 0.
- No verificado: panel Issues de DevTools; que el script no se cargue para un visitante real de la UE (el navegador del agente no está en la UE); Ley 21.719. El ajuste del panel es un ajuste comprobado por Felipe con captura del panel (08-12-2026).

## Ajustes finales (08-12-2026)
- UE excluida en el panel: ajuste comprobado por Felipe con captura del panel (08-12-2026). No verificado: que el script no se cargue para un visitante real de la UE. `DESIGN.md` 11.14 aplicado por Felipe (9 secciones).
- Política con la fecha real del despliegue, `2026-12-08` (confirmada por Felipe); `verify:seo` acotado para no contar fechas iguales en contenido ajeno a la política.
- Revisión visual de Privacidad en es y en, a 360, 768 y 1.280 px, en claro y oscuro: sin desbordes, índice con 9 entradas (detalle en la bitácora).
