// "Reyes Magos sin número": cast and props. House style (thick ink outlines, warm flat colours, cartoon faces), in a new world:
// a desert night with a big star, dunes, an open codex, parchment scrolls, a plaster wall painting, camels, a gilded panel frame,
// a map and a small town at night. The three magi are our own generic cartoons (no artwork is traced or copied: no Ravenna mosaic,
// no catacomb fresco, no Cologne shrine). Melchor is old with a white beard, Gaspar middle-aged with a brown beard, Baltasar young
// and Black; all three are drawn with the same care and dignity. Jesus and Mary are never drawn. Every function is a pure function
// of its arguments (and t). No Math.random, no state between frames.
import { W, H, CX, TAU, INK, at, blob, clamp, ell, hash, ink, lerp, shadow, spline, text } from '/src/stage/engine.js';

export const CREAM = '#fff5db', GOLD = '#ffc65e', RED = '#d8434f', PARCH = '#f4e2b8', PARCH_D = '#d9bd86', SAND = '#e8a86a', NIGHT = '#1f1b4e';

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
const frac = x => x - Math.floor(x);

// ---------- the star and the desert night ----------
// The big star: a soft glow, four long rays and four short ones, twinkling with t.
export function star(c, x, y, s, t) {
  const tw = .5 + .5 * Math.sin(TAU * .8 * t);
  const g = c.createRadialGradient(x, y, 0, x, y, 260 * s); g.addColorStop(0, 'rgba(255,240,190,.75)'); g.addColorStop(1, 'rgba(255,220,150,0)');
  c.fillStyle = g; c.fillRect(x - 280 * s, y - 280 * s, 560 * s, 560 * s);
  at(c, x, y, 0, s, s, () => {
    const L = 150 + 14 * tw, l = 70;
    shape(c, [[0, -L], [16, -16], [L * .9, 0], [16, 16], [0, L * 1.25], [-16, 16], [-L * .9, 0], [-16, -16]], '#fff4c8', 7);
    at(c, 0, 0, Math.PI / 4, 1, 1, () => shape(c, [[0, -l], [10, -10], [l, 0], [10, 10], [0, l], [-10, 10], [-l, 0], [-10, -10]], GOLD, 6));
    oval(c, 0, 0, 22, 22, '#fffbe8', 6);
  });
}
// Night sky with stars (fixed by hash, twinkling by t), dunes in three layers and sand at the floor line. o.star: [x, y, s] or null.
export function desert(c, t, o = {}) {
  const { floor = 1250, star: st = [CX, 330, 1], glow = '#e88a6a', dunes = 1 } = o;
  const g = c.createLinearGradient(0, 0, 0, floor); g.addColorStop(0, '#16134a'); g.addColorStop(.62, '#4a3a86'); g.addColorStop(1, glow);
  c.fillStyle = g; c.fillRect(0, 0, W, floor + 10);
  for (let i = 0; i < 70; i++) {
    const x = hash(i * 3.1) * W, y = hash(i * 7.7) * (floor - 400), r = 2 + 3 * hash(i + 11), a = .35 + .45 * (.5 + .5 * Math.sin(t * (1 + hash(i)) * 2 + i));
    oval(c, x, y, r, r, `rgba(255,248,220,${a.toFixed(3)})`);
  }
  if (st) star(c, st[0], st[1], st[2], t);
  if (dunes) {
    round(c, [[-200, floor - 120], [160, floor - 260], [520, floor - 170], [860, floor - 300], [1300, floor - 150], [1300, floor + 60], [-200, floor + 60]], '#6a4278', 8);
    round(c, [[-200, floor - 40], [240, floor - 150], [640, floor - 60], [980, floor - 170], [1300, floor - 60], [1300, floor + 60], [-200, floor + 60]], '#b0685e', 8);
  }
  c.fillStyle = SAND; c.fillRect(0, floor, W, H - floor); line(c, [[0, floor], [W, floor]], 9);
  c.save(); c.globalAlpha = .25; for (let i = 0; i < 9; i++) curve(c, [hash(i) * W - 80, floor + 60 + i * 70], [hash(i) * W, floor + 40 + i * 70], [hash(i) * W + 90, floor + 62 + i * 70], 5, '#a86a3a'); c.restore();
}

// ---------- the magi ----------
export const MAGI = {
  mel: { robe: '#3a6ec8', robe2: '#2a52a0', cloak: '#f0c060', skin: '#f1c09a', hair: '#f6f2ea', beard: 'long', age: 'old', gift: 'gold' },
  gas: { robe: '#c8434c', robe2: '#9a2e3a', cloak: '#3fa86a', skin: '#e3a882', hair: '#7a3e22', beard: 'full', age: 'mid', gift: 'incense' },
  bal: { robe: '#8a4fc0', robe2: '#6a3a98', cloak: '#f2a640', skin: '#7a4a32', hair: '#22140e', beard: 'short', age: 'young', gift: 'myrrh' },
};
// A crown: gold band with five points and jewels. Origin at the bottom centre of the band; about 150 px wide.
export function crown(c, x, y, s = 1, rot = 0) {
  at(c, x, y, rot, s, s, () => {
    shape(c, [[-76, 0], [-84, -96], [-46, -52], [-22, -110], [0, -60], [22, -110], [46, -52], [84, -96], [76, 0]], GOLD, 8);
    for (const [px, py] of [[-84, -96], [-22, -110], [22, -110], [84, -96]]) oval(c, px, py, 11, 11, '#fff0b0', 5);
    box(c, -80, -34, 160, 36, 10, '#f0b040', 7);
    [[-46, RED], [0, '#3f8ad0'], [46, '#3fa86a']].forEach(([px, col]) => oval(c, px, -16, 11, 11, col, 5));
  });
}
// A soft Phrygian-style cap (the magi's travel cap before crowns). Origin at the brim centre.
function cap(c, col, t, ph) {
  const sw = 6 * Math.sin(t * 2 + ph);
  round(c, [[-74, 4], [-70, -60], [-30, -112], [36 + sw, -128], [64 + sw, -96], [40, -70], [74, -40], [76, 4]], col, 8);
  box(c, -82, -12, 164, 30, 14, mixLight(col), 7);
}
const mixLight = col => ({ '#f0c060': '#fff0c0', '#3fa86a': '#a8e0b8', '#f2a640': '#ffe0a0' }[col] || CREAM);

// The three gifts, each about 120 px wide, origin at the bottom centre.
export function gift(c, kind, x, y, s = 1, t = 0) {
  at(c, x, y, 0, s, s, () => {
    if (kind === 'gold') {
      box(c, -64, -80, 128, 80, 12, '#a8643a', 7); line(c, [[-64, -50], [64, -50]], 6);
      for (let i = 0; i < 6; i++) oval(c, -40 + i * 16, -90 - (i % 2) * 10, 16, 9, GOLD, 5);
      c.beginPath(); c.moveTo(-68, -82); c.quadraticCurveTo(0, -150, 68, -82); c.lineTo(68, -76); c.quadraticCurveTo(0, -132, -68, -76); c.closePath(); ink(c, '#c07a44', 6);
      box(c, -12, -64, 24, 28, 6, GOLD, 5);
      sparkle(c, 30, -110, 16 * (.5 + .5 * Math.sin(t * 5)), '#fff8d0');
    } else if (kind === 'incense') {
      for (let i = 0; i < 3; i++) { const ph = frac(t * .5 + i / 3), yy = -150 - ph * 140; c.save(); c.globalAlpha = Math.sin(ph * Math.PI) * .8; curve(c, [-8 + 18 * Math.sin(ph * 6 + i), yy + 40], [24 * Math.sin(ph * 5 + i), yy + 20], [6, yy], 10, '#f4ecff'); c.restore(); }
      round(c, [[-56, -4], [-62, -60], [-40, -100], [40, -100], [62, -60], [56, -4]], '#c8a0e0', 7);
      box(c, -48, -112, 96, 22, 10, GOLD, 6); oval(c, 0, -130, 16, 16, GOLD, 6);
      line(c, [[-56, -60], [56, -60]], 5, 'rgba(60,20,70,.35)');
    } else {
      round(c, [[-34, 0], [-52, -60], [-30, -120], [-18, -150], [18, -150], [30, -120], [52, -60], [34, 0]], '#e0805a', 7);
      box(c, -22, -176, 44, 30, 8, '#8a4a2a', 6); oval(c, 0, -184, 16, 10, '#a85a3a', 5);
      for (let i = 0; i < 3; i++) curve(c, [-40, -40 - i * 26], [0, -30 - i * 26], [40, -40 - i * 26], 5, 'rgba(255,240,210,.6)');
    }
  });
}

// A magus, feet at (x, y), about 820 px tall at s = 1. o.who: 'mel' | 'gas' | 'bal'. o.hat: 'cap' | 'crown' | 'none'.
// o.arms: 'down' | 'hold' (gift at the chest) | 'up' | 'point' | 'wave'. o.walk: phase in cycles (0 = still).
export function magus(c, o = {}) {
  const { x = 0, y = 0, s = 1, t = 0, who = 'mel', hat = 'cap', hatS = 1, arms = 'down', mood = 'happy', look = 0, flip = false, walk = 0, carry = true } = o;
  const M = MAGI[who], ph = { mel: 0, gas: 1.7, bal: 3.1 }[who];
  const step = walk ? Math.abs(Math.sin(walk * Math.PI)) : 0, bob = walk ? -12 * step : 3 * Math.sin(t * 1.8 + ph);
  at(c, x, y, 0, flip ? -s : s, s, () => {
    shadow(c, 0, 4, 160, .26);
    // feet peeking below the robe
    const fs = walk ? 26 * Math.sin(walk * TAU) : 0;
    for (const sd of [-1, 1]) box(c, sd * 50 - 40 + sd * fs, -34, 80, 34, 14, '#5a3420', 6);
    at(c, 0, bob, 0, 1, 1, () => {
      const sh = sd => [sd * 88, -540];
      const P = {
        down: sd => [[sd * 126, -420], [sd * 124, -300]],
        hold: sd => [[sd * 120, -420], [sd * 42, -400]],
        up: sd => [[sd * 170, -580], [sd * 150, -720]],
        point: sd => sd > 0 ? [[190, -560], [270, -640]] : [[-126, -420], [-124, -300]],
        wave: sd => sd > 0 ? [[180, -560], [190 + 20 * Math.sin(t * 8), -720]] : [[-120, -420], [-42, -400]],
      }[arms];
      const arm = sd => { const [e, hd] = P(sd); limb(c, [sh(sd), e, hd], 46, M.robe2); oval(c, hd[0], hd[1], 25, 25, M.skin, 6); return hd; };
      arm(-1);
      // robe, cloak and sash
      round(c, [[-92, -560], [0, -580], [92, -560], [124, -300], [158, -26], [0, -18], [-158, -26], [-124, -300]], M.robe, 10);
      line(c, [[0, -470], [0, -40]], 6, M.robe2);
      round(c, [[-98, -556], [0, -578], [98, -556], [150, -420], [176, -60], [120, -50], [86, -420], [-86, -420], [-120, -50], [-176, -60], [-150, -420]], M.cloak, 9);
      box(c, -112, -330, 224, 34, 14, GOLD, 7);
      // trim at the hem
      line(c, [[-150, -40], [150, -40]], 12, 'rgba(255,240,200,.5)');
      // head
      at(c, 0, -660, .035 * Math.sin(t * 1.5 + ph), 1, 1, () => {
        oval(c, 0, 0, 72, 80, M.skin, 9);
        if (M.beard === 'long') round(c, [[-68, -4], [-66, 80], [-36, 150], [0, 176], [36, 150], [66, 80], [68, -4], [32, 42], [-32, 42]], M.hair, 8);
        else if (M.beard === 'full') round(c, [[-68, -4], [-64, 70], [-32, 118], [0, 128], [32, 118], [64, 70], [68, -4], [30, 42], [-30, 42]], M.hair, 8);
        else round(c, [[-60, 20], [-50, 70], [-22, 96], [0, 100], [22, 96], [50, 70], [60, 20], [30, 52], [-30, 52]], M.hair, 7);
        if (M.age !== 'young') round(c, [[-36, 40], [0, 30], [36, 40], [0, 50]], M.hair, 5);
        // ears and hair at the sides
        for (const sd of [-1, 1]) oval(c, sd * 72, 4, 14, 20, M.skin, 6);
        const fx = look * 12, shut = mood === 'laugh';
        for (const ex of [-26, 26]) {
          if (shut) curve(c, [fx + ex - 12, -4], [fx + ex, -16], [fx + ex + 12, -4], 6);
          else { oval(c, fx + ex, -8, 12, mood === 'wow' ? 18 : 15, CREAM, 4); oval(c, fx + ex + look * 3, -6, 6, 9, INK); }
        }
        const brow = mood === 'wow' ? -12 : 0, bc = M.age === 'old' ? '#f6f2ea' : M.hair;
        line(c, [[fx - 44, -38], [fx - 14, -40 + brow]], M.age === 'old' ? 10 : 7, bc); line(c, [[fx + 14, -40 + brow], [fx + 44, -38]], M.age === 'old' ? 10 : 7, bc);
        curve(c, [fx - 2, 0], [fx + 12, 20], [fx - 8, 24], 5);
        const my = M.age === 'young' ? 50 : 60;
        if (mood === 'wow') oval(c, fx, my, 11, 15, '#8c2b4a', 5);
        else if (mood === 'happy' || mood === 'laugh') { c.beginPath(); c.moveTo(fx - 22, my - 4); c.quadraticCurveTo(fx, my + (mood === 'laugh' ? 28 : 16), fx + 22, my - 4); c.closePath(); ink(c, '#a84a5a', 5); }
        else line(c, [[fx - 14, my], [fx + 14, my]], 5);
        if (M.age === 'young') { oval(c, fx - 48, 24, 12, 7, 'rgba(240,110,110,.3)'); oval(c, fx + 48, 24, 12, 7, 'rgba(240,110,110,.3)'); }
        if (M.age === 'old') { curve(c, [-58, -50], [-40, -60], [-20, -56], 4, 'rgba(90,40,40,.35)'); }
        // hair under the hat
        if (M.age !== 'old') round(c, [[-74, -10], [-66, -62], [0, -84], [66, -62], [74, -10], [44, -46], [-44, -46]], M.hair, 7);
        else { oval(c, -70, -14, 16, 26, M.hair, 6); oval(c, 70, -14, 16, 26, M.hair, 6); }
        if (hat === 'cap' && hatS > 0) at(c, 0, -52, 0, hatS, hatS, () => cap(c, M.cloak, t, ph));
        if (hat === 'crown' && hatS > 0) crown(c, 0, -44, .95 * hatS);
      });
      arm(1);
      if (arms === 'hold' && carry) gift(c, M.gift, 0, -340, .9, t);
    });
  });
}
// A flat silhouette of a magus (for the "¿cuántos?" beat): one dark shape, no face. Feet at (x, y).
export function shadowMagus(c, x, y, s, col = '#2a1f4a') {
  at(c, x, y, 0, s, s, () => {
    round(c, [[-92, -560], [0, -580], [92, -560], [124, -300], [158, -26], [0, -18], [-158, -26], [-124, -300]], col, 10);
    oval(c, 0, -660, 72, 80, col, 9);
    round(c, [[-74, -706], [-70, -770], [-30, -822], [36, -838], [64, -806], [40, -780], [74, -750], [76, -706]], col, 8);
  });
}
// A tiny generic magus for the wall painting: robe, round head, cap, a gift. Feet at (x, y), about 150 px tall at s = 1.
export function tinyMagus(c, x, y, s, col, cap2, skin = '#e8b890') {
  at(c, x, y, 0, s, s, () => {
    shape(c, [[-30, 0], [-20, -90], [20, -90], [30, 0]], col, 5);
    oval(c, 0, -108, 20, 22, skin, 5);
    shape(c, [[-20, -122], [4, -152], [22, -124]], cap2, 5);
    box(c, 14, -70, 22, 18, 4, GOLD, 4);
  });
}

// ---------- books, scrolls, pages ----------
// An open codex seen from above, centred at (x, y). w × h. Pages cream with a gutter shadow. o.tilt: small rotation.
export function codex(c, x, y, w, h, o = {}) {
  const { tilt = 0, cover = '#8a3a3a' } = o;
  at(c, x, y, tilt, 1, 1, () => {
    box(c, -w / 2 - 26, -h / 2 - 20, w + 52, h + 46, 26, cover, 9);
    for (const sd of [-1, 1]) {
      c.beginPath(); c.moveTo(0, -h / 2 + 10); c.quadraticCurveTo(sd * w * .25, -h / 2 - 18, sd * w / 2, -h / 2); c.lineTo(sd * w / 2, h / 2); c.quadraticCurveTo(sd * w * .25, h / 2 - 22, 0, h / 2 + 6); c.closePath(); ink(c, '#fbf2dc', 8);
    }
    const g = c.createLinearGradient(-60, 0, 60, 0); g.addColorStop(0, 'rgba(120,80,40,0)'); g.addColorStop(.5, 'rgba(120,80,40,.3)'); g.addColorStop(1, 'rgba(120,80,40,0)');
    c.fillStyle = g; c.fillRect(-60, -h / 2, 120, h);
    line(c, [[0, -h / 2 + 10], [0, h / 2 + 6]], 5, 'rgba(60,30,20,.5)');
  });
}
// Faint text lines on a page region (stand-in for running text that we do not quote). Pure of arguments.
export function textLines(c, x0, y0, w, n, gap = 34, col = 'rgba(80,50,30,.28)', seed = 0) {
  for (let i = 0; i < n; i++) line(c, [[x0, y0 + i * gap], [x0 + w * (.7 + .3 * hash(seed + i)), y0 + i * gap]], 10, col);
}
// A parchment scroll centred at (x, y): rollers at top and bottom, open height h * k. draw(c) paints the contents (clipped).
export function scroll(c, x, y, w, h, k, draw) {
  const hh = Math.max(0, h * k);
  at(c, x, y, 0, 1, 1, () => {
    box(c, -w / 2, -hh / 2, w, hh, 6, PARCH, 8);
    if (draw && hh > 10) { c.save(); c.beginPath(); c.rect(-w / 2, -hh / 2, w, hh); c.clip(); draw(c); c.restore(); }
    for (const sd of [-1, 1]) {
      box(c, -w / 2 - 30, sd * hh / 2 - 24, w + 60, 48, 24, PARCH_D, 8);
      for (const ex of [-1, 1]) oval(c, ex * (w / 2 + 44), sd * hh / 2, 18, 30, '#8a5a36', 6);
    }
  });
}
// An old manuscript page (the chronicle), centred at (x, y), slightly rotated.
export function oldPage(c, x, y, w, h, rot = 0) {
  at(c, x, y, rot, 1, 1, () => {
    c.beginPath(); c.moveTo(-w / 2, -h / 2); c.lineTo(w / 2 - 30, -h / 2); c.lineTo(w / 2, -h / 2 + 40); c.lineTo(w / 2 - 6, h / 2); c.lineTo(-w / 2 + 10, h / 2 - 6); c.closePath(); ink(c, '#efd9a8', 8);
    c.save(); c.globalAlpha = .18; for (let i = 0; i < 14; i++) oval(c, (hash(i) - .5) * w * .8, (hash(i + 3) - .5) * h * .8, 30 + 40 * hash(i + 7), 20 + 20 * hash(i + 9), '#b08040'); c.restore();
    box(c, -w / 2 + 40, -h / 2 + 40, 70, 70, 8, RED, 5);
  });
}
// A name tag on a string, centred at (x, y). Text in ink on cream.
export function nameTag(c, s, x, y, k, rot = 0, size = 50, fill = CREAM) {
  if (k <= 0) return;
  c.font = `${size}px Lilita`; const w = c.measureText(s).width + 56;
  at(c, x, y, rot, k, k, () => {
    line(c, [[-w * .3, -size * .7], [0, -size * 1.8], [w * .3, -size * .7]], 5, '#6a4a2a');
    box(c, -w / 2, -size * .75, w, size * 1.5, 14, fill, 7);
    oval(c, -w / 2 + 18, 0, 6, 6, '#c8a878', 3);
    text(c, s, 6, 3, size, { lw: 0, fill: INK });
  });
}

// ---------- the wall painting (our own pastiche: plaster, ochre bands, no real composition) ----------
export function fresco(c, x, y, w, h, t) {
  at(c, x, y, 0, 1, 1, () => {
    box(c, -w / 2 - 30, -h / 2 - 30, w + 60, h + 60, 20, '#8a5a3a', 9);
    box(c, -w / 2, -h / 2, w, h, 8, '#ecd6b0', 7);
    c.save(); c.beginPath(); c.rect(-w / 2, -h / 2, w, h); c.clip();
    for (let i = 0; i < 26; i++) oval(c, (hash(i * 1.3) - .5) * w, (hash(i * 2.9) - .5) * h, 40 + 70 * hash(i + 5), 24 + 40 * hash(i + 8), 'rgba(190,140,90,.14)');
    for (let i = 0; i < 5; i++) { const x0 = (hash(i + 20) - .5) * w, y0 = (hash(i + 30) - .5) * h; line(c, [[x0, y0], [x0 + 40, y0 + 30], [x0 + 30, y0 + 80], [x0 + 60, y0 + 120]], 3, 'rgba(110,70,40,.35)'); }
    c.restore();
    line(c, [[-w / 2 + 20, -h / 2 + 26], [w / 2 - 20, -h / 2 + 26]], 12, '#c0663a');
    line(c, [[-w / 2 + 20, h / 2 - 26], [w / 2 - 20, h / 2 - 26]], 12, '#c0663a');
  });
}

// ---------- the camel (walk cycle from frac(t·cadence)) ----------
export function camel(c, x, y, s, t, o = {}) {
  const { walk = 1, cadence = 1.1, flip = false, col = '#d8a060', rug = RED } = o;
  const ph = walk ? frac(t * cadence) : 0, bob = walk ? 8 * Math.sin(ph * TAU * 2) : 0;
  at(c, x, y, 0, flip ? -s : s, s, () => {
    shadow(c, 0, 4, 200, .22);
    const leg = (lx, off, near) => { const a = walk ? .35 * Math.sin((ph + off) * TAU) : 0; const kx = lx + Math.sin(a) * 110, fy = -Math.max(0, Math.sin((ph + off) * TAU)) * 24 * walk; limb(c, [[lx, -300], [lx + Math.sin(a) * 60, -160], [kx, fy]], near ? 30 : 26, near ? col : '#b88048'); };
    leg(-110, .5, false); leg(90, 0, false);
    at(c, 0, bob, 0, 1, 1, () => {
      round(c, [[-190, -300], [-170, -380], [-90, -400], [-50, -500], [10, -420], [60, -480], [130, -400], [180, -340], [170, -270], [0, -250], [-150, -260]], col, 9);
      round(c, [[-60, -470], [0, -430], [60, -470], [80, -380], [-80, -380]], rug, 7);
      line(c, [[-80, -386], [80, -386]], 8, GOLD);
      // neck and head
      limb(c, [[150, -350], [230, -420], [250, -540]], 46, col);
      round(c, [[220, -560], [260, -600], [320, -590], [350, -540], [310, -510], [250, -520]], col, 8);
      oval(c, 282, -572, 8, 10, INK); oval(c, 236, -590, 12, 20, col, 6, -.4);
      curve(c, [330, -530], [318, -518], [304, -524], 4);
    });
    leg(-80, 0, true); leg(120, .5, true);
    limb(c, [[-180, -300], [-206, -240], [-196, -200]], 10, col);
  });
}

// ---------- gilded panel frame (a late-medieval "period frame" of our own design) ----------
function archPath(c, x, y, w, h) { const r = w / 2; c.moveTo(x - r, y + h); c.lineTo(x - r, y + r * .9); c.quadraticCurveTo(x - r, y, x, y - r * .4); c.quadraticCurveTo(x + r, y, x + r, y + r * .9); c.lineTo(x + r, y + h); c.closePath(); }
export function panelBack(c, x, y, w, h) { // gold-leaf background inside the frame (top-left of opening at (x - w/2, y))
  c.beginPath(); archPath(c, x, y, w, h); const g = c.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, '#f6d27a'); g.addColorStop(1, '#d8a040'); c.fillStyle = g; c.fill();
  c.save(); c.beginPath(); archPath(c, x, y, w, h); c.clip(); c.globalAlpha = .18; for (let i = 0; i < 40; i++) box(c, x - w / 2 + (i % 8) * w / 8, y + Math.floor(i / 8) * 90, w / 8 - 4, 86, 0, i % 2 ? '#fff0b0' : '#c08030', 0); c.restore();
}
export function panelFrame(c, x, y, w, h, b = 46) {
  c.beginPath(); archPath(c, x, y - b, w + 2 * b, h + 2 * b); archPath(c, x, y, w, h); c.fillStyle = '#e0a83a'; c.fill('evenodd');
  c.beginPath(); archPath(c, x, y - b, w + 2 * b, h + 2 * b); c.lineWidth = 9; c.strokeStyle = INK; c.stroke();
  c.beginPath(); archPath(c, x, y, w, h); c.lineWidth = 9; c.stroke();
  c.beginPath(); archPath(c, x, y - b / 2, w + b, h + b); c.lineWidth = 5; c.strokeStyle = 'rgba(120,60,10,.5)'; c.stroke();
  for (let i = 0; i < 6; i++) oval(c, x - w / 2 - b / 2, y + 120 + i * (h - 160) / 5, 9, 9, '#fff0b0', 4), oval(c, x + w / 2 + b / 2, y + 120 + i * (h - 160) / 5, 9, 9, '#fff0b0', 4);
}

// ---------- a generic gold chest (reliquary of our own design: rounded lid, no basilica shape) ----------
export function chest(c, x, y, s, t) {
  at(c, x, y, 0, s, s, () => {
    shadow(c, 0, 4, 140, .3);
    box(c, -130, -130, 260, 130, 16, '#e0a83a', 8);
    c.beginPath(); c.moveTo(-138, -128); c.quadraticCurveTo(0, -250, 138, -128); c.closePath(); ink(c, '#f0c060', 8);
    for (let i = 0; i < 3; i++) box(c, -100 + i * 74, -104, 52, 72, 26, '#c88a2a', 6);
    [[-74, RED], [0, '#3f8ad0'], [74, '#3fa86a']].forEach(([px, col]) => oval(c, px, -170 + Math.abs(px) * .3, 12, 12, col, 5));
    line(c, [[-130, -20], [130, -20]], 6, '#a8701e');
    sparkle(c, 90, -200, 20 * (.5 + .5 * Math.sin(t * 4)), '#fff8d0');
  });
}

// ---------- schematic map: parchment, a zigzag of mountains, two towns, a dashed route ----------
export const MAP = { milan: [380, 1040], cologne: [600, 540] };
export function mapSheet(c, t) {
  box(c, 110, 380, 860, 820, 30, PARCH, 9);
  c.save(); c.beginPath(); c.roundRect(110, 380, 860, 820, 30); c.clip();
  for (let i = 0; i < 18; i++) oval(c, 110 + hash(i) * 860, 380 + hash(i + 2) * 820, 40 + 60 * hash(i + 4), 26 + 30 * hash(i + 6), 'rgba(190,140,80,.13)');
  for (let i = 0; i < 9; i++) { const mx = 200 + i * 80, my = 900 + 16 * Math.sin(i * 1.7); shape(c, [[mx - 50, my + 30], [mx, my - 50], [mx + 50, my + 30]], '#c8a878', 6); shape(c, [[mx - 16, my - 24], [mx, my - 50], [mx + 16, my - 24]], '#fbf6ee', 0); }
  curve(c, [700, 380], [560, 520], [640, 760], 14, '#7ab0d8'); curve(c, [640, 760], [700, 860], [640, 900], 12, '#7ab0d8');
  c.restore();
  box(c, 110, 380, 860, 820, 30, 'rgba(0,0,0,0)', 9);
}
// Dashed route from Milan to Cologne drawn up to k (0..1); returns the point at k.
export function route(c, k) {
  const [a, b] = [MAP.milan, MAP.cologne], ctrl = [300, 760];
  const P = u => [(1 - u) ** 2 * a[0] + 2 * (1 - u) * u * ctrl[0] + u * u * b[0], (1 - u) ** 2 * a[1] + 2 * (1 - u) * u * ctrl[1] + u * u * b[1]];
  c.save(); c.setLineDash([22, 18]); c.beginPath(); for (let i = 0; i <= 40; i++) { const p = P(k * i / 40); i ? c.lineTo(...p) : c.moveTo(...p); } c.lineWidth = 10; c.strokeStyle = RED; c.lineCap = 'round'; c.stroke(); c.restore();
  return P(k);
}

// ---------- the town at night (final shot): flat-roof white houses, warm windows, one lit doorway ----------
export function town(c, t, floor = 1250) {
  const houses = [[-20, 300, 420], [260, 260, 520], [500, 300, 380], [780, 320, 470]];
  houses.forEach(([x, w, h], i) => {
    box(c, x, floor - h, w, h + 20, 6, i % 2 ? '#e8e0f0' : '#f4ecf6', 9);
    box(c, x - 10, floor - h - 20, w + 20, 30, 6, '#c8b8d8', 7);
    for (let j = 0; j < 2; j++) { const wx = x + 50 + j * (w - 160), wy = floor - h + 70, on = .7 + .3 * Math.sin(t * 2 + i * 3 + j); box(c, wx, wy, 60, 80, 8, `rgba(255,${200 + 30 * on | 0},120,${on.toFixed(2)})`, 6); line(c, [[wx + 30, wy], [wx + 30, wy + 80]], 4); }
  });
  // the lit doorway in the second house
  const dx = 380, dw = 120, dh = 200;
  const g = c.createRadialGradient(dx + dw / 2, floor - 60, 10, dx + dw / 2, floor - 60, 320); g.addColorStop(0, 'rgba(255,220,140,.55)'); g.addColorStop(1, 'rgba(255,220,140,0)');
  c.fillStyle = g; c.fillRect(dx - 300, floor - 400, dw + 600, 600);
  c.beginPath(); c.moveTo(dx, floor); c.lineTo(dx, floor - dh + dw / 2); c.arc(dx + dw / 2, floor - dh + dw / 2, dw / 2, Math.PI, TAU); c.lineTo(dx + dw, floor); c.closePath(); ink(c, '#ffd88a', 8);
}
// A wrapped present with a bow, origin at the bottom centre.
export function present(c, x, y, s, col, rib = GOLD, rot = 0) {
  at(c, x, y, rot, s, s, () => {
    box(c, -60, -100, 120, 100, 10, col, 7);
    line(c, [[0, -100], [0, 0]], 14, rib); line(c, [[-60, -54], [60, -54]], 14, rib);
    box(c, -60, -100, 120, 100, 10, 'rgba(0,0,0,0)', 7);
    round(c, [[0, -104], [-46, -140], [-50, -108]], rib, 6); round(c, [[0, -104], [46, -140], [50, -108]], rib, 6);
    oval(c, 0, -106, 12, 10, rib, 5);
  });
}
