# E240-I05 · Interfaz de la agenda en las tres páginas de servicio
- **Estado:** [x] Terminada (25-12-2026)
- **Épica:** E240 · Agenda propia con Google Calendar y Meet · **Prioridad:** P1 · **Tamaño:** L
- **Depende de:** E240-I03, E240-I04 y E230-I02 (ancla `#agenda`) · **Hallazgos que cierra:** — · **ADR relacionados:** ADR-005, ADR-015, ADR-063, ADR-083, ADR-092, ADR-129, ADR-134, ADR-136, ADR-137; registra ADR-142 (tentativo)
- **Rama:** `agenda`.

> Estados posibles: [ ] Pendiente · [~] En curso · [x] Terminada · [!] Bloqueada

## Objetivo
Poner en cada página de servicio una agenda propia en TypeScript puro, sin React, donde la persona elige día y horario, completa el formulario con la categoría ya fijada y recibe la confirmación.

## Composición propuesta (la confirma Felipe en la revisión; va en ADR-142)
1. **Elegir día:** días disponibles agrupados por semana (solo lunes, miércoles y viernes con horarios libres), como grupo de botones de radio nativos.
2. **Elegir horario:** los horarios libres del día como botones de radio, en la hora local de la persona y, al lado, la hora de Chile («9:15 en Santiago»).
3. **Formulario:** nombre, teléfono, correo, empresa, **categoría visible y fija** (campo de solo lectura con el nombre de la página, por ejemplo «Capacitación»), asunto, nota opcional, consentimiento y Turnstile; contadores en empresa, asunto y nota; errores junto a cada campo.
4. **Confirmación:** día y hora, enlace a la invitación que Google envió al correo, y el aviso de que Felipe puede escribir para reagendar.

## Alcance
- **Tarjeta de reserva de la cabecera (E230-I02):** llenar la tarjeta tipo invitación con el próximo día libre, sus horarios y los botones de día anterior y siguiente; el botón «Agendar a las …» lleva a `#agenda` con ese día y horario ya elegidos. Usa el mismo alto que dejó I02.
- Componente `src/components/services/Agenda.astro` y su script `src/scripts/agenda.ts`, en el ancla `#agenda` de las tres páginas, con la categoría de cada página.
- **Mejora progresiva:** sin JavaScript o con la agenda apagada, la sección muestra el correo y el enlace a Contacto; el resto de la página no cambia.
- **Rendimiento:** el script se carga solo en las páginas de servicio; la disponibilidad se pide al acercarse la sección a la pantalla o al pulsar «Ver horarios» (se decide en la revisión); alto reservado para que no haya CLS.
- **Turnstile** con la acción `agenda`, cargado como en Contacto (ADR-083).
- **CSP:** sin orígenes nuevos (la API es del mismo sitio y Turnstile ya está permitido); si hiciera falta un cambio, el bloque exacto va a Felipe (ADR-033).
- **Accesibilidad:** todo con teclado, foco visible, `aria-live` para cargas y errores, etiquetas reales, sin depender del color.
- **Movimiento:** nada nuevo fuera de lo que permite `DESIGN.md` 8; respeta `prefers-reduced-motion`.
- Controles en `verify:seo`: la sección `#agenda` existe en las 3 páginas por idioma con su categoría, y el formulario tiene los campos obligatorios y sus `maxlength`.
- Bloques de `DESIGN.md` 7 y 11 en la bitácora, para que los aplique Felipe.

- **Por definir antes de programar la tarjeta (anotado en I01, 24-12-2026):** hay 12 horarios por día y la tarjeta muestra 4 (`DESIGN.md` 7.16): falta decidir cuáles. También en qué zona horaria: el pie de la tarjeta dice «hora de Chile», y la composición de esta ficha muestra la hora local de la persona junto a la de Chile.

## Fuera de alcance
- Contacto (I07).
- Reagendar o cancelar desde el sitio.

## Tareas
- [x] Registrar ADR-142 con la composición aprobada.
- [x] Componente y script, con los mismos límites de campos que el servidor.
- [x] Carga de disponibilidad y estado de «cargando», «sin horarios» y «agenda apagada».
- [x] Envío, errores por campo y confirmación (con respuestas simuladas).
- [x] Revisión visual en local: es/en, claro y oscuro, 360 a 1.920 px, teclado, sin JavaScript, reduced motion.

## Criterios de aceptación
- [x] En las tres páginas la persona puede reservar de punta a punta con teclado. (Prueba local de Felipe; las tres comparten componente.)
- [x] La categoría se ve en el formulario y no se puede cambiar; el servidor la recibe correcta.
- [x] Sin JavaScript, la sección ofrece el correo y Contacto.
- [x] Sin CLS y sin scripts de terceros nuevos. **Con una excepción aceptada por Felipe (25-12-2026):** al rechazar una reserva vuelve el formulario y queda CLS de 0,17 a 0,90 (ADR-142). Sin CLS al cargar ni al confirmar.
- [x] `build`, `check`, `lint`, `format:check`, `verify`, `verify:seo` y `check:i18n` sin errores.
- [x] Cumple la Definition of Done global, con esa excepción al punto de Core Web Vitals.

## Cierre obligatorio
- [x] Actualizar estado en este archivo, en `_planificacion/README.md` y en `00_producto/registro-log.md`
- [x] Registrar hallazgos nuevos en `auditoria-tecnica.md` y decisiones nuevas en `decisiones.md`
- [x] Escribir la bitácora en `99_bitacora/`
- [x] Sugerir mensaje de commit (máx. 200 caracteres)

## Nota de E240-I03 (25-12-2026)
- El formulario reutiliza `src/worker/agenda/validation.ts` (`BOOKING_LIMITS`, `fieldError`, `normalizePhone`).
- Pedir un token de Turnstile nuevo, con la acción `agenda`, después de **cada** intento: el token se gasta aunque la respuesta sea `ocupado`, `tope` o `duplicada`.
- Tratar `incierto` aparte: no invitar a reintentar. Si `reunion.meet` es `null`, mostrar `reunion.aviso`.

## Nota de E240-I04 (25-12-2026, ADR-141)
- **Turnstile:** cargarlo como en Contacto, al hacer foco en el formulario o al enviar. Con la interfaz lista, unir la frase en `src/content/privacy/page.json` (sección `turnstile`): «En los dos formularios se carga cuando haces foco en él o lo envías», en es y en, antes de publicar.
- **Casilla:** texto en `bookingForm` de `src/i18n/ui.ts`, con enlace a la política (se sugiere el ancla `#agenda`). Cuidar que abrir el enlace no borre lo escrito.
- **Versión:** enviar `versionPolitica` con `PRIVACY_POLICY_VERSION`; no escribir la fecha en otro archivo.
- **Navegador:** la política no declara nada guardado por la agenda. Si la interfaz guarda algo, o suma un tercero, cambia el texto y la versión.

## Estado al 25-12-2026
- Felipe probó en local y pasó; pidió la confirmación como invitación compacta (`0b06267`) y después la tarjeta «Reservando tu reunión…», ya hecha.
- **Cerrada:** Felipe probó en local la tarjeta «Reservando» (reserva real, duplicada, 360 px y tema oscuro), aplicó `DESIGN.md` (`04260de`) y aceptó el CLS al rechazar. AT-192 cerrado.
- Detalle y bloques de `DESIGN.md` en `99_bitacora/2026-12-25_E240-I05.md`.
