# E240 · Agenda propia con Google Calendar y Meet
- **Prioridad de la épica:** P1 · **Estado:** [x] Terminada (27-12-2026; I01 a I07 terminadas entre el 24 y el 27-12-2026. Cerrada por decisión de Felipe con el lector de pantalla como pendiente explícito)
- **Redactada:** 24-12-2026 por Claude (chat del proyecto), a pedido de Felipe, sobre `main` en `322947f`. Numeración de ADR y AT **tentativa** (ver «Numeración»).

> Estados posibles: [ ] Pendiente · [~] En curso · [x] Terminada · [!] Bloqueada

## Objetivo
Que cualquier persona agende una reunión de 15 minutos con Felipe desde cada página de servicio de E230 (Desarrollo de Software, Asesoría de IA y Capacitación), con su propio formulario, y reciba la invitación de Google Calendar con un enlace de Google Meet. Sin Calendly, sin pagar un plan y sin scripts de terceros en el navegador. Si la agenda funciona bien, se replica en Contacto y se retira Calendly (I07).

## Por qué existe (contexto)
- Decisión de Felipe (23-12-2026): construir la agenda propia en lugar de pagar Calendly Standard, porque el plan gratis de Calendly permite un solo tipo de evento y Felipe quiere una agenda por servicio.
- La agenda es también un caso real de desarrollo full stack que Felipe puede mostrar en su propio menú Desarrollo de Software.

## Hechos verificados (23-12-2026)
| Tema | Hecho | Fuente |
|---|---|---|
| Modo personal de Google | Un proyecto creado en modo personal queda restringido a la cuenta que lo crea, no necesita verificación de la app y no tiene el vencimiento de 7 días de los tokens de prueba. La elección es definitiva para el proyecto | support.google.com/cloud/answer/15544987 |
| Apps sin verificar | Fuera del modo personal, una app sin verificar con alcances sensibles muestra una advertencia y tiene tope de 100 usuarios nuevos | support.google.com/cloud/answer/7454865 |
| Tokens | Un token de actualización puede dejar de servir si se revoca el acceso, si pasa 6 meses sin uso o si la cuenta supera su límite de tokens vigentes | developers.google.com/identity/protocols/oauth2 |
| Disponibilidad | `freebusy.query` devuelve los rangos ocupados de cada calendario; alcances posibles: `calendar.freebusy`, `calendar.events.freebusy`, `calendar.readonly` o `calendar` | developers.google.com/calendar/api/v3/reference/freebusy/query |
| Crear evento con Meet | `events.insert` con `conferenceDataVersion=1` y `conferenceData.createRequest` genera una conferencia nueva; `sendUpdates=all` envía la invitación a todos los invitados. Alcances posibles: `calendar`, `calendar.events`, `calendar.app.created` o `calendar.events.owned` | developers.google.com/calendar/v3/reference/events/insert |
| Meet en cuenta personal | Google lista `hangoutsMeet` como tipo de conferencia, pero **no dice qué tipo de cuenta lo permite**. Los alcances usados no permiten leer los tipos del calendario, así que se probó creando un evento. **Verificado en I01:** la cuenta Gmail personal de Felipe entrega el enlace de Meet | developers.google.com/calendar/api/guides/create-events |
| Cuenta de servicio | Accede a calendarios sin credenciales de usuario solo con delegación de dominio de Workspace: no sirve con Gmail personal | developers.google.com/workspace/calendar/api/concepts/domain |
| Calendly | El plan gratis permite un tipo de evento activo; Standard cuesta US$10 por usuario al mes pagando el año (copia de la página de precios del 27-10-2026) | calendly.com/blog/calendly-free-scheduling-features; calendly.com/pricing |
| Workers Free | 10 ms de CPU por invocación; esperar la red no cuenta | developers.cloudflare.com (ya citado en E220) |

## Reglas de la agenda (de Felipe, 23-12-2026)
- **Duración:** 15 minutos.
- **Días:** solo lunes, miércoles y viernes.
- **Horario:** solo en la mañana, entre 8:00 y 11:00. El último inicio es a las 10:45, así que hay 12 horarios por día (8:00, 8:15 … 10:45).
- **Cuenta:** el calendario es de una cuenta Gmail personal (Felipe, 24-12-2026).
- **Zona horaria:** hora de Chile continental (`America/Santiago`). La agenda calcula el desfase de cada fecha (Chile cambia de hora en abril y septiembre), nunca un desfase fijo.
- **Aviso mínimo (2 días para que Felipe revise su agenda):** el primer día reservable es el primer lunes, miércoles o viernes que cae en «hoy + 2 días» o después, según la fecha de Chile:

| Si la persona entra un… | Primer día que puede elegir |
|---|---|
| lunes | miércoles |
| martes | viernes (ejemplo de Felipe) |
| miércoles | viernes |
| jueves | lunes |
| viernes | lunes |
| sábado | lunes |
| domingo | miércoles |

- **Tope de anticipación:** hoy + 28 días, como el ejemplo de Felipe (entrando el miércoles 23-12-2026, el último día es el miércoles 20-01-2027). Se descartó el mes calendario (ADR-139).
- **Ocupado:** un horario no se ofrece si se cruza con cualquier evento ocupado del calendario de Felipe. Los feriados (por ejemplo el viernes 01-01-2027) quedan fuera si Felipe los bloquea en su calendario como «Ocupado». **Desde el 26-12-2026 (ADR-154):** no se exige bloquear los feriados.
- **Calendario compartido:** las tres agendas escriben en el mismo calendario; un horario tomado desde una página desaparece en las otras.
- **Reagendar:** Felipe le escribe por correo a la persona si necesita mover la reunión. La persona puede rechazar la invitación desde su correo.

## Formulario (de Felipe, 23-12-2026)
Todos obligatorios salvo la nota. Se valida en el navegador **y** en el servidor, con mensajes en es/en.

| Campo | Regla |
|---|---|
| Nombre | Texto, máx. 120 caracteres (igual que Contacto) |
| Teléfono | Formato internacional de cualquier país: «+» y código de país, entre 8 y 15 dígitos en total (E.164); se aceptan espacios, guiones, puntos y paréntesis, que se quitan al validar. Sin librería (ADR-139) |
| Correo | Validado con el mismo criterio de Contacto, máx. 254 caracteres |
| Empresa | Texto, máx. 150 caracteres |
| Categoría | Fija según la página (`desarrollo`, `ia` o `capacitacion`, ADR-136) y **visible** como campo de solo lectura con su nombre («Capacitación»); en Contacto, «General» (`general`, ADR-143); el servidor solo acepta esos cuatro valores |
| Asunto | Texto, máx. 100 caracteres |
| Nota o mensaje | Opcional, máx. 1.000 caracteres |
| Consentimiento | Casilla obligatoria con la versión vigente de la política (ADR-035) |
| Turnstile | Obligatorio, con una acción propia para la agenda |

Empresa, asunto y nota muestran un contador de caracteres.

## Alcance
- Endpoints nuevos en el Worker existente (`src/worker/`, ADR-084 y ADR-085): `/api/agenda/disponibilidad` y `/api/agenda/reservar`, con `fetch` directo a la API de Google Calendar, **sin SDK ni dependencias nuevas**.
- Módulo de reglas en TypeScript puro, con pruebas automáticas.
- Evento en el calendario de Felipe con enlace de Meet e invitación a la persona; aviso por correo a Felipe con el mismo canal de Contacto.
- Componente de agenda en TypeScript puro (sin React), accesible por teclado, en las tres páginas de servicio, en el ancla `#agenda` de E230.
- Política de privacidad con sección y versión nuevas.
- Defensas: Turnstile, límite por visitante, revisión final del horario, interruptor de apagado y tamaños máximos.
- I07 (opcional, cuando Felipe apruebe la agenda en producción): la misma agenda en Contacto y retiro de Calendly.

## Fuera de alcance
- Cuentas de usuario, inicio de sesión con Google para los visitantes, pagos.
- Reagendar o cancelar desde el sitio (la persona responde la invitación; Felipe escribe por correo).
- Recordatorios propios por correo (Google avisa a quien usa Google Calendar).
- Base de datos propia: la reserva vive solo como evento en el calendario de Felipe.
- Otros calendarios, coanfitriones o salas.

## Dependencias
- **E230:** las páginas de servicio, sus categorías y el ancla `#agenda` (E230-I02). E240 puede empezar I01 a I04 en paralelo, pero I05 necesita E230-I02.
- Reutiliza: `src/worker/contact.ts` (validación, Turnstile, mensajes es/en, correo a Felipe), Turnstile y su widget (ADR-083, AT-100), CSP (ADR-092), política de privacidad (ADR-035, ADR-083, ADR-087, ADR-099).
- Precondiciones de Felipe (I01): proyecto de Google Cloud en modo personal, autorización única de su cuenta y secretos en Cloudflare, incluido el interruptor `AGENDA_ENABLED` (secreto del panel, no variable).
- **Rama:** `agenda`, creada por Felipe desde `main` (E230 ya está en `main`).
- **E220** queda en pausa hasta cerrar E240 (Felipe, 24-12-2026).

## Iteraciones
| ID | Iteración | Prioridad | Tamaño | Depende de | Estado |
|---|---|---|---|---|---|
| [E240-I01](E240-I01-prueba-google-reglas.md) | Prueba técnica con Google, reglas y cuenta | P0 | S | — | [x] Terminada |
| [E240-I02](E240-I02-reglas-disponibilidad.md) | Módulo de reglas y endpoint de disponibilidad | P0 | M | E240-I01 | [x] Terminada |
| [E240-I03](E240-I03-reserva-defensas.md) | Endpoint de reserva con defensas y evento con Meet | P0 | M | E240-I02 | [x] Terminada |
| [E240-I04](E240-I04-privacidad.md) | Privacidad y consentimiento de la agenda | P0 | S | E240-I01 | [x] Terminada |
| [E240-I05](E240-I05-interfaz-agenda.md) | Interfaz de la agenda en las tres páginas de servicio | P1 | L | E240-I03, E240-I04, E230-I02 | [x] Terminada |
| [E240-I06](E240-I06-pruebas-salida.md) | Pruebas de abuso, verificación y salida a producción | P0 | M | E240-I05 | [x] Terminada |
| [E240-I07](E240-I07-contacto-sin-calendly.md) | Contacto con la agenda propia y retiro de Calendly (opcional) | P1 | M | E240-I06 | [x] Terminada |

**Orden:** I01 prueba que Google crea el Meet con la cuenta de Felipe antes de construir nada: si no lo crea, la épica se replantea sin costo. I02 y I03 levantan el servidor. I04 deja listas las reglas de datos. I05 construye la interfaz. I06 intenta romper todo antes de publicar. I07 solo con el visto bueno de Felipe sobre la agenda en producción.

## Numeración (tentativa, a confirmar)
Sigue a E230 (ADR-136 a ADR-138). ADR-139 está Aceptada desde el 24-12-2026; E220 corre su numeración desde ADR-144.

| Número | Tema | Iteración |
|---|---|---|
| ADR-139 | Agenda propia: arquitectura (Worker, `fetch` sin SDK, modo personal de Google, alcances mínimos, secretos, interruptor) y reglas de horario | I01 |
| ADR-140 | Defensas de la disponibilidad y de la reserva: límite por visitante, caché única, tope diario, HTML, Turnstile, orden de controles y revisión final del horario | I02 (se completa en I03) |
| ADR-141 | Tratamiento de datos de la agenda y versión nueva de la política | I04 |
| ADR-142 | Composición de la agenda y del formulario (`DESIGN.md` 7 y 11) | I05 |
| ADR-143 | Contacto con la agenda propia y retiro de Calendly (sustituye en parte a ADR-083 y ADR-092) | I07 |
| ADR-153 | Correo a Felipe en segundo plano y con un solo intento (sustituye en parte a ADR-140; fuera del tramo reservado) | I03 |
| ADR-154 | Los feriados no se bloquean (sustituye la precondición de I02 e I06) | I06 |

## Criterios de aceptación de la épica
- [x] Cada página de servicio tiene su agenda, con la categoría visible y fija. (Las 6 páginas en producción, 26-12-2026.)
- [x] Solo se ofrecen lunes, miércoles y viernes, de 8:00 a 10:45 (inicios), en bloques de 15 minutos, con el aviso mínimo y el tope de las reglas, y nunca un horario ocupado. (Producción, 26-12-2026: 12 días del 28-12 al 22-01 con 12 horarios; lo ocupado, con las pruebas automáticas y la prueba real en local.)
- [x] Al reservar, el evento aparece en el calendario de Felipe con enlace de Meet y la persona recibe la invitación de Google en su correo. (Reserva real en producción; enlace de Meet comprobado con la captura del evento en el calendario de Felipe, 26-12-2026.)
- [x] Todos los campos se validan en el navegador y en el servidor; ninguna reserva entra sin Turnstile válido ni consentimiento.
- [x] Las credenciales de Google viven solo como secretos del Worker; nunca llegan al navegador ni al repositorio.
- [x] Un interruptor apaga la agenda sin desplegar código, y la página ofrece entonces el correo como alternativa. (Probado en local en I05 e I06. En producción, el 25-12-2026, después de publicar y antes de encender, la disponibilidad respondió «apagada»: curl de Felipe.)
- [x] Ningún script de terceros nuevo en el navegador; PageSpeed de las páginas de servicio sin regresión (ADR-015). (Turnstile, ya usado en Contacto, se descarga recién al usar el formulario.)
- [x] La política de privacidad describe el tratamiento y sube de versión. (Publicada: versión 2026-12-25, comprobada en producción el 26-12-2026.)
- [ ] Accesible por teclado y lector de pantalla; sin JavaScript, la página ofrece el correo. **No cumplido del todo: el lector de pantalla real no se probó** (teclado y sin JavaScript, probados en I05 y en I07). Pendiente explícito al cerrar la épica (decisión de Felipe, 27-12-2026).
- [x] Todas las iteraciones terminadas, con la Definition of Done global. (I07 terminada el 27-12-2026.)

## Cierre (27-12-2026)
Felipe decidió cerrar la épica con el **lector de pantalla como pendiente explícito**: el criterio queda sin marcar. Tampoco se probaron Safari ni Firefox. Resumen, pendientes y hallazgos abiertos en `99_bitacora/2026-12-27_E240-cierre.md`; guía de mantención en `99_bitacora/2026-12-25_E240-I06.md`.

## Riesgos
- **Meet con cuenta personal:** despejado en I01 (24-12-2026): la API entrega el enlace. Si Google dejara de hacerlo, Felipe decide (Calendly Standard o un plan de Google).
- **Abuso de invitaciones:** alguien podría usar la agenda para mandar invitaciones de Google a correos ajenos. Se contiene con Turnstile, límite por visitante y, si hace falta, una reserva vigente por correo; un código de verificación por correo depende de que el canal de correo del Worker pueda escribir a direcciones externas (por verificar en I03).
- **Token de Google:** si Felipe revoca el acceso o pasan 6 meses sin uso, la agenda deja de crear eventos; el Worker responde con un error claro y la página ofrece el correo. I06 deja documentado cómo autorizar de nuevo.
- **Dos reservas al mismo horario:** se revisa la disponibilidad justo antes de crear el evento; el riesgo que queda es de segundos y Felipe lo resuelve por correo.
- **Zona horaria:** la persona ve los horarios en su hora local y en la de Chile; un error de desfase se prueba con fechas a ambos lados de los cambios de hora de Chile.
- **Datos personales en el calendario:** nombre, teléfono, correo, empresa, asunto y nota quedan en el evento. La política dice que Felipe los guarda 6 meses después de la reunión y los borra a mano (ADR-141, BL-11).
