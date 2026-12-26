/*
 * Carga diferida de Turnstile, compartida por Contacto y la agenda (ADR-083; E240-I05).
 * - Se descarga al primer foco dentro de `scope` (o al enviar, con `start()`), con el idioma de la
 *   página y el tema de la clase `.dark` de <html> (ADR-023). La clave de sitio, el idioma y la URL
 *   del script salen de los atributos `data-*` del contenedor `[data-turnstile]`.
 * - El token sirve una sola vez: hay que llamar a `reset()` después de cada intento.
 * - Contacto tiene dos formularios con widget (ADR-143): cada uno dibuja el suyo y avisa su
 *   propio error, pero `api.js` se descarga una sola vez por página.
 */

interface TurnstileApi {
  render: (container: HTMLElement, options: Record<string, unknown>) => string;
  reset: (widgetId?: string) => void;
}
declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

export interface TurnstileHandle {
  start: () => Promise<void>;
  token: () => string;
  reset: () => void;
}

const loadScript = (src: string): Promise<void> =>
  new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = src;
    script.async = true;
    script.addEventListener('load', () => resolve(), { once: true });
    script.addEventListener('error', () => reject(new Error(src)), { once: true });
    document.head.appendChild(script);
  });

let api: Promise<void> | undefined;

const isDark = () => document.documentElement.classList.contains('dark');

export function initTurnstile(
  scope: HTMLElement,
  onDown: () => void,
  extra: { action?: string } = {},
): TurnstileHandle {
  const container = scope.querySelector<HTMLElement>('[data-turnstile]');
  let token = '';
  let widgetId: string | undefined;
  let loading: Promise<void> | undefined;

  const start = (): Promise<void> => {
    if (!container) return Promise.resolve();
    api ??= loadScript(container.dataset.script ?? '');
    loading ??= api
      .then(() => {
        if (!window.turnstile) throw new Error('turnstile');
        widgetId = window.turnstile.render(container, {
          ...extra,
          sitekey: container.dataset.sitekey,
          language: container.dataset.language,
          theme: isDark() ? 'dark' : 'light',
          retry: 'auto',
          callback: (value: string) => {
            token = value;
          },
          'expired-callback': () => {
            token = '';
          },
          'error-callback': () => {
            token = '';
            onDown();
            return true;
          },
        });
      })
      .catch(() => onDown());
    return loading;
  };

  scope.addEventListener('focusin', () => void start(), { once: true });

  return {
    start,
    token: () => token,
    reset: () => {
      token = '';
      if (window.turnstile && widgetId) window.turnstile.reset(widgetId);
    },
  };
}
