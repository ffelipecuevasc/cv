# E240-I03 · Endpoint de reserva con defensas y evento con Meet
- **Estado:** [x] Terminada (25-12-2026, probada en local; sin encender en producción)
- **Épica:** E240 · Agenda propia con Google Calendar y Meet · **Prioridad:** P0 · **Tamaño:** M
- **Depende de:** E240-I02 · **Hallazgos que cierra:** — · **ADR relacionados:** ADR-035, ADR-083, ADR-084, ADR-085, ADR-139; completa ADR-140; registra ADR-153 (AT-190)
- **Rama:** `agenda`.

> Estados posibles: [ ] Pendiente · [~] En curso · [x] Terminada · [!] Bloqueada

## Objetivo
Recibir una reserva en `POST /api/agenda/reservar`, validarla por completo, crear el evento con enlace de Meet en el calendario de Felipe, invitar a la persona y avisarle a Felipe por correo.

## Alcance
- **Contrato** (JSON, como Contacto): `nombre`, `telefono`, `correo`, `empresa`, `categoria`, `asunto`, `nota` (opcional), `inicio` (UTC), `consentimiento`, `versionPolitica`, `idioma` y `turnstileToken`. Responde `{ ok: true, reunion }` o `{ ok: false, error }` en el idioma del formulario.
- **Orden de controles (ADR-140):**
  1. interruptor `AGENDA_ENABLED`;
  2. tamaño máximo del cuerpo;
  3. campos y largos de `epica.md` (nombre 120, correo 254, empresa 150, asunto 100, nota 1.000, teléfono en formato internacional, correo válido, categoría de la lista);
  4. consentimiento y versión vigente de la política;
  5. Turnstile con Siteverify: exige éxito, acción `agenda` y dominio del sitio (ADR-140);
  6. límite por visitante (mecanismo a elegir: binding de límite de solicitudes de Workers u otro; se verifica que el plan lo permita);
  7. el horario cumple las reglas del módulo de I02;
  8. revisión final con `freebusy.query` justo antes de crear el evento;
  9. creación del evento.
- **Evento:** título «Reunión 15 min · <categoría> · <empresa>», descripción con asunto, nombre, teléfono, correo, empresa, nota, idioma y la evidencia del consentimiento (fecha, hora y versión); la persona como invitada; `conferenceDataVersion=1` con `createRequest` y un `requestId` nuevo; `sendUpdates=all`.
- **Tope diario (ADR-140):** como máximo 4 reservas nuevas por día de creación (hora de Chile). No hay base de datos: se verifica cómo contarlas en el calendario con el alcance de ADR-139 y qué pasa con dos solicitudes simultáneas.
- **HTML (ADR-140):** el HTML que venga en los campos se neutraliza antes de escribirlo en el evento.
- **Aviso a Felipe:** correo con los datos de la reserva por el mismo canal de Contacto (`contact.ts`).
- **Una reserva vigente por correo** (propuesta): se guarda una huella del correo en las propiedades privadas del evento y se rechaza una segunda reserva futura con el mismo correo; se verifica en la iteración que el alcance de ADR-139 permite consultarla.
- **Registros:** solo códigos de error; nunca datos personales, tokens ni respuestas completas de Google.

## Fuera de alcance
- Un código de verificación por correo para la persona: se evalúa solo si las pruebas de I06 muestran abuso y si el canal de correo del Worker puede escribir a direcciones externas (por verificar; se anota como AT si no).
- La interfaz (I05).

## Tareas
- [x] Completar ADR-140.
- [x] Validación compartida de campos (los mismos límites que usará el formulario).
- [x] Turnstile (éxito, acción `agenda` y dominio) y límite por visitante.
- [x] Tope de 4 reservas nuevas por día y neutralización de HTML (ADR-140).
- [x] Revisión final del horario y creación del evento con Meet.
- [x] Correo a Felipe.
- [x] Pruebas de cada rechazo (campo faltante, largo excedido, teléfono o correo inválido, categoría falsa, sin consentimiento, Turnstile inválido, horario fuera de reglas, horario recién tomado, agenda apagada).

## Cambios aprobados sobre este alcance (25-12-2026, ADR-140)
- El evento **no** lleva datos del visitante a la vista: reemplaza el punto «Evento» (opción «A+»).
- El límite por visitante y las reglas de horario van antes de Turnstile.
- El reintento ante error de red no se aplica a la creación del evento.
- La respuesta de error suma `estado`, como la disponibilidad.

## Archivos previstos
- Crear: `src/worker/agenda/booking.ts`, `src/worker/agenda/validation.ts`.
- Modificar: `src/worker/index.ts`, `src/worker/agenda/google.ts`; `src/worker/contact.ts` solo para reutilizar el envío de correo sin cambiar su contrato.

## Criterios de aceptación
- [x] Una reserva válida crea el evento con Meet, la persona recibe la invitación de Google y Felipe recibe el correo.
- [x] Cada caso de rechazo devuelve su error en es y en, sin crear nada.
- [x] Ninguna reserva entra sin Turnstile válido ni consentimiento.
- [x] Los registros no contienen datos personales ni tokens.
- [x] Cumple la Definition of Done global.

## Cierre obligatorio
- [x] Actualizar estado en este archivo, en `_planificacion/README.md` y en `00_producto/registro-log.md`
- [x] Registrar hallazgos nuevos en `auditoria-tecnica.md` y decisiones nuevas en `decisiones.md`
- [x] Escribir la bitácora en `99_bitacora/`
- [x] Sugerir mensaje de commit (máx. 200 caracteres)
