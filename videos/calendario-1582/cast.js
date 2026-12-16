// "Calendario 1582": cast and props. Same house style as the other videos (thick ink outlines, warm flat colours,
// cartoon faces). The characters are calendars: a tear-off wall pad with a face. Saint Teresa is never shown: no figure,
// no face, no body, no relics. The convent is a generic stone wall with an arched window and a small belfry (not the real
// building). The bull and the royal law are our own parchments with our own lettering and a plain wax seal: no papal or
// royal arms, no copy of any printed original. The sun with a face is our own drawing. Every function is a pure function
// of its arguments (and t): no Math.random, no state between frames.
import { W, H, CX, TAU, INK, at, blob, clamp, ell, hash, ink, lerp, spline, text } from '/src/stage/engine.js';

export const CREAM = '#fff5db', GOLD = '#ffc65e', RED = '#d8434f', PAPER = '#fbf7ee', PARCH = '#f2e2bc', BROWN = '#7a4a2a', GREEN = '#3fa86a';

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
function limb(c, pts, w, color) { path(c, spline(pts, 5)); stroke(c, INK, w + 12); stroke(c, color, w); }
const rgb = s => [1, 3, 5].map(i => parseInt(s.slice(i, i + 2), 16));
export function mix(a, b, k) { const A = rgb(a), B = rgb(b); return '#' + A.map((v, i) => Math.round(lerp(v, B[i], clamp(k))).toString(16).padStart(2, '0')).join(''); }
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
export function rays(c, x, y, t, col = 'rgba(255,240,200,.14)', n = 14) {
  c.save(); c.fillStyle = col;
  for (let i = 0; i < n; i++) { const a = i / n * TAU + t * .08; c.beginPath(); c.moveTo(x, y); c.arc(x, y, 1800, a, a + TAU / n / 2); c.closePath(); c.fill(); }
  c.restore();
}

// ---------- a cartoon face (eyes, brows, mouth). mood: happy | sad | wow | calm | proud | sheepish | tired | laugh ----------
export function face(c, fx, fy, mood, t, sc = 1) {
  at(c, fx, fy, 0, sc, sc, () => {
    const shut = mood === 'laugh' || mood === 'proud' || mood === 'calm', blink = Math.sin(t * 1.3) > .985;
    for (const ex of [-30, 30]) {
      if (shut) curve(c, [ex - 13, mood === 'calm' ? -10 : -6], [ex, mood === 'calm' ? -2 : -20], [ex + 13, mood === 'calm' ? -10 : -6], 6);
      else if (blink) line(c, [[ex - 11, -6], [ex + 11, -6]], 6);
      else {
        oval(c, ex, -8, 13, mood === 'wow' ? 19 : 16, '#fffdf6', 4); oval(c, ex + 2, -5, 6, 9, INK); oval(c, ex + 5, -10, 2.5, 2.5, '#fff');
        if (mood === 'tired') { c.save(); ell(c, ex, -8, 15, 18); c.clip(); c.fillStyle = '#d8c8a8'; c.fillRect(ex - 16, -28, 32, 16); c.restore(); line(c, [[ex - 14, -12], [ex + 14, -12]], 5); }
      }
    }
    const br = { sad: [8, -6], wow: [-10, -10], sheepish: [6, -4], proud: [-4, -4] }[mood] || [0, 0];
    if (mood === 'sad' || mood === 'calm') { line(c, [[-44, -40], [-18, -34]], 6); line(c, [[18, -34], [44, -40]], 6); }
    else { line(c, [[-44, -36 + br[0] * .2], [-18, -38 + br[1]]], 6); line(c, [[18, -38 + br[1]], [44, -36 + br[0] * .2]], 6); }
    oval(c, -52, 16, 11, 7, 'rgba(240,100,100,.3)'); oval(c, 52, 16, 11, 7, 'rgba(240,100,100,.3)');
    if (mood === 'wow') oval(c, 0, 26, 11, 15, '#8c2b4a', 5);
    else if (mood === 'sad' || mood === 'tired') curve(c, [-16, 32], [0, 20], [16, 32], 6);
    else if (mood === 'calm') curve(c, [-14, 26], [0, 30], [14, 26], 6);
    else if (mood === 'sheepish') { curve(c, [-18, 24], [0, 32], [18, 22], 6); oval(c, 56, -30, 7, 11, '#7ac8f0', 3); }
    else { c.beginPath(); c.moveTo(-20, 16); c.quadraticCurveTo(0, mood === 'laugh' || mood === 'proud' ? 46 : 36, 20, 16); c.closePath(); ink(c, '#a84a5a', 5); }
  });
}

// ---------- the star: a tear-off wall calendar with a face ----------
// Centre at (x, y); about 420 × 600 px at s = 1 (header -300..-170, page -170..300). o.day / o.wd: the top page.
// o.under: {day, wd} the page below, shown while o.flip (0..1) lifts the top page over the rings.
// o.old: 0..1 yellows the paper. o.arms: none | down | up | shrug | point. o.legs: 0..1 little legs, o.run: running phase.
export function calPad(c, x, y, s, t, o = {}) {
  const { day = '4', wd = 'JUEVES', month = 'OCTUBRE', year = '1582', mood = 'happy', flip = 0, under = null, old = 0, arms = 'none', legs = 0, run = 0, rot = 0, head = RED, dayCol = INK, faceOn = true } = o;
  const paper = mix(PAPER, '#e8d3a2', old);
  at(c, x, y, rot, s, s, () => {
    // legs
    if (legs > 0) for (const sd of [-1, 1]) {
      const ph = run ? Math.sin(run + (sd > 0 ? 0 : Math.PI)) : 0;
      limb(c, [[sd * 80, 290], [sd * 80 + ph * 40, 350 * legs], [sd * 86 + ph * 60, 400 * legs]], 16, BROWN);
      oval(c, sd * 96 + ph * 60, 404 * legs, 34, 16, INK);
    }
    // arms
    const A = {
      down: sd => [[sd * 205, 40], [sd * 250, 120], [sd * 250, 200]],
      up: sd => [[sd * 205, 0], [sd * 270, -90], [sd * 280, -190 - 12 * Math.sin(t * 8 + sd)]],
      shrug: sd => [[sd * 205, 40], [sd * 290, 20], [sd * 300, -60]],
      point: sd => sd > 0 ? [[205, 30], [300, -10], [380, -40]] : [[-205, 40], [-250, 120], [-250, 200]],
    }[arms];
    if (A) for (const sd of [-1, 1]) { const p = A(sd); limb(c, p, 16, BROWN); oval(c, p[2][0], p[2][1], 22, 22, CREAM, 6); }
    // back board and the page stack edge
    box(c, -214, -300, 428, 610, 26, mix('#c8b8a0', '#a89070', old), 10);
    for (let i = 3; i > 0; i--) box(c, -205 + i * 2, -170 + i * 6, 410, 470, 14, mix('#f0e8d8', '#d8c090', old), 4);
    const page = (d, w) => {
      box(c, -205, -170, 410, 470, 14, paper, 8);
      text(c, d, 0, -40, d.length > 1 ? 200 : 220, { fill: dayCol, lw: 0 });
      text(c, w, 0, 92, 50, { fill: '#7a5a6a', lw: 0 });
    };
    if (under && flip > 0) page(under.day, under.wd);
    if (flip < .5) at(c, 0, -170, 0, 1, Math.max(.02, Math.cos(flip * Math.PI)), () => at(c, 0, 170, 0, 1, 1, () => page(day, wd)));
    else if (flip < 1) { c.save(); c.globalAlpha = clamp(2 * (1 - flip)); at(c, 0, -170, 0, 1, Math.max(.02, -Math.cos(flip * Math.PI)), () => box(c, -205, -470, 410, 470, 14, mix(paper, '#d8c8a8', .5), 8)); c.restore(); } // torn off: gone once over
    // header
    c.save(); c.beginPath(); c.roundRect(-214, -300, 428, 140, [26, 26, 0, 0]); c.fillStyle = head; c.fill(); c.restore();
    c.beginPath(); c.roundRect(-214, -300, 428, 140, [26, 26, 0, 0]); stroke(c, INK, 10);
    text(c, month, 0, -248, 66, { fill: CREAM, lw: 0 });
    text(c, year, 0, -192, 38, { fill: 'rgba(255,245,219,.85)', lw: 0 });
    for (const rx of [-172, 172]) box(c, rx - 14, -334, 28, 70, 12, '#9a96a0', 6);
    if (faceOn) face(c, 0, 200, mood, t, .95);
  });
}

// a loose page (torn from the pad). Centre at (x, y); about 300 × 330 at s = 1.
export function leaf(c, x, y, s, rot, day, wd = '', o = {}) {
  const { col = PAPER, struck = 0 } = o;
  at(c, x, y, rot, s, s, () => {
    shape(c, [[-150, -150], [-110, -162], [-70, -148], [-30, -160], [10, -149], [50, -161], [90, -148], [130, -160], [150, -150], [150, 165], [-150, 165]], col, 8);
    text(c, day, 0, -10, 170, { fill: INK, lw: 0 });
    if (wd) text(c, wd, 0, 118, 40, { fill: '#7a5a6a', lw: 0 });
    if (struck > 0) { line(c, [[-120, -120], [-120 + 240 * clamp(struck * 2), -120 + 240 * clamp(struck * 2)]], 22, RED); if (struck > .5) line(c, [[120, -120], [120 - 240 * clamp(struck * 2 - 1), -120 + 240 * clamp(struck * 2 - 1)]], 22, RED); }
  });
}

// ---------- the convent at night / dawn (a generic stone wall, an arched window, a small belfry) ----------
// dawn: 0 night .. 1 morning. bell: swing angle of the bell. glow: window light 0..1.
export function convent(c, t, o = {}) {
  const { dawn = 0, bell = 0, glow = 1, base = 1180 } = o;
  const g = c.createLinearGradient(0, 0, 0, base);
  g.addColorStop(0, mix('#141838', '#7cb6e0', dawn)); g.addColorStop(.7, mix('#2a2a58', '#f6c89a', dawn)); g.addColorStop(1, mix('#3a3468', '#ffe2b0', dawn));
  c.fillStyle = g; c.fillRect(0, 0, W, H);
  // stars fade out at dawn; moon
  for (let i = 0; i < 30; i++) { const tw = .5 + .5 * Math.sin(t * 2 + i * 1.7); sparkle(c, hash(i + 3) * W, 40 + hash(i + 11) * 520, (4 + 6 * tw) * (1 - dawn), 'rgba(255,244,200,.85)'); }
  if (dawn < 1) { c.save(); c.globalAlpha = 1 - dawn; oval(c, 850, 190, 70, 70, '#fff3c8', 0); oval(c, 878, 172, 62, 62, mix('#141838', '#7cb6e0', dawn), 0); c.restore(); }
  if (dawn > 0) { const sy = lerp(base, 330, dawn); const sg = c.createRadialGradient(200, sy, 20, 200, sy, 300); sg.addColorStop(0, `rgba(255,230,150,${.7 * dawn})`); sg.addColorStop(1, 'rgba(255,230,150,0)'); c.fillStyle = sg; c.fillRect(0, 0, W, base); oval(c, 200, sy, 70, 70, '#ffd85a', 0); }
  const stone = mix('#5a5070', '#d8b88a', dawn), stoneD = mix('#40384e', '#b0906a', dawn);
  // belfry (a simple gable with one opening) on the left
  shape(c, [[90, base - 560], [90, base - 860], [230, base - 960], [370, base - 860], [370, base - 560]], stone, 9);
  c.beginPath(); c.moveTo(170, base - 640); c.lineTo(170, base - 800); c.arc(230, base - 800, 60, Math.PI, 0); c.lineTo(290, base - 640); c.closePath(); ink(c, mix('#1a1830', '#4a3a3a', dawn), 8);
  at(c, 230, base - 820, bell, 1, 1, () => {
    line(c, [[0, -20], [0, 10]], 8);
    shape(c, [[-30, 10], [-36, 70], [-50, 110], [50, 110], [36, 70], [30, 10]], '#d8a040', 7);
    oval(c, 0, 116, 12, 12, '#b07a20', 5);
  });
  // the long wall with an arched window
  box(c, 40, base - 600, 1000, 640, 10, stone, 10);
  for (let r = 0; r < 7; r++) for (let k = 0; k < 6; k++) { const bx = 60 + k * 170 + (r % 2) * 85, by = base - 580 + r * 86; if (bx < 1000) box(c, bx, by, 150, 70, 8, 'rgba(0,0,0,.06)', 0); }
  shape(c, [[20, base - 600], [540, base - 700], [1060, base - 600]], stoneD, 9);
  const wx = 700, wy = base - 300;
  c.beginPath(); c.moveTo(wx - 90, wy + 140); c.lineTo(wx - 90, wy - 60); c.arc(wx, wy - 60, 90, Math.PI, 0); c.lineTo(wx + 90, wy + 140); c.closePath();
  ink(c, mix('#1a1830', '#3a3040', dawn), 10);
  if (glow > 0) {
    c.save(); c.clip(); const wg = c.createRadialGradient(wx, wy + 60, 10, wx, wy + 40, 200); wg.addColorStop(0, `rgba(255,214,130,${glow})`); wg.addColorStop(1, `rgba(255,170,80,${.35 * glow})`); c.fillStyle = wg; c.fillRect(wx - 100, wy - 160, 200, 320); c.restore();
    candle(c, wx, wy + 130, .55, t, glow);
  }
  line(c, [[wx, wy - 150], [wx, wy + 140]], 8); line(c, [[wx - 90, wy + 10], [wx + 90, wy + 10]], 8);
  // ground
  c.fillStyle = mix('#2a2440', '#a8885a', dawn); c.fillRect(0, base + 40, W, H - base);
  line(c, [[0, base + 40], [W, base + 40]], 10);
}

// a plain candle; origin at the base. Flicker is a pure function of t.
export function candle(c, x, y, s = 1, t = 0, a = 1) {
  at(c, x, y, 0, s, s, () => {
    c.save(); c.globalAlpha = a;
    const g = c.createRadialGradient(0, -260, 10, 0, -260, 260); g.addColorStop(0, 'rgba(255,220,140,.45)'); g.addColorStop(1, 'rgba(255,220,140,0)'); c.fillStyle = g; c.fillRect(-260, -520, 520, 520);
    oval(c, 0, 0, 110, 26, '#c8a070', 8);
    box(c, -46, -220, 92, 220, 10, '#fbf2dc', 8);
    line(c, [[0, -220], [0, -244]], 6);
    const f = 1 + .05 * Math.sin(TAU * 7.3 * t) + .03 * Math.sin(TAU * 11.1 * t + 1.2);
    at(c, 0, -250, .04 * Math.sin(t * 6), 1, f, () => { round(c, [[0, -80], [22, -30], [18, 0], [0, 8], [-18, 0], [-22, -30]], '#ffb440', 5); round(c, [[0, -44], [10, -16], [0, 0], [-10, -16]], '#fff3b0', 0); });
    c.restore();
  });
}

// a few simple flowers in a pot (for the feast day); origin at the base of the pot.
export function flowers(c, x, y, s = 1, t = 0) {
  at(c, x, y, 0, s, s, () => {
    [[-60, -230, RED], [0, -270, '#f6f0ff'], [60, -220, GOLD], [-25, -200, '#f6f0ff'], [35, -250, RED]].forEach(([fx, fy, col], i) => {
      curve(c, [0, -90], [fx * .4, (fy - 90) / 2], [fx, fy], 8, '#3a7a4a');
      const sw = 4 * Math.sin(t * 2 + i);
      for (let k = 0; k < 5; k++) { const a = k / 5 * TAU; oval(c, fx + sw + Math.cos(a) * 18, fy + Math.sin(a) * 18, 15, 15, col, 4); }
      oval(c, fx + sw, fy, 10, 10, '#e0a030', 3);
    });
    shape(c, [[-70, -100], [70, -100], [52, 0], [-52, 0]], '#c8603a', 8);
    box(c, -78, -112, 156, 26, 8, '#d8744a', 7);
  });
}

// ---------- documents (our own parchments and lettering) ----------
// The bull: parchment with our title and a plain wax seal (no arms). seal: 0..1 stamps it in.
export function bull(c, x, y, s, t, o = {}) {
  const { seal = 0, title = 'INTER GRAVISSIMAS', year = '1582' } = o;
  at(c, x, y, -.03, s, s, () => {
    round(c, [[-330, -260], [330, -270], [340, 260], [-340, 270]], PARCH, 10);
    text(c, 'BULA', 0, -190, 50, { fill: '#9a5a3a', lw: 0 });
    text(c, title, 0, -120, 66, { fill: '#5a2a1a', lw: 0 });
    for (let i = 0; i < 5; i++) box(c, -260, -50 + i * 50, [520, 480, 500, 440, 300][i], 16, 8, 'rgba(90,60,30,.26)', 0);
    if (seal > 0) {
      const k = seal < 1 ? 1.6 - .6 * seal : 1;
      at(c, 200, 190, -.2, k, k, () => {
        c.globalAlpha = clamp(seal * 3);
        line(c, [[-30, -60], [-60, -160]], 10, '#b8303c'); line(c, [[30, -60], [60, -160]], 10, '#b8303c');
        round(c, [[-100, -10], [-84, -74], [-20, -100], [56, -88], [100, -36], [96, 36], [56, 88], [-20, 100], [-84, 74]], '#b8303c', 8);
        oval(c, 0, 0, 66, 66, '#d8434f', 6);
        text(c, year, 0, 4, 46, { fill: '#fbe6c4', lw: 0 });
        c.globalAlpha = 1;
      });
    }
  });
}
// A rolled scroll that opens downwards (open 0..1) with one line of our own lettering.
export function scroll(c, x, y, s, open, lines, o = {}) {
  const { w = 760, h = 420 } = o;
  at(c, x, y, 0, s, s, () => {
    const hh = h * clamp(open);
    if (hh > 2) {
      box(c, -w / 2, 0, w, hh, 6, PARCH, 9);
      c.save(); c.beginPath(); c.rect(-w / 2, 0, w, hh); c.clip();
      lines.forEach((ln, i) => text(c, ln.s, 0, 70 + i * (ln.gap ?? 80), ln.size ?? 56, { fill: ln.col ?? '#5a2a1a', lw: 0 }));
      c.restore();
    }
    for (const yy of [0, hh]) { box(c, -w / 2 - 30, yy - 26, w + 60, 52, 26, '#e2cc9a', 9); oval(c, -w / 2 - 30, yy, 14, 26, '#c8a870', 6); oval(c, w / 2 + 30, yy, 14, 26, '#c8a870', 6); }
  });
}
// A quill (a generic feather pen); origin at the nib.
export function quill(c, x, y, s = 1, rot = 0) {
  at(c, x, y, rot, s, s, () => {
    round(c, [[0, 0], [30, -120], [80, -260], [110, -330], [60, -250], [10, -110]], '#f6f0ff', 6);
    line(c, [[0, 0], [100, -320]], 5);
  });
}
export function coin(c, x, y, s = 1, rot = 0) { at(c, x, y, rot, s, s, () => { oval(c, 0, 6, 44, 44, '#c88a20', 7); oval(c, 0, 0, 44, 44, '#f6c84a', 7); ell(c, 0, 0, 30, 30); c.lineWidth = 5; c.strokeStyle = '#c88a20'; c.stroke(); sparkle(c, -12, -12, 10, '#fff8d0'); }); }

// ---------- October 1582 as a month grid (Monday first; 1 October 1582 was a Monday) ----------
// cell(d) -> { k (0..1 visibility), struck (0..1), x, y offsets, fill }. Returns nothing; draws 7 columns.
export const WD = ['L', 'M', 'X', 'J', 'V', 'S', 'D'];
export function monthGrid(c, x, y, s, days, cell, o = {}) {
  const { cw = 128, ch = 112, title = 'OCTUBRE 1582', head = RED } = o;
  at(c, x, y, 0, s, s, () => {
    const rows = o.rows ?? Math.ceil(days.length / 7), w = cw * 7 + 40, h = ch * rows + 210;
    box(c, -w / 2, -110, w, h, 26, PAPER, 10);
    c.save(); c.beginPath(); c.roundRect(-w / 2, -110, w, 110, [26, 26, 0, 0]); c.fillStyle = head; c.fill(); c.restore();
    c.beginPath(); c.roundRect(-w / 2, -110, w, h, 26); stroke(c, INK, 10);
    text(c, title, 0, -55, 64, { fill: CREAM, lw: 0 });
    WD.forEach((d, i) => text(c, d, -w / 2 + 20 + cw * (i + .5), 40, 44, { fill: '#7a5a6a', lw: 0 }));
    days.forEach((d, i) => {
      const q = cell(d, i); if (!q || q.k <= 0) return;
      const cx = -w / 2 + 20 + cw * (i % 7 + .5) + (q.dx || 0), cy = 80 + ch * (Math.floor(i / 7) + .5) + (q.dy || 0);
      at(c, cx, cy, q.rot || 0, q.k, q.k, () => {
        box(c, -cw / 2 + 8, -ch / 2 + 8, cw - 16, ch - 16, 14, q.fill || '#fffdf6', 5);
        if (q.coin) coin(c, 0, 0, .95);
        else text(c, String(d), 0, 4, 58, { fill: q.col || INK, lw: 0 });
        const st = q.struck || 0;
        if (st > 0) { line(c, [[-40, -36], [-40 + 80 * clamp(st * 2), -36 + 72 * clamp(st * 2)]], 12, RED); if (st > .5) line(c, [[40, -36], [40 - 80 * clamp(st * 2 - 1), -36 + 72 * clamp(st * 2 - 1)]], 12, RED); }
      });
    });
  });
}

// ---------- the sun with a face; legs 0..1 shows running legs ----------
export function sunFace(c, x, y, r, t = 0, o = {}) {
  const { mood = 'happy', legs = 0, look = 0, glow = 1 } = o;
  if (glow > 0) { const g = c.createRadialGradient(x, y, r * .6, x, y, r * 2.6); g.addColorStop(0, `rgba(255,236,160,${.5 * glow})`); g.addColorStop(1, 'rgba(255,236,160,0)'); c.fillStyle = g; c.fillRect(x - r * 3, y - r * 3, r * 6, r * 6); }
  if (legs > 0) for (const side of [-1, 1]) {
    const ph = Math.sin(t * 14 + (side > 0 ? 0 : Math.PI));
    limb(c, [[x + side * r * .3, y + r * .8], [x + side * r * .3 + ph * r * .35, y + r * 1.25], [x + side * r * .3 + ph * r * .5, y + r * 1.55]], 14 * legs * r / 100, '#ffb84a');
  }
  for (let i = 0; i < 12; i++) {
    const a = i / 12 * TAU + t * .4, r0 = r * 1.12, r1 = r * (1.42 + .08 * Math.sin(t * 4 + i));
    shape(c, [[x + Math.cos(a - .12) * r0, y + Math.sin(a - .12) * r0], [x + Math.cos(a) * r1, y + Math.sin(a) * r1], [x + Math.cos(a + .12) * r0, y + Math.sin(a + .12) * r0]], '#ffb84a', Math.max(4, r * .06));
  }
  oval(c, x, y, r, r, '#ffd85a', Math.max(5, r * .09));
  const fx = x + look * r * .15, e = r * .13;
  for (const ex of [-.32, .32]) { oval(c, fx + ex * r, y - r * .1, e, e * 1.25, CREAM, Math.max(3, r * .04)); oval(c, fx + ex * r + look * e * .4, y - r * .08, e * .55, e * .75, INK); }
  if (mood === 'happy') { c.beginPath(); c.moveTo(fx - r * .3, y + r * .28); c.quadraticCurveTo(fx, y + r * .6, fx + r * .3, y + r * .28); c.closePath(); ink(c, '#c8503a', Math.max(3, r * .05)); }
  else if (mood === 'cheeky') curve(c, [fx - r * .3, y + r * .3], [fx + r * .1, y + r * .5], [fx + r * .32, y + r * .22], Math.max(4, r * .06));
  else oval(c, fx, y + r * .38, r * .12, r * .15, '#c8503a', 4);
}

// a finish flag on a pole; origin at the base.
export function flag(c, x, y, s = 1, t = 0) {
  at(c, x, y, 0, s, s, () => {
    line(c, [[0, 0], [0, -260]], 10);
    const wv = k => 8 * Math.sin(t * 6 + k);
    for (let r = 0; r < 3; r++) for (let k = 0; k < 4; k++) {
      const x0 = k * 36, y0 = -256 + r * 36;
      shape(c, [[x0, y0 + wv(k)], [x0 + 36, y0 + wv(k + 1)], [x0 + 36, y0 + 36 + wv(k + 1)], [x0, y0 + 36 + wv(k)]], (r + k) % 2 ? INK : '#fffdf6', 0);
    }
    path(c, [[0, -256 + wv(0)], [144, -256 + wv(4)], [144, -148 + wv(4)], [0, -148 + wv(0)]], true); stroke(c, INK, 6);
  });
}
// a small spring flower (equinox marker)
export function blossom(c, x, y, s = 1, t = 0, col = '#f08ac0') {
  at(c, x, y, .1 * Math.sin(t * 2), s, s, () => {
    for (let k = 0; k < 5; k++) { const a = k / 5 * TAU - Math.PI / 2; oval(c, Math.cos(a) * 26, Math.sin(a) * 26, 22, 22, col, 5); }
    oval(c, 0, 0, 16, 16, GOLD, 5);
  });
}
