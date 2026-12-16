// "El hielo flota": cast and props. House style: thick ink outlines, flat colours, cartoon faces.
// Palette: icy blues with warm accents (orange fish, coral molecules, gold labels).
// Every function is a pure function of its arguments (and t). No Math.random, no state between frames.
import { W, H, CX, TAU, INK, at, blob, clamp, ell, hash, ink, lerp, shadow, text } from '/src/stage/engine.js';

export const CREAM = '#fff5db', GOLD = '#ffc65e', RED = '#e0574f', ORANGE = '#ff9a4a';
export const ICE = '#d8f3ff', ICE2 = '#a9ddf3', ICE3 = '#6fbfe0', DEEP = '#1f5a86', WATER = '#3f8fc4', WATER2 = '#2a6fa6';
export const O_COL = '#ef7a63', H_COL = '#fffaf0';

// ---------- tiny drawing helpers ----------
export function stroke(c, color, width) { c.strokeStyle = color; c.lineWidth = width; c.lineCap = c.lineJoin = 'round'; c.stroke(); }
function path(c, pts, close = false) { c.beginPath(); c.moveTo(...pts[0]); for (const p of pts.slice(1)) c.lineTo(...p); if (close) c.closePath(); }
export function line(c, pts, w, color = INK) { path(c, pts); stroke(c, color, w); }
export function curve(c, a, k, b, w, color = INK) { c.beginPath(); c.moveTo(...a); c.quadraticCurveTo(...k, ...b); stroke(c, color, w); }
function paint(c, color, w) { if (w) ink(c, color, w); else { c.fillStyle = color; c.fill(); } }
export function shape(c, pts, color, w = 8) { path(c, pts, true); paint(c, color, w); }
export function round(c, pts, color, w = 8) { c.beginPath(); blob(c, pts); paint(c, color, w); }
export function oval(c, x, y, rx, ry, color, w = 0, rot = 0) { ell(c, x, y, rx, ry, rot); paint(c, color, w); }
export function box(c, x, y, w, h, r, color, lw = 7) { c.beginPath(); c.roundRect(x, y, w, h, r); paint(c, color, lw); }
const rgb = s => s[0] === '#' ? [1, 3, 5].map(i => parseInt(s.slice(i, i + 2), 16)) : s.slice(s.indexOf('(') + 1, -1).split(',').map(Number);
export function mix(a, b, k) {
  const A = rgb(a), B = rgb(b);
  return `rgb(${A.map((v, i) => Math.round(lerp(v, B[i], clamp(k)))).join(',')})`;
}
export function sparkle(c, x, y, r, col = '#fff3b0') {
  if (r < 1) return;
  shape(c, [[x, y - r], [x + r * .22, y - r * .22], [x + r, y], [x + r * .22, y + r * .22], [x, y + r], [x - r * .22, y + r * .22], [x - r, y], [x - r * .22, y - r * .22]], col, 0);
}
// A small cartoon face: eyes at ±dx, mood 'happy' | 'sad' | 'shock' | 'sleepy' | 'meh' | 'wink'
export function face(c, x, y, r, mood = 'happy', look = [0, 0], blink = 0) {
  const dx = r * .38, ey = y - r * .1, er = r * .17, lx = look[0] * er * .5, ly = look[1] * er * .5;
  for (const s of [-1, 1]) {
    const ex = x + s * dx;
    if (mood === 'sleepy' || blink > .5 || (mood === 'wink' && s > 0)) { curve(c, [ex - er, ey], [ex, ey + er * .9], [ex + er, ey], Math.max(3, r * .09)); continue; }
    const big = mood === 'shock' ? 1.25 : 1;
    oval(c, ex, ey, er * big, er * 1.2 * big, CREAM, Math.max(3, r * .06));
    oval(c, ex + lx, ey + ly + er * .15, er * .55 * big, er * .7 * big, INK);
    oval(c, ex + lx - er * .2, ey + ly - er * .15, er * .2, er * .2, '#fff');
  }
  oval(c, x - r * .62, y + r * .22, r * .14, r * .08, 'rgba(240,110,120,.5)'); oval(c, x + r * .62, y + r * .22, r * .14, r * .08, 'rgba(240,110,120,.5)');
  const my = y + r * .3, lw = Math.max(3, r * .08);
  if (mood === 'shock') oval(c, x, my + r * .05, r * .13, r * .17, '#8c2b4a', lw * .7);
  else if (mood === 'sad') curve(c, [x - r * .22, my + r * .12], [x, my - r * .06], [x + r * .22, my + r * .12], lw);
  else if (mood === 'meh') line(c, [[x - r * .18, my + r * .04], [x + r * .18, my + r * .04]], lw);
  else if (mood === 'sleepy') curve(c, [x - r * .12, my], [x, my + r * .1], [x + r * .12, my], lw);
  else { c.beginPath(); c.moveTo(x - r * .25, my - r * .02); c.quadraticCurveTo(x, my + r * .38, x + r * .25, my - r * .02); c.closePath(); ink(c, '#8c2b4a', lw * .7); }
}

// ---------- backgrounds ----------
export function backdrop(c, top, bottom) {
  const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, top); g.addColorStop(1, bottom); c.fillStyle = g; c.fillRect(0, 0, W, H);
}
export function rays(c, x, y, t, col = 'rgba(255,255,255,.1)', n = 14) {
  c.save(); c.fillStyle = col;
  for (let i = 0; i < n; i++) { const a = i / n * TAU + t * .08; c.beginPath(); c.moveTo(x, y); c.arc(x, y, 1900, a, a + TAU / n / 2); c.closePath(); c.fill(); }
  c.restore();
}
// Falling snow: each flake's position is a closed-form function of t.
export function snow(c, t, n = 40, a = 1, y0 = 0, y1 = H) {
  if (a <= 0) return;
  c.save(); c.globalAlpha = clamp(a);
  for (let i = 0; i < n; i++) {
    const v = 60 + 80 * hash(i * 3 + 1), r = 5 + 8 * hash(i * 3 + 2), span = y1 - y0;
    const y = y0 + ((hash(i * 3) * span + t * v) % span), x = W * hash(i * 5 + 7) + 30 * Math.sin(t * .9 + i);
    ell(c, x, y, r); c.fillStyle = 'rgba(255,255,255,.9)'; c.fill();
  }
  c.restore();
}
// A frosty "lab" backdrop for the glassware shots
export function frost(c, t) {
  backdrop(c, '#cfeaf6', '#8ec6e2'); rays(c, CX, 520, t, 'rgba(255,255,255,.16)');
  c.fillStyle = '#6aa6c8'; c.fillRect(0, 1180, W, H - 1180); // table
  c.fillStyle = '#5b95b8'; c.fillRect(0, 1180, W, 22);
  line(c, [[-10, 1180], [W + 10, 1180]], 8);
}

// ---------- the water molecule (a character) ----------
// An oxygen head with two little hydrogen hands about 104° apart. dir: angle the hands' bisector points to (radians,
// 0 = right, PI/2 = down). glow 0..1: the hands light up (a hydrogen bond being held).
export function molecule(c, o = {}) {
  const { x = 0, y = 0, s = 1, t = 0, dir = Math.PI / 2, mood = 'happy', glow = 0, look = [0, 0], blink = 0, wob = 0 } = o;
  at(c, x, y, 0, s, s, () => {
    const R = 46, half = 52 * Math.PI / 180;
    for (const sg of [-1, 1]) {
      const a = dir + sg * half, hx = Math.cos(a) * 66, hy = Math.sin(a) * 66;
      line(c, [[Math.cos(a) * 30, Math.sin(a) * 30], [hx, hy]], 22); line(c, [[Math.cos(a) * 30, Math.sin(a) * 30], [hx, hy]], 9, '#f4b2a2');
      if (glow > 0) { c.save(); c.globalAlpha = clamp(glow) * .7; oval(c, hx, hy, 34, 34, '#fff3b0'); c.restore(); }
      oval(c, hx, hy, 20, 20, glow > .5 ? '#fff6c8' : H_COL, 6);
    }
    oval(c, 0, 0, R + 2 * Math.sin(t * 5 + wob), R - 2 * Math.sin(t * 5 + wob), O_COL, 8);
    oval(c, -15, -18, 12, 8, 'rgba(255,255,255,.55)', 0, -.5);
    face(c, 0, 2, R * .9, mood, look, blink);
  });
}

// ---------- ice cube (a character) and plain solid cubes ----------
export function iceCube(c, x, y, size, o = {}) {
  const { t = 0, rot = 0, mood = 'happy', look = [0, 0], faceOn = true } = o, h = size / 2;
  at(c, x, y, rot, 1, 1, () => {
    box(c, -h, -h, size, size, size * .18, 'rgba(225,246,255,.95)', 9);
    c.save(); c.beginPath(); c.roundRect(-h, -h, size, size, size * .18); c.clip();
    shape(c, [[-h, -h], [h * .1, -h], [-h, h * .1]], 'rgba(255,255,255,.7)', 0);
    line(c, [[h * .45, -h * .65], [h * .7, -h * .3]], size * .05, 'rgba(160,215,240,.9)');
    c.restore();
    if (faceOn) face(c, 0, h * .15, size * .42, mood, look);
  });
}
export function cube(c, x, y, size, col, o = {}) {
  const { rot = 0, mood = 'meh', look = [0, 1] } = o, h = size / 2;
  at(c, x, y, rot, 1, 1, () => {
    box(c, -h, -h, size, size, size * .14, col, 8);
    shape(c, [[-h + 6, -h + 6], [h * .2, -h + 6], [-h + 6, h * .2]], 'rgba(255,255,255,.25)', 0);
    face(c, 0, h * .12, size * .4, mood, look);
  });
}
// A glass beaker. inner(clip) is drawn inside the glass, after the liquid, so contents look submerged where needed.
// level: the liquid surface y (local). Origin: centre of the base.
export function beaker(c, x, y, w, h, liquid, level, inner, o = {}) {
  const { t = 0, wave = 1, over } = o, l = -w / 2, r = w / 2;
  at(c, x, y, 0, 1, 1, () => {
    shadow(c, 0, 6, w * .55, .22);
    box(c, l, -h, w, h, 26, 'rgba(240,250,255,.35)', 0);
    c.save(); c.beginPath(); c.roundRect(l, -h, w, h, 26); c.clip();
    c.beginPath(); c.moveTo(l - 10, -level);
    for (let i = 0; i <= 20; i++) { const xx = lerp(l - 10, r + 10, i / 20); c.lineTo(xx, -level + wave * 5 * Math.sin(t * 3 + i * .8)); }
    c.lineTo(r + 10, 10); c.lineTo(l - 10, 10); c.closePath(); c.fillStyle = liquid; c.fill();
    if (inner) inner();
    c.beginPath(); c.moveTo(l - 10, -level); for (let i = 0; i <= 20; i++) { const xx = lerp(l - 10, r + 10, i / 20); c.lineTo(xx, -level + wave * 5 * Math.sin(t * 3 + i * .8)); }
    stroke(c, 'rgba(255,255,255,.75)', 6);
    c.restore();
    if (over) over();
    c.beginPath(); c.roundRect(l, -h, w, h, 26); stroke(c, INK, 10);
    line(c, [[l + 22, -h + 40], [l + 22, -60]], 10, 'rgba(255,255,255,.7)');
  });
}

// ---------- element badges (gallium, bismuth, silicon) ----------
export function badge(c, x, y, r, sym, col, o = {}) {
  const { t = 0, mood = 'happy', k = 1, wave = 0 } = o;
  if (k <= 0) return;
  at(c, x, y + 6 * Math.sin(t * 3 + x), .08 * Math.sin(t * 2 + x) + wave * .25 * Math.sin(t * 12), k, k, () => {
    shadow(c, 0, r + 20, r * .8, .18);
    oval(c, 0, 0, r, r, col, 9);
    oval(c, -r * .35, -r * .4, r * .25, r * .15, 'rgba(255,255,255,.45)', 0, -.5);
    text(c, sym, 0, -r * .3, r * .62, { fill: CREAM, lw: r * .13 });
    face(c, 0, r * .38, r * .5, mood);
  });
}

// ---------- a cute fish (faces left; flip to face right) ----------
// mood: 'happy' | 'sleepy' | 'shock'; frozen 0..1 draws it stiff and pale.
export function fishy(c, x, y, s, o = {}) {
  const { t = 0, flip = false, mood = 'happy', frozen = 0, col = ORANGE, ph = 0, rot = 0 } = o;
  const sw = (1 - frozen) * Math.sin(t * (mood === 'sleepy' ? 2.5 : 6) + ph);
  at(c, x, y, rot, flip ? -s : s, s, () => {
    const body = mix(col, '#cfeaf7', frozen * .6), dark = mix('#d0662a', '#7fb3cc', frozen * .6);
    at(c, 80, 0, sw * .25, 1, 1, () => shape(c, [[-6, 0], [62, -46], [50, 0], [62, 46]], dark, 8)); // tail
    shape(c, [[-20, -48], [30, -72], [52, -38]], dark, 7); // top fin
    oval(c, 0, 0, 92, 58, body, 9);
    c.save(); ell(c, 0, 0, 92, 58); c.clip(); oval(c, 10, 40, 90, 30, 'rgba(255,240,210,.5)'); for (const sx of [10, 40]) curve(c, [sx, -40], [sx + 16, 0], [sx, 40], 6, 'rgba(160,60,20,.35)'); c.restore();
    at(c, 4, 16, .3 + sw * .3, 1, 1, () => shape(c, [[0, 0], [34, 10], [8, 26]], dark, 6)); // side fin
    const ex = -46, ey = -12;
    if (mood === 'sleepy') curve(c, [ex - 14, ey], [ex, ey + 10], [ex + 14, ey], 6);
    else { const b = mood === 'shock' ? 1.3 : 1; oval(c, ex, ey, 17 * b, 19 * b, CREAM, 6); oval(c, ex - 4, ey + 2, 8 * b, 10 * b, INK); oval(c, ex - 7, ey - 4, 3, 3, '#fff'); }
    if (mood === 'shock') oval(c, -78, 20, 9, 12, '#8c2b4a', 5); else curve(c, [-84, 14], [-74, 26], [-62, 18], 6);
    oval(c, -36, 16, 10, 6, 'rgba(240,100,100,.5)');
    if (frozen > 0) { c.save(); c.globalAlpha = frozen * .5; oval(c, 0, 0, 92, 58, '#e8f8ff'); c.restore(); }
  });
}
export function zzz(c, x, y, t, a = 1) {
  if (a <= 0) return;
  for (let i = 0; i < 3; i++) {
    const u = ((t * .5 + i / 3) % 1);
    c.save(); c.globalAlpha = clamp(a) * Math.sin(u * Math.PI);
    text(c, 'z', x + u * 40 + i * 6, y - u * 90, 30 + i * 8, { fill: CREAM, lw: 7 }); c.restore();
  }
}

// ---------- the lake in cross-section ----------
// Water fills a bowl from y = top to y = bottom. ice: thickness of the floating lid (px). fill: 0..1 counterfactual
// ice piled up from the bottom. layers: 0..1 shows the cold top / ~4 °C bottom colouring. snowA: snow in the sky.
export const LAKE = { top: 520, bottom: 1290, l: 70, r: 1010 };
export function bowl(c, L = LAKE) {
  c.beginPath(); c.moveTo(L.l, L.top);
  c.bezierCurveTo(L.l + 40, L.bottom - 40, L.l + 160, L.bottom, CX, L.bottom);
  c.bezierCurveTo(L.r - 160, L.bottom, L.r - 40, L.bottom - 40, L.r, L.top);
  c.closePath();
}
export function lakeSky(c, t, o = {}) {
  const { snowA = 1, L = LAKE, pines = true } = o;
  backdrop(c, '#7fa9d1', '#dff1fa');
  // pale winter sun and snowy hills behind
  oval(c, 830, 230, 70, 70, '#fff2c2', 0); oval(c, 830, 230, 100, 100, 'rgba(255,242,194,.25)', 0);
  round(c, [[-50, L.top], [-40, L.top - 170], [160, L.top - 260], [380, L.top - 170], [520, L.top - 60], [700, L.top - 220], [900, L.top - 300], [1130, L.top - 160], [1130, L.top]], '#eef8ff', 8);
  if (pines) for (const [px, s] of [[170, 1], [930, .8]]) { // two pines on the banks
    box(c, px - 10, L.top - 60 * s, 20, 60 * s, 4, '#7a5a46', 6);
    for (let i = 0; i < 3; i++) shape(c, [[px, L.top - (230 - i * 50) * s], [px - (70 + i * 16) * s, L.top - (110 - i * 40) * s], [px + (70 + i * 16) * s, L.top - (110 - i * 40) * s]], '#3f7d6a', 7);
    for (let i = 0; i < 3; i++) shape(c, [[px, L.top - (230 - i * 50) * s], [px - (40 + i * 10) * s, L.top - (170 - i * 44) * s], [px + (40 + i * 10) * s, L.top - (170 - i * 44) * s]], '#f4fbff', 0);
  }
  snow(c, t, 34, snowA, 0, L.top);
}
export function lake(c, t, o = {}) {
  const { ice = 0, fill = 0, layers = 0, L = LAKE, inner, tint = 0 } = o;
  // ground
  c.fillStyle = '#8a6a50'; c.fillRect(0, L.top - 6, W, H - L.top + 6);
  c.fillStyle = '#76583f'; for (let i = 0; i < 18; i++) { ell(c, W * hash(i + 1), L.top + 120 + (H - L.top) * hash(i + 4), 18 + 20 * hash(i + 9), 10 + 8 * hash(i + 2)); c.fill(); }
  box(c, -20, L.top - 26, W + 40, 34, 16, '#f4fbff', 7); // snow on the banks
  // water
  c.save(); bowl(c, L); c.clip();
  const g = c.createLinearGradient(0, L.top, 0, L.bottom);
  g.addColorStop(0, mix('#5aa7d6', '#9fd6ef', layers)); g.addColorStop(.5, mix('#3f8fc4', '#4f97c8', layers)); g.addColorStop(1, mix('#22608f', '#2f6aa0', layers));
  c.fillStyle = g; c.fillRect(0, L.top - 10, W, L.bottom - L.top + 20);
  for (let i = 0; i < 6; i++) { const yy = L.top + 120 + i * 120 + 10 * Math.sin(t + i); line(c, [[200 + 60 * Math.sin(i * 3), yy], [330 + 60 * Math.sin(i * 3), yy]], 6, 'rgba(255,255,255,.12)'); }
  if (inner) inner();
  // counterfactual: ice slabs piled up from the bottom
  if (fill > 0) {
    const fy = lerp(L.bottom + 10, L.top - 10, clamp(fill));
    c.fillStyle = 'rgba(214,240,252,.96)'; c.fillRect(0, fy, W, L.bottom - fy + 20);
    c.strokeStyle = 'rgba(120,180,210,.8)'; c.lineWidth = 6;
    for (let i = 0; i < 9; i++) { const yy = L.bottom - 40 - i * 90; if (yy < fy) break; c.beginPath(); c.moveTo(0, yy); c.lineTo(W, yy + 18 * Math.sin(i * 2.1)); c.stroke(); }
    line(c, [[0, fy], [W, fy]], 8);
  }
  if (tint > 0) { c.fillStyle = `rgba(120,140,170,${.35 * tint})`; c.fillRect(0, L.top - 10, W, L.bottom - L.top + 20); }
  c.restore();
  // the floating ice lid
  if (ice > 0) {
    c.save(); bowl(c, L); c.clip();
    box(c, -20, L.top - 14, W + 40, ice + 14, 0, '#e4f6ff', 8);
    c.fillStyle = 'rgba(255,255,255,.7)'; for (let i = 0; i < 8; i++) c.fillRect(80 + i * 120, L.top + 2, 50, Math.max(0, ice * .25));
    c.strokeStyle = 'rgba(140,195,222,.9)'; c.lineWidth = 5; for (let i = 0; i < 6; i++) { const x0 = 120 + i * 150; c.beginPath(); c.moveTo(x0, L.top); c.lineTo(x0 + 26, L.top + ice * .6); c.lineTo(x0 + 6, L.top + ice); c.stroke(); }
    c.restore();
  }
  // bowl outline and mud
  c.save(); c.beginPath(); c.rect(0, L.top - 2, W, H); c.clip(); bowl(c, L); stroke(c, INK, 12); c.restore();
}
// A side thermometer. level 0..1, bulb at the bottom.
export function thermo(c, x, y, h, level, o = {}) {
  const { col = RED } = o;
  box(c, x - 26, y - h, 52, h + 10, 26, CREAM, 8);
  box(c, x - 12, y - 20 - (h - 40) * clamp(level), 24, 20 + (h - 40) * clamp(level), 12, col, 0);
  oval(c, x, y + 26, 40, 40, col, 8);
  for (let i = 1; i < 5; i++) line(c, [[x + 14, y - h * i / 5], [x + 26, y - h * i / 5]], 5);
}

// ---------- weighing scale ----------
// tilt: radians, positive lowers the right pan. left/right(): draw what sits on each pan (origin = pan surface centre).
export function balance(c, x, y, tilt, left, right) {
  at(c, x, y, 0, 1, 1, () => {
    shadow(c, 0, 330, 200, .2);
    shape(c, [[-120, 330], [120, 330], [40, 280], [-40, 280]], '#c58b4f', 8);
    box(c, -18, 0, 36, 290, 12, '#e0a35e', 8);
    at(c, 0, 0, tilt, 1, 1, () => { box(c, -330, -16, 660, 32, 16, '#e0a35e', 8); });
    for (const sg of [-1, 1]) {
      const px = Math.cos(tilt) * 300 * sg, py = Math.sin(tilt) * 300 * sg;
      line(c, [[px, py], [px - 90, py + 120]], 6); line(c, [[px, py], [px + 90, py + 120]], 6);
      c.beginPath(); c.moveTo(px - 140, py + 120); c.quadraticCurveTo(px, py + 190, px + 140, py + 120); c.closePath(); ink(c, '#f0c27a', 8);
      at(c, px, py + 120, 0, 1, 1, sg < 0 ? left : right);
    }
    oval(c, 0, 0, 26, 26, GOLD, 8);
  });
}

// ---------- graduated cylinder (for the volume change) ----------
// level: liquid top in local px from the base; frozen 0..1 turns the content into ice.
export function cylinder(c, x, y, w, h, level, frozen, o = {}) {
  const { t = 0, marks = [] } = o;
  at(c, x, y, 0, 1, 1, () => {
    shadow(c, 0, 8, w * .8, .2);
    box(c, -w / 2 - 40, -20, w + 80, 30, 12, '#bfe6f6', 8);
    box(c, -w / 2, -h, w, h, 20, 'rgba(240,250,255,.4)', 0);
    c.save(); c.beginPath(); c.roundRect(-w / 2, -h, w, h, 20); c.clip();
    const col = mix(WATER, '#e2f5fe', frozen);
    c.fillStyle = col; c.fillRect(-w / 2, -level, w, level + 10);
    if (frozen > 0) { // a faint honeycomb inside the ice
      c.save(); c.globalAlpha = frozen * .5; c.strokeStyle = '#8fc8e2'; c.lineWidth = 4;
      for (let j = 0; j * 52 < level; j++) for (let i = -2; i < 3; i++) { const hx = i * 60 + (j % 2) * 30, hy = -20 - j * 52; c.beginPath(); for (let k = 0; k < 6; k++) { const a = k / 6 * TAU + TAU / 12; c.lineTo(hx + Math.cos(a) * 26, hy + Math.sin(a) * 26); } c.closePath(); c.stroke(); }
      c.restore();
    }
    line(c, [[-w / 2, -level], [w / 2, -level]], 8, frozen > .5 ? '#ffffff' : 'rgba(255,255,255,.8)');
    c.restore();
    for (const [my, lab, col2, side = 1] of marks) { line(c, [[side * (w / 2 - 40), -my], [side * (w / 2 + 10), -my]], 7); text(c, lab, side * (w / 2 + 90), -my, 48, { fill: col2 ?? CREAM, lw: 10 }); }
    c.beginPath(); c.roundRect(-w / 2, -h, w, h, 20); stroke(c, INK, 10);
    line(c, [[-w / 2 + 22, -h + 30], [-w / 2 + 22, -40]], 10, 'rgba(255,255,255,.7)');
  });
}

// ---------- magnifying glass ----------
export function magnifier(c, x, y, r, inner) {
  c.save(); ell(c, x, y, r); c.clip(); inner(); c.restore();
  line(c, [[x + r * .72, y + r * .72], [x + r * 1.45, y + r * 1.45]], 64); line(c, [[x + r * .78, y + r * .78], [x + r * 1.42, y + r * 1.42]], 40, '#c58b4f');
  ell(c, x, y, r); stroke(c, INK, 26); ell(c, x, y, r); stroke(c, GOLD, 12);
  c.save(); ell(c, x, y, r - 30, r - 30, 0, 3.6, 4.4); stroke(c, 'rgba(255,255,255,.6)', 12); c.restore();
}
