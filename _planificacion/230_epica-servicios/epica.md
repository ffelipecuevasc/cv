# E230 · Servicios
- **Prioridad de la épica:** P1 · **Estado:** [x] Terminada (24-12-2026; E230-I01 a E230-I06; publicada en `main`, `cf0d3c3`)
- **Redactada:** 24-12-2026 por Claude (chat del proyecto), a pedido de Felipe, sobre `main` en `322947f` (verificado en el repositorio). Numeración de ADR y AT **tentativa**: la confirma el agente contra `decisiones.md` y `auditoria-tecnica.md` antes de registrar (ver «Numeración»).

> Estados posibles: [ ] Pendiente · [~] En curso · [x] Terminada · [!] Bloqueada

## Objetivo
Sumar al sitio, en `es-CL` y `en-US`, una opción **«Servicios ▾»** en la barra de navegación con tres páginas: **Desarrollo de Software**, **Asesoría de IA** y **Capacitación**. Cada página presenta los servicios que Felipe ofrece, a quién van dirigidos y cómo trabaja, con un llamado a agendar una reunión de 15 minutos.

La agenda propia de cada página (Google Calendar con enlace de Meet, sin Calendly) es la épica **E240 · Agenda**. Mientras E240 no salga, el llamado a agendar de cada página lleva a la agenda de Contacto (Calendly, ADR-083).

## Por qué existe (contexto)
- Felipe quiere ofrecer servicios profesionales a partir de su perfil: desarrollo full stack desde 2011 (Java con Spring Boot, Python con Django, Node con Express, AWS, OCI y Cloudflare), 12 certificaciones vigentes (entre ellas Claude Certified Developer – Professional y Foundations), más de 10 años de docencia universitaria, instructor REUF de Talento Digital y relator de IA para empresas (Alun y Vela LATAM, Gtd, Mine-Class).
- Decisión de Felipe (23-12-2026): **épica nueva** y no iteraciones de E210, con **tres menús**. Motivos: son varias páginas nuevas encadenadas con un objetivo común; cambian la barra de navegación, que `DESIGN.md` 2.1 trata como restricción cerrada; y E220 sentó el precedente de que una funcionalidad grande no se mezcla con E210.
- Lluvia de ideas y fuentes: documento «Servicios en felipecuevas.dev: lluvia de ideas y plan» (Claude Docs, 23-12-2026).

## Catálogo aprobado por Felipe (24-12-2026)
Nombres de trabajo en `es-CL`. Los textos finales en `es-CL` y `en-US` se redactan en E230-I01 y los valida Felipe (ADR-017).

**Desarrollo de Software** (categoría `desarrollo`)
1. **Sitios web profesionales y portafolios:** profesionales independientes y pymes que necesitan un sitio rápido, bilingüe y bien posicionado.
2. **Sistemas de gestión a medida:** pymes que hoy llevan clientes, cotizaciones o inventario en planillas.
3. **APIs y backend seguro:** startups y equipos que necesitan un backend en Spring Boot o Django con JWT, OAuth2 y 2FA.
4. **Despliegue y migración a la nube:** equipos que quieren pasar a AWS, OCI o Cloudflare con Docker.
5. **Auditoría técnica y de rendimiento:** dueños de sitios lentos o equipos junior que quieren revisión de código, Core Web Vitals y seguridad.

**Asesoría de IA** (categoría `ia`)
6. **Diagnóstico de adopción de IA:** empresas que no saben por dónde partir y necesitan una hoja de ruta.
7. **Desarrollo con agentes en tu repositorio:** equipos de software que quieren configurar Claude Code con `AGENTS.md`, permisos y planificación por épicas.
8. **Skills y automatizaciones a medida:** áreas que repiten tareas y quieren una Skill o un flujo propio en Claude.
9. **Integración de la API de Claude en productos:** startups y pymes que quieren sumar un asistente o búsqueda en documentos, con control de costos.

**Capacitación** (categoría `capacitacion`)
10. **Cursos para empresas: desarrollo de aplicaciones con IA (Claude):** equipos de desarrollo que quieren construir con la API de Claude, Claude Code y agentes.
11. **Cursos para empresas: automatización de procesos de negocio con Claude:** áreas de negocio que quieren automatizar informes, revisión de documentos y tareas repetitivas con Claude.
12. **Bootcamps y cursos técnicos para OTEC:** organismos de capacitación que necesitan un instructor REUF en Java, Python, datos o IA.
13. **Diseño instruccional y planes formativos:** OTEC e instituciones que necesitan diseñar un curso o un plan para SENCE.
14. **Mentoría para egresados de bootcamp:** personas que buscan su primer trabajo como desarrolladores.

Notas: la capacitación en Claude Code salió de Asesoría de IA para no repetirse (va en el servicio 10). Felipe pidió «cursos para empresas» en lugar de «cursos corporativos» y que traten el desarrollo de aplicaciones con Claude y la automatización de procesos con Claude; los cursos de Gemini y Copilot de la propuesta anterior no quedan en el catálogo. Decidido por Felipe el 24-12-2026: los cursos para empresas son **dos servicios** (14 en total).

Textos finales en `es-CL` y `en-US`, aprobados el 24-12-2026: `99_bitacora/2026-12-24_E230-I01-revision-textos.md`. Si un nombre difiere de esta lista, prevalece ese archivo.

## Alcance
- Tres páginas nuevas por idioma (rutas confirmadas por Felipe el 24-12-2026; ADR-047, barra final):
  - `/es/servicios/desarrollo-software/` ↔ `/en/services/software-development/`;
  - `/es/servicios/asesoria-ia/` ↔ `/en/services/ai-consulting/`;
  - `/es/servicios/capacitacion/` ↔ `/en/services/training/`.
- Una plantilla común de página de servicio y una fuente única de datos por categoría (colección de contenido con esquema en `content.config.ts`), para que E240 lea las mismas categorías.
- Grupo **«Servicios ▾»** en la barra de escritorio y en el menú móvil, entre «Comunidad» y «Contacto» (propuesta), con un ADR que sustituya en parte a ADR-008 y `DESIGN.md` 2.1.
- Datos estructurados `Service` por servicio, enlazados al `Person` del sitio.
- Llamado a agendar provisorio hacia la agenda de Contacto, que E240 reemplaza.
- Sitemap, paridad es/en, `verify:seo` y `check:i18n` con las páginas nuevas.

## Fuera de alcance
- La agenda propia, su formulario y su endpoint: **E240 · Agenda**.
- Precios publicados (decisión del 24-12-2026: «a cotizar»), cobros o pagos en línea.
- Retirar Calendly de Contacto (E240-I07).
- El logotipo de Claude o de Anthropic fuera de las insignias de certificación que ya usa el sitio, y cualquier frase que sugiera patrocinio o alianza con Anthropic.
- Dependencias nuevas.

## Páginas cubiertas
Tres páginas nuevas por idioma, sin equivalente en el sitio antiguo. El agente confirma el conteo vigente de páginas indexables (`src/i18n/routes.ts`: hoy 11 por idioma, más rutas de aprendizaje y artículos).

## Dependencias
- E210 sigue abierta como épica permanente (ADR-128); E230 no se mezcla con ella: rama, bitácoras y ADR propios.
- **Publicación (decisión de Felipe, 24-12-2026, en E230-I06):** E230 sale a producción ahora, sola, con el llamado a agendar provisorio hacia Contacto; E240 lo reemplazará.
- **Orden con E220 (decisión de Felipe, 24-12-2026):** E230 parte ya, en paralelo con E220-I01 (rama `e220-i01`, sin merge). Después va E240. E230 y E240 salen a `main` como dicen sus fichas y luego Felipe lleva `main` a `e220-i01`. Anotado en `registro-log.md`.
- Reutiliza: `nav-items.ts` y el menú móvil (ADR-008, AT-008), `Card`, `Tag`, `SectionHeader`, `Band`, `ContourLines` y los fondos de la épica E200, el patrón de pasos del Foro (`StepsBand`), el portafolio (`src/content/portfolio/page.json`) y las relatorías de Instructor como casos reales, y el JSON-LD de `structured-data.ts`.
- **Rama:** una sola rama para la épica, creada desde `main` por Felipe (propuesta: `servicios`), para que la barra y las páginas salgan juntas. Nunca se trabaja en `main`. Revisión en local (ADR-124).

## Iteraciones
| ID | Iteración | Prioridad | Tamaño | Depende de | Estado |
|---|---|---|---|---|---|
| [E230-I01](E230-I01-decisiones-catalogo.md) | Decisiones, catálogo y textos de los servicios | P0 | S | — | [x] Terminada |
| [E230-I02](E230-I02-plantilla-desarrollo.md) | Plantilla de página de servicio y Desarrollo de Software | P1 | M | E230-I01 | [x] Terminada |
| [E230-I03](E230-I03-asesoria-ia.md) | Página Asesoría de IA | P1 | S | E230-I02 | [x] Terminada |
| [E230-I04](E230-I04-capacitacion.md) | Página Capacitación | P1 | S | E230-I02 | [x] Terminada |
| [E230-I05](E230-I05-barra-navegacion.md) | Grupo «Servicios» en la barra de navegación | P1 | S | E230-I03, E230-I04 | [x] Terminada |
| [E230-I06](E230-I06-verificacion-salida.md) | Verificación, PageSpeed y salida a producción | P0 | S | E230-I05 | [x] Terminada |

**Orden:** I01 fija rutas, textos y reglas de marca. I02 construye la plantilla con la primera página. I03 e I04 la reutilizan y pueden ir en cualquier orden. I05 cambia la barra cuando ya existen las tres páginas a las que lleva. I06 mide y sale a producción.

## Numeración (tentativa, a confirmar)
Al 23-12-2026 el último ADR registrado es **ADR-135** y el último AT es **AT-179**. E220 reservó números tentativos desde ADR-136; ADR-136 y ADR-139 se registraron en estado Propuesta el 24-12-2026, así que E220 corre los suyos desde ADR-144.

| Número | Tema | Iteración |
|---|---|---|
| ADR-136 | Sección Servicios: tres páginas, rutas, fuente única por categoría, llamado a agendar provisorio y uso de la marca Claude en textos | I01 |
| ADR-137 | Composición de la página de servicio (`DESIGN.md` 11, sección nueva) | I02 |
| ADR-138 | Grupo «Servicios» en la barra (sustituye en parte a ADR-008 y `DESIGN.md` 2.1) | I05 |
| ADR-151 | Bloque «Credenciales» de las páginas de servicio, con insignias compartidas con Educación (complementa ADR-137) | I03 |
| ADR-152 | Ficha de los cursos para empresas (complementa ADR-137) | I04 |

E240 sigue desde ADR-139 (ver su `epica.md`).

## Criterios de aceptación de la épica
- [x] Las tres páginas existen en `es-CL` y `en-US` con paridad de contenido, y el selector de idioma lleva a la equivalente.
- [x] Los 14 servicios del catálogo aprobado aparecen en su categoría, con textos validados por Felipe en ambos idiomas.
- [x] La barra de escritorio y el menú móvil muestran «Servicios ▾» con las tres páginas, sin CLS, con teclado y con Escape que cierra el desplegable; el logotipo y su máquina de escribir no se tocan (`DESIGN.md` 3).
- [x] Cada página tiene un solo `<h1>`, encabezados sin saltos, `<main>` con todo el contenido y datos estructurados `Service` válidos.
- [x] Ninguna página nueva carga JavaScript de terceros; el llamado a agendar funciona sin JavaScript. (Las páginas no suman ninguno; en producción Cloudflare inyecta en todo el sitio el beacon de Web Analytics, ADR-131. Felipe confirmó el 24-12-2026 que no incumple este criterio y que E230 queda cerrada.)
- [x] PageSpeed de las páginas nuevas en producción: rendimiento ≥ 99 en móvil y 100 en escritorio, CLS 0 (ADR-015); Inicio y Contacto sin regresión.
- [x] Sitemap, `verify`, `verify:seo`, `check:i18n`, `check`, `lint` y `format:check` sin errores.
- [x] Todas las iteraciones terminadas, con la Definition of Done global de `_planificacion/README.md`.

## Cierre (24-12-2026)
Evidencia en `E230-I06-verificacion-salida.md` y en `99_bitacora/2026-12-24_E230-I06.md`. Sin probar: lector de pantalla, Safari, Firefox y movimiento reducido en equipo real; sitemap sin enviar en Search Console (AT-131). Abiertos: AT-183, AT-184, AT-185 y AT-186.

## Riesgos
- **Ancho de la barra:** un sexto elemento en la barra de escritorio puede no caber a 1.280 px junto al logotipo y su máquina de escribir. I05 lo mide antes de cerrar; si no cabe, el ADR decide entre etiquetas más cortas o un punto de quiebre mayor.
- **Marca Claude:** nombrar Claude en el texto es descriptivo, pero el logotipo pide aprobación de Anthropic y nunca se sugiere alianza (pautas de marca de Anthropic, ya anotadas en E220).
- **Promesas comerciales:** cada servicio describe lo que Felipe hace hoy y lo respalda un caso real; nada de cifras de resultados que no se puedan mostrar.
- **Página índice:** `/es/servicios/` y `/en/services/` no existen como página (el grupo no es navegable en móvil, igual que «Experiencia» y «Comunidad») y quedan en 404 (decisión de Felipe, 24-12-2026).
