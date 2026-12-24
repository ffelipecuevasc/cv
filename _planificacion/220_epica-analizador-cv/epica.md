# E220 · Analizador de CV con IA (Comunidad > Recursos)
- **Prioridad de la épica:** P1 · **Estado:** [ ] Pendiente
- **Redactada:** 09-12-2026 en el proyecto de planificación (Tech Lead). Numeración de ADR y AT **tentativa**: la confirma Claude Code contra `decisiones.md` y `auditoria-tecnica.md` antes de registrar (ver «Numeración»). **Confirmada el 24-12-2026.**

> Estados posibles: [ ] Pendiente · [~] En curso · [x] Terminada · [!] Bloqueada

## Objetivo
Publicar en Comunidad > Recursos una herramienta gratuita, bilingüe (`es-CL` / `en-US`), en la que un alumno sube su CV **en PDF** y recibe, en la misma página, un análisis hecho con **Claude Haiku 5.5** según la orientación de la guía de currículum de Harvard (Mignone Center for Career Success). El resultado separa los **hallazgos y recomendaciones** en tres categorías con color propio (**Crítico**, **Importante** y **Leve**) y cierra con las **fortalezas** del CV. La herramienta solo orienta: no genera ni descarga ningún archivo y no evalúa a nadie para contratarlo.

## Por qué existe (contexto)
- Los alumnos de Felipe (bootcamps, cursos REUF, Talento Digital) piden revisión de CV; Recursos ya tiene el grupo «Empleabilidad» (`DESIGN.md` 11.11, ADR-122).
- La guía de Harvard da un criterio objetivo, conocido y verificable (lenguaje específico y activo, verbos de acción, resultados cuantificados, orden cronológico inverso, formato consistente, sin pronombres, foto, edad ni referencias), y su plantilla de viñetas define la estructura de referencia: Educación, Experiencia, Liderazgo y actividades, Habilidades e intereses.
- La misma guía recomienda usar la IA para **mejorar** lo que el alumno ya escribió y no como autora del CV. El analizador sigue esa línea: solo comenta, no reescribe el documento ni entrega uno nuevo.

## Hechos verificados (09-12-2026)
| Tema | Hecho | Fuente |
|---|---|---|
| Acceso a Claude | La API se usa con **Developer API key** de la Claude Console (`Authorization: Bearer` o `x-api-key`). El OAuth de cuentas Claude (Free, Pro, Max) es solo para apps de Anthropic, y se prohíbe que terceros enruten pedidos de sus usuarios con esas credenciales | platform.claude.com (Authentication, API overview); code.claude.com (Legal and compliance) |
| Plan de Felipe | Claude **Pro** no incluye API: la Console se paga aparte, con prepago y compra mínima de US$5. No hay free tier en la API | support.claude.com; platform.claude.com (Pricing) |
| Modelo | Solo **`claude-haiku-5-5`**: US$0,10 / US$0,50 por millón de tokens de entrada / salida hasta 100k de prompt (≈ US$0,002 por análisis, estimado) | platform.claude.com (Pricing) |
| PDF | Todos los modelos activos leen PDF en un bloque `document` (base64, URL o Files API); sin contraseña ni cifrado | platform.claude.com (PDF support) |
| Salida estructurada | `output_config.format` con `json_schema`; `claude-haiku-5-5` figura entre los modelos admitidos | platform.claude.com (Structured outputs) |
| Gasto | Tope mensual por tier y tope propio por organización y por **workspace** en la Console | platform.claude.com (Rate limits) |
| Turnstile | Validación obligatoria en el servidor con Siteverify; token de un solo uso y 300 s de vida | developers.cloudflare.com (Turnstile) |
| Workers Free | 10 ms de CPU por invocación; esperar la red no cuenta | developers.cloudflare.com (Limits) |
| Marca Claude | Uso de marcas solo con aprobación previa; **prohibido alterar color o proporción** o sugerir respaldo de Anthropic; para sitios web se escribe a marketing@anthropic.com | anthropic.com (Trademark Guidelines) |
| Política de uso | Lo de alto riesgo en empleo es filtrar, rankear, avanzar o rechazar candidatos (exige revisión humana y aviso de IA). Ayudar a una persona con su propio CV no figura como alto riesgo (lectura del Tech Lead, **no confirmada** por Anthropic) | anthropic.com/aup (vigente desde el 08-12-2026) |
| LinkedIn | El perfil se exporta en PDF desde el perfil propio con «Más» o «Recursos» → «Guardar en PDF», en un computador. Fuentes de terceros dicen que esa exportación solo admite caracteres en inglés (**no verificado**: puede dañar tildes y ñ) | Ayudas de terceros; no se leyó la ayuda oficial de LinkedIn |
| Ley 21.719 | Según Garrigues, la Ley 21.855 (D. O. 23-11-2026) posterga su vigencia al **15-10-2027**. Los documentos del proyecto aún dicen 01-12-2026 (**confirmar en el Diario Oficial**) | garrigues.com |

## Alcance
- Página nueva en ambos idiomas, dentro de Recursos: `/es/recursos/analizador-cv/` ↔ `/en/resources/resume-analyzer/` (rutas propuestas; las confirma I05 con ADR-047, barra final).
- Endpoint nuevo `/api/analizar-cv` en el Worker existente (`src/worker/`, ADR-084 y ADR-085), con `fetch` directo a la API de Claude: **sin SDK ni dependencias nuevas**.
- Solo PDF como entrada (no se acepta texto pegado, Word ni imágenes).
- Rúbrica basada en la guía de Harvard y en su plantilla de viñetas, con la respuesta en un esquema JSON fijo.
- Resultado en la misma página: el contenido de `<main>` cambia a una vista de resultados con Crítico, Importante y Leve, y **Fortalezas al final**, cada categoría con su color, ícono Material Symbols Light y rótulo.
- SVG oficial de Claude visible en la página para dejar claro que el análisis lo hace Claude.
- Apartado breve con el SVG de LinkedIn destacado: cómo descargar el CV desde el perfil de LinkedIn y subirlo aquí.
- Defensas: Turnstile, límite por visitante, tope de gasto, interruptor de apagado, tamaño máximo y modelo fijo en el servidor.
- Política de privacidad con sección y versión nuevas, consentimiento obligatorio y aviso de IA.

## Fuera de alcance
- **Generar, reescribir o descargar** cualquier archivo producido por la IA (CV corregido, PDF de informe, exportación de resultados). Tampoco un botón de imprimir o copiar todo.
- Guardar CV, resultados o historial (ni base de datos, ni KV con contenido, ni `localStorage`).
- Cuentas de usuario, login, OAuth o planes de pago.
- Otro modelo distinto de Haiku 5.5, o elegir el modelo desde el navegador.
- Comparar el CV con una oferta de trabajo (queda como posible épica futura).
- Puntajes de «empleabilidad», rankings o veredictos del tipo «apto / no apto».
- Distribuir la plantilla `.docx` de Harvard: se enlaza a la página oficial.

## Páginas cubiertas
Página nueva, sin equivalente en el sitio antiguo → `/es/recursos/analizador-cv/` y `/en/resources/resume-analyzer/`. Suma 1 página por idioma (Claude Code confirma el conteo vigente).

## Dependencias
- **E210 · Mejora continua** (estética, mejoras puntuales y bugs) existe y es una épica distinta. Según Felipe (09-12-2026), E220 no depende de ella y su trabajo **no se mezcla** con el de E210: ramas, bitácoras y ADR separados. El estado de E210 y su numeración **no se verificaron** desde el proyecto de planificación, porque la sincronización del repositorio va atrasada.
- E200 terminó el 26-11-2026 (`registro-log.md`).
- Reutiliza: Worker de contacto (ADR-084, ADR-085), Turnstile y su widget (ADR-083, AT-100), CSP (ADR-092), íconos (ADR-063), bóveda de Recursos (ADR-122), política de privacidad (ADR-035, ADR-083, ADR-087, ADR-099).
- Precondiciones de Felipe (I01): cuenta en la Console con saldo, workspace y tope de gasto, clave como secreto en Cloudflare; correo a Anthropic por el uso del logo (lo envía Felipe; pendiente, sin fecha de envío ni respuesta; el uso del logo no lo espera, ver «Decisiones de Felipe»).
- Rama corta desde `main` (propuesta: `analizador-cv`), la crea Felipe. Nunca se trabaja en `main`.

## Iteraciones
| ID | Iteración | Prioridad | Tamaño | Depende de | Estado |
|---|---|---|---|---|---|
| [E220-I01](E220-I01-decisiones-cuenta-api.md) | Decisiones, cuenta de API y uso de marcas | P0 | S | — | [~] En curso |
| [E220-I02](E220-I02-rubrica-harvard-esquema.md) | Rúbrica Harvard, instrucciones y esquema de respuesta | P0 | M | E220-I01 | [ ] Pendiente |
| [E220-I03](E220-I03-worker-defensas.md) | Endpoint `/api/analizar-cv` con defensas | P0 | M | E220-I02 | [ ] Pendiente |
| [E220-I04](E220-I04-privacidad-transparencia.md) | Privacidad, consentimiento y aviso de IA | P0 | S | E220-I01 | [ ] Pendiente |
| [E220-I05](E220-I05-pagina-resultados.md) | Página del analizador y vista de resultados | P1 | L | E220-I03, E220-I04 | [ ] Pendiente |
| [E220-I06](E220-I06-pruebas-abuso-despliegue.md) | Pruebas de abuso, verificación y salida a producción | P0 | M | E220-I05 | [ ] Pendiente |

**Orden:** I01 fija reglas y presupuesto, y define con Felipe la composición y los colores (ADR-036). I02 prueba la calidad de Haiku antes de construir (si no convence, cambiar sale barato). I03 levanta la puerta con guardias. I04 deja listas las reglas de datos que la página necesita. I05 construye la interfaz con la composición y los colores ya validados. I06 intenta romper todo antes de publicar.

## Decisiones de Felipe (24-12-2026)
Resuelven las contradicciones halladas al registrar la épica. No son ADR aceptados: cada una se registra en su iteración.

| # | Decisión | Dónde se concreta |
|---|---|---|
| 1 | Logo de Claude: se usa el SVG, sin alterarlo. **La aprobación de Anthropic todavía no existe** y sus pautas la exigen antes del uso; Felipe asume el riesgo y envía la solicitud | ADR-145, I01 (sustituye en parte a ADR-130) |
| 2 | Placa: E220 usa `--tech-plate-bg` | ADR-145, I01 (amplía ADR-069) |
| 3 | Severidad: tokens nuevos por tema, con contraste AA, ícono y rótulo además del color; el agente propone valores y Felipe edita `DESIGN.md` | ADR-150, I01 |
| 4 | Patrones: se cumple ADR-036; composición y colores se definen y validan al inicio de I01 | ADR-149 y ADR-150, I01 |
| 5 | Recursos: bloque destacado propio en «Empleabilidad»; no se fuerza en `url` ni `article` | I01 (composición) e I05 |
| 6 | Privacidad: sección nueva para el analizador, con `DESIGN.md`, `verify:seo` y versión de la política | I04 |
| 7 | Endpoint en el mismo Worker, con ADR nuevo que complementa ADR-084 | ADR-144, I01 |
| 8 | Wrangler sigue denegado al agente: el agente escribe pruebas con `fetch` simulado y Felipe ejecuta Wrangler | I03 e I06 |
| 9 | La prueba real con la clave la hace Felipe, con un CV ficticio; el agente prepara el script sin pedir, leer ni imprimir la clave | I02 e I06 |
| 10 | Preview apagada (ADR-124): se prueba en local y en producción con `CV_ANALYZER_ENABLED` apagado y sin enlace visible hasta activar | I03 a I06 |

## Numeración (confirmada el 24-12-2026)
Al 26-11-2026 el último ADR registrado era **ADR-126** y el último AT **AT-169** (bitácora `2026-11-26_E200-cierre.md`). **E210 pudo haber tomado números posteriores**: la tabla es una propuesta que Claude Code corre al siguiente número libre antes de registrar. Propuesta:

| Número | Tema | Iteración |
|---|---|---|
| ADR-144 | Analizador de CV: arquitectura (Worker `/api/analizar-cv`, `fetch` sin SDK), solo Haiku 5.5, sin almacenamiento, API key de la Console y tope de gasto; complementa ADR-084 | I01 |
| ADR-145 | Uso de marcas de terceros: logo de Claude sin alterar (sustituye en parte a ADR-130) sobre `--tech-plate-bg` (amplía ADR-069), Harvard como referencia citada y enlazada, LinkedIn con su SVG de marca; sin sugerir afiliación | I01 |
| ADR-146 | Rúbrica basada en la guía de Harvard y esquema JSON de la respuesta (categorías Crítico, Importante, Leve y Fortalezas) | I02 |
| ADR-147 | Defensas del endpoint: orden de controles, Turnstile con `action`, límite por visitante, interruptor y tamaño máximo | I03 |
| ADR-148 | Tratamiento de datos del analizador, sección nueva y nueva versión de la política | I04 |
| ADR-149 | Composición de la página, apartado LinkedIn, vista de resultados que reemplaza el contenido de `<main>` y bloque destacado en Recursos | I01 |
| ADR-150 | Tokens de severidad (cuatro colores por tema, con contraste medido) | I01 |
| AT-179 | Fechas de la Ley 21.719 desactualizadas en los documentos (Ley 21.855) | I04 (registro), a resolver con BL-08 |
| AT-180 | Exportación «Guardar en PDF» de LinkedIn y caracteres no ingleses (por verificar) | I02 |
| AT-181 | CPU del Worker con PDF en base64 frente al límite de 10 ms del plan gratuito (por medir) | I03 |

Si alguno ya está ocupado, se usa el siguiente libre y se corrigen las referencias en esta carpeta.

**Confirmación (24-12-2026).** Los números propuestos al redactar la épica estaban ocupados: `decisiones.md` llega a ADR-135, con ADR-136 y ADR-139 registrados y ADR-137, ADR-138 y ADR-140 a ADR-143 reservados por E230 y E240; `auditoria-tecnica.md` llegaba a AT-178. La tabla de arriba y las referencias de esta carpeta ya usan los números nuevos.

| Antiguo | Nuevo | Estado al 24-12-2026 |
|---|---|---|
| ADR-127 | **ADR-144** | Registrado en E220-I01; propuesta P-07 aceptada |
| ADR-128 | **ADR-145** | Registrado en E220-I01; propuesta P-08 aceptada |
| ADR-129 | **ADR-146** | Reservado; propuesta P-09 |
| ADR-130 | **ADR-147** | Reservado; propuesta P-10 |
| ADR-131 | **ADR-148** | Reservado; propuesta P-11 |
| ADR-132 | **ADR-149** | Registrado en E220-I01; propuesta P-12 aceptada |
| ADR-133 | **ADR-150** | Registrado en E220-I01; propuesta P-13 aceptada |
| AT-170 | **AT-179** | Registrado en `auditoria-tecnica.md` |
| AT-171 | **AT-180** | Reservado; lo registra I02 |
| AT-172 | **AT-181** | Reservado; lo registra I03 |

**Conteo de páginas (24-12-2026).** `src/i18n/routes.ts` tiene 11 páginas indexables fijas, más 1 de ruta de aprendizaje y 1 de artículo (13 por idioma), además de Agradecimiento y la 404. El analizador suma 1.

## Criterios de aceptación de la épica
- [ ] La página existe en `es-CL` y `en-US` con paridad de contenido y el selector de idioma lleva a la equivalente.
- [ ] Solo se acepta PDF; cualquier otro formato se rechaza en el navegador **y** en el servidor.
- [ ] Cada análisis usa `claude-haiku-5-5`, fijado en el servidor; la clave nunca llega al navegador ni al repositorio.
- [ ] Ningún análisis se ejecuta sin un token de Turnstile válido para la acción del analizador.
- [ ] El resultado aparece en la misma página, con Crítico, Importante y Leve, y Fortalezas al final; cada categoría tiene color, ícono y rótulo de texto (el color nunca es la única señal).
- [ ] El SVG de Claude se ve sin alterar y con el aviso de que el análisis lo genera una IA; el apartado de LinkedIn explica cómo descargar el CV.
- [ ] La composición y los colores se validaron en I01 y están en `DESIGN.md` antes de implementarlos (ADR-036).
- [ ] Recursos muestra el bloque destacado en «Empleabilidad» solo después de activar la función.
- [ ] No se descarga ni se genera ningún archivo, y el CV y el resultado no se guardan en ningún lado.
- [ ] La política de privacidad describe el tratamiento y sube de versión; el formulario exige el consentimiento.
- [ ] Hay un tope de gasto activo en la Console y un interruptor que apaga la función sin desplegar código.
- [ ] HTML semántico, un solo `<h1>`, `<main>` con todo el contenido, accesible por teclado y lector de pantalla.
- [ ] Todas las iteraciones terminadas y con la Definition of Done global de `_planificacion/README.md`.

## Riesgos
- **Gasto por abuso:** se contiene con capas (I03) y con el tope de la Console. En el peor caso la herramienta se pausa hasta el mes siguiente.
- **Marca Claude:** la aprobación de Anthropic todavía no existe y Felipe asumió el riesgo de usar el logo antes (24-12-2026). Podría tener que retirarse; ADR-145 define el plan B (nombre en texto).
- **Calidad en español:** Haiku 5.5 se valida en I02 con CVs ficticios antes de construir.
- **Inyección de prompt:** el CV es dato, nunca instrucción; salida estructurada y render con `textContent`.
- **CPU del Worker:** un PDF grande podría superar los 10 ms del plan gratuito (AT-181); se mide en I03.
- **Contexto chileno frente a Harvard:** en Chile es común poner foto y RUT, y la guía de Harvard pide no incluir foto, edad ni género. I02 define cómo se comunica.
- **Política de uso de Anthropic:** se mantiene fuera de lo de alto riesgo si nunca se califica a la persona para un empleo (sin puntajes ni veredictos).
