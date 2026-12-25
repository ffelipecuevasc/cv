# E240-I04 · Privacidad y consentimiento de la agenda
- **Estado:** [ ] Pendiente
- **Épica:** E240 · Agenda propia con Google Calendar y Meet · **Prioridad:** P0 · **Tamaño:** S
- **Depende de:** E240-I01 · **Hallazgos que cierra:** — · **ADR relacionados:** ADR-035, ADR-083, ADR-087, ADR-099, ADR-131; registra ADR-141 (tentativo)
- **Rama:** `agenda`.

> Estados posibles: [ ] Pendiente · [~] En curso · [x] Terminada · [!] Bloqueada

## Objetivo
Que la política de privacidad describa el tratamiento de los datos de la agenda y suba de versión, y que el formulario exija el consentimiento.

## Alcance
- Sección nueva «Agenda de reuniones» en `src/content/privacy/page.json` (es/en): qué datos se piden (nombre, teléfono, correo, empresa, categoría, asunto y nota), para qué (coordinar y realizar la reunión), dónde quedan (un evento en el Google Calendar de Felipe, con la invitación de Google en el correo de la persona), quién más los trata (Google, con enlace a su política), cuánto tiempo los guarda Felipe (lo decide en esta iteración) y cómo pedir que se borren.
- Versión nueva de la política en la constante única (`src/data/privacy-policy.ts`, ADR-083).
- Texto de la casilla de consentimiento de la agenda, en es y en.
- Calendly sigue en la política mientras Contacto lo use (hasta I07).
- Revisar la fecha de vigencia de la Ley 21.719 con BL-08 (pendiente anotado en E220: la Ley 21.855 la posterga al 15-10-2027 según Garrigues; confirmar en el Diario Oficial).

- **`DESIGN.md` 11.14 cambiará (anotado en I01, 24-12-2026):** hoy fija 9 secciones y su orden; con «Agenda de reuniones» serán 10. También nombra los enlaces a terceros (Cloudflare, Calendly y GitHub), donde se sumaría Google. Definir la posición de la sección y dejar el bloque exacto en la bitácora para que lo aplique Felipe.

## Tareas
- [ ] Registrar ADR-141.
- [ ] Felipe decide el plazo de conservación de los eventos.
- [ ] Redactar la sección y la casilla; Felipe valida es y en (ADR-017).
- [ ] Subir la versión de la política y comprobar que Contacto envía la versión nueva.

## Criterios de aceptación
- [ ] La política publicada describe la agenda y muestra la versión nueva en es y en.
- [ ] El endpoint de I03 rechaza una reserva con una versión de política distinta de la vigente.
- [ ] Cumple la Definition of Done global.

## Cierre obligatorio
- [ ] Actualizar estado en este archivo, en `_planificacion/README.md` y en `00_producto/registro-log.md`
- [ ] Registrar hallazgos nuevos en `auditoria-tecnica.md` y decisiones nuevas en `decisiones.md`
- [ ] Escribir la bitácora en `99_bitacora/`
- [ ] Sugerir mensaje de commit (máx. 200 caracteres)

## Nota de E240-I03 (25-12-2026)
- La política debe decir que el evento del calendario de Felipe guarda nombre, teléfono, empresa, categoría, asunto, nota, idioma y la evidencia del consentimiento como propiedades privadas (no visibles en la invitación), además del correo como invitado, y que Felipe recibe los mismos datos por correo (ADR-140).
- Mientras la política no describa la agenda, `AGENDA_ENABLED` sigue en `false`.
- La persona invitada ve como organizador la dirección de Gmail de la cuenta del calendario (observado por Felipe en la prueba local de E240-I03, 25-12-2026): tenerlo presente al redactar la política.
