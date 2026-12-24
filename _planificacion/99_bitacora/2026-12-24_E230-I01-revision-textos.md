# E230-I01 · Revisión de textos (es-CL y en-US)

- **Iteración:** E230-I01 · **Fecha:** 24-12-2026 · **Rama:** `servicios`
- **Estado:** textos es-CL y en-US aprobados por Felipe el 24-12-2026 (ADR-017). Nada de esto está publicado.

## Decisiones de Felipe aplicadas (24-12-2026, segunda ronda)
1. Cada servicio lleva de 1 a 3 casos.
2. Servicios 2, 3 y 13: ajustes aprobados (en el 2 se mantiene «inventario»).
3. Servicio 4: este sitio y las certificaciones AWS Developer Associate, AWS Cloud Practitioner y Oracle OCI Associate.
4. Servicio 5: vuelve a «Auditoría técnica y de rendimiento», ampliado a procesos de desarrollo (adopción de IA, QA, documentación y migración). Casos: La Jardinera y Alun.
5. Servicio 6: acreditación REUF y Alun. Servicio 9: certificaciones Claude Foundations y Professional.
6. Servicio 11: Mine-Class y Gtd Chile (con Gemini) y Alun (con Claude).
7. Servicio 14: mentorías individuales a egresados y «Duplas Intergeneracionales 2026», con enlace a LinkedIn y sin cifras.
8. Trabajo solo en remoto: se quitó toda oferta presencial. La experiencia pasada no cambia.
9. Los demás compromisos quedan confirmados.
10. Tarjeta estática: «Horario de reuniones» / «Meeting hours»; el horario coincide con Calendly.
11. Cada franja muestra la descripción del servicio.
12. La automatización de procesos con Claude la enseñó y aplicó a todos los grupos de todos los países del programa de Alun.

Del caso Alun solo se nombran países: ninguna empresa cliente ni detalles internos.

## Verificación de enlaces (24-12-2026)
- **Internos:** cada ruta y ancla existe en el HTML compilado, en es y en. Las certificaciones enlazadas están en la fila a la que apunta su ancla.
- **LinkedIn:** responde HTTP 999 (bloquea consultas automáticas). Es la misma URL que ya usa el sitio; su contenido **no está verificado**.
- **El destino no menciona el hecho** (el enlace funciona, pero la página no lo confirma):
  - servicio 5, La Jardinera: el portafolio no habla de la auditoría;
  - servicios 5, 6 y 11, Alun: la tarjeta de Instructor describe las clases, no las auditorías, el piloto ni la automatización de procesos.
  - Se resuelve en E230-I02 con las frases de abajo.

---

## Frases de respaldo para E230-I02 (aprobadas)
Se agregan al final del texto que ya existe en cada página. E230 no se publica sin ellas.

| Destino | es-CL | en-US |
|---|---|---|
| La Jardinera: descripción en el portafolio (`src/content/portfolio/page.json`, `jardinera`) | Antes de desarrollarlo, audité el sitio anterior de la florería. | Before building it, I audited the flower shop’s previous website. |
| Alun: texto de la tarjeta en Instructor (`src/content/instructor/page.json`, `alun`) | Además, trabajé con cada equipo: en Chile, Colombia y Argentina audité el uso de IA en desarrollo, QA y documentación, con recomendaciones (en Argentina, también audité una migración de software legado), y en Costa Rica llevé un proyecto piloto con Spec-Driven Development y Scrum. A todos los grupos, de todos los países, les enseñé automatización de procesos con Claude y la apliqué con ellos. | I also worked with each team: in Chile, Colombia and Argentina I audited the use of AI in development, QA and documentation and made recommendations (in Argentina I also audited a legacy software migration), and in Costa Rica I led a pilot project with Spec-Driven Development and Scrum. I taught process automation with Claude to every group, in every country, and applied it with them. |

---

## Textos comunes

| Campo | es-CL | en-US |
|---|---|---|
| Ruta de migas | Inicio / Servicios / *(página)* | Home / Services / *(page)* |
| Nombre accesible del índice | Servicios de esta página | Services on this page |
| Pasos: rótulo | Proceso | Process |
| Pasos: h2 | Cómo trabajo | How I work |
| Preguntas: rótulo | Antes de empezar | Before we start |
| Preguntas: h2 | Preguntas frecuentes | Frequently asked questions |
| Agenda: rótulo | Agenda | Scheduling |
| Agenda: h2 | Conversemos 15 minutos | Let’s talk for 15 minutes |
| Agenda: texto | Cuéntame qué necesitas. Agenda una videollamada desde la página de contacto o escríbeme un correo. | Tell me what you need. Book a video call from the contact page or send me an email. |
| Agenda: botón | Agenda una reunión | Book a meeting |
| Agenda: enlace | contacto@felipecuevas.dev | contacto@felipecuevas.dev |
| Tarjeta: encabezado estático | Horario de reuniones | Meeting hours |
| Tarjeta: encabezado con agenda (E240) | Próximo horario libre | Next available time |
| Tarjeta: fecha estática | Lunes, miércoles y viernes | Monday, Wednesday and Friday |
| Tarjeta: horario estático | 8:00 a 11:00 | 8:00 to 11:00 |
| Tarjeta: botón estático | Agendar una reunión | Book a meeting |
| Tarjeta: pie | Google Meet · 15 minutos · hora de Chile | Google Meet · 15 minutes · Chile time |

---

## Página 1 · Desarrollo de Software
`/es/servicios/desarrollo-software/` ↔ `/en/services/software-development/`

| Campo | es-CL | en-US |
|---|---|---|
| Rótulo | Servicios de desarrollo | Development services |
| h1, parte 1 | Construyo el sistema | I build the system |
| h1, parte 2 | y le enseño a tu equipo a mantenerlo. | and teach your team to maintain it. |
| Bajada | Sitios web, sistemas a medida y backend para pymes, profesionales y equipos de desarrollo. | Websites, custom systems and back ends for small businesses, professionals and development teams. |
| SEO: título | Desarrollo de Software a medida \| Felipe Cuevas | Custom Software Development \| Felipe Cuevas |
| SEO: descripción | Sitios web, sistemas de gestión, APIs seguras, despliegue en la nube y auditoría técnica para pymes, profesionales y equipos. Se cotiza según el proyecto. | Websites, management systems, secure APIs, cloud deployment and technical audits for small businesses, professionals and teams. Quoted per project. |

### 1. Sitios web profesionales y portafolios · *Professional websites and portfolios*
| Campo | es-CL | en-US |
|---|---|---|
| Descripción | Sitios rápidos, claros y fáciles de mantener para mostrar tu trabajo o tu negocio. | Fast, clear and easy-to-maintain sites to showcase your work or your business. |
| Para quién | Profesionales independientes y pymes que necesitan un sitio rápido, bilingüe si hace falta y preparado para buscadores. | Freelance professionals and small businesses that need a fast site, bilingual if required, and ready for search engines. |
| Incluye | Diseño adaptable a celular, tableta y escritorio | Responsive design for phone, tablet and desktop |
| Incluye | Estructura en español e inglés, si la necesitas | Spanish and English structure, if you need it |
| Incluye | Títulos, descripciones, datos estructurados y sitemap | Titles, descriptions, structured data and sitemap |
| Incluye | Publicación del sitio y guía para actualizarlo | Site launch and a guide to keep it up to date |
| Tecnologías | HTML5, CSS3, Tailwind CSS, JavaScript, TypeScript, Astro, Cloudflare | *(iguales)* |
| Caso 1: enlace | Portafolio: La Jardinera Florería, Natalia Martínez y este mismo sitio | Portfolio: La Jardinera Florería, Natalia Martínez and this website |
| Caso 1: ruta | `/es/desarrollador/#portfolio` | `/en/developer/#portfolio` |

### 2. Sistemas de gestión a medida · *Custom management systems*
| Campo | es-CL | en-US |
|---|---|---|
| Descripción | Una aplicación web que ordena en un solo lugar la información que hoy está repartida en planillas. | A web application that brings together, in one place, the information now scattered across spreadsheets. |
| Para quién | Pymes que hoy llevan clientes, cotizaciones o inventario en planillas. | Small businesses that track customers, quotes or inventory in spreadsheets today. |
| Incluye | Levantamiento de tu proceso antes de programar | A review of your process before any code is written |
| Incluye | Registro y búsqueda de clientes, cotizaciones y datos del negocio | Records and search for customers, quotes and business data |
| Incluye | Acceso con usuario y contraseña | Sign-in with user and password |
| Incluye | Reportes y documentos en PDF | Reports and documents in PDF |
| Tecnologías | Python, Django, Node.js, Express.js, PostgreSQL, MySQL, Docker | *(iguales)* |
| Caso 1: enlace | Manza Gráfica ERP: clientes, cotizaciones y producción de una imprenta | Manza Gráfica ERP: a print shop’s customers, quotes and production |
| Caso 1: ruta | `/es/desarrollador/#portfolio` | `/en/developer/#portfolio` |

### 3. APIs y backend seguro · *APIs and secure back ends*
| Campo | es-CL | en-US |
|---|---|---|
| Descripción | El backend de tu producto, con la seguridad considerada desde el diseño. | The back end of your product, with security considered from the design stage. |
| Para quién | Startups y equipos que necesitan un backend en Spring Boot o Django con autenticación segura. | Startups and teams that need a Spring Boot or Django back end with secure authentication. |
| Incluye | Diseño de la API REST y del modelo de datos | REST API and data model design |
| Incluye | Autenticación con JWT | JWT authentication |
| Incluye | En Spring Boot: inicio de sesión con Google o GitHub (OAuth2) y verificación en dos pasos | With Spring Boot: Google or GitHub sign-in (OAuth2) and two-factor authentication |
| Incluye | Documentación para que tu equipo use y mantenga la API | Documentation so your team can use and maintain the API |
| Tecnologías | Java, Spring Boot, Spring Security, Python, Django, JWT, OAuth2, Docker | *(iguales)* |
| Caso 1: enlace | Proyecto educativo: API REST con OAuth2, JWT y 2FA en Spring Boot | Educational project: REST API with OAuth2, JWT and 2FA in Spring Boot |
| Caso 1: ruta | `/es/desarrollador/#portfolio` | `/en/developer/#portfolio` |

### 4. Despliegue y migración a la nube · *Cloud deployment and migration*
| Campo | es-CL | en-US |
|---|---|---|
| Descripción | Tu aplicación publicada en la nube, con un despliegue que se pueda repetir. | Your application running in the cloud, with a deployment you can repeat. |
| Para quién | Equipos que quieren publicar o pasar su aplicación a AWS, OCI o Cloudflare con Docker. | Teams that want to launch or move their application to AWS, OCI or Cloudflare with Docker. |
| Incluye | Revisión de cómo funciona hoy la aplicación y elección de la plataforma | A review of how the application works today and choice of platform |
| Incluye | Contenedores con Docker | Containers with Docker |
| Incluye | Publicación en AWS, OCI o Cloudflare | Deployment to AWS, OCI or Cloudflare |
| Incluye | Secretos fuera del código y guía de despliegue | Secrets kept out of the code and a deployment guide |
| Tecnologías | Docker, AWS, OCI, Cloudflare Workers, Git, GitHub | *(iguales)* |
| Caso 1: enlace | Este sitio, publicado en Cloudflare Workers | This website, deployed on Cloudflare Workers |
| Caso 1: ruta | `/es/desarrollador/#portfolio` | `/en/developer/#portfolio` |
| Caso 2: enlace | Certificaciones AWS Cloud Practitioner y Oracle OCI Associate | AWS Cloud Practitioner and Oracle OCI Associate certifications |
| Caso 2: ruta | `/es/educacion/#certs-cloud` | `/en/education/#certs-cloud` |
| Caso 3: enlace | Certificación AWS Developer Associate | AWS Developer Associate certification |
| Caso 3: ruta | `/es/educacion/#certs-dev-data` | `/en/education/#certs-dev-data` |

### 5. Auditoría técnica y de rendimiento · *Technical and performance audit*
| Campo | es-CL | en-US |
|---|---|---|
| Descripción | Un diagnóstico de tu sitio, tu código o tu forma de desarrollar, con las mejoras ordenadas por prioridad. | An assessment of your site, your code or the way you build software, with improvements ranked by priority. |
| Para quién | Dueños de sitios lentos y equipos de desarrollo que quieren revisar código, rendimiento, seguridad y procesos. | Owners of slow sites and development teams that want to review code, performance, security and processes. |
| Incluye | Sitio: Core Web Vitals, cabeceras y prácticas básicas de seguridad | Site: Core Web Vitals, headers and basic security practices |
| Incluye | Revisión de código con observaciones explicadas | Code review with explained findings |
| Incluye | Procesos: adopción de IA, QA, documentación y migración | Processes: AI adoption, QA, documentation and migration |
| Incluye | Informe con las mejoras ordenadas por prioridad | A report with improvements ranked by priority |
| Tecnologías | PageSpeed Insights, Core Web Vitals, HTML5, JavaScript, Java, Python, Git | *(iguales)* |
| Caso 1: enlace | La Jardinera Florería: auditoría del sitio anterior, antes de desarrollar el nuevo | La Jardinera Florería: audit of the previous site before building the new one |
| Caso 1: ruta | `/es/desarrollador/#portfolio` | `/en/developer/#portfolio` |
| Caso 2: enlace | Alun: auditorías en Chile, Colombia y Argentina, y de una migración de software legado en Argentina | Alun: audits in Chile, Colombia and Argentina, plus a legacy software migration in Argentina |
| Caso 2: ruta | `/es/instructor/#alun` | `/en/instructor/#alun` |

### Cómo trabajo
| Paso | es-CL | en-US |
|---|---|---|
| 1 | **Conversamos.** En 15 minutos me cuentas qué necesitas y vemos si puedo ayudarte. | **We talk.** In 15 minutes you tell me what you need and we see whether I can help. |
| 2 | **Propuesta.** Recibes por escrito el alcance, las etapas, el plazo y el valor. | **Proposal.** You get the scope, stages, timeline and price in writing. |
| 3 | **Construcción por etapas.** Avanzo en entregas cortas y revisas cada una antes de seguir. | **Built in stages.** I work in short deliveries and you review each one before we go on. |
| 4 | **Entrega.** Recibes el código y la documentación, y repasamos con tu equipo cómo mantenerlo. | **Handover.** You receive the code and documentation, and we walk your team through maintaining it. |

### Preguntas frecuentes
| es-CL | en-US |
|---|---|
| **¿Cuánto cuesta?** Se cotiza según el alcance. Después de la primera conversación recibes la propuesta con el valor. | **How much does it cost?** It is quoted according to scope. After our first conversation you receive a proposal with the price. |
| **¿El código queda para mí?** Sí. Al cierre recibes el repositorio; las condiciones quedan escritas en la propuesta. | **Do I keep the code?** Yes. At the end you receive the repository; the terms are written into the proposal. |
| **¿Trabajas sobre un sistema que ya existe?** Sí. Parto revisando el código para decirte qué conviene mantener y qué cambiar. | **Do you work on an existing system?** Yes. I start by reviewing the code to tell you what is worth keeping and what to change. |
| **¿Trabajas en remoto?** Sí, trabajo solo en remoto. Nos reunimos por videollamada. | **Do you work remotely?** Yes, I work remotely only. We meet by video call. |

---

## Página 2 · Asesoría de IA
`/es/servicios/asesoria-ia/` ↔ `/en/services/ai-consulting/`

| Campo | es-CL | en-US |
|---|---|---|
| Rótulo | Inteligencia artificial | Artificial intelligence |
| h1, parte 1 | Llevo la IA | I bring AI |
| h1, parte 2 | al trabajo diario de tu equipo. | into your team’s daily work. |
| Bajada | Te ayudo a usar IA con un plan, reglas claras y herramientas como Claude. | I help you put AI to work with a plan, clear rules and tools such as Claude. |
| SEO: título | Asesoría de IA para empresas \| Felipe Cuevas | AI Consulting for Companies \| Felipe Cuevas |
| SEO: descripción | Diagnóstico de adopción, desarrollo con agentes, Skills a medida e integración de la API de Claude para empresas y equipos de software. A cotizar. | AI adoption assessment, agentic development, custom Skills and Claude API integration for companies and software teams. Quoted per project. |

### 6. Diagnóstico de adopción de IA · *AI adoption assessment*
| Campo | es-CL | en-US |
|---|---|---|
| Descripción | Un punto de partida ordenado para decidir dónde usar IA y dónde todavía no. | A structured starting point to decide where to use AI and where not yet. |
| Para quién | Empresas que no saben por dónde partir y necesitan una hoja de ruta. | Companies that don’t know where to start and need a roadmap. |
| Incluye | Entrevistas con las áreas que quieren usar IA | Interviews with the teams that want to use AI |
| Incluye | Casos de uso ordenados por valor y dificultad | Use cases ranked by value and difficulty |
| Incluye | Riesgos, datos sensibles y reglas de uso | Risks, sensitive data and usage rules |
| Incluye | Hoja de ruta por etapas | A staged roadmap |
| Tecnologías | Claude, Ingeniería de prompts, Gobernanza de IA | Claude, Prompt engineering, AI governance |
| Caso 1: enlace | Acreditación REUF en transformación digital basada en IA | REUF accreditation in AI-based digital transformation |
| Caso 1: ruta | `/es/instructor/#plans-title` | `/en/instructor/#plans-title` |
| Caso 2: enlace | Alun: recomendaciones de adopción en Chile, Colombia y Argentina, y piloto con SDD y Scrum en Costa Rica | Alun: adoption recommendations in Chile, Colombia and Argentina, and an SDD and Scrum pilot in Costa Rica |
| Caso 2: ruta | `/es/instructor/#alun` | `/en/instructor/#alun` |

### 7. Desarrollo con agentes en tu repositorio · *Agentic development in your repository*
| Campo | es-CL | en-US |
|---|---|---|
| Descripción | Tu repositorio preparado para que un agente de IA trabaje con reglas claras. | Your repository set up so an AI agent works under clear rules. |
| Para quién | Equipos de software que quieren configurar Claude Code con `AGENTS.md`, permisos y planificación por épicas. | Software teams that want to set up Claude Code with `AGENTS.md`, permissions and epic-based planning. |
| Incluye | `AGENTS.md` con las reglas de tu proyecto | An `AGENTS.md` with your project’s rules |
| Incluye | Permisos y protecciones para el agente | Permissions and safeguards for the agent |
| Incluye | Planificación por épicas con criterios de aceptación | Epic-based planning with acceptance criteria |
| Incluye | Sesión práctica con tu equipo | A hands-on session with your team |
| Tecnologías | Claude Code, AGENTS.md, Git, Spec-Driven Development | *(iguales)* |
| Caso 1: enlace | La SKILL especs, que genera esa planificación | The especs skill, which generates that planning (it works in Spanish) |
| Caso 1: ruta | `/es/recursos/articulos/especs/` | `/en/resources/articles/especs/` |

### 8. Skills y automatizaciones a medida · *Custom Skills and automations*
| Campo | es-CL | en-US |
|---|---|---|
| Descripción | Las tareas que tu área repite, convertidas en un flujo propio en Claude. | The tasks your team repeats, turned into its own workflow in Claude. |
| Para quién | Áreas que repiten tareas y quieren una Skill o un flujo propio en Claude. | Teams that repeat tasks and want their own Skill or workflow in Claude. |
| Incluye | Definición de la tarea y del resultado esperado | Definition of the task and the expected result |
| Incluye | Skill con instrucciones y plantillas propias | A Skill with your own instructions and templates |
| Incluye | Pruebas con ejemplos que tú apruebes | Tests with examples you approve |
| Incluye | Guía de instalación y uso | Installation and usage guide |
| Tecnologías | Claude, Agent Skills, Python | *(iguales)* |
| Caso 1: enlace | especs, una Skill que construí y publiqué | especs, a skill I built and published (it works in Spanish) |
| Caso 1: ruta | `/es/recursos/articulos/especs/` | `/en/resources/articles/especs/` |

### 9. Integración de la API de Claude en productos · *Claude API integration in products*
| Campo | es-CL | en-US |
|---|---|---|
| Descripción | Un asistente o una búsqueda en tus documentos, dentro de tu propio producto. | An assistant or a search over your documents, inside your own product. |
| Para quién | Startups y pymes que quieren sumar un asistente o búsqueda en documentos, con control de costos. | Startups and small businesses that want to add an assistant or document search, with cost control. |
| Incluye | Elección del caso de uso y del modelo | Choice of use case and model |
| Incluye | Integración desde tu backend, sin exponer la clave | Integration from your back end, without exposing the key |
| Incluye | Límites de uso y estimación del costo por consulta | Usage limits and cost-per-request estimate |
| Incluye | Pruebas con ejemplos antes de publicar | Testing with examples before release |
| Tecnologías | API de Claude, Java, Python, Node.js, RAG | Claude API, Java, Python, Node.js, RAG |
| Caso 1: enlace | Certificaciones Claude Certified Developer – Foundations y Professional | Claude Certified Developer – Foundations and Professional certifications |
| Caso 1: ruta | `/es/educacion/#certs-ai` | `/en/education/#certs-ai` |

### Cómo trabajo
| Paso | es-CL | en-US |
|---|---|---|
| 1 | **Conversamos.** En 15 minutos me cuentas qué quieres resolver. | **We talk.** In 15 minutes you tell me what you want to solve. |
| 2 | **Diagnóstico.** Revisamos procesos, datos y herramientas, y acordamos por escrito el alcance y el valor. | **Assessment.** We review processes, data and tools, and agree the scope and price in writing. |
| 3 | **Prueba acotada.** Partimos con un caso pequeño y medimos si sirve. | **Small pilot.** We start with a limited case and measure whether it works. |
| 4 | **Traspaso.** Queda documentado y tu equipo aprende a usarlo. | **Handover.** It is documented and your team learns to use it. |

### Preguntas frecuentes
| es-CL | en-US |
|---|---|
| **¿Necesito saber programar?** No para el diagnóstico ni para las Skills. Para trabajar con agentes o integrar la API conviene tener un equipo de desarrollo. | **Do I need to know how to code?** Not for the assessment or for Skills. Working with agents or integrating the API calls for a development team. |
| **¿Qué pasa con mis datos?** Antes de empezar definimos qué información se puede usar y cuál no, y revisamos las condiciones de datos de cada herramienta. | **What happens to my data?** Before starting we define which information can be used and which cannot, and we review each tool’s data terms. |
| **¿Trabajas solo con Claude?** La asesoría se centra en Claude, aunque también he dictado cursos con Gemini. Soy independiente: Claude es una herramienta con la que trabajo. | **Do you only work with Claude?** My consulting focuses on Claude, although I have also taught courses with Gemini. I am independent: Claude is a tool I work with. |
| **¿Cuánto cuesta?** Se cotiza según el alcance. El consumo de la API o las suscripciones los pagas directamente a su proveedor. | **How much does it cost?** It is quoted according to scope. You pay API usage or subscriptions directly to the provider. |

---

## Página 3 · Capacitación
`/es/servicios/capacitacion/` ↔ `/en/services/training/`

| Campo | es-CL | en-US |
|---|---|---|
| Rótulo | Cursos y mentoría | Courses and mentoring |
| h1, parte 1 | Enseño a programar | I teach people to code |
| h1, parte 2 | y a trabajar con IA. | and to work with AI. |
| Bajada | Cursos para empresas, relatorías para OTEC y mentoría, con más de 10 años de docencia. | Company courses, training for providers and mentoring, backed by over 10 years of teaching. |
| SEO: título | Capacitación en desarrollo e IA \| Felipe Cuevas | Software and AI Training \| Felipe Cuevas |
| SEO: descripción | Cursos para empresas sobre Claude, bootcamps para OTEC, diseño instruccional y mentoría para egresados, con un instructor REUF. A cotizar. | Company courses on Claude, bootcamps for training providers, instructional design and graduate mentoring by a REUF instructor. Quoted per project. |

El «10» sale de `stats.json` (ADR-053); en I02 no se escribe a mano.

### 10. Curso para empresas: aplicaciones con Claude · *Company course: building applications with Claude*
| Campo | es-CL | en-US |
|---|---|---|
| Descripción | Tu equipo de desarrollo aprende a construir con IA, desde la API hasta los agentes. | Your development team learns to build with AI, from the API to agents. |
| Para quién | Equipos de desarrollo que quieren construir con la API de Claude, Claude Code y agentes. | Development teams that want to build with the Claude API, Claude Code and agents. |
| Incluye | Primeras integraciones con la API de Claude | First integrations with the Claude API |
| Incluye | Claude Code en el flujo de trabajo del equipo | Claude Code in the team’s workflow |
| Incluye | Desarrollo con agentes y Spec-Driven Development | Agentic development and Spec-Driven Development |
| Incluye | IA en pruebas y CI/CD, y gobernanza | AI in testing and CI/CD, and governance |
| Modalidad | Remota y en vivo | Remote and live |
| Duración orientativa | A convenir; el programa de referencia fue de 30 horas | To be agreed; the reference program ran for 30 hours |
| Temario breve | API de Claude · Claude Code · Agentes y Spec-Driven Development · Sistemas legados · Pruebas, CI/CD y gobernanza | Claude API · Claude Code · Agents and Spec-Driven Development · Legacy systems · Testing, CI/CD and governance |
| Tecnologías | Claude, Claude Code, Spec-Driven Development, Git, CI/CD | *(iguales)* |
| Caso 1: enlace | Programa de 30 horas sobre Claude y Claude Code para desarrolladores | 30-hour program on Claude and Claude Code for developers |
| Caso 1: ruta | `/es/instructor/#alun` | `/en/instructor/#alun` |

### 11. Curso para empresas: automatización de procesos con Claude · *Company course: business process automation with Claude*
| Campo | es-CL | en-US |
|---|---|---|
| Descripción | Las áreas de negocio aprenden a delegar tareas repetitivas en Claude, sin programar. | Business teams learn to hand repetitive tasks to Claude, without coding. |
| Para quién | Áreas de negocio que quieren automatizar informes, revisión de documentos y tareas repetitivas con Claude. | Business teams that want to automate reports, document review and repetitive tasks with Claude. |
| Incluye | Cómo pedirle bien una tarea a Claude | How to give Claude a task properly |
| Incluye | Informes y revisión de documentos | Reports and document review |
| Incluye | Skills para tareas que se repiten | Skills for recurring tasks |
| Incluye | Ejercicios con casos de tu área y cuidado de los datos sensibles | Exercises based on your own work, with care for sensitive data |
| Modalidad | Remota y en vivo | Remote and live |
| Duración orientativa | A convenir, entre 8 y 40 horas | To be agreed, between 8 and 40 hours |
| Temario breve | Prompts · Documentos e informes · Skills · Datos y revisión de resultados | Prompts · Documents and reports · Skills · Data and output review |
| Tecnologías | Claude, Ingeniería de prompts, Agent Skills | Claude, Prompt engineering, Agent Skills |
| Caso 1: enlace | Mine-Class: automatización de procesos con IA (con Gemini) | Mine-Class: process automation with AI (using Gemini) |
| Caso 1: ruta | `/es/instructor/#skillnest` | `/en/instructor/#skillnest` |
| Caso 2: enlace | Gtd Chile: Skills para automatizar el trabajo diario (con Gemini) | Gtd Chile: Skills to automate daily work (using Gemini) |
| Caso 2: ruta | `/es/instructor/#otec-capacita-tu-futuro` | `/en/instructor/#otec-capacita-tu-futuro` |
| Caso 3: enlace | Alun: automatización de procesos con Claude | Alun: process automation with Claude |
| Caso 3: ruta | `/es/instructor/#alun` | `/en/instructor/#alun` |

### 12. Bootcamps y cursos técnicos para OTEC · *Bootcamps and technical courses for training providers*
| Campo | es-CL | en-US |
|---|---|---|
| Descripción | Un instructor para tus bootcamps de desarrollo, datos o IA. | An instructor for your development, data or AI bootcamps. |
| Para quién | Organismos de capacitación que necesitan un instructor REUF en Java, Python, datos o IA. | Training providers that need a REUF instructor in Java, Python, data or AI. |
| Incluye | Relatoría como instructor titular con registro REUF | Lead instruction with REUF registration |
| Incluye | Full Stack Java, Python y JavaScript | Java, Python and JavaScript full stack |
| Incluye | Ingeniería de datos e inteligencia artificial | Data engineering and artificial intelligence |
| Incluye | Clases y evaluaciones según el plan formativo | Classes and assessments that follow the training plan |
| Tecnologías | Java, Spring Boot, Python, Django, Node.js, AWS | *(iguales)* |
| Caso 1: enlace | Bootcamps de Talento Digital que he dictado | Talento Digital bootcamps I have taught |
| Caso 1: ruta | `/es/talento-digital/#bootcamps-title` | `/en/talento-digital/#bootcamps-title` |

### 13. Diseño instruccional y planes formativos · *Instructional design and training plans*
| Campo | es-CL | en-US |
|---|---|---|
| Descripción | Cursos diseñados con objetivos claros, material propio y forma de evaluar. | Courses designed with clear objectives, their own materials and a way to assess. |
| Para quién | OTEC e instituciones que necesitan diseñar un curso o un plan formativo. | Training providers and institutions that need to design a course or a training plan. |
| Incluye | Objetivos de aprendizaje y secuencia de contenidos | Learning objectives and content sequence |
| Incluye | Material didáctico | Teaching materials |
| Incluye | Instrumentos de evaluación | Assessment instruments |
| Incluye | Adaptación para clases remotas y aula virtual | Adaptation for remote classes and virtual classrooms |
| Tecnologías | Diseño instruccional, Diseño curricular, Moodle | Instructional design, Curriculum design, Moodle |
| Caso 1: enlace | Cursos que diseñé y dicté para OTEC | Courses I designed and taught for training providers |
| Caso 1: ruta | `/es/instructor/#teaching-title` | `/en/instructor/#teaching-title` |

### 14. Mentoría para egresados de bootcamp · *Mentoring for bootcamp graduates*
| Campo | es-CL | en-US |
|---|---|---|
| Descripción | Acompañamiento individual para buscar tu primer trabajo, como el que he dado a egresados de INACAP, Duoc UC y Talento Digital. | One-to-one support for your first job search, like the mentoring I have given graduates of INACAP, Duoc UC and Talento Digital. |
| Para quién | Personas que buscan su primer trabajo como desarrolladores. | People looking for their first job as developers. |
| Incluye | Revisión de tu portafolio y repositorios | Review of your portfolio and repositories |
| Incluye | Revisión de tu CV y perfil de LinkedIn | Review of your CV and LinkedIn profile |
| Incluye | Preparación técnica para entrevistas | Technical interview preparation |
| Incluye | Plan de estudio para las semanas siguientes | A study plan for the following weeks |
| Tecnologías | Git, GitHub, LinkedIn, Portafolio web | Git, GitHub, LinkedIn, Web portfolio |
| Caso 1: enlace | Mentor y jurado en «Duplas Intergeneracionales 2026» (Desafío Latam y Entel): mi LinkedIn | Mentor and judge at “Duplas Intergeneracionales 2026” (Desafío Latam and Entel): my LinkedIn |
| Caso 1: ruta | `https://www.linkedin.com/in/ffelipecuevasc/` | `https://www.linkedin.com/in/ffelipecuevasc/` |

### Cómo trabajo
| Paso | es-CL | en-US |
|---|---|---|
| 1 | **Conversamos.** En 15 minutos me cuentas quiénes van a aprender y qué necesitan. | **We talk.** In 15 minutes you tell me who will learn and what they need. |
| 2 | **Programa.** Recibes el temario, la duración y el valor. | **Program.** You get the syllabus, length and price. |
| 3 | **Clases.** Con práctica sobre casos cercanos a tu trabajo. | **Classes.** With practice on cases close to your work. |
| 4 | **Cierre.** Entrego el material y revisamos cómo resultó. | **Wrap-up.** I hand over the materials and we review how it went. |

### Preguntas frecuentes
| es-CL | en-US |
|---|---|
| **¿Cómo son las clases?** Remotas y en vivo, por videollamada. | **How are classes delivered?** Remotely and live, by video call. |
| **¿Cuánto dura un curso?** Depende del temario. He dictado desde cursos de 8 horas hasta bootcamps de más de 400. | **How long is a course?** It depends on the syllabus. I have taught everything from 8-hour courses to bootcamps of more than 400 hours. |
| **¿Se necesita acceso a Claude?** En los cursos con Claude, cada participante necesita acceso a Claude o a su API. Lo definimos en la propuesta. | **Do participants need access to Claude?** In courses with Claude, each participant needs access to Claude or its API. We settle this in the proposal. |
| **¿El material queda para los participantes?** Sí, reciben el material del curso. | **Do participants keep the materials?** Yes, they receive the course materials. |
| **¿Cuánto cuesta?** Se cotiza según la duración y la cantidad de participantes. | **How much does it cost?** It is quoted according to length and number of participants. |
