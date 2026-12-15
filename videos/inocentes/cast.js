// "Día de los Inocentes": cast and props. House style (thick ink outlines, warm flat colours, cartoon faces), but two new worlds:
// a generic Gothic cathedral in jewel tones (lavender stone, stained glass, light shafts) and a pastel 1950s living room whose
// blank TV set shows an invented Swiss-style spaghetti orchard in black and white. The cathedral is not Burgos; the TV has no
// logo; the family, clerics and the director are our own cartoons, not portraits. Every function is a pure function of its
// arguments (and t). No Math.random, no state between frames.
import { W, H, CX, TAU, INK, at, blob, clamp, ell, hash, ink, lerp, shadow, spline, text } from '/src/stage/engine.js';

export const CREAM = '#fff5db', GOLD = '#ffc65e', RED = '#d8434f', SKIN = '#f1c09a', SKIN2 = '#d9a27a';
export const STONE = '#9a90b8', STONE_D = '#6c6390', NIGHT = '#2b2550', PAPER = '#fbf7ee';
const GLASS = ['#d8434f', '#3f6fd0', '#3fa86a', '#f2b440', '#8a4fc0', '#3fa8c8'];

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
export function backdrop(c, top, bottom) {
  const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, top); g.addColorStop(1, bottom); c.fillStyle = g; c.fillRect(0, 0, W, H);
}
// Paper confetti falling from t0: position is a closed-form function of (t - t0) and i.
export function confetti(c, t, t0, o = {}) {
  if (t < t0) return;
  const { n = 40, x0 = 0, x1 = W, y0 = -40, g = 520 } = o, dt = t - t0;
  for (let i = 0; i < n; i++) {
    const vx = (hash(i * 1.7) - .5) * 160, vy = 80 + 200 * hash(i + 4), px = lerp(x0, x1, hash(i * 3.3)) + vx * dt + 20 * Math.sin(dt * 5 + i), py = y0 + vy * dt + .5 * g * dt * dt * (.3 + .3 * hash(i));
    if (py > H) continue;
    at(c, px, py, dt * (3 + 4 * hash(i + 9)) + i, 1, Math.cos(dt * 8 + i), () => box(c, -11, -7, 22, 14, 3, GLASS[i % GLASS.length], 0));
  }
}

// ---------- the cathedral (generic Gothic interior) ----------
// A pointed lancet path, base at y, top point at y - h.
function lancet(c, x, y, w, h) {
  const r = w / 2; c.beginPath(); c.moveTo(x - r, y); c.lineTo(x - r, y - h + w * .9); c.quadraticCurveTo(x - r, y - h + w * .15, x, y - h); c.quadraticCurveTo(x + r, y - h + w * .15, x + r, y - h + w * .9); c.lineTo(x + r, y); c.closePath();
}
// Stained glass lancet: lead frame, coloured panes in a grid, a glow that breathes with t.
export function glassWindow(c, x, y, w, h, t, seed = 0) {
  lancet(c, x, y, w, h); ink(c, '#2a2240', 10);
  c.save(); lancet(c, x, y, w - 18, h - 14); c.clip();
  const n = 4, m = Math.ceil(h / (w / 2.2));
  for (let j = 0; j < m; j++) for (let i = 0; i < n; i++) {
    const col = GLASS[Math.floor(hash(seed + i * 7 + j * 13) * GLASS.length)];
    c.fillStyle = col; c.fillRect(x - w / 2 + i * w / n + 3, y - h + j * h / m + 3, w / n - 6, h / m - 6);
  }
  c.globalAlpha = .18 + .08 * Math.sin(t * 1.3 + seed); c.fillStyle = '#fff6c8'; c.fillRect(x - w / 2, y - h, w, h);
  c.restore();
}
export function roseWindow(c, x, y, r, t) {
  oval(c, x, y, r + 22, r + 22, STONE_D, 9);
  oval(c, x, y, r, r, '#2a2240', 0);
  for (let i = 0; i < 12; i++) {
    const a = i / 12 * TAU + .05 * Math.sin(t * .3);
    at(c, x, y, a, 1, 1, () => { round(c, [[0, -r * .3], [r * .2, -r * .62], [0, -r * .92], [-r * .2, -r * .62]], GLASS[i % GLASS.length], 5); });
  }
  oval(c, x, y, r * .28, r * .28, GOLD, 6);
  for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; oval(c, x + Math.cos(a) * r * .16, y + Math.sin(a) * r * .16, 8, 8, RED, 0); }
  c.save(); c.globalAlpha = .15 + .06 * Math.sin(t * 1.1); oval(c, x, y, r, r, '#fff6c8'); c.restore();
}
function column(c, x, top, bottom, w) {
  box(c, x - w / 2, top, w, bottom - top, 6, STONE, 9);
  c.save(); c.beginPath(); c.rect(x - w / 2, top, w, bottom - top); c.clip(); c.fillStyle = 'rgba(40,20,70,.18)'; c.fillRect(x + w * .12, top, w * .38, bottom - top); c.restore();
  for (let i = 1; i < 3; i++) line(c, [[x - w / 2 + i * w / 3, top + 40], [x - w / 2 + i * w / 3, bottom - 60]], 4, 'rgba(40,20,70,.25)');
  box(c, x - w / 2 - 20, top - 30, w + 40, 44, 10, STONE_D, 8);
  box(c, x - w / 2 - 24, bottom - 50, w + 48, 50, 10, STONE_D, 8);
}
// Full interior. o.floor: floor line. o.shafts: 0..1 light shafts. o.dim: 0..1 darken (for the sad line we do not use it).
export function cathedral(c, t, o = {}) {
  const { floor = 1240, shafts = 1 } = o;
  backdrop(c, '#3a3266', '#5a4f86');
  // back wall with masonry
  c.fillStyle = '#7d73a0'; c.fillRect(0, 120, W, floor - 120);
  c.strokeStyle = 'rgba(40,20,70,.18)'; c.lineWidth = 4; c.lineCap = 'butt'; c.lineJoin = 'miter';
  for (let r = 0; r < 16; r++) { const y = 140 + r * 70; c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); for (let k = 0; k < 9; k++) { const x = k * 140 + (r % 2) * 70; c.beginPath(); c.moveTo(x, y); c.lineTo(x, y + 70); c.stroke(); } }
  // apse arch around the windows
  lancet(c, CX, floor, 760, 1120); ink(c, '#6a6090', 10);
  roseWindow(c, CX, 330, 130, t);
  [[340, 0], [540, 3], [740, 6]].forEach(([x, sd]) => glassWindow(c, x, 1000, 130, 470, t, sd));
  // light shafts from the lancets down to the floor
  if (shafts > 0) {
    c.save();
    [[340, 0], [540, 1], [740, 2]].forEach(([x, i]) => {
      c.globalAlpha = Math.min(1, shafts) * (.12 + .04 * Math.sin(t * .9 + i * 2));
      c.fillStyle = ['#ffe6b0', '#ffd0d8', '#d0ecff'][i];
      c.beginPath(); c.moveTo(x - 60, 1000); c.lineTo(x + 60, 1000); c.lineTo(x + 200, floor + 160); c.lineTo(x - 20, floor + 160); c.closePath(); c.fill();
    });
    c.restore();
  }
  // floor: diamond tiles
  c.fillStyle = '#b8aacc'; c.fillRect(0, floor, W, H - floor);
  c.save(); c.beginPath(); c.rect(0, floor, W, H - floor); c.clip(); c.fillStyle = '#9d8fb8';
  for (let r = 0; r < 12; r++) for (let k = -1; k < 10; k++) { const x = k * 130 + (r % 2) * 65, y = floor + r * 60; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 65, y + 30); c.lineTo(x, y + 60); c.lineTo(x - 65, y + 30); c.closePath(); if ((r + k) % 2 === 0) c.fill(); }
  c.restore(); line(c, [[0, floor], [W, floor]], 9);
  // foreground columns and vault ribs
  column(c, 60, 60, floor + 10, 120); column(c, 1020, 60, floor + 10, 120);
  curve(c, [60, 40], [60, -120], [CX, -140], 40, STONE_D); curve(c, [1020, 40], [1020, -120], [CX, -140], 40, STONE_D);
}
// Wooden choir stalls (a long bench with a carved back). Seats along y; width w.
export function stalls(c, x, y, w, s = 1) {
  at(c, x, y, 0, s, s, () => {
    box(c, -w / 2, -330, w, 300, 10, '#7a4a2e', 9);
    for (let i = 0; i <= Math.floor(w / 120); i++) { const px = -w / 2 + 30 + i * 120; if (px > w / 2 - 20) break; shape(c, [[px - 22, -330], [px, -390], [px + 22, -330]], '#8a5a36', 7); line(c, [[px, -320], [px, -60]], 5, 'rgba(40,20,10,.35)'); }
    box(c, -w / 2 - 20, -60, w + 40, 70, 10, '#8a5a36', 9);
  });
}
// The bishop's chair: tall wooden back with a pointed top, red cushion, gold finials. Seat at (x, y).
export function throne(c, x, y, s = 1) {
  at(c, x, y, 0, s, s, () => {
    shape(c, [[-170, 0], [-170, -620], [0, -820], [170, -620], [170, 0]], '#8a5a36', 10);
    shape(c, [[-120, -40], [-120, -580], [0, -730], [120, -580], [120, -40]], RED, 8);
    for (let i = 0; i < 4; i++) line(c, [[-90 + i * 60, -520], [-90 + i * 60, -80]], 5, 'rgba(90,10,30,.35)');
    oval(c, 0, -828, 26, 26, GOLD, 7); oval(c, -170, -630, 20, 20, GOLD, 6); oval(c, 170, -630, 20, 20, GOLD, 6);
    box(c, -200, -40, 400, 70, 14, '#7a4a2e', 9);
  });
}
// Stone steps (altar) centred on x with the top at y.
export function steps(c, x, y, w = 760, n = 3) {
  for (let i = n - 1; i >= 0; i--) box(c, x - w / 2 - i * 60, y + i * 46, w + i * 120, 60, 8, i % 2 ? '#c8bcd8' : '#d8cee6', 8);
}

// ---------- mitre and crozier ----------
export function mitre(c, x, y, s = 1, rot = 0) {
  at(c, x, y, rot, s, s, () => {
    for (const sd of [-1, 1]) shape(c, [[sd * 60, -6], [sd * 80, 66], [sd * 62, 72], [sd * 46, -4]], GOLD, 6); // lappets, beside the ears
    shape(c, [[-74, 0], [-80, -110], [-14, -196], [0, -150], [14, -196], [80, -110], [74, 0]], '#fbf6ea', 9);
    line(c, [[0, -150], [0, -4]], 26, INK); line(c, [[0, -150], [0, -4]], 15, GOLD);
    box(c, -76, -36, 152, 36, 6, GOLD, 7);
    oval(c, 0, -90, 15, 15, RED, 5);
    for (const sd of [-1, 1]) oval(c, sd * 44, -18, 7, 7, RED, 0);
  });
}
export function crozier(c, x, y, s = 1, rot = 0) {
  at(c, x, y, rot, s, s, () => {
    line(c, [[0, 0], [0, -620]], 26); line(c, [[0, 0], [0, -620]], 14, GOLD);
    c.beginPath(); c.moveTo(0, -620); c.bezierCurveTo(0, -760, 130, -760, 120, -660); c.quadraticCurveTo(110, -610, 70, -630); stroke(c, INK, 28); stroke(c, GOLD, 16);
    oval(c, 0, -600, 18, 22, GOLD, 6);
  });
}

// ---------- characters ----------
// A child, front view, feet at (x, y), ~560 px tall at s = 1.
// robe: 'choir' (red cassock + white surplice), 'bishop' (white and gold cope), 'modern' (green winter coat and beanie).
// arms: 'down' | 'up' | 'staff' | 'sing' (book) | 'wave' | 'reach' (right arm forward). hat: 'none' | 'mitre'.
const ROBES = {
  choir: { base: '#c8434c', over: '#fbf6ee', sleeve: '#fbf6ee', hair: '#6a3a22' },
  bishop: { base: '#fbf6ea', over: null, sleeve: '#fbf6ea', trim: GOLD, hair: '#6a3a22' },
  modern: { base: '#3f8a5a', over: null, sleeve: '#3f8a5a', hair: '#3a2418', beanie: '#e0574f' },
};
export function kid(c, o = {}) {
  const { x = 0, y = 0, s = 1, t = 0, flip = false, robe = 'choir', hat = 'none', mitreS = 1, arms = 'down', sing = 0, mood = 'happy', look = 0, walk = 0, phase = 0, tip = 0, skin = SKIN } = o;
  const R = ROBES[robe];
  at(c, x, y, 0, flip ? -s : s, s, () => {
    shadow(c, 0, 4, 110, .24);
    const st = walk ? Math.sin(t * 8 + phase) : 0, bob = walk ? Math.abs(Math.sin(t * 8 + phase)) * 10 : 0, lift = tip * 14;
    for (const sd of [-1, 1]) box(c, sd * 36 - 34 + st * sd * 16, -30 - lift - (st * sd > 0 ? st * 10 : 0), 68, 30, 14, '#2a1a16', 6);
    at(c, 0, -bob - lift, 0, 1, 1, () => {
      const sh = sd => [sd * 66, -300];
      const P = {
        down: sd => [[sd * 100, -220], [sd * 104, -150]],
        up: sd => [[sd * 130, -400], [sd * 150, -520]],
        staff: sd => sd > 0 ? [[130, -250], [150, -300]] : [[-100, -220], [-104, -150]],
        sing: sd => [[sd * 90, -220], [sd * 40, -230]],
        wave: sd => sd > 0 ? [[150, -380], [170 + 14 * Math.sin(t * 9), -500]] : [[-100, -220], [-104, -150]],
        reach: sd => sd > 0 ? [[150, -320], [250, -350]] : [[-100, -220], [-104, -150]],
      }[arms];
      const arm = sd => { const [e, h] = P(sd); limb(c, [sh(sd), e, h], 34, R.sleeve); oval(c, h[0], h[1], 19, 19, skin, 5); return h; };
      arm(-1);
      round(c, [[-66, -320], [0, -336], [66, -320], [96, -180], [124, -24], [0, -16], [-124, -24], [-96, -180]], R.base, 9);
      if (R.over) {
        round(c, [[-74, -318], [0, -334], [74, -318], [104, -180], [112, -120], [0, -132], [-112, -120], [-104, -180]], R.over, 8);
        for (let i = 0; i < 7; i++) { c.beginPath(); c.arc(-96 + i * 32, -124 + Math.abs(i - 3) * 2, 15, 0, Math.PI); ink(c, R.over, 5); }
        oval(c, 0, -322, 46, 16, '#fbf6ee', 6);
      }
      if (R.trim) { for (const sd of [-1, 1]) line(c, [[sd * 30, -320], [sd * 56, -24]], 22, R.trim); oval(c, 0, -300, 22, 22, R.trim, 6); oval(c, 0, -300, 9, 9, RED, 0); }
      if (robe === 'modern') { line(c, [[0, -320], [0, -30]], 5, 'rgba(0,0,0,.35)'); box(c, -64, -340, 128, 34, 14, '#f4ead2', 6); }
      // head
      at(c, 0, -400, .05 * Math.sin(t * 2 + phase), 1, 1, () => {
        oval(c, 0, 0, 64, 68, skin, 8);
        if (robe === 'modern') { round(c, [[-70, -6], [-62, -66], [0, -92], [62, -66], [70, -6], [40, -30], [-40, -30]], R.beanie, 8); oval(c, 0, -94, 18, 18, '#f4ead2', 6); box(c, -70, -30, 140, 30, 12, '#f4ead2', 6); }
        else round(c, [[-68, 10], [-66, -50], [-30, -80], [30, -80], [66, -50], [68, 10], [50, -20], [20, -34], [-20, -34], [-50, -20]], R.hair, 8); // bowl cut
        const fx = look * 10;
        for (const ex of [-22, 22]) {
          if (mood === 'laugh' || (mood === 'wink' && ex > 0)) curve(c, [fx + ex - 10, 2], [fx + ex, -10], [fx + ex + 10, 2], 6);
          else { oval(c, fx + ex, 2, 10, mood === 'wow' ? 15 : 12, '#fffaf0', 4); oval(c, fx + ex + look * 3, 4, 5, 7, INK); }
        }
        oval(c, fx - 38, 26, 11, 7, 'rgba(240,110,110,.5)'); oval(c, fx + 40, 26, 11, 7, 'rgba(240,110,110,.5)');
        if (sing > 0) oval(c, fx, 38, 11, 6 + 12 * sing, '#8c2b4a', 5);
        else if (mood === 'wow') oval(c, fx, 40, 10, 14, '#8c2b4a', 5);
        else if (mood === 'sly') curve(c, [fx - 16, 34], [fx + 6, 42], [fx + 20, 28], 6);
        else { c.beginPath(); c.moveTo(fx - 20, 30); c.quadraticCurveTo(fx, mood === 'laugh' ? 62 : 52, fx + 20, 30); c.closePath(); ink(c, '#a84a5a', 5); }
        if (hat === 'mitre') mitre(c, 0, -40, mitreS);
      });
      const h = arm(1);
      if (arms === 'sing') { at(c, 0, -236, 0, 1, 1, () => { box(c, -60, -36, 120, 72, 6, '#7a2a3a', 7); line(c, [[0, -34], [0, 34]], 5, GOLD); }); }
      if (arms === 'staff') crozier(c, h[0] + 4, -16, .78);
    });
  });
}

// An adult, front view, feet at (x, y), ~800 px tall. kind: 'cleric' | 'cleric2' | 'woman' | 'suit'.
// arms: 'down' | 'clasp' | 'reach' (right arm up) | 'surprise' | 'basket' | 'fork'. bow: 0..1 nods the head and shoulders down.
const LOOK = {
  cleric: { robe: '#2f2840', over: '#fbf6ee', skin: SKIN, hair: '#c8c0c8', bald: true },
  cleric2: { robe: '#2f2840', over: '#fbf6ee', skin: SKIN2, hair: '#4a3020', beard: true },
  woman: { robe: '#5a7ac8', apron: '#fbf6ee', scarf: '#e0574f', skin: SKIN, hair: '#7a4a2a' },
  suit: { robe: '#4a4f6a', skin: SKIN, hair: '#3a2a22', moustache: true, legs: true },
};
export function adult(c, o = {}) {
  const { x = 0, y = 0, s = 1, t = 0, flip = false, kind = 'cleric', arms = 'down', bow = 0, mood = 'happy', look = 0, phase = 0, pluck = 0 } = o;
  const L = LOOK[kind];
  at(c, x, y, 0, flip ? -s : s, s, () => {
    shadow(c, 0, 4, 150, .24);
    if (L.legs) for (const sd of [-1, 1]) { limb(c, [[sd * 40, -300], [sd * 42, -150], [sd * 44, -30]], 46, '#3a3e56'); box(c, sd * 44 - 40, -36, 84, 36, 14, '#2a1a16', 6); }
    else for (const sd of [-1, 1]) box(c, sd * 44 - 40, -36, 84, 36, 14, '#2a1a16', 6);
    const dy = bow * 50;
    at(c, 0, dy, 0, 1, 1, () => {
      const sh = sd => [sd * 86, -540];
      const P = {
        down: sd => [[sd * 124, -420], [sd * 126, -310]],
        clasp: sd => [[sd * 110, -420], [sd * 24, -400]],
        reach: sd => sd > 0 ? [[150, -700], [130 + 20 * Math.sin(pluck * TAU), -860 + 50 * Math.abs(Math.sin(pluck * Math.PI))]] : [[-124, -420], [-110, -330]],
        surprise: sd => [[sd * 160, -560], [sd * 120, -690]],
        basket: sd => sd < 0 ? [[-130, -420], [-110, -330]] : [[124, -420], [126, -310]],
        fork: sd => sd > 0 ? [[170, -400], [130, -470]] : [[-124, -420], [-126, -310]],
      }[arms];
      const col = kind.startsWith('cleric') ? L.over : L.robe;
      const arm = sd => { const [e, h] = P(sd); limb(c, [sh(sd), e, h], 42, col); oval(c, h[0], h[1], 24, 24, L.skin, 6); return h; };
      arm(-1);
      if (L.legs) { // suit jacket
        round(c, [[-90, -560], [0, -576], [90, -560], [110, -400], [116, -270], [0, -262], [-116, -270], [-110, -400]], L.robe, 10);
        shape(c, [[-34, -572], [34, -572], [0, -470]], '#fbf6ee', 6); shape(c, [[-10, -560], [10, -560], [8, -480], [0, -462], [-8, -480]], RED, 4);
        line(c, [[-34, -572], [0, -440]], 6); line(c, [[34, -572], [0, -440]], 6);
      } else {
        round(c, [[-90, -560], [0, -580], [90, -560], [124, -300], [154, -24], [0, -16], [-154, -24], [-124, -300]], L.robe, 10);
        if (L.over) { round(c, [[-96, -556], [0, -576], [96, -556], [130, -330], [138, -250], [0, -262], [-138, -250], [-130, -330]], L.over, 9); oval(c, 0, -560, 50, 16, L.over, 6); }
        if (L.apron) { round(c, [[-80, -420], [80, -420], [110, -80], [0, -70], [-110, -80]], L.apron, 8); line(c, [[-100, -430], [100, -430]], 14, L.scarf); }
      }
      if (arms === 'basket') { const h = P(-1)[1]; at(c, h[0] - 10, h[1] + 40, 0, 1, 1, () => { box(c, -90, -20, 180, 110, 26, '#c8904a', 8); for (let i = 0; i < 4; i++) line(c, [[-80, 10 + i * 22], [80, 10 + i * 22]], 4, 'rgba(90,40,10,.4)'); for (let i = 0; i < 6; i++) curve(c, [-70 + i * 26, -10], [-60 + i * 26, -50], [-40 + i * 24, -14], 7, '#f4dc8a'); c.beginPath(); c.arc(0, -20, 90, Math.PI, TAU); stroke(c, INK, 14); stroke(c, '#c8904a', 7); }); }
      // head
      at(c, 0, -660 + bow * 30, .04 * Math.sin(t * 1.6 + phase), 1, 1 - bow * .06, () => {
        if (L.scarf) round(c, [[-86, 40], [-84, -40], [-50, -96], [50, -96], [84, -40], [86, 40], [60, 70], [-60, 70]], L.scarf, 8);
        oval(c, 0, 0, 72, 80, L.skin, 9);
        if (L.bald) { oval(c, -70, 0, 16, 30, L.hair, 6); oval(c, 70, 0, 16, 30, L.hair, 6); }
        else if (L.scarf) round(c, [[-60, -30], [-40, -70], [40, -70], [60, -30], [20, -46], [-20, -46]], L.hair, 6);
        else round(c, [[-72, -10], [-64, -66], [0, -90], [64, -66], [72, -10], [40, -50], [-40, -50]], L.hair, 8);
        if (L.beard) round(c, [[-66, 0], [-62, 70], [-30, 110], [0, 118], [30, 110], [62, 70], [66, 0], [30, 44], [-30, 44]], L.hair, 7);
        const fx = look * 12, shut = mood === 'laugh' || bow > .5;
        for (const ex of [-26, 26]) {
          if (shut) curve(c, [fx + ex - 12, -2], [fx + ex, bow > .5 ? 6 : -14], [fx + ex + 12, -2], 6);
          else { oval(c, fx + ex, -6, 12, mood === 'wow' ? 18 : 15, CREAM, 4); oval(c, fx + ex + look * 3, -4, 6, 9, INK); }
        }
        const brow = mood === 'wow' ? -12 : 0;
        line(c, [[fx - 42, -36], [fx - 14, -38 + brow]], 6); line(c, [[fx + 14, -38 + brow], [fx + 42, -36]], 6);
        curve(c, [fx - 2, 2], [fx + 10, 22], [fx - 8, 26], 5);
        if (L.moustache) round(c, [[fx - 34, 40], [fx, 30], [fx + 34, 40], [fx, 48]], L.hair, 5);
        const my = L.beard ? 58 : 52;
        if (mood === 'wow') oval(c, fx, my + 8, 11, 16, '#8c2b4a', 5);
        else if (mood === 'happy' || mood === 'laugh') { c.beginPath(); c.moveTo(fx - 22, my); c.quadraticCurveTo(fx, my + (mood === 'laugh' ? 32 : 20), fx + 22, my); c.closePath(); ink(c, '#a84a5a', 5); }
        else line(c, [[fx - 14, my + 4], [fx + 14, my + 4]], 5);
        if (!L.beard) { oval(c, fx - 48, 24, 12, 7, 'rgba(240,110,110,.45)'); oval(c, fx + 48, 24, 12, 7, 'rgba(240,110,110,.45)'); }
      });
      const h = arm(1);
      if (arms === 'fork') at(c, h[0], h[1], -.5, 1, 1, () => { line(c, [[0, 0], [0, -120]], 14); line(c, [[0, 0], [0, -120]], 6, '#c8c8d0'); for (let i = 0; i < 6; i++) curve(c, [-14, -120 + i * 4], [-40 + 8 * Math.sin(t * 3 + i), -60 + i * 10], [-10 + i * 4, -10 + i * 6], 7, '#f4dc8a'); });
    });
  });
}
// An adult seen from behind, feet at (x, y), ~800 px tall. back(c): drawn on the back (local origin at the middle of the back).
export function backPerson(c, o = {}) {
  const { x = 0, y = 0, s = 1, t = 0, coat = '#8a5a8a', hair = '#4a2a1a', hat = 'none', scarf = '#ffc65e', walk = 0, back, flinch = 0 } = o;
  at(c, x, y, 0, s, s, () => {
    shadow(c, 0, 4, 150, .24);
    const st = walk ? Math.sin(t * 6) : 0, bob = walk ? Math.abs(Math.sin(t * 6)) * 10 : 0;
    for (const sd of [-1, 1]) { limb(c, [[sd * 40, -300], [sd * 42 + st * sd * 10, -150], [sd * 44 + st * sd * 20, -30]], 46, '#3a3e56'); box(c, sd * 44 + st * sd * 20 - 40, -36, 84, 36, 14, '#2a1a16', 6); }
    at(c, 0, -bob - flinch * 20, 0, 1, 1, () => {
      for (const sd of [-1, 1]) { limb(c, [[sd * 86, -540], [sd * 128, -420], [sd * 124, -300]], 44, coat); oval(c, sd * 124, -296, 24, 24, SKIN, 6); }
      round(c, [[-92, -560], [0, -578], [92, -560], [116, -380], [126, -200], [0, -190], [-126, -200], [-116, -380]], coat, 10);
      line(c, [[0, -560], [0, -200]], 5, 'rgba(0,0,0,.25)');
      if (back) at(c, 0, -400, 0, 1, 1, () => back(c));
      box(c, -80, -600, 160, 50, 22, scarf, 7);
      at(c, 0, -660, .03 * Math.sin(t * 1.4), 1, 1, () => {
        oval(c, -72, 4, 14, 22, SKIN, 6); oval(c, 72, 4, 14, 22, SKIN, 6);
        oval(c, 0, -6, 72, 80, hair, 9);
        if (hat === 'beret') { oval(c, -6, -74, 92, 32, '#2f3a5a', 8); line(c, [[-6, -104], [-2, -124]], 7); }
        if (hat === 'cap') { round(c, [[-74, -30], [-60, -86], [0, -100], [60, -86], [74, -30]], '#c8434c', 8); oval(c, 0, -102, 16, 16, '#f4ead2', 5); }
      });
    });
  });
}

// ---------- paper pranks ----------
// The paper doll (monigote): a cut-out figure with a dashed cut line and a drawn smile. Local origin at its centre.
export function monigote(c, x, y, s = 1, rot = 0, o = {}) {
  const { tape = true, col = PAPER } = o;
  at(c, x, y, rot, s, s, () => {
    const pts = [[0, -150], [40, -120], [36, -80], [110, -70], [110, -40], [40, -30], [60, 140], [22, 140], [0, 50], [-22, 140], [-60, 140], [-40, -30], [-110, -40], [-110, -70], [-36, -80], [-40, -120]];
    c.save(); c.translate(8, 10); shape(c, pts, 'rgba(40,20,60,.25)', 0); c.restore();
    round(c, pts, col, 8);
    oval(c, 0, -116, 30, 30, col, 0);
    for (const ex of [-12, 12]) oval(c, ex, -120, 5, 7, INK);
    curve(c, [-14, -100], [0, -88], [14, -100], 5);
    for (let i = 0; i < 3; i++) oval(c, 0, -40 + i * 34, 7, 7, RED, 0);
    if (tape) at(c, 0, -150, .15, 1, 1, () => box(c, -36, -14, 72, 28, 4, 'rgba(255,240,180,.85)', 4));
  });
}
export function paperFish(c, x, y, s = 1, rot = 0, col = '#9ad0f0') {
  at(c, x, y, rot, s, s, () => {
    c.save(); c.translate(8, 10); oval(c, 0, 0, 120, 66, 'rgba(40,20,60,.25)'); c.restore();
    shape(c, [[100, 0], [190, -70], [170, 0], [190, 70]], col, 8);
    oval(c, 0, 0, 120, 66, col, 8);
    for (let i = 0; i < 3; i++) for (let j = -1; j <= 1; j++) { c.beginPath(); c.arc(-10 + i * 36, j * 26, 16, -Math.PI / 2, Math.PI / 2); stroke(c, 'rgba(40,40,90,.35)', 4); }
    oval(c, -70, -14, 13, 13, '#fff', 5); oval(c, -72, -14, 6, 6, INK);
    curve(c, [-110, 14], [-96, 26], [-84, 16], 5);
    at(c, 20, -66, -.1, 1, 1, () => box(c, -36, -14, 72, 28, 4, 'rgba(255,240,180,.85)', 4));
  });
}

// ---------- calendar, candle, decree, dictionary ----------
export function calendar(c, x, y, s = 1, o = {}) {
  const { day = '28', month = 'DICIEMBRE', sub = '', head = RED, rot = 0, flip = 0 } = o;
  at(c, x, y, rot, s, s * Math.max(.02, Math.cos(flip * Math.PI / 2)), () => {
    shadow(c, 10, 330, 300, .3);
    box(c, -260, -300, 520, 620, 26, '#fbf7ee', 10);
    c.save(); c.beginPath(); c.roundRect(-260, -300, 520, 150, [26, 26, 0, 0]); c.fillStyle = head; c.fill(); c.restore();
    line(c, [[-260, -150], [260, -150]], 9);
    text(c, month, 0, -222, 70, { fill: CREAM, lw: 0 });
    for (const dx of [-150, 150]) { box(c, dx - 16, -340, 32, 80, 14, '#c8c8d0', 7); }
    text(c, day, 0, 40, 300, { fill: INK, lw: 0 });
    if (sub) text(c, sub, 0, 240, 46, { fill: '#6a5a7a', lw: 0 });
  });
}
export function candle(c, x, y, s = 1, t = 0) {
  at(c, x, y, 0, s, s, () => {
    const g = c.createRadialGradient(0, -260, 10, 0, -260, 260); g.addColorStop(0, 'rgba(255,220,140,.45)'); g.addColorStop(1, 'rgba(255,220,140,0)'); c.fillStyle = g; c.fillRect(-260, -520, 520, 520);
    oval(c, 0, 0, 110, 26, '#c8a070', 8);
    box(c, -46, -220, 92, 220, 10, '#fbf2dc', 8);
    curve(c, [-30, -220], [-34, -190], [-26, -170], 10, '#fbf2dc');
    line(c, [[0, -220], [0, -244]], 6);
    const f = 1 + .08 * Math.sin(t * 9) + .05 * Math.sin(t * 13.7), sw = 4 * Math.sin(t * 5.3);
    at(c, sw * .5, -250, .04 * Math.sin(t * 6), 1, f, () => { round(c, [[0, -80], [22, -30], [18, 0], [0, 8], [-18, 0], [-22, -30]], '#ffb440', 5); round(c, [[0, -44], [10, -16], [0, 0], [-10, -16]], '#fff3b0', 0); });
  });
}
export function decree(c, x, y, s = 1, o = {}) {
  const { seal = 0, t = 0, year = '1431' } = o;
  at(c, x, y, -.03, s, s, () => {
    shadow(c, 10, 420, 360, .3);
    round(c, [[-340, -380], [340, -390], [350, 380], [-350, 390]], '#f2e2bc', 10);
    for (const yy of [-390, 390]) { box(c, -380, yy - 34, 760, 68, 34, '#e2cc9a', 9); }
    text(c, 'CONCILIO', 0, -270, 84, { fill: '#7a3a2a', lw: 0 });
    for (let i = 0; i < 7; i++) box(c, -260, -170 + i * 56, [520, 480, 500, 440, 520, 300, 360][i], 18, 9, 'rgba(90,60,30,.28)', 0);
    if (seal > 0) {
      const k = seal < 1 ? 1.6 - .6 * seal : 1;
      at(c, 160, 250, -.2, k, k, () => {
        c.globalAlpha = clamp(seal * 3);
        round(c, [[-110, -10], [-90, -80], [-20, -110], [60, -96], [110, -40], [104, 40], [60, 96], [-20, 110], [-90, 80]], '#b8303c', 8);
        oval(c, 0, 0, 74, 74, '#d8434f', 6);
        text(c, year, 0, 4, 54, { fill: '#fbe6c4', lw: 0 });
        c.globalAlpha = 1;
      });
    }
  });
}
export function quill(c, x, y, s = 1, rot = 0) {
  at(c, x, y, rot, s, s, () => {
    round(c, [[0, 0], [30, -120], [40, -300], [10, -400], [-24, -300], [-26, -120]], '#fbf6ee', 7);
    line(c, [[0, 10], [6, -380]], 5, '#c8b8a0');
  });
}
export function dictCard(c, x, y, s = 1, o = {}) {
  const { hl = 0 } = o;
  at(c, x, y, -.03, s, s, () => {
    shadow(c, 10, 220, 400, .25);
    box(c, -430, -200, 860, 400, 22, '#fbf7ee', 10);
    text(c, 'inocente', -380, -120, 86, { fill: '#2f3a8a', lw: 0, align: 'left' });
    text(c, '1. Libre de culpa.', -380, -10, 52, { fill: '#6a5a7a', lw: 0, align: 'left' });
    if (hl > 0) { c.save(); c.globalAlpha = clamp(hl * 3); box(c, -392, 50, 800 * clamp(hl), 84, 14, '#fff08a', 0); c.restore(); }
    text(c, '2. Fácil de engañar.', -380, 92, 60, { fill: INK, lw: 0, align: 'left' });
  });
}

// ---------- 1950s: living room, TV set, phone ----------
export function livingRoom(c, t, o = {}) {
  const { floor = 1240, wall = '#f6c9b2', dots = '#9fd8c4' } = o;
  backdrop(c, wall, wall);
  for (let r = 0; r < 14; r++) for (let k = 0; k < 9; k++) { const px = k * 130 + (r % 2) * 65, py = r * 100 + 40; if (py > floor) continue; at(c, px, py, Math.PI / 4, 1, 1, () => box(c, -14, -14, 28, 28, 4, dots, 0)); }
  box(c, -20, floor - 90, W + 40, 30, 0, '#e8a888', 7);
  c.fillStyle = '#b87a4e'; c.fillRect(0, floor, W, H - floor);
  for (let i = 0; i < 9; i++) line(c, [[i * 130, floor], [i * 130 - 60, H]], 5, 'rgba(70,30,10,.25)');
  line(c, [[0, floor], [W, floor]], 9);
}
// Window to a winter evening (no snow state: flakes are a function of t).
export function window50(c, x, y, w, h, t) {
  box(c, x - w / 2, y - h / 2, w, h, 12, '#2f3a6a', 10);
  c.save(); c.beginPath(); c.rect(x - w / 2, y - h / 2, w, h); c.clip();
  for (let i = 0; i < 16; i++) { const px = x - w / 2 + hash(i * 3.1) * w, py = y - h / 2 + ((hash(i) * h + t * 50 * (.6 + hash(i + 2))) % h); oval(c, px, py, 5, 5, 'rgba(255,255,255,.8)'); }
  c.restore();
  line(c, [[x, y - h / 2], [x, y + h / 2]], 12, '#fbf6ee'); line(c, [[x - w / 2, y], [x + w / 2, y]], 12, '#fbf6ee');
  box(c, x - w / 2, y - h / 2, w, h, 12, 'rgba(0,0,0,0)', 12);
}
// A wooden 1950s TV set: cabinet on splayed legs, rounded screen, two knobs, rabbit-ear antenna, a blank plaque «TELE · 1957».
// screen(c, w, h): drawn clipped to the screen, origin at the screen centre. bw: 0..1 desaturates the screen picture.
export function tvSet(c, x, y, s = 1, t = 0, o = {}) {
  const { screen, bw = 1, on = 1, label = 'TELE · 1957' } = o;
  const SW = 460, SH = 350;
  at(c, x, y, 0, s, s, () => {
    for (const sd of [-1, 1]) line(c, [[sd * 200, 230], [sd * 250, 420]], 26, '#6a3a1e');
    for (const sd of [-1, 1]) { line(c, [[sd * 20, -310], [sd * 150, -520]], 9); oval(c, sd * 150, -520, 14, 14, '#c8c8d0', 5); }
    oval(c, 0, -306, 50, 26, '#5a3a20', 7);
    box(c, -330, -300, 660, 540, 40, '#9a5a2e', 11);
    box(c, -310, -280, 500, 500, 30, '#7a4422', 0);
    c.save(); c.beginPath(); c.roundRect(-290 - SW / 2 + 230, -260, SW, SH, 60); c.clip();
    c.translate(-60, -260 + SH / 2);
    if (on > 0 && screen) {
      c.fillStyle = '#222'; c.fillRect(-SW / 2, -SH / 2, SW, SH);
      screen(c, SW, SH);
      if (bw > 0) { c.save(); c.globalAlpha = bw; c.globalCompositeOperation = 'saturation'; c.fillStyle = '#808080'; c.fillRect(-SW / 2, -SH / 2, SW, SH); c.restore(); c.save(); c.globalCompositeOperation = 'multiply'; c.fillStyle = '#d8e4ee'; c.fillRect(-SW / 2, -SH / 2, SW, SH); c.restore(); }
      c.fillStyle = 'rgba(255,255,255,.06)'; for (let yy = -SH / 2; yy < SH / 2; yy += 8) c.fillRect(-SW / 2, yy + (t * 40) % 8, SW, 3);
    } else { c.fillStyle = '#3a4a4a'; c.fillRect(-SW / 2, -SH / 2, SW, SH); }
    const g = c.createRadialGradient(0, 0, SH * .3, 0, 0, SW * .7); g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(1, 'rgba(0,0,0,.45)'); c.fillStyle = g; c.fillRect(-SW / 2, -SH / 2, SW, SH);
    c.restore();
    box(c, -290, -260, SW, SH, 60, 'rgba(0,0,0,0)', 12);
    for (let i = 0; i < 2; i++) { oval(c, 250, -170 + i * 120, 34, 34, '#e8d4b0', 7); line(c, [[250, -170 + i * 120], [250 + 20 * Math.cos(i * 2 + 1), -170 + i * 120 - 20 * Math.sin(i * 2 + 1)]], 6); }
    for (let i = 0; i < 5; i++) line(c, [[218, 80 + i * 22], [282, 80 + i * 22]], 5, '#5a3418');
    box(c, -220, 130, 300, 70, 14, '#e8d4b0', 7);
    text(c, label, -70, 166, 40, { fill: '#5a3418', lw: 0 });
  });
}
// The spaghetti orchard on a Swiss-style hillside, drawn in a w x h box centred at the origin (content keeps to the middle).
export function harvest(c, w, h, t, o = {}) {
  const { pluck = 0, tree = 1, women = 1 } = o;
  const sky = c.createLinearGradient(0, -h / 2, 0, h / 2); sky.addColorStop(0, '#8fd0f2'); sky.addColorStop(1, '#d8f0ff'); c.fillStyle = sky; c.fillRect(-w / 2, -h / 2, w, h);
  // mountains with snowcaps
  const S = o.S ?? h / 1080;
  at(c, 0, 0, 0, S, S, () => {
    const mts = [[-900, 220, 520], [-420, 260, 620], [160, 240, 560], [700, 250, 600], [1200, 220, 520]];
    for (const [mx, base, ht] of mts) { shape(c, [[mx - 420, base], [mx, base - ht], [mx + 420, base]], '#8a9cc8', 9); shape(c, [[mx - 120, base - ht + 170], [mx, base - ht], [mx + 120, base - ht + 170], [mx + 50, base - ht + 140], [mx, base - ht + 180], [mx - 50, base - ht + 140]], '#fbfbff', 6); }
    for (let i = 0; i < 3; i++) { const cx = -500 + i * 520 + 40 * Math.sin(t * .2 + i); round(c, [[cx - 90, -380], [cx - 40, -420], [cx + 30, -420], [cx + 90, -380], [cx + 40, -360], [cx - 40, -360]], '#fff', 6); }
    round(c, [[-1800, 280], [-600, 160], [200, 240], [900, 140], [1800, 240], [1800, 1200], [-1800, 1200]], '#8cc864', 10);
    round(c, [[-1800, 470], [-500, 380], [400, 450], [1800, 360], [1800, 1200], [-1800, 1200]], '#6fb04e', 10);
    // a small chalet on the far slope
    at(c, 600, 200, 0, .8, .8, () => { box(c, -90, -90, 180, 110, 6, '#c8904a', 7); shape(c, [[-130, -80], [0, -170], [130, -80]], '#9a4a2e', 8); box(c, -24, -50, 48, 70, 6, '#7a4422', 6); });
    if (tree) spaghettiTree(c, -230, 470, 1.15, t);
    spaghettiTree(c, -720, 380, .7, t + 3);
    spaghettiTree(c, 820, 400, .75, t + 7);
    if (women) {
      adult(c, { x: 210, y: 560, s: .62, t, kind: 'woman', arms: 'reach', pluck, mood: 'happy', look: -.6 });
      adult(c, { x: 470, y: 600, s: .55, t, kind: 'woman', arms: 'basket', mood: 'happy', look: -.5, phase: 2 });
    }
  });
}
export function spaghettiTree(c, x, y, s = 1, t = 0) {
  at(c, x, y, 0, s, s, () => {
    shadow(c, 0, 0, 160, .2);
    limb(c, [[0, 0], [-10, -160], [10, -300]], 46, '#8a5a36');
    line(c, [[0, -220], [-110, -330]], 26); line(c, [[0, -220], [-110, -330]], 14, '#8a5a36');
    line(c, [[6, -250], [120, -340]], 26); line(c, [[6, -250], [120, -340]], 14, '#8a5a36');
    round(c, [[-260, -360], [-220, -480], [-100, -560], [40, -580], [180, -540], [270, -430], [250, -320], [120, -290], [-40, -300], [-180, -290]], '#4f9a4a', 10);
    for (let i = 0; i < 6; i++) oval(c, -180 + i * 70, -470 + 30 * Math.sin(i * 2.1), 30, 22, 'rgba(255,255,255,.12)');
    // hanging strands: pure function of t and the strand index
    for (let i = 0; i < 16; i++) {
      const ax = -220 + i * 30 + 6 * hash(i), ay = -320 + 18 * Math.sin(i * 1.7), len = 110 + 70 * hash(i + 3), sw = 14 * Math.sin(t * 1.6 + hash(i + 7) * TAU);
      c.beginPath(); c.moveTo(ax, ay); c.quadraticCurveTo(ax + sw * .5, ay + len * .55, ax + sw, ay + len); stroke(c, INK, 13); stroke(c, '#f4dc8a', 7);
    }
  });
}
export function phone(c, x, y, s = 1, t = 0, o = {}) {
  const { ring = 0, col = '#2a2a3a', rot = 0 } = o;
  const sh = ring ? .12 * Math.sin(t * 55) : 0, lift = ring ? 6 * Math.abs(Math.sin(t * 27)) : 0;
  at(c, x, y, rot + sh * .3, s, s, () => {
    shadow(c, 0, 10, 150, .25);
    round(c, [[-150, 0], [-120, -130], [-60, -160], [60, -160], [120, -130], [150, 0]], col, 9);
    oval(c, 0, -70, 66, 52, '#f4ead2', 7);
    for (let i = 0; i < 10; i++) { const a = i / 10 * TAU * .8 - Math.PI * .9; oval(c, Math.cos(a) * 44, -70 + Math.sin(a) * 34, 8, 7, col, 0); }
    oval(c, 0, -70, 16, 14, col, 0);
    at(c, 0, -170 - lift, sh, 1, 1, () => { round(c, [[-170, 10], [-160, -30], [-110, -40], [110, -40], [160, -30], [170, 10], [110, 0], [-110, 0]], col, 9); oval(c, -150, 6, 34, 22, col, 8); oval(c, 150, 6, 34, 22, col, 8); });
    if (ring) for (const sd of [-1, 1]) for (let k = 0; k < 2; k++) curve(c, [sd * (190 + k * 30), -230 - k * 20], [sd * (215 + k * 30), -190], [sd * (190 + k * 30), -150 + k * 20], 7, '#fff3b0');
  });
}
// Speech bubble with a tail pointing to (tx, ty). Lines of text; k scales it in.
export function bubble(c, x, y, lines, k, tx, ty, size = 50, fill = '#fbf7ee') {
  if (k <= 0) return;
  c.font = `${size}px Lilita`; const w = Math.max(...lines.map(s => c.measureText(s).width)) + 80, h = lines.length * size * 1.2 + 50;
  at(c, x, y, 0, k, k, () => {
    c.beginPath(); c.moveTo(-30, h / 2 - 10); c.lineTo((tx - x) / k, (ty - y) / k); c.lineTo(30, h / 2 - 10); c.closePath(); ink(c, fill, 8);
    box(c, -w / 2, -h / 2, w, h, 40, fill, 8);
    c.beginPath(); c.moveTo(-28, h / 2 - 14); c.lineTo(28, h / 2 - 14); c.lineTo(0, h / 2 - 4); c.closePath(); c.fillStyle = fill; c.fill();
    lines.forEach((s, i) => text(c, s, 0, -h / 2 + 25 + size * .6 + i * size * 1.2, size, { fill: INK, lw: 0 }));
  });
}

// ---------- outdoors: a generic Gothic facade, a Christmas street ----------
export function facade(c, x, y, s = 1, t = 0) {
  at(c, x, y, 0, s, s, () => {
    for (const sd of [-1, 1]) {
      box(c, sd * 250 - 110, -900, 220, 900, 6, '#e8c890', 9);
      shape(c, [[sd * 250 - 120, -890], [sd * 250, -1180], [sd * 250 + 120, -890]], '#d8b478', 9);
      for (let i = 0; i < 3; i++) { lancet(c, sd * 250, -560 + i * 190 - 300, 60, 140); ink(c, '#3a3266', 6); }
      oval(c, sd * 250, -1186, 14, 14, GOLD, 5);
    }
    box(c, -150, -760, 300, 760, 4, '#f0d6a0', 9);
    oval(c, 0, -560, 100, 100, '#3a3266', 8); roseWindow(c, 0, -560, 80, t);
    lancet(c, 0, 0, 180, 330); ink(c, '#6a3a22', 9);
    line(c, [[0, -10], [0, -300]], 6);
  });
}
export function street(c, t, o = {}) {
  const { floor = 1240, sky = ['#2f3a7a', '#7a5aa8'], walls = ['#e8a878', '#d88a68', '#f0c088', '#c87a68'], lights = 1 } = o;
  backdrop(c, sky[0], sky[1]);
  for (let i = 0; i < 30; i++) oval(c, hash(i * 2.3) * W, hash(i * 5.1) * 400, 3, 3, 'rgba(255,255,255,.7)');
  const bl = [[-40, 420], [230, 300], [500, 380], [780, 320]];
  bl.forEach(([bx, top], i) => {
    box(c, bx, top, 290, floor - top + 20, 0, walls[i % walls.length], 9);
    for (let r = 0; r < 4; r++) for (let k = 0; k < 2; k++) { const wx = bx + 50 + k * 120, wy = top + 60 + r * 190; if (wy > floor - 200) continue; box(c, wx, wy, 70, 110, 8, Math.sin(i * 3 + r + k) > -.3 ? '#ffd98a' : '#4a3a6a', 6); line(c, [[wx - 14, wy + 120], [wx + 84, wy + 120]], 8); }
  });
  if (lights) for (let row = 0; row < 2; row++) {
    const y0 = 260 + row * 160;
    c.beginPath(); c.moveTo(0, y0); c.quadraticCurveTo(CX, y0 + 120, W, y0); stroke(c, INK, 5);
    for (let i = 0; i < 12; i++) { const u = (i + .5) / 12, px = u * W, py = y0 + 240 * u * (1 - u) + 10; oval(c, px, py, 12, 12, ['#ffd84a', '#ff7a6a', '#7ad0ff'][(i + row) % 3], 4); c.save(); c.globalAlpha = .25 + .2 * Math.sin(t * 4 + i); oval(c, px, py, 26, 26, '#fff3b0'); c.restore(); }
  }
  c.fillStyle = '#8a7a8a'; c.fillRect(0, floor, W, H - floor);
  for (let i = 0; i < 9; i++) line(c, [[i * 130, floor], [i * 130 - 50, H]], 5, 'rgba(40,20,40,.2)');
  line(c, [[0, floor], [W, floor]], 9);
}
export function snow(c, t, o = {}) {
  const { n = 50, speed = 70, alpha = .8, y0 = 0, y1 = H } = o;
  c.save(); c.fillStyle = `rgba(255,255,255,${alpha})`;
  for (let i = 0; i < n; i++) { const r = 4 + 7 * hash(i * 3.1), sp = speed * (.6 + .8 * hash(i + 11)), span = y1 - y0 + 40, yy = y0 - 20 + ((hash(i + 3) * span + t * sp) % span), xx = hash(i * 7.7) * W + 26 * Math.sin(t * (.8 + hash(i)) + i); c.beginPath(); c.arc(xx, yy, r, 0, TAU); c.fill(); }
  c.restore();
}
