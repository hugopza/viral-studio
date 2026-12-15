// "Las uvas de Nochevieja": cast and props. House style: thick ink outlines, warm flat colours, cartoon faces.
// 1890s Madrid at night, drawn generically: the clock tower is our own design (round face, bell turret, a ball on a mast),
// not a tracing of the real building; newspapers have invented mastheads; glasses and bottles carry no brand.
// People are generic period figures (top hats, shawls, flat caps), not portraits of anyone.
// Every function is a pure function of its arguments (and t). No Math.random, no state between frames.
import { W, H, CX, TAU, INK, at, blob, clamp, ell, hash, ink, lerp, shadow, spline, text } from '/src/stage/engine.js';

export const CREAM = '#fff5db', GOLD = '#ffc65e', RED = '#d8433c', GREEN = '#3f9a5a', SKIN = '#f1c09a', NIGHT = '#1c1d4a', PAPER = '#f6ecd2';
const GRAPE = '#9ccc4a', GRAPE2 = '#6fa83a', GRAPE_HI = '#e4f6a8';

// ---------- tiny drawing helpers (same vocabulary as earlier videos) ----------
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
const between = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k)];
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
// A "pop" puff by age a (seconds since it happened).
export function puff(c, x, y, a, r = 70) {
  if (a < 0 || a > 1.1) return;
  const k = clamp(a / .25), f = 1 - clamp((a - .5) / .6);
  c.save(); c.globalAlpha = f;
  if (a < .2) sparkle(c, x, y, r * 1.3 * (1 - a / .2) + 12, '#fff3b0');
  for (let i = 0; i < 6; i++) { const ang = i / 6 * TAU + .3, d = r * .8 * k; oval(c, x + Math.cos(ang) * d, y + Math.sin(ang) * d * .5 - a * 30, r * .3 * k, r * .26 * k, '#fffaf0', 5); }
  c.restore();
}

// ---------- backgrounds ----------
export function backdrop(c, top, bottom) {
  const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, top); g.addColorStop(1, bottom); c.fillStyle = g; c.fillRect(0, 0, W, H);
}
export function rays(c, x, y, t, col = 'rgba(255,240,200,.14)', n = 14) {
  c.save(); c.fillStyle = col;
  for (let i = 0; i < n; i++) { const a = i / n * TAU + t * .08; c.beginPath(); c.moveTo(x, y); c.arc(x, y, 2000, a, a + TAU / n / 2); c.closePath(); c.fill(); }
  c.restore();
}
// Night sky: indigo gradient, twinkling stars (fixed positions from hash), an optional moon.
export function nightSky(c, t, o = {}) {
  const { top = '#12133a', bottom = '#4a3a7a', moon = [860, 230], n = 46, ymax = 900 } = o;
  backdrop(c, top, bottom);
  for (let i = 0; i < n; i++) { const tw = .5 + .5 * Math.sin(t * 2.2 + i * 1.7); sparkle(c, hash(i + 3) * W, 30 + hash(i + 11) * ymax, 3 + 7 * tw, 'rgba(255,244,210,.85)'); }
  if (moon) { const g = c.createRadialGradient(moon[0], moon[1], 40, moon[0], moon[1], 220); g.addColorStop(0, 'rgba(255,240,200,.35)'); g.addColorStop(1, 'rgba(255,240,200,0)'); c.fillStyle = g; c.fillRect(moon[0] - 230, moon[1] - 230, 460, 460); oval(c, moon[0], moon[1], 64, 64, '#fff1c8', 8); oval(c, moon[0] - 18, moon[1] - 10, 12, 10, 'rgba(220,200,150,.6)'); oval(c, moon[0] + 20, moon[1] + 18, 9, 8, 'rgba(220,200,150,.6)'); }
}
// A row of generic 19th-century Madrid houses: four storeys, iron balconies, warm windows. y = street line.
export function skyline(c, t, y, o = {}) {
  const { cols = ['#c98a6a', '#d9a878', '#b77a62', '#e0b98a', '#c08a72'], dark = 0, h0 = 560, skip = null } = o;
  let x = -40;
  for (let i = 0; x < W + 40; i++) {
    const w = 230 + 60 * hash(i + 40), h = h0 + 140 * hash(i + 50), col = cols[i % cols.length];
    if (!(skip && x + w > skip[0] && x < skip[1])) {
      box(c, x, y - h, w, h + 10, 0, col, 8);
      box(c, x - 10, y - h - 24, w + 20, 30, 4, '#8a5a4a', 7); // cornice
      const nx = Math.max(2, Math.floor(w / 95));
      for (let r = 0; r < 4; r++) for (let k = 0; k < nx; k++) {
        const wx = x + (k + .5) * w / nx - 22, wy = y - h + 50 + r * (h - 90) / 4;
        if (wy > y - 70) continue;
        const lit = hash(i * 31 + r * 7 + k) > .35;
        box(c, wx, wy, 44, 70, [22, 22, 4, 4], lit ? '#ffd27a' : '#4a3a5a', 5);
        if (lit) { c.save(); c.globalAlpha = .25 + .1 * Math.sin(t * 1.5 + i + k); oval(c, wx + 22, wy + 35, 46, 50, '#ffd27a'); c.restore(); }
        if (r > 0) { line(c, [[wx - 10, wy + 74], [wx + 54, wy + 74]], 6); for (let b = 0; b < 4; b++) line(c, [[wx - 6 + b * 20, wy + 74], [wx - 6 + b * 20, wy + 56]], 3); }
      }
    }
    x += w;
  }
  if (dark > 0) { c.fillStyle = `rgba(16,14,50,${dark})`; c.fillRect(0, 0, W, y + 10); }
}
// Cobbled street from y down.
export function street(c, y, col = '#6a5a6a') {
  c.fillStyle = col; c.fillRect(0, y, W, H - y);
  for (let r = 0; r < 12; r++) { const yy = y + 20 + r * r * 5 + r * 26; for (let i = 0; i < 12; i++) { const xx = ((i + (r % 2) * .5) * 100 + 13 * hash(r * 12 + i)) % (W + 60) - 30; oval(c, xx, yy, 34 + r * 2, 9 + r, 'rgba(255,255,255,.07)'); } }
  line(c, [[0, y], [W, y]], 9);
}
// A gas street lamp; its glow flickers with fixed sines of t.
export function gasLamp(c, x, y, s, t) {
  at(c, x, y, 0, s, s, () => {
    const f = .85 + .1 * Math.sin(t * 9) + .05 * Math.sin(t * 23);
    const g = c.createRadialGradient(0, -560, 10, 0, -560, 260); g.addColorStop(0, `rgba(255,214,120,${.55 * f})`); g.addColorStop(1, 'rgba(255,214,120,0)'); c.fillStyle = g; c.fillRect(-260, -820, 520, 520);
    box(c, -36, -30, 72, 30, 8, '#2e2a3a', 6);
    line(c, [[0, -30], [0, -490]], 26); line(c, [[0, -30], [0, -490]], 12, '#3a3a4a');
    shape(c, [[-46, -500], [46, -500], [34, -620], [-34, -620]], `rgba(255,226,150,${f})`, 8);
    shape(c, [[-60, -620], [60, -620], [0, -670]], '#2e2a3a', 7);
    line(c, [[0, -500], [0, -620]], 5);
  });
}

// ---------- the clock tower (generic) ----------
// A clock face; h, m in hours and minutes (floats). Hands are pure functions of them.
export function clockFace(c, x, y, r, h, m, o = {}) {
  const { face = '#fff8e6', glow = 0 } = o;
  if (glow > 0) { const g = c.createRadialGradient(x, y, r * .8, x, y, r * 2.2); g.addColorStop(0, `rgba(255,236,170,${.6 * glow})`); g.addColorStop(1, 'rgba(255,236,170,0)'); c.fillStyle = g; c.fillRect(x - r * 2.3, y - r * 2.3, r * 4.6, r * 4.6); }
  oval(c, x, y, r + 12, r + 12, GOLD, 8);
  oval(c, x, y, r, r, face, 6);
  for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; line(c, [[x + Math.sin(a) * r * .78, y - Math.cos(a) * r * .78], [x + Math.sin(a) * r * .9, y - Math.cos(a) * r * .9]], i % 3 ? 4 : 8); }
  const am = m / 60 * TAU, ah = (h % 12 + m / 60) / 12 * TAU;
  line(c, [[x, y], [x + Math.sin(ah) * r * .5, y - Math.cos(ah) * r * .5]], Math.max(6, r * .1));
  line(c, [[x, y], [x + Math.sin(am) * r * .78, y - Math.cos(am) * r * .78]], Math.max(4, r * .06));
  oval(c, x, y, r * .08 + 3, r * .08 + 3, INK);
}
// Local frame: (x, y) is the middle of the facade's base. o.h/o.m: clock time; o.ball 0..1 lowers the ball;
// o.ring: seconds since the last chime (the bell swings and rings), negative for none.
export function clockTower(c, x, y, s, t, o = {}) {
  const { h = 11, m = 55, ball = 0, ring = -1, lit = 1, wide = 1 } = o;
  at(c, x, y, 0, s, s, () => {
    const fw = 760 * wide;
    // facade
    box(c, -fw / 2, -380, fw, 390, 6, '#efd3a0', 9);
    box(c, -fw / 2 - 16, -404, fw + 32, 34, 6, '#c9a06a', 8);
    for (let k = 0; k < 7; k++) { const wx = -fw / 2 + (k + .5) * fw / 7 - 26; for (const wy of [-330, -200]) { box(c, wx, wy, 52, 90, [26, 26, 4, 4], hash(k * 3 + wy) > .3 * lit ? '#ffd986' : '#5a4a6a', 5); line(c, [[wx - 10, wy + 96], [wx + 62, wy + 96]], 6); } }
    box(c, -70, -110, 140, 120, [60, 60, 0, 0], '#6a4a3a', 7); // door
    // tower
    box(c, -130, -650, 260, 260, 8, '#efd3a0', 9);
    box(c, -148, -672, 296, 34, 6, '#c9a06a', 8);
    clockFace(c, 0, -520, 98, h, m, { glow: lit });
    // bell turret: an iron frame with a bell that swings when it rings
    const sw = ring >= 0 && ring < 1.2 ? .35 * Math.sin(ring * 18) * Math.exp(-ring * 3) : 0;
    line(c, [[-100, -672], [-60, -830]], 12); line(c, [[100, -672], [60, -830]], 12); line(c, [[-60, -830], [60, -830]], 12);
    line(c, [[-84, -740], [84, -740]], 8);
    at(c, 0, -820, sw, 1, 1, () => { c.beginPath(); c.moveTo(-34, 70); c.quadraticCurveTo(-34, 4, 0, 4); c.quadraticCurveTo(34, 4, 34, 70); c.closePath(); ink(c, GOLD, 7); oval(c, 0, 74, 9, 9, INK); });
    if (ring >= 0 && ring < .6) for (const sd of [-1, 1]) for (let i = 0; i < 3; i++) { const a = -.5 + i * .5, r0 = 80 + ring * 120; line(c, [[sd * Math.cos(a) * r0, -770 + Math.sin(a) * r0], [sd * Math.cos(a) * (r0 + 40), -770 + Math.sin(a) * (r0 + 40)]], 7, GOLD); }
    // mast with the ball
    line(c, [[0, -830], [0, -1010]], 14); line(c, [[0, -830], [0, -1010]], 6, '#6a6a7a');
    oval(c, 0, lerp(-990, -870, ball), 30, 30, GOLD, 7); oval(c, -9, lerp(-998, -878, ball), 9, 7, 'rgba(255,255,255,.6)');
  });
}

// ---------- grapes ----------
export function grape(c, x, y, r = 24, col = GRAPE) {
  oval(c, x, y, r, r * 1.08, col, Math.max(3, r * .22));
  oval(c, x - r * .35, y - r * .4, r * .28, r * .2, GRAPE_HI);
}
// A bunch of twelve: a stem, a leaf, grapes in rows 4-3-3-2. o.left = how many are still on (12 .. 0); o.sway.
export function bunch(c, x, y, s = 1, o = {}) {
  const { left = 12, rot = 0, t = 0, col = GRAPE } = o;
  const P = [[-66, 0], [-22, 0], [22, 0], [66, 0], [-44, 44], [0, 44], [44, 44], [-44, 88], [0, 88], [44, 88], [-22, 130], [22, 130]];
  at(c, x, y, rot + .04 * Math.sin(t * 2), s, s, () => {
    line(c, [[0, -10], [6, -70]], 14); line(c, [[0, -10], [6, -70]], 6, '#7a5a3a');
    round(c, [[6, -60], [60, -96], [110, -70], [86, -36], [40, -40]], GREEN, 7); curve(c, [14, -58], [60, -70], [96, -66], 4, '#2a6a3a');
    for (let i = P.length - 1; i >= 0; i--) if (i < left) grape(c, P[i][0], P[i][1], 30, i % 3 ? col : GRAPE2);
  });
}
// A counter of twelve grapes in a row; n eaten so far (they turn into empty rings).
export function grapeCounter(c, x, y, n, o = {}) {
  const { r = 26, gap = 70, k = 1 } = o;
  if (k <= 0) return;
  at(c, x, y, 0, k, k, () => {
    box(c, -6 * gap - 30, -r - 30, 12 * gap + 60, 2 * r + 60, r + 30, 'rgba(28,29,74,.75)', 8);
    for (let i = 0; i < 12; i++) { const gx = (i - 5.5) * gap; if (i < n) { ell(c, gx, 0, r * .7); c.lineWidth = 5; c.strokeStyle = 'rgba(255,255,255,.4)'; c.stroke(); } else grape(c, gx, 0, r); }
  });
}

// ---------- drinks (no brands) ----------
export function coupe(c, x, y, s = 1, o = {}) {
  const { rot = 0, fill = 1, t = 0 } = o;
  at(c, x, y, rot, s, s, () => {
    line(c, [[0, 0], [0, -70]], 14); line(c, [[0, 0], [0, -70]], 6, '#e8f2ff');
    oval(c, 0, 0, 34, 10, '#e8f2ff', 6);
    c.beginPath(); c.moveTo(-56, -110); c.quadraticCurveTo(-50, -66, 0, -68); c.quadraticCurveTo(50, -66, 56, -110); c.closePath(); ink(c, 'rgba(232,242,255,.8)', 7);
    if (fill > 0) { c.beginPath(); c.moveTo(-50, -104); c.quadraticCurveTo(-44, -72, 0, -72); c.quadraticCurveTo(44, -72, 50, -104); c.closePath(); c.fillStyle = '#ffe27a'; c.fill(); for (let i = 0; i < 4; i++) { const ph = (t * .9 + hash(i)) % 1; oval(c, -30 + 20 * i, -76 - ph * 26, 4, 4, '#fff8d0'); } }
  });
}
export function bottle(c, x, y, s = 1, o = {}) {
  const { rot = 0, open = 0 } = o;
  at(c, x, y, rot, s, s, () => {
    round(c, [[-46, 0], [-46, -170], [-20, -230], [-16, -300], [16, -300], [20, -230], [46, -170], [46, 0]], '#2f6a4a', 8);
    box(c, -22, -316, 44, 46, 8, GOLD, 6);
    box(c, -36, -140, 72, 80, 10, CREAM, 6);
    oval(c, -24, -120, 6, 30, 'rgba(255,255,255,.25)');
    if (open > 0) { oval(c, 30 * open, -330 - 160 * open, 16, 20, '#d9b07a', 5); for (let i = 0; i < 7; i++) { const a = -Math.PI / 2 + (i - 3) * .3, d = 60 + 90 * open; oval(c, Math.cos(a) * d, -320 + Math.sin(a) * d, 8 * (1 - open * .5), 8 * (1 - open * .5), '#fff5c0', 4); } }
  });
}

// ---------- people (generic, 1890s) ----------
const LOOK = {
  gent: { coat: '#34303e', coat2: '#22202a', trousers: '#2a2832', hat: 'top', hatCol: '#1e1c26', hair: '#4a3020', beard: 2, skin: '#f1c09a', shirt: '#fffaf0', tie: '#7a2a3a' },
  minister: { coat: '#2a2a3a', coat2: '#1a1a24', trousers: '#2a2832', hat: 'none', hair: '#d8d0c4', beard: 3, skin: '#f0bc94', shirt: '#fffaf0', tie: '#fffaf0', sash: 1 },
  minister2: { coat: '#3a3040', coat2: '#262030', trousers: '#2a2832', hat: 'none', hair: '#5a3a2a', beard: 2, skin: '#e8b08a', shirt: '#fffaf0', tie: '#1e1c26', bald: 1 },
  lady: { coat: '#7a3048', coat2: '#5a2034', trousers: '#7a3048', hat: 'bun', hatCol: '#d8433c', hair: '#3a2218', beard: 0, skin: '#f3cba6', dress: 1, shawl: '#d8433c' },
  lady2: { coat: '#3f5a8a', coat2: '#2c4066', trousers: '#3f5a8a', hat: 'bun', hatCol: GOLD, hair: '#7a4a2a', beard: 0, skin: '#f6cca8', dress: 1, shawl: '#f2e2b0' },
  worker: { coat: '#4a6a9a', coat2: '#36507a', trousers: '#5a4a3a', hat: 'flat', hatCol: '#5a4a3a', hair: '#3a2a20', beard: 2, skin: '#e2a67c', shirt: '#f0e6d0', tie: '#d8433c' },
  worker2: { coat: '#8a6a3a', coat2: '#6a502a', trousers: '#3a3a4a', hat: 'beret', hatCol: '#2a2a3a', hair: '#2a1a14', beard: 0, skin: '#f1c09a', shirt: '#f0e6d0', tie: '#3f9a5a' },
  farmer: { coat: '#f4efe2', coat2: '#d8d0bc', trousers: '#4a3a30', hat: 'wide', hatCol: '#e0b860', hair: '#2a1a14', beard: 2, skin: '#d99a6c', shirt: '#f4efe2', tie: '#d8433c', faja: 1 },
};
// Poses (0..1 each): eat (hand to the mouth), toast (glass raised), push (both arms forward), cheer, point, hold (glass at the chest).
// chew 0..1 opens the mouth. mood: happy | laugh | grumpy | wow | flat. glass: draws a coupe in the front hand.
export function person(c, o = {}) {
  const { x = 0, y = 0, s = 1, flip = false, t = 0, kind = 'gent', mood = 'happy', look = 0, eat = 0, toast = 0, push = 0, cheer = 0, point = 0, hold = 0, chew = 0, glass = false, grapeInHand = false, walk = 0, phase = 0 } = o;
  const L = LOOK[kind];
  at(c, x, y, 0, flip ? -s : s, s, () => {
    shadow(c, 0, 4, 120, .24);
    const st = walk ? Math.sin(t * 8 + phase) : 0, bob = walk ? Math.abs(Math.sin(t * 8 + phase)) * 10 : 0;
    for (const side of [-1, 1]) {
      if (L.dress) { box(c, side * 36 - 30, -36, 64, 36, 14, '#2a1a16', 6); continue; }
      limb(c, [[side * 30, -190], [side * 30 + st * side * 14, -100], [side * 32 + st * side * 28, -24]], 34, L.trousers);
      box(c, side * 32 + st * side * 28 - 32, -34, 74, 34, 14, '#2a1a16', 6);
    }
    at(c, 0, -bob, 0, 1, 1, () => {
      const pose = side => {
        let e = [side * 96, -300], h = [side * 104, -215];
        const aim = (te, th, w) => { if (w > 0) { e = between(e, te, w); h = between(h, th, w); } };
        aim([side * 100 + 60, -330], [side * 40 + 220, -340], push);
        aim([side * 150, -470], [side * 170, -600], cheer);
        if (side === 1) { aim([120, -380], [40, -520], eat); aim([150, -470], [190, -590], toast); aim([110, -340], [70, -330], hold); aim([160, -420], [270, -470], point); }
        return [e, h];
      };
      const back = pose(-1), front = pose(1);
      const arm = (side, [e, h]) => { limb(c, [[side * 72, -410], e, h], 38, L.coat); oval(c, h[0], h[1], 22, 22, L.skin, 6); };
      arm(-1, back);
      if (L.dress) {
        round(c, [[-80, -440], [-30, -462], [30, -462], [80, -440], [100, -280], [150, -30], [0, -20], [-150, -30], [-100, -280]], L.coat, 10);
        // shawl (mantón) with a fringe
        shape(c, [[-96, -440], [96, -440], [70, -330], [0, -270], [-70, -330]], L.shawl, 8);
        for (let i = 0; i < 9; i++) { const u = i / 8, px = lerp(-70, 70, u), py = -330 + 60 * (1 - Math.abs(u - .5) * 2); line(c, [[px, py], [px, py + 26]], 4, L.shawl === '#d8433c' ? '#a82a2a' : '#c8b080'); }
        oval(c, -30, -380, 12, 12, GOLD, 4); oval(c, 34, -360, 10, 10, GOLD, 4);
      } else {
        round(c, [[-86, -440], [-30, -462], [30, -462], [86, -440], [100, -300], [116, -170], [0, -160], [-116, -170], [-100, -300]], L.coat, 10);
        shape(c, [[-30, -462], [30, -462], [0, -360]], L.shirt, 6);
        line(c, [[0, -360], [0, -170]], 5, L.coat2);
        for (let i = 0; i < 3; i++) oval(c, 18, -330 + i * 46, 7, 7, L.coat2, 3);
        shape(c, [[-12, -452], [12, -452], [8, -420], [0, -406], [-8, -420]], L.tie, 4);
        if (L.faja) box(c, -112, -230, 224, 50, 14, RED, 7);
        if (L.sash) shape(c, [[-80, -440], [-50, -450], [96, -230], [70, -200]], '#3a6ab8', 6);
      }
      // head
      at(c, 0, -540, .04 * Math.sin(t * 1.6 + phase), 1, 1, () => {
        if (L.hat === 'bun' || L.hat === 'flat' || L.hat === 'beret') round(c, [[-80, -10], [-76, -60], [-40, -88], [40, -88], [76, -60], [80, -10], [70, 40], [-70, 40]], L.hair, 8);
        else if (!L.bald) { oval(c, -70, 0, 18, 34, L.hair, 6); oval(c, 70, 0, 18, 34, L.hair, 6); }
        oval(c, 0, 0, 72, 80, L.skin, 9);
        if (L.hat === 'none' && !L.bald) round(c, [[-72, -10], [-64, -66], [0, -90], [64, -66], [72, -10], [40, -50], [-40, -50]], L.hair, 8);
        if (L.bald) { oval(c, -70, 0, 16, 30, L.hair, 6); oval(c, 70, 0, 16, 30, L.hair, 6); }
        if (L.beard === 2) { curve(c, [-38, 36], [-18, 24], [0, 34], 11, L.hair); curve(c, [0, 34], [18, 24], [38, 36], 11, L.hair); }
        if (L.beard === 3) round(c, [[-66, 0], [-62, 70], [-30, 120], [0, 132], [30, 120], [62, 70], [66, 0], [30, 44], [-30, 44]], L.hair, 7);
        const fx = look * 12;
        const happyEyes = mood === 'laugh';
        for (const ex of [-26, 26]) {
          if (happyEyes) curve(c, [fx + ex - 12, -2], [fx + ex, -16], [fx + ex + 12, -2], 6);
          else { oval(c, fx + ex, -6, 12, mood === 'wow' ? 17 : 15, CREAM, 4); oval(c, fx + ex + look * 3, -4, 6, 9, INK); }
        }
        const brow = mood === 'grumpy' ? 10 : mood === 'wow' ? -10 : 0;
        line(c, [[fx - 42, -36 - brow * .3], [fx - 14, -38 + brow]], 6); line(c, [[fx + 14, -38 + brow], [fx + 42, -36 - brow * .3]], 6);
        curve(c, [fx - 2, 2], [fx + 10, 22], [fx - 8, 26], 5);
        const my = L.beard === 3 ? 56 : 48;
        if (chew > 0) oval(c, fx, my + 6, 14, 6 + 12 * chew, '#8c2b4a', 5);
        else if (mood === 'happy' || mood === 'laugh') { c.beginPath(); c.moveTo(fx - 22, my); c.quadraticCurveTo(fx, my + (mood === 'laugh' ? 30 : 20), fx + 22, my); c.closePath(); ink(c, '#a84a5a', 5); }
        else if (mood === 'wow') oval(c, fx, my + 8, 11, 15, '#8c2b4a', 5);
        else if (mood === 'grumpy') curve(c, [fx - 18, my + 10], [fx, my], [fx + 18, my + 10], 6);
        else line(c, [[fx - 14, my + 4], [fx + 14, my + 4]], 5);
        if (L.beard !== 3) { oval(c, fx - 48, 24, 12, 7, 'rgba(240,110,110,.45)'); oval(c, fx + 48, 24, 12, 7, 'rgba(240,110,110,.45)'); }
        // hats
        if (L.hat === 'top') { box(c, -56, -210, 112, 140, 10, L.hatCol, 8); oval(c, 0, -70, 100, 20, L.hatCol, 8); box(c, -56, -100, 112, 18, 0, '#6a2a3a', 0); }
        if (L.hat === 'flat') round(c, [[-80, -50], [-50, -110], [60, -104], [96, -56]], L.hatCol, 8);
        if (L.hat === 'beret') { oval(c, 6, -70, 86, 34, L.hatCol, 8); line(c, [[6, -104], [10, -122]], 7); }
        if (L.hat === 'bun') { oval(c, 0, -88, 40, 34, L.hair, 7); oval(c, 50, -70, 16, 16, L.hatCol, 5); }
        if (L.hat === 'wide') { oval(c, 0, -60, 150, 30, L.hatCol, 8); round(c, [[-66, -60], [-56, -120], [0, -136], [56, -120], [66, -60]], L.hatCol, 8); box(c, -64, -82, 128, 18, 6, '#8a5a3a', 0); }
      });
      arm(1, front);
      const hf = front[1];
      if (glass) coupe(c, hf[0] + 6, hf[1] + 30, .9, { t });
      if (grapeInHand) grape(c, hf[0] + 10, hf[1] - 22, 16);
    });
  });
}
// A crowd seen from behind/front at low detail: heads, hats and shoulders, in rows. Each figure i appears when t > reveal(i).
// kinds cycle through cap, top hat, shawl, bowler. Pure function of t and i.
export function crowd(c, t, o = {}) {
  const { y = 1300, n = 24, rows = 3, x0 = 0, x1 = W, reveal = () => -1, s = 1, kindOf = null, grapes = -1 } = o;
  const per = Math.ceil(n / rows);
  const items = [];
  for (let i = 0; i < n; i++) { const r = Math.floor(i / per), k = i % per; items.push({ i, r, x: lerp(x0, x1, (k + .5 + (r % 2) * .5) / per) + 30 * (hash(i + 1) - .5), yy: y - (rows - 1 - r) * 60 }); }
  items.sort((a, b) => a.r - b.r);
  for (const it of items) {
    const t0 = reveal(it.i); if (t < t0) continue;
    const u = clamp((t - t0) / .3), sc = s * (.85 + .15 * (1 - Math.abs(1 - u * 1.1))) * (.8 + .12 * it.r);
    const bob = 6 * Math.sin(t * 5 + it.i * 1.3), kind = kindOf ? kindOf(it.i) : Math.floor(hash(it.i + 9) * 4) % 4;
    const cols = ['#4a6a9a', '#7a3048', '#8a6a3a', '#3f5a8a', '#5a7a4a', '#a8503a'];
    at(c, it.x, it.yy + bob - 30 * (1 - u), 0, sc, sc, () => {
      round(c, [[-90, 0], [-80, -110], [-30, -140], [30, -140], [80, -110], [90, 0]], kind === 1 ? '#34303e' : cols[it.i % cols.length], 8);
      if (kind === 2) shape(c, [[-84, -118], [84, -118], [0, -40]], it.i % 2 ? RED : '#f2e2b0', 6);
      oval(c, 0, -190, 52, 58, ['#f1c09a', '#e2a67c', '#f6cca8', '#d99a6c'][it.i % 4], 8);
      const eye = (grapes >= 0 && t > grapes + hash(it.i) * .4) ? 1 : 0;
      for (const ex of [-18, 18]) { if (eye) curve(c, [ex - 9, -196], [ex, -206], [ex + 9, -196], 5); else oval(c, ex, -196, 6, 8, INK); }
      if (eye) oval(c, 0, -162, 10, 8 + 6 * Math.abs(Math.sin(t * 9 + it.i)), '#8c2b4a', 4);
      else curve(c, [-14, -168], [0, -158], [14, -168], 5);
      if (kind === 0) round(c, [[-58, -220], [-40, -262], [40, -258], [70, -224]], '#5a4a3a', 7);
      if (kind === 1) { box(c, -40, -330, 80, 100, 8, '#1e1c26', 7); oval(c, 0, -232, 72, 14, '#1e1c26', 7); }
      if (kind === 2) { oval(c, 0, -236, 40, 30, '#3a2218', 7); }
      if (kind === 3) { oval(c, 0, -230, 72, 16, '#3a3034', 7); c.beginPath(); c.arc(0, -234, 46, Math.PI, 0); c.closePath(); ink(c, '#3a3034', 7); }
      if (grapes >= 0 && t > grapes) grape(c, 46 + 10 * Math.sin(it.i), -120, 14);
    });
  }
}

// ---------- props ----------
// A wooden cart heaped with grapes; dist (px travelled) turns the wheel.
export function cart(c, x, y, s = 1, o = {}) {
  const { dist = 0, heap = 1, t = 0, sign = 0 } = o;
  at(c, x, y, 0, s, s, () => {
    shadow(c, 0, 4, 260, .26);
    // heap of grapes (fixed positions; heap 0..1 shows more of them)
    const n = Math.round(10 + 26 * heap);
    for (let i = 0; i < n; i++) { const gx = -210 + 420 * hash(i + 3), gy = -250 - 120 * hash(i + 7) * (1 - Math.abs(gx) / 260) * (.4 + .6 * heap); grape(c, gx, gy + 4 * Math.sin(t * 3 + i), 28, i % 3 ? GRAPE : GRAPE2); }
    box(c, -250, -250, 500, 130, 10, '#b8804a', 9);
    for (let k = 0; k < 4; k++) line(c, [[-240, -220 + k * 30], [240, -220 + k * 30]], 4, '#8a5a30');
    line(c, [[250, -190], [420, -230]], 16); line(c, [[250, -190], [420, -230]], 8, '#b8804a');
    at(c, 0, -90, dist / 90, 1, 1, () => { oval(c, 0, 0, 90, 90, '#8a5a30', 10); oval(c, 0, 0, 64, 64, '#c8904a', 6); for (let k = 0; k < 6; k++) { const a = k / 6 * TAU; line(c, [[0, 0], [Math.cos(a) * 64, Math.sin(a) * 64]], 8, '#8a5a30'); } oval(c, 0, 0, 16, 16, INK); });
    if (sign > 0) at(c, -120, -420, -.08, sign, sign, () => { line(c, [[0, 40], [0, 160]], 12); box(c, -150, -40, 300, 90, 12, CREAM, 8); text(c, '¡UVAS!', 0, 6, 62, { fill: RED, lw: 0 }); });
  });
}
// A newspaper with an invented masthead. o: date, head (headline), k (scale), rot, pic: 'grapes' | 'table' | 'glass' | none.
export function newspaper(c, x, y, s = 1, o = {}) {
  const { date = '1894', head = 'LAS UVAS', rot = 0, pic = 'grapes', name = 'EL DIARIO DE MADRID', fold = 0 } = o;
  at(c, x, y, rot, s, s, () => {
    box(c, -250, -330, 500, 660, 8, PAPER, 9);
    if (fold) line(c, [[-250, 0], [250, 0]], 3, 'rgba(52,18,47,.25)');
    text(c, name, 0, -272, 44, { fill: INK, lw: 0 });
    line(c, [[-220, -236], [220, -236]], 5); line(c, [[-220, -206], [220, -206]], 3);
    text(c, date, 0, -221, 22, { fill: INK, lw: 0 });
    text(c, head, 0, -158, 64, { fill: INK, lw: 0 });
    const lines = (x0, y0, w, n) => { for (let i = 0; i < n; i++) line(c, [[x0, y0 + i * 24], [x0 + w * (i === n - 1 ? .6 : 1) - 18 * hash(i + x0), y0 + i * 24]], 6, 'rgba(52,18,47,.45)'); };
    box(c, -220, -110, 230, 200, 6, '#efe0bc', 5);
    if (pic === 'grapes') bunch(c, -105, -66, .62, {});
    if (pic === 'glass') { coupe(c, -150, 70, .9); coupe(c, -60, 70, .9, { rot: .2 }); }
    if (pic === 'clock') clockFace(c, -105, -10, 70, 11, 59);
    lines(30, -100, 190, 8);
    lines(-220, 120, 200, 7); lines(30, 120, 190, 7);
  });
}
// A pasted street poster: «UVAS DE LA SUERTE».
export function poster(c, x, y, s = 1, o = {}) {
  const { rot = 0, t = 0, year = '1898' } = o;
  at(c, x, y, rot, s, s, () => {
    box(c, -280, -380, 560, 760, 10, '#f8e8c0', 10);
    box(c, -252, -352, 504, 704, 6, 'rgba(0,0,0,0)', 6);
    c.save(); c.setLineDash([16, 12]); box(c, -236, -336, 472, 672, 4, 'rgba(0,0,0,0)', 4); c.restore();
    text(c, 'UVAS', 0, -256, 104, { fill: RED, lw: 0 });
    text(c, 'DE LA SUERTE', 0, -160, 66, { fill: INK, lw: 0 });
    bunch(c, 0, -60, 1.05, { t });
    for (let i = 0; i < 4; i++) sparkle(c, -180 + i * 120, 230 + 12 * Math.sin(t * 3 + i), 18 + 6 * Math.sin(t * 4 + i * 2), GOLD);
    text(c, `Madrid · ${year}`, 0, 300, 44, { fill: INK, lw: 0 });
  });
}
// A 1930s table radio (arched top); waves pulse when on.
export function radio(c, x, y, s = 1, t = 0, on = 0) {
  at(c, x, y, 0, s, s, () => {
    shadow(c, 0, 4, 180, .24);
    c.beginPath(); c.moveTo(-160, 0); c.lineTo(-160, -220); c.quadraticCurveTo(-160, -380, 0, -380); c.quadraticCurveTo(160, -380, 160, -220); c.lineTo(160, 0); c.closePath(); ink(c, '#a8683a', 10);
    c.beginPath(); c.moveTo(-110, -150); c.lineTo(-110, -240); c.quadraticCurveTo(-110, -320, 0, -320); c.quadraticCurveTo(110, -320, 110, -240); c.lineTo(110, -150); c.closePath(); ink(c, '#e8c890', 7);
    for (let i = 0; i < 6; i++) line(c, [[-80 + i * 32, -300 + (i === 0 || i === 5 ? 30 : 0)], [-80 + i * 32, -160]], 5, '#a8683a');
    box(c, -110, -120, 220, 50, 10, '#f8e8c0', 6); line(c, [[-90, -95], [90, -95]], 3); line(c, [[-20 + 40 * Math.sin(t), -110], [-20 + 40 * Math.sin(t), -80]], 5, RED);
    for (const kx of [-70, 70]) oval(c, kx, -36, 20, 20, '#6a3a1a', 6);
    if (on > 0) for (let i = 0; i < 3; i++) { const ph = (t * 1.2 + i / 3) % 1, r = 200 + ph * 160; c.save(); c.globalAlpha = on * (1 - ph); c.beginPath(); c.arc(0, -200, r, -2.4, -.74); stroke(c, GOLD, 10); c.restore(); }
  });
}
// A 1960s TV set on legs; the screen shows a generic clock (black and white), no logo.
export function tvSet(c, x, y, s = 1, t = 0, o = {}) {
  const { on = 1, h = 11, m = 59 } = o;
  at(c, x, y, 0, s, s, () => {
    shadow(c, 0, 4, 220, .24);
    for (const lx of [-150, 150]) line(c, [[lx, -150], [lx * 1.15, 0]], 16);
    line(c, [[-30, -470], [-130, -620]], 8); line(c, [[30, -470], [130, -620]], 8); oval(c, 0, -470, 30, 18, '#4a4a5a', 6);
    box(c, -230, -470, 460, 330, 40, '#9a6a44', 10);
    box(c, -196, -436, 320, 260, 46, on ? '#d8dcd8' : '#3a4048', 8);
    if (on) { c.save(); c.beginPath(); c.roundRect(-196, -436, 320, 260, 46); c.clip(); c.fillStyle = '#c4c8c4'; c.fillRect(-196, -436, 320, 260); clockFace(c, -36, -306, 92, h, m, { face: '#f4f4f0' }); for (let i = 0; i < 8; i++) { c.fillStyle = 'rgba(255,255,255,.12)'; c.fillRect(-196, -436 + ((i * 34 + t * 90) % 260), 320, 6); } c.restore(); }
    for (let i = 0; i < 2; i++) oval(c, 178, -390 + i * 80, 20, 20, '#5a3a24', 6);
    for (let i = 0; i < 4; i++) line(c, [[160, -250 + i * 18], [200, -250 + i * 18]], 4, '#5a3a24');
  });
}
// A magnifying glass (handle down-right of the lens).
export function magnifier(c, x, y, s = 1, rot = -.6) {
  at(c, x, y, rot, s, s, () => { box(c, -16, 80, 32, 160, 12, '#8a5a3a', 7); oval(c, 0, 0, 90, 90, 'rgba(200,235,255,.35)', 12); curve(c, [-50, -30], [-40, -56], [-14, -64], 7, 'rgba(255,255,255,.8)'); });
}
// An old document (a bando-like sheet) that is blank: nothing to show.
export function blankSheet(c, x, y, s = 1, o = {}) {
  const { rot = 0, label = '1882', q = 1 } = o;
  at(c, x, y, rot, s, s, () => {
    box(c, -210, -280, 420, 560, 8, '#efe2c0', 9);
    text(c, label, 0, -210, 56, { fill: 'rgba(52,18,47,.55)', lw: 0 });
    c.save(); c.setLineDash([14, 14]); for (let i = 0; i < 7; i++) line(c, [[-160, -120 + i * 50], [160, -120 + i * 50]], 4, 'rgba(52,18,47,.18)'); c.restore();
    if (q > 0) text(c, '?', 0, 60, 220 * q, { fill: 'rgba(52,18,47,.35)', lw: 0 });
  });
}
// A road sign on a post.
export function signpost(c, x, y, s = 1, labels = [], o = {}) {
  const { k = 1 } = o;
  at(c, x, y, 0, s, s, () => {
    line(c, [[0, 0], [0, -520]], 28); line(c, [[0, 0], [0, -520]], 14, '#a8703f');
    labels.forEach(([txt, dir, col], i) => {
      const yy = -470 + i * 130, kk = clamp(k * 2 - i);
      if (kk <= 0) return;
      at(c, 0, yy, dir * .04, kk, kk, () => { const w = 360; shape(c, dir > 0 ? [[-40, -46], [w - 60, -46], [w, 0], [w - 60, 46], [-40, 46]] : [[40, -46], [-w + 60, -46], [-w, 0], [-w + 60, 46], [40, 46]], col, 8); text(c, txt, dir * (w / 2 - 20), 4, 54, { fill: INK, lw: 0 }); });
    });
  });
}
// Mountains with snowy caps along y (a wide range).
export function mountains(c, y, col = '#5a5a9a') {
  const pts = [[-40, y], [80, y - 260], [200, y - 120], [340, y - 360], [480, y - 160], [620, y - 300], [760, y - 140], [900, y - 330], [1120, y - 100], [1120, y]];
  shape(c, pts, col, 9);
  for (const [px, py] of [[80, y - 260], [340, y - 360], [620, y - 300], [900, y - 330]]) shape(c, [[px - 50, py + 60], [px, py], [px + 50, py + 60], [px + 20, py + 46], [px, py + 66], [px - 22, py + 44]], '#f4f4ff', 6);
}
// A dinner table with a white cloth, plates of grapes; (x, y) is the middle of the table top's front edge.
export function table(c, x, y, s = 1, o = {}) {
  const { w = 820, plates = 3, left = [12, 12, 12] } = o;
  at(c, x, y, 0, s, s, () => {
    box(c, -w / 2, -40, w, 40, 8, '#fffaf0', 8);
    shape(c, [[-w / 2, 0], [w / 2, 0], [w / 2 + 20, 170], [-w / 2 - 20, 170]], '#fffaf0', 8);
    for (let i = 0; i < 6; i++) curve(c, [-w / 2 + 40 + i * (w - 80) / 5, 20], [-w / 2 + 50 + i * (w - 80) / 5, 100], [-w / 2 + 40 + i * (w - 80) / 5, 166], 4, 'rgba(52,18,47,.12)');
    for (let p = 0; p < plates; p++) { const px = lerp(-w / 2 + 130, w / 2 - 130, plates > 1 ? p / (plates - 1) : .5); oval(c, px, -40, 90, 22, '#f0f0f8', 6); for (let g = 0; g < Math.min(12, left[p] ?? 12); g++) grape(c, px - 60 + (g % 6) * 24, -52 - Math.floor(g / 6) * 18, 13); }
  });
}
// A wall clock with a pendulum (pendulum angle is a sine of t).
export function wallClock(c, x, y, s, t, h, m) {
  at(c, x, y, 0, s, s, () => {
    box(c, -90, -120, 180, 400, 30, '#8a5a30', 9);
    c.save(); c.beginPath(); c.roundRect(-60, 70, 120, 180, 20); c.clip(); c.fillStyle = '#5a3a20'; c.fillRect(-60, 70, 120, 180); at(c, 0, 76, .3 * Math.sin(t * Math.PI), 1, 1, () => { line(c, [[0, 0], [0, 130]], 6, GOLD); oval(c, 0, 140, 24, 24, GOLD, 5); }); c.restore();
    clockFace(c, 0, -20, 72, h, m);
  });
}
// A chandelier with candle flames (flames flicker as sines of t).
export function chandelier(c, x, y, s, t) {
  at(c, x, y, 0, s, s, () => {
    line(c, [[0, -300], [0, -60]], 8);
    curve(c, [-220, 0], [0, 80], [220, 0], 12); oval(c, 0, -40, 40, 30, GOLD, 7);
    for (let i = 0; i < 5; i++) { const cx = -220 + i * 110, cy = i === 0 || i === 4 ? 0 : 30 - 10 * Math.abs(i - 2); box(c, cx - 10, cy - 50, 20, 50, 4, CREAM, 5); const f = 1 + .15 * Math.sin(t * 11 + i * 2); c.beginPath(); blob(c, [[cx - 9, cy - 52], [cx, cy - 52 - 34 * f], [cx + 9, cy - 52]]); c.fillStyle = '#ffd36a'; c.fill(); const g = c.createRadialGradient(cx, cy - 66, 2, cx, cy - 66, 60); g.addColorStop(0, 'rgba(255,220,140,.45)'); g.addColorStop(1, 'rgba(255,220,140,0)'); c.fillStyle = g; c.fillRect(cx - 60, cy - 126, 120, 120); }
  });
}
// Confetti falling from t0: each piece's path is a fixed function of its index and of (t - t0).
export function confetti(c, t, t0, o = {}) {
  if (t < t0) return;
  const { n = 70, x0 = 0, x1 = W, ymax = 1300 } = o, a = t - t0;
  const cols = ['#ffd84a', '#ff5a6a', '#5ad17a', '#6aa8ff', '#ffffff', '#ff9a3a'];
  for (let i = 0; i < n; i++) {
    const start = hash(i + 1) * .8, u = a - start; if (u < 0) continue;
    const y = -40 + u * (260 + 160 * hash(i + 2)), x = lerp(x0, x1, hash(i + 3)) + 40 * Math.sin(u * 3 + i);
    if (y > ymax) continue;
    at(c, x, y, u * (4 + 3 * hash(i + 4)) + i, 1, Math.cos(u * 6 + i), () => { c.fillStyle = cols[i % cols.length]; c.fillRect(-10, -6, 20, 12); });
  }
}
// A small «LEYENDA» frame: a dashed, wobbly edge around the picture to say "this is a story".
export function storyFrame(c, t, k = 1, col = 'rgba(255,240,200,.85)') {
  if (k <= 0) return;
  c.save(); c.globalAlpha = k; c.setLineDash([30, 20]); c.lineDashOffset = -t * 40;
  c.beginPath(); c.roundRect(40, 40, W - 80, 1240, 40); c.lineWidth = 12; c.strokeStyle = col; c.stroke(); c.restore();
}
