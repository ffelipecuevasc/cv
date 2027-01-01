/*
 * Índice de la política de privacidad: marca con aria-current el enlace de la sección que se está
 * leyendo, y la sección con data-reading.
 * Mejora progresiva: sin JavaScript el índice funciona igual (anclas), solo sin el resalte.
 * Si el índice se desplaza en horizontal (barra de chips), lleva el enlace activo a la vista
 * moviendo solo la barra, nunca la página. Igual con el enlace que recibe el foco de teclado: el
 * navegador no mueve la barra si ya se ve en parte.
 */
export function initPrivacyIndex(): void {
  const nav = document.querySelector<HTMLElement>('[data-privacy-index]');
  if (!nav || !('IntersectionObserver' in window)) return;
  const links = new Map<string, HTMLAnchorElement>();
  for (const link of nav.querySelectorAll<HTMLAnchorElement>('a[href^="#"]')) {
    links.set(link.hash.slice(1), link);
  }
  const sections = [...links.keys()]
    .map((id) => document.getElementById(id))
    .filter((el): el is HTMLElement => el !== null);
  const scroller = nav.querySelector<HTMLElement>('[data-privacy-index-scroller]');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');

  let current: HTMLAnchorElement | undefined;
  const activate = (id: string) => {
    const link = links.get(id);
    if (!link || link === current) return;
    if (current) {
      current.removeAttribute('aria-current');
      document.getElementById(current.hash.slice(1))?.removeAttribute('data-reading');
    }
    link.setAttribute('aria-current', 'true');
    document.getElementById(id)?.setAttribute('data-reading', '');
    current = link;
    // Con el foco de teclado en la barra no se recentra: la chip enfocada no se mueve de la vista.
    if (scroller && !scroller.querySelector(':focus-visible')) {
      const bar = scroller.getBoundingClientRect();
      const chip = link.getBoundingClientRect();
      scroll(chip.left - bar.left - (scroller.clientWidth - chip.width) / 2);
    }
  };
  // Desplaza solo la barra, nunca la página.
  const scroll = (left: number) => {
    scroller?.scrollBy({ left, behavior: reduced.matches ? 'auto' : 'smooth' });
  };

  const reveal = (link: HTMLElement) => {
    if (!scroller) return;
    const bar = scroller.getBoundingClientRect();
    const chip = link.getBoundingClientRect();
    // 4 px: el margen interior de la barra, donde cabe el contorno de foco.
    const before = chip.left - (bar.left + 4);
    const after = chip.right - (bar.right - 4);
    const left = before < 0 ? before : Math.max(after, 0);
    if (left) scroll(left);
  };
  scroller?.addEventListener('focusin', ({ target }) => {
    if (!(target instanceof HTMLElement) || !target.matches(':focus-visible')) return;
    // En el cuadro siguiente: después del desplazamiento propio del navegador.
    requestAnimationFrame(() => reveal(target));
  });

  const visible = new Set<string>();
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) visible.add(entry.target.id);
        else visible.delete(entry.target.id);
      }
      // La primera sección visible en el orden del documento es la que se lee.
      const first = sections.find((section) => visible.has(section.id));
      if (first) activate(first.id);
    },
    // Con la barra de índice pegajosa (propuesta B), la zona de lectura empieza bajo ella.
    { rootMargin: `-${scroller ? nav.offsetHeight + 92 : 120}px 0px -55% 0px` },
  );
  for (const section of sections) observer.observe(section);
}
