/*
 * Detalle de certificaciones de Educación (E50-I02, ADR-061; ficha de E210-I17, ADR-163).
 * Mejora progresiva:
 * - Sin JavaScript (o sin `showModal`), el detalle de cada credencial se ve en su fila.
 * - Con JavaScript, el detalle se oculta en la fila y el botón «Ver detalle» lo abre en un
 *   único <dialog> nativo con forma de ficha (DESIGN.md 7.20): la insignia grande y el
 *   verificador salen del <template> de la credencial, la categoría del h3 de su fila, y el
 *   emisor y la fecha de su ficha. `showModal()` deja inerte el resto de la página (foco
 *   atrapado), Escape lo cierra y, al cerrar, el foco vuelve al botón que lo abrió.
 */
export const initCertifications = (): void => {
  const root = document.querySelector<HTMLElement>('[data-certs]');
  const dialog = root?.querySelector<HTMLDialogElement>('[data-cert-dialog]');
  if (!root || !dialog || typeof dialog.showModal !== 'function') return;
  const title = dialog.querySelector<HTMLElement>('[data-cert-dialog-title]');
  const body = dialog.querySelector<HTMLElement>('[data-cert-dialog-body]');
  const media = dialog.querySelector<HTMLElement>('[data-cert-dialog-media]');
  const category = dialog.querySelector<HTMLElement>('[data-cert-dialog-category]');
  const meta = dialog.querySelector<HTMLElement>('[data-cert-dialog-meta]');
  if (!title || !body || !media || !category || !meta) return;

  let trigger: HTMLButtonElement | null = null;
  root.setAttribute('data-js', '');

  root.querySelectorAll<HTMLButtonElement>('[data-cert-open]').forEach((button) => {
    button.hidden = false;
    button.addEventListener('click', () => {
      const item = button.closest('[data-cert]');
      const detail = item?.querySelector('[data-cert-detail]');
      const template = item?.querySelector<HTMLTemplateElement>('template[data-cert-media]');
      if (!item || !detail || !template) return;
      const rowTitle = item.closest('section[aria-labelledby]')?.getAttribute('aria-labelledby');
      title.textContent = item.querySelector('[data-cert-name]')?.textContent?.trim() ?? '';
      category.textContent = rowTitle
        ? (document.getElementById(rowTitle)?.textContent?.trim() ?? '')
        : '';
      const itemMeta = item.querySelector('[data-cert-meta]')?.cloneNode(true);
      meta.replaceChildren(...(itemMeta ? Array.from(itemMeta.childNodes) : []));
      media.replaceChildren(template.content.cloneNode(true));
      body.replaceChildren(detail.cloneNode(true));
      trigger = button;
      dialog.showModal();
      // El <dialog> conserva su desplazamiento: con «Cerrar» fijo, el foco ya no lo lleva arriba.
      dialog.scrollTop = 0;
    });
  });

  dialog.querySelector('[data-cert-close]')?.addEventListener('click', () => dialog.close());
  // Clic fuera del panel (sobre el fondo del diálogo) también cierra.
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener('close', () => {
    trigger?.focus();
    trigger = null;
  });
};
