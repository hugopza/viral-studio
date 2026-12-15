// "El punto ciego": cast and props. Same house style as videos 1-5: thick ink outlines, warm flat colours, cartoon faces.
// The octopus is the house octopus from the engine (video 1). The 17th-century scientist is a generic figure, not a likeness.
// Every function is a pure function of its arguments (and t). No Math.random, no state between frames.
import { W, H, CX, TAU, INK, at, blob, clamp, ell, hash, ink, lerp, shadow, spline, text } from '/src/stage/engine.js';

export const CREAM = '#fff5db', GOLD = '#ffc65e', RED = '#e0574f', SKIN = '#f1c09a';
export const PAPER = '#fbf1dc'; // the plain background of the phone test
const NERVE = ['#f6c445', '#d99a2b'];
const RETINA = ['#f49a7c', '#d9705a'];

// ---------- tiny drawing helpers (same vocabulary as videos 3-5) ----------
function stroke(c, color, width) { c.strokeStyle = color; c.lineWidth = width; c.lineCap = c.lineJoin = 'round'; c.stroke(); }
function path(c, pts, close = false) { c.beginPath(); c.moveTo(...pts[0]); for (const p of pts.slice(1)) c.lineTo(...p); if (close) c.closePath(); }
function line(c, pts, w, color = INK) { path(c, pts); stroke(c, color, w); }
function curve(c, a, k, b, w, color = INK) { c.beginPath(); c.moveTo(...a); c.quadraticCurveTo(...k, ...b); stroke(c, color, w); }
function paint(c, color, w) { if (w) ink(c, color, w); else { c.fillStyle = color; c.fill(); } }
function shape(c, pts, color, w = 8) { path(c, pts, true); paint(c, color, w); }
function round(c, pts, color, w = 8) { c.beginPath(); blob(c, pts); paint(c, color, w); }
function oval(c, x, y, rx, ry, color, w = 0, rot = 0) { ell(c, x, y, rx, ry, rot); paint(c, color, w); }
function box(c, x, y, w, h, r, color, lw = 7) { c.beginPath(); c.roundRect(x, y, w, h, r); paint(c, color, lw); }
function limb(c, pts, w, color) { path(c, spline(pts, 5)); stroke(c, INK, w + 13); stroke(c, color, w); }
function figure(c, { x = 0, y = 0, s = 1, flip = false, rot = 0 }, draw) { at(c, x, y, rot, flip ? -s : s, s, draw); }
function arcBand(c, r0, r1, a0, a1, color, w = 7) { c.beginPath(); c.arc(0, 0, r1, a0, a1); c.arc(0, 0, r0, a1, a0, true); c.closePath(); paint(c, color, w); }
const between = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k)];
const rgb = s => s[0] === '#' ? [1, 3, 5].map(i => parseInt(s.slice(i, i + 2), 16)) : s.slice(s.indexOf('(') + 1, -1).split(',').map(Number);
export function mix(a, b, k) {
  const A = rgb(a), B = rgb(b);
  return `rgb(${A.map((v, i) => Math.round(lerp(v, B[i], clamp(k)))).join(',')})`;
}
export function sparkle(c, x, y, r, col = '#fff3b0') {
  if (r < 1) return;
  shape(c, [[x, y - r], [x + r * .22, y - r * .22], [x + r, y], [x + r * .22, y + r * .22], [x, y + r], [x - r * .22, y + r * .22], [x - r, y], [x - r * .22, y - r * .22]], col, 0);
}

// ---------- backgrounds ----------
export function backdrop(c, top, bottom) {
  const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, top); g.addColorStop(1, bottom); c.fillStyle = g; c.fillRect(0, 0, W, H);
}
export function rays(c, x, y, t, col = 'rgba(255,240,200,.16)', n = 14) { // slowly turning sunburst
  c.save(); c.fillStyle = col;
  for (let i = 0; i < n; i++) { const a = i / n * TAU + t * .08; c.beginPath(); c.moveTo(x, y); c.arc(x, y, 1800, a, a + TAU / n / 2); c.closePath(); c.fill(); }
  c.restore();
}
export function night(c, t = 0) { // a deep blue night sky with twinkling stars
  backdrop(c, '#121838', '#2c2a5c');
  for (let i = 0; i < 90; i++) {
    const r = 1.5 + 3.5 * hash(i * 7 + 5) ** 3, a = .55 + .45 * Math.sin(t * 2 + i * 1.7);
    ell(c, W * hash(i * 7 + 1), H * hash(i * 7 + 3), r); c.fillStyle = `rgba(255,246,220,${a})`; c.fill();
  }
}
// A simple sunny view (hills, a tree, a sun, clouds): "what you see". Used for the hook and the ending.
export function view(c, t = 0, o = {}) {
  const { horizon = 1080 } = o;
  backdrop(c, '#9fdcf0', '#e6f6f4');
  ell(c, 820, 330, 90); ink(c, '#ffe27a', 9);
  for (let i = 0; i < 12; i++) { const a = i / 12 * TAU + t * .2; line(c, [[820 + Math.cos(a) * 120, 330 + Math.sin(a) * 120], [820 + Math.cos(a) * 160, 330 + Math.sin(a) * 160]], 9, '#ffe27a'); }
  for (const [x, y, s] of [[230, 300, 1], [600, 520, .7]]) { // drifting clouds
    const cx = x + 30 * Math.sin(t * .3 + x);
    round(c, [[cx - 150 * s, y], [cx - 110 * s, y - 50 * s], [cx - 30 * s, y - 80 * s], [cx + 60 * s, y - 70 * s], [cx + 140 * s, y - 20 * s], [cx + 150 * s, y + 20 * s], [cx - 140 * s, y + 25 * s]], '#ffffff', 8);
  }
  c.beginPath(); c.moveTo(-10, horizon); c.quadraticCurveTo(300, horizon - 260, 640, horizon - 90); c.quadraticCurveTo(900, horizon - 220, W + 10, horizon - 60); c.lineTo(W + 10, H + 10); c.lineTo(-10, H + 10); c.closePath(); ink(c, '#9ccf6a', 9);
  c.beginPath(); c.moveTo(-10, horizon + 160); c.quadraticCurveTo(500, horizon + 20, W + 10, horizon + 150); c.lineTo(W + 10, H + 10); c.lineTo(-10, H + 10); c.closePath(); ink(c, '#7dbb52', 9);
  // a round tree
  box(c, 238, horizon - 170, 44, 190, 12, '#9a6a44', 8);
  round(c, [[160, horizon - 190], [170, horizon - 300], [260, horizon - 360], [350, horizon - 300], [360, horizon - 190], [260, horizon - 150]], '#5fae4c', 9);
  for (let i = 0; i < 5; i++) oval(c, 190 + 40 * i, horizon - 250 + 30 * Math.sin(i * 2), 12, 12, '#e8604a', 5);
  // flowers
  for (let i = 0; i < 9; i++) { const x = 80 + i * 115, y = horizon + 260 + 60 * hash(i + 3); line(c, [[x, y], [x, y - 40]], 6, '#3f7d3a'); oval(c, x, y - 48, 16, 16, i % 2 ? '#ffd84a' : '#ff8fb0', 5); }
}

// ---------- the eye, from the front (a character) ----------
// look: [-1..1, -1..1] pupils. blink 0..1. lid: 0..1 resting upper lid. wide: surprise.
export function eyeFront(c, o = {}) {
  const { t = 0, look = [0, 0], blink = 0, lid = .12, iris = '#4f9fc9', wide = 0, R = 200 } = o;
  figure(c, o, () => {
    shadow(c, 0, R + 40, R * .9, .18);
    oval(c, 0, 0, R, R, '#fffaf0', 0);
    c.save(); ell(c, 0, 0, R); c.clip();
    // soft shading and a few cartoon veins
    const g = c.createRadialGradient(-R * .3, -R * .35, R * .2, 0, 0, R); g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(1, 'rgba(230,190,180,.55)'); c.fillStyle = g; c.fillRect(-R, -R, 2 * R, 2 * R);
    for (const [a, l] of [[.3, .35], [2.6, .3], [3.6, .28], [5.6, .32]]) { const x = Math.cos(a) * R, y = Math.sin(a) * R; curve(c, [x, y], [x * (1 - l) + 20, y * (1 - l * .6)], [x * (1 - l * 1.4), y * (1 - l * 1.3)], 4, 'rgba(220,90,90,.55)'); }
    const px = look[0] * R * .36, py = look[1] * R * .3, ir = R * .46 * (1 - wide * .1);
    oval(c, px, py, ir, ir, iris, 8);
    for (let i = 0; i < 16; i++) { const a = i / 16 * TAU; line(c, [[px + Math.cos(a) * ir * .55, py + Math.sin(a) * ir * .55], [px + Math.cos(a) * ir * .88, py + Math.sin(a) * ir * .88]], 4, 'rgba(30,60,90,.35)'); }
    oval(c, px, py, ir * (.45 - wide * .12), ir * (.45 - wide * .12), '#1c0b22');
    oval(c, px - ir * .32, py - ir * .34, ir * .2, ir * .2, '#ffffff');
    oval(c, px + ir * .25, py + ir * .3, ir * .08, ir * .08, 'rgba(255,255,255,.8)');
    // upper lid
    const cl = clamp(Math.max(blink, lid - wide * .2)), ly = lerp(-R - 10, R + 10, cl);
    c.beginPath(); c.moveTo(-R - 10, -R - 20); c.lineTo(R + 10, -R - 20); c.lineTo(R + 10, ly - R * .25); c.quadraticCurveTo(0, ly + R * .25, -R - 10, ly - R * .25); c.closePath(); c.fillStyle = SKIN; c.fill();
    if (cl > .02) { c.beginPath(); c.moveTo(-R - 10, ly - R * .25); c.quadraticCurveTo(0, ly + R * .25, R + 10, ly - R * .25); stroke(c, INK, 9); }
    c.restore();
    ell(c, 0, 0, R); stroke(c, INK, 12);
    const P0 = [-R - 10, ly - R * .25], P1 = [0, ly + R * .25], P2 = [R + 10, ly - R * .25];
    for (const u of [.22, .36, .5, .64, .78]) { // lashes along the lid edge (a quadratic curve)
      const q = [0, 1].map(j => (1 - u) ** 2 * P0[j] + 2 * u * (1 - u) * P1[j] + u * u * P2[j]);
      if (Math.hypot(q[0], q[1]) > R + 4) continue;
      line(c, [q, [q[0] * 1.08 + (u - .5) * 30, q[1] - 34]], 8);
    }
    // a brow above, for expression
    curve(c, [-R * .8, -R * 1.3 - wide * 30], [0, -R * 1.5 - wide * 40], [R * .8, -R * 1.3 - wide * 30], 16);
  });
}

// ---------- the eye in cross-section (side view: light comes in from the left) ----------
// Angle 0 points to the back of the eye (right). The optic nerve leaves at angle DISC, a little below centre.
// octo: the octopus layout (cables behind the retina, no gap). cables: 0..1 how bright the nerve fibres are.
// gap: 0..1 red highlight on the blind spot. light: 0..1 a beam of light entering. flow: pulses travelling along the cables.
export const R_EYE = 300, DISC = .2;
export function eyeCut(c, o = {}) {
  const { t = 0, octo = false, cables = 0, gap = 0, light = 0, flow = 0, beamAt = 0, receptors = 1, face = true, look = 0 } = o;
  const R = R_EYE, r1 = R - 74, r2 = R - 36, g = octo ? 0 : .11, nx = Math.cos(DISC), ny = Math.sin(DISC);
  figure(c, o, () => {
    // optic nerve: a thick cable bundle leaving the back
    const nerve = [[(R - 30) * nx, (R - 30) * ny], [(R + 110) * nx, (R + 110) * ny + 10], [R + 300, R * ny + 70]];
    line(c, nerve, 118); line(c, nerve, 96, NERVE[0]);
    line(c, nerve.map(p => [p[0], p[1] - 22]), 6, NERVE[1]); line(c, nerve.map(p => [p[0], p[1] + 22]), 6, NERVE[1]);
    // eyeball
    oval(c, 0, 0, R, R, '#fffaf0', 12);
    // cornea bulge and the front chamber
    c.save(); ell(c, -R + 6, 0, 70, 150); c.fillStyle = 'rgba(190,230,245,.85)'; c.fill(); stroke(c, INK, 9); c.restore();
    oval(c, 0, 0, R - 12, R - 12, '#fffaf0', 0);
    // vitreous (the clear inside)
    oval(c, 10, 0, R - 26, R - 26, '#eaf6f6', 0);
    // choroid (dark red, behind the retina)
    arcBand(c, r2, R - 16, -1.35, 1.35, '#a8404e', 0);
    // retina band, with a hole at the disc unless octo
    if (g > 0) { arcBand(c, r1, r2, -1.32, DISC - g, RETINA[0], 6); arcBand(c, r1, r2, DISC + g, 1.32, RETINA[0], 6); }
    else arcBand(c, r1, r2, -1.32, 1.32, RETINA[0], 6);
    // photoreceptors: little rods and cones. Ours face away from the light (outer side); the octopus's face the light.
    if (receptors > 0) for (let i = 0; i < 46; i++) {
      const a = -1.26 + 2.52 * i / 45; if (g > 0 && Math.abs(a - DISC) < g + .02) continue;
      const rr = octo ? r1 + 12 : r2 - 12, cone = i % 3 === 0, ca = Math.cos(a), sa = Math.sin(a);
      c.save(); c.globalAlpha = receptors;
      line(c, [[ca * (rr - 9), sa * (rr - 9)], [ca * (rr + 9), sa * (rr + 9)]], cone ? 10 : 7, cone ? '#7a3b8f' : '#3f6fb0');
      c.restore();
    }
    // the cables (nerve fibres)
    const fib = (a0, i) => {
      const pts = [];
      if (!octo) { // they run over the FRONT of the retina, then dive through it at the disc
        const rr = r1 - 10 - (i % 3) * 7;
        for (let k = 0; k <= 16; k++) { const a = lerp(a0, DISC + (a0 < DISC ? -.04 : .04), k / 16); pts.push([Math.cos(a) * rr, Math.sin(a) * rr]); }
        pts.push([nx * (R + 40), ny * (R + 40) + (a0 < DISC ? -12 : 12)]);
      } else { // they run BEHIND the retina and leave without crossing it
        const rr = r2 + 8 + (i % 3) * 5;
        for (let k = 0; k <= 16; k++) { const a = lerp(a0, DISC + (a0 < DISC ? -.04 : .04), k / 16); pts.push([Math.cos(a) * rr, Math.sin(a) * rr]); }
        pts.push([nx * (R + 40), ny * (R + 40) + (a0 < DISC ? -12 : 12)]);
      }
      return pts;
    };
    const starts = [-1.22, -.95, -.66, -.38, .62, .9, 1.18];
    starts.forEach((a0, i) => {
      const pts = fib(a0, i), col = mix('#e9c96a', '#ffe14a', cables);
      path(c, pts); stroke(c, INK, 13 + 4 * cables); stroke(c, col, 6 + 4 * cables);
      if (flow > 0) { // little sparks running towards the nerve
        const p = spline(pts, 3), n = p.length;
        for (let j = 0; j < 2; j++) { const u = ((t * .7 + j * .5 + i * .13) % 1), q = p[Math.min(n - 1, Math.floor(u * n))]; oval(c, q[0], q[1], 9 * flow, 9 * flow, '#fff7c2', 0); }
      }
    });
    // lens and iris
    oval(c, -R + 92, 0, 40, 104, 'rgba(225,245,255,.95)', 8);
    box(c, -R + 50, -R * .62, 26, R * .62 - 52, 12, '#4f9fc9', 7);
    box(c, -R + 50, 52, 26, R * .62 - 52, 12, '#4f9fc9', 7);
    // light beam from the left, focused onto the retina (beamAt: 0 = the centre of the retina, 1 = onto the disc)
    if (light > 0) {
      const fa = lerp(0, DISC, beamAt), fx = Math.cos(fa) * (r1 + 6), fy = Math.sin(fa) * (r1 + 6);
      c.save(); c.globalAlpha = clamp(light);
      c.beginPath(); c.moveTo(-R - 420, -120); c.lineTo(-R + 92, -90); c.lineTo(fx, fy); c.lineTo(-R + 92, 90); c.lineTo(-R - 420, 120); c.closePath();
      c.fillStyle = 'rgba(255,236,140,.55)'; c.fill(); c.restore();
      if (light > .5) { oval(c, fx, fy, 22, 22, 'rgba(255,250,200,.9)', 0); }
    }
    // the blind spot highlight
    if (gap > 0) {
      const x = nx * (r1 + r2) / 2, y = ny * (r1 + r2) / 2, pulse = 1 + .08 * Math.sin(t * 8);
      c.save(); c.globalAlpha = clamp(gap); ell(c, x, y, 64 * pulse, 64 * pulse); stroke(c, INK, 20); stroke(c, RED, 11); c.restore();
    }
    // a small cartoon face on the eyeball's white, so the eye stays a character
    if (face) {
      for (const ex of [-90, -10]) { oval(c, ex, -R * .55, 16, 20, CREAM, 5); oval(c, ex + 3 + look * 5, -R * .55 + 3, 8, 11, INK); }
      curve(c, [-75, -R * .38], [-50, -R * .3], [-25, -R * .38], 6);
    }
  });
}

// ---------- the brain (a character with a paint brush) ----------
// brush: null or { hand: [x, y], paint: colour, k: 0..1 arm reach }. mood: 'happy' | 'proud' | 'wink' | 'busy'.
export function brain(c, o = {}) {
  const { t = 0, mood = 'happy', brush = null, look = [0, 0] } = o;
  figure(c, o, () => {
    shadow(c, 0, 210, 220, .2);
    const wob = i => 6 * Math.sin(t * 2.4 + i);
    const P = [[-230, 40], [-250, -40], [-215, -125], [-140, -185], [-40, -210], [60, -205], [160, -170], [230, -100], [250, -10], [220, 80], [140, 120], [40, 135], [-70, 130], [-170, 110]].map(([x, y], i) => [x + wob(i) * .4, y + wob(i + 3) * .4]);
    // brain stem
    shape(c, [[-10, 110], [50, 110], [40, 210], [0, 210]], '#e88aa0', 8);
    c.beginPath(); blob(c, P); ink(c, '#f6aabb', 12);
    c.save(); c.beginPath(); blob(c, P); c.clip();
    c.lineCap = 'round';
    for (const v of [[[-180, -120], [-120, -80], [-150, -20], [-90, 20]], [[-60, -190], [-40, -120], [-90, -70]], [[40, -190], [20, -120], [70, -80], [40, -20]], [[150, -150], [110, -90], [170, -40], [130, 30]], [[-200, 70], [-130, 60], [-60, 100]], [[0, -60], [-30, 10], [20, 60], [100, 70]], [[210, 20], [170, 80]]]) {
      path(c, spline(v, 6)); stroke(c, '#d6708b', 10);
    }
    c.restore();
    c.beginPath(); blob(c, P); stroke(c, INK, 12);
    // face
    const fx = look[0] * 10, fy = look[1] * 8;
    if (mood === 'wink') { oval(c, -70 + fx, -40 + fy, 24, 30, CREAM, 6); oval(c, -66 + fx, -36 + fy, 12, 16, INK); curve(c, [30 + fx, -40], [60 + fx, -56], [90 + fx, -40], 9); }
    else for (const ex of [-70, 60]) { oval(c, ex + fx, -40 + fy, 24, 30, CREAM, 6); oval(c, ex + 4 + fx * 1.4, -36 + fy * 1.4, 12, 16, INK); oval(c, ex + fx - 4, -46 + fy, 4, 5, '#fff'); }
    oval(c, -110, 4, 22, 12, 'rgba(240,110,130,.55)'); oval(c, 100, 4, 22, 12, 'rgba(240,110,130,.55)');
    if (mood === 'busy') { c.beginPath(); c.ellipse(-5 + fx, 22, 18, 10, 0, 0, TAU); ink(c, '#8c2b4a', 6); line(c, [[-50, -86], [-90, -80]], 8); line(c, [[40, -86], [80, -80]], 8); }
    else { c.beginPath(); c.moveTo(-40 + fx, 10); c.quadraticCurveTo(-5 + fx, 52, 30 + fx, 10); c.closePath(); ink(c, '#8c2b4a', 6); }
    if (brush) { // an arm from the side holding a brush
      const k = clamp(brush.k ?? 1), sh = [200, 40], hand = between([260, 120], brush.hand, k), el = [lerp(sh[0], hand[0], .5) + 50, lerp(sh[1], hand[1], .5) + 40];
      limb(c, [sh, el, hand], 26, '#f6aabb');
      const ang = brush.ang ?? -.6;
      at(c, hand[0], hand[1], ang, 1, 1, () => {
        box(c, -10, -150, 20, 140, 8, '#c58b4f', 6);
        box(c, -16, -10, 32, 26, 6, '#c9c9c9', 6);
        c.beginPath(); c.moveTo(-18, 14); c.quadraticCurveTo(0, 70, 18, 14); c.closePath(); ink(c, brush.paint ?? '#9fdcf0', 6);
      });
      oval(c, hand[0], hand[1], 26, 24, '#f6aabb', 7);
    }
  });
}

// ---------- a 17th-century natural philosopher (generic, not a likeness) ----------
// cover: 0..1 his hand covers one eye. point: 0..1 points ahead. walk: phase (steps). think: 0..1 hand to chin.
export function savant(c, o = {}) {
  const { t = 0, cover = 0, point = 0, walk = 0, think = 0, mood = 'happy', look = 0 } = o;
  const COAT = '#8c3f34', COAT2 = '#6e2f28', WIG = '#7a5a46', WIG2 = '#5e4433', STOCK = '#efe6d2';
  figure(c, o, () => {
    shadow(c, 0, 4, 120, .24);
    const sw = Math.sin(walk * TAU), bob = Math.abs(Math.cos(walk * TAU)) * 6;
    for (const side of [-1, 1]) { // legs with stockings and buckled shoes
      const kx = side * 26 + side * sw * 18 * (walk ? 1 : 0) * side;
      limb(c, [[side * 28, -170], [kx, -90], [kx + 4, -22]], 30, STOCK);
      box(c, kx - 30, -30, 70, 30, 12, INK, 0); oval(c, kx + 6, -18, 10, 8, GOLD, 4);
    }
    at(c, 0, -bob, 0, 1, 1, () => {
      const pose = side => {
        let e = [side * 92, -300], h = [side * 100, -220];
        const aim = (te, th, w) => { if (w > 0) { e = between(e, te, w); h = between(h, th, w); } };
        if (side === 1) { aim([120, -400], [40, -520], cover); aim([150, -380], [250, -420], point); aim([90, -360], [30, -440], think); }
        return [e, h];
      };
      const back = pose(-1), front = pose(1);
      const arm = (side, [e, h]) => { limb(c, [[side * 70, -400], e, h], 40, COAT); oval(c, h[0], h[1] + 6, 26, 18, '#fffaf0', 6); oval(c, h[0], h[1] - 6, 22, 22, SKIN, 6); };
      arm(-1, back);
      // long coat (justaucorps) to the knees, with buttons and big cuffs
      round(c, [[-80, -430], [-30, -455], [30, -455], [80, -430], [100, -300], [118, -150], [0, -140], [-118, -150], [-100, -300]], COAT, 10);
      line(c, [[0, -440], [0, -150]], 5, COAT2);
      for (let i = 0; i < 6; i++) oval(c, 16, -420 + i * 44, 8, 8, GOLD, 4);
      line(c, [[-100, -250], [-40, -250]], 6, COAT2); line(c, [[40, -250], [100, -250]], 6, COAT2);
      // lace cravat
      shape(c, [[-26, -456], [26, -456], [18, -390], [0, -370], [-18, -390]], '#fffaf0', 7);
      line(c, [[-14, -420], [14, -420]], 4, '#d8d0bf');
      // head with the big curly wig
      at(c, 0, -540, .04 * Math.sin(t * 1.6), 1, 1, () => {
        for (const side of [-1, 1]) for (let i = 0; i < 5; i++) oval(c, side * (78 + 8 * (i % 2)), -20 + i * 38, 40, 34, i % 2 ? WIG2 : WIG, 7); // curls down to the shoulders
        oval(c, 0, 0, 74, 84, SKIN, 9);
        for (let i = 0; i < 7; i++) oval(c, -84 + i * 28, -76 - 14 * Math.sin(i / 6 * Math.PI), 34, 30, i % 2 ? WIG : WIG2, 7); // curls on top
        // face
        const fx = look * 10;
        for (const ex of [-26, 26]) {
          if (cover > .7 && ex > 0) continue;
          oval(c, ex + fx, -6, 12, 15, CREAM, 4); oval(c, ex + fx + look * 3, -4, 6, 9, INK);
        }
        line(c, [[-40 + fx, -32], [-14 + fx, -36]], 6); line(c, [[14 + fx, -36], [40 + fx, -32]], 6);
        curve(c, [-4 + fx, 4], [6 + fx, 24], [-8 + fx, 28], 5); // nose
        if (mood === 'happy') curve(c, [-22 + fx, 44], [0 + fx, 58], [22 + fx, 44], 6);
        else if (mood === 'wow') oval(c, fx, 50, 10, 13, '#8c2b4a', 5);
        else curve(c, [-18 + fx, 52], [0 + fx, 44], [18 + fx, 52], 6);
        oval(c, -48, 26, 12, 7, 'rgba(240,110,110,.45)'); oval(c, 48, 26, 12, 7, 'rgba(240,110,110,.45)');
      });
      arm(1, front);
    });
  });
}

// ---------- props ----------
export function moon(c, x, y, r, a = 1) {
  if (r < 1 || a <= 0) return;
  c.save(); c.globalAlpha = clamp(a);
  oval(c, x, y, r, r, '#f4efd8', Math.max(3, r * .1));
  for (const [dx, dy, rr] of [[-.35, -.25, .22], [.3, .1, .16], [-.05, .42, .14], [.38, -.38, .1]]) oval(c, x + dx * r, y + dy * r, rr * r, rr * r, '#d9d1b4');
  c.restore();
}
export function paperDot(c, x, y, r, a = 1) { // a small round paper pinned to the wall
  if (a <= 0) return;
  c.save(); c.globalAlpha = clamp(a);
  oval(c, x + 6, y + 8, r, r, 'rgba(60,25,40,.25)');
  oval(c, x, y, r, r, '#fffdf3', 7); oval(c, x, y - r * .7, 7, 7, RED, 3);
  c.restore();
}
// A dark 17th-century wall with wood panelling
export function oldWall(c, t = 0) {
  backdrop(c, '#5a4a6a', '#3e3350');
  c.fillStyle = 'rgba(255,240,210,.06)'; for (let x = 0; x < W; x += 180) c.fillRect(x, 0, 90, 1180);
  box(c, -20, 1180, W + 40, 60, 0, '#6e4a36', 8);
  c.fillStyle = '#8a6448'; c.fillRect(0, 1240, W, H - 1240);
  c.strokeStyle = 'rgba(52,18,47,.35)'; c.lineWidth = 4; for (let y = 1290; y < H; y += 80) { c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); }
}
// Top view of a head looking at a phone; the phone moves nearer and further (d: 0 near .. 1 far). Left hand covers the left eye.
export function testDiagram(c, x, y, s, d, o = {}) {
  const { label = '≈ 20 cm' } = o;
  at(c, x, y, 0, s, s, () => {
    const py = lerp(-150, -250, d);
    // dashed sight line from the right eye to the phone
    c.save(); c.setLineDash([12, 12]); line(c, [[28, -70], [-60, py + 22]], 5, 'rgba(52,18,47,.6)'); c.restore();
    // phone (seen from above: a thin bar)
    box(c, -110, py - 14, 220, 28, 10, '#3d3f58', 7);
    // the head from above
    oval(c, 0, 0, 92, 100, '#6b4a3a', 9); // hair
    oval(c, 0, -30, 70, 54, SKIN, 8); // face front
    oval(c, -88, 6, 18, 26, SKIN, 7); oval(c, 88, 6, 18, 26, SKIN, 7); // ears
    shape(c, [[-10, -80], [10, -80], [0, -102]], SKIN, 6); // nose
    oval(c, 30, -62, 11, 9, '#fffaf0', 4); oval(c, 30, -64, 5, 5, INK); // open right eye
    // left hand over the left eye
    limb(c, [[-150, 80], [-120, -20], [-40, -70]], 30, SKIN);
    oval(c, -36, -72, 34, 24, SKIN, 7);
    // distance arrow
    const ax = 160;
    line(c, [[ax, -80], [ax, py]], 6); shape(c, [[ax - 14, py + 18], [ax + 14, py + 18], [ax, py]], INK, 0); shape(c, [[ax - 14, -98], [ax + 14, -98], [ax, -80]], INK, 0);
    text(c, label, ax + 110, (py - 80) / 2, 40, { fill: INK, lw: 0 });
  });
}
