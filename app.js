(() => {
  const $ = id => document.getElementById(id);
  const wa = t => `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(t)}`;
  document.querySelectorAll('[data-wa]').forEach(a => { a.href = wa(CONFIG.mensaje); a.target = '_blank'; a.rel = 'noopener'; });
  $('mail').textContent = CONFIG.email; $('mail').href = 'mailto:' + CONFIG.email;
  $('anio').textContent = new Date().getFullYear();
  addEventListener('scroll', () => document.querySelector('.nav').classList.toggle('solida', scrollY > $('trabajos').offsetTop - 70), { passive: true });

  // ── Trabajos ──
  const tarjeta = ([img, nombre, rubro, cat, , url]) => {
    const a = document.createElement('a');
    a.className = 'obra'; a.href = url; a.target = '_blank'; a.rel = 'noopener'; a.dataset.cat = cat;
    const f = document.createElement('span'); f.className = 'foto';
    if (img) { const i = new Image(720, 720); i.loading = 'lazy'; i.decoding = 'async'; i.alt = ''; i.src = `img/p/${img}.webp`; f.append(i); }
    else { const b = document.createElement('b'); b.textContent = nombre; b.ariaHidden = 'true'; f.append(b); }
    const s = document.createElement('strong'); s.textContent = nombre;
    const m = document.createElement('small'); m.textContent = rubro;
    a.append(f, s, m); return a;
  };
  const demos = PROYECTOS.filter(p => p[4] === 'demo');
  $('clientes').append(...PROYECTOS.filter(p => p[4] !== 'demo').map(tarjeta));
  const tuya = tarjeta(['', 'Acá va el tuyo', 'Escribinos', '', '', wa(CONFIG.mensaje)]); tuya.classList.add('tuya'); $('clientes').append(tuya);
  $('demos').append(...demos.map(tarjeta));

  let cat = '', todas = false; const TOPE = 16;
  const pintar = () => {
    let n = 0, total = 0;
    for (const a of $('demos').children) {
      const va = !a.dataset.off && (!cat || a.dataset.cat === cat);
      if (va) total++;
      a.hidden = !va || (!todas && !cat && ++n > TOPE);
    }
    $('verMas').hidden = todas || !!cat || total <= TOPE;
    $('verMas').textContent = `Ver las ${total} demos`;
  };
  $('verMas').onclick = () => { todas = true; pintar(); };
  for (const [k, v] of [['', 'Todos'], ...Object.entries(CATEGORIAS)]) {
    const b = document.createElement('button'); b.type = 'button'; b.textContent = v; b.ariaPressed = String(k === cat);
    b.onclick = () => { cat = k; for (const x of $('filtros').children) x.ariaPressed = String(x === b); pintar(); };
    $('filtros').append(b);
  }
  pintar();
  // Si un sitio de GitHub Pages todavía no está publicado (404), no se muestra.
  const io = new IntersectionObserver(es => {
    if (!es.some(e => e.isIntersecting)) return; io.disconnect();
    document.querySelectorAll('.obra').forEach(a => {
      if (a.href.startsWith(GH)) fetch(a.href, { method: 'HEAD' }).then(r => { if (r.status === 404) { a.dataset.off = 1; a.hidden = true; pintar(); } }).catch(() => {});
    });
  }, { rootMargin: '1200px' });
  io.observe($('trabajos'));

  // ── Panel de prueba ──
  const P = [['antojos', 'Caja de tartitas', 12500], ['m-case', 'Funda silicona', 9900], ['jardin-sur', 'Parrilla con tapa', 185000], ['doha', 'Remera básica', 18000]];
  const peso = n => '$ ' + Number(n || 0).toLocaleString('es-AR');
  const ver = () => { $('vNombre').textContent = $('pNombre').value || 'Tu producto'; $('vPrecio').textContent = peso($('pPrecio').value.replace(/\D/g, '')); };
  const elegir = i => {
    const [img, n, p] = P[i]; $('vFoto').src = `img/p/${img}.webp`; $('pNombre').value = n; $('pPrecio').value = p.toLocaleString('es-AR');
    [...$('fotos').children].forEach((b, j) => b.ariaPressed = String(i === j)); ver();
  };
  P.forEach(([img, n], i) => {
    const b = document.createElement('button'); b.type = 'button'; b.ariaLabel = n; b.onclick = () => elegir(i);
    const im = new Image(); im.src = `img/p/${img}.webp`; im.alt = ''; im.loading = 'lazy'; b.append(im); $('fotos').append(b);
  });
  elegir(0);
  $('pNombre').oninput = ver;
  $('pPrecio').oninput = e => { const d = e.target.value.replace(/\D/g, '').slice(0, 8); e.target.value = d ? Number(d).toLocaleString('es-AR') : ''; ver(); };
})();
