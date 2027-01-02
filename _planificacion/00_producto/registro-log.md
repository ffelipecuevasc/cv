# Registro · Lo que falta

**Fuente única de verdad** del trabajo pendiente. Si discrepa con `_planificacion/README.md`, prevalece este archivo.

- **Épica actual:** **E210 · Mejora continua** (`210_epica-mejora-continua/`, épica permanente que nunca se cierra, ADR-128); **E210-I20 `[~]` en curso**, implementada en local el 02-01-2027 (ADR-165; abre y resuelve AT-197; falta merge, producción y PageSpeed); **E210-I19 `[x]` terminada** el 01-01-2027 (Privacidad con mapa de datos, ADR-164; `main` en `9bcbd8b`; `verify:seo` 2.431; AT-195 y AT-196 resueltos; PageSpeed 100 en las 16 mediciones y lectura en producción sin diferencias); **E210-I18 `[x]` terminada** el 31-12-2026; **E210-I17 `[x]` terminada** el 31-12-2026; **E210-I16 `[x]` terminada** el 31-12-2026 (coherencia de datos entre el sitio y los CV, ADR-162; `main` en `15c1669`; 39 páginas, sitemap de 34 URL, `verify:seo` 2.421, `check:i18n` 481, `check:redirects` 344 y `test` 86; PageSpeed 100 en Rendimiento, Accesibilidad, Prácticas recomendadas y SEO en Inicio e Instructor (32 mediciones), LCP 1,05 s en móvil y 0,40 s o menos en escritorio); E210-I15 `[x]` terminada el 29-12-2026 (CV en inglés, idioma y alcance, ADR-161; `main` en `a975919`; 39 páginas, sitemap de 34 URL, `verify:seo` 2.421, `check:i18n` 481, `check:redirects` 331 y `test` 86; PageSpeed 100 en Rendimiento, Accesibilidad, Recomendaciones y SEO en las 4 páginas medidas (32 mediciones), LCP 1,05 s en móvil y 0,28 s en escritorio; pendientes en `registro-log.md`); E210-I06 `[x]` terminada el 22-12-2026 (conteo de las cifras de Inicio, ADR-134; abre y resuelve AT-178; mergeada en `main`, `8cd0b68`) y E210-I07 `[x]` terminada el 22-12-2026 (marco único de certificaciones y credencial nueva, ADR-135; mergeada en `main`, `c1b540a`; PageSpeed de Educación hecho, sin regresión); última terminada: **E240-I07 `[x]`** el 27-12-2026, y con ella la épica **E240 · Agenda** (antes, E240-I06 `[x]` el 26-12-2026). **E210-I08 `[x]` terminada** el 28-12-2026 (Inicio como instructor de desarrollo con agentes de IA y hreflang `es` y `en`, ADR-155; `main` en `3b79e96`; PageSpeed de Inicio sin regresión). **E210-I09 `[x]` terminada** el 28-12-2026 (Educación: jerarquía de la Formación Académica, ADR-156; `main` en `4f30a14`; PageSpeed de Educación sin regresión). **E210-I10 `[x]` terminada** el 29-12-2026 (SEO de las páginas interiores, ADR-157; `main` en `415db6a`; PageSpeed de Instructor y del artículo sin regresión). **E210-I11 `[x]` terminada** el 29-12-2026 (títulos y descripciones según el mapa de palabras clave, ADR-158; `main` en `38e8f1f`; producción comprobada). **E210-I12 `[x]` terminada** el 29-12-2026 (artículo de Pearson VUE, ADR-159; `main` en `5d5aea8`; producción comprobada; PageSpeed sin regresión). **E210-I13 `[x]` terminada** el 29-12-2026 (artículo de Pearson VUE para leer de un vistazo, ADR-160; `main` en `73fcd8b`; producción comprobada; PageSpeed 100 en las 4 mediciones). **E210-I14 `[x]` terminada** el 29-12-2026 (aviso de atención en oscuro y cifras clave del artículo de Pearson VUE; `main` en `e339ee8`; producción comprobada; PageSpeed 100 en las 4 mediciones). E210-I00 `[x]` terminada el 08-12-2026; E210-I01 `[x]` terminada el 08-12-2026 (PageSpeed Insights hecho el 08-12-2026: Inicio, Desarrollador y Foro con 99 en móvil y 100 en escritorio, LCP 1,7 s y 0,5 s; sin regresión frente a E190-I04); E210-I02 `[x]` terminada el 08-12-2026 y mergeada en `main` (`0ac54cb`); PageSpeed Insights del artículo hecho el 08-12-2026: 100 en rendimiento en móvil y escritorio, LCP 1,5 s y 0,4 s, CLS 0; sin línea base previa, queda como la suya. E210-I03 `[x]` terminada el 08-12-2026 (Cloudflare Web Analytics, ADR-131; cierra AT-168). E210-I04 `[x]` terminada el 09-12-2026 (rediseño del artículo de especs, ADR-132; abre AT-175). E210-I05 `[x]` terminada el 10-12-2026 (Instructor: logos de los bootcamps, experiencia destacada de Alun y relatorías nuevas, ADR-133; ajuste posterior: tarjeta de Alun en dos columnas desde 1.024 px; abre AT-176; PageSpeed de Instructor pendiente). PageSpeed Insights del artículo en producción tras el rediseño (09-12-2026, verificado por el agente con `scripts/psi.mjs`, `/es/` y `/en/`): rendimiento, accesibilidad y recomendaciones 100 en móvil y escritorio; LCP 1,1 s en móvil y 0,3 s en escritorio, CLS 0 y TBT 0 ms; sin regresión frente a la línea base (100, LCP 1,5 s y 0,4 s, CLS 0). SEO no se midió (`psi.mjs` no tiene esa categoría). Antes: **E200 · Ajustes visuales `[x]` terminada el 26-11-2026** (cierre final: `99_bitacora/2026-11-26_E200-cierre.md`; 17 iteraciones, E200-I00 a E200-I15). `preview_urls` apagado en `main` (ADR-124) y Turnstile sin workers.dev (AT-100).
- **Producción:** `main` en `7f4e0bc` (31-12-2026): E210-I17 publicada; comprobado el mismo día, por HTTP contra el build de ese commit y con navegador en `/es/educacion/` y `/en/education/`. Antes: `main` en `15c1669` (31-12-2026): E210-I16 publicada; comprobado el mismo día que las 39 páginas tienen el título, la descripción, el `<main>`, el pie y el JSON-LD idénticos al build local de ese commit. Antes: `main` en `a975919` (29-12-2026): E210-I15 publicada; comprobado el mismo día que las 39 páginas tienen el `<main>`, el pie y el JSON-LD idénticos al build local de ese commit. Antes: `main` en `e339ee8` (29-12-2026): E210-I14 publicada; comprobado el mismo día que las 2 páginas del artículo y las 2 de especs tienen el `<main>` idéntico al build local de ese commit. Antes: `main` en `73fcd8b` (29-12-2026): E210-I13 publicada; comprobado el mismo día que las 2 páginas del artículo y las 2 de especs tienen el `<main>` idéntico al build local de ese commit. Antes: `main` en `5d5aea8` (29-12-2026, fast-forward desde `ed8219b`): E210-I12 publicada; comprobado el mismo día que las 2 páginas del artículo, el índice de Recursos y especs, en es y en, tienen el `<main>` y el JSON-LD idénticos al build local de ese commit. Antes: `main` en `38e8f1f` (29-12-2026, fast-forward desde `33d9edb`): E210-I11 publicada; comprobado el mismo día, por contenido y no por hash: títulos y descripciones de Capacitación, Asesoría de IA, Recursos, especs y Educación en es y en, curso 10 de Capacitación (`<h2>` y JSON-LD) y tarjeta de especs. Antes: `main` en `415db6a` (29-12-2026, fast-forward desde `b09b51c`): E210-I10 publicada; comprobado el mismo día, por contenido y no por hash: título y bajada de Instructor en es y en, y `dateModified` y las 2 entradas internas del artículo. Antes: `main` en `4f30a14` (28-12-2026): E210-I09 publicada; comprobado en producción el mismo día en `/es/educacion/` y `/en/education/`: 2 destacadas, 1 panel, 3 sellos y 1 marca «Más reciente». Antes: `main` en `3b79e96` (28-12-2026, sin commit de merge; que el despliegue coincide con ese commit es dicho por Felipe): E210-I08 publicada. Comprobado en producción el 28-12-2026: título, descripción y texto alternativo nuevos en `/es/` y `/en/`; `ProfilePage`; 32 URL con `es-CL`, `es`, `en-US`, `en` y `x-default`, iguales a las del sitemap. Antes: `main` en `cbf5478` (27-12-2026, fast-forward desde `dc8fc21`; despliegue `e313a06a`): E240-I07 publicada (Contacto con la agenda propia, sin Calendly, política `2026-12-27`), verificada el 27-12-2026. Antes: `main` en `b4f4106` (25-12-2026, fast-forward desde `2bc42ea`, sin commit de merge): E240 (I01 a I06) publicada y agenda encendida, comprobada el 25 y 26-12-2026. Antes: `main` en `cf0d3c3` (24-12-2026): E230 completa publicada y verificada (6 páginas de servicio, «Servicios ▾» en es y en, sitemap de 32 URL y 404 en `/es/servicios/` y `/en/services/`). Antes: `main` en `c1b540a` (22-12-2026; confirmado con `git rev-parse --short HEAD` en `main` tras el `git pull --ff-only` de Felipe): E210-I00 a E210-I07 mergeadas. E210-I07 verificada en producción el 22-12-2026: `/es/educacion/` y `/en/education/` sirven el marco único, los 3 conteos y la credencial Professional. E210-I06 verificada en producción el 22-12-2026: `/es/` y `/en/` sirven las 5 cifras con `data-value` y el script de `StatsBand` del build. La rama larga `ajustes-visuales` ya no se usa: E210 trabaja en ramas cortas por iteración (ADR-128).
- **Resumen:** 25 épicas · 121 iteraciones · 114 terminadas · 23 épicas terminadas (E230 cerrada el 24-12-2026 y E240 el 27-12-2026; E210 es permanente y no se cierra, ADR-128). Pendientes: 7 iteraciones (E210-I20 y las 6 de E220).
- **Backlog de E210** (ADR-128; antes «Pendientes fuera de épica»): AT-157 (reenvío redundante del tema a Giscus, backlog), AT-168 resuelto en E210-I03 (08-12-2026), BL-02 (Node 26), BL-09 (artículos en la bóveda), BL-10 (HSTS a 6 meses, desde el 08-12-2026), y las ramas viejas del remoto (las borra Felipe, ADR-026; GitHub aún las lista el 31-12-2026). Cerrados en E210-I18 (31-12-2026): AT-131 y el retiro del proyecto Pages `felipe-cuevas-cv` de reversa, con su dominio fuera del widget de Turnstile. AT-170 resuelto (bloques aplicados por Felipe en `e53f470`; cierre registrado el 08-12-2026 al iniciar E210-I01). Detalle y AT abiertos revisados en `210_epica-mejora-continua/epica.md` (E210-I00).
- **Épicas registradas el 24-12-2026:** E220 · Analizador de CV con IA, E230 · Servicios (terminada el mismo día) y E240 · Agenda propia con Google Calendar y Meet. **E230-I01 `[x]` terminada** el 24-12-2026 en la rama `servicios` (textos es-CL y en-US aprobados, ADR-136 Aceptada; abre AT-182), en paralelo con E220-I01 (rama `e220-i01`, sin merge); **E230-I02 `[x]` terminada** el 24-12-2026 (plantilla de página de servicio y Desarrollo de Software, ADR-137; abre AT-183); **E230-I03 `[x]` terminada** el 24-12-2026 (página Asesoría de IA con «Credenciales», ADR-151; cierra AT-182); **E230-I04 `[x]` terminada** el 24-12-2026 (página Capacitación con la ficha de los cursos para empresas, ADR-152); **E230-I05 `[x]` terminada** el 24-12-2026 (grupo «Servicios» en la barra, el menú móvil y el pie, ADR-138). **E240-I01 `[x]` terminada** el 24-12-2026 en la rama `agenda` (Google entrega el enlace de Meet con la cuenta Gmail de Felipe; secretos cargados con `AGENDA_ENABLED=false`; ADR-139 Aceptada). **E240-I02 `[x]` terminada** el 25-12-2026 (endpoint de disponibilidad probado contra Google Calendar real; ADR-140; abre AT-187). **E240-I03 `[x]` terminada** el 25-12-2026 (reserva probada en local). **E240-I04 `[x]` terminada** el 25-12-2026 (política con la agenda y versión `2026-12-25`; ADR-141; se publica al integrar a `main`). **E240-I05 `[x]` terminada** el 25-12-2026 (interfaz de la agenda, ADR-142, con excepción de CLS al rechazar; cierra AT-192). **E240-I06 `[x]` terminada** el 26-12-2026 (pruebas de abuso, salida a producción y guía de mantención; ADR-154; abre y resuelve AT-193 y abre AT-194).
- **Decisión de Felipe (24-12-2026):** E220 queda en pausa hasta cerrar E240. E230 queda cerrada: la analítica de Cloudflare (ADR-131) no incumple «sin JavaScript de terceros». **27-12-2026:** E240 cerrada, con el lector de pantalla como pendiente explícito (decisión de Felipe). **Siguiente paso, sin ejecutar:** llevar `main` a `e220-i01` y retomar E220.
- **Orden decidido por Felipe (24-12-2026):** E230 parte ya, en paralelo con E220-I01; después va E240. E230 y E240 salen a `main` como dicen sus fichas y luego Felipe lleva `main` a `e220-i01`.
- **E230 · Servicios `[x]` terminada** el 24-12-2026 (E230-I06; merge y despliegue de Felipe, `cf0d3c3`). Decisión de Felipe: E230 se publicó ahora, sola, con el llamado a agendar provisorio hacia Contacto; E240 lo reemplazará. PageSpeed en producción: 6 páginas nuevas 100 en móvil y escritorio en dos rondas; Inicio y Contacto sin regresión.
- **Orden de ejecución de épicas:** E10 → E20 → E30 → E40 → E50 → E60 → E70 → E80 → E90 → E100 → E110 → E120 → E130 → E140 → E150 → E155 → E160 → E170 → E180 → E190 → E200 → E210 (épica permanente, al final). Dentro de cada épica se respetan las dependencias declaradas. E155 depende de E140-I02; la constante de versión de la política la define E140-I01 (ADR-083, sustituye en ese punto a ADR-035). **Nota (24-12-2026):** E220, E230 y E240 siguen el orden numérico; si Felipe adelanta una, se anota aquí al iniciarla (`230_epica-servicios/epica.md`, «Orden con E220»). E210 sigue por encargo.
- Estados: [ ] Pendiente · [~] En curso · [x] Terminada · [!] Bloqueada

## Iteraciones por épica (ordenadas por prioridad)

### E10 · Fundaciones técnicas (`10_epica-fundaciones/`)
| Prioridad | ID | Iteración | Tamaño | Depende de | Estado |
|---|---|---|---|---|---|
| P0 | E10-I01 | Preparación de la rama de migración | S | — | [x] Terminada |
| P0 | E10-I02 | Proyecto Astro desde cero con PNPM estricto | M | E10-I01 | [x] Terminada |
| P0 | E10-I03 | Tailwind CSS v4 con @tailwindcss/vite y prueba de compatibilidad | S | E10-I02 | [x] Terminada |
| P0 | E10-I04 | Calidad de código: astro check, ESLint y Prettier | S | E10-I02 | [x] Terminada |
| P0 | E10-I06 | Entorno agéntico: AGENTS.md en Claude Code y Antigravity | S | E10-I02 | [x] Terminada |
| P0 | E10-I07 | i18n base: enrutamiento /es/ y /en/ | M | E10-I03 | [x] Terminada |
| P0 | E10-I09 | Despliegue en Cloudflare: decisión D-14 y previews de la sub-rama | M | E10-I07 | [x] Terminada |
| P1 | E10-I05 | Configuración de WebStorm | S | E10-I04 | [x] Terminada |
| P1 | E10-I08 | README.md de la raíz, versión 1 | S | E10-I04, E10-I07 | [x] Terminada |

### E20 · Sistema de diseño (`20_epica-sistema-diseno/`)
| Prioridad | ID | Iteración | Tamaño | Depende de | Estado |
|---|---|---|---|---|---|
| P0 | E20-I01 | Definición del DESIGN.md v1 | M | E10-I03 | [x] Terminada |
| P0 | E20-I02 | Tokens en @theme y tema claro/oscuro | M | E20-I01 | [x] Terminada |
| P0 | E20-I03 | Tipografía autoalojada e iconografía SVG | M | E20-I02 | [x] Terminada |
| P0 | E20-I04 | Sistema de movimiento sin AOS | M | E20-I02 | [x] Terminada |
| P0 | E20-I05 | Primitivas de componentes | M | E20-I03, E20-I04 | [x] Terminada |
| P1 | E20-I06 | Íconos Material Symbols Light | M | E20-I03, E20-I05 | [x] Terminada |
| P1 | E20-I07 | Estrellas rellenas en testimonios | S | E20-I06 | [x] Terminada |

### E30 · Layout global (`30_epica-layout-global/`)
| Prioridad | ID | Iteración | Tamaño | Depende de | Estado |
|---|---|---|---|---|---|
| P0 | E30-I01 | BaseLayout, head/SEO y tema sin parpadeo | M | E20-I02, E10-I07 | [x] Terminada |
| P0 | E30-I02 | Diccionario de interfaz, rutas equivalentes y contenido bilingüe | M | E30-I01 | [x] Terminada |
| P0 | E30-I03 | Logotipo: ícono SVG y máquina de escribir con paridad exacta | M | E30-I02, E20-I03 | [x] Terminada |
| P0 | E30-I04 | Navbar de escritorio rediseñada | M | E30-I03 | [x] Terminada |
| P0 | E30-I05 | Navbar móvil | M | E30-I04 | [x] Terminada |
| P0 | E30-I06 | Pie de página rediseñado y volver arriba | S | E30-I04 | [x] Terminada |
| P0 | E30-I07 | Ajustes de navbar y pie tras la revisión en la preview | M | E30-I06 | [x] Terminada |
| P1 | E30-I08 | Botón de menú móvil oculto desde 1.280 px | S | E30-I05, E30-I07 | [x] Terminada |

### E40 · Página Inicio (index.html) (`40_epica-inicio/`)
| Prioridad | ID | Iteración | Tamaño | Depende de | Estado |
|---|---|---|---|---|---|
| P0 | E40-I01 | Hero rediseñado sin scroll en escritorio | M | E30-I06, E20-I05 | [x] Terminada |
| P1 | E40-I02 | Franja de trayectoria y testimonios | M | E40-I01 | [x] Terminada |
| P1 | E40-I03 | SEO y datos estructurados de la portada | S | E40-I02 | [x] Terminada |
| P0 | E40-I04 | Hero simplificado y separadores de la banda | M | E30-I07 | [x] Terminada |

### E50 · Página Educación (educacion.html) (`50_epica-educacion/`)
| Prioridad | ID | Iteración | Tamaño | Depende de | Estado |
|---|---|---|---|---|---|
| P1 | E50-I01 | Formación académica y diplomados | M | E30-I06 | [x] Terminada |
| P1 | E50-I02 | Gabinete de certificaciones y JSON-LD | M | E50-I01 | [x] Terminada |
| P1 | E50-I03 | Ajustes de certificaciones tras la revisión en la preview | S | E50-I02 | [x] Terminada |

### E60 · Página Experiencia (experiencia.html) (`60_epica-experiencia/`)
| Prioridad | ID | Iteración | Tamaño | Depende de | Estado |
|---|---|---|---|---|---|
| P1 | E60-I01 | Página de resumen de experiencia | M | E30-I06 | [x] Terminada |
| P1 | E60-I02 | Ajustes de Experiencia tras la revisión en la preview | S | E60-I01 | [x] Terminada |

### E70 · Página Desarrollador (desarrollador.html) (`70_epica-desarrollador/`)
| Prioridad | ID | Iteración | Tamaño | Depende de | Estado |
|---|---|---|---|---|---|
| P1 | E70-I01 | Aspectos técnicos y muro de tecnologías | M | E60-I01 | [x] Terminada |
| P1 | E70-I02 | Portafolio filtrable y JSON-LD | M | E70-I01 | [x] Terminada |
| P1 | E70-I03 | Ajustes de Desarrollador tras la revisión en la preview | S | E70-I02 | [x] Terminada |
| P1 | E70-I04 | Ajuste del JSON-LD del portafolio | S | E70-I03 | [x] Terminada |

### E80 · Página Docente (docente.html) (`80_epica-docente/`)
| Prioridad | ID | Iteración | Tamaño | Depende de | Estado |
|---|---|---|---|---|---|
| P1 | E80-I01 | Página de docencia universitaria | M | E60-I01 | [x] Terminada |

### E90 · Página Instructor (instructor.html) (`90_epica-instructor/`)
| Prioridad | ID | Iteración | Tamaño | Depende de | Estado |
|---|---|---|---|---|---|
| P1 | E90-I01 | Trayectoria como instructor REUF | M | E60-I01 | [x] Terminada |
| P2 | E90-I02 | Trayectoria como relator (capa de datos) | S | E90-I01 | [x] Terminada |

### E100 · Página Talento Digital (talento-digital.html) (`100_epica-talento-digital/`)
| Prioridad | ID | Iteración | Tamaño | Depende de | Estado |
|---|---|---|---|---|---|
| P1 | E100-I01 | Talento Digital, primera mitad de secciones | M | E60-I01 | [x] Terminada |
| P1 | E100-I02 | Talento Digital, segunda mitad de secciones | M | E100-I01 | [x] Terminada |

### E110 · Retiro de Eventos (`110_epica-eventos/`, ADR-077)
| Prioridad | ID | Iteración | Tamaño | Depende de | Estado |
|---|---|---|---|---|---|
| P1 | E110-I01 | Retiro de Eventos | S | E30-I06 | [x] Terminada |

### E120 · Página Foro (foro.html) (`120_epica-foro/`)
| Prioridad | ID | Iteración | Tamaño | Depende de | Estado |
|---|---|---|---|---|---|
| P1 | E120-I01 | Página del foro con Giscus bilingüe | M | E30-I06 | [x] Terminada |

### E130 · Página Recursos (recursos.html) (`130_epica-recursos/`, bóveda mixta por ADR-079)
| Prioridad | ID | Iteración | Tamaño | Depende de | Estado |
|---|---|---|---|---|---|
| P1 | E130-I01 | Bóveda mixta: página, modelo y ruta Web & IA | M | E30-I06 | [x] Terminada |
| P1 | E130-I02 | Bóveda mixta: temáticas, descargables y JSON-LD | M | E130-I01 | [x] Terminada |

### E140 · Página Contacto (contacto.html) (`140_epica-contacto/`)
| Prioridad | ID | Iteración | Tamaño | Depende de | Estado |
|---|---|---|---|---|---|
| P1 | E140-I01 | Página, formulario, Turnstile y Calendly | M | E30-I06 | [x] Terminada |
| P1 | E140-I02 | Función de envío del formulario | M | E140-I01, E10-I09 | [x] Terminada |
| P1 | E140-I03 | Corrección: el Worker no atiende los 404 del sitio | S | E140-I02 | [x] Terminada |

### E150 · Página Agradecimiento (agradecimiento.html) (`150_epica-agradecimiento/`)
| Prioridad | ID | Iteración | Tamaño | Depende de | Estado |
|---|---|---|---|---|---|
| P2 | E150-I01 | Página de agradecimiento | S | E140-I02 | [x] Terminada |

### E155 · Página Política de privacidad (`155_epica-privacidad/`)
| Prioridad | ID | Iteración | Tamaño | Depende de | Estado |
|---|---|---|---|---|---|
| P0 | E155-I01 | Página de política de privacidad | S | E30-I06, E10-I09, E140-I02 | [x] Terminada |

### E160 · Página 404 (404.html) (`160_epica-404/`)
| Prioridad | ID | Iteración | Tamaño | Depende de | Estado |
|---|---|---|---|---|---|
| P1 | E160-I01 | Página 404 por idioma | S | E30-I06, E10-I09 | [x] Terminada |

### E170 · Calidad transversal (`170_epica-calidad-transversal/`)
Orden de ejecución (ADR-090): I01, I05, I02, I03, I04. Los IDs no se renumeran.

| Prioridad | ID | Iteración | Tamaño | Depende de | Estado |
|---|---|---|---|---|---|
| P1 | E170-I01 | Revisión de accesibilidad global | M | E40–E160 (todas las épicas de página) | [x] Terminada |
| P1 | E170-I05 | Limpieza técnica | S | E170-I01 | [x] Terminada |
| P1 | E170-I02 | Rendimiento y Core Web Vitals | M | E40–E160 (todas las épicas de página) | [x] Terminada |
| P1 | E170-I03 | Cabeceras de seguridad | M | E40–E160 (todas las épicas de página) | [x] Terminada |
| P1 | E170-I04 | Enlaces rotos y paridad es/en automatizada | S | E40–E160 (todas las épicas de página) | [x] Terminada |

### E180 · Migración de URLs y SEO (`180_epica-migracion-urls/`)
| Prioridad | ID | Iteración | Tamaño | Depende de | Estado |
|---|---|---|---|---|---|
| P0 | E180-I01 | Mapa de URLs y redirecciones 301 | S | E160-I01 | [x] Terminada |
| P0 | E180-I02 | Sitemap bilingüe, robots.txt y canónicas | S | E180-I01 | [x] Terminada |
| P0 | E180-I03 | Comportamiento de / y x-default | S | E180-I01 | [x] Terminada |

### E190 · Despliegue y cutover (`190_epica-cutover/`)
| Prioridad | ID | Iteración | Tamaño | Depende de | Estado |
|---|---|---|---|---|---|
| P0 | E190-I01 | Checklist de precondiciones y ensayo en preview | S | E170-I04, E180-I03 | [x] Terminada |
| P0 | E190-I02 | Plan de cambio de despliegue y plan de reversa | M | E190-I01 | [x] Terminada |
| P0 | E190-I03 | README final y retiro de archivos del sitio antiguo | S | E190-I02 | [x] Terminada |
| P0 | E190-I04 | Verificación posterior al cutover | S | E190-I03 | [x] Terminada |

### E200 · Ajustes visuales (`200_epica-ajustes-visuales/`)
Épica terminada el 26-11-2026: la cerró Felipe de forma expresa (ADR-107). Rama de trabajo prevista `ajustes-visuales` (la crea E200-I01 con autorización de Felipe). ADR previstos en `epica.md` (ADR-107 a ADR-122, aún sin registrar en `decisiones.md`; renumerados en E200-I00).

| Prioridad | ID | Iteración | Tamaño | Depende de | Estado |
|---|---|---|---|---|---|
| P0 | E200-I00 | Registro de E200 y renumeración de sus ADR | S | E190-I04 | [x] Terminada |
| P0 | E200-I01 | Preparación estructural: preview por rama, workers.dev, navegador y documentos | M | E200-I00 | [x] Terminada (24-11-2026) |
| P1 | E200-I02 | Transición de tema con barrido diagonal | S | E200-I01 | [x] Terminada (24-11-2026) |
| P1 | E200-I03 | Tipografía: Sora, Work Sans e IBM Plex Mono | M | E200-I02 | [x] Terminada (25-11-2026) |
| P1 | E200-I04 | Ajustes del pie de página | S | E200-I03 | [x] Terminada (25-11-2026) |
| P1 | E200-I05 | Inicio: curvas de nivel y cifras centradas en la banda de Resumen | S | E200-I03 | [x] Terminada (25-11-2026) |
| P1 | E200-I06 | Educación: puntos, curvas de nivel por franja y bloque REUF con panel de cifras | M | E200-I05 | [x] Terminada (25-11-2026) |
| P1 | E200-I07 | Experiencia: hitos con el año como protagonista, línea de tiempo horizontal y campo de puntos | M | E200-I06 | [x] Terminada |
| P1 | E200-I08 | Desarrollador: campo de puntos y curvas de nivel en «Conjunto de Tecnologías» | S | E200-I07 | [x] Terminada |
| P1 | E200-I09 | Docente: campo de puntos y curvas de nivel por sección, y cargos especiales en dos columnas | M | E200-I08 | [x] Terminada |
| P1 | E200-I10 | Instructor: campo de puntos por sección, curvas de nivel en «Instructor Titular» y planes SENCE a todo el ancho | M | E200-I09 | [x] Terminada |
| P1 | E200-I11 | Talento Digital: puntos y curvas de nivel por franja, cifras centradas y OTEC en cada bootcamp | M | E200-I10 | [x] Terminada |
| P1 | E200-I12 | Foro: campo de puntos en la cabecera y en «Conversación», y curvas de nivel en «Participar en tres pasos» | S | E200-I11 | [x] Terminada |
| P1 | E200-I13 | Contacto: campo de puntos en la cabecera, curvas de nivel en «Canales de contacto» y envío con contorno trazado | M | E200-I12 | [x] Terminada (26-11-2026) |
| P1 | E200-I14 | Recursos: catálogo de rutas con página propia por ruta, «Más recursos» con logos y fondos de la épica | M | E200-I13 | [x] Terminada |
| P1 | E200-I14b | Recursos: «Más recursos» con logos, campo de puntos en la cabecera y cierre de la épica | S | E200-I14 | [x] Terminada |
| P1 | E200-I15 | Miniatura Open Graph: retrato en panel tipo ventana, «> whoami», nombre e insignias | S | E200-I14b | [x] Terminada |

### E210 · Mejora continua (`210_epica-mejora-continua/`)
Épica permanente: nunca se cierra (ADR-128). Una iteración `E210-I<NN>` por encargo (corrección, mejora o nueva), rama corta por iteración desde `main` y revisión en local, sin URL de preview (ADR-124). Backlog en `epica.md`.

| Prioridad | ID | Iteración | Tamaño | Depende de | Estado |
|---|---|---|---|---|---|
| P0 | E210-I00 | Registro de E210 y puesta al día documental tras E200 y ADR-127 | S | — | [x] Terminada (08-12-2026) |
| P1 | E210-I01 | Animaciones de aparición y salida al hacer scroll, solo con CSS y Tailwind | M | E210-I00 | [x] Terminada (08-12-2026; PageSpeed hecho, sin regresión) |
| P1 | E210-I02 | Recursos: categoría «Inteligencia Artificial» y artículo pedagógico de la SKILL especs | M | E210-I01 | [x] Terminada (08-12-2026) |
| P1 | E210-I03 | Cloudflare Web Analytics: CSP, política de privacidad nueva y cierre de AT-168 | S | E210-I02 | [x] Terminada (08-12-2026; cierra AT-168; política `2026-12-08`, `DESIGN.md` 11.14 aplicado, UE excluida, ajuste comprobado por Felipe con captura del panel (08-12-2026), revisión visual hecha) |
| P1 | E210-I04 | Rediseño del artículo de la SKILL especs: cabecera 7 + 5, terminal ilustrativa y patrones nuevos (ADR-132) | M | E210-I03 | [x] Terminada (09-12-2026; rama `e210-i04-articulo-especs`; aprobada por Felipe en la Preview; abre AT-175; PageSpeed del artículo en producción hecho el 09-12-2026, sin regresión frente a su línea base del 08-12-2026) |
| P1 | E210-I05 | Instructor: logos de los bootcamps, experiencia destacada de Alun y relatorías nuevas (ADR-133) | M | E210-I04 | [x] Terminada (10-12-2026; rama `e210-i05-instructor-logos-relatoria`, mergeada con su ajuste posterior en `b57fb8e`; abre AT-176; pendientes abajo) |
| P1 | E210-I06 | Inicio: conteo de las cifras del Resumen con barras doradas y brillo, en JavaScript puro (ADR-134) | S | E210-I05 | [x] Terminada (22-12-2026; rama `e210-i06-cifras-barras-brillo`, mergeada en `8cd0b68`; abre y resuelve AT-178; PageSpeed de Inicio hecho, sin regresión; pendientes abajo) |
| P1 | E210-I07 | Educación: franjas de certificaciones dentro de un marco único y Claude Certified Developer – Professional (ADR-135) | M | E210-I05 | [x] Terminada (22-12-2026; rama `e210-i07-certificaciones-marco-unico`, mergeada en `c1b540a`; revisada y aprobada por Felipe; PageSpeed de Educación hecho, sin regresión; pendientes abajo) |
| P1 | E210-I08 | Inicio: SEO y posicionamiento como instructor de desarrollo con agentes de IA, con hreflang genéricos `es` y `en` (ADR-155) | M | E210-I07 | [x] Terminada (28-12-2026; rama `e210-i08-seo-inicio-agentes-ia`, en `main`, `3b79e96`; ADR-155; `verify:seo` 2.241 de 2.241; PageSpeed de Inicio hecho, sin regresión; pendientes abajo) |
| P1 | E210-I09 | Educación: jerarquía de la Formación Académica en dos niveles, destacadas y panel (ADR-156) | M | E210-I08 | [x] Terminada (28-12-2026; rama `e210-i09-educacion-formacion-jerarquia`, en `main`, `4f30a14`; ADR-156; `verify:seo` 2.251 de 2.251; PageSpeed sin regresión; sin AT nuevo) |
| P1 | E210-I10 | SEO de las páginas interiores: Instructor orientado a la IA, enlaces internos y metadatos (ADR-157) | M | E210-I09 | [x] Terminada (29-12-2026; rama `e210-i10-seo-paginas-interiores`, en `main`, `415db6a`; ADR-157; `verify:seo` 2.324 de 2.324; PageSpeed sin regresión; sin AT nuevo) |
| P1 | E210-I11 | Títulos y descripciones según el mapa de palabras clave: Capacitación, Asesoría de IA, Recursos, especs y Educación | S | E210-I10 | [x] Terminada (29-12-2026; rama `e210-i11-seo-titulos-mapa`, en `main`, `38e8f1f`; ADR-158; `verify:seo` 2.344 de 2.344; producción comprobada; sin AT nuevo) |
| P1 | E210-I12 | Artículo «Tu primer examen con Pearson VUE» y plantilla de artículo sin descarga | M | E210-I11 | [x] Terminada (29-12-2026; rama `e210-i12-articulo-pearson-vue`, en `main`, `5d5aea8`; ADR-159; `verify:seo` 2.399 de 2.399; PageSpeed 100 en las 4 mediciones; sin AT nuevo) |
| P1 | E210-I13 | Artículo de Pearson VUE para leer de un vistazo: avisos destacados, cifras clave y reglas (ADR-160) | S | E210-I12 | [x] Terminada (29-12-2026; rama `e210-i13-articulo-pearson-vue-lectura-visual`, en `main`, `73fcd8b`; ADR-160; `verify:seo` 2.407 de 2.407; PageSpeed 100 en las 4 mediciones; sin AT nuevo) |
| P1 | E210-I14 | Ajustes del artículo de Pearson VUE: aviso de atención sin verde oliva en oscuro y cifras clave en una línea | XS | E210-I13 | [x] Terminada (29-12-2026; rama `e210-i14-ajustes-avisos-cifras`, en `main`, `e339ee8`; sin ADR; `verify:seo` 2.407 de 2.407; PageSpeed 100 en las 4 mediciones; sin AT nuevo) |
| P1 | E210-I15 | Idioma y alcance: CV en inglés, español e inglés con la hora de Chile y Estados Unidos en los servicios (ADR-161) | S | E210-I14 | [x] Terminada (29-12-2026; `main` en `a975919`) |
| P1 | E210-I16 | Coherencia de datos entre el sitio y los CV: CV en español e inglés rehechos, Alura, Alun, Desarrollador, INACAP, Skillnest, alumnos y cifra REUF de Educación (ADR-162) | S | E210-I15 | [x] Terminada (31-12-2026; `main` en `15c1669`) |
| P2 | E210-I17 | Ficha de credencial en el diálogo de certificaciones de Educación: insignia grande, categoría, emisor y fecha, habilidades como etiquetas y «Verificar credencial» como botón (ADR-163) | S | E210-I16 | [x] Terminada (31-12-2026; `main` en `7f4e0bc`) |
| P2 | E210-I18 | Cierre de pendientes: comentarios del código, comprobaciones en producción y cierres documentales | XS | E210-I17 | [x] Terminada (31-12-2026) |
| P2 | E210-I19 | Privacidad: mapa de datos en la cabecera, barra de índice pegajosa con avance de lectura, fichas numeradas y logos de marca en colores originales (ADR-164) | M | E210-I18 | [x] Terminada |
| P2 | E210-I20 | Privacidad: curvas de nivel en la cabecera, marcador en riel en las fichas y retiro de la retícula de las bandas (ADR-165) | S | E210-I19 | [~] En curso |

**E210-I11 terminada (29-12-2026):** Capacitación, Asesoría de IA, Recursos y el artículo de especs nombran en el título a Claude, Claude Code o el desarrollo con IA; Capacitación, Recursos y Educación estrenan descripción; el primer curso para empresas pasa a «Claude Code y agentes de IA» y la tarjeta de especs sigue al título del artículo. Ningún `<h1>`, ruta ni componente cambió. ADR-158 aceptada (el `<title>` de especs sale de `seoTitle`; sustituye en parte a ADR-132); Felipe ya la aplicó en `DESIGN.md` 11.11. `verify:seo` 2.344 de 2.344. No abrió ni cerró AT: AT-175 sigue abierto y el siguiente libre es AT-195. Publicada en `main`, `38e8f1f`. PageSpeed no se midió (solo textos).

**E210-I12 redactada (29-12-2026):** primer artículo de la cola de Recursos (tema T6). Felipe aprobó en el canal el esquema de 9 secciones, el diseño «Pase de examen» (entre 3 opciones con vista previa compilada; la banda con curvas de nivel en abanico y más aire) y el texto en es-CL y en-US con sus dos experiencias. La plantilla de artículo deja de exigir descarga y terminal (ADR-159). Prueba previa del agente del canal sobre `f1aea0b`: todos los comandos sin errores, `verify:seo` 2.399 de 2.399. Falta: revisión del inglés, revisión visual, contraste de las curvas en el peor píxel, controles que fallen ante su caso roto y PageSpeed del artículo. Siguiente libre: ADR-160 y AT-195.

**E210-I12 terminada (29-12-2026):** publicado el artículo «Tu primer examen con Pearson VUE» / «Your first Pearson VUE exam» (recurso 35, Inteligencia Artificial) y la plantilla de artículo sin descarga (ADR-159). Publicada en `main`, `5d5aea8` (fast-forward desde `ed8219b`). Totales: 39 páginas, sitemap de 34 URL (32 indexables que no son Inicio), `verify:seo` 2.399, `check:i18n` 481, `check:redirects` 331 y `test` 86. Comprobado en producción el mismo día: las 2 páginas en 200, título, descripción, `<h1>`, canonical, hreflang, `TechArticle` con fechas `2026-12-29`, sitemap, tarjeta en Recursos y contenido idéntico al build local. El artículo no trae `BreadcrumbList`: es por diseño (E210-I10 lo puso solo donde hay migas visibles). No abrió ni cerró AT; el siguiente libre es AT-195 y el siguiente ADR, ADR-160.

**E210-I13 redactada (29-12-2026):** Felipe pidió que el cuerpo del artículo de Pearson VUE sea más fácil de leer para un dev junior, sin quitar texto, y aprobó en el canal la vista previa compilada con la skill impeccable (detector sin hallazgos). Trae 3 bloques nuevos del cuerpo (aviso destacado en 4 tonos, cifras clave y reglas «haz esto / evita esto»), 9 avisos, 4 cifras y 1 grupo de reglas en el artículo, y los 2 detalles de la revisión de E210-I12: se quita la frase de TI y dominios, que contradecía la regla de redes, y el talón del pase deja de verse oliva en oscuro. Una frase nueva, aprobada por Felipe: si el nombre del perfil no coincide con el documento, Pearson no deja rendir y se pierde lo pagado (página de Pearson para Anthropic). ADR-160 reservado.

**E210-I13 terminada (29-12-2026):** el cuerpo del artículo de Pearson VUE se lee de un vistazo, en es y en, con 9 avisos, 4 cifras y las reglas «haz esto / evita esto» (ADR-160); se quitó la frase de TI y dominios y el talón del pase ya no se ve oliva en oscuro. El contraste del rótulo «consejo» en claro se corrigió antes de publicar (4,29:1 → 5,90:1) y Felipe aprobó el inglés. Publicada en `main`, `73fcd8b`. Totales: 39 páginas, sitemap de 34 URL, `verify:seo` 2.407, `check:i18n` 481, `check:redirects` 331 y `test` 86. Comprobado en producción: 2 páginas en 200, título, descripción, `<h1>`, canonical, hreflang, `TechArticle` con `dateModified` `2026-12-29`, sitemap y bloques nuevos; el artículo no trae `BreadcrumbList`, por diseño. PageSpeed (`scripts/psi.mjs` con precarga temporal fuera del repositorio, Lighthouse 13.9.0, una corrida por medición): 100 en las 4 categorías y las 4 mediciones, CLS 0 y TBT 0 ms; LCP 1,05 s en móvil y 0,28 (es) y 0,31 s (en) en escritorio; 171 KiB (línea base: 169). No abrió ni cerró AT; el siguiente libre es AT-195 y el siguiente ADR, ADR-161.

**E210-I14 redactada (29-12-2026):** la revisión de E210-I13 en producción (agente del canal, navegador a 1.440 y 500 px, claro y oscuro) dejó 2 detalles y Felipe pidió corregirlos: en oscuro, el aviso de atención se ve verde oliva (dorado al 9 % sobre `surface`, el mismo problema que tenía el talón del pase), y en escritorio ancho las cifras clave en 4 columnas parten «12 meses» y dejan un punto al final de la línea en «14 · 30 · 90». Solo CSS de `ArticleDocument.astro`; sin ADR nuevo.

**E210-I14 terminada (29-12-2026):** en oscuro, el aviso de atención del artículo de Pearson VUE usa fondo `surface` con el dorado en el contorno, el ícono y el rótulo (10,97:1; contorno 4,63:1), y las 4 cifras clave van siempre en 2 columnas y en una línea. Reemplaza la decisión de E210-I13 de dejar «14 · 30 · 90» en 2 líneas. Publicada en `main`, `e339ee8`. Totales: 39 páginas, sitemap de 34 URL, `verify:seo` 2.407, `check:i18n` 481, `check:redirects` 331 y `test` 86. Comprobado en producción en es y en: 200, título, descripción, `<h1>`, canonical, hreflang, `TechArticle`, sitemap, estilos calculados y `<main>` idéntico al build local. PageSpeed (`scripts/psi.mjs` con precarga temporal fuera del repositorio, Lighthouse 13.9.0, una corrida por medición): 100 en las 4 categorías y las 4 mediciones, CLS 0 y TBT 0 ms; LCP 1,05 s en móvil y 0,28 s en escritorio; 171 KiB (línea base de E210-I13: 100 en las 4, 171 KiB). Sin AT ni ADR nuevo; el siguiente libre sigue siendo AT-195.

**E210-I15 redactada (29-12-2026):** Felipe eligió «Idioma y alcance» en la comparativa de instructores de LatAm con público en EE. UU. Trae el CV en inglés (`public/static/CV_Felipe_Cuevas_2026_EN.pdf`, traducción fiel del CV en español), el idioma y la hora de Chile en las preguntas de las 3 páginas de servicio y en la ficha de Contacto, y Estados Unidos en el `areaServed` de los servicios (ADR-161). Se redactó como E210-I13 sobre `e5b3a9c` y Felipe la renumeró a E210-I15 el mismo día. Prueba previa del agente del canal sobre `cffbd41`: los 9 comandos sin errores, `verify:seo` 2.407 de 2.407 antes de los controles nuevos. Falta: validar el inglés, controles nuevos con su caso roto y revisión visual. Siguiente libre: ADR-162 y AT-195.

**E210-I15 implementada (29-12-2026), en curso hasta leerla en producción:** rama `e210-i15-idioma-alcance-cv-ingles` desde `cffbd41`; ADR-161 registrado (sustituye en parte a ADR-017, ADR-050 y ADR-057). Los 9 comandos en Node 24 sin errores: 39 páginas, `verify:seo` 2.421 (14 controles nuevos, probados con 11 casos rotos), `check:i18n` 481, `check:redirects` 331 y `test` 86. Revisión visual local hecha. Sin AT nuevo: el siguiente libre sigue siendo AT-195. **Pendientes:** commit y merge de Felipe; leer en producción (las 2 fichas de Contacto, las 6 páginas de servicio y los 2 CV); Core Web Vitals sin medir; lector de pantalla, Safari y Firefox sin probar; **decisión de Felipe** sobre las 3 diferencias del CV con el sitio (Alun 38 h frente a 30 h; 11 certificaciones frente a 12; «más de 300 profesionales» frente a «+2.000 estudiantes»).

**Cierre de E210-I15 (29-12-2026):** terminada y publicada en `main`, `a975919`. Producción comprobada sin diferencias con el build de ese commit (39 páginas, sitemap de 34 URL, los 2 CV, las 2 fichas de Contacto y las 6 páginas de servicio). PageSpeed 100 en Rendimiento, Accesibilidad, Recomendaciones y SEO en las 4 páginas medidas (32 mediciones), LCP 1,05 s en móvil y 0,28 s en escritorio. Sin AT nuevo: el siguiente libre sigue siendo AT-195. **Pendientes de Felipe:** las 3 diferencias del CV con el sitio (Alun 38 h frente a 30 h; 11 certificaciones frente a 12; «más de 300 profesionales» frente a «+2.000 estudiantes»). **Sin probar:** lector de pantalla, Safari y Firefox.

**E210-I16 redactada (30-12-2026):** a partir de la revisión de Felipe del 30-12-2026 («Mejoras para felipecuevas.dev y el CV»), que comparó el sitio con el CV. Felipe decidió cada dato en el canal: el diplomado de la U. de Chile se llama en ambos «Diplomado en Andragogía y Formación Profesional»; el perfil Desarrollador pasa a «INACAP | Duoc UC | IPLACEX», «Modalidad semipresencial y remota»; Alun queda en 38 horas; los años de docencia siguen en +10; INACAP desde 2012; el Técnico Analista Programador termina en 2011; IACC no aparece en el sitio ni en los CV; la ubicación sigue en Gran Santiago; los alumnos pasan a +3.500 (INACAP unos 2.000, Duoc UC unos 100, IPLACEX unos 1.500 y bootcamps de Talento Digital unos 200); y el repositorio `api-rest-oaut2-spring` ya se renombró a `api-rest-oauth2-spring`. Trae los 2 CV rehechos y el ajuste de `verify-seo.mjs`; ADR-162 reservado.

**E210-I16 implementada (30-12-2026):** en la rama `e210-i16-coherencia-cv-sitio`, ADR-162 registrado. Los 9 comandos sin errores (`verify:seo` 2.421, `check:i18n` 481, `check:redirects` 331, `test` 86, 39 páginas) y revisión visual local, con la matriz sin scroll de ADR-016 repetida porque creció el párrafo del hero. Sin AT nuevo: el siguiente libre sigue siendo AT-195. Ajuste del mismo día: el CV en español pasa a `CV_Felipe_Cuevas_2026_ES.pdf`, con 301 desde el nombre anterior (`check:redirects` 344 de 344 con una copia de prueba de `_redirects`). Pendiente: la línea del 301 en `public/_redirects`, `DESIGN.md` 7.9, commit y merge de Felipe, lectura en producción y recién ahí `[x]`; comentarios del código que aún dicen «2011, 2013 y 2023» y «+2.000» (fuera del parche).

**Cierre de E210-I16 (31-12-2026):** terminada y publicada en `main`, `15c1669`. Producción comprobada sin diferencias con el build de ese commit (39 páginas, sitemap de 34 URL, los 2 CV, el 301 del nombre anterior y los datos de la tabla en es y en); `check:redirects --base` 502 de 502. PageSpeed 100 en Rendimiento, Accesibilidad, Prácticas recomendadas y SEO en Inicio e Instructor (32 mediciones), LCP 1,05 s en móvil y 0,40 s o menos en escritorio. Resuelve las 3 diferencias del CV con el sitio que dejó E210-I15. Sin AT nuevo: el siguiente libre sigue siendo AT-195. **Pendientes de Felipe:** comentarios del código con datos viejos (`ExperienceTimeline.astro:4` y `content.config.ts:317` dicen «2011, 2013 y 2023»; `content.config.ts:448`, `MentoringBand.astro:4`, `lecturer-data.ts:2` y `StatsBand.astro:173` dicen «+2.000» alumnos); el generador de los PDF ya no está en el repositorio. **Visto, sin corregir:** en `/es/docente/` a 320 px, la cifra «+3.500» de «Tutor de alumnos» toca la cifra vecina y «Hackatón» se parte; «+2.000» medía lo mismo (números tabulares), así que no lo introdujo esta iteración. **Sin probar:** lector de pantalla, Safari y Firefox.

**E210-I17 redactada (30-12-2026):** Felipe pidió mejorar el diálogo de detalle de las certificaciones de Educación, que solo mostraba el nombre, las habilidades en una línea, la descripción y el enlace, sin la insignia. De 6 propuestas en una vista previa privada (ficha, vitrina, galería navegable, panel lateral, pase de credencial y terminal) eligió la ficha de credencial, sin la posición dentro de la fila («01 / 06»): solo el nombre de la categoría, para no mantener un conteo más. La insignia pasa a 210 px en el diálogo; las de la página siguen en 72 px. Va después de E210-I16 porque las dos tocan `education/page.json` y `verify-seo.mjs`. Cambia `public/_headers` (un hash de la CSP), que pega Felipe (ADR-033).

**E210-I17 implementada (31-12-2026):** en la rama `e210-i17-ficha-certificaciones`, ADR-163 registrado; el parche aplicó sin conflictos y Felipe aplicó los bloques de `DESIGN.md`. Los 9 comandos sin errores con el hash nuevo de la CSP que pegó Felipe en `public/_headers` (`verify:seo` 2.427 de 2.427, `check:i18n` 481, `check:redirects` 344, `test` 86, 39 páginas). Revisión local en es y en, claro y oscuro, a 360, 768, 1.280 y 1.920 px. Ajuste de Felipe: la separación entre la insignia y «Verificable en …» pasa de 14 a 24 px, porque el contraste quedaba en 4,43:1 (ahora 4,53:1 como mínimo). Sin AT nuevo: el siguiente libre sigue siendo AT-195. **En producción (31-12-2026, `7f4e0bc`):** lectura por HTTP sin diferencias y PageSpeed 100 en las 16 mediciones; Felipe validó el inglés. **Pendientes:** lectura con navegador; lector de pantalla, Safari, Firefox y teléfono real sin probar.

**Cierre de E210-I17 (31-12-2026):** terminada y publicada en `main`, `7f4e0bc`. Lectura con navegador (Playwright, ADR-109) en `/es/educacion/` y `/en/education/` sin diferencias: 4 fichas en claro y oscuro a 360, 768, 1.280 y 1.920 px, sin errores de consola ni violaciones de la CSP; cada insignia grande se descarga solo al abrir su ficha; teclado, movimiento reducido y sin JavaScript como en local. Desde 768 px la ficha se desplaza solo en ventanas bajas (por ejemplo, 768×560) y «Cerrar» sigue a la vista. PageSpeed 100 en las 16 mediciones. Sin AT ni dependencias nuevas: el siguiente libre sigue siendo AT-195.

**E210-I18 terminada (31-12-2026):** cierre de pendientes, en la rama `e210-i18-cierre-pendientes` desde `13049e2`. Comentarios al día (2011, 2012 y 2023; +3.500) y ESLint ignora `.playwright-mcp/`. Los 9 comandos sin errores (`verify:seo` 2.427, `check:i18n` 481, `check:redirects` 344, `test` 86, 39 páginas). Sin AT, ADR ni dependencias nuevas: el siguiente libre sigue siendo AT-195.

| Ítem | Resultado | Fuente |
|---|---|---|
| AT-131 | Cerrado: `sitemap-index.xml` leído el 29-12-2026, «Correcto», 34 páginas | Captura de Felipe; hoy el agente contó 34 `<loc>` |
| Proyecto Pages `felipe-cuevas-cv` | Retirado; `felipe-cuevas-cv.pages.dev` no resuelve | Dicho por Felipe; la resolución, verificada por el agente |
| Turnstile | El dominio de Pages salió del widget; queda solo `felipecuevas.dev` | Captura de Felipe |
| BL-08 y AT-105 | Cerrados: especialista colega, sin cambios al texto | Dicho por Felipe |
| BL-05 | Cerrado: Comunidad Pulso Devs (comunidadpulso.dev) | Dicho por Felipe |
| Cabeceras de producción | CSP, `Referrer-Policy`, `Permissions-Policy` y `X-Content-Type-Options` iguales a `public/_headers`; AT-168 y AT-169 siguen resueltos | Verificado por el agente |
| BL-10 | HSTS sigue en `max-age=2592000` (30 días): sin subir a 6 meses | Verificado por el agente |
| BL-02 | La página oficial de la imagen de Workers Builds preinstala Node 22.23.4 y 24.22.1 (por defecto, 24.22.1) y no menciona Node 26. No se probó si `NODE_VERSION=26` lo instala | Verificado por el agente en la documentación |
| Ramas remotas | GitHub lista 50 (con `main`); solo `api-rest-email` y `e220-i01` no están integradas en `main`. No se borró nada | Verificado por el agente |
| Entradas internas del artículo de especs | Al pasar cambian como sus vecinas, en es y en, claro y oscuro | Verificado por el agente en producción |
| Instructor | La tarjeta de Alun no anima con movimiento reducido (emulado); a 768 px en es-CL no hay desborde ni texto cortado | Verificado por el agente en producción |
| Inicio, teclado y foco | Recorrido con Tab, salto al contenido, submenú, pestañas, carrusel y menú móvil con foco visible | Verificado por el agente en producción (Chromium) |

**E210-I19 redactada (31-12-2026):** Felipe pidió revisar el diseño de la política de privacidad, que era una página plana: cabecera sin figura, índice sin numerar y secciones largas iguales. De 2 propuestas con vista previa compilada («Privacidad: dos propuestas de diseño»: A, lectura guiada, y B, mapa de datos) eligió la **B**, con un cambio: Cloudflare, Google y GitHub van con sus logos de marca en sus colores originales, solo en esta página. El texto de la política no cambia, así que `PRIVACY_POLICY_VERSION` sigue en `2026-12-27` y la validación del especialista (BL-08) sigue valiendo. Suma un script en línea (índice) cuyo hash pega Felipe en `public/_headers` (ADR-033) y bloques de `DESIGN.md` 1, 8, 11.2 y 11.14. Prueba previa del agente del canal sobre `6d0efa0`: los 9 comandos sin errores, `verify:seo` 2.431 de 2.431 con el hash nuevo (4 controles nuevos).

**E210-I19 implementada (31-12-2026):** en la rama `e210-i19-privacidad-mapa-de-datos` desde `6d0efa0`, sin commit. Parche aplicado y 5 defectos suyos corregidos solo con CSS (mapa fuera de la ventana a 1.024 px, conexión cortada y bus sobrante, chips largas cortadas en móvil, hueco sin JavaScript y 2.ª ficha en la primera pantalla). Los 9 comandos sin errores (`verify:seo` 2.431, `check:i18n` 481, `check:redirects` 344, `test` 86, 39 páginas). El texto de la política no cambia. Abre **AT-195** y **AT-196**: el siguiente libre es AT-197. De paso se corrige el resumen de este archivo, que contaba una iteración de menos (119 y 112 por 120 y 113).

**E210-I19, ajuste antes del merge (01-01-2027):** sobre `2a4ef4a`, ya subido. **AT-195** resuelto (las fichas de Privacidad solo aparecen) y **AT-196** resuelto (la chip enfocada se ve completa), con 2 fallas más del script corregidas (centrado de la chip activa y recentrado con una chip enfocada). Felipe pegó el hash nuevo de la CSP; los 9 comandos sin errores (`verify:seo` 2.431) y revisión en local. El siguiente libre sigue siendo AT-197.

**Cierre de E210-I19 (01-01-2027):** terminada y publicada en `main`, `9bcbd8b`. Producción igual al build de ese commit y lectura con navegador en es y en, claro y oscuro, a 360 y 1.280 px, sin errores de consola ni bloqueos de CSP. PageSpeed 100 en Rendimiento, Accesibilidad, Prácticas recomendadas y SEO en las 2 rutas (16 mediciones), LCP 0,90 s en móvil y 0,24 s en escritorio. Felipe validó el inglés. Sin AT ni dependencias nuevas en el cierre: el siguiente libre es AT-197. **Sin probar:** lector de pantalla, Safari, Firefox y teléfono real.

**E210-I20 redactada (01-01-2027):** al revisar E210-I19 en producción, Felipe pidió 2 correcciones en Privacidad: la cabecera usaba la retícula de cuadros, que rompe con las curvas de nivel del resto de las bandas, y el número grande en contorno de las fichas se veía mal. La retícula quedaba en 3 lugares (cabecera de Privacidad, credenciales de Asesoría de IA y banda de niveles de especs; las certificaciones de Educación ya tenían curvas): los 3 pasan a curvas propias y la retícula se retira del código y de `DESIGN.md`, que Felipe reemplaza por la versión de la entrega. De 3 diseños de número con vista previa compilada («Privacidad: curvas y números de sección»: rótulo de sección, cifra maciza y marcador en riel) eligió el **marcador en riel**. El texto de la política no cambia. Reserva ADR-165; sin hallazgo reservado (hoy AT-197). Prueba previa del agente del canal sobre `e623599`: los 9 comandos sin errores, `verify:seo` 2.442 de 2.442 (11 controles nuevos), sin cambios en la CSP, y `text-soft` en 4,53:1 en claro y 4,61:1 en oscuro en el peor píxel bajo las curvas.

**E210-I20 implementada (02-01-2027):** en la rama `e210-i20-privacidad-curvas-riel` desde `e623599`, sin commit. Parche aplicado sin conflictos, 2 comentarios de cabecera puestos al día y ADR-165 registrado. Los 9 comandos sin errores (`verify:seo` 2.442, `check:i18n` 481, `check:redirects` 344, `test` 86, 39 páginas). `text-soft` en el peor píxel bajo las curvas: 4,56:1 en claro y 4,77:1 en oscuro. El texto de la política no cambia. Abre **AT-197** (corte momentáneo del riel durante la aparición): el siguiente libre es AT-198. Falta: revisión de Felipe, commit, merge, lectura en producción y PageSpeed.

**E210-I20, ajuste antes del merge (02-01-2027):** sobre `6cdebee`, ya subido. **AT-197** resuelto: en las fichas de Privacidad la aparición pasa al cuerpo, y el marcador y el riel quedan quietos (ADR-165, que ahora sustituye en parte a ADR-129). Los 9 comandos sin errores (`verify:seo` 2.442), sin cambios en la CSP, y revisión en local. El siguiente libre sigue siendo AT-198. Falta: commit, merge, lectura en producción y PageSpeed.

**Pendientes de Felipe tras E210-I18 (31-12-2026):** lector de pantalla, Safari, Firefox, teléfono real, resultados enriquecidos de Google, perfil de LinkedIn del servicio 14, títulos en Search Console, BL-01, BL-02 (decisión), BL-04, BL-09, BL-10 (decisión), BL-11, el logo de E220 y llevar `main` a `e220-i01`. Además, las ramas viejas del remoto.

**Visto en E210-I18, sin corregir:**
- `README.md` («Volver al sitio antiguo», punto 1) y `AGENTS.md` sección 2 todavía dan el proyecto Pages como reversa; bloques propuestos en la bitácora.
- En la tarjeta de Alun a 768 px, «38» y «3» quedan unos píxeles más arriba que «10» y «4» (sus rótulos ocupan 2 líneas).

**Pendientes abiertos de E210-I17 (31-12-2026):**
- De Felipe, sin corregir: capturas locales incompletas del inglés oscuro (parte de 768 px, 1.280 y 1.920 px).
- De Felipe, sin corregir, desde E210-I16: comentarios del código con datos viejos y el generador de los PDF del CV, que no está en el repositorio.
- Lector de pantalla, Safari, Firefox, teléfono real y zoom del navegador (no verificado).

**Pendientes abiertos de E210-I14 (29-12-2026):**
- Lector de pantalla, Safari, Firefox, teléfono real y zoom del navegador (no verificado).

**Pendientes abiertos de E210-I13 (29-12-2026):**
- Lector de pantalla, Safari, Firefox y teléfono real (no verificado).
- Si cambian el puntaje, la vigencia o los intentos, se actualizan a la vez las cifras y el texto de «Resultado» (ADR-160).

**Línea base del artículo de Pearson VUE tras E210-I12** (PageSpeed con `scripts/psi.mjs` y una precarga temporal fuera del repositorio para pedir las 4 categorías, 29-12-2026, Lighthouse 13.9.0, `main` en `5d5aea8`, una corrida por medición; Mejores prácticas y SEO en 100 en las 4):

| URL | Dispositivo | Rendimiento | Accesibilidad | LCP | CLS | TBT | Speed Index | Peso |
|---|---|---|---|---|---|---|---|---|
| `/es/recursos/articulos/claude-pearson-vue/` | Móvil | 100 | 100 | 1,05 s | 0 | 0 ms | 1,32 s | 169 KiB |
| `/es/recursos/articulos/claude-pearson-vue/` | Escritorio | 100 | 100 | 0,28 s | 0 | 0 ms | 0,35 s | 169 KiB |
| `/en/resources/articles/claude-pearson-vue/` | Móvil | 100 | 100 | 1,05 s | 0 | 0 ms | 1,05 s | 169 KiB |
| `/en/resources/articles/claude-pearson-vue/` | Escritorio | 100 | 100 | 0,28 s | 0 | 0 ms | 0,31 s | 169 KiB |

- Sin regresión frente a la línea base del artículo de especs (100, LCP 1,05 y 0,28 s, CLS 0, TBT 0 ms). Pesa 4 KiB más (169 frente a 165) y el Speed Index de es en móvil es 1,32 s frente a 1,05 s, con una sola corrida.
- LCP igual al FCP: en escritorio es el `<h1>` y en móvil un texto del pase de examen.

**Pendientes abiertos de E210-I12 (29-12-2026):**
- Lector de pantalla real (que anuncie el sello de la lista), Safari, Firefox y teléfono real (no verificado).
- `TechArticle` en la prueba de resultados enriquecidos de Google e indexación de las 2 páginas (no verificado; el sitemap sigue sin enviar, AT-131).
- Revisar los plazos y requisitos de Pearson VUE cuando cambien; el texto y `dateModified` se actualizan juntos. Felipe decidió dejar «con más de 24 horas» para reprogramar, aunque en un centro Pearson VUE pide 48.

**Pendientes abiertos de E210-I11 (29-12-2026):**
- Leer en Search Console cómo quedan los títulos, en especial cómo se corta el de especs en español (69 caracteres). El sitemap sigue sin enviar ni comprobar (AT-131).
- Tema oscuro, teclado, lector de pantalla, Safari, Firefox y teléfono real (no verificado).
- «Claude Code» queda partido en dos líneas en el índice de Capacitación (1.366 y 1.920 px) y en el `<h2>` en inglés (768 px en adelante). Decisión de Felipe: se deja.

**E210-I10 terminada (29-12-2026):** Instructor pasa a hablar de programación e IA (título, descripción y bajada), las páginas interiores se enlazan desde el texto, las 3 páginas de servicio suman `BreadcrumbList`, el artículo de especs suma `image` y `dateModified`, y la ruta declara `es-CL` y lleva la marca en el título (ADR-157). `verify:seo` 2.324 de 2.324; enlaces con contraste de 14,75:1 o más dentro de texto; foco visible en 112 enlaces; CLS 0 en local. No abrió ni cerró AT. Publicada en `main`, `415db6a`.

**Línea base de Instructor tras E210-I10, y artículo de especs** (PageSpeed con `scripts/psi.mjs`, 29-12-2026, Lighthouse 13.9.0, `main` en `415db6a`, una corrida por medición salvo `/es/instructor/`; Mejores prácticas y SEO en 100 en las 8):

| URL | Dispositivo | Rendimiento | Accesibilidad | LCP | CLS | TBT | Speed Index | Peso |
|---|---|---|---|---|---|---|---|---|
| `/es/instructor/` | Móvil | 100 | 100 | 1,05 s | 0 | 0 ms | 1,05 s | 188 KiB |
| `/es/instructor/` | Escritorio | 100 | 100 | 0,28 s | 0 | 0 ms | 0,41 s | 196 KiB |
| `/en/instructor/` | Móvil | 100 | 100 | 1,05 s | 0 | 0 ms | 1,21 s | 188 KiB |
| `/en/instructor/` | Escritorio | 100 | 100 | 0,28 s | 0 | 0 ms | 0,32 s | 196 KiB |
| `/es/recursos/articulos/especs/` | Móvil | 100 | 100 | 1,05 s | 0 | 0 ms | 1,05 s | 165 KiB |
| `/es/recursos/articulos/especs/` | Escritorio | 100 | 100 | 0,28 s | 0 | 0 ms | 0,29 s | 165 KiB |
| `/en/resources/articles/especs/` | Móvil | 100 | 100 | 1,05 s | 0 | 0 ms | 1,05 s | 165 KiB |
| `/en/resources/articles/especs/` | Escritorio | 100 | 100 | 0,28 s | 0 | 0 ms | 0,28 s | 165 KiB |

- **Instructor:** primera línea base completa; LCP igual al FCP y su elemento es la bajada (es y en). Sin diferencia frente a AT-177 (10-12-2026).
- **Artículo:** LCP en la bajada en móvil y en el `<h1>` en escritorio; sin cambio real frente a su medición del 09-12-2026.
- **SEO 92 puntual** en `/es/instructor/` escritorio: falló `robots-txt` una vez, con el archivo en 200; al repetir dio 100.
- El aviso `label-content-name-mismatch` del logotipo (AT-111) no resta puntaje.

**Aceptado al mergear (inferido del merge, no declarado):** la bajada de Instructor en 6 líneas a 360 px y el enlace «programa corporativo» de Alun, pegado al nombre del programa en negrita. Felipe mergeó sin pedir cambios.

**Pendientes abiertos de E210-I10 (29-12-2026):**
- `BreadcrumbList` y `TechArticle` en la prueba de resultados enriquecidos de Google (no verificado).
- Lector de pantalla, Safari, Firefox y teléfono real (no verificado).
- Color al pasar sobre las entradas internas del artículo (no verificado).
- Enlaces externos y redirecciones en la red (no verificado).
- CrUX e INP (PageSpeed no entregó datos de campo).
- Elemento del LCP de Instructor antes de I10: no quedó registrado.
- Backlog: `eslint` revisa `.playwright-mcp/`, que git ignora; un script guardado ahí rompe `pnpm lint`.

**E210-I09 terminada (28-12-2026):** la Formación Académica de Educación queda en dos niveles: Ingeniería y el diplomado de la Universidad de Chile como destacadas (el Técnico y las 3 distinciones dentro de Ingeniería) y los 3 diplomados de IPLACEX en un panel plano (ADR-156). `verify:seo` 2.251 de 2.251; contrastes sobre su mínimo; CLS 0 en 16 combinaciones en local. No abrió ni cerró AT. Publicada en `main`, `4f30a14`.

**Línea base de Educación tras E210-I09** (PageSpeed con `scripts/psi.mjs`, 28-12-2026, `main` en `4f30a14`, una ronda; Mejores prácticas y SEO en 100 en las 4):

| URL | Dispositivo | Rendimiento | Accesibilidad | LCP | CLS | TBT | Speed Index | Peso |
|---|---|---|---|---|---|---|---|---|
| `/es/educacion/` | Móvil | 100 | 100 | 1,05 s | 0 | 0 ms | 1,22 s | 177 KB |
| `/es/educacion/` | Escritorio | 100 | 100 | 0,28 s | 0 | 0 ms | 0,39 s | 231 KB |
| `/en/education/` | Móvil | 100 | 100 | 1,05 s | 0 | 0 ms | 1,22 s | 177 KB |
| `/en/education/` | Escritorio | 100 | 100 | 0,28 s | 0 | 0 ms | 0,30 s | 231 KB |

Sin regresión frente a E210-I07 (22-12-2026). El aviso `label-content-name-mismatch` lo provoca el logotipo de la barra (AT-111; comprobado el 28-12-2026) y no resta puntaje.

**Pendientes abiertos de E210-I09 (28-12-2026):**
- Aceptadas por Felipe, 28-12-2026, sin cambios: aire de unos 220 px bajo la tarjeta de U. de Chile a 1.366 px; doble «Titulado» en la tarjeta de Ingeniería (candidato a mejora futura, sin iteración); título de U. de Chile en 5 líneas a 1.024 px.
- LCP: elemento inferido (ya era ese párrafo en I07), no comprobado, porque I07 no lo registró.
- Peso en escritorio: baja de 2 a 8 KB, causa no verificada.
- Una sola corrida de rendimiento por página; sin CrUX ni INP.
- Lector de pantalla real, Safari, Firefox y dispositivos físicos.

**E210-I08 terminada (28-12-2026):** Inicio se presenta como instructor de desarrollo con agentes de IA (título, descripción, hero y `Person`); las 32 páginas indexables y el sitemap suman `hreflang` `es` y `en`; Inicio suma `ProfilePage`, y `Person` y `WebSite` usan la `url` fija `/es/` (ADR-155). No abrió ni cerró AT. Publicada en `main`, `3b79e96`.

**Línea base de Inicio tras E210-I08** (PageSpeed con `scripts/psi.mjs`, 28-12-2026, `main` en `3b79e96`, una ronda):

| URL | Dispositivo | Rendimiento | Accesibilidad | Recomendaciones | LCP | CLS | TBT |
|---|---|---|---|---|---|---|---|
| `/es/` | Móvil | 100 | 100 | 100 | 1,08 s | 0 | 0 ms |
| `/es/` | Escritorio | 100 | 100 | 100 | 0,40 s | 0 | 0 ms |
| `/en/` | Móvil | 100 | 100 | 100 | 1,07 s | 0 | 0 ms |
| `/en/` | Escritorio | 100 | 100 | 100 | 0,38 s | 0 | 0 ms |

Sin regresión frente a E210-I06 (22-12-2026: LCP 1,07 y 1,05 s en móvil y 0,38 y 0,40 s en escritorio; CLS 0 en móvil y 0,0004 en escritorio; TBT 0 ms). Sigue el aviso `label-content-name-mismatch` del logotipo (AT-111), que no resta puntaje. El script no mide SEO.

**Pendientes abiertos de E210-I08 (28-12-2026):**
- Probar `ProfilePage` en la prueba de resultados enriquecidos de Google (no verificado).
- Lector de pantalla real, Safari y Firefox; teclado y foco de Inicio tampoco se revisaron a mano en I08 (no verificado).
- Efecto de los `hreflang` `es` y `en` en los resultados de Google (no verificado; se ve en Search Console con el tiempo).
- Plural «programas corporativos» / «corporate programs»: dicho por Felipe, no verificado en el sitio.
- Sin código (Felipe): Search Console (se relaciona con AT-131), Bing Webmaster Tools y el ajuste de rastreadores de IA en Cloudflare.
- CLS con fuentes que llegan tarde: en local, con 700 ms de demora forzada, hasta 0,045 (bitácora, Tramo B); PageSpeed marcó 0. En visitas reales no está medido.
- ~~**Tramo siguiente de la auditoría SEO (sin iteración asignada):** títulos y descripciones de las demás páginas, sin repetir el título de Inicio.~~ Atendido en E210-I10 (29-12-2026).

**Pendientes abiertos de E210-I07 (22-12-2026):**
- ~~Revisión visual de Felipe, con la decisión de dejar o quitar el campo de puntos y el halo detrás del encabezado y del panel.~~ Hecha el 22-12-2026: el campo de puntos y el halo se quedan.
- ~~Validar los textos `en-US` de la credencial nueva y del conteo, y el `es-CL` de la credencial (Felipe, ADR-017).~~ Aprobados por Felipe el 22-12-2026, en es-CL y en-US.
- ~~Merge de `e210-i07-certificaciones-marco-unico` a `main` (Felipe).~~ Hecho el 22-12-2026 (`c1b540a`).
- ~~PageSpeed de `/es/educacion/` y `/en/education/` en producción tras el merge, con `scripts/psi.mjs`, contra E200-I06 (25-11-2026: móvil 97–99 y escritorio 100).~~ Hecho el 22-12-2026: rendimiento 100 en móvil y escritorio en las dos páginas, en dos rondas; LCP 1,05 s en móvil y 0,28–0,30 s en escritorio; CLS 0; TBT 0 ms; peso 177–178 KB en móvil y 233–238 KB en escritorio. Sin regresión frente a producción en E200-I06 (25-11-2026: `/es/educacion/` 99 / 99 y `/en/education/` 97 / 99 en móvil; 100 en escritorio). La línea base del 16-11-2026 no incluye Educación. Accesibilidad: 100 en móvil y escritorio (una ronda), con el aviso `label-content-name-mismatch`, que no resta puntaje: relacionado con AT-111 (logotipo), pero no verificado, porque el detalle guardado no indica qué elemento lo provoca; no se abre hallazgo.
- ~~Aplicar en `DESIGN.md` 4.5, 7.8, 11.2 y 11.4 los bloques de la bitácora `99_bitacora/2026-12-22_E210-I07.md` (Felipe).~~ Aplicados por Felipe el 22-12-2026 (`f279fdb`; además, 4.4 y la viñeta de fondos de 7.8, por coherencia).
- Lector de pantalla real, Safari y Firefox (no verificado).

**Pendientes abiertos de E210-I06 (22-12-2026):**
- ~~Merge de `e210-i06-cifras-barras-brillo` a `main` (Felipe).~~ Hecho el 22-12-2026 (`8cd0b68`).
- ~~PageSpeed de `/es/` y `/en/` en producción tras el merge, con `scripts/psi.mjs`, contra la línea base del 16-11-2026 y la medición de E210-I01 (08-12-2026).~~ Hecho el 22-12-2026: 100 en móvil y escritorio en ambas; LCP 1,07 s (`/es/`) y 1,05 s (`/en/`) en móvil, 0,38 s y 0,40 s en escritorio; CLS 0 en móvil y 0,0004 en escritorio (igual que la línea base); TBT 0 ms. Sin regresión (línea base: 99 y 100, LCP 1,68 s y 0,47 s). El peso sube de 211 a 266 KB en móvil y de 203 a 257 KB en escritorio respecto del 16-11-2026 (acumulado de E200 y E210, no atribuido a E210-I06).
- Lector de pantalla real (NVDA o VoiceOver) leyendo las 5 cifras (no verificado).
- Safari y Firefox (no verificado).
- ~~Aplicar en `DESIGN.md` 7.8, 8 y 9 los bloques de la bitácora `99_bitacora/2026-12-22_E210-I06.md` (Felipe).~~ Aplicados por Felipe el 22-12-2026 (7.8, 8 y 9, con la ease-out cúbica y `--metric-shine`).
- Con E210-I06 entraron (`ad86e6b`, decisión de Felipe) el PDF nuevo del CV y la insignia `claude_developer_professional.png`, en uso desde E210-I07.

**Pendientes abiertos de E210-I05 (10-12-2026):**
- ~~Línea base y PageSpeed de `/es/instructor/` y `/en/instructor/` en producción (no había medición previa de Instructor; responsable: agente con `scripts/psi.mjs` y la clave solo desde el entorno).~~ Medido el 10-12-2026 (AT-177: 100 en rendimiento, accesibilidad y recomendaciones, en móvil y escritorio; sin LCP, CLS ni TBT anotados). Cierre anotado el 28-12-2026 (revisión previa de E210-I10).
- Revisión en Safari y Firefox (no verificado).
- Capturas en es-CL y a 768 px: solo hay medidas de desborde y composición, no revisión a la vista (no verificado).
- Lectura con lector de pantalla de los 4 datos de Alun (`dl`); solo se comprobó el orden del DOM (no verificado).
- Movimiento reducido en la tarjeta destacada; usa la misma utilidad `scroll-reveal` (ADR-129), pero no se comprobó (no verificado).
- Texto «Gemini Notebook» del certificado de Capacita Tu Futuro: se mantiene tal como dice el certificado; no está confirmado si es NotebookLM (Felipe).
- Validación de marca de los logos de OpenAI y Claude en Instructor: riesgo aceptado por Felipe (ADR-133); no es asesoría legal (Felipe).
- E220: su tabla tentativa de ADR y AT se corre desde ADR-136 y AT-179 al iniciar la épica (era AT-177; corregido el 10-12-2026 porque AT-177 registra el ajuste de Alun. ADR-134 y AT-178 los tomó E210-I06 y ADR-135, E210-I07; actualizado el 22-12-2026). **Resuelto el 24-12-2026:** E220 quedó en ADR-144 a ADR-150 y AT-179 a AT-181 (tabla en `220_epica-analizador-cv/epica.md`).
- AT-176 (abierto): legibilidad de los logos de institución a 44 px y su fondo en tema oscuro.

**Hallazgos cerrados de E210-I05:** AT-177 (resuelto el 10-12-2026 en el ajuste posterior, `b57fb8e`): la tarjeta destacada de Alun dejaba vacía la mitad derecha en escritorio.

### E220 · Analizador de CV con IA (`220_epica-analizador-cv/`)
Registrada el 24-12-2026. Comunidad > Recursos; ADR-144 a ADR-150 reservados (propuestas P-07 a P-13). No depende de E210 ni se mezcla con ella. Orden de ejecución: el de las dependencias, I01 → I02 → I03 → I04 → I05 → I06 (I04 solo depende de I01).

**Decisiones de Felipe (24-12-2026):** tabla en `220_epica-analizador-cv/epica.md`. ADR-149 (composición) y ADR-150 (colores) pasan de I05 a I01. **Pendiente de Felipe:** enviar la solicitud de uso del logo de Claude a marketing@anthropic.com (sin fecha de envío ni respuesta; la aprobación no existe y el uso es riesgo aceptado).

| Prioridad | ID | Iteración | Tamaño | Depende de | Estado |
|---|---|---|---|---|---|
| P0 | E220-I01 | Decisiones, cuenta de API y uso de marcas | S | — | [ ] Pendiente |
| P0 | E220-I02 | Rúbrica Harvard, instrucciones y esquema de respuesta | M | E220-I01 | [ ] Pendiente |
| P0 | E220-I03 | Endpoint `/api/analizar-cv` con defensas | M | E220-I02 | [ ] Pendiente |
| P0 | E220-I04 | Privacidad, consentimiento y aviso de IA | S | E220-I01 | [ ] Pendiente |
| P0 | E220-I06 | Pruebas de abuso, verificación y salida a producción | M | E220-I05 | [ ] Pendiente |
| P1 | E220-I05 | Página del analizador y vista de resultados | L | E220-I03, E220-I04 | [ ] Pendiente |

### E230 · Servicios (`230_epica-servicios/`)
Registrada el 24-12-2026 e iniciada el mismo día en la rama `servicios`, en paralelo con E220-I01. ADR-136, ADR-137, ADR-138, ADR-151 y ADR-152 aceptadas. Terminada el 24-12-2026. Orden de ejecución: I01 → I02 → I03 e I04 (en cualquier orden) → I05 → I06.

| Prioridad | ID | Iteración | Tamaño | Depende de | Estado |
|---|---|---|---|---|---|
| P0 | E230-I01 | Decisiones, catálogo y textos de los servicios | S | — | [x] Terminada |
| P0 | E230-I06 | Verificación, PageSpeed y salida a producción | S | E230-I05 | [x] Terminada |
| P1 | E230-I02 | Plantilla de página de servicio y Desarrollo de Software | M | E230-I01 | [x] Terminada |
| P1 | E230-I03 | Página Asesoría de IA | S | E230-I02 | [x] Terminada |
| P1 | E230-I04 | Página Capacitación | S | E230-I02 | [x] Terminada |
| P1 | E230-I05 | Grupo «Servicios» en la barra de navegación | S | E230-I03, E230-I04 | [x] Terminada |

**Pendientes de E230-I01 (24-12-2026):**
- Resuelto en E230-I02: las frases de respaldo de La Jardinera (portafolio) y Alun (Instructor) están en es y en, controladas por `verify:seo`.
- Contenido del perfil de LinkedIn enlazado en el servicio 14 (mentorías y Duplas Intergeneracionales 2026): no verificado, LinkedIn bloquea la consulta automática (Felipe).
- AT-182 resuelto en E230-I03: el plan es «Transformación Digital basada en IA».

**Pendientes de E230-I02 (24-12-2026):**
- Lector de pantalla, Safari, Firefox y movimiento reducido: E230-I06.
- Resuelto en E230-I04: `DESIGN.md` 11.16 define la ficha de los cursos (aplicado por Felipe; ADR-152).
- Resuelto: `DESIGN.md` 8 ya tiene la fila «Páginas de servicio» (aplicado por Felipe; comprobado en E230-I03).
- AT-183 (abierto): a 320 px la fecha estática en es-CL ocupa 3 líneas.

**Pendientes de E230-I03 (24-12-2026):**
- Lector de pantalla, Safari, Firefox, movimiento reducido y PageSpeed de Asesoría de IA: E230-I06.
- ~~Hasta I05, la página se abre solo por su URL (la barra no la enlaza).~~ Resuelto en E230-I05.

**Pendientes de E230-I04 (24-12-2026):**
- Lector de pantalla, Safari, Firefox, movimiento reducido y PageSpeed de Capacitación: E230-I06.
- ~~Hasta I05, la página se abre solo por su URL.~~ Resuelto en E230-I05.
- El contenido del perfil de LinkedIn del servicio 14 sigue sin verificar (ver los pendientes de E230-I01).

**Pendientes de E230-I05 (24-12-2026):**
- Lector de pantalla, Safari, Firefox y movimiento reducido en la barra, el menú móvil y el pie: E230-I06.
- El ancho con la barra de desplazamiento de Windows es un cálculo (unos 117 px libres por lado a 1.280 px en es-CL): el navegador de prueba no la muestra.

**Pendientes abiertos de E230 al cierre (24-12-2026):**
- Lector de pantalla real, Safari, Firefox y movimiento reducido en equipo real, en las 6 páginas, la barra, el menú móvil y el pie (Felipe; solo se probó en Chromium y con movimiento reducido emulado).
- Enviar el sitemap en Search Console (Felipe, AT-131).
- Contenido del perfil de LinkedIn del servicio 14: no verificado (Felipe).
- AT-183, AT-184, AT-185 y AT-186 (abiertos, severidad baja).
- Llevar `main` a `e220-i01` cuando corresponda según el orden del 24-12-2026 (Felipe).

### E240 · Agenda propia con Google Calendar y Meet (`240_epica-agenda/`)
Registrada el 24-12-2026. ADR-139 Aceptada (24-12-2026); ADR-140 registrada en I02 y completada en I03; ADR-141 registrada en I04; ADR-142 registrada en I05; ADR-143 registrada en I07; ADR-154 registrada en I06. I01 a I05 pueden ir en paralelo con E230; I05 necesita E230-I02. I07 es opcional y requiere el visto bueno de Felipe.

| Prioridad | ID | Iteración | Tamaño | Depende de | Estado |
|---|---|---|---|---|---|
| P0 | E240-I01 | Prueba técnica con Google, reglas y cuenta | S | — | [x] Terminada |
| P0 | E240-I02 | Módulo de reglas y endpoint de disponibilidad | M | E240-I01 | [x] Terminada |
| P0 | E240-I03 | Endpoint de reserva con defensas y evento con Meet | M | E240-I02 | [x] Terminada |
| P0 | E240-I04 | Privacidad y consentimiento de la agenda | S | E240-I01 | [x] Terminada |
| P0 | E240-I06 | Pruebas de abuso, verificación y salida a producción | M | E240-I05 | [x] Terminada |
| P1 | E240-I05 | Interfaz de la agenda en las tres páginas de servicio | L | E240-I03, E240-I04, E230-I02 | [x] Terminada |
| P1 | E240-I07 | Contacto con la agenda propia y retiro de Calendly (opcional) | M | E240-I06 | [x] Terminada |

**Pendientes de E240-I02 (25-12-2026):**
- ~~**Operativo (Felipe):** antes de habilitar la agenda (`AGENDA_ENABLED=true`), los feriados (ej. 01-01-2027) deben estar como «Ocupado» en el calendario principal. Hoy el 01-01-2027 aparece libre.~~ Sustituido por ADR-154 (26-12-2026): los feriados no se bloquean.
- ~~Validar los textos `en-US` de los errores del endpoint (ADR-017).~~ Aprobados por Felipe el 25-12-2026.

**E240-I05 terminada (25-12-2026):** tarjeta y sección en las tres páginas (ADR-142), probadas en local por Felipe con reservas reales. CLS 0 al confirmar; al rechazar, 0,17 a 0,90, excepción aceptada. AT-192 cerrado.

**E240-I03 terminada (25-12-2026):** reserva probada en local contra los servicios reales (ADR-140 y ADR-153; abre AT-188 y AT-189; AT-190 y AT-191 resueltos).

**E240-I06 terminada (26-12-2026):** agenda publicada (`b4f4106`) y encendida. Quedan sin probar o sin medir: lector de pantalla real, Safari, Firefox, el archivo `.ics`, `correo_enviado ms` en producción (decisión de Felipe) y la CPU de reservar (AT-194). E240-I07 partió el 26-12-2026.

**E240-I07 terminada y E240 cerrada (27-12-2026):** Contacto con la agenda propia («General») y sin Calendly (ADR-143), publicada (`cbf5478`, despliegue `e313a06a`) y verificada en producción; PageSpeed de Contacto sin regresión (100, LCP 1,05 y 0,28 s, CLS 0; peso de 150 / 166 a 167 / 183 KB). Detalle en `99_bitacora/2026-12-26_E240-I07.md` y `99_bitacora/2026-12-27_E240-cierre.md`.

**Pendientes abiertos de E240 al cierre (27-12-2026):**
- **Lector de pantalla real** (criterio de la épica sin cumplir), Safari y Firefox: no probados (Felipe).
- ~~Validación de los textos `en-US` nuevos de Contacto y de la política (ADR-017, Felipe).~~ Aprobados por Felipe el 26-12-2026, junto con los es-CL, al aprobar el plan de la fase 1.
- Movimiento reducido en equipo real y CLS al rechazar una reserva en Contacto: no medidos.
- AT-187, AT-188, AT-189 y AT-194 (abiertos, severidad baja).
- BL-11: borrado mensual de la agenda (Felipe).

**Siguiente paso, anotado y sin ejecutar:** llevar `main` a `e220-i01` (Felipe) y retomar E220-I01, que en esa rama está `[~]` en curso. Al 27-12-2026, antes del commit de este cierre, `e220-i01` tiene 1 commit que no está en `main` (`16649e6`) y le faltan 36 de `main`; los dos lados tocan `DESIGN.md`, `decisiones.md`, `registro-log.md`, el `epica.md` de E220 y el README de planificación, así que puede haber conflictos (no comprobado).

**Pendientes antes de habilitar la agenda (lista cerrada; encendida desde la publicación):**
- ~~Feriados (ej. 01-01-2027) bloqueados como «Ocupado» en el calendario principal (Felipe).~~ Sustituido por ADR-154.
- ~~Política de privacidad nueva (E240-I04).~~ Hecha el 25-12-2026 (ADR-141). **Se publica recién al integrar `agenda` a `main`.**
- ~~Carga de Turnstile como en Contacto y su frase en la política (E240-I05).~~ Hecha el 25-12-2026. La fecha de la versión quedó confirmada para la publicación: 25-12-2026 (E240-I06).
- ~~Regla WAF (E240-I06).~~ Activa desde el 25-12-2026.
- ~~Invitación sin datos (probada en local) y correo medido en producción (E240-I06, fase 3).~~ Invitación sin datos comprobada en producción el 25 y 26-12-2026; el tiempo del correo no se midió.
- ~~Validar los textos `en-US` de la reserva: errores, título y descripción del evento (ADR-017, Felipe).~~ Aprobados por Felipe el 25-12-2026.

## Backlog no agendado
Estas tareas **no están agendadas** en ninguna iteración. Se agendan con una iteración nueva o se descartan con una entrada en `decisiones.md`.

| ID | Tarea | Origen | Responsable | Fecha |
|---|---|---|---|---|
| BL-01 | Revisar los informes de rendimiento que emita Cloudflare para el sitio actual y actualizar la línea base de ADR-015 y de E170-I02 | ADR-015 | Felipe | Fines de octubre de 2026 |
| BL-02 | Migrar de Node 24 a Node 26 (Active LTS desde el 28-10-2026): verificar compatibilidad con Astro 7, Tailwind CSS v4, PNPM y la plataforma de despliegue; registrar un ADR nuevo que sustituya a ADR-027 (al 28-10-2026 Workers Builds no ofrece Node 26: solo 22 y 24). **E190-I01 (15-11-2026): Node 26 no está en la documentación oficial de Workers Builds (22.23.4 y 24.22.1); se mantiene Node 24 hasta después del cutover (ADR-100)** | AT-041, ADR-002, ADR-027, ADR-100 | Agente + Felipe | Después del cutover (E190) |
| BL-03 | ~~Datos estructurados Event en la página de eventos~~ **Descartado por ADR-077 (02-11-2026): la página Eventos no se migra** | AT-038 | — | — |
| BL-04 | Versiones en inglés del CV y de los PDFs de recursos, cuando Felipe las entregue (**CV resuelto** en E210-I15, publicado el 29-12-2026; **abierto** para el certificado REUF y los PDF de recursos) | ADR-017, AT-034, ADR-161 | Felipe | Sin fecha |
| BL-05 | ~~Definir si "fecudev" es la marca de la comunidad y dónde se usa, sin alterar el menú (D-08)~~ **Cerrado el 31-12-2026 (E210-I18):** la comunidad es Comunidad Pulso Devs (comunidadpulso.dev), no «fecudev» (dicho por Felipe) | Propuesta P-05 | Felipe | — |
| BL-06 | ~~Confirmar el consentimiento de uso de nombres y fotos de los 12 testimonios~~ **Cerrado el 15-11-2026 (E190-I01 Fase 2): son recomendaciones públicas de LinkedIn ya publicadas en `main`; riesgo aceptado por Felipe (dicho por el desarrollador)** | AT-025 | Felipe | — |
| BL-08 | **Cerrado el 31-12-2026 (E210-I18):** un especialista, colega de Felipe, validó la política y la aprobó sin pedir cambios (dicho por Felipe, no verificado). Sigue la nota de vigencia: la ley rige desde el 15-10-2027. Antes: Validar el texto de la política de privacidad con un especialista (ADR-035). El borrador de E155-I01 solo describe hechos del sitio: faltan conservación, base legal, domicilio y derechos (AT-105). **Nota 24-12-2026 (AT-179):** según Garrigues, la Ley 21.855 posterga la vigencia al 15-10-2027 (por confirmar en el Diario Oficial). **25-12-2026 (E240-I04):** confirmado en el Diario Oficial del 23-11-2026 (CVE 2907953): rige desde el 15-10-2027. **Sumar a la revisión:** los mensajes de Contacto siguen sin plazo de conservación y la política no menciona dónde se guardan | ADR-035, ADR-087, AT-047, AT-105, E155-I01 | Felipe | — (vigencia de la ley: 15-10-2027) |
| BL-09 | Artículos en la bóveda de recursos: páginas y contenido del tipo «artículo», que el modelo ya prevé | ADR-079, ADR-130 | Felipe + agente | Abierto: E210-I02 publicó el primero (`especs`) y dejó el modelo (`articles.json`); los siguientes se agregan con datos |
| BL-10 | Subir HSTS de 1 mes a 6 meses en la zona (SSL/TLS > Edge Certificates), sin `includeSubDomains` ni preload salvo decisión aparte. Condición: 2 semanas sin incidentes desde el 24-11-2026. Decisión de Felipe | AT-122, ADR-101 | Felipe | Desde el 08-12-2026 |
| BL-11 | Borrado mensual de la agenda: eliminar los eventos y correos de aviso de reuniones con más de 6 meses, y los que alguien pida borrar antes, y **vaciar las papeleras de Google Calendar y de Gmail** | ADR-141, E240-I04 | Felipe | Cada mes, desde que la agenda esté encendida (lo está desde la publicación de E240; guía en `99_bitacora/2026-12-25_E240-I06.md`) |
