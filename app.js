(() => {
  const $ = id => document.getElementById(id);
  document.querySelectorAll('[data-wa]').forEach(a => { a.href = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(CONFIG.mensaje)}`; a.target = '_blank'; a.rel = 'noopener'; });
  $('mail').textContent = CONFIG.email; $('mail').href = 'mailto:' + CONFIG.email;

  // El menú se esconde sobre el cierre, que ya tiene su botón
  new IntersectionObserver(e => document.querySelector('.nav').classList.toggle('fuera', e[0].isIntersecting), { rootMargin: '0px 0px -85% 0px' }).observe(document.querySelector('.cierre'));

  const tarjeta = ([img, nombre, rubro, cat, tipo, url]) => {
    const a = document.createElement('a'); a.className = 'obra'; a.href = url; a.target = '_blank'; a.rel = 'noopener'; a.dataset.cat = cat; a.dataset.tipo = tipo;
    const f = document.createElement('span'); f.className = 'foto';
    if (img) { const i = new Image(1200, 750); i.loading = 'lazy'; i.decoding = 'async'; i.alt = ''; i.src = FOTO('w', img); f.append(i); }
    else { const b = document.createElement('b'); b.textContent = nombre; b.ariaHidden = 'true'; f.append(b); }
    const s = document.createElement('strong'); s.textContent = nombre;
    const m = document.createElement('small'); m.textContent = tipo === 'demo' ? `${rubro} · Demo` : rubro;
    a.append(f, s, m); return a;
  };
  if ($('destacadas')) $('destacadas').append(...DESTACADAS.map(id => tarjeta(PROYECTOS.find(p => p[0] === id))));
  if ($('todos')) {
    $('todos').append(...PROYECTOS.map(tarjeta));
    let cat = '', tope = 12;
    const pintar = k => { let n = 0; for (const a of $('todos').children) a.hidden = !!a.dataset.off || !!(k && a.dataset.cat !== k) || ++n > tope; $('mas').hidden = n <= tope; };
    $('mas').onclick = () => { tope += 12; pintar(cat); };
    pintar('');
    for (const [k, v] of [['', 'Todos'], ...Object.entries(CATEGORIAS)]) {
      const b = document.createElement('button'); b.type = 'button'; b.textContent = v; b.ariaPressed = String(!k);
      b.onclick = () => { cat = k; tope = 12; for (const x of $('filtros').children) x.ariaPressed = String(x === b); pintar(k); };
      $('filtros').append(b);
    }
    // Si un sitio de GitHub Pages todavía no está publicado (404), no se muestra.
    for (const a of $('todos').children) if (a.href.startsWith(GH)) fetch(a.href, { method: 'HEAD' }).then(r => { if (r.status === 404) { a.dataset.off = 1; pintar(cat); } }).catch(() => {});
  }
})();
