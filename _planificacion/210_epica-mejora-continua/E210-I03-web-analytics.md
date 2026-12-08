# E210-I03 · Cloudflare Web Analytics: CSP, política de privacidad y cierre de AT-168
- **Estado:** [ ] Pendiente (redactada el 08-12-2026 en la rama `e210-i03-registro`; solo documentos)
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

## Decisiones pendientes de Felipe (una sola ronda, antes de la tarea 2)
| # | Pregunta | Opciones | Recomendación del agente |
|---|---|---|---|
| D1 | ¿Inyección automática o snippet manual? | (a) automática en el borde (la actual); (b) snippet manual en `BaseLayout` | **(a) automática.** Ya está activa, Cloudflare agrega `integrity` (SRI) y envía a `/cdn-cgi/rum` del propio dominio (`connect-src 'self'`, que ya existe). La manual no admite SRI según la documentación, exige `connect-src cloudflareinsights.com`, toca código y suma un script al repo. |
| D2 | ¿Incluir o excluir a los visitantes de la UE? | (a) «Enable» para todos; (b) «Enable, excluding visitor data in the EU» | **(b) excluir la UE.** Reduce la exposición al RGPD sin costo para un sitio con público mayoritariamente chileno. Según la documentación, el snippet no se inyecta a esos visitantes (cómo los identifica: no documentado). Si Felipe prefiere (a), la política lo dice igual. |
| D3 | ¿La política necesita aviso o consentimiento? | (a) solo informar en la política; (b) banner de consentimiento | **(a) informar,** sin banner: no hay cookies ni almacenamiento local propios del beacon (dicho por Cloudflare; **no verificado** en la documentación leída, se comprueba en la tarea 7). No es asesoría legal; queda anotado para BL-08 (validación del especialista). |
| D4 | ¿Páginas a excluir? | (a) ninguna; (b) excluir Agradecimiento (`noindex`) con una regla del panel; (c) excluir también la 404 | **(a) ninguna.** Agradecimiento es `noindex` pero sus visitas son señal útil (envíos del formulario) y no lleva datos personales en la URL. Excluir rutas pide reglas en el panel cuya sintaxis de comodines no está documentada. |
| D5 | ¿Versión y fecha de la política? | `PRIVACY_POLICY_VERSION` = fecha de publicación (`AAAA-MM-DD`, ADR-083) | **La fecha del merge** a `main` (se fija al implementar; propuesta: el día de la implementación, por ejemplo `2026-12-09`). Hoy es `2026-11-26` (`src/data/privacy-policy.ts:7`). |

## Contexto y evidencia (reverificada por el agente el 08-12-2026)
- **Inyección en el borde (verificado con `curl` y cabeceras de navegador):** el HTML de producción trae `<script type="module" src="https://static.cloudflareinsights.com/beacon.min.js/vce7018…" integrity="sha512-…" data-cf-beacon='…'>` en `/es/`, `/en/`, `/es/agradecimiento/`, `/es/recursos/articulos/especs/`, `/es/desarrollador/` y `/es/foro/`. Con un `curl` sin cabeceras de navegador **no** aparece (Cloudflare decide la inyección según la petición). El script no está en el repo (AT-168, actualización de E210-I02).
- **CSP actual:** `public/_headers:5`. `script-src` no incluye `https://static.cloudflareinsights.com`; `connect-src` ya es `'self' https://challenges.cloudflare.com`. La cabecera servida en producción coincide con el archivo (verificado con `curl -I` en `/es/`; sin `Set-Cookie`).
- **Documentación de Cloudflare (leída el 08-12-2026):**
  - FAQ, «What do I need to add to my CSP?» (`https://developers.cloudflare.com/web-analytics/faq/`): `script-src … https://static.cloudflareinsights.com/beacon.min.js`; con inyección automática, `connect-src` debe incluir `'self'`; con snippet manual, `cloudflareinsights.com`.
  - Get started (`https://developers.cloudflare.com/web-analytics/get-started/`): opción «Enable, excluding visitor data in the EU» («The JS Snippet will not be injected for visitors from the EU»); la automática necesita proxy y no funciona con `Cache-Control: no-transform`.
  - Rules (`https://developers.cloudflare.com/web-analytics/configuration-options/rules/`): reglas por hostname y ruta; sin sintaxis de comodines documentada.
  - **No verificado:** que no use cookies ni `localStorage` (no aparece en las tres páginas leídas).
- **Ruta real del beacon:** el `src` inyectado es `…/beacon.min.js/vce…` (con un segmento de versión). Un *source* de CSP que termina en archivo (`…/beacon.min.js`) **no** cubre `…/beacon.min.js/vce…` según CSP3 (coincidencia exacta de ruta). Por eso se propone permitir el host `https://static.cloudflareinsights.com` completo o la ruta con barra final `https://static.cloudflareinsights.com/beacon.min.js/` (cubre lo que cuelga de ella). Se comprueba en la tarea 6.
- **`/cdn-cgi/rum`:** un `GET` y un `POST` vacío con `curl` dan 404 hoy (08-12-2026). Es esperable sin un beacon válido; que responda 204 a una petición real del beacon **no está verificado** y se comprueba en la tarea 7 desde el navegador.
- **PageSpeed:** los 9 informes del 08-12-2026 (Inicio, Desarrollador y Foro de E210-I01, y el artículo de E210-I02) dan Recomendaciones 92 por «errores del navegador en la consola» (AT-168). `/es/` móvil: rendimiento 99, LCP 1,7 s.
- **`scripts/psi.mjs`:** solo acepta `--category accessibility` o `performance` (`scripts/psi.mjs:50-51`); **no mide Recomendaciones** (`best-practices`). El cambio mínimo es sumar `'best-practices'` a esa lista (la lectura del puntaje en la línea 55 ya es genérica). Va como pregunta P1 abajo; no se hace sin autorización.
- **`verify:seo`:** el control de CSP (`scripts/verify-seo.mjs:3570-3626`) solo compara los hashes `sha256` de `script-src` con los scripts en línea del `dist/` y prohíbe `'unsafe-inline'`/`'unsafe-eval'`. Agregar un host **no** cambia la lista de hashes ni hace fallar el control (el beacon es externo, con `src`). Además, `PRIVACY_TERMS` (`:2987`) exige que la página nombre `cloudflare`, ya presente.
- **Política vigente:** `src/content/privacy/page.json:44-45` dice «no usa herramientas de analítica ni de publicidad» / «does not use analytics or advertising tools». Con Web Analytics activo eso es falso: hay que cambiarlo en el mismo merge.

## Pregunta adicional para Felipe
- **P1 · `psi.mjs` y Recomendaciones:** ¿autorizas sumar `best-practices` a las categorías de `scripts/psi.mjs` (una línea, sin dependencias)? **Recomendación: sí**, para medir el criterio de aceptación de Recomendaciones con el mismo script; si no, Felipe lo mide a mano en pagespeed.web.dev.

## Alcance
- Bloque exacto de `public/_headers` para que lo pegue Felipe (ADR-033).
- Nueva versión de la política: `src/content/privacy/page.json` (secciones «datos» y «cambios», y una sección nueva o un párrafo en «datos») y `src/data/privacy-policy.ts`.
- ADR-131, cierre de AT-168 y documentos de `_planificacion/`.
- Activación o ajuste del panel de Cloudflare (D2, D4): lo ejecuta Felipe.

## Fuera de alcance
- Snippet manual en el código (salvo que D1 = b, que reabre el tamaño).
- Banner de consentimiento (salvo D3 = b, que pide otra iteración).
- Validación legal (BL-08), Search Console (AT-131) y cualquier otra cabecera de `_headers`.
- Editar `DESIGN.md` o `AGENTS.md`: si cambia `DESIGN.md` 11.14, el bloque va en la bitácora.

## Tareas
1. Revisión (AGENTS.md 1 y 5) y estado `[~]`; rama corta `e210-i03-web-analytics` desde `main`, con autorización de Felipe.
2. Registrar las respuestas de D1–D5 y P1 en este archivo.
3. Redactar ADR-131 en `decisiones.md` (texto abajo, ajustado a D1–D5).
4. Política: en `page.json`, sección «datos», reemplazar la frase de 44-45 por una que declare Cloudflare Web Analytics; agregar la sección **«Estadísticas de visitas (Cloudflare Web Analytics)»** (`id: "analitica"`, en-US «Visit statistics (Cloudflare Web Analytics)») después de «datos» o de «turnstile», con: qué mide (páginas vistas, referente, país, tipo de dispositivo y navegador, métricas de rendimiento), que no usa cookies ni almacenamiento local (si la tarea 7 lo confirma), exclusión de la UE (si D2 = b) y enlace a la política de Cloudflare; en «cambios», anotar la versión nueva. Subir `PRIVACY_POLICY_VERSION` (D5). Texto `en-US` redactado por el agente; lo valida Felipe (ADR-017).
5. Entregar a Felipe el bloque exacto de `public/_headers`: en `script-src`, agregar `https://static.cloudflareinsights.com` después de `https://giscus.app` (o la ruta con barra final, según tarea 6). `connect-src` no cambia (D1 = a).
6. Local: `pnpm build`, `pnpm verify:seo` con `HEADERS_FILE` apuntando al bloque propuesto; comprobar el **caso roto** (quitar un hash del bloque de prueba ⇒ `verify:seo` falla y lista los hashes esperados; restaurarlo ⇒ pasa). Confirmar que la lista de hashes no cambió (10 hashes, los mismos de `public/_headers:5`).
7. Tras el merge (lo hace Felipe), verificación en producción, **solo lectura**, con el navegador de ADR-109 (ver Verificación).
8. PageSpeed (ver Verificación).
9. Documentación, bitácora y entrega (Cierre obligatorio).

## Archivos previstos
- `public/_headers` (lo pega Felipe), `src/content/privacy/page.json`, `src/data/privacy-policy.ts`, `scripts/psi.mjs` (solo si P1 = sí).
- `_planificacion/00_producto/decisiones.md`, `auditoria-tecnica.md`, `registro-log.md`, `_planificacion/README.md`, `210_epica-mejora-continua/epica.md`, este archivo y `99_bitacora/AAAA-MM-DD_E210-I03.md`.
- **Efecto en `DESIGN.md` 11.14** (bloque para Felipe en la bitácora): «Las 8 secciones» pasa a 9 y la lista suma «estadísticas de visitas (Cloudflare Web Analytics)»; los enlaces a terceros siguen siendo Cloudflare, Calendly y GitHub.

## Criterios de aceptación (verificables)
- [ ] ADR-131 registrado con las respuestas de D1–D5; sustituye en parte a ADR-101 (punto 3) y ADR-092 (orígenes de `script-src`).
- [ ] `public/_headers` permite el beacon en `script-src`; `connect-src` incluye `'self'`; ningún otro cambio en el archivo (`git diff` de una línea).
- [ ] `pnpm verify:seo` pasa con el `_headers` nuevo y la misma lista de 10 hashes; el caso roto falla como se espera.
- [ ] La política declara Web Analytics en `es-CL` y `en-US`, con paridad de secciones (9 y 9) y sin la frase «no usa herramientas de analítica»; `PRIVACY_POLICY_VERSION` subió; `pnpm check:i18n`, `check`, `lint` y `format:check` pasan.
- [ ] Política y CSP en **el mismo merge** (un solo commit de Felipe o una sola rama).
- [ ] Producción: en `/es/` y `/en/` de Inicio, Desarrollador, Foro, artículo de especs y Agradecimiento, la consola no muestra errores y la CSP no bloquea el beacon.
- [ ] Producción: la petición del beacon a `/cdn-cgi/rum` responde 2xx.
- [ ] Producción: sin cookies ni claves de `localStorage` nuevas (solo `theme`, `perfil-hero`, `rutas-progreso`, ADR-023).
- [ ] PageSpeed: Recomendaciones sube de 92 (esperado 100) y `/es/` móvil sin regresión frente a 99 y LCP 1,7 s.
- [ ] AT-168 cerrado con una entrada nueva (texto abajo).

## Verificación
- **Local:** `pnpm build`, `pnpm verify`, `pnpm verify:seo` (también con `HEADERS_FILE`), `pnpm check:i18n`, `pnpm check`, `pnpm lint`, `pnpm format:check`; revisión visual de Privacidad en la matriz de la épica (360, 768, 1.366 y 1.920 px × claro y oscuro × es y en).
- **Producción (solo lectura, ADR-109):** en las 10 URL (5 páginas × 2 idiomas): `browser_console_messages` sin errores; `browser_network_requests` muestra `beacon.min.js` cargado (200) y un envío a `/cdn-cgi/rum` (2xx); cookies y `localStorage` leídos con `browser_evaluate` (pide confirmación; solo lectura). El **panel Issues** de DevTools no está al alcance de Playwright: lo revisa Felipe en Chrome o se infiere del informe de PageSpeed.
- **PageSpeed:** con `PSI_API_KEY` desde el entorno de la máquina de Felipe (nunca se imprime, copia, registra ni escribe la clave ni su largo): `node scripts/psi.mjs --category performance --only /es/,/es/desarrollador/,/es/foro/,/es/recursos/articulos/especs/` y, si P1 = sí, `--category best-practices` en las mismas rutas. Se compara con los informes del 08-12-2026 (Recomendaciones 92; `/es/` móvil 99 y LCP 1,7 s). Si P1 = no, Recomendaciones lo mide Felipe en pagespeed.web.dev.

## ADR a registrar (texto para `decisiones.md`)
```markdown
## ADR-131 · Cloudflare Web Analytics con inyección automática, CSP y política de privacidad nueva (sustituye en parte a ADR-101 y ADR-092)
- **Contexto:** E210-I03 y AT-168. Cloudflare inyecta en el borde el beacon de Web Analytics (`static.cloudflareinsights.com/beacon.min.js`) en todas las páginas, y la CSP de `public/_headers` lo bloquea: es el único error de consola y la causa del 92 en Recomendaciones de PageSpeed Insights. ADR-101 (punto 3) dejó Web Analytics para una iteración propia con ADR, CSP y nueva versión de la política. La documentación de Cloudflare (FAQ, leída el 08-12-2026) pide el script en `script-src` y `'self'` en `connect-src` para la inyección automática.
- **Decisión (de Felipe, 08-12-2026):** se activa Cloudflare Web Analytics porque le interesan sus estadísticas (Search Console no mide el tráfico del sitio). Inyección: <D1>. Visitantes de la UE: <D2>. Aviso: <D3>. Páginas excluidas: <D4>. Política: versión <D5>.
- **Decisión (del agente, dentro del alcance):** `script-src` suma `https://static.cloudflareinsights.com` (el `src` inyectado lleva un segmento después de `beacon.min.js`, que un *source* terminado en archivo no cubre); `connect-src` no cambia (ya tiene `'self'` y los datos van a `/cdn-cgi/rum` del propio dominio). La política suma la sección «Estadísticas de visitas (Cloudflare Web Analytics)» y deja de decir que el sitio no usa analítica; política y CSP van en el mismo merge. Sin dependencias nuevas.
- **Consecuencias:** cierra AT-168. Sustituye en parte a ADR-101 (punto 3: Web Analytics deja de estar sin activar) y a ADR-092 (lista de orígenes de `script-src`). `verify:seo` no cambia: la lista de hashes es la misma. **Reversa:** quitar el origen de `script-src` (Felipe, `_headers`) y desactivar la inyección en el panel de Cloudflare (Web Analytics → Manage site → Disable); con el origen fuera de la CSP pero la inyección activa vuelve el error de AT-168, así que la reversa completa son ambas cosas, más una versión nueva de la política que quite la sección.
- **Origen:** decisión de Felipe el 08-12-2026 (E210-I03). **Estado:** Propuesta (pasa a Aceptada con las respuestas de D1–D5).
```

## Hallazgo a registrar (texto para `auditoria-tecnica.md`)
```markdown
### AT-168 · Cierre (E210-I03, AAAA-MM-DD)
- **Estado:** Resuelto en E210-I03 (ADR-131): la CSP permite el beacon de Cloudflare Web Analytics y la política de privacidad lo declara (versión <D5>).
- **Evidencia corregida (08-12-2026, agente, `curl` con cabeceras de navegador):** el beacon se inyecta en todas las páginas revisadas (`/es/`, `/en/`, `/es/agradecimiento/`, `/es/recursos/articulos/especs/`, `/es/desarrollador/`, `/es/foro/`), no solo en Agradecimiento; la causa ya no es «probable»: es la inyección automática de Web Analytics en el borde, bloqueada por `script-src` (`public/_headers:5`).
- **Evidencia del cierre:** consola sin errores en las 10 URL de producción; beacon cargado y `/cdn-cgi/rum` con 2xx; sin cookies ni `localStorage` nuevos; Recomendaciones <antes 92 → después>.
```
Un AT nuevo solo corresponde si la verificación encuentra algo fuera del alcance (por ejemplo, que el beacon sí use almacenamiento local, o que `/cdn-cgi/rum` falle). AT-175 queda reservado para ese caso; si no se usa, sigue libre.

## Riesgos y notas
- **Política desfasada:** si la CSP se mergea sin la política, el sitio analiza visitas mientras dice que no lo hace. Por eso van juntas.
- **Ruta del beacon:** si Cloudflare cambia el host del beacon, la CSP vuelve a bloquear (reaparece AT-168). Se nota en la consola y en PageSpeed.
- **Inyección y caché:** la automática no funciona con `Cache-Control: no-transform`; hoy `_headers` no lo usa.
- **Legal:** la política es informativa y no es asesoría legal (BL-08, ADR-099).
- **Clave de PSI:** se lee solo del entorno; nunca aparece en archivos, mensajes ni bitácora.

## Cierre obligatorio
Estado `[x]` (o `[!]` con motivo) en este archivo, `epica.md`, `README.md` y `registro-log.md`; AT-168 cerrado con entrada nueva; ADR-131 aceptado; bitácora con la plantilla, con el bloque de `public/_headers` y el de `DESIGN.md` 11.14 para Felipe; `git diff --stat` antes y después; lista completa de archivos y mensaje de commit de 200 caracteres o menos. Luego se espera a Felipe.
