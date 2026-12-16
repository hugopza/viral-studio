// "Yule Lads": cast and props. House style: thick ink outlines, warm flat colours, cartoon faces.
// The 13 lads, their mother the ogress, the sleeping father and the Yule Cat are our own generic designs:
// round bodies, knitted stocking caps, big round noses, short tufty beards at most (no long ragged grey beards,
// no sheepskin shoes), each with one prop. Nothing here traces or imitates a known illustrator.
// Family-friendly: the cat sniffs, blinks and yawns (no teeth); the ogress is grumpy and comic.
// Every function is a pure function of its arguments (and t). No Math.random, no state between frames.
import { W, H, CX, TAU, INK, at, blob, clamp, ell, hash, ink, lerp, shadow, spline, text } from '/src/stage/engine.js';

export const CREAM = '#fff5db', GOLD = '#ffc65e', RED = '#d8433c', GREEN = '#2f8a5a', SNOW = '#eef4fb', SNOW2 = '#c9d8ee', NIGHT = '#1b2350';
const SKIN = '#f3c6a2', BLUSH = 'rgba(235,95,105,.5)', WOOD = '#c98f55', WOOD2 = '#a06a3a';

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
// A "plop" puff, by age a (seconds since it happened).
export function plop(c, x, y, a, r = 70) {
  if (a < 0 || a > 1.2) return;
  const k = clamp(a / .25), f = 1 - clamp((a - .6) / .6);
  c.save(); c.globalAlpha = f;
  if (a < .2) sparkle(c, x, y, r * 1.3 * (1 - a / .2) + 12, '#fff3b0');
  for (let i = 0; i < 6; i++) { const ang = i / 6 * TAU + .3, d = r * .8 * k; oval(c, x + Math.cos(ang) * d, y + Math.sin(ang) * d * .5 - a * 30, r * .3 * k, r * .26 * k, '#fffaf0', 5); }
  for (let i = 0; i < 5; i++) { const ang = i / 5 * TAU, d = r * 1.3 * k; sparkle(c, x + Math.cos(ang) * d, y + Math.sin(ang) * d * .6, 16 * (1 - k * .5), GOLD); }
  c.restore();
}
// A comic burst ("¡PAM!") behind text.
export function burst(c, x, y, r, k, col = GOLD, rot = 0) {
  if (k <= 0) return;
  at(c, x, y, rot, k, k, () => { const pts = []; for (let i = 0; i < 24; i++) { const a = i / 24 * TAU, rr = i % 2 ? r * .62 : r; pts.push([Math.cos(a) * rr, Math.sin(a) * rr * .8]); } shape(c, pts, col, 10); });
}

// ---------- Icelandic night ----------
export function backdrop(c, top, bottom) {
  const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, top); g.addColorStop(1, bottom); c.fillStyle = g; c.fillRect(0, 0, W, H);
}
// Night sky with fixed stars and an aurora: ribbons whose height is a sum of fixed sines of x and t.
export function sky(c, t, o = {}) {
  const { top = '#0e1438', bottom = '#2b3a78', aurora = 1, y0 = 330 } = o;
  backdrop(c, top, bottom);
  for (let i = 0; i < 60; i++) { const x = hash(i) * W, y = hash(i + 40) * 900, tw = .5 + .5 * Math.sin(t * (1.5 + hash(i + 9) * 2) + i); sparkle(c, x, y, (3 + 5 * hash(i + 3)) * (.6 + .4 * tw), '#fffbe6'); }
  if (aurora <= 0) return;
  c.save(); c.globalCompositeOperation = 'lighter';
  for (const [col, dy, ph] of [['rgba(80,255,170,', 0, 0], ['rgba(90,200,255,', 90, 1.7], ['rgba(220,120,255,', 170, 3.1]]) {
    for (let s = 0; s < 3; s++) {
      c.beginPath();
      for (let i = 0; i <= 40; i++) {
        const x = i / 40 * (W + 200) - 100, h = y0 + dy + 70 * Math.sin(x * .006 + t * .5 + ph) + 40 * Math.sin(x * .013 - t * .8 + ph * 2) + s * 26;
        i ? c.lineTo(x, h) : c.moveTo(x, h);
      }
      c.lineWidth = 70 - s * 18; c.strokeStyle = col + (.10 * aurora) + ')'; c.lineCap = c.lineJoin = 'round'; c.stroke();
    }
  }
  c.restore();
}
// Snowy mountains: three layers of peaks; `y` is the base of the nearest layer.
export function mountains(c, y, o = {}) {
  const { far = '#4a5a98', mid = '#6a7cbc', near = '#93a6dc', snow = SNOW } = o;
  const layer = (base, peaks, col, cap) => {
    c.beginPath(); c.moveTo(-40, base);
    for (const [px, ph, pw] of peaks) { c.lineTo(px - pw, base); c.lineTo(px, base - ph); c.lineTo(px + pw, base); }
    c.lineTo(W + 40, base); c.lineTo(W + 40, H); c.lineTo(-40, H); c.closePath(); ink(c, col, 8);
    for (const [px, ph, pw] of peaks) { const k = .32; shape(c, [[px, base - ph], [px + pw * k, base - ph * (1 - k)], [px + pw * k * .45, base - ph * (1 - k * .8)], [px, base - ph * (1 - k * 1.05)], [px - pw * k * .5, base - ph * (1 - k * .75)], [px - pw * k, base - ph * (1 - k)]], cap, 6); }
  };
  layer(y - 260, [[160, 430, 300], [560, 520, 330], [960, 450, 320]], far, '#dfe6fb');
  layer(y - 120, [[-20, 360, 280], [380, 430, 300], [800, 380, 300], [1150, 400, 300]], mid, '#e8eefc');
  layer(y, [[220, 260, 330], [700, 300, 360]], near, snow);
}
// Snow ground from y down, with soft drifts.
export function ground(c, y, col = SNOW, col2 = SNOW2) {
  c.beginPath(); c.moveTo(-40, y);
  for (let i = 0; i <= 12; i++) { const x = i / 12 * (W + 80) - 40; c.lineTo(x, y + 18 * Math.sin(i * 1.7)); }
  c.lineTo(W + 40, H); c.lineTo(-40, H); c.closePath(); ink(c, col, 8);
  for (let i = 0; i < 6; i++) oval(c, 90 + i * 190, y + 90 + 40 * hash(i), 80, 12, col2);
}
// Falling snow: flake i drifts with a fixed sine and falls at a fixed speed (wraps around the screen).
export function snowfall(c, t, n = 40, o = {}) {
  const { a = .9, speed = 1 } = o;
  c.save(); c.globalAlpha = a;
  for (let i = 0; i < n; i++) {
    const x = (hash(i) * W + 30 * Math.sin(t * (.6 + hash(i + 2)) + i * 2)) % W, y = (hash(i + 7) * H + t * speed * (70 + 60 * hash(i + 3))) % H, r = 4 + 6 * hash(i + 1);
    oval(c, x, y, r, r, '#ffffff');
  }
  c.restore();
}
// Iceland's flag (blue, white-edged red cross), waving a little.
export function flag(c, x, y, s, t) {
  at(c, x, y, 0, s, s, () => {
    line(c, [[0, 0], [0, 260]], 16); line(c, [[0, 0], [0, 260]], 7, '#d8d0c0');
    const wv = u => 10 * Math.sin(u * 5 - t * 4) * u;
    c.save(); c.beginPath(); c.moveTo(0, 0); for (let i = 0; i <= 10; i++) c.lineTo(i * 18, wv(i / 10)); for (let i = 10; i >= 0; i--) c.lineTo(i * 18, 130 + wv(i / 10)); c.closePath();
    c.fillStyle = '#2a5aa8'; c.fill(); c.clip();
    c.fillStyle = '#fff'; c.fillRect(50, -20, 34, 180); c.fillRect(0, 48, 200, 34);
    c.fillStyle = '#d8333a'; c.fillRect(58, -20, 18, 180); c.fillRect(0, 56, 200, 18);
    c.restore();
    c.beginPath(); c.moveTo(0, 0); for (let i = 0; i <= 10; i++) c.lineTo(i * 18, wv(i / 10)); for (let i = 10; i >= 0; i--) c.lineTo(i * 18, 130 + wv(i / 10)); c.closePath(); stroke(c, INK, 7);
  });
}
// A turf farmhouse: grassy roof mound under snow and two painted wooden gables; windows glow.
export function turfHouse(c, x, y, s, t = 0, o = {}) {
  const { glow = 1 } = o;
  at(c, x, y, 0, s, s, () => {
    shadow(c, 0, 6, 420, .2);
    round(c, [[-430, 0], [-410, -170], [-300, -250], [0, -270], [300, -250], [410, -170], [430, 0]], '#6f8a4a', 9); // turf
    round(c, [[-420, -150], [-300, -244], [0, -266], [300, -244], [420, -150], [300, -190], [100, -170], [-120, -196], [-300, -176]], SNOW, 7); // snow cap
    for (const [gx, col] of [[-150, '#f4efe4'], [150, '#c8433c']]) {
      shape(c, [[gx - 130, 0], [gx - 130, -210], [gx, -360], [gx + 130, -210], [gx + 130, 0]], col, 9);
      shape(c, [[gx - 150, -200], [gx, -380], [gx + 150, -200], [gx + 130, -194], [gx, -350], [gx - 130, -194]], SNOW, 6);
      for (let i = 1; i < 6; i++) line(c, [[gx - 130 + i * 43, -8], [gx - 130 + i * 43, -205 - (i < 3 ? i : 6 - i) * 40]], 3, 'rgba(52,18,47,.18)');
    }
    box(c, -200, -140, 100, 140, [50, 50, 4, 4], '#6a4630', 7); oval(c, -120, -70, 7, 7, GOLD, 3); // door
    for (const wx of [110, 190]) { box(c, wx - 36, -170, 72, 80, 6, `rgba(255,214,120,${.5 + .5 * glow})`, 7); line(c, [[wx, -170], [wx, -90]], 5); line(c, [[wx - 36, -130], [wx + 36, -130]], 5); }
    if (glow > 0) { c.save(); c.globalAlpha = .25 * glow; oval(c, 150, -130, 130, 90, '#ffd27a'); c.restore(); }
    box(c, 260, -330, 46, 110, 6, '#8a7a72', 7); // chimney
    const sm = (t * .5) % 1; c.save(); c.globalAlpha = .5 * (1 - sm); oval(c, 283 + 20 * sm, -360 - 120 * sm, 20 + 30 * sm, 16 + 24 * sm, '#e8ecf8', 4); c.restore();
  });
}

// ---------- the window with the shoe (close-up from outside) ----------
// Window frame centred at (x, y), glass w x h; the sill top is at y + h/2 + 18. Inside: a warm room with a lamp.
export function bigWindow(c, x, y, t, o = {}) {
  const { w = 640, h = 560, curtain = 1 } = o, L = x - w / 2, T = y - h / 2;
  // wall around it: dark wooden boards
  c.fillStyle = '#5a3a3a'; c.fillRect(0, T - 160, W, h + 360);
  for (let i = 0; i < 12; i++) line(c, [[0, T - 160 + i * 74], [W, T - 160 + i * 74]], 4, 'rgba(20,10,20,.35)');
  box(c, L - 34, T - 34, w + 68, h + 68, 16, '#f2ead8', 10);
  c.save(); c.beginPath(); c.roundRect(L, T, w, h, 8); c.clip();
  const g = c.createRadialGradient(x, y - 40, 30, x, y, w * .8); g.addColorStop(0, '#ffe7a8'); g.addColorStop(1, '#e0964a'); c.fillStyle = g; c.fillRect(L, T, w, h);
  // a little tree inside, blurred and warm
  c.save(); c.globalAlpha = .55; shape(c, [[x + 150, T + 120], [x + 250, T + 400], [x + 50, T + 400]], '#3f8a5a', 0); oval(c, x + 150, T + 110, 14, 14, GOLD); for (let i = 0; i < 5; i++) oval(c, x + 100 + 26 * i, T + 260 + 40 * Math.sin(i * 2), 9, 9, ['#ff5a4f', '#ffd84a', '#6aa8ff'][i % 3]); c.restore();
  c.restore();
  if (curtain > 0) for (const side of [-1, 1]) { const cx = x + side * (w / 2 - 70 * curtain); round(c, [[x + side * w / 2, T - 6], [cx, T - 6], [cx + side * 20, T + h * .45], [x + side * w / 2, T + h * .6]], '#c8433c', 7); }
  line(c, [[x, T], [x, T + h]], 16, '#f2ead8'); line(c, [[L, y], [L + w, y]], 16, '#f2ead8');
  box(c, L, T, w, h, 8, 'rgba(0,0,0,0)', 10);
  // frost in the corners
  for (const [cx, cy] of [[L, T], [L + w, T], [L, T + h], [L + w, T + h]]) { c.save(); c.globalAlpha = .55; oval(c, cx, cy, 70, 60, '#ffffff'); c.restore(); }
  // sill with snow
  box(c, L - 70, T + h + 22, w + 140, 50, 10, '#e9dfc8', 9);
  round(c, [[L - 66, T + h + 30], [L - 40, T + h + 8], [x - 120, T + h + 4], [x + 40, T + h + 12], [L + w + 30, T + h + 4], [L + w + 66, T + h + 30]], '#ffffff', 6);
}
// A child's lace-up shoe, toe to the right; local origin at the sole's centre.
export function shoe(c, x, y, s = 1, o = {}) {
  const { rot = 0, col = '#a8583a' } = o;
  at(c, x, y, rot, s, s, () => {
    round(c, [[-120, 0], [-130, -60], [-110, -120], [-40, -126], [-20, -70], [60, -64], [130, -40], [140, 0]], col, 9);
    box(c, -136, -14, 284, 26, 12, '#4a2a2a', 7);
    oval(c, -76, -120, 46, 14, '#3a1a1a', 6); // the opening
    for (let i = 0; i < 3; i++) line(c, [[-30 + i * 22, -104 + i * 12], [4 + i * 22, -84 + i * 12]], 5, '#fff3d4');
    curve(c, [60, -56], [100, -40], [128, -30], 4, 'rgba(255,255,255,.4)');
  });
}
// A small wrapped present.
export function gift(c, x, y, s = 1, col = '#4a8fe0', rot = 0, ribbon = GOLD) {
  at(c, x, y, rot, s, s, () => {
    box(c, -46, -40, 92, 80, 8, col, 7);
    c.fillStyle = ribbon; c.fillRect(-10, -40, 20, 80); c.fillRect(-46, -10, 92, 20);
    box(c, -46, -40, 92, 80, 8, 'rgba(0,0,0,0)', 7);
    for (const sd of [-1, 1]) round(c, [[0, -40], [sd * 30, -74], [sd * 40, -50]], ribbon, 6);
  });
}
// A potato with a sheepish little face.
export function potato(c, x, y, s = 1, t = 0, o = {}) {
  const { rot = 0, face = 1 } = o;
  at(c, x, y, rot, s, s, () => {
    round(c, [[-70, 0], [-60, -40], [-10, -56], [50, -46], [76, -6], [56, 34], [0, 46], [-50, 34]], '#c89a5a', 8);
    for (let i = 0; i < 5; i++) oval(c, -40 + 22 * i, -20 + 22 * Math.sin(i * 2.2), 5, 4, '#9a6a3a');
    if (face) { const bl = ((t * .7) % 2.3) < .1; for (const ex of [-18, 18]) bl ? line(c, [[ex - 7, -6], [ex + 7, -6]], 5) : oval(c, ex, -6, 6, 8, INK); curve(c, [-14, 18], [0, 10], [14, 18], 5); oval(c, -36, 8, 9, 6, BLUSH); oval(c, 36, 8, 9, 6, BLUSH); }
  });
}
// Knitted socks (a pair), with stripes.
export function socks(c, x, y, s = 1, col = '#d8433c', rot = 0) {
  at(c, x, y, rot, s, s, () => {
    for (const [dx, a] of [[-44, -.12], [44, .12]]) at(c, dx, 0, a, 1, 1, () => {
      round(c, [[-30, -110], [30, -110], [32, 20], [80, 40], [84, 80], [40, 92], [-20, 80], [-34, 40]], col, 8);
      box(c, -34, -120, 68, 34, 10, '#fff3d4', 7);
      for (const yy of [-50, -10]) line(c, [[-30, yy], [30, yy]], 9, '#fff3d4');
    });
  });
}

// ---------- the Yule Lads ----------
// 13 lads in their traditional order. Spanish names are our own translations. prop: what they carry.
export const LADS = [
  { is: 'Stekkjarstaur', es: 'Patas Tiesas', day: 12, tunic: '#8a6a4a', cap: '#c8433c', h: 1.05, nose: 1, beard: 0, prop: 'none' },
  { is: 'Giljagaur', es: 'Mirón del Barranco', day: 13, tunic: '#5a7a9a', cap: '#e8b04a', h: 1, nose: 1.1, beard: '#8a4a2a', prop: 'bucket' },
  { is: 'Stúfur', es: 'Retaco', day: 14, tunic: '#c87a3a', cap: '#3f8a5a', h: .72, nose: .9, beard: 0, prop: 'pan' },
  { is: 'Þvörusleikir', es: 'Lamecucharas', day: 15, tunic: '#6a8a4a', cap: '#d8433c', h: 1.22, nose: 1, beard: 0, prop: 'spoon', thin: 1 },
  { is: 'Pottasleikir', es: 'Lameollas', day: 16, tunic: '#9a5a7a', cap: '#4a7fd0', h: .95, nose: 1.15, beard: '#5a3a2a', prop: 'pot' },
  { is: 'Askasleikir', es: 'Lamecuencos', day: 17, tunic: '#4a8a8a', cap: '#e86a3a', h: .9, nose: 1, beard: 0, prop: 'bowl' },
  { is: 'Hurðaskellir', es: 'Portazos', day: 18, tunic: '#b8483a', cap: '#2a4a8a', h: 1.08, nose: 1.1, beard: '#c86a2a', prop: 'none' },
  { is: 'Skyrgámur', es: 'Zampaskyr', day: 19, tunic: '#e0b040', cap: '#7a4a9a', h: 1.02, nose: 1, beard: 0, prop: 'skyr', wide: 1 },
  { is: 'Bjúgnakrækir', es: 'Birlasalchichas', day: 20, tunic: '#7a5a9a', cap: '#3f9a5a', h: .98, nose: 1.05, beard: '#3a2a2a', prop: 'sausage' },
  { is: 'Gluggagægir', es: 'Fisgón de Ventanas', day: 21, tunic: '#4a6aaa', cap: '#ffc65e', h: 1, nose: 1, beard: 0, prop: 'none', eyes: 1.4 },
  { is: 'Gáttaþefur', es: 'Olfateapuertas', day: 22, tunic: '#a8704a', cap: '#c8433c', h: 1, nose: 1.8, beard: 0, prop: 'none' },
  { is: 'Ketkrókur', es: 'Gancho de Carne', day: 23, tunic: '#5a8a5a', cap: '#d86a8a', h: 1.04, nose: 1.05, beard: '#6a4a2a', prop: 'hook' },
  { is: 'Kertasníkir', es: 'Pedivelas', day: 24, tunic: '#d8433c', cap: '#f4efe4', h: .96, nose: 1, beard: 0, prop: 'candle' },
];

// Props held in a hand, drawn in the hand's local frame (handle at the origin, pointing up).
function prop(c, kind, t) {
  if (kind === 'spoon') { line(c, [[0, 60], [0, -260]], 26); line(c, [[0, 60], [0, -260]], 14, WOOD); oval(c, 0, -300, 42, 60, WOOD, 8); oval(c, -10, -310, 14, 24, 'rgba(255,255,255,.35)'); }
  else if (kind === 'pan') { line(c, [[0, 0], [0, -110]], 24); line(c, [[0, 0], [0, -110]], 12, '#4a4a5a'); oval(c, 0, -170, 70, 62, '#5a5a6a', 9); oval(c, 0, -170, 50, 44, '#3a3a48'); }
  else if (kind === 'pot') { box(c, -70, -110, 140, 110, [10, 10, 30, 30], '#6a6a7a', 8); box(c, -80, -122, 160, 22, 10, '#8a8a9a', 7); }
  else if (kind === 'bowl') { c.beginPath(); c.moveTo(-80, -60); c.quadraticCurveTo(0, 40, 80, -60); c.closePath(); ink(c, WOOD, 8); box(c, -86, -70, 172, 18, 8, WOOD2, 6); }
  else if (kind === 'skyr') { box(c, -60, -130, 120, 130, 12, '#f4efe4', 8); box(c, -66, -140, 132, 24, 10, '#4a7fd0', 7); text(c, 'SKYR', 0, -60, 34, { fill: '#4a7fd0', lw: 0 }); }
  else if (kind === 'bucket') { shape(c, [[-60, -120], [60, -120], [46, 0], [-46, 0]], '#9a9aa8', 8); curve(c, [-60, -120], [0, -200], [60, -120], 6); oval(c, 0, -120, 56, 12, '#fffaf0', 4); }
  else if (kind === 'sausage') { for (let i = 0; i < 4; i++) { const sw = 10 * Math.sin(t * 3 + i); at(c, sw * i * .3, 30 + i * 62, .3 * Math.sin(t * 3 + i * .7), 1, 1, () => { box(c, -24, 0, 48, 62, 24, '#b8583a', 7); curve(c, [-10, 16], [0, 22], [10, 16], 4, 'rgba(255,255,255,.4)'); }); } }
  else if (kind === 'hook') { line(c, [[0, 40], [0, -200]], 22); line(c, [[0, 40], [0, -200]], 10, WOOD); c.beginPath(); c.arc(24, -200, 24, Math.PI, 0); c.lineTo(48, -170); stroke(c, INK, 18); c.beginPath(); c.arc(24, -200, 24, Math.PI, 0); c.lineTo(48, -170); stroke(c, '#9aa0b0', 8); }
  else if (kind === 'candle') { box(c, -22, -150, 44, 150, 10, '#fff3d4', 7); const f = 1 + .12 * Math.sin(t * 13); c.save(); c.globalAlpha = .35; oval(c, 0, -200, 60 * f, 60 * f, '#ffd36a'); c.restore(); round(c, [[0, -236 * f + 40], [18, -180], [0, -160], [-18, -180]], '#ffb340', 5); oval(c, 0, -178, 7, 12, '#fff3a0'); }
}
// One lad. Local frame: feet on y = 0, facing right (use flip). o: t, k (index into LADS), walk (0/1), hop,
// mood: grin | sneaky | lick | wow | huff | sleep, arms: [[lx, ly], [rx, ry]] hand positions (local, or null for rest),
// hold: show the prop in the front hand (default true), tilt.
export function lad(c, x, y, s, o = {}) {
  const { t = 0, k = 0, walk = 0, flip = false, mood = 'grin', hold = true, tilt = 0, look = 0 } = o;
  const L = LADS[k % 13], h = L.h, thin = L.thin ? .78 : 1, wide = L.wide ? 1.2 : 1;
  const st = walk ? Math.sin(t * 9 + k) : 0, bob = walk ? Math.abs(Math.sin(t * 9 + k)) * 14 : 0;
  const [handB, handF] = o.arms ?? [[-110 * thin * wide, -150 * h], [120 * thin * wide, -210 * h]];
  at(c, x, y, tilt, flip ? -s : s, s, () => {
    shadow(c, 0, 4, 110 * wide, .22);
    // legs: stiff straight poles for no. 1, short legs otherwise
    for (const sd of [-1, 1]) {
      const fx = sd * 36 + st * sd * 22, top = -110 * h;
      if (k === 0) { line(c, [[sd * 30, top], [fx, -16]], 34); line(c, [[sd * 30, top], [fx, -16]], 20, '#7a5a3a'); }
      else limb(c, [[sd * 30, top], [sd * 32 + st * sd * 10, top * .5], [fx, -20]], 32, '#4a3a4a');
      round(c, [[fx - 40, 0], [fx - 36, -34], [fx + 10, -40], [fx + 50, -22], [fx + 54, 0]], '#4a2e28', 6); // boot
    }
    at(c, 0, -bob, 0, 1, 1, () => {
      const top = -330 * h, mid = -110 * h;
      // back arm
      limb(c, [[-60 * thin * wide, top + 50], lerp2([-60 * thin * wide, top + 50], handB, .5, 14), handB], 30, L.tunic); oval(c, handB[0], handB[1], 22, 22, '#e8dcc8', 6);
      // tunic body
      const bw = 100 * thin * wide;
      round(c, [[-bw * .78, top + 20], [0, top - 4], [bw * .78, top + 20], [bw, mid + 10], [bw * .9, mid + 40], [0, mid + 50], [-bw * .9, mid + 40], [-bw, mid + 10]], L.tunic, 9);
      line(c, [[-bw * .92, mid - 20], [bw * .92, mid - 20]], 16); line(c, [[-bw * .9, mid - 20], [bw * .9, mid - 20]], 8, '#3a2a22'); box(c, -14, mid - 34, 28, 28, 4, GOLD, 5); // belt
      for (let i = 0; i < 3; i++) oval(c, 18 * thin, top + 70 + i * 50 * h, 7, 7, 'rgba(52,18,47,.45)');
      // head
      at(c, 6, top - 70, .05 * Math.sin(t * 2.1 + k) + (mood === 'huff' ? -.08 : 0), 1, 1, () => head(c, L, k, mood, t, look));
      // front arm with prop
      const sh = [56 * thin * wide, top + 50];
      if (hold && L.prop !== 'none') at(c, handF[0], handF[1], o.propRot ?? 0, 1, 1, () => prop(c, L.prop, t));
      limb(c, [sh, lerp2(sh, handF, .5, -16), handF], 30, L.tunic); oval(c, handF[0], handF[1], 22, 22, '#e8dcc8', 6);
    });
  });
}
function lerp2(a, b, k, bend = 0) { const dx = b[0] - a[0], dy = b[1] - a[1], n = Math.hypot(dx, dy) || 1; return [a[0] + dx * k - dy / n * bend, a[1] + dy * k + dx / n * bend]; }
function head(c, L, k, mood, t, look) {
  const n = L.nose, ey = L.eyes ?? 1;
  // ears (a little pointy: troll ancestry)
  for (const sd of [-1, 1]) shape(c, [[sd * 66, -10], [sd * 104, -40], [sd * 74, 24]], SKIN, 7);
  oval(c, 0, 0, 80, 76, SKIN, 8);
  if (L.beard) round(c, [[-66, 20], [-40, 70], [0, 86], [40, 70], [66, 20], [30, 44], [-30, 44]], L.beard, 7);
  // cap: knitted stocking cap with a turned-up brim, the tail flopping back, a pompom
  const sw = .12 * Math.sin(t * 2.4 + k);
  at(c, -10, -52, 0, 1, 1, () => {
    round(c, [[-82, 10], [-70, -50], [-20, -96], [40, -104], [80, -60], [84, 10]], L.cap, 8);
    at(c, -40, -86, -.9 + sw, 1, 1, () => { round(c, [[0, -30], [-90, -50], [-150, -10], [-130, 20], [-60, 10], [0, 30]], L.cap, 8); oval(c, -150, 0, 28, 28, '#fffaf0', 6); });
    box(c, -92, -8, 184, 40, 18, '#fffaf0', 7);
    for (let i = 0; i < 6; i++) line(c, [[-74 + i * 30, -2], [-74 + i * 30, 24]], 4, 'rgba(52,18,47,.25)');
  });
  // eyes and brows
  const lx = look * 6, blink = ((t * .5 + k * .37) % 3.3) < .1;
  for (const ex of [-30, 30]) {
    if (mood === 'sleep' || blink) curve(c, [ex - 14, -12], [ex, -4], [ex + 14, -12], 6);
    else if (mood === 'grin' && ey === 1) { oval(c, ex, -14, 13 * ey, 16 * ey, '#fffaf0', 5); oval(c, ex + 4 + lx, -12, 6 * ey, 8 * ey, INK); }
    else { oval(c, ex, -14, 14 * ey, (mood === 'wow' ? 20 : 17) * ey, '#fffaf0', 5); oval(c, ex + 3 + lx, -12, 7 * ey, 9 * ey, INK); oval(c, ex + 6 + lx, -16, 2.5, 2.5, '#fff'); }
  }
  const br = mood === 'huff' ? [[-46, -40], [-16, -30]] : mood === 'sneaky' ? [[-46, -30], [-16, -40]] : [[-44, -42], [-16, -44]];
  line(c, br, 8, '#5a3a2a'); line(c, [[-br[0][0], br[0][1]], [-br[1][0], br[1][1]]], 8, '#5a3a2a');
  // mouth under the nose
  if (mood === 'wow') oval(c, 4, 50, 14, 18, '#8c2b4a', 5);
  else if (mood === 'huff') { curve(c, [-20, 52], [4, 40], [28, 52], 6); }
  else if (mood === 'sleep') oval(c, 4, 48, 8, 6, '#8c2b4a', 4);
  else if (mood === 'lick') { c.beginPath(); c.moveTo(-26, 38); c.quadraticCurveTo(4, 66, 34, 38); c.closePath(); ink(c, '#a84a5a', 5); round(c, [[-8, 48], [16, 46], [20, 80], [4, 90], [-10, 76]], '#ff8a9a', 5); }
  else { c.beginPath(); c.moveTo(-30, 38); c.quadraticCurveTo(4, 74, 38, 36); c.closePath(); ink(c, '#a84a5a', 5); box(c, -8, 38, 22, 12, 3, '#fffaf0', 3); }
  // big round nose and cheeks
  oval(c, -46, 26, 13, 8, BLUSH); oval(c, 52, 26, 13, 8, BLUSH);
  oval(c, 8, 16, 30 * n, 26 * n, '#f0907a', 7); oval(c, 0, 8, 8 * n, 6 * n, 'rgba(255,255,255,.5)');
}

// ---------- the family ----------
// The ogress mother: huge, grumpy and comic (arms crossed, a shawl, hair in a messy bun). Local origin at her feet.
export function ogress(c, x, y, s, t, o = {}) {
  const { mood = 'grump', look = 0 } = o;
  at(c, x, y, 0, s, s, () => {
    shadow(c, 0, 4, 260, .25);
    round(c, [[-240, 0], [-260, -260], [-190, -520], [0, -580], [190, -520], [260, -260], [240, 0]], '#6a5a8a', 10); // dress
    for (let i = 0; i < 5; i++) oval(c, -160 + i * 80, -60 - 30 * Math.sin(i), 18, 14, '#8a7aaa'); // patches
    round(c, [[-230, -470], [0, -560], [230, -470], [180, -330], [0, -300], [-180, -330]], '#9a4a3a', 9); // shawl
    for (let i = 0; i < 9; i++) line(c, [[-170 + i * 42, -330 + 14 * Math.sin(i)], [-176 + i * 42, -290]], 6, '#7a3a2a');
    // crossed arms
    for (const sd of [-1, 1]) limb(c, [[sd * 190, -440], [sd * 210, -330], [-sd * 60, -340]], 56, '#9a4a3a');
    oval(c, -70, -344, 34, 30, '#b8a0c8', 7); oval(c, 70, -344, 34, 30, '#b8a0c8', 7);
    at(c, 0, -690, .04 * Math.sin(t * 1.4), 1, 1, () => {
      round(c, [[-150, -60], [-110, -170], [0, -210], [110, -170], [150, -60], [0, -100]], '#3a2a3a', 9); // hair
      oval(c, 40, -220, 70, 60, '#3a2a3a', 9); line(c, [[0, -240], [90, -200]], 8, '#c8c0a0'); // bun with a bone-pin (a stick)
      oval(c, 0, 0, 140, 130, '#b8c890', 9); // greenish ogre skin
      for (const sd of [-1, 1]) shape(c, [[sd * 128, -20], [sd * 176, -60], [sd * 140, 30]], '#b8c890', 8);
      // eyes: grumpy half-lids
      const lk = look * 8;
      for (const ex of [-50, 50]) { oval(c, ex, -30, 24, 22, '#fffaf0', 6); oval(c, ex + lk, -26, 10, 12, INK); c.beginPath(); c.ellipse(ex, -30, 26, 24, 0, Math.PI, TAU); c.closePath(); ink(c, '#a0b078', 6); }
      line(c, [[-84, -66], [-22, -50]], 12, '#3a2a3a'); line(c, [[84, -66], [22, -50]], 12, '#3a2a3a');
      round(c, [[-20, -10], [30, -16], [60, 40], [20, 64], [-20, 50]], '#a8b880', 8); oval(c, 46, 20, 9, 9, '#8a9a60', 4); // big nose with a wart
      if (mood === 'grump') { curve(c, [-50, 96], [0, 76], [50, 96], 9); box(c, 18, 78, 16, 18, 3, '#fffaf0', 4); }
      else { c.beginPath(); c.moveTo(-50, 84); c.quadraticCurveTo(0, 120, 50, 84); c.closePath(); ink(c, '#7a3a4a', 7); }
    });
  });
}
// The father, asleep with a snore bubble (local origin at the floor under him).
export function sleeper(c, x, y, s, t) {
  at(c, x, y, 0, s, s, () => {
    shadow(c, 0, 4, 220, .2);
    const br = 1 + .05 * Math.sin(t * 2.2);
    at(c, 0, 0, 0, 1, br, () => round(c, [[-220, 0], [-200, -120], [-60, -170], [120, -150], [220, -80], [230, 0]], '#7a6a4a', 9));
    oval(c, -150, -150, 90, 80, '#b8c890', 8);
    for (const ex of [-180, -130]) curve(c, [ex - 14, -160], [ex, -150], [ex + 14, -160], 6);
    round(c, [[-150, -140], [-120, -144], [-108, -110], [-140, -100]], '#a8b880', 6);
    round(c, [[-230, -200], [-180, -250], [-100, -230], [-90, -190], [-160, -210]], '#5a4a3a', 7); // a woolly cap
    const ph = (t * .45) % 1;
    c.save(); c.globalAlpha = 1 - ph;
    text(c, 'Z', -60 + 60 * ph, -260 - 140 * ph, 50 + 40 * ph, { fill: CREAM, lw: 9 });
    c.restore();
    c.save(); c.globalAlpha = 1 - ((ph + .5) % 1);
    text(c, 'z', -60 + 60 * ((ph + .5) % 1), -260 - 140 * ((ph + .5) % 1), 40 + 40 * ((ph + .5) % 1), { fill: CREAM, lw: 8 });
    c.restore();
  });
}
// The Yule Cat: enormous, fluffy, lazy. o: sniff 0..1 (nose wiggle), yawn 0..1 (mouth open, no teeth), eyes 'open' | 'half' | 'shut', look -1..1.
export function yuleCat(c, x, y, s, t, o = {}) {
  const { sniff = 0, yawn = 0, eyes = 'open', look = 0, body = true } = o;
  at(c, x, y, 0, s, s, () => {
    const fur = (pts, col, w = 9) => { c.beginPath(); blob(c, pts); ink(c, col, w); };
    if (body) {
      const tw = .3 * Math.sin(t * 1.6);
      at(c, 260, -120, tw, 1, 1, () => fur([[0, 0], [80, -120], [60, -300], [120, -380], [170, -340], [130, -260], [150, -100], [60, 40]], '#4a4458'));
      fur([[-320, 0], [-330, -200], [-200, -330], [100, -340], [300, -220], [320, 0]], '#4a4458');
      for (let i = 0; i < 6; i++) curve(c, [-200 + i * 80, -260], [-180 + i * 80, -200], [-200 + i * 80, -150], 6, '#3a3446');
      for (const px of [-180, 160]) { oval(c, px, -10, 70, 40, '#5a5468', 8); for (const d of [-24, 0, 24]) line(c, [[px + d, -30], [px + d, -4]], 4, '#3a3446'); }
    }
    at(c, -40, -360, .05 * Math.sin(t * .9), 1, 1, () => {
      for (const sd of [-1, 1]) { shape(c, [[sd * 120, -120], [sd * 200, -300], [sd * 40, -190]], '#4a4458', 9); shape(c, [[sd * 120, -150], [sd * 170, -250], [sd * 70, -186]], '#d88a9a', 0); }
      fur([[-250, 40], [-270, -60], [-200, -190], [0, -230], [200, -190], [270, -60], [250, 40], [160, 120], [0, 150], [-160, 120]], '#4a4458');
      for (let i = 0; i < 5; i++) line(c, [[-60 + i * 30, -210], [-56 + i * 30, -170]], 6, '#3a3446');
      // eyes: big yellow, slit pupils
      for (const ex of [-90, 90]) {
        if (eyes === 'shut' || yawn > .5) curve(c, [ex - 44, -40], [ex, -20], [ex + 44, -40], 9);
        else {
          oval(c, ex, -40, 52, eyes === 'half' ? 26 : 46, '#ffd84a', 8); oval(c, ex + look * 16, -40, 10, eyes === 'half' ? 20 : 36, INK);
          if (eyes === 'half') { c.beginPath(); c.ellipse(ex, -40, 54, 48, 0, Math.PI, TAU); c.closePath(); ink(c, '#4a4458', 8); }
          else oval(c, ex + 18, -58, 8, 8, '#fff');
        }
      }
      // muzzle, pink nose with a sniff wiggle, whiskers
      oval(c, 0, 60, 110, 70, '#6a6478', 8);
      const wg = sniff * 6 * Math.sin(t * 30);
      shape(c, [[-26 + wg, 20], [26 + wg, 20], [wg, 44]], '#e88a9a', 6);
      for (const sd of [-1, 1]) for (let i = 0; i < 3; i++) line(c, [[sd * 70, 60 + i * 18], [sd * (200 + wg * 4), 40 + i * 30]], 5, '#fff3d4');
      if (yawn > 0) { c.beginPath(); c.ellipse(0, 90, 40 * yawn + 10, 60 * yawn + 6, 0, 0, TAU); ink(c, '#8c2b4a', 7); oval(c, 0, 90 + 40 * yawn, 26 * yawn, 16 * yawn, '#ff8a9a'); }
      else { curve(c, [-40, 70], [-20, 86], [0, 70], 6); curve(c, [0, 70], [20, 86], [40, 70], 6); }
    });
  });
}
// A friendly little ghost (a sheet with a face), bobbing.
export function ghost(c, x, y, s, t, o = {}) {
  const { mood = 'boo' } = o;
  at(c, x, y + 14 * Math.sin(t * 3), 0, s, s, () => {
    const hem = []; for (let i = 0; i <= 6; i++) hem.push([90 - i * 30, 120 + (i % 2 ? -24 : 0) + 6 * Math.sin(t * 5 + i)]);
    c.beginPath(); c.moveTo(-90, 120); c.lineTo(-90, -10); c.bezierCurveTo(-90, -150, 90, -150, 90, -10); for (const p of hem) c.lineTo(...p); c.closePath(); ink(c, '#fbfbff', 9);
    oval(c, -32, -20, 12, 18, INK); oval(c, 32, -20, 12, 18, INK);
    if (mood === 'boo') oval(c, 0, 36, 20, 26, INK); else curve(c, [-20, 34], [0, 50], [20, 34], 6);
  });
}
// An old parchment ordinance (local centre), with a red wax seal; `lines` are drawn as text.
export function parchment(c, x, y, s, rot = 0) {
  at(c, x, y, rot, s, s, () => {
    round(c, [[-380, -420], [380, -430], [400, 400], [-390, 420]], '#f1dfb0', 10);
    for (const yy of [-430, 410]) { box(c, -420, yy - 30, 840, 60, 30, '#d8c08a', 8); }
    for (let i = 0; i < 8; i++) { const yy = -150 + i * 56; line(c, [[-300, yy], [300 - 80 * hash(i), yy]], 8, 'rgba(90,60,40,.25)'); }
  });
}
export function seal(c, x, y, s) { at(c, x, y, 0, s, s, () => { round(c, [[-60, -50], [0, -70], [60, -50], [70, 10], [40, 60], [-30, 64], [-70, 20]], '#b8333a', 8); oval(c, 0, 0, 34, 34, '#d8434a', 5); text(c, '1746', 0, 2, 22, { fill: '#fff3d4', lw: 0 }); }); }
// A door in a wooden wall; k: 0 open wide (shown as a dark gap with the leaf swung out) .. 1 slammed shut.
export function slamDoor(c, x, y, k, o = {}) {
  const { w = 300, h = 600 } = o;
  box(c, x - w / 2 - 26, y - h - 26, w + 52, h + 26, 10, '#8a5a3a', 9);
  box(c, x - w / 2, y - h, w, h, 4, '#2a1a2a', 7);
  const lw = w * lerp(.25, 1, k);
  shape(c, [[x - w / 2, y - h], [x - w / 2 + lw, y - h - 40 * (1 - k)], [x - w / 2 + lw, y + 40 * (1 - k)], [x - w / 2, y]], '#c88a5a', 8);
  if (k > .6) { for (let i = 1; i < 4; i++) line(c, [[x - w / 2 + lw * i / 4, y - h + 10], [x - w / 2 + lw * i / 4, y - 10]], 4, 'rgba(52,18,47,.3)'); oval(c, x - w / 2 + lw - 34, y - h / 2, 12, 12, GOLD, 5); }
}
// A string of smoked sausages hanging from a rafter (x, y = the knot), swinging by `sw`.
export function sausages(c, x, y, s, t, o = {}) {
  const { n = 5, sw = 0 } = o;
  at(c, x, y, sw, s, s, () => {
    line(c, [[0, 0], [0, 30]], 6, '#d8c08a');
    for (let i = 0; i < n; i++) at(c, 0, 30 + i * 70, .06 * Math.sin(t * 2 + i), 1, 1, () => { box(c, -26, 0, 52, 68, 26, '#a8483a', 7); curve(c, [-12, 18], [0, 24], [12, 18], 4, 'rgba(255,255,255,.35)'); line(c, [[-14, 66], [14, 66]], 5, '#d8c08a'); });
  });
}
// A cooking pot on a hook over embers (local origin at the pot's bottom).
export function pot(c, x, y, s, t) {
  at(c, x, y, 0, s, s, () => {
    box(c, -150, -200, 300, 200, [16, 16, 70, 70], '#4a4a5a', 9); box(c, -170, -220, 340, 34, 14, '#6a6a7a', 8);
    for (let i = 0; i < 3; i++) { const ph = (t * .6 + i / 3) % 1; c.save(); c.globalAlpha = .55 * (1 - ph); oval(c, -60 + i * 60 + 20 * Math.sin(ph * 6), -260 - 160 * ph, 30 + 20 * ph, 24 + 16 * ph, '#ffffff'); c.restore(); }
  });
}
// A calendar sheet with a day number and month.
export function calendar(c, x, y, s, day, month, o = {}) {
  const { rot = 0 } = o;
  at(c, x, y, rot, s, s, () => {
    box(c, -150, -170, 300, 340, 24, '#fffaf0', 10);
    box(c, -150, -170, 300, 90, [24, 24, 0, 0], RED, 10);
    text(c, month, 0, -124, 50, { fill: CREAM, lw: 0 });
    text(c, String(day), 0, 40, 170, { fill: INK, lw: 0 });
    for (const rx of [-80, 80]) box(c, rx - 10, -192, 20, 50, 8, '#8a8a96', 6);
  });
}
// A generic Santa icon (round, red, white beard) for the hook's "instead of".
export function santaIcon(c, x, y, s, t) {
  at(c, x, y, .05 * Math.sin(t * 3), s, s, () => {
    oval(c, 0, 60, 120, 110, RED, 9); box(c, -120, 40, 240, 34, 10, INK, 0); box(c, -20, 34, 40, 44, 6, GOLD, 6);
    oval(c, 0, -80, 80, 76, SKIN, 8);
    round(c, [[-80, -70], [-90, 10], [-40, 70], [0, 84], [40, 70], [90, 10], [80, -70], [40, -40], [-40, -40]], '#fffaf0', 7);
    oval(c, 0, -76, 18, 15, '#f0907a', 5); for (const ex of [-28, 28]) oval(c, ex, -100, 7, 9, INK);
    round(c, [[-86, -120], [-40, -200], [40, -220], [120, -150], [150, -110], [86, -130]], RED, 8); oval(c, 150, -104, 24, 24, '#fffaf0', 6); box(c, -94, -142, 188, 40, 18, '#fffaf0', 7);
  });
}
// A rafter beam across the top of the frame.
export function rafter(c, y, h = 90) { box(c, -30, y, W + 60, h, 6, '#6a4630', 9); for (let i = 0; i < 5; i++) line(c, [[40 + i * 230, y + 20], [180 + i * 230, y + 24]], 4, 'rgba(20,10,20,.35)'); }
