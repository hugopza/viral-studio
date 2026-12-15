// "Las palomas que oyeron el Big Bang": choreography. Every action is keyed to a spoken word from timing.json.
// Scientists are generic cartoons, not likenesses. The pigeons are moved in a crate, never harmed.
import * as E from '/src/stage/engine.js';
import { crate, holmdel, hornAntenna, medal, pigeon, receiver, scientist, universe } from '/videos/palomas-big-bang/cast.js';
const { clamp, lerp, inv, ease, tween, keys, ring, hash, camera, world, at, ell, ink, text, shadow, INK, W, H, CX, TAU } = E;
const CREAM = '#fff3d4', GOLD = '#ffcb68', RED = '#e0574f', POOP = '#fbefcf';

// ---------- small helpers drawn here ----------
const pop = (t, a, d = .3) => ease.back(inv(a, a + d, t));
const flash = (c, t, a, d = .25) => { const k = 1 - inv(a, a + d, t); if (t >= a && k > 0) { c.fillStyle = `rgba(255,250,235,${k})`; c.fillRect(0, 0, W, H); } };
const big = (c, s, x, y, size, k, o = {}) => { if (k > 0) text(c, s, x, y, size, { s: k, fill: GOLD, lw: size * .16, ...o }); };
function tag(c, s, k, y = 150, fill = GOLD, size = 62) { // rounded label near the top of the frame
  if (k <= 0) return;
  c.font = `${size}px Lilita`; const w = c.measureText(s).width + 90;
  at(c, CX, y, -.03, k * .9, k * .9, () => { c.beginPath(); c.roundRect(-w / 2, -size * .9, w, size * 1.8, size * .9); ink(c, fill, 10); text(c, s, 0, 2, size, { lw: 0, fill: INK }); });
}
function mix(a, b, k) {
  const ch = i => Math.round(lerp(parseInt(a.slice(i, i + 2), 16), parseInt(b.slice(i, i + 2), 16), clamp(k)));
  return `rgb(${ch(1)},${ch(3)},${ch(5)})`;
}
function splat(c, x, y, s, fill = POOP, seed = 1) { // a cartoon dropping, seen from the side
  at(c, x, y, 0, s, s, () => {
    c.beginPath();
    for (let i = 0; i <= 14; i++) {
      const a = Math.PI + i / 14 * Math.PI, r = 60 + 16 * hash(seed + i) * (i % 2 ? 1 : .4);
      const px = Math.cos(a) * r * 1.4, py = Math.sin(a) * r * .55;
      i ? c.lineTo(px, py) : c.moveTo(px, py);
    }
    c.closePath(); ink(c, fill, 7);
    ell(c, -18, -40, 26, 22); ink(c, fill, 7);
    ell(c, -25, -48, 7, 5); c.fillStyle = 'rgba(255,255,255,.75)'; c.fill();
  });
}
function noise(c, x, y, w, h, amt, t, col = '#fff6cf') { // the hiss: jittery scribbles that re-draw 15 times a second
  if (amt <= 0) return;
  const f = Math.floor(t * 15);
  c.save(); c.lineCap = c.lineJoin = 'round';
  for (let i = 0; i < Math.round(4 + 10 * amt); i++) {
    const cx = x + (hash(f * 13 + i * 7) - .5) * w, cy = y + (hash(f * 17 + i * 11) - .5) * h, len = 40 + 50 * hash(i * 3 + f);
    c.beginPath();
    for (let j = 0; j <= 6; j++) c.lineTo(cx - len / 2 + j * len / 6, cy + (j % 2 ? -1 : 1) * 10 * amt * (.5 + hash(f + i + j)));
    c.globalAlpha = clamp(amt); c.lineWidth = 11; c.strokeStyle = INK; c.stroke(); c.lineWidth = 5; c.strokeStyle = col; c.stroke();
  }
  c.restore();
}
function shh(c, x, y, size, amt, t, rot = -.06) { // jittery onomatopoeia for the hiss
  if (amt <= 0) return;
  const f = Math.floor(t * 15);
  text(c, 'SSSHHH', x + (hash(f) - .5) * 8 * amt, y + (hash(f + 3) - .5) * 8 * amt, size, { s: amt, fill: CREAM, rot });
}
function cross(c, x, y, r, k) { // red X drawn stroke by stroke
  if (k <= 0) return;
  c.save(); c.lineCap = 'round';
  const seg = (a, b, kk) => { if (kk <= 0) return; c.beginPath(); c.moveTo(...a); c.lineTo(lerp(a[0], b[0], kk), lerp(a[1], b[1], kk));
    c.lineWidth = 40; c.strokeStyle = INK; c.stroke(); c.lineWidth = 24; c.strokeStyle = RED; c.stroke(); };
  seg([x - r, y - r], [x + r, y + r], clamp(k * 2)); seg([x + r, y - r], [x - r, y + r], clamp(k * 2 - 1));
  c.restore();
}
function card(c, x, y, r, k, draw, bg = '#cfe3e6') { // circular vignette that pops in
  if (k <= 0) return;
  at(c, x, y, 0, k, k, () => {
    ell(c, 0, 0, r); ink(c, bg, 12);
    c.save(); ell(c, 0, 0, r - 6); c.clip(); draw(); c.restore();
    ell(c, 0, 0, r); c.lineWidth = 12; c.strokeStyle = INK; c.stroke();
  });
}
function skyline(c) { // generic city silhouette, local origin at street level
  const b = [[-150, 90, 180], [-112, 60, 250], [-66, 70, 150], [-20, 46, 330], [16, 64, 210], [70, 52, 270], [112, 60, 140]];
  for (const [x, w, h] of b) { c.beginPath(); c.rect(x - w / 2, -h, w, h); ink(c, '#5f6e8c', 6);
    for (let r = 0; r < Math.floor(h / 34); r++) for (let q = 0; q < 2; q++) { c.fillStyle = hash(x + r * 7 + q) > .45 ? '#ffd98a' : '#46536d'; c.fillRect(x - w / 2 + 10 + q * (w / 2 - 6), -h + 14 + r * 34, w / 2 - 20, 14); } }
  c.beginPath(); c.moveTo(-20, -330); c.lineTo(-20, -380); c.lineWidth = 8; c.strokeStyle = INK; c.stroke();
}
function galaxy(c, r, t) { // a spiral of dots
  const g = c.createRadialGradient(0, 0, 0, 0, 0, r * .45); g.addColorStop(0, '#fff3c4'); g.addColorStop(1, 'rgba(255,220,160,0)');
  c.fillStyle = g; c.fillRect(-r, -r, 2 * r, 2 * r);
  for (let i = 0; i < 140; i++) {
    const arm = i % 2, d = (i / 140) * r * .95, a = arm * Math.PI + d * .035 + t * .4 + (hash(i) - .5) * .5;
    ell(c, Math.cos(a) * d, Math.sin(a) * d * .55, 3 + 4 * hash(i + 9)); c.fillStyle = hash(i + 4) > .5 ? '#ffe6b0' : '#b9c8ff'; c.fill();
  }
}
function lab(c) { // plain lab wall and floor, used for receiver close-ups
  c.fillStyle = '#b7c3b0'; c.fillRect(0, 0, W, H);
  c.fillStyle = '#a4b09d'; c.fillRect(0, 380, W, 760);
  c.fillStyle = '#89988e'; c.fillRect(0, 1130, W, 12);
  c.fillStyle = '#c9bea5'; c.fillRect(0, 1142, W, H);
}
function campus(c, t, chalk = 0) { // Princeton: a brick wall, a chalkboard, a wooden floor
  c.fillStyle = '#c78a6a'; c.fillRect(0, 0, W, H);
  c.strokeStyle = 'rgba(110,50,40,.35)'; c.lineWidth = 4;
  for (let y = 40; y < 1140; y += 46) { c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke();
    for (let x = ((y / 46) % 2) * 60; x < W; x += 120) { c.beginPath(); c.moveTo(x, y); c.lineTo(x, y + 46); c.stroke(); } }
  c.beginPath(); c.roundRect(120, 330, 840, 420, 14); ink(c, '#8a5a3c', 10);
  c.beginPath(); c.roundRect(145, 355, 790, 370, 6); ink(c, '#2f4a42', 6);
  if (chalk > 0) { // a chalk sketch of an expanding universe: dot, rings, question mark
    c.save(); c.globalAlpha = clamp(chalk); c.strokeStyle = '#eef2e6'; c.lineWidth = 7; c.lineCap = 'round';
    ell(c, 400, 540, 10); c.fillStyle = '#eef2e6'; c.fill();
    for (let i = 1; i <= 3; i++) { c.beginPath(); c.arc(400, 540, 45 * i * clamp(chalk * 3 - i + 1), 0, TAU); c.stroke(); }
    if (chalk > .7) text(c, '?', 700, 540, 190, { fill: '#eef2e6', lw: 0, s: ease.back(inv(.7, 1, chalk)) });
    c.restore();
  }
  c.fillStyle = '#9a6b4c'; c.fillRect(0, 1130, W, H);
  c.strokeStyle = 'rgba(60,30,30,.3)'; for (let y = 1180; y < H; y += 70) { c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); }
}
function sparkles(c, x, y, r, t, t0, n = 10, col = '#fff3b0') {
  if (t < t0) return;
  for (let i = 0; i < n; i++) {
    const ph = ((t - t0) * 1.3 + hash(i)) % 1, a = hash(i + 5) * TAU, d = r * (.4 + .6 * hash(i + 2));
    const px = x + Math.cos(a) * d, py = y + Math.sin(a) * d * .8, s = 18 * Math.sin(ph * Math.PI);
    if (s < 1) continue;
    c.beginPath(); c.moveTo(px, py - s); c.lineTo(px + s * .25, py - s * .25); c.lineTo(px + s, py); c.lineTo(px + s * .25, py + s * .25);
    c.lineTo(px, py + s); c.lineTo(px - s * .25, py + s * .25); c.lineTo(px - s, py); c.lineTo(px - s * .25, py - s * .25); c.closePath();
    c.fillStyle = col; c.fill();
  }
}

export function create(T) {
  const when = (line, word, edge = 'start') => { // a misspelt cue must fail loudly, not drift
    const n = s => s.toLowerCase().replace(/[^a-záéíóúñü0-9]/g, ''), w = T.words.find(x => x.line === line && n(x.w) === word);
    if (!w) throw new Error(`cue not found: ${line}/${word}`);
    return w[edge];
  };
  const L = Object.fromEntries(T.lines.map(l => [l.id, l])), cut = id => L[id].start - .14;
  const duration = Math.round((L.final.end + 1.1) * 30) / 30;
  const k = {
    limpiaron: when('hook', 'limpiaron'), caca0: when('hook', 'caca'), eco: when('hook', 'eco'), big: when('hook', 'big'),
    antena: when('antena', 'antena'), gigante: when('antena', 'gigante'), bocina: when('antena', 'bocina'), oian: when('antena', 'oían'), ruido0: when('antena', 'ruido'), noiba: when('antena', 'no'),
    partes: when('todas', 'partes'), igual: when('todas', 'igual'), direcciones: when('todas', 'direcciones'), estaciones: when('todas', 'estaciones'),
    nueva: when('descartes', 'nueva'), no: when('descartes', 'no'), ni1: T.words.filter(x => x.line === 'descartes' && x.w === 'Ni')[0].start,
    ni2: T.words.filter(x => x.line === 'descartes' && x.w === 'Ni')[1].start, galaxia: when('descartes', 'galaxia'), propia: when('descartes', 'propia'),
    miraron: when('palomas', 'miraron'), dentro: when('palomas', 'dentro'), dos: when('palomas', 'dos'), vivian: when('palomas', 'vivían'), dejado: when('palomas', 'dejado'), blanco: when('palomas', 'blanco'),
    sacaron: when('limpieza', 'sacaron'), trampa: when('limpieza', 'trampa'), frotaron: when('limpieza', 'frotaron'), fondo: when('limpieza', 'fondo'),
    ruido1: when('limpieza', 'ruido'), seguia: when('limpieza', 'seguía'), ahi: when('limpieza', 'ahí'),
    princeton: when('princeton', 'princeton'), equipo: when('princeton', 'equipo'), buscar: when('princeton', 'buscar'), resto: when('princeton', 'resto'), bang: when('princeton', 'big'),
    luz: when('luz', 'luz'), universo: when('luz', 'universo'), estirada: when('luz', 'estirada'), microondas: when('luz', 'microondas'),
    nobel: when('final', 'nobel'), bromeo: when('final', 'bromeó'), buscaban: when('final', 'buscaban'), caca1: when('final', 'caca'), oro: when('final', 'oro'),
  };
  k.y2 = T.words.filter(x => x.line === 'limpieza' && /^¿?y$/i.test(x.w)).pop().start; // "¿Y el ruido?"

  // 1a: the horn on its hill, two scientists sweeping, two pigeons on the roof
  function hook(c, t) {
    const cam = camera(-20, -220, lerp(.95, 1.02, tween(t, 0, 1.4)));
    holmdel(c, cam, t);
    world(c, cam, () => {
      hornAntenna(c, { x: -10, y: 40, s: .95, t, rot: .1, dirt: 1, open: .3 });
      pigeon(c, { x: 60, y: -505, s: .42, t, look: 'smug', coo: .6 });
      pigeon(c, { x: 210, y: -560, s: .42, t, variant: 1, flip: true, look: 'happy', peck: .5 });
      const sc = tween(t, k.limpiaron - .1, k.limpiaron + .15);
      scientist(c, { x: -250, y: 170, s: .62, t, scrub: sc, hold: 1 - sc });
      scientist(c, { x: 260, y: 170, s: .6, t, variant: 1, flip: true, scrub: sc, hold: 1 - sc });
    });
  }
  // 1b: punch-in on "caca": the pigeon, the dropping, a broom
  function hookCaca(c, t) {
    const a = k.caca0, cam = camera(40, -60, 1.55 + .04 * ring(t, a, 4, 4));
    holmdel(c, cam, t);
    world(c, cam, () => {
      pigeon(c, { x: 130, y: 120, s: 1.1, t, look: t < k.eco ? 'smug' : 'surprised', coo: t < k.eco ? .5 : 0, nest: true });
      const p = pop(t, a, .25);
      if (p > 0) splat(c, -120, 130, .9 * p, POOP, 3);
      scientist(c, { x: -250, y: 210, s: .8, t, scrub: 1 });
    });
    for (let i = 0; i < 3; i++) { // "eco": rings leaving the pigeon
      const ph = t - k.eco - i * .15; if (ph <= 0) continue;
      c.beginPath(); c.arc(CX + 140, 990, 80 + ph * 500, 0, TAU); c.lineWidth = 9; c.strokeStyle = `rgba(255,246,207,${clamp(1 - ph * 1.6)})`; c.stroke();
    }
  }
  // 1c: BIG BANG
  function hookBang(c, t) {
    const s = ring(t, k.big, 6, 5);
    universe(c, t, { k: 0 });
    for (let i = 0; i < 4; i++) { const ph = t - k.big - i * .12; if (ph > 0) { c.beginPath(); c.arc(CX, 780, ph * 900, 0, TAU); c.lineWidth = 20; c.strokeStyle = `rgba(255,240,180,${clamp(.8 - ph)})`; c.stroke(); } }
    big(c, 'BIG BANG', CX + s * 20, 760, 190, pop(t, k.big, .25), { rot: -.06 + s * .05 });
    flash(c, t, k.big);
  }

  // 2a: the horn at Holmdel, 1964
  function antena(c, t) {
    const cam = camera(0, keys(t, [[cut('antena'), -330], [k.gigante, -300]]), keys(t, [[cut('antena'), 1.25], [k.gigante, .98, ease.out]]));
    holmdel(c, cam, t);
    world(c, cam, () => {
      hornAntenna(c, { x: -20, y: 20, s: .97, t, rot: tween(t, k.antena, k.bocina), glow: tween(t, k.bocina - .2, k.bocina + .2) * .7 });
      scientist(c, { x: -240 + 40 * tween(t, cut('antena'), k.gigante), y: 150, s: .45, t, walk: t < k.gigante ? 1 : 0 });
      scientist(c, { x: -110, y: 150, s: .43, t, variant: 1, flip: true, scratch: tween(t, k.gigante, k.gigante + .4) });
    });
    tag(c, 'Holmdel, Nueva Jersey · 1964', pop(t, cut('antena') + .1), 150, GOLD, 52);
  }
  // 2b: inside the cabin: a hiss that will not go away
  function hiss(c, t) {
    const h = tween(t, k.oian, k.ruido0 + .25);
    lab(c);
    world(c, camera(0, -200, 1.1), () => {
      receiver(c, { x: 150, y: 120, s: 1.35, t, hiss: h });
      scientist(c, { x: -230, y: 210, s: 1.3, t, headphones: 1, scratch: tween(t, k.noiba, k.noiba + .3) });
    });
    noise(c, 700, 470, 420, 160, h, t);
    shh(c, 600, 300, 120, pop(t, k.ruido0, .3), t);
  }

  // 3: from everywhere, every direction, every season
  const SEASONS = [['VERANO', '#ffd27a', .10], ['OTOÑO', '#e0894c', .18], ['INVIERNO', '#e8f2ff', .35], ['PRIMAVERA', '#f6a7c8', .15]];
  function todas(c, t) {
    const cam = camera(0, -300, .9);
    const sAt = k.estaciones - .45, si = t < sAt ? -1 : Math.min(3, Math.floor((t - sAt) / .38));
    holmdel(c, cam, t);
    if (si >= 0) { c.fillStyle = SEASONS[si][1]; c.globalAlpha = SEASONS[si][2]; c.fillRect(0, 0, W, H); c.globalAlpha = 1; }
    const turn = t < k.igual ? 0 : .5 - .5 * Math.cos((t - k.igual) * 4.2);
    const mouth = [CX + 230 * .9 * (1 - turn * .1), 860 + (-430 + 300) * .9];
    world(c, cam, () => {
      hornAntenna(c, { x: -20, y: 40, s: .97, t, rot: turn });
      scientist(c, { x: -330, y: 170, s: .5, t, headphones: 1 });
      scientist(c, { x: 330, y: 170, s: .48, t, variant: 1, flip: true, scratch: tween(t, k.direcciones, k.direcciones + .4) });
    });
    // noise arriving from all around, converging on the horn
    const arr = tween(t, cut('todas'), k.partes + .2);
    for (let i = 0; i < 12; i++) {
      const a = i / 12 * TAU + .2, ph = ((t * .7 + hash(i)) % 1), d = lerp(620, 150, ph);
      const x = mouth[0] + Math.cos(a) * d, y = mouth[1] + Math.sin(a) * d * .9;
      if (y > 1250) continue;
      at(c, x, y, a + Math.PI, 1, 1, () => {
        c.beginPath(); for (let j = 0; j <= 8; j++) c.lineTo(-30 + j * 12, Math.sin(j * 1.6 + t * 20) * 10);
        c.globalAlpha = arr * Math.sin(ph * Math.PI); c.lineCap = 'round'; c.lineWidth = 12; c.strokeStyle = INK; c.stroke(); c.lineWidth = 6; c.strokeStyle = '#fff6cf'; c.stroke(); c.globalAlpha = 1;
      });
    }
    if (si >= 0) { // season particles: sun glints, leaves, snow, petals
      for (let i = 0; i < 40; i++) {
        const x = (hash(i * 3 + si) * W + Math.sin(t * 2 + i) * 30), y = ((hash(i * 5 + 1) * H + t * (si === 2 ? 160 : 230)) % 1250);
        if (si === 0) continue;
        ell(c, x, y, si === 2 ? 9 : 12, si === 2 ? 9 : 7, t * 3 + i); c.fillStyle = si === 1 ? (i % 2 ? '#d9662f' : '#f0a63c') : si === 2 ? '#ffffff' : '#ffc0d8'; c.fill();
      }
      tag(c, SEASONS[si][0], pop(t, sAt + si * .38, .2), 150, si === 2 ? '#e8f2ff' : SEASONS[si][1], 58);
    } else {
      tag(c, t < k.igual ? 'De todas partes' : 'Todas las direcciones', pop(t, t < k.igual ? k.partes - .1 : k.igual - .05), 150, CREAM, 58);
    }
  }

  // 4: ruled out one by one: the city, the galaxy, the antenna itself
  function descartes(c, t) {
    const cam = camera(0, -230, .78);
    holmdel(c, cam, t);
    world(c, cam, () => {
      hornAntenna(c, { x: -40, y: 160, s: .9, t, rot: keys(t, [[cut('descartes'), 0], [k.nueva, 1], [k.ni1 - .3, 1], [k.ni1, .3], [k.ni2 - .3, .3], [k.ni2, 0]]), glow: .4 });
      scientist(c, { x: -420, y: 300, s: .55, t, headphones: 1, scratch: t > k.ni2 ? tween(t, k.ni2, k.ni2 + .3) : 0 });
      scientist(c, { x: 400, y: 300, s: .52, t, variant: 1, flip: true, scratch: tween(t, k.no, k.no + .3) });
    });
    const R = 150, Y = 430;
    card(c, 200, Y, R, pop(t, k.nueva - .15), () => { c.fillStyle = '#9fc3d6'; c.fillRect(-R, -R, 2 * R, 2 * R); at(c, 0, 110, 0, .6, .6, () => skyline(c)); });
    card(c, 540, Y, R, pop(t, k.ni1 - .4), () => { c.fillStyle = '#1b2244'; c.fillRect(-R, -R, 2 * R, 2 * R); galaxy(c, R, t); }, '#1b2244');
    card(c, 880, Y, R, pop(t, k.ni2 - .35), () => { c.fillStyle = '#cfe3e6'; c.fillRect(-R, -R, 2 * R, 2 * R); hornAntenna(c, { x: -5, y: 105, s: .3, t }); });
    cross(c, 200, Y, 100, tween(t, k.no, k.no + .22, ease.out));
    cross(c, 540, Y, 100, tween(t, k.ni1, k.ni1 + .22, ease.out));
    cross(c, 880, Y, 100, tween(t, k.ni2, k.ni2 + .22, ease.out));
    const lab = (s, x, a) => { const p = pop(t, a); if (p > 0) text(c, s, x, Y + R + 50, 44, { s: p, fill: CREAM, lw: 10 }); };
    lab('Nueva York', 200, k.nueva); lab('la galaxia', 540, k.ni1 - .3); lab('la antena', 880, k.ni2 - .25);
  }

  // 5: look inside: two pigeons nesting, everything white
  function palomas(c, t) {
    const z = keys(t, [[cut('palomas'), 1.0], [k.dentro + .2, 1.75, ease.io]]);
    const cam = camera(lerp(0, 230, tween(t, cut('palomas'), k.dentro + .2)), lerp(-300, -420, tween(t, cut('palomas'), k.dentro + .2)), z);
    const dirt = Math.max(.15 * tween(t, k.vivian, k.dejado), tween(t, k.dejado, k.blanco + .1, ease.out));
    holmdel(c, cam, t);
    world(c, cam, () => {
      hornAntenna(c, { x: -20, y: 40, s: 1, t, rot: .1, open: tween(t, k.miraron, k.dentro + .2), dirt });
      const p1 = pop(t, k.dos - .05, .35), p2 = pop(t, k.dos + .12, .35);
      if (p1 > 0) pigeon(c, { x: 210, y: -300, s: .5 * p1, t, nest: true, look: t > k.blanco ? 'guilty' : 'happy', coo: .6 });
      if (p2 > 0) pigeon(c, { x: 340, y: -315, s: .45 * p2, t, variant: 1, flip: true, look: t > k.blanco ? 'smug' : 'happy', peck: t < k.blanco ? .6 : 0 });
      if (t > k.blanco) for (let i = 0; i < 5; i++) splat(c, 120 + i * 70, -250 + (i % 2) * 22, .32 * pop(t, k.blanco + i * .06, .2), POOP, i * 4);
    });
    if (t > k.blanco) { c.fillStyle = `rgba(255,255,250,${.5 * (1 - inv(k.blanco, k.blanco + .35, t))})`; c.fillRect(0, 0, W, H); }
    big(c, '¡BLANCO!', CX, 330, 150, pop(t, k.blanco, .25), { fill: '#ffffff', rot: -.06 });
  }

  // 6a: a crate trap, then scrubbing
  function limpieza(c, t) {
    const cam = camera(60, -190, 1.18);
    holmdel(c, cam, t);
    const lid = 1 - tween(t, k.trampa + .1, k.trampa + .35);
    world(c, cam, () => {
      hornAntenna(c, { x: -20, y: 40, s: 1, t, rot: .1, open: .5, dirt: 1 });
      const walkIn = tween(t, k.sacaron - .1, k.trampa + .05);
      if (t < k.trampa + .2) {
        pigeon(c, { x: lerp(-20, 260, walkIn), y: 205, s: .62, t, walk: 1, look: 'happy' });
        pigeon(c, { x: lerp(-200, 120, walkIn), y: 215, s: .58, t, variant: 1, walk: 1, look: 'surprised' });
      }
      // once shut, the crate wobbles: the pigeons inside are fine, just offended
      at(c, 380, 235, .05 * ring(t, k.trampa + .4, 3, 2.5), 1, 1, () => crate(c, 0, 0, 1.15, { open: lid }));
      scientist(c, { x: -330, y: 200, s: .85, t, prop: 'crate', hold: 1 - tween(t, k.sacaron, k.sacaron + .3) });
    });
    tag(c, 'Una trampa', pop(t, k.trampa - .1), 150, CREAM, 58);
  }
  function frotar(c, t) {
    const cam = camera(160, -400, 1.45);
    holmdel(c, cam, t);
    const clean = tween(t, k.frotaron, k.fondo + .3);
    world(c, cam, () => {
      hornAntenna(c, { x: -20, y: 40, s: 1, t, rot: .1, open: 1, dirt: 1 - clean });
      scientist(c, { x: 120, y: -150, s: .5, t, scrub: 1 });
      scientist(c, { x: 340, y: -150, s: .48, t, variant: 1, flip: true, scrub: 1 });
    });
    sparkles(c, 720, 520, 260, t, k.fondo, 12);
    tag(c, 'A fondo', pop(t, k.fondo - .1), 150, CREAM, 58);
  }
  // 6b: ...and the hiss is still there
  function sigue(c, t) {
    lab(c);
    const h = tween(t, k.ruido1 - .1, k.ruido1 + .2);
    world(c, camera(0, -200, 1.1), () => {
      receiver(c, { x: 170, y: 120, s: 1.35, t, hiss: h });
      scientist(c, { x: -250, y: 230, s: 1.25, t, headphones: 1, scratch: tween(t, k.seguia, k.seguia + .3) });
      scientist(c, { x: -40, y: 250, s: .9, t, variant: 1, prop: 'broom', hold: 1, scratch: tween(t, k.ahi, k.ahi + .3) });
    });
    noise(c, 720, 470, 440, 170, h, t);
    shh(c, 700, 290, 120, pop(t, k.ruido1, .3), t);
    big(c, '?', 150, 560, 180, pop(t, k.seguia, .3), { fill: CREAM });
    big(c, '?', 380, 640, 140, pop(t, k.seguia + .15, .3), { fill: CREAM, rot: .2 });
  }

  // 7a: meanwhile, at Princeton
  function princeton(c, t) {
    campus(c, t, tween(t, k.buscar - .2, k.buscar + .6));
    world(c, camera(0, -230, 1), () => {
      hornAntenna(c, { x: 320, y: 140, s: .42 * pop(t, k.equipo, .4), t });
      scientist(c, { x: -330, y: 150, s: 1.05, t, variant: 1, scratch: tween(t, k.buscar, k.buscar + .4) });
      scientist(c, { x: -60, y: 170, s: 1.0, t, flip: true, walk: t < k.equipo ? 1 : 0 });
      scientist(c, { x: 160, y: 160, s: .9, t, variant: 1, flip: true, prop: 'crate', hold: 1 });
    });
    tag(c, 'Princeton', pop(t, k.princeton - .1), 150, '#f3e3c3', 64);
  }
  // 7b: the phone call between the two teams
  function call(c, t) {
    const a = k.resto - .3, ringK = Math.sin(t * 40) * (1 - tween(t, a + .5, a + .8));
    c.save(); c.beginPath(); c.rect(0, 0, CX, H); c.clip();
    c.translate(-270, 0); holmdel(c, camera(0, -260, 1), t);
    world(c, camera(0, -260, 1), () => scientist(c, { x: 10, y: 130, s: 1.15, t, variant: 1, prop: 'phone', hold: 1 }));
    c.restore();
    c.save(); c.beginPath(); c.rect(CX, 0, CX, H); c.clip(); c.translate(270, 0);
    c.fillStyle = '#c78a6a'; c.fillRect(0, 0, W, H); c.fillStyle = '#9a6b4c'; c.fillRect(0, 1130, W, H);
    world(c, camera(0, -260, 1), () => scientist(c, { x: -10, y: 130, s: 1.15, t, flip: true, prop: 'phone', hold: 1 }));
    c.restore();
    c.fillStyle = INK; c.fillRect(CX - 7, 0, 14, H);
    text(c, 'Holmdel', 270, 170, 54, { fill: CREAM, lw: 11 });
    text(c, 'Princeton', 810, 170, 54, { fill: '#f3e3c3', lw: 11 });
    big(c, '¡RIIING!', CX + ringK * 8, 330, 110, pop(t, a, .25), { rot: -.05 });
  }

  // 8: the oldest light, stretched into microwaves
  function luz(c, t) {
    const kk = tween(t, k.luz, k.microondas + .4);
    universe(c, t, { k: kk });
    tag(c, 'la luz más antigua', pop(t, k.luz - .1), 150, GOLD, 60);
    const m = pop(t, k.microondas - .05);
    if (m > 0) text(c, 'microondas', CX, 330, 84, { s: m, fill: '#a9e3ee', lw: 14, rot: -.03 });
    const up = tween(t, k.estirada, k.estirada + .5, ease.out);
    if (up > 0) hornAntenna(c, { x: 420, y: H + 300 - 340 * up, s: .6, t, rot: .2, glow: up });
  }

  // 9a: Nobel at night
  function final(c, t) {
    const cam = camera(0, -192, 1.02);
    holmdel(c, cam, t, { night: .93 });
    world(c, cam, () => {
      scientist(c, { x: -248, y: 220, s: .9, t, cheer: tween(t, k.nobel, k.nobel + .3) });
      scientist(c, { x: 251, y: 220, s: .92, t, variant: 1, flip: true, cheer: tween(t, k.nobel, k.nobel + .3) });
      pigeon(c, { x: -71, y: 250, s: .6, t, look: 'smug', coo: 1 });
      pigeon(c, { x: 81, y: 252, s: .58, t, variant: 1, flip: true, look: 'happy', coo: .8 });
    });
    const d = tween(t, k.nobel - .25, k.nobel + .15, ease.out);
    if (d > 0) medal(c, CX, lerp(-300, 760, d) + 14 * ring(t, k.nobel + .15, 3, 4), 1.9, t);
    tag(c, 'Nobel 1978', pop(t, k.nobel), 150, GOLD, 64);
  }
  // 9b: payoff: caca -> oro
  function oro(c, t) {
    const cam = camera(0, -150, 1.3);
    const g = tween(t, k.oro - .05, k.oro + .3);
    holmdel(c, cam, t, { night: .93 });
    world(c, cam, () => {
      pigeon(c, { x: -280, y: 120, s: .8, t, look: t > k.oro ? 'surprised' : 'smug', coo: .5 });
      pigeon(c, { x: 290, y: 125, s: .77, t, variant: 1, flip: true, look: t > k.oro ? 'happy' : 'guilty' });
      splat(c, 0, 120, 1.5 * pop(t, k.caca1 - .1, .3) + .1 * ring(t, k.oro, 3, 4), mix('#fbefcf', '#ffc33d', g), 7);
    });
    sparkles(c, CX, 1080, 260, t, k.oro, 14);
    const a = pop(t, k.caca1 - .05, .25), b = pop(t, k.oro, .25);
    if (a > 0) text(c, 'CACA', b > 0 ? 300 : CX, 420, 120, { s: a, fill: '#fbefcf', lw: 18, rot: -.05 });
    if (b > 0) { text(c, '→', 560, 420, 110, { s: b, fill: CREAM, lw: 16 }); big(c, 'ORO', 790, 410, 150, b * (1 + .06 * ring(t, k.oro + .2, 3, 3)), { rot: -.05 }); }
    const m = pop(t, k.oro + .1, .35); if (m > 0) medal(c, 900, 760, .7 * m, t);
    flash(c, t, k.oro, .2);
  }

  const shots = [
    ['hook', 0, hook], ['hook: caca close-up', k.caca0 - .1, hookCaca], ['hook: big bang', k.big - .08, hookBang],
    ['antena', cut('antena'), antena], ['antena: hiss in the cabin', k.oian - .35, hiss],
    ['todas', cut('todas'), todas],
    ['descartes', cut('descartes'), descartes],
    ['palomas', cut('palomas'), palomas],
    ['limpieza', cut('limpieza'), limpieza], ['limpieza: scrubbing', k.frotaron - .25, frotar], ['limpieza: still there', k.y2 - .1, sigue],
    ['princeton', cut('princeton'), princeton], ['princeton: phone call', k.resto - .35, call],
    ['luz', cut('luz'), luz],
    ['final', cut('final'), final], ['final: caca to gold', k.buscaban - .1, oro],
  ];
  const cue = (t, sfx, gain = 1, o = {}) => ({ t: +Math.max(0, t).toFixed(3), sfx, gain, ...o });
  const cues = [
    cue(k.limpiaron, 'tap', .5), cue(k.limpiaron + .2, 'tap', .4), cue(k.caca0, 'boing', .9), cue(k.eco, 'shimmer', .5), cue(k.big - .02, 'thud', 1.1), cue(k.big, 'sting', .9),
    cue(cut('antena') + .1, 'pop', .6), cue(k.gigante, 'whoosh', .7), cue(k.ruido0, 'jet', .5), cue(k.noiba, 'clonk', .5, { pitch: .8 }),
    cue(k.partes, 'whoosh', .6), cue(k.igual, 'slide_up', .5), ...[0, 1, 2, 3].map(i => cue(k.estaciones - .45 + i * .38, 'pop', .6, { pitch: 1 + i * .1 })),
    cue(k.nueva - .15, 'pop', .6), cue(k.no, 'snap', .8), cue(k.ni1 - .4, 'pop', .6, { pitch: 1.1 }), cue(k.ni1, 'snap', .8), cue(k.ni2 - .35, 'pop', .6, { pitch: 1.2 }), cue(k.ni2, 'snap', .8),
    cue(k.miraron, 'slide_up', .5), cue(k.dos - .05, 'pop', .7), cue(k.dos + .12, 'pop', .7, { pitch: 1.2 }), cue(k.blanco, 'boing', .8, { pitch: 1.1 }),
    cue(k.trampa + .3, 'clonk', .8), cue(k.frotaron - .2, 'whoosh', .5), ...[0, 1, 2, 3].map(i => cue(k.frotaron + i * .25, 'tap', .5)), cue(k.fondo, 'shimmer', .6),
    cue(k.ruido1, 'jet', .6), cue(k.seguia, 'clonk', .7, { pitch: .7 }),
    cue(k.princeton - .1, 'pop', .6), cue(k.buscar, 'slide_up', .4), ...[0, 1, 2].map(i => cue(k.resto - .3 + i * .12, 'tap', .7, { pitch: 1.8 })),
    cue(k.luz - .1, 'shimmer', .7), cue(k.estirada, 'whoosh', .6), cue(k.microondas, 'pop', .5),
    cue(k.nobel, 'thud', .9), cue(k.nobel + .05, 'shimmer', .8), cue(k.caca1, 'boing', .8), cue(k.oro, 'sting', .9), cue(k.oro + .05, 'shimmer', 1),
  ].sort((a, b) => a.t - b.t);
  const music = { bpm: 100, sections: [{ t: 0, mood: 'walk' }, { t: cut('antena'), mood: 'sneaky' }, { t: cut('descartes'), mood: 'walk' }, { t: cut('palomas'), mood: 'sneaky' },
    { t: cut('princeton'), mood: 'walk' }, { t: cut('luz'), mood: 'warm' }, { t: cut('final'), mood: 'walk' }] };
  return { duration, shots, cues, music };
}
