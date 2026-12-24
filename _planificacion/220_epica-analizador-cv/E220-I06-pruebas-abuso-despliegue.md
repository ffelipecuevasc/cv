# E220-I06 · Pruebas de abuso, verificación y salida a producción
- **Estado:** [ ] Pendiente
- **Épica:** E220 · Analizador de CV con IA · **Prioridad:** P0 · **Tamaño:** M
- **Depende de:** E220-I05 · **Hallazgos que cierra:** AT-180 y AT-181 (si quedaron resueltos) · **ADR relacionados:** ADR-144 a ADR-150, ADR-015, ADR-092

> Estados posibles: [ ] Pendiente · [~] En curso · [x] Terminada · [!] Bloqueada

## Objetivo
Intentar romper el analizador antes de que lo haga otra persona, correr la verificación completa del proyecto, encender la función en producción con el interruptor y dejar una rutina simple de vigilancia del gasto.

## Contexto y referencias
- Defensas de I03 (ADR-147), textos de I04 (ADR-148) y página de I05 (ADR-149, ADR-150).
- Topes de gasto en la Console: por organización y por workspace. Al alcanzarlos, la API responde error y el Worker muestra «presupuesto del mes agotado».
- Turnstile: tokens de un solo uso y de 300 s.

## Alcance
- **Pruebas de abuso**, con evidencia en la bitácora. El agente las corre en local con `fetch` simulado; las que necesiten Wrangler o producción las ejecuta Felipe, con el interruptor encendido solo mientras duran y sin enlace visible:
  - envío sin token de Turnstile, con un token vencido y con uno reutilizado;
  - token de otra `action` o de otro hostname;
  - archivo que no es PDF con extensión `.pdf`, PDF de más de 2 MB y PDF protegido con contraseña;
  - solicitudes repetidas hasta chocar el límite por visitante (429);
  - origen ajeno (403) y métodos distintos de POST (405);
  - CV ficticio con instrucciones ocultas (inyección): el resultado no las obedece;
  - interruptor en `false`: ninguna llamada a Claude y mensaje «en pausa»;
  - presupuesto agotado (simulado o con un tope bajo temporal del workspace): mensaje correcto.
- **Verificación completa del proyecto:**
  - `pnpm build`, `check`, `lint`, `format:check`, `verify`, `verify:seo`, `check:i18n` y `check:redirects`;
  - accesibilidad (pa11y o axe y lector de pantalla);
  - CSP sin violaciones en la página nueva;
  - Core Web Vitals frente a ADR-015.
- **Salida a producción (la ejecuta Felipe):**
  1. Merge de la rama, con `CV_ANALYZER_ENABLED` apagado y sin enlace visible.
  2. Probar en producción el estado apagado (la página carga y la ruta responde «en pausa»; no hay preview, ADR-124).
  3. Comprobar el secreto y el tope del workspace.
  4. Cambiar `CV_ANALYZER_ENABLED` a `true`, todavía sin enlace.
  5. Prueba real con un CV ficticio en es y en.
  6. Revisar el gasto de esa prueba en la Console.
  7. Publicar el bloque destacado de Recursos, con el mecanismo acordado en I05. Si la prueba falla, volver a apagar el interruptor y no publicarlo.
- **Rutina de vigilancia** (documentada en la bitácora y, si Felipe quiere, en `README.md`):
  - revisión semanal del gasto en la Console;
  - qué hacer ante un pico: apagar el interruptor, revisar registros sin contenido y revocar la clave si hubo filtración;
  - fecha de rotación de la clave.

## Fuera de alcance
- Funciones nuevas o cambios de diseño (si aparecen, van a una iteración nueva por ADR-056).
- Analítica de uso con datos personales.

## Tareas
- [ ] Ejecutar las pruebas de abuso y registrar cada caso con su resultado.
- [ ] Correr la verificación completa y anotar los resultados.
- [ ] Entregar a Felipe el procedimiento de salida a producción y de reversa: interruptor en `false` y, si hace falta, revertir el merge.
- [ ] Confirmar con Felipe la prueba real y el gasto observado.
- [ ] Cerrar AT-180 y AT-181 si corresponde y actualizar sus estados.
- [ ] Cerrar la épica: `epica.md`, `README.md`, `registro-log.md`, auditoría, decisiones y bitácora de cierre.

## Archivos previstos
- Modificar: documentos de planificación; `README.md` de la raíz solo si Felipe aprueba documentar la rutina.
- Crear: bitácoras de I06 y de cierre de E220.

## Criterios de aceptación
- [ ] Ningún caso de abuso produce una llamada a Claude ni un costo.
- [ ] La verificación completa pasa sin errores.
- [ ] Felipe hizo la prueba real en producción en es y en con un CV ficticio, y el resultado se ve como en I05.
- [ ] El bloque destacado se publicó solo después de esa prueba.
- [ ] El interruptor y el tope de gasto quedaron probados.
- [ ] Cumple la Definition of Done global.

## Verificación
- Tabla de casos de abuso en la bitácora.
- Captura del panel de gasto (sin datos sensibles), dicha o compartida por Felipe.

## Riesgos y notas
- Las pruebas de abuso que llegan a Claude cuestan poco, pero se corren con el tope del workspace activo.
- Turnstile y el límite por visitante reducen el abuso, no lo eliminan. El tope de la Console es la red final.

## Cierre obligatorio
- [ ] Actualizar estado en este archivo, en `_planificacion/README.md` y en `00_producto/registro-log.md`
- [ ] Registrar hallazgos nuevos en `auditoria-tecnica.md` y decisiones nuevas en `decisiones.md`
- [ ] Escribir la bitácora en `99_bitacora/`
- [ ] Sugerir mensaje de commit (máx. 200 caracteres)
