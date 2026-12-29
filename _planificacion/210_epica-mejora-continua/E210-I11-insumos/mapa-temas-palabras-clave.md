# Mapa de temas y palabras clave · felipecuevas.dev (es-CL y en-US)

- **Fecha:** 29-12-2026. **Base:** `main` en `33d9edb` (E210-I10 cerrada), build local con 15 páginas indexables por idioma.
- **Fuentes:** títulos, `<h1>` y `<h2>` del build; contenido de `src/content/`; resultados de búsqueda leídos el 29-12-2026 (lista al final); comparativa de instructores de LatAm del mismo día.
- **Límite importante:** no hay volúmenes de búsqueda. El servicio de sugerencias de Google está bloqueado desde este entorno y no hay herramienta de volumen conectada. La competencia se estima por quién aparece en los resultados (marketplaces, universidades, documentación oficial o sitios personales). Las cifras reales se sacan de **Search Console › Rendimiento › Consultas** (ya tiene datos) y de **Bing Webmaster Tools › Keyword Research**, que ya está configurado.
- **Regla:** ninguna búsqueda se asigna a una página que no pueda respaldarla con lo que ya está en el sitio. Donde falta respaldo, queda marcado como pregunta para Felipe.

## 1. Temas, búsquedas e intención

Intención: **N** navegacional (busca a Felipe), **C** comercial (contratar o comprar), **I** informacional (aprender). Competencia: **A** alta (marketplaces y grandes plataformas), **M** media (universidades, institutos, blogs grandes), **B** baja (pocos resultados específicos).

| # | Tema | Búsquedas es-CL | Búsquedas en-US | Int. | Comp. es / en | Respaldo en el sitio |
|---|---|---|---|---|---|---|
| T1 | Marca personal | felipe cuevas instructor, felipe cuevas docente, felipecuevas.dev | felipe cuevas ai instructor | N | B / B | Todo el sitio |
| T2 | Capacitación en Claude Code para equipos de desarrollo | curso claude code para empresas, capacitación claude code, capacitación ia para desarrolladores chile, curso agentes de ia para equipos | claude code training for teams, claude code corporate training, claude code workshop for engineering teams, claude code training in spanish | C | M / A | Capacitación (curso «aplicaciones con Claude»: API, Claude Code, agentes, SDD), programa de 30 h de Alun y Vela LATAM en Instructor |
| T3 | Automatización con IA para áreas de negocio | curso claude para empresas, capacitación ia generativa empresas, curso gemini empresas, gemini google workspace capacitación | claude training for business teams, generative ai workshop for companies | C | M / A | Capacitación (curso de automatización con Claude; casos Mine-Class y Gtd Chile con Gemini), Instructor (IA Lab Google, 32 h; Gemini y Workspace, 48 h) |
| T4 | Asesoría e integración de IA | asesoría ia empresas chile, implementar claude code en la empresa, integración api de claude, skills de claude a medida | claude code adoption consultant, claude api integration consultant | C | M / A | Asesoría de IA (4 servicios + credenciales) |
| T5 | Relatoría SENCE y OTEC en IA, Java y Python | relator sence inteligencia artificial, instructor reuf ia, plan formativo sence ia, relator java python otec | (no aplica: mercado chileno) | C | B / — | Instructor (plan formativo 1822 «Especialización en Desarrollo con IA», bootcamps), Capacitación (bootcamps para OTEC) |
| T6 | Certificaciones Claude y examen en Pearson VUE | certificación claude anthropic, claude certified developer, cómo rendir examen pearson vue en línea | claude certified developer foundations, claude certification pearson vue, first onvue exam tips | I | B / A | Educación y Asesoría (credenciales con Credly); artículo en preparación (tarea propia) |
| T7 | Desarrollo con agentes en la práctica | qué es una skill de claude, cómo crear una skill, agents.md, spec-driven development, del vibe coding a la ingeniería con ia, subagentes claude code | claude code skills tutorial, agents.md vs claude.md, spec-driven development with claude code | I | M / A | Artículo de especs, ruta Desarrollo Web & IA, plantilla de AGENTS.md y PDF «del Vibe Coding a la Ingeniería con IA» en Recursos |
| T8 | Java y Python con IA | bootcamp python ia, ingeniería de datos con ia, java con inteligencia artificial, spring ai con claude | java ai agents, spring ai with claude | I / C | M / A | Talento Digital (Ingeniería de Datos con IA), Instructor (plan 1822: RAG, agentes, MLOps), Desarrollador (Java y Python). **Spring AI no aparece en el sitio.** |
| T9 | Aprender a programar en comunidad | ruta de aprendizaje desarrollo web con ia, foro para aprender programación | web development and ai learning path | I | M / A | Recursos, ruta, Foro |

### Lo que muestran los resultados (29-12-2026)
- **«Curso Claude Code» en español** lo copan cursos para personas (g-talent, Hotmart, DataCamp, el curso gratis de Anthropic). Un sitio personal no compite ahí; sí puede competir en la versión **para empresas y equipos**, donde en Chile aparecen ICARE, la U. de Chile y la UC con programas abiertos, no con cursos a medida.
- **«Claude Code training for teams» en inglés** tiene proveedores grandes (Pluralsight, Webucator, MentorCruise, Xebia). El hueco posible es **formación en español para equipos hispanohablantes**, que depende de lo que respondas en la tarea de instructores sobre el idioma de tus clases.
- **Certificación Claude en inglés** la llenan cursos de preparación en Udemy. En español casi no hay contenido; el artículo de Pearson VUE llega a un espacio con poca competencia.
- **Claude contra Gemini** está saturado de comparativas genéricas (DataCamp, DonWeb). Solo tiene sentido con un ángulo propio: qué enseñas con cada uno en cursos reales.
- **SENCE y Corfo** están financiando formación en IA (por ejemplo, 388 becas de Corfo para desarrolladores de agentes y sistemas de IA, Emol, 02-12-2026). Los OTEC que postulan buscan relatores con respaldo, y eso cae en T5.

## 2. Qué página responde a cada tema

| Página | Tema principal | Estado hoy | Cambio propuesto |
|---|---|---|---|
| Inicio | T1, T2 (marca + «instructor de desarrollo con agentes de IA») | Cubierto desde E210-I08 | Nada |
| Capacitación | T2, T3, T5 | **Parcial:** el título dice «Capacitación en desarrollo e IA»; no nombra Claude Code ni agentes, que es lo que se busca. El `<h2>` del curso dice «aplicaciones con Claude» aunque el temario es Claude Code, agentes y SDD | Título, descripción y `<h2>` del curso (sección 3) |
| Asesoría de IA | T4 | Bien en es; en inglés «AI Consulting for Companies» no nombra Claude | Título con «Claude» en los dos idiomas |
| Instructor | T5, T8 | Bien desde E210-I10 | Opcional: «relator», que es la palabra que usan los OTEC (pregunta abajo) |
| Educación | T6 | La descripción dice «Anthropic» pero no «Claude Certified Developer», que es lo que se busca | Descripción con el nombre de la credencial |
| Recursos | T7, T9 | **Débil:** «Bóveda de recursos» no lo busca nadie; la descripción no nombra Claude Code, Skills ni AGENTS.md, aunque la bóveda los tiene | Título y descripción (el `<h1>` «Bóveda de recursos» no cambia) |
| Artículo de especs | T7 | **Parcial:** el título no dice «Claude Code» ni «Skill de Claude» | Título |
| Ruta Desarrollo Web & IA | T9 | Bien desde E210-I10 | Nada |
| Talento Digital | T8 | Bien | Nada |
| Desarrollador | T8 | Java y Python bien; nada de IA | Nada por ahora; si trabajas con Spring AI u otra integración, va a un artículo primero |
| Docente, Experiencia, Contacto, Foro | T1, T9 | Bien | Nada |
| **Artículos nuevos en Recursos** | T6, T7, T2, T3 | No existen | Plan de artículos (sección 4) |

No propongo páginas nuevas de servicio: Capacitación ya cubre T2 y T3, y una página aparte para «Claude Code para equipos» competiría con ella por las mismas búsquedas.

## 3. Cambios de títulos, descripciones y encabezados (borrador)

Medidos con el texto completo (meta: título de 60 caracteres o menos, descripción de 155 o menos).

| Página | Campo | Hoy | Propuesta es | Propuesta en |
|---|---|---|---|---|
| Capacitación | `title` | Capacitación en desarrollo e IA \| Felipe Cuevas | Cursos de Claude Code e IA para empresas \| Felipe Cuevas (56) | Claude Code and AI Training for Teams \| Felipe Cuevas (53) |
| Capacitación | `description` | Cursos para empresas sobre Claude, bootcamps para OTEC… | Cursos de Claude Code, agentes de IA y automatización con Claude para empresas, bootcamps para OTEC y mentoría, con un instructor REUF. A cotizar. (146) | Company courses on Claude Code, AI agents and Claude automation, bootcamps for training providers and mentoring by a REUF instructor. Quoted per project. (152) |
| Capacitación | `<h2>` del curso 1 | Curso para empresas: aplicaciones con Claude | Curso para empresas: desarrollo con Claude Code y agentes (57) | Company course: development with Claude Code and agents (55) |
| Asesoría de IA | `title` | Asesoría de IA para empresas \| Felipe Cuevas | Asesoría en IA y Claude para empresas \| Felipe Cuevas (53) | AI and Claude Consulting for Companies \| Felipe Cuevas (54) |
| Educación | `description` | …certificaciones de Oracle, AWS, Python Institute y Anthropic. | Ingeniería en Informática, cuatro diplomados y certificaciones de Anthropic (Claude Certified Developer), Oracle, AWS y Python Institute. (137) | Computer Engineering degree, four diplomas and certifications from Anthropic (Claude Certified Developer), Oracle, AWS and Python Institute. (140) |
| Recursos | `title` | Bóveda de recursos \| Felipe Cuevas | Recursos para aprender desarrollo con IA \| Felipe Cuevas (56) | Web Development and AI Learning Resources \| Felipe Cuevas (57) |
| Recursos | `description` | Ruta de aprendizaje Desarrollo Web & IA con progreso… | Guías, plantillas y una ruta para programar con agentes de IA: Claude Code, Skills, AGENTS.md y Spec-Driven Development, con tu progreso guardado. (146) | Guides, templates and a learning path for coding with AI agents: Claude Code, Skills, AGENTS.md and spec-driven development, with saved progress. (145) |
| Artículo de especs | `title` | especs, la SKILL que planifica tu proyecto web \| Felipe Cuevas | especs: Skill de Claude Code para planificar \| Felipe Cuevas (60) | especs, a Claude Code skill for planning \| Felipe Cuevas (56) |

Notas:
- Los `<h1>` no cambian (los fija `DESIGN.md`); solo cambian `title`, `og:title`, `twitter:title`, descripciones y un `<h2>` de contenido.
- La tarjeta del artículo en `items.json` debe seguir al título nuevo (lo vigila AT-175).
- Los textos en inglés los redacté yo y los validas tú (ADR-017).

## 4. Plan de artículos para Recursos

Orden recomendado por impacto y por cuánto de tu experiencia necesita cada uno. Ninguno usa contenido de exámenes.

| Orden | Artículo (título de trabajo es / en) | Tema | Por qué | Qué necesito de ti |
|---|---|---|---|---|
| 1 | Tu primer examen con Pearson VUE / Your first Pearson VUE exam | T6 | Ya está en curso; poca competencia en español | Lo que pide su tarea |
| 2 | Del vibe coding a la ingeniería con IA / From vibe coding to AI engineering | T7 | Ya tienes el PDF en la bóveda; pasarlo a artículo le da una página indexable con texto | Confirmar que el PDF es tuyo y se puede adaptar |
| 3 | AGENTS.md, CLAUDE.md y Skills: cómo darle contexto a un agente / AGENTS.md, CLAUDE.md and Skills: giving an agent context | T7 | Une la plantilla de AGENTS.md, especs y la ruta; enlaza a Capacitación | Nada nuevo; se arma con lo que ya está en el sitio |
| 4 | Lo que aprendí enseñando Claude Code a un equipo / What I learned teaching Claude Code to a team | T2 | Experiencia de primera mano (30 h, Alun y Vela LATAM); es el que mejor vende Capacitación | Tu experiencia: qué costó, qué funcionó, qué cambiarías (sin datos del cliente que no quieras publicar) |
| 5 | Claude y Gemini en la empresa: qué enseño con cada uno / Claude and Gemini at work: what I teach with each | T3 | Solo vale con tu ángulo de los cursos reales (Mine-Class, Gtd Chile, Alun) | Tu criterio para elegir uno u otro |
| — | Java y agentes de IA (Spring AI u otro) | T8 | Encaja con tu perfil Java, pero el sitio no muestra que lo hayas trabajado | Si lo has hecho; si no, queda fuera |

## 5. Alternativas

1. **Metadatos ahora y artículos en cola (recomendada).** Una iteración de E210 con la sección 3 (títulos, descripciones, un `<h2>` y controles de `verify:seo`), y después un artículo por iteración, en el orden de la sección 4. Esfuerzo S para la iteración; M por artículo. Riesgo bajo: no cambia diseño ni rutas, y los `<h1>` quedan iguales.
2. **Solo artículos.** Sin tocar metadatos. Esfuerzo M por artículo, riesgo bajo, pero Capacitación y Recursos siguen sin nombrar lo que se busca.
3. **Página nueva «Claude Code para equipos».** Una landing propia en es y en. Esfuerzo L (épica nueva: página, barra, sitemap, JSON-LD), riesgo medio: compite con Capacitación por las mismas búsquedas.

## 6. Pasos tuyos, sin código
- En un mes, mira en Search Console qué consultas ya traen impresiones a Capacitación, Asesoría y Recursos, y compáralas con la sección 1.
- En Bing Webmaster Tools › Keyword Research, revisa el volumen de «claude code», «curso claude» y «certificación claude» en Chile y en EE. UU.

## Fuentes consultadas (29-12-2026)
- Resultados de búsqueda para «curso Claude Code en español empresas», «Claude Code training for engineering teams instructor», «capacitación inteligencia artificial para desarrolladores Chile», «Spring AI curso Java», «Claude Certified Developer Foundations exam how to prepare», «Claude vs Gemini para programar», «Spec-Driven Development Claude Code», «Claude Skills tutorial español» y «relator SENCE inteligencia artificial».
- Emol, «Corfo: 388 becas en IA», 02-12-2026: https://www.emol.com/noticias/Economia/2026/12/02/1218830/corfo-388-becas-ia.html
