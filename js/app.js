/* R Gambetta Tornearia · interações do site */
(() => {
  const WA = '5545999170921';
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const waLink = (msg) => `https://wa.me/${WA}?text=${encodeURIComponent(msg)}`;

  /* ---------- links de WhatsApp com mensagem pronta ---------- */
  $$('[data-wa]').forEach(a => { a.href = waLink(a.dataset.wa); a.target = '_blank'; a.rel = 'noopener'; });
  $('#yr').textContent = new Date().getFullYear();

  /* ---------- faixa superior: aberto/fechado (horário provisório) ---------- */
  // [INSERIR] horário real com o cliente. Provisório: seg a sex, 7h30 às 18h.
  const HOURS = { days: [1, 2, 3, 4, 5], open: 7.5, close: 18 };
  const now = new Date(), h = now.getHours() + now.getMinutes() / 60;
  const isOpen = HOURS.days.includes(now.getDay()) && h >= HOURS.open && h < HOURS.close;
  $('#openDot').classList.toggle('on', isOpen);
  $('#openTxt').textContent = isOpen ? 'Aberto agora · chame no WhatsApp' : 'Fechado agora · deixe sua mensagem no WhatsApp';
  const tk = $('#ticker'); tk.innerHTML += tk.innerHTML; // loop contínuo

  /* ---------- cabeçalho, menu, link ativo ---------- */
  const hdr = $('#hdr');
  const burger = $('#burger'), nav = $('#nav');
  burger.addEventListener('click', () => {
    const o = nav.classList.toggle('open'); burger.setAttribute('aria-expanded', o);
  });
  $$('#nav a').forEach(a => a.addEventListener('click', () => { nav.classList.remove('open'); burger.setAttribute('aria-expanded', false); }));
  const secs = $$('#nav a').map(a => $(a.getAttribute('href')));
  const navIo = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) $$('#nav a').forEach(a => a.classList.toggle('act', a.getAttribute('href') === '#' + e.target.id));
  }), { rootMargin: '-45% 0px -50% 0px' });
  secs.forEach(s => s && navIo.observe(s));

  /* ---------- revelação ao rolar ---------- */
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), { threshold: .12, rootMargin: '0px 0px -40px 0px' });
  $$('.rv').forEach((el, i) => { el.style.transitionDelay = (i % 4) * 70 + 'ms'; io.observe(el); });

  /* ---------- tilt e brilho nos cards de serviço ---------- */
  if (!reduce && matchMedia('(hover:hover)').matches) $$('[data-tilt]').forEach(c => {
    c.addEventListener('pointermove', e => {
      const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      c.style.setProperty('--mx', x * 100 + '%'); c.style.setProperty('--my', y * 100 + '%');
      c.style.transform = `perspective(900px) rotateX(${(.5 - y) * 6}deg) rotateY(${(x - .5) * 8}deg) translateY(-4px)`;
    });
    c.addEventListener('pointerleave', () => c.style.transform = '');
  });

  /* ---------- desenho de engrenagem (SVG) ---------- */
  function gearD(Z, rp, m, cx = 0, cy = 0) {
    const ra = rp + m, rf = rp - 1.25 * m, t = (Math.PI * 2) / Z; let d = '';
    for (let i = 0; i < Z; i++) {
      const a = i * t, P = (r, ang) => `${(cx + r * Math.cos(ang)).toFixed(2)} ${(cy + r * Math.sin(ang)).toFixed(2)}`;
      d += (i ? 'L' : 'M') + P(rf, a - .5 * t) + 'L' + P(rf, a - .27 * t) + 'L' + P(rp, a - .2 * t) + 'L' + P(ra, a - .11 * t) + 'L' + P(ra, a + .11 * t) + 'L' + P(rp, a + .2 * t) + 'L' + P(rf, a + .27 * t);
    }
    return d + 'Z';
  }
  const NS = 'http://www.w3.org/2000/svg';
  const mk = (tag, at) => { const e = document.createElementNS(NS, tag); for (const k in at) e.setAttribute(k, at[k]); return e; };
  // ilustração de engrenagem usada nos cards
  const g = $('#gearPath');
  g.append(mk('path', { d: gearD(18, 38, 4.4, 50, 50), fill: 'url(#gSt)', stroke: '#2a2e36', 'stroke-width': 1.2 }));
  g.append(mk('circle', { cx: 50, cy: 50, r: 24, fill: 'none', stroke: 'url(#gBr)', 'stroke-width': 5 }));
  g.append(mk('circle', { cx: 50, cy: 50, r: 9, fill: '#16181c', stroke: '#2a2e36' }));
  g.append(mk('rect', { x: 47, y: 38, width: 6, height: 5, fill: '#16181c' }));
  const sp = $('.ill-sprocket');
  sp.append(mk('path', { d: gearD(10, 36, 7, 50, 50), fill: 'url(#gSt)', stroke: '#2a2e36', 'stroke-width': 1.2 }));
  sp.append(mk('circle', { cx: 50, cy: 50, r: 22, fill: 'none', stroke: 'url(#gBr)', 'stroke-width': 4 }));
  sp.append(mk('circle', { cx: 50, cy: 50, r: 10, fill: '#16181c' }));

  /* ---------- calculadora de engrenagem ---------- */
  let sys = 'm';
  const cVal = $('#cVal'), cZ = $('#cZ'), cAng = $('#cAng'), cOut = $('#cOut'), cSvg = $('#cSvg'), cWa = $('#cWa');
  const fmt = (n) => n.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  $$('.seg button').forEach(b => b.addEventListener('click', () => {
    sys = b.dataset.sys;
    $$('.seg button').forEach(x => { x.classList.toggle('on', x === b); x.setAttribute('aria-checked', x === b); });
    $('#lblVal').textContent = sys === 'm' ? 'Módulo' : 'Diametral Pitch (DP)';
    cVal.value = sys === 'm' ? 4 : 8; cVal.step = sys === 'm' ? .25 : 1; calc();
  }));
  function calc() {
    const v = Math.max(.25, parseFloat(String(cVal.value).replace(',', '.')) || 1);
    const Z = Math.min(200, Math.max(6, parseInt(cZ.value) || 6));
    const m = sys === 'm' ? v : 25.4 / v;
    const dp = m * Z, de = m * (Z + 2), df = m * (Z - 2.5), p = Math.PI * m, h = 2.25 * m, db = dp * Math.cos(cAng.value * Math.PI / 180);
    const rows = [['Ø primitivo', dp], ['Ø externo', de], ['Ø de raiz', df], ['Passo', p], ['Altura dente', h], ['Ø de base', db]];
    cOut.innerHTML = rows.map(([k, n]) => `<div><dt>${k}</dt><dd>${fmt(n)} mm</dd></div>`).join('');
    // desenho em escala dentro de 200 px
    const s = 92 / (de / 2), rp = dp / 2 * s, mm = m * s;
    cSvg.innerHTML = '';
    const rot = mk('g', { class: 'rot' });
    rot.append(mk('path', { d: gearD(Z, rp, mm), fill: 'url(#gBr)', stroke: '#3b2c10', 'stroke-width': .6 }));
    rot.append(mk('circle', { r: Math.max(6, rp * .35), fill: '#121418', stroke: '#7A5A22', 'stroke-width': 1 }));
    rot.append(mk('rect', { x: -2.5, y: -Math.max(6, rp * .35) - 3, width: 5, height: 5, fill: '#121418' }));
    cSvg.append(rot);
    const c = (r, dash, col) => mk('circle', { r, fill: 'none', stroke: col, 'stroke-width': .6, 'stroke-dasharray': dash });
    cSvg.append(c(rp, '4 3 1 3', '#7CFFB0'), c(de / 2 * s, '2 3', 'rgba(255,255,255,.45)'));
    cSvg.append(mk('path', { d: 'M-104 0H104M0 -104V104', stroke: 'rgba(124,255,176,.35)', 'stroke-width': .5, 'stroke-dasharray': '8 3 1 3' }));
    const tx = mk('text', { x: 0, y: 104, 'text-anchor': 'middle', fill: '#9aa1aa', 'font-family': 'JetBrains Mono', 'font-size': 7 });
    tx.textContent = `m ${fmt(m)} · Z ${Z} · Ø ${fmt(dp)} mm`; cSvg.append(tx);
    const label = sys === 'm' ? `módulo ${fmt(v)}` : `DP ${v}`;
    cWa.href = waLink(`Olá! Preciso de uma engrenagem: ${label}, Z ${Z} dentes, ângulo de pressão ${cAng.value}°. Ø externo aprox. ${fmt(de)} mm. Vou mandar foto/amostra.`);
    cWa.target = '_blank';
  }
  [cVal, cZ, cAng].forEach(i => i.addEventListener('input', calc)); calc();

  /* ---------- status de atendimento no card de contato ---------- */
  const ob = $('#openBadge'); if (ob) { ob.textContent = isOpen ? 'Aberto agora' : 'Fechado agora'; ob.classList.toggle('on', isOpen); }

  /* ---------- vídeos: lista em data/reels.json (o robô do Instagram atualiza) ---------- */
  const DEST = window.RG_DESTAQUES || [];
  const vModal = $('#vModal'), vFrame = $('#vFrame');
  let lastFocus = null, byCode = {};
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const fmtD = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

  // prévia: vídeo sem som em loop (só toca quando aparece na tela); sem vídeo ainda, a capa se mexe
  const media = (code, cover) => byCode[code] && byCode[code].v
    ? `<video class="pv" muted loop playsinline preload="none" poster="${cover}" data-src="assets/v/p/${code}.mp4" aria-hidden="true"></video>`
    : `<img class="kb" src="${cover}" alt="" loading="lazy">`;
  const pvIO = new IntersectionObserver(es => es.forEach(e => {
    const v = e.target;
    if (e.isIntersecting && !reduce) { if (!v.src) v.src = v.dataset.src; v.play().catch(() => {}); }
    else v.pause();
  }), { rootMargin: '120px' });
  const watchPv = root => $$('video.pv', root).forEach(v => pvIO.observe(v));

  // player em tela cheia, dentro do site
  function openVideo(code, title) {
    const r = byCode[code] || {};
    lastFocus = document.activeElement;
    vFrame.innerHTML = r.v
      ? `<video src="assets/v/f/${code}.mp4" poster="assets/reels/${code}.jpg" controls autoplay playsinline></video>`
      : `<iframe src="https://www.instagram.com/reel/${code}/embed/" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen title="${esc(title || 'Vídeo')}"></iframe>`;
    $('#vTitle').textContent = title || '';
    $('#vWa').href = waLink(`Olá! Vi no site o vídeo "${title}" e preciso de uma peça parecida.`); $('#vWa').target = '_blank';
    vModal.hidden = false; document.body.style.overflow = 'hidden';
    $$('video.pv').forEach(v => v.pause());
    if (vModal.requestFullscreen && matchMedia('(pointer:coarse)').matches === false) vModal.requestFullscreen().catch(() => {});
    const v = $('video', vFrame); if (v) v.play().catch(() => {});
    $('#vClose').focus();
  }
  function closeVideo() {
    if (vModal.hidden) return;
    vModal.hidden = true; vFrame.innerHTML = ''; document.body.style.overflow = '';
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    lastFocus && lastFocus.focus();
  }
  $('#vClose').addEventListener('click', closeVideo);
  vModal.addEventListener('click', e => { if (e.target === vModal || e.target.classList.contains('vm-box')) closeVideo(); });
  addEventListener('keydown', e => { if (e.key === 'Escape') closeVideo(); });
  document.addEventListener('fullscreenchange', () => { if (!document.fullscreenElement && !vModal.hidden) closeVideo(); });

  function initVideos(REELS) {
    byCode = Object.fromEntries(REELS.map(r => [r.code, r]));

    /* ---------- destaques: carrossel 3D ---------- */
    const ring = $('#ring'), stage = $('#stage');
    if (ring && DEST.length) {
      ring.innerHTML = DEST.map((d, i) => `<div class="item" data-i="${i}" role="button" tabindex="-1" aria-label="${esc(d.title)}">${media(d.code, `assets/reels-l/${d.code}.jpg`)}<span class="pl" aria-hidden="true"></span></div>`).join('');
      watchPv(ring);
      const items = $$('.item', ring), N = items.length;
      let cur = 0, timer = null;
      function layout() {
        const w = stage.clientWidth, R = Math.min(560, w * .46), step = (Math.PI * 2) / N;
        items.forEach((el, i) => {
          let k = ((i - cur) % N + N) % N; if (k > N / 2) k -= N;
          const a = k * step, x = Math.sin(a) * R, z = (Math.cos(a) - 1) * R * .9;
          const s = k === 0 ? 1.12 : 1, op = Math.abs(k) > 3 ? 0 : 1 - Math.abs(k) * .2;
          el.style.transform = `translate3d(${x}px,${k === 0 ? 10 : 30}px,${z}px) scale(${s})`;
          el.style.opacity = op; el.style.zIndex = 100 - Math.abs(k);
          el.style.filter = k === 0 ? 'none' : `saturate(.6) brightness(${1 - Math.abs(k) * .08})`;
          el.classList.toggle('front', k === 0); el.tabIndex = k === 0 ? 0 : -1;
        });
        const d = DEST[cur];
        $('#stTitle').textContent = d.title; $('#stApp').textContent = d.app;
        $('#stSpec').innerHTML = `<li>${esc(d.spec)}</li><li>Sob medida</li>`;
      }
      const go = (n) => { cur = (cur + n + N) % N; layout(); };
      const auto = () => { clearInterval(timer); if (!reduce) timer = setInterval(() => go(1), 4200); };
      $('#stPrev').addEventListener('click', () => { go(-1); auto(); });
      $('#stNext').addEventListener('click', () => { go(1); auto(); });
      items.forEach(el => el.addEventListener('click', () => {
        const i = +el.dataset.i; if (i === cur) openVideo(DEST[i].code, DEST[i].title + ' · ' + DEST[i].app); else { cur = i; layout(); auto(); }
      }));
      items.forEach(el => el.addEventListener('keydown', e => { if (e.key === 'Enter' && el.classList.contains('front')) el.click(); }));
      let sx = null, moved = false;
      stage.addEventListener('pointerdown', e => { sx = e.clientX; moved = false; });
      addEventListener('pointerup', e => {
        if (sx === null) return; const dx = e.clientX - sx; sx = null;
        if (Math.abs(dx) > 40) { moved = true; go(dx < 0 ? 1 : -1); auto(); }
      });
      stage.addEventListener('click', e => { if (moved) { e.stopPropagation(); moved = false; } }, true);
      stage.addEventListener('mouseenter', () => clearInterval(timer));
      stage.addEventListener('mouseleave', auto);
      addEventListener('resize', layout); layout(); auto();
    }

    /* ---------- vídeos: esteira contínua ---------- */
    const belt = $('#belt');
    if (belt && REELS.length) {
      const card = (r, i) => `<button class="vcard" data-code="${esc(r.code)}" aria-label="Assistir: ${esc(r.title)}">
        <span class="vc-media">${media(r.code, `assets/reels/${r.code}.jpg`)}<span class="du">${fmtD(r.dur || 0)}</span><span class="pl" aria-hidden="true"></span></span>
        <span class="vc-info"><span class="vc-top"><b>${esc(r.cat)}</b><i>${String(i + 1).padStart(2, '0')}</i></span><p>${esc(r.title)}</p></span></button>`;
      belt.innerHTML = REELS.map(card).join('') + REELS.map(card).join(''); // duas voltas para loop infinito
      $$('.vcard', belt).slice(REELS.length).forEach(b => { b.setAttribute('aria-hidden', 'true'); b.tabIndex = -1; });
      watchPv(belt);
      $('#vCount').textContent = REELS.length;
      let pos = 0, speed = reduce ? 0 : 38, paused = false, hover = false, half = 0, target = null, bDrag = false;
      $$('.vcard', belt).forEach(b => b.addEventListener('click', () => { if (bDrag) return; const r = byCode[b.dataset.code]; openVideo(r.code, r.title); }));
      const beltBar = $('.belt i');
      const measure = () => { half = belt.scrollWidth / 2; };
      measure(); addEventListener('resize', measure); addEventListener('load', measure);
      const stepW = () => ($('.vcard', belt).offsetWidth + 18) * 2;
      $('#bNext').addEventListener('click', () => { target = pos + stepW(); });
      $('#bPrev').addEventListener('click', () => { target = pos - stepW(); });
      $('#bPause').addEventListener('click', () => {
        paused = !paused;
        $('#bIco').innerHTML = paused ? '<path d="M8 5l11 7-11 7z" fill="currentColor"/>' : '<path d="M8 5v14M16 5v14" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>';
        $('#bPause').setAttribute('aria-label', paused ? 'Retomar esteira' : 'Pausar esteira');
      });
      const view = $('#beltView');
      view.addEventListener('mouseenter', () => hover = true); view.addEventListener('mouseleave', () => hover = false);
      let dx0 = null, p0 = 0;
      view.addEventListener('pointerdown', e => { dx0 = e.clientX; p0 = pos; bDrag = false; });
      addEventListener('pointermove', e => { if (dx0 === null) return; const d = e.clientX - dx0; if (Math.abs(d) > 6) bDrag = true; pos = p0 - d; target = null; });
      addEventListener('pointerup', () => { dx0 = null; setTimeout(() => bDrag = false, 50); });
      let t0 = performance.now();
      (function tick(t) {
        const dt = Math.min(.05, (t - t0) / 1000); t0 = t;
        if (target !== null) { pos += (target - pos) * .12; if (Math.abs(target - pos) < .5) target = null; }
        else if (!paused && !hover && dx0 === null && vModal.hidden) pos += speed * dt;
        if (half) { if (pos >= half) { pos -= half; if (target !== null) target -= half; } if (pos < 0) { pos += half; if (target !== null) target += half; } }
        belt.style.transform = `translate3d(${-pos}px,0,0)`;
        if (beltBar) beltBar.style.setProperty('--bp', -pos + 'px');
        requestAnimationFrame(tick);
      })(t0);
    }

    /* ---------- instagram: destaques e grade do celular ---------- */
    const hl = $('#hl');
    if (hl) {
      const HL = [['DZnXqpoONqS', 'Engrenagens'], ['DYUVDGKuMr_', 'Cremalheiras'], ['DQM5OMgDksc', 'Eixos'], ['DTyWhMQkgkn', 'Agrícola'], ['DWFWqFmiEuO', 'Indústria']];
      hl.innerHTML = HL.map(([c, n]) => `<a href="#" data-code="${c}"><span><img src="assets/reels/${c}.jpg" alt="" loading="lazy"></span>${n}</a>`).join('');
      $$('a', hl).forEach(a => a.addEventListener('click', e => { e.preventDefault(); const r = byCode[a.dataset.code]; if (r) openVideo(r.code, r.title); }));
      $('#pGrid').innerHTML = REELS.slice(0, 9).map(r => `<img src="assets/reels/${esc(r.code)}.jpg" alt="" loading="lazy">`).join('');
    }
    watchPv($('#oficina'));
  }
  fetch('data/reels.json', { cache: 'no-cache' }).then(r => r.ok ? r.json() : Promise.reject())
    .catch(() => window.RG_REELS || []).then(initVideos);

  /* ---------- copiar telefone ---------- */
  $$('.copy').forEach(b => b.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(b.dataset.copy || ''); } catch (e) {}
    const html = b.innerHTML; b.classList.add('ok'); b.textContent = 'Copiado';
    setTimeout(() => { b.classList.remove('ok'); b.innerHTML = html; }, 1800);
  }));

  /* ---------- formulário de orçamento → WhatsApp ---------- */
  const qf = $('#qForm');
  if (qf) {
    const build = () => {
      const f = Object.fromEntries(new FormData(qf).entries());
      const L = [];
      if (/parada/i.test(f.urg)) L.push('🆘 MÁQUINA PARADA');
      L.push('Olá, R Gambetta! Quero um orçamento.', '');
      L.push(`👤 ${f.nome}${f.empresa ? ' · ' + f.empresa : ''}`, `📍 ${f.cidade}`, `📱 ${f.fone}`, '');
      L.push(`⚙ Peça: ${f.peca}`);
      if (f.base) L.push(`📐 Tenho: ${f.base}`);
      if (f.maquina) L.push(`🚜 Máquina/aplicação: ${f.maquina}`);
      L.push(`⏱ ${f.urg}`);
      if (f.desc) L.push('', `📝 ${f.desc}`);
      L.push('', '(vou anexar a foto ou o desenho da peça)');
      return L.join('\n');
    };
    const check = () => {
      let ok = true;
      $$('[required]', qf).forEach(i => { const bad = !i.value.trim(); i.closest('.fld').classList.toggle('bad', bad); if (bad) ok = false; });
      $('#qErr').textContent = ok ? '' : 'Preencha os campos marcados com * para montar o pedido.';
      if (!ok) $('.fld.bad input, .fld.bad select', qf).focus();
      return ok;
    };
    qf.addEventListener('submit', e => { e.preventDefault(); if (check()) window.open(waLink(build()), '_blank', 'noopener'); });
    $('#qCopy').addEventListener('click', async () => {
      if (!check()) return;
      try { await navigator.clipboard.writeText(build()); $('#qCopy').lastChild.textContent = 'Mensagem copiada'; } catch (e) {}
    });
    $$('input,select', qf).forEach(i => i.addEventListener('input', () => i.closest('.fld').classList.remove('bad')));
  }

  /* ---------- carregamento tardio do mapa ---------- */
  const lazy = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return; lazy.unobserve(e.target);
    const f = $('iframe', e.target); f.src = f.dataset.src;
  }), { rootMargin: '400px' });
  $$('.map').forEach(m => lazy.observe(m));

  /* ---------- vídeo de fundo (opcional: coloque assets/hero.mp4) ---------- */
  const hv = $('#heroVideo');
  if (!reduce && innerWidth > 700) {
    hv.addEventListener('error', () => hv.remove());
    hv.addEventListener('loadeddata', () => hv.play().catch(() => {}));
    hv.setAttribute('src', hv.dataset.src);
  } else hv.remove();

  /* ---------- parallax ---------- */
  const par = $$('[data-speed]');
  let sy = 0;
  addEventListener('scroll', () => {
    sy = scrollY;
    hdr.classList.toggle('scrolled', sy > 30);
    if (!reduce) par.forEach(el => el.style.transform = `translate3d(0,${sy * el.dataset.speed}px,0)`);
  }, { passive: true });

  /* ---------- dica do botão flutuante ---------- */
  const fab = $('.fab'); setTimeout(() => fab.classList.add('tip'), 6000); setTimeout(() => fab.classList.remove('tip'), 12000);

  /* ---------- faíscas no topo ---------- */
  const sc = $('#sparks');
  if (sc && !reduce) {
    const x = sc.getContext('2d'); let W, H, P = [];
    const rs = () => { W = sc.width = sc.offsetWidth; H = sc.height = sc.offsetHeight; }; rs(); addEventListener('resize', rs);
    const spawn = () => ({ x: W * (.55 + Math.random() * .4), y: H * (.55 + Math.random() * .35), vx: (Math.random() - .3) * 2.2, vy: -Math.random() * 3 - 1, l: 1, d: .008 + Math.random() * .02 });
    for (let i = 0; i < 40; i++) P.push(spawn());
    (function loop() {
      if (sy < innerHeight * 1.2) {
        x.clearRect(0, 0, W, H);
        P.forEach((p, i) => {
          p.x += p.vx; p.y += p.vy; p.vy += .04; p.l -= p.d;
          if (p.l <= 0) P[i] = spawn();
          x.strokeStyle = `rgba(255,${150 + 90 * p.l | 0},70,${p.l})`; x.lineWidth = 1.4;
          x.beginPath(); x.moveTo(p.x, p.y); x.lineTo(p.x - p.vx * 3, p.y - p.vy * 3); x.stroke();
        });
      }
      requestAnimationFrame(loop);
    })();
  }

  /* ---------- simulação de torno ---------- */
  const lc = $('#lathe'), sec = $('#processo');
  if (lc) {
    const x = lc.getContext('2d'); let W, H, dpr;
    const rs = () => { dpr = Math.min(2, devicePixelRatio || 1); W = lc.offsetWidth; H = lc.offsetHeight; lc.width = W * dpr; lc.height = H * dpr; x.setTransform(dpr, 0, 0, dpr, 0, 0); };
    rs(); addEventListener('resize', rs);
    let prog = 0, shown = 0, spin = 0, rpm = 0, chips = [], lastTool = null;
    const steps = $$('#steps li'), hud = { rpm: $('#hudRpm'), dia: $('#hudDia'), feed: $('#hudFeed'), pct: $('#hudPct') };
    const progress = () => { const r = sec.getBoundingClientRect(); return Math.min(1, Math.max(0, -r.top / (r.height - innerHeight))); };
    function profile(u, R0) { // perfil final da peça (eixo com ressalto e rosca)
      if (u > .8) return R0 * (.55 + (u < .97 ? .07 * Math.abs(Math.sin(u * 160)) : 0));
      if (u > .5) return R0 * .76;
      if (u > .44) return R0 * (.76 + (.5 - u) / .06 * .14);
      return R0 * .9;
    }
    function frame() {
      const target = progress(); prog += (target - prog) * .12;
      const vis = sec.getBoundingClientRect(); const onScreen = vis.top < innerHeight && vis.bottom > 0;
      if (onScreen) draw();
      requestAnimationFrame(frame);
    }
    function draw() {
      x.clearRect(0, 0, W, H);
      const cy = H * .52, R0 = Math.min(H * .26, 74), x0 = W * (W < 640 ? .14 : .2), x1 = W * (W < 640 ? .96 : .86), L = x1 - x0;
      const cut = Math.min(1, Math.max(0, (prog - .08) / .8));
      const toolX = x1 - cut * L * .88;
      const active = prog > .06 && prog < .92;
      rpm += ((active ? 850 : 0) - rpm) * .05; spin += rpm / 2400;
      const r = (px) => (px >= toolX ? profile((px - x0) / L, R0) : R0);
      // barramento
      x.fillStyle = '#1a1c20'; x.fillRect(0, cy + R0 + 26, W, 14);
      x.fillStyle = 'rgba(199,154,62,.25)'; x.fillRect(0, cy + R0 + 26, W, 1);
      // placa (castanhas)
      const chW = Math.min(70, W * .08);
      const gch = x.createLinearGradient(0, cy - R0 * 1.6, 0, cy + R0 * 1.6); gch.addColorStop(0, '#2b2f36'); gch.addColorStop(.5, '#4b515a'); gch.addColorStop(1, '#202328');
      x.fillStyle = gch; x.fillRect(x0 - chW - 10, cy - R0 * 1.6, chW, R0 * 3.2);
      for (let k = 0; k < 3; k++) { const a = spin + k * 2.094; const yy = cy - Math.cos(a) * R0 * 1.15; if (Math.sin(a) > -0.2) { x.fillStyle = '#6e757e'; x.fillRect(x0 - 14, yy - 10, 22, 20); } }
      // barra (silhueta)
      x.beginPath(); x.moveTo(x0, cy - R0);
      for (let px = x0; px <= x1; px += 2) x.lineTo(px, cy - r(px));
      x.lineTo(x1, cy + r(x1));
      for (let px = x1; px >= x0; px -= 2) x.lineTo(px, cy + r(px));
      x.closePath();
      const gb = x.createLinearGradient(0, cy - R0, 0, cy + R0);
      gb.addColorStop(0, '#5a6068'); gb.addColorStop(.28, '#e9edf1'); gb.addColorStop(.42, '#aeb5bd'); gb.addColorStop(.75, '#5b6169'); gb.addColorStop(1, '#2c3036');
      x.fillStyle = gb; x.fill();
      // marcas girando (só na parte bruta) e acabamento (parte usinada)
      x.save(); x.clip();
      for (let k = 0; k < 14; k++) {
        const th = ((k / 14) * Math.PI * 2 + spin) % (Math.PI * 2); if (th > Math.PI) continue;
        const f = -Math.cos(th);
        x.strokeStyle = `rgba(30,32,36,${.25 * Math.sin(th)})`; x.lineWidth = 1;
        x.beginPath(); x.moveTo(x0, cy + f * R0 * .98); x.lineTo(toolX, cy + f * R0 * .98); x.stroke();
      }
      x.fillStyle = 'rgba(232,201,119,.08)'; x.fillRect(toolX, cy - R0, x1 - toolX, R0 * 2);
      x.strokeStyle = 'rgba(255,255,255,.07)';
      for (let px = toolX; px < x1; px += 3) { x.beginPath(); x.moveTo(px, cy - R0); x.lineTo(px, cy + R0); x.stroke(); }
      x.restore();
      // ferramenta
      const tipY = cy - profile((toolX - x0) / L, R0);
      x.fillStyle = '#2a2e36'; x.fillRect(toolX - 6, tipY - 70, 46, 52);
      x.fillStyle = '#3a3f47'; x.fillRect(toolX - 2, tipY - 24, 30, 18);
      x.beginPath(); x.moveTo(toolX, tipY); x.lineTo(toolX + 16, tipY - 8); x.lineTo(toolX + 6, tipY - 18); x.closePath();
      x.fillStyle = '#E8C977'; x.fill();
      // cavacos
      if (active && Math.abs(toolX - (lastTool ?? toolX)) > .05 || (active && Math.random() < .3)) {
        for (let n = 0; n < 2; n++) chips.push({ x: toolX + 4, y: tipY - 4, vx: 1 + Math.random() * 3, vy: -2 - Math.random() * 3, a: Math.random() * 6, va: .3 + Math.random() * .4, s: 3 + Math.random() * 4, l: 1 });
      }
      lastTool = toolX;
      chips = chips.filter(c => c.l > 0 && c.y < H);
      chips.forEach(c => {
        c.x += c.vx; c.y += c.vy; c.vy += .18; c.a += c.va; c.l -= .012;
        x.strokeStyle = `rgba(${200 + 55 * c.l | 0},${150 + 60 * c.l | 0},${80 + 80 * (1 - c.l) | 0},${Math.min(1, c.l * 1.4)})`;
        x.lineWidth = 1.5; x.beginPath(); x.arc(c.x, c.y, c.s, c.a, c.a + 4.2); x.stroke();
      });
      // cota
      x.strokeStyle = 'rgba(124,255,176,.6)'; x.fillStyle = 'rgba(124,255,176,.9)'; x.lineWidth = 1;
      const rr = profile((Math.min(x1 - 4, toolX + 30) - x0) / L, R0); const cx2 = Math.min(x1 - 4, toolX + 30);
      x.setLineDash([4, 3]); x.beginPath(); x.moveTo(cx2, cy - rr); x.lineTo(cx2, cy + rr); x.stroke(); x.setLineDash([]);
      const dia = 48 * (cut > 0 ? rr / R0 : 1);
      x.font = '12px JetBrains Mono, monospace'; x.fillText('Ø ' + dia.toFixed(2).replace('.', ','), cx2 + 6, cy + rr + 16);
      // HUD e etapas
      hud.rpm.textContent = Math.round(rpm); hud.dia.textContent = dia.toFixed(2).replace('.', ',');
      hud.feed.textContent = active ? '0,25' : '0,00'; hud.pct.textContent = Math.round(cut * 100);
      const si = Math.min(3, Math.floor(prog * 4.2)); if (si !== shown) { shown = si; steps.forEach((s, i) => s.classList.toggle('on', i <= si)); }
    }
    frame();
  }

  /* contadores */
  $$('[data-count]').forEach(el => {
    const n = +el.dataset.count, pre = el.dataset.prefix || ''; let t0;
    const ob = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return; ob.disconnect();
      const step = (ts) => { t0 ??= ts; const k = Math.min(1, (ts - t0) / 1400); el.textContent = pre + Math.round(n * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(step); };
      requestAnimationFrame(step);
    }); ob.observe(el);
  });
})();
