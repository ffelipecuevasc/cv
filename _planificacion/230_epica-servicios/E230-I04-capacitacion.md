# E230-I04 · Página Capacitación
- **Estado:** [ ] Pendiente
- **Épica:** E230 · Servicios · **Prioridad:** P1 · **Tamaño:** S
- **Depende de:** E230-I02 (puede ir antes o después de E230-I03) · **Hallazgos que cierra:** — · **ADR relacionados:** ADR-017, ADR-133, ADR-136, ADR-137
- **Rama:** `servicios`.

> Estados posibles: [ ] Pendiente · [~] En curso · [x] Terminada · [!] Bloqueada

## Objetivo
Publicar con la plantilla de E230-I02 la página **Capacitación** en `es-CL` y `en-US`, con los servicios 10 a 14 del catálogo.

## Contexto y referencias
- Catálogo de `epica.md` (servicios 10 a 14). Felipe pidió «cursos para empresas» (no «corporativos») sobre desarrollo de aplicaciones con Claude y automatización de procesos de negocio con Claude (24-12-2026).
- Respaldo: Instructor (planes SENCE, entre ellos PF1822 «Especialización en Desarrollo con IA Generativa», relatorías para Alun y Vela LATAM, Gtd y Mine-Class, logos de instituciones, ADR-133), Docente y Talento Digital.

## Alcance
- Entrada `capacitacion` en `src/content/services/` y páginas `src/pages/es/servicios/capacitacion.astro` ↔ `src/pages/en/services/training.astro`.
- Para los dos cursos para empresas: modalidad (solo remota y en vivo, decisión de Felipe del 24-12-2026), duración orientativa y temario breve, según lo aprobado en I01.
- Casos reales (de 1 a 3 por servicio) según los textos aprobados: Instructor, Talento Digital y LinkedIn.
- Rótulo, pasos de trabajo y preguntas frecuentes, como las otras dos páginas (ADR-136, `DESIGN.md` 11.16).
- JSON-LD `Service` por servicio (valorar `Course` solo si Felipe publica cursos con fechas; por defecto no); SEO; controles de `verify:seo` para 5 servicios.

## Fuera de alcance
- Inscripción o venta de cursos en línea.
- La agenda propia (E240).

## Tareas
- [ ] **Antes de publicar:** definir en `DESIGN.md` 11.16 dónde van la modalidad (`mode`), la duración (`duration`) y el temario (`syllabus`) de los cursos para empresas. El esquema de E230-I02 ya acepta esos campos, pero la plantilla todavía no los muestra.
- [ ] Datos `capacitacion` y páginas es/en.
- [ ] Temario breve de los dos cursos para empresas, aprobado por Felipe.
- [ ] Controles en `verify:seo` y revisión visual.

## Criterios de aceptación
- [ ] La página existe en `/es/` y `/en/` con paridad y los 5 servicios salen de los datos.
- [ ] Los dos cursos para empresas nombran Claude como herramienta, sin sugerir alianza con Anthropic (ADR-136).
- [ ] `build`, `check`, `lint`, `format:check`, `verify`, `verify:seo` y `check:i18n` sin errores.
- [ ] Cumple la Definition of Done global.

## Cierre obligatorio
- [ ] Actualizar estado en este archivo, en `_planificacion/README.md` y en `00_producto/registro-log.md`
- [ ] Registrar hallazgos nuevos en `auditoria-tecnica.md` y decisiones nuevas en `decisiones.md`
- [ ] Escribir la bitácora en `99_bitacora/`
- [ ] Sugerir mensaje de commit (máx. 200 caracteres)
