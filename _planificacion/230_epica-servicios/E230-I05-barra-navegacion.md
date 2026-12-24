# E230-I05 · Grupo «Servicios» en la barra de navegación
- **Estado:** [ ] Pendiente
- **Épica:** E230 · Servicios · **Prioridad:** P1 · **Tamaño:** S
- **Depende de:** E230-I03 y E230-I04 (las tres páginas existen) · **Hallazgos que cierra:** — · **ADR relacionados:** ADR-001, ADR-008, ADR-021, ADR-057, ADR-077, ADR-136; registra ADR-138 (tentativo)
- **Rama:** `servicios`.

> Estados posibles: [ ] Pendiente · [~] En curso · [x] Terminada · [!] Bloqueada

## Objetivo
Sumar el grupo **«Servicios ▾»** a la barra de escritorio y al menú móvil, con Desarrollo de Software, Asesoría de IA y Capacitación.

## Contexto y referencias
- `DESIGN.md` 2.1 (restricción cerrada: opciones Inicio, Educación, Experiencia ▾, Comunidad ▾ y Contacto) y 3 (logotipo vinculante).
- `src/components/layout/nav-items.ts` (estructura única de la barra y del menú móvil, AT-008), `Navbar.astro`, `MobileMenuPanel.astro`, `src/scripts/navbar.ts` y `mobile-menu.ts`.
- `src/components/layout/footer-links.ts`: lista propia y corta del pie (ADR-057).
- E210 `epica.md`, «Fuera de alcance»: la barra no cambia contra `DESIGN.md` 2.1 sin un ADR nuevo.

## Alcance
- **ADR-138** (sustituye en parte a ADR-008 y `DESIGN.md` 2.1): grupo «Servicios ▾» entre «Comunidad ▾» y «Contacto» (propuesta), rótulo de grupo no navegable en móvil, igual que «Experiencia» y «Comunidad».
- Grupo nuevo en `nav-items.ts` y textos en `ui.ts` (`es`: Servicios, Desarrollo de Software, Asesoría de IA, Capacitación; `en`: Services, Software Development, AI Consulting, Training, o lo que apruebe Felipe en I01).
- Medición del ancho de la barra de escritorio desde 1.280 px con el logotipo y su máquina de escribir en su frase más larga, en es y en; si no cabe, el ADR decide (etiquetas más cortas o un punto de quiebre del menú móvil mayor que los 1.280 px de `DESIGN.md` 7.2 y E30-I08).
- Pie: decidir con Felipe si «Servicios» entra en `footer-links.ts` (por defecto no; la lista del pie es corta a propósito).
- Bloque de `DESIGN.md` 2.1 en la bitácora, para que lo aplique Felipe (ADR-033).

## Fuera de alcance
- Rediseño de la barra, del logotipo o del menú móvil.

## Tareas
- [ ] Registrar ADR-138.
- [ ] Grupo en `nav-items.ts` y textos en `ui.ts`.
- [ ] Medición de ancho en es y en, de 1.280 a 1.920 px, sin desborde ni salto de línea.
- [ ] Teclado: Tab, flechas si las usa el desplegable actual, Escape cierra y devuelve el foco; `aria-expanded` correcto.
- [ ] Página activa marcada en el grupo cuando se está en una página de servicio.
- [ ] Bloque de `DESIGN.md` en la bitácora.

## Criterios de aceptación
- [ ] «Servicios ▾» aparece en escritorio y en el menú móvil con las tres páginas, en es y en.
- [ ] Sin CLS ni parpadeo al cargar y al abrir el desplegable; el logotipo no cambia.
- [ ] La barra cabe sin desborde desde 1.280 px en los dos idiomas.
- [ ] `build`, `check`, `lint`, `format:check`, `verify` y `verify:seo` sin errores.
- [ ] Cumple la Definition of Done global.

## Cierre obligatorio
- [ ] Actualizar estado en este archivo, en `_planificacion/README.md` y en `00_producto/registro-log.md`
- [ ] Registrar hallazgos nuevos en `auditoria-tecnica.md` y decisiones nuevas en `decisiones.md`
- [ ] Escribir la bitácora en `99_bitacora/`
- [ ] Sugerir mensaje de commit (máx. 200 caracteres)
