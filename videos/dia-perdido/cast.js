// "El día perdido": cast and props. Same house style as the other videos: thick ink outlines,
// warm flat colours, cartoon faces. Historical people are generic early-16th-century figures, not likenesses;
// Phileas Fogg is our own top-hat design. Every function is a pure function of its arguments (and t):
// no Math.random, no state between frames.
import { W, H, CX, TAU, INK, at, blob, clamp, ell, hash, ink, lerp, shadow, spline, text } from '/src/stage/engine.js';

export const CREAM = '#fff5db', GOLD = '#ffc65e', RED = '#e0574f', SKIN = '#f1c09a', SEA = '#3aa6c4';
const WOOD = ['#a8663f', '#7f4a30', '#c98654'];

// ---------- tiny drawing helpers (same vocabulary as the other videos) ----------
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
export function mix(a, b, k) {
  const A = rgb(a), B = rgb(b);
  return `rgb(${A.map((v, i) => Math.round(lerp(v, B[i], clamp(k)))).join(',')})`;
}
export function sparkle(c, x, y, r, col = '#fff3b0') {
  if (r < 1) return;
  shape(c, [[x, y - r], [x + r * .22, y - r * .22], [x + r, y], [x + r * .22, y + r * .22], [x, y + r], [x - r * .22, y + r * .22], [x - r, y], [x - r * .22, y - r * .22]], col, 0);
}

// ---------- sky and sea ----------
// dawn: 0 day .. 1 sunrise colours. night: 0..1.
export function sky(c, t = 0, o = {}) {
  const { horizon = 1100, dawn = 0, night = 0 } = o;
  const g = c.createLinearGradient(0, 0, 0, horizon);
  g.addColorStop(0, mix(mix('#7cc8e8', '#6a5aa0', dawn), '#141a3e', night));
  g.addColorStop(.65, mix(mix('#b6e3ef', '#f29a7a', dawn), '#2a2a5e', night));
  g.addColorStop(1, mix(mix('#e6f6f0', '#ffd08a', dawn), '#3a3468', night));
  c.fillStyle = g; c.fillRect(0, 0, W, horizon + 40);
  if (night > .2) for (let i = 0; i < 60; i++) {
    const r = (1.5 + 3 * hash(i * 7 + 5) ** 3) * (.6 + .4 * Math.sin(t * 2 + i));
    oval(c, W * hash(i * 7 + 1), horizon * .9 * hash(i * 7 + 3), r, r, `rgba(255,246,220,${(night - .2) * 1.25})`);
  }
  if (night < .5) for (let i = 0; i < 4; i++) { // slow cartoon clouds
    const x = ((W * 1.4 * hash(i * 3 + 1) + t * 14 * (1 + i * .3)) % (W * 1.4)) - W * .2, y = 200 + 420 * hash(i * 3 + 2), s = .7 + .6 * hash(i + 9);
    c.save(); c.globalAlpha = 1 - night * 2;
    round(c, [[x - 120 * s, y + 20], [x - 90 * s, y - 30 * s], [x - 20 * s, y - 50 * s], [x + 60 * s, y - 40 * s], [x + 120 * s, y + 10], [x, y + 30]], mix('#ffffff', '#ffd9c0', dawn), 6);
    c.restore();
  }
}
export function ocean(c, t = 0, o = {}) {
  const { horizon = 1100, night = 0, dawn = 0 } = o;
  const g = c.createLinearGradient(0, horizon, 0, H);
  g.addColorStop(0, mix(mix('#5cc0d6', '#c98aa0', dawn * .5), '#1c2a5a', night)); g.addColorStop(1, mix('#1f6f9a', '#0c1838', night));
  c.fillStyle = g; c.fillRect(0, horizon, W, H - horizon);
  line(c, [[-10, horizon], [W + 10, horizon]], 7);
  for (let row = 0; row < 9; row++) { // little wave crests, nearer rows bigger and faster
    const k = row / 8, y = horizon + 30 + (H - horizon - 60) * k ** 1.3, sz = 14 + 40 * k, sp = 20 + 60 * k;
    for (let i = 0; i < 7; i++) {
      const x = ((W * 1.3 * hash(row * 11 + i) + t * sp * (row % 2 ? 1 : -1)) % (W * 1.3) + W * 1.3) % (W * 1.3) - W * .15;
      curve(c, [x - sz, y], [x, y - sz * .6 + 4 * Math.sin(t * 3 + i + row)], [x + sz, y], 4 + 3 * k, `rgba(230,250,255,${.55 - .3 * night})`);
    }
  }
}
// the sea surface around a hull: a band of waves to draw over the bottom of the ship
export function waterline(c, x, y, w, t, col = '#3a9cbc') {
  const g = c.createLinearGradient(0, y, 0, y + 260); g.addColorStop(0, col); g.addColorStop(1, 'rgba(58,156,188,0)');
  const top = []; for (let i = 0; i <= 40; i++) { const xx = x - w / 2 + w * i / 40; top.push([xx, y + 10 * Math.sin(xx / 50 + t * 3)]); }
  path(c, [...top, [x + w / 2, y + 260], [x - w / 2, y + 260]], true); c.fillStyle = g; c.fill();
  path(c, top.slice(4, -4)); stroke(c, INK, 7);
  for (let i = 0; i < 6; i++) { const xx = x - w / 2 + w * ((i + .5) / 6 + .03 * Math.sin(t + i)); curve(c, [xx - 30, y + 40], [xx, y + 28], [xx + 30, y + 40], 5, 'rgba(230,250,255,.6)'); }
}

// ---------- the nao Victoria (cartoon carrack) ----------
// Origin at the waterline under the main mast. Bow to the right; flip:true sails left (west).
// crew: little heads over the rail. pennant flutters with t. label: the name on the stern.
function sail(c, x, y, w, h, belly, col) {
  c.beginPath(); c.moveTo(x - w / 2, y); c.lineTo(x + w / 2, y);
  c.quadraticCurveTo(x + w / 2 + belly, y + h / 2, x + w / 2 - 6, y + h);
  c.lineTo(x - w / 2 + 6, y + h); c.quadraticCurveTo(x - w / 2 + belly, y + h / 2, x - w / 2, y); c.closePath();
  ink(c, col, 7);
}
export function nao(c, o = {}) {
  const { t = 0, crew = 0, label = '', faces = [], sails = 1, deck = null } = o;
  figure(c, o, () => {
    at(c, 0, 4 * Math.sin(t * 2.4), .025 * Math.sin(t * 1.8), 1, 1, () => {
      // masts and yards (behind the sails)
      const masts = [[-170, -520, 150], [10, -700, 210], [190, -520, 150]];
      for (const [mx, top] of masts) { line(c, [[mx, -60], [mx, top]], 20); line(c, [[mx, -60], [mx, top]], 9, WOOD[2]); }
      line(c, [[-290, -150], [-170, -520], [10, -700], [190, -520], [380, -160]], 4, '#6a4a40'); // stays
      // square sails, with a red stripe; the mizzen is a lateen
      const S = clamp(sails);
      for (const [mx, top, w] of masts.slice(1)) {
        const bel = 34 * S + 6 * Math.sin(t * 3 + mx);
        line(c, [[mx - w / 2 - 10, top + 50], [mx + w / 2 + 10, top + 50]], 12);
        sail(c, mx, top + 50, w, 160 * S + 20, bel, CREAM);
        line(c, [[mx - w / 2 - 10, top + 250], [mx + w / 2 + 10, top + 250]], 12);
        sail(c, mx, top + 250, w * 1.15, 190 * S + 20, bel, CREAM);
        if (S > .5) { line(c, [[mx - w * .45, top + 330], [mx + w * .45, top + 330]], 16, RED); }
      }
      shape(c, [[-170, -500], [-60, -180], [-290, -180]], '#f7ead0', 7); // lateen
      curve(c, [-170, -500], [-175, -330], [-290, -180], 6, '#d8c39a');
      // pennant on the main mast
      const tip = 150;
      c.beginPath(); c.moveTo(10, -700);
      for (let i = 1; i <= 10; i++) c.lineTo(10 - tip * i / 10, -700 + 6 + 10 * Math.sin(t * 6 - i * .7) * i / 10);
      for (let i = 10; i >= 0; i--) c.lineTo(10 - tip * i / 10, -670 - 6 * i / 10 + 10 * Math.sin(t * 6 - i * .7) * i / 10);
      c.closePath(); ink(c, RED, 5);
      oval(c, 10, -708, 12, 12, GOLD, 5);
      // crew heads over the rail (behind the hull top)
      for (let i = 0; i < crew; i++) {
        const hx = -120 + i * 70, hy = -150 + 5 * Math.sin(t * 4 + i);
        oval(c, hx, hy, 22, 24, i % 2 ? '#e0a47a' : SKIN, 5);
        oval(c, hx, hy - 16, 22, 12, i % 3 ? RED : '#4a6aa0', 5);
        const f = faces[i] || 'happy';
        oval(c, hx - 7, hy + 2, 4, f === 'wow' ? 6 : 5, INK); oval(c, hx + 7, hy + 2, 4, f === 'wow' ? 6 : 5, INK);
        if (f === 'wow') oval(c, hx, hy + 14, 5, 6, '#8c2b4a'); else curve(c, [hx - 7, hy + 11], [hx, hy + 16], [hx + 7, hy + 11], 3);
      }
      if (deck) deck(); // someone standing on deck, drawn behind the hull side
      // hull: high stern castle (left), lower bow (right)
      const hull = [[-330, -250], [-250, -250], [-240, -150], [230, -140], [300, -190], [380, -200], [330, -60], [250, 40], [-220, 40], [-300, -40]];
      shape(c, hull, WOOD[0], 10);
      c.save(); path(c, hull, true); c.clip();
      for (let i = 0; i < 6; i++) line(c, [[-340, -100 + i * 26], [400, -120 + i * 26 + 10 * (i > 3)]], 4, WOOD[1]);
      box(c, -340, -132, 760, 16, 0, GOLD, 0);
      c.restore();
      path(c, hull, true); stroke(c, INK, 10);
      for (let i = 0; i < 4; i++) oval(c, -150 + i * 100, -95, 12, 12, '#4a2a22', 4); // portholes
      box(c, -320, -290, 80, 44, 8, WOOD[2], 7); // stern lantern deck
      oval(c, -280, -312, 16, 20, GOLD, 5);
      if (label) at(c, -40, -62, 0, o.flip ? -1 : 1, 1, () => text(c, label, 0, 0, 46, { fill: CREAM, lw: 9 }));
    });
  });
}

// ---------- land ----------
export function island(c, x, y, s = 1, t = 0) { // a volcanic island with palms and white houses (Cape Verde style, generic)
  at(c, x, y, 0, s, s, () => {
    round(c, [[-420, 0], [-300, -120], [-120, -330], [30, -380], [160, -250], [330, -110], [440, 0]], '#c98d5a', 9);
    round(c, [[-260, -60], [-100, -230], [40, -290], [150, -190], [260, -60], [0, -20]], '#a8764a', 0);
    shape(c, [[-30, -370], [30, -385], [70, -330], [-60, -330]], '#8a5a3c', 6); // crater rim
    shape(c, [[-440, 0], [460, 0], [420, 40], [-400, 40]], '#f0d49a', 7); // beach
    for (const [hx, hy] of [[-200, -40], [-120, -60], [210, -50]]) { // houses
      box(c, hx - 34, hy - 40, 68, 46, 4, '#fbf3e4', 6); shape(c, [[hx - 42, hy - 40], [hx, hy - 72], [hx + 42, hy - 40]], RED, 6); box(c, hx - 8, hy - 20, 16, 26, 3, '#7f4a30', 0);
    }
    for (const [px, ph, ph2] of [[-320, 190, 0], [320, 220, 1], [80, 170, 2]]) { // palms
      const sw = 6 * Math.sin(t * 1.5 + ph2);
      curve(c, [px, 0], [px + 10, -ph / 2], [px + sw, -ph], 20, INK); curve(c, [px, 0], [px + 10, -ph / 2], [px + sw, -ph], 10, '#a8764a');
      for (let i = 0; i < 5; i++) { const a = -Math.PI + i / 4 * Math.PI, r = 90; curve(c, [px + sw, -ph], [px + sw + Math.cos(a) * r * .6, -ph - 40], [px + sw + Math.cos(a) * r, -ph + Math.sin(a) * r * .2 + 40], 14, '#5aa060'); }
    }
  });
}

// ---------- people: one generic early-16th-century figure, costumed ----------
// Origin at the feet; about 620 tall at s=1. Poses (0..1): write, point, shout, cheer, hold, shrug, nod.
const LOOK = {
  pigafetta: { coat: '#3f7a5c', coat2: '#2c5a44', sleeve: '#e0b04a', hose: '#7a3a3a', hat: 'cap', hatCol: '#2b2233', hair: '#5a3a2a', beard: 0, skin: SKIN },
  elcano: { coat: '#9a3e34', coat2: '#6e2a24', sleeve: '#e9d7b0', hose: '#3a3a5a', hat: 'cap', hatCol: '#1f1a26', hair: '#3a2620', beard: 1, skin: '#e8b48c' },
  islander: { coat: '#7a5a3c', coat2: '#5e4430', sleeve: '#f4ecd8', hose: '#5a6a7a', hat: 'brim', hatCol: '#e6c27a', hair: '#2a1a16', beard: 2, skin: '#c98a62' },
  martyr: { coat: '#3a2f4a', coat2: '#2a2236', sleeve: '#3a2f4a', hose: '#3a2f4a', hat: 'soft', hatCol: '#b53a3a', hair: '#d8d0c4', beard: 0, skin: '#f3cba6', robe: 1 },
  sailor: { coat: '#f4ecd8', coat2: '#d8ccb0', sleeve: '#f4ecd8', hose: '#5a7aa0', hat: 'beanie', hatCol: RED, hair: '#3a2620', beard: 3, skin: '#d99a6c' },
  fogg: { coat: '#2a2a36', coat2: '#1a1a24', sleeve: '#2a2a36', hose: '#8a8a96', hat: 'top', hatCol: '#1e1e28', hair: '#b8763a', beard: 4, skin: '#f3cba6' },
};
export function person(c, o = {}) {
  const { t = 0, kind = 'pigafetta', mood = 'happy', look = 0, write = 0, point = 0, shout = 0, cheer = 0, hold = 0, shrug = 0, nod = 0, walk = 0, prop = null } = o;
  const L = LOOK[kind];
  figure(c, o, () => {
    shadow(c, 0, 4, 120, .24);
    const sw = Math.sin(walk * TAU), bob = walk ? Math.abs(Math.cos(walk * TAU)) * 6 : 0;
    if (!L.robe) for (const side of [-1, 1]) { // legs in hose, soft shoes
      const kx = side * 28 + sw * 18 * side * (walk ? 1 : 0);
      limb(c, [[side * 30, -190], [kx, -100], [kx + 4, -24]], 32, L.hose);
      box(c, kx - 30, -32, 72, 32, 14, kind === 'sailor' ? '#d99a6c' : '#3a2620', 6);
    } else for (const side of [-1, 1]) box(c, side * 40 - 34, -30, 68, 30, 14, '#2a1a16', 6);
    at(c, 0, -bob, 0, 1, 1, () => {
      const pose = side => {
        let e = [side * 96, -300], h = [side * 104, -215];
        const aim = (te, th, w) => { if (w > 0) { e = between(e, te, w); h = between(h, th, w); } };
        if (side === 1) { aim([140, -330], [120, -290], write); aim([160, -420], [260, -500], point); aim([90, -400], [40, -480], shout); aim([150, -470], [170, -600], cheer); aim([110, -340], [60, -330], hold); aim([150, -330], [170, -380], shrug); }
        else { aim([-90, -400], [-40, -480], shout); aim([-150, -470], [-170, -600], cheer); aim([-120, -330], [-40, -320], hold); aim([-150, -330], [-170, -380], shrug); }
        return [e, h];
      };
      const back = pose(-1), front = pose(1);
      const arm = (side, [e, h]) => { limb(c, [[side * 72, -410], e, h], 38, L.sleeve === L.coat ? L.coat : L.sleeve); oval(c, h[0], h[1], 22, 22, L.skin, 6); };
      arm(-1, back);
      // body: doublet with a short skirt, or a long robe
      if (L.robe) round(c, [[-84, -440], [-30, -462], [30, -462], [84, -440], [110, -250], [130, -30], [0, -20], [-130, -30], [-110, -250]], L.coat, 10);
      else {
        round(c, [[-86, -440], [-30, -462], [30, -462], [86, -440], [96, -300], [120, -190], [0, -176], [-120, -190], [-96, -300]], L.coat, 10);
        line(c, [[-96, -270], [96, -270]], 8, L.coat2);
        if (kind === 'fogg') { shape(c, [[-30, -460], [30, -460], [10, -300], [-10, -300]], '#f4ecd8', 5); shape(c, [[-12, -452], [12, -452], [6, -410], [-6, -410]], RED, 4); }
        else for (let i = 0; i < 5; i++) oval(c, 0, -430 + i * 34, 7, 7, GOLD, 4);
        if (kind === 'fogg') { line(c, [[20, -330], [70, -310]], 5, GOLD); oval(c, 74, -306, 10, 10, GOLD, 4); }
      }
      if (kind !== 'fogg' && kind !== 'sailor') shape(c, [[-34, -462], [34, -462], [24, -436], [-24, -436]], '#fffaf0', 6); // white shirt collar
      // head
      at(c, 0, -540, .04 * Math.sin(t * 1.6) + nod * .12 * Math.sin(t * 9), 1, 1, () => {
        if (L.hair && L.hat !== 'top') round(c, [[-80, -10], [-76, -60], [-40, -88], [40, -88], [76, -60], [80, -10], [70, 40], [-70, 40]], L.hair, 8);
        oval(c, 0, 0, 72, 80, L.skin, 9);
        if (L.beard === 1) round(c, [[-66, 10], [-50, 70], [0, 96], [50, 70], [66, 10], [30, 44], [-30, 44]], L.hair, 7);
        if (L.beard === 2) round(c, [[-60, 30], [-40, 80], [0, 92], [40, 80], [60, 30], [0, 54]], L.hair, 7);
        if (L.beard === 3) for (let i = 0; i < 9; i++) oval(c, -40 + i * 10, 56 + 8 * Math.sin(i), 3, 3, '#6a4a3a');
        if (L.beard === 4) { shape(c, [[-72, -10], [-62, -10], [-56, 40], [-70, 40]], L.hair, 5); shape(c, [[72, -10], [62, -10], [56, 40], [70, 40]], L.hair, 5); }
        const fx = look * 12;
        for (const ex of [-26, 26]) { oval(c, fx + ex, -6, 12, mood === 'wow' ? 17 : 15, CREAM, 4); oval(c, fx + ex + look * 3, -4, 6, 9, INK); }
        const brow = mood === 'grumpy' ? 8 : mood === 'wow' ? -10 : 0;
        line(c, [[fx - 42, -34 + (mood === 'grumpy' ? -6 : 0) + brow * .2], [fx - 14, -36 + brow]], 6); line(c, [[fx + 14, -36 + brow], [fx + 42, -34 + (mood === 'grumpy' ? -6 : 0) + brow * .2]], 6);
        curve(c, [fx - 2, 2], [fx + 10, 22], [fx - 8, 26], 5);
        if (mood === 'happy') { c.beginPath(); c.moveTo(fx - 22, 42); c.quadraticCurveTo(fx, 62, fx + 22, 42); c.closePath(); ink(c, '#a84a5a', 5); }
        else if (mood === 'wow') oval(c, fx, 52, 11, 15, '#8c2b4a', 5);
        else if (mood === 'shout') { const m = .6 + .4 * Math.abs(Math.sin(t * 10)); oval(c, fx, 52, 22, 20 * m, '#8c2b4a', 6); }
        else if (mood === 'grumpy') curve(c, [fx - 18, 54], [fx, 44], [fx + 18, 54], 6);
        else line(c, [[fx - 14, 48], [fx + 14, 48]], 5);
        oval(c, fx - 48, 24, 12, 7, 'rgba(240,110,110,.45)'); oval(c, fx + 48, 24, 12, 7, 'rgba(240,110,110,.45)');
        // hats
        if (L.hat === 'cap') { oval(c, 6, -76, 96, 30, L.hatCol, 8); oval(c, 0, -92, 60, 26, L.hatCol, 7); curve(c, [40, -96], [90, -150], [130, -130], 12, '#fff3d4'); curve(c, [40, -96], [90, -150], [130, -130], 4, INK); }
        if (L.hat === 'brim') { oval(c, 0, -70, 140, 30, L.hatCol, 8); round(c, [[-60, -70], [-50, -130], [50, -130], [60, -70]], L.hatCol, 8); line(c, [[-56, -84], [56, -84]], 8, '#a86a3a'); }
        if (L.hat === 'soft') { round(c, [[-76, -54], [-70, -110], [0, -134], [70, -110], [76, -54]], L.hatCol, 8); }
        if (L.hat === 'beanie') { round(c, [[-74, -40], [-60, -100], [10, -120], [80, -80], [74, -40]], L.hatCol, 8); }
        if (L.hat === 'top') { box(c, -56, -210, 112, 140, 10, L.hatCol, 8); oval(c, 0, -70, 100, 20, L.hatCol, 8); box(c, -56, -100, 112, 18, 0, '#6a2a3a', 0); }
      });
      arm(1, front);
      if (prop) prop(front[1]);
    });
  });
}
export const quill = (c, [x, y], t = 0) => at(c, x, y, -.7 + .1 * Math.sin(t * 12), 1, 1, () => { shape(c, [[0, 0], [10, -120], [30, -150], [20, -60]], '#fffaf0', 5); line(c, [[0, 0], [16, -120]], 3); });

// ---------- the diary: an open book, two pages of day names ----------
// left/right: arrays of lines. crossed: how many lines get a tick. hi: index of a highlighted line on the right page.
export function diary(c, x, y, s, o = {}) {
  const { left = [], right = [], crossed = 0, rot = 0, hi = -1, hiCol = GOLD, title = '' } = o;
  at(c, x, y, rot, s, s, () => {
    box(c, -330, -230, 660, 460, 26, '#7a3a2a', 10);
    for (const side of [-1, 1]) {
      const px = side < 0 ? -310 : 6;
      c.beginPath(); c.roundRect(px, -212, 304, 424, 10); ink(c, '#fbf1dc', 6);
      for (let i = 0; i < 7; i++) line(c, [[px + 24, -150 + i * 54], [px + 280, -150 + i * 54]], 2, '#e2d2b0');
    }
    line(c, [[0, -214], [0, 214]], 8);
    if (title) text(c, title, -158, -178, 34, { fill: '#7a3a2a', lw: 0 });
    left.forEach((s2, i) => {
      text(c, s2, -158, -140 + i * 52, 38, { fill: INK, lw: 0 });
      if (i < crossed) line(c, [[-288, -140 + i * 52], [-30, -146 + i * 52]], 6, 'rgba(52,18,47,.7)');
    });
    right.forEach((s2, i) => {
      if (i === hi) box(c, 22, -168 + i * 52, 272, 56, 12, hiCol, 0);
      text(c, s2, 158, -140 + i * 52, i === hi ? 44 : 38, { fill: INK, lw: 0 });
    });
  });
}

// ---------- a wall calendar page (tear-off). drop: 0..1 the top page falling away to show `under`. ----------
export function calendar(c, x, y, s, top, big, o = {}) {
  const { drop = 0, under = null, rot = 0, bigSize = 92, head = '#e0574f' } = o;
  const page = (tp, bg, k) => {
    box(c, -170, -170, 340, 340, 22, CREAM, 10);
    c.save(); c.beginPath(); c.roundRect(-170, -170, 340, 90, [22, 22, 0, 0]); c.fillStyle = head; c.fill(); c.restore();
    line(c, [[-170, -80], [170, -80]], 8);
    text(c, tp, 0, -124, 50, { fill: CREAM, lw: 8 });
    text(c, bg, 0, 40, bigSize, { fill: INK, lw: 0 });
    void k;
  };
  at(c, x, y, rot, s, s, () => {
    if (under) page(under[0], under[1]);
    if (drop < 1) at(c, 0, -170 + 500 * drop * drop, drop * .8, 1, 1 - drop * .2, () => at(c, 0, 170, 0, 1, 1, () => page(top, big)));
    for (const rx of [-90, 90]) box(c, rx - 10, -196, 20, 52, 8, '#8f8a86', 6);
  });
}

// ---------- the sun with a face; legs:0..1 shows little running legs ----------
export function sunFace(c, x, y, r, t = 0, o = {}) {
  const { mood = 'happy', legs = 0, look = 0, glow = 1 } = o;
  if (glow > 0) { const g = c.createRadialGradient(x, y, r * .6, x, y, r * 2.6); g.addColorStop(0, `rgba(255,236,160,${.5 * glow})`); g.addColorStop(1, 'rgba(255,236,160,0)'); c.fillStyle = g; c.fillRect(x - r * 3, y - r * 3, r * 6, r * 6); }
  if (legs > 0) for (const side of [-1, 1]) { // running legs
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
  else if (mood === 'cheeky') { curve(c, [fx - r * .3, y + r * .3], [fx + r * .1, y + r * .5], [fx + r * .32, y + r * .22], Math.max(4, r * .06)); }
  else oval(c, fx, y + r * .38, r * .12, r * .15, '#c8503a', 4);
  oval(c, fx - r * .55, y + r * .22, r * .14, r * .08, 'rgba(240,110,90,.5)'); oval(c, fx + r * .55, y + r * .22, r * .14, r * .08, 'rgba(240,110,90,.5)');
}

// ---------- the globe seen from above the North Pole (simplified, not to scale) ----------
// spin: rotation of the map. ship: 0..1 progress of a westward loop (drawn clockwise on screen) from angle a0.
// sunA: angle of the sun around the globe; the far half is in night.
export function globe(c, x, y, r, t = 0, o = {}) {
  const { spin = 0, ship = -1, a0 = Math.PI / 2, sunA = null, trail = 1, home = 'España' } = o;
  oval(c, x, y, r, r, SEA, 12);
  c.save(); ell(c, x, y, r - 6, r - 6); c.clip();
  const lands = [[.2, .55, .22], [1.2, .7, .3], [2.2, .6, .26], [3.4, .62, .3], [4.6, .5, .2], [5.4, .72, .22]];
  lands.forEach(([a, d, sz], i) => {
    const aa = a + spin, cx = x + Math.cos(aa) * r * d, cy = y + Math.sin(aa) * r * d;
    const pts = Array.from({ length: 9 }, (_, k) => { const b = k / 9 * TAU, q = r * sz * (.6 + .5 * hash(i * 17 + k)); return [cx + Math.cos(b) * q, cy + Math.sin(b) * q * .8]; });
    round(c, pts, i % 2 ? '#8cc47a' : '#a8d48a', 6);
  });
  oval(c, x, y, r * .16, r * .16, '#f4fbff', 5); // polar ice
  for (let i = 1; i <= 2; i++) { ell(c, x, y, r * i / 3, r * i / 3); c.setLineDash([10, 14]); stroke(c, 'rgba(255,255,255,.35)', 4); c.setLineDash([]); }
  if (sunA !== null) { // night half, away from the sun
    c.beginPath(); c.arc(x, y, r, sunA + Math.PI / 2, sunA + Math.PI * 1.5); c.closePath(); c.fillStyle = 'rgba(20,20,60,.45)'; c.fill();
  }
  c.restore();
  ell(c, x, y, r, r); stroke(c, INK, 12);
  if (ship >= 0) {
    const R = r * .78, a1 = a0 + TAU * clamp(ship);
    if (trail && ship > 0) { c.beginPath(); c.arc(x, y, R, a0, a1); c.setLineDash([22, 16]); stroke(c, INK, 14); stroke(c, '#fff3d4', 7); c.setLineDash([]); }
    // home marker
    const hx = x + Math.cos(a0) * R, hy = y + Math.sin(a0) * R;
    oval(c, hx, hy, 18, 18, RED, 6);
    if (home) text(c, home, hx - Math.cos(a0) * 70, hy - Math.sin(a0) * 70, 40, { fill: CREAM, lw: 8 });
    const sx = x + Math.cos(a1) * R, sy = y + Math.sin(a1) * R;
    at(c, sx, sy, a1 + Math.PI / 2, .3, .3, () => nao(c, { t, x: 0, y: 0 }));
  }
}

// ---------- sunrise tallies: a board with a label and a row of little suns ----------
// n: how many suns are shown (can be fractional: the last one pops in). slots: total slots. missing: show the last slot empty.
export function tally(c, x, y, label, n, slots, o = {}) {
  const { s = 1, missing = 0, col = '#5c86b8', t = 0 } = o;
  at(c, x, y, o.rot ?? 0, s, s, () => {
    const w = 120 + slots * 78;
    box(c, -w / 2, -110, w, 220, 26, col, 10);
    text(c, label, -w / 2 + 30, -62, 50, { fill: CREAM, lw: 9, align: 'left' });
    for (let i = 0; i < slots; i++) {
      const sx = -w / 2 + 90 + i * 78, sy = 34, k = clamp(n - i);
      if (k > 0) { const sc = k < 1 ? 1.2 * Math.sin(k * Math.PI * .5) : 1; at(c, sx, sy, 0, sc, sc, () => sunFace(c, 0, 0, 28, t + i, { glow: 0, mood: 'happy' })); }
      else { ell(c, sx, sy, 30, 30); c.setLineDash([8, 8]); stroke(c, 'rgba(255,245,220,.7)', 5); c.setLineDash([]); }
    }
    if (missing > 0) { const sx = -w / 2 + 90 + (slots - 1) * 78; text(c, '?', sx, 36, 56, { fill: CREAM, lw: 9, s: missing }); }
  });
}

// ---------- an analog clock; minutes past six for the hands ----------
export function clock(c, x, y, r, minutes, o = {}) {
  at(c, x, y, o.rot ?? 0, 1, 1, () => {
    oval(c, 0, 0, r, r, CREAM, 10);
    for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; line(c, [[Math.cos(a) * r * .78, Math.sin(a) * r * .78], [Math.cos(a) * r * .9, Math.sin(a) * r * .9]], 6); }
    const mA = (minutes / 60) * TAU - Math.PI / 2, hA = ((6 + minutes / 60) / 12) * TAU - Math.PI / 2;
    line(c, [[0, 0], [Math.cos(hA) * r * .5, Math.sin(hA) * r * .5]], 14);
    line(c, [[0, 0], [Math.cos(mA) * r * .78, Math.sin(mA) * r * .78]], 9, RED);
    oval(c, 0, 0, 10, 10, INK);
  });
}

// ---------- a modern cartoon plane (no airline), nose to the left when flip:false ----------
export function plane(c, o = {}) {
  const { t = 0 } = o;
  figure(c, o, () => {
    shape(c, [[30, 0], [140, -110], [190, -110], [120, 0]], '#d8dde6', 7); // tail fin
    round(c, [[-230, 10], [-200, -36], [-60, -44], [180, -40], [200, 0], [180, 34], [-60, 40], [-200, 34]], '#f4f6fa', 9);
    shape(c, [[-60, 0], [60, 0], [-20, 150], [-90, 150]], '#d8dde6', 8); // wing
    for (let i = 0; i < 6; i++) oval(c, -140 + i * 46, -10, 12, 12, '#7cc8e8', 4);
    box(c, -228, -14, 40, 24, 10, '#7cc8e8', 5);
    line(c, [[-200, 24], [170, 20]], 8, RED);
    void t;
  });
}

// ---------- a stylised Pacific: Asia and Australia on the left, the Americas on the right ----------
export function pacific(c, t = 0, o = {}) {
  const { line: show = 1, y0 = 120, y1 = 1300 } = o;
  const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, '#5cc0d6'); g.addColorStop(1, '#2a8ab0');
  c.fillStyle = g; c.fillRect(0, 0, W, H);
  for (let i = 0; i < 40; i++) { const x = W * hash(i * 3 + 1), y = lerp(y0, y1, hash(i * 3 + 2)) + 6 * Math.sin(t * 2 + i); curve(c, [x - 20, y], [x, y - 10], [x + 20, y], 4, 'rgba(230,250,255,.5)'); }
  round(c, [[-60, y0 - 40], [200, y0 - 30], [250, 260], [180, 420], [220, 560], [120, 700], [-60, 740]], '#a8d48a', 9); // Asia
  round(c, [[40, 960], [220, 930], [300, 1040], [260, 1180], [100, 1200], [20, 1100]], '#c9b06a', 9); // Australia
  round(c, [[W + 60, y0 - 40], [860, y0 - 20], [820, 260], [900, 460], [960, 640], [920, 820], [990, 1000], [1020, 1250], [W + 60, 1300]], '#a8d48a', 9); // Americas
  for (const [ix, iy, r] of [[420, 820, 18], [480, 870, 12], [600, 980, 16], [380, 520, 10]]) oval(c, ix, iy, r, r * .7, '#f0d49a', 5);
  if (show > 0) { // the date line, with its famous jog
    const pts = [[560, y0], [560, 380], [600, 440], [600, 700], [540, 760], [540, 1000], [580, 1060], [580, y1]];
    c.save(); c.globalAlpha = clamp(show);
    path(c, pts); c.setLineDash([30, 22]); stroke(c, INK, 18); stroke(c, GOLD, 9); c.setLineDash([]);
    c.restore();
  }
}
