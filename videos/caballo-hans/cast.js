// "El caballo Hans": cast and props. Same house style as videos 1-7: thick ink outlines, warm flat colours, cartoon faces.
// Hans, the owner, Pfungst, the experts and the audience are generic cartoon figures in period clothes, not likenesses.
// Every function is a pure function of its arguments (and t). No Math.random, no state between frames.
import { W, H, CX, TAU, INK, at, blob, clamp, ell, hash, ink, lerp, shadow, spline, text } from '/src/stage/engine.js';

export const CREAM = '#fff5db', GOLD = '#ffc65e', RED = '#e0574f', GREEN = '#6cc46a', SKIN = '#f1c09a';
const COAT = '#c98a4f', COAT2 = '#a86d3a', MANE = '#5a3524', MUZZLE = '#e6b98a', HOOF = '#4a3030';

// ---------- tiny drawing helpers (same vocabulary as videos 3-7) ----------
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

// ---------- the tap clock: everything about tapping is a pure function of t ----------
// Taps start at t0, one every `period` seconds, and stop after n. Returns the count so far and the hoof lift (0 down .. 1 up).
export function taps(t, t0, period, n) {
  if (t < t0) return { count: 0, lift: 0, done: false };
  const u = (t - t0) / period, i = Math.floor(u);
  if (i >= n) return { count: n, lift: 0, done: true };
  const p = u - i; // within a tap: lift up, then strike down at p = 1
  return { count: i, lift: Math.sin(Math.min(1, p / .85) * Math.PI) ** .8, done: false, p };
}
export const tapTimes = (t0, period, n) => Array.from({ length: n }, (_, i) => t0 + (i + .85) * period);
// count after the strike, which lands at (i + .85) * period
export const struck = (t, t0, period, n) => t < t0 ? 0 : Math.min(n, Math.floor((t - t0) / period + .15));

// ---------- backgrounds ----------
export function backdrop(c, top, bottom) {
  const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, top); g.addColorStop(1, bottom); c.fillStyle = g; c.fillRect(0, 0, W, H);
}
export function rays(c, x, y, t, col = 'rgba(255,240,200,.16)', n = 14) {
  c.save(); c.fillStyle = col;
  for (let i = 0; i < n; i++) { const a = i / n * TAU + t * .08; c.beginPath(); c.moveTo(x, y); c.arc(x, y, 1800, a, a + TAU / n / 2); c.closePath(); c.fill(); }
  c.restore();
}
// A paved Berlin courtyard surrounded by tall apartment houses (generic). ground: y of the pavement line.
export function courtyard(c, t = 0, o = {}) {
  const { ground = 1150 } = o;
  backdrop(c, '#a8d8ea', '#e8f2ec');
  const walls = [[-40, 120, 330, '#e8c99a'], [300, 260, 470, '#d9a77c'], [780, 90, 340, '#e3b98c']];
  for (const [x, y, w, col] of walls) {
    box(c, x, y, w, ground - y + 20, 0, col, 9);
    shape(c, [[x - 20, y], [x + w + 20, y], [x + w, y - 40], [x, y - 40]], '#9a5a44', 8); // roof edge
    for (let r = 0; y + 70 + r * 170 < ground - 140; r++) for (let k = 0; x + 40 + k * 110 < x + w - 60; k++) {
      const wx = x + 40 + k * 110, wy = y + 70 + r * 170;
      box(c, wx, wy, 64, 100, 8, hash(r * 7 + k + x) > .7 ? '#ffe9a8' : '#5d7d96', 6);
      line(c, [[wx + 32, wy], [wx + 32, wy + 100]], 4); box(c, wx - 8, wy + 100, 80, 12, 4, '#f4ead6', 5);
    }
  }
  // a big arched gate in the middle wall
  c.beginPath(); c.moveTo(450, ground); c.lineTo(450, ground - 190); c.arc(535, ground - 190, 85, Math.PI, 0); c.lineTo(620, ground); c.closePath(); ink(c, '#6a4a3a', 8);
  // paving
  c.fillStyle = '#b9aa98'; c.fillRect(0, ground, W, H - ground);
  line(c, [[0, ground], [W, ground]], 9);
  for (let r = 0; r < 12; r++) { const y = ground + 30 + r * r * 9 + r * 30; if (y > H) break; for (let k = -1; k < 14; k++) { const x = k * 100 + (r % 2) * 50; box(c, x + 4, y, 92, 22 + r * 4, 10, '#a8988a', 0); } }
}
// A plain laboratory room for the tests
export function lab(c, t = 0, o = {}) {
  const { ground = 1150 } = o;
  backdrop(c, '#cfe6d6', '#b4d4c0');
  c.fillStyle = 'rgba(255,255,255,.18)'; for (let x = 0; x < W; x += 160) c.fillRect(x, 0, 80, ground);
  c.fillStyle = '#9c7a5c'; c.fillRect(0, ground, W, H - ground); line(c, [[0, ground], [W, ground]], 9);
  c.strokeStyle = 'rgba(52,18,47,.25)'; c.lineWidth = 4; for (let y = ground + 70; y < H; y += 90) { c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); }
}
// A modern desk for the 2019 payoff
export function office(c, t = 0) {
  backdrop(c, '#2b2f5a', '#4a3f7a');
  rays(c, CX, 600, t, 'rgba(160,200,255,.06)');
  c.fillStyle = '#7a5a8a'; c.fillRect(0, 1240, W, H - 1240); line(c, [[0, 1240], [W, 1240]], 9);
}

// ---------- Hans (side view, facing right) ----------
// lift: 0..1 the right forefoot raised (tapping). headUp: -1..1 head raised. stretch: 0..1 neck strains forward (peeking).
// blinkers: 0..1 big square blinkers. look: [-1..1, -1..1] pupil. mood: 'happy' | 'wow' | 'puzzled' | 'proud'. chew: carrot in mouth.
export function hans(c, o = {}) {
  const { t = 0, lift = 0, headUp = 0, stretch = 0, blinkers = 0, look = [.4, 0], mood = 'happy', blink = 0, tail = 1, hat = false, carrot = false } = o;
  figure(c, o, () => {
    shadow(c, 0, 4, 260, .24);
    const br = 3 * Math.sin(t * 2.2); // breathing
    // tail
    const sw = .25 * Math.sin(t * 2.6) * tail;
    at(c, -175, -290 + br, sw, 1, 1, () => { round(c, [[0, -10], [-40, 20], [-70, 110], [-60, 190], [-30, 150], [-10, 60], [14, 10]], MANE, 8); });
    // far legs (darker)
    const leg = (x, top, knee, hoof, col) => { limb(c, [[x, top], knee, hoof], 36, col); box(c, hoof[0] - 26, hoof[1] - 8, 52, 30, 8, HOOF, 6); };
    leg(-120, -230, [-128, -120], [-122, -22], COAT2);
    leg(100, -230, [104, -120], [100, -22], COAT2);
    // body
    round(c, [[-190, -260 + br], [-170, -330 + br], [-60, -360 + br], [90, -360 + br], [190, -320 + br], [210, -250 + br], [150, -190 + br], [0, -180 + br], [-150, -195 + br]], COAT, 10);
    round(c, [[-120, -215 + br], [0, -200 + br], [120, -212 + br], [60, -190 + br], [-60, -190 + br]], MUZZLE, 0); // belly
    // near legs; the right forefoot taps
    leg(-160, -240, [-150, -120], [-158, -22], COAT);
    const l = clamp(lift);
    leg(160, -235, [172 + 34 * l, -118 - 46 * l], [168 + 70 * l, -22 - 80 * l], COAT);
    // neck and head
    const hx = 250 + 70 * stretch, hy = -500 - 50 * headUp + 40 * stretch + br, ha = -.15 * headUp + .25 * stretch;
    shape(c, [[110, -330 + br], [195, -300 + br], [hx + 30, hy + 50], [hx - 40, hy - 40]], COAT, 10);
    for (let i = 0; i < 6; i++) { const k = i / 5, mx = lerp(115, hx - 40, k), my = lerp(-345 + br, hy - 45, k); oval(c, mx - 14, my + 4, 30, 26, MANE, 6, -.6); }
    at(c, hx, hy, ha, 1, 1, () => {
      shape(c, [[-30, -70], [-6, -128], [14, -64]], COAT, 8); // ear
      shape(c, [[-12, -82], [-2, -112], [6, -76]], '#e89a8a', 0);
      round(c, [[-60, -20], [-40, -70], [20, -78], [90, -40], [150, 0], [160, 40], [130, 70], [40, 60], [-40, 40]], COAT, 10);
      round(c, [[80, -10], [150, 4], [162, 40], [130, 68], [70, 58]], MUZZLE, 7);
      oval(c, 132, 20, 8, 11, INK, 0, .3); // nostril
      if (mood === 'wow') oval(c, 130, 56, 14, 10, '#8c2b4a', 5);
      else if (mood === 'puzzled') curve(c, [100, 56], [118, 48], [140, 56], 6);
      else curve(c, [96, 50], [120, 64], [146, 50], 6);
      if (carrot) at(c, 150, 56, .4, 1, 1, () => { shape(c, [[0, -10], [70, -2], [0, 10]], '#f0883a', 5); line(c, [[0, 0], [-20, -16]], 6, '#4aa04a'); line(c, [[0, 0], [-22, 10]], 6, '#4aa04a'); });
      oval(c, -50, 6, 22, 30, MANE, 6, .3); // forelock tuft
      // eye
      const ey = -24, wide = mood === 'wow' ? 1.2 : 1;
      oval(c, 24, ey, 24 * wide, 28 * wide, CREAM, 6);
      oval(c, 28 + look[0] * 8, ey + 2 + look[1] * 8, 11, 14, INK);
      oval(c, 24 + look[0] * 8, ey - 4 + look[1] * 8, 4, 5, '#fff');
      if (blink > 0) { c.save(); ell(c, 24, ey, 26 * wide, 30 * wide); c.clip(); c.fillStyle = COAT; c.fillRect(-10, ey - 40, 70, 70 * clamp(blink)); c.restore(); oval(c, 24, ey, 24 * wide, 28 * wide, 'rgba(0,0,0,0)', 6); }
      const bra = mood === 'puzzled' ? .35 : mood === 'wow' ? -.2 : 0;
      at(c, 24, ey - 40, bra, 1, 1, () => line(c, [[-22, 0], [22, -4]], 7));
      if (blinkers > 0) { // a big square leather blinker beside the eye, on a strap
        c.save(); c.globalAlpha = clamp(blinkers * 1.5);
        line(c, [[-40, -40], [60, -70]], 10, '#3a2a2a');
        at(c, 30, -16, .05, 1, 1, () => { box(c, -62, -62, 120, 110, 16, '#3a2a2e', 8); box(c, -48, -48, 92, 82, 10, '#54393c', 0); oval(c, -40, -40, 6, 6, GOLD, 3); oval(c, 36, -40, 6, 6, GOLD, 3); });
        c.restore();
      }
      if (hat) { box(c, -40, -150, 80, 70, 8, '#2a2a3a', 7); oval(c, 0, -80, 64, 14, '#2a2a3a', 7); }
    });
    return [hx, hy];
  });
}
export const hansHead = (o = {}) => { // where Hans's eye is, in the caller's frame (for arrows and bubbles)
  const { x = 0, y = 0, s = 1, flip = false, headUp = 0, stretch = 0 } = o, hx = 250 + 70 * stretch, hy = -500 - 50 * headUp + 40 * stretch;
  return [x + (flip ? -1 : 1) * s * (hx + 24), y + s * (hy - 24)];
};

// ---------- people (front view, generic early-1900s figures) ----------
const LOOK = {
  osten: { coat: '#2e2a3a', coat2: '#1e1a28', trousers: '#4a4458', hat: 'slouch', hatCol: '#1e1a24', hair: '#f4f1ea', beard: 1, skin: '#f3cba6' },
  pfungst: { coat: '#6a7a5a', coat2: '#4f5c42', trousers: '#5a5a66', hat: 'none', hatCol: '', hair: '#6a4a2a', beard: 0, skin: '#f1c09a', glasses: 1 },
  circus: { coat: '#b0383a', coat2: '#7e2628', trousers: '#2a2a36', hat: 'top', hatCol: '#1e1e28', hair: '#3a2620', beard: 2, skin: '#e8b48c' },
  zoo: { coat: '#5a7a4a', coat2: '#3f5a34', trousers: '#6a5a46', hat: 'cap', hatCol: '#4a5a3a', hair: '#8a6a4a', beard: 3, skin: '#f3cba6' },
  prof: { coat: '#4a4a6a', coat2: '#34344e', trousers: '#3a3a4a', hat: 'bowler', hatCol: '#2a2228', hair: '#b8b0a4', beard: 2, skin: '#f1c09a', glasses: 1 },
  lady: { coat: '#8a5a8a', coat2: '#6a4068', trousers: '#8a5a8a', hat: 'flower', hatCol: '#e8c27a', hair: '#7a4a2a', beard: 0, skin: '#f3cba6', dress: 1 },
  boy: { coat: '#4a7aa8', coat2: '#36597c', trousers: '#5a4a3a', hat: 'flat', hatCol: '#6a5a4a', hair: '#a8682a', beard: 0, skin: '#f1c09a' },
};
// lean: 0..1 upper body tilts toward +x (the horse). headUp: 0..1 the tiny head lift, drawn exaggerated. nod: chatter.
export function person(c, o = {}) {
  const { t = 0, kind = 'osten', mood = 'happy', look = 0, lean = 0, headUp = 0, point = 0, cheer = 0, hold = 0, think = 0, card = null, magnifier = 0, notebook = 0, carrot = 0 } = o;
  const L = LOOK[kind];
  figure(c, o, () => {
    shadow(c, 0, 4, 120, .24);
    for (const side of [-1, 1]) { // legs, boots
      if (L.dress) { box(c, side * 36 - 30, -36, 64, 36, 14, '#2a1a16', 6); continue; }
      limb(c, [[side * 30, -190], [side * 30, -100], [side * 32, -24]], 34, L.trousers);
      box(c, side * 32 - 32, -34, 74, 34, 14, '#2a1a16', 6);
    }
    at(c, 0, -190, lean * .16, 1, 1, () => at(c, 0, 190, 0, 1, 1, () => {
      const pose = side => {
        let e = [side * 96, -300], h = [side * 104, -215];
        const aim = (te, th, w) => { if (w > 0) { e = between(e, te, w); h = between(h, th, w); } };
        if (side === 1) { aim([160, -420], [260, -500], point); aim([150, -470], [170, -600], cheer); aim([110, -340], [80, -340], hold); aim([150, -360], [190, -420], magnifier); aim([120, -330], [60, -320], notebook); aim([150, -330], [210, -330], carrot); }
        else { aim([-150, -470], [-170, -600], cheer); aim([-110, -340], [-40, -340], hold); aim([-90, -380], [-40, -470], think); aim([-110, -330], [-40, -300], notebook); }
        return [e, h];
      };
      const back = pose(-1), front = pose(1);
      const arm = (side, [e, h]) => { limb(c, [[side * 72, -410], e, h], 38, L.coat); oval(c, h[0], h[1], 22, 22, L.skin, 6); };
      arm(-1, back);
      if (L.dress) round(c, [[-80, -440], [-30, -462], [30, -462], [80, -440], [100, -280], [150, -30], [0, -20], [-150, -30], [-100, -280]], L.coat, 10);
      else {
        round(c, [[-86, -440], [-30, -462], [30, -462], [86, -440], [100, -300], [116, -170], [0, -160], [-116, -170], [-100, -300]], L.coat, 10);
        line(c, [[0, -455], [0, -170]], 5, L.coat2);
        for (let i = 0; i < 4; i++) oval(c, 18, -420 + i * 46, 7, 7, L.coat2, 3);
      }
      shape(c, [[-30, -462], [30, -462], [16, -432], [-16, -432]], '#fffaf0', 6); // collar
      if (!L.dress) shape(c, [[-12, -452], [12, -452], [8, -420], [0, -410], [-8, -420]], kind === 'circus' ? GOLD : '#7a2a3a', 4); // tie
      // head: the lift is drawn exaggerated (labelled on screen)
      at(c, 0, -540 - 26 * headUp, .04 * Math.sin(t * 1.6) - .16 * headUp, 1, 1, () => {
        if (L.hat !== 'top' && L.hat !== 'slouch') round(c, [[-80, -10], [-76, -60], [-40, -88], [40, -88], [76, -60], [80, -10], [70, 40], [-70, 40]], L.hair, 8);
        else { oval(c, -70, 0, 18, 34, L.hair, 6); oval(c, 70, 0, 18, 34, L.hair, 6); }
        oval(c, 0, 0, 72, 80, L.skin, 9);
        if (L.beard === 1) round(c, [[-66, 0], [-62, 70], [-30, 130], [0, 150], [30, 130], [62, 70], [66, 0], [30, 44], [-30, 44]], L.hair, 7);
        if (L.beard === 2) { curve(c, [-36, 36], [-18, 26], [0, 34], 10, L.hair); curve(c, [0, 34], [18, 26], [36, 36], 10, L.hair); }
        if (L.beard === 3) round(c, [[-60, 30], [-40, 80], [0, 92], [40, 80], [60, 30], [0, 54]], L.hair, 7);
        const fx = look * 12;
        for (const ex of [-26, 26]) { oval(c, fx + ex, -6, 12, mood === 'wow' ? 17 : 15, CREAM, 4); oval(c, fx + ex + look * 3, -4, 6, 9, INK); }
        if (L.glasses) for (const ex of [-26, 26]) { ell(c, fx + ex, -6, 22, 20); stroke(c, INK, 5); }
        const brow = mood === 'grumpy' ? 8 : mood === 'wow' ? -10 : mood === 'puzzled' ? -6 : 0;
        line(c, [[fx - 42, -36 + brow * .2], [fx - 14, -38 + brow]], 6); line(c, [[fx + 14, -38 + (mood === 'puzzled' ? 6 : brow)], [fx + 42, -36]], 6);
        curve(c, [fx - 2, 2], [fx + 10, 22], [fx - 8, 26], 5);
        const my = L.beard === 1 ? 48 : 46;
        if (mood === 'happy') { c.beginPath(); c.moveTo(fx - 22, my); c.quadraticCurveTo(fx, my + 20, fx + 22, my); c.closePath(); ink(c, '#a84a5a', 5); }
        else if (mood === 'wow') oval(c, fx, my + 8, 11, 15, '#8c2b4a', 5);
        else if (mood === 'grumpy' || mood === 'sad') curve(c, [fx - 18, my + 10], [fx, my], [fx + 18, my + 10], 6);
        else if (mood === 'puzzled') curve(c, [fx - 16, my + 6], [fx + 4, my], [fx + 20, my + 8], 6);
        else line(c, [[fx - 14, my + 4], [fx + 14, my + 4]], 5);
        if (L.beard !== 1) { oval(c, fx - 48, 24, 12, 7, 'rgba(240,110,110,.45)'); oval(c, fx + 48, 24, 12, 7, 'rgba(240,110,110,.45)'); }
        // hats
        if (L.hat === 'slouch') { oval(c, 0, -66, 132, 30, L.hatCol, 8); round(c, [[-70, -66], [-62, -130], [-10, -150], [50, -140], [70, -66]], L.hatCol, 8); curve(c, [-40, -132], [0, -118], [40, -132], 5, '#3a3442'); }
        if (L.hat === 'top') { box(c, -56, -210, 112, 140, 10, L.hatCol, 8); oval(c, 0, -70, 100, 20, L.hatCol, 8); box(c, -56, -100, 112, 18, 0, RED, 0); }
        if (L.hat === 'bowler') { oval(c, 0, -66, 100, 22, L.hatCol, 8); c.beginPath(); c.arc(0, -70, 64, Math.PI, 0); c.closePath(); ink(c, L.hatCol, 8); }
        if (L.hat === 'cap') { round(c, [[-74, -50], [-60, -110], [40, -116], [76, -60]], L.hatCol, 8); box(c, 20, -64, 110, 22, 10, L.hatCol, 7); }
        if (L.hat === 'flat') { round(c, [[-80, -50], [-50, -110], [60, -104], [90, -56]], L.hatCol, 8); }
        if (L.hat === 'flower') { oval(c, 0, -70, 130, 28, L.hatCol, 8); round(c, [[-60, -70], [-50, -130], [50, -130], [60, -70]], L.hatCol, 8); oval(c, 50, -100, 20, 20, RED, 5); oval(c, 24, -112, 14, 14, '#ff9ab0', 4); }
      });
      arm(1, front);
      const hf = front[1];
      if (card !== null) at(c, hf[0] + 40, hf[1] - 70, -.08, 1, 1, () => { box(c, -60, -80, 120, 150, 12, '#fffaf0', 7); if (card) text(c, card, 0, 0, 90, { fill: INK, lw: 0 }); });
      if (magnifier > 0) at(c, hf[0] + 20, hf[1] - 30, -.5, 1, 1, () => { box(c, -10, 0, 20, 90, 8, '#8a5a3a', 6); ell(c, 0, -46, 50); ink(c, 'rgba(200,235,255,.6)', 9); });
      if (notebook > 0) at(c, 10, -320, 0, 1, 1, () => { box(c, -70, -50, 140, 100, 8, '#fffaf0', 7); for (let i = 0; i < 3; i++) line(c, [[-50, -20 + i * 24], [40, -20 + i * 24]], 4, '#9aa0c0'); });
      if (carrot > 0) at(c, hf[0] + 20, hf[1], -.3, 1, 1, () => { shape(c, [[0, -14], [90, 0], [0, 14]], '#f0883a', 6); line(c, [[0, 0], [-26, -20]], 7, '#4aa04a'); line(c, [[0, 0], [-28, 14]], 7, '#4aa04a'); });
    }));
  });
}

// ---------- props ----------
// A blackboard on an easel
export function blackboard(c, x, y, s, lines = [], o = {}) {
  const { k = 1 } = o;
  at(c, x, y, 0, s, s, () => {
    line(c, [[-150, 80], [-190, 330]], 14, '#8a5a3a'); line(c, [[150, 80], [190, 330]], 14, '#8a5a3a'); line(c, [[0, 80], [0, 330]], 12, '#6a4a2a');
    box(c, -220, -160, 440, 280, 14, '#8a5a3a', 8); box(c, -196, -138, 392, 236, 8, '#2f4a3e', 6);
    lines.forEach((s2, i) => text(c, s2, 0, -60 + i * 100 + (lines.length === 1 ? 40 : 0), 92, { fill: '#f4f1e6', lw: 0, s: k }));
  });
}
// The tap counter: a round badge with the number so far
export function counter(c, x, y, n, o = {}) {
  const { r = 92, col = CREAM, bump = 0, label = '' } = o;
  at(c, x, y, 0, 1 + .18 * bump, 1 + .18 * bump, () => {
    ell(c, 0, 0, r); ink(c, col, 10);
    text(c, String(n), 0, 4, r * 1.15, { fill: INK, lw: 0 });
    if (label) text(c, label, 0, r + 40, 36, { fill: CREAM, lw: 8 });
  });
}
// A small hoof print badge used as a tap tick
export function hoofMark(c, x, y, r, col = INK) { c.beginPath(); c.arc(x, y, r, Math.PI * .15, Math.PI * .85, true); c.lineWidth = r * .45; c.strokeStyle = col; c.lineCap = 'round'; c.stroke(); }
// A cartoon photo of a horse (for the 2019 program), with an optional little grey tag in the corner
export function horsePhoto(c, x, y, w, h, o = {}) {
  const { tag = 0, t = 0, rot = 0, variant = 0, glow = 0 } = o;
  at(c, x, y, rot, 1, 1, () => {
    box(c, -w / 2 - 12, -h / 2 - 12, w + 24, h + 24, 10, '#fffaf0', 7);
    c.save(); c.beginPath(); c.rect(-w / 2, -h / 2, w, h); c.clip();
    backdrop2(c, -w / 2, -h / 2, w, h, ['#a8d8ea', '#bfe3a8', '#f0d9a0'][variant % 3]);
    c.fillStyle = '#8fc46a'; c.fillRect(-w / 2, h * .15, w, h);
    hans(c, { x: -w * .08, y: h * .42, s: h / 760, t, mood: 'happy', look: [.3, 0], flip: variant % 2 === 1 });
    c.restore();
    if (tag > 0) photoTag(c, w / 2 - 50, h / 2 - 26, tag, glow);
    c.beginPath(); c.rect(-w / 2, -h / 2, w, h); stroke(c, INK, 6);
  });
}
function backdrop2(c, x, y, w, h, col) { c.fillStyle = col; c.fillRect(x, y, w, h); }
export function photoTag(c, x, y, k, glow = 0) {
  if (k <= 0) return;
  at(c, x, y, 0, k, k, () => {
    if (glow > 0) { ell(c, 0, 0, 62 + 6 * glow, 40 + 6 * glow); c.lineWidth = 10; c.strokeStyle = `rgba(255,216,74,${clamp(glow)})`; c.stroke(); }
    box(c, -44, -18, 88, 36, 6, '#d8d8de', 5);
    line(c, [[-30, -4], [24, -4]], 4, '#7a7a88'); line(c, [[-30, 6], [10, 6]], 4, '#7a7a88');
  });
}
// A generic red sports car (no logo), facing right
export function car(c, x, y, s, o = {}) {
  const { t = 0 } = o;
  at(c, x, y, 0, s, s, () => {
    shadow(c, 0, 0, 260, .25);
    round(c, [[-250, -40], [-240, -110], [-120, -130], [-40, -200], [90, -200], [170, -130], [260, -110], [270, -40], [200, -20], [-200, -20]], '#e0473f', 10);
    shape(c, [[-20, -186], [80, -186], [140, -132], [-60, -132]], '#bfe3f5', 7);
    line(c, [[30, -186], [36, -132]], 7);
    box(c, 220, -104, 40, 20, 6, '#ffe27a', 5); box(c, -250, -100, 26, 18, 5, '#ffb0a0', 5);
    for (const wx of [-150, 160]) { oval(c, wx, -30, 56, 56, '#2a2430', 9); oval(c, wx, -30, 26, 26, '#c8c8d0', 6); }
  });
}
// A laptop seen from the front; draw(cx, cy, w, h) paints the screen
export function laptop(c, x, y, s, draw) {
  at(c, x, y, 0, s, s, () => {
    box(c, -330, -440, 660, 440, 26, '#3d3f58', 10);
    c.save(); c.beginPath(); c.rect(-300, -410, 600, 380); c.clip(); c.fillStyle = '#eef3f7'; c.fillRect(-300, -410, 600, 380); draw(0, -220, 600, 380); c.restore();
    shape(c, [[-380, 0], [380, 0], [420, 50], [-420, 50]], '#8a8ca8', 9);
    box(c, -60, 10, 120, 22, 8, '#6a6c88', 4);
  });
}
// The program's answer label
export function verdict(c, x, y, s, label, col, k = 1) {
  if (k <= 0) return;
  c.font = `64px Lilita`; const w = c.measureText(label).width + 80;
  at(c, x, y, -.03, k * s, k * s, () => { box(c, -w / 2, -48, w, 96, 48, col, 9); text(c, label, 0, 3, 64, { fill: INK, lw: 0 }); });
}
// Big zoomed head in profile for the cue diagram (facing right). up: 0..1 the head lift (exaggerated).
export function headProfile(c, x, y, s, up = 0, o = {}) {
  const { kind = 'osten', lean = 0, flip = false } = o, L = LOOK[kind];
  at(c, x, y, (lean * .12 - up * .14) * (flip ? -1 : 1), flip ? -s : s, s, () => {
    at(c, 0, -up * 40, 0, 1, 1, () => {
      box(c, -60, 60, 110, 160, 30, L.skin, 9); // neck
      round(c, [[-120, -40], [-90, -130], [0, -160], [100, -120], [130, -40], [150, 10], [130, 30], [130, 70], [100, 110], [20, 130], [-80, 110], [-130, 40]], L.skin, 10);
      round(c, [[-30, 40], [40, 80], [120, 70], [110, 130], [40, 200], [-40, 170], [-70, 90]], L.hair, 8); // beard
      round(c, [[118, -50], [168, 0], [126, 12]], L.skin, 8); oval(c, 60, -30, 14, 18, CREAM, 5); oval(c, 66, -28, 7, 10, INK);
      line(c, [[36, -62], [86, -58]], 7);
      oval(c, -60, -10, 22, 32, L.skin, 7); // ear
      oval(c, 0, -110, 170, 34, L.hatCol, 9, -.06);
      round(c, [[-90, -110], [-80, -200], [-10, -226], [70, -210], [90, -110]], L.hatCol, 9);
    });
  });
}
