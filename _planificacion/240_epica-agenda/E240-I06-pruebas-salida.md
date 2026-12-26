# E240-I06 · Pruebas de abuso, verificación y salida a producción
- **Estado:** [~] En curso (fases 1 y 2 cerradas el 25-12-2026; falta publicar y la fase 3)
- **Épica:** E240 · Agenda propia con Google Calendar y Meet · **Prioridad:** P0 · **Tamaño:** M
- **Depende de:** E240-I05 · **Hallazgos que cierra:** — · **ADR relacionados:** ADR-015, ADR-033, ADR-124, ADR-139 a ADR-142
- **Rama:** `agenda`.

> Estados posibles: [ ] Pendiente · [~] En curso · [x] Terminada · [!] Bloqueada

## Objetivo
Intentar romper la agenda antes de publicarla, encenderla en producción y medir.

## Alcance
- **Pruebas de abuso** en local: envíos sin Turnstile, con token repetido, campos al límite y por encima, categoría inventada, horario fuera de reglas o ya tomado, dos reservas casi simultáneas al mismo horario, varias reservas con el mismo correo, ráfagas desde un mismo visitante, cuerpo enorme, contenido con HTML o scripts en los campos (el evento y el correo los muestran como texto).
- **Defensas de ADR-140 (las cinco se prueban):** límite por visitante; caché única que ignora los parámetros de la URL; tope de 4 reservas nuevas por día; HTML neutralizado en el evento; Turnstile con éxito, acción `agenda` y dominio.
- **Regla WAF (la configura Felipe, antes de encender la agenda):** sobre `/api/agenda/`, sin afectar a Contacto (`/api/contacto`). La regla WAF del plan gratis usa ventanas de 10 s, tanto para contar como para bloquear (documentación, 24-12-2026); cuántas reglas admite se confirma en el panel.
- **Límite de Workers (viene de I02):** confirmar que el despliegue acepta el binding `ratelimits` en el plan gratis (la documentación no lo dice) y que `/api/agenda/disponibilidad` responde 429 al superarlo en producción.
- **Fallas de Google:** token revocado o vencido, error de red y respuesta lenta; la página ofrece el correo y el Worker no expone detalles.
- **Guía de mantención** en la bitácora: cómo autorizar de nuevo la cuenta de Google, cómo apagar la agenda con `AGENDA_ENABLED` y cómo borrar los eventos según el plazo de I04.
- **CPU del Worker (viene de I01):** con la agenda desplegada, confirmar en las métricas de Cloudflare que los dos endpoints quedan bajo 10 ms de CPU (esperar la red no cuenta).
- **Precondición operativa (viene de I02):** antes de habilitar la agenda (`AGENDA_ENABLED=true`), los feriados (ej. 01-01-2027) deben estar como «Ocupado» en el calendario principal; revisar todos los que caigan dentro de los 28 días, porque los eventos de día completo suelen nacer como «Disponible».
- **Salida:** Felipe mergea a `main` y cambia el secreto `AGENDA_ENABLED` a `true`; se hace una reserva real de prueba y se borra.
- **Medición:** PageSpeed de las tres páginas de servicio en `/es/` y `/en/`, contra su medición de E230-I06.

## Criterios de aceptación
- [x] Todas las pruebas de abuso terminan sin evento creado y con el error correcto.
- [x] Las cinco defensas de ADR-140 están probadas, y la regla WAF está activa antes de encender la agenda sin afectar a Contacto.
- [ ] La reserva real en producción crea el evento con Meet y llega la invitación.
- [ ] PageSpeed sin regresión frente a E230-I06 (ADR-015), CLS 0.
- [ ] Criterios de la épica marcados (salvo I07) y pendientes explícitos anotados (lector de pantalla real, Safari y Firefox si no se pudieron hacer).
- [ ] Cumple la Definition of Done global.

## Cierre obligatorio
- [ ] Actualizar estado en este archivo, en `epica.md`, en `_planificacion/README.md` y en `00_producto/registro-log.md`
- [ ] Registrar hallazgos nuevos en `auditoria-tecnica.md` y decisiones nuevas en `decisiones.md`
- [ ] Escribir la bitácora en `99_bitacora/`
- [ ] Sugerir mensaje de commit (máx. 200 caracteres)

## Nota de E240-I03 (25-12-2026)
- Con una reserva real, comprobar que la invitación (correo, archivo `.ics` y vista del invitado en Google Calendar) no muestra nombre, teléfono, empresa, asunto, nota ni idioma: solo el título y la descripción fijos (ADR-140).
- Comprobar que el widget de Turnstile de producción no admite `localhost`.
- Medir en producción el envío del correo (`correo_enviado ms=…`), que solo se midió en local (AT-190), y confirmar un solo correo por reserva.
- Antes de habilitar: feriados (por ejemplo el 01-01-2027) bloqueados como «Ocupado» en el calendario principal.

## Nota de E240-I04 (25-12-2026, ADR-141)
- **La política se publica con el merge a `main`.** Antes del merge, ajustar la fecha a la de publicación en `src/data/privacy-policy.ts` y en la sección «Versión y cambios» de `src/content/privacy/page.json` (es y en).
- Comprobar en producción la política (10 secciones y versión en es y en): es el criterio pendiente de E240-I04.
- Comprobar que la frase de Turnstile de la política coincide con lo que hace la interfaz de I05.
- La guía de mantención incluye el borrado mensual de BL-11, con las papeleras de Calendar y Gmail.

## Nota de E240-I05 (25-12-2026, ADR-142)
- **Contacto, envío real:** después del merge, mandar un mensaje real desde `/es/contacto/` y comprobar que llega. Contacto comparte con la agenda la carga de Turnstile (`src/scripts/turnstile.ts`) y su script cambió.
- **Agenda encendida recién al publicar:** con `AGENDA_ENABLED=false` la consulta responde 503 y el navegador lo anota en la consola de las páginas de servicio. Felipe decidió no cambiar el servidor: se enciende junto con la publicación y PageSpeed se mide encendida.
- Probar con lector de pantalla real, y Safari y Firefox: en I05 no se pudo.
