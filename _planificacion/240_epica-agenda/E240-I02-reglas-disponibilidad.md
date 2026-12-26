# E240-I02 · Módulo de reglas y endpoint de disponibilidad
- **Estado:** [x] Terminada (25-12-2026), con la prueba local de Felipe contra Google Calendar real.
- **Épica:** E240 · Agenda propia con Google Calendar y Meet · **Prioridad:** P0 · **Tamaño:** M
- **Depende de:** E240-I01 · **Hallazgos que cierra:** — · **ADR relacionados:** ADR-084, ADR-085, ADR-139, ADR-140
- **Rama:** `agenda`.

> Estados posibles: [ ] Pendiente · [~] En curso · [x] Terminada · [!] Bloqueada

## Objetivo
Calcular en el servidor qué horarios puede elegir una persona hoy, con las reglas de ADR-139 y los rangos ocupados del calendario de Felipe, y exponerlos en `GET /api/agenda/disponibilidad`.

## Alcance
- **Módulo de reglas** en TypeScript puro (`src/worker/agenda/rules.ts`, nombre propuesto), sin acceso a red, que recibe «ahora» y los rangos ocupados y devuelve los días y horarios libres:
  - días permitidos, horarios de 8:00 a 10:45 cada 15 minutos, aviso mínimo y tope, en hora de Chile con el desfase de cada fecha (`Intl.DateTimeFormat` con `timeZone`);
  - descarta todo horario que se cruce con un rango ocupado (inicio inclusivo, fin exclusivo, como `freebusy.query`).
- **Pruebas automáticas** del módulo con `node --test`, sin dependencias nuevas (se confirma que la versión de Node del proyecto lo permite con TypeScript; si no, se propone la alternativa con su ADR). Casos mínimos: la tabla del aviso mínimo de `epica.md` (los 7 días de la semana), el ejemplo de Felipe (23-12-2026 → último día 20-01-2027, según ADR-139), un horario ocupado a medias, un día completo ocupado, y fechas a ambos lados de los cambios de hora de Chile.
- **Cliente de Google** (`src/worker/agenda/google.ts`): obtiene el token de acceso con el token de actualización y llama a `freebusy.query`; reintento único ante un error de red; nunca registra tokens ni respuestas completas.
- **Errores de `freebusy.query` (anotado en I01, 24-12-2026):** antes de programar el cliente, verificar en la documentación cómo informa errores por calendario. La referencia muestra `calendars.<id>.errors[]` (y `groups.<id>.errors[]`) dentro de la propia respuesta; falta confirmar si llega con HTTP 200. Un error, un calendario ausente en la respuesta o un `busy` que no sea una lista **nunca** se leen como «sin ocupados»: el endpoint responde error. Vale también para la revisión final de I03.
- **Endpoint** `GET /api/agenda/disponibilidad?categoria=<id>`:
  - valida la categoría contra `desarrollo`, `ia` y `capacitacion`;
  - responde los días y horarios libres en UTC con su fecha de Chile, sin datos del calendario (ni títulos ni eventos);
  - con `AGENDA_ENABLED` distinto de `true`, responde que la agenda está apagada;
  - caché corta en el borde (propuesta: 60 s) para no consultar Google en cada visita; se decide en la iteración.
- **Defensas (ADR-140, decisión de Felipe del 24-12-2026):**
  - límite por visitante; mecanismo y cifra se deciden en la iteración;
  - una sola caché, solo de los rangos ocupados, que ignora los parámetros de la URL; las reglas se recalculan en cada solicitud.

## Verificado en la documentación oficial (24-12-2026)
- `freebusy.query`: los errores por calendario llegan en `calendars.<id>.errors[]`. La referencia no dice con qué estado HTTP ni que la clave sea igual al `id` enviado, así que un calendario ausente es «no disponible». El límite de uso llega como 403 o 429.
- Cache API: funciona en un Custom Domain; la caché es de cada centro de datos y no se replica.
- Límite de solicitudes de Workers (`ratelimits`): períodos de 10 o 60 s, conteo aproximado y por ubicación, Wrangler 4.36.0 o posterior. La documentación **no dice** si está en el plan gratis.
- Node: ejecutar TypeScript es estable desde 24.12; en local (24.16.0), `node --test` corre un archivo `.ts`. `pnpm check` reconoce `node:test` con los tipos que ya llegan como dependencia transitiva.

## Prueba local contra Google Calendar real (Felipe, 25-12-2026)
| Caso | Resultado |
|---|---|
| Listado | 200; 12 días (28-12-2026 a 22-01-2027), 12 horarios por día, 08:00 a 10:45 de `America/Santiago` |
| Evento el 28-12 de 09:00 a 09:30 | Desaparecen 09:00 y 09:15; 08:45 y 09:30 siguen libres |
| Categoría inválida | 400, `categoria` |
| 65 solicitudes seguidas | 30 con 200 y 35 con 429 |
| Caché | Según el registro de `wrangler`: unos 550 ms sin caché y 15 ms con caché |
| Calendario inexistente | 503 `no_disponible`; registro `[agenda] freebusy calendario_con_error notFound` |
| Calendario restaurado | 200 |
| `AGENDA_ENABLED=false` | 503 `apagada` |

Resuelve lo que la documentación no decía: Google nombra cada calendario con el `id` enviado, informa el calendario inexistente dentro de una respuesta exitosa y acepta un tramo de casi 4 semanas. El comando de tiempos para la caché falló, así que los parámetros extra quedan cubiertos solo por la prueba automática.

## Fuera de alcance
- Crear eventos (I03) y la interfaz (I05).

## Tareas
- [x] Verificar en la documentación cómo `freebusy.query` informa errores por calendario.
- [x] Límite por visitante y caché única de ocupados (ADR-140).
- [x] Módulo de reglas y sus pruebas.
- [x] Cliente de Google para el token y `freebusy.query`.
- [x] Endpoint con validación, interruptor y caché.
- [x] Probar en local con `wrangler dev` y los secretos de Felipe en `.dev.vars` (no versionado; lo configura Felipe).

## Archivos previstos
- Crear: `src/worker/agenda/rules.ts`, `src/worker/agenda/google.ts`, `src/worker/agenda/availability.ts`, pruebas del módulo.
- Modificar: `src/worker/index.ts` (ruteo), `package.json` solo si se suma un script de pruebas (sin dependencias).

## Criterios de aceptación
- [x] Todas las pruebas del módulo pasan, incluida la tabla completa del aviso mínimo.
- [x] El endpoint nunca devuelve un horario ocupado, fuera de lunes, miércoles o viernes, fuera de 8:00–10:45 o fuera del aviso mínimo y del tope.
- [x] Un error de `freebusy.query`, también el de un calendario dentro de una respuesta exitosa, nunca produce horarios libres (con prueba).
- [x] La respuesta no expone nada del calendario de Felipe salvo los horarios libres.
- [x] Un visitante que supera el límite recibe un rechazo, y los parámetros extra en la URL no evitan la caché (con prueba).
- [x] `check`, `lint` y `format:check` sin errores.
- [x] Cumple la Definition of Done global.

## Cierre obligatorio
- [x] Actualizar estado en este archivo, en `_planificacion/README.md` y en `00_producto/registro-log.md`
- [x] Registrar hallazgos nuevos en `auditoria-tecnica.md` y decisiones nuevas en `decisiones.md`
- [x] Escribir la bitácora en `99_bitacora/`
- [x] Sugerir mensaje de commit (máx. 200 caracteres)

## Nota de E240-I06 (26-12-2026, ADR-154)
- La precondición de bloquear los feriados como «Ocupado» antes de encender la agenda queda sustituida: los feriados no se bloquean. Las reglas y el código no cambian.
