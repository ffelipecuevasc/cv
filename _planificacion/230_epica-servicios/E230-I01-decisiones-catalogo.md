# E230-I01 · Decisiones, catálogo y textos de los servicios
- **Estado:** [ ] Pendiente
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
- `ADR-136.md` de esta carpeta: borrador.

## Alcance
- **ADR-136** con estas decisiones (las confirma Felipe):
  - tres páginas, una por categoría, con las rutas de `epica.md`; sin página índice `/es/servicios/` (decidir: 404 o redirección 301 a Desarrollo de Software);
  - identificadores de categoría fijos: `desarrollo`, `ia` y `capacitacion`; E240 los usa para la agenda y el formulario;
  - fuente única de datos: una entrada por categoría en `src/content/services/` con esquema en `content.config.ts` (servicios, a quién va, qué incluye, tecnologías, caso real y preguntas frecuentes, en es/en);
  - llamado a agendar provisorio: botón «Agenda una reunión» hacia la agenda de Contacto y enlace al correo, hasta que E240 ponga la agenda propia en cada página;
  - marca Claude: se nombra en el texto como herramienta con la que Felipe trabaja; se pueden mostrar sus insignias de certificación de Anthropic ya usadas en Educación; sin el logotipo de Claude ni frases de alianza o respaldo;
  - precios: «a cotizar» por defecto, salvo que Felipe decida mostrar precios «desde».
- Textos de las tres páginas en `es-CL` y `en-US`: rótulo, `<h1>`, bajada, nombre y descripción de cada servicio, a quién va, qué incluye (3 a 4 puntos), pasos de trabajo, preguntas frecuentes, títulos y descripciones SEO.
- Nombres de la barra: «Servicios» / «Services»; «Desarrollo de Software» / «Software Development»; «Asesoría de IA» / «AI Consulting»; «Capacitación» / «Training» (propuesta).

## Fuera de alcance
- Código de páginas, componentes y barra (I02 a I05).
- La agenda propia (E240).

## Tareas
- [ ] Verificar el último ADR y el último AT; confirmar o corregir la numeración de `epica.md` (y de E220 y E240 si cambia).
- [ ] Confirmar con Felipe el orden frente a E220 y registrarlo en `registro-log.md`.
- [ ] Confirmar con Felipe: rutas, página índice, precios, nombres de la barra y si los cursos para empresas son dos servicios o uno con dos cursos.
- [ ] Redactar los textos en `es-CL` y `en-US` a partir del catálogo; Felipe valida ambos idiomas (ADR-017).
- [ ] Elegir el caso real que respalda cada servicio (proyecto del portafolio, curso dictado, plan SENCE o artículo) y su enlace interno.
- [ ] Registrar ADR-136 en `decisiones.md` con el texto aprobado.
- [ ] Crear `_planificacion/230_epica-servicios/` con `epica.md` y las fichas de esta carpeta, y sumar la épica a `_planificacion/README.md` y `registro-log.md`.

## Archivos previstos
- Modificar: `_planificacion/00_producto/decisiones.md`, `registro-log.md`, `_planificacion/README.md`.
- Crear: `_planificacion/230_epica-servicios/` (épica y fichas), bitácora `99_bitacora/AAAA-MM-DD_E230-I01.md` con los textos aprobados.

## Criterios de aceptación
- [ ] ADR-136 registrado, con número verificado y estado Aceptada.
- [ ] Textos de las tres páginas aprobados por Felipe en `es-CL` y `en-US`.
- [ ] Cada uno de los 14 servicios tiene un caso real enlazable en el sitio.
- [ ] Solo cambian documentos (`git diff --stat`).
- [ ] Cumple la Definition of Done global.

## Riesgos y notas
- Un texto comercial en inglés que Felipe no valide queda fuera hasta su aprobación.
- Si un servicio no tiene un caso real que mostrar, se reformula o se retira antes de I02.

## Cierre obligatorio
- [ ] Actualizar estado en este archivo, en `_planificacion/README.md` y en `00_producto/registro-log.md`
- [ ] Registrar hallazgos nuevos en `auditoria-tecnica.md` y decisiones nuevas en `decisiones.md`
- [ ] Escribir la bitácora en `99_bitacora/`
- [ ] Sugerir mensaje de commit (máx. 200 caracteres)
