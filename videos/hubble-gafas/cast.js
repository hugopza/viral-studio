// "Las gafas del Hubble": cast and props. Same house style as palomas-big-bang: thick ink outlines, warm flat colours.
// Every function is a pure function of its arguments (and t). No Math.random, no state between frames.
import { W, H, CX, TAU, INK, at, blob, clamp, ell, hash, ink, lerp, shadow, spline } from '/src/stage/engine.js';

const CREAM = '#fff5db', GOLD = '#ffc65e';
const SILVER = ['#f1efe4', '#d3d4cc', '#aab0ad', '#7f8a8e', '#56616b'];
const FOIL = ['#ffe3a0', '#f2bd62', '#d39445'];
const PANEL = ['#5c7fc0', '#3f5b98', '#8fb0e6'];

// ---------- tiny drawing helpers (same vocabulary as video 3) ----------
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
const between = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k)];
export function mix(a, b, k) {
  const ch = i => Math.round(lerp(parseInt(a.slice(i, i + 2), 16), parseInt(b.slice(i, i + 2), 16), clamp(k)));
  return `rgb(${ch(1)},${ch(3)},${ch(5)})`;
}
export function sparkle(c, x, y, r, col = '#fff3b0') {
  if (r < 1) return;
  shape(c, [[x, y - r], [x + r * .22, y - r * .22], [x + r, y], [x + r * .22, y + r * .22], [x, y + r], [x - r * .22, y + r * .22], [x - r, y], [x - r * .22, y - r * .22]], col, 0);
}

// ---------- space and Earth ----------
export function space(c, t = 0, o = {}) {
  const { tint = 0, drift = 0 } = o;
  const g = c.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, mix('#141a3e', '#1d1640', tint)); g.addColorStop(.6, mix('#23295a', '#2e2160', tint)); g.addColorStop(1, mix('#2f3a72', '#3b2a6e', tint));
  c.fillStyle = g; c.fillRect(0, 0, W, H);
  for (let i = 0; i < 26; i++) { // soft nebula puffs
    const x = W * hash(i * 3 + 7), y = H * hash(i * 3 + 9), r = 140 + 220 * hash(i + 41);
    const f = c.createRadialGradient(x, y, 0, x, y, r);
    f.addColorStop(0, i % 3 ? 'rgba(120,110,200,.10)' : 'rgba(230,120,160,.08)'); f.addColorStop(1, 'rgba(0,0,0,0)');
    c.fillStyle = f; c.fillRect(x - r, y - r, 2 * r, 2 * r);
  }
  for (let i = 0; i < 110; i++) {
    const x = ((W * hash(i * 7 + 1) - drift * (20 + 40 * hash(i))) % W + W) % W, y = H * hash(i * 7 + 3);
    const tw = .55 + .45 * Math.sin(t * (1.5 + 2 * hash(i + 5)) + i);
    const r = (1.5 + 3.5 * hash(i * 7 + 5) ** 3) * tw;
    oval(c, x, y, r, r, i % 5 ? '#fff6dc' : '#bcd2ff');
    if (i % 17 === 0) sparkle(c, x, y, 12 * tw, '#fff6dc');
  }
}

export function earth(c, x, y, r, t = 0) { // a big planet; (x, y) is its centre
  c.save();
  const glow = c.createRadialGradient(x, y, r * .95, x, y, r * 1.12);
  glow.addColorStop(0, 'rgba(140,200,255,.55)'); glow.addColorStop(1, 'rgba(140,200,255,0)');
  c.fillStyle = glow; c.fillRect(x - r * 1.2, y - r * 1.2, r * 2.4, r * 2.4);
  oval(c, x, y, r, r, '#3d8fd0', 12);
  ell(c, x, y, r - 6, r - 6); c.clip();
  const spin = t * 18;
  for (let i = 0; i < 9; i++) { // continents slide slowly
    const cx = x - r + ((hash(i * 5 + 2) * 2 * r + spin) % (2.4 * r)), cy = y - r * .9 + hash(i * 5 + 3) * r * 1.6;
    const s = r * (.12 + .16 * hash(i + 12));
    const pts = Array.from({ length: 9 }, (_, k) => { const a = k / 9 * TAU, d = s * (.7 + .5 * hash(i * 13 + k)); return [cx + Math.cos(a) * d * 1.3, cy + Math.sin(a) * d * .8]; });
    round(c, pts, i % 3 ? '#7fb36a' : '#d8c07c', 0);
  }
  for (let i = 0; i < 7; i++) { // clouds
    const cx = x - r + ((hash(i * 9 + 4) * 2 * r + spin * 1.6) % (2.4 * r)), cy = y - r * .85 + hash(i * 9 + 6) * r * 1.5;
    oval(c, cx, cy, r * (.14 + .1 * hash(i)), r * .035, 'rgba(255,255,255,.75)');
  }
  const sh = c.createRadialGradient(x - r * .4, y - r * .5, r * .2, x, y, r * 1.05);
  sh.addColorStop(0, 'rgba(255,255,255,.12)'); sh.addColorStop(.7, 'rgba(0,0,0,0)'); sh.addColorStop(1, 'rgba(20,10,60,.35)');
  c.fillStyle = sh; c.fillRect(x - r, y - r, 2 * r, 2 * r);
  c.restore();
  ell(c, x, y, r, r); stroke(c, INK, 12);
}

// ---------- galaxy: blur is the spherical aberration ----------
export function galaxy(c, x, y, r, t = 0, o = {}) {
  const { blur = 0, spin = .15 } = o;
  c.save();
  if (blur > .5) c.filter = `blur(${blur}px)`;
  at(c, x, y, -.35, 1, .62, () => {
    const g = c.createRadialGradient(0, 0, 0, 0, 0, r);
    g.addColorStop(0, 'rgba(255,240,200,.95)'); g.addColorStop(.25, 'rgba(255,190,140,.45)'); g.addColorStop(1, 'rgba(120,110,220,0)');
    c.fillStyle = g; c.fillRect(-r, -r, 2 * r, 2 * r);
    for (let arm = 0; arm < 2; arm++) {
      const pts = [];
      for (let i = 0; i <= 40; i++) { const d = i / 40 * r * .95, a = arm * Math.PI + d / r * 4.2 + t * spin; pts.push([Math.cos(a) * d, Math.sin(a) * d]); }
      path(c, pts); stroke(c, 'rgba(190,200,255,.55)', r * .16); stroke(c, 'rgba(255,236,210,.7)', r * .05);
    }
    for (let i = 0; i < 120; i++) {
      const arm = i % 2, d = (i / 120) * r * .95, a = arm * Math.PI + d / r * 4.2 + t * spin + (hash(i) - .5) * .5;
      oval(c, Math.cos(a) * d, Math.sin(a) * d, 2 + 4 * hash(i + 9), 2 + 4 * hash(i + 9), hash(i + 4) > .5 ? '#ffe6b0' : '#b9c8ff');
    }
    oval(c, 0, 0, r * .12, r * .12, '#fff8e4');
  });
  c.restore();
}

// ---------- the Hubble Space Telescope (cartoon) ----------
// Local origin: the middle of the tube. It faces right: the aperture door is at the right end.
// eyes: a face on the tube. mood: 'happy' | 'squint' | 'sad' | 'surprised'. specs: 0..1 the glasses slide on.
function eye(c, x, y, r, mood, look, blink) {
  if (mood === 'squint' || blink > .8) { curve(c, [x - r, y], [x, y - r * .5], [x + r, y], 7); curve(c, [x - r * .8, y + 8], [x, y + 4], [x + r * .8, y + 10], 5); return; }
  const ry = (mood === 'surprised' ? 1.15 : 1) * r * (1 - blink);
  oval(c, x, y, r * (mood === 'surprised' ? 1.1 : 1), ry, CREAM, 6);
  if (ry > 4) {
    oval(c, x + look * r * .3, y + r * .1, r * .48, Math.min(ry * .8, r * .55), INK);
    oval(c, x + look * r * .3 - r * .16, y - r * .12, r * .14, r * .14, '#fffaf0');
  }
}
export function specs(c, x, y, s = 1, o = {}) { // cartoon round glasses; origin between the lenses
  const { arm = 1, shine = 0 } = o;
  at(c, x, y, o.rot ?? 0, s, s, () => {
    if (arm > 0) line(c, [[-150, -6], [-150 - 140 * arm, -20]], 14);
    for (const ex of [-75, 75]) {
      ell(c, ex, 0, 64, 60); c.fillStyle = 'rgba(200,235,255,.28)'; c.fill(); stroke(c, INK, 26); stroke(c, '#c2463f', 13);
      curve(c, [ex - 36, -26], [ex - 20, -44], [ex + 4, -44], 7, `rgba(255,255,255,${.6 + .4 * shine})`);
    }
    curve(c, [-14, -8], [0, -26], [14, -8], 22); curve(c, [-14, -8], [0, -26], [14, -8], 10, '#c2463f');
  });
}
export function hubble(c, o = {}) {
  const { t = 0, door = .9, panels = 1, mood = 'happy', look = 0, blink = 0, specs: sp = 0, cut = 0, face = 1, glow = 0 } = o;
  figure(c, o, () => {
    // solar wings behind the tube
    const wing = (dir) => {
      const len = 360 * clamp(panels), wd = 118;
      line(c, [[-70, 0], [-70, dir * (120 + len)]], 18); line(c, [[-70, 0], [-70, dir * (120 + len)]], 8, SILVER[2]);
      if (len < 5) return;
      const y0 = dir * 120, y1 = dir * (120 + len);
      box(c, -70 - wd / 2, Math.min(y0, y1), wd, Math.abs(y1 - y0), 6, PANEL[0], 8);
      for (let k = 1; k < 8; k++) line(c, [[-70 - wd / 2 + 6, lerp(y0, y1, k / 8)], [-70 + wd / 2 - 6, lerp(y0, y1, k / 8)]], 3, PANEL[1]);
      line(c, [[-70, y0], [-70, y1]], 3, PANEL[1]);
      line(c, [[-70 - wd / 2 + 14, lerp(y0, y1, .1)], [-70 - wd / 2 + 14, lerp(y0, y1, .9)]], 5, PANEL[2]);
    };
    wing(-1); wing(1);
    // antenna boom
    line(c, [[40, -110], [70, -190]], 12); line(c, [[40, -110], [70, -190]], 5, SILVER[2]);
    at(c, 76, -200, .5, 1, 1, () => { ell(c, 0, 0, 34, 14); ink(c, SILVER[0], 6); oval(c, 0, 0, 5, 5, INK); });
    // aft shroud (foil) and equipment bay
    box(c, -400, -128, 250, 256, 26, FOIL[1], 9);
    for (let k = 0; k < 4; k++) line(c, [[-380 + k * 60, -118], [-372 + k * 60, 118]], 4, FOIL[2]);
    curve(c, [-385, -100], [-340, -112], [-290, -98], 7, FOIL[0]);
    // main tube with blanket panels
    box(c, -170, -112, 470, 224, 22, SILVER[1], 9);
    for (let k = 1; k < 5; k++) line(c, [[-170 + k * 94, -108], [-170 + k * 94, 108]], 4, SILVER[2]);
    line(c, [[-165, -60], [295, -60]], 3, SILVER[2]);
    curve(c, [-150, -92], [60, -104], [280, -92], 8, SILVER[0]);
    if (cut > 0) { // cutaway: the inside, the main mirror (left) and the small one (right)
      c.save(); c.globalAlpha = clamp(cut);
      box(c, -150, -96, 432, 192, 14, '#26314d', 6);
      c.beginPath(); c.moveTo(-138, -88); c.quadraticCurveTo(-104, 0, -138, 88); c.lineTo(-150, 88); c.lineTo(-150, -88); c.closePath(); ink(c, '#bfe3ef', 6);
      box(c, -152, -14, 18, 28, 4, '#26314d', 0);
      line(c, [[210, -28], [210, 28]], 14); line(c, [[210, -28], [210, 28]], 7, '#bfe3ef');
      line(c, [[230, -80], [210, -28]], 5, SILVER[3]); line(c, [[230, 80], [210, 28]], 5, SILVER[3]);
      c.restore();
    }
    // aperture ring and door (hinged on top)
    box(c, 290, -120, 46, 240, 14, SILVER[2], 9);
    at(c, 336, -120, -clamp(door) * 2.5, 1, 1, () => { box(c, -8, 0, 22, 240, 10, SILVER[0], 8); line(c, [[3, 30], [3, 210]], 4, SILVER[2]); });
    if (glow > 0) { const g = c.createRadialGradient(340, 0, 0, 340, 0, 150); g.addColorStop(0, `rgba(255,240,190,${.6 * glow})`); g.addColorStop(1, 'rgba(255,240,190,0)'); c.fillStyle = g; c.fillRect(190, -150, 300, 300); }
    // face
    if (face > 0 && cut < .5) {
      eye(c, 150, -18, 36, mood, look, blink); eye(c, 232, -18, 36, mood, look, blink);
      if (mood === 'sad') { line(c, [[120, -70], [170, -62]], 7); line(c, [[212, -62], [262, -70]], 7); }
      if (mood === 'surprised') { curve(c, [120, -74], [148, -88], [176, -76], 7); curve(c, [206, -76], [234, -88], [262, -74], 7); }
      const mY = 58;
      if (mood === 'happy') { c.beginPath(); c.moveTo(166, mY - 6); c.quadraticCurveTo(192, mY + 26, 218, mY - 6); c.closePath(); ink(c, '#a84a5a', 6); }
      else if (mood === 'surprised') oval(c, 192, mY + 4, 13, 16, '#a84a5a', 6);
      else curve(c, [170, mY + 8], [192, mY - 6], [214, mY + 8], 7);
      oval(c, 118, 30, 16, 9, 'rgba(240,130,130,.45)'); oval(c, 266, 30, 16, 9, 'rgba(240,130,130,.45)');
    }
    if (sp > 0) specs(c, 191, -18 - 260 * (1 - ease3(sp)), .62, { arm: 1, shine: (Math.sin(t * 3) + 1) / 2 });
  });
}
const ease3 = k => 1 - (1 - clamp(k)) ** 3;

// ---------- the primary mirror (front view, tilted) ----------
export function mirror(c, x, y, r, o = {}) {
  const { t = 0, tilt = .35, shine = 1, edge = 0 } = o;
  at(c, x, y, 0, 1, 1, () => {
    oval(c, 0, 26, r, r * tilt, '#8b949b', 10);
    oval(c, 0, 0, r, r * tilt, '#d9eef2', 10);
    const g = c.createLinearGradient(-r, -r * tilt, r, r * tilt);
    g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(.45 + .1 * Math.sin(t), `rgba(255,255,255,${.7 * shine})`); g.addColorStop(.6 + .1 * Math.sin(t), 'rgba(255,255,255,0)');
    ell(c, 0, 0, r - 12, r * tilt - 6); c.fillStyle = g; c.fill();
    oval(c, 0, 0, r * .16, r * .16 * tilt, '#46505e', 6);
    if (edge > 0) { ell(c, 0, 0, r - 16, r * tilt - 8); c.setLineDash([22, 16]); stroke(c, `rgba(224,87,79,${clamp(edge)})`, 14); c.setLineDash([]); }
  });
}
// profile of the mirror: what it should be (dashed) and what it was (flatter edge)
export function profile(c, x, y, w, o = {}) {
  const { flat = 0, ideal = 1, exaggerate = 1 } = o;
  const curveY = (u, f) => { const base = -u * u * 120; return base + f * exaggerate * 55 * Math.max(0, Math.abs(u) - .45) ** 2 / .3; };
  at(c, x, y, 0, 1, 1, () => {
    const pts = k => Array.from({ length: 41 }, (_, i) => { const u = -1 + i / 20; return [u * w / 2, curveY(u, k)]; });
    const body = pts(flat);
    path(c, [...body, [w / 2, 70], [-w / 2, 70]], true); ink(c, '#cfe6ea', 10);
    path(c, body); stroke(c, '#7fd3e6', 12);
    if (ideal > 0) { c.save(); c.globalAlpha = clamp(ideal); path(c, pts(0)); c.setLineDash([18, 14]); stroke(c, GOLD, 9); c.setLineDash([]); c.restore(); }
  });
}

// ---------- people: astronauts and clean-room technicians share one body ----------
const SUIT = { astro: { suit: '#f4f1e8', shade: '#d6d2c6', trim: '#d9543f' }, tech: { suit: '#eef3f6', shade: '#c8d4db', trim: '#5c86b8' } };
export function person(c, o = {}) {
  const { t = 0, kind = 'astro', variant = 0, wave = 0, reach = 0, target = [120, -300], cheer = 0, shrug = 0, point = 0, float = 0, visor = 1, look = 0, mood = 'happy', hold = null } = o;
  const P = SUIT[kind];
  const skin = variant ? '#c98a62' : '#f1c09a';
  const bob = float * Math.sin(t * 2.2) * 8;
  const pose = side => { // returns [elbow, hand] for side -1 (back) / 1 (front)
    let e = [side * 62, -210], h = [side * 70, -150];
    const aim = (te, th, w) => { if (w <= 0) return; e = between(e, te, w); h = between(h, th, w); };
    aim([side * 92, -270], [side * 108, -350 + 10 * Math.sin(t * 9 + side)], cheer);
    aim([side * 80, -240], [side * 110, -230], shrug);
    if (side === 1) {
      aim([96, -275], [130 + 30 * Math.sin(t * 12), -360], wave);
      aim(between([60, -220], target, .5), target, reach);
      aim([110, -250], [190, -262], point);
    }
    if (side === -1 && float > 0) aim([-90, -210], [-120, -190 + 14 * Math.sin(t * 2)], float * (1 - cheer));
    return [e, h];
  };
  figure(c, o, () => {
    at(c, 0, bob, float * .06 * Math.sin(t * 1.3), 1, 1, () => {
      if (!float) shadow(c, 0, 2, 90, .22);
      if (kind === 'astro') box(c, -102, -300, 70, 150, 18, P.shade, 8); // backpack
      for (const side of [-1, 1]) { // legs
        const kick = float * Math.sin(t * 2 + side) * 14;
        limb(c, [[side * 30, -130], [side * 36 + kick * .5, -70], [side * 34 + kick, -28]], 40, P.suit);
        box(c, side * 34 + kick - 30, -34, 62, 34, 14, kind === 'astro' ? P.shade : '#7aa1c9', 7);
      }
      const back = pose(-1), front = pose(1);
      const arm = (side, [e, h]) => { limb(c, [[side * 50, -250], e, h], 34, P.suit); line(c, [between(e, h, .55), between(e, h, .62)], 30, INK); line(c, [between(e, h, .55), between(e, h, .62)], 22, P.trim); };
      arm(-1, back); oval(c, ...back[1], 22, 20, kind === 'astro' ? P.shade : '#b6d1e8', 7);
      round(c, [[-62, -270], [-30, -292], [30, -292], [62, -270], [60, -160], [52, -120], [-52, -120], [-60, -160]], P.suit, 9); // torso
      box(c, -38, -250, 76, 52, 10, kind === 'astro' ? '#cfd4d8' : P.shade, 6);
      if (kind === 'astro') { oval(c, -18, -224, 8, 8, '#d9543f', 4); oval(c, 6, -224, 8, 8, '#4f86c6', 4); oval(c, 28, -224, 7, 7, GOLD, 4); }
      else line(c, [[0, -286], [0, -130]], 5, P.shade);
      line(c, [[-56, -150], [56, -150]], 8, P.trim);
      // head
      at(c, 0, -330, shrug * .12 * Math.sin(t * 4), 1, 1, () => {
        if (kind === 'astro') {
          oval(c, 0, 0, 82, 80, P.suit, 9);
          oval(c, 8, 4, 62, 54, skin, 6);
          const fx = 8 + look * 10;
          for (const ex of [-14, 22]) { oval(c, fx + ex, -2, 9, 12, CREAM, 3); oval(c, fx + ex + 2 + look * 2, 0, 4.5, 7, INK); }
          if (mood === 'happy') curve(c, [fx - 12, 26], [fx + 4, 40], [fx + 20, 26], 5); else curve(c, [fx - 10, 32], [fx + 4, 26], [fx + 18, 32], 5);
          ell(c, 8, 2, 66, 58); c.fillStyle = `rgba(255,200,90,${.78 * visor})`; c.fill(); // gold sun visor
          if (visor > .2) curve(c, [-34, -26], [-10, -46], [20, -46], 9, `rgba(255,255,255,${.7 * visor})`);
          ell(c, 8, 2, 66, 58); stroke(c, INK, 7);
          box(c, -14, -92, 28, 18, 6, P.shade, 5);
        } else {
          oval(c, 0, 0, 70, 74, P.suit, 9); // hood
          oval(c, 6, 0, 50, 46, skin, 6);
          const fx = 6 + look * 10;
          for (const ex of [-14, 20]) { oval(c, fx + ex, -10, 8, 10, CREAM, 3); oval(c, fx + ex + 2 + look * 2, -8, 4, 6, INK); }
          if (mood === 'sad' || shrug > .3) { line(c, [[fx - 24, -30], [fx - 6, -26]], 5); line(c, [[fx + 12, -26], [fx + 30, -30]], 5); }
          box(c, -34, 6, 80, 38, 14, '#a9c7e3', 6); // face mask
          line(c, [[-28, 22], [40, 22]], 3, '#7ea4c8');
        }
      });
      if (hold) hold(front[1]);
      arm(1, front); oval(c, ...front[1], 22, 20, kind === 'astro' ? P.shade : '#b6d1e8', 7);
    });
  });
}

// ---------- the space shuttle (side view, facing right) ----------
export function shuttle(c, o = {}) {
  const { bay = 0, t = 0, flame = 0 } = o;
  figure(c, o, () => {
    shape(c, [[-300, 40], [-40, 40], [210, 110], [-300, 110]], '#3c3f4f', 9); // dark wing under side
    shape(c, [[-420, -40], [-330, -230], [-270, -230], [-280, -40]], '#e9e6dc', 9); // tail fin
    line(c, [[-330, -200], [-300, -60]], 4, '#c9c5b8');
    box(c, -440, -20, 70, 90, 14, '#5d6170', 8); // engine pod
    for (const [ey, r] of [[0, 22], [46, 22], [24, 16]]) { oval(c, -452, ey, 14, r, '#2e3040', 7); }
    if (flame > 0) for (const ey of [0, 46]) { const f = flame * (1 + .15 * Math.sin(t * 40 + ey)); shape(c, [[-466, ey - 16], [-466 - 140 * f, ey], [-466, ey + 16]], '#ffb347', 6); shape(c, [[-466, ey - 8], [-466 - 70 * f, ey], [-466, ey + 8]], '#fff2b0', 0); }
    // fuselage
    c.beginPath(); c.moveTo(-430, -40); c.lineTo(250, -40); c.bezierCurveTo(380, -40, 450, 10, 460, 50); c.bezierCurveTo(450, 80, 400, 90, 300, 90); c.lineTo(-430, 90); c.closePath(); ink(c, '#f2efe6', 10);
    c.beginPath(); c.moveTo(-430, 60); c.lineTo(330, 60); c.bezierCurveTo(400, 62, 440, 70, 458, 58); c.bezierCurveTo(448, 82, 400, 90, 300, 90); c.lineTo(-430, 90); c.closePath(); ink(c, '#3c3f4f', 6); // black belly
    shape(c, [[250, -30], [310, -30], [340, -6], [270, -6]], '#2f4060', 5); // cockpit windows
    line(c, [[290, -30], [300, -6]], 4);
    // payload bay doors
    if (bay > 0) { // open bay: a dark slot along the top with ribs
      c.beginPath(); c.roundRect(-262, -40 - 18 * clamp(bay), 492, 30 * clamp(bay), 6); ink(c, '#3b4256', 6);
      for (let k = 0; k < 6; k++) line(c, [[-230 + k * 88, -50 * clamp(bay)], [-230 + k * 88, -40 + 8 * clamp(bay)]], 3, '#6b7388');
    } else line(c, [[-260, -40], [230, -40]], 4, '#cfcabd');
    for (let k = 0; k < 5; k++) line(c, [[-230 + k * 100, -34], [-230 + k * 100, 54]], 3, '#d8d4c8');
  });
}

// ---------- COSTAR: a box with ten small mirrors on arms ----------
export function costar(c, o = {}) {
  const { open = 0, t = 0, label = true, glasses = 0 } = o;
  figure(c, o, () => {
    shadow(c, 0, 4, 160, .22);
    shape(c, [[-120, -400], [-80, -430], [150, -430], [110, -400]], SILVER[0], 8);
    shape(c, [[110, -400], [150, -430], [150, -30], [110, 0]], SILVER[3], 8);
    box(c, -120, -400, 230, 400, 10, SILVER[1], 9);
    for (let k = 1; k < 4; k++) line(c, [[-110, -400 + k * 100], [100, -400 + k * 100]], 4, SILVER[2]);
    if (label) { box(c, -90, -380, 170, 46, 8, CREAM, 5); c.font = '30px Lilita'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = INK; c.fillText('COSTAR', -5, -356); }
    for (let i = 0; i < 10; i++) { // five pairs of mirrors swing out
      const side = i % 2 ? 1 : -1, row = Math.floor(i / 2), y0 = -290 + row * 60;
      const k = clamp(open * 1.6 - row * .15);
      const base = side < 0 ? [-120, y0] : [110, y0];
      const tip = [base[0] + side * 90 * k, y0 - 16 * k];
      if (k <= 0) continue;
      line(c, [base, tip], 12); line(c, [base, tip], 5, SILVER[3]);
      at(c, tip[0], tip[1], side * .5 + .1 * Math.sin(t * 2 + i), 1, 1, () => { oval(c, 0, 0, 22 * k, 16 * k, '#cfeef7', 5); curve(c, [-10 * k, -4 * k], [-2 * k, -10 * k], [8 * k, -8 * k], 3, '#fff'); });
    }
    if (glasses > 0) specs(c, 0, -470, .55 * glasses, { arm: 0 });
  });
}

// ---------- the test rig: a tower with a lens, a metal rod and a cap ----------
export function rig(c, o = {}) {
  const { lens = 0, t = 0, beam = 0, warn = 0 } = o;
  figure(c, o, () => {
    shadow(c, 0, 4, 170, .22);
    box(c, -150, -30, 300, 30, 6, '#6a6f7c', 8);
    for (const x of [-110, 110]) { line(c, [[x, -30], [x, -620]], 22); line(c, [[x, -30], [x, -620]], 12, '#9aa3ad'); }
    box(c, -130, -650, 260, 40, 8, '#7a8592', 8);
    box(c, -90, -600, 180, 36, 6, '#cfeef7', 7); // upper mirror
    box(c, -90, -150, 180, 36, 6, '#cfeef7', 7); // lower mirror
    const ly = -380 + lens; // the field lens, which can sit in the wrong place
    line(c, [[-110, ly], [-60, ly]], 8, '#4a5260'); line(c, [[60, ly], [110, ly]], 8, '#4a5260');
    ell(c, 0, ly, 62, 20); ink(c, '#a6e1f2', 7);
    curve(c, [-36, ly - 6], [0, ly - 14], [30, ly - 6], 4, '#fff');
    if (warn > 0) { ell(c, 0, ly, 92, 42); c.setLineDash([16, 12]); stroke(c, `rgba(224,87,79,${clamp(warn)})`, 9); c.setLineDash([]); }
    if (beam > 0) { c.save(); c.globalAlpha = clamp(beam); line(c, [[0, -580], [0, -170]], 16, 'rgba(255,240,160,.5)'); line(c, [[0, -580], [0, -170]], 5, '#fff1a6'); c.restore(); }
  });
}

// ---------- the museum ----------
export function museum(c, t = 0) {
  c.fillStyle = '#d9c2a0'; c.fillRect(0, 0, W, H);
  c.fillStyle = '#c9ad87'; for (let x = 0; x < W; x += 180) c.fillRect(x, 0, 8, 1150);
  c.fillStyle = '#8f5f4c'; c.fillRect(0, 1150, W, H);
  c.strokeStyle = 'rgba(60,30,30,.25)'; c.lineWidth = 4; for (let y = 1200; y < H; y += 80) { c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); }
  for (const x of [130, 950]) { // spotlights
    const g = c.createRadialGradient(x, 0, 0, x, 300, 700); g.addColorStop(0, 'rgba(255,245,210,.45)'); g.addColorStop(1, 'rgba(255,245,210,0)'); c.fillStyle = g; c.fillRect(0, 0, W, 1200);
  }
}
export function plinth(c, x, y, w = 420, h = 260) {
  shadow(c, x, y + 4, w * .62, .25);
  shape(c, [[x - w / 2, y - h], [x - w / 2 + 30, y - h - 34], [x + w / 2 + 30, y - h - 34], [x + w / 2, y - h]], '#f4ead6', 8);
  box(c, x - w / 2, y - h, w, h, 6, '#e3d3b6', 8);
  box(c, x - 90, y - h * .6, 180, 60, 6, GOLD, 6);
}
export function stanchion(c, x, y) {
  line(c, [[x, y], [x, y - 170]], 20); line(c, [[x, y], [x, y - 170]], 10, GOLD);
  oval(c, x, y - 176, 16, 16, GOLD, 6); oval(c, x, y, 40, 12, '#a4782f', 6);
}
export function rope(c, a, b) { curve(c, a, [(a[0] + b[0]) / 2, Math.max(a[1], b[1]) + 70], b, 22); curve(c, a, [(a[0] + b[0]) / 2, Math.max(a[1], b[1]) + 70], b, 12, '#b0353f'); }

// ---------- a human hair, magnified ----------
export function hair(c, x, y, len, thick, o = {}) {
  const { sliver = 0, rot = -.12 } = o;
  at(c, x, y, rot, 1, 1, () => {
    box(c, -len / 2, -thick / 2, len, thick, thick / 2, '#7a4a36', 10);
    for (let i = 0; i < 9; i++) { const xx = -len / 2 + 40 + i * (len - 80) / 8; curve(c, [xx, -thick / 2 + 6], [xx + 26, 0], [xx, thick / 2 - 6], 4, '#5d3527'); }
    curve(c, [-len / 2 + 30, -thick / 2 + 14], [0, -thick / 2 + 4], [len / 2 - 30, -thick / 2 + 14], 6, '#a8705a');
    if (sliver > 0) { // 1/50 of the thickness, as a bright band on the edge
      const s = thick / 50;
      c.fillStyle = '#ffd84a'; c.fillRect(-len / 2 + 20, -thick / 2 - s * 1.0 - 2, (len - 40) * clamp(sliver), Math.max(4, s * 2));
    }
  });
}
