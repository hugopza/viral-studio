// "Papá Noel ya iba de rojo en 1896": cast and props. Same house style as the other videos (thick ink outlines, warm flat colours,
// cartoon faces), but a print-and-paper world: magazine covers, a newsstand, a printing press, an engraving, a book page, a web page.
// Santa is our own generic cartoon, redrawn per era (flat, chromolithograph, black-and-white engraving, sepia book). The covers are
// generic drawings with our own masthead («REVISTA»); no real cover, engraving or advert is traced. No brand: no logo, product,
// lettering or ad art anywhere. Every function is a pure function of its arguments (and t). No Math.random, no state.
import { W, H, CX, TAU, INK, at, blob, clamp, ell, hash, ink, lerp, shadow, spline, text } from '/src/stage/engine.js';

export const CREAM = '#fff5db', GOLD = '#ffc65e', RED = '#e0574f', GREEN = '#3f8a5a', TEAL = '#2f6a6a';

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
const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
export function mix(a, b, k) { const A = hex(a), B = hex(b); k = clamp(k); return '#' + A.map((v, i) => Math.round(lerp(v, B[i], k)).toString(16).padStart(2, '0')).join(''); }
// Parallel hatching inside the current clip: lines at angle ang every gap px over a box.
export function hatch(c, x0, y0, x1, y1, gap, ang, col, w = 3) {
  c.save(); c.strokeStyle = col; c.lineWidth = w; c.beginPath();
  const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, r = Math.hypot(x1 - x0, y1 - y0) / 2, dx = Math.cos(ang), dy = Math.sin(ang);
  for (let d = -r; d <= r; d += gap) { const px = cx - dy * d, py = cy + dx * d; c.moveTo(px - dx * r, py - dy * r); c.lineTo(px + dx * r, py + dy * r); }
  c.stroke(); c.restore();
}

// ---------- Santa ----------
// Palettes per era look. 'blank' is the unpainted Santa of the myth shot; 'engrave' is black and white with hatching.
export const PAL = {
  flat: { suit: '#d8413e', suit2: '#a82c30', fur: '#fbf6ee', belt: '#2a1f2a', buckle: GOLD, boot: '#2a1f2a', skin: '#f6c8a8', beard: '#fbf6ee', sack: '#a8784a', hatch: 0 },
  litho: { suit: '#cf3a30', suit2: '#9e2a26', fur: '#fff4e0', belt: '#231a20', buckle: '#e8b04a', boot: '#2a1f22', skin: '#f4c09c', beard: '#fffaf0', sack: '#9a6e44', hatch: 0 },
  orange: { suit: '#e2602e', suit2: '#b04420', fur: '#fff4e0', belt: '#231a20', buckle: '#e8b04a', boot: '#2a1f22', skin: '#f4c09c', beard: '#fffaf0', sack: '#9a6e44', hatch: 0 },
  blank: { suit: '#e9e6ee', suit2: '#c9c4d2', fur: '#fbfaf6', belt: '#c9c4d2', buckle: '#e9e6ee', boot: '#c9c4d2', skin: '#f6c8a8', beard: '#fbf6ee', sack: '#c9c4d2', hatch: 0 },
  engrave: { suit: '#e8e3d6', suit2: '#b8b2a4', fur: '#faf7ef', belt: '#2a2428', buckle: '#d8d2c4', boot: '#2a2428', skin: '#efe9dc', beard: '#faf7ef', sack: '#cfc8b8', hatch: 1 },
  sepia: { suit: '#c49a68', suit2: '#9a7448', fur: '#f3e6cc', belt: '#6a4a2a', buckle: '#e2cc9a', boot: '#6a4a2a', skin: '#ecd3b0', beard: '#f3e6cc', sack: '#b08a5a', hatch: 0 },
};
export function blendPal(a, b, k) { const o = {}; for (const key in a) o[key] = typeof a[key] === 'number' ? lerp(a[key], b[key], k) : mix(a[key], b[key], k); return o; }

// The head: face, beard, moustache, hat. hat: 'droop' (default), 'tall' (thin Santa), 'elf' (pointy, with pointed ears).
export function santaHead(c, x, y, s, o = {}) {
  const { t = 0, P = PAL.flat, look = 0, wink = 0, laugh = 0, hat = 'droop', elf = 0, mood = 'happy' } = o;
  at(c, x, y, .04 * Math.sin(t * 2), s, s, () => {
    if (elf > 0) for (const sd of [-1, 1]) shape(c, [[sd * 58, -20], [sd * (70 + 50 * elf), -60 - 30 * elf], [sd * 70, 20]], P.skin, 7);
    oval(c, 0, -10, 66, 64, P.skin, 8);
    round(c, [[-74, 0], [-66, 90], [-30, 150], [0, 166], [30, 150], [66, 90], [74, 0], [40, 40], [-40, 40]], P.beard, 8); // beard
    if (P.hatch > 0) { c.save(); c.globalAlpha = P.hatch * .5; c.beginPath(); blob(c, [[-74, 0], [-66, 90], [-30, 150], [0, 166], [30, 150], [66, 90], [74, 0], [40, 40], [-40, 40]]); c.clip(); for (let i = 0; i < 7; i++) curve(c, [-50 + i * 16, 50], [-56 + i * 18, 110], [-30 + i * 10, 150], 3, '#8a8478'); c.restore(); }
    const open = laugh > 0 ? .5 + .5 * Math.sin(t * 16) : 0;
    if (laugh > 0) { c.beginPath(); c.moveTo(-22, 46); c.quadraticCurveTo(0, 74 + 10 * open, 22, 46); c.closePath(); ink(c, '#8c2b4a', 5); }
    else if (mood === 'happy') { c.beginPath(); c.moveTo(-16, 48); c.quadraticCurveTo(0, 64, 16, 48); c.closePath(); ink(c, '#a84a5a', 4); }
    else curve(c, [-14, 54], [0, 48], [14, 54], 5);
    round(c, [[-50, 30], [-20, 16], [0, 24], [20, 16], [50, 30], [20, 42], [0, 34], [-20, 42]], P.beard, 5); // moustache
    oval(c, 0, 10, 16, 13, mix(P.skin, '#e0705a', .5), 5); // nose
    for (const ex of [-24, 24]) {
      if ((wink && ex > 0) || laugh > 0) curve(c, [ex - 12, -14], [ex, -24], [ex + 12, -14], 6);
      else { oval(c, ex + look * 6, -16, 8, 11, INK); oval(c, ex + look * 6 - 2, -20, 3, 3, '#fff'); }
    }
    line(c, [[-38, -40], [-12, -44]], 9, P.beard); line(c, [[12, -44], [38, -40]], 9, P.beard);
    oval(c, -44, 8, 12, 8, 'rgba(240,110,110,.45)'); oval(c, 44, 8, 12, 8, 'rgba(240,110,110,.45)');
    // hat
    if (hat === 'tall') { round(c, [[-70, -44], [-40, -150], [-6, -250], [20, -160], [70, -44]], P.suit, 8); oval(c, -6, -258, 20, 20, P.fur, 6); }
    else if (hat === 'elf') { shape(c, [[-66, -44], [70, -44], [140, -190], [40, -110]], P.suit, 8); oval(c, 144, -196, 18, 18, P.fur, 6); }
    else { round(c, [[-74, -40], [-50, -110], [20, -130], [100, -90], [120, -40], [70, -60], [0, -60]], P.suit, 8); oval(c, 126, -34, 22, 22, P.fur, 6); }
    if (P.hatch > 0) { c.save(); c.globalAlpha = P.hatch; c.beginPath(); if (hat === 'droop') blob(c, [[-74, -40], [-50, -110], [20, -130], [100, -90], [120, -40], [70, -60], [0, -60]]); else c.rect(-80, -260, 240, 220); c.clip(); hatch(c, -80, -260, 160, -40, 11, -.7, '#4a4248', 3); c.restore(); }
    box(c, -84, -62, 168, 38, 18, P.fur, 7);
  });
}

// Full figure, front view, feet at (x, y). wx/hy: width/height factors (thin, round). elf: 0..1 small elf look.
// sit: legs folded (for the armchair). walk: stride phase on. arms: 'down' | 'belly' (laugh) | 'wave' | 'sack' | 'out'.
export function santa(c, o = {}) {
  const { x = 0, y = 0, s = 1, t = 0, P = PAL.flat, wx = 1, hy = 1, elf = 0, sit = 0, walk = 0, arms = 'down', laugh = 0, wink = 0, look = 0, sack = 0, hat, flip = false, legs = true, mood = 'happy' } = o;
  at(c, x, y, 0, flip ? -s : s, s, () => {
    const legH = lerp(200, 110, sit) * hy, hip = -legH - 20, torso = 330 * hy, sh = hip - torso, W2 = wx;
    const mid = (sh + hip) / 2 + 30, belt = lerp(sh, hip, .62);
    const body = [[-100 * W2, sh + 14], [-40 * W2, sh - 8], [40 * W2, sh - 8], [100 * W2, sh + 14], [172 * W2, mid], [150 * W2, hip + 34], [0, hip + 52], [-150 * W2, hip + 34], [-172 * W2, mid]];
    if (!sit && legs) shadow(c, 0, 4, 150 * Math.max(.7, W2), .22);
    // sack behind the left shoulder
    if (sack > 0) at(c, -150 * W2, sh + 60, -.25, sack, sack, () => { round(c, [[-60, 120], [-110, 0], [-70, -130], [0, -170], [60, -110], [70, 40], [20, 130]], P.sack, 9); line(c, [[-40, -140], [30, -150]], 8); });
    if (legs) for (const sd of [-1, 1]) {
      const st = walk * Math.sin(t * 7 + (sd > 0 ? 0 : Math.PI)), lift = Math.max(0, st) * 26;
      const fx = sd * (55 + 30 * sit) * W2 + st * 18;
      limb(c, [[sd * 50 * W2, hip + 30], [lerp(sd * 52 * W2, fx, .5), lerp(hip, -60, .5) - lift * .5], [fx, -64 - lift]], 58, P.suit);
      at(c, fx, -lift, 0, 1, 1, () => { round(c, [[-44, -6], [-40, -74], [34, -74], [40, -40], [sd * 70, -24], [sd * 64, 0]], P.boot, 7); });
      box(c, fx - 46, -96 - lift, 92, 28, 12, P.fur, 6);
    }
    // arms behind the body for 'down' and 'sack'
    const shoulder = sd => [sd * 96 * W2, sh + 40];
    const hands = {
      down: sd => [[sd * 176 * W2, sh + 150], [sd * 150 * W2, sh + 260]],
      belly: sd => [[sd * 176 * W2, sh + 150], [sd * 70 * W2, belt - 50]],
      wave: sd => sd > 0 ? [[210 * W2, sh - 20], [230 * W2, sh - 170 + 20 * Math.sin(t * 9)]] : [[-176 * W2, sh + 150], [-150 * W2, sh + 260]],
      sack: sd => sd < 0 ? [[-150 * W2, sh - 20], [-120 * W2, sh - 60]] : [[176 * W2, sh + 150], [150 * W2, sh + 260]],
      out: sd => [[sd * 210 * W2, sh + 60], [sd * 290 * W2, sh + 10]],
    }[arms];
    round(c, body, P.suit, 10);
    if (P.hatch > 0) { c.save(); c.beginPath(); blob(c, body); c.clip(); c.globalAlpha = P.hatch; hatch(c, -180 * W2, sh - 10, 180 * W2, hip + 60, 12, -.75, '#4a4248', 3); hatch(c, 40 * W2, sh, 180 * W2, hip + 60, 12, .75, '#4a4248', 3); c.restore(); }
    // shading on one side
    c.save(); c.beginPath(); blob(c, body); c.clip(); c.globalAlpha = .25; oval(c, 150 * W2, mid + 20, 70 * W2, torso * .7, P.suit2); c.restore();
    // fur hem and front strip
    c.save(); c.beginPath(); blob(c, body); c.clip();
    curve(c, [-170 * W2, hip + 4], [0, hip + 70], [170 * W2, hip + 4], 56, INK); curve(c, [-170 * W2, hip + 4], [0, hip + 70], [170 * W2, hip + 4], 40, P.fur);
    line(c, [[0, sh - 10], [0, hip + 60]], 44, INK); line(c, [[0, sh - 10], [0, hip + 60]], 30, P.fur);
    curve(c, [-180 * W2, belt - 8], [0, belt + 26], [180 * W2, belt - 8], 50, INK); curve(c, [-180 * W2, belt - 8], [0, belt + 26], [180 * W2, belt - 8], 36, P.belt);
    c.restore();
    box(c, -32, belt - 16, 64, 48, 8, P.buckle, 7); box(c, -14, belt - 2, 28, 20, 4, P.belt, 0);
    for (const sd of [-1, 1]) { const [e, h] = hands(sd); limb(c, [shoulder(sd), e, h], 52, P.suit); oval(c, h[0], h[1] - 6 * Math.sign(h[1] - e[1] || 1), 34, 18, P.fur, 6, Math.atan2(h[1] - e[1], h[0] - e[0]) + Math.PI / 2); oval(c, h[0], h[1], 26, 26, P.belt, 6); }
    santaHead(c, 0, sh - 74 * (1 + .25 * elf), 1 + .25 * elf, { t, P, look, wink, laugh, hat: hat ?? (elf > .5 ? 'elf' : wx < .75 ? 'tall' : 'droop'), elf, mood });
  });
}

// ---------- the magazine cover (generic, our own masthead) ----------
// variant: 'v96' armchair, 'v01' full length with sack, 'v02' through a window, 'v05' holly wreath. Size 640 x 880 (local).
// o.flip: 0..1 turns the page over (shows the back near 0.5+). o.print: 0..1 how much colour is printed (0 = blank sheet).
const COVER_BG = { v96: '#f3d9a0', v01: '#cfe6d8', v02: '#d6e2f2', v05: '#fbe6c4' };
export function cover(c, x, y, s, o = {}) {
  const { t = 0, variant = 'v96', year = 1896, rot = 0, flip = 0, print = 1, pal = 'litho', laugh = 1, empty = 0 } = o;
  const fx = Math.cos(flip * Math.PI);
  at(c, x, y, rot, s * Math.max(.02, Math.abs(fx)), s, () => {
    shadow(c, 14, 452, 330, .3);
    box(c, -320, -440, 640, 880, 10, fx >= 0 ? '#f6ecd2' : '#e8dcc0', 10);
    if (fx < 0) { for (let i = 0; i < 12; i++) line(c, [[-250, -330 + i * 56], [250, -330 + i * 56]], 8, 'rgba(52,18,47,.18)'); return; }
    if (print <= 0.001) { for (let i = 0; i < 3; i++) line(c, [[-240, -360 + i * 40], [240, -360 + i * 40]], 6, 'rgba(52,18,47,.1)'); return; }
    c.save(); c.globalAlpha = clamp(print);
    box(c, -300, -420, 600, 840, 6, 'rgba(0,0,0,0)', 0); c.lineWidth = 10; c.strokeStyle = '#c99a3a'; c.stroke();
    // masthead
    box(c, -280, -404, 560, 116, 12, '#2f6a4f', 8);
    text(c, 'REVISTA', 0, -348, 92, { fill: CREAM, lw: 0 });
    // art
    c.save(); c.beginPath(); c.rect(-280, -270, 560, 574); c.clip();
    c.fillStyle = COVER_BG[variant]; c.fillRect(-280, -270, 560, 574);
    for (let i = 0; i < 18; i++) oval(c, -270 + hash(i * 2.1) * 540, -260 + hash(i * 3.7) * 300, 5, 5, 'rgba(255,255,255,.6)');
    coverArt(c, variant, t, pal, laugh, empty);
    c.restore();
    box(c, -280, -270, 560, 574, 0, 'rgba(0,0,0,0)', 7);
    // footer
    box(c, -280, 320, 560, 92, 12, '#9e2a26', 8);
    text(c, `NAVIDAD ${year}`, 0, 368, 64, { fill: CREAM, lw: 0 });
    holly(c, -262, -254, .8); holly(c, 262, -254, .8, true);
    c.restore();
  });
}
function coverArt(c, v, t, pal, laugh, empty) {
  const P = PAL[pal] || PAL.litho;
  if (v === 'v96') {
    round(c, [[-200, 230], [-220, -60], [-150, -200], [150, -200], [220, -60], [200, 230]], '#3f8a5a', 9); // armchair back
    round(c, [[-170, 200], [-180, -40], [-120, -160], [120, -160], [180, -40], [170, 200]], '#4fa06a', 0);
    if (!empty) santa(c, { x: 0, y: 296, s: .7, t, P, sit: 1, arms: 'belly', laugh });
    for (const sd of [-1, 1]) { box(c, sd * 205 - 45, 60, 90, 250, 30, '#3f8a5a', 9); oval(c, sd * 205, 60, 52, 30, '#4fa06a', 8); }
  } else if (v === 'v01') {
    box(c, -280, 210, 560, 120, 0, '#e8f2ec', 0); line(c, [[-280, 210], [280, 210]], 6);
    santa(c, { x: 10, y: 260, s: .46, t, P, sack: 1, arms: 'sack' });
    drum(c, 170, 250, .7); ball(c, -190, 262, .7, '#4a7ac8');
  } else if (v === 'v02') {
    box(c, -220, -200, 440, 500, 10, '#24345e', 9); // night outside
    for (let i = 0; i < 8; i++) sparkle(c, -190 + hash(i + 3) * 380, -180 + hash(i + 8) * 200, 8, '#fff8d0');
    santa(c, { x: 0, y: 420, s: .5, t, P, sack: 1, arms: 'wave', legs: false });
    box(c, -250, 200, 500, 40, 8, '#c8a070', 8); // sill
    line(c, [[-220, -200], [-220, 300]], 22, '#e8d4b0'); line(c, [[220, -200], [220, 300]], 22, '#e8d4b0'); line(c, [[-230, -200], [230, -200]], 22, '#e8d4b0');
    // mistletoe sprig at the top (no people under it)
    for (const a of [-.5, .5]) at(c, 0, -190, a, 1, 1, () => oval(c, 0, 26, 12, 26, '#5aa06a', 5));
    for (const dx of [-8, 8]) oval(c, dx, -170, 8, 8, '#f4f0e0', 4);
  } else {
    ell(c, 0, 0, 230, 230); c.lineWidth = 60; c.strokeStyle = INK; c.stroke(); c.lineWidth = 46; c.strokeStyle = '#3f8a5a'; c.stroke();
    for (let i = 0; i < 16; i++) { const a = i / 16 * TAU; holly(c, Math.cos(a) * 230, Math.sin(a) * 230, .55, i % 2 === 0); }
    c.save(); ell(c, 0, 0, 200, 200); c.clip(); c.fillStyle = '#fff1d6'; c.fill();
    santa(c, { x: 0, y: 440, s: .75, t, P: PAL.orange, legs: false, arms: 'down' });
    c.restore();
  }
}
export function holly(c, x, y, s = 1, flip = false) {
  at(c, x, y, flip ? .5 : -.5, flip ? -s : s, s, () => {
    for (const a of [-.6, .6]) at(c, 0, 0, a, 1, 1, () => shape(c, [[0, 0], [14, -18], [10, -36], [22, -52], [0, -70], [-22, -52], [-10, -36], [-14, -18]], '#3f8a5a', 5));
    for (const [dx, dy] of [[-8, 4], [8, 6], [0, -6]]) oval(c, dx, dy, 9, 9, '#d8413e', 4);
  });
}
export function drum(c, x, y, s = 1) { at(c, x, y, 0, s, s, () => { box(c, -60, -90, 120, 90, 10, '#4a7ac8', 7); for (let i = 0; i < 4; i++) line(c, [[-50 + i * 34, -86], [-34 + i * 34, -4]], 5, GOLD); oval(c, 0, -90, 60, 14, '#f4ecd6', 6); }); }
export function ball(c, x, y, s = 1, col = '#4a7ac8') { at(c, x, y, 0, s, s, () => { oval(c, 0, -40, 40, 40, col, 7); curve(c, [-38, -50], [0, -20], [38, -50], 5, '#fff'); }); }

// ---------- backgrounds ----------
export function backdrop(c, top, bottom) {
  const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, top); g.addColorStop(1, bottom); c.fillStyle = g; c.fillRect(0, 0, W, H);
}
// Backstage: a teal wall with vertical stripes and a round spotlight on the floor.
export function stage(c, t, floor = 1260) {
  backdrop(c, '#7cc8b8', '#5aa89a');
  c.fillStyle = 'rgba(255,255,255,.08)'; for (let x = 0; x < W; x += 140) c.fillRect(x, 0, 70, floor);
  c.fillStyle = '#3e6a6a'; c.fillRect(0, floor, W, H - floor); line(c, [[0, floor], [W, floor]], 9);
  oval(c, CX, floor + 30, 380, 70, 'rgba(255,250,220,.25)');
  // curtain edges
  for (const sd of [-1, 1]) { c.save(); c.translate(sd < 0 ? 0 : W, 0); c.scale(sd, 1); round(c, [[-20, -20], [110, -20], [90, 500], [120, 1000], [70, floor + 20], [-20, floor + 20]], '#2f6a6a', 9); for (let i = 0; i < 3; i++) curve(c, [20 + i * 26, 40], [40 + i * 20, 600], [10 + i * 24, floor], 5, 'rgba(0,0,0,.2)'); c.restore(); }
}
// A wooden table seen from above.
export function table(c) {
  backdrop(c, '#c4844e', '#a86a3a');
  for (let i = 0; i < 6; i++) { const y = i * 330 + 40; line(c, [[0, y], [W, y]], 6, 'rgba(60,25,20,.35)'); for (let k = 0; k < 4; k++) curve(c, [hash(i * 4 + k) * W, y + 60 + k * 60], [hash(i + k) * W, y + 90 + k * 60], [hash(i * 2 + k + 1) * W, y + 70 + k * 60], 4, 'rgba(90,40,20,.18)'); }
}
// A city street at dusk with plain blocks (no signs).
export function street(c, t, floor = 1260) {
  backdrop(c, '#f7b98a', '#7a6aa8');
  const blocks = [[-20, 520], [170, 380], [330, 600], [560, 440], [760, 560], [930, 400]];
  for (const [bx, h] of blocks) { box(c, bx, floor - h, 200, h + 20, 0, '#5a4a7a', 8); for (let r = 0; r < Math.floor(h / 110); r++) for (let k = 0; k < 2; k++) box(c, bx + 34 + k * 82, floor - h + 40 + r * 110, 44, 60, 6, Math.sin(r * 3 + k + bx) > -.2 ? '#ffd98a' : '#4a3a6a', 5); }
  c.fillStyle = '#6a6a7a'; c.fillRect(0, floor, W, H - floor); line(c, [[0, floor], [W, floor]], 9);
}
// Rewind: dark violet with horizontal streaks moving right-to-left.
export function rewindBg(c, t, speed = 1) {
  backdrop(c, '#2b2342', '#463a66');
  for (let i = 0; i < 26; i++) { const y = hash(i * 3.3) * H, len = 120 + 260 * hash(i + 1), x = W + 300 - ((hash(i * 7) * (W + 600) + t * (900 + 600 * hash(i)) * speed) % (W + 600)); line(c, [[x, y], [x + len, y]], 6 + 6 * hash(i + 2), `rgba(255,255,255,${.06 + .1 * hash(i + 4)})`); }
}
export function rewindIcon(c, x, y, s, k = 1) {
  if (k <= 0) return;
  at(c, x, y, 0, s * k, s * k, () => { for (const dx of [-40, 40]) shape(c, [[dx + 40, -50], [dx + 40, 50], [dx - 40, 0]], CREAM, 8); });
}
// A newsstand in the city: skyline behind, a green-and-cream awning, a counter.
export function skyline(c, t) {
  backdrop(c, '#ffd9a0', '#f0a878');
  oval(c, 860, 360, 120, 120, 'rgba(255,250,220,.7)');
  const bl = [[0, 760, 150], [140, 620, 120], [250, 820, 170], [410, 560, 110], [510, 700, 160], [660, 600, 120], [770, 780, 150], [910, 640, 170]];
  for (const [bx, top, w] of bl) { box(c, bx, top, w, H, 0, '#c87a6a', 7); for (let r = 0; r < 6; r++) for (let k = 0; k < 2; k++) box(c, bx + 22 + k * (w / 2 - 6), top + 30 + r * 90, w / 2 - 40, 46, 4, '#f0b090', 0); }
}
export function kiosk(c, t, o = {}) {
  const { covers = [], top = 300, counter = 1030 } = o;
  box(c, 60, top + 80, 960, counter - top, 0, '#6a4a3a', 9); // back wall
  c.fillStyle = 'rgba(0,0,0,.12)'; for (let x = 80; x < 1000; x += 60) c.fillRect(x, top + 100, 24, counter - top - 100);
  // awning: green and cream stripes, scalloped edge
  c.save(); c.beginPath(); c.rect(20, top - 60, 1040, 180); c.clip();
  for (let i = 0; i < 14; i++) { c.fillStyle = i % 2 ? '#f4ead2' : '#2f7a5a'; c.fillRect(20 + i * 80, top - 60, 80, 150); }
  c.restore();
  for (let i = 0; i < 13; i++) { c.beginPath(); c.arc(60 + i * 80, top + 90, 40, 0, Math.PI); ink(c, i % 2 ? '#f4ead2' : '#2f7a5a', 7); }
  box(c, 20, top - 60, 1040, 150, 6, 'rgba(0,0,0,0)', 9);
  line(c, [[90, top + 175], [990, top + 175]], 6, '#3a2a22');
  covers.forEach(cv => { line(c, [[cv.x, top + 175], [cv.x, cv.y - 140 * cv.s * 3.1]], 5, '#3a2a22'); cover(c, cv.x, cv.y, cv.s, { t, ...cv }); box(c, cv.x - 14, top + 165, 28, 30, 6, '#c8c8d0', 5); });
  box(c, 30, counter, 1020, 260, 12, '#8a5a3a', 10); box(c, 10, counter - 30, 1060, 50, 12, '#a87048', 9);
  for (let i = 0; i < 5; i++) box(c, 120 + i * 180, counter - 60 - 8 * (i % 2), 150, 36, 4, ['#f4ecd6', '#e8dcc0'][i % 2], 6); // stacks of papers
}
// The 1931 billboard: a blank frame with a cartoon Santa and an empty panel (no product, no lettering, no brand colours).
export function billboard(c, x, y, s, o = {}) {
  const { t = 0, paint = 1, posts = true, P = PAL.flat } = o;
  at(c, x, y, 0, s, s, () => {
    if (posts) for (const dx of [-250, 250]) box(c, dx - 22, 200, 44, 420, 6, '#5a4a4a', 8);
    box(c, -400, -260, 800, 480, 14, '#3a4a6a', 10);
    box(c, -370, -230, 740, 420, 8, '#f4f1e8', 7);
    c.save(); c.beginPath(); c.rect(-370, -230, 740, 420); c.clip();
    santa(c, { x: -170, y: 380, s: .62, t, P: paint >= 1 ? P : PAL.blank, arms: 'wave', legs: false });
    if (paint > 0 && paint < 1) { c.save(); c.beginPath(); c.rect(-370, -230, 740, 420 * paint); c.clip(); santa(c, { x: -170, y: 380, s: .62, t, P, arms: 'wave', legs: false }); c.restore(); }
    box(c, 60, -170, 260, 300, 24, '#dedad0', 6); // the empty panel
    text(c, '?', 190, -20, 170, { fill: '#b8b2a4', lw: 0 });
    c.restore();
  });
}
// Brick wall for the poster shot.
export function bricks(c) {
  backdrop(c, '#b86a4a', '#9a5236');
  c.strokeStyle = 'rgba(60,20,20,.35)'; c.lineWidth = 6;
  for (let r = 0; r < 34; r++) { const y = r * 60; c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); for (let k = 0; k < 9; k++) { const x = k * 140 + (r % 2) * 70; c.beginPath(); c.moveTo(x, y); c.lineTo(x, y + 60); c.stroke(); } }
}
// A small printed poster of the 1931 billboard (same art, paper only).
export function poster(c, x, y, s, rot, t) {
  at(c, x, y, rot, s, s, () => { box(c, -205, -140, 410, 280, 6, '#f4f1e8', 8); c.save(); c.beginPath(); c.rect(-195, -130, 390, 260); c.clip(); santa(c, { x: -90, y: 220, s: .36, t, arms: 'wave', legs: false }); box(c, 30, -90, 140, 170, 14, '#dedad0', 5); text(c, '?', 100, -5, 100, { fill: '#b8b2a4', lw: 0 }); c.restore(); oval(c, 0, -128, 10, 10, '#9a9aa8', 4); });
}
// Graph paper for the timeline.
export function graph(c) {
  backdrop(c, '#f6efdc', '#efe4c8');
  c.strokeStyle = 'rgba(80,140,170,.18)'; c.lineWidth = 3;
  for (let x = 0; x < W; x += 60) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, H); c.stroke(); }
  for (let y = 0; y < H; y += 60) { c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); }
}
// The print shop: ochre wall, a shelf of ink tins.
export function printShop(c, t, floor = 1260) {
  backdrop(c, '#f0c068', '#d89a48');
  c.fillStyle = 'rgba(255,255,255,.1)'; for (let y = 60; y < floor; y += 160) c.fillRect(0, y, W, 70);
  box(c, 60, 170, 960, 24, 6, '#8a5a3a', 7);
  ['#d8413e', '#3f8a5a', '#4a7ac8', '#ffc65e', '#2a1f2a', '#d8413e', '#4a7ac8'].forEach((col, i) => { box(c, 100 + i * 130, 90, 90, 80, 10, '#b8b8c0', 7); box(c, 100 + i * 130, 112, 90, 34, 0, col, 0); });
  c.fillStyle = '#7a5a3a'; c.fillRect(0, floor, W, H - floor); line(c, [[0, floor], [W, floor]], 9);
}
// Flat-bed press: a heavy platen comes down onto the sheet. down: 0 (up) .. 1 (pressed). Sheet centre at (x, y).
export function press(c, x, y, s, down, t) {
  at(c, x, y, 0, s, s, () => {
    for (const sd of [-1, 1]) box(c, sd * 420 - 30, -720, 60, 1200, 10, '#4a4a5a', 9);
    box(c, -470, -760, 940, 90, 16, '#5a5a6a', 9);
    const py = lerp(-640, -470, down);
    line(c, [[0, -680], [0, py]], 30, '#8a8a9a');
    box(c, -380, py, 760, 70, 10, '#3a3a48', 9);
    box(c, -360, py + 62, 720, 18, 4, '#d8413e', 5); // ink on the platen
    box(c, -440, 460, 880, 60, 10, '#5a5a6a', 9); // bed
  });
}
export function brush(c, x, y, s, rot = 0, col = '#d8413e') {
  at(c, x, y, rot, s, s, () => { box(c, -16, -260, 32, 200, 14, '#c88a4a', 7); box(c, -24, -80, 48, 50, 6, '#b8b8c0', 7); round(c, [[-24, -34], [24, -34], [20, 30], [0, 60], [-20, 30]], col, 7); });
}
export function roller(c, x, y, s, rot = 0, col = '#d8413e') {
  at(c, x, y, rot, s, s, () => {
    line(c, [[0, 0], [0, -120], [260, -120], [260, -320]], 16); line(c, [[0, 0], [0, -120], [260, -120], [260, -320]], 7, '#9a9aa8');
    box(c, 240, -460, 40, 150, 14, '#3a3a48', 7);
    box(c, -300, -40, 600, 90, 40, col, 9);
    line(c, [[-260, -10], [260, -10]], 8, 'rgba(255,255,255,.35)');
  });
}
// Old book page (sepia): parchment, darker edges, an ornamental double frame.
export function bookPage(c) {
  backdrop(c, '#f2e2bc', '#e6d0a0');
  const g = c.createRadialGradient(CX, 860, 400, CX, 900, 1200); g.addColorStop(0, 'rgba(120,80,30,0)'); g.addColorStop(1, 'rgba(120,80,30,.35)'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  box(c, 50, 70, 980, 1250, 6, 'rgba(0,0,0,0)', 0); c.lineWidth = 6; c.strokeStyle = '#8a6a3a'; c.stroke();
  box(c, 70, 90, 940, 1210, 4, 'rgba(0,0,0,0)', 0); c.lineWidth = 3; c.stroke();
  for (const [x, y] of [[70, 90], [1010, 90], [70, 1300], [1010, 1300]]) oval(c, x, y, 16, 16, '#c49a68', 5);
}
// Newsprint for the engraving: grey paper, fine horizontal hatching, column rules.
export function newsprint(c) {
  backdrop(c, '#dedad0', '#cfcabe');
  c.strokeStyle = 'rgba(40,30,40,.06)'; c.lineWidth = 2; for (let y = 0; y < H; y += 9) { c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); }
  box(c, 60, 80, 960, 1240, 0, 'rgba(0,0,0,0)', 0); c.lineWidth = 8; c.strokeStyle = '#2a2428'; c.stroke();
}
// A generic web page in a browser window (no logo, no real layout). quote: the highlighted lines. hl: 0..1 highlight sweep.
export function browser(c, x, y, s, o = {}) {
  const { quote = [], hl = 0, t = 0 } = o;
  at(c, x, y, 0, s, s, () => {
    shadow(c, 0, 560, 460, .25);
    box(c, -440, -520, 880, 1060, 26, '#fbfbfd', 10);
    c.save(); c.beginPath(); c.roundRect(-440, -520, 880, 110, [26, 26, 0, 0]); c.fillStyle = '#d6d8e2'; c.fill(); c.restore();
    line(c, [[-440, -410], [440, -410]], 8);
    for (const [i, col] of [['#ff7a6a'], ['#ffc65e'], ['#7ad07a']].entries()) oval(c, -390 + i * 46, -466, 14, 14, col[0], 5);
    box(c, -230, -494, 610, 56, 28, '#fff', 6);
    text(c, '…/nuestra-historia', -200, -466, 32, { fill: '#7a7a8a', lw: 0, align: 'left' });
    box(c, -380, -370, 760, 120, 14, '#8a96b0', 7);
    text(c, 'Nuestra historia', 0, -310, 60, { fill: '#fff', lw: 0 });
    for (let i = 0; i < 4; i++) box(c, -380, -210 + i * 50, [760, 700, 740, 520][i], 22, 11, '#dfe2ea', 0);
    // the quote box
    const qy = 20, qh = quote.length * 66 + 60;
    if (hl > 0) { c.save(); c.globalAlpha = clamp(hl * 2); box(c, -400, qy - 20, 800, qh, 16, '#fff3b0', 0); c.restore(); }
    box(c, -400, qy - 20, 10, qh, 4, '#8a96b0', 0);
    quote.forEach((q, i) => {
      text(c, q, -360, qy + 40 + i * 66, 46, { fill: INK, lw: 0, align: 'left' });
      if (hl > 0) { const k = clamp(hl * quote.length - i); if (k > 0) { c.font = '46px Lilita'; const w = c.measureText(q).width; line(c, [[-360, qy + 70 + i * 66], [-360 + w * k, qy + 70 + i * 66]], 7, '#e0574f'); } }
    });
    for (let i = 0; i < 4; i++) box(c, -380, qy + qh + 30 + i * 50, [760, 660, 720, 400][i], 22, 11, '#dfe2ea', 0);
  });
}
// Sunset snowy hill for the ending.
export function hill(c, t, floor = 1250) {
  backdrop(c, '#ffb4a0', '#ffe4bc');
  oval(c, 200, 520, 150, 150, 'rgba(255,250,230,.8)');
  round(c, [[-100, floor + 60], [200, floor - 120], [600, floor - 60], [1000, floor - 160], [1200, floor + 40], [1200, H + 100], [-100, H + 100]], '#f6f2ee', 9);
  for (const [x, s] of [[90, .7], [990, .9]]) pine(c, x, floor - 60 * s, s);
}
export function pine(c, x, y, s) { at(c, x, y, 0, s, s, () => { box(c, -18, -40, 36, 60, 6, '#7a4a2a', 6); for (let i = 0; i < 3; i++) { const w = 130 - i * 34, yy = -30 - i * 90; shape(c, [[-w, yy], [w, yy], [0, yy - 150]], '#2f7a4f', 8); round(c, [[-w * .6, yy - 50], [0, yy - 150], [w * .6, yy - 50], [0, yy - 70]], '#fbf6ee', 0); } }); }
export function snow(c, t, o = {}) {
  const { n = 50, speed = 70, alpha = .8, y0 = 0, y1 = H } = o;
  c.save(); c.fillStyle = `rgba(255,255,255,${alpha})`;
  for (let i = 0; i < n; i++) { const r = 4 + 7 * hash(i * 3.1), sp = speed * (.6 + .8 * hash(i + 11)), span = y1 - y0 + 40, yy = y0 - 20 + ((hash(i + 3) * span + t * sp) % span), xx = hash(i * 7.7) * W + 26 * Math.sin(t * (.8 + hash(i)) + i); c.beginPath(); c.arc(xx, yy, r, 0, TAU); c.fill(); }
  c.restore();
}
