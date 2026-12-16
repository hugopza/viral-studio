// "Copos gemelos": cast and props. House style: thick ink outlines, warm flat colours, cartoon faces.
// Snow crystals are drawn procedurally from a "weather history" (one humidity value and one cloud band per growth step):
// the same arm is repeated six times, so symmetry comes from the shared history, as in the science. Nothing traces or
// imitates Bentley's, Libbrecht's or Nakaya's pictures. People are generic cartoon designs, no likenesses.
// Every function is a pure function of its arguments (and t). No Math.random, no state between frames.
import { W, H, CX, TAU, INK, at, blob, clamp, ell, hash, ink, lerp, shadow, spline, text } from '/src/stage/engine.js';

export const CREAM = '#fff5db', GOLD = '#ffc65e', RED = '#e0574f', ICE = '#eef9ff', LAMP = '#ffd27a', VIOLET = '#8b7fe0', TEAL = '#4fb8b0';
export const BANDS = ['#9fdcff', '#c9b2ff', '#ffb9d2', '#a9efcf', '#ffe29a', '#8fc8ff'];
const SKIN = '#f3c6a2', WOOD = '#b9784a', WOOD2 = '#7d4a2e';

// ---------- tiny drawing helpers ----------
export function stroke(c, color, width) { c.strokeStyle = color; c.lineWidth = width; c.lineCap = c.lineJoin = 'round'; c.stroke(); }
function path(c, pts, close = false) { c.beginPath(); c.moveTo(...pts[0]); for (const p of pts.slice(1)) c.lineTo(...p); if (close) c.closePath(); }
export function line(c, pts, w, color = INK) { path(c, pts); stroke(c, color, w); }
export function curve(c, a, k, b, w, color = INK) { c.beginPath(); c.moveTo(...a); c.quadraticCurveTo(...k, ...b); stroke(c, color, w); }
function paint(c, color, w) { if (w) ink(c, color, w); else { c.fillStyle = color; c.fill(); } }
export function shape(c, pts, color, w = 8) { path(c, pts, true); paint(c, color, w); }
export function round(c, pts, color, w = 8) { c.beginPath(); blob(c, pts); paint(c, color, w); }
export function oval(c, x, y, rx, ry, color, w = 0, rot = 0) { ell(c, x, y, rx, ry, rot); paint(c, color, w); }
export function box(c, x, y, w, h, r, color, lw = 7) { c.beginPath(); c.roundRect(x, y, w, h, r); paint(c, color, lw); }
const rgb = s => s[0] === '#' ? [1, 3, 5].map(i => parseInt(s.slice(i, i + 2), 16)) : s.slice(s.indexOf('(') + 1, -1).split(',').map(Number);
export function mix(a, b, k) { const A = rgb(a), B = rgb(b); return `rgb(${A.map((v, i) => Math.round(lerp(v, B[i], clamp(k)))).join(',')})`; }
export function hexPts(r, rot = 0, sy = 1) { return Array.from({ length: 6 }, (_, i) => [Math.cos(i * TAU / 6 + rot) * r, Math.sin(i * TAU / 6 + rot) * r * sy]); }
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
// A small cartoon face: mood 'happy' | 'shock' | 'meh' | 'sleepy' | 'wink' | 'sad'
export function face(c, x, y, r, mood = 'happy', look = [0, 0]) {
  const dx = r * .38, ey = y - r * .1, er = r * .17, lx = look[0] * er * .5, ly = look[1] * er * .5, lw = Math.max(2.5, r * .08);
  for (const s of [-1, 1]) {
    const ex = x + s * dx;
    if (mood === 'sleepy' || (mood === 'wink' && s > 0)) { curve(c, [ex - er, ey], [ex, ey + er * .9], [ex + er, ey], lw); continue; }
    const b = mood === 'shock' ? 1.25 : 1;
    oval(c, ex, ey, er * b, er * 1.2 * b, CREAM, Math.max(2.5, r * .06));
    oval(c, ex + lx, ey + ly + er * .15, er * .55 * b, er * .7 * b, INK);
    oval(c, ex + lx - er * .2, ey + ly - er * .15, er * .2, er * .2, '#fff');
  }
  oval(c, x - r * .62, y + r * .22, r * .14, r * .08, 'rgba(240,110,140,.55)'); oval(c, x + r * .62, y + r * .22, r * .14, r * .08, 'rgba(240,110,140,.55)');
  const my = y + r * .3;
  if (mood === 'shock') oval(c, x, my + r * .05, r * .13, r * .17, '#8c2b4a', lw * .7);
  else if (mood === 'meh') line(c, [[x - r * .18, my + r * .04], [x + r * .18, my + r * .04]], lw);
  else if (mood === 'sad') curve(c, [x - r * .2, my + r * .1], [x, my - r * .05], [x + r * .2, my + r * .1], lw);
  else if (mood === 'sleepy') curve(c, [x - r * .12, my], [x, my + r * .1], [x + r * .12, my], lw);
  else { c.beginPath(); c.moveTo(x - r * .25, my - r * .02); c.quadraticCurveTo(x, my + r * .38, x + r * .25, my - r * .02); c.closePath(); ink(c, '#8c2b4a', lw * .7); }
}

// ---------- the snow crystal ----------
// A weather history: one step per sixth of the growth. h = humidity (0..1): humid steps sprout side branches, dry steps
// thicken the arm into a little plate. b = the cloud band (colour) the crystal was in.
export function history(seed, n = 6) {
  return Array.from({ length: n }, (_, k) => ({ h: .2 + .8 * hash(seed * 17.31 + k * 5.13), b: Math.floor(hash(seed * 3.77 + k * 11.9) * BANDS.length) }));
}
// grow 0..1. eps: small random change of branch lengths (a twin that is not exactly equal). odd {arm, k, f}: one branch
// of one arm drawn f times longer (the circled difference). tint 0..1: colour each part by the band it grew in.
export function flake(c, x, y, R, o = {}) {
  const { hist, grow = 1, rot = 0, eps = 0, epsSeed = 1, odd = null, mood = null, look = [0, 0], tint = 0, a = 1, col = ICE, glow = 0 } = o;
  if (R <= 2 || a <= 0) return;
  const n = hist.length, P0 = .17, SP = .83, g = clamp(grow), segs = [], plates = [];
  for (let k = 0; k < n; k++) {
    const s0 = k / n, s1 = (k + 1) / n; if (g <= s0) break;
    const r0 = P0 + SP * s0, r1 = P0 + SP * Math.min(g, s1), hk = hist[k].h, cc = tint ? mix(col, BANDS[hist[k].b], tint) : col;
    segs.push({ p: [[r0 - .01, 0], [r1, 0]], w: .085 - .03 * s0, col: cc });
    if (hk > .5) {
      let Lm = (.09 + .3 * (hk - .5) / .5) * (1 - .55 * s0);
      if (eps) Lm *= 1 + eps * (hash(epsSeed * 31.7 + k * 7.3) - .5) * 2;
      const bl = Lm * clamp((g - s0) / (2.2 / n)), rb = r0 + .03;
      for (const sg of [-1, 1]) {
        segs.push({ p: [[rb, 0], [rb + bl * .5, sg * bl * .866]], w: .05, col: cc, k });
        if (hk > .78 && bl > .06) { const mx = rb + bl * .28, my = sg * bl * .485; segs.push({ p: [[mx, my], [mx + bl * .3, my]], w: .035, col: cc, k }); }
      }
    } else {
      const pw = (.05 + .08 * (.5 - hk) / .5) * clamp((g - s0) * n * 1.5), q = (r1 - r0) * .25;
      plates.push({ pts: [[r0, 0], [r0 + q, -pw], [r1 - q, -pw], [r1, 0], [r1 - q, pw], [r0 + q, pw]], col: cc });
    }
  }
  const ow = Math.min(8, R * .035) / R;
  at(c, x, y, rot, R, R, () => {
    c.save(); c.globalAlpha *= clamp(a);
    if (glow > 0) { const gg = c.createRadialGradient(0, 0, .1, 0, 0, 1.3); gg.addColorStop(0, `rgba(255,255,255,${.35 * glow})`); gg.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = gg; c.fillRect(-1.4, -1.4, 2.8, 2.8); }
    for (const pass of [0, 1]) for (let i = 0; i < 6; i++) {
      c.save(); c.rotate(i * TAU / 6 - TAU / 4);
      for (const p of plates) { path(c, p.pts, true); if (pass) { c.fillStyle = p.col; c.fill(); } else { c.fillStyle = INK; c.fill(); stroke(c, INK, ow * 2); } }
      for (const s of segs) {
        let [p0, p1] = s.p;
        if (odd && odd.arm === i && odd.k === s.k) p1 = [p0[0] + (p1[0] - p0[0]) * odd.f, p0[1] + (p1[1] - p0[1]) * odd.f];
        path(c, [p0, p1]); stroke(c, pass ? s.col : INK, pass ? s.w : s.w + ow * 2);
      }
      c.restore();
    }
    const hx = hexPts(P0 + .02, 0); path(c, hx, true); c.fillStyle = tint ? mix(col, BANDS[hist[0].b], tint * .6) : col; c.fill(); stroke(c, INK, ow * 1.6);
    path(c, hexPts(P0 * .55, 0), true); stroke(c, 'rgba(120,180,220,.55)', .02);
    c.restore();
  });
  if (mood) face(c, x, y + R * .02, R * .15, mood, look);
}
// Where arm i's tip is (for labels and little tip faces).
export const tipOf = (x, y, R, i, rot = 0, grow = 1, f = 1) => { const a = rot + i * TAU / 6 - TAU / 4, r = R * (.17 + .83 * clamp(grow)) * f; return [x + Math.cos(a) * r, y + Math.sin(a) * r]; };

// A hexagonal plate crystal and a hollow hexagonal column (side view), for the shape diagram and Knight's crystals.
export function plate(c, x, y, r, o = {}) {
  const { rot = 0, col = ICE, branches = 0 } = o;
  at(c, x, y, rot, 1, 1, () => {
    if (branches > 0) for (let i = 0; i < 6; i++) { const a = i * TAU / 6, p = [Math.cos(a) * r * (1 + .5 * branches), Math.sin(a) * r * (1 + .5 * branches)]; line(c, [[0, 0], p], r * .28, INK); line(c, [[0, 0], p], r * .16, col); }
    shape(c, hexPts(r), col, Math.max(4, r * .09));
    shape(c, hexPts(r * .55), 'rgba(170,215,240,.6)', 0);
    line(c, [[-r * .45, -r * .55], [-r * .1, -r * .75]], Math.max(3, r * .08), '#fff');
  });
}
export function column(c, x, y, L, r, o = {}) {
  const { rot = 0, col = ICE, hollow = 1, mood = null } = o, sy = .42, hw = r * .866;
  at(c, x, y, rot, 1, 1, () => {
    box(c, -hw, -L / 2, hw * 2, L, 4, col, Math.max(4, r * .1));
    line(c, [[-hw * .35, -L / 2 + r * .3], [-hw * .35, L / 2]], Math.max(3, r * .06), 'rgba(150,200,230,.7)');
    line(c, [[hw * .35, -L / 2 + r * .3], [hw * .35, L / 2]], Math.max(3, r * .06), 'rgba(150,200,230,.7)');
    line(c, [[-hw * .7, -L * .3], [-hw * .7, L * .3]], Math.max(3, r * .07), 'rgba(255,255,255,.9)');
    for (const e of [-1, 1]) {
      at(c, 0, e * L / 2, 0, 1, 1, () => {
        shape(c, hexPts(r, TAU / 12, sy), col, Math.max(4, r * .1));
        if (hollow) shape(c, hexPts(r * .55, TAU / 12, sy), 'rgba(90,140,190,.85)', Math.max(3, r * .06));
      });
    }
    if (mood) face(c, 0, 0, r * .8, mood);
  });
}

// ---------- backgrounds ----------
export function backdrop(c, top, bottom) {
  const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, top); g.addColorStop(1, bottom); c.fillStyle = g; c.fillRect(0, 0, W, H);
}
// Background snow: little six-armed glyphs, each on a closed-form path of t.
export function snowfall(c, t, n = 40, o = {}) {
  const { a = 1, y0 = 0, y1 = H, size = 1, wind = 0 } = o;
  if (a <= 0) return;
  c.save(); c.globalAlpha = clamp(a);
  for (let i = 0; i < n; i++) {
    const v = 50 + 70 * hash(i * 3 + 1), r = (6 + 10 * hash(i * 3 + 2)) * size, span = y1 - y0;
    const y = y0 + ((hash(i * 3) * span + t * v) % span), x = ((W * hash(i * 5 + 7) + 30 * Math.sin(t * .9 + i) + wind * t * v) % (W + 60) + W + 60) % (W + 60) - 30, rr = t * (.6 + hash(i)) + i;
    c.strokeStyle = 'rgba(255,255,255,.85)'; c.lineWidth = Math.max(2, r * .28); c.lineCap = 'round';
    c.beginPath(); for (let k = 0; k < 3; k++) { const a2 = rr + k * TAU / 6; c.moveTo(x - Math.cos(a2) * r, y - Math.sin(a2) * r); c.lineTo(x + Math.cos(a2) * r, y + Math.sin(a2) * r); } c.stroke();
  }
  c.restore();
}
// Snowy night: indigo sky, a moon, stars; optional little town with warm windows. The caption band (~1400) sits on dark ground.
export function night(c, t, o = {}) {
  const { town = true, moon = true, snowA = 1, top = '#141a46', bottom = '#4b4a8e' } = o;
  backdrop(c, top, bottom);
  for (let i = 0; i < 40; i++) { const tw = .5 + .5 * Math.sin(t * (1.3 + hash(i + 9) * 2) + i); sparkle(c, hash(i) * W, hash(i + 40) * 760, (3 + 4 * hash(i + 3)) * (.5 + .5 * tw), '#fff8dc'); }
  if (moon) { oval(c, 860, 230, 120, 120, 'rgba(255,240,200,.12)'); oval(c, 860, 230, 74, 74, '#fff3cf', 8); oval(c, 838, 214, 14, 12, 'rgba(220,200,160,.6)'); oval(c, 884, 252, 10, 9, 'rgba(220,200,160,.6)'); }
  if (town) townRow(c, t);
  snowfall(c, t, 42, { a: snowA });
}
export function townRow(c, t, y = 1250) {
  round(c, [[-60, y + 40], [-40, y - 120], [260, y - 190], [560, y - 100], [820, y - 210], [1140, y - 90], [1140, y + 40]], '#2c3270', 8);
  const houses = [[90, 1], [300, .8], [520, 1.1], [760, .9], [980, 1]];
  for (const [hx, s] of houses) {
    const w = 170 * s, h = 130 * s, by = y + 10;
    box(c, hx - w / 2, by - h, w, h, 8, '#3b3a78', 8);
    shape(c, [[hx - w / 2 - 22, by - h + 4], [hx, by - h - 95 * s], [hx + w / 2 + 22, by - h + 4]], '#5a3a5a', 8);
    round(c, [[hx - w / 2 - 22, by - h + 2], [hx - w * .2, by - h - 64 * s], [hx, by - h - 95 * s], [hx + w * .25, by - h - 60 * s], [hx + w / 2 + 22, by - h + 2], [hx, by - h - 30 * s]], '#f1f5ff', 6);
    for (const wx of [-w * .22, w * .22]) { const fl = .85 + .15 * Math.sin(t * 3 + hx); box(c, hx + wx - 20 * s, by - h * .7, 40 * s, 44 * s, 6, mix('#ffb648', LAMP, fl), 6); line(c, [[hx + wx, by - h * .7], [hx + wx, by - h * .7 + 44 * s]], 4); }
  }
  c.fillStyle = '#20265a'; c.fillRect(0, y + 10, W, H - y);
  round(c, [[-40, y + 30], [200, y - 4], [480, y + 26], [760, y - 6], [1120, y + 24], [1120, y + 60], [-40, y + 60]], '#dfe8fb', 7);
  c.fillStyle = '#1b2052'; c.fillRect(0, y + 58, W, H - y);
}
// A soft cloud puff
export function cloud(c, x, y, s, col = '#e9ecff', a = 1) {
  if (a <= 0) return;
  c.save(); c.globalAlpha *= a;
  at(c, x, y, 0, s, s, () => round(c, [[-200, 40], [-180, -30], [-90, -80], [0, -110], [100, -70], [190, -30], [210, 40], [0, 70]], col, 9));
  c.restore();
}
// Lab: dark blue tiles, a long bench. Bench top at y.
export function labRoom(c, t, y = 1240) {
  backdrop(c, '#253a5e', '#1b2b48');
  c.strokeStyle = 'rgba(255,255,255,.05)'; c.lineWidth = 4;
  for (let i = 0; i < 12; i++) { c.beginPath(); c.moveTo(0, i * 110); c.lineTo(W, i * 110); c.stroke(); c.beginPath(); c.moveTo(i * 110, 0); c.lineTo(i * 110, y); c.stroke(); }
  for (const lx of [270, 810]) { line(c, [[lx, 0], [lx, 70]], 8); shape(c, [[lx - 80, 140], [lx - 40, 70], [lx + 40, 70], [lx + 80, 140]], '#7e8fb0', 7); oval(c, lx, 146, 60, 16, 'rgba(255,240,190,.9)'); }
  box(c, -20, y - 20, W + 40, 44, 10, '#6c7f98', 9);
  c.fillStyle = '#2d2a3e'; c.fillRect(0, y + 24, W, H - y);
}
// Farm porch at night: barn planks, a hanging lantern, a table top at y.
export function barn(c, t, y = 1220) {
  backdrop(c, '#5a2a2e', '#3e1e24');
  for (let i = 0; i < 10; i++) { line(c, [[i * 120, 0], [i * 120, y]], 6, 'rgba(20,5,10,.4)'); }
  box(c, 640, 250, 360, 300, 14, '#1e2456', 10); // window to the snowy night
  c.save(); c.beginPath(); c.roundRect(640, 250, 360, 300, 14); c.clip(); snowfall(c, t, 16, { y0: 250, y1: 550, size: .7 }); c.restore();
  line(c, [[820, 250], [820, 550]], 10); line(c, [[640, 400], [1000, 400]], 10);
  const sw = .06 * Math.sin(t * 1.6);
  at(c, 250, 120, sw, 1, 1, () => { // lantern
    line(c, [[0, -140], [0, 0]], 6);
    const g = c.createRadialGradient(0, 80, 10, 0, 80, 260); g.addColorStop(0, 'rgba(255,210,120,.45)'); g.addColorStop(1, 'rgba(255,210,120,0)'); c.fillStyle = g; c.fillRect(-260, -180, 520, 520);
    box(c, -40, 20, 80, 110, 14, 'rgba(255,220,140,.95)', 8); oval(c, 0, 80, 16, 26, '#ff9a3a'); box(c, -50, 0, 100, 26, 8, '#3a3040', 7); box(c, -50, 126, 100, 20, 8, '#3a3040', 7);
  });
  box(c, -20, y - 24, W + 40, 48, 10, WOOD, 9);
  c.fillStyle = '#2a1418'; c.fillRect(0, y + 24, W, H - y);
}
export function storm(c, t) {
  backdrop(c, '#3a3f78', '#232650');
  for (let i = 0; i < 6; i++) cloud(c, ((hash(i) * 1300 + t * (30 + 20 * hash(i + 2))) % 1400) - 160, 200 + i * 190, .9 + .5 * hash(i + 4), mix('#8a8fc8', '#c9ccf0', hash(i + 7)), .7);
  snowfall(c, t, 50, { wind: .8, size: .8 });
}

// ---------- people (generic cartoons) ----------
// Origin: between the feet. arms: [left, right] angles from hanging down (0) to straight up (PI).
export function person(c, x, y, s, o = {}) {
  const { t = 0, coat = '#c0504a', pants = '#3d3552', hat = 'none', mood = 'happy', look = [0, 0], arms = [.25, .25], beard = 0, glasses = false, skin = SKIN, hair = '#5a3a2a', scarf = null, flip = false, bob = 0 } = o;
  at(c, x, y - bob, 0, flip ? -s : s, s, () => {
    shadow(c, 0, bob / s, 140, .25);
    for (const lx of [-45, 45]) { box(c, lx - 26, -170, 52, 160, 18, pants, 8); oval(c, lx + 10, -8, 44, 24, '#3a2a2a', 7); }
    const sh = [[-92, -380], [92, -380]], hand = [];
    arms.forEach((a, i) => { const sg = i ? 1 : -1, [sx, sy] = sh[i], e = [sx + sg * Math.sin(a) * 200, sy + Math.cos(a) * 200]; hand.push(e); line(c, [[sx, sy], e], 54); line(c, [[sx, sy], e], 38, coat); });
    round(c, [[-110, -150], [-120, -330], [-80, -430], [0, -450], [80, -430], [120, -330], [110, -150], [0, -135]], coat, 9);
    line(c, [[0, -440], [0, -150]], 5, 'rgba(30,10,30,.35)');
    if (coat === '#f4f1ea') { line(c, [[-40, -440], [0, -360]], 6, 'rgba(30,10,30,.35)'); line(c, [[40, -440], [0, -360]], 6, 'rgba(30,10,30,.35)'); box(c, 30, -330, 50, 50, 6, '#dcd6c8', 5); line(c, [[45, -340], [48, -300]], 6, '#3f7fd0'); }
    if (scarf) { box(c, -80, -470, 160, 44, 20, scarf, 7); box(c, 30, -450, 40, 110, 14, scarf, 7); }
    hand.forEach(([hx, hy]) => oval(c, hx, hy, 30, 30, hat === 'hood' ? '#e0574f' : skin, 7));
    oval(c, 0, -560, 100, 100, skin, 9);
    if (hat !== 'hood' && hat !== 'farmer') round(c, [[-104, -560], [-90, -640], [0, -672], [90, -640], [104, -560], [60, -620], [-60, -620]], hair, 7);
    if (beard) round(c, [[-80, -540], [-60, -470], [0, -450], [60, -470], [80, -540], [40, -500], [-40, -500]], '#7a5a40', 7);
    face(c, 0, -555, 88, mood, look);
    oval(c, 0, -540, 18, 14, '#e8a080', 5);
    if (glasses) { for (const gx of [-34, 34]) { ell(c, gx, -565, 28, 24); stroke(c, INK, 7); } line(c, [[-6, -565], [6, -565]], 6); }
    if (hat === 'farmer') { box(c, -150, -640, 300, 34, 16, '#5a4632', 8); box(c, -82, -740, 164, 110, 24, '#6e563c', 8); box(c, -82, -665, 164, 22, 6, '#c0504a', 6); }
    else if (hat === 'beanie') { round(c, [[-104, -590], [-92, -680], [0, -712], [92, -680], [104, -590], [0, -605]], '#3f8f8a', 8); box(c, -108, -615, 216, 40, 18, '#2f6f6a', 7); oval(c, 0, -716, 24, 24, CREAM, 6); }
    else if (hat === 'hood') { c.beginPath(); c.arc(0, -560, 128, Math.PI * .78, Math.PI * 2.22); c.lineWidth = 38; c.strokeStyle = INK; c.stroke(); c.lineWidth = 24; c.strokeStyle = '#f4f1ea'; c.stroke(); }
  });
}

// ---------- props ----------
// Old camera on a microscope (generic design): base, pillar, stage with a glass slide, bellows and a wooden camera box.
export function oldCamera(c, x, y, s, o = {}) {
  const { t = 0, flash = 0, slide = null } = o;
  at(c, x, y, 0, s, s, () => {
    shadow(c, 0, 0, 180, .25);
    box(c, -140, -40, 280, 40, 10, WOOD2, 8);
    box(c, 50, -330, 40, 300, 10, '#c9a24a', 8);
    box(c, -130, -200, 220, 26, 8, '#3a3040', 8);
    box(c, -80, -214, 120, 14, 4, 'rgba(220,240,255,.9)', 5);
    if (slide) slide(-20, -214);
    box(c, -40, -330, 80, 110, 10, '#c9a24a', 8);
    // bellows
    const top = -600, bot = -330, n = 6;
    shape(c, [[-60, bot], [60, bot], [90, top], [-90, top]], '#3a2c34', 8);
    for (let i = 1; i < n; i++) { const yy = lerp(bot, top, i / n), hw = lerp(60, 90, i / n); line(c, [[-hw, yy], [hw, yy]], 5, 'rgba(255,255,255,.2)'); }
    box(c, -130, -720, 260, 130, 16, WOOD, 9);
    box(c, -100, -700, 200, 90, 10, '#e8dcc0', 6);
    line(c, [[-100, -655], [100, -655]], 3, 'rgba(60,40,40,.4)'); line(c, [[0, -700], [0, -610]], 3, 'rgba(60,40,40,.4)');
    oval(c, 100, -740, 24, 14, '#3a3040', 6);
    if (flash > 0) { c.save(); c.globalAlpha = clamp(flash); sparkle(c, 140, -770, 90, '#fffbe0'); c.restore(); }
  });
}
// Little glass photo plate with a drawn crystal inside (our own procedural flake).
export function photoPlate(c, x, y, sz, seed, k = 1, rot = 0) {
  if (k <= 0) return;
  at(c, x, y, rot, k, k, () => {
    box(c, -sz / 2, -sz / 2, sz, sz, 8, '#141826', 7);
    flake(c, 0, 0, sz * .4, { hist: history(seed), rot: hash(seed) * .5 });
  });
}
// Research plane, facing right.
export function plane(c, x, y, s, t, o = {}) {
  const { rot = 0 } = o;
  at(c, x, y, rot, s, s, () => {
    shape(c, [[-250, -10], [-330, -110], [-270, -110], [-200, -20]], '#d8d2c4', 8);
    round(c, [[-300, 0], [-200, -50], [80, -60], [230, -40], [270, 0], [230, 36], [80, 50], [-200, 40]], '#f1ece0', 9);
    line(c, [[-220, 14], [220, 14]], 12, RED);
    for (let i = 0; i < 5; i++) oval(c, -110 + i * 60, -16, 16, 16, '#9fd8ff', 6);
    shape(c, [[-40, 10], [60, 10], [10, 140], [-70, 140]], '#d8d2c4', 8);
    box(c, 262, -14, 26, 28, 8, '#5a5070', 6);
    const p = Math.cos(t * 50);
    oval(c, 292, 0, 12, 110 * Math.abs(p) + 10, 'rgba(60,50,80,.65)', 0);
    box(c, -60, 44, 90, 22, 8, '#cfd8e8', 6); // sample probe under the wing
  });
}
// Cold chamber: steel box with a window (inner() is drawn clipped behind the glass) and two dials (0..1 each).
export function chamber(c, x, y, w, h, inner, o = {}) {
  const { t = 0, cold = .5, hum = .5, labels = true } = o, l = x - w / 2, top = y - h;
  shadow(c, x, y + 4, w * .55, .3);
  box(c, l, top, w, h, 30, '#8fa3bb', 10);
  box(c, l + 30, top + 30, w - 60, h - 250, 22, '#0f1a38', 9);
  c.save(); c.beginPath(); c.roundRect(l + 30, top + 30, w - 60, h - 250, 22); c.clip(); inner?.();
  for (let i = 0; i < 9; i++) { const fx = l + 30 + hash(i + 3) * (w - 60), fy = i % 2 ? top + 40 : top + h - 230; oval(c, fx, fy, 60 + 40 * hash(i), 26, 'rgba(230,245,255,.35)'); }
  line(c, [[l + 70, top + 70], [l + 160, top + 70]], 10, 'rgba(255,255,255,.35)');
  c.restore();
  c.beginPath(); c.roundRect(l + 30, top + 30, w - 60, h - 250, 22); stroke(c, INK, 10);
  [[cold, 'FRÍO', '#7fc4ff'], [hum, 'HUMEDAD', '#9ff0d0']].forEach(([v, lab, col], i) => {
    const dx = x + (i ? 1 : -1) * w * .24, dy = y - 120;
    oval(c, dx, dy, 62, 62, CREAM, 8);
    for (let j = 0; j < 5; j++) { const a = Math.PI * (.8 + j * .35); line(c, [[dx + Math.cos(a) * 44, dy + Math.sin(a) * 44], [dx + Math.cos(a) * 54, dy + Math.sin(a) * 54]], 4); }
    const a = Math.PI * (.8 + 1.4 * clamp(v)); line(c, [[dx, dy], [dx + Math.cos(a) * 46, dy + Math.sin(a) * 46]], 9, RED); oval(c, dx, dy, 10, 10, INK);
    if (labels) text(c, lab, dx, dy + 88, 34, { fill: col, lw: 8 });
  });
  oval(c, x, y - 120, 12, 12, Math.sin(t * 4) > 0 ? '#7cff9a' : '#2f7a46', 5);
}
// A journal page (title only, our own layout).
export function paper(c, x, y, w, h, rot, title, sub) {
  at(c, x, y, rot, 1, 1, () => {
    shadow(c, 0, h / 2 + 10, w * .5, .2);
    box(c, -w / 2, -h / 2, w, h, 10, '#fbf4e2', 8);
    text(c, title, 0, -h / 2 + 70, 50, { fill: '#3a2a4a', lw: 0 });
    text(c, sub, 0, -h / 2 + 130, 30, { fill: '#7a6a8a', lw: 0 });
    for (let i = 0; i < 6; i++) line(c, [[-w / 2 + 40, -h / 2 + 190 + i * 34], [w / 2 - 40 - (i === 5 ? 120 : 0), -h / 2 + 190 + i * 34]], 8, 'rgba(90,80,110,.25)');
  });
}
// Magnifying glass: inner() is drawn clipped to the lens.
export function magnifier(c, x, y, r, inner, o = {}) {
  const { handle = [1, 1] } = o, n = Math.hypot(...handle), hx = handle[0] / n, hy = handle[1] / n;
  c.save(); ell(c, x, y, r); c.clip(); inner(); c.restore();
  line(c, [[x + hx * r, y + hy * r], [x + hx * r * 1.75, y + hy * r * 1.75]], 66); line(c, [[x + hx * r * 1.05, y + hy * r * 1.05], [x + hx * r * 1.72, y + hy * r * 1.72]], 42, '#7a4fb0');
  ell(c, x, y, r); stroke(c, INK, 26); ell(c, x, y, r); stroke(c, '#c9b2ff', 12);
  c.save(); ell(c, x, y, r - 30, r - 30, 0, 3.6, 4.4); stroke(c, 'rgba(255,255,255,.6)', 12); c.restore();
}
// Knitted mitten, palm up, fingers pointing up. Origin: palm centre.
export function mitten(c, x, y, s, rot = 0) {
  at(c, x, y, rot, s, s, () => {
    round(c, [[-150, 260], [-170, 40], [-150, -120], [-60, -200], [60, -200], [150, -120], [170, 40], [150, 260]], RED, 10);
    round(c, [[150, 60], [230, -20], [270, -100], [230, -130], [170, -60], [140, -20]], RED, 10);
    box(c, -175, 230, 350, 110, 30, CREAM, 10);
    for (let i = 0; i < 6; i++) line(c, [[-140 + i * 56, 250], [-140 + i * 56, 320]], 6, 'rgba(200,80,70,.5)');
    for (const yy of [-60, 60]) for (let i = 0; i < 5; i++) { const xx = -110 + i * 55; line(c, [[xx - 14, yy - 12], [xx, yy + 6], [xx + 14, yy - 12]], 6, 'rgba(255,240,220,.6)'); }
  });
}
// Water molecules on a flat honeycomb (a 2D simplification of ice). glow 0..1 lights the centre hexagon.
export function lattice(c, cx, cy, B, t, o = {}) {
  const { glow = 0, n = 3, wob = 0 } = o, S = [];
  for (let j = -n; j <= n; j++) for (let i = -n; i <= n; i++) {
    const ax = cx + i * Math.sqrt(3) * B + j * Math.sqrt(3) * B / 2, ay = cy + j * 1.5 * B - B / 2;
    S.push([ax, ay], [ax, ay + B]);
  }
  const near = (p, q) => Math.abs(Math.hypot(p[0] - q[0], p[1] - q[1]) - B) < 1;
  const P = S.map(([x, y], i) => [x + wob * 10 * Math.sin(t * 3 + i), y + wob * 10 * Math.cos(t * 2.6 + i * 1.7)]);
  c.save(); c.setLineDash([B * .1, B * .08]);
  S.forEach((p, i) => S.forEach((q, j) => { if (j > i && near(p, q)) line(c, [P[i], P[j]], B * .06, 'rgba(255,240,180,.55)'); }));
  c.restore();
  if (glow > 0) { // the centre hexagon (its six molecules are the ring around (cx, cy - B/2 + B/2))
    const hc = [cx - Math.sqrt(3) * B / 2, cy + B * 0], ring = hexPts(B, TAU / 12).map(([x, y]) => [hc[0] + x, hc[1] + y]);
    c.save(); c.globalAlpha = clamp(glow); path(c, ring, true); c.fillStyle = 'rgba(255,214,110,.25)'; c.fill(); stroke(c, GOLD, B * .12); c.restore();
  }
  S.forEach((p, i) => {
    const nb = S.filter(q => near(p, q)).slice(0, 2);
    for (const q of nb) { const a = Math.atan2(q[1] - p[1], q[0] - p[0]), hx = P[i][0] + Math.cos(a) * B * .36, hy = P[i][1] + Math.sin(a) * B * .36; oval(c, hx, hy, B * .13, B * .13, '#fffaf0', Math.max(3, B * .04)); }
    oval(c, P[i][0], P[i][1], B * .24, B * .24, '#ef7a63', Math.max(3, B * .05));
    oval(c, P[i][0] - B * .07, P[i][1] - B * .08, B * .06, B * .04, 'rgba(255,255,255,.6)');
  });
}
