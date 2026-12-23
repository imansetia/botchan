// The home page is one lake with a stop per project. This file ties scrolling to the text and the stop;
// lake-scene.js draws the lake and is fetched separately, after the page can already be read.
const root = document.documentElement;
const secs = [...document.querySelectorAll('.s')];
const lamps = document.querySelector('.lamps');
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const state = { want: 0, live: false };
const HOLD = 0.75; // each stop rests for 75vh, then one screen of travel to the next
const clamp = (x) => Math.min(1, Math.max(0, x));

function read() {
  const vh = innerHeight;
  const last = secs.length - 1;
  let k = 0;
  while (k < last && scrollY >= secs[k + 1].offsetTop) k++;
  const f = k < last ? clamp((scrollY - secs[k].offsetTop - HOLD * vh) / vh) : 0;
  state.want = k + (reduce ? Math.round(f) : f * f * (3 - 2 * f));
  secs.forEach((s, i) => {
    const seen = i === k ? (k < last ? 1 - clamp(f * 3.4) : 1) : i === k + 1 ? clamp((f - 0.66) * 3.4) : 0;
    s.querySelector('.t').style.opacity = state.live ? seen : '';
  });
  const near = f < 0.5 ? k : k + 1;
  root.style.setProperty('--fg', state.live && secs[near].classList.contains('cream') ? 'var(--cream)' : 'var(--ink)');
  lamps.classList.toggle('away', near === 0);
  lamps.querySelectorAll('a').forEach((a, i) => a.classList.toggle('on', i + 1 === near));
}
addEventListener('scroll', read, { passive: true });
addEventListener('resize', read);
read();

import('./lake-scene.js')
  .then((m) => m.start(state))
  .then((aim) => {
    state.live = true;
    root.classList.add('live');
    aim(); // the buttons have just appeared, so the text takes more room
    document.fonts.ready.then(aim);
    read();
  })
  .catch((e) => console.warn('3D off, the painting stays:', e));
