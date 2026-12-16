// "Wombat cubos": cast and props. House style: thick ink outlines, warm flat colours, cartoon faces.
// The wombat is our own cartoon of a bare-nosed (common) wombat: stocky, grey-brown, small round ears, big bare nose.
// The intestine is a soft pink tube, not anatomy; its cross-section has two dark (stiff) and two light (soft) bands.
// The cubes are cute brown boxes with rounded edges (like sugar cubes or dice), never realistic. Nothing is traced
// from photos or CT images. Every function is a pure function of its arguments (and t): no Math.random, no state.
import { W, H, CX, TAU, INK, at, blob, clamp, ell, hash, ink, lerp, shadow, spline, text } from '/src/stage/engine.js';

export const CREAM = '#fff5db', GOLD = '#ffc65e', RED = '#e0574f', TEAL = '#4fb8b0', PINK = '#f29aa6', PINK2 = '#d9707f';
export const FUR = '#8c7766', FUR2 = '#6f5c4e', BELLY = '#b8a28c', NOSE = '#3b2f38';
export const POO = '#8b5a3c', POO_TOP = '#ab7650', POO_SIDE = '#6b4230', WET = '#b98a5e';
export const STIFF = '#b8455c', SOFT = '#ffc9d1';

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
// superellipse |x/a|^n + |y/b|^n = 1: n = 2 is an ellipse, larger n is a rounded box
export function superPath(c, x, y, a, b, n, rot = 0, steps = 72) {
  c.beginPath();
  for (let i = 0; i <= steps; i++) {
    const th = i / steps * TAU, ct = Math.cos(th), st = Math.sin(th);
    const px = a * Math.sign(ct) * Math.abs(ct) ** (2 / n), py = b * Math.sign(st) * Math.abs(st) ** (2 / n);
    const X = x + px * Math.cos(rot) - py * Math.sin(rot), Y = y + px * Math.sin(rot) + py * Math.cos(rot);
    i ? c.lineTo(X, Y) : c.moveTo(X, Y);
  }
  c.closePath();
}
// A polyline sampled by arc length: at(u) -> [x, y, angle] for u in 0..1
export function track(pts, n = 12) {
  const P = spline(pts, n), L = [0];
  for (let i = 1; i < P.length; i++) L.push(L[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]));
  const total = L.at(-1);
  const at2 = u => {
    const d = clamp(u) * total; let i = 1; while (i < L.length - 1 && L[i] < d) i++;
    const k = (d - L[i - 1]) / Math.max(1e-6, L[i] - L[i - 1]), a = P[i - 1], b = P[i];
    return [lerp(a[0], b[0], k), lerp(a[1], b[1], k), Math.atan2(b[1] - a[1], b[0] - a[0])];
  };
  return { P, total, at: at2 };
}

// ---------- faces ----------
// Small face for cubes and pellets. mood: 'happy' | 'shock' | 'wink' | 'proud' | 'meh'
export function miniFace(c, x, y, r, mood = 'happy', look = [0, 0]) {
  const dx = r * .4, ey = y - r * .12, er = r * .16, lw = Math.max(2.5, r * .1);
  for (const s of [-1, 1]) {
    const ex = x + s * dx;
    if ((mood === 'wink' && s > 0) || mood === 'proud') { curve(c, [ex - er, ey + er * .2], [ex, ey - er * .9], [ex + er, ey + er * .2], lw); continue; }
    const b = mood === 'shock' ? 1.3 : 1;
    oval(c, ex, ey, er * b, er * 1.15 * b, '#fffaf0', Math.max(2, r * .06));
    oval(c, ex + look[0] * er * .4, ey + look[1] * er * .4 + er * .1, er * .55 * b, er * .65 * b, INK);
    oval(c, ex + look[0] * er * .4 - er * .2, ey + look[1] * er * .4 - er * .15, er * .18, er * .18, '#fff');
  }
  oval(c, x - r * .66, y + r * .2, r * .14, r * .08, 'rgba(240,110,140,.55)'); oval(c, x + r * .66, y + r * .2, r * .14, r * .08, 'rgba(240,110,140,.55)');
  const my = y + r * .3;
  if (mood === 'shock') oval(c, x, my + r * .06, r * .12, r * .16, '#8c2b4a', lw * .6);
  else if (mood === 'meh') line(c, [[x - r * .16, my + r * .05], [x + r * .16, my + r * .05]], lw);
  else { c.beginPath(); c.moveTo(x - r * .24, my - r * .02); c.quadraticCurveTo(x, my + r * .36, x + r * .24, my - r * .02); c.closePath(); ink(c, '#8c2b4a', lw * .6); }
}

// ---------- the wombat ----------
// Side view, facing right (flip: facing left). Origin: on the ground under the middle of the body. Unit size ~ 560 x 300.
// mood: 'happy' | 'shock' | 'meh' | 'proud' | 'laugh' | 'think' | 'sleepy'. walk: phase (radians) or null.
// sniff 0..1 wiggles the nose and shows little sniff marks. inside(): drawn clipped to the body (the cutaway).
export function wombatBody(c) { c.beginPath(); blob(c, [[-230, -70], [-238, -170], [-160, -262], [0, -290], [140, -268], [210, -200], [214, -100], [130, -42], [-110, -40]]); }
export function wombat(c, x, y, s, o = {}) {
  const { t = 0, flip = false, mood = 'happy', look = [0, 0], walk = null, sniff = 0, inside = null, cut = 0, bob = 0, headTilt = 0, blink = true } = o;
  at(c, x, y, 0, flip ? -s : s, s, () => {
    shadow(c, 0, 0, 260, .3);
    const legs = [[-150, 0], [-80, Math.PI], [90, Math.PI * .5], [150, Math.PI * 1.5]];
    const ly = -bob;
    // far legs darker, near legs lighter
    legs.forEach(([lx, ph], i) => {
      const sw = walk === null ? 0 : Math.sin(walk + ph), lift = walk === null ? 0 : Math.max(0, -Math.cos(walk + ph)) * 16;
      const col = i % 2 ? FUR2 : FUR;
      at(c, lx + sw * 18, -lift, sw * .15, 1, 1, () => { box(c, -32, -95 + ly, 64, 95 - ly, 26, col, 8); oval(c, 8, -6, 38, 16, '#4a3a36', 6); });
    });
    at(c, 0, -bob, 0, 1, 1, () => {
      wombatBody(c); ink(c, FUR, 9);
      c.save(); wombatBody(c); c.clip();
      round(c, [[-150, -60], [-60, -110], [80, -110], [180, -70], [120, -30], [-120, -30]], BELLY, 0);
      for (let i = 0; i < 7; i++) { const fx = -170 + i * 52, fy = -220 + 30 * Math.sin(i * 1.7); curve(c, [fx, fy], [fx + 14, fy - 14], [fx + 28, fy], 5, 'rgba(60,40,40,.25)'); }
      if (inside && cut > 0) { c.globalAlpha = clamp(cut); c.fillStyle = 'rgba(45,25,50,.82)'; c.fillRect(-260, -320, 500, 300); c.globalAlpha = 1; inside(); }
      c.restore();
      wombatBody(c); stroke(c, INK, 9);
      oval(c, -236, -150, 18, 14, FUR2, 7); // tail nub
      // head
      at(c, 215, -175, headTilt, 1, 1, () => {
        for (const [ex, ey] of [[-70, -88], [-12, -104]]) { oval(c, ex, ey, 30, 34, FUR2, 8); oval(c, ex + 2, ey + 4, 15, 18, '#d99a9a', 0); }
        oval(c, 0, 0, 120, 102, FUR, 9);
        oval(c, 30, 46, 80, 40, BELLY, 0);
        const nw = 1 + .08 * sniff * Math.sin(t * 30);
        at(c, 96, 6, 0, nw, 1 / nw, () => { oval(c, 0, 0, 52, 42, NOSE, 8); oval(c, -14, -16, 16, 8, 'rgba(255,255,255,.35)', 0); oval(c, 22, 10, 8, 10, '#1d151b', 0); oval(c, 4, 14, 8, 10, '#1d151b', 0); });
        // eye
        const ex = 30, ey = -34, bl = blink && ((t * .7 + .3) % 3.1) < .12;
        if (mood === 'sleepy' || mood === 'laugh' || mood === 'proud' || bl) curve(c, [ex - 18, ey + 2], [ex, ey - 16], [ex + 18, ey + 2], 7);
        else {
          const b = mood === 'shock' ? 1.35 : 1;
          oval(c, ex, ey, 19 * b, 22 * b, '#fffaf0', 6);
          oval(c, ex + 5 + look[0] * 6, ey + 3 + look[1] * 6, 11 * b, 13 * b, INK);
          oval(c, ex + 1 + look[0] * 6, ey - 3 + look[1] * 6, 4, 4, '#fff');
        }
        if (mood === 'think') line(c, [[ex - 22, ey - 40], [ex + 18, ey - 30]], 7);
        if (mood === 'shock') curve(c, [ex - 20, ey - 42], [ex, ey - 54], [ex + 20, ey - 42], 7);
        oval(c, -10, 36, 22, 12, 'rgba(240,110,140,.5)');
        // mouth under the nose
        if (mood === 'shock') oval(c, 70, 66, 12, 15, '#8c2b4a', 5);
        else if (mood === 'laugh') { c.beginPath(); c.moveTo(42, 50); c.quadraticCurveTo(74, 96, 100, 50); c.closePath(); ink(c, '#8c2b4a', 5); }
        else if (mood === 'meh' || mood === 'think') line(c, [[56, 64], [86, 62]], 6);
        else curve(c, [50, 58], [72, 76], [94, 58], 6);
        if (sniff > 0) for (let i = 0; i < 3; i++) { const a = -.5 + i * .5, d = 70 + 12 * Math.sin(t * 14 + i); c.save(); c.globalAlpha = clamp(sniff); line(c, [[150 + Math.cos(a) * d * .3, Math.sin(a) * d * .3], [150 + Math.cos(a) * d * .7, Math.sin(a) * d * .7]], 7, CREAM); c.restore(); }
      });
    });
  });
}

// ---------- poo, cartoon edition ----------
// A cube with rounded edges seen slightly from above-right. Origin: centre of the front face. s: front face size.
export function cube(c, x, y, s, o = {}) {
  const { rot = 0, mood = null, look = [0, 0], a = 1, sq = 0, col = POO } = o;
  if (s <= 1 || a <= 0) return;
  const d = s * .34, dx = d * .8, dy = d * .7, h = s / 2, lw = Math.max(3, s * .06);
  c.save(); c.globalAlpha *= clamp(a);
  at(c, x, y, rot, 1 + sq * .15, 1 - sq * .15, () => {
    c.lineJoin = 'round';
    shape(c, [[-h + s * .1, -h], [h, -h], [h + dx, -h - dy], [-h + dx + s * .1, -h - dy]], mix(col, POO_TOP, .9), lw * 1.6);
    shape(c, [[h, -h + s * .1], [h + dx, -h - dy], [h + dx, h - dy - s * .1], [h, h]], mix(col, POO_SIDE, .9), lw * 1.6);
    box(c, -h, -h, s, s, s * .2, col, lw * 1.6);
    line(c, [[-h + s * .16, -h + s * .2], [-h + s * .16, -h + s * .42]], Math.max(2, s * .07), 'rgba(255,240,220,.55)');
    for (let i = 0; i < 3; i++) oval(c, -h + s * (.3 + .25 * hash(i * 7 + s)), -h + s * (.65 + .2 * hash(i + 3)), s * .03, s * .025, 'rgba(60,30,20,.3)');
    if (mood) miniFace(c, 0, s * .02, s * .42, mood, look);
  });
  c.restore();
}
// Round pellet (other animals) and a rolling ball.
export function pellet(c, x, y, r, o = {}) {
  const { rot = 0, mood = null, col = '#9a7048' } = o;
  at(c, x, y, rot, 1, 1, () => {
    oval(c, 0, 0, r, r, col, Math.max(3, r * .1));
    oval(c, -r * .35, -r * .38, r * .22, r * .14, 'rgba(255,240,220,.45)', 0, -.5);
    line(c, [[r * .3, r * .1], [r * .5, r * .35]], Math.max(2, r * .07), 'rgba(60,30,20,.3)');
    if (mood) at(c, 0, 0, -rot, 1, 1, () => miniFace(c, 0, r * .05, r * .8, mood));
  });
}
export function sausage(c, x, y, w, h, o = {}) {
  const { rot = 0, mood = null, col = '#8f6a4a' } = o;
  at(c, x, y, rot, 1, 1, () => {
    box(c, -w / 2, -h / 2, w, h, h / 2, col, Math.max(3, h * .1));
    line(c, [[-w / 2 + h * .4, -h * .25], [w / 2 - h * .6, -h * .25]], Math.max(2, h * .08), 'rgba(255,240,220,.4)');
    if (mood) miniFace(c, 0, 0, h * .42, mood);
  });
}
// Rounded-box blob that turns from round (n = 2) to boxy (n large).
export function lump(c, x, y, r, n, o = {}) {
  const { rot = 0, col = POO, lw = 6 } = o;
  superPath(c, x, y, r, r, n, rot); ink(c, col, lw);
}

// ---------- the intestine ----------
// A soft pink tube along a spline. bands > 0 draws alternate dark/light stripes along it (the stiff and soft wall).
// glow: [u0, u1, k] lights that stretch of the tube in gold.
export function tube(c, pts, w, o = {}) {
  const { bands = 0, glow = null, col = PINK, a = 1 } = o;
  const T = track(pts), P = T.P;
  if (a <= 0) return T;
  c.save(); c.globalAlpha *= clamp(a); c.lineCap = c.lineJoin = 'round';
  const draw = (lw, color, from = 0, to = 1) => {
    c.beginPath(); const n = 80;
    for (let i = 0; i <= n; i++) { const [px, py] = T.at(lerp(from, to, i / n)); i ? c.lineTo(px, py) : c.moveTo(px, py); }
    c.lineWidth = lw; c.strokeStyle = color; c.stroke();
  };
  draw(w + 18, INK);
  if (glow && glow[2] > 0) { c.save(); c.globalAlpha *= clamp(glow[2]); draw(w + 46, 'rgba(255,214,110,.55)', glow[0], glow[1]); draw(w + 18, GOLD, glow[0], glow[1]); c.restore(); draw(w + 2, INK, glow[0], glow[1]); }
  draw(w, col);
  if (bands > 0) { c.save(); c.globalAlpha *= clamp(bands); c.setLineDash([w * .35, w * .35]); draw(w * .82, STIFF); c.restore(); }
  draw(w * .22, 'rgba(255,255,255,.35)');
  c.restore();
  return T;
}
// Cross-section of the last stretch: two stiff (dark) bands top and bottom, two soft (light) bands left and right.
// squeeze 0..1 contracts the ring; the lump inside turns from round to a rounded square (its corners sit where stiff
// meets soft). Origin: centre. R: outer radius.
export function crossSection(c, x, y, R, o = {}) {
  const { squeeze = 0, stiffGlow = 0, t = 0, thick = 1, content = 1, face = null } = o;
  const k = clamp(squeeze), Ro = R * (1 - .1 * k), n = lerp(2, 5.2, k), ri = R * lerp(.6, .5, k) * lerp(1, .92, 1 - thick);
  // wall: four sectors
  for (let i = 0; i < 4; i++) {
    const a0 = -TAU / 8 + i * TAU / 4, stiff = i % 2 === 1; // i = 1 bottom, 3 top
    c.beginPath(); c.moveTo(x, y); c.arc(x, y, Ro, a0, a0 + TAU / 4); c.closePath();
    c.fillStyle = stiff ? mix(STIFF, '#ff6b81', stiffGlow * (.5 + .5 * Math.sin(t * 8))) : SOFT; c.fill();
  }
  // stiff bands are thicker: draw the inner hole as a superellipse squashed a little vertically
  superPath(c, x, y, ri * 1.08, ri * (lerp(.9, 1, k)), n); c.fillStyle = '#5a2838'; c.fill();
  if (content > 0) {
    c.save(); c.globalAlpha *= clamp(content);
    superPath(c, x, y, ri * 1.0, ri * lerp(.84, .98, k), n); ink(c, mix(WET, POO, k), Math.max(4, R * .02));
    line(c, [[x - ri * .55, y - ri * .5], [x - ri * .3, y - ri * .62]], Math.max(4, R * .03), 'rgba(255,240,220,.5)');
    c.restore();
    if (face) miniFace(c, x, y + ri * .05, ri * .55, face);
  }
  ell(c, x, y, Ro); stroke(c, INK, Math.max(8, R * .045));
  for (let i = 0; i < 4; i++) { const a = -TAU / 8 + i * TAU / 4; line(c, [[x + Math.cos(a) * Ro, y + Math.sin(a) * Ro], [x + Math.cos(a) * ri * 1.2, y + Math.sin(a) * ri * 1.05]], Math.max(4, R * .02), 'rgba(52,18,47,.5)'); }
}

// ---------- the Australian bush at dusk ----------
export function backdrop(c, top, bottom, y0 = 0, y1 = H) {
  const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, top); g.addColorStop(1, bottom); c.fillStyle = g; c.fillRect(0, 0, W, H);
}
export function gumTree(c, x, y, s, t = 0, col = '#6f8a5a') {
  at(c, x, y, 0, s, s, () => {
    shape(c, [[-26, 0], [-16, -260], [-60, -380], [-40, -390], [0, -300], [30, -420], [52, -410], [20, -260], [28, 0]], '#e8dcc8', 8);
    line(c, [[-4, -60], [-2, -200]], 5, 'rgba(120,100,90,.4)');
    const sw = 6 * Math.sin(t * .8 + x);
    for (const [cx, cy, r] of [[-70, -400, 90], [40, -450, 100], [110, -380, 80], [-10, -500, 80]]) round(c, [[cx - r + sw, cy], [cx - r * .5, cy - r * .8], [cx + r * .4 + sw, cy - r * .9], [cx + r, cy - r * .1], [cx + r * .5 + sw, cy + r * .55], [cx - r * .6, cy + r * .5]], col, 8);
  });
}
export function grass(c, x, y, s, t = 0, col = '#8c9a4a') {
  const sw = 6 * Math.sin(t * 1.4 + x * .01);
  for (let i = -2; i <= 2; i++) curve(c, [x + i * 10 * s, y], [x + i * 14 * s + sw, y - 40 * s], [x + i * 22 * s + sw * 1.5, y - (60 - Math.abs(i) * 10) * s], 7 * s, col);
}
export function rock(c, x, y, s, col = '#9a8f8a') {
  at(c, x, y, 0, s, s, () => {
    shadow(c, 0, 0, 230, .3);
    round(c, [[-220, 0], [-200, -110], [-110, -190], [30, -210], [160, -160], [220, -60], [210, 0]], col, 9);
    round(c, [[-150, -120], [-90, -170], [10, -186], [-40, -150], [-120, -100]], 'rgba(255,255,255,.22)', 0);
    curve(c, [60, -150], [100, -100], [90, -40], 6, 'rgba(52,18,47,.3)');
  });
}
export const ROCK_TOP = -205; // y of the rock's flat-ish top at s = 1, near x = 0
export function log(c, x, y, s, o = {}) {
  const { rot = 0 } = o;
  at(c, x, y, rot, s, s, () => {
    shadow(c, 0, 0, 280, .28);
    box(c, -280, -110, 520, 110, 50, '#9a6a44', 9);
    for (let i = 0; i < 4; i++) line(c, [[-220 + i * 110, -80], [-160 + i * 110, -84]], 6, 'rgba(60,30,20,.35)');
    oval(c, 240, -55, 44, 56, '#d9b080', 9); ell(c, 240, -55, 26, 34); stroke(c, '#9a6a44', 6); ell(c, 240, -55, 10, 14); stroke(c, '#9a6a44', 5);
    curve(c, [-120, -110], [-110, -150], [-80, -160], 8, '#6f8a5a');
  });
}
// The dusk bush. ground: y of the horizon line. The caption band (~1400) sits on dark ground.
export function bush(c, t, o = {}) {
  const { ground = 1180, sun = true, trees = true, night = 0, stars = true } = o;
  backdrop(c, mix('#4a3274', '#1c1840', night), mix('#f39a5c', '#5a3a6a', night), 0, ground);
  if (stars) for (let i = 0; i < 26; i++) { const tw = .5 + .5 * Math.sin(t * (1.1 + hash(i + 9) * 2) + i); sparkle(c, hash(i) * W, 60 + hash(i + 40) * 520, (3 + 4 * hash(i + 3)) * (.4 + .6 * tw) * (.5 + night), '#fff8dc'); }
  if (sun) { oval(c, 760, ground - 260, 200, 200, `rgba(255,220,150,${.18 * (1 - night)})`); oval(c, 760, ground - 260, 120, 120, mix('#ffd27a', '#fff3cf', night), 8); }
  round(c, [[-80, ground + 40], [-60, ground - 170], [240, ground - 240], [520, ground - 150], [800, ground - 260], [1160, ground - 140], [1160, ground + 40]], mix('#8a4a6a', '#3a2a58', night), 8);
  round(c, [[-80, ground + 40], [-40, ground - 90], [300, ground - 120], [640, ground - 70], [940, ground - 130], [1160, ground - 60], [1160, ground + 40]], mix('#9a5a5a', '#463258', night), 8);
  if (trees) { gumTree(c, 110, ground + 10, .9, t, mix('#6f8a5a', '#3f5a4a', night)); gumTree(c, 980, ground + 20, 1.05, t, mix('#6f8a5a', '#3f5a4a', night)); }
  const g = c.createLinearGradient(0, ground, 0, H); g.addColorStop(0, mix('#a0784a', '#5a4a3a', night)); g.addColorStop(.35, '#5a3e2c'); g.addColorStop(1, '#2a1c1a'); c.fillStyle = g; c.fillRect(0, ground, W, H - ground);
  line(c, [[0, ground], [W, ground]], 8);
  for (let i = 0; i < 9; i++) grass(c, 40 + i * 125 + 30 * hash(i), ground + 30 + 60 * hash(i + 4), .9 + .4 * hash(i + 8), t, mix('#b0a050', '#6a7a4a', night));
}
// A dark "inside" backdrop for the intestine shots: warm maroon with soft blobs.
export function gut(c, t) {
  backdrop(c, '#4a1e34', '#2a1024');
  for (let i = 0; i < 9; i++) { const x = hash(i) * W, y = hash(i + 20) * 1300, r = 80 + 120 * hash(i + 3); oval(c, x + 20 * Math.sin(t * .6 + i), y, r, r * .8, 'rgba(255,150,170,.06)'); }
  c.fillStyle = 'rgba(20,6,14,.55)'; c.fillRect(0, 1310, W, H - 1310);
}

// ---------- props ----------
export function ruler(c, x, y, len, o = {}) {
  const { ticks = 10, label = '' } = o;
  box(c, x, y, len, 70, 10, '#ffe29a', 8);
  for (let i = 0; i <= ticks; i++) { const tx = x + 16 + (len - 32) * i / ticks; line(c, [[tx, y], [tx, y + (i % 5 ? 22 : 38)]], 5); }
  if (label) text(c, label, x + len / 2, y + 52, 30, { fill: INK, lw: 0 });
}
export function trophy(c, x, y, s, o = {}) {
  const { t = 0, shine = 0 } = o;
  at(c, x, y, 0, s, s, () => {
    shadow(c, 0, 0, 200, .3);
    box(c, -150, -80, 300, 80, 14, '#6b4a3a', 9);
    box(c, -110, -150, 220, 70, 12, '#8a6048', 9);
    box(c, -26, -260, 52, 112, 10, GOLD, 8);
    for (const sx of [-1, 1]) { c.beginPath(); c.arc(sx * 150, -420, 60, sx > 0 ? -Math.PI / 2 : Math.PI / 2, sx > 0 ? Math.PI / 2 : Math.PI * 1.5, sx < 0); stroke(c, INK, 34); c.beginPath(); c.arc(sx * 150, -420, 60, sx > 0 ? -Math.PI / 2 : Math.PI / 2, sx > 0 ? Math.PI / 2 : Math.PI * 1.5, sx < 0); stroke(c, GOLD, 18); }
    c.beginPath(); c.moveTo(-170, -520); c.lineTo(170, -520); c.quadraticCurveTo(170, -270, 0, -250); c.quadraticCurveTo(-170, -270, -170, -520); c.closePath(); ink(c, GOLD, 10);
    oval(c, 0, -520, 170, 30, '#ffdf8f', 9);
    line(c, [[-110, -470], [-90, -340]], 14, 'rgba(255,255,255,.6)');
    if (shine > 0) sparkle(c, 120, -480, 50 * shine * (.8 + .2 * Math.sin(t * 7)), '#fffbe0');
  });
}
// A medical monitor (TAC) showing a ring. Origin: centre of the screen.
export function monitor(c, x, y, w, h, inner) {
  box(c, x - w / 2 - 24, y - h / 2 - 24, w + 48, h + 48, 30, '#c8d0dc', 9);
  box(c, x - w / 2, y - h / 2, w, h, 18, '#0d2a33', 7);
  c.save(); c.beginPath(); c.roundRect(x - w / 2, y - h / 2, w, h, 18); c.clip(); inner?.();
  c.strokeStyle = 'rgba(120,255,220,.08)'; c.lineWidth = 3; for (let i = 0; i < 12; i++) { c.beginPath(); c.moveTo(x - w / 2, y - h / 2 + i * h / 12); c.lineTo(x + w / 2, y - h / 2 + i * h / 12); c.stroke(); }
  c.restore();
  box(c, x - 40, y + h / 2 + 24, 80, 70, 8, '#a8b0bc', 7); box(c, x - 140, y + h / 2 + 90, 280, 30, 12, '#a8b0bc', 7);
}
// Scent: three wavy lines rising from (x, y). k 0..1 grows them.
export function scent(c, x, y, t, k = 1, col = '#bdf2c9') {
  if (k <= 0) return;
  for (let i = -1; i <= 1; i++) {
    c.beginPath();
    for (let j = 0; j <= 20; j++) { const u = j / 20 * k, yy = y - u * 220, xx = x + i * 46 + 16 * Math.sin(u * 9 - t * 5 + i); j ? c.lineTo(xx, yy) : c.moveTo(xx, yy); }
    c.save(); c.globalAlpha = .9; stroke(c, INK, 16); stroke(c, col, 8); c.restore();
  }
}
// A boxy "factory" around the end of the tube: a chimney puff and a conveyor belt. Origin: belt's left end.
export function conveyor(c, x, y, len, t, speed = 120) {
  box(c, x, y, len, 46, 23, '#5a6070', 9);
  const off = (t * speed) % 60;
  for (let i = -1; i < len / 60 + 1; i++) { const lx = x + 20 + i * 60 + off; if (lx > x + 10 && lx < x + len - 10) line(c, [[lx, y + 10], [lx - 14, y + 36]], 5, 'rgba(255,255,255,.3)'); }
  for (const wx of [x + 23, x + len - 23]) { oval(c, wx, y + 23, 18, 18, '#8a90a0', 6); line(c, [[wx, y + 23], [wx + 12 * Math.cos(t * speed / 23), y + 23 + 12 * Math.sin(t * speed / 23)]], 5); }
  for (let lx = x + 80; lx < x + len; lx += 200) box(c, lx - 14, y + 46, 28, 160, 6, '#454a58', 7);
}
