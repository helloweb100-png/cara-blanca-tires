/* ==========================================================================
   Cara Blanca Tires · "El Aro Blanco" — script.js
   Sin dependencias obligatorias (anime.js 3.2.2 es opcional, solo para el h1).
   Todo módulo corre en try/catch: un fallo nunca deja la página vacía.
   ========================================================================== */
(function () {
  'use strict';

  /* ---------- WhatsApp: UNA sola constante ---------- */
  const WHATSAPP_NUMERO = "524432274185";

  const doc = document.documentElement;
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const clamp = (v, a, b) => Math.min(b === undefined ? 1 : b, Math.max(a === undefined ? 0 : a, v));
  const ease = (t) => 1 - Math.pow(1 - t, 3);
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const coarse = window.matchMedia('(pointer: coarse)').matches;
  const safe = (fn) => { try { fn(); } catch (e) { if (window.console) console.warn('[cb]', e); } };
  const fmt = (n) => n.toLocaleString('es-MX');
  const hasWA = /^\d{10,15}$/.test(WHATSAPP_NUMERO);
  const waLink = (t) => 'https://wa.me/' + WHATSAPP_NUMERO + (t ? '?text=' + encodeURIComponent(t) : '');

  /* ---------- Estado "ready": a partir de aquí se permiten estados ocultos ---------- */
  doc.classList.add('ready');

  /* ---------- Revelado con respaldo por geometría ---------- */
  const pending = new Set();
  const hooks = new Map();
  function reveal(el) {
    if (el.classList.contains('in')) return;
    el.classList.add('in');
    const h = hooks.get(el);
    if (h) safe(h);
  }
  const io = 'IntersectionObserver' in window
    ? new IntersectionObserver((es) => es.forEach((e) => {
        if (e.isIntersecting) { reveal(e.target); pending.delete(e.target); io.unobserve(e.target); }
      }), { threshold: 0.1, rootMargin: '0px 0px -5% 0px' })
    : null;
  function observe(el, hook) {
    if (hook) hooks.set(el, hook);
    pending.add(el);
    if (io) io.observe(el);
  }
  function geoReveal() {
    const vh = window.innerHeight;
    pending.forEach((el) => {
      if (el.classList.contains('in')) { pending.delete(el); return; }
      const r = el.getBoundingClientRect();
      if (r.width === 0 && r.height === 0) return;
      if (r.top < vh * 0.97 && r.bottom > 0) { reveal(el); pending.delete(el); if (io) io.unobserve(el); }
    });
  }
  function revealAllNow() { pending.forEach((el) => reveal(el)); pending.clear(); }

  /* ---------- Datos del catálogo ---------- */
  const A = (r, v, c, h, p, n, cat, ref) => ({ t: 'auto', r, v, c, h, p, n: n || '', cat, ref: !!ref });
  const M = (r, v, h, n, cat) => ({ t: 'moto', r, v, c: 'b', h, p: 1390, p2: 690, n: n || '', cat });
  const SLIM = 'Para perfil bajo';
  const REFN = 'Altura de referencia de la variante regular; confirmamos en tu pedido.';
  const BIGN = 'Para llantas altas; no en llanta baja.';
  const PRODUCTOS = [
    A(13, 'Blanca', 'b', 4.4, 1090, '', 'Blanca'),
    A(14, 'Blanca', 'b', 4.4, 1090, '', 'Blanca'),
    A(14, 'Negra con blanca', 'nb', 4.4, 1190, '', 'Bicolor'),
    A(14, 'Negra con roja', 'nr', 4.4, 1190, '', 'Bicolor'),
    A(14, 'Blanca con roja', 'br', 4.4, 1190, '', 'Bicolor'),
    A(14, 'Big Face · 3 pulg.', 'b', 7.6, 1690, BIGN, 'Big Face'),
    A(15, 'Slim', 'b', 2.7, 1090, SLIM, 'Slim'),
    A(15, 'Regular blanca', 'b', 4.4, 1090, '', 'Blanca'),
    A(15, 'Negra con blanca', 'nb', 4.4, 1190, REFN, 'Bicolor', true),
    A(15, 'Negra con roja', 'nr', 4.4, 1190, REFN, 'Bicolor', true),
    A(15, 'Blanca con roja', 'br', 4.4, 1190, REFN, 'Bicolor', true),
    A(15, 'Especial', 'b', 5.5, 1290, 'Muy usada en VW Sedán.', 'Especial'),
    A(15, 'Big Face', 'b', 7.6, 1690, BIGN, 'Big Face'),
    A(16, 'Slim', 'b', 2.7, 1190, SLIM, 'Slim'),
    A(16, 'Regular blanca', 'b', 4.8, 1390, '', 'Blanca'),
    A(16, 'Negra con blanca', 'nb', 4.8, 1390, REFN, 'Bicolor', true),
    A(16, 'Big Face', 'b', 7.6, 1690, BIGN, 'Big Face'),
    A(17, 'Slim', 'b', 2, 1190, SLIM, 'Slim'),
    A(17, 'Regular blanca', 'b', 3.5, 1390, 'Solo en blanco.', 'Blanca'),
    A(18, 'Blanca', 'b', 3, 1390, 'Solo en blanco.', 'Blanca'),
    A(19, 'Blanca', 'b', 3, 1390, 'Solo en blanco.', 'Blanca'),
    A(21, 'Blanca', 'b', 3, 1390, 'Solo en blanco.', 'Blanca'),
    M(12, 'Blanca', 2.5, '', 'Blanca'),
    M(13, 'Slim', 2.5, SLIM, 'Slim'),
    M(14, 'Slim', 2.5, SLIM, 'Slim'),
    M(15, 'Blanca', null, 'Se pide mucho atrás.', 'Blanca'),
    M(16, 'Slim', 2.7, 'Suele pedirse adelante (orientativo).', 'Slim'),
    M(16, 'Regular · ≈2 pulg.', 4.8, '', 'Blanca'),
    M(17, 'Slim', 2, 'Suele pedirse adelante (orientativo).', 'Slim'),
    M(17, 'Regular', 3.5, '', 'Blanca'),
    M(18, 'Blanca', 3, 'Rueda delantera (orientativo). Solo en blanco.', 'Blanca'),
    M(19, 'Blanca', 3, 'Rueda delantera (orientativo). Solo en blanco.', 'Blanca'),
    M(21, 'Blanca', 3, 'Rueda delantera (orientativo). Consulta disponibilidad.', 'Blanca'),
    { t: 'motocoche', r: 8, v: 'Especial', c: 'b', h: null, p: 990, n: 'Altura por confirmar contigo.', cat: 'Especial' },
    { t: 'motocoche', r: 10, v: 'Especial', c: 'b', h: null, p: 990, n: 'Altura por confirmar contigo.', cat: 'Especial' }
  ];
  const TIPO = { moto: 'motocicleta', auto: 'auto o pickup', motocoche: 'motocoche' };
  const COL = { b: '#FFFFFF', n: '#3a3d45', r: '#D4111B' };

  /* ---------- Generadores SVG ---------- */
  function spokes(n, solid) {
    let s = '';
    for (let i = 0; i < n; i++) {
      const a = i * 2 * Math.PI / n, a2 = a + (i % 2 ? 1 : -1) * 0.49;
      s += '<line x1="' + (300 + 40 * Math.cos(a)).toFixed(1) + '" y1="' + (300 + 40 * Math.sin(a)).toFixed(1) +
        '" x2="' + (300 + 146 * Math.cos(a2)).toFixed(1) + '" y2="' + (300 + 146 * Math.sin(a2)).toFixed(1) + '"/>';
    }
    return '<g stroke="#cfd4dc" stroke-width="2.4" stroke-linecap="round" opacity=".95">' + s + '</g>';
  }
  function bigWheel(ringW, n) {
    const rr = 205 - ringW / 2;
    return '<svg viewBox="0 0 600 600" aria-hidden="true" focusable="false">' +
      '<g class="w-tread"><circle cx="300" cy="300" r="285" fill="none" stroke="#101216" stroke-width="44"/><circle cx="300" cy="300" r="285" fill="none" stroke="#23262c" stroke-width="44" stroke-dasharray="7 11"/></g>' +
      '<circle cx="300" cy="300" r="262" fill="#0A0B0D"/>' +
      '<circle class="breathe" style="--bw:' + ringW + 'px" cx="300" cy="300" r="205" fill="none" stroke="#fff" stroke-width="' + ringW + '"/>' +
      '<circle cx="300" cy="300" r="' + rr + '" fill="none" stroke="#D4111B" stroke-width="3"/>' +
      '<circle cx="300" cy="300" r="' + (rr - 2) + '" fill="#0b0c0e"/>' +
      '<g class="w-rim"><circle cx="300" cy="300" r="152" fill="url(#cbRim)" stroke="url(#cbChrome)" stroke-width="7"/>' + spokes(n || 32) +
      '<circle cx="300" cy="300" r="46" fill="#15171b" stroke="url(#cbChrome)" stroke-width="3"/></g>' +
      '<circle cx="300" cy="300" r="30" fill="#D4111B"/><circle cx="300" cy="300" r="38" fill="none" stroke="#fff" stroke-width="4"/></svg>';
  }
  function cardSpokes() {
    let s = '';
    for (let i = 0; i < 12; i++) {
      const a = i * Math.PI / 6, a2 = a + (i % 2 ? 0.5 : -0.5);
      s += '<line x1="' + (100 + 10 * Math.cos(a)).toFixed(1) + '" y1="' + (100 + 10 * Math.sin(a)).toFixed(1) + '" x2="' + (100 + 36 * Math.cos(a2)).toFixed(1) + '" y2="' + (100 + 36 * Math.sin(a2)).toFixed(1) + '"/>';
    }
    return '<g stroke="#cfd4dc" stroke-width="1.4" stroke-linecap="round">' + s + '</g>';
  }
  function bandGeom(w) { return { ro: 84 - w / 4, ri: 84 - 3 * w / 4, sw: w / 2 }; }
  function wheelSVG(p, opts) {
    opts = opts || {};
    const w = p.h ? p.h * 3.6 : 15.8;
    const g = bandGeom(w);
    const c0 = COL[p.c.charAt(0)], c1 = COL[p.c.charAt(1) || p.c.charAt(0)];
    const dash = p.h ? '' : ' stroke-dasharray="4 4"';
    return '<svg viewBox="0 0 200 200" aria-hidden="true" focusable="false"' + (opts.id ? ' id="' + opts.id + '"' : '') + '>' +
      '<circle cx="100" cy="100" r="96" fill="#0f1013" stroke="#2A2D33" stroke-width="2"/>' +
      '<circle cx="100" cy="100" r="91" fill="none" stroke="#1d2026" stroke-width="3" stroke-dasharray="2 3"/>' +
      '<circle class="rO" cx="100" cy="100" r="' + g.ro.toFixed(2) + '" fill="none" stroke="' + c0 + '" stroke-width="' + g.sw.toFixed(2) + '"' + dash + '/>' +
      '<circle class="rI" cx="100" cy="100" r="' + g.ri.toFixed(2) + '" fill="none" stroke="' + c1 + '" stroke-width="' + g.sw.toFixed(2) + '"' + dash + '/>' +
      '<circle cx="100" cy="100" r="38" fill="url(#cbRim)" stroke="url(#cbChrome)" stroke-width="3"/>' + cardSpokes() +
      '<circle cx="100" cy="100" r="6" fill="#D4111B"/></svg>';
  }

  /* ---------- WhatsApp: enlaces y respaldo ---------- */
  function bindWa(root) {
    $$('[data-wa]', root).forEach((a) => {
      if (!hasWA) return;
      a.href = waLink(a.getAttribute('data-wa-msg') || '');
    });
  }
  safe(function () {
    if (!hasWA) { doc.classList.add('no-wa'); const f = $('#ctForm'); if (f) f.setAttribute('hidden', ''); }
    bindWa(document);
  });

  /* ---------- Cargador ---------- */
  let heroStarted = false;
  function splitH1() {
    const h1 = $('#h1'); if (!h1) return;
    h1.setAttribute('aria-label', h1.textContent.replace(/\s+/g, ' ').trim());
    let i = 0;
    ['.h1-l', '.h1-s'].forEach((sel) => {
      const el = $(sel, h1); if (!el) return;
      const words = el.textContent.trim().split(/\s+/);
      el.innerHTML = words.map((w) => '<span class="w" aria-hidden="true">' + Array.from(w).map((ch) => '<span class="ch" style="--i:' + (i++) + '">' + ch + '</span>').join('') + '</span>').join(' ');
    });
  }
  function startHero() {
    if (heroStarted) return; heroStarted = true;
    safe(function () {
      const chars = $$('#h1 .ch');
      if (window.anime && chars.length && !reduced) {
        doc.classList.add('has-anime');
        chars.forEach((c) => { c.style.opacity = 0; });
        doc.classList.add('go');
        try {
          window.anime({ targets: chars, opacity: [0, 1], translateY: ['.5em', 0], rotateX: [-70, 0], delay: window.anime.stagger(22), duration: 900, easing: 'easeOutExpo',
            complete: function () { chars.forEach((c) => { c.style.opacity = ''; c.style.transform = ''; }); } });
        } catch (e) { chars.forEach((c) => { c.style.opacity = ''; }); doc.classList.remove('has-anime'); }
      } else { doc.classList.add('go'); }
    });
    setTimeout(() => doc.classList.add('go'), 3000);
  }
  safe(splitH1);
  safe(function () {
    const L = $('#loader');
    if (!L) { startHero(); return; }
    const num = $('#ldNum'), red = $('.ld-red', L), white = $('.ld-white', L);
    let loaded = document.readyState === 'complete', finished = false;
    window.addEventListener('load', () => { loaded = true; });
    const t0 = performance.now();
    const setP = (p) => {
      num.textContent = String(Math.round(p)).padStart(2, '0');
      const off = (100 - p).toFixed(2);
      red.style.strokeDashoffset = off; white.style.strokeDashoffset = off;
    };
    function finish() {
      if (finished) return; finished = true;
      setP(100); L.classList.add('snap');
      setTimeout(() => { L.classList.add('done'); startHero(); document.body.style.overflow = ''; }, 300);
      setTimeout(() => L.classList.add('gone'), 1200);
    }
    function frame(now) {
      if (finished) return;
      const e = now - t0;
      let p = Math.min(100, e / 1100 * 100);
      if (p >= 100 && (loaded || e >= 1500)) { finish(); return; }
      if (p >= 100) p = 99;
      setP(p); requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
    setTimeout(finish, 1700);
  });
  setTimeout(function () { const L = $('#loader'); if (L && !L.classList.contains('gone')) { L.classList.add('done'); startHero(); } }, 2300);

  /* ---------- Hero: radios, partículas, 3D ---------- */
  safe(function () { $$('[data-spokes]').forEach((g) => { g.innerHTML = spokes(parseInt(g.getAttribute('data-spokes'), 10) || 32); }); });
  safe(function () {
    const ts = $('#wheelTilt'); if (!ts) return;
    let gyro = false;
    const setTilt = (rx, ry) => { ts.style.setProperty('--rx', rx.toFixed(2) + 'deg'); ts.style.setProperty('--ry', ry.toFixed(2) + 'deg'); };
    if (fine && !reduced) {
      window.addEventListener('pointermove', (e) => {
        if (window.scrollY > window.innerHeight) return;
        setTilt(-((e.clientY / window.innerHeight) - 0.5) * 20, ((e.clientX / window.innerWidth) - 0.5) * 20);
      }, { passive: true });
    } else if (coarse && !reduced) {
      if ('DeviceOrientationEvent' in window) {
        const on = (e) => { if (e.gamma == null) return; gyro = true; setTilt(clamp((e.beta - 50) / 5, -10, 10), clamp(e.gamma / 4, -10, 10)); };
        if (typeof window.DeviceOrientationEvent.requestPermission === 'function') {
          window.addEventListener('touchend', function once() {
            window.removeEventListener('touchend', once);
            window.DeviceOrientationEvent.requestPermission().then((s) => { if (s === 'granted') window.addEventListener('deviceorientation', on); }).catch(() => {});
          }, { passive: true });
        } else window.addEventListener('deviceorientation', on);
      }
      const t0 = performance.now();
      (function sway(now) {
        if (!gyro && window.scrollY < window.innerHeight) { const t = (now - t0) / 1000; setTilt(Math.sin(t * 0.7) * 6, Math.cos(t * 0.5) * 8); }
        requestAnimationFrame(sway);
      })(t0);
    }
  });
  safe(function () {
    const c = $('#particles'); if (!c || reduced) return;
    const ctx = c.getContext('2d'); if (!ctx) return;
    const hero = $('#inicio');
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    let w = 0, h = 0, list = [], run = false, vis = true;
    const N = window.innerWidth >= 900 ? 70 : 32;
    function size() { const r = c.getBoundingClientRect(); w = r.width; h = r.height; c.width = Math.max(1, w * dpr); c.height = Math.max(1, h * dpr); ctx.setTransform(dpr, 0, 0, dpr, 0, 0); }
    function mk(init) {
      const spark = Math.random() < 0.35;
      return { spark, x: init ? Math.random() * w : -30 - Math.random() * 60, y: init ? Math.random() * h : Math.random() * h * 1.1,
        vx: (spark ? 1.6 : 0.4) + Math.random() * (spark ? 2.2 : 1.1), vy: -(0.15 + Math.random() * (spark ? 1.1 : 0.5)),
        r: 0.6 + Math.random() * (spark ? 1.2 : 1.8), a: 0.25 + Math.random() * 0.65, red: spark && Math.random() < 0.25, tw: Math.random() * 6 };
    }
    function draw(now) {
      if (!run) return;
      ctx.clearRect(0, 0, w, h);
      for (let i = 0; i < list.length; i++) {
        const p = list[i];
        p.x += p.vx; p.y += p.vy;
        if (p.x > w + 40 || p.y < -40) { list[i] = mk(false); continue; }
        const tw = 0.6 + 0.4 * Math.sin(now / 300 + p.tw);
        ctx.globalAlpha = p.a * tw;
        if (p.spark) {
          ctx.strokeStyle = p.red ? '#ff4a52' : '#ffffff'; ctx.lineWidth = p.r;
          ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(p.x - p.vx * 5, p.y - p.vy * 5); ctx.stroke();
        } else {
          ctx.fillStyle = '#E9ECF1'; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.283); ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
      requestAnimationFrame(draw);
    }
    function go() { if (run || !vis) return; run = true; requestAnimationFrame(draw); }
    size(); for (let i = 0; i < N; i++) list.push(mk(true));
    window.addEventListener('resize', () => { size(); }, { passive: true });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver((es) => { vis = es[0].isIntersecting; if (vis) go(); else run = false; }).observe(hero);
    }
    go();
  });

  /* ---------- Marquee (cinta) ---------- */
  const tapeTracks = [];
  safe(function () {
    $$('.tape-track').forEach((t) => { t.innerHTML += t.innerHTML; tapeTracks.push(t); });
    $$('.tape-row').forEach((r) => { r.style.overflowX = ''; });
  });

  /* ---------- Manifiesto: palabra por palabra ---------- */
  let manifWords = [];
  safe(function () {
    const el = $('[data-manifesto]'); if (!el) return;
    const words = el.textContent.trim().split(/\s+/);
    const hot = new Set();
    words.forEach((w, i) => { if (/^aro/i.test(w) && words[i + 1] && /^blanco/i.test(words[i + 1])) { hot.add(i); hot.add(i + 1); } });
    el.setAttribute('aria-label', words.join(' '));
    el.innerHTML = words.map((w, i) => '<span class="wd' + (hot.has(i) ? ' hot' : '') + '" aria-hidden="true">' + w + '</span>').join(' ');
    manifWords = $$('.wd', el);
    if (reduced) manifWords.forEach((s) => s.classList.add('on'));
  });

  /* ---------- Cifras animadas ---------- */
  safe(function () {
    const med = $('#statMed'); if (med) med.setAttribute('data-count', String(PRODUCTOS.length));
    $$('.stat').forEach((st) => {
      const n = $('[data-count]', st); if (!n) return;
      const target = parseInt(n.getAttribute('data-count'), 10), suf = n.getAttribute('data-suffix') || '';
      n.textContent = '0' + suf;
      const done = () => { n.textContent = fmt(target) + suf; };
      observe(st, function () {
        if (reduced) { done(); return; }
        const t0 = performance.now();
        (function step(now) {
          const p = clamp((now - t0) / 1600);
          n.textContent = fmt(Math.round(ease(p) * target)) + suf;
          if (p < 1) requestAnimationFrame(step);
        })(t0);
      });
      setTimeout(() => { if (!st.classList.contains('in')) return; }, 0);
      setTimeout(done, 6000);
    });
  });

  /* ---------- Reveal general ---------- */
  safe(function () { $$('.rv').forEach((el) => { if (!hooks.has(el)) observe(el); }); });

  /* ---------- S4: paneles ---------- */
  const panelWheels = [];
  safe(function () {
    $$('[data-wheel]').forEach((w) => {
      const k = w.getAttribute('data-wheel');
      w.innerHTML = bigWheel(k === 'moto' ? 30 : (k === 'auto' ? 96 : 74), k === 'auto' ? 24 : 32);
      if (k === 'moto' || k === 'auto') panelWheels.push({ el: w.firstChild, dir: k === 'moto' ? 1 : -1, panel: w.closest('.panel') });
      if (k === 'spin') w.firstChild.style.overflow = 'visible';
    });
    const panels = $$('.panel');
    const activate = (p) => { panels.forEach((x) => x.classList.toggle('is-active', x === p)); };
    panels.forEach((p) => {
      p.addEventListener('click', () => activate(p));
      p.addEventListener('focus', () => activate(p));
      if (fine) p.addEventListener('pointerenter', () => { if (window.innerWidth >= 900) activate(p); });
    });
    $$('[data-pick]').forEach((b) => b.addEventListener('click', (e) => {
      e.stopPropagation();
      setTab(b.getAttribute('data-pick'), true);
      const t = $('#medidas'); if (t) t.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
    }));
  });
  /* la animación .breathe vive ahora en styles.css */

  /* ---------- S6: catálogo ---------- */
  const cards = [];
  const state = { tab: 'moto', cat: 'Todas', q: '' };
  const STRIPS = {
    moto: 'Juego de 4 piezas $1,390 · Par de 2 piezas (una llanta) $690. Cada llanta usa 2 corbatas.',
    auto: 'Precios por juego de 4 piezas. Combinaciones: se cobra la variante de mayor precio.',
    motocoche: 'R8 y R10 especiales: $990 el juego de 4. Precio de 2 piezas: consúltalo.'
  };
  let setTab = function () {};
  safe(function () {
    const grid = $('#cards'); if (!grid) return;
    const tabsEl = $('#tabs'), ind = $('.tab-ind', tabsEl), chipsEl = $('#chips');
    const strip = $('#strip'), count = $('#count'), empty = $('#empty'), q = $('#q');

    PRODUCTOS.forEach((p) => {
      const el = document.createElement('article');
      el.className = 'card'; el.hidden = true;
      el.style.setProperty('--h', p.h || 4.4);
      let price, pr2 = '';
      if (p.t === 'moto') { price = '$1,390 MXN · juego 4 pzas'; pr2 = '<small>Par de 2 piezas: $690 MXN</small>'; }
      else if (p.t === 'motocoche') { price = '$990 MXN · juego 4 pzas'; pr2 = '<small>2 piezas: consúltalo</small>'; }
      else price = '$' + fmt(p.p) + ' MXN · juego 4 pzas';
      const alt = p.h ? 'Altura ' + p.h + ' cm' + (p.ref ? '*' : '') : 'Altura por confirmar contigo';
      const msg = 'Hola, me interesa la corbata cara blanca para rin R' + p.r + ' (' + p.v + ') para ' + TIPO[p.t] + ': ' + price.replace(' · juego 4 pzas', ', juego de 4 piezas') + '. ¿Me confirmas existencia?';
      el.innerHTML = '<div class="ill">' + wheelSVG(p) + '</div>' +
        '<div class="rin">R' + p.r + '</div>' +
        '<div class="vr">' + p.v + '</div>' +
        '<div class="alt"><span>' + alt + '</span><span class="ruler"><i></i></span></div>' +
        '<div class="pr">' + price + pr2 + '</div>' +
        (p.n ? '<p class="nt">' + p.n + '</p>' : '') +
        '<a class="btn btn-red" data-wa data-wa-msg="' + msg.replace(/"/g, '&quot;') + '" href="#contacto" target="_blank" rel="noopener">Lo quiero en mi rin</a>';
      grid.appendChild(el);
      bindWa(el);
      cards.push({ el, p });
      observe(el);
      if (fine) {
        el.addEventListener('pointermove', (e) => {
          const r = el.getBoundingClientRect();
          el.style.setProperty('--ry', (((e.clientX - r.left) / r.width) - 0.5) * 12 + 'deg');
          el.style.setProperty('--rx', -(((e.clientY - r.top) / r.height) - 0.5) * 12 + 'deg');
        });
        el.addEventListener('pointerleave', () => { el.style.setProperty('--ry', '0deg'); el.style.setProperty('--rx', '0deg'); });
      }
    });

    function norm(s) { return s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''); }
    function match(p) {
      if (p.t !== state.tab) return false;
      if (state.cat !== 'Todas' && p.cat !== state.cat) return false;
      if (state.q) {
        const d = state.q.replace(/[^0-9]/g, '');
        if (d) return String(p.r).indexOf(d) === 0;
        return norm(p.v + ' ' + p.cat).indexOf(norm(state.q)) !== -1;
      }
      return true;
    }
    let pendT = null, pendRun = null;
    function update(animate) {
      if (pendT) { clearTimeout(pendT); pendT = null; if (pendRun) pendRun(); }
      const show = new Set(cards.filter((c) => match(c.p)).map((c) => c.el));
      const cur = cards.map((c) => c.el).filter((e) => !e.hidden);
      const leaving = cur.filter((e) => !show.has(e));
      const entering = cards.map((c) => c.el).filter((e) => show.has(e) && e.hidden);
      const stay = cur.filter((e) => show.has(e));
      const first = new Map(stay.map((e) => [e, e.getBoundingClientRect()]));
      const anims = [];
      const finish = function () {
        anims.forEach((a) => a.cancel());
        leaving.forEach((e) => { e.hidden = true; });
        entering.forEach((e) => { e.hidden = false; });
        if (animate && !reduced && e0()) {
          stay.forEach((e) => {
            const a = first.get(e), b = e.getBoundingClientRect(), dx = a.left - b.left, dy = a.top - b.top;
            if (dx || dy) e.animate([{ translate: dx + 'px ' + dy + 'px' }, { translate: '0 0' }], { duration: 450, easing: 'cubic-bezier(.2,.8,.2,1)' });
          });
          entering.forEach((e) => e.animate([{ opacity: 0, scale: 0.96 }, { opacity: 1, scale: 1 }], { duration: 450, easing: 'cubic-bezier(.2,.8,.2,1)', delay: 50 }));
        }
        geoReveal();
        pendT = null; pendRun = null;
      };
      function e0() { return typeof Element.prototype.animate === 'function'; }
      count.textContent = 'Mostrando ' + show.size + ' de ' + PRODUCTOS.length + ' variantes';
      empty.hidden = show.size > 0;
      if (animate && !reduced && leaving.length && e0()) {
        leaving.forEach((e) => anims.push(e.animate([{ opacity: 1, scale: 1 }, { opacity: 0, scale: 0.96 }], { duration: 180, fill: 'forwards' })));
        pendRun = finish; pendT = setTimeout(finish, 190);
      } else finish();
    }
    function buildChips() {
      const order = ['Todas', 'Blanca', 'Bicolor', 'Slim', 'Big Face', 'Especial'];
      const have = new Set(PRODUCTOS.filter((p) => p.t === state.tab).map((p) => p.cat));
      chipsEl.innerHTML = '';
      order.filter((c) => c === 'Todas' || have.has(c)).forEach((c) => {
        const b = document.createElement('button');
        b.type = 'button'; b.textContent = c; b.setAttribute('aria-pressed', String(c === state.cat));
        b.addEventListener('click', () => { state.cat = c; $$('button', chipsEl).forEach((x) => x.setAttribute('aria-pressed', String(x === b))); update(true); });
        chipsEl.appendChild(b);
      });
    }
    function moveInd() {
      const b = $('[aria-selected="true"]', tabsEl); if (!b || !ind) return;
      ind.style.left = b.offsetLeft + 'px'; ind.style.width = b.offsetWidth + 'px';
    }
    setTab = function (t, animate) {
      state.tab = t; state.cat = 'Todas';
      $$('button', tabsEl).forEach((b) => b.setAttribute('aria-selected', String(b.getAttribute('data-tab') === t)));
      strip.textContent = STRIPS[t];
      buildChips(); moveInd(); update(!!animate);
    };
    $$('button', tabsEl).forEach((b) => b.addEventListener('click', () => setTab(b.getAttribute('data-tab'), true)));
    q.addEventListener('input', () => { state.q = q.value.trim(); update(true); });
    window.addEventListener('resize', moveInd, { passive: true });
    window.addEventListener('load', moveInd);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(moveInd);
    setTab('moto', false);
    ind.style.transition = 'none'; moveInd(); void ind.offsetWidth; ind.style.transition = '';
  });

  /* ---------- S7: combinador ---------- */
  safe(function () {
    const veh = $('#cVeh'); if (!veh) return;
    const sF = $('#cFront'), sR = $('#cRear'), one = $('#cOne'), oneW = $('#cOneWrap');
    const wF = $('#cwF'), wR = $('#cwR'), priceEl = $('#cPrice'), noteEl = $('#cNote'), cta = $('#cCta');
    const DEF = { moto: [4, 5], auto: [13, 14], motocoche: [0, 1] };
    let list = [], curPrice = 1390;
    const label = (p) => 'R' + p.r + ' ' + p.v + (p.h ? ' · ' + p.h + ' cm' : '');
    function mount(el, id, p) { const t = document.createElement('div'); t.innerHTML = wheelSVG(p, { id }); el.replaceWith(t.firstChild); return $('#' + id); }
    let svgF = mount(wF, 'cwF', PRODUCTOS[0]), svgR = mount(wR, 'cwR', PRODUCTOS[0]);
    svgF._w = svgR._w = PRODUCTOS[0].h * 3.6;
    function paint(svg, p, animate) {
      const toW = p.h ? p.h * 3.6 : 15.8, fromW = svg._w || toW;
      const O = $('.rO', svg), I = $('.rI', svg);
      const c0 = COL[p.c.charAt(0)], c1 = COL[p.c.charAt(1) || p.c.charAt(0)];
      O.setAttribute('stroke', c0); I.setAttribute('stroke', c1);
      [O, I].forEach((c) => { if (p.h) c.removeAttribute('stroke-dasharray'); else c.setAttribute('stroke-dasharray', '4 4'); });
      const apply = (w) => {
        const g = bandGeom(w);
        O.setAttribute('r', g.ro.toFixed(2)); O.setAttribute('stroke-width', g.sw.toFixed(2));
        I.setAttribute('r', g.ri.toFixed(2)); I.setAttribute('stroke-width', g.sw.toFixed(2));
      };
      svg._w = toW;
      if (!animate || reduced) { apply(toW); return; }
      const t0 = performance.now(); svg._tw = t0;
      (function step(now) {
        if (svg._tw !== t0) return;
        const k = ease(clamp((now - t0) / 600));
        apply(fromW + (toW - fromW) * k);
        if (k < 1) requestAnimationFrame(step);
      })(t0);
    }
    function fill(sel, sel0) {
      sel.innerHTML = list.map((p, i) => '<option value="' + i + '">' + label(p) + '</option>').join('');
      sel.value = String(sel0);
    }
    function setPrice(val, animate) {
      const from = curPrice;
      if (val == null) { priceEl.innerHTML = 'Consúltalo'; curPrice = 0; return; }
      const show = (n) => { priceEl.innerHTML = '$' + fmt(Math.round(n)) + ' <small>MXN</small>'; };
      curPrice = val;
      if (!animate || reduced || !from) { show(val); return; }
      const t0 = performance.now();
      (function step(now) {
        if (curPrice !== val) return;
        const k = ease(clamp((now - t0) / 500));
        show(from + (val - from) * k);
        if (k < 1) requestAnimationFrame(step);
      })(t0);
    }
    function refresh(animate) {
      const t = veh.value, f = list[+sF.value], r = list[+sR.value];
      const isOne = t === 'moto' && one.checked;
      oneW.hidden = t !== 'moto';
      sR.disabled = isOne;
      svgR.style.opacity = isOne ? '.3' : '1';
      paint(svgF, f, animate); paint(svgR, isOne ? f : r, animate);
      let price, note;
      if (t === 'moto') { price = isOne ? 690 : 1390; note = isOne ? 'Par de 2 piezas para una llanta.' : 'Juego de 4 piezas, aunque las medidas sean distintas.'; }
      else if (t === 'auto') { price = Math.max(f.p, r.p); note = 'Juego de 4 piezas · se cobra la variante de mayor precio.'; }
      else { price = 990; note = 'R8 y R10 especiales: juego de 4 piezas. El precio de 2 piezas se consulta.'; }
      setPrice(price, animate); noteEl.textContent = note;
      const msg = isOne
        ? 'Hola, quiero un par de corbatas (2 piezas) para mi ' + TIPO[t] + ': ' + label(f) + ' (estimado $' + fmt(price) + '). ¿Me confirmas compatibilidad y existencias?'
        : 'Hola, quiero armar un juego para mi ' + TIPO[t] + ': delantera ' + label(f) + ', trasera ' + label(r) + ' (estimado $' + fmt(price) + '). ¿Me confirmas compatibilidad y existencias?';
      cta.setAttribute('data-wa-msg', msg); bindWa(cta.parentNode);
    }
    function loadType(initial) {
      const t = veh.value;
      list = PRODUCTOS.filter((p) => p.t === t);
      const d = DEF[t]; fill(sF, d[0]); fill(sR, d[1]);
      if (t !== 'moto') one.checked = false;
      refresh(!initial);
    }
    veh.addEventListener('change', () => loadType(false));
    sF.addEventListener('change', () => refresh(true));
    sR.addEventListener('change', () => refresh(true));
    one.addEventListener('change', () => refresh(true));
    loadType(true);
  });

  /* ---------- S8: foto, sello, comunidad ---------- */
  safe(function () {
    const t = $('.seal text');
    if (t) { t.setAttribute('textLength', String(Math.round(2 * Math.PI * 78 * 0.985))); t.setAttribute('lengthAdjust', 'spacing'); }
  });

  /* ---------- S9: bento ---------- */
  safe(function () {
    if (!fine) return;
    $$('.bc').forEach((c) => {
      c.addEventListener('pointermove', (e) => {
        const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        c.style.setProperty('--mx', (x * 100).toFixed(1) + '%'); c.style.setProperty('--my', (y * 100).toFixed(1) + '%');
        c.style.setProperty('--ry', ((x - 0.5) * 10).toFixed(2) + 'deg'); c.style.setProperty('--rx', (-(y - 0.5) * 10).toFixed(2) + 'deg');
      });
      c.addEventListener('pointerleave', () => { c.style.setProperty('--rx', '0deg'); c.style.setProperty('--ry', '0deg'); });
    });
  });

  /* ---------- S11: cuidados (scroll horizontal) ---------- */
  const hs = $('#hs'), hsTrack = $('#hsTrack');
  let hsOver = 0;
  function hsSetup() {
    if (!hs || !hsTrack) return;
    const pin = window.innerWidth >= 1024 && !reduced;
    hs.classList.toggle('pinned', pin);
    if (pin) {
      hsTrack.style.transform = '';
      hsOver = Math.max(0, hsTrack.scrollWidth + 80 - window.innerWidth);
      hs.style.setProperty('--hh', Math.round(hsOver + window.innerHeight) + 'px');
    } else { hs.style.removeProperty('--hh'); hs.style.removeProperty('--tx'); hsOver = 0; }
  }
  safe(function () {
    hsSetup();
    window.addEventListener('resize', hsSetup, { passive: true });
    window.addEventListener('load', hsSetup);
    const view = $('.hs-view'), dots = $$('#hsDots i');
    if (view) view.addEventListener('scroll', () => {
      const max = view.scrollWidth - view.clientWidth; if (max <= 0) return;
      const idx = Math.round(view.scrollLeft / max * (dots.length - 1));
      dots.forEach((d, i) => d.classList.toggle('on', i === idx));
    }, { passive: true });
  });

  /* ---------- FAQ animado ---------- */
  safe(function () {
    const ds = $$('#faqList details');
    function close(d) {
      if (!d.open) return;
      if (reduced) { d.open = false; return; }
      d.classList.add('closing');
      setTimeout(() => { d.open = false; d.classList.remove('closing'); }, 460);
    }
    ds.forEach((d) => {
      $('summary', d).addEventListener('click', (e) => {
        e.preventDefault();
        if (d.open && !d.classList.contains('closing')) { close(d); return; }
        ds.forEach((o) => { if (o !== d) close(o); });
        d.classList.remove('closing');
        if (d.open) return;
        d.classList.add('pre'); d.open = true; void d.offsetHeight;
        setTimeout(() => d.classList.remove('pre'), 30);
      });
    });
  });

  /* ---------- Contacto: formulario → WhatsApp ---------- */
  safe(function () {
    const f = $('#ctForm'); if (!f) return;
    const err = $('#formErr'), sec = $('#contacto');
    f.addEventListener('focusin', () => sec.classList.add('focus'));
    f.addEventListener('focusout', () => sec.classList.remove('focus'));
    f.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!hasWA) return;
      const v = (n) => (f.elements[n] && f.elements[n].value || '').trim();
      $$('.bad', f).forEach((x) => x.classList.remove('bad'));
      const miss = [];
      if (!v('nombre')) { miss.push('tu nombre'); f.elements.nombre.classList.add('bad'); }
      if (!v('vehiculo')) { miss.push('tu vehículo'); f.elements.vehiculo.classList.add('bad'); }
      if (v('cp') && !/^\d{5}$/.test(v('cp'))) { miss.push('un código postal de 5 dígitos'); f.elements.cp.classList.add('bad'); }
      if (miss.length) {
        err.hidden = false; err.textContent = 'Revisa ' + miss.join(' y ') + ' para continuar.';
        const b = $('.bad', f); if (b) b.focus();
        return;
      }
      err.hidden = true;
      const lines = ['Hola, quiero corbatas cara blanca.', 'Nombre: ' + v('nombre'), 'Vehículo: ' + v('vehiculo')];
      if (v('modelo')) lines.push('Marca, modelo y año: ' + v('modelo'));
      if (v('delantera')) lines.push('Medida delantera: ' + v('delantera'));
      if (v('trasera')) lines.push('Medida trasera: ' + v('trasera'));
      const pz = f.querySelector('input[name="piezas"]:checked'); if (pz) lines.push('Cantidad: ' + pz.value);
      if (v('cp')) lines.push('Código postal: ' + v('cp'));
      if (v('comentarios')) lines.push('Comentarios: ' + v('comentarios'));
      lines.push('¿Me ayudas a confirmar mi medida y existencia?');
      const url = waLink(lines.join('\n'));
      const w = window.open(url, '_blank', 'noopener');
      if (!w) window.location.href = url;
    });
  });

  /* ---------- Header, menú, WhatsApp flotante, año ---------- */
  safe(function () {
    const burger = $('#burger'), sheet = $('#sheet');
    function setMenu(open) {
      sheet.classList.toggle('open', open); doc.classList.toggle('menu-open', open);
      burger.setAttribute('aria-expanded', String(open)); sheet.setAttribute('aria-hidden', String(!open));
      burger.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
    }
    burger.addEventListener('click', () => setMenu(!sheet.classList.contains('open')));
    $$('a', sheet).forEach((a) => a.addEventListener('click', () => setMenu(false)));
    window.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });
    window.addEventListener('resize', () => { if (window.innerWidth >= 900) setMenu(false); }, { passive: true });
    const y = $('#year'); if (y) y.textContent = new Date().getFullYear();
    const fl = $('#waFloat');
    if (fl && hasWA) {
      setTimeout(() => { fl.classList.add('tip'); setTimeout(() => fl.classList.remove('tip'), 6000); }, 6000);
      fl.addEventListener('click', () => fl.classList.remove('tip'));
    }
  });

  /* ---------- Orquestador de scroll ---------- */
  const el = {
    hdr: $('#hdr'), hero: $('#inicio'), copy: $('.hero-copy'), ws: $('#wheelScale'), wheelSvg: $('#wheelWrap .wheel'),
    manif: $('[data-manifesto]'), panels: $('#panels'), scrub: $('#como'), steps: $$('#steps .step'),
    sRed: $('#scrubRed'), sWhite: $('#scrubWhite'), sRing: $('#scrubRing'), sRim: $('#scrubRim'),
    photo: $('#photo'), pars: $$('[data-par]')
  };
  if (reduced) {
    safe(function () {
      el.steps.forEach((s) => s.classList.add('is-on'));
      if (el.photo) el.photo.style.setProperty('--rp-js', '1');
    });
  }
  let lastStep = -1, lastManif = -1;
  function onScroll() {
    const y = window.scrollY, vh = window.innerHeight;
    safe(function () {
      const max = document.documentElement.scrollHeight - vh;
      doc.style.setProperty('--scroll', max > 0 ? (y / max).toFixed(4) : 0);
      if (el.hdr) el.hdr.classList.toggle('small', y > 80);
    });
    safe(function () {
      if (!el.hero || reduced || y > vh * 1.6) return;
      const p = clamp(y / (el.hero.offsetHeight * 0.9));
      if (el.ws) el.ws.style.transform = 'translateY(' + (p * 60).toFixed(1) + 'px) scale(' + (1 + 0.25 * p).toFixed(3) + ')';
      if (el.wheelSvg) el.wheelSvg.style.transform = 'rotate(' + (p * 140).toFixed(1) + 'deg)';
      if (el.copy) { el.copy.style.opacity = (1 - p * 1.15).toFixed(3); el.copy.style.transform = 'translateY(' + (-p * 50).toFixed(1) + 'px)'; }
    });
    safe(function () {
      if (!manifWords.length || reduced) return;
      const r = el.manif.getBoundingClientRect();
      const p = clamp((vh * 0.85 - r.top) / (r.height + vh * 0.4));
      const idx = Math.floor(p * (manifWords.length + 1));
      if (idx === lastManif) return; lastManif = idx;
      manifWords.forEach((w, i) => w.classList.toggle('on', i < idx));
    });
    safe(function () {
      if (!el.panels || reduced) return;
      const r = el.panels.getBoundingClientRect();
      if (r.bottom < -100 || r.top > vh + 100) return;
      const p = clamp((vh - r.top) / (vh + r.height));
      panelWheels.forEach((w) => { w.el.style.transform = 'rotate(' + (w.dir * p * 220).toFixed(1) + 'deg)'; });
    });
    safe(function () {
      if (!el.scrub || reduced) return;
      const r = el.scrub.getBoundingClientRect();
      if (r.bottom < -50 || r.top > vh + 50) return;
      const total = r.height - vh;
      const p = total > 0 ? clamp(-r.top / total) : 1;
      const d = (1 - clamp(p / 0.8)).toFixed(4);
      el.sRed.style.strokeDashoffset = d; el.sWhite.style.strokeDashoffset = d;
      el.sRing.style.transform = 'rotate(' + (p * 240).toFixed(1) + 'deg)';
      const lit = clamp((p - 0.55) / 0.3);
      el.sRim.style.opacity = (0.35 + 0.65 * lit).toFixed(3);
      el.sRim.style.filter = lit > 0.9 ? 'drop-shadow(0 0 14px rgba(255,255,255,.55))' : 'none';
      const s = p < 0.33 ? 0 : (p < 0.66 ? 1 : 2);
      if (s !== lastStep) { lastStep = s; el.steps.forEach((x, i) => x.classList.toggle('is-on', i === s)); }
    });
    safe(function () {
      if (!el.photo || reduced) return;
      const r = el.photo.getBoundingClientRect();
      if (r.bottom < -50 || r.top > vh + 50) return;
      el.photo.style.setProperty('--rp-js', ease(clamp((vh * 0.95 - r.top) / (vh * 0.62))).toFixed(3));
    });
    safe(function () {
      if (reduced) return;
      el.pars.forEach((n) => {
        const r = n.parentNode.getBoundingClientRect();
        if (r.bottom < -200 || r.top > vh + 200) return;
        n.style.transform = 'translate3d(0,' + ((r.top + r.height / 2 - vh / 2) * parseFloat(n.getAttribute('data-par'))).toFixed(1) + 'px,0)';
      });
    });
    safe(function () {
      if (!hs || !hs.classList.contains('pinned')) return;
      const r = hs.getBoundingClientRect();
      const total = hs.offsetHeight - vh;
      const p = total > 0 ? clamp(-r.top / total) : 0;
      hs.style.setProperty('--tx', (-p * hsOver).toFixed(1) + 'px');
    });
    geoReveal();
  }
  let ticking = false;
  function req() { if (ticking) return; ticking = true; requestAnimationFrame(() => { ticking = false; onScroll(); }); }
  window.addEventListener('scroll', req, { passive: true });
  window.addEventListener('resize', () => { hsSetup(); req(); }, { passive: true });
  window.addEventListener('load', () => { hsSetup(); req(); setTimeout(geoReveal, 300); });
  onScroll();

  /* ---------- Bucle: velocidad de scroll → giro y cinta ---------- */
  safe(function () {
    if (reduced) return;
    let lastY = window.scrollY, vel = 0, lastRate = 1;
    const rim = $('#heroRim');
    const rimAnim = () => (rim && rim.getAnimations && rim.getAnimations()[0]) || null;
    (function loop() {
      const y = window.scrollY, d = Math.min(Math.abs(y - lastY), 90);
      lastY = y; vel += (d - vel) * 0.1;
      const rate = 1 + Math.min(vel * 0.18, 5);
      if (Math.abs(rate - lastRate) > 0.02) {
        lastRate = rate;
        const a = rimAnim(); if (a && a.updatePlaybackRate) a.updatePlaybackRate(rate);
        tapeTracks.forEach((t) => { const ta = t.getAnimations && t.getAnimations()[0]; if (ta && ta.updatePlaybackRate) ta.updatePlaybackRate(rate); });
      }
      requestAnimationFrame(loop);
    })();
  });

  /* ---------- Respaldos de revelado ---------- */
  setTimeout(function () { geoReveal(); }, 2000);
  setTimeout(function () { geoReveal(); }, 4000);
  setTimeout(function () { geoReveal(); if (document.readyState === 'complete') { /* nada pendiente visible */ } }, 6500);
  // Último recurso: si tras 9 s algo visible sigue oculto, se muestra todo.
  setTimeout(function () {
    const vh = window.innerHeight;
    pending.forEach((e) => { const r = e.getBoundingClientRect(); if (r.height > 0 && r.top < vh * 3) reveal(e); });
  }, 9000);
  window.addEventListener('pageshow', function () { geoReveal(); });
  if (reduced) revealAllNow();
})();
