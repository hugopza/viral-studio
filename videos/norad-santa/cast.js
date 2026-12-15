// "Llamaron a Papá Noel y contestó un coronel": cast and props. Same house style as videos 1-9: thick ink outlines, warm flat colours,
// cartoon faces, with winter touches (snow, garlands, warm lamps). The colonel, officers and volunteers are generic 1950s / present-day
// figures, not likenesses (no portrait of Harry Shoup). Santa, the sleigh and the reindeer are our own generic folklore drawings.
// No logos, no emblems, no real phone numbers. Every function is a pure function of its arguments (and t). No Math.random, no state.
import { W, H, CX, TAU, INK, at, blob, clamp, ell, hash, ink, lerp, shadow, spline, text } from '/src/stage/engine.js';

export const CREAM = '#fff5db', GOLD = '#ffc65e', RED = '#e0574f', GREEN = '#6cc46a', SKIN = '#f1c09a';
export const SANTA = '#d8413e', SANTA2 = '#a82c30', FUR = '#fbf6ee', PINE = '#2f7a4f', PINE2 = '#235c3b', GLASS = '#9fe3d0';

// ---------- tiny drawing helpers (same vocabulary as videos 3-9) ----------
function stroke(c, color, width) { c.strokeStyle = color; c.lineWidth = width; c.lineCap = c.lineJoin = 'round'; c.stroke(); }
function path(c, pts, close = false) { c.beginPath(); c.moveTo(...pts[0]); for (const p of pts.slice(1)) c.lineTo(...p); if (close) c.closePath(); }
export function line(c, pts, w, color = INK) { path(c, pts); stroke(c, color, w); }
export function curve(c, a, k, b, w, color = INK) { c.beginPath(); c.moveTo(...a); c.quadraticCurveTo(...k, ...b); stroke(c, color, w); }
function paint(c, color, w) { if (w) ink(c, color, w); else { c.fillStyle = color; c.fill(); } }
export function shape(c, pts, color, w = 8) { path(c, pts, true); paint(c, color, w); }
export function round(c, pts, color, w = 8) { c.beginPath(); blob(c, pts); paint(c, color, w); }
export function oval(c, x, y, rx, ry, color, w = 0, rot = 0) { ell(c, x, y, rx, ry, rot); paint(c, color, w); }
export function box(c, x, y, w, h, r, color, lw = 7) { c.beginPath(); c.roundRect(x, y, w, h, r); paint(c, color, lw); }
function limb(c, pts, w, color) { path(c, spline(pts, 5)); stroke(c, INK, w + 13); stroke(c, color, w); }
function figure(c, { x = 0, y = 0, s = 1, flip = false, rot = 0 }, draw) { at(c, x, y, rot, flip ? -s : s, s, draw); }
const between = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k)];
export function sparkle(c, x, y, r, col = '#fff3b0') {
  if (r < 1) return;
  shape(c, [[x, y - r], [x + r * .22, y - r * .22], [x + r, y], [x + r * .22, y + r * .22], [x, y + r], [x - r * .22, y + r * .22], [x - r, y], [x - r * .22, y - r * .22]], col, 0);
}

// ---------- backgrounds ----------
export function backdrop(c, top, bottom) {
  const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, top); g.addColorStop(1, bottom); c.fillStyle = g; c.fillRect(0, 0, W, H);
}
export function rays(c, x, y, t, col = 'rgba(255,240,200,.16)', n = 14) {
  c.save(); c.fillStyle = col;
  for (let i = 0; i < n; i++) { const a = i / n * TAU + t * .08; c.beginPath(); c.moveTo(x, y); c.arc(x, y, 1800, a, a + TAU / n / 2); c.closePath(); c.fill(); }
  c.restore();
}
// Falling snow: flake i starts at a hashed x and phase; y wraps with t. Pure function of t.
export function snow(c, t, o = {}) {
  const { n = 60, speed = 90, alpha = .85, y0 = 0, y1 = H, size = 1 } = o;
  c.save(); c.fillStyle = `rgba(255,255,255,${alpha})`;
  for (let i = 0; i < n; i++) {
    const r = (4 + 7 * hash(i * 3.1)) * size, sp = speed * (.6 + .8 * hash(i + 11)), span = y1 - y0 + 40;
    const y = y0 - 20 + ((hash(i + 3) * span + t * sp) % span), x = hash(i * 7.7) * W + 26 * Math.sin(t * (.8 + hash(i)) + i);
    c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill();
  }
  c.restore();
}
// The air-defence operations room, 1955: dark blue walls, a big glass map, desks. floor: y of the floor line.
export function opsRoom(c, t = 0, o = {}) {
  const { floor = 1240, lamp = 1 } = o;
  backdrop(c, '#1d2a4a', '#2c3e63');
  c.fillStyle = 'rgba(255,255,255,.04)'; for (let x = 0; x < W; x += 180) c.fillRect(x, 0, 90, floor);
  // ceiling lamps
  for (const lx of [200, 540, 880]) { line(c, [[lx, 0], [lx, 70]], 6); shape(c, [[lx - 60, 120], [lx + 60, 120], [lx + 30, 70], [lx - 30, 70]], '#3e5478', 7); if (lamp) { c.save(); c.globalAlpha = .1; shape(c, [[lx - 60, 120], [lx + 60, 120], [lx + 220, floor], [lx - 220, floor]], '#fff3c4', 0); c.restore(); } }
  c.fillStyle = '#3a3048'; c.fillRect(0, floor, W, H - floor); line(c, [[0, floor], [W, floor]], 9);
  c.strokeStyle = 'rgba(0,0,0,.18)'; c.lineWidth = 4; for (let y = floor + 70; y < H; y += 90) { c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); }
}
// A cosy home corner (the caller's side): warm wall, a window with snow, a small tree with lights.
export function homeCorner(c, t = 0, o = {}) {
  const { floor = 1260 } = o;
  backdrop(c, '#f2b880', '#e09a68');
  c.fillStyle = 'rgba(255,255,255,.12)'; for (let x = 30; x < W; x += 120) c.fillRect(x, 0, 40, floor);
  // window
  box(c, 560, 220, 400, 460, 20, '#2b3d6a', 12);
  c.save(); c.beginPath(); c.rect(572, 232, 376, 436); c.clip(); snow(c, t, { n: 26, speed: 60, y0: 230, y1: 680 }); c.restore();
  line(c, [[760, 226], [760, 674]], 10, '#a8684a'); line(c, [[566, 450], [954, 450]], 10, '#a8684a');
  box(c, 540, 670, 440, 34, 10, '#c88a5a', 8);
  c.fillStyle = '#b06a4a'; c.fillRect(0, floor, W, H - floor); line(c, [[0, floor], [W, floor]], 9);
}
// Present-day volunteers' hall: a garland of lights, a tree.
export function hall(c, t = 0, o = {}) {
  const { floor = 1250 } = o;
  backdrop(c, '#3a2f5c', '#5a3f6e');
  c.fillStyle = 'rgba(255,255,255,.05)'; for (let x = 0; x < W; x += 160) c.fillRect(x, 0, 80, floor);
  garland(c, t, 0, 210, W, 70);
  tree(c, 960, floor, .9, t);
  c.fillStyle = '#4a3a5a'; c.fillRect(0, floor, W, H - floor); line(c, [[0, floor], [W, floor]], 9);
}
// A sagging garland with blinking bulbs. Bulb on/off is a function of t and index.
export function garland(c, t, x0, y0, x1, sag = 60, n = 12) {
  const pt = k => [lerp(x0, x1, k), y0 + sag * Math.sin(k * Math.PI)];
  c.beginPath(); for (let i = 0; i <= 40; i++) { const [x, y] = pt(i / 40); i ? c.lineTo(x, y) : c.moveTo(x, y); } stroke(c, PINE2, 16); stroke(c, PINE, 9);
  const cols = ['#ff6b6b', '#ffd84a', '#6ad0ff', '#9fff9a'];
  for (let i = 0; i < n; i++) {
    const [x, y] = pt((i + .5) / n), on = Math.sin(t * 3 + i * 1.7) > -.3;
    if (on) oval(c, x, y + 22, 26, 26, 'rgba(255,240,180,.22)', 0);
    oval(c, x, y + 20, 11, 15, on ? cols[i % 4] : '#6a5a6a', 5);
  }
}
export function tree(c, x, y, s, t = 0) {
  at(c, x, y, 0, s, s, () => {
    box(c, -24, -70, 48, 70, 6, '#7a4a2a', 7);
    for (let i = 0; i < 3; i++) { const w = 190 - i * 50, yy = -60 - i * 130; shape(c, [[-w, yy], [w, yy], [0, yy - 210]], i % 2 ? PINE : '#348a58', 9); }
    for (let i = 0; i < 9; i++) { const yy = -110 - i * 40, xx = (hash(i * 5) - .5) * (170 - i * 18); oval(c, xx, yy, 13, 13, ['#ff6b6b', '#ffd84a', '#6ad0ff'][i % 3], 5); }
    star(c, 0, -470, 44 + 4 * Math.sin(t * 4), GOLD);
  });
}
export function star(c, x, y, r, col = GOLD) {
  const pts = []; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * .45 : r; pts.push([x + Math.cos(a) * rr, y + Math.sin(a) * rr]); }
  shape(c, pts, col, 7);
}
// Night over snowy rooftops, a big moon.
export function night(c, t = 0, o = {}) {
  const { moon = [700, 560], moonR = 250 } = o;
  backdrop(c, '#14204a', '#3a4c8a');
  for (let i = 0; i < 40; i++) { const x = hash(i * 9.1) * W, y = hash(i * 4.3) * 1000, tw = .5 + .5 * Math.sin(t * 3 + i); sparkle(c, x, y, 5 + 7 * tw, 'rgba(255,250,220,.9)'); }
  oval(c, moon[0], moon[1], moonR + 40, moonR + 40, 'rgba(255,245,200,.12)'); oval(c, ...moon, moonR, moonR, '#fff3c8', 10);
  oval(c, moon[0] - 70, moon[1] - 40, 40, 34, '#f1e2a8'); oval(c, moon[0] + 80, moon[1] + 60, 30, 26, '#f1e2a8'); oval(c, moon[0] + 20, moon[1] + 120, 22, 18, '#f1e2a8');
}
export function rooftops(c, t = 0, y = 1250) {
  const houses = [[-40, 260, 300], [200, 220, 360], [420, 300, 280], [690, 240, 340], [930, 200, 300]];
  for (const [x, w, h] of houses) {
    box(c, x, y - h, w, h + 400, 0, '#4a3a6a', 8);
    shape(c, [[x - 30, y - h], [x + w / 2, y - h - 130], [x + w + 30, y - h]], '#2e2650', 8);
    round(c, [[x - 30, y - h + 6], [x + w / 2, y - h - 132], [x + w + 30, y - h + 6], [x + w / 2, y - h - 100]], FUR, 6); // snow on roof
    for (let k = 0; k < 2; k++) box(c, x + 40 + k * (w - 130), y - h + 70, 60, 80, 8, Math.sin(t * .7 + x + k) > -.6 ? '#ffd98a' : '#6a5a8a', 6);
  }
  c.fillStyle = FUR; c.fillRect(0, y + 120, W, H - y); line(c, [[0, y + 120], [W, y + 120]], 8);
}

// ---------- the glass map of North America (cartoon, simplified) ----------
// Outline in a 100 x 100 box (x right, y down). The north pole sits above the top edge.
const NA = [[2, 36], [6, 28], [14, 22], [24, 20], [30, 23], [36, 18], [46, 16], [55, 14], [62, 18], [60, 27], [64, 35], [70, 31], [72, 23], [80, 26], [87, 34], [85, 41],
  [89, 45], [80, 49], [77, 56], [74, 64], [70, 70], [73, 79], [69, 81], [66, 73], [58, 72], [52, 75], [49, 83], [54, 92], [47, 95], [38, 85], [32, 73], [26, 61], [22, 50], [18, 42], [12, 39], [7, 38]];
const GL = [[74, 3], [86, 1], [96, 4], [94, 14], [86, 20], [79, 15], [75, 9]];
export const mapPt = (x, y, w, h, u, v) => [x - w / 2 + w * u / 100, y - h / 2 + h * v / 100]; // map coords -> canvas
// x, y: centre; w, h: size of the glass. o.blips: radar blips; o.grid; o.pole: 0..1 highlight of the north pole marker.
export function glassMap(c, x, y, w, h, t = 0, o = {}) {
  const { blips = 1, pole = 0, frame = '#5a6a8a', poleLabel = 'Polo Norte' } = o;
  box(c, x - w / 2 - 22, y - h / 2 - 22, w + 44, h + 44, 18, frame, 10);
  c.save(); c.beginPath(); c.rect(x - w / 2, y - h / 2, w, h); c.clip();
  c.fillStyle = '#123a4a'; c.fillRect(x - w / 2, y - h / 2, w, h);
  c.strokeStyle = 'rgba(159,227,208,.18)'; c.lineWidth = 3;
  for (let i = 1; i < 8; i++) { const gx = x - w / 2 + w * i / 8; c.beginPath(); c.moveTo(gx, y - h / 2); c.lineTo(gx, y + h / 2); c.stroke(); }
  for (let i = 1; i < 6; i++) { const gy = y - h / 2 + h * i / 6; c.beginPath(); c.moveTo(x - w / 2, gy); c.lineTo(x + w / 2, gy); c.stroke(); }
  const P = (u, v) => mapPt(x, y + h * .06, w * .92, h * .86, u, v);
  c.beginPath(); blob(c, NA.map(p => P(...p))); ink(c, '#2f6a5a', 6, GLASS);
  c.beginPath(); blob(c, GL.map(p => P(...p))); ink(c, '#2f6a5a', 6, GLASS);
  // blips: drifting, hashed starts, pure functions of t
  if (blips) for (let i = 0; i < 7; i++) {
    const u = (hash(i * 3.3) * 90 + t * (1.2 + hash(i) * 1.5)) % 100, v = 25 + hash(i * 5.9) * 55, [bx, by] = P(u, v), ph = (t * .8 + hash(i + 2)) % 1;
    oval(c, bx, by, 9, 9, '#9fffb0'); c.beginPath(); c.arc(bx, by, 10 + ph * 34, 0, TAU); c.lineWidth = 3; c.strokeStyle = `rgba(159,255,176,${1 - ph})`; c.stroke();
  }
  // glass sheen
  c.fillStyle = 'rgba(255,255,255,.07)'; c.beginPath(); c.moveTo(x - w / 2 + w * .1, y - h / 2); c.lineTo(x - w / 2 + w * .32, y - h / 2); c.lineTo(x - w / 2 + w * .12, y + h / 2); c.lineTo(x - w / 2 - w * .1, y + h / 2); c.fill();
  c.restore();
  c.beginPath(); c.rect(x - w / 2, y - h / 2, w, h); stroke(c, INK, 8);
  // north pole marker sits at the top edge
  const [px, py] = P(50, 1);
  if (pole > 0) { c.beginPath(); c.arc(px, py, 40 + 10 * Math.sin(t * 6), 0, TAU); c.lineWidth = 8; c.strokeStyle = `rgba(255,216,74,${clamp(pole)})`; c.stroke(); }
  star(c, px, py, 20, '#ffffff');
  if (poleLabel) text(c, poleLabel, px, py + 44, 30, { fill: GLASS, lw: 7 });
}
// The marker drawing of the sleigh on the glass: k 0..1 how much is drawn (stroke order fixed). Map-space position via cx, cy, s.
export function sleighSketch(c, cx, cy, s, k, col = '#ff8a7a') {
  if (k <= 0) return;
  const strokes = [
    [[-90, 0], [-60, 30], [60, 30], [90, 10]], // runner
    [[-70, 30], [-70, -30], [40, -30], [60, 0], [60, 30]], // body
    [[-40, -30], [-40, -70], [-10, -70], [-10, -30]], // Santa body
    [[-25, -70], [-25, -100], [5, -86], [-25, -70]], // hat
    [[60, -10], [150, -40]], // reins
    [[150, -40], [190, -40], [200, -10], [150, -10], [150, -40]], // reindeer
    [[180, -40], [175, -75], [195, -70]], // antler
  ];
  const tot = strokes.length;
  at(c, cx, cy, 0, s, s, () => {
    strokes.forEach((p, i) => {
      const kk = clamp(k * tot - i); if (kk <= 0) return;
      const n = Math.max(2, Math.ceil(p.length * kk)), pts = p.slice(0, n);
      if (kk < 1 && n >= 2) { const last = p[n - 1], prev = p[n - 2], f = p.length * kk - (n - 1); pts[n - 1] = between(prev, last, clamp(f + 1)); }
      line(c, pts, 9, col);
    });
  });
}
export function radarScope(c, x, y, r, t) {
  oval(c, x, y, r + 16, r + 16, '#4a5a7a', 9); oval(c, x, y, r, r, '#0f2e2a', 6);
  c.save(); ell(c, x, y, r); c.clip();
  c.strokeStyle = 'rgba(159,255,176,.3)'; c.lineWidth = 3; for (let i = 1; i < 4; i++) { c.beginPath(); c.arc(x, y, r * i / 4, 0, TAU); c.stroke(); }
  const a = (t * 2.2) % TAU;
  for (let i = 0; i < 14; i++) { c.beginPath(); c.moveTo(x, y); c.arc(x, y, r, a - (i + 1) * .06, a - i * .06); c.closePath(); c.fillStyle = `rgba(120,255,160,${.35 * (1 - i / 14)})`; c.fill(); }
  for (let i = 0; i < 3; i++) { const ba = hash(i * 4) * TAU, d = r * (.3 + .55 * hash(i + 9)), lit = ((a - ba) % TAU + TAU) % TAU; if (lit < 1.5) oval(c, x + Math.cos(ba) * d, y + Math.sin(ba) * d, 8, 8, `rgba(170,255,190,${1 - lit / 1.5})`); }
  c.restore();
  oval(c, x, y, r, r, 'rgba(0,0,0,0)', 8);
}

// ---------- people (front view) ----------
const LOOK = {
  colonel: { coat: '#5d7590', coat2: '#465a72', trousers: '#4b5f78', shirt: '#cfe0f0', tie: '#2a2a3a', hat: 'cap', hatCol: '#4c627c', hair: '#9a9a9a', moustache: 1, skin: '#f1c09a', jaw: 1, badge: 1 },
  officer: { coat: '#7a8a5a', coat2: '#5c6a42', trousers: '#5c6a42', shirt: '#e8e0c8', tie: '#3a3020', hat: 'none', hatCol: '', hair: '#5a3a24', moustache: 0, skin: '#e8b48c' },
  airman: { coat: '#5d7590', coat2: '#465a72', trousers: '#4b5f78', shirt: '#cfe0f0', tie: '#2a2a3a', hat: 'none', hatCol: '', hair: '#c8883a', moustache: 0, skin: '#f3cba6' },
  vol1: { coat: '#d8413e', coat2: '#a82c30', trousers: '#3a3a5a', jumper: 1, hat: 'none', hair: '#3a2620', skin: '#c98e62', headset: 1, long: 1 },
  vol2: { coat: '#2f7a4f', coat2: '#235c3b', trousers: '#3a3a5a', jumper: 1, hat: 'santa', hatCol: SANTA, hair: '#e8c27a', skin: '#f3cba6', headset: 1 },
  vol3: { coat: '#4a6aa8', coat2: '#36508a', trousers: '#3a3a5a', jumper: 1, hat: 'none', hair: '#1e1a24', skin: '#8a5a3a', headset: 1, moustache: 0, long: 1 },
  vol4: { coat: '#e09a3a', coat2: '#b0782a', trousers: '#3a3a5a', jumper: 1, hat: 'none', hair: '#b8b0a4', skin: '#f1c09a', headset: 1, glasses: 1 },
};
// phone: 0..1 receiver to the ear. point: right arm points to +x. stop: left palm raised. hold: hands in front. marker/eraser: tool in the right hand.
export function person(c, o = {}) {
  const { t = 0, kind = 'colonel', mood = 'happy', look = 0, lookY = 0, lean = 0, phone = 0, point = 0, stop = 0, cheer = 0, hold = 0, marker = 0, eraser = 0, reach = 0, legs = true, talk = 0, salute = 0 } = o;
  const L = LOOK[kind];
  figure(c, o, () => {
    if (legs) {
      shadow(c, 0, 4, 120, .24);
      for (const side of [-1, 1]) { limb(c, [[side * 30, -190], [side * 30, -100], [side * 32, -24]], 34, L.trousers); box(c, side * 32 - 32, -34, 74, 34, 14, '#1e1a22', 6); }
    }
    at(c, 0, -190, lean * .16, 1, 1, () => at(c, 0, 190, 0, 1, 1, () => {
      const pose = side => {
        let e = [side * 96, -300], h = [side * 104, -215];
        const aim = (te, th, w) => { if (w > 0) { e = between(e, te, w); h = between(h, th, w); } };
        if (side === 1) { aim([150, -400], [70, -540], phone); aim([170, -430], [290, -470], point); aim([150, -470], [170, -600], cheer); aim([110, -340], [60, -330], hold); aim([lerp(150, 170, reach), lerp(-380, -640, reach)], [lerp(230, 200, reach), lerp(-420, -860, reach)], Math.max(marker, eraser)); aim([130, -520], [60, -610], salute); }
        else { aim([-150, -400], [-150, -520], stop); aim([-150, -470], [-170, -600], cheer); aim([-110, -340], [-50, -330], hold); }
        return [e, h];
      };
      const back = pose(-1), front = pose(1);
      const arm = (side, [e, h]) => { limb(c, [[side * 72, -410], e, h], 38, L.coat); oval(c, h[0], h[1], 22, 22, L.skin, 6); };
      arm(-1, back);
      if (stop > .5) { const [, h] = back; at(c, h[0], h[1] - 10, -.1, 1, 1, () => { box(c, -26, -50, 52, 62, 18, L.skin, 6); for (let i = 0; i < 4; i++) line(c, [[-16 + i * 11, -48], [-16 + i * 11, -30]], 4, 'rgba(52,18,47,.4)'); }); }
      round(c, [[-86, -440], [-30, -462], [30, -462], [86, -440], [100, -300], [116, -170], [0, -160], [-116, -170], [-100, -300]], L.coat, 10);
      if (L.jumper) { // christmas jumper: a white zigzag band and dots
        c.save(); c.beginPath(); blob(c, [[-86, -440], [-30, -462], [30, -462], [86, -440], [100, -300], [116, -170], [0, -160], [-116, -170], [-100, -300]]); c.clip();
        const zz = []; for (let i = 0; i <= 12; i++) zz.push([-120 + i * 20, -320 + (i % 2 ? 18 : -18)]);
        line(c, zz, 12, FUR); for (let i = 0; i < 5; i++) oval(c, -80 + i * 40, -250, 7, 7, FUR); for (let i = 0; i < 4; i++) sparkle(c, -60 + i * 40, -400, 12, FUR);
        c.restore();
      } else {
        shape(c, [[-30, -462], [30, -462], [0, -380]], L.shirt, 5); // shirt V
        shape(c, [[-10, -450], [10, -450], [8, -400], [0, -388], [-8, -400]], L.tie, 4);
        line(c, [[-30, -462], [0, -360], [30, -462]], 6, L.coat2);
        for (let i = 0; i < 3; i++) oval(c, 0, -340 + i * 50, 7, 7, GOLD, 3);
        box(c, -76, -400, 40, 26, 4, L.coat2, 4); box(c, 36, -400, 40, 26, 4, L.coat2, 4); // pockets
        if (L.badge) { box(c, -82, -452, 44, 14, 3, GOLD, 4); box(c, 38, -452, 44, 14, 3, GOLD, 4); oval(c, -62, -420, 8, 8, '#ff6b6b', 3); oval(c, -48, -420, 8, 8, '#6ad0ff', 3); }
      }
      // head
      at(c, 0, -540, .04 * Math.sin(t * 1.6) * (1 - phone * .6) + phone * .1, 1, 1, () => at(c, 0, 0, 0, 1, 1, () => {
        const hy = L.long ? 1 : 0;
        if (L.hat !== 'cap') round(c, [[-80, -10], [-76, -60], [-40, -88], [40, -88], [76, -60], [80, -10], [70, 40], [-70, 40]], L.hair, 8);
        if (hy) round(c, [[-86, -40], [-96, 60], [-80, 110], [-40, 60], [40, 60], [80, 110], [96, 60], [86, -40]], L.hair, 8);
        if (L.jaw) round(c, [[-72, -40], [-70, 40], [-50, 84], [0, 96], [50, 84], [70, 40], [72, -40], [0, -84]], L.skin, 9);
        else oval(c, 0, 0, 72, 80, L.skin, 9);
        oval(c, -74, 4, 14, 22, L.skin, 6); oval(c, 74, 4, 14, 22, L.skin, 6); // ears
        const fx = look * 12, fy = lookY * 6;
        for (const ex of [-26, 26]) { oval(c, fx + ex, -6, 13, mood === 'wow' ? 18 : 15, CREAM, 4); oval(c, fx + ex + look * 3, -4 + fy, 6, 9, INK); }
        if (L.glasses) for (const ex of [-26, 26]) { ell(c, fx + ex, -6, 22, 20); stroke(c, INK, 5); }
        const brow = mood === 'grumpy' || mood === 'stern' ? 8 : mood === 'wow' ? -10 : mood === 'puzzled' ? -6 : 0;
        const bc = L.hair;
        line(c, [[fx - 44, -36 - brow * .3], [fx - 12, -36 + brow]], 9, bc); line(c, [[fx + 12, -36 + (mood === 'puzzled' ? 6 : brow)], [fx + 44, -36 - brow * .3]], 9, bc);
        curve(c, [fx - 2, 2], [fx + 10, 22], [fx - 8, 26], 5);
        const my = 50, open = talk > 0 ? .5 + .5 * Math.sin(t * 22) : 0;
        if (open > .3) oval(c, fx, my + 2, 14, 6 + 10 * open, '#8c2b4a', 5);
        else if (mood === 'happy' || mood === 'wink') { c.beginPath(); c.moveTo(fx - 24, my - 2); c.quadraticCurveTo(fx, my + 22, fx + 24, my - 2); c.closePath(); ink(c, '#a84a5a', 5); }
        else if (mood === 'wow') oval(c, fx, my + 8, 11, 15, '#8c2b4a', 5);
        else if (mood === 'grumpy' || mood === 'sad') curve(c, [fx - 18, my + 10], [fx, my], [fx + 18, my + 10], 6);
        else if (mood === 'puzzled') curve(c, [fx - 16, my + 6], [fx + 4, my], [fx + 20, my + 8], 6);
        else line(c, [[fx - 14, my + 4], [fx + 14, my + 4]], 6);
        if (L.moustache) round(c, [[fx - 44, 40], [fx - 20, 26], [fx, 32], [fx + 20, 26], [fx + 44, 40], [fx + 20, 44], [fx, 38], [fx - 20, 44]], L.hair, 5);
        oval(c, fx - 48, 24, 12, 7, 'rgba(240,110,110,.45)'); oval(c, fx + 48, 24, 12, 7, 'rgba(240,110,110,.45)');
        if (L.hat === 'cap') { // a plain service cap: crown, band, black visor, a small plain gold disc (no emblem)
          round(c, [[-96, -62], [-80, -120], [0, -136], [80, -120], [96, -62]], L.hatCol, 8);
          box(c, -82, -78, 164, 26, 6, '#2a3446', 6);
          shape(c, [[-74, -54], [74, -54], [60, -30], [-60, -30]], '#1a1a24', 6);
          oval(c, 0, -98, 16, 16, GOLD, 5);
          oval(c, -70, -8, 16, 26, L.hair, 5); oval(c, 70, -8, 16, 26, L.hair, 5);
        }
        if (L.hat === 'santa') { round(c, [[-80, -50], [-40, -120], [40, -126], [120, -60], [100, -40]], L.hatCol, 8); oval(c, 124, -40, 22, 22, FUR, 6); box(c, -90, -70, 180, 34, 16, FUR, 6); }
        if (L.headset) { c.beginPath(); c.arc(0, -10, 88, Math.PI * 1.05, Math.PI * 1.95); stroke(c, INK, 14); stroke(c, '#5a5a6a', 7); box(c, -100, -26, 30, 54, 10, '#3a3a4a', 6); box(c, 70, -26, 30, 54, 10, '#3a3a4a', 6); curve(c, [-86, 20], [-80, 70], [-30, 70], 7, '#3a3a4a'); oval(c, -26, 70, 10, 8, '#3a3a4a', 4); }
      }));
      arm(1, front);
      const hf = front[1];
      if (phone > 0) at(c, hf[0] + 6, hf[1] - 10, -1.2 + .4 * (1 - phone), 1, 1, () => receiver(c, 0, 0, 1));
      if (marker > 0) at(c, hf[0] + 20, hf[1] - 10, -.7, 1, 1, () => { box(c, -10, -60, 20, 70, 6, '#f4f1ea', 5); box(c, -10, -80, 20, 22, 4, RED, 5); });
      if (eraser > 0) at(c, hf[0] + 24, hf[1] - 6, .1, 1, 1, () => { box(c, -40, -26, 80, 44, 10, '#e8d8a8', 6); box(c, -40, 8, 80, 14, 4, '#9a8a6a', 4); });
    }));
  });
}
export const LOOKS = LOOK;

// ---------- phones ----------
// The handset alone, centred on its grip, horizontal.
export function receiver(c, x, y, s, col = '#3a3a48') {
  at(c, x, y, 0, s, s, () => {
    box(c, -70, -14, 140, 28, 14, col, 7);
    round(c, [[-100, -30], [-60, -26], [-56, 20], [-96, 26]], col, 7);
    round(c, [[100, -30], [60, -26], [56, 20], [96, 26]], col, 7);
  });
}
// A desk phone (1950s, black or grey). ring: 0..1 wobble amount. lifted: handset off the cradle.
export function deskPhone(c, x, y, s, o = {}) {
  const { t = 0, ring = 0, lifted = 0, col = '#3a3a48', dial = 0 } = o;
  const wob = ring * Math.sin(t * 60) * .06;
  at(c, x, y, wob, s, s, () => {
    shadow(c, 0, 0, 150, .25);
    round(c, [[-140, 0], [-120, -90], [-60, -120], [60, -120], [120, -90], [140, 0]], col, 9);
    rotary(c, 0, -60, .42, dial);
    if (lifted < 1) at(c, 0, -150 - 120 * lifted, 0, 1, 1, () => receiver(c, 0, 0, 1.15, col));
    box(c, -100, -140, 30, 30, 6, col, 6); box(c, 70, -140, 30, 30, 6, col, 6);
    if (ring > 0) for (const sd of [-1, 1]) for (let i = 0; i < 3; i++) { const r = 190 + i * 40; c.beginPath(); c.arc(0, -80, r, sd > 0 ? -.5 : Math.PI - .5 + .5, sd > 0 ? .1 : Math.PI + .5 - .5 + .6); c.lineWidth = 10; c.strokeStyle = `rgba(255,216,74,${ring * (.9 - i * .25) * (.5 + .5 * Math.sin(t * 20 - i))})`; c.stroke(); }
  });
}
// The rotary dial: rot (radians) turns the finger plate.
export function rotary(c, x, y, s, rot = 0) {
  at(c, x, y, 0, s, s, () => {
    oval(c, 0, 0, 150, 150, '#e8e4d8', 9);
    at(c, 0, 0, rot, 1, 1, () => { oval(c, 0, 0, 132, 132, 'rgba(60,60,80,.85)', 6); for (let i = 0; i < 10; i++) { const a = -Math.PI * .35 - i * TAU / 13; oval(c, Math.cos(a) * 96, Math.sin(a) * 96, 26, 26, '#e8e4d8', 5); } });
    for (let i = 0; i < 10; i++) { const a = -Math.PI * .35 - i * TAU / 13; text(c, String((i + 1) % 10), Math.cos(a) * 96, Math.sin(a) * 96, 26, { fill: INK, lw: 0 }); }
    oval(c, 0, 0, 52, 52, '#fffaf0', 6);
    line(c, [[100, 70], [130, 110]], 10, '#9a9aa8');
  });
}
// A small hand with the index finger out (the caller's; never a whole child). dir: rotation.
export function smallHand(c, x, y, s, rot = 0) {
  at(c, x, y, rot, s, s, () => {
    box(c, -46, 40, 92, 140, 30, '#5aa0d8', 7); // sleeve
    round(c, [[-44, -10], [-40, 50], [40, 54], [48, 0], [30, -26], [-20, -30]], SKIN, 7);
    box(c, -12, -110, 26, 100, 13, SKIN, 6); // index
    for (let i = 0; i < 3; i++) round(c, [[-40 + i * 24, -30], [-36 + i * 24, -54], [-22 + i * 24, -54], [-18 + i * 24, -30]], SKIN, 5);
  });
}

// ---------- Santa, sleigh, reindeer (generic folklore drawings, facing right) ----------
export function santaHead(c, x, y, s, o = {}) {
  const { t = 0, mood = 'happy', look = .3, wink = 0 } = o;
  at(c, x, y, .04 * Math.sin(t * 2), s, s, () => {
    round(c, [[-80, 0], [-70, 90], [-30, 150], [0, 166], [30, 150], [70, 90], [80, 0], [40, 40], [-40, 40]], FUR, 8); // beard
    oval(c, 0, -10, 66, 64, '#f6c8a8', 8);
    round(c, [[-48, 30], [-20, 18], [0, 26], [20, 18], [48, 30], [20, 42], [0, 34], [-20, 42]], FUR, 5); // moustache
    oval(c, 0, 10, 16, 13, '#f0a08a', 5); // nose
    for (const ex of [-24, 24]) { if (wink && ex > 0) curve(c, [ex - 12, -14], [ex, -22], [ex + 12, -14], 6); else { oval(c, ex + look * 6, -16, 8, 11, INK); oval(c, ex + look * 6 - 2, -20, 3, 3, '#fff'); } }
    line(c, [[-38, -40], [-12, -42]], 8, FUR); line(c, [[12, -42], [38, -40]], 8, FUR);
    oval(c, -44, 8, 12, 8, 'rgba(240,110,110,.5)'); oval(c, 44, 8, 12, 8, 'rgba(240,110,110,.5)');
    if (mood === 'happy') { c.beginPath(); c.moveTo(-16, 48); c.quadraticCurveTo(0, 64, 16, 48); c.closePath(); ink(c, '#a84a5a', 4); }
    // hat
    round(c, [[-74, -40], [-50, -110], [20, -130], [100, -90], [120, -40], [70, -60], [0, -60]], SANTA, 8);
    oval(c, 126, -34, 22, 22, FUR, 6);
    box(c, -84, -62, 168, 38, 18, FUR, 7);
  });
}
// The sleigh with Santa aboard, facing right. o.wave: arm up. Reindeer are drawn separately (reindeer()).
export function sleigh(c, x, y, s, o = {}) {
  const { t = 0, wave = 0, rot = 0 } = o;
  at(c, x, y, rot, s, s, () => {
    // sack
    round(c, [[-170, -120], [-200, -220], [-130, -260], [-80, -200], [-90, -120]], '#a8784a', 8);
    // Santa body
    round(c, [[-90, -100], [-80, -200], [-10, -220], [40, -190], [50, -100]], SANTA, 9);
    box(c, -20, -200, 22, 100, 6, FUR, 0);
    const wa = wave * (.6 + .3 * Math.sin(t * 9));
    limb(c, [[10, -180], [60 + 20 * wa, -170 - 60 * wa], [90 + 10 * wa, -150 - 130 * wa]], 34, SANTA);
    oval(c, 90 + 10 * wa, -150 - 130 * wa, 22, 22, FUR, 6);
    santaHead(c, -20, -280, .62, { t, look: .5 });
    // sleigh body
    round(c, [[-230, -140], [-210, -40], [-120, 0], [120, 0], [170, -40], [180, -110], [140, -120], [120, -70], [-150, -70], [-190, -150]], SANTA2, 10);
    curve(c, [-180, -110], [-20, -60], [120, -90], 7, GOLD);
    // runners
    c.beginPath(); c.moveTo(-200, 40); c.lineTo(170, 40); c.quadraticCurveTo(240, 40, 230, -20); c.quadraticCurveTo(220, -50, 196, -30); stroke(c, INK, 20); stroke(c, GOLD, 10);
    line(c, [[-120, 0], [-120, 40]], 12); line(c, [[100, 0], [100, 40]], 12);
  });
}
// A flying reindeer, facing right. Legs gallop as a function of t.
export function reindeer(c, x, y, s, o = {}) {
  const { t = 0, ph = 0 } = o;
  const g = Math.sin(t * 9 + ph);
  at(c, x, y, .05 * Math.sin(t * 9 + ph + 1), s, s, () => {
    const leg = (bx, by, a) => limb(c, [[bx, by], [bx + 30 * Math.cos(a), by + 60], [bx + 60 * Math.cos(a), by + 100]], 20, '#8a5a3a');
    leg(-70, -30, 2.4 - g * .6); leg(60, -30, .4 + g * .6);
    round(c, [[-110, -70], [-60, -110], [60, -110], [110, -80], [100, -20], [0, 0], [-100, -20]], '#a8704a', 8);
    oval(c, -10, -40, 60, 20, '#d8a878', 0);
    leg(-50, -30, 2.4 + g * .6); leg(80, -30, .4 - g * .6);
    oval(c, -120, -80, 20, 14, FUR, 5); // tail
    shape(c, [[70, -100], [110, -190], [150, -170], [100, -80]], '#a8704a', 8); // neck
    at(c, 150, -200, .2, 1, 1, () => {
      line(c, [[-10, -30], [-30, -100], [-60, -120]], 9, '#6a4a2a'); line(c, [[-28, -86], [0, -110]], 8, '#6a4a2a');
      line(c, [[14, -30], [20, -100], [50, -120]], 9, '#6a4a2a'); line(c, [[20, -80], [-4, -106]], 8, '#6a4a2a');
      round(c, [[-30, -20], [-10, -46], [40, -44], [90, -10], [80, 20], [10, 24]], '#a8704a', 8);
      oval(c, 86, 2, 14, 12, '#3a2420', 4); // dark nose (no red nose)
      oval(c, 20, -20, 9, 11, INK); oval(c, 18, -24, 3, 3, '#fff');
      oval(c, -24, -36, 18, 10, '#a8704a', 6, -.6); // ear
    });
    box(c, -60, -110, 120, 20, 8, SANTA2, 5); // harness
    for (let i = 0; i < 3; i++) oval(c, -40 + i * 40, -88, 9, 9, GOLD, 4);
  });
}
// The whole team: two reindeer ahead of the sleigh, reins between. (x, y) is the sleigh.
export function team(c, x, y, s, o = {}) {
  const { t = 0, wave = 0, rot = 0 } = o;
  at(c, x, y, rot, s, s, () => {
    curve(c, [150, -140], [300, -200], [430, -180], 5, '#6a4a2a'); curve(c, [150, -140], [450, -200], [720, -190], 5, '#6a4a2a');
    reindeer(c, 720, -110, .8, { t, ph: 0 });
    reindeer(c, 450, -100, .8, { t, ph: 1.3 });
    sleigh(c, 0, 0, 1, { t, wave });
  });
}

// ---------- paper ----------
// The newspaper ad (generic, our own): Santa with a phone, «¡Llama a Papá Noel!», an invented number, the fine print.
// o.fine: 0..1 highlight on the fine print; o.number: digits string; o.swap: 0..1 two digits trade places.
export function adPaper(c, x, y, s, o = {}) {
  const { t = 0, fine = 0, number = '55-1955', rot = -.03, swap = 0, wobble = 0 } = o;
  at(c, x, y, rot, s, s, () => {
    box(c, -380, -520, 760, 1040, 10, '#f4ecd6', 10);
    c.strokeStyle = 'rgba(52,18,47,.15)'; c.lineWidth = 6; for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(-340, 380 + i * 30); c.lineTo(340, 380 + i * 30); c.stroke(); }
    box(c, -350, -490, 700, 980, 8, 'rgba(0,0,0,0)', 6);
    text(c, '¡LLAMA A', 0, -420, 78, { fill: SANTA2, lw: 0 });
    text(c, 'PAPÁ NOEL!', 0, -340, 92, { fill: SANTA2, lw: 0 });
    santaHead(c, -90, -110, 1.05, { t, look: .4, wink: Math.sin(t * 1.3) > .95 ? 1 : 0 });
    at(c, 120, -110, -.3, 1, 1, () => receiver(c, 0, 0, 1, INK));
    text(c, 'Llámame a mi teléfono:', 0, 110, 40, { fill: INK, lw: 0 });
    // number with an optional swap of the last two digits
    const sx = 220 * swap;
    at(c, 0, 210, wobble * .05 * Math.sin(t * 30), 1, 1, () => {
      box(c, -270, -64, 540, 128, 20, '#fffaf0', 7);
      if (swap <= 0) text(c, number, 0, 4, 104, { fill: INK, lw: 0 });
      else {
        const head = number.slice(0, -2), a = number.slice(-2, -1), b = number.slice(-1);
        c.font = '104px Lilita'; const wh = c.measureText(head).width, wa = c.measureText(a).width, wb = c.measureText(b).width, tot = wh + wa + wb, x0 = -tot / 2;
        text(c, head, x0 + wh / 2, 4, 104, { fill: INK, lw: 0, align: 'center' });
        const pa = x0 + wh + wa / 2, pb = x0 + wh + wa + wb / 2, k = swap;
        text(c, a, lerp(pa, pb, k), 4 - 70 * Math.sin(k * Math.PI), 104, { fill: RED, lw: 0 });
        text(c, b, lerp(pb, pa, k), 4 + 70 * Math.sin(k * Math.PI), 104, { fill: RED, lw: 0 });
      }
    });
    // fine print
    if (fine > 0) { box(c, -330, 300, 660, 70, 30, `rgba(255,216,74,${clamp(fine)})`, 0); }
    text(c, '¡Asegúrate de marcar bien el número!', 0, 336, 34, { fill: INK, lw: 0 });
    for (const [sx2, sy] of [[-300, -470], [300, -470], [-300, 450], [300, 450]]) star(c, sx2, sy, 22, GOLD);
  });
}
// A 1955 front page with a headline. k: unfolds/spins in elsewhere. drawing: the sleigh vignette.
export function frontPage(c, x, y, s, o = {}) {
  const { t = 0, rot = 0, headline = ['¡PAPÁ NOEL', 'TENDRÁ ESCOLTA!'], date = 'Diciembre de 1955' } = o;
  at(c, x, y, rot, s, s, () => {
    box(c, -400, -540, 800, 1080, 8, '#f1ead8', 10);
    text(c, 'EL DIARIO', 0, -470, 64, { fill: INK, lw: 0 });
    line(c, [[-360, -420], [360, -420]], 6); text(c, date, 0, -392, 30, { fill: INK, lw: 0 }); line(c, [[-360, -366], [360, -366]], 4);
    headline.forEach((h, i) => text(c, h, 0, -290 + i * 100, 92, { fill: INK, lw: 0 }));
    box(c, -340, -100, 680, 360, 8, '#cfe3f0', 7);
    c.save(); c.beginPath(); c.rect(-340, -100, 680, 360); c.clip();
    c.fillStyle = '#28345e'; c.fillRect(-340, -100, 680, 360);
    for (let i = 0; i < 14; i++) sparkle(c, -320 + hash(i) * 640, -80 + hash(i + 4) * 300, 6, '#fff8d0');
    team(c, -190, 140, .42, { t, wave: 1 });
    c.restore();
    for (let i = 0; i < 6; i++) { const yy = 300 + i * 36; line(c, [[-340, yy], [-20, yy]], 8, 'rgba(52,18,47,.35)'); line(c, [[20, yy], [340, yy]], 8, 'rgba(52,18,47,.35)'); }
  });
}

// ---------- furniture ----------
export function desk(c, x, y, w, o = {}) {
  const { col = '#8a6a4a', top = '#a8845a' } = o;
  box(c, x - w / 2, y, w, 300, 10, col, 9);
  box(c, x - w / 2 - 20, y - 30, w + 40, 40, 10, top, 9);
  line(c, [[x - w / 2 + 40, y + 120], [x + w / 2 - 40, y + 120]], 6, 'rgba(52,18,47,.35)');
}
// A speech bubble with a tail toward (tx, ty).
export function bubbleSay(c, x, y, k, lines, tx, ty, o = {}) {
  if (k <= 0) return;
  const { size = 62, col = '#fffaf0', fill = INK } = o;
  c.font = `${size}px Lilita`; const w = Math.max(...lines.map(s => c.measureText(s).width)) + 80, h = lines.length * size * 1.1 + 50;
  at(c, x, y, 0, k, k, () => {
    c.beginPath(); c.roundRect(-w / 2, -h / 2, w, h, 40);
    const ax = clamp((tx - x) / k, -w / 2 + 50, w / 2 - 50), sideDown = ty > y;
    c.moveTo(ax - 30, sideDown ? h / 2 - 2 : -h / 2 + 2); c.lineTo((tx - x) / k, (ty - y) / k); c.lineTo(ax + 30, sideDown ? h / 2 - 2 : -h / 2 + 2);
    ink(c, col, 9);
    c.beginPath(); c.roundRect(-w / 2 + 5, -h / 2 + 5, w - 10, h - 10, 36); c.fillStyle = col; c.fill();
    lines.forEach((s, i) => text(c, s, 0, (i - (lines.length - 1) / 2) * size * 1.1 + 3, size, { fill, lw: 0 }));
  });
}
