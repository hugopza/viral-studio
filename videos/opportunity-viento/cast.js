// "Opportunity y el viento": cast and props. Same house style as hubble-gafas and palomas-big-bang:
// thick ink outlines, warm flat colours, a cartoon face on the machine.
// Every function is a pure function of its arguments (and t). No Math.random, no state between frames.
import { W, H, CX, TAU, INK, at, blob, clamp, ell, hash, ink, lerp, shadow, spline, text } from '/src/stage/engine.js';

export const CREAM = '#fff5db', GOLD = '#ffc65e', RUST = '#c4623d';
const PANEL = ['#4f6fb0', '#36508a', '#8fb0e6'];
const BODY = ['#efe6cf', '#d3c6a6', '#a8987a'];
const DUST = ['#c98a5a', '#b5734a', '#dfa676'];

// ---------- tiny drawing helpers (same vocabulary as videos 3 and 4) ----------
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
const rgb = s => s[0] === '#' ? [1, 3, 5].map(i => parseInt(s.slice(i, i + 2), 16)) : s.slice(s.indexOf('(') + 1, -1).split(',').map(Number);
export function mix(a, b, k) { // accepts '#rrggbb' or 'rgb(r,g,b)', so mixes can be nested
  const A = rgb(a), B = rgb(b);
  return `rgb(${A.map((v, i) => Math.round(lerp(v, B[i], clamp(k)))).join(',')})`;
}
export function sparkle(c, x, y, r, col = '#fff3b0') {
  if (r < 1) return;
  shape(c, [[x, y - r], [x + r * .22, y - r * .22], [x + r, y], [x + r * .22, y + r * .22], [x, y + r], [x - r * .22, y + r * .22], [x - r, y], [x - r * .22, y - r * .22]], col, 0);
}

// ---------- Mars: sky, sun, hills, ground ----------
// dark: 0 day .. 1 "night during the day" (the 2018 storm). dust: brown haze in the air.
export function sky(c, t = 0, o = {}) {
  const { dark = 0, dust = 0, horizon = 1150 } = o;
  const g = c.createLinearGradient(0, 0, 0, horizon);
  g.addColorStop(0, mix(mix('#e7a77a', '#8a4b36', dust), '#160f1e', dark));
  g.addColorStop(.6, mix(mix('#f2c79a', '#a35e3e', dust), '#24161f', dark));
  g.addColorStop(1, mix(mix('#f8dcb4', '#b9714a', dust), '#2e1b22', dark));
  c.fillStyle = g; c.fillRect(0, 0, W, horizon + 40);
  if (dark > .55) for (let i = 0; i < 40; i++) { // in the dark, a few faint specks of dust catch what light is left
    const x = W * hash(i * 5 + 1), y = horizon * hash(i * 5 + 2), a = (dark - .55) * .5 * (.5 + .5 * Math.sin(t * 2 + i));
    oval(c, x, y, 2 + 2 * hash(i), 2 + 2 * hash(i), `rgba(255,220,180,${a})`);
  }
}
export function sun(c, x, y, r, o = {}) { // dim: 0 bright .. 1 almost gone
  const { dim = 0, t = 0 } = o, a = 1 - clamp(dim);
  const g = c.createRadialGradient(x, y, r * .5, x, y, r * 4);
  g.addColorStop(0, `rgba(255,250,225,${.55 * a})`); g.addColorStop(1, 'rgba(255,250,225,0)');
  c.fillStyle = g; c.fillRect(x - r * 4, y - r * 4, r * 8, r * 8);
  oval(c, x, y, r, r, mix('#fffbe8', '#6a4a46', dim), 8 * a + 2);
  if (a > .5) for (let i = 0; i < 10; i++) { // little cartoon rays
    const ang = i / 10 * TAU + t * .2, r0 = r * 1.35, r1 = r * (1.7 + .12 * Math.sin(t * 3 + i));
    line(c, [[x + Math.cos(ang) * r0, y + Math.sin(ang) * r0], [x + Math.cos(ang) * r1, y + Math.sin(ang) * r1]], 7, `rgba(255,246,210,${(a - .5) * 2})`);
  }
}
// rolling hills, a crater rim, and the ground with rocks. scroll moves it (parallax) as the rover drives.
export function ground(c, t = 0, o = {}) {
  const { horizon = 1150, scroll = 0, dark = 0, dust = 0 } = o;
  const tint = (col) => mix(mix(col, '#9a5a3a', dust * .5), '#1e1218', dark * .85);
  for (const [p, amp, off, col, f] of [[.15, 120, 140, '#d79a72', 1 / 380], [.35, 90, 60, '#c97f55', 1 / 260]]) {
    c.beginPath(); c.moveTo(-10, horizon + 60);
    for (let x = -10; x <= W + 30; x += 24) {
      const u = (x + scroll * p) * f;
      c.lineTo(x, horizon - off - amp * (.5 + .5 * Math.sin(u) * Math.cos(u * .37 + 1.3)));
    }
    c.lineTo(W + 10, horizon + 60); c.closePath(); ink(c, tint(col), 7);
  }
  const g = c.createLinearGradient(0, horizon, 0, H);
  g.addColorStop(0, tint('#e09466')); g.addColorStop(1, tint('#b8683f'));
  c.beginPath(); c.moveTo(-10, H + 10);
  for (let x = -10; x <= W + 30; x += 30) c.lineTo(x, horizon + 8 * Math.sin((x + scroll) / 140));
  c.lineTo(W + 10, H + 10); c.closePath(); c.fillStyle = g; c.fill(); stroke(c, INK, 7);
  for (let i = 0; i < 26; i++) { // rocks, nearer ones bigger and faster
    const k = hash(i * 3 + 1), y = horizon + 30 + (H - horizon) * k ** 1.4, p = .5 + k * 1.2, r = 8 + 40 * k * (.5 + hash(i + 7));
    const x = ((W * 1.4 * hash(i * 3 + 2) - scroll * p) % (W * 1.4) + W * 1.4) % (W * 1.4) - W * .2;
    round(c, [[x - r, y], [x - r * .6, y - r * .6], [x + r * .3, y - r * .7], [x + r, y - r * .1], [x + r * .5, y + r * .2], [x - r * .5, y + r * .2]], tint(i % 3 ? '#a85a3a' : '#8e4c35'), 5);
  }
}

// ---------- Opportunity (cartoon) ----------
// Local origin: on the ground, under the middle wheel. It faces right.
// dust: 0..1 how dusty the solar deck is. roll: wheel angle. mood: 'happy' | 'sad' | 'surprised' | 'sleep' | 'tired'.
// glow: shine on clean panels. tilt: body bob. look: -1..1 pupils.
function eye(c, x, y, r, mood, look, blink) {
  if (mood === 'sleep' || blink > .8) { curve(c, [x - r, y + 2], [x, y + r * .6], [x + r, y + 2], 7); return; }
  if (mood === 'tired') { oval(c, x, y, r, r * .9, CREAM, 6); oval(c, x + look * r * .3, y + r * .25, r * .42, r * .42, INK); shape(c, [[x - r - 4, y - r], [x + r + 4, y - r], [x + r + 4, y - r * .05], [x - r - 4, y - r * .05]], '#8e8a86', 0); line(c, [[x - r, y - r * .05], [x + r, y - r * .05]], 6); return; }
  const big = mood === 'surprised' ? 1.12 : 1, ry = r * big * (1 - blink);
  oval(c, x, y, r * big, ry, CREAM, 6);
  if (ry > 4) {
    oval(c, x + look * r * .3, y + r * .08, r * .5, Math.min(ry * .8, r * .56), INK);
    oval(c, x + look * r * .3 - r * .17, y - r * .12, r * .15, r * .15, '#fffaf0');
  }
}
export function rover(c, o = {}) {
  const { t = 0, dust = 0, roll = 0, mood = 'happy', look = 0, blink = 0, glow = 0, bump = 0, zz = 0, wave = 0 } = o;
  figure(c, o, () => {
    shadow(c, 0, 4, 330, .26);
    const hubs = [[-210, -58], [0, -58], [210, -58]];
    // rocker-bogie legs
    line(c, [[-40, -190], [-120, -120], [-210, -58]], 16); line(c, [[-40, -190], [-120, -120], [-210, -58]], 7, '#9a9286');
    line(c, [[-120, -120], [0, -58]], 16); line(c, [[-120, -120], [0, -58]], 7, '#9a9286');
    line(c, [[-40, -190], [110, -130], [210, -58]], 16); line(c, [[-40, -190], [110, -130], [210, -58]], 7, '#9a9286');
    for (const [hx, hy] of hubs) { // wheels with spokes that turn
      oval(c, hx, hy, 58, 58, '#6f6a66', 9);
      oval(c, hx, hy, 42, 42, '#a9a29a', 6);
      for (let k = 0; k < 6; k++) { const a = roll + k * TAU / 6; line(c, [[hx, hy], [hx + Math.cos(a) * 38, hy + Math.sin(a) * 38]], 6, '#6f6a66'); }
      for (let k = 0; k < 12; k++) { const a = roll + k * TAU / 12; line(c, [[hx + Math.cos(a) * 52, hy + Math.sin(a) * 52], [hx + Math.cos(a) * 60, hy + Math.sin(a) * 60]], 6); }
      oval(c, hx, hy, 12, 12, GOLD, 5);
    }
    at(c, 0, -bump * 10, 0, 1, 1, () => {
      // body: the warm electronics box
      box(c, -230, -270, 430, 100, 16, BODY[0], 9);
      line(c, [[-220, -205], [190, -205]], 4, BODY[2]);
      for (let k = 0; k < 5; k++) line(c, [[-180 + k * 80, -262], [-180 + k * 80, -212]], 3, BODY[1]);
      // low-gain whip and high-gain dish
      line(c, [[-190, -300], [-200, -440 - 6 * Math.sin(t * 3)]], 9); oval(c, -200, -446 - 6 * Math.sin(t * 3), 10, 10, GOLD, 5);
      line(c, [[-110, -300], [-110, -345]], 12);
      at(c, -110, -360, -.35 + wave * .5 * Math.sin(t * 6), 1, 1, () => { ell(c, 0, 0, 50, 20); ink(c, '#dcd6c8', 7); oval(c, 0, -4, 8, 8, INK); });
      // the solar deck, seen a little from above, with cells and dust
      const deck = [[-340, -268], [310, -268], [360, -312], [-300, -312]];
      shape(c, [[-340, -268], [310, -268], [310, -254], [-340, -254]], PANEL[1], 7);
      shape(c, deck, PANEL[0], 9);
      c.save(); path(c, deck, true); c.clip();
      for (let k = 1; k < 13; k++) line(c, [[lerp(-340, 310, k / 13), -268], [lerp(-300, 360, k / 13), -312]], 3, PANEL[1]);
      line(c, [[-320, -290], [335, -290]], 3, PANEL[1]);
      if (glow > 0) { // a clean shine sweeping across
        const gx = lerp(-500, 500, (t * .6) % 1);
        const g = c.createLinearGradient(gx - 120, 0, gx + 120, 0); g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(.5, `rgba(255,255,255,${.6 * clamp(glow)})`); g.addColorStop(1, 'rgba(255,255,255,0)');
        c.fillStyle = g; c.fillRect(-360, -320, 740, 70);
      }
      if (dust > 0) { // a dusty film, then blotches
        c.fillStyle = `rgba(201,138,90,${.85 * clamp(dust)})`; c.fillRect(-360, -320, 740, 70);
        for (let i = 0; i < 40; i++) {
          const show = clamp(dust * 1.6 - hash(i + 3) * .6); if (show <= 0) continue;
          const x = lerp(-330, 340, hash(i * 7 + 1)), y = lerp(-306, -272, hash(i * 7 + 2));
          oval(c, x, y, (14 + 26 * hash(i + 11)) * show, (5 + 6 * hash(i + 13)) * show, i % 2 ? DUST[1] : DUST[2]);
        }
      }
      c.restore();
      path(c, deck, true); stroke(c, INK, 9);
      // mast and head (the camera bar is the face)
      line(c, [[150, -312], [150, -470]], 22); line(c, [[150, -312], [150, -470]], 11, '#bdb5a6');
      at(c, 150, -540, .04 * Math.sin(t * 1.7) + (mood === 'sleep' ? .18 : 0), 1, 1, () => {
        box(c, -120, -62, 240, 124, 34, BODY[0], 9);
        box(c, -104, -50, 208, 18, 9, BODY[1], 0);
        eye(c, -48, 4, 36, mood, look, blink); eye(c, 48, 4, 36, mood, look, blink);
        oval(c, -92, 40, 16, 9, 'rgba(240,130,130,.5)'); oval(c, 92, 40, 16, 9, 'rgba(240,130,130,.5)');
        if (mood === 'happy') { c.beginPath(); c.moveTo(-18, 38); c.quadraticCurveTo(0, 60, 18, 38); c.closePath(); ink(c, '#a84a5a', 5); }
        else if (mood === 'surprised') oval(c, 0, 46, 10, 12, '#a84a5a', 5);
        else if (mood === 'sleep') curve(c, [-12, 46], [0, 40], [12, 46], 5);
        else curve(c, [-16, 50], [0, 38], [16, 50], 6);
        if (mood === 'sad' || mood === 'tired') { line(c, [[-76, -36], [-28, -28]], 7); line(c, [[28, -28], [76, -36]], 7); }
      });
      if (zz > 0) for (let i = 0; i < 3; i++) { // sleeping Zs drifting up
        const k = ((t * .45 + i / 3) % 1), a = clamp(zz) * Math.sin(k * Math.PI);
        if (a > .02) text(c, 'z', 300 + 50 * k + 18 * Math.sin(t * 2 + i), -640 - 220 * k, 50 + 40 * k, { fill: `rgba(255,246,220,${a})`, lw: 9, stroke: `rgba(52,18,47,${a})` });
      }
    });
  });
}
// the dust lifted off the deck: little puffs that fly off to the right
export function dustOff(c, x, y, t, t0, o = {}) {
  const { n = 24, life = 1.1, s = 1 } = o;
  for (let i = 0; i < n; i++) {
    const k = (t - t0 - hash(i + 4) * .35) / life; if (k <= 0 || k >= 1) continue;
    const px = x + s * (lerp(-320, 330, hash(i * 3 + 1)) + 520 * k * (.6 + .6 * hash(i + 9))), py = y + s * (-290 - 200 * k * hash(i + 2) + 60 * Math.sin(k * 6 + i));
    oval(c, px, py, s * (10 + 16 * hash(i + 5)) * (1 - k * .6), s * (7 + 10 * hash(i + 6)) * (1 - k * .6), `rgba(${i % 2 ? '201,138,90' : '223,166,118'},${1 - k})`);
  }
}

// ---------- wind: curly cartoon gusts. k: 0..1 how far the gust has travelled across [x0, x1] ----------
export function gust(c, x0, x1, y, k, o = {}) {
  const { n = 3, amp = 26, col = '#fff6e4', w = 12, spread = 70, curl = 1 } = o;
  if (k <= 0 || k >= 1.5) return;
  for (let j = 0; j < n; j++) {
    const yy = y + (j - (n - 1) / 2) * spread, kk = clamp(k - j * .08, 0, 1.5);
    const head = clamp(kk), tail = clamp(kk - .45);
    if (head <= tail) continue;
    const pts = [];
    for (let i = 0; i <= 30; i++) { const u = lerp(tail, head, i / 30), x = lerp(x0, x1, u); pts.push([x, yy + amp * Math.sin(u * 9 + j * 2)]); }
    const end = pts.at(-1);
    if (curl && head < 1) { // a little curl at the head of the gust
      const cx = end[0], cy = end[1] - 32;
      for (let i = 1; i <= 16; i++) { const a = Math.PI / 2 - i / 16 * TAU * .85, r = 32 * (1 - i / 26); pts.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]); }
    }
    path(c, pts); stroke(c, INK, w + 10); stroke(c, col, w);
  }
}

// ---------- the dust storm ----------
// k: 0..1 how much of the frame the billowing wall has covered, from the left. Big brown puffs with an inked front.
export function storm(c, t, k, o = {}) {
  const { y0 = 0, y1 = H, col = '#8e5236' } = o;
  if (k <= 0) return;
  const front = lerp(-300, W + 500, k);
  c.save();
  for (let row = 0; row < 9; row++) {
    const y = lerp(y0, y1, row / 8), wob = 60 * Math.sin(t * 1.3 + row * 1.7);
    for (let i = 0; i < 6; i++) {
      const x = front - i * 220 + wob - 120 * hash(row * 9 + i), r = 150 + 90 * hash(row * 5 + i + 3);
      if (x + r < -50) continue;
      oval(c, x, y, r, r * .85, i === 0 ? mix(col, '#c98a5a', .35) : col, i === 0 ? 8 : 0);
    }
  }
  c.fillStyle = col; c.fillRect(-10, y0 - 200, Math.max(0, front - 1100), y1 - y0 + 400);
  c.restore();
}
export function haze(c, a, col = '60,30,28') { if (a > 0) { c.fillStyle = `rgba(${col},${clamp(a)})`; c.fillRect(0, 0, W, H); } }
export function streaks(c, t, a, o = {}) { // flying dust in the air
  if (a <= 0) return;
  const { n = 60, speed = 900 } = o;
  for (let i = 0; i < n; i++) {
    const y = H * hash(i * 3 + 1), x = ((W * 1.3 * hash(i * 3 + 2) + t * speed * (.6 + .8 * hash(i))) % (W * 1.3)) - W * .15, l = 40 + 80 * hash(i + 5);
    line(c, [[x, y], [x - l, y - 6]], 3 + 4 * hash(i + 8), `rgba(230,170,120,${a * (.3 + .5 * hash(i + 2))})`);
  }
}

// ---------- the planet, seen from space ----------
export function space(c, t = 0) {
  const g = c.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#141a3e'); g.addColorStop(1, '#2c2a62');
  c.fillStyle = g; c.fillRect(0, 0, W, H);
  for (let i = 0; i < 100; i++) {
    const x = W * hash(i * 7 + 1), y = H * hash(i * 7 + 3), tw = .55 + .45 * Math.sin(t * (1.5 + 2 * hash(i + 5)) + i);
    const r = (1.5 + 3.5 * hash(i * 7 + 5) ** 3) * tw;
    oval(c, x, y, r, r, i % 5 ? '#fff6dc' : '#bcd2ff');
    if (i % 17 === 0) sparkle(c, x, y, 12 * tw, '#fff6dc');
  }
}
// storm: 0..1 brown dust spreading from one spot until it hides the whole disc
export function mars(c, x, y, r, t = 0, o = {}) {
  const { storm: st = 0, face = 0 } = o;
  c.save();
  const glow = c.createRadialGradient(x, y, r * .95, x, y, r * 1.15);
  glow.addColorStop(0, 'rgba(255,170,120,.4)'); glow.addColorStop(1, 'rgba(255,170,120,0)');
  c.fillStyle = glow; c.fillRect(x - r * 1.2, y - r * 1.2, r * 2.4, r * 2.4);
  oval(c, x, y, r, r, '#d9774a', 12);
  ell(c, x, y, r - 6, r - 6); c.clip();
  const spin = t * 10;
  for (let i = 0; i < 10; i++) { // darker plains slide slowly
    const cx = x - r + ((hash(i * 5 + 2) * 2 * r + spin) % (2.4 * r)), cy = y - r * .8 + hash(i * 5 + 3) * r * 1.6, s = r * (.1 + .14 * hash(i + 12));
    const pts = Array.from({ length: 8 }, (_, k) => { const a = k / 8 * TAU, d = s * (.7 + .5 * hash(i * 13 + k)); return [cx + Math.cos(a) * d * 1.4, cy + Math.sin(a) * d * .7]; });
    round(c, pts, i % 2 ? '#b65a3a' : '#c4683f', 0);
  }
  for (let i = 0; i < 6; i++) { const cx = x - r * .7 + hash(i + 30) * r * 1.4, cy = y - r * .5 + hash(i + 31) * r; oval(c, cx, cy, r * .05, r * .05, '#a24f33', 0); }
  oval(c, x, y - r * .97, r * .45, r * .14, '#fff3e6'); // polar cap
  if (st > 0) { // the storm: tan puffs spreading out from the south-west
    const ox = x - r * .35, oy = y + r * .25, R = r * 2.4 * st;
    for (let i = 0; i < 70; i++) {
      const a = hash(i * 3 + 1) * TAU, d = Math.sqrt(hash(i * 3 + 2)) * R, px = ox + Math.cos(a) * d, py = oy + Math.sin(a) * d * .8;
      const pr = r * (.16 + .12 * hash(i + 7)) * (1 + .05 * Math.sin(t * 2 + i));
      oval(c, px, py, pr, pr * .8, i % 3 ? '#d7a27a' : '#c48b63', 0);
    }
    c.fillStyle = `rgba(205,150,110,${.75 * clamp(st * 1.4 - .4)})`; c.fillRect(x - r, y - r, 2 * r, 2 * r);
  }
  const sh = c.createRadialGradient(x - r * .4, y - r * .5, r * .2, x, y, r * 1.05);
  sh.addColorStop(0, 'rgba(255,255,255,.14)'); sh.addColorStop(.7, 'rgba(0,0,0,0)'); sh.addColorStop(1, 'rgba(40,10,40,.4)');
  c.fillStyle = sh; c.fillRect(x - r, y - r, 2 * r, 2 * r);
  c.restore();
  ell(c, x, y, r, r); stroke(c, INK, 12);
}

// ---------- people on Earth: generic engineers, seen from the waist up behind a desk ----------
const LOOKS = [
  { skin: '#f1c09a', hair: '#4a2a22', shirt: '#5c86b8', style: 0 },
  { skin: '#c98a62', hair: '#1f1418', shirt: '#d9715a', style: 1 },
  { skin: '#8d5a3c', hair: '#1a1012', shirt: '#7bb38a', style: 2 },
  { skin: '#f3cba6', hair: '#b8763a', shirt: '#e0b04a', style: 1 },
];
export function engineer(c, o = {}) {
  const { t = 0, v = 0, mood = 'happy', look = 0, cheer = 0, type = 0, chin = 0, headset = 1 } = o;
  const L = LOOKS[v % LOOKS.length];
  figure(c, o, () => {
    const breathe = 3 * Math.sin(t * 2 + v);
    // torso
    round(c, [[-110, 0], [-100, -150], [-60, -190], [60, -190], [100, -150], [110, 0]], L.shirt, 9);
    curve(c, [-30, -186], [0, -160], [30, -186], 6);
    // arms: typing on the desk, or cheering, or a hand under the chin
    for (const side of [-1, 1]) {
      const typ = type * 8 * Math.sin(t * 18 + side * 2);
      let e = [side * 120, -90], h = [side * 70, -10 + typ];
      if (cheer > 0) { e = between(e, [side * 140, -220], cheer); h = between(h, [side * 120, -320 + 10 * Math.sin(t * 9 + side)], cheer); }
      if (chin > 0 && side === 1) { e = between(e, [90, -60], chin); h = between(h, [24, -200], chin); }
      limb(c, [[side * 90, -160], e, h], 30, L.shirt);
      oval(c, ...h, 20, 18, L.skin, 6);
    }
    // head
    at(c, 0, -270 + breathe, look * .08 + (mood === 'sad' ? .08 : 0), 1, 1, () => {
      if (L.style === 2) oval(c, 0, -20, 86, 84, L.hair, 8); // curly volume behind
      oval(c, 0, 0, 70, 76, L.skin, 8);
      if (L.style === 0) shape(c, [[-72, -10], [-66, -60], [-20, -84], [40, -80], [72, -40], [70, -14], [40, -50], [-30, -50]], L.hair, 7);
      else if (L.style === 1) { shape(c, [[-74, 20], [-70, -50], [-30, -82], [40, -80], [74, -40], [74, 20], [60, -30], [-50, -40]], L.hair, 7); }
      else for (let i = 0; i < 7; i++) oval(c, -60 + i * 20, -62 - 10 * Math.sin(i), 22, 20, L.hair, 0);
      const fx = look * 12;
      for (const ex of [-24, 24]) { oval(c, fx + ex, -4, 10, 13, CREAM, 4); oval(c, fx + ex + look * 3, -2, 5, 8, INK); }
      if (mood === 'sad') { line(c, [[fx - 40, -30], [fx - 14, -24]], 6); line(c, [[fx + 14, -24], [fx + 40, -30]], 6); curve(c, [fx - 16, 42], [fx, 32], [fx + 16, 42], 5); }
      else if (mood === 'happy') { c.beginPath(); c.moveTo(fx - 16, 30); c.quadraticCurveTo(fx, 50, fx + 16, 30); c.closePath(); ink(c, '#a84a5a', 5); }
      else line(c, [[fx - 12, 38], [fx + 12, 38]], 5);
      oval(c, fx - 44, 20, 12, 7, 'rgba(240,130,130,.45)'); oval(c, fx + 44, 20, 12, 7, 'rgba(240,130,130,.45)');
      if (headset) { c.beginPath(); c.arc(0, -6, 80, Math.PI * 1.08, Math.PI * 1.92); stroke(c, INK, 10); oval(c, -76, 0, 14, 22, '#3a3a48', 5); line(c, [[-72, 16], [-40, 48]], 5); oval(c, -38, 50, 7, 7, '#3a3a48', 0); }
    });
  });
}
// a desk with a glowing monitor; draw(c) paints the screen in local coordinates [-w/2..w/2] x [-h..0]
export function desk(c, x, y, w = 420, o = {}) {
  const { screen = null, sw = 220, sh = 150, sx = 0, glow = 1 } = o;
  if (screen) at(c, x + sx, y, 0, 1, 1, () => {
    box(c, -18, -40, 36, 40, 4, '#4a4e5e', 6);
    box(c, -sw / 2 - 14, -40 - sh - 28, sw + 28, sh + 28, 14, '#3a3e4e', 8);
    c.save(); c.beginPath(); c.rect(-sw / 2, -40 - sh - 14, sw, sh); c.clip();
    c.fillStyle = '#10203a'; c.fillRect(-sw / 2, -40 - sh - 14, sw, sh);
    at(c, 0, -40 - sh / 2 - 14, 0, 1, 1, () => screen(sw, sh));
    c.restore();
    if (glow > 0) { const g = c.createRadialGradient(0, -110, 10, 0, -110, 260); g.addColorStop(0, `rgba(120,200,255,${.16 * glow})`); g.addColorStop(1, 'rgba(120,200,255,0)'); c.fillStyle = g; c.fillRect(-260, -370, 520, 520); }
  });
  box(c, x - w / 2, y, w, 40, 10, '#8a6a52', 8);
  box(c, x - w / 2 + 20, y + 40, w - 40, 260, 8, '#6d5242', 8);
}
export function controlRoom(c, t = 0, o = {}) { // dark room, a big wall of screens
  const { dim = 0, wall = null } = o;
  c.fillStyle = mix('#28304e', '#141828', dim); c.fillRect(0, 0, W, H);
  c.fillStyle = mix('#323b60', '#1a1e32', dim); for (let x = 0; x < W; x += 180) c.fillRect(x, 0, 8, 1050);
  box(c, 60, 120, W - 120, 560, 18, '#3a3e4e', 10);
  c.save(); c.beginPath(); c.rect(80, 140, W - 160, 520); c.clip(); c.fillStyle = '#0f1a30'; c.fillRect(80, 140, W - 160, 520);
  if (wall) at(c, CX, 400, 0, 1, 1, () => wall(W - 160, 520));
  c.restore();
  c.fillStyle = mix('#3b3550', '#1c1a28', dim); c.fillRect(0, 1050, W, H);
}

// ---------- the big dish on Earth (generic 70 m class antenna) ----------
export function dish(c, o = {}) {
  const { t = 0, aim = -.6 } = o;
  figure(c, o, () => {
    shadow(c, 0, 4, 240, .3);
    shape(c, [[-150, 0], [-70, -260], [70, -260], [150, 0]], '#cfd3d6', 9); // pedestal
    for (let k = 1; k < 4; k++) line(c, [[-150 + k * 20, -k * 65], [150 - k * 20, -k * 65]], 4, '#9aa0a6');
    oval(c, 0, -280, 40, 40, '#9aa0a6', 8);
    at(c, 0, -300, aim, 1, 1, () => {
      c.beginPath(); c.ellipse(0, -60, 300, 110, 0, 0, Math.PI); c.closePath(); ink(c, '#eef0f0', 10);
      c.beginPath(); c.ellipse(0, -60, 300, 40, 0, 0, TAU); ink(c, '#dfe3e4', 8);
      for (let k = -2; k <= 2; k++) curve(c, [k * 110, -60], [k * 120, -20], [k * 90, 30], 4, '#b8bec2');
      line(c, [[-180, -70], [0, -260]], 8); line(c, [[180, -70], [0, -260]], 8); line(c, [[0, -60], [0, -260]], 8);
      oval(c, 0, -270, 26, 26, '#9aa0a6', 7);
    });
  });
}
export function waves(c, x, y, t, a, o = {}) { // signal arcs travelling from (x,y) towards angle
  const { ang = -.75, n = 4, speed = .9, len = 900 } = o;
  if (a <= 0) return;
  for (let i = 0; i < n; i++) {
    const k = ((t * speed + i / n) % 1), d = 60 + k * len;
    c.beginPath(); c.arc(x, y, d, ang - .3, ang + .3);
    c.lineWidth = 26; c.strokeStyle = `rgba(52,18,47,${a * (1 - k)})`; c.stroke();
    c.lineWidth = 12; c.strokeStyle = `rgba(255,214,110,${a * (1 - k)})`; c.stroke();
  }
}

// ---------- props ----------
export function battery(c, x, y, s, level, o = {}) {
  const lv = clamp(level), col = lv < .2 ? '#e0574f' : lv < .5 ? GOLD : '#7fd08a';
  at(c, x, y, o.rot ?? 0, s, s, () => {
    box(c, -90, -46, 180, 92, 18, '#2c2338', 9);
    box(c, 92, -20, 20, 40, 6, '#2c2338', 7);
    if (lv > .01) box(c, -76, -32, 152 * lv, 64, 10, col, 0);
  });
}
export function odometer(c, x, y, s, value, o = {}) { // a rolling km counter; value in km, one decimal
  const { label = 'km' } = o;
  at(c, x, y, o.rot ?? 0, s, s, () => {
    box(c, -250, -80, 470, 160, 26, '#2c2338', 10);
    const v = Math.max(0, value), digits = 3; // whole kilometres
    c.save(); c.beginPath(); c.roundRect(-224, -58, 255, 116, 12); c.clip();
    for (let i = 0; i < digits; i++) {
      const place = 10 ** (digits - 1 - i), raw = v / place, d = Math.floor(raw) % 10, frac = place === 1 ? raw % 1 : clamp((raw % 1 - .9) * 10);
      const x0 = -224 + i * 85;
      c.fillStyle = i === digits - 1 ? '#f6e2b8' : CREAM; c.fillRect(x0 + 3, -58, 79, 116);
      for (const [dd, off] of [[d, -frac], [(d + 1) % 10, 1 - frac]]) { c.font = '86px Lilita'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = INK; c.fillText(String(dd), x0 + 42, 4 + off * 116); }
    }
    c.restore();
    text(c, label, 130, 6, 62, { fill: GOLD, lw: 10 });
  });
}
export function calendar(c, x, y, s, top, big, o = {}) {
  at(c, x, y, o.rot ?? 0, s, s, () => {
    box(c, -150, -150, 300, 300, 22, CREAM, 10);
    c.save(); c.beginPath(); c.roundRect(-150, -150, 300, 84, [22, 22, 0, 0]); c.fillStyle = '#e0574f'; c.fill(); c.restore();
    line(c, [[-150, -66], [150, -66]], 8);
    for (const rx of [-80, 80]) { box(c, rx - 10, -176, 20, 50, 8, '#8f8a86', 6); }
    text(c, top, 0, -106, 46, { fill: CREAM, lw: 8 });
    text(c, big, 0, 40, o.bigSize ?? 110, { fill: INK, lw: 0 });
  });
}
export function sign(c, x, y, s, lines, o = {}) { // a wooden signpost; text lines on the board
  at(c, x, y, o.rot ?? 0, s, s, () => {
    shadow(c, 0, 4, 80, .25);
    box(c, -16, -330, 32, 330, 8, '#8a5a3c', 8);
    const w = o.w ?? 520, h = 70 * lines.length + 40;
    box(c, -w / 2, -330 - h, w, h, 16, '#c98d5a', 10);
    line(c, [[-w / 2 + 20, -330 - h + 20], [w / 2 - 20, -330 - h + 20]], 4, '#a8703f');
    lines.forEach((s2, i) => text(c, s2, 0, -330 - h + 55 + i * 70, 56, { fill: CREAM, lw: 10 }));
  });
}
export function card(c, x, y, s, lines, o = {}) { // a generic social post card (no real brand)
  const { w = 820, rot = 0, k = 1 } = o, h = 150 + lines.length * 78;
  if (k <= 0) return;
  at(c, x, y, rot, s * k, s * k, () => {
    box(c, -w / 2, -h / 2, w, h, 30, '#fdfaf2', 10);
    oval(c, -w / 2 + 70, -h / 2 + 70, 38, 38, '#9fb3c8', 6);
    box(c, -w / 2 + 128, -h / 2 + 46, 220, 22, 11, '#c9ccd4', 0); box(c, -w / 2 + 128, -h / 2 + 80, 150, 16, 8, '#dde0e6', 0);
    lines.forEach((s2, i) => { c.font = '58px Lilita'; c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillStyle = INK; c.fillText(s2, -w / 2 + 50, -h / 2 + 160 + i * 78); });
  });
}
export function laptop(c, x, y, s = 1, t = 0) {
  at(c, x, y, 0, s, s, () => {
    shape(c, [[-150, 0], [150, 0], [130, -20], [-130, -20]], '#b8bcc4', 7);
    shape(c, [[-120, -20], [120, -20], [110, -200], [-110, -200]], '#5a5e6e', 8);
    for (let i = 0; i < 4; i++) box(c, -90, -175 + i * 34, 60 + 110 * hash(i + Math.floor(t * 3)), 14, 7, '#9fd0ff', 0);
  });
}
export function flagline(c, x, y, s, k, label) { // a finish ribbon on two posts
  at(c, x, y, 0, s, s, () => {
    for (const px of [-160, 160]) { line(c, [[px, 0], [px, -260]], 16); line(c, [[px, 0], [px, -260]], 7, CREAM); }
    if (k < 1) { const sag = 30; curve(c, [-160, -200], [0, -200 + sag], [160, -200], 20); curve(c, [-160, -200], [0, -200 + sag], [160, -200], 10, '#e0574f'); }
    else { curve(c, [-160, -200], [-120, -120], [-130, -60], 18); curve(c, [-160, -200], [-120, -120], [-130, -60], 9, '#e0574f'); curve(c, [160, -200], [120, -120], [130, -60], 18); curve(c, [160, -200], [120, -120], [130, -60], 9, '#e0574f'); }
    if (label) text(c, label, 0, -300, 54, { fill: GOLD, lw: 10 });
  });
}
