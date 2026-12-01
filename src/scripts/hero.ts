// The hero: Turner's sky breathing behind Hiroshige's print, which turns (drag, or scroll)
// to show the 1907 Botchan page on its back. Without WebGL the static <img> stays.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const hero = document.querySelector<HTMLElement>('.hero');
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const hasGL = (() => {
  try {
    return !!document.createElement('canvas').getContext('webgl2');
  } catch {
    return false;
  }
})();
if (hero && hasGL) start(hero).catch((e) => console.warn('3D hero off:', e));

async function start(hero: HTMLElement) {
  const THREE = await import('three');
  const canvas = document.createElement('canvas');
  canvas.setAttribute('aria-hidden', 'true');
  hero.prepend(canvas);
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 50);
  camera.position.set(0, 0, 6);

  const loader = new THREE.TextureLoader();
  const load = (url: string) => new Promise<THREE.Texture>((res, rej) => loader.load(url, res, undefined, rej));
  const [turner, front, back] = await Promise.all(
    ['/art/turner-norham-castle-sunrise.jpg', '/art/hiroshige-iyo-saijo.jpg', '/art/uzurakago-1907-botchan-title.jpg'].map(load),
  );
  const aniso = renderer.capabilities.getMaxAnisotropy();
  for (const t of [front, back]) {
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = aniso;
  }

  // Turner's painting as the sky, sampled raw and written raw, drifting very slightly.
  const BG_Z = -6;
  const img = turner.image as HTMLImageElement;
  const bgMat = new THREE.ShaderMaterial({
    uniforms: { map: { value: turner }, t: { value: 0 }, planeAspect: { value: 1 }, texAspect: { value: img.width / img.height } },
    vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: `
      uniform sampler2D map; uniform float t, planeAspect, texAspect; varying vec2 vUv;
      float n(vec2 p){ return sin(p.x*3.1 + t*.13) * sin(p.y*2.3 - t*.11) + sin((p.x+p.y)*1.7 + t*.07); }
      void main(){
        vec2 s = planeAspect > texAspect ? vec2(1., texAspect/planeAspect) : vec2(planeAspect/texAspect, 1.);
        vec2 uv = (vUv - .5) * s + .5;
        uv += vec2(n(uv*2.), n(uv*2. + 7.)) * .0035;
        vec3 c = texture2D(map, uv).rgb;
        c = mix(c, vec3(.94, .91, .83), .22);   // lift toward paper so the ink type reads
        float v = smoothstep(.95, .25, distance(vUv, vec2(.5, .55)));
        gl_FragColor = vec4(c * mix(.9, 1., v), 1.);
      }`,
  });
  const bg = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), bgMat);
  bg.position.z = BG_Z;
  scene.add(bg);

  // One gently curled sheet: Hiroshige on the front, the 1907 page on the back.
  const fimg = front.image as HTMLImageElement;
  const H = 1.62;
  const W = (H * fimg.width) / fimg.height;
  const geo = new THREE.PlaneGeometry(W, H, 32, 32);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i) / (W / 2);
    pos.setZ(i, 0.05 * x * x);
  }
  geo.computeVertexNormals();
  back.wrapS = THREE.RepeatWrapping;
  back.repeat.x = -1; // mirrored so the verso reads correctly from behind
  const sheet = new THREE.Group();
  sheet.add(new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ map: front, roughness: 0.88, side: THREE.FrontSide })));
  sheet.add(new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ map: back, roughness: 0.92, color: 0xf3ead6, side: THREE.BackSide })));
  sheet.position.y = -0.36;
  scene.add(sheet);

  const sc = document.createElement('canvas');
  sc.width = sc.height = 128;
  const g = sc.getContext('2d')!;
  const gr = g.createRadialGradient(64, 64, 4, 64, 64, 64);
  gr.addColorStop(0, 'rgba(40,30,15,.42)');
  gr.addColorStop(1, 'rgba(40,30,15,0)');
  g.fillStyle = gr;
  g.fillRect(0, 0, 128, 128);
  const shadow = new THREE.Mesh(
    new THREE.PlaneGeometry(W * 1.5, H * 1.25),
    new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(sc), transparent: true, depthWrite: false }),
  );
  shadow.position.set(0.12, -0.52, -1.2);
  scene.add(shadow);

  scene.add(new THREE.AmbientLight(0xfff6e6, 1.5));
  const key = new THREE.DirectionalLight(0xfff1d6, 1.6);
  key.position.set(-3, 3, 4);
  scene.add(key);

  const isCompact = matchMedia('(max-width: 820px), (pointer: coarse)').matches;
  const turnBtn = hero.querySelector<HTMLButtonElement>('button.turn');
  const turnLabel = turnBtn?.querySelector<HTMLElement>('.turn-label');

  // Drag to turn, with a little inertia; at rest, a slow museum sway.
  let yaw = 0, vel = 0, dragging = false, lastX = 0, flip = 0, clickedFlip = 0, flipAnim = 0;
  function syncTurnLabel() {
    if (!turnBtn) return;
    const turned = clickedFlip === 1;
    turnBtn.setAttribute('aria-pressed', String(turned));
    turnBtn.setAttribute('aria-label', turned ? 'Show Hiroshige print' : 'Turn print to show the 1907 Botchan page');
    if (turnLabel) {
      turnLabel.textContent = turned ? 'Show Hiroshige print' : isCompact ? 'Tap or drag to turn' : 'Drag or click to turn';
    }
  }
  syncTurnLabel();
  turnBtn?.addEventListener('click', () => {
    clickedFlip = clickedFlip ? 0 : 1;
    syncTurnLabel();
    if (reduce) {
      flipAnim = clickedFlip;
      frame();
    }
  });

  hero.addEventListener('pointerdown', (e) => {
    if (e.button !== 0 || (e.target as Element | null)?.closest('a, button')) return;
    dragging = true;
    lastX = e.clientX;
    hero.setPointerCapture(e.pointerId);
    hero.classList.add('grabbing');
  });
  hero.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    const step = ((e.clientX - lastX) / hero.clientWidth) * Math.PI * 2;
    lastX = e.clientX;
    yaw += step;
    vel = step * 60;
    if (reduce) frame();
  });
  const release = () => {
    dragging = false;
    hero.classList.remove('grabbing');
  };
  hero.addEventListener('pointerup', release);
  hero.addEventListener('pointercancel', release); // a touch that turned into a vertical scroll

  const dot = hero.querySelector<HTMLElement>('.turn .dot');
  const clock = new THREE.Clock();
  function frame() {
    const dt = Math.min(clock.getDelta(), 0.05);
    const t = reduce ? 0 : clock.elapsedTime;
    if (!dragging) {
      yaw += vel * dt;
      vel *= Math.pow(0.04, dt);
    }
    flipAnim = reduce ? clickedFlip : flipAnim + (clickedFlip - flipAnim) * Math.min(1, dt * 8);
    const a = yaw + (reduce ? 0 : Math.sin(t * 0.35) * 0.16) + (flip + flipAnim) * Math.PI;
    sheet.rotation.y = a;
    sheet.rotation.x = reduce ? 0 : Math.sin(t * 0.27) * 0.03;
    shadow.scale.x = 0.35 + 0.65 * Math.abs(Math.cos(a));
    bgMat.uniforms.t.value = t;
    if (dot) dot.style.left = (((a / (Math.PI * 2)) % 1) + 1) % 1 * 100 + '%';
    renderer.render(scene, camera);
  }

  function resize() {
    const w = hero.clientWidth, h = hero.clientHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.position.z = 6 / Math.min(1, camera.aspect * 1.9); // narrow screens: pull back to keep margins
    camera.updateProjectionMatrix();
    const vh = 2 * (camera.position.z - BG_Z) * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
    bg.scale.set(vh * camera.aspect, vh, 1);
    bgMat.uniforms.planeAspect.value = camera.aspect;
    if (reduce) frame();
  }
  new ResizeObserver(resize).observe(hero);
  resize();

  if (!reduce) {
    if (!isCompact) {
      // Scrolling turns the sheet to its verso; the title leaves inside the same pin
      // (a second trigger on the pinned hero would only start after the pin).
      gsap.registerPlugin(ScrollTrigger);
      const title = hero.querySelector<HTMLElement>('.title');
      ScrollTrigger.create({
        trigger: hero,
        start: 'top top',
        end: '+=90%',
        pin: true,
        scrub: 0.8,
        onUpdate: (s) => {
          flip = s.progress;
          const k = Math.min(1, s.progress * 1.7);
          if (title) {
            title.style.opacity = String(1 - k);
            title.style.transform = `translateY(${-40 * k}px)`;
          }
        },
      });
      ScrollTrigger.refresh(); // the pin adds height; triggers made earlier must re-measure
    }

    let visible = true;
    new IntersectionObserver(([e]) => (visible = e.isIntersecting)).observe(hero);
    renderer.setAnimationLoop(() => (visible ? frame() : clock.getDelta()));
  }
  frame();
  requestAnimationFrame(() => hero.classList.add('ready'));
}
