/*
 * Conteo de las cifras del Resumen de Inicio (E210-I06, ADR-134). Sin dependencias.
 *
 * Mejora progresiva: el HTML ya trae el valor final (en `sr-only` y en la copia visual
 * `aria-hidden`). El script solo arma el efecto si hay movimiento permitido y, al terminar la
 * carga, la franja todavía está bajo el borde inferior de la ventana. Arranca cuando su borde
 * superior pasa el 75 % del alto de la ventana, una sola vez por carga.
 *
 * Estados en el `dl[data-stats]`, que manejan las barras y el ancho reservado en StatsBand.astro:
 * `data-count="armed"` (cifras en cero) y `data-count="run"`. Cada cifra terminada recibe
 * `data-shine`; al acabar el último brillo se quita todo y queda el reposo de siempre.
 */
import { prefersReducedMotion } from './typewriter';

const DURATION = 1500;
const STAGGER = 140;
/** Ease-out cúbica: con ella las cifras chicas no se ven terminadas mucho antes del brillo. */
const easeOut = (t: number) => 1 - (1 - t) ** 3;

const arm = (list: HTMLElement) => {
  const format = new Intl.NumberFormat(document.documentElement.lang, { useGrouping: 'always' });
  const figures = [...list.querySelectorAll<HTMLElement>('[data-value]')].map((count) => ({
    text: count.lastElementChild as HTMLElement,
    value: Number(count.dataset.value),
  }));

  const count = () => {
    let start: number | undefined;
    let done = 0;
    const frame = (now: number) => {
      start ??= now;
      for (let i = done; i < figures.length; i += 1) {
        const { text, value } = figures[i];
        const t = Math.min(Math.max((now - start - i * STAGGER) / DURATION, 0), 1);
        text.textContent = format.format(Math.round(value * easeOut(t)));
        if (t === 1) {
          text.dataset.shine = '';
          done = i + 1;
        }
      }
      if (done < figures.length) requestAnimationFrame(frame);
    };
    list.dataset.count = 'run';
    requestAnimationFrame(frame);
  };

  let armed = false;
  const observer = new IntersectionObserver(
    ([entry]) => {
      if (!armed) {
        // Primera entrega: a la vista o ya pasada, se queda el valor final.
        if (entry.boundingClientRect.top < innerHeight) return observer.disconnect();
        armed = true;
        for (const { text } of figures) text.textContent = format.format(0);
        list.dataset.count = 'armed';
      } else if (entry.isIntersecting) {
        observer.disconnect();
        count();
      }
    },
    { rootMargin: '0px 0px -25% 0px' },
  );
  observer.observe(list);

  // La aparición al hacer scroll (ADR-129) también emite animationend: solo cuenta el brillo.
  list.addEventListener('animationend', (event) => {
    const text = event.target as HTMLElement;
    if (text.dataset.shine === undefined) return;
    delete text.dataset.shine;
    if (text === figures.at(-1)?.text) delete list.dataset.count;
  });
};

export const initStatsCount = () => {
  const list = document.querySelector<HTMLElement>('[data-stats]');
  if (!list || prefersReducedMotion()) return;
  // Tras `load`, para que una recarga ya haya restaurado la posición del scroll.
  addEventListener('load', () => arm(list), { once: true });
};
