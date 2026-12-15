// "El tió de Nadal": cast and props. House style: thick ink outlines, warm flat colours, cartoon faces.
// The tió is our own generic design (log, smile, red barretina, checked blanket); the children are generic kids.
// Family-friendly: the tió never shows pain; gifts slide out from under the blanket with a sparkle; nothing brown is "produced".
// Every function is a pure function of its arguments (and t). No Math.random, no state between frames.
import { W, H, CX, TAU, INK, at, blob, clamp, ell, hash, ink, lerp, shadow, spline, text } from '/src/stage/engine.js';

export const CREAM = '#fff5db', GOLD = '#ffc65e', RED = '#d8433c', GREEN = '#2f8a5a', SKIN = '#f1c09a', BLUE = '#4a6fc0';
const BARK = '#a8703f', BARK2 = '#8a5a30', WOOD = '#f1cf8e', RING = '#d9a865';

// ---------- tiny drawing helpers ----------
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
export function sparkle(c, x, y, r, col = '#fff3b0') {
  if (r < 1) return;
  shape(c, [[x, y - r], [x + r * .22, y - r * .22], [x + r, y], [x + r * .22, y + r * .22], [x, y + r], [x - r * .22, y + r * .22], [x - r, y], [x - r * .22, y - r * .22]], col, 0);
}
export function sparkles(c, x, y, r, t, t0, n = 10, col = '#fff3b0') {
  if (t < t0) return;
  for (let i = 0; i < n; i++) {
    const ph = ((t - t0) * 1.3 + hash(i)) % 1, a = hash(i + 5) * TAU, d = r * (.4 + .6 * hash(i + 2));
    sparkle(c, x + Math.cos(a) * d, y + Math.sin(a) * d * .6, 22 * Math.sin(ph * Math.PI), col);
  }
}
// A "plop" puff: a ring of little clouds and a star burst, by age a (seconds since the plop).
export function plop(c, x, y, a, r = 70) {
  if (a < 0 || a > 1.2) return;
  const k = clamp(a / .25), f = 1 - clamp((a - .6) / .6);
  c.save(); c.globalAlpha = f;
  if (a < .2) sparkle(c, x, y, r * 1.3 * (1 - a / .2) + 12, '#fff3b0');
  for (let i = 0; i < 6; i++) { const ang = i / 6 * TAU + .3, d = r * .8 * k; oval(c, x + Math.cos(ang) * d, y + Math.sin(ang) * d * .5 - a * 30, r * .3 * k, r * .26 * k, '#fffaf0', 5); }
  for (let i = 0; i < 5; i++) { const ang = i / 5 * TAU, d = r * 1.3 * k; sparkle(c, x + Math.cos(ang) * d, y + Math.sin(ang) * d * .6, 16 * (1 - k * .5), GOLD); }
  c.restore();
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
// A cosy room: striped wallpaper, a wooden floor from `floor` down, a skirting board. dark 0..1 dims it for the night.
export function room(c, t, o = {}) {
  const { floor = 1180, wall = '#f6d6a6', stripe = 'rgba(255,255,255,.18)', dark = 0 } = o;
  c.fillStyle = wall; c.fillRect(0, 0, W, floor);
  c.fillStyle = stripe; for (let x = 20; x < W; x += 130) c.fillRect(x, 0, 50, floor);
  c.fillStyle = '#b5784a'; c.fillRect(0, floor, W, H - floor);
  for (let r = 0; r < 7; r++) { const y = floor + 30 + r * r * 12 + r * 46; line(c, [[0, y], [W, y]], 4, 'rgba(52,18,47,.22)'); }
  for (let i = 0; i < 9; i++) { const y0 = floor + 30 + i * 40; line(c, [[(i * 237) % W, y0], [(i * 237) % W + 6, y0 + 40]], 3, 'rgba(52,18,47,.15)'); }
  box(c, -20, floor - 34, W + 40, 40, 0, '#e8b980', 7);
  if (dark > 0) { c.fillStyle = `rgba(20,20,60,${.45 * dark})`; c.fillRect(0, 0, W, H); }
}
// A window with a night sky and falling snow (snow positions are a function of t and the flake index).
export function snowWindow(c, t, x, y, w = 260, h = 320) {
  box(c, x - 18, y - 18, w + 36, h + 36, 14, '#e8b980', 9);
  c.save(); c.beginPath(); c.roundRect(x, y, w, h, 8); c.clip();
  const g = c.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, '#1f2a5a'); g.addColorStop(1, '#4a4a8a'); c.fillStyle = g; c.fillRect(x, y, w, h);
  for (let i = 0; i < 26; i++) { const sx = x + ((hash(i) * w + 14 * Math.sin(t * 1.3 + i)) % w), sy = y + ((hash(i + 7) * h + t * (40 + 30 * hash(i + 3))) % h); oval(c, sx, sy, 5 + 3 * hash(i + 1), 5 + 3 * hash(i + 1), '#fffaf0'); }
  oval(c, x + w / 2, y + h + 6, w * .7, 30, '#fffaf0');
  c.restore();
  line(c, [[x + w / 2, y], [x + w / 2, y + h]], 12, '#e8b980'); line(c, [[x, y + h / 2], [x + w, y + h / 2]], 12, '#e8b980');
  box(c, x, y, w, h, 8, 'rgba(0,0,0,0)', 9);
}
// Christmas lights on a sagging string from x0 to x1 (pure function of t).
export function garland(c, t, x0, x1, y, sag = 60, n = 12) {
  const pts = Array.from({ length: 21 }, (_, i) => { const u = i / 20; return [lerp(x0, x1, u), y + sag * 4 * u * (1 - u)]; });
  line(c, pts, 5, '#2a3a2a');
  const cols = ['#ff5a4f', '#ffd84a', '#5ad17a', '#6aa8ff'];
  for (let i = 0; i < n; i++) {
    const u = (i + .5) / n, x = lerp(x0, x1, u), yy = y + sag * 4 * u * (1 - u) + 14, on = .55 + .45 * Math.sin(t * 4 + i * 2.1);
    c.save(); c.globalAlpha = on * .5; oval(c, x, yy, 26, 26, cols[i % 4]); c.restore();
    oval(c, x, yy, 11, 15, cols[i % 4], 4);
  }
}
// A door, open by k (0 shut .. 1 open: the leaf swings toward us and a warm light shows).
export function door(c, x, y, k = 0, o = {}) {
  const { w = 250, h = 560, light = '#ffe2a0' } = o;
  box(c, x - 20, y - h - 20, w + 40, h + 20, 10, '#e8b980', 9);
  box(c, x, y - h, w, h, 4, k > 0 ? light : '#c88a5a', 7);
  if (k > 0) { const lw = w * (1 - .75 * k); shape(c, [[x, y - h], [x + lw, y - h - 30 * k], [x + lw, y + 30 * k], [x, y]], '#c88a5a', 7); oval(c, x + lw - 28, y - h / 2, 10, 10, GOLD, 4); }
  else { box(c, x + 30, y - h + 40, w - 60, h / 2 - 70, 8, '#b87a4a', 5); box(c, x + 30, y - h / 2 + 20, w - 60, h / 2 - 70, 8, '#b87a4a', 5); oval(c, x + w - 34, y - h / 2, 11, 11, GOLD, 4); }
}

// ---------- the tió ----------
// Local frame: floor at y = 0, the log's front (cut) end on the left at x = -200, body to x = +230.
// o: face 0..1 (0 = plain log), hat 0..1, blanket 0..1 (slides on from above), lift 0..1 (blanket raised),
//    squash (a tap: positive squashes), mood smile | giggle | oops | wow | shiver, look -1..1, legs (bool), t.
export function log(c, o = {}) {
  const { len = 430, r = 118, cy = -176, burnt = 0 } = o;
  const x0 = -200, x1 = x0 + len;
  // body
  c.beginPath(); c.moveTo(x0, cy - r); c.lineTo(x1, cy - r); c.ellipse(x1, cy, r * .55, r, 0, -Math.PI / 2, Math.PI / 2); c.lineTo(x0, cy + r); c.closePath();
  ink(c, burnt ? '#6a4630' : BARK, 10);
  // bark grooves
  c.save(); c.beginPath(); c.moveTo(x0, cy - r); c.lineTo(x1, cy - r); c.ellipse(x1, cy, r * .55, r, 0, -Math.PI / 2, Math.PI / 2); c.lineTo(x0, cy + r); c.closePath(); c.clip();
  for (let i = 0; i < 6; i++) { const yy = cy - r + 30 + i * 38; curve(c, [x0 + 40 + 30 * hash(i), yy], [lerp(x0, x1, .5), yy + 14 * (hash(i + 3) - .5)], [x1 - 20 - 50 * hash(i + 6), yy + 6], 6, burnt ? '#4a3020' : BARK2); }
  oval(c, x0 + len * .62, cy - 20, 26, 20, BARK2, 6); oval(c, x0 + len * .62, cy - 20, 10, 8, '#6a4020'); // a knot
  c.restore();
  // cut end
  oval(c, x0, cy, r * .62, r, burnt ? '#5a3a28' : WOOD, 10);
  if (!burnt) for (const k of [.7, .42, .16]) { ell(c, x0, cy, r * .62 * k, r * k); c.lineWidth = 4; c.strokeStyle = RING; c.stroke(); }
}
// The blanket: checked red and green, draped over the log's back two thirds; hem down to the floor.
function blanket(c, k, lift, t) {
  if (k <= 0) return;
  const dy = -lerp(420, 0, k) - 230 * lift, hem = lerp(-6, -150, lift), wav = 8 * Math.sin(t * 2);
  at(c, 0, dy, -.05 * lift, 1, 1, () => {
    const pts = [[-130, hem + 4], [-150, -150], [-120, -282], [-20, -306], [120, -306], [240, -280], [290, -150], [300, hem + wav], [200, hem + 14], [90, hem - 4 - wav], [-20, hem + 12]];
    c.beginPath(); blob(c, pts); c.fillStyle = RED; c.fill();
    c.save(); c.clip();
    c.fillStyle = 'rgba(40,110,70,.55)'; for (let x = -160; x < 320; x += 70) c.fillRect(x, -330, 26, 400);
    c.fillStyle = 'rgba(40,110,70,.45)'; for (let y = -320; y < 40; y += 70) c.fillRect(-160, y, 480, 26);
    c.fillStyle = 'rgba(255,240,210,.35)'; for (let x = -160; x < 320; x += 70) c.fillRect(x + 40, -330, 6, 400);
    c.restore();
    c.beginPath(); blob(c, pts); c.lineWidth = 10; c.strokeStyle = INK; c.stroke();
    for (let i = 0; i < 9; i++) { const x = lerp(-110, 285, i / 8), y = hem + 8 + 6 * Math.sin(i * 1.7); line(c, [[x, y], [x + 3, y + 22]], 5, '#f0d090'); }
  });
}
function hat(c, k, t) {
  if (k <= 0) return;
  const sway = .06 * Math.sin(t * 2.3);
  at(c, -200, -280, 0, k, k, () => {
    c.beginPath(); blob(c, [[-70, 20], [-40, -40], [40, -110], [150, -140], [210, -96], [180, -60], [90, -50], [70, 20]]);
    ink(c, '#d8333a', 9);
    curve(c, [20, -40], [90, -90], [170, -110], 5, 'rgba(140,20,30,.5)');
    box(c, -82, -6, 170, 40, 16, '#a8232a', 8); // band
    at(c, 205, -96, sway * 3, 1, 1, () => oval(c, 0, 0, 22, 22, '#d8333a', 6));
  });
}
function face(c, o) {
  const { t = 0, mood = 'smile', look = 0, face: f = 1 } = o, x = -200 + look * 10, y = -176;
  if (f <= 0) return;
  c.save(); c.globalAlpha = f;
  const blink = ((t * .6 + .3) % 3.1) < .12 && mood !== 'giggle';
  for (const ex of [-30, 30]) {
    if (mood === 'giggle' || blink) curve(c, [x + ex - 16, y - 24], [x + ex, y - 42], [x + ex + 16, y - 24], 7);
    else { oval(c, x + ex, y - 26, 15, mood === 'wow' ? 22 : 19, '#fffaf0', 5); oval(c, x + ex + look * 4, y - 22, 7, 10, INK); oval(c, x + ex + look * 4 + 3, y - 26, 3, 3, '#fff'); }
  }
  const blush = mood === 'oops' ? .75 : .45;
  oval(c, x - 50, y + 12, 16, 10, `rgba(240,100,110,${blush})`); oval(c, x + 50, y + 12, 16, 10, `rgba(240,100,110,${blush})`);
  if (mood === 'oops') { for (const sx of [-1, 1]) for (let i = 0; i < 3; i++) line(c, [[x + sx * (40 + i * 10), y + 2], [x + sx * (34 + i * 10), y + 22]], 4, '#d04a5a'); curve(c, [x - 22, y + 46], [x - 8, y + 36], [x, y + 46], 6); curve(c, [x, y + 46], [x + 8, y + 56], [x + 22, y + 44], 6); }
  else if (mood === 'wow') oval(c, x, y + 44, 14, 18, '#8c2b4a', 5);
  else if (mood === 'shiver') { const j = 3 * Math.sin(t * 40); line(c, [[x - 24, y + 40], [x - 12, y + 34 + j], [x, y + 40], [x + 12, y + 34 - j], [x + 24, y + 40]], 6); }
  else { const open = mood === 'giggle' ? 1 : .55; c.beginPath(); c.moveTo(x - 34, y + 30); c.quadraticCurveTo(x, y + 30 + 46 * open, x + 34, y + 30); c.closePath(); ink(c, '#a84a5a', 6); if (open > .9) oval(c, x, y + 52, 12, 7, '#ff9aa8'); }
  c.restore();
}
export function tio(c, x, y, s, o = {}) {
  const { t = 0, face: f = 1, hat: hk = 1, blanket: bk = 1, lift = 0, squash = 0, legs = true, rot = 0 } = o;
  at(c, x, y, rot, s, s, () => {
    shadow(c, 20, 4, 280, .26);
    const sq = 1 - .08 * squash;
    at(c, 0, 0, 0, 1 + .06 * squash, sq, () => {
      if (legs) for (const lx of [-230, -150]) { line(c, [[lx, -90], [lx - 10, -4]], 30); line(c, [[lx, -90], [lx - 10, -4]], 16, BARK2); }
      log(c, {});
      if (f > 0) { c.save(); c.globalAlpha = f; oval(c, -200, -176, 74, 118, '#f6dba6', 0); c.restore(); }
      face(c, o);
      blanket(c, bk, lift, t);
      hat(c, hk, t);
    });
  });
}

// ---------- children (generic, front three-quarter view) ----------
const KIDS = [
  { top: '#4a7fd0', top2: '#3562aa', hair: '#5a3418', skin: '#f1c09a', pants: '#3a3a5a', long: 0 },
  { top: '#e0603a', top2: '#b84a2a', hair: '#2a1a14', skin: '#e2a67c', pants: '#5a4a6a', long: 1 },
  { top: '#3f9a6a', top2: '#2e7a52', hair: '#c07a2a', skin: '#f6cca8', pants: '#4a3a3a', long: 0 },
];
// swing 0..1: stick from raised (0) to down on the tió (1). sing 0..1 opens the mouth. walk: legs stride with t.
export function kid(c, o = {}) {
  const { x = 0, y = 0, s = 1, flip = false, kind = 0, t = 0, swing = -1, sing = 0, walk = 0, mood = 'happy', look = 0, cheer = 0, hand = 0 } = o;
  const K = KIDS[kind % 3];
  at(c, x, y, 0, flip ? -s : s, s, () => {
    shadow(c, 0, 4, 90, .24);
    const st = walk ? Math.sin(t * 9 + kind) : 0, bob = walk ? Math.abs(Math.sin(t * 9 + kind)) * 10 : 0;
    for (const side of [-1, 1]) { limb(c, [[side * 24, -150], [side * 24 + st * side * 12, -80], [side * 26 + st * side * 24, -20]], 30, K.pants); box(c, side * 26 + st * side * 24 - 28, -28, 62, 28, 12, '#2a1a16', 6); }
    at(c, 0, -bob, 0, 1, 1, () => {
      // back arm (cheer or rest)
      const bh = cheer ? [-110, -400] : [-80, -170];
      limb(c, [[-56, -300], [-90, -240], bh], 30, K.top); oval(c, bh[0], bh[1], 18, 18, K.skin, 5);
      round(c, [[-70, -320], [0, -336], [70, -320], [84, -200], [90, -130], [0, -122], [-90, -130], [-84, -200]], K.top, 9);
      for (let i = 0; i < 3; i++) line(c, [[-60, -200 + i * 22], [60, -200 + i * 22]], 6, K.top2);
      // head
      at(c, 0, -400, .05 * Math.sin(t * 2 + kind), 1, 1, () => {
        if (K.long) round(c, [[-74, 60], [-80, -20], [-50, -76], [50, -76], [80, -20], [74, 60]], K.hair, 8);
        oval(c, 0, 0, 66, 70, K.skin, 8);
        round(c, [[-70, -6], [-60, -60], [-10, -84], [50, -70], [72, -20], [30, -40], [-20, -36]], K.hair, 8);
        const fx = 10 + look * 10;
        for (const ex of [-22, 24]) { if (mood === 'happy' && sing > .5) curve(c, [fx + ex - 10, 0], [fx + ex, -12], [fx + ex + 10, 0], 6); else { oval(c, fx + ex, -2, 10, mood === 'wow' ? 15 : 12, '#fffaf0', 4); oval(c, fx + ex + look * 3, 0, 5, 7, INK); } }
        oval(c, fx - 40, 24, 11, 7, 'rgba(240,110,110,.5)'); oval(c, fx + 44, 24, 11, 7, 'rgba(240,110,110,.5)');
        if (sing > 0) oval(c, fx + 2, 34, 12, 8 + 12 * sing, '#8c2b4a', 5);
        else if (mood === 'wow') oval(c, fx + 2, 36, 10, 14, '#8c2b4a', 5);
        else { c.beginPath(); c.moveTo(fx - 18, 28); c.quadraticCurveTo(fx + 2, 48, fx + 22, 28); c.closePath(); ink(c, '#a84a5a', 5); }
      });
      // front arm with the stick (or holding out a hand)
      if (swing >= 0) {
        const a = lerp(-1.2, .5, swing);
        at(c, 56, -290, a, 1, 1, () => {
          line(c, [[40, -10], [300, -40]], 26); line(c, [[40, -10], [300, -40]], 13, '#c8904a'); oval(c, 300, -40, 8, 8, '#e8b06a', 4);
          limb(c, [[0, 0], [30, 20], [60, -6]], 30, K.top); oval(c, 60, -10, 20, 20, K.skin, 5);
        });
      } else {
        const hh = [lerp(84, 180, hand), lerp(-180, -280, hand)];
        limb(c, [[56, -300], [lerp(96, 150, hand), lerp(-230, -300, hand)], hh], 30, K.top); oval(c, hh[0], hh[1], 18, 18, K.skin, 5);
      }
    });
  });
}

// ---------- the old hearth ----------
// A stone farmhouse fireplace with a plain log burning on firedogs; flames are sums of fixed sines of t.
export function hearth(c, x, y, s, t, o = {}) {
  const { fire = 1 } = o;
  at(c, x, y, 0, s, s, () => {
    box(c, -420, -760, 840, 760, 18, '#cbb89a', 10);
    for (let r = 0; r < 9; r++) for (let i = 0; i < 6; i++) { const off = r % 2 ? 70 : 0, bx = -410 + i * 140 + off, by = -750 + r * 84; if (bx > 400) continue; box(c, bx, by, Math.min(130, 410 - bx), 76, 14, r % 3 ? '#d9c6a6' : '#c4ae8c', 4); }
    box(c, -470, -820, 940, 80, 10, '#8a5a30', 9); // mantel
    c.beginPath(); c.moveTo(-300, 0); c.lineTo(-300, -420); c.quadraticCurveTo(0, -620, 300, -420); c.lineTo(300, 0); c.closePath(); ink(c, '#2a1a22', 10);
    const g = c.createRadialGradient(0, -120, 20, 0, -160, 380); g.addColorStop(0, `rgba(255,170,60,${.55 * fire})`); g.addColorStop(1, 'rgba(255,120,40,0)'); c.fillStyle = g; c.fillRect(-300, -560, 600, 560);
    for (const fx of [-170, 170]) { line(c, [[fx, -10], [fx, -90]], 20); line(c, [[fx, -10], [fx, -90]], 8, '#5a5060'); }
    at(c, 30, 20, 0, .72, .72, () => log(c, { burnt: 1 }));
    if (fire > 0) for (let i = 0; i < 7; i++) {
      const fx = -170 + i * 52, h = (150 + 70 * Math.sin(t * 7 + i * 1.9) + 40 * Math.sin(t * 11.3 + i)) * fire, sw = 16 * Math.sin(t * 5 + i * 2.3);
      for (const [col, k] of [['#ff7a2a', 1], ['#ffc040', .66], ['#fff0a0', .34]]) { c.beginPath(); blob(c, [[fx - 40 * k, -150], [fx - 26 * k + sw * .4, -150 - h * k * .5], [fx + sw, -150 - h * k], [fx + 26 * k + sw * .4, -150 - h * k * .5], [fx + 40 * k, -150]]); c.fillStyle = col; c.fill(); }
    }
    for (let i = 0; i < 10 * fire; i++) { const ph = (t * .5 + hash(i)) % 1; sparkle(c, -120 + 240 * hash(i + 4) + 30 * Math.sin(t * 3 + i), -200 - ph * 380, 9 * (1 - ph), '#ffd36a'); }
  });
}
// A simple radiator (the modern room has no chimney).
export function radiator(c, x, y, s) {
  at(c, x, y, 0, s, s, () => { for (let i = 0; i < 7; i++) box(c, -175 + i * 50, -220, 44, 220, 18, '#f4f0ea', 6); line(c, [[-180, -30], [180, -30]], 10, '#c8c4bc'); });
}

// ---------- props ----------
export function turron(c, x, y, s = 1, rot = 0) {
  at(c, x, y, rot, s, s, () => {
    box(c, -80, -32, 160, 64, 10, '#fbf0d8', 7);
    for (let i = 0; i < 6; i++) oval(c, -54 + i * 22, -8 + 14 * Math.sin(i * 2.1), 8, 5, '#e8c890', 3);
    box(c, -88, -36, 34, 72, 6, GOLD, 6); box(c, 54, -36, 34, 72, 6, GOLD, 6);
  });
}
export function candy(c, x, y, s = 1, col = '#ff5a6a', rot = 0) {
  at(c, x, y, rot, s, s, () => {
    shape(c, [[-30, 0], [-62, -24], [-58, 24]], col, 6); shape(c, [[30, 0], [62, -24], [58, 24]], col, 6);
    oval(c, 0, 0, 36, 28, col, 7); curve(c, [-16, -14], [0, -22], [16, -14], 5, 'rgba(255,255,255,.7)');
  });
}
export function neula(c, x, y, s = 1, rot = 0) {
  at(c, x, y, rot, s, s, () => { box(c, -84, -18, 168, 36, 18, '#f2c674', 6); for (let i = 0; i < 6; i++) curve(c, [-70 + i * 28, -16], [-58 + i * 28, 0], [-70 + i * 28, 16], 4, '#c8903a'); oval(c, 84, 0, 9, 18, '#fbe0a8', 5); });
}
export function toy(c, x, y, s = 1, t = 0) { // a little spinning top
  at(c, x, y, .1 * Math.sin(t * 6), s, s, () => {
    shape(c, [[-60, -40], [60, -40], [0, 50]], '#4a7fd0', 7); box(c, -64, -56, 128, 22, 10, '#ffd84a', 6); line(c, [[0, -56], [0, -90]], 14); oval(c, 0, -94, 10, 10, RED, 4);
  });
}
export function mandarin(c, x, y, s = 1) { at(c, x, y, 0, s, s, () => { oval(c, 0, 0, 44, 40, '#f59a2a', 7); oval(c, -12, -12, 10, 7, 'rgba(255,255,255,.5)'); shape(c, [[0, -40], [24, -60], [34, -44]], '#3f9a5a', 5); }); }
export function bread(c, x, y, s = 1) { at(c, x, y, 0, s, s, () => { round(c, [[-60, 16], [-50, -24], [0, -36], [50, -24], [60, 16]], '#e8b06a', 7); for (const k of [-22, 6, 32]) curve(c, [k - 10, -16], [k, -26], [k + 10, -16], 5, '#b8783a'); }); }
export function cookie(c, x, y, s = 1) { at(c, x, y, 0, s, s, () => { oval(c, 0, 0, 40, 36, '#f0c47a', 7); for (let i = 0; i < 5; i++) oval(c, -18 + 9 * i, -10 + 14 * Math.sin(i * 2.4), 5, 5, '#c8803a'); }); }
export function coal(c, x, y, s = 1) {
  at(c, x, y, 0, s, s, () => { round(c, [[-60, 20], [-50, -30], [-6, -50], [44, -36], [62, 8], [30, 36], [-20, 40]], '#2e2a34', 8); shape(c, [[-30, -24], [0, -38], [-8, -12]], '#5a5468', 0); shape(c, [[20, -10], [40, -20], [34, 8]], '#4a4458', 0); });
}
// A salted herring: silver-blue, a grumpy-funny face, salt crystals sparkling.
export function herring(c, x, y, s = 1, t = 0, o = {}) {
  const { salt = 0, rot = 0 } = o;
  at(c, x, y, rot + .05 * Math.sin(t * 5), s, s, () => {
    shape(c, [[120, 0], [180, -44], [170, 0], [180, 44]], '#8aa0b4', 7);
    round(c, [[-130, 0], [-100, -40], [0, -56], [100, -30], [130, 0], [100, 30], [0, 52], [-100, 36]], '#b8c8d6', 8);
    c.save(); c.beginPath(); blob(c, [[-130, 0], [-100, -40], [0, -56], [100, -30], [130, 0], [100, 30], [0, 52], [-100, 36]]); c.clip();
    c.fillStyle = '#7a92aa'; c.fillRect(-140, -60, 290, 34);
    for (let i = 0; i < 6; i++) curve(c, [-40 + i * 26, -20], [-30 + i * 26, 0], [-40 + i * 26, 20], 3, 'rgba(60,80,110,.35)');
    c.restore();
    curve(c, [-70, -30], [-56, 0], [-70, 30], 5);
    oval(c, -96, -10, 13, 13, '#fffaf0', 4); oval(c, -98, -9, 6, 6, INK);
    curve(c, [-126, 10], [-116, 18], [-106, 12], 5);
    if (salt > 0) for (let i = 0; i < 9; i++) { const a = hash(i) * TAU, d = 70 + 50 * hash(i + 2); box(c, Math.cos(a) * d * 1.4 - 7, Math.sin(a) * d * .7 - 7, 14, 14, 2, '#fffaf0', 3); sparkle(c, Math.cos(a) * d * 1.4, Math.sin(a) * d * .7 - 14, 10 * salt * (.5 + .5 * Math.sin(t * 6 + i)), '#ffffff'); }
  });
}
export function note(c, x, y, s = 1, col = CREAM) { at(c, x, y, -.15, s, s, () => { line(c, [[18, 0], [18, -80]], 16); line(c, [[18, 0], [18, -80]], 6, col); line(c, [[18, -80], [50, -60]], 16); line(c, [[18, -80], [50, -60]], 6, col); oval(c, 0, 0, 24, 18, col, 6, -.4); }); }
// A calendar sheet.
export function calendar(c, x, y, s, day, month, o = {}) {
  const { rot = 0 } = o;
  at(c, x, y, rot, s, s, () => {
    box(c, -150, -170, 300, 340, 24, '#fffaf0', 10);
    box(c, -150, -170, 300, 90, [24, 24, 0, 0], RED, 10);
    text(c, month, 0, -124, 50, { fill: CREAM, lw: 0 });
    text(c, day, 0, 40, 170, { fill: INK, lw: 0 });
    for (const rx of [-80, 80]) box(c, rx - 10, -192, 20, 50, 8, '#8a8a96', 6);
  });
}
// A small bowl of food in front of the tió.
export function bowl(c, x, y, s = 1) { at(c, x, y, 0, s, s, () => { c.beginPath(); c.moveTo(-80, -20); c.quadraticCurveTo(0, 70, 80, -20); c.closePath(); ink(c, '#f4f0ea', 7); box(c, -86, -28, 172, 16, 8, '#e0dcd4', 6); }); }
