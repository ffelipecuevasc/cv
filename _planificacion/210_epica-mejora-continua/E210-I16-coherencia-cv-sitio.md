# E210-I16 · Coherencia de datos entre el sitio y los CV
- **Estado:** [x] Terminada (31-12-2026; `main` en `15c1669`)
- **Épica:** E210 · Mejora continua · **Tipo:** Corrección · **Prioridad:** P1 · **Tamaño:** S (2 PDF rehechos, textos de 12 archivos de contenido y controles de `verify:seo`)
- **Depende de:** E210-I15 · **Hallazgos que cierra:** — · **ADR relacionados:** ADR-053, ADR-066, ADR-067, ADR-070, ADR-114, ADR-115, ADR-133, ADR-161
- **Redactada:** 30-12-2026, sobre `main` en `a958045` (cierre documental de E210-I15), a partir de la revisión «Mejoras para felipecuevas.dev y el CV» que Felipe compartió ese día y de sus respuestas en el canal.

> Estados posibles: [ ] Pendiente · [~] En curso · [x] Terminada · [!] Bloqueada

## Objetivo
Que el sitio (es y en) y los 2 CV en PDF digan lo mismo: cargos, fechas, horas, años, cifras y nombres. Hoy un reclutador que compara el CV con el sitio encuentra 12 diferencias.

## Decisiones de Felipe (30-12-2026)
| Tema | Antes | Queda |
|---|---|---|
| Diplomado U. de Chile | Sitio: «Estrategias Metodológicas y Evaluativas para la Formación Laboral»; CV: «Andragogía y Formación Profesional» | «Diplomado en Andragogía y Formación Profesional» en ambos (el nombre técnico queda solo en el certificado) |
| Perfil Desarrollador | «INACAP», «Modalidad presencial» | «INACAP \| Duoc UC \| IPLACEX», «Modalidad semipresencial y remota» (INACAP y Duoc UC fueron semipresenciales; IPLACEX, remoto) |
| Alun | Sitio: 30 h de clase + 8 h de material; CV: 38 h | 38 horas; fue principalmente instructor y, en una parte del encargo, desarrollador instruccional del material |
| Años de docencia | Sitio +10; CV «más de 12» | +10 en ambos (Felipe lo subirá a +15 más adelante) |
| Inicio en INACAP | Sitio 2013; CV ago 2012 | 2012 |
| Técnico Analista Programador | Sitio 2007 – 2011; CV 2007 – 2010 | 2007 – 2011 |
| Skillnest | Sitio «Instructor Senior»; CV «Instructor Certificado de IA – Gemini (mini-bootcamp)» | «Instructor Certificado de IA – Gemini» para el IA Lab de Mine-Class. El bootcamp Full Stack Python de Talento Digital con Skillnest sigue en el bloque SENCE del CV |
| Capacita Tu Futuro (Gtd) | CV: oct 2026, instructor certificado | Manda el sitio: oct – dic 2026, relator y diseñador instruccional, 2 ediciones de 8 y 40 h |
| IACC | Solo en el CV | Fuera del sitio y de los 2 CV |
| Ubicación | Gran Santiago | Sin cambio |
| Alumnos | Inicio +2.000; CV «más de 300» en bootcamps | +3.500 (INACAP unos 2.000, Duoc UC unos 100, IPLACEX unos 1.500 y bootcamps de Talento Digital unos 200); el CV dice «cerca de 200» en bootcamps |
| Repositorio | `api-rest-oaut2-spring` | Felipe ya lo renombró a `api-rest-oauth2-spring` |

Además, sin decisión pendiente: la certificación Claude Certified Developer – Professional (dic 2026) entra a los 2 CV (quedan 12); Alura Latam aparece como etapa cerrada (ene – jul 2026) en el hero, la descripción de Inicio y el JSON-LD; el bloque REUF de Educación muestra los años como relator (+3) en lugar de los años de docencia; y «Canvas» pasa a «Canva» en el curso de OTEC Los Andes.

## Alcance
1. **CV en español e inglés rehechos** (`public/static/CV_Felipe_Cuevas_2026_ES.pdf` y `_EN.pdf`): 2 páginas, carta, Lexend y la misma estructura. Se generaron con `generar-cv.py` (ReportLab, fuera del proyecto, sin dependencias nuevas; venía en `E210-I16-insumos/` y se borró al aplicar, sin versionar). El enlace del pie de cada PDF apunta a la portada de su idioma.
2. **Textos del sitio** (es y en), según la tabla: `education/entries/02-diplomado-formacion-laboral.json`, `developer/page.json`, `experience/page.json`, `lecturer/page.json`, `instructor/page.json` (Alun, Skillnest, Alura, OTEC Los Andes), `services/capacitacion.json`, `home/stats.json`, `education/page.json`, `hero/profiles/instructor.json`, `pages/home.json`, `seo/person.json` y `portfolio/page.json`.
3. **Alun en Instructor:** el `dl` sigue con 4 datos (el esquema lo exige): 38 horas del programa, 10 unidades, 4 países y 3 equipos auditados (Chile, Colombia y Argentina, como dice el texto).
4. **`verify:seo`:** se actualizan los controles que fijaban los datos viejos (hitos de Experiencia, cabecera de Desarrollador, cabecera y tutoría de Docente, cifras de Inicio, panel REUF de Educación, diploma de Talento Digital y datos de Alun).

## Fuera de alcance
- Mensaje principal y llamada a la acción de la portada, y destacar Comunidad Pulso Devs: quedan como propuesta aparte, porque el hero no lleva llamados a la acción (ADR-058) y cambiarlo necesita su propio ADR y vista previa.
- La modal de certificaciones de Educación (tiene su propia tarea).
- La cifra «+5 Bootcamps de Talento Digital» de Educación no cambia.

## Tareas
- [x] **Rama** `e210-i16-coherencia-cv-sitio` desde `main`, con autorización de Felipe.
- [x] **Cambios:** aplicar `E210-I16-insumos/E210-I16-propuesta-sobre-a958045.patch` con `git apply` (trae los 2 PDF en binario, los 12 archivos de contenido y `scripts/verify-seo.mjs`). Si `main` avanzó y no aplica, hacer los cambios de la tabla a mano y copiar los 2 PDF del ZIP. El parche y `generar-cv.py` se borran de `E210-I16-insumos/` una vez aplicado.
- [x] **Revisión visual** en local: Inicio (banda de cifras con +3.500 a 360 px y en escritorio), Experiencia (hitos y tarjeta Desarrollador), Desarrollador (cabecera), Docente (cabecera e INACAP), Instructor (tarjeta de Alun con sus 4 datos, Skillnest y Alura), Educación (panel REUF y diplomado) y Talento Digital (nombre del diploma), en es y en, claro y oscuro; los 2 PDF abiertos en el navegador (2 páginas, sin caracteres faltantes, enlaces de correo, LinkedIn y sitio).
- [x] **Verificación** con los comandos de abajo.

## Criterios de aceptación (verificables)
- [x] Los datos de la tabla coinciden en el sitio (es y en) y en los 2 CV. Evidencia: `verify:seo` y lectura de los PDF.
- [x] Los 2 CV tienen 2 páginas, 12 certificaciones y no nombran a IACC. Evidencia: `pdfinfo` y `pdftotext`.
- [x] El enlace del portafolio lleva a `https://github.com/ffelipecuevasc/api-rest-oauth2-spring`.
- [x] La descripción de Inicio queda entre 50 y 160 caracteres (es 154, en 159). Evidencia: `verify:seo`.
- [x] `pnpm build`, `pnpm check`, `pnpm lint`, `pnpm format:check`, `pnpm test`, `pnpm verify`, `pnpm check:i18n`, `pnpm verify:seo` y `pnpm check:redirects` sin errores. Evidencia: los 9 en `main`, `15c1669` (31-12-2026), con `check:redirects` 344 de 344.
- [x] Cumple la Definition of Done global. Sin JavaScript ni CSS nuevos: no se espera efecto en PageSpeed.

## Verificación
- Comandos de arriba.
- Prueba previa del agente del canal sobre `a958045` con el parche aplicado (30-12-2026, Node 22 con `--config.engine-strict=false`): los 9 comandos sin errores; 39 páginas; `verify:seo` 2.421 de 2.421; `check:i18n` 481; `check:redirects` 331 de 331; `check` con 0 errores. Los 2 PDF se revisaron como imagen, página por página.
- No hay capturas del «después»: el contenedor del canal no tiene navegador local. La revisión visual queda en las tareas.

## Riesgos y notas
- **Cifra de alumnos:** +3.500 es un piso de las cifras aproximadas que dio Felipe (suman unos 3.800). La misma cifra aparece en Docente (tutoría), porque sale de `stats.json` (ADR-053).
- **Descripción de Inicio:** se quitó «en Chile» para no pasar de 160 caracteres.
- **Generación de los PDF:** `generar-cv.py` reemplaza a `generar-cv-en.py` de E210-I15 y arma los 2 idiomas con el mismo diseño. Las viñetas cuadradas usan ZapfDingbats, una de las 14 fuentes estándar de PDF (no se incrusta, como Helvetica en los CV anteriores).
- **Numeración:** registra ADR-162. El artículo de vibe coding, si se arma después, pasa a E210-I17. Sin hallazgo reservado (el siguiente libre sigue siendo AT-195).

## Ajuste del 30-12-2026: el CV en español pasa a `CV_Felipe_Cuevas_2026_ES.pdf`
Pedido por Felipe dentro de esta iteración. El PDF no cambia; se renombra con `git mv`, con 301 desde el nombre anterior.

- `public/static/CV_Felipe_Cuevas_2026.pdf` → `public/static/CV_Felipe_Cuevas_2026_ES.pdf`.
- `src/components/layout/footer-links.ts`: nombre que descargan el pie y el cierre de Educación en español.
- `scripts/verify-seo.mjs`: 3 controles con el nombre nuevo.
- `scripts/check-redirects.mjs`: regla esperada y excepción para `/static/` solo en el nombre anterior del CV.
- `public/_redirects`: la línea la pegó Felipe (ADR-033) y está en `15c1669`:

```
# CV en español renombrado (E210-I16, ADR-162): la URL anterior va al archivo nuevo.
/static/CV_Felipe_Cuevas_2026.pdf /static/CV_Felipe_Cuevas_2026_ES.pdf 301
```

- ADR-162 registra además 2 líneas aprobadas por Felipe, que no están en el texto propuesto de abajo.

## Texto propuesto para ADR-162
```
## ADR-162 · Datos del sitio iguales a los del CV (sustituye en parte a ADR-066, ADR-067, ADR-070 y ADR-114)
- **Contexto:** E210-I16. La revisión de Felipe del 30-12-2026 encontró 12 datos distintos entre el sitio y el CV (diplomado, perfil Desarrollador, Alura, Alun, años, INACAP, Técnico, Skillnest, IACC, ubicación, alumnos y certificaciones).
- **Decisión:** el sitio y los 2 CV usan los mismos datos, decididos por Felipe el 30-12-2026. Cambia lo que fijaban ADR anteriores: el perfil Desarrollador dice «INACAP | Duoc UC | IPLACEX» y «Modalidad semipresencial y remota» (ADR-066 y ADR-067); Docente y Experiencia parten en 2012 (ADR-066 y ADR-070); el panel del bloque REUF de Educación muestra «+3 Años como relator» (`reuf-years`) en lugar de «+10 Años de experiencia» (ADR-114). Los alumnos pasan a +3.500 en `stats.json`.
- **Consecuencias:** cuando cambie un dato del sitio o del CV, se cambia en los 3 lugares (sitio, CV en español y CV en inglés). Felipe actualiza `DESIGN.md` 5.2, 11.4, 11.5, 11.6 y 11.7, y su línea de estado.
- **Origen:** decisión de Felipe en el canal, 30-12-2026. **Estado:** Aceptada.
```

## Resultado (30 y 31-12-2026)
- **Estado:** terminada el 31-12-2026. Implementada y verificada en local el 30-12-2026; Felipe la publicó en `main`, `15c1669`.
- **Producción (31-12-2026):** las 39 páginas tienen el título, la descripción, el `<main>`, el pie y el JSON-LD idénticos al build de ese commit, y los datos de la tabla coinciden en es y en. Sitemap de 34 URL, todas con 200. Cada idioma enlaza su CV; los 2 PDF responden 200 `application/pdf`, empiezan con `%PDF` y son iguales a los de `dist/`. `/static/CV_Felipe_Cuevas_2026.pdf` responde 301 a `_ES.pdf`. `check:redirects --base`: 502 de 502 (las 344 locales más las de red).
- **PageSpeed (31-12-2026):** 100 en Rendimiento, Accesibilidad, Prácticas recomendadas y SEO en `/es/`, `/en/`, `/es/instructor/` y `/en/instructor/`, móvil y escritorio; LCP 1,05 s en móvil, 0,40 s (Inicio) y 0,28 s (Instructor) en escritorio.
- **Aplicación:** el parche se aplicó con `git apply --exclude='public/static/*'`; los 2 PDF ya estaban en el árbol, idénticos a los del parche.
- **`DESIGN.md`:** los bloques los aplicó Felipe; aquí solo se comprobaron.
- **PDF:** no hay `pdfinfo` en el equipo; se comprobaron con `pdftotext` y un script de la biblioteca estándar de Python.
- **Detalle:** `99_bitacora/2026-12-30_E210-I16.md`.

## Cierre obligatorio
- [x] Actualizar estado en este archivo, en `epica.md`, en `_planificacion/README.md` y en `00_producto/registro-log.md`
- [x] Registrar ADR-162 en `decisiones.md` (y hallazgos nuevos en `auditoria-tecnica.md`, si los hay)
- [x] Borrar el parche y `generar-cv.py` de `E210-I16-insumos/`
- [x] Escribir la bitácora en `99_bitacora/`, con los bloques de `DESIGN.md` del `LEEME.md` de la entrega
- [x] Sugerir mensaje de commit (máx. 200 caracteres)
