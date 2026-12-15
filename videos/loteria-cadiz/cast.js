// "La lotería nació en Cádiz": cast and props. House style: thick ink outlines, warm flat colours, cartoon faces.
// Everyone is a generic 1812 cartoon figure (no portraits). The ticket is our own invented design, not the real décimo.
// Every function is a pure function of its arguments (and t). No Math.random, no state between frames.
import { W, H, CX, TAU, INK, at, blob, clamp, ell, hash, ink, lerp, shadow, spline, text } from '/src/stage/engine.js';

export const CREAM = '#fff5db', GOLD = '#ffc65e', RED = '#d8433c', GREEN = '#2f8a5a', SKIN = '#f1c09a', BLUE = '#4a6fc0', BOX = '#f3dfae';
const WALL = '#fff4e2', WALL2 = '#f4dfbd', OCHRE = '#e9b866', SHUT = '#3f8a5f';

// ---------- tiny drawing helpers ----------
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
function figure(c, { x = 0, y = 0, s = 1, flip = false, rot = 0 }, draw) { at(c, x, y, rot, flip ? -s : s, s, draw); }
const between = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k)];
export function sparkle(c, x, y, r, col = '#fff3b0') {
  if (r < 1) return;
  shape(c, [[x, y - r], [x + r * .22, y - r * .22], [x + r, y], [x + r * .22, y + r * .22], [x, y + r], [x - r * .22, y + r * .22], [x - r, y], [x - r * .22, y - r * .22]], col, 0);
}

// ---------- backgrounds ----------
export function backdrop(c, top, bottom) {
  const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, top); g.addColorStop(1, bottom); c.fillStyle = g; c.fillRect(0, 0, W, H);
}
export function rays(c, x, y, t, col = 'rgba(255,240,200,.16)', n = 14) {
  c.save(); c.fillStyle = col;
  for (let i = 0; i < n; i++) { const a = i / n * TAU + t * .08; c.beginPath(); c.moveTo(x, y); c.arc(x, y, 1800, a, a + TAU / n / 2); c.closePath(); c.fill(); }
  c.restore();
}
export function stars(c, t, n = 40, ymax = 700) {
  for (let i = 0; i < n; i++) { const tw = .5 + .5 * Math.sin(t * 2 + i * 1.7); sparkle(c, hash(i + 3) * W, 40 + hash(i + 11) * ymax, 4 + 7 * tw, 'rgba(255,244,200,.85)'); }
}
// A puff of cannon smoke at (x, y): grows and fades with age a (seconds since the shot); nothing before a < 0.
export function smoke(c, x, y, a, r = 60) {
  if (a < 0 || a > 2.4) return;
  const k = clamp(a / .35), f = 1 - clamp((a - 1.2) / 1.2);
  c.save(); c.globalAlpha = f;
  if (a < .18) { c.globalAlpha = 1; sparkle(c, x, y, r * .9 * (1 - a / .18) + 10, '#ffd36a'); }
  for (let i = 0; i < 5; i++) { const ang = i / 5 * TAU + .4, d = r * .55 * k; oval(c, x + Math.cos(ang) * d + a * 30, y + Math.sin(ang) * d * .6 - a * 40, r * (.45 + .25 * hash(i)) * k, r * (.4 + .2 * hash(i + 4)) * k, '#ecebf2', 5); }
  c.restore();
}
// Shots at fixed times: list of [time, x, y]; draws each puff by its age.
export function salvo(c, t, shots, r = 60) { for (const [t0, x, y] of shots) smoke(c, x, y, t - t0, r); }

// A white Cádiz-like seafront (generic): flat-roofed houses, square lookout towers and a yellow dome, behind a sea wall.
// x0..x1 is the city's span, base the sea-wall top. dusk 0..1 lights the windows.
export function city(c, t, o = {}) {
  const { x0 = -20, x1 = W + 20, base = 900, s = 1, dusk = 0 } = o;
  const n = Math.ceil((x1 - x0) / (120 * s));
  // back row
  for (let i = 0; i < n; i++) {
    const x = x0 + i * 120 * s, h = (110 + 120 * hash(i * 3.1)) * s, w = 120 * s;
    box(c, x, base - h - 40 * s, w + 4, h + 40 * s, 0, i % 3 ? WALL2 : '#f8e8cc', 6);
  }
  // dome and towers
  const dx = lerp(x0, x1, .62);
  box(c, dx - 90 * s, base - 300 * s, 180 * s, 200 * s, 0, WALL, 7);
  c.beginPath(); c.arc(dx, base - 300 * s, 92 * s, Math.PI, 0); c.closePath(); ink(c, '#f0c040', 8);
  line(c, [[dx, base - 392 * s], [dx, base - 430 * s]], 8 * s); oval(c, dx, base - 436 * s, 9 * s, 9 * s, GOLD, 5);
  for (let i = 0; i < 4; i++) {
    const tx = lerp(x0, x1, [.14, .38, .8, .95][i]), th = (300 + 60 * hash(i + 20)) * s;
    box(c, tx - 34 * s, base - th, 68 * s, th, 0, WALL, 7);
    box(c, tx - 44 * s, base - th - 22 * s, 88 * s, 26 * s, 4, OCHRE, 6);
    box(c, tx - 14 * s, base - th + 30 * s, 28 * s, 46 * s, 8, dusk > .5 ? '#ffd36a' : SHUT, 5);
  }
  // front row with windows
  for (let i = 0; i < n + 1; i++) {
    const x = x0 - 60 * s + i * 120 * s, h = (120 + 70 * hash(i * 7.3 + 2)) * s, w = 118 * s;
    box(c, x, base - h, w, h + 10, 0, i % 2 ? WALL : '#fbeedd', 7);
    line(c, [[x - 4, base - h], [x + w + 4, base - h]], 9 * s, OCHRE);
    for (let k = 0; k < 2; k++) { const lit = dusk > 0 && hash(i * 5 + k) > .45; box(c, x + (24 + k * 46) * s, base - h + 34 * s, 26 * s, 40 * s, 6, lit ? '#ffd36a' : SHUT, 4); }
  }
  // sea wall
  box(c, x0 - 40, base, x1 - x0 + 80, 70 * s, 0, '#d9b98a', 8);
  for (let x = x0; x < x1; x += 90 * s) line(c, [[x, base + 4], [x, base + 66 * s]], 4, 'rgba(52,18,47,.35)');
}
export function sea(c, t, top, col = '#2f6f9a', col2 = '#245a82') {
  c.fillStyle = col; c.fillRect(0, top, W, H - top); line(c, [[0, top], [W, top]], 8);
  for (let r = 0; r < 9; r++) { const y = top + 40 + r * r * 14 + r * 30; if (y > H) break; for (let k = -1; k < 8; k++) { const x = (k * 170 + (r % 2) * 85 + t * 30 * (r % 2 ? 1 : -1)) % (W + 170) - 85; curve(c, [x, y], [x + 30, y - 14], [x + 60, y], 6, col2); } }
}
// The far shore across the bay: a low green-brown strip with a battery of little cannons.
export function farShore(c, y, o = {}) {
  const { x0 = 0, x1 = W, guns = [] } = o;
  round(c, [[x0 - 60, y + 30], [x0 + 60, y - 30], [lerp(x0, x1, .4), y - 50], [lerp(x0, x1, .7), y - 36], [x1 + 60, y - 20], [x1 + 60, y + 40]], '#8a9a6a', 7);
  for (const gx of guns) cannon(c, gx, y - 30, .45, true);
}
export function cannon(c, x, y, s, flip = false) {
  at(c, x, y, 0, flip ? -s : s, s, () => {
    at(c, 0, -40, -.25, 1, 1, () => { box(c, -10, -26, 150, 52, 22, '#3a3440', 8); oval(c, 140, 0, 12, 26, '#2a2430', 6); });
    oval(c, -10, -10, 44, 44, '#8a5a3a', 8); oval(c, -10, -10, 12, 12, '#5a3a2a', 0);
  });
}
// A small dark silhouette in a bicorne, hand in coat (a generic figure, not a portrait).
export function bicorne(c, x, y, s, col = '#2a2238') {
  at(c, x, y, 0, s, s, () => {
    shape(c, [[-40, 0], [-34, -120], [34, -120], [40, 0]], col, 0);
    oval(c, 0, -150, 30, 34, col); shape(c, [[-70, -170], [0, -205], [70, -170], [0, -180]], col, 0);
    oval(c, -18, -80, 26, 14, col);
  });
}
// Christmas lights on a sagging string from x0 to x1 (pure function of t).
export function garland(c, t, x0, x1, y, sag = 60, n = 12) {
  const pts = Array.from({ length: 21 }, (_, i) => { const u = i / 20; return [lerp(x0, x1, u), y + sag * 4 * u * (1 - u)]; });
  line(c, pts, 5, '#2a3a2a');
  const cols = ['#ff5a4f', '#ffd84a', '#5ad17a', '#6aa8ff'];
  for (let i = 0; i < n; i++) {
    const u = (i + .5) / n, x = lerp(x0, x1, u), yy = y + sag * 4 * u * (1 - u) + 14, on = .55 + .45 * Math.sin(t * 4 + i * 2.1);
    c.save(); c.globalAlpha = on * .5; oval(c, x, yy, 26, 26, cols[i % 4]); c.restore();
    oval(c, x, yy, 11, 15, cols[i % 4], 4);
  }
}

// ---------- map of Spain (simplified; lon/lat projected, x ≈ 78 px per degree, y = 100 px per degree) ----------
const P = ([lon, lat]) => [(lon + 9.6) * 78, (43.9 - lat) * 100];
const COAST = [[-9.3, 43.0], [-8.2, 43.7], [-7.0, 43.55], [-5.8, 43.6], [-4.5, 43.45], [-3.0, 43.45], [-1.8, 43.4], [-1.0, 43.05], [0.0, 42.7], [1.5, 42.5], [3.2, 42.4], [3.2, 41.9], [2.2, 41.4], [1.0, 41.05], [0.6, 40.6], [0.0, 40.0], [-0.3, 39.5], [0.2, 38.8], [-0.5, 38.3], [-0.8, 37.6], [-1.6, 37.1], [-2.1, 36.7], [-3.0, 36.75], [-4.4, 36.7], [-5.3, 36.15], [-5.6, 36.0], [-6.1, 36.3], [-6.4, 36.8], [-7.0, 37.2], [-7.4, 37.2], [-8.0, 37.0], [-8.9, 37.0], [-8.8, 38.0], [-9.2, 38.4], [-9.5, 38.8], [-9.3, 39.4], [-8.9, 40.2], [-8.7, 41.2], [-8.8, 42.0], [-9.3, 42.6]].map(P);
const PORTUGAL = [[-8.9, 41.9], [-8.2, 42.05], [-6.6, 41.95], [-6.2, 41.6], [-6.9, 41.0], [-6.8, 40.3], [-7.0, 39.6], [-7.3, 39.4], [-7.0, 38.9], [-7.3, 38.4], [-7.0, 38.0], [-7.5, 37.6], [-7.4, 37.2], [-8.0, 37.0], [-8.9, 37.0], [-8.8, 38.0], [-9.2, 38.4], [-9.5, 38.8], [-9.3, 39.4], [-8.9, 40.2], [-8.7, 41.2]].map(P);
const OCCUPIED = [[-6.6, 43.7], [-1.5, 43.6], [3.4, 42.6], [3.4, 41.5], [0.6, 40.7], [-0.2, 39.6], [-1.0, 38.7], [-2.0, 37.7], [-2.4, 36.5], [-5.0, 36.4], [-5.8, 36.6], [-5.95, 37.0], [-7.4, 37.6], [-7.3, 42.0], [-6.9, 42.6]].map(P);
export const CADIZ = P([-6.29, 36.53]), MADRID = P([-3.7, 40.42]);
export const TOWNS = [[-5.98, 37.39], [-4.78, 37.88], [-3.6, 37.18], [-4.42, 36.72], [-3.79, 37.77], [-6.95, 37.26], [-2.46, 36.84], [-5.35, 36.14]].map(P); // Andalusian towns, unnamed on screen
export const mapPoint = (x, y, s, p) => [x + (p[0] - 500) * s, y + (p[1] - 400) * s];
// occ: 0..1 how much of the occupied area is shown (grows from Madrid). free: radius of the cleared area around Cádiz.
// glow: the Cádiz dot. lights: 0..1 every town lit (the payoff).
export function spainMap(c, x, y, s, t, o = {}) {
  const { occ = 0, free = 0, glow = 0, lights = 0, sea = true } = o;
  at(c, x, y, 0, s, s, () => at(c, -500, -400, 0, 1, 1, () => {
    if (sea) box(c, -80, -80, 1160, 960, 40, '#3c7fae', 10);
    c.beginPath(); blob(c, COAST); ink(c, '#f3e2b8', 12 / s);
    shape(c, PORTUGAL, '#dcd3c4', 0); c.beginPath(); blob(c, COAST); c.lineWidth = 12 / s; c.strokeStyle = INK; c.stroke();
    path(c, PORTUGAL.slice(0, 13)); c.setLineDash([14, 12]); stroke(c, 'rgba(52,18,47,.5)', 5); c.setLineDash([]);
    if (occ > 0) {
      c.save();
      c.beginPath(); blob(c, COAST); c.clip();
      c.beginPath(); c.rect(-200, -200, 1400, 1200); c.arc(CADIZ[0], CADIZ[1], free, 0, TAU, true); c.clip('evenodd');
      c.beginPath(); c.arc(MADRID[0], MADRID[1], 900 * occ, 0, TAU); c.clip();
      c.beginPath(); blob(c, OCCUPIED); c.fillStyle = 'rgba(74,111,192,.78)'; c.fill();
      c.beginPath(); blob(c, OCCUPIED); c.clip();
      c.strokeStyle = 'rgba(40,60,130,.55)'; c.lineWidth = 10; for (let k = -1000; k < 1400; k += 44) { c.beginPath(); c.moveTo(k, -100); c.lineTo(k + 900, 1000); c.stroke(); }
      c.restore();
      shape(c, PORTUGAL, '#dcd3c4', 0); c.beginPath(); blob(c, COAST); c.lineWidth = 12 / s; c.strokeStyle = INK; c.stroke();
    }
    if (lights > 0) for (let i = 0; i < 26; i++) {
      const p = [180 + hash(i + 40) * 780, 120 + hash(i + 70) * 560], k = clamp(lights * 26 - i);
      if (k > 0) { const tw = .6 + .4 * Math.sin(t * 5 + i); c.save(); c.globalAlpha = .5 * k; oval(c, p[0], p[1], 34 * tw, 34 * tw, '#ffd84a'); c.restore(); oval(c, p[0], p[1], 12 * k, 12 * k, '#fff3b0', 4); }
    }
    if (glow > 0) { const pulse = 1 + .15 * Math.sin(t * 6); c.save(); c.globalAlpha = clamp(glow) * .5; oval(c, CADIZ[0], CADIZ[1], 70 * pulse, 70 * pulse, '#ffd84a'); c.restore(); }
    oval(c, CADIZ[0], CADIZ[1], 18 + 6 * glow, 18 + 6 * glow, RED, 6);
  }));
}

// ---------- people (front view, generic 1812 figures) ----------
const LOOK = {
  minister: { coat: '#2f5a4a', coat2: '#1f4034', trousers: '#e8dcc0', hat: 'none', hatCol: '', hair: '#d8d2c8', beard: 0, skin: '#f3cba6', trim: GOLD, cravat: 1 },
  artisan: { coat: '#b0703a', coat2: '#8a5428', trousers: '#5a4a3a', hat: 'cap', hatCol: '#8a3a3a', hair: '#4a2a1a', beard: 3, skin: '#e8b48c', apron: 1 },
  lady: { coat: '#a8404a', coat2: '#7e2c34', trousers: '#a8404a', hat: 'shawl', hatCol: '#2a2230', hair: '#3a2018', beard: 0, skin: '#f3cba6', dress: 1 },
  gent: { coat: '#3a4a7a', coat2: '#2a3658', trousers: '#e0d4b8', hat: 'top', hatCol: '#2a2228', hair: '#6a4a2a', beard: 2, skin: '#f1c09a', cravat: 1 },
  boy: { coat: '#4a8a5a', coat2: '#346a42', trousers: '#5a4a3a', hat: 'flat', hatCol: '#6a5a4a', hair: '#a8682a', beard: 0, skin: '#f1c09a' },
  sailor: { coat: '#2f4f7a', coat2: '#203a5c', trousers: '#f0ead8', hat: 'flat', hatCol: '#203a5c', hair: '#5a3a2a', beard: 3, skin: '#e8b48c' },
  crier: { coat: '#c0503a', coat2: '#8e3a2a', trousers: '#3a3440', hat: 'bicorne', hatCol: '#2a2238', hair: '#5a3a2a', beard: 2, skin: '#f1c09a', trim: GOLD },
};
// cheer/point/hold/think/quill/scroll/coin: 0..1 arm poses. mood: happy | wow | puzzled | sad | neutral | grumpy.
export function person(c, o = {}) {
  const { t = 0, kind = 'minister', mood = 'happy', look = 0, point = 0, cheer = 0, hold = 0, think = 0, quill = 0, scroll = 0, ticket = 0, bob = 0 } = o;
  const L = LOOK[kind];
  figure(c, o, () => {
    shadow(c, 0, 4, 120, .24);
    const by = -Math.abs(Math.sin(t * 7)) * 18 * bob;
    for (const side of [-1, 1]) {
      if (L.dress) { box(c, side * 36 - 30, -36, 64, 36, 14, '#2a1a16', 6); continue; }
      limb(c, [[side * 30, -190], [side * 30, -100], [side * 32, -24]], 34, L.trousers);
      box(c, side * 32 - 32, -34, 74, 34, 14, '#2a1a16', 6);
    }
    at(c, 0, by, 0, 1, 1, () => {
      const pose = side => {
        let e = [side * 96, -300], h = [side * 104, -215];
        const aim = (te, th, w) => { if (w > 0) { e = between(e, te, w); h = between(h, th, w); } };
        if (side === 1) { aim([160, -420], [260, -500], point); aim([150, -470], [170, -600], cheer); aim([110, -340], [70, -330], hold); aim([140, -330], [120, -280], quill); aim([120, -360], [90, -380], scroll); aim([150, -380], [200, -440], ticket); }
        else { aim([-150, -470], [-170, -600], cheer); aim([-110, -340], [-50, -330], hold); aim([-90, -380], [-40, -470], think); aim([-120, -360], [-90, -380], scroll); }
        return [e, h];
      };
      const back = pose(-1), front = pose(1);
      const arm = (side, [e, h]) => { limb(c, [[side * 72, -410], e, h], 38, L.coat); oval(c, h[0], h[1], 22, 22, L.skin, 6); };
      arm(-1, back);
      if (L.dress) round(c, [[-80, -440], [-30, -462], [30, -462], [80, -440], [100, -280], [150, -30], [0, -20], [-150, -30], [-100, -280]], L.coat, 10);
      else {
        round(c, [[-86, -440], [-30, -462], [30, -462], [86, -440], [100, -300], [116, -170], [0, -160], [-116, -170], [-100, -300]], L.coat, 10);
        line(c, [[0, -455], [0, -170]], 5, L.coat2);
        for (let i = 0; i < 4; i++) oval(c, 22, -420 + i * 46, 7, 7, L.trim ?? L.coat2, 3);
        if (L.trim) { line(c, [[-84, -436], [-96, -300]], 7, L.trim); line(c, [[84, -436], [96, -300]], 7, L.trim); }
      }
      if (L.apron) round(c, [[-70, -380], [70, -380], [84, -170], [0, -150], [-84, -170]], '#e8dcc0', 7);
      if (L.dress) round(c, [[-90, -440], [0, -380], [90, -440], [60, -470], [-60, -470]], '#2a2230', 7); // shawl
      if (L.cravat) round(c, [[-30, -466], [30, -466], [22, -420], [0, -400], [-22, -420]], '#fffaf0', 6);
      else shape(c, [[-30, -462], [30, -462], [16, -432], [-16, -432]], '#fffaf0', 6);
      at(c, 0, -540, .04 * Math.sin(t * 1.6), 1, 1, () => {
        if (L.hat !== 'top' && L.hat !== 'bicorne') round(c, [[-80, -10], [-76, -60], [-40, -88], [40, -88], [76, -60], [80, -10], [70, 40], [-70, 40]], L.hair, 8);
        else { oval(c, -70, 0, 18, 34, L.hair, 6); oval(c, 70, 0, 18, 34, L.hair, 6); }
        if (L.hat === 'shawl') round(c, [[-96, 30], [-92, -60], [-40, -104], [40, -104], [92, -60], [96, 30], [76, 70], [-76, 70]], L.hatCol, 8);
        oval(c, 0, 0, 72, 80, L.skin, 9);
        if (kind === 'minister') { oval(c, -74, -6, 20, 30, L.hair, 6); oval(c, 74, -6, 20, 30, L.hair, 6); }
        if (L.beard === 2) { curve(c, [-36, 36], [-18, 26], [0, 34], 10, L.hair); curve(c, [0, 34], [18, 26], [36, 36], 10, L.hair); }
        if (L.beard === 3) round(c, [[-60, 30], [-40, 80], [0, 92], [40, 80], [60, 30], [0, 54]], L.hair, 7);
        const fx = look * 12;
        for (const ex of [-26, 26]) { oval(c, fx + ex, -6, 12, mood === 'wow' ? 17 : 15, CREAM, 4); oval(c, fx + ex + look * 3, -4, 6, 9, INK); }
        const brow = mood === 'grumpy' ? 8 : mood === 'wow' ? -10 : mood === 'puzzled' ? -6 : mood === 'sad' ? 4 : 0;
        line(c, [[fx - 42, -36 + brow * .2], [fx - 14, -38 + brow]], 6); line(c, [[fx + 14, -38 + (mood === 'puzzled' ? 6 : brow)], [fx + 42, -36 + (mood === 'sad' ? 8 : 0)]], 6);
        curve(c, [fx - 2, 2], [fx + 10, 22], [fx - 8, 26], 5);
        const my = 46;
        if (mood === 'happy') { c.beginPath(); c.moveTo(fx - 22, my); c.quadraticCurveTo(fx, my + 20, fx + 22, my); c.closePath(); ink(c, '#a84a5a', 5); }
        else if (mood === 'wow') oval(c, fx, my + 8, 11, 15, '#8c2b4a', 5);
        else if (mood === 'grumpy' || mood === 'sad') curve(c, [fx - 18, my + 10], [fx, my], [fx + 18, my + 10], 6);
        else if (mood === 'puzzled') curve(c, [fx - 16, my + 6], [fx + 4, my], [fx + 20, my + 8], 6);
        else line(c, [[fx - 14, my + 4], [fx + 14, my + 4]], 5);
        if (L.beard !== 3) { oval(c, fx - 48, 24, 12, 7, 'rgba(240,110,110,.45)'); oval(c, fx + 48, 24, 12, 7, 'rgba(240,110,110,.45)'); }
        if (L.hat === 'top') { box(c, -52, -200, 104, 130, 10, L.hatCol, 8); oval(c, 0, -70, 96, 20, L.hatCol, 8); box(c, -52, -96, 104, 16, 0, GOLD, 0); }
        if (L.hat === 'cap') { round(c, [[-74, -50], [-60, -110], [40, -116], [76, -60]], L.hatCol, 8); }
        if (L.hat === 'flat') { round(c, [[-80, -50], [-50, -110], [60, -104], [90, -56]], L.hatCol, 8); }
        if (L.hat === 'bicorne') { shape(c, [[-120, -60], [0, -150], [120, -60], [0, -84]], L.hatCol, 8); oval(c, 50, -96, 14, 14, RED, 4); }
      });
      arm(1, front);
      const hf = front[1];
      if (quill > 0) at(c, hf[0], hf[1], -.5, 1, 1, () => { shape(c, [[0, 0], [16, -120], [40, -150], [30, -100], [6, 0]], '#fffaf0', 6); line(c, [[3, 4], [0, 30]], 5); });
      if (scroll > 0) at(c, 0, -380, 0, 1, 1, () => { box(c, -90, -60, 180, 120, 10, '#fff1cf', 7); for (let i = 0; i < 3; i++) line(c, [[-60, -26 + i * 26], [60, -26 + i * 26]], 4, '#b89a6a'); oval(c, -94, 0, 14, 62, '#e8cf9a', 6); oval(c, 94, 0, 14, 62, '#e8cf9a', 6); });
      if (ticket > 0) at(c, hf[0] + 10, hf[1] - 70, -.12, .55, .55, () => decimo(c, 0, 0, 1, {}));
    });
  });
}

// ---------- props ----------
// A lottery ball of boxwood with a number on it.
export function ball(c, x, y, r, label = '', o = {}) {
  const { rot = 0, col = BOX } = o;
  at(c, x, y, rot, 1, 1, () => {
    ell(c, 0, 0, r); ink(c, col, Math.max(4, r * .12));
    oval(c, -r * .35, -r * .38, r * .22, r * .14, 'rgba(255,255,255,.6)', 0, -.6);
    if (label) text(c, label, 0, r * .06, r * (label.length > 3 ? .62 : .8), { fill: INK, lw: 0 });
  });
}
// The drum (bombo): a wooden cage sphere on a stand that spins with angle a; balls tumble inside (seeded by index, function of a).
export function bombo(c, x, y, s, a, o = {}) {
  const { n = 14, glow = 0 } = o, R = 230;
  at(c, x, y, 0, s, s, () => {
    shadow(c, 0, 330, 260, .25);
    // stand
    shape(c, [[-180, 330], [-60, 120], [-30, 120], [-120, 330]], '#8a5a3a', 8);
    shape(c, [[180, 330], [60, 120], [30, 120], [120, 330]], '#8a5a3a', 8);
    box(c, -220, 310, 440, 34, 12, '#6a4428', 8);
    if (glow > 0) { c.save(); c.globalAlpha = clamp(glow) * .5; oval(c, 0, 0, R + 70, R + 70, '#ffd84a'); c.restore(); }
    ell(c, 0, 0, R); c.fillStyle = 'rgba(255,236,190,.35)'; c.fill();
    // balls inside, tumbling: each orbits on its own radius and phase
    c.save(); ell(c, 0, 0, R - 10); c.clip();
    for (let i = 0; i < n; i++) {
      const ph = hash(i) * TAU + a * (.6 + .5 * hash(i + 9)), rr = (R - 70) * (.35 + .65 * hash(i + 2));
      const bx = Math.cos(ph) * rr, by = Math.abs(Math.sin(ph)) * rr * .55 + 40 - 30 * hash(i + 5);
      ball(c, bx, by, 34, '', { col: i % 4 === 0 ? '#e8cf96' : BOX });
    }
    c.restore();
    // cage meridians turning with a
    for (let k = 0; k < 5; k++) {
      const ph = a + k / 5 * Math.PI, rx = R * Math.abs(Math.cos(ph));
      ell(c, 0, 0, rx, R); c.lineWidth = 9; c.strokeStyle = Math.sin(ph) > 0 ? '#c8902a' : 'rgba(150,100,40,.6)'; c.stroke();
    }
    ell(c, 0, 0, R, R * .22); c.lineWidth = 8; c.strokeStyle = '#a8742a'; c.stroke();
    ell(c, 0, 0, R); c.lineWidth = 14; c.strokeStyle = INK; c.stroke();
    ell(c, 0, 0, R - 2); c.lineWidth = 6; c.strokeStyle = GOLD; c.stroke();
    // axle and crank
    oval(c, 0, 0, 22, 22, '#6a4428', 6);
    at(c, R + 10, 0, a, 1, 1, () => { line(c, [[0, 0], [0, 70]], 14); line(c, [[0, 0], [0, 70]], 7, '#c8902a'); oval(c, 0, 76, 14, 14, '#8a5a3a', 5); });
    oval(c, R + 10, 0, 16, 16, '#6a4428', 5);
  });
}
// Our own invented ticket: cream paper, a red and green border, a star, and the text «1812 · 03604». Not the real décimo design.
export function decimo(c, x, y, s, o = {}) {
  const { rot = 0, num = '03604', price = '' } = o;
  at(c, x, y, rot, s, s, () => {
    box(c, -230, -130, 460, 260, 18, '#fff4dc', 9);
    box(c, -210, -110, 420, 220, 10, 'rgba(0,0,0,0)', 0); c.lineWidth = 8; c.strokeStyle = RED; c.stroke();
    for (let i = 0; i < 14; i++) { const u = i / 13; oval(c, lerp(-196, 196, u), -96, 6, 6, GREEN); oval(c, lerp(-196, 196, u), 96, 6, 6, GREEN); }
    sparkle(c, -150, -10, 46, GOLD); sparkle(c, -150, -10, 46, 'rgba(0,0,0,0)');
    ell(c, -150, -10, 50); c.lineWidth = 5; c.strokeStyle = INK; c.stroke();
    text(c, 'SORTEO · 1812', 50, -54, 38, { fill: RED, lw: 0 });
    text(c, num, 50, 14, 92, { fill: INK, lw: 0 });
    if (price) text(c, price, 50, 74, 32, { fill: GREEN, lw: 0 });
  });
}
// The treasury chest: lid opens with k (0 shut .. 1 open); coins: how many lonely coins inside.
export function chest(c, x, y, s, k = 0, o = {}) {
  const { coins = 2 } = o;
  at(c, x, y, 0, s, s, () => {
    shadow(c, 0, 10, 230, .25);
    box(c, -200, -170, 400, 170, 16, '#8a5a3a', 9);
    box(c, -190, -160, 380, 40, 8, '#6a4428', 0);
    for (const xx of [-120, 120]) box(c, xx - 14, -170, 28, 170, 4, '#c8902a', 6);
    if (k > 0) { // inside
      shape(c, [[-180, -170], [180, -170], [160, -150], [-160, -150]], '#3a2418', 0);
      for (let i = 0; i < coins; i++) oval(c, -40 + i * 70, -160, 26, 10, GOLD, 4);
    }
    at(c, 0, -170, 0, 1, 1, () => { // lid hinged at the back: drawn as a squashing arch
      const h = lerp(90, -150, k);
      c.beginPath(); c.moveTo(-200, 0); c.quadraticCurveTo(0, -h * 1.4, 200, 0); c.lineTo(200, k > .5 ? -h * .2 : 0); c.closePath(); ink(c, '#a06a3a', 9);
      box(c, -16, -10, 32, 34, 6, '#c8902a', 5);
    });
  });
}
export function moth(c, x, y, s, t) {
  const f = Math.sin(t * 30);
  at(c, x, y, 0, s, s, () => {
    shape(c, [[0, 0], [-50, -40 * f - 10], [-60, 10]], '#c8bca8', 5); shape(c, [[0, 0], [50, -40 * f - 10], [60, 10]], '#c8bca8', 5);
    oval(c, 0, 0, 12, 26, '#8a7a6a', 5); oval(c, -5, -18, 3, 3, INK); oval(c, 5, -18, 3, 3, INK);
  });
}
// A coin (peso) seen from the front.
export function coin(c, x, y, r, rot = 0) { at(c, x, y, rot, 1, 1, () => { ell(c, 0, 0, r); ink(c, GOLD, Math.max(4, r * .14)); ell(c, 0, 0, r * .7); c.lineWidth = 3; c.strokeStyle = '#c8902a'; c.stroke(); }); }
// A turner's lathe on a bench: the spindle turns with t; a half-turned ball sits between the centres.
export function lathe(c, x, y, s, t, o = {}) {
  const { spin = 1 } = o;
  at(c, x, y, 0, s, s, () => {
    box(c, -260, -20, 520, 40, 10, '#8a5a3a', 8);
    for (const lx of [-220, 200]) box(c, lx, 20, 30, 220, 6, '#6a4428', 7);
    box(c, -240, -150, 90, 130, 10, '#5a4a4a', 8); box(c, 150, -110, 80, 90, 10, '#5a4a4a', 8);
    line(c, [[-150, -90], [-40, -90]], 14); line(c, [[40, -90], [150, -90]], 14);
    const a = t * 18 * spin;
    ball(c, 0, -90, 46, '', { rot: a });
    for (let i = 0; i < 3; i++) { const yy = -90 + 30 * Math.sin(a + i * 2.1); if (Math.cos(a + i * 2.1) > 0) line(c, [[-30, yy], [30, yy]], 4, '#c8a060'); }
    // shavings flying (function of t)
    for (let i = 0; i < 5 * spin; i++) { const ph = (t * 1.4 + hash(i)) % 1; curve(c, [20 + ph * 120, -60 - ph * 80 + ph * ph * 160], [40 + ph * 120, -80 - ph * 60], [30 + ph * 140, -70 - ph * 40 + ph * ph * 160], 5, '#e8c890'); }
  });
}
// A heap of balls (count grows with k), stacked in a fixed triangle order.
export function heap(c, x, y, k, r = 30) {
  const N = 28, m = Math.floor(N * clamp(k));
  let i = 0;
  for (let row = 0; row < 7 && i < m; row++) for (let j = 0; j < 7 - row && i < m; j++, i++) ball(c, x + (j - (6 - row) / 2) * r * 2, y - row * r * 1.7, r, '', { col: hash(i) > .7 ? '#e8cf96' : BOX });
}
// A calendar sheet.
export function calendar(c, x, y, s, day, month, o = {}) {
  const { rot = 0 } = o;
  at(c, x, y, rot, s, s, () => {
    box(c, -150, -170, 300, 340, 24, '#fffaf0', 10);
    box(c, -150, -170, 300, 90, [24, 24, 0, 0], RED, 10);
    text(c, month, 0, -124, 50, { fill: CREAM, lw: 0 });
    text(c, day, 0, 40, 170, { fill: INK, lw: 0 });
    for (const rx of [-80, 80]) box(c, rx - 10, -192, 20, 50, 8, '#8a8a96', 6);
  });
}
