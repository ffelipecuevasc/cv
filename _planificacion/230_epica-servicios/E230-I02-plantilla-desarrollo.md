# E230-I02 · Plantilla de página de servicio y Desarrollo de Software
- **Estado:** [ ] Pendiente
- **Épica:** E230 · Servicios · **Prioridad:** P1 · **Tamaño:** M
- **Depende de:** E230-I01 · **Hallazgos que cierra:** — · **ADR relacionados:** ADR-005, ADR-015, ADR-017, ADR-020, ADR-036, ADR-047, ADR-053, ADR-063, ADR-129, ADR-136; registra ADR-137 (tentativo)
- **Rama:** `servicios`.

> Estados posibles: [ ] Pendiente · [~] En curso · [x] Terminada · [!] Bloqueada

## Objetivo
Construir la plantilla común de página de servicio y publicar con ella la página **Desarrollo de Software** en `es-CL` y `en-US`, con los servicios 1 a 5 del catálogo.

## Contexto y referencias
- ADR-136 y los textos aprobados en E230-I01 (bitácora de I01).
- Componentes existentes: `Card`, `Tag`, `SectionHeader`, `Band`, `Button`, `Icon` (Material Symbols Light, ADR-063), `ContourLines` y las texturas de E200 (`DESIGN.md` 4.5), `StepsBand` del Foro.
- Portafolio (`src/content/portfolio/page.json`) para los casos reales.
- Datos estructurados: `src/components/seo/structured-data.ts` y `JsonLd.astro`.

## Composición elegida (Felipe la eligió el 24-12-2026; va en ADR-137)
Referencia visual: tablero «Opción B3 · Tarjeta tipo invitación» de la vista previa «Vista previa: página Desarrollo de Software» (lienzo de Claude Design, archivo `IndiceV3.dc.html`). La vista previa manda en disposición y detalles; los valores exactos son los de `DESIGN.md` con el bloque de `insumos/DESIGN-bloque-servicios.md`.

1. **Cabecera (fondo `bg` con campo de puntos y halo en oscuro):**
   - Ruta de migas «Inicio / Servicios / Desarrollo de Software» en lugar del rótulo kicker.
   - `<h1>` en dos líneas: «Construyo el sistema» en Sora 600 y, en su propia línea, «y le enseño a tu equipo a mantenerlo.» en Sora 300 recta con color `accent`, como la frase destacada del hero de Inicio, sin máquina de escribir.
   - Bajada de una o dos frases, ancho máximo de 52 caracteres.
   - A la derecha (desde 1.024 px; debajo en móvil), la **tarjeta de reserva tipo invitación**: panel `surface` con sombra `card`, marco interior de 1 px `border` a 10 px del borde y cuatro esquinas doradas de 14 px. Dentro: ícono de calendario y «Próximo horario libre»; el día en un número grande (Sora 300, 6,5 rem) con mes y día de la semana al lado; regla fina con un rombo dorado al centro; cuatro horarios como botones de radio, con el elegido subrayado en dorado; botones de día anterior y siguiente; botón primario grande «Agendar a las 9:15» con flecha; pie con «Google Meet» y «15 minutos · hora de Chile».
   - **En esta iteración la tarjeta es estática y sin JavaScript:** muestra «Lunes, miércoles y viernes» como fecha y «8:00 a 11:00» en lugar de los horarios, y el botón lleva a `#agenda`. E240-I05 la llena con la disponibilidad real en el mismo alto reservado (CLS 0).
2. **Índice de los 5 servicios:** lista de enlaces a `#s1`–`#s5`, cada uno con su ícono de servicio de 28 px.
3. **Servicios en franjas escalonadas:** una franja por servicio, que alternan `band` con curvas de nivel y `bg` con campo de puntos. Cada franja: a la izquierda, el ícono del servicio de 56 px con una regla dorada que se desvanece hacia la derecha, el `<h2>` y «para quién es»; a la derecha, qué incluye (3 a 4 puntos con viñetas de rombo dorado), las tecnologías como `Tag` y el enlace al caso real.
4. **Agenda (`#agenda`):** cierre provisorio de ADR-136 (correo y Contacto) hasta que E240-I05 ponga la agenda propia.

«Cómo trabajo» y «Preguntas frecuentes», que estaban en la composición propuesta antes, no están en la versión elegida y salen de esta iteración; se vuelven a sumar solo si Felipe lo pide.

### Íconos de servicio
- Cinco íconos propios en la retícula de 24 px, trazo de 1,25 px (1,3 px a 28 px), sin relleno: 1 ventana web, 2 tablero de gestión, 3 llaves con escudo, 4 nube con flecha hacia arriba y 5 indicador de rendimiento; más el de calendario de la tarjeta.
- Forma principal con trazo en degradado de `primary` a `orient-600` (oscuro: `vibrant` a `orient-200`) y detalle en `gold-deep` (oscuro: `gold`).
- Son una excepción a Material Symbols Light (`DESIGN.md` 7.14), como `ai-chip`: van en `icons.ts` con su propio formato de trazo y se registran en ADR-137. Decorativos (`aria-hidden`). Cada degradado lleva un `id` único por página.
- Las mismas formas sirven para Asesoría de IA y Capacitación con íconos propios de cada servicio (I03 e I04).

### Detalles de acabado
- Viñetas de lista: rombo de 6 px con contorno de 1 px `gold-deep` (oscuro: `gold`), girado 45°.
- Botón primario: al pasar, la flecha se corre 5 px (350 ms); con movimiento reducido no se mueve.
- Sin texto en dorado sobre fondo claro (4.3): en claro el dorado solo va en contornos, rombos y esquinas, con `gold-deep`.

## Alcance
- Colección `services` en `src/content/services/` con su esquema en `content.config.ts` y la entrada `desarrollo`.
- Plantilla en `src/components/services/` (componentes de la cabecera, la grilla, los pasos, las preguntas y el cierre).
- Páginas `src/pages/es/servicios/desarrollo-de-software.astro` y `src/pages/en/services/software-development.astro`.
- Clave nueva en `src/i18n/routes.ts` (por ejemplo `servicesDevelopment`), con su selector de idioma.
- JSON-LD: un `Service` por servicio con `provider` apuntando al `Person` del sitio, `serviceType`, `areaServed` y `availableLanguage`; sin `Offer` mientras no haya precios.
- SEO: título, descripción, canónica, `hreflang` y miniatura Open Graph por defecto.
- Movimiento: la aparición al hacer scroll de ADR-129 en los encabezados de sección y el desplazamiento de la flecha del botón; nada más.
- Controles nuevos en `verify:seo`: un `<h1>`, encabezados sin saltos, 5 servicios en `es` y `en`, `Service` igual a los datos, enlace de agenda presente.
- Bloque para `DESIGN.md` (5.2, 5.3, 7.3, 7.14, 7.16 y 11.16), ya redactado en `insumos/DESIGN-bloque-servicios.md`, para que lo aplique Felipe (ADR-033).

## Fuera de alcance
- La barra de navegación (I05). Hasta I05, la página se revisa entrando por la URL.
- La agenda propia (E240).

## Tareas
- [ ] Registrar ADR-137 con la composición elegida y la excepción de los íconos de servicio.
- [ ] Esquema y datos de la colección `services`.
- [ ] Íconos de servicio y de calendario en `icons.ts`.
- [ ] Plantilla (cabecera con tarjeta de reserva estática, índice y franjas) y página Desarrollo de Software en es/en, claro y oscuro.
- [ ] JSON-LD `Service` y SEO.
- [ ] Controles en `verify:seo`, probando que cada uno falla ante un caso roto.
- [ ] Revisión visual en local de 360 a 1.920 px, teclado y sin JavaScript.
- [ ] Pasar a la bitácora el bloque de `insumos/DESIGN-bloque-servicios.md`, con las medidas reales.

## Archivos previstos
- Crear: `src/content/services/desarrollo.json`, `src/components/services/*.astro` (incluido `BookingCard.astro`), las dos páginas.
- Modificar: `src/components/ui/icons.ts`, `src/content.config.ts`, `src/i18n/routes.ts`, `src/i18n/ui.ts` (si hace falta), `src/components/seo/structured-data.ts`, `scripts/verify-seo.mjs`.

## Criterios de aceptación
- [ ] La página existe en `/es/` y `/en/` con paridad y el selector de idioma lleva a la equivalente.
- [ ] Los 5 servicios salen de los datos, sin textos repetidos a mano.
- [ ] Un solo `<h1>`, encabezados sin saltos, contraste ≥ 4,5:1 en claro y oscuro (también `text-soft` donde una curva de nivel cruza la franja).
- [ ] La tarjeta de reserva deja el alto reservado que E240-I05 necesita, sin CLS.
- [ ] Sin JavaScript nuevo en la página, salvo el que ya cargan todas.
- [ ] `build`, `check`, `lint`, `format:check`, `verify`, `verify:seo` y `check:i18n` sin errores.
- [ ] Cumple la Definition of Done global.

## Riesgos y notas
- La plantilla debe aceptar las tres categorías sin cambios de código: si Asesoría de IA o Capacitación necesitan un bloque distinto, se agrega como bloque opcional de los datos.

## Cierre obligatorio
- [ ] Actualizar estado en este archivo, en `_planificacion/README.md` y en `00_producto/registro-log.md`
- [ ] Registrar hallazgos nuevos en `auditoria-tecnica.md` y decisiones nuevas en `decisiones.md`
- [ ] Escribir la bitácora en `99_bitacora/`
- [ ] Sugerir mensaje de commit (máx. 200 caracteres)

## Nota del 24-12-2026
Felipe revisó siete vistas previas (A, B, C, B1, B2, B3 y B4) y eligió la B3, «Tarjeta tipo invitación».
