# E220-I05 · Página del analizador y vista de resultados
- **Estado:** [ ] Pendiente
- **Épica:** E220 · Analizador de CV con IA · **Prioridad:** P1 · **Tamaño:** L
- **Depende de:** E220-I03, E220-I04 · **Hallazgos que cierra:** — · **ADR relacionados:** ADR-149 y ADR-150 (registrados en E220-I01), ADR-036, ADR-033, ADR-046, ADR-047, ADR-063, ADR-069, ADR-122, ADR-124, ADR-145

> Estados posibles: [ ] Pendiente · [~] En curso · [x] Terminada · [!] Bloqueada

## Objetivo
Construir la página del analizador en `/es/` y `/en/`.
- **Antes de analizar:** explica qué hace la herramienta y que la potencia Claude, con su SVG visible; ofrece un apartado de LinkedIn para quien no tiene CV, y recibe solo PDF.
- **Después de analizar:** reemplaza el contenido de `<main>` por una vista de resultados llamativa, con Crítico, Importante y Leve, y Fortalezas al final.
- Cada categoría lleva color, ícono de Material Symbols Light y rótulo.

## Contexto y referencias
- `DESIGN.md` 11.17 (analizador), 11.11 (Recursos), 7.14 (iconografía), 4 (color), 7.10 (formularios), 9 (Tailwind); ADR-036 (composición por página, validada por Felipe); ADR-033 (Felipe edita `DESIGN.md`).
- Íconos:
  - `src/components/ui/icons.ts` y `Icon.astro`: los nuevos se copian como trazados de `material-symbols-light` (Iconify), variante `-outline`, sin dibujar a mano (ADR-063);
  - ya existen `alert`, `info`, `check`, `search`, `download` y `restart`.
- Claude: `src/assets/technologies/claude.svg` (color `#D97757`, no se altera, ADR-145; la aprobación de Anthropic no existe y el uso es riesgo aceptado por Felipe). Va sobre `--tech-plate-bg` (`bg` en claro y `orient-50` en oscuro, ADR-145).
- LinkedIn: `brandIcons.linkedin`. Recursos ya lo muestra en `orient-600` sobre una placa (`DESIGN.md` 11.11).
- No existe color de error ni de severidad: AT-098 se cerró sin token. La sección 9 exige que todo color nuevo entre primero en `DESIGN.md`.
- CSP (ADR-092): `connect-src 'self'` y Turnstile ya permitidos. Un script nuevo empaquetado por Astro sale de `'self'`; un script en línea exige su hash.
- Exportación de LinkedIn: perfil → «Más» o «Recursos» → «Guardar en PDF», en un computador. Riesgo con tildes y ñ (AT-180).

## Alcance
- **Composición (ADR-149, A «Formulario y guía lado a lado»).** Rige `DESIGN.md` 11.17; aquí, el resumen:
  1. **Cabecera** con campo de puntos: rótulo «Comunidad», `<h1>` («Analizador de CV con IA» / «AI resume analyzer»), bajada con la guía de Harvard enlazada y el SVG de Claude en placa con «Potenciado por Claude Haiku 5.5, de Anthropic».
  2. **Dos columnas** sobre `bg-alt` (7 + 5 desde 1.024 px; una bajo esa medida, formulario primero).
     - **Formulario (7):**
       - zona de carga (`DESIGN.md` 7.10), con `accept="application/pdf"` y validación de tipo y tamaño en el navegador;
       - casilla de consentimiento (textos de I04);
       - Turnstile al primer foco;
       - botón «Analizar mi CV»;
       - avisos de IA y de afiliación (I04).
     - **Guía (5):**
       - «Cómo funciona», 3 pasos en línea de tiempo vertical: subes tu PDF; Claude lo revisa con la guía de Harvard; ves hallazgos y recomendaciones aquí mismo;
       - «¿No tienes un CV listo?»: ícono de LinkedIn de 56 px sobre placa de 80 px; 3 pasos (Yo → Ver perfil; «Más» o «Recursos» → «Guardar en PDF»; súbelo aquí); nota de que el PDF de LinkedIn es un punto de partida; enlace a la plantilla de viñetas de Harvard (página oficial).
  3. **Sin JavaScript:** el panel del formulario se reemplaza por un aviso con enlaces a Empleabilidad y a la guía de Harvard; la guía se mantiene.
- **Estado de espera:**
  - mensaje en una región `role="status"` («Claude está revisando tu CV…»);
  - el botón lleva `aria-busy="true"`, ignora otro clic y nunca se deshabilita (ADR-035);
  - sin animaciones intrusivas y con movimiento reducido respetado;
  - tiempo máximo del lado del cliente con un mensaje de reintento.
- **Vista de resultados (reemplaza el contenido de `<main>`):**
  - El encabezado, el pie y la URL no cambian.
  - El foco pasa al `<h1>` de resultados y la página sube al inicio.
  - **Cabecera del resultado:**
    - SVG de Claude en placa con «Análisis generado con Claude Haiku 5.5, de Anthropic»;
    - `resumen`;
  - **Índice:** 4 contadores por categoría con ícono, número y rótulo, enlazados a cada sección; en la columna izquierda (4 de 12) y pegajoso desde 1.024 px, arriba en 2 × 2 bajo esa medida.
  - **Secciones en este orden**, cada una con un `<h2>`, su color, su ícono y un mensaje si viene vacía («Sin hallazgos en esta categoría»):
    - Crítico (ícono sugerido `error`);
    - Importante (`warning`);
    - Leve (`info`);
    - **Fortalezas al final** (`verified` o `thumb-up`).
  - **Tarjeta de hallazgo:**
    - título;
    - «Lo que vimos» (hallazgo);
    - «Qué te recomendamos» (recomendación, con ícono `lightbulb`);
    - chip con el criterio de Harvard;
    - si existe, bloque «Antes / Después» con una sola viñeta de muestra.
  - **Tarjeta de fortaleza:** título, detalle y chip del criterio.
  - **Pie de la vista:**
    - aviso de IA;
    - recordatorio de que el resultado no se guarda y se pierde al recargar;
    - enlace a la guía de Harvard;
    - botón «Analizar otro CV», que restaura el formulario vacío y devuelve el foco.
  - Si `es_cv` es falso, una vista breve explica que el documento no parece un CV y ofrece volver a intentar.
- **Render seguro:** todo texto que viene de la IA se inserta con `textContent` o nodos creados, nunca con `innerHTML`.
- **Tokens de severidad (ADR-150, definidos y validados en I01):** esta iteración los declara tal como quedaron en `DESIGN.md`.
  - cuatro semánticos por tema, por ejemplo `--color-severity-critical`, `-major`, `-minor` y `-strength`;
  - tonos propuestos: rojo, ámbar, azul y verde;
  - contraste medido en claro y oscuro: 4,5 para texto y 3 para íconos y bordes;
  - el color va en el borde izquierdo, el ícono y el fondo suave de la tarjeta, y el texto conserva `text`;
  - si al construir falla el contraste AA, se vuelve a Felipe antes de cambiar un valor.
- **Rutas y navegación:**
  - `/es/recursos/analizador-cv/` ↔ `/en/resources/resume-analyzer/` en el mapa de rutas;
  - franja destacada propia en «Empleabilidad» de la bóveda de Recursos, entre el encabezado del grupo y su grilla, con el logo de Claude (`DESIGN.md` 11.11); no es un recurso de `items.json` (ni `url` ni `article`). Queda construido pero sin publicarse hasta que I06 active la función;
  - metadatos propios, sitemap y `hreflang`.
- **Íconos nuevos** de `material-symbols-light`, solo los que use la página. Propuesta:
  - `upload-file`;
  - `picture-as-pdf`;
  - `error`;
  - `warning`;
  - `verified`;
  - `lightbulb`;
  - `auto-awesome`;
  - `compare-arrows`.

## Fuera de alcance
- Descargar, imprimir o exportar el resultado, o generar un CV con la IA.
- Guardar el resultado entre visitas (`localStorage`, `sessionStorage` o URL).
- Texto pegado, Word o imágenes como entrada.
- Editar `DESIGN.md`: el bloque va en la bitácora (ADR-033).

## Tareas
- [ ] Confirmar que Felipe aplicó en `DESIGN.md` la composición y los tokens validados en I01.
- [ ] Acordar con Felipe, al inicio, cómo se publica el bloque en la activación (la variable del Worker no oculta un enlace de una página estática) y si la página va en el sitemap e indexable antes de eso.
- [ ] Copiar los trazados nuevos a `icons.ts` con su ícono de origen en un comentario.
- [ ] Crear la página es/en, sus componentes y el script de cliente (subida, validación, Turnstile, espera, render y reinicio), sin dependencias.
- [ ] Agregar las rutas al mapa, el diccionario, el bloque destacado en Recursos (sin publicar), sitemap y metadatos.
- [ ] Ampliar `verify:seo` y `check:i18n`:
  - paridad;
  - un solo `<h1>`;
  - `accept="application/pdf"`;
  - SVG de Claude presente y sin alterar;
  - apartado de LinkedIn;
  - enlace a Harvard;
  - sin `innerHTML` en el script del analizador;
  - sin enlaces de descarga generados;
  - controles de la bóveda que el bloque destacado afecte (conteo de h4 y logo de Claude en las temáticas; «Inteligencia Artificial» sigue sin él).
- [ ] Revisar la CSP: si hay script en línea, actualizar los hashes (bloque de `public/_headers` para Felipe).
- [ ] Revisar accesibilidad con teclado y lector de pantalla, en claro y oscuro, de 360 a 1.920 px.
- [ ] Si lo implementado se aparta de ADR-149 o ADR-150, detenerse y registrar un ADR nuevo.

## Archivos previstos
- Crear:
  - `src/pages/es/recursos/analizador-cv.astro`;
  - `src/pages/en/resources/resume-analyzer.astro`;
  - `src/components/cv-analyzer/` (formulario, apartado LinkedIn y vista de resultados);
  - `src/scripts/cv-analyzer.ts`;
  - `src/content/cv-analyzer/page.json` (completa lo de I04).
- Modificar: `src/components/ui/icons.ts`, `src/i18n/routes.ts`, `src/i18n/ui.ts`, `src/content/resources/page.json`, `src/styles/global.css` (solo con los tokens ya fijados en `DESIGN.md`), `scripts/verify-seo.mjs`, `scripts/check-i18n.mjs`, documentos de planificación.

## Criterios de aceptación
- [ ] Solo se puede elegir PDF; otro formato muestra un error claro sin llamar al Worker.
- [ ] El SVG de Claude aparece en la cabecera y en el resultado, sin cambios de color ni proporción.
- [ ] El apartado de LinkedIn se ve, con su SVG destacado y los pasos para descargar el CV.
- [ ] Tras el análisis, el contenido de `<main>` muestra Crítico, Importante, Leve y Fortalezas al final, cada uno con color, ícono y rótulo, con contraste AA en ambos temas.
- [ ] No existe ningún botón ni enlace para descargar resultados.
- [ ] «Analizar otro CV» deja la página como al cargar, sin restos del CV anterior.
- [ ] Paridad es/en; un solo `<h1>` por vista; foco gestionado y anuncios con `role="status"`.
- [ ] Sin JavaScript se ve el aviso alternativo.
- [ ] El bloque destacado de «Empleabilidad» está construido y no se ve en el sitio hasta la activación.
- [ ] `pnpm build`, `pnpm check`, `pnpm lint`, `pnpm format:check`, `pnpm verify`, `pnpm verify:seo` y `pnpm check:i18n` sin errores.
- [ ] Core Web Vitals sin regresión frente a ADR-015 en la página nueva.
- [ ] Cumple la Definition of Done global.

## Verificación
- Recorrido con Playwright MCP (ADR-109): es y en, claro y oscuro, 360, 768, 1.024 y 1.920 px, en tres estados (formulario, espera simulada y resultado con datos de prueba).
- Prueba manual con NVDA o el lector que use Felipe: orden de lectura del resultado y anuncios.

## Riesgos y notas
- Una vista muy cargada en móvil: priorizar el resumen y los contadores, y dejar las tarjetas en una columna.
- Si Anthropic no aprueba el logo (ADR-145), se reemplaza por el nombre en texto sin tocar el resto.
- El ámbar de «Importante» suele fallar contraste como texto sobre blanco: por eso el texto de las tarjetas va en `text` y el color solo en bordes, íconos y fondos.

## Cierre obligatorio
- [ ] Actualizar estado en este archivo, en `_planificacion/README.md` y en `00_producto/registro-log.md`
- [ ] Registrar hallazgos nuevos en `auditoria-tecnica.md` y decisiones nuevas en `decisiones.md`
- [ ] Escribir la bitácora en `99_bitacora/`, con los ajustes a `DESIGN.md` que aparezcan al construir
- [ ] Sugerir mensaje de commit (máx. 200 caracteres)
