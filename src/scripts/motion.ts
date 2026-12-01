// Portfolio motion: mounted plates rise and settle as they enter; a light tilt follows
// the pointer; plates open in a native modal lightbox. Content stays visible without opacity hiding.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  gsap.registerPlugin(ScrollTrigger);
  const belowFold = (el: HTMLElement) => el.getBoundingClientRect().top > window.innerHeight * 0.92;

  gsap.utils
    .toArray<HTMLElement>('.work .mount')
    .filter(belowFold)
    .forEach((el) =>
      gsap.from(el, { y: 56, rotateX: 6, duration: 1.1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 95%', once: true } }),
    );
  gsap.utils
    .toArray<HTMLElement>('.head, .work h3, .work .lede, .facts, .links, .about .big, .doors a')
    .filter(belowFold)
    .forEach((el) =>
      gsap.from(el, { y: 24, duration: 0.9, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 96%', once: true } }),
    );
  if (matchMedia('(pointer: fine)').matches) {
    for (const plate of document.querySelectorAll<HTMLElement>('.work .plate')) {
      const mount = plate.querySelector('.mount');
      if (!mount) continue;
      plate.addEventListener('pointermove', (e) => {
        const r = plate.getBoundingClientRect();
        gsap.to(mount, {
          rotateY: ((e.clientX - r.left) / r.width - 0.5) * 6,
          rotateX: -((e.clientY - r.top) / r.height - 0.5) * 6,
          duration: 0.6,
          ease: 'power2.out',
        });
      });
      plate.addEventListener('pointerleave', () => gsap.to(mount, { rotateY: 0, rotateX: 0, duration: 0.9, ease: 'power3.out' }));
    }
  }
}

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
if (dialog) {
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
