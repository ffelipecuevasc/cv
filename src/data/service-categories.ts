/*
 * Categorías de servicio (ADR-136). Es la única fuente: la usan las páginas de servicio
 * (src/content.config.ts) y la agenda del Worker (src/worker/agenda/, ADR-139).
 */
export const SERVICE_CATEGORIES = ['desarrollo', 'ia', 'capacitacion'] as const;
