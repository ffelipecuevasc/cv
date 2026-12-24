# E220-I03 · Endpoint `/api/analizar-cv` con defensas
- **Estado:** [ ] Pendiente
- **Épica:** E220 · Analizador de CV con IA · **Prioridad:** P0 · **Tamaño:** M
- **Depende de:** E220-I02 · **Hallazgos que cierra:** — (abre AT-181) · **ADR relacionados:** ADR-147 (nuevo, tentativo), ADR-144, ADR-146, ADR-084, ADR-085, ADR-092

> Estados posibles: [ ] Pendiente · [~] En curso · [x] Terminada · [!] Bloqueada

## Objetivo
Construir la ruta `/api/analizar-cv` del Worker existente con las defensas ordenadas de la más barata a la más cara, para que solo una persona real, con un PDF válido y dentro de su límite, llegue a gastar una llamada a Claude.

## Contexto y referencias
- `src/worker/index.ts`: ruteo de `/api/*`. Se agrega la ruta nueva antes del 404 JSON.
- `src/worker/contact.ts`: patrón ya probado.
  - Validación de origen (403).
  - Tamaño máximo (413).
  - Turnstile con Siteverify.
  - Errores es/en.
  - Sin datos personales en los registros.
  - `Cache-Control: no-store`.
- Turnstile:
  - validación obligatoria en el servidor;
  - token de un solo uso, válido 300 s;
  - parámetros `idempotency_key` y `remoteip` opcionales.
- Workers Free: 10 ms de CPU por invocación; esperar la red no cuenta.
- API de Claude: errores 429 por tasa o por tope de gasto (`enforced_spend_limit_reached`, sin `retry-after`) y 400 si se alcanzó el tope del workspace.

## Alcance
- **Orden de controles (ADR-147):**
  1. Interruptor `CV_ANALYZER_ENABLED`. Si está apagado, 503 con mensaje «en pausa».
  2. Método POST y tipo de contenido esperado (405 y 415).
  3. Origen del propio sitio (403).
  4. Tamaño máximo del cuerpo (413). Propuesta: PDF de hasta 2 MB, a confirmar con la medición de AT-181.
  5. El archivo empieza con la firma `%PDF-`. Si no, 415 «solo PDF».
  6. Consentimiento y versión vigente de la política (ADR-148, I04).
  7. Turnstile con Siteverify, comprobando `success`, `action` del analizador y `hostname` del sitio.
  8. Límite por visitante. Propuesta: 3 análisis por hora y 10 por día por IP. Si se excede, 429 con mensaje claro.
  9. Llamada a Claude:
     - modelo `claude-haiku-5-5` fijo;
     - `max_tokens` fijo;
     - instrucciones y esquema de I02;
     - PDF en un bloque `document` base64;
     - idioma de la página.
  10. Validación de la respuesta contra el esquema antes de devolverla. Si no cumple, 502.
- **Límite por visitante:** elegir entre el binding de Rate Limiting de Workers (verificar disponibilidad y límites en el plan de Felipe) o un contador en KV que guarda solo IP con hash y cuenta, nunca contenido. Decisión de Felipe en la ronda de I03. Si se agrega un binding a `wrangler.jsonc`, el bloque lo aplica Felipe (ADR-033).
- **Tope diario global opcional** (por ejemplo, 300 análisis al día) como segunda red bajo el tope mensual de la Console.
- **Errores mapeados en es/en:**
  - no es PDF;
  - archivo muy grande;
  - PDF protegido o ilegible;
  - verificación fallida;
  - límite alcanzado;
  - servicio en pausa;
  - presupuesto del mes agotado;
  - error temporal.
- **Medición de CPU** con PDFs de 100 KB, 500 KB, 1 MB y 2 MB (AT-181). Si se supera el límite del plan, se reduce el tamaño máximo o Felipe decide el plan Workers Paid.
- **Registros:** solo código de error, duración y tokens usados, nunca contenido, nombre de archivo ni IP en claro.

## Fuera de alcance
- Interfaz (I05) y texto de la política (I04).
- Guardar CV o resultados.
- Reintentos automáticos contra Claude que dupliquen el gasto (como máximo un reintento ante 529 o 5xx, a definir).

## Tareas
- [ ] Implementar `src/worker/cv-analyzer.ts` y conectarlo en `src/worker/index.ts`, sin dependencias nuevas.
- [ ] Reutilizar la verificación de Turnstile de `contact.ts`, extrayéndola a un módulo común si hace falta, sin cambiar su comportamiento.
- [ ] Implementar el límite por visitante según la decisión de Felipe.
- [ ] Probar en local, con `fetch` simulado y sin Wrangler, todos los caminos de error y el envío correcto. La prueba real con la API y todo comando de Wrangler los ejecuta Felipe.
- [ ] Preparar los PDF y las instrucciones para medir CPU (AT-181); Felipe la mide con Wrangler y, con ese dato, se fija el tamaño máximo. Con el interruptor apagado no se llega a leer el archivo: en producción exige que Felipe lo encienda un momento, sin enlace visible.
- [ ] Ampliar `scripts/verify-seo.mjs` con controles del Worker:
  - ruta presente;
  - modelo fijo `claude-haiku-5-5`;
  - sin claves escritas;
  - Turnstile verificado en el servidor;
  - firma `%PDF-` comprobada;
  - registros sin contenido.
- [ ] Entregar en la bitácora el bloque de `wrangler.jsonc`, si cambia, para que lo aplique Felipe.
- [ ] Registrar ADR-147 y AT-181.

## Archivos previstos
- Crear: `src/worker/cv-analyzer.ts` (y, si hace falta, `src/worker/turnstile.ts`).
- Modificar: `src/worker/index.ts`, `src/worker/contact.ts` (solo si se extrae lo común), `scripts/verify-seo.mjs`, documentos de planificación.

## Criterios de aceptación
- [ ] Sin token válido de Turnstile, sin PDF, fuera del límite o con el interruptor apagado, **no** hay llamada a Claude (comprobado con el simulador).
- [ ] La respuesta correcta cumple el esquema de I02.
- [ ] Los mensajes de error llegan en el idioma pedido.
- [ ] Ninguna respuesta del Worker trae la clave ni contenido del CV en cabeceras o registros.
- [ ] El formulario de contacto sigue funcionando igual (sus pruebas previas pasan).
- [ ] `pnpm build`, `pnpm check`, `pnpm lint`, `pnpm format:check` y `pnpm verify:seo` sin errores.
- [ ] Cumple la Definition of Done global.

## Verificación
- Pruebas locales con Node 24 y `fetch` simulado: tabla de casos en la bitácora.
- `pnpm exec wrangler deploy --dry-run`, si cambia `wrangler.jsonc`: lo ejecuta Felipe.
- En producción, con `CV_ANALYZER_ENABLED` apagado, la ruta responde 503 «en pausa» (sin preview, ADR-124).

## Riesgos y notas
- La CSP actual ya permite `connect-src 'self'` y Turnstile. La llamada a Claude es de servidor y no toca la CSP del navegador (confirmar en I05).
- Turnstile no impide el abuso por personas reales: por eso existen el límite por visitante y el tope de gasto.

## Cierre obligatorio
- [ ] Actualizar estado en este archivo, en `_planificacion/README.md` y en `00_producto/registro-log.md`
- [ ] Registrar hallazgos nuevos en `auditoria-tecnica.md` y decisiones nuevas en `decisiones.md`
- [ ] Escribir la bitácora en `99_bitacora/`
- [ ] Sugerir mensaje de commit (máx. 200 caracteres)
