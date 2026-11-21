// Portfolio motion: mounted plates rise and settle as they enter; a light tilt follows
// the pointer. Content is fully visible without this script and under reduced motion.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  gsap.registerPlugin(ScrollTrigger);
  gsap.utils.toArray<HTMLElement>('.work .mount').forEach((el) =>
    gsap.from(el, { y: 70, rotateX: 9, opacity: 0, duration: 1.4, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 86%' } }),
  );
  gsap.utils.toArray<HTMLElement>('.head, .work h3, .work .lede, .facts, .links, .about .big, .doors a').forEach((el) =>
    gsap.from(el, { y: 26, opacity: 0, duration: 1.1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 90%' } }),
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
