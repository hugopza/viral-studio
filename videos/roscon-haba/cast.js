// "El haba del roscón": cast and props. House style (thick ink outlines, warm flat colours, cartoon faces) in a new world:
// a warm home kitchen, a generic French bakery window, a medieval feast hall, a generic castle on a hill (towers with pointed
// roofs, no real building), a schematic map of Navarre, a town square with bunting. The star is the bean itself (a dried broad
// bean with a face). The roscón, the cake, the figurine and the porcelain charm are our own generic designs: no brand, no
// commercial figurine, no museum painting. Children and people are invented cartoons. Every function is a pure function of
// its arguments (and t). No Math.random, no state between frames.
import { W, H, CX, TAU, INK, at, blob, clamp, ell, hash, ink, lerp, shadow, spline, text } from '/src/stage/engine.js';

export const CREAM = '#fff5db', GOLD = '#ffc65e', RED = '#d8434f', CRUST = '#d98a3c', CRUST_D = '#b8662a', CRUMB = '#f6dca0', SUGAR = '#fffaf0';
export const BEAN = '#d2ae72', BEAN_D = '#a8804a', STONE = '#e6c48e', STONE_D = '#c49a62', WOOD = '#9a5a32', WOOD_D = '#6e3a1e';

// ---------- tiny drawing helpers (same vocabulary as the other videos) ----------
export function stroke(c, color, width) { c.strokeStyle = color; c.lineWidth = width; c.lineCap = c.lineJoin = 'round'; c.stroke(); }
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
// Confetti that falls from t0: fixed pieces by hash, position a pure function of (t - t0).
export function confetti(c, t, t0, n = 40, cols = [RED, GOLD, '#3f8ad0', '#3fa86a', '#f08ac0']) {
  if (t < t0) return;
  const d = t - t0;
  for (let i = 0; i < n; i++) {
    const x = hash(i * 1.7) * W + 40 * Math.sin(d * 2 + i), y = -60 + (d * (260 + 220 * hash(i + 3)) + hash(i + 9) * 500) % 1500;
    at(c, x, y, d * (2 + 3 * hash(i)) + i, 1, Math.cos(d * 5 + i), () => box(c, -12, -7, 24, 14, 3, cols[i % cols.length], 0));
  }
}

// ---------- the bean (the star of the film) ----------
// A dried broad bean with a face. Centre at (x, y); about 190 × 130 px at s = 1. o.mood: happy | sad | wow | proud | sheepish | laugh.
// o.arms: none | up | fist | wave | hold. o.porcelain: 0..1 blends to glazed white with blue brush marks. o.blink: time for a blink.
export function bean(c, x, y, s, t, o = {}) {
  const { mood = 'happy', arms = 'none', porcelain = 0, rot = 0, look = 0, crown: cr = 0 } = o;
  const col = porcelain > 0 ? mixHex(BEAN, '#fbfbff', porcelain) : BEAN, dk = porcelain > 0 ? mixHex(BEAN_D, '#9ab4d8', porcelain) : BEAN_D;
  const breathe = 1 + .025 * Math.sin(t * 3.1);
  at(c, x, y, rot, s, s * breathe, () => {
    // arms behind/beside
    const armP = {
      up: sd => [[sd * 84, -6], [sd * 120, -60], [sd * 128, -112]],
      fist: sd => sd > 0 ? [[84, -6], [122, -60], [116, -124 - 8 * Math.abs(Math.sin(t * 9))]] : [[-84, 10], [-116, 40], [-120, 74]],
      wave: sd => sd > 0 ? [[84, -6], [130, -50], [140 + 14 * Math.sin(t * 9), -104]] : [[-84, 10], [-116, 40], [-120, 74]],
      hold: sd => [[sd * 84, 10], [sd * 110, 40], [sd * 70, 70]],
      down: sd => [[sd * 84, 10], [sd * 116, 40], [sd * 120, 74]],
    }[arms];
    if (armP) for (const sd of [-1, 1]) { const p = armP(sd); limb(c, p, 12, dk); oval(c, p[2][0], p[2][1], 15, 15, col, 5); }
    // body: a kidney shape
    round(c, [[-92, -8], [-80, -52], [-40, -70], [10, -64], [52, -72], [90, -48], [98, 6], [76, 50], [20, 64], [-30, 62], [-78, 44]], col, 9);
    // the hilum (the dark "eye" stripe at the top of a broad bean)
    curve(c, [-26, -60], [4, -74], [36, -64], 12, porcelain > .5 ? '#6a8ac0' : '#5a3a26');
    // soft wrinkles / glaze shine
    c.save(); c.globalAlpha = .35 * (1 - porcelain); curve(c, [-70, 20], [-50, 44], [-14, 50], 5, dk); curve(c, [54, -30], [70, -6], [64, 22], 5, dk); c.restore();
    if (porcelain > 0) {
      c.save(); c.globalAlpha = porcelain;
      curve(c, [-60, 30], [-20, 50], [30, 40], 7, '#3f6fd0'); for (let i = 0; i < 4; i++) oval(c, -50 + i * 34, 24 + 10 * Math.sin(i * 2), 7, 7, '#3f6fd0');
      oval(c, -46, -36, 22, 10, 'rgba(255,255,255,.95)', 0, -.5); c.restore();
    }
    face(c, look * 10, 2, mood, t);
    if (cr > 0) paperCrown(c, 8, -64, .72 * cr, -.08);
  });
}
const mixHex = (a, b, k) => { const p = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)); const A = p(a), B = p(b); return '#' + A.map((v, i) => Math.round(lerp(v, B[i], clamp(k))).toString(16).padStart(2, '0')).join(''); };
export { mixHex as mix };
// A cartoon face centred at (fx, fy): two eyes, brows, a mouth by mood. Used by the bean and the people.
export function face(c, fx, fy, mood, t, sc = 1) {
  at(c, fx, fy, 0, sc, sc, () => {
    const shut = mood === 'laugh' || mood === 'proud', blink = Math.sin(t * 1.3) > .985;
    for (const ex of [-26, 26]) {
      if (shut) curve(c, [ex - 13, -6], [ex, -20], [ex + 13, -6], 6);
      else if (blink) line(c, [[ex - 11, -6], [ex + 11, -6]], 6);
      else { oval(c, ex, -8, 13, mood === 'wow' ? 19 : 16, '#fffdf6', 4); oval(c, ex + 2, -5, 6, 9, INK); oval(c, ex + 5, -10, 2.5, 2.5, '#fff'); }
    }
    const br = { sad: [8, -6], wow: [-10, -10], sheepish: [6, -4], proud: [-4, -4] }[mood] || [0, 0];
    line(c, [[-40, -36 + br[0] * .2], [-14, -38 + br[1]]], 6); line(c, [[14, -38 + br[1]], [40, -36 + br[0] * .2]], 6);
    if (mood === 'sad') { line(c, [[-40, -40], [-14, -32]], 6); line(c, [[14, -32], [40, -40]], 6); }
    oval(c, -46, 16, 11, 7, 'rgba(240,100,100,.35)'); oval(c, 46, 16, 11, 7, 'rgba(240,100,100,.35)');
    if (mood === 'wow') oval(c, 0, 26, 11, 15, '#8c2b4a', 5);
    else if (mood === 'sad') curve(c, [-16, 32], [0, 18], [16, 32], 6);
    else if (mood === 'sheepish') { curve(c, [-18, 24], [0, 32], [18, 22], 6); oval(c, 52, -30, 7, 11, '#7ac8f0', 3); }
    else { c.beginPath(); c.moveTo(-20, 16); c.quadraticCurveTo(0, mood === 'laugh' || mood === 'proud' ? 46 : 36, 20, 16); c.closePath(); ink(c, '#a84a5a', 5); }
  });
}

// ---------- crowns ----------
// A paper crown (gold card, zigzag top, folded at the sides). Origin at the bottom centre; about 160 px wide at s = 1.
export function paperCrown(c, x, y, s = 1, rot = 0, col = GOLD) {
  if (s <= 0) return;
  at(c, x, y, rot, s, s, () => {
    shape(c, [[-80, 0], [-84, -86], [-54, -44], [-28, -96], [0, -48], [28, -96], [54, -44], [84, -86], [80, 0]], col, 8);
    line(c, [[-28, -94], [-28, -6]], 3, 'rgba(160,100,20,.35)'); line(c, [[28, -94], [28, -6]], 3, 'rgba(160,100,20,.35)');
    for (const [px, py] of [[-84, -86], [-28, -96], [28, -96], [84, -86]]) oval(c, px, py, 9, 9, '#fff0b0', 4);
    line(c, [[-78, -16], [78, -16]], 6, 'rgba(255,250,220,.8)');
  });
}
// A metal crown with a rim of jewels (the court's crown). Origin at bottom centre; about 170 px wide.
export function goldCrown(c, x, y, s = 1, rot = 0) {
  if (s <= 0) return;
  at(c, x, y, rot, s, s, () => {
    shape(c, [[-84, 0], [-90, -70], [-60, -46], [-44, -100], [-20, -56], [0, -116], [20, -56], [44, -100], [60, -46], [90, -70], [84, 0]], '#f0b840', 8);
    for (const [px, py] of [[-44, -100], [0, -116], [44, -100]]) { shape(c, [[px, py - 22], [px + 9, py - 8], [px, py + 4], [px - 9, py - 8]], '#fff0b0', 4); }
    box(c, -88, -32, 176, 34, 10, '#e0a030', 7);
    [[-52, RED], [0, '#3fa86a'], [52, '#3f8ad0']].forEach(([px, cl]) => oval(c, px, -15, 10, 10, cl, 4));
  });
}

// ---------- the roscón ----------
// Ring cake in perspective, centred at (x, y): outer radii rx × ry. o.gap: [a0, a1] radians of a missing slice (0 = right, clockwise).
// Candied fruit, sugar and almond flakes are fixed by hash. o.plain: a medieval rosco (no fruit, a few seeds).
export function roscon(c, x, y, rx, ry, t, o = {}) {
  const { gap = null, plain = false, depth = .32 } = o;
  const hole = .42, th = ry * depth;
  at(c, x, y, 0, 1, 1, () => {
    shadow(c, 0, th + ry * .7, rx * 1.05, .22);
    c.save();
    if (gap) { c.beginPath(); c.rect(-rx * 1.4, -ry * 2, rx * 2.8, ry * 4 + th * 2); c.moveTo(0, 0); c.lineTo(Math.cos(gap[0]) * rx * 2, Math.sin(gap[0]) * ry * 2); c.lineTo(Math.cos((gap[0] + gap[1]) / 2) * rx * 3, Math.sin((gap[0] + gap[1]) / 2) * ry * 3); c.lineTo(Math.cos(gap[1]) * rx * 2, Math.sin(gap[1]) * ry * 2); c.closePath(); c.clip('evenodd'); }
    // side wall (the lower ellipse), then the top
    oval(c, 0, th, rx, ry, CRUST_D, 9);
    c.fillStyle = CRUST_D; c.fillRect(-rx + 4, 0, rx * 2 - 8, th);
    line(c, [[-rx, 0], [-rx, th]], 9); line(c, [[rx, 0], [rx, th]], 9);
    const g = c.createRadialGradient(0, -ry * .3, rx * .2, 0, 0, rx); g.addColorStop(0, '#f0a860'); g.addColorStop(1, CRUST);
    ell(c, 0, 0, rx, ry); c.fillStyle = g; c.fill(); c.lineWidth = 9; c.strokeStyle = INK; c.stroke();
    // the hole
    oval(c, 0, 0 + th * .15, rx * hole, ry * hole, plain ? '#8a5a3a' : '#c79a6a', 8);
    oval(c, 0, th * .55, rx * hole * .92, ry * hole * .7, 'rgba(60,30,20,.35)');
    // toppings around the ring
    const n = plain ? 0 : 14;
    if (!plain) for (let i = 0; i < 46; i++) { const a = hash(i * 3.3) * TAU, r = lerp(hole + .1, .92, hash(i * 5.1)); oval(c, Math.cos(a) * rx * r, Math.sin(a) * ry * r, 9, 6, SUGAR, 0, a); }
    for (let i = 0; i < n; i++) {
      const a = (i / n) * TAU + .2, r = .7, px = Math.cos(a) * rx * r, py = Math.sin(a) * ry * r, k = i % 3;
      const cl = ['#e0384a', '#3fae5a', '#f39a2c'][k];
      at(c, px, py, a, 1, 1, () => { if (k === 1) box(c, -26, -10, 52, 20, 8, cl, 5); else oval(c, 0, 0, 22, 14, cl, 5); oval(c, -6, -4, 6, 3, 'rgba(255,255,255,.7)'); });
    }
    if (plain) for (let i = 0; i < 24; i++) { const a = hash(i * 2.1) * TAU, r = lerp(hole + .12, .9, hash(i * 4.7)); oval(c, Math.cos(a) * rx * r, Math.sin(a) * ry * r, 6, 3.5, '#f6e2b0', 0, a); }
    c.restore();
  });
}
// A slice of roscón seen from the side: a wedge with crust on top and crumb inside. Origin at the bottom centre; about 300 × 200.
// o.bean: 0..1 shows the bean peeking out of the crumb; o.figurine: a tiny figurine peeking instead.
export function slice(c, x, y, s, t, o = {}) {
  const { bean: bk = 0, rot = 0, plain = false } = o;
  at(c, x, y, rot, s, s, () => {
    shadow(c, 0, 4, 170, .25);
    round(c, [[-150, 0], [-140, -110], [-100, -170], [0, -196], [100, -170], [140, -110], [150, 0]], CRUMB, 9);
    c.save(); c.beginPath(); blob(c, [[-150, 0], [-140, -110], [-100, -170], [0, -196], [100, -170], [140, -110], [150, 0]]); c.clip();
    for (let i = 0; i < 16; i++) oval(c, (hash(i * 2.3) - .5) * 260, -20 - hash(i * 4.1) * 150, 6 + 8 * hash(i), 4 + 5 * hash(i + 1), 'rgba(190,140,70,.4)');
    c.beginPath(); c.moveTo(-160, -120); c.quadraticCurveTo(-120, -200, 0, -210); c.quadraticCurveTo(120, -200, 160, -120); c.lineTo(160, -150); c.lineTo(160, -260); c.lineTo(-160, -260); c.closePath(); c.fillStyle = CRUST; c.fill();
    curve(c, [-150, -112], [-100, -186], [0, -192], 7, CRUST_D); curve(c, [0, -192], [100, -186], [150, -112], 7, CRUST_D);
    c.restore();
    if (!plain) { [[-70, -168, '#e0384a'], [20, -192, '#3fae5a'], [96, -160, '#f39a2c']].forEach(([px, py, cl]) => oval(c, px, py, 22, 13, cl, 5)); for (let i = 0; i < 9; i++) oval(c, -120 + i * 30, -150 - 40 * Math.sin(i / 8 * Math.PI), 7, 4, SUGAR); }
    if (bk > 0) at(c, 30, -70, -.2, .42 * bk, .42 * bk, () => bean(c, 0, 0, 1, t, { mood: 'wow' }));
  });
}
// Giant cross-section of the ring (the X-ray reveal): an arch of crumb under a crust, with the bean inside at o.bx (−1..1).
// Centred at (x, y) = the middle of the base; w × h. o.k: 0..1 how far the cut opens (a white flash line before).
export function crossSection(c, x, y, w, h, t, o = {}) {
  const { bx = .25, beanK = 1, mood = 'wow', plain = false } = o;
  const P = [[-w / 2, 0], [-w / 2 + 20, -h * .55], [-w * .3, -h * .92], [0, -h], [w * .3, -h * .92], [w / 2 - 20, -h * .55], [w / 2, 0]];
  at(c, x, y, 0, 1, 1, () => {
    shadow(c, 0, 8, w * .55, .25);
    round(c, P, CRUMB, 10);
    c.save(); c.beginPath(); blob(c, P); c.clip();
    for (let i = 0; i < 40; i++) oval(c, (hash(i * 1.9) - .5) * w * .9, -h * .08 - hash(i * 3.7) * h * .75, 8 + 18 * hash(i), 5 + 11 * hash(i + 2), 'rgba(190,140,70,.35)', 0, hash(i + 4));
    c.beginPath(); blob(c, P.map(([px, py]) => [px * 1.02, py * 1.02 + 0])); c.lineWidth = h * .17; c.strokeStyle = CRUST; c.stroke();
    c.restore();
    round(c, P, 'rgba(0,0,0,0)', 10);
    if (!plain) { for (let i = 0; i < 5; i++) { const u = .15 + i * .175, px = lerp(-w * .42, w * .42, u), py = -h * (.62 + .36 * Math.sin(u * Math.PI)); oval(c, px, py, 34, 20, ['#e0384a', '#3fae5a', '#f39a2c'][i % 3], 6, (u - .5) * .8); } for (let i = 0; i < 14; i++) { const u = hash(i * 7.7), px = lerp(-w * .45, w * .45, u); oval(c, px, -h * (.6 + .38 * Math.sin(u * Math.PI)) - 8, 9, 5, SUGAR); } }
    if (beanK > 0) {
      const g = c.createRadialGradient(bx * w * .4, -h * .42, 10, bx * w * .4, -h * .42, 190 * beanK); g.addColorStop(0, 'rgba(255,240,160,.8)'); g.addColorStop(1, 'rgba(255,240,160,0)');
      c.fillStyle = g; c.fillRect(bx * w * .4 - 200, -h * .42 - 200, 400, 400);
      bean(c, bx * w * .4, -h * .42, .9 * beanK, t, { mood });
    }
  });
}

// ---------- a generic porcelain figurine (a tiny glazed king figure; no commercial design) ----------
export function figurine(c, x, y, s, t, o = {}) {
  const { crown: cr = 0, mood = 'happy' } = o;
  at(c, x, y, 0, s, s, () => {
    shadow(c, 0, 2, 70, .25);
    round(c, [[-52, 0], [-44, -80], [-26, -120], [26, -120], [44, -80], [52, 0]], '#fbfbff', 7);
    curve(c, [-40, -30], [0, -16], [40, -30], 6, '#3f6fd0'); for (let i = 0; i < 3; i++) oval(c, -24 + i * 24, -60, 6, 6, '#3f6fd0');
    oval(c, 0, -160, 46, 46, '#fbfbff', 7);
    oval(c, -18, -178, 10, 6, 'rgba(255,255,255,1)', 0, -.5);
    face(c, 0, -156, mood, t, .62);
    if (cr > 0) paperCrown(c, 0, -194, .5 * cr, .06);
  });
}

// ---------- people ----------
// A cartoon person, feet at (x, y). Adult about 780 px tall at s = 1; o.child: about 560 px with a bigger head.
// o.top / o.top2: tunic colours; o.skin, o.hair; o.hat: none | paper | gold | hood | cap; o.cape: 0..1 a red royal cape.
// o.arms: down | up | hold | eat | point | cheer | serve. o.mood as in face(). o.cut: draw only above this y (for people behind tables).
export function person(c, o = {}) {
  const { x = 0, y = 0, s = 1, t = 0, child = false, top = '#3a6ec8', top2 = '#2a52a0', skin = '#f1c09a', hair = '#7a3e22', hat = 'none', hatK = 1, cape = 0,
    arms = 'down', mood = 'happy', look = 0, flip = false, beard = false, ph = 0, patch = false, hairStyle = 'short' } = o;
  const k = child ? .72 : 1, hs = child ? 1.12 : 1, bob = 4 * Math.sin(t * 2 + ph);
  at(c, x, y, 0, flip ? -s : s, s, () => {
    shadow(c, 0, 4, 120 * k, .24);
    at(c, 0, 0, 0, k, k, () => {
      for (const sd of [-1, 1]) { limb(c, [[sd * 40, -300], [sd * 44, -150], [sd * 46, -30]], 40, top2); box(c, sd * 46 - 34, -36, 68, 36, 14, '#5a3420', 6); }
      at(c, 0, bob, 0, 1, 1, () => {
        const sh = sd => [sd * 86, -540];
        const P = {
          down: sd => [[sd * 120, -420], [sd * 118, -300]],
          up: sd => [[sd * 160, -600], [sd * 150, -740]],
          hold: sd => [[sd * 118, -420], [sd * 40, -400]],
          eat: sd => sd > 0 ? [[130, -440], [60, -560 + 20 * Math.abs(Math.sin(t * 6 + ph))]] : [[-120, -420], [-118, -300]],
          point: sd => sd > 0 ? [[180, -560], [260, -640]] : [[-120, -420], [-118, -300]],
          cheer: sd => sd > 0 ? [[170, -600], [170 + 16 * Math.sin(t * 8 + ph), -760]] : [[-120, -420], [-118, -300]],
          serve: sd => [[sd * 150, -460], [sd * 130, -420]],
        }[arms];
        const arm = sd => { const [e, hd] = P(sd); limb(c, [sh(sd), e, hd], 40, top); oval(c, hd[0], hd[1], 24, 24, skin, 6); return hd; };
        if (cape > 0) { c.save(); c.globalAlpha = clamp(cape * 2); round(c, [[-96, -560], [0, -590], [96, -560], [170 * cape + 30, -40], [0, -30 - 10 * Math.sin(t * 3)], [-170 * cape - 30, -40]], '#c8303e', 9); c.restore(); }
        arm(-1);
        round(c, [[-86, -560], [0, -580], [86, -560], [110, -320], [120, -250], [0, -240], [-120, -250], [-110, -320]], top, 9);
        line(c, [[-104, -300], [104, -300]], 12, top2);
        if (patch) box(c, 20, -460, 44, 40, 6, '#c8a878', 5);
        if (cape > 0) { c.save(); c.globalAlpha = clamp(cape * 2); round(c, [[-100, -566], [0, -540], [100, -566], [96, -520], [0, -500], [-96, -520]], '#fbf6ee', 7); for (let i = 0; i < 5; i++) oval(c, -72 + i * 36, -526 + Math.abs(i - 2) * -6, 5, 7, INK); c.restore(); }
        at(c, 0, -650, .04 * Math.sin(t * 1.6 + ph), hs, hs, () => {
          oval(c, -70, 4, 14, 20, skin, 6); oval(c, 70, 4, 14, 20, skin, 6);
          oval(c, 0, 0, 72, 80, skin, 9);
          if (beard) round(c, [[-66, 0], [-60, 64], [-30, 104], [0, 112], [30, 104], [60, 64], [66, 0], [30, 44], [-30, 44]], hair, 8);
          face(c, look * 12, 4, mood, t + ph, 1);
          if (hairStyle === 'long') round(c, [[-80, 60], [-84, -40], [-50, -84], [0, -92], [50, -84], [84, -40], [80, 60], [62, 10], [50, -50], [0, -58], [-50, -50], [-62, 10]], hair, 7);
          else round(c, [[-74, -10], [-68, -62], [-20, -90], [30, -88], [68, -62], [74, -10], [48, -50], [10, -40], [-30, -54]], hair, 7);
          if (hat === 'hood') round(c, [[-84, 30], [-86, -60], [-40, -104], [40, -104], [86, -60], [84, 30], [60, -40], [0, -64], [-60, -40]], '#8a6a4a', 8);
          if (hat === 'cap') round(c, [[-76, -36], [-60, -92], [0, -110], [60, -92], [76, -36]], '#d8434f', 8);
          if (hat === 'paper') paperCrown(c, 0, -60, .92 * hatK, -.05);
          if (hat === 'gold') goldCrown(c, 0, -60, .9 * hatK, 0);
        });
        arm(1);
      });
    });
  });
}

// ---------- worlds ----------
// The home kitchen: warm tiled wall, a window with winter daylight, a shelf, and a big wooden table top from tableY down.
export function kitchen(c, t, o = {}) {
  const { tableY = 1080, warm = 0 } = o;
  backdrop(c, '#f6d9a8', '#eec088');
  c.save(); c.globalAlpha = .5; for (let r = 0; r < 12; r++) for (let q = 0; q < 8; q++) if ((r + q) % 2) box(c, q * 140, r * 110, 140, 110, 0, '#f2cc94', 0); c.restore();
  for (let r = 0; r < 12; r++) line(c, [[0, r * 110], [W, r * 110]], 3, 'rgba(160,110,60,.25)');
  // window
  box(c, 640, 170, 340, 420, 20, '#bfe3f6', 9);
  const g = c.createLinearGradient(0, 170, 0, 590); g.addColorStop(0, '#9fd2f0'); g.addColorStop(1, '#eaf6ff'); c.fillStyle = g; c.fillRect(650, 180, 320, 400);
  for (let i = 0; i < 12; i++) { const yy = 180 + ((t * 40 + hash(i) * 400) % 400); oval(c, 660 + hash(i * 3) * 300, yy, 6, 6, '#fff'); }
  line(c, [[810, 170], [810, 590]], 9); line(c, [[640, 380], [980, 380]], 9); box(c, 640, 170, 340, 420, 20, 'rgba(0,0,0,0)', 9);
  box(c, 620, 584, 380, 30, 8, '#fbf6ee', 7);
  // shelf with jars
  box(c, 60, 380, 420, 24, 6, WOOD, 7);
  [[110, '#e0805a'], [200, '#3fa86a'], [300, '#f0c060'], [400, '#d8434f']].forEach(([px, cl], i) => { box(c, px - 34, 380 - 90 - i % 2 * 14, 68, 90 + i % 2 * 14, 14, 'rgba(255,255,255,.55)', 6); box(c, px - 28, 380 - 60, 56, 54, 10, cl, 0); box(c, px - 38, 380 - 104 - i % 2 * 14, 76, 22, 8, WOOD_D, 5); });
  // the table top
  const tg = c.createLinearGradient(0, tableY, 0, H); tg.addColorStop(0, '#b06a3a'); tg.addColorStop(1, '#5a2e18'); c.fillStyle = tg; c.fillRect(0, tableY, W, H - tableY);
  line(c, [[0, tableY], [W, tableY]], 10);
  c.save(); c.globalAlpha = .22; for (let i = 0; i < 6; i++) curve(c, [0, tableY + 40 + i * 70], [CX, tableY + 30 + i * 70 + 20 * Math.sin(i)], [W, tableY + 46 + i * 70], 5, '#3a1a0a'); c.restore();
  if (warm > 0) { c.fillStyle = `rgba(255,170,80,${(.18 * warm).toFixed(3)})`; c.fillRect(0, 0, W, H); }
}
// A plate seen in perspective, centred at (x, y).
export function plate(c, x, y, rx, ry) { oval(c, x, y + 8, rx, ry, '#d8d0c8', 8); oval(c, x, y, rx, ry, '#fbf8f2', 8); oval(c, x, y, rx * .72, ry * .72, 'rgba(200,190,180,.35)'); }

// Medieval hall: stone blocks, two arched windows, hanging banners (plain, no arms), flickering torches. Floor/table from floorY.
export function hall(c, t, o = {}) {
  const { floorY = 1150, banners = [RED, GOLD] } = o;
  backdrop(c, '#8a6a58', '#5a3e36');
  for (let r = 0; r < 14; r++) for (let q = -1; q < 6; q++) { const bx = q * 220 + (r % 2) * 110, by = r * 96; box(c, bx + 4, by + 4, 212, 88, 10, r % 3 ? '#9a7a64' : '#a6856c', 0); }
  c.save(); c.globalAlpha = .4; for (let r = 0; r < 14; r++) line(c, [[0, r * 96], [W, r * 96]], 4, '#4a3028'); c.restore();
  for (const wx of [250, 830]) { c.beginPath(); c.moveTo(wx - 70, 620); c.lineTo(wx - 70, 360); c.arc(wx, 360, 70, Math.PI, TAU); c.lineTo(wx + 70, 620); c.closePath(); ink(c, '#f8d88a', 9); line(c, [[wx, 300], [wx, 620]], 7); line(c, [[wx - 70, 470], [wx + 70, 470]], 7); }
  banners.forEach((cl, i) => { const bx = [540, 540][i] + (i ? 0 : 0); if (i) return; at(c, bx, 230, 0, 1, 1, () => { const sw = 8 * Math.sin(t * 1.4); shape(c, [[-90, 0], [90, 0], [90 + sw, 330], [0 + sw, 270], [-90 + sw, 330]], cl, 9); shape(c, [[-30, 90], [30, 90], [30 + sw * .5, 170], [-30 + sw * .5, 170]], banners[1], 6); }); line(c, [[400, 230], [680, 230]], 12, WOOD_D); });
  for (const tx of [90, 990]) { box(c, tx - 16, 640, 32, 110, 6, WOOD_D, 6); const f = 1 + .12 * Math.sin(t * 13 + tx); round(c, [[tx - 26, 640], [tx - 20 * f, 590], [tx, 540 - 20 * f], [tx + 20 * f, 590], [tx + 26, 640]], '#ffb43c', 6); round(c, [[tx - 12, 636], [tx, 590 - 8 * f], [tx + 12, 636]], '#fff0a0', 0); const g = c.createRadialGradient(tx, 600, 10, tx, 600, 260); g.addColorStop(0, 'rgba(255,200,120,.35)'); g.addColorStop(1, 'rgba(255,200,120,0)'); c.fillStyle = g; c.fillRect(tx - 260, 340, 520, 520); }
  c.fillStyle = '#4a3028'; c.fillRect(0, floorY, W, H - floorY); line(c, [[0, floorY], [W, floorY]], 9);
}
// A long wooden table seen from the front, top edge at y.
export function longTable(c, y, cloth = '#f4ead2') {
  box(c, -20, y, W + 40, 60, 10, cloth, 9);
  c.save(); c.globalAlpha = .35; for (let i = 0; i < 12; i++) line(c, [[i * 100, y + 8], [i * 100 + 30, y + 56]], 4, '#c8b088'); c.restore();
  box(c, -20, y + 56, W + 40, 260, 0, WOOD, 9);
  for (const lx of [100, 980]) box(c, lx - 26, y + 60, 52, 260, 6, WOOD_D, 7);
}
export function goblet(c, x, y, s = 1) { at(c, x, y, 0, s, s, () => { shape(c, [[-28, -110], [28, -110], [16, -60], [-16, -60]], '#e0a83a', 6); line(c, [[0, -60], [0, -16]], 10, INK); line(c, [[0, -60], [0, -16]], 4, '#e0a83a'); oval(c, 0, -10, 26, 8, '#e0a83a', 6); oval(c, 0, -108, 26, 6, '#8a2a3a', 0); }); }
export function candle(c, x, y, t, s = 1) { at(c, x, y, 0, s, s, () => { box(c, -14, -100, 28, 100, 6, '#fff3d8', 6); const f = 1 + .15 * Math.sin(t * 11 + x); round(c, [[-12, -102], [0, -140 * f], [12, -102]], '#ffb43c', 5); }); }
// A flat Epiphany cake (old style, no ring): golden top with a scored leaf pattern. Centred at (x, y).
export function flatCake(c, x, y, rx, ry, o = {}) {
  const { gap = 0 } = o;
  at(c, x, y, 0, 1, 1, () => {
    oval(c, 0, ry * .3, rx, ry, CRUST_D, 8); c.fillStyle = CRUST_D; c.fillRect(-rx + 4, 0, rx * 2 - 8, ry * .3); line(c, [[-rx, 0], [-rx, ry * .3]], 8); line(c, [[rx, 0], [rx, ry * .3]], 8);
    oval(c, 0, 0, rx, ry, '#eaa04a', 8);
    c.save(); ell(c, 0, 0, rx * .92, ry * .92); c.clip(); for (let i = -4; i <= 4; i++) curve(c, [i * rx * .25 - rx * .4, -ry], [i * rx * .25, 0], [i * rx * .25 - rx * .4, ry], 5, 'rgba(150,80,30,.45)'); c.restore();
    if (gap > 0) { c.beginPath(); c.moveTo(0, 0); c.ellipse(0, 0, rx, ry, 0, -.5 * gap, .5 * gap); c.closePath(); c.fillStyle = '#f4ead2'; c.fill(); line(c, [[0, 0], [rx * Math.cos(.5 * gap), ry * Math.sin(.5 * gap)]], 7); line(c, [[0, 0], [rx * Math.cos(-.5 * gap), ry * Math.sin(-.5 * gap)]], 7); }
  });
}

// Outdoor medieval day: warm sky, sun, drifting clouds, two hill layers, ground from y.
export function countryside(c, t, o = {}) {
  const { ground = 1180 } = o;
  const g = c.createLinearGradient(0, 0, 0, ground); g.addColorStop(0, '#7ec0e8'); g.addColorStop(.7, '#f8d8a0'); g.addColorStop(1, '#f6b878'); c.fillStyle = g; c.fillRect(0, 0, W, ground);
  const sg = c.createRadialGradient(860, 260, 20, 860, 260, 260); sg.addColorStop(0, 'rgba(255,246,200,.95)'); sg.addColorStop(1, 'rgba(255,230,160,0)'); c.fillStyle = sg; c.fillRect(560, 0, 520, 560); oval(c, 860, 260, 70, 70, '#fff2b8', 7);
  for (let i = 0; i < 4; i++) { const cx = ((hash(i) * 1400 + t * (14 + 8 * i)) % 1500) - 200, cy = 140 + i * 110; round(c, [[cx - 90, cy + 20], [cx - 60, cy - 24], [cx, cy - 40], [cx + 60, cy - 26], [cx + 96, cy + 20]], '#fffaf0', 6); }
  round(c, [[-200, ground - 200], [200, ground - 360], [600, ground - 260], [1000, ground - 380], [1300, ground - 220], [1300, ground + 40], [-200, ground + 40]], '#b8a26a', 8);
  round(c, [[-200, ground - 60], [300, ground - 180], [760, ground - 110], [1300, ground - 200], [1300, ground + 40], [-200, ground + 40]], '#8ea85a', 8);
  c.fillStyle = '#7a9048'; c.fillRect(0, ground, W, H - ground); line(c, [[0, ground], [W, ground]], 8);
}
// A generic castle (no real building): curtain wall with a gate, two tall towers with pointed roofs, a square keep. Base at (x, y).
export function castle(c, x, y, s, t, o = {}) {
  const { flags = [RED, GOLD] } = o;
  at(c, x, y, 0, s, s, () => {
    const merlons = (x0, x1, yy, h = 36, w = 40) => { for (let mx = x0; mx < x1 - 4; mx += w * 1.6) box(c, mx, yy - h, w, h + 6, 4, STONE, 6); };
    // keep
    merlons(-120, 120, -560); box(c, -120, -560, 240, 560, 6, STONE, 9);
    // towers
    for (const sd of [-1, 1]) {
      const tx = sd * 250, th = sd < 0 ? 700 : 640;
      box(c, tx - 80, -th, 160, th, 6, STONE, 9);
      shape(c, [[tx - 100, -th], [tx, -th - 230], [tx + 100, -th]], '#5a6a9a', 9);
      line(c, [[tx, -th - 230], [tx, -th - 320]], 7);
      const sw = 14 * Math.sin(t * 4 + sd);
      shape(c, [[tx, -th - 320], [tx + 100, -th - 296 + sw], [tx, -th - 270]], flags[sd < 0 ? 0 : 1], 6);
      for (let i = 0; i < 2; i++) { const wy = -th + 120 + i * 180; c.beginPath(); c.moveTo(tx - 18, wy + 60); c.lineTo(tx - 18, wy); c.arc(tx, wy, 18, Math.PI, TAU); c.lineTo(tx + 18, wy + 60); c.closePath(); ink(c, '#3a2a3a', 5); }
    }
    // curtain wall and gate
    merlons(-340, 340, -260); box(c, -340, -260, 680, 260, 6, STONE_D, 9);
    c.beginPath(); c.moveTo(-70, 0); c.lineTo(-70, -120); c.arc(0, -120, 70, Math.PI, TAU); c.lineTo(70, 0); c.closePath(); ink(c, '#4a3028', 8);
    for (let i = 0; i < 4; i++) line(c, [[-50 + i * 34, -170], [-50 + i * 34, 0]], 5, '#2a1a1a');
    c.save(); c.globalAlpha = .25; for (let i = 0; i < 18; i++) box(c, -320 + hash(i) * 600, -240 + hash(i + 3) * 200, 50, 24, 4, '#a07848', 0); c.restore();
  });
}
// Bunting between two points, sagging; little flags swing with t.
export function bunting(c, a, b, sag, t, cols = [RED, GOLD, '#3f8ad0', '#3fa86a']) {
  const P = u => [lerp(a[0], b[0], u), lerp(a[1], b[1], u) + sag * Math.sin(u * Math.PI)];
  c.beginPath(); for (let i = 0; i <= 30; i++) { const p = P(i / 30); i ? c.lineTo(...p) : c.moveTo(...p); } stroke(c, INK, 5);
  for (let i = 1; i < 12; i++) { const [px, py] = P(i / 12), sw = 6 * Math.sin(t * 3 + i); shape(c, [[px - 26, py], [px + 26, py], [px + sw, py + 56]], cols[i % cols.length], 5); }
}
// A town square: house fronts with balconies, warm walls. Ground from y.
export function townSquare(c, t, o = {}) {
  const { ground = 1180 } = o;
  backdrop(c, '#8ac8ee', '#f8e0b0');
  const fr = [[-40, 300, 640, '#f2d6a8'], [250, 280, 720, '#e8b890'], [520, 300, 600, '#f4e0c0'], [810, 310, 700, '#e8c08a']];
  fr.forEach(([hx, w, h, cl], i) => {
    box(c, hx, ground - h, w, h + 10, 4, cl, 9);
    shape(c, [[hx - 20, ground - h], [hx + w / 2, ground - h - 70], [hx + w + 20, ground - h]], '#b8563a', 8);
    for (let r = 0; r < 2; r++) for (let q = 0; q < 2; q++) { const wx = hx + 50 + q * (w - 150), wy = ground - h + 80 + r * 200; box(c, wx, wy, 60, 100, 6, '#6aa0c8', 6); if (r === 0) { box(c, wx - 16, wy + 96, 92, 14, 4, '#3a2a2a', 4); for (let j = 0; j < 4; j++) line(c, [[wx - 10 + j * 26, wy + 108], [wx - 10 + j * 26, wy + 140]], 4); line(c, [[wx - 16, wy + 140], [wx + 76, wy + 140]], 5); } }
  });
  c.fillStyle = '#c8a070'; c.fillRect(0, ground, W, H - ground); line(c, [[0, ground], [W, ground]], 8);
  c.save(); c.globalAlpha = .25; for (let r = 0; r < 6; r++) for (let q = 0; q < 10; q++) box(c, q * 120 + (r % 2) * 60, ground + 20 + r * 70, 110, 60, 8, '#8a6a4a', 0); c.restore();
}
// The shield used to raise the child (a plain red disc with a gold rim; no coat of arms). Centre at (x, y).
export function shield(c, x, y, rx, ry) { oval(c, x, y + 14, rx, ry, '#8a2a30', 8); oval(c, x, y, rx, ry, '#c8303e', 8); oval(c, x, y, rx * .86, ry * .8, 'rgba(0,0,0,0)', 0); ell(c, x, y, rx * .86, ry * .8); c.lineWidth = 10; c.strokeStyle = GOLD; c.stroke(); }

// A schematic map of Navarre on parchment: an invented, simplified outline, a river and the Pyrenees as zigzags. (x, y) top-left.
export const TOWNS = { pamplona: [560, 610], estella: [400, 760], olite: [590, 860], tudela: [640, 1120] };
export function navarraMap(c, t) {
  box(c, 110, 300, 860, 960, 30, '#f4e2b8', 9);
  c.save(); c.beginPath(); c.roundRect(110, 300, 860, 960, 30); c.clip();
  for (let i = 0; i < 18; i++) oval(c, 110 + hash(i) * 860, 300 + hash(i + 2) * 960, 40 + 60 * hash(i + 4), 26 + 30 * hash(i + 6), 'rgba(190,140,80,.13)');
  round(c, [[300, 470], [470, 420], [640, 440], [820, 470], [880, 560], [760, 640], [700, 760], [690, 900], [760, 1040], [720, 1190], [620, 1210], [560, 1080], [480, 960], [330, 880], [260, 760], [270, 600]], '#f8e8c0', 8);
  for (let i = 0; i < 6; i++) { const mx = 420 + i * 80, my = 480 + 10 * Math.sin(i * 1.7); shape(c, [[mx - 40, my + 26], [mx, my - 40], [mx + 40, my + 26]], '#c8a878', 5); shape(c, [[mx - 13, my - 20], [mx, my - 40], [mx + 13, my - 20]], '#fbf6ee', 0); }
  curve(c, [400, 1100], [560, 1060], [740, 1180], 12, '#7ab0d8');
  c.restore();
  box(c, 110, 300, 860, 960, 30, 'rgba(0,0,0,0)', 9);
}

// ---------- shop and bills ----------
// A generic bakery window (no name): striped awning, wooden frame, a shelf. Glass area returned for content.
export function bakery(c, t) {
  backdrop(c, '#f0c890', '#c88a5a');
  c.save(); c.globalAlpha = .35; for (let r = 0; r < 20; r++) for (let q = 0; q < 6; q++) box(c, q * 200 + (r % 2) * 100, r * 70, 190, 60, 8, '#e8b880', 0); c.restore();
  box(c, 70, 330, 940, 860, 20, '#6e3a1e', 10);
  const g = c.createLinearGradient(0, 360, 0, 1160); g.addColorStop(0, '#fff2d8'); g.addColorStop(1, '#f8d8a8'); box(c, 110, 370, 860, 780, 12, g, 8);
  c.save(); c.globalAlpha = .45; shape(c, [[180, 380], [300, 380], [180, 600]], '#ffffff', 0); shape(c, [[340, 380], [380, 380], [200, 760], [180, 760]], '#ffffff', 0); c.restore();
  for (let i = 0; i < 8; i++) { const x0 = 40 + i * 125; shape(c, [[x0, 210], [x0 + 125, 210], [x0 + 125, 320], [x0 + 62, 360], [x0, 320]], i % 2 ? '#fbf6ee' : RED, 7); }
  box(c, 20, 180, W - 40, 40, 10, '#8a2a30', 8);
  box(c, 110, 1000, 860, 28, 6, WOOD, 7);
}
// A shop receipt hanging/unrolling: top at (x, y), width w, visible length len. Zigzag bottom. No prices.
export function receipt(c, x, y, w, len, rot = 0) {
  if (len <= 4) return;
  at(c, x, y, rot, 1, 1, () => {
    const n = 10, zz = []; for (let i = 0; i <= n; i++) zz.push([w / 2 - i * w / n, len + (i % 2 ? 14 : 0)]);
    shape(c, [[-w / 2, 0], [w / 2, 0], ...zz], '#fffdf6', 7);
    c.save(); c.beginPath(); c.rect(-w / 2, 0, w, len); c.clip();
    text(c, 'TICKET', 0, 50, 46, { lw: 0, fill: INK });
    for (let i = 0; i < 6; i++) line(c, [[-w / 2 + 30, 110 + i * 46], [w / 2 - 30 - 60 * hash(i), 110 + i * 46]], 8, 'rgba(60,40,60,.3)');
    text(c, 'ROSCÓN', -w / 2 + 30, 420, 44, { lw: 0, fill: INK, align: 'left' });
    line(c, [[-w / 2 + 24, 470], [w / 2 - 24, 470]], 5, 'rgba(60,40,60,.5)');
    text(c, 'TOTAL', -w / 2 + 30, 520, 54, { lw: 0, fill: RED, align: 'left' });
    c.restore();
  });
}
export function coin(c, x, y, s = 1, rot = 0) { at(c, x, y, rot, s, s, () => { oval(c, 0, 6, 44, 44, '#c88a20', 7); oval(c, 0, 0, 44, 44, '#f6c84a', 7); oval(c, 0, 0, 30, 30, 'rgba(0,0,0,0)', 0); ell(c, 0, 0, 30, 30); c.lineWidth = 5; c.strokeStyle = '#c88a20'; c.stroke(); sparkle(c, -12, -12, 10, '#fff8d0'); }); }
