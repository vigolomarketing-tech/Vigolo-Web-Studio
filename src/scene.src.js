// Local 3D: persiana cerrada → se levanta con el scroll → recorrido por adentro.
// Compilar: npx esbuild src/scene.src.js --bundle --minify --format=iife --outfile=scene.js
import { WebGLRenderer, Scene, PerspectiveCamera, Color, Fog, Group, Mesh, BoxGeometry, PlaneGeometry, MeshBasicMaterial, MeshStandardMaterial, InstancedMesh, Object3D, TextureLoader, CanvasTexture, SRGBColorSpace, HemisphereLight, PointLight, SpotLight, DoubleSide, ACESFilmicToneMapping } from 'three';
(() => {
  const root = document.documentElement, cv = document.getElementById('gl');
  const quieta = matchMedia('(prefers-reduced-motion:reduce)').matches && !window.__foto;
  let R; if (!quieta) try { R = new WebGLRenderer({ canvas: cv, antialias: true, powerPreference: 'high-performance' }); } catch (e) {}
  if (!R) { cv.remove(); document.body.classList.add('quieta'); return; }
  R.outputColorSpace = SRGBColorSpace; R.toneMapping = ACESFilmicToneMapping; R.toneMappingExposure = 1.15;
  const S = new Scene(); S.background = new Color('#0b0e15'); S.fog = new Fog('#0b0e15', 14, 46);
  const C = new PerspectiveCamera(50, 1, .1, 90);
  const std = (c, r = .8, m = 0) => new MeshStandardMaterial({ color: c, roughness: r, metalness: m });
  const box = (w, h, d, m, x, y, z, p = S) => { const o = new Mesh(new BoxGeometry(w, h, d), m); o.position.set(x, y, z); p.add(o); return o; };
  const luzM = c => new MeshBasicMaterial({ color: c, toneMapped: false });

  // Texto en canvas (cartel y pared del fondo)
  const letrero = (txt, w, h, fg, bg, px) => {
    const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); const t = new CanvasTexture(c); t.colorSpace = SRGBColorSpace; t.anisotropy = 8;
    const go = () => { x.fillStyle = bg; x.fillRect(0, 0, w, h); x.fillStyle = fg; x.textAlign = 'center'; x.textBaseline = 'middle'; try { x.fontStretch = 'expanded'; } catch (e) {} x.font = `750 ${px}px Archivo, sans-serif`; txt.forEach((l, i) => x.fillText(l, w / 2, h / 2 + (i - (txt.length - 1) / 2) * px * 1.12 + px * .05)); t.needsUpdate = true; };
    go(); document.fonts && document.fonts.load(`750 ${px}px Archivo`).then(go); return t;
  };

  // ── Calle y fachada ──
  const pared = std('#39414f', .95), marco = std('#141820', .5, .4), piso = std('#1b202a', .55, .1);
  box(40, .1, 14, piso, 0, -.05, 7);
  box(40, .16, .5, std('#4a5261', .9), 0, .03, 6.2);
  for (let i = -5; i <= 5; i++) box(.03, .02, 6, std('#0d1016'), i * 2.4, .005, 3.1);
  box(14, 7, .5, pared, -9.6, 3.5, -.25); box(14, 7, .5, pared, 9.6, 3.5, -.25); box(5.2, 3.1, .5, pared, 0, 5.45, -.25);
  box(.22, 3.9, .7, marco, -2.6, 1.95, 0); box(.22, 3.9, .7, marco, 2.6, 1.95, 0);
  box(5.7, .5, .8, marco, 0, 3.95, .05);
  // vecinos oscuros
  for (const s of [-1, 1]) { box(4.6, 3, .1, std('#20262f', .7, .3), s * 8.6, 1.5, .05); for (let i = 0; i < 12; i++) box(4.6, .03, .06, std('#12161d'), s * 8.6, .2 + i * .24, .12); }
  // Toldo a rayas, recto
  const T = new Group(); T.position.set(0, 4.25, .3); T.rotation.x = .42; S.add(T);
  for (let i = 0; i < 12; i++) { const m = std(i % 2 ? '#eef1f6' : '#1f5cf5', .75); box(.5, .05, 1.7, m, -2.75 + i * .5, 0, .8, T); box(.5, .34, .04, m, -2.75 + i * .5, -.16, 1.65, T); }
  // Cartel
  const cartelM = new MeshBasicMaterial({ map: letrero(['TU NEGOCIO'], 1536, 288, '#ffffff', '#0e1a3a', 190), toneMapped: false });
  box(5.6, 1.12, .16, marco, 0, 5.35, .1); const cartel = new Mesh(new PlaneGeometry(5.44, 1.02), cartelM); cartel.position.set(0, 5.35, .19); S.add(cartel);
  // Persiana
  const N = 30, aH = .125, slats = new InstancedMesh(new BoxGeometry(4.98, aH * .9, .07), std('#8b95a6', .42, .75), N), D = new Object3D(); S.add(slats);
  const persiana = a => { for (let i = 0; i < N; i++) { const y = .07 + i * aH + a * 3.62; D.position.set(0, Math.min(y, 3.78), y > 3.72 ? -.2 : .12 + (i % 2) * .012); D.scale.setScalar(y > 3.72 ? .001 : 1); D.updateMatrix(); slats.setMatrixAt(i, D.matrix); } slats.instanceMatrix.needsUpdate = true; };

  // ── Interior ──
  const L = 53, W = 3.2, H = 4.2, blanco = std('#c9d2e2', .9);
  box(.2, H, L, blanco, -W, H / 2, -L / 2 - .4); box(.2, H, L, blanco, W, H / 2, -L / 2 - .4); box(W * 2, .2, L, new MeshStandardMaterial({ color: '#dfe5ef', roughness: .95, emissive: '#5d6880', emissiveIntensity: .5 }), 0, H, -L / 2 - .4);
  const reflejo = new Group(); reflejo.scale.y = -1; S.add(reflejo);
  const suelo = new Mesh(new PlaneGeometry(W * 2, L), new MeshStandardMaterial({ color: '#2a3344', roughness: .35, metalness: .1, transparent: true, opacity: .72 })); suelo.rotation.x = -Math.PI / 2; suelo.position.set(0, .012, -L / 2 - .3); S.add(suelo);
  const tira = luzM('#ffffff');
  for (let i = 0; i < 13; i++) for (const g of [S, reflejo]) box(3.6, .05, .16, tira, 0, H - .13, -2 - i * 4, g);
  // Cuadros: cada uno es una web
  const tl = new TextureLoader(), n = VIDRIERA.length, paso = 2.85;
  VIDRIERA.forEach((id, i) => {
    const s = i % 2 ? 1 : -1, z = -3.4 - i * paso, t = tl.load(`img/p/${id}.webp`, pedir); t.colorSpace = SRGBColorSpace; t.anisotropy = 4;
    const m = new MeshBasicMaterial({ map: t, side: DoubleSide, toneMapped: false });
    for (const g of [S, reflejo]) { const q = new Group(); q.position.set(s * 1.98, 1.92, z); q.rotation.y = -s * .62; g.add(q); box(2.36, 2.36, .1, marco, 0, 0, -.07, q); const p = new Mesh(new PlaneGeometry(2.22, 2.22), m); q.add(p); }
  });
  // Pared del fondo
  const fin = new Mesh(new PlaneGeometry(W * 2, H), new MeshBasicMaterial({ map: letrero(['Vigolo', 'Web Studio'], 1536, 1008, '#0e1116', '#eef0f3', 150), toneMapped: false })); fin.position.set(0, H / 2, -L - .2); S.add(fin);

  const cielo = new HemisphereLight('#a9bbe6', '#1b2230', 1); S.add(cielo);
  const farol = new SpotLight('#c9d8ff', 260, 30, .75, .8); farol.position.set(-5, 9, 10); farol.target.position.set(0, 2, 0); S.add(farol, farol.target);
  const dentro = new PointLight('#fff1dc', 0, 16, 1.4); dentro.position.set(0, 2.2, 1.6); S.add(dentro);
  const guia = new PointLight('#ffffff', 22, 17, 1.2); S.add(guia);

  // ── Recorrido ──
  const intro = document.getElementById('intro'), frase = document.getElementById('cartel'), barra = document.getElementById('avance'), sec = document.getElementById('inicio'), pin = cv.parentElement;
  const FR = [[.17, .29, 'Se abre tu página.'], [.36, .52, 'Tus clientes entran a cualquier hora.'], [.6, .78, 'Ven lo que hacés y te escriben.']];
  const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), sm = x => (x = cl(x), x * x * (3 - 2 * x));
  let p = window.__p ?? 0, meta = p, raf = 0, visible = true, alto = 0, ancho = 0, t0 = 0;
  const medir = () => { const w = pin.clientWidth, h = pin.clientHeight; if (w === ancho && Math.abs(h - alto) < 2) return; ancho = w; alto = h; R.setPixelRatio(Math.min(devicePixelRatio, w < 700 ? 1.75 : 1.6)); R.setSize(w, h, false); C.aspect = w / h; C.fov = C.aspect < .8 ? 62 : 46; C.updateProjectionMatrix(); };
  const dibujar = () => {
    const v = C.aspect < .8, ab = sm(p / .24), an = sm((p - .16) / .84) * .35 + cl((p - .16) / .84) * .65;
    persiana(.09 + ab * .93); dentro.intensity = 10 + ab * 60;
    cartelM.color.setScalar(.42 + ab * .75);
    const z = (v ? 13.6 : 11.5) - sm(p / .24) * (v ? 5 : 4) - an * (v ? 52.5 : 54), entra = cl((3 - z) / 5);
    C.position.set((1 - entra) * (v ? 0 : 1.6) * (1 - ab * .6), 1.75 + (1 - ab) * (v ? .1 : .3), z);
    const vaiven = Math.sin((-z - 1.6) / paso * Math.PI + Math.PI) * (v ? .52 : .3) * sm(entra) * cl((z + L - 10) / 6);
    C.lookAt((v ? 0 : -2.7 * (1 - ab)) + vaiven * -4, (v ? 1.35 : 2) + (1 - ab) * (v ? .4 : -.15) + entra * (v ? .5 : -.12), z - 8);
    cielo.intensity = 1 + entra * 1.5; guia.position.set(0, 3.1, Math.min(z - 3, -2));
    const o = 1 - cl(p / .1); intro.style.opacity = o; intro.style.transform = `translateY(${(1 - o) * -30}px)`; intro.style.visibility = o < .02 ? 'hidden' : ''; pin.style.setProperty('--velo', Math.max(o, .55));
    const f = FR.find(f => p > f[0] && p < f[1]); if (f) { frase.textContent = f[2]; frase.style.opacity = cl(Math.min(p - f[0], f[1] - p) / .025); } else frase.style.opacity = 0;
    barra.style.transform = `scaleX(${p})`;
    R.render(S, C);
  };
  const cuadro = t => { raf = 0; const dt = Math.min(50, t - (t0 || t)); t0 = t; p += (meta - p) * (1 - Math.exp(-dt / 110)); if (Math.abs(meta - p) < .0004) p = meta; dibujar(); if (p !== meta && visible) pedir(); else t0 = 0; };
  function pedir() { if (!raf && visible) raf = requestAnimationFrame(cuadro); }
  const leer = () => { if (window.__p != null) return; meta = cl(-sec.getBoundingClientRect().top / (sec.offsetHeight - alto)); pedir(); };
  new IntersectionObserver(e => { visible = e[0].isIntersecting; if (visible) pedir(); }).observe(pin);
  addEventListener('scroll', leer, { passive: true }); addEventListener('resize', () => { medir(); leer(); pedir(); });
  window.__ir = x => { window.__p = p = meta = x; medir(); dibujar(); };
  medir(); leer(); pedir();
})();
