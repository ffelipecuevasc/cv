# E230-I01 · Decisiones, catálogo y textos de los servicios
- **Estado:** [x] Terminada (24-12-2026)
- **Épica:** E230 · Servicios · **Prioridad:** P0 · **Tamaño:** S (solo documentos y textos)
- **Depende de:** — · **Hallazgos que cierra:** — · **ADR relacionados:** ADR-008, ADR-017, ADR-020, ADR-025, ADR-033, ADR-036, ADR-047, ADR-083, ADR-128; registra ADR-136 (tentativo)
- **Rama:** `servicios`, creada desde `main` por Felipe; nunca se trabaja en `main`.
- **Redactada por:** Claude (chat del proyecto), a pedido de Felipe, 24-12-2026, sobre `main` en `322947f`.

> Estados posibles: [ ] Pendiente · [~] En curso · [x] Terminada · [!] Bloqueada

## Objetivo
Dejar firmes, antes de escribir código, las reglas de la sección Servicios: rutas, estructura de datos, textos de los 14 servicios en `es-CL` y `en-US`, llamado a agendar provisorio y uso de la marca Claude. Registrar ADR-136.

## Contexto y referencias
- `epica.md`: catálogo aprobado por Felipe el 24-12-2026.
- `DESIGN.md` 2.1 (barra, restricción cerrada), 7 (componentes), 11 (composición por página).
- `src/i18n/routes.ts` (mapa de rutas equivalentes, ADR-020 y ADR-047), `src/i18n/ui.ts` (diccionario), `src/components/layout/nav-items.ts`.
- `src/content.config.ts` y las colecciones existentes (por ejemplo `src/content/portfolio/page.json`).
- Contacto: `src/components/contact/CalendlyPanel.astro` (agenda actual, ADR-083) y `src/data/contact.ts`.
- Respaldo de cada servicio en el sitio: portafolio (Desarrollador), relatorías y planes SENCE (Instructor), docencia (Docente), certificaciones (Educación) y el artículo de la SKILL especs (Recursos).
- ADR-136 en `decisiones.md`: registrado en estado Propuesta.

## Decisiones de Felipe (24-12-2026)
1. E230 parte ya, en paralelo con E220-I01 (rama `e220-i01`, sin merge). Después va E240. E230 y E240 salen a `main` como dicen sus fichas y luego Felipe lleva `main` a `e220-i01`.
2. Ruta española `/es/servicios/desarrollo-software/`. Las demás rutas y los nombres de la barra no cambian. `/es/servicios/` y `/en/services/` quedan en 404.
3. Precios: «a cotizar».
4. Cursos para empresas: dos servicios (14 en total).
5. Las 3 páginas llevan rótulo, pasos de trabajo (3 a 4) y preguntas frecuentes (3 a 5).
6. Cada servicio lleva de 1 a 3 casos reales y su franja muestra la descripción.
7. Felipe trabaja solo en remoto: no se ofrece modalidad presencial.
8. Tarjeta estática: «Horario de reuniones» / «Meeting hours»; el horario coincide con su Calendly.

## Alcance
- **ADR-136** con estas decisiones:
  - tres páginas, una por categoría, con las rutas de `epica.md`; sin página índice: `/es/servicios/` y `/en/services/` quedan en 404;
  - identificadores de categoría fijos: `desarrollo`, `ia` y `capacitacion`; E240 los usa para la agenda y el formulario;
  - fuente única de datos: una entrada por categoría en `src/content/services/` con esquema en `content.config.ts` (servicios, a quién va, qué incluye, tecnologías, caso real y preguntas frecuentes, en es/en);
  - llamado a agendar provisorio: botón «Agenda una reunión» hacia la agenda de Contacto y enlace al correo, hasta que E240 ponga la agenda propia en cada página;
  - marca Claude: se nombra en el texto como herramienta con la que Felipe trabaja; se pueden mostrar sus insignias de certificación de Anthropic ya usadas en Educación; sin el logotipo de Claude ni frases de alianza o respaldo;
  - precios: «a cotizar».
- Textos de las tres páginas en `es-CL` y `en-US`: rótulo, `<h1>`, bajada, nombre y descripción de cada servicio, a quién va, qué incluye (3 a 4 puntos), pasos de trabajo, preguntas frecuentes, títulos y descripciones SEO.
- Nombres de la barra: «Servicios» / «Services»; «Desarrollo de Software» / «Software Development»; «Asesoría de IA» / «AI Consulting»; «Capacitación» / «Training».

## Fuera de alcance
- Código de páginas, componentes y barra (I02 a I05).
- La agenda propia (E240).

## Tareas
- [x] Verificar el último ADR y el último AT; confirmar o corregir la numeración de `epica.md` (y de E220 y E240 si cambia).
- [x] Confirmar con Felipe el orden frente a E220 y registrarlo en `registro-log.md`.
- [x] Confirmar con Felipe: rutas, página índice, precios, nombres de la barra y si los cursos para empresas son dos servicios o uno con dos cursos.
- [x] Redactar los textos en `es-CL` y `en-US` a partir del catálogo; Felipe valida ambos idiomas (ADR-017).
- [x] Elegir el caso real que respalda cada servicio (proyecto del portafolio, curso dictado, plan SENCE o artículo) y su enlace interno.
- [x] Registrar ADR-136 en `decisiones.md` con el texto aprobado.
- [x] Crear `_planificacion/230_epica-servicios/` con `epica.md` y las fichas de esta carpeta, y sumar la épica a `_planificacion/README.md` y `registro-log.md`.

## Archivos previstos
- Modificar: `_planificacion/00_producto/decisiones.md`, `registro-log.md`, `_planificacion/README.md`.
- Crear: `_planificacion/230_epica-servicios/` (épica y fichas), bitácora `99_bitacora/AAAA-MM-DD_E230-I01.md` con los textos aprobados.

## Criterios de aceptación
- [x] ADR-136 registrado, con número verificado y estado Aceptada.
- [x] Textos de las tres páginas aprobados por Felipe en `es-CL` y `en-US`.
- [x] Cada uno de los 14 servicios tiene de 1 a 3 casos reales enlazables.
- [x] Solo cambian documentos (`git diff --stat`).
- [x] Cumple la Definition of Done global.

## Riesgos y notas
- Un texto comercial en inglés que Felipe no valide queda fuera hasta su aprobación.
- Si un servicio no tiene un caso real que mostrar, se reformula o se retira antes de I02.

## Cierre obligatorio
- [x] Actualizar estado en este archivo, en `_planificacion/README.md` y en `00_producto/registro-log.md`
- [x] Registrar hallazgos nuevos en `auditoria-tecnica.md` y decisiones nuevas en `decisiones.md`
- [x] Escribir la bitácora en `99_bitacora/`
- [x] Sugerir mensaje de commit (máx. 200 caracteres)
