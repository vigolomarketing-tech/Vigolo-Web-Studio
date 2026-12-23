// Local 3D de Vigolo: noche afuera, luz adentro. La persiana sube con el scroll y se recorre la galería.
// Compilar: npx esbuild src/scene.src.js --bundle --minify --format=iife --outfile=scene.js
import * as T from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { SVGLoader } from 'three/examples/jsm/loaders/SVGLoader.js';
import { VIGOLO, NEG, WEB, PA, PB } from './formas.js';
(() => {
  const cv = document.getElementById('gl'), sec = document.getElementById('inicio'), pin = cv.parentElement, root = document.body;
  const quieta = matchMedia('(prefers-reduced-motion:reduce)').matches;
  let R; if (!quieta) try { R = new T.WebGLRenderer({ canvas: cv, antialias: true, powerPreference: 'high-performance' }); } catch (e) {}
  if (!R) { cv.remove(); root.classList.add('quieta'); return; }
  R.toneMapping = T.ACESFilmicToneMapping; R.toneMappingExposure = 1.05; R.shadowMap.enabled = true; R.shadowMap.type = T.PCFSoftShadowMap; R.shadowMap.autoUpdate = false;
  const S = new T.Scene(), C = new T.PerspectiveCamera(40, 1, .1, 120), noche = new T.Color('#0b1020');
  S.background = noche;
  const pm = new T.PMREMGenerator(R); S.environment = pm.fromScene(new RoomEnvironment(), .04).texture; S.environmentIntensity = .22;

  const mat = (color, roughness = .8, metalness = 0, x = {}) => new T.MeshStandardMaterial({ color, roughness, metalness, ...x });
  const plano = (color, x = {}) => new T.MeshBasicMaterial({ color, toneMapped: false, ...x });
  const put = (g, m, x, y, z, p = S, s = 1) => { const o = new T.Mesh(g, m); o.position.set(x, y, z); if (s) { o.castShadow = s === 1; o.receiveShadow = true; } p.add(o); return o; };
  const caja = (w, h, d, r, m, x, y, z, p, s) => put(new RoundedBoxGeometry(w, h, d, 4, r), m, x, y, z, p, s);
  // Degradados suaves: es lo que da la luz de estudio sin costo
  const grad = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); f(x, w, h); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; return t; };
  const lineal = (a, vertical = 1) => grad(vertical ? 4 : 256, vertical ? 256 : 4, (x, w, h) => { const g = x.createLinearGradient(0, 0, vertical ? 0 : w, vertical ? h : 0); a.forEach(([s, c]) => g.addColorStop(s, c)); x.fillStyle = g; x.fillRect(0, 0, w, h); });
  const halo = grad(256, 256, (x, w) => { const g = x.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(.35, 'rgba(255,255,255,.42)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, w, w); });
  const mancha = (c, op, w, h, x, y, z, rx = 0, p = S, add = false) => { const o = put(new T.PlaneGeometry(w, h), plano(c, { map: halo, transparent: true, opacity: op, depthWrite: false, blending: add ? T.AdditiveBlending : T.NormalBlending }), x, y, z, p, 0); o.rotation.x = rx; return o; };
  const L3 = new SVGLoader();
  const formas = d => L3.parse(`<svg xmlns="http://www.w3.org/2000/svg"><path d="${d}"/></svg>`).paths.flatMap(p => SVGLoader.createShapes(p));
  const relieve = (d, m, esc, prof, bisel, x, y, z, p) => { const g = new T.ExtrudeGeometry(formas(d), { depth: prof / esc, bevelEnabled: true, bevelSize: bisel / esc, bevelThickness: bisel / esc, bevelSegments: 4, curveSegments: 14 }); g.scale(esc, -esc, esc); const ix = g.index; if (ix) { for (let i = 0; i < ix.count; i += 3) { const a = ix.getX(i); ix.setX(i, ix.getX(i + 1)); ix.setX(i + 1, a); } } else { const a = g.attributes.position.array, u = g.attributes.uv.array; for (let i = 0; i < a.length; i += 9) for (let k = 0; k < 3; k++) { const t = a[i + k]; a[i + k] = a[i + 3 + k]; a[i + 3 + k] = t; } g.computeVertexNormals(); } return put(g, m, x, y, z, p); };

  // ── Afuera ──
  const pared = mat('#28345a', .92), oscuro = mat('#0f1526', .45, .5);
  const r = .34, A = 2.62, B = 3.86, vano = new T.Shape(); // pared con el hueco de la puerta
  vano.moveTo(-40, 0); vano.lineTo(-A, 0); vano.lineTo(-A, B - r); vano.quadraticCurveTo(-A, B, -A + r, B); vano.lineTo(A - r, B); vano.quadraticCurveTo(A, B, A, B - r); vano.lineTo(A, 0); vano.lineTo(40, 0); vano.lineTo(40, 18); vano.lineTo(-40, 18); vano.closePath();
  const fach = new T.ExtrudeGeometry(vano, { depth: .5, bevelEnabled: false, curveSegments: 10 }); put(fach, pared, 0, 0, -.5);
  const vereda = put(new T.PlaneGeometry(90, 34), mat('#1c2645', .82), 0, 0, 16.5); vereda.rotation.x = -Math.PI / 2; vereda.castShadow = false;
  mancha('#6f8dff', .26, 17, 11, 0, 4.7, .02);                         // luz sobre la pared
  const derrame = mancha('#ffe9cc', 0, 10, 8, 0, .012, 1.6, -Math.PI / 2, S, true); // luz que sale del local
  // Toldo curvo con ondas
  const toldo = new T.Group(); toldo.position.set(0, 4.2, .02); S.add(toldo);
  const N = 9, an = 6.5 / N, tela = [mat('#2f63ff', .7, 0, { side: T.DoubleSide }), mat('#f6f7fb', .75, 0, { side: T.DoubleSide })];
  for (let i = 0; i < N; i++) {
    const x0 = -3.25 + i * an, seg = 14, v = [], id = [];
    for (let k = 0; k <= seg; k++) { const a = k / seg * Math.PI / 2, y = 1.02 * Math.cos(a) - .12, z = 1.62 * Math.sin(a); v.push(x0, y, z, x0 + an, y, z); if (k < seg) { const q = k * 2; id.push(q, q + 2, q + 1, q + 1, q + 2, q + 3); } }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(v, 3)); g.setIndex(id); g.computeVertexNormals(); put(g, tela[i % 2], 0, 0, 0, toldo);
    const o = new T.Shape(); o.moveTo(x0, 0); o.lineTo(x0, -.2); o.absarc(x0 + an / 2, -.2, an / 2, Math.PI, 0, false); o.lineTo(x0 + an, 0); o.closePath(); put(new T.ShapeGeometry(o, 16), tela[i % 2], 0, -.12, 1.62, toldo);
  }
  // Cartel de letras corpóreas con luz detrás
  const letras = mat('#ffffff', .4, 0, { emissive: '#ffffff', emissiveIntensity: .1 }); relieve(NEG, letras, .0086, .1, .008, -2.79, 5.78, .1, S);
  const luzCartel = mancha('#8fa8ff', .3, 9, 2.7, 0, 6.08, .05, 0, S, true);
  // Plantas
  const hoja = mat('#2f7a56', .85), maceta = mat('#e9ecf5', .6);
  for (const s of [-1, 1]) { put(new T.CylinderGeometry(.36, .28, .62, 36), maceta, s * 3.75, .31, .95); for (const [y, q] of [[1.02, .5], [1.62, .37], [2.06, .24]]) put(new T.SphereGeometry(q, 36, 24), hoja, s * 3.75, y, .95); mancha('#000000', .5, 1.7, 1.3, s * 3.75, .014, .98, -Math.PI / 2); }
  // Persiana
  const NS = 27, aH = .145, lama = new T.InstancedMesh(new RoundedBoxGeometry(5.3, aH * .93, .1, 3, .035), mat('#c3cce0', .34, .72, { envMapIntensity: 2.4 }), NS), D = new T.Object3D(); lama.castShadow = lama.receiveShadow = true; S.add(lama);
  const persiana = a => { for (let i = 0; i < NS; i++) { const y = .08 + i * aH + a * 3.75; D.position.set(0, Math.min(y, 4.1), y > 4 ? -.6 : -.2); D.scale.setScalar(y > 4 ? .001 : 1); D.updateMatrix(); lama.setMatrixAt(i, D.matrix); } lama.instanceMatrix.needsUpdate = true; lama.computeBoundingSphere(); };

  // ── Adentro: galería blanca ──
  const ids = VIDRIERA, paso = 4.3, W = 3.9, H = 4.7, LG = ids.length * paso + 12, G = new T.Group(); S.add(G);
  const muro = plano('#ffffff', { map: lineal([[0, '#f4f6fb'], [.6, '#fbfcfe'], [1, '#dde3f0']]) });
  for (const s of [-1, 1]) { const m = put(new T.PlaneGeometry(LG, H), muro, s * W, H / 2, -LG / 2 - .5, G, 0); m.rotation.y = -s * Math.PI / 2; }
  const techo = put(new T.PlaneGeometry(W * 2, LG), plano('#ffffff', { map: lineal([[0, '#e9edf6'], [.5, '#ffffff'], [1, '#e9edf6']], 0) }), 0, H, -LG / 2 - .5, G, 0); techo.rotation.x = Math.PI / 2;
  const piso = put(new T.PlaneGeometry(W * 2, LG), plano('#ffffff', { map: lineal([[0, '#cfd7e8'], [.5, '#eef1f8'], [1, '#cfd7e8']], 0), transparent: true, opacity: .86 }), 0, .005, -LG / 2 - .5, G, 0); piso.rotation.x = -Math.PI / 2;
  const espejo = new T.Group(); espejo.scale.y = -1; G.add(espejo);
  const pantallas = new T.Group(), pantallasE = new T.Group(); G.add(pantallas); espejo.add(pantallasE);
  const tl = new T.TextureLoader(), cache = {};
  const tex = u => cache[u] ||= (() => { const t = tl.load(u, () => pedir()); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; t.generateMipmaps = true; return t; })();
  const redondo = (w, h, q) => { const s = new T.Shape(), x = -w / 2, y = -h / 2; s.moveTo(x + q, y); s.lineTo(x + w - q, y); s.quadraticCurveTo(x + w, y, x + w, y + q); s.lineTo(x + w, y + h - q); s.quadraticCurveTo(x + w, y + h, x + w - q, y + h); s.lineTo(x + q, y + h); s.quadraticCurveTo(x, y + h, x, y + h - q); s.lineTo(x, y + q); s.quadraticCurveTo(x, y, x + q, y); const g = new T.ShapeGeometry(s, 10), p = g.attributes.position, uv = g.attributes.uv; for (let i = 0; i < p.count; i++) uv.setXY(i, (p.getX(i) - x) / w, (p.getY(i) - y) / h); return g; };
  let modo = '';
  const colgar = v => {
    const m = v ? 'm' : 'w'; if (m === modo) return; modo = m; pantallas.clear(); pantallasE.clear();
    const w = v ? 1.34 : 3.3, h = v ? 2.9 : 2.06, y = v ? 1.95 : 2.05, gm = redondo(w, h, v ? .16 : .1), gb = new RoundedBoxGeometry(w + .1, h + .1, .09, 4, v ? .045 : .045), marco = mat('#0d1220', .35, .3);
    const gbz = new T.ExtrudeGeometry(new T.Shape(redondoPts(w + .1, h + .1, v ? .2 : .14)), { depth: .06, bevelEnabled: true, bevelSize: .012, bevelThickness: .012, bevelSegments: 3 });
    ids.forEach((id, i) => {
      const s = i % 2 ? 1 : -1, ma = plano('#ffffff', { map: tex(FOTO(m, id)), side: T.DoubleSide });
      for (const g of [pantallas, pantallasE]) { const q = new T.Group(); q.position.set(s * (v ? 1.28 : 1.98), y, -4.6 - i * paso); q.rotation.y = -s * (v ? .42 : .62); g.add(q); put(gbz, marco, 0, 0, -.085, q, 0); put(gm, ma, 0, 0, .002, q, 0); if (g === pantallas) mancha('#5b6b94', .34, w * 1.35, h * 1.3, 0, -.12, -.3, 0, q); }
      mancha('#3d4a70', .3, w * 1.25, 1.1, s * (v ? 1.28 : 1.98), .02, -4.6 - i * paso, -Math.PI / 2, pantallas);
    });
  };
  function redondoPts(w, h, q) { const p = [], n = 8; for (const [cx, cy, a0] of [[w / 2 - q, h / 2 - q, 0], [-w / 2 + q, h / 2 - q, 1], [-w / 2 + q, -h / 2 + q, 2], [w / 2 - q, -h / 2 + q, 3]]) for (let k = 0; k <= n; k++) { const a = (a0 + k / n) * Math.PI / 2; p.push(new T.Vector2(cx + q * Math.cos(a), cy + q * Math.sin(a))); } return p; }
  // Fondo: el logo en relieve
  const zF = -LG - .4; put(new T.PlaneGeometry(W * 2, H), plano('#ffffff', { map: grad(512, 320, (x, w, h) => { const g = x.createRadialGradient(w / 2, h * .46, 10, w / 2, h * .5, w * .62); g.addColorStop(0, '#ffffff'); g.addColorStop(1, '#e3e9f5'); x.fillStyle = g; x.fillRect(0, 0, w, h); }) }), 0, H / 2, zF, G, 0);
  const logo = new T.Group(); logo.position.set(0, 2.42, zF + .16); G.add(logo);
  const tinta = [plano('#0c1222'), mat('#27314f', .4)], azul = [plano('#2458ff'), mat('#1b43c9', .4)];
  const k = .0102, x0 = -211 * k; relieve(PA, tinta, k, .1, .012, x0, .46, 0, logo); relieve(PB, azul, k, .17, .012, x0, .46, 0, logo); relieve(VIGOLO, tinta, k * 1.08, .1, .01, x0 + 138 * k, .46 - 77 * k, 0, logo);
  relieve(WEB, plano('#4c566e'), k * .3, .02, .001, x0 + 141 * k, .46 - 136 * k, 0, logo);
  mancha('#4a5b8c', .3, 5.4, 1.7, 0, -.2, -.1, 0, logo);

  // Luces
  S.add(new T.HemisphereLight('#7f97e8', '#10162a', .75));
  const foco = new T.SpotLight('#dfe7ff', 330, 40, .6, .9); foco.position.set(-6, 11, 12); foco.target.position.set(0, 2.4, 0); foco.castShadow = true; foco.shadow.mapSize.set(2048, 2048); foco.shadow.bias = -.0004; foco.shadow.normalBias = .03; foco.shadow.radius = 5; S.add(foco, foco.target);
  const calida = new T.PointLight('#ffe9c9', 0, 13, 1.5); calida.position.set(0, 2, 1.3); S.add(calida);
  const frente = new T.DirectionalLight('#ffffff', .9); frente.position.set(-3, 6, 10); frente.target = logo; S.add(frente); frente.visible = false;

  // ── Recorrido ──
  const intro = document.getElementById('intro'), frase = document.getElementById('cartel');
  const FR = [[.34, .52, 'Una página hecha para tu negocio.'], [.58, .77, 'Con precios y fotos que cambiás vos.']];
  const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), sm = x => (x = cl(x), x * x * (3 - 2 * x));
  let p = 0, meta = 0, raf = 0, visible = true, ancho = 0, alto = 0, t0 = 0, abAnt = -1, v = false;
  const medir = () => { const w = pin.clientWidth, h = pin.clientHeight; if (w === ancho && Math.abs(h - alto) < 2) return; ancho = w; alto = h; v = w / h < .9; R.setPixelRatio(Math.min(devicePixelRatio, v ? 2 : 1.75)); R.setSize(w, h, false); C.aspect = w / h; C.fov = v ? 56 : 38; C.updateProjectionMatrix(); colgar(v); };
  const dibujar = () => {
    const ab = sm(p / .26), viaje = cl((p - .1) / .9), z0 = v ? 15.6 : 14.6, zFin = zF + (v ? 10.4 : 6.4);
    const z = z0 - sm(p / .3) * 5 - (z0 - 5 - zFin) * (sm(viaje) * .4 + viaje * .6), den = sm((4 - z) / 6), fin = sm((zF + 15 - z) / 7);
    if (ab !== abAnt) { persiana(.07 + ab * .95); abAnt = ab; R.shadowMap.needsUpdate = true; }
    derrame.material.opacity = .05 + ab * .42; calida.intensity = 3 + ab * 26; luzCartel.material.opacity = .22 + ab * .5; letras.emissiveIntensity = .1 + ab * .75;
    S.environmentIntensity = .22 + den * .5; frente.visible = den > .5;
    const lado = v ? 0 : (1 - sm(p / .24)), y = (v ? 2.5 : 2.3) * (1 - den) + 2 * den;
    const vai = Math.sin(((-z - 1.2) / paso) * Math.PI) * den * (1 - fin) * (v ? .75 : .42);
    C.position.set(-vai * .5, y, z);
    C.lookAt(-lado * 2.25 + vai * 2.4, (v ? 2.15 : 2.95) * (1 - den) + den * (v ? 1.75 : 1.95) * (1 - fin) + fin * (v ? 2.1 : 2.3), z - 9);
    if (v && den < 1) C.position.y += (1 - den) * .1;
    const o = 1 - cl(p / .09); intro.style.opacity = o; intro.style.transform = `translateY(${(1 - o) * -24}px)`; intro.style.visibility = o < .02 ? 'hidden' : '';
    const f = FR.find(f => p > f[0] && p < f[1]); if (f) { if (frase.textContent !== f[2]) frase.textContent = f[2]; frase.style.opacity = cl(Math.min(p - f[0], f[1] - p) / .03); } else frase.style.opacity = 0;
    root.classList.toggle('dia', den > .4);
    R.render(S, C);
  };
  const cuadro = t => { raf = 0; const dt = Math.min(50, t - (t0 || t - 16)); t0 = t; p += (meta - p) * (1 - Math.exp(-dt / 130)); if (Math.abs(meta - p) < .0003) p = meta; dibujar(); if (p !== meta && visible) pedir(); else t0 = 0; };
  function pedir() { if (!raf && visible && !window.__fijo) raf = requestAnimationFrame(cuadro); }
  const leer = () => { meta = cl(-sec.getBoundingClientRect().top / (sec.offsetHeight - alto)); pedir(); };
  new IntersectionObserver(e => { visible = e[0].isIntersecting; if (visible) pedir(); }).observe(pin);
  addEventListener('scroll', leer, { passive: true }); addEventListener('resize', () => { medir(); leer(); });
  window.__ir = x => { window.__fijo = 1; p = meta = x; medir(); dibujar(); };
  window.__esc = { S, C, R, persiana, foco, derrame, calida, letras, luzCartel };
  medir(); leer(); pedir();
})();
