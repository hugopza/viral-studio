// "La sonda de las unidades": cast and props. House style (thick ink outlines, warm flat colours, cartoon faces) in a new world:
// an engineer's blueprint table, warm drafting paper, a plum night sky and a coral, stripy Mars. Two colours carry the story:
// CORAL is always «libras» (lbf), MINT is always «newtons» (N).
// The probe is our own cartoon, loosely after the 1998 press kit (box body, ONE solar wing on one side). No NASA insignia, no
// company names, no people: the two programs are cartoon computers. Every function is a pure function of its arguments (and t).
// No Math.random, no state between frames.
import { W, H, CX, TAU, INK, at, blob, clamp, ell, hash, ink, lerp, shadow, spline, text } from '/src/stage/engine.js';

export const CREAM = '#fff4dc', MUSTARD = '#f6c548', CORAL = '#ff7a59', MINT = '#7fe0bf', PLUM = '#2a1838', RED = '#e8434f';
export const BLUE = ['#1d5674', '#2a6d90', '#bfe8f4']; // blueprint: ground, grid, chalk line
export const PAPER = ['#fbeed3', '#efd9ae', '#d9bc85'];
const FOIL = ['#ffd876', '#f0b445', '#c98a2e'];
const CELL = ['#3b67a6', '#2b4d82', '#8db3ea'];

// ---------- tiny drawing helpers (same vocabulary as the other videos) ----------
function stroke(c, color, width) { c.strokeStyle = color; c.lineWidth = width; c.lineCap = c.lineJoin = 'round'; c.stroke(); }
function path(c, pts, close = false) { c.beginPath(); c.moveTo(...pts[0]); for (const p of pts.slice(1)) c.lineTo(...p); if (close) c.closePath(); }
export function line(c, pts, w, color = INK) { path(c, pts); stroke(c, color, w); }
export function curve(c, a, k, b, w, color = INK) { c.beginPath(); c.moveTo(...a); c.quadraticCurveTo(...k, ...b); stroke(c, color, w); }
function paint(c, color, w) { if (w) ink(c, color, w); else { c.fillStyle = color; c.fill(); } }
export function shape(c, pts, color, w = 8) { path(c, pts, true); paint(c, color, w); }
export function round(c, pts, color, w = 8) { c.beginPath(); blob(c, pts); paint(c, color, w); }
export function oval(c, x, y, rx, ry, color, w = 0, rot = 0) { ell(c, x, y, rx, ry, rot); paint(c, color, w); }
export function box(c, x, y, w, h, r, color, lw = 7) { c.beginPath(); c.roundRect(x, y, w, h, r); paint(c, color, lw); }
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
const rgb = s => s[0] === '#' ? [1, 3, 5].map(i => parseInt(s.slice(i, i + 2), 16)) : s.slice(s.indexOf('(') + 1, -1).split(',').map(Number);
export function mix(a, b, k) { const A = rgb(a), B = rgb(b); return `rgb(${A.map((v, i) => Math.round(lerp(v, B[i], clamp(k)))).join(',')})`; }
// a pill label: text on a rounded tag, ink outline. Returns nothing; k scales it in.
export function pill(c, s, x, y, k, o = {}) {
  if (k <= 0) return;
  const { size = 46, fill = CREAM, col = INK, rot = 0 } = o;
  c.font = `${size}px Lilita`; const w = c.measureText(s).width + size * 1.1;
  at(c, x, y, rot, k, k, () => { c.beginPath(); c.roundRect(-w / 2, -size * .8, w, size * 1.6, size * .8); ink(c, fill, 8); text(c, s, 0, 2, size, { lw: 0, fill: col }); });
}
// an arrow from a to b with a fat head
export function arrow(c, a, b, w, col) {
  const ang = Math.atan2(b[1] - a[1], b[0] - a[0]), hl = w * 2.2, back = [b[0] - Math.cos(ang) * hl, b[1] - Math.sin(ang) * hl];
  line(c, [a, back], w + 12); line(c, [a, back], w, col);
  const hd = [b, [back[0] + Math.cos(ang + Math.PI / 2) * w * 1.5, back[1] + Math.sin(ang + Math.PI / 2) * w * 1.5], [back[0] - Math.cos(ang + Math.PI / 2) * w * 1.5, back[1] - Math.sin(ang + Math.PI / 2) * w * 1.5]];
  shape(c, hd, col, 7);
}

// ---------- backgrounds ----------
export function blueprint(c, t = 0, o = {}) { // deep blue drafting sheet with a chalk grid and corner marks
  const { pan = 0 } = o;
  c.fillStyle = BLUE[0]; c.fillRect(0, 0, W, H);
  c.save(); c.lineWidth = 2; c.strokeStyle = 'rgba(160,215,240,.16)';
  const off = ((pan % 60) + 60) % 60;
  for (let x = -off; x < W; x += 60) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, H); c.stroke(); }
  for (let y = 0; y < H; y += 60) { c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); }
  c.lineWidth = 3; c.strokeStyle = 'rgba(160,215,240,.28)';
  for (let x = -off; x < W; x += 300) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, H); c.stroke(); }
  for (let y = 0; y < H; y += 300) { c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); }
  c.restore();
  for (const [x, y, sx, sy] of [[40, 40, 1, 1], [W - 40, 40, -1, 1], [40, H - 40, 1, -1], [W - 40, H - 40, -1, -1]]) line(c, [[x, y + sy * 70], [x, y], [x + sx * 70, y]], 6, BLUE[2]);
}
export function paper(c, t = 0, o = {}) { // warm drafting paper with a ruler printed along the top and bottom edges
  const { edge = 1 } = o;
  const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, PAPER[0]); g.addColorStop(1, PAPER[1]);
  c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.save(); c.lineWidth = 2; c.strokeStyle = 'rgba(190,140,80,.18)';
  for (let y = 80; y < H; y += 80) { c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); }
  c.restore();
  if (edge) { ruler(c, 0, 30, W, { ticks: 10, size: 64, label: 0 }); }
}
export function night(c, t = 0) { // plum sky with little cross-shaped stars
  const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1d1030'); g.addColorStop(.6, PLUM); g.addColorStop(1, '#45254f');
  c.fillStyle = g; c.fillRect(0, 0, W, H);
  for (let i = 0; i < 80; i++) {
    const x = W * hash(i * 7 + 1), y = H * hash(i * 7 + 3), tw = .55 + .45 * Math.sin(t * (1.2 + 2 * hash(i + 5)) + i), r = (2 + 7 * hash(i * 7 + 5) ** 3) * tw;
    if (i % 6 === 0) sparkle(c, x, y, r * 2.2, '#ffe9c2'); else oval(c, x, y, r * .6, r * .6, i % 3 ? '#ffe9c2' : '#c9b5ff');
  }
}

// ---------- a ruler (yellow, with ticks). Horizontal from (x,y) to the right, length len; rot to turn it. ----------
export function ruler(c, x, y, len, o = {}) {
  const { rot = 0, size = 90, ticks = 10, label = 1, unit = '', from = 0, step = 1, col = MUSTARD } = o;
  at(c, x, y, rot, 1, 1, () => {
    box(c, 0, -size / 2, len, size, 10, col, 7);
    const n = Math.floor(len / ticks);
    for (let i = 1; i < n; i++) {
      const X = i * ticks, big = i % 10 === 0, mid = i % 5 === 0;
      line(c, [[X, -size / 2], [X, -size / 2 + (big ? size * .5 : mid ? size * .34 : size * .2)]], big ? 4 : 2.5);
      if (label && big) text(c, `${from + step * i / 10}${unit}`, X, size * .2, size * .3, { lw: 0, fill: INK });
    }
  });
}

// ---------- the probe ----------
// Local origin: centre of the box body. Faces right. One solar wing sticks out to the LEFT only (that asymmetry is real).
// mood: 'happy' | 'worried' | 'scared' | 'dizzy' | 'sleep'. puff: 0..1 a thruster puff from the top-right corner.
// heat: 0..1 glowing orange (too low in the air). look: -1..1.
function peye(c, x, y, r, mood, look, blink) {
  if (mood === 'sleep' || blink > .8) { curve(c, [x - r, y], [x, y + r * .6], [x + r, y], 6); return; }
  if (mood === 'dizzy') { line(c, [[x - r * .7, y - r * .7], [x + r * .7, y + r * .7]], 6); line(c, [[x + r * .7, y - r * .7], [x - r * .7, y + r * .7]], 6); return; }
  const big = mood === 'scared' ? 1.18 : 1;
  oval(c, x, y, r * big, r * big * (1 - blink), CREAM, 5);
  if (blink < .6) { oval(c, x + look * r * .35, y + r * .1, r * .5 * (mood === 'scared' ? .7 : 1), r * .55 * (mood === 'scared' ? .7 : 1), INK); oval(c, x + look * r * .35 - r * .16, y - r * .12, r * .14, r * .14, '#fffaf0'); }
}
export function probe(c, o = {}) {
  const { x = 0, y = 0, s = 1, rot = 0, t = 0, mood = 'happy', look = .3, blink = 0, puff = 0, heat = 0, flip = false, wingTwist = 0 } = o;
  at(c, x, y, rot, flip ? -s : s, s, () => {
    // solar wing on a boom, to the left
    line(c, [[-80, 0], [-150, 0]], 14); line(c, [[-80, 0], [-150, 0]], 6, '#b9bcc4');
    at(c, -150, 0, 0, 1, 1 - .25 * wingTwist, () => {
      shape(c, [[0, -52], [-330, -52], [-330, 52], [0, 52]], CELL[0], 8);
      for (let k = 1; k < 3; k++) line(c, [[-110 * k, -52], [-110 * k, 52]], 6);
      for (let k = 0; k < 3; k++) for (let j = 1; j < 4; j++) line(c, [[-110 * k - 22 * j - 10, -46], [-110 * k - 22 * j - 10, 46]], 2, CELL[1]);
      line(c, [[-6, 0], [-324, 0]], 2.5, CELL[2]);
    });
    // high-gain dish on a mast, up and to the right
    line(c, [[50, -70], [92, -128]], 12); line(c, [[50, -70], [92, -128]], 5, '#b9bcc4');
    at(c, 100, -142, -.55, 1, 1, () => { c.beginPath(); c.ellipse(0, 0, 58, 22, 0, Math.PI, TAU); c.closePath(); ink(c, '#eef0ee', 7); line(c, [[0, -2], [0, -34]], 5); oval(c, 0, -36, 6, 6, INK); });
    // engine bell underneath
    shape(c, [[-24, 70], [24, 70], [36, 108], [-36, 108]], '#8e8a92', 7);
    // the gold-foil box with crinkles
    box(c, -82, -72, 164, 144, 18, mix(FOIL[0], '#ff8a4a', heat), 9);
    c.save(); c.beginPath(); c.roundRect(-78, -68, 156, 136, 15); c.clip();
    for (let i = 0; i < 7; i++) { const yy = -60 + i * 21 + 6 * Math.sin(i * 2.3); line(c, [[-80, yy], [-30, yy + 8 * hash(i + 2)], [20, yy - 6], [80, yy + 5]], 2.5, mix(FOIL[1], '#e85a30', heat)); }
    c.restore();
    // thrusters at the corners
    for (const [tx, ty] of [[82, -60], [82, 60], [-82, -60], [-82, 60]]) box(c, tx - 9, ty - 9, 18, 18, 4, '#6d6a72', 4);
    // face
    oval(c, -48, 26, 14, 8, 'rgba(240,120,110,.5)'); oval(c, 48, 26, 14, 8, 'rgba(240,120,110,.5)');
    peye(c, -28, -8, 22, mood, look, blink); peye(c, 28, -8, 22, mood, look, blink);
    if (mood === 'happy') { c.beginPath(); c.moveTo(-14, 26); c.quadraticCurveTo(0, 44, 14, 26); c.closePath(); ink(c, '#a84a5a', 5); }
    else if (mood === 'scared') oval(c, 0, 34, 10, 13, '#a84a5a', 5);
    else if (mood === 'worried') { curve(c, [-14, 38], [0, 28], [14, 38], 5); line(c, [[-46, -40], [-16, -34]], 5); line(c, [[16, -34], [46, -40]], 5); }
    else if (mood === 'dizzy') c.beginPath(), c.moveTo(-14, 34), c.bezierCurveTo(-7, 26, 7, 42, 14, 34), stroke(c, INK, 5);
    else curve(c, [-10, 34], [0, 30], [10, 34], 5);
    if (heat > .02) { // hot glow around it
      const g = c.createRadialGradient(0, 0, 60, 0, 0, 240); g.addColorStop(0, `rgba(255,140,60,${.5 * heat})`); g.addColorStop(1, 'rgba(255,140,60,0)');
      c.fillStyle = g; c.fillRect(-260, -260, 520, 520);
    }
    if (puff > 0 && puff < 1) for (let i = 0; i < 5; i++) { // a little white puff from the top-right thruster
      const k = clamp(puff * 1.3 - i * .06), r = (14 + 10 * i) * Math.sin(k * Math.PI) ** .6;
      if (r > 1) oval(c, 96 + 70 * k + 14 * i, -74 - 30 * k - 8 * i, r, r * .85, `rgba(255,252,240,${.95 - .6 * k})`, 0);
    }
  });
}
// a tiny probe icon (no face), for diagrams
export function probeIcon(c, x, y, s, rot = 0, col = FOIL[0]) {
  at(c, x, y, rot, s, s, () => {
    line(c, [[-20, 0], [-40, 0]], 6);
    shape(c, [[-40, -14], [-110, -14], [-110, 14], [-40, 14]], CELL[0], 5);
    box(c, -22, -22, 44, 44, 6, col, 5);
  });
}

// ---------- the two programs: retro computers with googly eyes ----------
// Local origin: bottom centre (the desk). screen(sw, sh) draws in screen-centred coordinates. case colour per team.
export function computer(c, o = {}) {
  const { x = 0, y = 0, s = 1, t = 0, mood = 'happy', look = 0, blink = 0, body = '#f1e2c2', screen = null, sweat = 0, talk = 0 } = o;
  at(c, x, y, 0, s, s, () => {
    shadow(c, 0, 6, 240, .25);
    shape(c, [[-230, 0], [230, 0], [200, -40], [-200, -40]], '#d8cbb0', 8); // keyboard
    for (let r = 0; r < 2; r++) for (let k = 0; k < 9; k++) box(c, -170 + k * 38 + r * 12, -32 + r * 14, 28, 10, 3, '#b3a68c', 0);
    box(c, -60, -70, 120, 34, 6, '#bfb196', 6); // neck
    box(c, -190, -440, 380, 380, 40, body, 10); // case
    box(c, -150, -410, 300, 230, 22, '#123c3a', 8); // screen
    if (screen) { c.save(); c.beginPath(); c.roundRect(-146, -406, 292, 222, 20); c.clip(); at(c, 0, -295, 0, 1, 1, () => screen(292, 222)); c.restore(); }
    c.save(); c.beginPath(); c.roundRect(-146, -406, 292, 222, 20); c.clip(); c.fillStyle = 'rgba(255,255,255,.07)'; c.fillRect(-146, -406, 292, 60); c.restore();
    // face on the bezel under the screen
    const ey = -128;
    for (const ex of [-56, 56]) {
      if (blink > .8) { curve(c, [ex - 20, ey], [ex, ey + 12], [ex + 20, ey], 6); continue; }
      const big = mood === 'scared' ? 1.15 : 1;
      oval(c, ex, ey, 24 * big, 24 * big, '#fffaf0', 6);
      oval(c, ex + look * 9, ey + 3, 11, 11, INK);
      oval(c, ex + look * 9 - 4, ey - 1, 3.5, 3.5, '#fffaf0');
    }
    if (mood === 'confused') { line(c, [[-84, -162], [-34, -154]], 5); line(c, [[34, -160], [84, -166]], 5); }
    if (mood === 'worried') { line(c, [[-84, -158], [-36, -164]], 5); line(c, [[36, -164], [84, -158]], 5); }
    const my = -86, open = talk > 0 ? 6 + 8 * Math.abs(Math.sin(t * 14)) * talk : 0;
    if (mood === 'happy' && !open) { c.beginPath(); c.moveTo(-18, my - 4); c.quadraticCurveTo(0, my + 12, 18, my - 4); c.closePath(); ink(c, '#a84a5a', 5); }
    else if (open) oval(c, 0, my, 16, open, '#a84a5a', 5);
    else if (mood === 'confused') { c.beginPath(); c.moveTo(-16, my); c.bezierCurveTo(-6, my - 8, 6, my + 8, 16, my); stroke(c, INK, 5); }
    else if (mood === 'scared') oval(c, 0, my, 10, 12, '#a84a5a', 5);
    else curve(c, [-16, my + 4], [0, my - 6], [16, my + 4], 5);
    if (sweat > 0) { const k = (t * .9) % 1; c.globalAlpha = sweat * (1 - k); round(c, [[150, -360 + 60 * k], [162, -330 + 60 * k], [150, -318 + 60 * k], [138, -330 + 60 * k]], '#8fd8ff', 4); c.globalAlpha = 1; }
  });
}
// screen content helper: big glowing value with a unit
export function readout(c, value, unit, col, o = {}) {
  const { size = 96, usize = 58, y = 0 } = o;
  text(c, value, -60, y, size, { lw: 0, fill: col });
  text(c, unit, 50, y + 6, usize, { lw: 0, fill: col });
}
// a round badge: 'mountain' (Colorado) or 'palm' (California); generic, no flags or seals.
export function badge(c, x, y, s, kind, t = 0) {
  at(c, x, y, 0, s, s, () => {
    oval(c, 0, 0, 92, 92, kind === 'palm' ? '#ffd39a' : '#bfe6ff', 9);
    c.save(); ell(c, 0, 0, 86, 86); c.clip();
    if (kind === 'mountain') {
      oval(c, 42, -36, 18, 18, MUSTARD, 5);
      shape(c, [[-100, 60], [-34, -38], [10, 18], [40, -10], [100, 60]], '#7d8fb0', 7);
      shape(c, [[-48, -18], [-34, -38], [-20, -18], [-28, -12], [-36, -20]], '#fffaf0', 4);
      c.fillStyle = '#6fbf73'; c.fillRect(-100, 44, 200, 60);
    } else {
      oval(c, -30, 10, 34, 34, CORAL, 0);
      c.fillStyle = '#5bb8d8'; c.fillRect(-100, 30, 200, 70);
      for (let i = 0; i < 3; i++) line(c, [[-70 + i * 40, 50 + i * 8], [-50 + i * 40, 50 + i * 8]], 3, '#e6f7ff');
      curve(c, [30, 60], [22, 0], [40, -40], 12); curve(c, [30, 60], [22, 0], [40, -40], 5, '#a86a3a');
      for (const a of [-2.6, -2, -1.2, -.5, .2]) { const sw = .06 * Math.sin(t * 2 + a); curve(c, [40, -40], [40 + Math.cos(a + sw) * 40, -60 + Math.sin(a + sw) * 30], [40 + Math.cos(a + sw) * 66, -40 + Math.sin(a + sw) * 46], 14); curve(c, [40, -40], [40 + Math.cos(a + sw) * 40, -60 + Math.sin(a + sw) * 30], [40 + Math.cos(a + sw) * 66, -40 + Math.sin(a + sw) * 46], 7, '#4fa860'); }
    }
    c.restore();
    ell(c, 0, 0, 92, 92); stroke(c, INK, 9);
  });
}
// a data sheet that travels between the computers
export function sheet(c, x, y, s, lines, o = {}) {
  const { rot = 0, col = INK } = o;
  at(c, x, y, rot, s, s, () => {
    shape(c, [[-110, -80], [80, -80], [110, -50], [110, 80], [-110, 80]], '#fffaf0', 7);
    shape(c, [[80, -80], [80, -50], [110, -50]], '#e6dcc6', 5);
    lines.forEach((l, i) => text(c, l, 0, -30 + i * 64, 54, { lw: 0, fill: col }));
  });
}

// ---------- the seesaw: one iron «lbf» weight against «N» apples ----------
export function weight(c, x, y, s, label = '1 lbf') { // origin: bottom centre
  at(c, x, y, 0, s, s, () => {
    c.beginPath(); c.arc(0, -150, 44, Math.PI, TAU); stroke(c, INK, 34); c.beginPath(); c.arc(0, -150, 44, Math.PI, TAU); stroke(c, '#5d5966', 18);
    shape(c, [[-100, 0], [100, 0], [74, -150], [-74, -150]], '#4d4956', 9);
    line(c, [[-70, -130], [-84, -20]], 6, '#6f6a78');
    box(c, -74, -108, 148, 66, 14, CORAL, 6);
    text(c, label, 0, -74, 48, { lw: 0, fill: INK });
  });
}
export function apple(c, x, y, s, o = {}) { // origin: bottom centre. half: draw only the left half
  const { half = false, label = 'N', rot = 0 } = o;
  at(c, x, y, rot, s, s, () => {
    c.save();
    if (half) { c.beginPath(); c.rect(-80, -140, 80, 150); c.clip(); }
    c.beginPath(); c.moveTo(0, -78); c.bezierCurveTo(30, -100, 70, -80, 66, -40); c.bezierCurveTo(62, -6, 30, 4, 0, -6); c.bezierCurveTo(-30, 4, -62, -6, -66, -40); c.bezierCurveTo(-70, -80, -30, -100, 0, -78); c.closePath();
    ink(c, '#8fdb6a', 8);
    oval(c, -30, -56, 10, 16, 'rgba(255,255,255,.45)', 0, .4);
    c.restore();
    if (half) line(c, [[0, -80], [0, -4]], 8);
    line(c, [[0, -78], [6, -108]], 7);
    if (!half) { c.beginPath(); c.moveTo(6, -98); c.quadraticCurveTo(36, -118, 46, -96); c.quadraticCurveTo(24, -86, 6, -98); ink(c, '#4fae5a', 5); }
    text(c, label, half ? -28 : 0, -38, 44, { lw: 0, fill: INK });
  });
}
// fulcrum at (x, y) = floor; plank pivots at (x, y - 170). tilt > 0 lowers the LEFT end.
// left(c) and right(c) draw what sits on each end, in plank coordinates with the plank top at y = 0.
export function seesaw(c, x, y, tilt, o = {}) {
  const { len = 860, left = null, right = null } = o;
  shadow(c, x, y + 4, 300, .22);
  shape(c, [[x - 100, y], [x + 100, y], [x, y - 170]], MUSTARD, 9);
  oval(c, x, y - 170, 20, 20, INK);
  at(c, x, y - 170, -tilt, 1, 1, () => {
    box(c, -len / 2, -12, len, 34, 10, '#c8834a', 8);
    for (let i = -4; i <= 4; i++) line(c, [[i * len / 10, -4], [i * len / 10, 14]], 3, '#a5652f');
    if (left) at(c, -len * .36, -12, 0, 1, 1, () => left(c));
    if (right) at(c, len * .34, -12, 0, 1, 1, () => right(c));
  });
}

// ---------- e-mails and an alarm nobody pressed ----------
export function envelope(c, x, y, s, rot = 0, mark = '?') {
  at(c, x, y, rot, s, s, () => {
    box(c, -90, -58, 180, 116, 12, '#fffaf0', 7);
    line(c, [[-86, -52], [0, 10], [86, -52]], 6);
    if (mark) { oval(c, 64, -50, 30, 30, CORAL, 6); text(c, mark, 64, -48, 40, { lw: 0, fill: INK }); }
  });
}
export function alarm(c, x, y, s, o = {}) { // a big red button under a glass dome. origin: bottom centre
  const { t = 0, glow = 0, label = 'ALARMA' } = o;
  at(c, x, y, 0, s, s, () => {
    shadow(c, 0, 4, 200, .25);
    box(c, -190, -70, 380, 70, 14, '#5a5464', 9);
    text(c, label, 0, -34, 42, { lw: 0, fill: CREAM });
    oval(c, 0, -110, 120, 40, '#8a1f2c', 8);
    c.beginPath(); c.ellipse(0, -126, 120, 54, 0, Math.PI, TAU); c.lineTo(120, -110); c.ellipse(0, -110, 120, 40, 0, 0, Math.PI); c.closePath(); ink(c, RED, 8);
    oval(c, -44, -150, 26, 10, 'rgba(255,255,255,.5)', 0, -.2);
    if (glow > 0) { const g = c.createRadialGradient(0, -130, 30, 0, -130, 260); g.addColorStop(0, `rgba(255,90,80,${.4 * glow})`); g.addColorStop(1, 'rgba(255,90,80,0)'); c.fillStyle = g; c.fillRect(-260, -390, 520, 520); }
    // glass dome
    c.beginPath(); c.ellipse(0, -76, 160, 200, 0, Math.PI, TAU); c.closePath(); c.fillStyle = 'rgba(200,240,255,.22)'; c.fill(); stroke(c, INK, 7);
    curve(c, [-110, -150], [-100, -230], [-50, -260], 8, 'rgba(255,255,255,.7)');
  });
}

// ---------- Mars ----------
// A coral disc with soft stripes and craters (stylised; not a map).
export function mars(c, x, y, r, t = 0, o = {}) {
  const { spin = t * 8 } = o;
  const glow = c.createRadialGradient(x, y, r * .95, x, y, r * 1.2); glow.addColorStop(0, 'rgba(255,150,120,.45)'); glow.addColorStop(1, 'rgba(255,150,120,0)');
  c.fillStyle = glow; c.fillRect(x - r * 1.3, y - r * 1.3, r * 2.6, r * 2.6);
  oval(c, x, y, r, r, '#f08a62', 0);
  c.save(); ell(c, x, y, r, r); c.clip();
  for (let i = 0; i < 6; i++) { const yy = y - r + (i + .5) * r / 3; c.fillStyle = i % 2 ? 'rgba(200,80,60,.35)' : 'rgba(255,190,150,.25)'; c.beginPath(); c.ellipse(x, yy, r * 1.1, r * .12 + 6 * Math.sin(i * 1.7), .05, 0, TAU); c.fill(); }
  for (let i = 0; i < 9; i++) {
    const cx = x - r + ((hash(i * 5 + 2) * 2 * r + spin) % (2.3 * r)), cy = y - r * .75 + hash(i * 5 + 3) * r * 1.5, cr = r * (.04 + .07 * hash(i + 12));
    oval(c, cx, cy, cr, cr * .8, '#cf6a4a', 0); oval(c, cx + cr * .2, cy - cr * .2, cr * .7, cr * .5, '#f6a07a', 0);
  }
  oval(c, x, y - r * .96, r * .42, r * .12, '#fff1e6');
  const sh = c.createRadialGradient(x - r * .4, y - r * .45, r * .15, x, y, r * 1.05);
  sh.addColorStop(0, 'rgba(255,255,255,.18)'); sh.addColorStop(.7, 'rgba(0,0,0,0)'); sh.addColorStop(1, 'rgba(50,10,50,.45)');
  c.fillStyle = sh; c.fillRect(x - r, y - r, 2 * r, 2 * r);
  c.restore();
  ell(c, x, y, r, r); stroke(c, INK, 11);
}
// The arrival diagram: a huge Mars whose top sits at y = top. alt(km) -> screen y of that altitude straight above the centre.
export const LIMB = { cx: CX, top: 1250, R: 1500, kmPx: 3.6 };
export const altY = km => LIMB.top - km * LIMB.kmPx;
export function altPoint(km, x) { // point at altitude km on the circle, at screen x
  const r = LIMB.R + km * LIMB.kmPx, cy = LIMB.top + LIMB.R, dx = x - LIMB.cx;
  return [x, cy - Math.sqrt(Math.max(0, r * r - dx * dx))];
}
export function altArc(c, km, w, col, dash = null) {
  const r = LIMB.R + km * LIMB.kmPx, cy = LIMB.top + LIMB.R;
  c.save(); if (dash) c.setLineDash(dash);
  c.beginPath(); c.arc(LIMB.cx, cy, r, Math.PI * 1.2, Math.PI * 1.8); c.lineCap = 'round'; c.lineWidth = w + 10; c.strokeStyle = INK; c.stroke(); c.lineWidth = w; c.strokeStyle = col; c.stroke();
  c.restore();
}
export function marsLimb(c, t = 0, o = {}) {
  const { danger = 0 } = o, cy = LIMB.top + LIMB.R;
  const atmo = c.createRadialGradient(LIMB.cx, cy, LIMB.R, LIMB.cx, cy, LIMB.R + 420);
  atmo.addColorStop(0, `rgba(255,${Math.round(lerp(170, 90, danger))},${Math.round(lerp(130, 70, danger))},.55)`); atmo.addColorStop(1, 'rgba(255,170,130,0)');
  c.fillStyle = atmo; c.fillRect(0, LIMB.top - 440, W, 460);
  c.beginPath(); c.arc(LIMB.cx, cy, LIMB.R, 0, TAU); c.fillStyle = '#f08a62'; c.fill();
  c.save(); c.beginPath(); c.arc(LIMB.cx, cy, LIMB.R, 0, TAU); c.clip();
  for (let i = 0; i < 7; i++) { c.fillStyle = i % 2 ? 'rgba(200,80,60,.3)' : 'rgba(255,190,150,.22)'; c.beginPath(); c.ellipse(LIMB.cx, LIMB.top + 60 + i * 110, 900, 30 + 10 * hash(i), 0, 0, TAU); c.fill(); }
  for (let i = 0; i < 10; i++) { const cx = W * hash(i + 40), cy2 = LIMB.top + 140 + 560 * hash(i + 41), r = 16 + 30 * hash(i + 42); oval(c, cx, cy2, r, r * .55, '#cf6a4a'); oval(c, cx + 4, cy2 - 3, r * .7, r * .35, '#f6a07a'); }
  c.restore();
  c.beginPath(); c.arc(LIMB.cx, cy, LIMB.R, Math.PI * 1.1, Math.PI * 1.9); c.lineWidth = 11; c.strokeStyle = INK; c.stroke();
}
export function earth(c, x, y, r, t = 0) {
  oval(c, x, y, r, r, '#4a8fd8', 8);
  c.save(); ell(c, x, y, r - 4, r - 4); c.clip();
  for (let i = 0; i < 4; i++) { const a = i * 1.7 + t * .3; round(c, [[x + Math.cos(a) * r * .5, y + Math.sin(a) * r * .4], [x + Math.cos(a) * r * .5 + r * .3, y + Math.sin(a) * r * .4 - r * .1], [x + Math.cos(a) * r * .5 + r * .2, y + Math.sin(a) * r * .4 + r * .25], [x + Math.cos(a) * r * .5 - r * .1, y + Math.sin(a) * r * .4 + r * .2]], '#7ccf7a', 0); }
  c.restore(); ell(c, x, y, r, r); stroke(c, INK, 8);
}
export function sun(c, x, y, r, t = 0) {
  const g = c.createRadialGradient(x, y, r * .6, x, y, r * 3); g.addColorStop(0, 'rgba(255,230,150,.55)'); g.addColorStop(1, 'rgba(255,230,150,0)');
  c.fillStyle = g; c.fillRect(x - r * 3, y - r * 3, r * 6, r * 6);
  for (let i = 0; i < 12; i++) { const a = i / 12 * TAU + t * .3, r0 = r * 1.25, r1 = r * (1.55 + .1 * Math.sin(t * 3 + i)); line(c, [[x + Math.cos(a) * r0, y + Math.sin(a) * r0], [x + Math.cos(a) * r1, y + Math.sin(a) * r1]], 9, '#ffe08a'); }
  oval(c, x, y, r, r, '#ffd25a', 9);
}
// signal arcs from (x, y) towards angle ang
export function signal(c, x, y, t, a, o = {}) {
  const { ang = 0, n = 3, speed = 1.2, len = 300, col = MINT } = o;
  if (a <= 0) return;
  for (let i = 0; i < n; i++) {
    const k = ((t * speed + i / n) % 1), d = 30 + k * len;
    c.beginPath(); c.arc(x, y, d, ang - .35, ang + .35);
    c.lineWidth = 20; c.strokeStyle = `rgba(52,18,47,${a * (1 - k)})`; c.stroke();
    c.lineWidth = 9; c.strokeStyle = col.startsWith('#') ? mix(col, col, 0).replace('rgb', 'rgba').replace(')', `,${a * (1 - k)})`) : col; c.stroke();
  }
}
