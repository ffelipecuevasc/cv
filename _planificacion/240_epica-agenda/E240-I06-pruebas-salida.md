# E240-I06 · Pruebas de abuso, verificación y salida a producción
- **Estado:** [x] Terminada (26-12-2026; publicada en `main`, `b4f4106`)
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
- **Precondición operativa (viene de I02):** antes de habilitar la agenda (`AGENDA_ENABLED=true`), los feriados (ej. 01-01-2027) deben estar como «Ocupado» en el calendario principal; revisar todos los que caigan dentro de los 28 días, porque los eventos de día completo suelen nacer como «Disponible». **Sustituida por ADR-154 (26-12-2026):** los feriados no se bloquean.
- **Salida:** Felipe mergea a `main` y cambia el secreto `AGENDA_ENABLED` a `true`; se hace una reserva real de prueba y se borra.
- **Medición:** PageSpeed de las tres páginas de servicio en `/es/` y `/en/`, contra su medición de E230-I06.

## Criterios de aceptación
- [x] Todas las pruebas de abuso terminan sin evento creado y con el error correcto.
- [x] Las cinco defensas de ADR-140 están probadas, y la regla WAF está activa antes de encender la agenda sin afectar a Contacto.
- [x] La reserva real en producción crea el evento con Meet y llega la invitación. (Felipe informó «confirmación e invitación OK»; enlace de Meet comprobado con la captura del evento en su calendario, 26-12-2026.)
- [x] PageSpeed sin regresión frente a E230-I06 (ADR-015), CLS 0. (100 en las 24 mediciones; CLS 0,0001 como máximo.)
- [x] Criterios de la épica marcados (salvo I07) y pendientes explícitos anotados (lector de pantalla real, Safari y Firefox si no se pudieron hacer).
- [x] Cumple la Definition of Done global. (Con la excepción de CLS de ADR-142; lector de pantalla, Safari y Firefox quedan como pendiente explícito.)

## Cierre obligatorio
- [x] Actualizar estado en este archivo, en `epica.md`, en `_planificacion/README.md` y en `00_producto/registro-log.md`
- [x] Registrar hallazgos nuevos en `auditoria-tecnica.md` y decisiones nuevas en `decisiones.md`
- [x] Escribir la bitácora en `99_bitacora/`
- [x] Sugerir mensaje de commit (máx. 200 caracteres)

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

## Fase 3 · Producción (25 y 26-12-2026, `b4f4106`)

### Evidencia de Felipe
| Caso | Resultado |
|---|---|
| Publicación | `main` pasó de `2bc42ea` a `b4f4106` por fast-forward, sin commit de merge. Log del build no entregado |
| Disponibilidad | 12 días (28-12 a 22-01) de 12 horarios, en es y en |
| Turnstile de producción | solo admite `felipecuevas.dev` |
| Reserva real (lunes 28-12, 8:45) | confirmación e invitación OK; solo título y descripción fijos, sin datos `ZZ` ni teléfono; lista de invitados oculta. Archivo `.ics` **no revisado** |
| Correo a Felipe | un solo aviso `[Agenda]`; `correo_enviado ms` **no medido** (decisión de Felipe) |
| Límite del Worker | 60 consultas con `curl --rate 50/m` (125 s): primer 429, con `Retry-After: 60`, en la 33; desde ahí bloqueó la mayoría, con algunos 200 |
| Regla WAF `agenda-limite` | activa: la agenda responde 429 y Contacto no se afecta |
| CPU | ver AT-194; no separa endpoints. Errores 0 % |
| Contacto | mensaje real recibido |
| Borrado | evento cancelado, correos y papeleras vaciados; el 28-12 volvió a 12 horarios |

### Comprobaciones del agente (26-12-2026, solo lectura)
| Comprobación | Resultado |
|---|---|
| `/es/privacidad/` y `/en/privacy/` | 10 secciones y versión 2026-12-25 |
| 6 páginas de servicio | `#agenda` con la categoría fija de cada página; sin scripts externos en el HTML |
| `/api/agenda/disponibilidad`, 3 categorías | 12 días de 12 horarios, lunes, miércoles y viernes, 8:00 a 10:45; incluye el 01-01-2027 (ADR-154) |
| `dist/` y `public/`; archivos versionados | sin nombres de secretos; ningún `.dev.vars` ni `.env` |

### PageSpeed Insights (`scripts/psi.mjs --category performance`, dos rondas, agenda encendida)
Entre paréntesis, E230-I06.

| Página | Móvil R1 / R2 | Escritorio R1 / R2 | LCP móvil / escritorio | CLS | Peso móvil / escritorio |
|---|---|---|---|---|---|
| `/es/servicios/desarrollo-software/` | 100 / 100 | 100 / 100 | 1,05 / 0,28–0,29 s | 0 | 188 / 188 (173 / 173) |
| `/en/services/software-development/` | 100 / 100 | 100 / 100 | 1,05 / 0,28 s | 0 | 187 / 187 (172–173 / 161–173) |
| `/es/servicios/asesoria-ia/` | 100 / 100 | 100 / 100 | 1,05 / 0,28–0,29 s | 0 (0,0001 móvil) | 185 / 212 (170 / 197) |
| `/en/services/ai-consulting/` | 100 / 100 | 100 / 100 | 1,05 / 0,28 s | 0 | 185 / 212 (170 / 197) |
| `/es/servicios/capacitacion/` | 100 / 100 | 100 / 100 | 1,05 / 0,28 s | 0 (0,0001 móvil) | 187 / 187 (172 / 172) |
| `/en/services/training/` | 100 / 100 | 100 / 100 | 1,05 / 0,28 s | 0 | 187 / 187 (172 / 172) |

TBT 0 ms en todas. **Sin regresión** (ADR-015): mismo puntaje, LCP y CLS. **El peso sube** unos 15 KiB por página (el peso de esta tabla es bytes / 1.024; E230-I06 no anotó su unidad: si era de 1.000 bytes, la subida es de unos 20 kB). ADR-015 no fija umbral de peso y la subida no se desglosó.

**Observación fuera del alcance:** `/es/` (medida para calibrar el peso) dio en móvil 99 en 4 de 6 mediciones y 100 en 2, con LCP de 1,05–1,08 s o de 1,95–2,27 s; en escritorio, 100 en las 3 anotadas. No queda bajo la línea base de producción del 16-11-2026 (99 en móvil); el 24-12 ya había dado un 99 con LCP 2,26 s. Causa no verificada.
