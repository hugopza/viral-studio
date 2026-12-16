// "La nieve de ¡Qué bello es vivir! llevaba espuma de extintor": cast and props. Same house style as the other videos (thick ink
// outlines, warm flat colours, cartoon faces), in a new world: a 1940s soundstage (navy walls, catwalk, hanging lamps) with a
// false-front snowy street inside, and a scorching summer backlot outside. Crew, extra and firefighter are our own generic cartoons;
// no actor, character, set, still, poster or logo from the film. Props are unbranded. Every function is a pure function of its
// arguments (and t). No Math.random, no state.
import { W, H, CX, TAU, INK, at, blob, clamp, ell, hash, ink, lerp, shadow, spline, text, ease, inv } from '/src/stage/engine.js';

export const CREAM = '#fff5db', GOLD = '#ffc65e', RED = '#e0574f', SNOW = '#f4f8ff', SNOW2 = '#cfdcf0', NAVY = '#262a52', TEAL = '#2f6a6a';

// ---------- drawing helpers (same vocabulary as the other videos) ----------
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
export function backdrop(c, top, bottom, y0 = 0, y1 = H) {
  const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, top); g.addColorStop(1, bottom); c.fillStyle = g; c.fillRect(0, y0, W, y1 - y0);
}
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

// ---------- snow (closed form: flake i drifts on a sine, falls at v_i, wraps; wind is a smoothstep added to x) ----------
// x_i(t) = x0_i + A_i sin(2π f_i t + φ_i) + wind(t) * depth, y_i(t) = (y0_i + v_i t) mod span. All from hash(i).
export function snowfall(c, t, o = {}) {
  const { n = 60, x0 = -40, x1 = W + 40, y0 = -30, y1 = H, speed = 110, size = 1, alpha = .95, wind = 0, seed = 0, flakes = 'dot' } = o;
  const span = y1 - y0 + 60, wdt = x1 - x0;
  for (let i = 0; i < n; i++) {
    const h = k => hash(i * 1.37 + seed * 31.1 + k), depth = .5 + h(1), r = (5 + 7 * h(2)) * size * depth;
    const yy = y0 - 30 + ((h(3) * span + t * speed * depth) % span);
    const xx = x0 + ((h(4) * wdt + 30 * Math.sin(TAU * (.15 + .25 * h(5)) * t + h(6) * TAU) + wind * depth * (yy - y0 + 200)) % wdt + wdt) % wdt;
    c.save(); c.globalAlpha = alpha * (.65 + .35 * h(7));
    if (flakes === 'flake') cornflake(c, xx, yy, r * 1.6, t * (1 + h(8)) + i, '#fbf6ea');
    else oval(c, xx, yy, r, r, '#ffffff', r > 7 ? 3 : 0);
    c.restore();
  }
}
// A white-painted cornflake: an irregular curled chip with an ink outline.
export function cornflake(c, x, y, r, rot = 0, col = '#fbf6ea') {
  at(c, x, y, rot, 1, 1, () => {
    round(c, [[-r, -r * .2], [-r * .4, -r * .8], [r * .5, -r * .7], [r, 0], [r * .4, r * .7], [-r * .6, r * .6]], col, Math.max(2, r * .22));
    curve(c, [-r * .5, -r * .1], [0, r * .25], [r * .5, -r * .1], Math.max(1.5, r * .12), 'rgba(52,18,47,.35)');
  });
}

// ---------- people (generic cartoon crew; nobody real) ----------
const ROLES = {
  tech: { top: '#4f8fc0', top2: '#3a6e98', leg: '#3a6e98', skin: '#f2c19c', hair: '#5a3a2a' },
  sound: { top: '#e07a3a', top2: '#b85a26', leg: '#4a4a62', skin: '#c98e64', hair: '#2a1f2a' },
  grip: { top: '#c8a050', top2: '#9a7a38', leg: '#5a4a3a', skin: '#f6cfae', hair: '#9a5a2a' },
  fire: { top: '#3a3a48', top2: '#2a2a36', leg: '#3a3a48', skin: '#e8b48e', hair: '#3a2a22' },
  extra: { top: '#7a4a6a', top2: '#5a3450', leg: '#3a3044', skin: '#f2c8a8', hair: '#3a2a22' },
};
const POSES = {
  down: sd => [[sd * 150, -360], [sd * 140, -250]],
  up: sd => [[sd * 170, -540], [sd * 200, -660]],
  hold: sd => [[sd * 150, -340], [sd * 60, -330]], // hands in front at chest height
  pour: sd => sd > 0 ? [[210, -520], [200, -660]] : [[-150, -360], [-140, -250]],
  point: sd => sd > 0 ? [[200, -470], [300, -500]] : [[-150, -360], [-140, -250]],
  fan: sd => sd > 0 ? [[190, -470], [120, -600]] : [[-150, -360], [-140, -250]],
  ears: sd => [[sd * 170, -520], [sd * 100, -590]],
  shh: sd => sd > 0 ? [[150, -420], [30, -540]] : [[-150, -360], [-140, -250]],
  thumb: sd => sd > 0 ? [[200, -420], [210, -540]] : [[-150, -360], [-140, -250]],
  cheer: sd => [[sd * 190, -560], [sd * 160, -700]],
  shake: sd => [[sd * 150, -360], [sd * 140, -250]],
};
// Full figure, feet at (x, y), ~720 px tall at s=1. role: tech|sound|grip|fire|extra. mood: happy|wince|shock|sweat|shh|flat.
export function person(c, o = {}) {
  const { x = 0, y = 0, s = 1, t = 0, role = 'tech', mood = 'happy', arms = 'down', walk = 0, look = 0, flip = false, held, shake = 0, tint = {} } = o;
  const P = { ...ROLES[role], ...tint };
  at(c, x, y, 0, flip ? -s : s, s, () => {
    shadow(c, 0, 0, 150, .25);
    for (const sd of [-1, 1]) {
      const st = walk * Math.sin(t * 8 + (sd > 0 ? 0 : Math.PI)), lift = Math.max(0, st) * 30, fx = sd * 60 + st * 30;
      limb(c, [[sd * 55, -230], [lerp(sd * 58, fx, .5), -130 - lift * .5], [fx, -40 - lift]], 54, P.leg);
      oval(c, fx + sd * 18, -22 - lift, 50, 26, '#2a2028', 7);
    }
    const coat = role === 'extra' || role === 'fire';
    const body = coat ? [[-110, -470], [110, -470], [150, -300], [160, -140], [0, -120], [-160, -140], [-150, -300]] : [[-110, -470], [110, -470], [145, -330], [130, -210], [0, -190], [-130, -210], [-145, -330]];
    round(c, body, P.top, 10);
    c.save(); c.beginPath(); blob(c, body); c.clip(); c.globalAlpha = .3; oval(c, 120, -300, 70, 200, P.top2); c.restore();
    if (role === 'tech') { line(c, [[-60, -460], [-50, -230]], 9, P.top2); line(c, [[60, -460], [50, -230]], 9, P.top2); box(c, -50, -380, 100, 70, 10, P.top2, 6); }
    if (role === 'fire') for (const yy of [-300, -200]) { line(c, [[-150, yy], [150, yy]], 24, INK); line(c, [[-150, yy], [150, yy]], 14, '#ffd24a'); }
    if (role === 'extra') { line(c, [[0, -460], [0, -140]], 6, P.top2); for (const yy of [-400, -320, -240]) oval(c, -18, yy, 9, 9, GOLD, 4); }
    if (role === 'sound') for (let i = 0; i < 3; i++) line(c, [[-120, -300 + i * 30], [120, -300 + i * 30]], 6, P.top2);
    const sw = shake ? .25 * Math.sin(t * 22) * shake : 0;
    const hands = POSES[arms];
    for (const sd of [-1, 1]) {
      const [e, h] = hands(sd);
      limb(c, [[sd * 100, -440], e, h], 46, P.top);
      oval(c, h[0], h[1], 28, 28, P.skin, 7);
      if (arms === 'thumb' && sd > 0) box(c, h[0] - 10, h[1] - 60, 22, 46, 11, P.skin, 6);
    }
    if (role === 'extra') { // scarf
      round(c, [[-90, -480], [90, -480], [80, -440], [-80, -440]], '#d8413e', 7);
      box(c, 40, -470, 40, 110, 14, '#d8413e', 7);
    }
    head(c, 0, -560, 1, { t, P, role, mood, look, rot: sw });
    if (held) held();
  });
}
export function head(c, x, y, s, o = {}) {
  const { t = 0, P = ROLES.tech, role = 'tech', mood = 'happy', look = 0, rot = 0 } = o;
  at(c, x, y, rot, s, s, () => {
    if (role === 'sound') { curve(c, [-96, -10], [0, -150], [96, -10], 26, INK); curve(c, [-96, -10], [0, -150], [96, -10], 14, '#5a5a6a'); }
    oval(c, 0, 0, 88, 92, P.skin, 8);
    // hair / hats
    if (role === 'tech') { round(c, [[-86, -20], [-70, -80], [0, -100], [70, -80], [86, -20], [40, -60], [-40, -60]], P.hair, 7); line(c, [[-88, -44], [88, -44]], 12, INK); for (const sd of [-1, 1]) { oval(c, sd * 34, -52, 30, 24, '#9adcf0', 8); oval(c, sd * 26, -58, 8, 6, '#fff'); } }
    if (role === 'sound') { round(c, [[-86, -20], [-60, -86], [0, -96], [60, -86], [86, -20], [0, -56]], P.hair, 7); for (const sd of [-1, 1]) box(c, sd * 96 - 26, -40, 52, 80, 22, '#5a5a6a', 8); }
    if (role === 'grip') { round(c, [[-96, -30], [-80, -100], [0, -116], [80, -100], [96, -30]], '#3f8a5a', 8); box(c, -10, -44, 150, 28, 14, '#2f6a4a', 7); }
    if (role === 'fire') { round(c, [[-130, -24], [-90, -110], [0, -140], [90, -110], [130, -24]], '#d8413e', 9); box(c, -36, -110, 72, 60, 12, '#ffd24a', 7); }
    if (role === 'extra') { box(c, -120, -60, 240, 30, 15, '#3a3044', 8); box(c, -76, -150, 152, 100, 26, '#3a3044', 8); line(c, [[-74, -74], [74, -74]], 14, '#d8413e'); }
    // face
    const ex = look * 10;
    if (mood === 'wince') { for (const sd of [-1, 1]) line(c, [[sd * 24 - 14 + ex, -2], [sd * 24 + 10 * sd + ex, 8], [sd * 24 - 14 + ex, 18]], 7); }
    else if (mood === 'shock') for (const sd of [-1, 1]) { oval(c, sd * 30 + ex, 4, 18, 22, '#fff', 6); oval(c, sd * 30 + ex, 6, 8, 10, INK); }
    else if (mood === 'shh' || mood === 'flat') for (const sd of [-1, 1]) line(c, [[sd * 30 - 12 + ex, 6], [sd * 30 + 12 + ex, 6]], 7);
    else for (const sd of [-1, 1]) { oval(c, sd * 30 + ex, 4, 10, 14, INK); oval(c, sd * 30 - 3 + ex, -1, 3.5, 3.5, '#fff'); }
    oval(c, 4 + ex * .5, 28, 14, 11, 'rgba(200,90,80,.55)', 0); // nose
    if (mood === 'wince') { box(c, -32, 48, 64, 26, 10, '#fff', 6); line(c, [[-30, 61], [30, 61]], 4); }
    else if (mood === 'shock') oval(c, 0, 62, 18, 22, '#8c2b4a', 6);
    else if (mood === 'shh') oval(c, 0, 58, 10, 10, '#8c2b4a', 5);
    else if (mood === 'flat') curve(c, [-22, 60], [0, 56], [22, 60], 6);
    else if (mood === 'sweat') { curve(c, [-24, 64], [0, 52], [24, 64], 6); for (const [dx, dy, ph] of [[-90, -30, 0], [96, -10, .5], [70, -60, .25]]) { const k = (t * 1.2 + ph) % 1; at(c, dx, dy + 40 * k, 0, 1, 1, () => round(c, [[0, -18], [10, 4], [0, 12], [-10, 4]], '#8ad0f0', 5)); } }
    else { c.beginPath(); c.moveTo(-26, 50); c.quadraticCurveTo(0, 80, 26, 50); c.closePath(); ink(c, '#8c2b4a', 5); }
    oval(c, -52, 36, 14, 9, 'rgba(240,110,110,.4)'); oval(c, 52, 36, 14, 9, 'rgba(240,110,110,.4)');
  });
}

// ---------- props (unbranded) ----------
// Fire extinguisher, base at (x, y), 430 px tall at s=1. spray 0..1 grows a foam jet from the nozzle at angle ang (local).
export function extinguisher(c, x, y, s, o = {}) {
  const { t = 0, rot = 0, spray = 0, ang = -.75, len = 700 } = o;
  at(c, x, y, rot, s, s, () => {
    shadow(c, 0, 0, 90, .3);
    // hose behind
    c.beginPath(); c.moveTo(30, -430); c.bezierCurveTo(200, -430, 60, -280, 130, -330); stroke(c, INK, 30); stroke(c, '#3a3044', 18);
    box(c, -78, -390, 156, 390, 64, '#d8413e', 10);
    c.save(); c.beginPath(); c.roundRect(-78, -390, 156, 390, 64); c.clip(); c.globalAlpha = .22; oval(c, 56, -200, 40, 200, '#7a1a20'); c.globalAlpha = .5; oval(c, -40, -260, 14, 90, '#ff9a8a'); c.restore();
    box(c, -60, -240, 120, 90, 12, CREAM, 7); // blank label
    line(c, [[-36, -212], [36, -212]], 7, 'rgba(52,18,47,.35)'); line(c, [[-36, -182], [20, -182]], 7, 'rgba(52,18,47,.35)');
    box(c, -26, -440, 52, 60, 10, '#b8b8c0', 8); // valve
    line(c, [[-20, -446], [-110, -480]], 18); line(c, [[-20, -446], [-110, -480]], 9, '#9a9aa8'); // lever
    line(c, [[10, -446], [80, -486]], 18); line(c, [[10, -446], [80, -486]], 9, '#9a9aa8');
    // nozzle on the hose end
    at(c, 130, -330, ang + Math.PI / 2, 1, 1, () => shape(c, [[-18, 0], [18, 0], [26, -70], [-26, -70]], '#2a2028', 7));
    if (spray > 0) foamJet(c, 130 + Math.cos(ang) * 70, -330 + Math.sin(ang) * 70, ang, len * spray, t);
  });
}
// A jet of foam blobs from (x, y) along angle a, length L. Blobs flow outward with t.
export function foamJet(c, x, y, a, L, t, n = 26) {
  if (L < 5) return;
  const dx = Math.cos(a), dy = Math.sin(a), nx = -dy, ny = dx;
  for (let i = 0; i < n; i++) {
    const u = (t * 1.6 + i / n) % 1, d = u * L, w = Math.sin(t * 9 + i * 2.1) * (6 + 40 * u), r = 14 + 46 * u * (.7 + .5 * hash(i));
    oval(c, x + dx * d + nx * w, y + dy * d + ny * w + 60 * u * u, r, r * .85, u > .8 ? 'rgba(255,255,255,.8)' : '#ffffff', u > .8 ? 0 : 5);
  }
}
// A plain box of white flakes (no brand: a bowl drawing and «COPOS»). Pivot at its centre; pour 0..1 adds a falling stream.
export function flakeBox(c, x, y, s, rot = 0, o = {}) {
  const { t = 0, pour = 0 } = o;
  at(c, x, y, rot, s, s, () => {
    box(c, -110, -160, 220, 320, 12, '#f2d27a', 9);
    box(c, -110, -160, 220, 46, 6, '#e0b84e', 7);
    oval(c, 0, 40, 70, 34, '#fff', 7); for (let i = 0; i < 5; i++) cornflake(c, -40 + i * 20, 22 - (i % 2) * 10, 14, i, '#fbf6ea');
    box(c, -76, -90, 152, 54, 10, '#d8413e', 6); text(c, 'COPOS', 0, -62, 40, { fill: CREAM, lw: 0 });
  });
}
// The cornflake stream from a point (x, y) down to floor yEnd.
export function flakeStream(c, x, y, yEnd, t, k = 1, n = 22) {
  if (k <= 0) return;
  for (let i = 0; i < n; i++) {
    const u = (t * 1.4 + i / n) % 1, yy = lerp(y, yEnd, u * k);
    cornflake(c, x + 30 * Math.sin(i * 2.3 + t * 3) * u, yy, 15, i + t * 4);
  }
}
// A heap of cornflakes on the floor centred at x, top at y.
export function flakeHeap(c, x, y, w, k = 1) {
  if (k <= 0) return;
  for (let i = 0; i < Math.floor(40 * k); i++) {
    const a = hash(i * 2.7), b = hash(i * 5.1), xx = x + (a - .5) * w * (1 - b * .6), yy = y + b * 70 * k - 10;
    cornflake(c, xx, yy, 16 + 6 * hash(i + 3), i * 1.7);
  }
}
// Mixing vat, its rim centred at (x, y). fill 0..1 foam level; stir: paddle angle.
export function vat(c, x, y, s, o = {}) {
  const { t = 0, fill = 0, stir = 0, bubble = 0 } = o;
  at(c, x, y, 0, s, s, () => {
    shadow(c, 0, 420, 330, .3);
    for (const sd of [-1, 1]) box(c, sd * 250 - 22, 260, 44, 170, 8, '#5a5a6a', 7);
    round(c, [[-310, 0], [310, 0], [280, 300], [0, 330], [-280, 300]], '#9aa6b8', 10);
    c.save(); c.beginPath(); blob(c, [[-310, 0], [310, 0], [280, 300], [0, 330], [-280, 300]]); c.clip(); c.globalAlpha = .3; oval(c, 220, 160, 80, 200, '#5a6478'); c.globalAlpha = .4; for (const yy of [90, 200]) line(c, [[-320, yy], [320, yy]], 12, '#6a7488'); c.restore();
    oval(c, 0, 0, 312, 56, '#4a4e5e', 10);
    if (fill > 0) {
      c.save(); ell(c, 0, 0, 300, 48); c.clip(); oval(c, 0, 10, 300, 48, '#e8f0ff'); c.restore();
      for (let i = 0; i < 16; i++) { const a = i / 16 * TAU, rr = 40 + 24 * hash(i), bob = 10 * Math.sin(t * 4 + i); oval(c, Math.cos(a) * 230 * (.4 + .6 * hash(i + 2)), -10 - 60 * fill * hash(i + 4) + bob * fill + Math.sin(a) * 20, rr * fill, rr * .8 * fill, '#ffffff', 6); }
    }
    for (let i = 0; i < 6 && bubble > 0; i++) { const ph = (t * 1.1 + hash(i)) % 1; c.save(); c.globalAlpha = 1 - ph; oval(c, (hash(i + 8) - .5) * 400, -60 - ph * 220 * bubble, 16 + 12 * hash(i), 16 + 12 * hash(i), 'rgba(255,255,255,.7)', 5); c.restore(); }
    // paddle
    at(c, 40, -10, stir, 1, 1, () => { line(c, [[0, 60], [80, -320]], 30); line(c, [[0, 60], [80, -320]], 16, '#c88a4a'); });
  });
}
export function soapBar(c, x, y, s, rot = 0) { at(c, x, y, rot, s, s, () => { box(c, -90, -50, 180, 100, 34, '#9ad8e8', 9); oval(c, -30, -14, 30, 10, 'rgba(255,255,255,.6)'); for (const [bx, by, r] of [[60, -70, 22], [90, -100, 14], [30, -96, 12]]) oval(c, bx, by, r, r, 'rgba(255,255,255,.7)', 5); }); }
export function sugarSack(c, x, y, s, rot = 0) { at(c, x, y, rot, s, s, () => { round(c, [[-90, 100], [-100, -40], [-70, -110], [70, -110], [100, -40], [90, 100]], '#efe2c4', 9); line(c, [[-70, -96], [70, -96]], 10, '#c8a070'); for (let i = 0; i < 6; i++) box(c, -40 + (i % 3) * 30, -10 + Math.floor(i / 3) * 30, 22, 22, 3, '#fff', 4); }); }
export function waterJug(c, x, y, s, rot = 0) { at(c, x, y, rot, s, s, () => { round(c, [[-80, 110], [-90, -20], [-40, -90], [40, -90], [90, -20], [80, 110]], '#7ac0f0', 9); box(c, -36, -130, 72, 50, 10, '#4a8ac8', 7); c.beginPath(); c.arc(100, 0, 46, -1.2, 1.2); stroke(c, INK, 22); c.beginPath(); c.arc(100, 0, 46, -1.2, 1.2); stroke(c, '#7ac0f0', 10); round(c, [[-40, 0], [-30, -40], [-20, 0]], 'rgba(255,255,255,.7)', 0); }); }
// Wind machine: a caged fan on a stand, facing the viewer. Rotor angle from t.
export function windFan(c, x, y, s, o = {}) {
  const { t = 0, spin = 1, rot = 0 } = o;
  at(c, x, y, rot, s, s, () => {
    box(c, -26, 140, 52, 260, 8, '#4a4a5a', 8); box(c, -120, 380, 240, 40, 14, '#3a3a48', 8);
    oval(c, 0, 0, 200, 200, '#3a3e58', 10);
    const a0 = t * 14 * spin;
    for (let i = 0; i < 4; i++) at(c, 0, 0, a0 + i * TAU / 4, 1, 1, () => round(c, [[0, 0], [60, -40], [170, -30], [180, 20], [60, 30]], '#c8ccd8', 7));
    oval(c, 0, 0, 36, 36, GOLD, 8);
    c.save(); ell(c, 0, 0, 196, 196); c.clip(); for (let i = -4; i <= 4; i++) line(c, [[i * 46, -200], [i * 46, 200]], 4, 'rgba(52,18,47,.6)'); c.restore();
    for (const r of [120, 196]) { ell(c, 0, 0, r, r); stroke(c, INK, 8); }
  });
}
// Pressure canister with a gauge.
export function canister(c, x, y, s, o = {}) {
  const { t = 0, p = .5, col = '#8a96b0' } = o;
  at(c, x, y, 0, s, s, () => {
    shadow(c, 0, 0, 80, .3);
    box(c, -70, -380, 140, 380, 60, col, 9);
    box(c, -20, -430, 40, 60, 8, '#5a5a6a', 7);
    oval(c, 0, -470, 50, 50, CREAM, 8);
    const a = lerp(-2.3, -.8, p) + .05 * Math.sin(t * 13);
    line(c, [[0, -470], [Math.cos(a) * 36, -470 + Math.sin(a) * 36]], 7, RED);
    for (let i = 0; i < 5; i++) { const b = lerp(-2.6, -.5, i / 4); line(c, [[Math.cos(b) * 38, -470 + Math.sin(b) * 38], [Math.cos(b) * 46, -470 + Math.sin(b) * 46]], 4); }
  });
}
// Studio lamp hanging from the catwalk; beam is a soft warm cone.
export function lamp(c, x, y, s, o = {}) {
  const { aim = 0, beam = 1, len = 900 } = o;
  at(c, x, y, aim, s, s, () => {
    if (beam > 0) { c.save(); c.globalAlpha = .16 * beam; shape(c, [[-50, 60], [50, 60], [260, len], [-260, len]], '#fff2c0', 0); c.restore(); }
    line(c, [[0, -160], [0, -40]], 10);
    box(c, -70, -50, 140, 110, 20, '#3a3a48', 8);
    oval(c, 0, 60, 56, 16, '#fff2c0', 6);
  });
}
// Thermometer: bulb at (x, y), tube upwards. T in °C (scale 0..40).
export function thermometer(c, x, y, s, T, o = {}) {
  const { t = 0 } = o;
  at(c, x, y, 0, s, s, () => {
    box(c, -80, -880, 160, 900, 70, CREAM, 10);
    box(c, -24, -820, 48, 760, 24, '#fff', 7);
    const k = clamp(T / 40), top = lerp(-90, -800, k);
    box(c, -14, top, 28, -60 - top, 14, '#e0403a', 0);
    oval(c, 0, -40, 50, 50, '#e0403a', 9);
    for (let i = 0; i <= 8; i++) { const yy = lerp(-90, -800, i / 8); line(c, [[30, yy], [i % 2 ? 50 : 62, yy]], 6); if (i % 2 === 0) text(c, String(i * 5), -48, yy, 30, { fill: INK, lw: 0, align: 'right' }); }
  });
}
// A VU meter: needle from level 0..1; red zone above .75.
export function vuMeter(c, x, y, s, level, o = {}) {
  const { label = '' } = o;
  at(c, x, y, 0, s, s, () => {
    box(c, -170, -130, 340, 220, 24, '#3a3a48', 9);
    box(c, -140, -104, 280, 150, 14, '#fff2c8', 6);
    c.beginPath(); c.arc(0, 40, 110, Math.PI * 1.15, Math.PI * 1.62); stroke(c, '#5a9a5a', 12);
    c.beginPath(); c.arc(0, 40, 110, Math.PI * 1.62, Math.PI * 1.85); stroke(c, '#e0403a', 12);
    const a = lerp(Math.PI * 1.17, Math.PI * 1.83, clamp(level));
    line(c, [[0, 40], [Math.cos(a) * 120, 40 + Math.sin(a) * 120]], 7);
    oval(c, 0, 40, 14, 14, INK);
    if (label) text(c, label, 0, 70, 26, { fill: CREAM, lw: 0 });
  });
}
// Boom microphone: pole from (x, y) going left to the mic at its end.
export function boomMic(c, x, y, s, rot = 0) {
  at(c, x, y, rot, s, s, () => {
    line(c, [[0, 0], [-520, 0]], 26); line(c, [[0, 0], [-520, 0]], 12, '#9a9aa8');
    line(c, [[-520, 0], [-520, 60]], 14);
    box(c, -580, 40, 120, 70, 30, '#3a3a48', 8);
    for (let i = 0; i < 4; i++) line(c, [[-560 + i * 26, 52], [-560 + i * 26, 100]], 4, '#6a6a7a');
  });
}
// Clapperboard with no studio name. open 0..1 lifts the clapper stick.
export function clapper(c, x, y, s, open, take = 'TOMA 2', rot = 0) {
  at(c, x, y, rot, s, s, () => {
    box(c, -200, -60, 400, 260, 14, '#2a2a36', 9);
    for (let i = 0; i < 2; i++) line(c, [[-180, 20 + i * 80], [180, 20 + i * 80]], 4, 'rgba(255,255,255,.5)');
    text(c, take, 0, 70, 64, { fill: '#fff', lw: 0 });
    at(c, -200, -60, -.55 * open, 1, 1, () => {
      box(c, 0, -60, 400, 60, 8, '#fff', 8);
      c.save(); c.beginPath(); c.rect(0, -60, 400, 60); c.clip(); for (let i = 0; i < 6; i++) shape(c, [[i * 80, -60], [i * 80 + 40, -60], [i * 80 + 10, 0], [i * 80 - 30, 0]], '#2a2a36', 0); c.restore();
    });
  });
}
// A plain envelope; open 0..1 pulls a card out showing mark ('x' or '').
export function envelope(c, x, y, s, o = {}) {
  const { open = 0, mark = '', rot = 0 } = o;
  at(c, x, y, rot, s, s, () => {
    if (open > 0) { at(c, 0, -120 * open, 0, 1, 1, () => { box(c, -100, -80, 200, 150, 8, '#fffaf0', 7); if (mark === 'x' && open > .6) { line(c, [[-40, -40], [40, 30]], 18, RED); line(c, [[40, -40], [-40, 30]], 18, RED); } }); }
    box(c, -130, -70, 260, 170, 10, '#f4e4c0', 9);
    line(c, [[-130, -70], [0, 30], [130, -70]], 7);
    oval(c, 0, 30, 20, 20, '#b83a3a', 6);
  });
}
// A plain award certificate (no logo, no statuette): parchment, ribbon rosette, our own Spanish wording.
export function certificate(c, x, y, s, o = {}) {
  const { rot = 0, lines = [], t = 0 } = o;
  at(c, x, y, rot, s, s, () => {
    shadow(c, 0, 420, 420, .3);
    box(c, -420, -330, 840, 660, 10, '#fbf1d8', 10);
    box(c, -390, -300, 780, 600, 6, 'rgba(0,0,0,0)', 0); c.lineWidth = 8; c.strokeStyle = '#c99a3a'; c.stroke();
    box(c, -372, -282, 744, 564, 4, 'rgba(0,0,0,0)', 0); c.lineWidth = 3; c.stroke();
    lines.forEach(([s2, size, col], i) => text(c, s2, 0, -200 + lines.slice(0, i).reduce((a, l) => a + l[1] * 1.3, 0), size, { fill: col || INK, lw: 0 }));
    // rosette
    at(c, 280, 220, .1 * Math.sin(t * 2), 1, 1, () => {
      for (const sd of [-1, 1]) shape(c, [[sd * 10, 0], [sd * 60, 150], [sd * 30, 130], [sd * 10, 160]], '#2f6a6a', 6);
      for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; oval(c, Math.cos(a) * 52, Math.sin(a) * 52, 26, 26, GOLD, 6); }
      oval(c, 0, 0, 56, 56, '#e8a83a', 7); sparkle(c, 0, 0, 30, '#fff3b0');
    });
  });
}
export function lightbulb(c, x, y, s, k = 1) {
  if (k <= 0) return;
  at(c, x, y, 0, s * k, s * k, () => {
    for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; line(c, [[Math.cos(a) * 110, Math.sin(a) * 110 - 20], [Math.cos(a) * 150, Math.sin(a) * 150 - 20]], 10, GOLD); }
    oval(c, 0, -20, 80, 80, '#fff3a0', 9);
    box(c, -36, 50, 72, 50, 8, '#9a9aa8', 7);
  });
}
export function flame(c, x, y, s, t) {
  at(c, x, y, 0, s, s * (1 + .08 * Math.sin(t * 17)), () => {
    round(c, [[0, -170], [60, -60], [80, 20], [0, 70], [-80, 20], [-60, -60]], '#ff8a3a', 9);
    round(c, [[0, -80], [34, -10], [0, 40], [-34, -10]], '#ffd84a', 0);
  });
}
export function sun(c, x, y, r, t) {
  for (let i = 0; i < 14; i++) { const a = i / 14 * TAU + t * .2; line(c, [[x + Math.cos(a) * r * 1.25, y + Math.sin(a) * r * 1.25], [x + Math.cos(a) * r * 1.6, y + Math.sin(a) * r * 1.6]], 22, '#fff0a0'); }
  oval(c, x, y, r, r, '#fff0a0', 10);
  oval(c, x, y, r * .78, r * .78, '#ffe070');
}
// Footprint in snow (a dent with ink), toes up.
export function footprint(c, x, y, s, k = 1, rot = 0) {
  if (k <= 0) return;
  at(c, x, y, rot, s, s, () => { c.save(); c.globalAlpha = clamp(k); round(c, [[-30, 50], [-36, -10], [-20, -60], [20, -60], [36, -10], [30, 50]], '#a8bcdc', 6); oval(c, 0, 76, 26, 20, '#a8bcdc', 6); c.restore(); });
}

// ---------- places ----------
// Inside the soundstage: navy walls, a catwalk with lamps, a dark plank floor from y = floor.
export function soundstage(c, t, o = {}) {
  const { floor = 1300, lamps = true, beams = 1 } = o;
  backdrop(c, '#1c2044', '#2c3266', 0, floor);
  c.fillStyle = 'rgba(255,255,255,.05)'; for (let x = 0; x < W; x += 180) c.fillRect(x, 0, 90, floor);
  // catwalk
  box(c, -20, 150, W + 40, 40, 0, '#3a3e5e', 8);
  for (let x = 20; x < W; x += 70) line(c, [[x, 150], [x, 110]], 6, '#3a3e5e');
  line(c, [[-20, 110], [W + 20, 110]], 8, '#4a4e70');
  if (lamps) for (const [lx, a] of [[180, .25], [540, 0], [900, -.25]]) lamp(c, lx, 250, .9, { aim: a, beam: beams, len: 1100 });
  stageFloor(c, floor);
}
export function stageFloor(c, floor = 1300) {
  backdrop(c, '#4a3428', '#2e1f1a', floor, H);
  for (let i = 0; i < 9; i++) line(c, [[0, floor + 30 + i * 70 + i * i * 4], [W, floor + 30 + i * 70 + i * i * 4]], 4, 'rgba(0,0,0,.25)');
  line(c, [[0, floor], [W, floor]], 9);
}
// The false-front snowy street (generic), facades standing on a snow strip; braces visible at the edges.
export function townSet(c, t, o = {}) {
  const { ground = 1190, snowDepth = 1, braces = true, snowRoofs = 1, x = 0 } = o;
  at(c, x, 0, 0, 1, 1, () => {
    const F = [[30, 230, 520, '#c8644a', 'CAFÉ'], [270, 260, 640, '#e0b05a', ''], [540, 250, 560, '#5a8a9a', 'TIENDA'], [800, 260, 680, '#a86a8a', '']];
    if (braces) for (const [fx, w, h] of F) { line(c, [[fx + w - 20, ground - h + 40], [fx + w + 50, ground]], 14, '#8a6a4a'); }
    for (const [fx, w, h, col, sign] of F) {
      const top = ground - h;
      shape(c, [[fx, ground], [fx, top + 40], [fx + w * .5, top - 10], [fx + w, top + 40], [fx + w, ground]], col, 9);
      if (snowRoofs > 0) round(c, [[fx - 14, top + 50], [fx + w * .5, top - 30], [fx + w + 14, top + 50], [fx + w * .5, top + 20]], SNOW, 7);
      for (let r = 0; r < 2; r++) for (let k = 0; k < 2; k++) { const wx = fx + 36 + k * (w - 112), wy = top + 110 + r * 150; box(c, wx, wy, 76, 96, 8, '#ffe08a', 7); line(c, [[wx + 38, wy], [wx + 38, wy + 96]], 5); if (snowRoofs > 0) box(c, wx - 8, wy + 90, 92, 18, 9, SNOW, 5); }
      box(c, fx + w / 2 - 40, ground - 150, 80, 150, 8, '#5a3a2a', 7);
      if (sign) { box(c, fx + 26, top + 60, w - 52, 44, 8, CREAM, 6); text(c, sign, fx + w / 2, top + 84, 34, { fill: INK, lw: 0 }); }
    }
    // lamp post
    box(c, 520, ground - 420, 16, 420, 6, '#2a2a36', 6); box(c, 500, ground - 470, 56, 60, 10, '#ffe08a', 7); if (snowRoofs > 0) oval(c, 528, ground - 474, 36, 12, SNOW, 5);
    // snow strip
    if (snowDepth > 0) { round(c, [[-60, ground + 10], [200, ground - 26 * snowDepth], [500, ground - 10 * snowDepth], [800, ground - 30 * snowDepth], [1140, ground], [1140, ground + 120], [-60, ground + 120]], SNOW, 9); oval(c, 300, ground + 40, 140, 16, SNOW2); oval(c, 820, ground + 60, 120, 14, SNOW2); }
  });
}
// The hot summer backlot: orange sky, sun, dry hills, dusty ground from y = floor.
export function backlot(c, t, o = {}) {
  const { floor = 1300, heat = 1 } = o;
  backdrop(c, '#ffb34a', '#ffdf8a', 0, floor);
  sun(c, 860, 300, 120, t);
  round(c, [[-100, 900], [200, 720], [500, 860], [820, 700], [1200, 860], [1200, floor], [-100, floor]], '#d89a52', 9);
  round(c, [[-100, 1000], [300, 900], [700, 980], [1200, 920], [1200, floor], [-100, floor]], '#c4843e', 0);
  // heat shimmer lines
  for (let i = 0; i < 6; i++) { const y = 560 + i * 70, ph = t * 3 + i; c.save(); c.globalAlpha = .25 * heat; c.beginPath(); for (let x = 0; x <= W; x += 40) c.lineTo(x, y + 10 * Math.sin(x * .02 + ph)); stroke(c, '#fff4c0', 6); c.restore(); }
  backdrop(c, '#9a6230', '#6a3e1e', floor, H); line(c, [[0, floor], [W, floor]], 9);
  for (let i = 0; i < 12; i++) oval(c, hash(i) * W, floor + 60 + hash(i + 4) * 500, 30 + 30 * hash(i + 2), 8, 'rgba(0,0,0,.15)');
}
// Effects workshop: teal wall with a pegboard and tool shapes; workbench top at y = bench.
export function workshop(c, t, o = {}) {
  const { floor = 1300, board = true } = o;
  backdrop(c, '#3f7a76', '#2f6060', 0, floor);
  c.fillStyle = 'rgba(255,255,255,.05)'; for (let y = 80; y < floor; y += 200) c.fillRect(0, y, W, 90);
  if (!board) { stageFloor(c, floor); return; }
  c.translate(0, 120);
  box(c, 80, 260, 920, 520, 14, '#c89a62', 9);
  for (let r = 0; r < 8; r++) for (let k = 0; k < 14; k++) oval(c, 120 + k * 64, 300 + r * 62, 6, 6, 'rgba(60,30,20,.45)');
  line(c, [[200, 330], [200, 520]], 18, '#5a5a6a'); box(c, 170, 300, 60, 50, 8, '#5a5a6a', 6); // hammer
  line(c, [[340, 330], [340, 560]], 14, '#9a9aa8'); oval(c, 340, 320, 30, 30, 'rgba(0,0,0,0)', 8); // wrench
  box(c, 440, 340, 140, 90, 10, '#d8413e', 7); text(c, 'RKO', 510, 386, 44, { fill: CREAM, lw: 0 }); // department sign (text only)
  for (let i = 0; i < 4; i++) box(c, 640 + i * 80, 600 - i * 30, 60, 120 + i * 30, 8, ['#e0b05a', '#9ad8e8', '#efe2c4', '#7ac0f0'][i], 7); // jars
  c.translate(0, -120);
  stageFloor(c, floor);
}
// Recording booth: quilted maroon panels, a window to the dark stage.
export function booth(c, t, o = {}) {
  const { floor = 1300, rec = 0 } = o;
  backdrop(c, '#7a3a4a', '#5a2a3a', 0, floor);
  for (let r = 0; r < 7; r++) for (let k = 0; k < 6; k++) box(c, 20 + k * 180, 40 + r * 180, 160, 160, 30, 'rgba(255,255,255,.06)', 0);
  box(c, 560, 240, 440, 300, 16, '#1c2044', 10);
  line(c, [[580, 300], [720, 260]], 8, 'rgba(255,255,255,.2)');
  box(c, 120, 200, 300, 110, 20, rec > 0 ? '#e0403a' : '#5a2a2a', 9);
  text(c, 'GRABANDO', 270, 256, 46, { fill: rec > 0 ? '#fff' : '#8a5a5a', lw: 0 });
  stageFloor(c, floor);
}
// Award night: dark red curtains and a spotlight on the floor.
export function curtains(c, t, o = {}) {
  const { floor = 1300, spot = 1 } = o;
  backdrop(c, '#5a1a2a', '#3a0f1c', 0, floor);
  for (let i = 0; i < 12; i++) { const x = i * 96; c.fillStyle = i % 2 ? 'rgba(0,0,0,.18)' : 'rgba(255,255,255,.05)'; c.fillRect(x, 0, 48, floor); }
  round(c, [[-40, -20], [W + 40, -20], [W + 40, 140], [W * .75, 180], [CX, 150], [W * .25, 180], [-40, 140]], '#8a2a3a', 9);
  if (spot > 0) { c.save(); c.globalAlpha = .2 * spot; shape(c, [[CX - 60, -20], [CX + 60, -20], [CX + 420, floor], [CX - 420, floor]], '#fff2c0', 0); c.restore(); }
  stageFloor(c, floor);
  oval(c, CX, floor + 40, 380, 60, 'rgba(255,240,200,.15)');
}
