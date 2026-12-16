// "Avisaron de un objeto en órbita… y sonó Jingle Bells": cast and props. Same house style as the other videos (thick ink outlines,
// flat warm colours, cartoon faces), in a new world: a night-blue orbit over a snowy winter Earth, a 1960s mission-control room with
// teal consoles, and a cramped grey capsule cabin with a warm glow. Red and gold are kept for the Christmas instruments.
// The astronauts, controllers and capsules are generic drawings of our own: no names, no flags, no NASA logo, no mission patch,
// no likeness. The harmonica and bells are drawn from the museum catalogue dimensions (not traced from photos) and carry no lettering.
// Every function is a pure function of its arguments (and t). No Math.random, no state between frames.
import { W, H, CX, TAU, INK, at, blob, clamp, ell, hash, ink, lerp, shadow, spline, text } from '/src/stage/engine.js';

export const CREAM = '#fff5db', GOLD = '#ffc65e', RED = '#e0574f', RED2 = '#a8323a', GREEN = '#6cc46a', MINT = '#8ff0c8';
export const SILVER = '#dfe5ee', SILVER2 = '#9aa6b8', SUIT = '#f4f4f0', SUIT2 = '#c9ccd4', TEAL = '#3f7f86', TEAL2 = '#2c5d63', SKY = '#9fd8ff';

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
export function backdrop(c, top, bottom) {
  const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, top); g.addColorStop(1, bottom); c.fillStyle = g; c.fillRect(0, 0, W, H);
}
export function rays(c, x, y, t, col = 'rgba(255,240,200,.16)', n = 14) {
  c.save(); c.fillStyle = col;
  for (let i = 0; i < n; i++) { const a = i / n * TAU + t * .08; c.beginPath(); c.moveTo(x, y); c.arc(x, y, 1800, a, a + TAU / n / 2); c.closePath(); c.fill(); }
  c.restore();
}
// Falling snow: flake i starts at a hashed x and phase; y wraps with t.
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

// ---------- space ----------
export function space(c, t = 0, o = {}) {
  const { n = 90 } = o;
  backdrop(c, '#0b1230', '#1f2a5e');
  for (let i = 0; i < n; i++) {
    const x = W * hash(i * 7 + 1), y = H * hash(i * 7 + 3), tw = .55 + .45 * Math.sin(t * (1.2 + 2 * hash(i + 5)) + TAU * hash(i * 3)), r = (2 + 6 * hash(i * 7 + 5) ** 3) * tw;
    if (i % 7 === 0) sparkle(c, x, y, r * 2.4, '#fff1c8'); else oval(c, x, y, r * .6, r * .6, i % 3 ? '#fff1c8' : '#bcd0ff');
  }
}
// Continents in "longitude" units 0..100 (wrapping) and latitude -50..50 (north is negative). Cartoon shapes, not a map.
const LANDS = [
  [[8, -38], [22, -44], [30, -34], [26, -18], [18, -8], [12, -20]],
  [[20, 2], [28, 6], [27, 26], [21, 40], [17, 20]],
  [[44, -40], [62, -46], [80, -40], [76, -24], [60, -18], [52, -26], [46, -24]],
  [[50, -12], [60, -10], [63, 8], [57, 28], [51, 14], [47, -2]],
  [[78, 16], [90, 14], [92, 28], [80, 30]],
];
// The Earth, a winter planet: blue sea, green land with snow in the north, a white polar cap, drifting clouds, a thin atmosphere.
// spin: longitude units per second.
export function earth(c, x, y, r, t = 0, o = {}) {
  const { spin = 1.2, glow = 1 } = o;
  if (glow) { const g = c.createRadialGradient(x, y, r * .96, x, y, r * 1.16); g.addColorStop(0, 'rgba(140,200,255,.5)'); g.addColorStop(1, 'rgba(140,200,255,0)'); c.fillStyle = g; c.fillRect(x - r * 1.2, y - r * 1.2, r * 2.4, r * 2.4); }
  oval(c, x, y, r, r, '#3f86d6', 0);
  c.save(); ell(c, x, y, r, r); c.clip();
  const P = (u, v) => { const lon = ((u + t * spin) % 100 + 100) % 100, ang = (lon / 100) * TAU, lat = v / 50 * Math.PI / 2.2; return [x + Math.sin(ang) * Math.cos(lat) * r * 1.05, y + Math.sin(lat) * r, Math.cos(ang)]; };
  for (const L of LANDS) for (const off of [0]) {
    const pts = L.map(([u, v]) => P(u + off, v));
    if (pts.some(p => p[2] < -.1)) continue; // on the far side
    c.beginPath(); blob(c, pts.map(p => [p[0], p[1]])); ink(c, '#6cbf6a', 5, '#2b5e7a');
    // snow on the northern part of the land
    c.save(); c.beginPath(); blob(c, pts.map(p => [p[0], p[1]])); c.clip(); c.fillStyle = '#f6fbff'; c.fillRect(x - r, y - r, 2 * r, r * .62); c.restore();
  }
  // polar cap
  oval(c, x, y - r * .99, r * .5, r * .1, '#f6fbff', 0);
  // clouds
  for (let i = 0; i < 7; i++) {
    const [cx, cy, z] = P(hash(i * 3.7) * 100 + t * .6, -30 + 60 * hash(i * 5.1));
    if (z < 0) continue;
    for (let k = 0; k < 3; k++) oval(c, cx + (k - 1) * r * .09, cy + (k % 2) * 6, r * .09, r * .04, 'rgba(255,255,255,.7)');
  }
  // night-side shading
  const sh = c.createRadialGradient(x - r * .35, y - r * .4, r * .2, x, y, r * 1.05); sh.addColorStop(0, 'rgba(255,255,255,.14)'); sh.addColorStop(.7, 'rgba(0,0,0,0)'); sh.addColorStop(1, 'rgba(10,20,60,.5)');
  c.fillStyle = sh; c.fillRect(x - r, y - r, 2 * r, 2 * r);
  c.restore();
  ell(c, x, y, r, r); stroke(c, INK, Math.max(6, Math.min(11, r * .02)));
}
// Radio arcs leaving (x, y) toward ang. a: 0..1 strength.
export function radio(c, x, y, t, a, o = {}) {
  const { ang = -Math.PI / 2, n = 3, speed = 1.4, len = 260, col = MINT, spread = .45 } = o;
  if (a <= 0) return;
  for (let i = 0; i < n; i++) {
    const k = ((t * speed + i / n) % 1), d = 30 + k * len;
    c.beginPath(); c.arc(x, y, d, ang - spread, ang + spread);
    c.lineCap = 'round'; c.lineWidth = 20; c.strokeStyle = `rgba(52,18,47,${a * (1 - k)})`; c.stroke();
    c.lineWidth = 9; c.strokeStyle = col; c.globalAlpha = a * (1 - k); c.stroke(); c.globalAlpha = 1;
  }
}

// ---------- the capsule (our own cone, nose to the right) ----------
// Origin: centre of the crew section. o.label: our own type on the hull. o.faces: little faces in the windows. o.glow: warm window light.
export function capsule(c, o = {}) {
  const { x = 0, y = 0, s = 1, rot = 0, t = 0, label = 'VI', faces = 0, glow = 1, flip = false, shake = 0 } = o;
  const sk = shake * Math.sin(t * 50) * 4;
  at(c, x + sk, y, rot, flip ? -s : s, s, () => {
    // rear module: white, wider at the back, with ribs
    shape(c, [[-250, -136], [-80, -96], [-80, 96], [-250, 136]], SUIT, 9);
    for (let i = 1; i < 5; i++) { const xx = lerp(-250, -80, i / 5), hh = lerp(136, 96, i / 5); line(c, [[xx, -hh + 8], [xx, hh - 8]], 3, SUIT2); }
    box(c, -262, -140, 20, 280, 6, SUIT2, 6);
    // crew section: dark cone
    shape(c, [[-80, -96], [100, -56], [100, 56], [-80, 96]], '#3b4150', 9);
    for (let i = 0; i < 6; i++) line(c, [[-60 + i * 30, -88 + i * 6.7], [-60 + i * 30, 88 - i * 6.7]], 2.5, 'rgba(255,255,255,.08)');
    // nose
    shape(c, [[100, -50], [190, -40], [190, 40], [100, 50]], '#30343f', 8);
    c.beginPath(); c.ellipse(192, 0, 22, 40, 0, -Math.PI / 2, Math.PI / 2); ink(c, '#30343f', 8);
    // antenna
    line(c, [[150, -42], [176, -100]], 5); oval(c, 176, -100, 7, 7, GOLD, 4);
    // two windows on the side
    for (const [wx, i] of [[-44, 0], [22, 1]]) {
      box(c, wx, -62, 52, 44, 12, glow ? '#ffd88a' : SKY, 6);
      if (faces) { oval(c, wx + 26, -36, 15, 15, '#f1c09a', 3); oval(c, wx + 21, -39, 2.6, 3.4, INK); oval(c, wx + 31, -39, 2.6, 3.4, INK); curve(c, [wx + 20, -31], [wx + 26, -25], [wx + 32, -31], 2.5); }
      line(c, [[wx + 8, -54], [wx + 20, -54]], 4, 'rgba(255,255,255,.8)');
    }
    if (label) text(c, label, 10, 38, 50, { fill: CREAM, lw: 0 });
  });
}

// ---------- the instruments ----------
// Harmonica: 4 x 1.3 x 1 cm in the catalogue, so about 3:1 here. Origin: centre. Length 300 at s = 1. No lettering.
export function harmonica(c, x, y, s, o = {}) {
  const { rot = 0, string = 0, shine = 0 } = o;
  at(c, x, y, rot, s, s, () => {
    if (string) { curve(c, [-150, 0], [-210, -120], [-120, -200], 4, '#fffaf0'); }
    // comb (wood) peeks between the plates
    box(c, -150, -16, 300, 32, 6, '#c8884a', 6);
    for (let i = 0; i < 4; i++) box(c, -112 + i * 64, -11, 32, 22, 4, '#4a2a2a', 0);
    // cover plates (nickel)
    for (const sy of [-1, 1]) {
      c.beginPath(); c.roundRect(-158, sy < 0 ? -50 : 16, 316, 34, 16); ink(c, SILVER, 7);
      line(c, [[-136, sy < 0 ? -40 : 26], [120, sy < 0 ? -40 : 26]], 4, 'rgba(255,255,255,.85)');
    }
    for (const sx of [-140, 140]) for (const sy of [-33, 33]) oval(c, sx, sy, 6, 6, SILVER2, 3);
    if (shine > 0) sparkle(c, 110, -46, 26 * shine, '#ffffff');
  });
}
// A jingle bell (sleigh-bell type), nickel-plated: origin centre, radius r.
export function jbell(c, x, y, r, rot = 0) {
  at(c, x, y, rot, 1, 1, () => {
    line(c, [[0, -r], [0, -r - r * .35]], r * .22, SILVER2);
    oval(c, 0, 0, r, r, SILVER, Math.max(4, r * .14));
    oval(c, -r * .32, -r * .36, r * .26, r * .18, 'rgba(255,255,255,.9)', 0, -.5);
    line(c, [[-r * .55, r * .25], [r * .55, r * .25]], Math.max(3, r * .12));
    oval(c, 0, r * .25, r * .16, r * .16, INK);
  });
}
// The bell set: a red strap with a handful of bells. shake: 0..1. Origin: top of the strap. Size about 8 x 8.5 at s = 1 → 260 px.
export function bells(c, x, y, s, o = {}) {
  const { t = 0, shake = 0, rot = 0, string = 0 } = o;
  at(c, x, y, rot, s, s, () => {
    if (string) curve(c, [0, -20], [-30, -110], [10, -190], 4, '#fffaf0');
    c.beginPath(); c.moveTo(-110, 10); c.quadraticCurveTo(0, 90, 110, 10); stroke(c, INK, 34); stroke(c, RED, 20);
    oval(c, 0, 0, 22, 22, GOLD, 6);
    const B = [[-92, 52], [-38, 98], [24, 102], [84, 60]];
    B.forEach(([bx, by], i) => {
      const jig = shake * Math.sin(t * 38 + i * 1.9);
      line(c, [[bx, by - 30], [bx + jig * 10, by]], 5, INK);
      jbell(c, bx + jig * 14, by + 30, 40, jig * .35);
    });
  });
}
// An eighth note (or a pair, beamed). Origin: the note head.
export function note(c, x, y, s, col = GOLD, o = {}) {
  const { pair = false, rot = 0 } = o;
  at(c, x, y, rot, s, s, () => {
    if (pair) {
      oval(c, 0, 0, 26, 19, col, 7, -.4); oval(c, 76, -14, 26, 19, col, 7, -.4);
      line(c, [[22, -8], [22, -118]], 10); line(c, [[98, -22], [98, -132]], 10);
      shape(c, [[16, -128], [104, -142], [104, -114], [16, -100]], INK, 0);
    } else {
      oval(c, 0, 0, 26, 19, col, 7, -.4);
      line(c, [[22, -8], [22, -118]], 10);
      c.beginPath(); c.moveTo(22, -118); c.quadraticCurveTo(70, -90, 56, -40); stroke(c, INK, 12);
    }
  });
}
// A stream of notes leaving (x, y) toward ang. a: 0..1. Each note travels along its lane with time.
export function noteStream(c, x, y, t, a, o = {}) {
  const { ang = -Math.PI / 2, spread = .9, n = 8, len = 520, speed = .7, size = .9 } = o;
  if (a <= 0) return;
  const cols = [GOLD, RED, MINT, CREAM];
  for (let i = 0; i < n; i++) {
    const k = ((t * speed + hash(i * 3.3)) % 1), lane = ang + (hash(i + 7) - .5) * spread * 2, d = 40 + k * len;
    const px = x + Math.cos(lane) * d + 24 * Math.sin(t * 4 + i), py = y + Math.sin(lane) * d;
    const sc = size * a * Math.sin(Math.min(1, k * 1.4) * Math.PI * .5 + .0) * (1 - k * .3);
    if (sc > .05) note(c, px, py, sc, cols[i % 4], { pair: i % 3 === 0, rot: .25 * Math.sin(t * 5 + i) });
  }
}
// A small yellow ruler with centimetre ticks. Origin: left end, centre line. cm: number of centimetres; px: pixels per cm.
export function cmRuler(c, x, y, cm, px, o = {}) {
  const { label = 1 } = o;
  at(c, x, y, 0, 1, 1, () => {
    box(c, -20, -38, cm * px + 40, 76, 10, '#f6c548', 7);
    for (let i = 0; i <= cm * 10; i++) { const X = i * px / 10, big = i % 10 === 0; line(c, [[X, -38], [X, -38 + (big ? 34 : i % 5 === 0 ? 24 : 14)]], big ? 4 : 2.5); if (label && big) text(c, String(i / 10), X, 16, 30, { lw: 0, fill: INK }); }
  });
}

// ---------- people ----------
// An astronaut of our own design: white suit, round helmet with the visor up, a coloured armband (red or green) to tell them apart.
// Origin: waist. Poses: harp (harmonica at the mouth), jingle (left hand up, shaking), shh (finger to the lips), wave, hold (both hands front).
const ASTRO = {
  a: { band: RED, skin: '#f1c09a', hair: '#6a4a3a', brow: '#5a3a2a' },
  b: { band: '#2f9e6a', skin: '#e8b48c', hair: '#c8a060', brow: '#8a6a3a' },
};
export function astronaut(c, o = {}) {
  const { x = 0, y = 0, s = 1, t = 0, who = 'a', mood = 'happy', look = 0, lookY = 0, harp = 0, jingle = 0, shh = 0, wave = 0, hold = 0, shake = 0, flip = false } = o;
  const A = ASTRO[who];
  at(c, x, y, 0, flip ? -s : s, s, () => {
    const pose = side => {
      let e = [side * 120, -270], h = [side * 112, -170];
      const aim = (te, th, w) => { if (w > 0) { e = between(e, te, w); h = between(h, th, w); } };
      if (side === 1) { aim([130, -360], [40, -520], harp); aim([140, -360], [26, -530], shh); aim([170, -420], [190, -600], wave); aim([110, -300], [40, -300], hold); }
      else { aim([-140, -370], [-60, -520], harp); aim([-170, -420], [-200, -600], jingle); aim([-110, -300], [-40, -300], hold); }
      return [e, h];
    };
    const back = pose(-1), front = pose(1);
    const arm = (side, [e, h]) => {
      limb(c, [[side * 84, -380], e, h], 48, SUIT);
      const band = between([side * 84, -380], e, .55); oval(c, band[0], band[1], 22, 22, A.band, 5);
      oval(c, h[0], h[1], 28, 28, SUIT2, 7);
    };
    arm(-1, back);
    // torso
    round(c, [[-100, -420], [-40, -446], [40, -446], [100, -420], [118, -280], [124, -60], [0, -40], [-124, -60], [-118, -280]], SUIT, 10);
    box(c, -62, -330, 124, 96, 14, SUIT2, 7); // chest unit
    oval(c, -30, -282, 11, 11, RED, 4); oval(c, 0, -282, 11, 11, GOLD, 4); oval(c, 30, -282, 11, 11, '#6ad0ff', 4);
    line(c, [[-110, -150], [110, -150]], 7, SUIT2);
    curve(c, [-60, -420], [-70, -360], [-90, -330], 5, SUIT2); curve(c, [60, -420], [70, -360], [90, -330], 5, SUIT2);
    // neck ring and helmet
    oval(c, 0, -448, 92, 26, SUIT2, 8);
    at(c, 0, -560, .04 * Math.sin(t * 1.7), 1, 1, () => {
      oval(c, 0, 0, 128, 124, SUIT, 10);
      oval(c, 0, 10, 98, 92, '#2b3550', 7);           // open visor frame
      c.save(); ell(c, 0, 10, 94, 88); c.clip();
      oval(c, 0, 18, 80, 84, A.skin, 0);
      round(c, [[-80, -10], [-70, -60], [-20, -80], [40, -78], [80, -50], [82, -6], [40, -40], [-30, -36]], A.hair, 0);
      const fx = look * 12, fy = lookY * 6;
      const laugh = mood === 'laugh';
      for (const ex of [-28, 28]) {
        if (laugh || (mood === 'wink' && ex > 0)) curve(c, [fx + ex - 13, 6], [fx + ex, -6], [fx + ex + 13, 6], 6);
        else { oval(c, fx + ex, 4, 13, mood === 'wow' ? 17 : 15, CREAM, 4); oval(c, fx + ex + look * 3, 6 + fy, 6, 9, INK); }
      }
      const brow = mood === 'sly' ? 6 : mood === 'wow' ? -10 : 0;
      line(c, [[fx - 44, -24 - brow * .3], [fx - 14, -24 + brow]], 8, A.brow); line(c, [[fx + 14, -24 + brow], [fx + 44, -24 - brow * .3]], 8, A.brow);
      oval(c, fx - 50, 34, 12, 7, 'rgba(240,110,110,.45)'); oval(c, fx + 50, 34, 12, 7, 'rgba(240,110,110,.45)');
      const my = 56;
      if (harp > .5) { /* the harmonica covers the mouth */ }
      else if (laugh) { c.beginPath(); c.moveTo(fx - 26, my - 6); c.quadraticCurveTo(fx, my + 30, fx + 26, my - 6); c.closePath(); ink(c, '#8c2b4a', 5); }
      else if (mood === 'wow') oval(c, fx, my + 4, 11, 15, '#8c2b4a', 5);
      else if (mood === 'sly') { c.beginPath(); c.moveTo(fx - 22, my); c.quadraticCurveTo(fx + 4, my + 14, fx + 24, my - 8); stroke(c, INK, 6); }
      else if (shh > .5) oval(c, fx, my + 2, 9, 7, '#8c2b4a', 4);
      else { c.beginPath(); c.moveTo(fx - 22, my - 2); c.quadraticCurveTo(fx, my + 20, fx + 22, my - 2); c.closePath(); ink(c, '#a84a5a', 5); }
      c.restore();
      ell(c, 0, 10, 94, 88); stroke(c, INK, 7);
      c.beginPath(); c.arc(0, 0, 112, Math.PI * 1.15, Math.PI * 1.45); stroke(c, 'rgba(255,255,255,.9)', 8);
      oval(c, -122, 10, 16, 30, SUIT2, 6); oval(c, 122, 10, 16, 30, SUIT2, 6); // ear pieces
    });
    arm(1, front);
    const hf = front[1], hb = back[1];
    if (harp > 0) harmonica(c, lerp(hf[0], 0, .5) - 6, -500 + (1 - harp) * 200, .5, { rot: .04 * Math.sin(t * 9) });
    if (shh > .5) box(c, hf[0] - 9, hf[1] - 70, 18, 70, 9, SUIT2, 5);
    if (jingle > 0) bells(c, hb[0], hb[1] - 10, .5, { t, shake: shake || jingle, rot: .2 * Math.sin(t * 9) });
  });
}
// A 1960s flight controller, seen from the desk up: white short-sleeved shirt, thin tie, headset with a boom mic.
// Origin: desk level, centre. mood: neutral | tense | laugh | wow.
const CTRL = {
  c1: { hair: '#3a2a22', skin: '#f1c09a', tie: '#2a3a6a', glasses: 1 },
  c2: { hair: '#b8742a', skin: '#f3cba6', tie: '#6a2a2a', glasses: 0 },
  c3: { hair: '#1e1a24', skin: '#a8724a', tie: '#2a4a3a', glasses: 0 },
};
export function controller(c, o = {}) {
  const { x = 0, y = 0, s = 1, t = 0, who = 'c1', mood = 'neutral', look = 0, lookY = 0, sweat = 0, talk = 0, shake = 0 } = o;
  const L = CTRL[who];
  const bob = mood === 'laugh' ? 8 * Math.abs(Math.sin(t * 14)) : 0;
  at(c, x + shake * Math.sin(t * 40) * 3, y - bob, 0, s, s, () => {
    // shirt
    round(c, [[-150, 0], [-140, -170], [-70, -220], [70, -220], [140, -170], [150, 0]], '#f6f6f2', 9);
    shape(c, [[-34, -220], [34, -220], [0, -170]], '#e8e8e0', 4);
    shape(c, [[-10, -206], [10, -206], [14, -60], [0, -44], [-14, -60]], L.tie, 4);
    for (const sx of [-1, 1]) { limb(c, [[sx * 128, -170], [sx * 170, -80], [sx * 120, -10]], 40, '#f6f6f2'); oval(c, sx * 120, -10, 26, 22, L.skin, 6); }
    // head
    at(c, 0, -300, .05 * Math.sin(t * 1.4), 1, 1, () => {
      oval(c, 0, 0, 72, 80, L.skin, 9);
      round(c, [[-76, -6], [-70, -66], [-20, -92], [40, -90], [76, -56], [78, -4], [50, -46], [-40, -50]], L.hair, 8);
      oval(c, -74, 6, 13, 20, L.skin, 6); oval(c, 74, 6, 13, 20, L.skin, 6);
      const fx = look * 12, fy = lookY * 6;
      for (const ex of [-26, 26]) {
        if (mood === 'laugh') curve(c, [fx + ex - 13, -2], [fx + ex, -14], [fx + ex + 13, -2], 6);
        else { oval(c, fx + ex, -4, 13, mood === 'wow' || mood === 'tense' ? 18 : 15, CREAM, 4); oval(c, fx + ex + look * 3, -2 + fy, 6, mood === 'tense' ? 7 : 9, INK); }
      }
      if (L.glasses) for (const ex of [-26, 26]) { ell(c, fx + ex, -4, 22, 20); stroke(c, INK, 5); }
      const brow = mood === 'tense' ? 9 : mood === 'wow' ? -10 : 0;
      line(c, [[fx - 44, -36 + brow * .4], [fx - 12, -36 - brow * .6]], 8, L.hair); line(c, [[fx + 12, -36 - brow * .6], [fx + 44, -36 + brow * .4]], 8, L.hair);
      curve(c, [fx - 2, 4], [fx + 10, 22], [fx - 8, 26], 5);
      const my = 50, open = talk > 0 ? .5 + .5 * Math.sin(t * 22) : 0;
      if (mood === 'laugh') { c.beginPath(); c.moveTo(fx - 28, my - 6); c.quadraticCurveTo(fx, my + 34, fx + 28, my - 6); c.closePath(); ink(c, '#8c2b4a', 5); }
      else if (open > .3) oval(c, fx, my + 2, 14, 6 + 10 * open, '#8c2b4a', 5);
      else if (mood === 'tense') { c.beginPath(); c.moveTo(fx - 20, my + 4); for (let i = 1; i <= 4; i++) c.lineTo(fx - 20 + i * 10, my + 4 + (i % 2 ? -6 : 0)); stroke(c, INK, 5); }
      else if (mood === 'wow') oval(c, fx, my + 6, 11, 15, '#8c2b4a', 5);
      else line(c, [[fx - 14, my + 2], [fx + 14, my + 2]], 6);
      oval(c, fx - 48, 24, 12, 7, 'rgba(240,110,110,.45)'); oval(c, fx + 48, 24, 12, 7, 'rgba(240,110,110,.45)');
      // headset
      c.beginPath(); c.arc(0, -10, 86, Math.PI * 1.05, Math.PI * 1.95); stroke(c, INK, 14); stroke(c, '#5a5a6a', 7);
      box(c, -98, -24, 28, 50, 10, '#3a3a4a', 6); box(c, 70, -24, 28, 50, 10, '#3a3a4a', 6);
      curve(c, [-86, 20], [-80, 66], [-30, 62], 7, '#3a3a4a'); oval(c, -26, 62, 10, 8, '#3a3a4a', 4);
      if (sweat > 0) { const k = (t * .8) % 1; c.globalAlpha = sweat * (1 - k); round(c, [[86, -40 + 50 * k], [98, -14 + 50 * k], [86, -2 + 50 * k], [74, -14 + 50 * k]], '#8fd8ff', 4); c.globalAlpha = 1; }
    });
  });
}

// ---------- rooms ----------
// Mission control, 1960s: dark teal walls, a big wall screen with a cartoon world map and a sine ground track, a capsule marker.
export function controlRoom(c, t = 0, o = {}) {
  const { alarm = 0, track = 1 } = o;
  backdrop(c, '#14262e', '#20383f');
  c.fillStyle = 'rgba(255,255,255,.035)'; for (let x = 0; x < W; x += 140) c.fillRect(x, 0, 70, 1100);
  // wall screen
  const sx = 70, sy = 120, sw = 940, sh = 470;
  box(c, sx - 18, sy - 18, sw + 36, sh + 36, 16, '#3a4a52', 9);
  c.save(); c.beginPath(); c.rect(sx, sy, sw, sh); c.clip();
  c.fillStyle = '#10343a'; c.fillRect(sx, sy, sw, sh);
  c.strokeStyle = 'rgba(143,240,200,.16)'; c.lineWidth = 3;
  for (let i = 1; i < 10; i++) { c.beginPath(); c.moveTo(sx + sw * i / 10, sy); c.lineTo(sx + sw * i / 10, sy + sh); c.stroke(); }
  for (let i = 1; i < 5; i++) { c.beginPath(); c.moveTo(sx, sy + sh * i / 5); c.lineTo(sx + sw, sy + sh * i / 5); c.stroke(); }
  for (const L of LANDS) { c.beginPath(); blob(c, L.map(([u, v]) => [sx + sw * u / 100, sy + sh * (v + 50) / 100])); ink(c, '#2f6a5a', 5, '#8ff0c8'); }
  if (track) {
    c.beginPath(); for (let i = 0; i <= 80; i++) { const u = i / 80, X = sx + sw * u, Y = sy + sh * (.5 - .3 * Math.sin(u * TAU * 1.5 + .6)); i ? c.lineTo(X, Y) : c.moveTo(X, Y); }
    c.setLineDash([16, 14]); c.lineWidth = 6; c.strokeStyle = GOLD; c.stroke(); c.setLineDash([]);
    const u = (t * .04 + .3) % 1, X = sx + sw * u, Y = sy + sh * (.5 - .3 * Math.sin(u * TAU * 1.5 + .6));
    oval(c, X, Y, 14, 14, GOLD, 5); c.beginPath(); c.arc(X, Y, 20 + 16 * ((t * 1.5) % 1), 0, TAU); c.lineWidth = 4; c.strokeStyle = `rgba(255,198,94,${1 - (t * 1.5) % 1})`; c.stroke();
  }
  c.restore();
  c.beginPath(); c.rect(sx, sy, sw, sh); stroke(c, INK, 8);
  // clocks / status lamps above
  for (let i = 0; i < 4; i++) { const lx = 200 + i * 230, on = alarm > 0 && Math.sin(t * 10 + i) > 0; box(c, lx - 60, 30, 120, 50, 10, '#0c1a1e', 6); text(c, ['ACQ', 'COM', 'RAD', 'TLM'][i], lx, 56, 28, { fill: on ? '#ff6a5a' : MINT, lw: 0 }); }
  if (alarm > 0) { c.save(); c.globalAlpha = .16 * alarm * (.5 + .5 * Math.sin(t * 10)); c.fillStyle = '#ff4a3a'; c.fillRect(0, 0, W, H); c.restore(); }
  c.fillStyle = '#2a2430'; c.fillRect(0, 1200, W, H - 1200);
}
// A console desk: slanted top with three CRT screens and button rows. Origin: top-left of the front face.
export function consoleDesk(c, x, y, w, t = 0, o = {}) {
  const { h = 330 } = o;
  shape(c, [[x - 10, y], [x + w + 10, y], [x + w - 20, y - 90], [x + 20, y - 90]], '#6f8f96', 8);
  box(c, x, y, w, h, 8, TEAL, 9);
  line(c, [[x + 30, y + 60], [x + w - 30, y + 60]], 5, TEAL2);
  const n = Math.max(1, Math.round(w / 300));
  for (let i = 0; i < n; i++) {
    const cx = x + (i + .5) * w / n;
    box(c, cx - 70, y - 82, 140, 70, 10, '#0e2a2a', 6);
    const ph = t * 2 + i * 1.3; c.beginPath(); for (let k = 0; k <= 20; k++) { const X = cx - 60 + k * 6, Y = y - 47 + 14 * Math.sin(ph + k * .6); k ? c.lineTo(X, Y) : c.moveTo(X, Y); } c.lineWidth = 4; c.strokeStyle = MINT; c.stroke();
    for (let k = 0; k < 5; k++) oval(c, cx - 60 + k * 30, y + 30, 8, 8, ['#ff6a5a', GOLD, MINT, '#6ad0ff', CREAM][(k + i) % 5], 3);
  }
}
// A coffee cup on the desk. wob: 0..1 a nervous wobble with ripples.
export function cup(c, x, y, s, t = 0, wob = 0) {
  at(c, x, y, wob * .12 * Math.sin(t * 30), s, s, () => {
    shape(c, [[-34, -70], [34, -70], [26, 0], [-26, 0]], '#fffaf0', 6);
    c.beginPath(); c.arc(38, -40, 16, -Math.PI / 2, Math.PI / 2); stroke(c, INK, 6);
    oval(c, 0, -70, 34, 10, '#6a3a22', 5);
    if (wob > 0) for (let i = 0; i < 2; i++) { const k = (t * 3 + i * .5) % 1; ell(c, 0, -70, 30 * k, 8 * k); c.lineWidth = 2; c.strokeStyle = `rgba(255,230,200,${1 - k})`; c.stroke(); }
  });
}
// Inside the capsule: grey curved panels with rivets, switch panels, a small window with Earth, a warm lamp glow.
export function cabin(c, t = 0, o = {}) {
  const { win = [540, 330], winR = 150 } = o;
  backdrop(c, '#4a5260', '#2c3240');
  // ribs
  for (let i = 0; i < 6; i++) { const x = 90 + i * 180; curve(c, [x - 60, 0], [x, 600], [x - 60, 1300], 10, 'rgba(0,0,0,.18)'); }
  for (let i = 0; i < 40; i++) oval(c, 60 + (i % 8) * 140, 120 + Math.floor(i / 8) * 250, 6, 6, 'rgba(255,255,255,.18)');
  // window
  const [wx, wy] = win;
  oval(c, wx, wy, winR + 34, winR + 34, '#2a2e38', 10);
  c.save(); ell(c, wx, wy, winR, winR); c.clip();
  c.fillStyle = '#0b1230'; c.fillRect(wx - winR, wy - winR, 2 * winR, 2 * winR);
  for (let i = 0; i < 14; i++) oval(c, wx - winR + 2 * winR * hash(i * 3), wy - winR + 2 * winR * hash(i * 5), 3, 3, '#fff1c8');
  earth(c, wx + winR * .3, wy + winR * 1.4, winR * 1.1, t, { glow: 0 });
  c.restore();
  ell(c, wx, wy, winR, winR); stroke(c, INK, 9);
  c.beginPath(); c.arc(wx, wy, winR - 20, Math.PI * 1.1, Math.PI * 1.4); stroke(c, 'rgba(255,255,255,.5)', 8);
  // warm glow
  const g = c.createRadialGradient(CX, 700, 80, CX, 700, 900); g.addColorStop(0, 'rgba(255,200,120,.18)'); g.addColorStop(1, 'rgba(255,200,120,0)'); c.fillStyle = g; c.fillRect(0, 0, W, H);
}
// The switch panel along the bottom of the cabin. Origin: top-left.
export function panel(c, x, y, w, t = 0) {
  box(c, x, y, w, 340, 16, '#3a404c', 9);
  for (let i = 0; i < 4; i++) { const cx = x + 90 + i * (w - 180) / 3; oval(c, cx, y + 90, 52, 52, '#1c2028', 7); at(c, cx, y + 90, -1 + .3 * Math.sin(t * .8 + i), 1, 1, () => line(c, [[0, 0], [38, 0]], 6, GOLD)); }
  for (let i = 0; i < 10; i++) { const sx = x + 70 + i * (w - 140) / 9; box(c, sx - 12, y + 190, 24, 50, 6, '#c8ccd4', 5); oval(c, sx, y + 270, 9, 9, (Math.sin(t * 2 + i * 2.1) > .2) ? ['#ff6a5a', MINT, GOLD][i % 3] : '#5a5a6a', 3); }
}

// ---------- paper and labels ----------
// A typed transcript card (our own retyping). lines: [{s, col, size}]; k: 0..1 typewriter progress over all characters.
export function transcript(c, x, y, w, h, lines, k = 1, o = {}) {
  const { rot = -.015, head = 'TRANSCRIPCIÓN DE NASA, 1965' } = o;
  at(c, x, y, rot, 1, 1, () => {
    box(c, -w / 2, -h / 2, w, h, 12, '#f4ecd6', 9);
    c.save(); c.lineWidth = 2; c.strokeStyle = 'rgba(52,18,47,.12)'; for (let yy = -h / 2 + 70; yy < h / 2; yy += 44) { c.beginPath(); c.moveTo(-w / 2 + 20, yy); c.lineTo(w / 2 - 20, yy); c.stroke(); } c.restore();
    text(c, head, 0, -h / 2 + 38, 30, { fill: '#8a6a4a', lw: 0 });
    const total = lines.reduce((a, l) => a + l.s.length, 0); let left = Math.floor(total * clamp(k));
    let yy = -h / 2 + 100;
    for (const l of lines) {
      const sz = l.size ?? 40, shown = l.s.slice(0, Math.max(0, left)); left -= l.s.length;
      c.font = `bold ${sz}px "Courier New", monospace`; c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillStyle = l.col ?? INK;
      c.fillText(shown, -w / 2 + 40, yy);
      yy += sz * 1.35;
    }
  });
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
// A wrapped present (the «object» turned out to be a Christmas prank).
export function gift(c, x, y, s, o = {}) {
  const { rot = 0 } = o;
  at(c, x, y, rot, s, s, () => {
    box(c, -110, -90, 220, 180, 14, RED, 9);
    box(c, -124, -120, 248, 50, 12, RED2, 8);
    box(c, -20, -120, 40, 210, 4, GOLD, 6);
    round(c, [[0, -120], [-70, -190], [-90, -140], [-20, -118]], GOLD, 7);
    round(c, [[0, -120], [70, -190], [90, -140], [20, -118]], GOLD, 7);
    oval(c, 0, -122, 20, 16, GOLD, 6);
  });
}
// A museum vitrine of our own design: plinth, glass, small cards. Origin: bottom centre of the plinth.
export function vitrine(c, x, y, w, h, t = 0) {
  box(c, x - w / 2 - 20, y - 220, w + 40, 220, 12, '#5a3a3a', 9);
  box(c, x - w / 2 - 34, y - 250, w + 68, 40, 10, '#7a4e44', 8);
  // glass
  c.save(); c.beginPath(); c.roundRect(x - w / 2, y - 250 - h, w, h, 8); c.fillStyle = 'rgba(200,240,255,.12)'; c.fill(); c.restore();
  c.beginPath(); c.roundRect(x - w / 2, y - 250 - h, w, h, 8); stroke(c, INK, 8);
  c.beginPath(); c.roundRect(x - w / 2, y - 250 - h, w, h, 8); stroke(c, 'rgba(200,240,255,.6)', 3);
  c.save(); c.globalAlpha = .25; shape(c, [[x - w / 2 + 40, y - 250 - h], [x - w / 2 + 130, y - 250 - h], [x - w / 2 + 40, y - 250], [x - w / 2 - 50, y - 250]], '#ffffff', 0); c.restore();
}
export function card(c, x, y, s, lines, o = {}) {
  const { w = 360, rot = 0 } = o;
  at(c, x, y, rot, s, s, () => {
    const h = 30 + lines.length * 40;
    box(c, -w / 2, -h / 2, w, h, 6, '#fffaf0', 6);
    lines.forEach((l, i) => text(c, l, 0, -h / 2 + 34 + i * 40, i ? 26 : 30, { fill: INK, lw: 0 }));
  });
}
