/*
 * Categorías de servicio (ADR-136). Es la única fuente: la usan las páginas de servicio
 * (src/content.config.ts) y la agenda del Worker (src/worker/agenda/, ADR-139).
 */
export const SERVICE_CATEGORIES = ['desarrollo', 'ia', 'capacitacion'] as const;

/*
 * Categorías que acepta la agenda: las de servicio y «General», la de Contacto (ADR-143), que no
 * tiene página de servicio y por eso no va en la lista de arriba.
 */
export const AGENDA_CATEGORIES = [...SERVICE_CATEGORIES, 'general'] as const;
export type AgendaCategory = (typeof AGENDA_CATEGORIES)[number];
