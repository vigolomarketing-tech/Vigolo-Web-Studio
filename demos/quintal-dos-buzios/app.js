(() => {
  const $ = i => document.getElementById(i), sel = new Set(); let L = 'pt';
  try { L = localStorage.getItem('quintal-l') || (navigator.language.startsWith('es') ? 'es' : navigator.language.startsWith('pt') ? 'pt' : 'en'); } catch (e) {}
  if (!TXT[L]) L = 'pt';
  const wa = () => { const t = TXT[L], q = PRATOS.filter(p => sel.has(p.id)); const m = t.msg + (q.length ? `\n${t.quero}\n` + q.map(p => '• ' + p[L][0]).join('\n') : ''); document.querySelectorAll('[data-wa]').forEach(a => { a.href = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(m)}`; a.target = '_blank'; a.rel = 'noopener'; }); $('barra').hidden = !q.length; document.querySelector('.wa').hidden = !!q.length; $('n').textContent = `${q.length} ${L === 'en' ? (q.length > 1 ? 'dishes' : 'dish') : L === 'es' ? (q.length > 1 ? 'platos' : 'plato') : (q.length > 1 ? 'pratos' : 'prato')}`; };
  const lista = () => $('lista').replaceChildren(...PRATOS.filter(p => !p.off).map(p => {
    const b = document.createElement('button'); b.type = 'button'; b.className = 'prato' + (p.foto ? ' comfoto' : ''); b.ariaPressed = String(sel.has(p.id));
    if (p.foto) { const i = new Image(); i.src = p.foto; i.alt = ''; b.append(i); }
    const d = document.createElement('span'), s = document.createElement('strong'), m = document.createElement('small'); s.textContent = p[L][0]; m.textContent = p[L][1]; d.append(s, m);
    const v = document.createElement('b'); v.textContent = p.preco ? 'R$ ' + p.preco : ''; const i = document.createElement('i'); i.ariaHidden = 'true'; b.append(d, v, i);
    b.onclick = () => { sel.has(p.id) ? sel.delete(p.id) : sel.add(p.id); b.ariaPressed = String(sel.has(p.id)); wa(); }; return b;
  }));
  const aberto = () => { const a = new Date(new Date().toLocaleString('en-US', { timeZone: 'America/Sao_Paulo' })), h = a.getHours() + a.getMinutes() / 60; return CONFIG.dias.includes(a.getDay()) && h >= CONFIG.abre && h < CONFIG.fecha; };
  const idioma = l => { L = l; try { localStorage.setItem('quintal-l', l); } catch (e) {} document.documentElement.lang = { pt: 'pt-BR', es: 'es', en: 'en' }[l]; document.querySelectorAll('[data-t]').forEach(e => e.textContent = TXT[l][e.dataset.t]); document.querySelectorAll('[data-l]').forEach(b => b.ariaPressed = String(b.dataset.l === l)); $('estado').textContent = aberto() ? TXT[l].aberto : TXT[l].fechado; window.FRASES = TXT[l].f; lista(); wa(); window.__redibujar && window.__redibujar(); };
  document.querySelectorAll('[data-l]').forEach(b => b.onclick = () => idioma(b.dataset.l));
  addEventListener('scroll', () => document.body.classList.toggle('fora', scrollY > $('menu').offsetTop - 80), { passive: true });
  $('mapa').href = CONFIG.mapa; $('ig').href = CONFIG.instagram; $('end').textContent = CONFIG.endereco; idioma(L);
})();
