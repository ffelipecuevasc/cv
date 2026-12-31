# E210-I17 · Ficha de credencial en el diálogo de certificaciones de Educación
- **Estado:** [x] Terminada (31-12-2026; en producción, `main` en `7f4e0bc`; PageSpeed y lectura por HTTP y con navegador hechos)
- **Épica:** E210 · Mejora continua · **Tipo:** Mejora · **Prioridad:** P2 · **Tamaño:** S (un componente, su script, 2 textos nuevos y 3 controles de `verify:seo`)
- **Depende de:** E210-I16 (las dos tocan `src/content/education/page.json` y `scripts/verify-seo.mjs`) · **Hallazgos que cierra:** — · **ADR relacionados:** ADR-033, ADR-053, ADR-061, ADR-113, ADR-114, ADR-135, ADR-151
- **Redactada:** 30-12-2026, sobre `main` en `a958045` con el parche de E210-I16 aplicado, a partir de la vista previa privada «Vista previa: modal de certificaciones, 6 propuestas» y de la elección de Felipe en el canal.

> Estados posibles: [ ] Pendiente · [~] En curso · [x] Terminada · [!] Bloqueada

## Objetivo
Que el detalle de cada certificación de Educación muestre la insignia en grande y el contexto completo. Hoy el diálogo solo trae el nombre, las habilidades en una línea, la descripción y un enlace; la insignia se ve únicamente en la miniatura de 72 px de la página.

## Decisión de Felipe (30-12-2026)
De 6 propuestas (ficha, vitrina, galería navegable, panel lateral, pase de credencial y terminal) eligió la **ficha de credencial**, con un cambio: el rótulo lleva solo el nombre de la categoría («Inteligencia artificial»), sin la posición dentro de la fila («01 / 06»), para no mantener una cifra más cada vez que sume una credencial.

## Alcance
1. **Diálogo** (`src/components/education/CertificationsSection.astro`), según DESIGN.md 7.20:
   - Columna de la insignia sobre la banda con curvas de nivel (`texture-band-contour` y `ContourLines`, forma `a` en la esquina superior derecha): insignia de 210 px (150 px bajo 768 px) y «Verificable en {verificador}».
   - Columna de datos: rótulo con la regla dorada y la categoría, nombre en h2, emisor y fecha, regla `border`, «Habilidades validadas» con las habilidades como etiquetas (`Tag`, 7.7), descripción y «Verificar credencial» como botón primario.
   - Botón de cerrar en la esquina superior derecha. Desde 768 px, dos columnas (300 px y el resto); bajo 768 px, la insignia arriba.
   - Entrada con opacidad y 4 px en 250 ms, solo con `prefers-reduced-motion: no-preference`.
2. **Insignia grande diferida:** cada credencial lleva un `<template data-cert-media>` con su `<Image>` de 210 px (densidades 1 y 2) y el verificador. No se descarga hasta abrir la ficha. Texto alternativo «Insignia de {nombre}» / «Badge: {nombre}».
3. **Sin JavaScript:** el detalle sigue visible en la fila, ahora con las habilidades como etiquetas.
4. **Script** (`src/scripts/certifications.ts`): llena la ficha con el `<template>`, la categoría (h3 de la fila), el emisor y la fecha (`data-cert-meta` de la ficha de la credencial) y el detalle. Conserva `showModal()`, Escape, el clic en el fondo y el retorno del foco.
5. **Datos** (`src/components/ui/certification-items.ts`): `skillList` (las habilidades una a una) y `verifier` (Credly, Oracle CertView u OpenEDG, según el dominio del enlace; la compilación falla si un dominio no está en la lista).
6. **Textos nuevos** en `src/content/education/page.json` y su esquema: `badge` («Insignia de» / «Badge:») y `verifiableOn` («Verificable en» / «Verifiable on»).
7. **`CertificationCard.astro`:** suma `data-cert-meta` al párrafo de emisor y fecha. No cambia nada visible en las páginas de servicio.
8. **`verify:seo`:** 3 controles nuevos por idioma (insignia grande en un `<template>` con su texto alternativo, verificador de cada credencial y estructura del diálogo).

## Fuera de alcance
- La posición o el conteo dentro de la fila en el diálogo (decisión de Felipe).
- El código de examen (solo lo tiene una credencial) y el dominio repetido junto al botón: la columna de la insignia ya dice dónde se verifica.
- Anterior y siguiente dentro del diálogo, y las otras 5 propuestas.
- Insignias de mayor resolución: las 7 de Oracle miden unos 250 px, así que a 210 px su versión 2x es el original. Si Felipe las descarga en 600 px, se reemplazan los PNG de `src/assets/badges/` con el mismo nombre, sin tocar código.

## Alta en la planificación (al empezar)
Esta entrega no trae `epica.md`, `README.md` ni `registro-log.md` completos, para no pisar el cierre de E210-I16. Al empezar, suma lo siguiente sobre las versiones vigentes (y ajusta los totales: una iteración más y una pendiente más):

- **`epica.md`**, fila de la tabla, después de la de E210-I16:
  `| [E210-I17](E210-I17-ficha-certificaciones.md) | Ficha de credencial en el diálogo de certificaciones de Educación: insignia grande, categoría, emisor y fecha, habilidades como etiquetas y «Verificar credencial» como botón | Mejora | P2 | S | E210-I16 | [~] En curso |`
- **`README.md`**, en la lista de E210, después de E210-I16:
  `- [~] E210-I17 · Ficha de credencial en el diálogo de certificaciones de Educación: insignia grande sobre la banda con curvas de nivel, categoría, emisor y fecha, habilidades como etiquetas y «Verificar credencial» como botón (P2, S, mejora) — redactada el 30-12-2026 (ADR-163)`
- **`registro-log.md`**, fila después de la de E210-I16:
  `| P2 | E210-I17 | Ficha de credencial en el diálogo de certificaciones de Educación: insignia grande, categoría, emisor y fecha, habilidades como etiquetas y «Verificar credencial» como botón (ADR-163) | S | E210-I16 | [~] En curso |`
- **`registro-log.md`**, nota de redacción: «**E210-I17 redactada (30-12-2026):** Felipe pidió mejorar el diálogo de detalle de las certificaciones de Educación, que solo mostraba el nombre, las habilidades en una línea, la descripción y el enlace, sin la insignia. De 6 propuestas en una vista previa privada (ficha, vitrina, galería navegable, panel lateral, pase de credencial y terminal) eligió la ficha de credencial, sin la posición dentro de la fila («01 / 06»): solo el nombre de la categoría, para no mantener un conteo más. La insignia pasa a 210 px en el diálogo; las de la página siguen en 72 px. Va después de E210-I16 porque las dos tocan `education/page.json` y `verify-seo.mjs`. Cambia `public/_headers` (un hash de la CSP), que pega Felipe (ADR-033).»

## Tareas
- [x] **Rama** `e210-i17-ficha-certificaciones` desde `main`, con E210-I16 integrada.
- [x] **Alta** en `epica.md`, `README.md` y `registro-log.md` (sección de arriba).
- [x] **Cambios:** aplicar `E210-I17-insumos/E210-I17-propuesta-sobre-E210-I16.patch` con `git apply`. Si no aplica, hacer los cambios del alcance a mano a partir del parche. El parche se borra de `E210-I17-insumos/` una vez aplicado.
- [x] **CSP:** Felipe reemplaza en `public/_headers` el hash del script anterior por el nuevo (bloque del LEEME, ADR-033). Si el hash del build no coincide con el del LEEME, se calcula el nuevo y se le entrega a Felipe.
- [x] **Revisión visual** en local, en es y en, claro y oscuro, a 360, 768, 1.280 y 1.920 px: abrir al menos Claude Certified Developer – Professional, Oracle AI Associate, AWS Cloud Practitioner y Python Institute PCEP; teclado (Tab, Escape y retorno del foco), clic en el fondo, movimiento reducido y la página sin JavaScript. Medir `text-soft` del verificador donde lo cruce una curva (debe quedar en 4,5:1 o más, AT-165).
- [x] **Verificación** con los comandos de abajo.

## Criterios de aceptación (verificables)
- [x] El diálogo muestra la insignia de 210 px (150 px bajo 768 px), el verificador, la categoría sin posición ni conteo, el nombre, el emisor y la fecha, las habilidades como etiquetas, la descripción y «Verificar credencial» como botón, en es y en, claro y oscuro.
- [x] Las insignias grandes no se descargan al cargar Educación (pestaña Red), solo al abrir cada ficha.
- [x] Foco atrapado, Escape y clic en el fondo cierran, y el foco vuelve a «Ver detalle». Con movimiento reducido no hay animación.
- [x] Sin JavaScript, los 12 detalles se ven en su fila con las habilidades como etiquetas y sin botones.
- [x] Las miniaturas de 72 px de la página y la sección «Credenciales» de las páginas de servicio no cambian.
- [x] `pnpm build`, `pnpm check`, `pnpm lint`, `pnpm format:check`, `pnpm test`, `pnpm verify`, `pnpm check:i18n`, `pnpm verify:seo` y `pnpm check:redirects` sin errores (con `public/_headers` actualizado).
- [x] Cumple la Definition of Done global. Sin dependencias nuevas. PageSpeed de Educación sin regresión (el diálogo no está en la primera pantalla y la insignia grande no carga al inicio).

## Verificación
- Comandos de arriba.
- Prueba previa del agente del canal (30-12-2026) sobre `a958045` con el parche de E210-I16 aplicado y luego este, con Node 22 y `--config.engine-strict=false`: los 9 comandos sin errores; 39 páginas; `verify:seo` 2.427 de 2.427 con el hash nuevo de la CSP (2.421 + 6 controles nuevos); `check:i18n` 481; `check:redirects` 331 de 331; `check` con 0 errores.
- No hay capturas del «después»: el contenedor del canal no tiene navegador local. La revisión visual queda en las tareas. El diseño aprobado está en la vista previa privada del 30-12-2026.
- **Ejecución (31-12-2026):** 8 de los 9 comandos sin errores; `verify:seo` 2.425 de 2.427, y los 2 fallos son el hash de la CSP que falta pegar. Ajuste de Felipe: separación de 24 px entre la insignia y el verificador (ADR-163). Detalle en `99_bitacora/2026-12-31_E210-I17.md`.
- **Cierre (31-12-2026):** PageSpeed de `/es/educacion/` y `/en/education/` en producción, 100 en las 4 categorías en móvil y escritorio (16 mediciones), LCP 1,05 y 0,28 s, CLS 0 y TBT 0 ms. Lectura por HTTP y con navegador sin diferencias: 4 fichas en es y en, claro y oscuro, sin errores de consola; insignias grandes solo al abrir; «Cerrar» fijo; teclado, movimiento reducido y sin JavaScript correctos. El cierre documental se hizo sobre `main`, con autorización de Felipe. Sin probar: lector de pantalla, Safari, Firefox, teléfono real y zoom del navegador. Detalle en la bitácora.

## Ajustes aceptados por Felipe (31-12-2026)
- [x] El guion largo no abre línea: va unido a la palabra anterior en la fila y en el título, en las 12 credenciales y en es y en.
- [x] «Cerrar» fijo arriba a la derecha, sin tapar el título; la ficha abre siempre arriba.
- [x] «Verificable en {verificador}» centrado, también en 2 líneas, a 24 px de la insignia.
- El último ajuste toca el script y cambió otra vez el hash de la CSP; Felipe lo pegó (`1b98ef5`) y los 9 comandos pasan, con `verify:seo` 2.427 de 2.427. Bloque y resultados en la bitácora, «Ajuste final».

## Riesgos y notas
- **CSP:** Astro deja en línea el script del diálogo; al cambiar, cambia su hash. Sin el bloque de `_headers`, el diálogo no abriría en producción y la página mostraría el detalle en la fila (mejora progresiva).
- **Etiquetas en mayúsculas:** las habilidades usan la etiqueta del sitio (7.7), en mayúsculas, como el resto de las etiquetas; la vista previa las mostraba en tipo frase.
- **Inglés por validar (ADR-017):** «Badge:» y «Verifiable on».
- **Numeración:** registra ADR-163. El artículo de vibe coding, si se arma después, pasa a E210-I18. Sin hallazgo reservado (el siguiente libre sigue siendo AT-195).

## Texto propuesto para ADR-163
```
## ADR-163 · Ficha de credencial en el diálogo de certificaciones de Educación (complementa ADR-061 y ADR-135)
- **Contexto:** E210-I17. El diálogo de detalle de las certificaciones solo mostraba el nombre, las habilidades en una línea, la descripción y el enlace de verificación; la insignia se veía únicamente en 72 px en la página. Felipe comparó 6 propuestas en una vista previa privada el 30-12-2026.
- **Decisión:** el diálogo pasa a ser una ficha de credencial (DESIGN.md 7.20): insignia de 210 px sobre la banda con curvas de nivel, el verificador, la categoría, el emisor y la fecha, las habilidades como etiquetas y «Verificar credencial» como botón primario. El rótulo lleva solo el nombre de la categoría, sin posición dentro de la fila, para no mantener otra cifra. La insignia grande se descarga solo al abrir la ficha. Siguen sin mostrarse los vencimientos (ADR-061).
- **Alternativas descartadas:** vitrina con la miniatura que crece hasta el diálogo (pedía una excepción de movimiento en 8), galería navegable, panel lateral, pase de credencial y terminal.
- **Consecuencias:** una credencial con un dominio de verificación nuevo obliga a sumarlo en `certification-items.ts` (la compilación falla si falta). El script del diálogo cambia su hash de la CSP, que Felipe actualiza en `public/_headers` (ADR-033). Felipe actualiza `DESIGN.md` 7.1, 7.20, 8 y 11.4, y su línea de estado.
- **Origen:** decisión de Felipe en el canal, 30-12-2026. **Estado:** Aceptada.
```

## Cierre obligatorio
- [x] Actualizar estado en este archivo, en `epica.md`, en `_planificacion/README.md` y en `00_producto/registro-log.md`
- [x] Registrar ADR-163 en `decisiones.md` (y hallazgos nuevos en `auditoria-tecnica.md`, si los hay)
- [x] Borrar el parche de `E210-I17-insumos/`
- [x] Escribir la bitácora en `99_bitacora/`, con los bloques de `DESIGN.md` y `public/_headers` del `LEEME.md` de la entrega
- [x] Sugerir mensaje de commit (máx. 200 caracteres)
