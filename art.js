// Procedural artwork. Every image on the site is drawn here at runtime,
// so no photo or render files are shipped. art(id, w, h) returns a data URL.
(function () {
  function rng(seed) {
    let t = seed >>> 0;
    return () => {
      t += 0x6d2b79f5;
      let r = Math.imul(t ^ (t >>> 15), 1 | t);
      r ^= r + Math.imul(r ^ (r >>> 7), 61 | r);
      return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
    };
  }
  const lin = (c, x0, y0, x1, y1, stops) => {
    const g = c.createLinearGradient(x0, y0, x1, y1);
    stops.forEach(([o, col]) => g.addColorStop(o, col));
    return g;
  };
  const rad = (c, x, y, r0, r1, stops, fx, fy) => {
    const g = c.createRadialGradient(fx ?? x, fy ?? y, r0, x, y, r1);
    stops.forEach(([o, col]) => g.addColorStop(o, col));
    return g;
  };
  const disc = (c, x, y, r, fill) => {
    c.beginPath();
    c.arc(x, y, r, 0, 7);
    c.fillStyle = fill;
    c.fill();
  };

  const draw = {
    halo(c, w, h, u, R) {
      c.fillStyle = lin(c, 0, 0, w, h, [[0, '#6f7778'], [0.55, '#a3aaa9'], [1, '#c3c7c5']]);
      c.fillRect(0, 0, w, h);
      const x = w / 2, y = h / 2, r = u * 0.27;
      disc(c, x, y + r * 1.25, r * 0.9, rad(c, x, y + r * 1.25, 0, r * 0.9, [[0, 'rgba(40,46,46,.28)'], [1, 'rgba(40,46,46,0)']]));
      disc(c, x, y, r, rad(c, x, y, r * 0.2, r, [[0, 'rgba(220,226,226,.35)'], [0.7, 'rgba(120,128,128,.45)'], [0.93, 'rgba(40,46,48,.8)'], [1, 'rgba(230,235,235,.9)']]));
      c.save(); c.beginPath(); c.arc(x, y, r, 0, 7); c.clip();
      c.fillStyle = 'rgba(30,34,36,.35)'; c.fillRect(x - r, y + r * 0.42, r * 2, r);
      c.fillStyle = 'rgba(255,255,255,.5)'; c.fillRect(x - r, y + r * 0.4, r * 2, r * 0.03);
      c.restore();
      c.strokeStyle = 'rgba(255,255,255,.8)'; c.lineWidth = r * 0.05; c.lineCap = 'round';
      c.beginPath(); c.arc(x, y, r * 0.86, Math.PI * 1.08, Math.PI * 1.42); c.stroke();
      for (let i = 0; i < 8; i++) {
        const a = R() * 7, d = R() * r * 0.55, br = r * (0.08 + R() * 0.12);
        const bx = x + Math.cos(a) * d, by = y + Math.sin(a) * d * 0.9;
        disc(c, bx, by, br, rad(c, bx, by, 0, br, [[0, '#5c6466'], [0.55, '#15181a'], [0.9, '#050606'], [1, '#aab2b3']], bx - br * 0.35, by - br * 0.4));
        disc(c, bx - br * 0.35, by - br * 0.4, br * 0.16, 'rgba(255,255,255,.9)');
      }
    },
    moss(c, w, h, u, R) {
      c.fillStyle = lin(c, 0, 0, w, h, [[0, '#23281c'], [1, '#3a3b34']]);
      c.fillRect(0, 0, w, h);
      for (let i = 0; i < 60; i++) disc(c, R() * w, R() * h, u * (0.04 + R() * 0.12), `rgba(${40 + R() * 40},${60 + R() * 50},${20 + R() * 20},.35)`);
      c.lineCap = 'round';
      for (let i = 0; i < 3800; i++) {
        const x = R() * w, y = R() * h, a = R() * 7, l = u * (0.012 + R() * 0.03);
        c.strokeStyle = `hsla(${70 + R() * 40},${35 + R() * 35}%,${12 + R() * 38}%,${0.5 + R() * 0.5})`;
        c.lineWidth = u * (0.003 + R() * 0.006);
        c.beginPath(); c.moveTo(x, y);
        c.quadraticCurveTo(x + Math.cos(a) * l, y + Math.sin(a) * l, x + Math.cos(a + 0.9) * l * 1.6, y + Math.sin(a + 0.9) * l * 1.6);
        c.stroke();
      }
      for (let i = 0; i < 500; i++) disc(c, R() * w, R() * h, u * 0.002 * (1 + R()), `rgba(215,235,150,${0.25 + R() * 0.5})`);
    },
    deep(c, w, h, u, R) {
      c.fillStyle = lin(c, 0, 0, w, h, [[0, '#0b3fc4'], [0.5, '#1f7df0'], [1, '#8fd0ff']]);
      c.fillRect(0, 0, w, h);
      const pal = ['#061a5c', '#0e56d8', '#57b4ff', '#e9f6ff', '#f08a3c', '#f6c998', '#1a1208', '#7a3a12'];
      const x = w / 2, y = h / 2;
      for (let i = 0; i < 70; i++) {
        const a = R() * 7, d0 = u * (0.05 + R() * 0.2), d1 = d0 + u * (0.1 + R() * 0.5), sp = 0.1 + R() * 0.35;
        c.beginPath();
        c.moveTo(x + Math.cos(a) * d0, y + Math.sin(a) * d0);
        c.lineTo(x + Math.cos(a - sp) * d1, y + Math.sin(a - sp) * d1);
        c.lineTo(x + Math.cos(a + sp) * d1 * (0.6 + R() * 0.5), y + Math.sin(a + sp) * d1);
        c.closePath();
        c.globalAlpha = 0.45 + R() * 0.5;
        c.fillStyle = pal[(R() * pal.length) | 0]; c.fill();
      }
      c.globalAlpha = 1;
      for (let i = 0; i < 14; i++) {
        const a = (i / 14) * 6.283 + 0.2, r0 = u * 0.1, r1 = u * 0.24;
        c.beginPath(); c.moveTo(x, y);
        c.lineTo(x + Math.cos(a) * r1, y + Math.sin(a) * r1 * 1.2);
        c.lineTo(x + Math.cos(a + 0.45) * r1, y + Math.sin(a + 0.45) * r1 * 1.2);
        c.closePath();
        c.fillStyle = i % 3 === 0 ? '#f3e7d2' : i % 3 === 1 ? '#e58a3e' : '#2a1a0c';
        c.globalAlpha = 0.85; c.fill();
        void r0;
      }
      c.globalAlpha = 1;
    },
    soft(c, w, h, u, R) {
      c.fillStyle = lin(c, 0, 0, 0, h, [[0, '#f3e6e8'], [1, '#e8b7c3']]);
      c.fillRect(0, 0, w, h);
      const x = w / 2, y = h * 0.53, r = u * 0.34;
      c.lineCap = 'round';
      for (let i = 0; i < 2600; i++) {
        const a = R() * 7, d = r * (0.9 + R() * 0.08), l = r * (0.04 + R() * 0.1);
        c.strokeStyle = `rgba(${190 + R() * 50},${90 + R() * 60},${130 + R() * 50},${0.15 + R() * 0.3})`;
        c.lineWidth = u * 0.003;
        c.beginPath(); c.moveTo(x + Math.cos(a) * d, y + Math.sin(a) * d);
        c.lineTo(x + Math.cos(a + (R() - 0.5) * 0.5) * (d + l), y + Math.sin(a + (R() - 0.5) * 0.5) * (d + l)); c.stroke();
      }
      disc(c, x, y, r * 0.96, rad(c, x, y, 0, r, [[0, '#f6b3c9'], [0.55, '#d9799f'], [1, '#a4486f']], x - r * 0.35, y - r * 0.4));
      for (let i = 0; i < 1800; i++) {
        const a = R() * 7, d = Math.sqrt(R()) * r * 0.94;
        c.strokeStyle = `rgba(255,${200 + R() * 40},${215 + R() * 30},${0.08 + R() * 0.14})`;
        c.lineWidth = u * 0.003;
        const px = x + Math.cos(a) * d, py = y + Math.sin(a) * d;
        c.beginPath(); c.moveTo(px, py); c.lineTo(px + (R() - 0.5) * u * 0.02, py - R() * u * 0.02); c.stroke();
      }
      c.strokeStyle = 'rgba(255,246,248,.92)'; c.lineWidth = r * 0.07;
      c.beginPath(); c.ellipse(x - r * 0.1, y + r * 0.55, r * 0.9, r * 0.75, -0.25, Math.PI * 1.18, Math.PI * 1.72); c.stroke();
    },
    prism(c, w, h, u, R) {
      c.fillStyle = '#030304'; c.fillRect(0, 0, w, h);
      const x = w / 2, y = h / 2;
      disc(c, x, y, u * 0.5, rad(c, x, y, 0, u * 0.5, [[0, 'rgba(120,90,255,.28)'], [0.5, 'rgba(255,80,160,.08)'], [1, 'rgba(0,0,0,0)']]));
      c.save(); c.translate(x, y); c.rotate(0.38);
      const a = u * 0.11, b = u * 0.36;
      const pts = [[0, -b], [a, -b * 0.8], [a * 1.05, b * 0.75], [a * 0.3, b], [-a * 0.7, b * 0.92], [-a, -b * 0.72]];
      c.beginPath(); pts.forEach(([px, py], i) => (i ? c.lineTo(px, py) : c.moveTo(px, py))); c.closePath();
      c.shadowColor = 'rgba(160,120,255,.9)'; c.shadowBlur = u * 0.08;
      c.fillStyle = lin(c, -a, -b, a, b, [[0, '#fff'], [0.18, '#ff6fb0'], [0.4, '#7b5cff'], [0.62, '#2fd6ff'], [0.8, '#1b1140'], [1, '#ffd9f0']]);
      c.fill(); c.shadowBlur = 0;
      c.save(); c.clip();
      for (let i = 0; i < 26; i++) {
        c.strokeStyle = `rgba(255,255,255,${0.15 + R() * 0.5})`; c.lineWidth = u * 0.0025 * (1 + R() * 2);
        c.beginPath(); c.moveTo((R() - 0.5) * a * 2.2, (R() - 0.5) * b * 2); c.lineTo((R() - 0.5) * a * 2.2, (R() - 0.5) * b * 2); c.stroke();
      }
      c.fillStyle = 'rgba(255,255,255,.22)'; c.fillRect(-a, -b, a * 0.55, b * 2);
      c.restore(); c.restore();
    },
    chair(c, w, h, u, R) {
      c.fillStyle = lin(c, 0, 0, 0, h, [[0, '#8fb8e3'], [0.7, '#dbe8f3'], [1, '#eef3f6']]);
      c.fillRect(0, 0, w, h);
      for (let i = 0; i < 16; i++) {
        const cx = R() * w, cy = h * (0.1 + R() * 0.45), r = u * (0.06 + R() * 0.12);
        c.save(); c.translate(cx, cy); c.scale(1.9, 1);
        disc(c, 0, 0, r, rad(c, 0, 0, 0, r, [[0, 'rgba(255,255,255,.85)'], [1, 'rgba(255,255,255,0)']]));
        c.restore();
      }
      const x = w / 2, gy = h * 0.72;
      c.beginPath(); c.ellipse(x, h * 1.12, w * 0.62, h * 0.46, 0, 0, 7);
      c.fillStyle = lin(c, 0, gy - h * 0.06, 0, h, [[0, '#9ccf3a'], [0.5, '#5d9a1f'], [1, '#2f5d12']]); c.fill();
      c.lineCap = 'round';
      for (let i = 0; i < 900; i++) {
        const px = R() * w, py = gy - h * 0.06 + R() * h * 0.34;
        if (Math.pow((px - x) / (w * 0.62), 2) + Math.pow((py - h * 1.12) / (h * 0.46), 2) > 1) continue;
        c.strokeStyle = `hsla(${80 + R() * 30},60%,${25 + R() * 35}%,.7)`; c.lineWidth = u * 0.003;
        c.beginPath(); c.moveTo(px, py); c.lineTo(px + (R() - 0.5) * u * 0.01, py - u * 0.02 * R()); c.stroke();
      }
      const s = u * 0.09, by = h * 0.665;
      c.fillStyle = '#5a5f2a';
      c.fillRect(x - s, by - s * 2.1, s * 0.16, s * 2.1); c.fillRect(x + s * 0.84, by - s * 2.1, s * 0.16, s * 2.1);
      c.fillRect(x - s, by - s * 2.1, s * 2, s * 0.5);
      c.fillStyle = '#6d7233'; c.fillRect(x - s * 1.08, by - s * 1.02, s * 2.16, s * 0.2);
      c.fillStyle = '#474b20';
      c.fillRect(x - s, by - s * 0.82, s * 0.16, s * 0.95); c.fillRect(x + s * 0.84, by - s * 0.82, s * 0.16, s * 0.95);
    },
    chrome(c, w, h, u, R) {
      c.fillStyle = '#8c8c8c'; c.fillRect(0, 0, w, h);
      const n = 26, ph = R() * 7;
      for (let j = -2; j < n + 2; j++) {
        const y0 = (j / n) * h;
        c.beginPath();
        for (let x = -10; x <= w + 10; x += 6) {
          const y = y0 + Math.sin(x / (u * 0.11) + j * 0.9 + ph) * u * 0.035 + Math.sin(x / (u * 0.05) + j * 1.7) * u * 0.012;
          x <= -10 ? c.moveTo(x, y) : c.lineTo(x, y);
        }
        c.lineWidth = (h / n) * 0.9;
        c.strokeStyle = lin(c, 0, 0, w, 0, [[0, j % 2 ? '#2b2b2b' : '#e9e9e9'], [0.3, j % 2 ? '#c9c9c9' : '#555'], [0.6, j % 2 ? '#3a3a3a' : '#f5f5f5'], [1, j % 2 ? '#bdbdbd' : '#444']]);
        c.globalAlpha = 0.75; c.stroke();
      }
      c.globalAlpha = 1;
      c.fillStyle = lin(c, 0, 0, w, h, [[0, 'rgba(255,255,255,.18)'], [1, 'rgba(0,0,0,.25)']]); c.fillRect(0, 0, w, h);
    },
    facade(c, w, h, u) {
      c.fillStyle = '#0b0b0b'; c.fillRect(0, 0, w, h);
      const st = u / 34;
      for (let j = 0; j * st < h + st; j++)
        for (let i = 0; i * st < w + st; i++) {
          const x = i * st + (j % 2 ? st / 2 : 0), y = j * st;
          const f = Math.sin(x / (u * 0.16) + Math.sin(y / (u * 0.2)) * 1.8) * 0.5 + 0.5;
          const g = Math.sin((x + y) / (u * 0.3)) * 0.5 + 0.5;
          const r = st * (0.08 + f * 0.42);
          c.beginPath(); c.ellipse(x, y, r, r * (0.45 + g * 0.55), g, 0, 7);
          c.fillStyle = `rgba(${230 + f * 25},${230 + f * 25},${226 + f * 25},${0.35 + f * 0.65})`; c.fill();
        }
    },
    ice(c, w, h, u, R) {
      c.fillStyle = '#4c4f51'; c.fillRect(0, 0, w, h);
      const s = u * 0.24;
      for (let j = -1; j * s * 0.86 < h + s; j++)
        for (let i = -1; i * s < w + s; i++) {
          const x = i * s + (j % 2 ? s / 2 : 0) + (R() - 0.5) * s * 0.06, y = j * s * 0.86, q = s * 0.44, rr = q * 0.42;
          c.save(); c.translate(x, y); c.rotate((R() - 0.5) * 0.25);
          c.beginPath(); c.roundRect(-q, -q, q * 2, q * 2, rr);
          c.fillStyle = lin(c, -q, -q, q, q, [[0, '#fafafa'], [0.35, '#9ea3a5'], [0.6, '#e6e8e8'], [1, '#3f4345']]); c.fill();
          c.beginPath(); c.roundRect(-q * 0.62, -q * 0.62, q * 1.24, q * 1.24, rr * 0.7);
          c.fillStyle = lin(c, q, -q, -q, q, [[0, 'rgba(255,255,255,.75)'], [0.5, 'rgba(120,126,128,.5)'], [1, 'rgba(255,255,255,.35)']]); c.fill();
          c.strokeStyle = 'rgba(30,32,33,.55)'; c.lineWidth = u * 0.004; c.stroke();
          c.restore();
        }
    },
    iron(c, w, h, u, R) {
      c.fillStyle = lin(c, 0, 0, 0, h, [[0, '#f4f4f1'], [1, '#deded9']]); c.fillRect(0, 0, w, h);
      const x = w / 2, y = h * 0.5, r = u * 0.24;
      c.beginPath(); c.ellipse(x, y + r * 1.15, r * 1.3, r * 0.22, 0, 0, 7); c.fillStyle = 'rgba(0,0,0,.12)'; c.fill();
      c.beginPath(); c.ellipse(x + r * 0.1, y + r * 0.45, r * 1.05, r * 0.7, 0.2, 0, 7);
      c.fillStyle = lin(c, x - r, y, x + r, y + r, [[0, '#f2f2f2'], [0.4, '#8f9294'], [0.7, '#e3e4e4'], [1, '#5a5d5f']]); c.fill();
      c.lineCap = 'round';
      for (let i = 0; i < 1500; i++) {
        const a = R() * 7, l = r * (0.35 + Math.pow(R(), 2) * 0.85), d = R() * r * 0.35;
        c.strokeStyle = `rgba(${R() * 28},${R() * 28},${R() * 30},${0.55 + R() * 0.45})`; c.lineWidth = u * (0.002 + R() * 0.006);
        c.beginPath(); c.moveTo(x + Math.cos(a) * d, y - r * 0.15 + Math.sin(a) * d);
        c.lineTo(x + Math.cos(a) * l, y - r * 0.15 + Math.sin(a) * l * 0.85); c.stroke();
      }
    },
    vessel(c, w, h, u, R) {
      c.fillStyle = lin(c, 0, 0, 0, h, [[0, '#f6f6f4'], [0.75, '#e4e4e1'], [1, '#cfcfcb']]); c.fillRect(0, 0, w, h);
      const x = w / 2, t = h * 0.24, b = h * 0.8, r = u * 0.2;
      c.beginPath(); c.ellipse(x, b, r * 1.25, r * 0.16, 0, 0, 7); c.fillStyle = 'rgba(0,0,0,.14)'; c.fill();
      c.beginPath();
      c.moveTo(x - r * 0.5, t);
      c.bezierCurveTo(x - r * 1.35, t + (b - t) * 0.15, x - r * 1.3, b - (b - t) * 0.12, x - r * 0.75, b);
      c.lineTo(x + r * 0.75, b);
      c.bezierCurveTo(x + r * 1.3, b - (b - t) * 0.12, x + r * 1.35, t + (b - t) * 0.15, x + r * 0.5, t);
      c.closePath();
      c.fillStyle = lin(c, x - r * 1.2, 0, x + r * 1.2, 0, [[0, '#55595b'], [0.18, '#f3f4f4'], [0.42, '#8d9193'], [0.62, '#fafafa'], [0.85, '#6a6e70'], [1, '#2f3233']]); c.fill();
      c.save(); c.clip();
      for (let i = 0; i < 700; i++) {
        const px = x + (R() - 0.5) * r * 2.6, py = t + R() * (b - t);
        c.fillStyle = R() < 0.5 ? `rgba(255,255,255,${R() * 0.6})` : `rgba(20,22,23,${R() * 0.45})`;
        c.fillRect(px, py, u * 0.004 * (1 + R() * 3), u * 0.012 * (1 + R() * 3));
      }
      c.restore();
      c.beginPath(); c.ellipse(x, t, r * 0.5, r * 0.09, 0, 0, 7); c.fillStyle = '#3a3d3f'; c.fill();
    },
    signal(c, w, h, u, R) {
      c.fillStyle = lin(c, 0, 0, w, h, [[0, '#041317'], [1, '#0b262b']]); c.fillRect(0, 0, w, h);
      const x = w / 2, y = h / 2, r = u * 0.33;
      disc(c, x, y, r, rad(c, x, y, 0, r, [[0, '#5fb3bd'], [0.5, '#22616a'], [1, '#06181c']], x - r * 0.3, y - r * 0.35));
      for (let la = -85; la <= 85; la += 4.5)
        for (let lo = 0; lo < 180; lo += 4.5 / Math.max(0.2, Math.cos((la * Math.PI) / 180))) {
          const A = (la * Math.PI) / 180, B = ((lo - 90) * Math.PI) / 180 + Math.sin(A * 3) * 0.2;
          const px = x + Math.cos(A) * Math.sin(B) * r, py = y - Math.sin(A) * r * 0.98 + Math.cos(B) * Math.cos(A) * r * 0.12;
          const z = Math.cos(A) * Math.cos(B);
          disc(c, px, py, u * 0.0028 * (0.6 + z), `rgba(215,245,248,${0.15 + z * 0.7 * (0.5 + R() * 0.5)})`);
        }
      disc(c, x - r * 0.3, y - r * 0.35, r * 0.5, rad(c, x - r * 0.3, y - r * 0.35, 0, r * 0.5, [[0, 'rgba(255,255,255,.22)'], [1, 'rgba(255,255,255,0)']]));
    },
    portrait(c, w, h, u) {
      c.fillStyle = lin(c, 0, 0, 0, h, [[0, '#d9d9d6'], [1, '#bdbdb9']]); c.fillRect(0, 0, w, h);
      const x = w / 2;
      c.beginPath(); c.ellipse(x, h * 1.02, w * 0.46, h * 0.3, 0, 0, 7);
      c.fillStyle = lin(c, 0, h * 0.72, 0, h, [[0, '#ecece9'], [1, '#c9c9c5']]); c.fill();
      c.fillStyle = '#b9aca2'; c.fillRect(x - w * 0.07, h * 0.56, w * 0.14, h * 0.2);
      c.beginPath(); c.ellipse(x, h * 0.4, w * 0.2, h * 0.2, 0, 0, 7); c.fillStyle = '#8f8a84'; c.fill();
      c.beginPath(); c.ellipse(x, h * 0.44, w * 0.155, h * 0.175, 0, 0, 7);
      c.fillStyle = lin(c, x - w * 0.15, 0, x + w * 0.15, 0, [[0, '#d8cbc1'], [1, '#bfb1a6']]); c.fill();
      c.fillStyle = lin(c, 0, 0, w, h, [[0, 'rgba(255,255,255,.12)'], [1, 'rgba(0,0,0,.18)']]); c.fillRect(0, 0, w, h);
    }
  };

  const seeds = { halo: 11, moss: 23, deep: 37, soft: 41, prism: 53, chair: 67, chrome: 71, facade: 83, ice: 97, iron: 101, vessel: 113, signal: 127, portrait: 131 };
  const cache = new Map();
  window.art = function (id, w, h) {
    const key = id + ':' + w + 'x' + h;
    if (cache.has(key)) return cache.get(key);
    const cv = document.createElement('canvas');
    cv.width = w; cv.height = h;
    const c = cv.getContext('2d');
    (draw[id] || draw.halo)(c, w, h, Math.min(w, h), rng(seeds[id] || 1));
    const url = cv.toDataURL('image/jpeg', 0.86);
    cache.set(key, url);
    return url;
  };
})();
