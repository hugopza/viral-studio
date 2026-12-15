// Drawing kit. Everything here is a pure function of its arguments: no clocks, no Math.random, no state between frames.
export const W = 1080, H = 1920, CX = 540, CY = 860;
export const TAU = Math.PI * 2;
export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const lerp = (a, b, k) => a + (b - a) * k;
export const inv = (a, b, x) => clamp((x - a) / (b - a));
export const ease = {
  io: k => k * k * (3 - 2 * k), out: k => 1 - (1 - k) ** 3, in: k => k ** 3,
  back: k => 1 + 2.7 * (k - 1) ** 3 + 1.7 * (k - 1) ** 2,
  elastic: k => k <= 0 ? 0 : k >= 1 ? 1 : 2 ** (-9 * k) * Math.sin((k * 9 - .75) * TAU / 3) + 1,
};
export const tween = (t, a, b, f = ease.io) => f(inv(a, b, t));
export const ring = (t, t0, f = 5, d = 5) => t < t0 ? 0 : Math.sin((t - t0) * f * TAU) * Math.exp(-(t - t0) * d); // damped wobble after a hit
export const hash = n => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
export const keys = (t, ks, f = ease.io) => { // [[time, value], ...]
  if (t <= ks[0][0]) return ks[0][1];
  for (let i = 1; i < ks.length; i++) if (t <= ks[i][0]) return lerp(ks[i - 1][1], ks[i][1], (ks[i][2] || f)(inv(ks[i - 1][0], ks[i][0], t)));
  return ks.at(-1)[1];
};
export const INK = '#34122f';
const mix = (a, b, k) => { const p = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)); const A = p(a), B = p(b); return `rgb(${A.map((v, i) => Math.round(lerp(v, B[i], k))).join()})`; };

export function spline(pts, n = 10) { // Catmull-Rom samples through points
  const o = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const a = pts[i - 1] || pts[i], b = pts[i], c = pts[i + 1], d = pts[i + 2] || c;
    for (let j = 0; j < n; j++) {
      const t = j / n, t2 = t * t, t3 = t2 * t;
      o.push([0, 1].map(k => .5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t2 + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t3)));
    }
  }
  o.push(pts.at(-1)); return o;
}
export function blob(c, pts) { // closed smooth path
  const n = pts.length, g = i => pts[(i + n) % n];
  c.moveTo(...g(0));
  for (let i = 0; i < n; i++) {
    const a = g(i - 1), b = g(i), d = g(i + 1), e = g(i + 2);
    c.bezierCurveTo(b[0] + (d[0] - a[0]) / 6, b[1] + (d[1] - a[1]) / 6, d[0] - (e[0] - b[0]) / 6, d[1] - (e[1] - b[1]) / 6, d[0], d[1]);
  }
  c.closePath();
}
const poly = (c, p) => { c.beginPath(); p.forEach((q, i) => i ? c.lineTo(...q) : c.moveTo(...q)); };
export function ell(c, x, y, rx, ry = rx, rot = 0, a = 0, b = TAU) { c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, a, b); }
export function at(c, x, y, rot, sx, sy, fn) { c.save(); c.translate(x, y); c.rotate(rot); c.scale(sx, sy ?? sx); fn(); c.restore(); }
export function ink(c, fill, w = 7, col = INK) { c.fillStyle = fill; c.fill(); c.lineWidth = w; c.strokeStyle = col; c.lineJoin = c.lineCap = 'round'; c.stroke(); }

// ---------- camera ----------
export const camera = (x, y, z, shake = 0, t = 0) => ({ x: x + shake * Math.sin(t * 71), y: y + shake * Math.cos(t * 57), z });
export const sx = (cam, x, p = 1) => CX + (x - cam.x * p) * cam.z;
export function world(c, cam, fn) { c.save(); c.translate(CX, CY); c.scale(cam.z, cam.z); c.translate(-cam.x, -cam.y); fn(); c.restore(); }

// ---------- sea ----------
const SURF = -4200;
export function sea(c, cam, t, o = {}) {
  const dark = o.dark || 0, gy = CY - cam.y * cam.z, hy = gy - 170 * cam.z;
  const d = y => clamp(((y - CY) / cam.z + cam.y - SURF) / -SURF); // 0 at surface, 1 at the bed
  const col = k => mix(k < .5 ? mixh('#7fe6d6', '#2aa7b0', k * 2) : mixh('#2aa7b0', '#12607c', k * 2 - 1), '#0b2340', dark * .75);
  const g = c.createLinearGradient(0, 0, 0, H);
  for (let i = 0; i <= 5; i++) g.addColorStop(i / 5, col(d(H * i / 5)));
  c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.save(); c.globalCompositeOperation = 'screen'; // light shafts
  for (let i = 0; i < 7; i++) {
    const x = ((hash(i) * 1500 - cam.x * .12 * cam.z + t * 8) % 1600 + 1600) % 1600 - 250, w = 60 + hash(i + 9) * 130;
    const a = (.07 + .05 * Math.sin(t * .8 + i * 2)) * (1 - dark * .8), q = c.createLinearGradient(0, 0, 0, hy + 200);
    q.addColorStop(0, `rgba(215,255,235,${a * 2})`); q.addColorStop(1, 'rgba(200,255,240,0)');
    c.fillStyle = q; poly(c, [[x, -50], [x + w, -50], [x + w * 2.2 - 260, hy + 250], [x - 300, hy + 250]]); c.fill();
  }
  c.restore();
  for (const [p, amp, off, k] of [[.18, 150, 120, .28], [.4, 90, 50, .5]]) { // far dunes, hazed by water
    c.beginPath(); c.moveTo(-10, H);
    for (let x = -10; x <= W + 30; x += 30) {
      const u = (x - CX) / cam.z / 420 + cam.x * p / 420 + p * 30;
      c.lineTo(x, hy + 12 - (off + amp * (.5 + .5 * Math.sin(u) * Math.cos(u * .43 + 1))) * cam.z);
    }
    c.lineTo(W + 10, H); c.fillStyle = mix(mixh('#12607c', '#c9b88a', k), '#0b2340', dark * .7); c.fill();
  }
  bed(c, cam, t, gy, hy, dark);
  for (let i = 0; i < 46; i++) { // drifting plankton, three depths
    const p = .5 + hash(i) * .9, r = (1.5 + hash(i + 50) * 4) * p;
    const x = ((hash(i + 7) * 1300 - cam.x * p * cam.z * .8 + Math.sin(t * .6 + i) * 30) % 1300 + 1300) % 1300 - 110;
    const y = ((hash(i + 3) * 2000 - cam.y * p * cam.z + t * 14 * p) % 2000 + 2000) % 2000 - 40;
    ell(c, x, y, r); c.fillStyle = `rgba(235,255,240,${.12 + .22 * hash(i + 31)})`; c.fill();
  }
}
const mixh = (a, b, k) => { const p = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)); const A = p(a), B = p(b); return '#' + A.map((v, i) => Math.round(lerp(v, B[i], clamp(k))).toString(16).padStart(2, '0')).join(''); };
function bed(c, cam, t, gy, hy, dark) {
  if (hy > H) return;
  const g = c.createLinearGradient(0, hy, 0, hy + 900 * cam.z);
  g.addColorStop(0, mix('#b9b78f', '#0b2340', dark * .6)); g.addColorStop(.2, mix('#ecd39a', '#14304a', dark * .6)); g.addColorStop(1, mix('#c58f55', '#14304a', dark * .7));
  c.beginPath(); c.moveTo(-10, H + 10);
  for (let x = -10; x <= W + 30; x += 30) { const u = ((x - CX) / cam.z + cam.x) / 310; c.lineTo(x, hy + 9 * Math.sin(u) * cam.z); }
  c.lineTo(W + 10, H + 10); c.fillStyle = g; c.fill(); c.save(); c.clip();
  c.lineCap = 'round';
  for (let j = 0; j < 13; j++) { // sand ripples with fake perspective
    const k = j / 12, wy = -150 + 1000 * k ** 1.7, y = gy + wy * cam.z, p = .82 + .4 * k, step = 260 + 130 * k;
    if (y > H + 40) break;
    const i0 = Math.floor((cam.x * p - 620 / cam.z) / step), i1 = Math.ceil((cam.x * p + 620 / cam.z) / step);
    for (let i = i0; i <= i1; i++) {
      const h = hash(i * 13 + j * 57), x = CX + ((i + h * .7) * step - cam.x * p) * cam.z, w = (50 + 110 * hash(i + j * 9)) * (.6 + k) * cam.z;
      c.beginPath(); c.moveTo(x - w, y); c.quadraticCurveTo(x, y - (8 + 16 * k) * cam.z, x + w, y + 3);
      c.lineWidth = (3 + 5 * k) * cam.z; c.strokeStyle = `rgba(120,72,45,${.16 + .1 * h})`; c.stroke();
      c.beginPath(); c.moveTo(x - w * .8, y + 7 * cam.z); c.quadraticCurveTo(x, y - (2 + 14 * k) * cam.z, x + w * .8, y + 9 * cam.z);
      c.lineWidth = (2 + 3 * k) * cam.z; c.strokeStyle = 'rgba(255,240,200,.35)'; c.stroke();
      if (h > .72) { ell(c, x + w, y + 12 * cam.z, 9 * (1 + k) * cam.z, 6 * (1 + k) * cam.z); c.fillStyle = 'rgba(125,84,70,.5)'; c.fill(); }
    }
  }
  c.globalCompositeOperation = 'screen'; // caustics
  for (let j = 0; j < 9; j++) {
    c.beginPath();
    for (let x = -40; x <= W + 40; x += 36) {
      const u = (x - CX) / cam.z + cam.x, y = gy + (-120 + j * 88 + 26 * Math.sin(u / 95 + t * 1.3 + j * 2) + 18 * Math.sin(u / 47 - t * 1.7 + j)) * cam.z;
      x < 0 ? c.moveTo(x, y) : c.lineTo(x, y);
    }
    c.lineWidth = (5 + 3 * Math.sin(t + j)) * cam.z; c.strokeStyle = `rgba(255,250,205,${.13 * (1 - dark)})`; c.stroke();
  }
  c.restore();
}
export const shadow = (c, x, y, w, a = .28) => { ell(c, x, y, w, w * .16); c.fillStyle = `rgba(60,25,60,${a})`; c.fill(); };

export function bubble(c, x, y, r, a = 1) {
  ell(c, x, y, r); c.fillStyle = `rgba(210,255,250,${.2 * a})`; c.fill(); c.lineWidth = Math.max(2, r * .14); c.strokeStyle = `rgba(240,255,252,${.85 * a})`; c.stroke();
  ell(c, x - r * .35, y - r * .35, r * .22, r * .14, -.7); c.fillStyle = `rgba(255,255,255,${.95 * a})`; c.fill();
}
export function bubbles(c, t, t0, x, y, n = 8, o = {}) { // a burst that starts at t0 and rises
  for (let i = 0; i < n; i++) {
    const k = (t - t0 - i * (o.gap ?? .05)) / (o.life ?? 1.4); if (k <= 0 || k >= 1) continue;
    const r = (o.r ?? 14) * (.5 + hash(i + t0 * 7) * 1), a = (hash(i * 3 + t0) - .5) * (o.spread ?? 120);
    bubble(c, x + a * ease.out(k) + Math.sin(k * 9 + i) * 10, y - k * (o.rise ?? 420) * (.6 + hash(i + 5) * .6), r * (.6 + .5 * k), 1 - k ** 4);
  }
}
export function puff(c, t, t0, x, y, n = 16, o = {}) { // sand kicked up
  for (let i = 0; i < n; i++) {
    const k = (t - t0) / ((o.life ?? .8) * (.6 + .6 * hash(i + 2))); if (k <= 0 || k >= 1) continue;
    const a = -Math.PI * (.08 + .84 * hash(i * 7 + 1)), v = (o.v ?? 200) * (.4 + hash(i + 11)), e = ease.out(k);
    ell(c, x + Math.cos(a) * v * e, y + Math.sin(a) * v * e * .8 + 60 * k * k, (o.r ?? 26) * (.5 + hash(i)) * (.5 + e) * (1 - k * k)); c.fillStyle = `rgb(${i % 3 ? '232,204,150' : '205,168,114'})`; c.fill();
  }
}

// ---------- coconut half: origin at rim centre, bowl hangs below; open = how much of the mouth we see ----------
export function coco(c, x, y, o = {}) {
  const r = o.r ?? 165, op = o.open ?? .26, mud = o.mud ?? 0;
  at(c, x, y, o.rot ?? 0, o.sx ?? 1, o.sy ?? 1, () => {
    c.beginPath(); c.moveTo(-r, 0); c.bezierCurveTo(-r * .98, r * .62, -r * .5, r * .98, 0, r * .98); c.bezierCurveTo(r * .5, r * .98, r * .98, r * .62, r, 0); c.ellipse(0, 0, r, r * op, 0, 0, Math.PI); c.closePath();
    ink(c, '#8a4f2c'); c.save(); c.clip();
    const g = c.createRadialGradient(-r * .4, r * .1, r * .1, 0, r * .2, r * 1.15); g.addColorStop(0, 'rgba(222,150,84,.95)'); g.addColorStop(.55, 'rgba(150,86,46,.5)'); g.addColorStop(1, 'rgba(70,28,36,.75)');
    c.fillStyle = g; c.fillRect(-r, -r, 2 * r, 2 * r); c.lineCap = 'round';
    for (let i = 0; i < 26; i++) { // fibres follow the curvature
      const u = hash(i + 3) * 2 - 1, v = hash(i + 40), x0 = u * r * .95, y0 = r * (op + .05 + v * .5);
      c.beginPath(); c.moveTo(x0, y0); c.quadraticCurveTo(x0 * .92, y0 + r * .14, x0 * .72, y0 + r * (.16 + .16 * hash(i))); c.lineWidth = 2.5 + 2.5 * hash(i + 8); c.strokeStyle = i % 3 ? 'rgba(62,24,28,.5)' : 'rgba(250,190,120,.5)'; c.stroke();
    }
    if (mud > 0) for (let i = 0; i < 15; i++) { ell(c, (hash(i) * 2 - 1) * r * .9, r * (.15 + .75 * hash(i + 20)), r * .3 * mud * (.5 + hash(i + 4)), r * .2 * mud * (.5 + hash(i + 5))); c.fillStyle = i % 2 ? '#6f6650' : '#857a5c'; c.fill(); }
    c.restore();
    if (op > 0) {
      ell(c, 0, 0, r, r * op); ink(c, mixh('#fff3dc', '#8a7d60', mud));
      ell(c, 0, r * .012, r * .86, r * op * .82); c.fillStyle = mixh('#e5c8a2', '#6f6650', mud); c.fill();
      ell(c, 0, r * op * .2, r * .74, r * op * .6); c.fillStyle = mixh('#b98a66', '#564c3c', mud); c.fill();
    } else { c.beginPath(); c.moveTo(-r, 0); c.lineTo(r, 0); c.lineWidth = 7; c.strokeStyle = INK; c.stroke(); }
  });
}

// ---------- octopus ----------
const SKIN = { base: '#f0693f', dark: '#b83a45', light: '#ff9a62', back: '#a8324a', sucker: '#ffe3cf' };
export function arm(c, pts, o = {}) {
  const p = spline(pts, 9), n = p.length, w0 = o.w ?? 46, w1 = o.tip ?? 13, L = [], R = [], M = [];
  for (let i = 0; i < n; i++) {
    const a = p[Math.max(0, i - 1)], b = p[Math.min(n - 1, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1, k = i / (n - 1);
    const w = lerp(w0, w1, k ** .8) / 2, nx = -dy / l, ny = dx / l, s = o.side ?? 1;
    L.push([p[i][0] + nx * w, p[i][1] + ny * w]); R.push([p[i][0] - nx * w, p[i][1] - ny * w]); M.push([p[i][0] + nx * w * .25 * s, p[i][1] + ny * w * .25 * s, w, nx * s, ny * s]);
  }
  const shape = () => { poly(c, L); const e = p[n - 1], a = p[n - 2], th = Math.atan2(e[1] - a[1], e[0] - a[0]); c.arc(e[0], e[1], w1 / 2, th + Math.PI / 2, th - Math.PI / 2, true); for (let i = n - 1; i >= 0; i--) c.lineTo(...R[i]); c.closePath(); };
  shape(); c.lineJoin = 'round'; c.lineWidth = 13; c.strokeStyle = INK; c.stroke();
  c.fillStyle = o.back ? SKIN.back : SKIN.base; c.fill(); c.save(); shape(); c.clip();
  const side = (o.side ?? 1) > 0 ? L : R;
  poly(c, [...side, ...M.slice().reverse().map(m => [m[0], m[1]])]); c.closePath(); c.fillStyle = o.back ? '#862443' : SKIN.dark; c.fill();
  if (!o.back) { poly(c, (side === L ? R : L).map((q, i) => [lerp(q[0], p[i][0], .42), lerp(q[1], p[i][1], .42)])); c.lineWidth = 6; c.lineCap = 'round'; c.strokeStyle = 'rgba(255,176,118,.75)'; c.stroke(); }
  c.restore();
  if (o.suckers !== false) for (let i = 5; i < n - 1; i += 2) { const m = M[i]; ell(c, m[0] + m[3] * m[2] * .42, m[1] + m[4] * m[2] * .42, m[2] * .34); c.fillStyle = o.back ? '#d98f93' : SKIN.sucker; c.fill(); }
}
const BODY = [[-168, 6], [-128, -42], [-104, -92], [-116, -150], [-150, -232], [-152, -318], [-98, -392], [-8, -418], [84, -392], [136, -318], [132, -232], [112, -150], [106, -92], [128, -42], [168, 6], [92, 34], [0, 42], [-92, 34]];
export function body(c, o) {
  const { x, y, s = 1, rot = 0, sq = 0, lag = 0, t = 0, look = [0, 0], lid = 0, brow = 0, eye = 1, poke = 0, happy = 0, wink = 0, siphon = 0 } = o;
  const df = ([px, py]) => {
    const h = clamp(-py / 418), k = h * h;
    let X = px * (1 + sq * .55) + lag * k * 95 + Math.sin(t * 2.1 + h * 3) * 5 * h, Y = py * (1 - sq * .55) + Math.sin(t * 2.6) * 4 * h;
    if (poke) { const d = Math.hypot(px - 130, py + 300); X -= poke * 80 * Math.exp(-d * d / 9000); }
    return [X, Y];
  };
  at(c, x, y, rot, s, s, () => {
    const P = BODY.map(df), path = () => { c.beginPath(); blob(c, P); };
    path(); c.lineWidth = 14; c.lineJoin = 'round'; c.strokeStyle = INK; c.stroke();
    if (siphon) { const a = df([104, -84]); at(c, a[0], a[1], .1, 1, 1, () => { c.beginPath(); c.moveTo(-20, -24); c.quadraticCurveTo(40, -30, 62 + siphon * 16, -20 - siphon * 5); c.lineTo(62 + siphon * 16, 20 + siphon * 5); c.quadraticCurveTo(30, 26, -20, 26); ink(c, SKIN.base); ell(c, 62 + siphon * 16, 0, 9, 20 + siphon * 5); ink(c, '#5d1836', 5); }); }
    path(); c.fillStyle = SKIN.base; c.fill(); c.save(); path(); c.clip();
    const q = df([-50, -300]), g = c.createRadialGradient(q[0], q[1], 20, q[0], q[1], 270); g.addColorStop(0, SKIN.light); g.addColorStop(1, 'rgba(255,154,98,0)'); c.fillStyle = g; c.fillRect(-300, -520, 600, 640);
    c.beginPath(); c.rect(-400, -600, 800, 800); blob(c, P.map(p => [p[0] - 30, p[1] - 20])); c.fillStyle = 'rgba(160,38,70,.62)'; c.fill('evenodd');
    c.lineCap = 'round'; c.strokeStyle = 'rgba(128,28,60,.62)'; // branching veins: the species' field mark
    for (const [w, ...v] of [[9, [20, -205], [34, -262], [18, -322], [40, -372]], [6, [28, -285], [66, -312], [84, -352]], [6, [26, -300], [-14, -326], [-26, -366]], [7, [-96, -215], [-100, -268], [-80, -312]], [5, [-98, -262], [-122, -292]], [5, [92, -205], [98, -250], [116, -272]]]) { poly(c, spline(v.map(df), 6)); c.lineWidth = w; c.stroke(); }
    for (const [a, b, r] of [[-64, -366, 15], [-112, -330, 10], [-34, -392, 8]]) { const z = df([a, b]); ell(c, ...z, r, r * .7, -.6); c.fillStyle = 'rgba(255,226,190,.85)'; c.fill(); }
    c.restore();
    for (const i of [0, 1]) { // eyes sit proud of the head
      const e = df([i ? 62 : -48, -142]), R = 54 * eye, cl = Math.max(lid, i ? wink : 0);
      ell(c, e[0], e[1], R + 11, R + 9); ink(c, SKIN.base, 7);
      if (happy > .5 || cl > .93) { c.beginPath(); happy > .5 ? c.arc(e[0], e[1] + 16, 34, Math.PI * 1.12, Math.PI * 1.88) : c.arc(e[0], e[1] - 14, 34, Math.PI * .15, Math.PI * .85); c.lineWidth = 12; c.strokeStyle = INK; c.stroke(); continue; }
      ell(c, e[0], e[1], R); ink(c, '#fff8e6', 5); c.save(); ell(c, e[0], e[1], R); c.clip();
      const px = e[0] + look[0] * R * .42, py = e[1] + look[1] * R * .42; ell(c, px, py, R * .56); c.fillStyle = '#f2b531'; c.fill();
      c.beginPath(); c.roundRect(px - R * .44, py - R * .22 / Math.max(.7, eye), R * .88, R * .46, R * .22); c.fillStyle = '#1c0b22'; c.fill(); // horizontal slit pupil
      ell(c, px - R * .2, py - R * .24, R * .17); c.fillStyle = '#fff'; c.fill();
      const ly = e[1] - R + 2 * R * cl, sl = brow * (i ? 1 : -1) * 22; // lid doubles as eyebrow
      poly(c, [[e[0] - R - 9, e[1] - R - 60], [e[0] + R + 9, e[1] - R - 60], [e[0] + R + 9, ly - sl], [e[0] - R - 9, ly + sl]]); c.closePath(); ink(c, '#e0563c', 6); c.restore();
      ell(c, e[0], e[1], R); c.lineWidth = 5; c.strokeStyle = INK; c.stroke();
    }
  });
}
// Eight planted feet: a foot only moves during its swing, so it can never skate.
export const HOME = [-372, -190, 196, 368, -262, -92, 104, 268], PH = [0, .5, .12, .62, .3, .8, .42, .92], STR = 210, SW = .36;
export function foot(i, X, s = 1) {
  const L = STR * s, u = X / L + PH[i], n = Math.floor(u), f = u - n, k = inv(1 - SW, 1, f);
  return { x: HOME[i] * s + (n - PH[i] + (1 - SW) / 2 + ease.io(k)) * L, lift: Math.sin(k * Math.PI) * 62 * s, n };
}
// Octopus riding its stacked bowls. rise 0 = sitting on the sand, 1 = full stilts. stiff[i] straightens each arm in turn.
export function stilts(c, o) {
  const { x, y = 0, s = 1, rise = 1, t = 0, shells = 2, sep = 0, stiff = i => 1, extra } = o, r = 165 * s;
  const step = Math.sin(x / (STR * s) * TAU * 2), bob = o.walk === 0 ? 0 : step * 9 * s, roll = o.walk === 0 ? 0 : Math.sin(x / (STR * s) * TAU) * .035;
  const depth = r * .98 + (shells - 1) * 58 * s, hip = y - depth - 10 * s - rise * 235 * s + bob + (o.dy ?? 0);
  shadow(c, x, y + 12 * s, 330 * s);
  const legs = i => {
    const back = i < 4, f = foot(i, x, s), st = stiff(i), gx = x + (f.x - x) * lerp(.95, 1, st), gy = y + (back ? -44 : 14) * s - f.lift * (o.walk === 0 ? 0 : 1), d = Math.sign(HOME[i]);
    const root = [x + d * 70 * s, hip + 4 * s], rim = [x + d * (Math.abs(HOME[i]) < 200 ? 150 : 192) * s, hip + (back ? -4 : 14) * s];
    const knee = [lerp(rim[0], gx, .45) + d * lerp(70, 8, st) * s + (1 - st) * Math.sin(t * 5 + i) * 16 * s, lerp(rim[1], gy, .5) - (1 - st) * 30 * s];
    const toe = [gx + d * 26 * s * (1 - .5 * st), gy], gr = o.grow ?? 1, g = o.gesture?.[i];
    if (gr < .04) return; // grow: 0 = arms still tucked under the shells, 1 = full length
    const leg = [root, rim, knee, [gx, gy - 12 * s], toe].map(p => [root[0] + (p[0] - root[0]) * gr, root[1] + (p[1] - root[1]) * gr]);
    arm(c, g ? leg.map((p, j) => j ? [lerp(p[0], g.pts[j - 1][0] + x, g.k), lerp(p[1], g.pts[j - 1][1] + hip, g.k)] : p) : leg, { w: 48 * s * lerp(.6, 1, gr), tip: 15 * s, back, side: -d });
  };
  [0, 1, 2, 3].forEach(legs);
  for (let i = shells - 1; i >= 0; i--) coco(c, x, hip + 18 * s + i * (58 + sep * 70) * s, { r: r * (1 - i * .0), rot: roll * .8 + (o.tilt ?? 0) * (i ? -1 : 1), open: .2 });
  [4, 5, 6, 7].forEach(legs);
  const sink = o.sink ?? 0; // > 0: the mantle hides down inside the top shell, cut at its rim
  if (sink > 0) { // visible: above the top shell's rim, plus its opening (the front lip stays in front)
    const yc = hip + 18 * s, B = 3000 * s; c.save(); c.beginPath(); c.moveTo(x - B, yc); c.lineTo(x - B, yc - B); c.lineTo(x + B, yc - B); c.lineTo(x + B, yc);
    c.lineTo(x + r * .97, yc); c.ellipse(x, yc, r * .97, r * .2 * .9, 0, 0, Math.PI); c.closePath(); c.clip();
  }
  if (sink < 400 * s) body(c, { ...o, x, y: hip + 8 * s - (o.hop ?? 0) + sink, s, rot: roll + (o.rot ?? 0), lag: (o.lag ?? -.32) - step * .06, sq: (o.sq ?? 0) + step * .025, t });
  if (sink > 0) c.restore();
  extra?.(hip);
}
// Hides the blunt root of an arm that passes in front of the body, so limb and mantle read as one skin.
export const joint = (c, x, y, r) => { const g = c.createRadialGradient(x, y, r * .55, x, y, r * 1.25); g.addColorStop(0, SKIN.base); g.addColorStop(1, 'rgba(240,105,63,0)'); c.fillStyle = g; c.fillRect(x - r * 1.3, y - r * 1.3, r * 2.6, r * 2.6); };
// Octopus resting on loose arms. reach: {i: [[x,y]...]} overrides arm i (0-3 back, 4-7 front) with world points after its root.
export function rest(c, o) {
  const { x, y = 0, s = 1, t = 0, reach = {}, lift = 0 } = o, hip = y - 62 * s - lift; shadow(c, x, y + 10 * s, 260 * s);
  const a = i => {
    if (reach[i] === null) return; // this arm is drawn by the scene
    const back = i < 4, d = Math.sign(HOME[i]), q = reach[i], root = [x + d * 66 * s, hip];
    const w = Math.sin(t * 2.2 + i * 1.7), hx = x + HOME[i] * .92 * s, gy = y + (back ? -34 : 16) * s;
    const p = q ? [root, ...q] : [root, [lerp(x, hx, .72), hip - (6 - w * 6) * s], [hx, gy - 14 * s], [hx + d * 62 * s, gy + 2 * s], [hx + d * 92 * s, gy - (34 + w * 12) * s], [hx + d * 66 * s, gy - (52 + w * 12) * s]];
    arm(c, p, { w: 50 * s, tip: 13 * s, back, side: q?.side ?? -d });
  };
  [0, 1, 2, 3].forEach(a); if (o.under) o.under(); if (o.bodyLast !== false) { [4, 5, 6, 7].filter(i => !reach[i]?.over).forEach(a); }
  body(c, { ...o, y: hip + 12 * s });
  [4, 5, 6, 7].filter(i => reach[i]?.over).forEach(i => { a(i); joint(c, x + Math.sign(HOME[i]) * 66 * s, hip, 33 * s); });
}

// ---------- supporting cast ----------
export function fish(c, x, y, s, o = {}) { // faces left; flip with sx<0
  const { t = 0, mouth = 0, angry = 1, col = ['#4b4a8f', '#2c2a63', '#8f8bd0'], rot = 0, dizzy = 0 } = o, w = Math.sin(t * 7) * 26;
  at(c, x, y, rot, s * (o.flip ?? 1), s, () => {
    c.beginPath(); c.moveTo(250, 0); c.quadraticCurveTo(330, -20 + w * .4, 420, -130 + w); c.quadraticCurveTo(385, 0 + w, 425, 130 + w); c.quadraticCurveTo(330, 30 + w * .4, 250, 0); ink(c, col[1], 9);
    c.beginPath(); c.moveTo(-80, -150); for (let i = 0; i < 6; i++) { c.lineTo(-40 + i * 46, -232 + i * 14); c.lineTo(-18 + i * 46, -160 + i * 12); } c.lineTo(160, -60); c.lineTo(-80, -100); ink(c, col[1], 9);
    const m = mouth * 95, B = [[-292, -34 - m * .62], [-228, -104 - m * .3], [-90, -168], [70, -150], [200, -70], [272, 0], [200, 72], [60, 150], [-100, 160], [-225, 112 + m * .5], [-282, 50 + m], [-190, 22 + m * .1]], p = () => { c.beginPath(); blob(c, B); };
    if (mouth > .05) { c.beginPath(); blob(c, [[-280, -30 - m * .6], [-120, -40], [-110, 50], [-272, 48 + m]]); ink(c, '#5a1233', 8); }
    p(); ink(c, col[0], 10); c.save(); p(); c.clip(); c.beginPath(); blob(c, [[-300, 70], [-100, 80], [120, 60], [270, 20], [240, 200], [-260, 220]]); c.fillStyle = col[2]; c.fill();
    c.strokeStyle = col[1]; c.lineWidth = 7; for (let i = 0; i < 9; i++) { c.beginPath(); c.arc(20 + (i % 3) * 66 + (i / 3 | 0) * 22, -66 + (i / 3 | 0) * 48, 24, -.9, .9); c.stroke(); } c.restore();
    if (mouth > .05 && angry) for (let i = 0; i < 4; i++) { const k = i / 3.4, ux = lerp(-284, -200, k), uy = lerp(-30 - m * .6, 6, k), dy = lerp(46 + m, 30 + m * .2, k); poly(c, [[ux - 10, uy], [ux + 18, uy + 4], [ux + 5, uy + 34]]); c.closePath(); ink(c, '#fff8e6', 4); poly(c, [[ux - 8, dy], [ux + 18, dy - 2], [ux + 4, dy - 30]]); c.closePath(); ink(c, '#fff8e6', 4); }
    c.beginPath(); blob(c, [[-20, 20], [60, 6 + w * .5], [92, 60 + w], [10, 74]]); ink(c, col[1], 8);
    if (dizzy) { c.beginPath(); for (let a = 0; a < 15; a += .3) c.lineTo(-150 + Math.cos(a + t * 8) * a * 2.5, -62 + Math.sin(a + t * 8) * a * 2.5); c.lineWidth = 7; c.strokeStyle = '#fff8e6'; c.stroke(); return; }
    ell(c, -150, -62, 42); ink(c, '#fff3c9', 7); ell(c, -164 , -58, 18, 22); c.fillStyle = '#1c0b22'; c.fill(); ell(c, -170, -68, 7); c.fillStyle = '#fff'; c.fill();
    if (angry) { c.beginPath(); c.moveTo(-212, -82); c.lineTo(-104, -124); c.lineWidth = 17; c.strokeStyle = INK; c.lineCap = 'round'; c.stroke(); }
  });
}
export function diver(c, x, y, s, t, laugh) {
  const b = laugh * Math.abs(Math.sin(t * 13)) * 16;
  at(c, x, y - b, -.07 + laugh * .05 * Math.sin(t * 13), s, s, () => {
    const suit = '#27405f', hi = '#f4b731';
    c.beginPath(); c.roundRect(96, -60, 130, 400, 58); ink(c, hi, 10); c.fillStyle = 'rgba(255,255,255,.35)'; c.fillRect(118, -10, 16, 270);
    const limb = (p, w) => { poly(c, spline(p, 12)); c.lineCap = c.lineJoin = 'round'; c.lineWidth = w + 18; c.strokeStyle = INK; c.stroke(); c.lineWidth = w; c.strokeStyle = suit; c.stroke(); };
    for (const d of [-1, 1]) { // legs planted on the sand, with fins
      limb([[d * 62, 420], [d * 78, 520], [d * 70, 640]], 74);
      c.beginPath(); blob(c, [[d * 70 - 40, 628], [d * 70 + 34, 624], [d * 70 + 40, 668], [d * 70 + d * 120, 700], [d * 70 - d * 60, 706], [d * 70 - 46, 668]]); ink(c, hi, 9);
    }
    c.beginPath(); blob(c, [[-150, 130], [-118, 40], [0, 4], [118, 40], [152, 130], [140, 420], [0, 462], [-140, 420]]); ink(c, suit, 10);
    c.beginPath(); c.moveTo(-84, 34); c.lineTo(-64, 440); c.moveTo(84, 34); c.lineTo(64, 440); c.lineWidth = 24; c.strokeStyle = hi; c.stroke();
    const h1 = [40 + Math.sin(t * 13) * 10, 250]; limb([[120, 110], [215, 240], [120, 300], h1], 62); ell(c, ...h1, 46, 40); ink(c, hi, 8); // hand on belly
    const pt = [-330, 190 + Math.sin(t * 9) * 16]; limb([[-122, 110], [-215, 200], pt], 60); // pointing
    c.beginPath(); c.moveTo(pt[0] + 20, pt[1] - 12); c.lineTo(pt[0] - 78, pt[1] - 2); c.lineCap = 'round'; c.lineWidth = 42; c.strokeStyle = INK; c.stroke(); c.lineWidth = 26; c.strokeStyle = hi; c.stroke(); ell(c, ...pt, 44, 40); ink(c, hi, 8);
    at(c, 0, -20, -.12 * laugh + laugh * .06 * Math.sin(t * 13 + 1), 1, 1, () => {
      ell(c, 0, -110, 150, 160); ink(c, suit, 10); ell(c, -10, -96, 116, 126); ink(c, '#f3bb8d', 8);
      c.beginPath(); c.roundRect(-132, -196, 244, 138, 54); ink(c, '#f2643d', 10); c.beginPath(); c.roundRect(-112, -178, 204, 102, 38); ink(c, '#bdf1ee', 7);
      c.lineWidth = 13; c.strokeStyle = INK; c.lineCap = 'round'; for (const ex of [-62, 42]) { c.beginPath(); c.arc(ex, -110, 30, Math.PI * 1.12, Math.PI * 1.88); c.stroke(); }
      for (const ex of [-104, 84]) { ell(c, ex, -112 + (t * 60 % 34), 8, 12); c.fillStyle = '#4db7e8'; c.fill(); } // tears of laughter
      c.beginPath(); c.moveTo(-98, -172); c.lineTo(-52, -172); c.lineWidth = 9; c.strokeStyle = 'rgba(255,255,255,.9)'; c.stroke();
      poly(c, spline([[40, -14], [150, 20], [176, 110]], 10)); c.lineWidth = 30; c.strokeStyle = INK; c.stroke(); c.lineWidth = 16; c.strokeStyle = '#4d5a6b'; c.stroke();
      c.beginPath(); c.roundRect(-70, -44, 118, 74, 32); ink(c, '#4d5a6b', 9); ell(c, -12, -7, 24); ink(c, hi, 6);
    });
  });
}
// ---------- type ----------
export function text(c, s, x, y, size, o = {}) {
  at(c, x, y, o.rot ?? 0, o.s ?? 1, o.s ?? 1, () => { c.font = `${size}px Lilita`; c.textAlign = o.align ?? 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round'; c.lineWidth = o.lw ?? size * .2; c.strokeStyle = o.stroke ?? INK; if (c.lineWidth && o.lw !== 0) c.strokeText(s, 0, 0); c.fillStyle = o.fill ?? '#fff'; c.fillText(s, 0, 0); });
}
export function captions(c, t, caps, y = 1400) {
  if (globalThis.NO_CAPTIONS) return; // cover frames only
  const q = caps.find(k => t >= k.start && t < k.end); if (!q) return;
  let size = 88; c.font = `${size}px Lilita`; const gap = () => c.measureText(' ').width * 2.1;
  const full = () => q.words.reduce((a, w) => a + c.measureText(w.w).width, 0) + gap() * (q.words.length - 1);
  while (full() > 850) c.font = `${--size}px Lilita`;
  const pop = lerp(.86, 1, ease.back(inv(q.start, q.start + .13, t))); let x = -full() / 2; const g = gap(), ws = q.words.map(w => c.measureText(w.w).width);
  at(c, 500, y, 0, pop, pop, () => q.words.forEach((w, i) => { // centred left of the mobile action buttons
    const on = t >= w.start - .03 && t < (q.words[i + 1]?.start ?? q.end) - .03; text(c, w.w, x + ws[i] / 2, on ? -5 : 0, size, { s: on ? 1.06 : 1, fill: on ? '#ffd84a' : '#fff', lw: size * .24 }); x += ws[i] + g;
  }));
}
let grainTile;
export function finish(c, t, o = {}) { // vignette and film grain
  const g = c.createRadialGradient(CX, 850, 520, CX, 900, 1250); g.addColorStop(0, 'rgba(10,20,50,0)'); g.addColorStop(1, 'rgba(10,16,46,.5)'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  if (!grainTile) { grainTile = new OffscreenCanvas(256, 256); const q = grainTile.getContext('2d'), d = q.createImageData(256, 256); for (let i = 0; i < 65536; i++) { const v = hash(i * .137) * 255; d.data.set([v, v, v, 255], i * 4); } q.putImageData(d, 0, 0); }
  const f = Math.floor(t * 12); c.save(); c.globalCompositeOperation = 'overlay'; c.globalAlpha = .07; c.translate(-hash(f) * 256, -hash(f + 9) * 256); c.fillStyle = c.createPattern(grainTile, 'repeat'); c.fillRect(0, 0, W + 256, H + 256); c.restore();
}
