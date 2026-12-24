# E220-I04 · Privacidad, consentimiento y aviso de IA
- **Estado:** [ ] Pendiente
- **Épica:** E220 · Analizador de CV con IA · **Prioridad:** P0 · **Tamaño:** S
- **Depende de:** E220-I01 · **Hallazgos que cierra:** — (registra AT-179) · **ADR relacionados:** ADR-148 (nuevo, tentativo), ADR-035, ADR-083, ADR-087, ADR-099

> Estados posibles: [ ] Pendiente · [~] En curso · [x] Terminada · [!] Bloqueada

## Objetivo
Antes de publicar la página, dejar listas las reglas de datos del analizador: qué se envía, a quién, por qué y por cuánto tiempo; el consentimiento obligatorio; y el aviso claro de que la retroalimentación la genera una IA y es orientativa.

## Contexto y referencias
- Política vigente: `src/content/privacy/page.json` y `PRIVACY_POLICY_VERSION` en `src/data/privacy-policy.ts` (ADR-083). Hoy cubre el formulario, Turnstile, Calendly, Giscus, el almacenamiento local y el alojamiento.
- Un CV trae datos personales (nombre, contacto, historial y a veces RUT o foto) y se envía a Anthropic (EE. UU.) para el análisis.
- Retención de la API: verificar a la fecha la política comercial de retención de Anthropic. Se citan las páginas «API and data retention» y la política comercial. La documentación dice que los datos retenidos no se usan para entrenar sin permiso expreso. El plazo exacto queda **no verificado** hasta leerlo.
- Política de uso de Anthropic (08-12-2026): avisar que se usó IA cuando la salida llega a la persona.
- Ley 21.719: según Garrigues, la Ley 21.855 (D. O. 23-11-2026) posterga la vigencia al 15-10-2027. AT-047, la épica E155 y AT-105 dicen 01-12-2026.

## Alcance
- **ADR-148 · Tratamiento de datos del analizador.**
  - Finalidad única: generar la retroalimentación.
  - Sin almacenamiento propio.
  - Envío a Anthropic como encargado.
  - Retención según su política comercial.
  - Sin uso para entrenamiento.
  - Registros técnicos sin contenido.
  - Contador del límite por visitante con IP con hash, si se usa KV (I03).
- **Sección nueva de la política** («Analizador de CV» / «Resume analyzer»), en es y en, con paridad:
  - qué datos contiene un CV y qué se envía;
  - que el sitio no guarda el CV ni el resultado;
  - que al recargar la página el resultado se pierde;
  - que el análisis lo hace Claude, de Anthropic, en EE. UU., con enlace a sus políticas;
  - recomendación de quitar del PDF los datos que no quiera compartir (RUT, dirección, foto) antes de subirlo.
- La sección nueva se refleja en `DESIGN.md` 11.14 (bloque en la bitácora; lo edita Felipe) y en la lista de secciones de `verify:seo` (decisión del 24-12-2026).
- `PRIVACY_POLICY_VERSION` sube a la fecha de la iteración, y el Worker de I03 exige la versión nueva.
- **Textos de la interfaz para I05:**
  - casilla de consentimiento obligatoria, con enlace a la sección de la política;
  - aviso de IA: es orientativo, lo genera Claude, puede equivocarse, no reemplaza a un orientador y no es una evaluación de contratación;
  - aviso de afiliación: el criterio se basa en la guía pública de Harvard, sin afiliación con Harvard ni respaldo de Anthropic.
- Registrar **AT-179** con la evidencia y el impacto en BL-08. No se corrigen fechas en otros documentos sin la confirmación de Felipe en el Diario Oficial.
  - **Nota (24-12-2026):** AT-179 ya quedó registrado en `auditoria-tecnica.md` al registrar la épica; esta iteración no crea otro, solo suma la evidencia que confirme Felipe.

## Fuera de alcance
- Validación legal del especialista (sigue en BL-08).
- Cambiar los textos de Turnstile, Calendly o Giscus.

## Tareas
- [ ] Leer y citar la política comercial de retención de Anthropic vigente, sin responder de memoria.
- [ ] Redactar la sección nueva (es y en) en `src/content/privacy/page.json`, con la estructura de secciones existente y sin tocar componentes.
- [ ] Sumar la sección a `PRIVACY_SECTIONS` en `scripts/verify-seo.mjs`.
- [ ] Entregar el bloque de `DESIGN.md` 11.14 y confirmar que Felipe lo aplicó.
- [ ] Subir `PRIVACY_POLICY_VERSION` y comprobar que el formulario de contacto sigue aceptando la versión nueva (ADR-083).
- [ ] Redactar los textos de consentimiento y de los avisos en el diccionario del analizador (los consume I05).
- [ ] Registrar ADR-148 y AT-179.
- [ ] Presentar los textos a Felipe y detenerse hasta que los valide (inglés por validar, ADR-017).

## Archivos previstos
- Modificar: `src/content/privacy/page.json`, `src/data/privacy-policy.ts`, `scripts/verify-seo.mjs`, `decisiones.md`, `auditoria-tecnica.md`, `registro-log.md`, `README.md`.
- Crear: textos del analizador (propuesta: `src/content/cv-analyzer/page.json`, solo la parte de avisos y consentimiento; I05 completa el resto).

## Criterios de aceptación
- [ ] La política describe el analizador en es y en, con versión y fecha nuevas visibles.
- [ ] `verify:seo` exige la sección nueva y sigue exigiendo una sola definición de la versión.
- [ ] `DESIGN.md` 11.14 describe la sección nueva (lo edita Felipe).
- [ ] El formulario de contacto sigue enviando y validando la versión vigente.
- [ ] AT-179 registrado.
- [ ] Felipe valida los textos.
- [ ] Cumple la Definition of Done global.

## Verificación
- `pnpm build`, `pnpm check`, `pnpm lint`, `pnpm format:check`, `pnpm verify:seo` y `pnpm check:i18n`.
- Envío real del formulario de contacto en producción, lo hace Felipe (no hay preview, ADR-124). La sección se revisa en local.

## Riesgos y notas
- Al cambiar la versión de la política, un formulario de contacto abierto con la versión anterior en caché puede fallar una vez. Es aceptable, pero se avisa en la bitácora.
- Si se agrega KV para el límite (I03), la política lo menciona.

## Cierre obligatorio
- [ ] Actualizar estado en este archivo, en `_planificacion/README.md` y en `00_producto/registro-log.md`
- [ ] Registrar hallazgos nuevos en `auditoria-tecnica.md` y decisiones nuevas en `decisiones.md`
- [ ] Escribir la bitácora en `99_bitacora/`
- [ ] Sugerir mensaje de commit (máx. 200 caracteres)
