/* Mila Stone portfolio — router, home gallery engine, intro, menu, inner pages. */
(function () {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const pad2 = n => String(n).padStart(2, '0');
  const REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const EXPO = 'cubic-bezier(.19,1,.22,1)';
  const expoOut = t => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t));

  const FILTERS = ['CGI', 'Still life', 'Campaign', 'Art direction'];
  const P = [
    { id: 'halo', slug: 'halo-drop', title: 'Halo Drop', client: 'Lumen Water', year: '2026', role: 'Art direction, 3D', tools: 'Houdini, Octane', tags: ['CGI', 'Campaign'],
      sum: 'A floating glass drop that became the visual seed for a water brand launch.',
      body: ['Lumen Water wanted a launch that felt as clean as the product. No splashes, no models, no stock water. The brief was one sentence: make purity visible.', 'We started from a single image: a drop of glass hanging in grey air, with dark bubbles caught inside. Every other piece of the campaign grew from that frame.'] },
    { id: 'moss', slug: 'moss-study', title: 'Moss Study', client: 'Field Notes', year: '2026', role: 'Art direction, Photography', tools: 'Macro lens, Capture One', tags: ['Still life', 'Art direction'],
      sum: 'A slow macro series on moss, shot as if each patch were a landscape.',
      body: ['Field Notes asked for a seasonal cover story with no people and no products in it. We spent three days on a forest floor with a macro lens and a spray bottle.', 'The final edit treats each clump as terrain: ridgelines, valleys and weather, all within a hand\u2019s width.'] },
    { id: 'deep', slug: 'deep-field', title: 'Deep Field', client: 'Orbit Labs', year: '2025', role: 'Identity, 3D', tools: 'Cinema 4D, Redshift', tags: ['CGI', 'Art direction'],
      sum: 'A refracting crystal identity for a research lab that studies light.',
      body: ['Orbit Labs builds optical instruments, so the identity had to behave like one. We modelled a single faceted form and let it bend everything placed behind it.', 'The result is a system of stills where colour is never painted on, only refracted.'] },
    { id: 'soft', slug: 'soft-serve', title: 'Soft Serve', client: 'Rally Club', year: '2025', role: 'Still life, Campaign', tools: 'Houdini, Octane', tags: ['Still life', 'Campaign'],
      sum: 'A tennis ball made of candy floss for a club that takes play seriously.',
      body: ['Rally Club is a members\u2019 court with a sense of humour. The campaign swaps felt for sugar and keeps everything else straight-faced.', 'One object, one colour, one seam. The fuzz alone took two weeks of grooming.'] },
    { id: 'prism', slug: 'prism', title: 'Prism', client: 'Halde Jewellery', year: '2025', role: 'Still life, 3D', tools: 'Blender, Cycles', tags: ['Still life'],
      sum: 'Iridescent crystal studies for a jewellery house\u2019s autumn line.',
      body: ['Halde cuts stones by hand, and wanted imagery that showed the cut rather than the sparkle.', 'We lit a single crystal against black and let dispersion do the colouring.'] },
    { id: 'chair', slug: 'grass-chair', title: 'Grass Chair', client: 'Moss & Oak', year: '2025', role: 'Set design, Art direction', tools: 'Set build, Phase One', tags: ['Still life', 'Art direction'],
      sum: 'One chair, one hill, one very patient gardener.',
      body: ['Moss & Oak make outdoor furniture meant to be left outside. So we left it outside, on a hill we built for the purpose.', 'The set was grown over five weeks and photographed in a single morning.'] },
    { id: 'chrome', slug: 'liquid-chrome', title: 'Liquid Chrome', client: 'Sonic Forms', year: '2024', role: 'Motion, 3D', tools: 'Houdini, Redshift', tags: ['CGI'],
      sum: 'Metal that moves like sound, made for a speaker launch film.',
      body: ['Sonic Forms wanted to show a waveform without drawing a line. We simulated a chrome surface driven by the product\u2019s own frequency response.', 'Every ripple in the film is a real measurement, played back as metal.'] },
    { id: 'facade', slug: 'facade', title: 'Facade', client: 'Plan Office', year: '2024', role: 'Editorial', tools: 'Cinema 4D, Photoshop', tags: ['Art direction'],
      sum: 'A monochrome study of perforated skins for an architecture annual.',
      body: ['Plan Office publishes one printed annual a year. For this issue we drew twelve imaginary facades from a single dot.', 'The pattern scales, bends and thins, but never changes shape.'] },
    { id: 'ice', slug: 'ice-grid', title: 'Ice Grid', client: 'Frost & Co', year: '2024', role: '3D, Campaign', tools: 'Houdini, Octane', tags: ['CGI', 'Campaign'],
      sum: 'A wall of perfect ice for a drinks brand that sells the cold.',
      body: ['Frost & Co make clear ice for bars. The campaign stacks it, endlessly, like tiles.', 'Each cube is slightly different, which is exactly what makes the grid feel real.'] },
    { id: 'iron', slug: 'iron-bloom', title: 'Iron Bloom', client: 'Ferro Studio', year: '2024', role: 'Still life', tools: 'Ferrofluid, Phase One', tags: ['Still life', 'Art direction'],
      sum: 'Magnetic flowers that only hold their shape for a few seconds.',
      body: ['Ferro Studio works with magnets. We built a small rig, poured iron filings and waited for the bloom.', 'Nothing in the series is rendered. It is all timing.'] },
    { id: 'vessel', slug: 'silver-vessel', title: 'Silver Vessel', client: 'Kiln House', year: '2023', role: 'Product CGI', tools: 'Blender, Substance', tags: ['CGI'],
      sum: 'A hammered silver vase, rendered before it was ever cast.',
      body: ['Kiln House needed launch imagery months before the first piece left the workshop.', 'We rebuilt the hammer marks one by one from the maker\u2019s test plates.'] },
    { id: 'signal', slug: 'signal', title: 'Signal', client: 'Pulse Audio', year: '2023', role: 'Identity, 3D', tools: 'Cinema 4D, X-Particles', tags: ['CGI', 'Art direction'],
      sum: 'A sphere of points that listens, for an audio company\u2019s rebrand.',
      body: ['Pulse Audio wanted a mark that could react to sound without becoming an equaliser.', 'The sphere is made of a few thousand points, each one nudged by what it hears.'] }
  ];
  const tagMatch = (p, f) => f < 0 || p.tags.includes(FILTERS[f]);

  /* ---------- shared fragments ---------- */
  const header = () => `
    <header class="hdr ui">
      <a class="logo" href="#home">Mila Stone</a>
      <div class="hinfo a"><span>Art direction &amp; 3D</span><span>Copenhagen, DK</span></div>
      <div class="hinfo b"><span>55.6761° N</span><span>12.5683° E</span></div>
      <div class="hinfo c"><span class="clock">00:00:00</span><span class="tz">CET, UTC+1</span></div>
    </header>`;
  const footer = () => `
    <footer class="ftr fade">
      <div class="main">
        <div><div class="label"><i class="sq dim"></i>Contact</div><a class="mail ul" href="mailto:hello@milastone.studio">hello@milastone.studio</a></div>
        <div><div class="label">Social</div><a class="ul" href="https://instagram.com" target="_blank" rel="noopener">Instagram</a><a class="ul" href="https://behance.net" target="_blank" rel="noopener">Behance</a><a class="ul" href="https://linkedin.com" target="_blank" rel="noopener">LinkedIn</a><a class="ul" href="https://are.na" target="_blank" rel="noopener">Are.na</a></div>
        <div><div class="label">Studio</div><span>Copenhagen, DK</span><span>55.6761° N</span><span>12.5683° E</span></div>
        <div><div class="label">Availability</div><span>From February 2027</span><span class="muted">2 projects per quarter</span></div>
      </div>
      <div class="base"><span>© 2026 Mila Stone</span><span>Art direction &amp; 3D, Copenhagen</span><span>Template by Nurmukhammad</span></div>
    </footer>`;
  const rise = text => {
    let i = 0;
    return text.split(' ').map(w => `<span class="rise">${Array.from(w).map(ch => `<span style="--i:${i++}">${esc(ch)}</span>`).join('')}</span>`).join(' ');
  };

  /* ---------- clock (Copenhagen) ---------- */
  function tick() {
    let time, tz = 'CET, UTC+1';
    try {
      const d = new Date();
      time = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Copenhagen', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false }).format(d);
      const name = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Copenhagen', timeZoneName: 'short' }).format(d);
      if (/\+2|CEST/.test(name)) tz = 'CEST, UTC+2';
    } catch (e) { time = new Date().toTimeString().slice(0, 8); }
    $$('.clock').forEach(el => (el.textContent = time));
    $$('.tz').forEach(el => (el.textContent = tz));
  }
  setInterval(tick, 1000);

  /* ---------- grain that drifts with the pointer and glows around it ---------- */
  (function grain() {
    const size = 220, cv = document.createElement('canvas');
    cv.width = cv.height = size;
    const c = cv.getContext('2d');
    let s = 7;
    const r = () => ((s = (s * 1664525 + 1013904223) >>> 0), s / 4294967296);
    c.fillStyle = '#fff';
    for (let i = 0, n = Math.round(size * size * 0.5 * 0.06); i < n; i++) {
      const x = (r() * size) | 0, y = (r() * size) | 0, big = r() < 0.12;
      c.globalAlpha = big ? 0.25 + r() * 0.25 : 0.15 + r() * 0.6;
      c.fillRect(x, y, big ? 2 : 1, big ? 2 : 1);
    }
    const url = `url(${cv.toDataURL('image/png')})`;
    const g1 = $('.grain .g1'), g2 = $('.grain .g2');
    g1.style.backgroundImage = g2.style.backgroundImage = url;
    if (REDUCED || matchMedia('(hover: none)').matches) return;
    const DRIFT = 10, GLOW = 280, OFF = 12;
    let raf = 0, tx = 0, ty = 0, x = 0, y = 0, px = -9999, py = -9999, gx = -9999, gy = -9999, on = 0, onT = 0;
    const step = () => {
      raf = 0;
      x += (tx - x) * 0.08; y += (ty - y) * 0.08;
      gx = gx < -9000 ? px : gx + (px - gx) * 0.18;
      gy = gy < -9000 ? py : gy + (py - gy) * 0.18;
      on += (onT - on) * 0.1;
      g1.style.transform = g2.style.transform = `translate3d(${x.toFixed(2)}px,${y.toFixed(2)}px,0)`;
      const m = `radial-gradient(circle ${GLOW}px at ${(gx - x + OFF).toFixed(1)}px ${(gy - y + OFF).toFixed(1)}px,#000 0%,rgba(0,0,0,.35) 45%,transparent 100%)`;
      g2.style.maskImage = m; g2.style.webkitMaskImage = m;
      g2.style.opacity = (on * 0.45).toFixed(3);
      if (Math.abs(tx - x) > 0.05 || Math.abs(ty - y) > 0.05 || Math.abs(px - gx) > 0.3 || Math.abs(py - gy) > 0.3 || Math.abs(onT - on) > 0.005) raf = requestAnimationFrame(step);
    };
    const kick = () => { if (!raf) raf = requestAnimationFrame(step); };
    addEventListener('pointermove', e => {
      px = e.clientX; py = e.clientY;
      tx = -(px / innerWidth - 0.5) * 2 * DRIFT; ty = -(py / innerHeight - 0.5) * 2 * DRIFT;
      onT = 1; kick();
    }, { passive: true });
    document.documentElement.addEventListener('pointerleave', () => { onT = 0; tx = ty = 0; kick(); });
  })();

  /* ---------- letter scramble for filter labels ---------- */
  const ABC = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  function scramble(el) {
    if (REDUCED || el._scr) return;
    const text = el.dataset.text || (el.dataset.text = el.textContent);
    const chars = Array.from(text), stepMs = Math.max(30, Math.min(90, 700 / chars.length)), t0 = performance.now();
    el.style.display = 'inline-block'; el.style.width = el.offsetWidth + 'px'; el.style.whiteSpace = 'pre';
    let last = 0;
    const run = now => {
      const t = now - t0;
      if (now - last > 60) {
        last = now;
        el.textContent = chars.map((ch, i) => {
          if (ch.trim() === '' || t > 220 + i * stepMs) return ch;
          if (Math.random() < 0.12) return '\u00a0';
          const r = ABC[(Math.random() * 26) | 0];
          return ch === ch.toLowerCase() ? r.toLowerCase() : r;
        }).join('');
      }
      if (t < 220 + chars.length * stepMs + 60) el._scr = requestAnimationFrame(run);
      else { el.textContent = text; el.style.width = ''; el._scr = 0; }
    };
    el._scr = requestAnimationFrame(run);
  }

  /* ---------- bubble packing: biggest in the middle, the rest hug it ---------- */
  const SIZES = [0.36, 0.22, 0.205, 0.19, 0.18, 0.17, 0.16, 0.15, 0.14, 0.13, 0.12, 0.11];
  function pack(diams, w, h, gap) {
    const cx = w / 2, cy = h / 2, lim = Math.min(w, h) / 2, m = Math.max(w, h), sx = m / w, sy = m / h, out = [];
    for (let i = 0; i < diams.length; i++) {
      const r = diams[i] / 2;
      if (!i) { out.push({ x: cx, y: cy, r }); continue; }
      let best = null, bestD = Infinity;
      for (const o of out)
        for (let a = 0; a < 360; a += 6) {
          const th = ((a + i * 23) * Math.PI) / 180, d = o.r + r + gap, x = o.x + Math.cos(th) * d, y = o.y + Math.sin(th) * d;
          if (x - r < 0 || x + r > w || y - r < 0 || y + r > h || Math.hypot(x - cx, y - cy) + r > lim) continue;
          if (out.some(q => (q.x - x) ** 2 + (q.y - y) ** 2 < (q.r + r + gap - 0.5) ** 2)) continue;
          const dd = ((x - cx) * sx) ** 2 + ((y - cy) * sy) ** 2;
          if (dd < bestD) { bestD = dd; best = { x, y, r }; }
        }
      if (!best) return null;
      out.push(best);
    }
    return out;
  }
  function fit(n, w, h, gap) {
    if (!n || w <= 0 || h <= 0) return [];
    const m = Math.min(w, h);
    let k = 1;
    for (let t = 0; t < 14; t++) {
      const res = pack(Array.from({ length: n }, (_, i) => Math.max(24, Math.round(m * SIZES[Math.min(i, SIZES.length - 1)] * k))), w, h, gap);
      if (res) return res;
      k *= 0.92;
    }
    return [];
  }

  /* ---------- home gallery ---------- */
  let introDone = false;
  function Home(root) {
    const gal = $('.gal', root), orbit = $('.orbit', root), frame = $('.frame', root), tag = $('.tag', root);
    const hint = $('.hint', root), nowEl = $('.now', root), btns = $$('.fbtn', root);
    const K = 160, C = 24, M = 0.9;
    let W = 0, H = 0, cx = 0, cy = 0, layout = {}, filter = -1, hover = null, angle = 0, vel = 0, last = 0, raf = 0, alive = true, timers = [];
    const items = P.map((p, i) => {
      const a = document.createElement('a');
      a.className = 'bub'; a.href = '#work-' + p.slug; a.setAttribute('aria-label', p.title); a.draggable = false;
      a.innerHTML = `<span><img alt="" draggable="false" src="${art(p.id, 512, 512)}"></span>`;
      orbit.insertBefore(a, frame);
      const it = { el: a, inner: a.firstChild, cur: { x: 0, y: 0, d: 60, s: 0, o: 0 }, v: { x: 0, y: 0, d: 0, s: 0, o: 0 }, tg: { x: 0, y: 0, d: 60, s: 0, o: 0 }, tween: null, shown: false };
      const set = v => () => setHover(v);
      a.addEventListener('mouseenter', set(i)); a.addEventListener('focus', set(i));
      a.addEventListener('mouseleave', () => hover === i && setHover(null)); a.addEventListener('blur', () => hover === i && setHover(null));
      return it;
    });

    function measure() {
      W = gal.clientWidth; H = gal.clientHeight;
      const phone = innerWidth < 810, side = phone ? 10 : Math.round(W * 0.17);
      const idxH = phone ? $('.idx', root).offsetHeight : 0;
      const top = phone ? 8 : 0, bottom = phone ? idxH + 28 : 0;
      const gw = Math.max(0, W - side * 2), gh = Math.max(0, H - top - bottom - (phone ? 0 : 40));
      const ox = side, oy = top + (phone ? 0 : 20);
      const vis = P.map((p, i) => i).filter(i => tagMatch(P[i], filter));
      const res = fit(vis.length, gw, gh, 12);
      layout = {};
      vis.forEach((idx, k) => { if (res[k]) layout[idx] = { x: res[k].x + ox, y: res[k].y + oy, r: res[k].r, k }; });
      cx = ox + gw / 2; cy = oy + gh / 2;
      orbit.style.width = W + 'px'; orbit.style.height = H + 'px';
      orbit.style.transformOrigin = `${cx}px ${cy}px`;
    }
    function scaleFor(i) { return !layout[i] ? 0 : hover === null || !layout[hover] ? 1 : hover === i ? 1.06 : 0.9; }
    function retarget(stagger) {
      items.forEach((it, i) => {
        const L = layout[i];
        const apply = () => {
          if (L) Object.assign(it.tg, { x: L.x, y: L.y, d: L.r * 2, s: scaleFor(i), o: 1 });
          else Object.assign(it.tg, { s: 0, o: 0 });
          if (L && !it.shown) { Object.assign(it.cur, { x: L.x, y: L.y, d: L.r * 2 }); it.shown = true; }
          it.el.classList.toggle('gone', !L); it.el.tabIndex = L ? 0 : -1;
        };
        if (stagger && L && !REDUCED) timers.push(setTimeout(apply, L.k * 35)); else apply();
      });
    }
    function setHover(i) {
      if (i !== null && !layout[i]) i = null;
      hover = i;
      items.forEach((it, k) => {
        it.el.classList.toggle('hot', hover === k);
        it.el.classList.toggle('dim', hover !== null && hover !== k);
        if (!it.tween) it.tg.s = scaleFor(k);
      });
      frame.classList.remove('on');
      if (hover !== null) {
        const L = layout[hover], p = P[hover];
        Object.assign(frame.style, { left: L.x - L.r - 10 + 'px', top: L.y - L.r - 10 + 'px', width: L.r * 2 + 20 + 'px', height: L.r * 2 + 20 + 'px' });
        tag.innerHTML = `<span class="m">[${pad2(hover + 1)}]</span>${esc(p.title)}<span class="m" style="margin-left:4px">${esc(p.client)}, ${p.year}</span>`;
        void frame.offsetWidth; frame.classList.add('on');
      }
      showNow();
    }
    function showNow() {
      const first = P.findIndex((p, i) => layout[i] && layout[i].k === 0);
      const i = hover !== null ? hover : first;
      if (i < 0) return;
      const p = P[i];
      nowEl.href = '#work-' + p.slug;
      $('img', nowEl).src = art(p.id, 512, 512);
      $('.t', nowEl).innerHTML = `<span class="muted">[${pad2(i + 1)}]</span> ${esc(p.title)}`;
      $('.c', nowEl).textContent = `${p.client}, ${p.year}`;
    }
    function setFilter(f) {
      filter = f;
      btns.forEach((b, k) => { const on = k - 1 === f; b.setAttribute('aria-pressed', on); $('.sq', b).classList.toggle('off', !on); });
      timers.forEach(clearTimeout); timers = [];
      setHover(null); measure(); retarget(true); showNow();
      const n = Object.keys(layout).length;
      hint.textContent = f >= 0 ? `Showing ${n} of ${P.length} projects` : 'Hover to preview, click to open';
    }
    btns.forEach((b, k) => {
      b.addEventListener('click', () => setFilter(k - 1));
      b.addEventListener('mouseenter', () => scramble($('[data-scramble]', b)));
    });

    function frameStep(now) {
      raf = 0;
      if (!alive) return;
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 0;
      last = now;
      if (!REDUCED) {
        const want = hover === null ? 360 / 160 : 0;
        vel += (want - vel) * Math.min(1, dt * 3);
        angle = (angle + vel * dt) % 360;
      }
      orbit.style.transform = `rotate(${angle.toFixed(3)}deg)`;
      const back = `rotate(${(-angle).toFixed(3)}deg)`;
      for (const it of items) {
        const c = it.cur;
        if (it.tween) {
          const tw = it.tween, t = (now - tw.t0 - tw.delay) / tw.dur, e = t <= 0 ? 0 : expoOut(Math.min(1, t));
          for (const k in c) c[k] = tw.from[k] + (tw.to[k] - tw.from[k]) * e;
          if (t >= 1) { it.tween = null; for (const k in it.v) it.v[k] = 0; }
        } else if (REDUCED) Object.assign(c, it.tg);
        else {
          const sub = 3, h = dt / sub;
          for (let n = 0; n < sub; n++)
            for (const k in c) {
              const f = (-K * (c[k] - it.tg[k]) - C * it.v[k]) / M;
              it.v[k] += f * h; c[k] += it.v[k] * h;
            }
        }
        const st = it.el.style, d = Math.max(0, c.d);
        st.width = st.height = d.toFixed(2) + 'px';
        st.transform = `translate(${(c.x - d / 2).toFixed(2)}px,${(c.y - d / 2).toFixed(2)}px) scale(${Math.max(0, c.s).toFixed(4)})`;
        st.opacity = Math.max(0, Math.min(1, c.o)).toFixed(3);
        it.inner.style.transform = back;
      }
      if (hover !== null && layout[hover]) {
        frame.style.transform = back;
        const L = layout[hover], a = (angle * Math.PI) / 180;
        const rx = cx + (L.x - cx) * Math.cos(a) - (L.y - cy) * Math.sin(a);
        tag.classList.toggle('flip', rx + L.r + 10 + 230 > W);
      }
      raf = requestAnimationFrame(frameStep);
    }

    /* after the loader: first bubble grows in place, the rest fly out from it */
    function land() {
      const first = items.find((it, i) => layout[i] && layout[i].k === 0), F = first && layout[items.indexOf(first)];
      const t0 = performance.now();
      items.forEach((it, i) => {
        const L = layout[i];
        if (!L) return;
        const to = { x: L.x, y: L.y, d: L.r * 2, s: 1, o: 1 };
        it.shown = true; Object.assign(it.tg, to);
        if (REDUCED) { Object.assign(it.cur, to); return; }
        if (it === first) it.tween = { from: { ...to, s: 0 }, to, t0, delay: 0, dur: 1300 };
        else it.tween = { from: { x: F.x, y: F.y, d: L.r * 2, s: 0.3, o: 0 }, to, t0, delay: (0.26 + Math.hypot(L.x - F.x, L.y - F.y) / 1000) * 1000, dur: 1500 };
        Object.assign(it.cur, it.tween.from);
      });
      root.classList.add('live');
    }

    const ro = new ResizeObserver(() => { const w = W, h = H; measure(); if (w !== W || h !== H) { retarget(false); if (hover !== null) setHover(null); } });
    measure(); showNow();
    ro.observe(gal);
    raf = requestAnimationFrame(frameStep);
    return {
      start(withIntro) {
        if (withIntro) { retarget(false); items.forEach(it => { it.tg.s = 0; it.tg.o = 0; }); Intro(land); }
        else { root.classList.add('live'); retarget(true); }
      },
      stop() { alive = false; cancelAnimationFrame(raf); ro.disconnect(); timers.forEach(clearTimeout); }
    };
  }

  /* ---------- counting loader ---------- */
  function Intro(onLand) {
    const el = document.createElement('div');
    el.className = 'intro'; el.setAttribute('aria-hidden', 'true');
    el.innerHTML = `<div class="bgd"></div>
      <div class="top f"><span>Mila Stone</span><span>Selected work, 2019 to 2026</span></div>
      <span class="bl f"><i class="sq"></i><b>Art direction &amp; 3D</b><br><span style="margin-left:14px">Copenhagen, DK</span></span>
      <div class="num"><div class="col"><span>0</span></div><div class="col"><span>0</span></div><div class="col"><span>0</span></div></div>
      <div class="bar"><i></i></div>`;
    document.body.appendChild(el); document.body.classList.add('lock');
    const cols = $$('.col', el), fs = $$('.f', el), bar = $('.bar i', el), num = $('.num', el);
    const anim = (n, kf, o) => n.animate(kf, { fill: 'forwards', ...o });
    const at = (ms, fn) => setTimeout(fn, ms);
    let cur = 0;
    const setNum = n => {
      const a = String(cur).padStart(3, '0'), b = String(n).padStart(3, '0');
      cols.forEach((col, i) => {
        if (a[i] === b[i]) return;
        const old = col.lastElementChild, nu = document.createElement('span'), delay = (2 - i) * 45;
        nu.textContent = b[i];
        Object.assign(old.style, { position: 'absolute', left: 0, top: 0 });
        anim(old, [{ transform: 'translateY(0)' }, { transform: 'translateY(-110%)' }], { duration: 520, delay, easing: EXPO, fill: 'both' }).onfinish = () => old.remove();
        col.appendChild(nu);
        anim(nu, [{ transform: 'translateY(110%)' }, { transform: 'translateY(0)' }], { duration: 520, delay, easing: EXPO, fill: 'both' });
      });
      bar.style.transform = `scaleX(${n / 100})`; cur = n;
    };
    fs.forEach(f => anim(f, [{ opacity: 0 }, { opacity: 1 }], { duration: 600, delay: 100 }));
    [[300, 7], [560, 18], [800, 26], [1080, 41], [1320, 53], [1560, 68], [1780, 74], [2020, 89], [2260, 96]].forEach(([t, n]) => at(t, () => setNum(n)));
    at(2560, () => { setNum(100); at(480, leave); });
    function leave() {
      cols.forEach((col, i) => anim(col.lastElementChild, [{ transform: 'translateY(0)' }, { transform: 'translateY(-110%)' }], { duration: 650, delay: i * 60, easing: 'cubic-bezier(.7,0,.84,0)' }));
      anim(num, [{ opacity: 1 }, { opacity: 0 }], { duration: 450, delay: 250, easing: 'ease' });
      bar.style.transition = 'none'; bar.style.transformOrigin = 'center';
      anim(bar, [{ transform: 'scaleX(1)' }, { transform: 'scaleX(0)' }], { duration: 650, easing: EXPO });
      fs.forEach(f => anim(f, [{ opacity: 1 }, { opacity: 0 }], { duration: 350 }));
      at(720, () => {
        el.style.pointerEvents = 'none'; document.body.classList.remove('lock');
        anim($('.bgd', el), [{ opacity: 1 }, { opacity: 0 }], { duration: 900, easing: 'ease' });
        onLand();
        at(1000, () => el.remove());
      });
    }
  }

  /* ---------- views ---------- */
  const views = {
    home() {
      const fb = (label, n, on, i) => `<button class="fbtn" type="button" aria-pressed="${on}"><i class="sq${on ? '' : ' off'}"></i><span data-scramble>${label}</span><span class="cnt">[${pad2(n)}]</span></button>`;
      return {
        html: `<section class="home">${header()}
          <div class="gal">
            <div class="orbit"><div class="frame" aria-hidden="true"><i></i><i></i><i></i><i></i><span class="tag"></span></div></div>
            <div class="idx ui"><div class="label">Index</div><div class="list" role="group" aria-label="Index">
              ${fb('All', P.length, true)}${FILTERS.map((f, i) => fb(f, P.filter(p => tagMatch(p, i)).length, false)).join('')}
            </div></div>
            <div class="hint ui">Hover to preview, click to open</div>
            <a class="now ui" href="#work"><span class="th"><img alt=""></span><span class="tx"><span class="label"><i class="sq"></i>Now showing</span><span class="t"></span><span class="c muted"></span></span></a>
          </div>
          <div class="blurb ui"><div class="label"><i class="sq dim"></i>About</div><p>Mila Stone is an independent art director and 3D artist making objects that don’t exist yet: renders, sets and stills for brands that care how things feel.</p></div>
        </section>`,
        mount(root, first) { const h = Home($('.home', root)); h.start(first && !introDone && !REDUCED); introDone = true; return () => h.stop(); }
      };
    },
    work() {
      const fbtn = (l, on) => `<button class="fbtn" type="button" aria-pressed="${on}"><i class="sq${on ? '' : ' off'}"></i><span data-scramble>${l}</span></button>`;
      return {
        html: `<section class="page work">${header()}
          <div class="work-head"><h1 class="title">${rise('Work')}<sup>[${P.length}]</sup></h1>
            <div class="intro-tx fade"><p>A record of renders, sets and stills made between 2019 and 2026 for brands, labels and studios. Sort by discipline, or switch to a list.</p>
            <div class="tog" data-tog>${fbtn('Grid', true)}${fbtn('List', false)}</div></div></div>
          <div class="filters fade" data-filters>${fbtn('All', true)}${FILTERS.map(f => fbtn(f, false)).join('')}</div>
          <div class="grid">${P.map((p, i) => `<a class="card fade" style="--d:${(i % 4) * 0.07}s" href="#work-${p.slug}" data-i="${i}"><div class="im"><img alt="${esc(p.title)}" loading="lazy" src="${art(p.id, 492, 630)}"></div>
            <div class="cap"><span class="n">[${pad2(i + 1)}]</span><span>${esc(p.title)}</span><span class="r">${esc(p.role)}</span><span class="c">${esc(p.client)}, ${p.year}</span></div></a>`).join('')}</div>
          <div class="rows" hidden>${P.map((p, i) => `<a class="row" href="#work-${p.slug}" data-i="${i}"><span class="n">[${pad2(i + 1)}]</span><span class="t">${esc(p.title)}</span><span class="m">${esc(p.client)}</span><span class="m">${esc(p.role)}</span><span class="y">${p.year}</span></a>`).join('')}</div>
          <div class="peek" aria-hidden="true"><img alt=""></div>
          ${footer()}</section>`,
        mount(root) {
          const grid = $('.grid', root), rows = $('.rows', root), peek = $('.peek', root), pimg = $('img', peek);
          const press = (group, k) => $$('.fbtn', group).forEach((b, i) => { b.setAttribute('aria-pressed', i === k); $('.sq', b).classList.toggle('off', i !== k); });
          $$('.fbtn', root).forEach(b => b.addEventListener('mouseenter', () => scramble($('[data-scramble]', b))));
          $$('[data-filters] .fbtn', root).forEach((b, k) => b.addEventListener('click', () => {
            press($('[data-filters]', root), k);
            $$('.card,.row', root).forEach(el => el.classList.toggle('hide', !tagMatch(P[+el.dataset.i], k - 1)));
            $$('.card:not(.hide)', root).forEach((el, n) => { el.style.setProperty('--d', n * 0.04 + 's'); el.classList.remove('on'); void el.offsetWidth; el.classList.add('on'); });
          }));
          $$('[data-tog] .fbtn', root).forEach((b, k) => b.addEventListener('click', () => { press($('[data-tog]', root), k); grid.hidden = k === 1; rows.hidden = k === 0; }));
          let x = 0, y = 0, tx = 0, ty = 0, raf = 0, live = true;
          const loop = () => { x += (tx - x) * 0.14; y += (ty - y) * 0.14; peek.style.transform = `translate(${x + 24}px,${y - 140}px)`; raf = live ? requestAnimationFrame(loop) : 0; };
          rows.addEventListener('pointermove', e => { tx = e.clientX; ty = e.clientY; if (!raf) { x = tx; y = ty; raf = requestAnimationFrame(loop); } });
          $$('.row', root).forEach(r => r.addEventListener('mouseenter', () => { pimg.src = art(P[+r.dataset.i].id, 492, 630); peek.classList.add('on'); }));
          rows.addEventListener('mouseleave', () => peek.classList.remove('on'));
          return () => { live = false; cancelAnimationFrame(raf); };
        }
      };
    },
    project(i) {
      const p = P[i], n = P[(i + 1) % P.length];
      const others = [1, 2, 3, 4].map(k => P[(i + k * 4 + k) % P.length]).map(q => (q === p ? n : q));
      return {
        html: `<section class="page proj">${header()}
          <div class="pnav fade"><a class="ul" href="#work"><i class="sq"></i>All work</a><span class="mid">[${pad2(i + 1)}] / [${P.length}]</span><a class="ul" href="#work-${n.slug}">Next ↳</a></div>
          <h1 class="title">${rise(p.title)}</h1>
          <div class="meta fade" style="--d:.25s">
            ${[['Client', p.client], ['Year', p.year], ['Role', p.role], ['Tools', p.tools]].map(([a, b]) => `<div><div class="label">${a}</div><div>${esc(b)}</div></div>`).join('')}
            <p class="sum">${esc(p.sum)}</p></div>
          <div class="hero fade" style="--d:.35s"><img alt="${esc(p.title)}" src="${art(p.id, 1360, 900)}"></div>
          <div class="case fade"><div class="label" style="align-self:start"><i class="sq dim"></i>Case study</div><div>${p.body.map(t => `<p>${esc(t)}</p>`).join('')}</div></div>
          <div class="shots">${others.map((q, k) => `<div class="fade" style="--d:${(k % 2) * 0.1}s"><img alt="" loading="lazy" src="${art(q.id, 672, 720)}"></div>`).join('')}</div>
          <a class="next fade" href="#work-${n.slug}"><span class="label"><i class="sq dim"></i>Next project ↳</span><span class="big">${esc(n.title)}</span><span class="orb"><img alt="" src="${art(n.id, 512, 512)}"></span></a>
          ${footer()}</section>`,
        mount(root) {
          const hero = $('.hero', root), img = $('img', hero);
          const on = () => { const r = hero.getBoundingClientRect(), t = Math.max(0, Math.min(1, (innerHeight - r.top) / (innerHeight + r.height))); img.style.transform = `translateY(${(-t * 13).toFixed(2)}%)`; };
          addEventListener('scroll', on, { passive: true }); on();
          return () => removeEventListener('scroll', on);
        }
      };
    },
    about() {
      const tbl = rows => `<div class="tbl">${rows.map((r, i) => `<div><span>[${pad2(i + 1)}]</span><span>${r[0]}</span><span>${r[1]}</span><span>${r[2]}</span></div>`).join('')}</div>`;
      return {
        html: `<section class="page about">${header()}
          <h1 class="title">${rise('Objects that don’t exist yet').replace('</span> <span class="rise"><span style="--i:7"', '</span><br><span class="rise"><span style="--i:7"').replace('</span> <span class="rise"><span style="--i:16"', '</span><br><span class="rise"><span style="--i:16"')}</h1>
          <div class="ab-top"><div class="ph fade"><img alt="" src="${art('portrait', 520, 650)}"></div>
            <div><div class="label fade"><i class="sq dim"></i>About</div>
              <p class="lead fade" style="--d:.1s">Mila Stone is an independent art director and 3D artist. She designs products, sets and stills for brands that care how things feel.</p>
              <div class="two fade" style="--d:.2s"><p>Before going independent in 2021, she led the CGI team at a product design studio for four years, building launch films and packshots for fragrance, tech and drinks brands.</p><p>Today she works with a small circle of collaborators, usually from the first sketch to the final frame, and takes on two projects per quarter.</p></div>
              <div class="stats">${[['8', 'Years in practice'], ['60+', 'Projects shipped'], ['14', 'Awards and features']].map((s, i) => `<div class="fade" style="--d:${i * 0.1}s">[${pad2(i + 1)}]<b data-count="${s[0]}">${s[0]}</b>${s[1]}</div>`).join('')}</div>
            </div></div>
          <div class="sec fade"><div class="label" style="align-self:start"><i class="sq dim"></i>Experience</div>${tbl([['Independent', 'Art director &amp; 3D artist', '2021–now'], ['Form Studio', 'Lead CGI artist', '2017–2021'], ['North Agency', '3D designer', '2015–2017'], ['KADK', 'MA, Visual communication', '2013–2015']])}</div>
          <div class="sec fade"><div class="label" style="align-self:start"><i class="sq dim"></i>Recognition</div>${tbl([['Awwwards', 'Site of the Day, Deep Field', '2026'], ['ADC Europe', 'Silver, Still life', '2025'], ['The Dieline', 'Still life award, Prism', '2025'], ['CGI Society', 'Featured artist', '2024']])}</div>
          <div class="sec fade"><div class="label" style="align-self:start"><i class="sq dim"></i>Capabilities</div><div class="caps"><p>Art direction, Product CGI, Still life, Set design, Motion, Material studies, Packaging.</p><p class="muted">Houdini, Cinema 4D, Octane, Blender, Photoshop.</p></div></div>
          ${footer()}</section>`,
        mount(root) {
          $$('[data-count]', root).forEach(b => {
            const raw = b.dataset.count, n = parseInt(raw, 10), suf = raw.replace(/\d+/, '');
            const io = new IntersectionObserver(es => {
              if (!es[0].isIntersecting) return; io.disconnect();
              if (REDUCED) return;
              const t0 = performance.now();
              const run = now => { const t = Math.min(1, (now - t0) / 1400); b.textContent = Math.round(n * expoOut(t)) + suf; if (t < 1) requestAnimationFrame(run); };
              requestAnimationFrame(run);
            });
            io.observe(b);
          });
        }
      };
    },
    contact() {
      const f = (n, label, inner) => `<label class="field fade" style="--d:${n * 0.05}s"><span class="label"><span>[${pad2(n)}]</span>${label}</span>${inner}</label>`;
      const sel = (id, opts) => `<select id="${id}">${opts.map(o => `<option>${o}</option>`).join('')}</select>`;
      return {
        html: `<section class="page contact">${header()}
          <h1 class="title">${rise('Contact')}</h1>
          <div class="ct"><div>
            <div class="blk fade"><div class="label"><i class="sq dim"></i>Email</div><a class="big ul" href="mailto:hello@milastone.studio">hello@milastone.studio</a><div class="muted">+45 31 22 08 14</div></div>
            <div class="blk fade" style="--d:.1s"><div class="label"><i class="sq dim"></i>Availability</div><div class="mid">Booking projects from February 2027.</div><div class="muted">Two projects per quarter, so each one gets full attention.</div></div>
            <div class="cols fade" style="--d:.2s"><div><div class="label" style="margin-bottom:8px">Social</div><a class="ul" style="width:fit-content" href="https://instagram.com" target="_blank" rel="noopener">Instagram</a><a class="ul" style="width:fit-content" href="https://behance.net" target="_blank" rel="noopener">Behance</a><a class="ul" style="width:fit-content" href="https://linkedin.com" target="_blank" rel="noopener">LinkedIn</a><a class="ul" style="width:fit-content" href="https://are.na" target="_blank" rel="noopener">Are.na</a></div>
              <div><div class="label" style="margin-bottom:8px">Studio</div><span>Copenhagen, DK</span><span>55.6761° N</span><span>12.5683° E</span></div></div>
          </div>
          <form id="cform" novalidate>
            ${f(1, 'Name', '<input id="f-name" type="text" placeholder="Your name" autocomplete="name">')}
            ${f(2, 'Email', '<input id="f-email" type="email" placeholder="name@studio.com" autocomplete="email">')}
            ${f(3, 'Company', '<input id="f-company" type="text" placeholder="Optional">')}
            ${f(4, 'Project type', sel('f-type', ['CGI', 'Still life', 'Campaign', 'Art direction', 'Not sure yet']))}
            ${f(5, 'Budget', sel('f-budget', ['Under €10k', '€10–25k', '€25–50k', '€50k and up']))}
            ${f(6, 'Message', '<textarea id="f-message" placeholder="Tell me about the product, the timing and what the images need to do."></textarea>')}
            <button class="send fade" type="submit"><span>Send message</span><span>↳</span></button>
            <div class="note" id="fnote">Replies within two working days. No newsletters, ever.</div>
          </form></div>
          ${footer()}</section>`,
        mount(root) {
          const form = $('#cform', root), note = $('#fnote', root);
          $$('input,select,textarea', form).forEach(el => {
            if (formState[el.id] != null) el.value = formState[el.id];
            el.addEventListener('input', () => { formState[el.id] = el.value; });
          });
          form.addEventListener('submit', e => {
            e.preventDefault();
            const name = $('#f-name', form).value.trim(), mail = $('#f-email', form).value.trim();
            if (!name || !/^\S+@\S+\.\S+$/.test(mail)) { note.textContent = 'Please add your name and a valid email first.'; note.style.color = 'var(--text)'; return; }
            note.style.color = 'var(--text)';
            note.textContent = 'This demo form is not connected to a mailbox, so nothing was sent. Write to hello@milastone.studio instead.';
          });
        }
      };
    }
  };

  /* ---------- router ---------- */
  const view = $('#view');
  let formState = {}, cleanup = null, firstRender = true, io = null;
  window.claude?.hot?.snapshot?.(() => ({ form: formState }));
  function resolve() {
    const h = location.hash.slice(1);
    if (h.startsWith('work-')) { const i = P.findIndex(p => p.slug === h.slice(5)); if (i >= 0) return views.project(i); }
    return (views[h] || views.home)();
  }
  function render() {
    if (cleanup) cleanup();
    io && io.disconnect();
    const v = resolve(), first = firstRender;
    firstRender = false;
    view.classList.remove('in');
    view.innerHTML = v.html;
    scrollTo(0, 0); tick();
    cleanup = (v.mount && v.mount(view, first)) || null;
    io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('on'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -6% 0px' });
    $$('.fade', view).forEach(el => io.observe(el));
    requestAnimationFrame(() => requestAnimationFrame(() => { view.classList.add('in'); view.classList.remove('out'); }));
  }
  addEventListener('hashchange', () => {
    closeMenu();
    if (REDUCED) return render();
    view.classList.add('out');
    setTimeout(render, 360);
  });

  /* ---------- menu ---------- */
  const menu = $('#menu'), menuBtn = $('#menuBtn');
  let readyT = 0;
  $$('[data-roll]', menu).forEach(el => {
    el.innerHTML = Array.from(el.textContent).map((ch, i) => `<span class="ch" data-c="${esc(ch)}" style="--i:${i}">${esc(ch)}</span>`).join('');
  });
  function openMenu() {
    menu.classList.remove('closing'); menu.classList.add('open'); menu.setAttribute('aria-hidden', 'false');
    menuBtn.classList.add('open'); menuBtn.setAttribute('aria-expanded', 'true'); menuBtn.setAttribute('aria-label', 'Close menu');
    document.body.classList.add('lock');
    clearTimeout(readyT); readyT = setTimeout(() => menu.classList.add('ready'), 1500);
  }
  function closeMenu() {
    if (!menu.classList.contains('open')) return;
    clearTimeout(readyT);
    menu.classList.remove('open', 'ready'); menu.classList.add('closing'); menu.setAttribute('aria-hidden', 'true');
    menuBtn.classList.remove('open'); menuBtn.setAttribute('aria-expanded', 'false'); menuBtn.setAttribute('aria-label', 'Open menu');
    document.body.classList.remove('lock');
    setTimeout(() => menu.classList.remove('closing'), 650);
  }
  menuBtn.addEventListener('click', () => (menu.classList.contains('open') ? closeMenu() : openMenu()));
  addEventListener('keydown', e => e.key === 'Escape' && closeMenu());
  menu.addEventListener('click', e => { const a = e.target.closest('a[href^="#"]'); if (a && a.getAttribute('href') === (location.hash || '#home')) closeMenu(); });

  const boot = d => { formState = (d && d.form) || {}; render(); };
  if (window.claude?.hot?.ready) window.claude.hot.ready(boot); else boot(window.claude?.hot?.data ?? {});
})();
