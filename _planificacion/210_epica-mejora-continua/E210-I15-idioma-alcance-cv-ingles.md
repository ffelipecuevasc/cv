# E210-I15 · Idioma y alcance: CV en inglés, español e inglés con la hora de Chile y Estados Unidos en los servicios
- **Estado:** [x] Terminada (29-12-2026; `main` en `a975919`; leída en producción y medida con PageSpeed; ver «Cierre en producción»)
- **Épica:** E210 · Mejora continua · **Tipo:** Mejora · **Prioridad:** P1 · **Tamaño:** S (un PDF nuevo, textos de 6 archivos de contenido, 6 componentes y controles de `verify:seo`)
- **Depende de:** E210-I14 · **Hallazgos que cierra:** — (resuelve en parte BL-04) · **ADR registrado:** ADR-161 · **ADR relacionados:** ADR-017, ADR-050, ADR-057, ADR-112, ADR-136, ADR-137, ADR-143, ADR-152
- **Redactada:** 29-12-2026, sobre `main` en `cffbd41` (cierre documental de E210-I14), a partir de la investigación de instructores de LatAm con público en EE. UU. (canal del sitio, 29-12-2026). Se redactó primero como E210-I13 sobre `e5b3a9c`; Felipe la renumeró a E210-I15 el mismo día, porque E210-I13 y E210-I14 las tomaron los ajustes del artículo de Pearson VUE (ADR-160). El código no cambió: el parche aplica limpio sobre `cffbd41`.

> Estados posibles: [ ] Pendiente · [~] En curso · [x] Terminada · [!] Bloqueada

## Objetivo
Que quien llega desde EE. UU. sepa, sin escribir, que Felipe trabaja en español o en inglés y en qué horario, y que pueda descargar su CV en inglés. Hoy la versión `/en/` no dice en qué idioma se entrega la formación, el CV que ofrece es el PDF en español («Download CV (PDF, Spanish)») y el JSON-LD de los servicios declara solo Chile y Latinoamérica como zona atendida.

## Decisiones de Felipe (29-12-2026)
- **Alternativa:** «Idioma y alcance» (la A de la comparativa de instructores), entre tres: idioma y alcance, programa insignia, y charlas y contenido.
- **Inglés:** todavía no ha dictado cursos en inglés, pero puede hacerlo (vivió en Athens, Ohio, y trabaja en inglés con norteamericanos de forma constante). Por eso los textos ofrecen el inglés y no dicen que ya haya dictado cursos en inglés.
- **CV en inglés:** se suma. **Zona horaria:** la de Chile.
- **Inglés de los textos y del CV:** lo redactó el agente del canal y Felipe lo valida (ADR-017).

## Contexto (evidencia, build de `cffbd41`)
- `src/components/layout/footer-links.ts` exporta un solo `cv` con `/static/CV_Felipe_Cuevas_2026.pdf`; lo usan el pie (`Footer.astro`) y el cierre de Educación (`ReufClosing.astro`). El nombre accesible en inglés es «Download CV (PDF, Spanish)» (`src/i18n/ui.ts` y `src/content/education/page.json`), como pide ADR-017 mientras no exista el CV en inglés (BL-04).
- La tarjeta de reserva de las páginas de servicio ya dice «15 minutos · hora de Chile» / «15 minutes · Chile time» (`shared.json`). Ninguna página dice en qué idioma se trabaja.
- `shared.json` → `areaServed`: Chile y Latinoamérica. El `Person` del JSON-LD ya declara `knowsLanguage` es-CL y en-US, y cada `Service` lleva `availableLanguage` es-CL y en-US en su canal: eso no cambia.
- Capacitación tiene 5 preguntas, el máximo del esquema (`faq` admite hasta 5); Asesoría de IA y Desarrollo de Software tienen 4.
- La ficha de Contacto muestra ubicación y tiempo de respuesta (`DESIGN.md` 11.12, punto 3).
- ADR-136: las páginas de servicio no nombran a Anthropic fuera del bloque «Credenciales» y no sugieren alianza (`verify:seo` lo controla). Por eso la aclaración de independencia de Capacitación dice «Claude y Gemini son herramientas con las que trabajo», como ya lo dice Asesoría de IA.

## Textos aprobados para validar (se copian tal cual)

| Archivo | Campo | es-CL | en-US |
|---|---|---|---|
| `src/content/services/capacitacion.json` | respuesta de «¿Cómo son las clases?» | Remotas y en vivo, por videollamada, en español o en inglés. Trabajo en hora de Chile, que según la época del año es igual a la hora del este de EE. UU. o va hasta 2 horas adelante. | Remotely and live, by video call, in Spanish or English. I work on Chile time, which is the same as US Eastern Time or up to 2 hours ahead, depending on the time of year. |
| `src/content/services/capacitacion.json` | respuesta de «¿Se necesita acceso a Claude?» (se suma la segunda oración) | … Lo definimos en la propuesta. Soy independiente: Claude y Gemini son herramientas con las que trabajo. | … We settle this in the proposal. I’m independent: Claude and Gemini are tools I work with. |
| `src/content/services/ia.json` y `desarrollo.json` | pregunta nueva | ¿En qué idioma y horario trabajas? | What language and hours do you work in? |
| `src/content/services/ia.json` y `desarrollo.json` | respuesta nueva | En español o en inglés, en hora de Chile, que según la época del año es igual a la hora del este de EE. UU. o va hasta 2 horas adelante. | In Spanish or English, on Chile time, which is the same as US Eastern Time or up to 2 hours ahead, depending on the time of year. |
| `src/content/contact/page.json` | `form.languages` (nuevo) | Español e inglés · hora de Chile | Spanish and English · Chile time |
| `src/content/services/shared.json` | `areaServed.countries` (reemplaza a `country`) | Chile; Estados Unidos | Chile; United States |
| `src/i18n/ui.ts` y `src/content/education/page.json` | nombre accesible del CV | Descargar CV (PDF) (sin cambio) | Download CV (PDF) |

**Diferencia horaria** (comprobada con las reglas vigentes de Chile continental y del este de EE. UU.): de abril a septiembre las dos zonas están en UTC−4; de septiembre a abril Chile pasa a UTC−3 y queda 1 hora adelante mientras EE. UU. está en horario de verano, y 2 horas adelante de noviembre a marzo. De ahí «igual o hasta 2 horas adelante».

## Alcance
1. **CV por idioma.** `public/static/CV_Felipe_Cuevas_2026_EN.pdf` (nuevo, 2 páginas, carta, la misma estructura, tipografía Lexend y colores del CV en español). `footer-links.ts` pasa de `cv` a `getCv(lang)`; el pie y el cierre de Educación descargan el CV del idioma de la página. El de español conserva su URL (ADR-050).
2. **Idioma y hora visibles:** las respuestas y la pregunta de la tabla en las 3 páginas de servicio (Capacitación sigue con 5 preguntas; Asesoría y Desarrollo pasan a 5, siempre con «¿Cuánto cuesta?» al final en Asesoría, y la nueva al final en Desarrollo) y un tercer elemento en la ficha de Contacto con el ícono `public` (ya existe en `icons.ts`; sin íconos nuevos).
3. **Alcance en el JSON-LD:** `areaServed` de cada `Service` pasa a Chile, Estados Unidos y Latinoamérica. El esquema de `shared.json` cambia `country` por `countries` (lista de al menos uno).
4. **`verify:seo`:** el control del CV del cierre de Educación y el del pie esperan el archivo del idioma; el de `areaServed` toma la lista de países. Además se suman controles nuevos, cada uno con su caso roto: (a) el pie y el cierre de Educación de `/en/` enlazan a `CV_Felipe_Cuevas_2026_EN.pdf` y los de `/es/` al de siempre; (b) `dist/static/CV_Felipe_Cuevas_2026_EN.pdf` existe y empieza con `%PDF`; (c) las 3 páginas de servicio responden el idioma («en español o en inglés» / «in Spanish or English») y la hora de Chile; (d) la ficha de Contacto tiene 3 elementos y el tercero dice el texto de la tabla.

## Fuera de alcance
- Inicio: el hero no lleva datos de contacto ni llamados (ADR-058) y el `Person` ya declara los dos idiomas.
- El certificado REUF y los PDF de recursos siguen en español (BL-04 queda abierto para ellos).
- Contar la estadía en Athens, Ohio, en el sitio: Felipe lo dijo como contexto y no pidió publicarlo.
- Programa insignia y sección de charlas (alternativas B y C, descartadas por ahora).
- Corregir el CV en español (ver «Riesgos y notas»).

## Tareas
- [x] **Rama** `e210-i15-idioma-alcance-cv-ingles` desde `main`, con autorización de Felipe.
- [x] **Cambios:** aplicar `E210-I15-insumos/E210-I15-propuesta-sobre-cffbd41.patch` con `git apply` (trae el PDF en binario, los 6 archivos de contenido, los 6 componentes y archivos de código y los ajustes de `scripts/verify-seo.mjs`). Si `main` avanzó y no aplica, copiar los textos de la tabla y `public/static/CV_Felipe_Cuevas_2026_EN.pdf` a mano. El parche y `generar-cv-en.py` se borran de `E210-I15-insumos/` una vez aplicado.
- [x] **Controles nuevos** de `verify:seo` (alcance, punto 4), cada uno probado contra su caso roto en una copia del build.
- [x] **Revisión visual** en local: ficha de Contacto con 3 elementos a 360, 768 y 1.366 px, en claro y oscuro (el tercero no debe partir el ícono de su texto); preguntas nuevas de las 3 páginas de servicio en es y en; el PDF en inglés abierto en el navegador (2 páginas, sin caracteres faltantes, enlaces de correo, LinkedIn y sitio).
- [x] **Verificación** con los comandos de abajo.

## Archivos previstos
- `public/static/CV_Felipe_Cuevas_2026_EN.pdf` (nuevo).
- `src/components/layout/footer-links.ts`, `src/components/layout/Footer.astro`, `src/components/education/ReufClosing.astro`, `src/components/contact/ContactSection.astro`, `src/components/services/ServicePage.astro`, `src/components/seo/structured-data.ts`, `src/content.config.ts`.
- `src/content/services/capacitacion.json`, `ia.json`, `desarrollo.json`, `shared.json`, `src/content/contact/page.json`, `src/content/education/page.json`, `src/i18n/ui.ts`.
- `scripts/verify-seo.mjs`.
- No cambian `AGENTS.md`, `.claude/`, `public/_headers`, `public/_redirects` ni `wrangler.jsonc`. En `DESIGN.md` 7.9, 11.12 y la línea de estado, los bloques de ADR-161 los aplicó Felipe el 29-12-2026; el agente no lo edita.

## Criterios de aceptación (verificables)
- [x] `/en/` descarga `CV_Felipe_Cuevas_2026_EN.pdf` desde el pie de todas las páginas y desde el cierre de Educación, con el nombre accesible «Download CV (PDF)»; `/es/` sigue descargando `CV_Felipe_Cuevas_2026.pdf`. Evidencia: `verify:seo`.
- [x] Capacitación, Asesoría de IA y Desarrollo de Software dicen el idioma y la hora de Chile en sus preguntas frecuentes, en es y en, con 5 preguntas como máximo. Evidencia: `verify:seo` y `pnpm build` (el esquema rechaza más de 5).
- [x] Contacto muestra la tercera línea de la ficha. Evidencia: `verify:seo` y revisión visual.
- [x] Cada `Service` declara Chile, Estados Unidos y Latinoamérica en `areaServed`. Evidencia: `verify:seo`.
- [x] Ninguna página de servicio nombra a Anthropic fuera de «Credenciales» ni sugiere alianza (ADR-136). Evidencia: controles existentes de `verify:seo`.
- [x] Ningún texto nuevo dice que Felipe ya dictó cursos en inglés.
- [x] `pnpm build`, `pnpm check`, `pnpm lint`, `pnpm format:check`, `pnpm test`, `pnpm verify`, `pnpm check:i18n`, `pnpm verify:seo` y `pnpm check:redirects` sin errores.
- [x] Cumple la Definition of Done global. No hay JavaScript nuevo; el cambio visible es una línea en Contacto y texto en las preguntas, así que no se espera efecto en PageSpeed. Medido al cerrar (29-12-2026): sin efecto (ver «Cierre en producción»).

## Verificación
- Comandos de arriba.
- Prueba previa del agente del canal sobre `cffbd41` con el parche aplicado (29-12-2026, Node 22 con `--config.engine-strict=false`): los 9 comandos sin errores; `verify:seo` 2.407 de 2.407 (sin los controles nuevos del punto 4, que agrega esta iteración); `check:redirects` 331 de 331. El PDF en inglés se revisó como imagen página por página: 2 páginas y sin glifos faltantes.
- No hay capturas del «después»: el contenedor del canal no tiene navegador local y su navegador no abre `localhost`. La revisión visual queda en las tareas.

## Riesgos y notas
- **El CV en inglés es traducción fiel del CV en español** y repite sus datos tal como están. Al traducirlo aparecieron 3 diferencias con el sitio que no se corrigieron, porque son datos de Felipe: el programa de Alun dice 38 h en el CV y 30 h en Instructor; el resumen dice 11 certificaciones y no incluye Claude Certified Developer – Professional, que Educación sí muestra; el CV dice «más de 300 profesionales» en bootcamps y el Inicio, «+2.000 estudiantes» (son cifras de alcance distinto). Si Felipe actualiza el CV en español, el de inglés se actualiza a mano (`generar-cv-en.py` se borró al ejecutar la iteración).
- **Una línea propia del CV en inglés:** la cabecera dice «Greater Santiago, Chile (Chile time, America/Santiago)», para que el horario se lea en el CV; el de español no la tiene.
- **Generación del PDF:** lo armó el agente del canal con ReportLab fuera del repositorio, con la familia Lexend tomada del propio CV en español. No suma dependencias al proyecto. `generar-cv-en.py` queda en los insumos solo como referencia y se borra al aplicar el parche.
- **Numeración:** registra ADR-161 (CV por idioma, idiomas de trabajo y hora de Chile visibles, y Estados Unidos en `areaServed`; sustituye en parte a ADR-017, ADR-050 y ADR-057; este último lo sumó Felipe al ejecutar). ADR-160 es de E210-I13 (bloques del cuerpo de los artículos). No reserva hallazgo: si necesita uno, toma el siguiente libre al ejecutarse (hoy AT-195; AT-180 y AT-181 siguen reservados para E220).
- **BL-04:** queda resuelto para el CV; sigue abierto para el certificado REUF y los PDF de recursos.

## Texto propuesto para ADR-161
Registrado en `decisiones.md` el 29-12-2026 con este texto, más ADR-057 en la lista que sustituye en parte.
```
## ADR-161 · CV por idioma, español e inglés con la hora de Chile, y Estados Unidos en los servicios (sustituye en parte a ADR-017 y ADR-050)
- **Contexto:** E210-I15. La comparativa de instructores de LatAm con público en EE. UU. (29-12-2026) mostró que los sitios bilingües dicen en qué idioma se trabaja; `/en/` no lo decía y ofrecía el CV en español.
- **Decisión:** el CV es un PDF por idioma: `CV_Felipe_Cuevas_2026.pdf` (sin cambio de URL) y `CV_Felipe_Cuevas_2026_EN.pdf`; el pie y el cierre de Educación descargan el del idioma de la página, y el nombre accesible en inglés pasa a «Download CV (PDF)». Las páginas de servicio dicen en sus preguntas frecuentes que se trabaja en español o en inglés y en hora de Chile, y la ficha de Contacto suma «Español e inglés · hora de Chile». El `areaServed` de los `Service` declara Chile, Estados Unidos y Latinoamérica. El certificado REUF y los PDF de recursos siguen en español con su aviso (ADR-017).
- **Consecuencias:** cuando cambie el CV en español hay que actualizar también el de inglés. BL-04 queda abierto solo para el certificado REUF y los PDF de recursos.
- **Origen:** decisión de Felipe en el canal, 29-12-2026. **Estado:** Aceptada.
```

## Cierre obligatorio
- [x] Actualizar estado en este archivo, en `epica.md`, en `_planificacion/README.md` y en `00_producto/registro-log.md` (también la fila de BL-04)
- [x] Registrar ADR-161 en `decisiones.md` (y hallazgos nuevos en `auditoria-tecnica.md`, si los hay)
- [x] Borrar el parche y `generar-cv-en.py` de `E210-I15-insumos/`
- [x] Escribir la bitácora en `99_bitacora/`, con los bloques de `DESIGN.md` como referencia (el `LEEME.md` no está en el repositorio)
- [x] Sugerir mensaje de commit (máx. 200 caracteres)

## Cierre en producción (29-12-2026)
- **Commit:** `a975919`, en `main` y en `origin/main`.
- **Lectura de `felipecuevas.dev`:** sin diferencias con el build local de ese commit. 39 de 39 páginas con el mismo `<main>`, pie y JSON-LD; sitemap de 34 URL; la raíz responde 301 a `/es/`.
- **CV:** el pie de cada idioma y el cierre de Educación enlazan su PDF, con el nombre accesible «Descargar CV (PDF)» / «Download CV (PDF)» (el texto visible del botón es «Descargar CV» / «Download CV»). Los 2 PDF responden 200 `application/pdf`, empiezan con `%PDF` e igualan byte a byte al del build.
- **Contacto y servicios:** ficha de 3 elementos con el texto aprobado; las 6 páginas de servicio dicen el idioma y la hora de Chile, y cada `Service` declara Chile, Estados Unidos y Latinoamérica.
- **PageSpeed** (Contacto y Capacitación, es y en, móvil y escritorio): 100 en Rendimiento, Accesibilidad, Recomendaciones y SEO; LCP 1,05 s en móvil y 0,28 s en escritorio.
- **Pendiente de Felipe:** las 3 diferencias del CV con el sitio (Alun 38 h frente a 30 h; 11 certificaciones frente a 12; «más de 300 profesionales» frente a «+2.000 estudiantes»).
- **Sin probar:** lector de pantalla, Safari y Firefox.
