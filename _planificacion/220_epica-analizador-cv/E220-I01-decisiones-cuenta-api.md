# E220-I01 · Decisiones, cuenta de API y uso de marcas
- **Estado:** [ ] Pendiente
- **Épica:** E220 · Analizador de CV con IA · **Prioridad:** P0 · **Tamaño:** S
- **Depende de:** — · **Hallazgos que cierra:** — · **ADR relacionados:** ADR-127 y ADR-128 (nuevos, tentativos), ADR-026, ADR-033, ADR-037, ADR-084, ADR-085

> Estados posibles: [ ] Pendiente · [~] En curso · [x] Terminada · [!] Bloqueada

## Objetivo
Dejar firmes las reglas del analizador antes de escribir código: arquitectura, modelo, costo, almacenamiento y uso de marcas de terceros. Dejar lista la cuenta de API de Felipe con presupuesto acotado y la clave guardada como secreto en Cloudflare.

## Contexto y referencias
- `epica.md`, sección «Hechos verificados» (09-12-2026).
- Felipe tiene Claude **Pro**, que no incluye API: hace falta una organización en la Claude Console con saldo prepago (compra mínima de US$5).
- El OAuth de cuentas Claude no sirve para esta web: es solo para apps de Anthropic y se prohíbe enrutar pedidos de usuarios con credenciales Free, Pro o Max.
- Para un servidor sin proveedor de identidad, la documentación recomienda la Developer API key.
- Worker existente: `src/worker/index.ts` (ruteo de `/api/*`), `src/worker/contact.ts` (patrón de validación, Turnstile y errores es/en), `wrangler.jsonc` (lo edita Felipe, ADR-033).
- Marcas:
  - logo de Claude en `src/assets/technologies/claude.svg` (`fill="#D97757"`), ya usado en Desarrollador sobre `--tech-plate-bg` (ADR-069);
  - LinkedIn en `brandIcons.linkedin` (`src/components/ui/icons.ts`);
  - Guía de Harvard: careerservices.fas.harvard.edu (`create-a-strong-resume` y `bullet-point-resume-template`).
- Documentos obligatorios: `DESIGN.md`, `decisiones.md`, `auditoria-tecnica.md`, `registro-log.md`.

## Alcance
- **ADR-127 · Arquitectura del analizador.**
  - Endpoint `/api/analizar-cv` en el Worker existente.
  - `fetch` directo a `https://api.anthropic.com/v1/messages`, sin SDK ni dependencias.
  - Modelo fijo `claude-haiku-5-5`.
  - Entrada solo PDF.
  - Sin almacenamiento de CV ni de resultados.
  - Clave `ANTHROPIC_API_KEY` como secreto del Worker.
  - Workspace propio en la Console con tope de gasto mensual.
  - Interruptor `CV_ANALYZER_ENABLED` (variable del Worker).
- **ADR-128 · Marcas de terceros.**
  - Claude:
    - el SVG oficial se muestra sin cambiar color, proporción ni forma;
    - en tema oscuro va sobre una placa clara, como en Desarrollador;
    - va acompañado del texto «Análisis generado con Claude Haiku 5.5, de Anthropic»;
    - nunca se sugiere patrocinio ni respaldo.
  - Harvard:
    - se cita como referencia, con enlace a la guía oficial;
    - aviso «sin afiliación con Harvard»;
    - no se aloja ni se copia su plantilla.
  - LinkedIn: se usa el SVG de marca ya existente, sin cambios.
  - Plan B: si Anthropic no aprueba el logo, queda solo el nombre en texto.
- Guía de pasos manuales para Felipe (panel de la Console y de Cloudflare), sin valores de secretos en el repositorio.

## Fuera de alcance
- Código del Worker (I03), la rúbrica (I02) y la página (I05).
- Editar `wrangler.jsonc`: el bloque va en la bitácora y lo aplica Felipe (ADR-033).

## Tareas
- [ ] Verificar el último ADR y el último AT; confirmar o corregir la numeración de `epica.md`.
- [ ] Redactar y registrar ADR-127 y ADR-128 en `decisiones.md`.
- [ ] Verificar de nuevo en platform.claude.com, a la fecha de ejecución:
  - precio de Haiku 5.5;
  - versión vigente de `anthropic-version` (la documentación muestra `2023-06-01` y `2026-10-21`);
  - topes de gasto por workspace.
- [ ] Escribir para Felipe la guía de la Console:
  - crear la organización y cargar saldo;
  - crear el workspace `analizador-cv` con tope de gasto mensual (valor sugerido: US$10);
  - crear la clave con el alcance de ese workspace y la expiración más larga disponible, y anotar la fecha de rotación.
- [ ] Escribir para Felipe la guía de Cloudflare: secreto `ANTHROPIC_API_KEY`, variable `CV_ANALYZER_ENABLED=false` hasta I06.
- [ ] Redactar el correo para marketing@anthropic.com pidiendo aprobación del uso del logo. Lo envía Felipe.
- [ ] Confirmar con Felipe su plan de Workers (Free o Paid), porque condiciona AT-172 (I03).

## Archivos previstos
- Modificar: `_planificacion/00_producto/decisiones.md`, `registro-log.md`, `_planificacion/README.md`, esta carpeta.
- Crear: bitácora `99_bitacora/AAAA-MM-DD_E220-I01.md`, con la guía manual y el borrador del correo.

## Criterios de aceptación
- [ ] ADR-127 y ADR-128 registrados, con número verificado.
- [ ] Felipe confirma: workspace con tope de gasto, clave como secreto, interruptor en `false`.
- [ ] Correo a Anthropic enviado o decisión de Felipe registrada.
- [ ] No hay claves ni secretos en el repositorio ni en la bitácora.
- [ ] Cumple la Definition of Done global.

## Verificación
- `git diff --stat` antes y después; solo cambian documentos.
- Búsqueda de `sk-ant-` en el repositorio: 0 resultados.

## Riesgos y notas
- La clave de la Console es la llave del gasto. Si se filtra, se revoca en la Console y se crea otra.
- El tope del workspace protege aunque fallen las demás defensas.

## Cierre obligatorio
- [ ] Actualizar estado en este archivo, en `_planificacion/README.md` y en `00_producto/registro-log.md`
- [ ] Registrar hallazgos nuevos en `auditoria-tecnica.md` y decisiones nuevas en `decisiones.md`
- [ ] Escribir la bitácora en `99_bitacora/`
- [ ] Sugerir mensaje de commit (máx. 200 caracteres)
