// "El hielo flota": choreography. Every action is keyed to a spoken word from timing.json.
// The molecule shots are a 2D simplification of the 3D ice lattice (tagged on screen). The lake is schematic.
// Everything is a pure function of t: no Math.random, no state between frames.
import * as E from '/src/stage/engine.js';
import {
  CREAM, GOLD, RED, ORANGE, ICE, ICE2, ICE3, DEEP, WATER, WATER2, LAKE, backdrop, badge, balance, beaker, bowl, cube, curve, cylinder, face,
  fishy, frost, iceCube, lake, lakeSky, line, magnifier, mix, molecule, oval, rays, shape, snow, sparkle, stroke, thermo, zzz,
} from '/videos/hielo-flota/cast.js';
const { clamp, lerp, inv, ease, tween, hash, camera, world, at, ell, ink, text, INK, W, H, CX, TAU } = E;
const GREEN = '#59c27a';

// ---------- helpers ----------
const pop = (t, a, d = .3) => ease.back(inv(a, a + d, t));
const big = (c, s, x, y, size, k, o = {}) => { if (k > 0) text(c, s, x, y, size, { s: k, fill: GOLD, lw: size * .16, ...o }); };
function tag(c, s, k, y = 150, fill = GOLD, size = 62, x = CX) {
  if (k <= 0) return;
  c.font = `${size}px Lilita`; const w = c.measureText(s).width + 90;
  at(c, x, y, -.03, k * .9, k * .9, () => { c.beginPath(); c.roundRect(-w / 2, -size * .9, w, size * 1.8, size * .9); ink(c, fill, 10); text(c, s, 0, 2, size, { lw: 0, fill: INK }); });
}
function stamp(c, s, x, y, k, rot = -.12, size = 84, col = RED) {
  if (k <= 0) return;
  c.font = `${size}px Lilita`; const w = c.measureText(s).width + 80;
  at(c, x, y, rot, k * 1.08, k * 1.08, () => { c.beginPath(); c.roundRect(-w / 2, -size * .85, w, size * 1.7, 18); c.fillStyle = 'rgba(255,248,240,.94)'; c.fill(); c.lineWidth = 26; c.strokeStyle = INK; c.stroke(); c.lineWidth = 14; c.strokeStyle = col; c.stroke(); text(c, s, 0, 4, size, { fill: col, lw: 12 }); });
}
function sparkles(c, x, y, r, t, t0, n = 10, col = '#fff3b0') {
  if (t < t0) return;
  for (let i = 0; i < n; i++) {
    const ph = ((t - t0) * 1.3 + hash(i)) % 1, a = hash(i + 5) * TAU, d = r * (.4 + .6 * hash(i + 2));
    sparkle(c, x + Math.cos(a) * d, y + Math.sin(a) * d * .6, 22 * Math.sin(ph * Math.PI), col);
  }
}
function arrow(c, a, b, k = 1, col = CREAM) { // a curved pointer from a to b
  if (k <= 0) return;
  const m = [lerp(a[0], b[0], .5) + (b[1] - a[1]) * .25, lerp(a[1], b[1], .5) - (b[0] - a[0]) * .25], e = [lerp(a[0], b[0], k), lerp(a[1], b[1], k)];
  c.save(); c.lineCap = 'round';
  c.beginPath(); c.moveTo(...a); c.quadraticCurveTo(lerp(a[0], m[0], k), lerp(a[1], m[1], k), ...e); c.lineWidth = 22; c.strokeStyle = INK; c.stroke(); c.lineWidth = 10; c.strokeStyle = col; c.stroke();
  if (k > .95) { const ang = Math.atan2(b[1] - m[1], b[0] - m[0]); at(c, b[0], b[1], ang, 1, 1, () => { c.beginPath(); c.moveTo(6, 0); c.lineTo(-30, -22); c.lineTo(-30, 22); c.closePath(); ink(c, col, 7); }); }
  c.restore();
}
function updown(c, x, y, dir, k, col = CREAM, size = 1) { // a fat straight arrow pointing up (-1) or down (1)
  if (k <= 0) return;
  at(c, x, y, dir > 0 ? Math.PI : 0, k * size, k * size, () => shape(c, [[0, -60], [44, -10], [16, -10], [16, 50], [-16, 50], [-16, -10], [-44, -10]], col, 8));
}
// a damped bob: settles at eq after a drop that hits the surface at t0
const bob = (t, t0, eq, a = 70, w = 9, k = 3.2) => t < t0 ? eq : eq + a * Math.exp(-k * (t - t0)) * Math.cos(w * (t - t0));

// ---------- the honeycomb: sites, bonds and holes (fixed data, computed once from constants) ----------
const B = 150, C0 = [CX, 800];
const SITES = [];
for (let j = -4; j <= 4; j++) for (let i = -4; i <= 4; i++) {
  const ax = C0[0] + i * Math.sqrt(3) * B + j * Math.sqrt(3) * B / 2, ay = C0[1] + j * 1.5 * B - B / 2;
  for (const [x, y, kind] of [[ax, ay, 0], [ax, ay + B, 1]]) if (x > 150 && x < 930 && y > 400 && y < 1210) SITES.push({ x, y, kind });
}
SITES.sort((a, b) => a.y - b.y || a.x - b.x);
const BONDS = [];
SITES.forEach((p, i) => SITES.forEach((q, j) => { if (j > i && Math.abs(Math.hypot(p.x - q.x, p.y - q.y) - B) < 2) BONDS.push([i, j]); }));
const HOLES = [];
for (const p of SITES) for (const a of [Math.PI / 6, 5 * Math.PI / 6, 3 * Math.PI / 2, Math.PI / 2, -Math.PI / 6, 7 * Math.PI / 6]) {
  const hx = p.x + Math.cos(a) * B, hy = p.y + Math.sin(a) * B;
  if (HOLES.some(h => Math.hypot(h[0] - hx, h[1] - hy) < 5)) continue;
  if (SITES.filter(q => Math.abs(Math.hypot(q.x - hx, q.y - hy) - B) < 2).length === 6) HOLES.push([hx, hy]);
}
const LQ = .7; // liquid packing (a drawing choice, not to scale)
const liquidAt = (i, t) => {
  const p = SITES[i];
  return [C0[0] + (p.x - C0[0]) * LQ + 30 * Math.sin(t * (1.3 + hash(i) * 1.2) + hash(i + 3) * TAU), C0[1] + (p.y - C0[1]) * LQ + 26 * Math.cos(t * (1.1 + hash(i + 7)) + hash(i + 9) * TAU)];
};
const extent = k => { // bounding box of the molecules, from packed (k = 0) to lattice (k = 1)
  const xs = SITES.map(p => C0[0] + (p.x - C0[0]) * lerp(LQ, 1, k)), ys = SITES.map(p => C0[1] + (p.y - C0[1]) * lerp(LQ, 1, k));
  return [Math.min(...xs) - 90, Math.min(...ys) - 90, Math.max(...xs) + 90, Math.max(...ys) + 90];
};
// s: 0 liquid .. 1 ice. glow: hand-holds. hex: hexagon outlines. holes: hole highlight.
function molecules(c, t, o = {}) {
  const { s = 0, glow = 0, hex = 0, holes = 0, sc = .78, box = 1 } = o;
  const pos = SITES.map((p, i) => { const l = liquidAt(i, t); return [lerp(l[0], p.x, s), lerp(l[1], p.y, s)]; });
  if (box > 0) { // the space the molecules take up
    const [x0, y0, x1, y1] = extent(s);
    c.save(); c.globalAlpha = box; c.setLineDash([26, 18]); c.lineDashOffset = -t * 40; c.beginPath(); c.roundRect(x0, y0, x1 - x0, y1 - y0, 40); stroke(c, s > .5 ? '#ffffff' : 'rgba(255,255,255,.7)', 8); c.restore();
  }
  if (holes > 0) for (const [hx, hy] of HOLES) { // the empty middles of the hexagons
    const r = 62 * holes * (1 + .05 * Math.sin(t * 6 + hx));
    ell(c, hx, hy, r); c.fillStyle = 'rgba(255,236,150,.28)'; c.fill(); c.save(); c.setLineDash([12, 10]); ell(c, hx, hy, r); stroke(c, GOLD, 6); c.restore();
  }
  if (glow > 0 || hex > 0) for (const [i, j] of BONDS) { // hand-holds (hydrogen bonds), drawn as glowing links
    const a = pos[i], b = pos[j];
    c.save(); c.globalAlpha = clamp(Math.max(glow, hex)); line(c, [a, b], 20 + 10 * hex, 'rgba(255,240,170,.45)'); c.setLineDash([14, 12]); line(c, [a, b], 7, '#fff3b0'); c.restore();
  }
  SITES.forEach((p, i) => {
    const liquidDir = hash(i + 11) * TAU + t * (1.5 + hash(i + 2)) * (i % 2 ? 1 : -1), iceDir = p.kind ? Math.PI / 2 : -Math.PI / 2;
    const dir = lerp(liquidDir, iceDir + Math.round((liquidDir - iceDir) / TAU) * TAU, s);
    molecule(c, { x: pos[i][0], y: pos[i][1], s: sc, t, dir, glow, mood: s > .9 ? 'happy' : (i % 4 === 0 ? 'wink' : 'happy'), wob: i, look: [Math.sin(t + i), 0] });
  });
}

export function create(T) {
  const n = s => s.toLowerCase().replace(/[^a-záéíóúñü0-9]/g, '');
  const when = (line, word, edge = 'start', nth = 0) => { // a misspelt cue must fail loudly, not drift
    const w = T.words.filter(x => x.line === line && n(x.w) === word)[nth];
    if (!w) throw new Error(`cue not found: ${line}/${word}`);
    return w[edge];
  };
  const L = Object.fromEntries(T.lines.map(l => [l.id, l])), cut = id => L[id].start - .14;
  const duration = Math.round((L.final.end + 1.3) * 30) / 30;
  const k = {
    hielo0: when('hook', 'hielo'), hundiera0: when('hook', 'hundiera'), lagos: when('hook', 'lagos'), congelarian: when('hook', 'congelarían'), enteros: when('hook', 'enteros'), peces0: when('hook', 'peces'),
    cualquier: when('casi', 'cualquier'), solido: when('casi', 'sólido'), hunde: when('casi', 'hunde'), liquido0: when('casi', 'líquido'),
    hielo1: when('hielo', 'hielo'), no: when('hielo', 'no'), flota1: when('hielo', 'flota'),
    bueno: when('raros', 'bueno'), casi: when('raros', 'casi'), galio: when('raros', 'galio'), bismuto: when('raros', 'bismuto'), silicio: when('raros', 'silicio'), tambien: when('raros', 'también'),
    que: when('dentro', 'qué'), mira: when('dentro', 'mira'), dentro: when('dentro', 'dentro'),
    liquida: when('liquido', 'líquida'), moleculas: when('liquido', 'moléculas'), apretujadas: when('liquido', 'apretujadas'), aqui: when('liquido', 'aquí'),
    congelarse: when('manos', 'congelarse'), mano: when('manos', 'mano'), hexagonos: when('manos', 'hexágonos'), huecos: when('manos', 'huecos'),
    eso: when('sitio', 'eso'), hielo2: when('sitio', 'hielo'), ocupa: when('sitio', 'ocupa'), mas: when('sitio', 'más'), sitio: when('sitio', 'sitio'), agua2: when('sitio', 'agua'),
    pesa: when('pesa', 'pesa'), menos: when('pesa', 'menos'), tamano: when('pesa', 'tamaño'), y3: when('pesa', 'y'), flota3: when('pesa', 'flota'),
    invierno: when('lago', 'invierno'), fria: when('lago', 'fría'), arriba: when('lago', 'arriba'), lago: when('lago', 'lago'), hiela: when('lago', 'hiela'), encima: when('lago', 'encima'),
    tapa: when('tapa', 'tapa'), debajo: when('tapa', 'debajo'), sigue: when('tapa', 'sigue'), liquida5: when('tapa', 'líquida'),
    fondo: when('fondo', 'fondo'), cuatro: when('fondo', 'cuatro'), grados: when('fondo', 'grados'), peces6: when('fondo', 'peces'), descansando: when('fondo', 'descansando'),
    si7: when('final', 'si'), hundiera7: when('final', 'hundiera'), tendrian: when('final', 'tendrían'), crudo: when('final', 'crudo'),
  };
  const flotaCut = k.y3 - .08;

  // 1: if ice sank, lakes would freeze solid... with the fish inside (counterfactual)
  function hook(c, t) {
    lakeSky(c, t);
    const fill = tween(t, k.hundiera0 + .35, k.enteros + .3, ease.io);
    lake(c, t, { fill, tint: .6 });
    // the slab: on the surface at frame 0, then sinks to the bottom
    const sy = lerp(LAKE.top - 10, LAKE.bottom - 80, tween(t, k.hundiera0 - .3, k.hundiera0 + .45, ease.in));
    if (fill < .08) { c.save(); bowl(c); c.rect(0, 0, W, LAKE.top); c.clip(); at(c, CX, sy, .04 * Math.sin(t * 3), 1, 1, () => { c.beginPath(); c.roundRect(-190, -48, 380, 96, 30); ink(c, '#e4f6ff', 9); face(c, 0, 4, 46, t > k.hundiera0 ? 'shock' : 'happy', [0, 1]); }); c.restore(); }
    // fish: they freeze as the ice reaches them
    c.save(); bowl(c); c.clip();
    const fy = lerp(LAKE.bottom + 10, LAKE.top - 10, fill);
    for (const [x, y, fl, ph] of [[360, 900, false, 0], [700, 1090, true, 2]]) {
      const fr = clamp((y + 60 - fy) / 120), sw = (1 - fr) * 30 * Math.sin(t * 1.6 + ph);
      fishy(c, x + sw, y, .75, { t, flip: fl, ph, frozen: fr, mood: fr > .5 ? 'shock' : 'happy', rot: fr * .1 * Math.sin(t * 30) * (t > k.peces0 ? 1 : 0) });
    }
    c.restore();
    if (t > k.peces0) sparkles(c, 530, 1000, 300, t, k.peces0, 10, '#ffffff');
    tag(c, '¿Y si el hielo se hundiera?', 1, 150, CREAM, 56);
    stamp(c, '¡LAGO CONGELADO!', CX, 380, pop(t, k.enteros, .3), -.08, 64, '#2f7fb8');
  }

  // 2: almost any solid sinks in its own liquid
  const BX = [200, 540, 880], LIQ = ['#ffb35c', '#c9a0ff', '#f6d36b'], SOL = ['#e07b2a', '#8b5fd1', '#d9a52e'];
  function threeBeakers(c, t, s = 1, y = 1150, x = BX, t0 = k.cualquier) {
    x.forEach((bx, i) => {
      const drop = t0 + i * .18, sink = tween(t, drop, drop + .9, ease.io), fall = tween(t, drop - .35, drop, ease.in);
      at(c, bx, y, 0, s, s, () => beaker(c, 0, 0, 260, 400, LIQ[i], 290, () => {
        const cy = t < drop ? lerp(-560, -300, fall) : lerp(-300, -75, sink);
        cube(c, 0, cy, 120, SOL[i], { mood: sink > .3 ? 'sad' : 'meh', rot: .2 * Math.sin(i + sink * 3) * (1 - sink) });
      }, { t, over: () => { if (t < drop) { const cy = lerp(-560, -300, fall); cube(c, 0, cy, 120, SOL[i], { mood: 'meh' }); } } }));
    });
  }
  function casi(c, t) {
    frost(c, t);
    threeBeakers(c, t);
    tag(c, 'Casi cualquier sólido…', pop(t, cut('casi') + .05), 150, CREAM, 56);
    big(c, '…se hunde en su líquido', CX, 330, 64, pop(t, k.hunde, .3), { fill: GOLD });
    BX.forEach((bx, i) => updown(c, bx, 1270, 1, pop(t, k.hunde + .1 + i * .08, .25), '#ffd0a0', .8));
  }

  // 3: but ice doesn't: it floats
  const GL = { x: CX, y: 1200, w: 440, h: 480, level: 340 }, CUBE = 170;
  const cubeEq = -GL.level + CUBE * .4; // about 9/10 under water
  function bigGlass(c, t, t0, o = {}) {
    const fall = tween(t, t0 - .5, t0, ease.in), cy = t < t0 ? lerp(-GL.h - 380, -GL.level + 20, fall) : bob(t, t0, cubeEq, 110, 8, 2.6);
    beaker(c, GL.x, GL.y, GL.w, GL.h, 'rgba(90,170,220,.85)', GL.level, () => iceCube(c, 0, cy, CUBE, { t, mood: o.mood ?? 'happy', rot: .05 * Math.sin(t * 2) }), { t, over: () => { if (cy < -GL.level - CUBE * .5) iceCube(c, 0, cy, CUBE, { t, mood: 'happy' }); } });
    if (t > t0 && t < t0 + .5) E.bubbles(c, t, t0, GL.x, GL.y - GL.level + 30, 10, {});
  }
  function hielo(c, t) {
    frost(c, t);
    threeBeakers(c, t, .42, 600, [140, 270, 400], -10);
    bigGlass(c, t, k.no);
    tag(c, 'Pero el hielo…', pop(t, cut('hielo') + .05), 150, CREAM, 58);
    stamp(c, '¡FLOTA!', 820, 700, pop(t, k.flota1 - .05, .3), -.12, 84, '#2f7fb8');
    sparkles(c, GL.x, GL.y - GL.level - 60, 160, t, k.flota1, 8, '#ffffff');
  }

  // 4: well, almost: gallium, bismuth or silicon do it too
  const EL = [[200, 'Ga', 'galio', '#9fb4d6'], [540, 'Bi', 'bismuto', '#d68fc4'], [880, 'Si', 'silicio', '#8a9cb8']];
  function raros(c, t) {
    frost(c, t);
    const ts = [k.galio, k.bismuto, k.silicio];
    EL.forEach(([x, sym, name, col], i) => {
      const kk = pop(t, ts[i] - .12, .3);
      if (kk <= 0) return;
      at(c, x, 1000, 0, kk * 1.25, kk * 1.25, () => beaker(c, 0, 0, 240, 300, mix(col, '#ffffff', .35), 200, null, { t, over: () => badge(c, 0, -200, 72, sym, col, { t, mood: 'happy' }) }));
      text(c, name, x, 1085, 56, { fill: CREAM, lw: 11, s: kk });
    });
    tag(c, 'Bueno… casi', pop(t, k.bueno - .1), 150, CREAM, 60);
    big(c, 'su sólido también flota', CX, 420, 64, pop(t, k.tambien - .1, .3), { fill: GOLD });
    const mv = tween(t, k.galio - .35, k.galio, ease.io); // starts big in the middle, then steps aside for the badges
    iceCube(c, CX, lerp(720, 1215, mv), lerp(260, 120, mv), { t, mood: t > k.galio - .2 ? 'wink' : 'shock', rot: .1 * Math.sin(t * 3) });
    if (mv < 1) big(c, '¿casi?', CX + 200, 520, 80, (1 - mv) * pop(t, k.casi - .1, .3), { fill: CREAM, rot: .1 });
  }

  // 5: why does it float? look at the water from inside
  function dentro(c, t) {
    frost(c, t);
    const GX = 330;
    beaker(c, GX, 1180, 380, 500, 'rgba(90,170,220,.85)', 360, () => iceCube(c, 0, -360 + 64, 160, { t, mood: 'happy', look: [.5, -.5] }), { t });
    big(c, '?', GX + 170, 560, 170, pop(t, k.que - .1, .3) * (1 - inv(k.mira - .3, k.mira - .1, t)), { fill: CREAM, rot: .15 });
    const mk = tween(t, k.mira - .15, k.mira + .3, ease.back);
    if (mk > 0) {
      const MX = 650, MY = 820, R = 250 * mk;
      magnifier(c, MX, MY, R, () => {
        backdrop(c, '#3f8fc4', '#1f5a86');
        at(c, MX, MY, 0, .62, .62, () => at(c, -C0[0], -C0[1], 0, 1, 1, () => molecules(c, t, { s: 0, box: 0 })));
      });
    }
    tag(c, '¿Y por qué flota?', pop(t, cut('dentro') + .05), 150, CREAM, 58);
    if (t > k.dentro - .1) big(c, 'por dentro', 650, 450, 66, pop(t, k.dentro - .1, .3), { fill: GOLD });
  }

  // 6: in liquid water the molecules are packed close, moving around
  function waterBg(c, t, icy = 0) {
    backdrop(c, mix('#3f8fc4', '#a9dcf2', icy), mix('#1f5a86', '#4f8fbf', icy)); rays(c, CX, 300, t, 'rgba(255,255,255,.07)');
    for (let i = 0; i < 14; i++) { const y = H - ((t * (40 + 30 * hash(i)) + hash(i + 1) * H) % H); ell(c, W * hash(i + 4) + 12 * Math.sin(t * 2 + i), y, 6 + 8 * hash(i + 6)); c.fillStyle = `rgba(255,255,255,${.25 * (1 - icy)})`; c.fill(); }
  }
  function liquido(c, t) {
    waterBg(c, t);
    molecules(c, t, { s: 0, box: tween(t, k.apretujadas - .2, k.apretujadas + .2) });
    tag(c, 'Agua líquida', pop(t, cut('liquido') + .05), 150, CREAM, 60);
    const mk = pop(t, k.moleculas - .1, .3);
    if (mk > 0) text(c, 'H₂O', 860, 300, 64, { s: mk, fill: '#ffd0c4', lw: 12, rot: .08 });
    stamp(c, '¡APRETUJADAS!', CX, 1265, pop(t, k.apretujadas, .3), -.06, 64, '#d0563f');
  }

  // 7: when it freezes they hold hands and form hexagons... with holes
  function manos(c, t) {
    const s = tween(t, k.congelarse - .1, k.mano + .25);
    waterBg(c, t, s);
    snow(c, t, 18, s * .7);
    molecules(c, t, { s, glow: tween(t, k.mano - .1, k.mano + .2), hex: tween(t, k.hexagonos - .1, k.hexagonos + .3), holes: tween(t, k.huecos - .15, k.huecos + .15, ease.back) });
    tag(c, 'Al congelarse', pop(t, cut('manos') + .05) * (1 - inv(k.hexagonos - .2, k.hexagonos, t)), 150, CREAM, 58);
    tag(c, 'Hielo: hexágonos', pop(t, k.hexagonos - .1), 150, ICE, 58);
    if (s > .5) text(c, '(dibujo simplificado)', CX, 250, 36, { fill: CREAM, lw: 8, s: pop(t, k.mano, .3) });
    stamp(c, '¡HUECOS!', CX, 1290, pop(t, k.huecos, .3), -.06, 70, '#d99a2b');
  }

  // 8: so ice takes up more room than water
  const CYL = { x: 430, y: 1210, w: 300, h: 780, water: 560, ice: 610 };
  function sitio(c, t) {
    frost(c, t);
    const fr = tween(t, k.hielo2 - .1, k.ocupa + .2), lv = lerp(CYL.water, CYL.ice, tween(t, k.ocupa, k.sitio + .2, ease.out));
    cylinder(c, CYL.x, CYL.y, CYL.w, CYL.h, lv, fr, { t, marks: [[CYL.water, 'agua', '#bfe6ff', 1], ...(t > k.mas ? [[CYL.ice, 'hielo', '#ffffff', -1]] : [])] });
    if (fr > .5) face(c, CYL.x, CYL.y - lv / 2, 90, t > k.sitio ? 'happy' : 'shock');
    tag(c, 'Al helarse…', pop(t, cut('sitio') + .05), 150, CREAM, 58);
    big(c, '+9 %', 820, 380, 150, pop(t, k.mas - .05, .3), { fill: GOLD, rot: -.06 });
    big(c, 'de volumen', 820, 490, 56, pop(t, k.sitio, .3), { fill: CREAM });
        if (t > k.sitio) sparkles(c, CYL.x, CYL.y - CYL.ice, 140, t, k.sitio, 7, '#ffffff');
  }

  // 9: it weighs less for its size... (then a cut to the floating cube)
  function pesa(c, t) {
    frost(c, t);
    const tilt = keys2(t);
    at(c, CX, 600, 0, 1.1, 1.1, () => {
      balance(c, 0, 0, tilt,
        () => box2(c, 160, 'rgba(70,150,210,.95)'),
        () => iceCube(c, 0, -80, 160, { t, mood: t > k.menos ? 'happy' : 'meh' }));
      text(c, 'agua 1,00', -300 * Math.cos(tilt), -300 * Math.sin(tilt) + 240, 46, { fill: '#bfe6ff', lw: 10 });
      text(c, 'hielo 0,92', 300 * Math.cos(tilt), 300 * Math.sin(tilt) + 240, 46, { fill: '#ffffff', lw: 10 });
    });
    tag(c, 'Mismo tamaño', pop(t, cut('pesa') + .05), 150, CREAM, 58);
    text(c, '(g/cm³)', CX, 1110, 40, { fill: CREAM, lw: 9, s: pop(t, k.menos, .3) });
    big(c, 'pesa menos', CX, 1220, 80, pop(t, k.menos, .3), { fill: GOLD });
  }
  const keys2 = t => -.16 * tween(t, k.pesa, k.menos + .3, ease.back);
  const box2 = (c, s, col) => { c.beginPath(); c.roundRect(-s / 2, -s, s, s, s * .14); ink(c, col, 8); c.save(); c.globalAlpha = .4; line(c, [[-s * .3, -s * .7], [s * .1, -s * .7]], 8, '#ffffff'); c.restore(); };
  function flota(c, t) {
    frost(c, t);
    const top = GL.y - GL.level, surf = top, cyTop = GL.y + cubeEq - CUBE / 2;
    beaker(c, GL.x, GL.y, GL.w, GL.h, 'rgba(90,170,220,.85)', GL.level, () => iceCube(c, 0, cubeEq + 3 * Math.sin(t * 3), CUBE, { t, mood: 'happy' }), { t });
    const bk = pop(t, flotaCut + .05, .3);
    if (bk > 0) { // bracket for the part above water
      at(c, GL.x + CUBE / 2 + 50, 0, 0, bk, 1, () => { line(c, [[0, cyTop], [20, cyTop], [20, surf], [0, surf]], 8, GOLD); });
      text(c, '≈ 1/10 asoma', GL.x + CUBE / 2 + 190, (cyTop + surf) / 2 - 70, 54, { s: bk, fill: GOLD, lw: 11 });
    }
    stamp(c, '¡FLOTA!', CX, 420, pop(t, k.flota3 - .05, .3), -.1, 96, '#2f7fb8');
  }

  // 10: in winter the coldest water stays on top and the lake freezes from the top
  function parcels(c, t, t0, t1) { // little cold water drops rising to the top
    const kk = tween(t, t0, t1, ease.io);
    for (let i = 0; i < 4; i++) {
      const x = 240 + i * 200, y = lerp(1020 - (i % 2) * 80, LAKE.top + 70, kk) + 10 * Math.sin(t * 3 + i);
      oval(c, x, y, 46, 40, '#cdeefc', 7); face(c, x, y + 4, 34, 'happy');
    }
  }
  function lago(c, t) {
    lakeSky(c, t);
    const ice = 60 * tween(t, k.hiela - .1, k.encima + .3);
    lake(c, t, { layers: tween(t, k.fria - .2, k.arriba + .2), ice });
    c.save(); bowl(c); c.clip();
    if (t < k.hiela + .2) { c.save(); c.globalAlpha = 1 - inv(k.hiela, k.hiela + .2, t); parcels(c, t, k.fria - .1, k.arriba + .25); c.restore(); }
    fishy(c, 380 + 40 * Math.sin(t * .8), 1120, .6, { t, flip: true }); fishy(c, 720 + 30 * Math.sin(t * .7 + 1), 1180, .55, { t, ph: 1 });
    c.restore();
    tag(c, 'En invierno', pop(t, cut('lago') + .05), 150, CREAM, 60);
    if (t > k.fria - .2 && t < k.hiela) { text(c, 'la más fría, arriba', CX, 860, 56, { fill: '#e8f8ff', lw: 11, s: pop(t, k.fria - .2, .3) }); updown(c, CX, 960, -1, pop(t, k.fria, .3), '#e8f8ff', .8); }
    stamp(c, '¡SE HIELA POR ARRIBA!', CX, 390, pop(t, k.hiela, .3), -.06, 54, '#2f7fb8');
  }

  // 11: the ice works as a lid, and below the water stays liquid
  function tapa(c, t) {
    lakeSky(c, t);
    lake(c, t, { layers: 1, ice: 70 });
    face(c, CX, LAKE.top + 36, 44, 'happy');
    c.save(); bowl(c); c.clip();
    fishy(c, 360 + 50 * Math.sin(t * .8), 1060, .6, { t, flip: true }); fishy(c, 700 + 40 * Math.sin(t * .7 + 1), 1170, .55, { t, ph: 1 });
    c.restore();
    for (let i = 0; i < 5; i++) { // cold gusts that bounce off the lid
      const u = ((t * .9 + i / 5) % 1), x = 160 + i * 190, y = lerp(300, LAKE.top - 40, u);
      c.save(); c.globalAlpha = Math.sin(u * Math.PI) * .8; curve(c, [x - 30, y - 40], [x + 20, y - 10], [x - 10, y + 20], 8, '#ffffff'); c.restore();
    }
    tag(c, '¡TAPA!', pop(t, k.tapa - .1), 150, GOLD, 64);
    arrow(c, [760, 240], [700, LAKE.top - 10], tween(t, k.tapa - .05, k.tapa + .3), GOLD);
    if (t > k.debajo - .1) { tag(c, 'agua líquida', pop(t, k.debajo - .1), 860, '#bfe6ff', 52); E.bubbles(c, t, k.debajo, 540, 1150, 8, {}); }
  }

  // 12: at the bottom, near 4 °C, the fish spend the winter resting
  function fondo(c, t) {
    lakeSky(c, t);
    const z = lerp(1, 1.3, tween(t, cut('fondo'), k.fondo + .4, ease.io)), cam = camera(CX, lerp(860, 1050, inv(1, 1.3, z)), z);
    world(c, cam, () => {
      lakeSky(c, t);
      lake(c, t, { layers: 1, ice: 70 });
      c.save(); bowl(c); c.clip();
      const sl = t > k.peces6 + .2;
      [[330, 1205, true, 0], [520, 1235, false, 1], [700, 1210, true, 2], [430, 1160, false, 3]].forEach(([x, y, fl, ph], i) => {
        const gx = lerp(x + (fl ? -160 : 160), x, tween(t, cut('fondo') + i * .1, k.peces6 + .2));
        fishy(c, gx, y + 6 * Math.sin(t * 1.2 + ph), .5, { t, flip: fl, ph, mood: sl ? 'sleepy' : 'happy', col: i % 2 ? '#ffb04a' : ORANGE });
        if (t > k.descansando) zzz(c, gx - (fl ? -40 : 40), y - 50, t + ph, tween(t, k.descansando, k.descansando + .3));
      });
      c.restore();
    });
    tag(c, 'En el fondo', pop(t, k.fondo - .1), 150, CREAM, 60);
    const tk = pop(t, k.cuatro - .1, .3);
    if (tk > 0) { thermo(c, 110, 1130, 380, .35 * tk); stamp(c, '≈ 4 °C', 520, 760, tk, -.06, 90, '#e07a2a'); arrow(c, [560, 850], [540, 1000], tween(t, k.cuatro, k.cuatro + .3)); }
    text(c, 'agua dulce', 110, 680, 34, { fill: CREAM, lw: 8, s: tk });
  }

  // 13: if ice sank... they'd have a really hard time
  const PT = { top: 420, bottom: 760, l: 80, r: 1000 }, PB = { top: 950, bottom: 1290, l: 80, r: 1000 };
  function panel(c, t, L, y0, y1, o) {
    c.save(); c.beginPath(); c.roundRect(40, y0, W - 80, y1 - y0, 40); c.clip();
    lakeSky(c, t, { L, pines: false });
    lake(c, t, { L, ...o.lake });
    c.save(); bowl(c, L); c.clip(); o.fish(); c.restore();
    c.restore();
    c.beginPath(); c.roundRect(40, y0, W - 80, y1 - y0, 40); stroke(c, INK, 12);
  }
  function final(c, t) {
    backdrop(c, '#cfeaf6', '#8ec6e2'); rays(c, CX, 860, t, 'rgba(255,255,255,.16)');
    const bk = pop(t, k.hundiera7 - .1, .35);
    panel(c, t, PT, 240, 800, { lake: { ice: 34, layers: 1 }, fish: () => { fishy(c, 380 + 30 * Math.sin(t), 670, .45, { t, flip: true, mood: t > k.crudo ? 'wink' : 'happy' }); fishy(c, 650, 700, .42, { t, ph: 2 }); } });
    tag(c, '✔ Flota', 1, 260, GREEN, 46, 200);
    if (bk > 0) at(c, CX, 1050, 0, 1, bk, () => at(c, -CX, -1050, 0, 1, 1, () => panel(c, t, PB, 830, 1310, { lake: { fill: 1, tint: .5 }, fish: () => {
      const sh = t > k.crudo ? 4 * Math.sin(t * 40) : 0;
      fishy(c, 380 + sh, 1170, .45, { t, flip: true, frozen: 1, mood: 'shock' }); fishy(c, 650 - sh, 1200, .42, { t, frozen: 1, mood: 'shock', ph: 2 });
    } })));
    if (bk > 0) tag(c, '✘ Si se hundiera', bk, 850, RED, 46, 290);
    tag(c, 'Si el hielo se hundiera…', pop(t, cut('final') + .05) * (1 - bk), 150, CREAM, 54);
    stamp(c, '¡MUY CRUDO!', 760, 1150, pop(t, k.crudo, .3), -.1, 72, '#2f7fb8');
    if (t > k.crudo + .3) sparkles(c, 520, 600, 260, t, k.crudo + .3, 8, '#ffffff');
  }

  const shots = [
    ['hook', 0, hook],
    ['casi', cut('casi'), casi],
    ['hielo', cut('hielo'), hielo],
    ['raros', cut('raros'), raros],
    ['dentro', cut('dentro'), dentro],
    ['liquido', cut('liquido'), liquido],
    ['manos', cut('manos'), manos],
    ['sitio', cut('sitio'), sitio],
    ['pesa', cut('pesa'), pesa],
    ['pesa_flota', flotaCut, flota],
    ['lago', cut('lago'), lago],
    ['tapa', cut('tapa'), tapa],
    ['fondo', cut('fondo'), fondo],
    ['final', cut('final'), final],
  ];
  const cue = (t, sfx, gain = 1, o = {}) => ({ t: +Math.max(0, t).toFixed(3), sfx, gain, ...o });
  const cues = [
    cue(.05, 'pop', .5), cue(k.hundiera0 - .3, 'slide_up', .5, { pitch: .6 }), cue(k.hundiera0 + .45, 'thud', .8), cue(k.hundiera0 + .5, 'bubbles', .5), cue(k.enteros, 'snap', .7), cue(k.peces0, 'shimmer', .5), cue(k.peces0 + .1, 'boing', .4, { pitch: .7 }),
    cue(cut('casi') + .05, 'pop', .5), ...[0, 1, 2].map(i => cue(k.cualquier + i * .18, 'bubble', .5, { pitch: .9 + i * .1 })), cue(k.hunde + .1, 'thud', .6),
    cue(cut('hielo') + .05, 'pop', .4), cue(k.no - .3, 'whoosh', .5), cue(k.no, 'bubbles', .6), cue(k.flota1 - .05, 'boing', .7, { pitch: 1.2 }), cue(k.flota1, 'shimmer', .5),
    cue(k.bueno - .1, 'pop', .4), cue(k.galio - .12, 'pop', .5, { pitch: 1.1 }), cue(k.bismuto - .12, 'pop', .5, { pitch: 1.25 }), cue(k.silicio - .12, 'pop', .5, { pitch: 1.4 }), cue(k.tambien - .1, 'tap', .5),
    cue(cut('dentro') + .05, 'pop', .4), cue(k.que - .1, 'boing', .4, { pitch: .9 }), cue(k.mira - .15, 'whoosh', .6, { pitch: 1.2 }),
    cue(cut('liquido'), 'bubbles', .5), cue(k.moleculas - .1, 'pop', .4), cue(k.apretujadas, 'snap', .6), cue(k.aqui, 'laugh_bubbles', .3),
    cue(k.congelarse - .1, 'slide_up', .5, { pitch: 1.2 }), cue(k.mano - .1, 'shimmer', .6), cue(k.hexagonos - .1, 'tap', .5, { pitch: 1.3 }), cue(k.huecos, 'pop', .6, { pitch: .9 }),
    cue(cut('sitio') + .05, 'pop', .4), cue(k.hielo2, 'snap', .5, { pitch: 1.3 }), cue(k.ocupa, 'slide_up', .5), cue(k.mas - .05, 'sting', .6), cue(k.sitio + .1, 'shimmer', .4),
    cue(cut('pesa') + .05, 'pop', .4), cue(k.pesa, 'clonk', .6), cue(k.menos, 'tap', .5, { pitch: 1.3 }),
    cue(flotaCut, 'whoosh', .4), cue(k.flota3 - .05, 'boing', .6, { pitch: 1.2 }), cue(k.flota3 + .05, 'bubble', .5),
    cue(cut('lago'), 'whoosh', .5, { pitch: .7 }), cue(k.fria - .1, 'bubbles', .5), cue(k.hiela, 'snap', .6), cue(k.hiela + .1, 'shimmer', .4),
    cue(k.tapa - .1, 'clonk', .6), cue(k.debajo, 'bubbles', .4),
    cue(k.fondo - .1, 'pop', .4), cue(k.cuatro - .1, 'sting', .5), cue(k.descansando, 'bubble', .4, { pitch: .7 }),
    cue(cut('final') + .05, 'pop', .4), cue(k.hundiera7 - .1, 'slide_up', .5, { pitch: .6 }), cue(k.hundiera7 + .1, 'snap', .5), cue(k.crudo, 'thud', .7), cue(k.crudo + .3, 'shimmer', .5),
  ].sort((a, b) => a.t - b.t);
  const music = { bpm: 100, sections: [{ t: 0, mood: 'sneaky' }, { t: cut('casi'), mood: 'walk' }, { t: cut('dentro'), mood: 'sneaky' }, { t: cut('liquido'), mood: 'warm' },
    { t: cut('sitio'), mood: 'walk' }, { t: cut('lago'), mood: 'warm' }, { t: cut('final'), mood: 'sneaky' }] };
  return { duration, shots, cues, music };
}
