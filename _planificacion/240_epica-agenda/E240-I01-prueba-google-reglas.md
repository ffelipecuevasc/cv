# E240-I01 · Prueba técnica con Google, reglas y cuenta
- **Estado:** [ ] Pendiente
- **Épica:** E240 · Agenda propia con Google Calendar y Meet · **Prioridad:** P0 · **Tamaño:** S
- **Depende de:** — · **Hallazgos que cierra:** — · **ADR relacionados:** ADR-003, ADR-026, ADR-033, ADR-037, ADR-084, ADR-085, ADR-136; registra ADR-139 (tentativo)
- **Rama:** `agenda`, creada por Felipe.

> Estados posibles: [ ] Pendiente · [~] En curso · [x] Terminada · [!] Bloqueada

## Objetivo
Probar, antes de construir, que la cuenta de Google de Felipe permite crear eventos con enlace de Meet desde la API, dejar la cuenta y los secretos listos, y fijar las reglas de la agenda en ADR-139.

## Contexto y referencias
- `epica.md`: hechos verificados, reglas y formulario.
- Worker: `src/worker/index.ts` (ruteo de `/api/*`) y `src/worker/contact.ts` (patrón de secretos, validación y errores es/en). `wrangler.jsonc` lo edita Felipe (ADR-033).
- `ADR-139.md` de esta carpeta: borrador.

## Alcance
- **Guía para Felipe** (pasos en el panel de Google Cloud y de Cloudflare, sin valores en el repositorio):
  1. crear un proyecto en el **modo personal** de Google Auth Platform con su cuenta de Google (la del calendario donde quiere las reuniones);
  2. activar la API de Google Calendar;
  3. crear el cliente OAuth y autorizar una sola vez su cuenta con los alcances mínimos (propuesta: `calendar.freebusy` y `calendar.events.owned`; se confirma en esta iteración);
  4. guardar como secretos del Worker `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `GOOGLE_REFRESH_TOKEN` y `GOOGLE_CALENDAR_ID`, y la variable `AGENDA_ENABLED=false` hasta I06.
- **Prueba técnica** (script local de un solo uso, fuera del build; se borra al terminar o queda en `scripts/` si Felipe lo aprueba):
  - leer `conferenceProperties.allowedConferenceSolutionTypes` del calendario y confirmar `hangoutsMeet`;
  - consultar `freebusy.query` de una semana;
  - crear un evento de prueba con `conferenceDataVersion=1`, `createRequest` y Felipe como único invitado, confirmar que trae enlace de Meet y borrarlo;
  - medir el tiempo de respuesta y confirmar que el CPU del Worker queda bajo 10 ms (esperar la red no cuenta).
- **Confirmar con Felipe:** zona horaria (`America/Santiago`), último inicio a las 10:45, tope de 28 días o de un mes calendario, máximo de la nota (1.000) y del nombre (120), y la regla del teléfono (sin dependencia, o con librería y su ADR).
- **ADR-139:** arquitectura y reglas.

## Fuera de alcance
- Endpoints (I02 e I03), interfaz (I05) y política (I04).

## Tareas
- [ ] Verificar el último ADR y el último AT; confirmar o corregir la numeración de `epica.md`.
- [ ] Escribir la guía para Felipe en la bitácora.
- [ ] Felipe crea el proyecto, autoriza su cuenta y carga los secretos.
- [ ] Ejecutar la prueba técnica y anotar los resultados en la bitácora (sin datos personales ni secretos).
- [ ] Si `hangoutsMeet` no está permitido: detener la épica y llevar a Felipe las opciones (Calendly Standard o un plan de Google).
- [ ] Confirmar las reglas con Felipe y registrar ADR-139.
- [ ] Crear `_planificacion/240_epica-agenda/` con `epica.md` y las fichas, y sumar la épica a `_planificacion/README.md` y `registro-log.md`.

## Archivos previstos
- Modificar: `_planificacion/00_producto/decisiones.md`, `registro-log.md`, `_planificacion/README.md`.
- Crear: `_planificacion/240_epica-agenda/`, bitácora `99_bitacora/AAAA-MM-DD_E240-I01.md` con la guía y los resultados de la prueba.

## Criterios de aceptación
- [ ] La prueba crea un evento con enlace de Meet en el calendario de Felipe y lo borra.
- [ ] Secretos cargados por Felipe; `AGENDA_ENABLED=false`.
- [ ] ADR-139 registrado con las reglas confirmadas por Felipe.
- [ ] No hay secretos ni tokens en el repositorio ni en la bitácora (búsqueda de `GOOGLE_` con valores y de `ya29.` y `1//`: 0 resultados).
- [ ] Cumple la Definition of Done global.

## Riesgos y notas
- El modo personal es definitivo para el proyecto de Google: si algún día la agenda tuviera que servir a otra cuenta, se crea otro proyecto.
- Si la cuenta de Felipe es de Google Workspace y no personal, algunos alcances podrían pedir configuración de su administrador.

## Cierre obligatorio
- [ ] Actualizar estado en este archivo, en `_planificacion/README.md` y en `00_producto/registro-log.md`
- [ ] Registrar hallazgos nuevos en `auditoria-tecnica.md` y decisiones nuevas en `decisiones.md`
- [ ] Escribir la bitácora en `99_bitacora/`
- [ ] Sugerir mensaje de commit (máx. 200 caracteres)
