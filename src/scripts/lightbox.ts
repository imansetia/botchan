// Plates open larger in a native modal dialog.
let supportsDisplayTransition: boolean | undefined;
function canTransitionDisplay() {
  if (supportsDisplayTransition !== undefined) return supportsDisplayTransition;
  if (!window.CSS?.supports?.('transition-behavior', 'allow-discrete') || !document.body) {
    return false;
  }
  const probe = document.createElement('div');
  probe.style.cssText = 'transition: display 1s allow-discrete !important; display: block;';
  document.body.appendChild(probe);
  getComputedStyle(probe).display;
  probe.style.display = 'none';
  supportsDisplayTransition = getComputedStyle(probe).display === 'block';
  probe.remove();
  return supportsDisplayTransition;
}

function supportsTopLayerExit() {
  return Boolean(window.CSS?.supports?.('overlay', 'auto') && canTransitionDisplay());
}

async function closeTopLayer(element: HTMLDialogElement) {
  if (!supportsTopLayerExit()) {
    element.setAttribute('data-closing', '');
    const animations = element.getAnimations({ subtree: true });
    if (animations.length > 0) {
      await Promise.race([
        Promise.allSettled(animations.map((a) => a.finished)),
        new Promise((r) => setTimeout(r, 2000)),
      ]);
    }
    if (!element.hasAttribute('data-closing')) return;
    element.removeAttribute('data-closing');
  }
  element.close();
}

const dialog = document.querySelector<HTMLDialogElement>('dialog.lightbox');
if (dialog && !('showModal' in dialog)) {
  // Before iOS 15.4 there is no modal dialog: open the picture itself
  document.addEventListener('click', (event) => {
    const src = (event.target as Element | null)?.closest<HTMLElement>('[data-zoom-src]')?.dataset.zoomSrc;
    if (src) location.href = src;
  });
} else if (dialog) {
  const img = dialog.querySelector<HTMLImageElement>('figure img');
  const caption = dialog.querySelector<HTMLElement>('#lightbox-caption');
  const closeBtn = dialog.querySelector<HTMLButtonElement>('.lightbox-close');

  document.addEventListener('click', (event) => {
    const trigger = (event.target as Element | null)?.closest<HTMLButtonElement>('[data-zoom-src]');
    if (!trigger || !img || !caption) return;
    img.src = trigger.dataset.zoomSrc ?? '';
    img.alt = trigger.dataset.zoomAlt ?? '';
    caption.textContent = trigger.dataset.zoomCaption ?? '';
    dialog.removeAttribute('data-closing');
    dialog.showModal();
  });

  dialog.addEventListener('cancel', (event) => {
    event.preventDefault();
    closeTopLayer(dialog);
  });

  closeBtn?.addEventListener('click', (event) => {
    event.preventDefault();
    closeTopLayer(dialog);
  });

  dialog.addEventListener('close', () => {
    img?.removeAttribute('src');
  });

  if (!('closedBy' in HTMLDialogElement.prototype)) {
    dialog.addEventListener('click', (event) => {
      if (event.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      const isDialogContent =
        rect.top <= event.clientY &&
        event.clientY <= rect.top + rect.height &&
        rect.left <= event.clientX &&
        event.clientX <= rect.left + rect.width;
      if (!isDialogContent) closeTopLayer(dialog);
    });
  }
}
