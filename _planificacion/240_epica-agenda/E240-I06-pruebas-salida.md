# E240-I06 · Pruebas de abuso, verificación y salida a producción
- **Estado:** [ ] Pendiente
- **Épica:** E240 · Agenda propia con Google Calendar y Meet · **Prioridad:** P0 · **Tamaño:** M
- **Depende de:** E240-I05 · **Hallazgos que cierra:** — · **ADR relacionados:** ADR-015, ADR-033, ADR-124, ADR-139 a ADR-142
- **Rama:** `agenda`.

> Estados posibles: [ ] Pendiente · [~] En curso · [x] Terminada · [!] Bloqueada

## Objetivo
Intentar romper la agenda antes de publicarla, encenderla en producción y medir.

## Alcance
- **Pruebas de abuso** en local: envíos sin Turnstile, con token repetido, campos al límite y por encima, categoría inventada, horario fuera de reglas o ya tomado, dos reservas casi simultáneas al mismo horario, varias reservas con el mismo correo, ráfagas desde un mismo visitante, cuerpo enorme, contenido con HTML o scripts en los campos (el evento y el correo los muestran como texto).
- **Fallas de Google:** token revocado o vencido, error de red y respuesta lenta; la página ofrece el correo y el Worker no expone detalles.
- **Guía de mantención** en la bitácora: cómo autorizar de nuevo la cuenta de Google, cómo apagar la agenda con `AGENDA_ENABLED` y cómo borrar los eventos según el plazo de I04.
- **CPU del Worker (viene de I01):** con la agenda desplegada, confirmar en las métricas de Cloudflare que los dos endpoints quedan bajo 10 ms de CPU (esperar la red no cuenta).
- **Salida:** Felipe mergea a `main` y cambia el secreto `AGENDA_ENABLED` a `true`; se hace una reserva real de prueba y se borra.
- **Medición:** PageSpeed de las tres páginas de servicio en `/es/` y `/en/`, contra su medición de E230-I06.

## Criterios de aceptación
- [ ] Todas las pruebas de abuso terminan sin evento creado y con el error correcto.
- [ ] La reserva real en producción crea el evento con Meet y llega la invitación.
- [ ] PageSpeed sin regresión frente a E230-I06 (ADR-015), CLS 0.
- [ ] Criterios de la épica marcados (salvo I07) y pendientes explícitos anotados (lector de pantalla real, Safari y Firefox si no se pudieron hacer).
- [ ] Cumple la Definition of Done global.

## Cierre obligatorio
- [ ] Actualizar estado en este archivo, en `epica.md`, en `_planificacion/README.md` y en `00_producto/registro-log.md`
- [ ] Registrar hallazgos nuevos en `auditoria-tecnica.md` y decisiones nuevas en `decisiones.md`
- [ ] Escribir la bitácora en `99_bitacora/`
- [ ] Sugerir mensaje de commit (máx. 200 caracteres)
