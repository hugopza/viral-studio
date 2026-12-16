// "Copos gemelos": choreography. Every action is keyed to a spoken word from timing.json.
// Facts on screen follow sources.json: six arms from the hexagonal ice lattice (2D simplification, tagged); the arms do not
// communicate, they share the same path (same cold, same humidity, same moments); a simplified shape diagram (cloud
// temperatures ≈ −2/−6/−15 °C, more humidity → more branches); ≈10¹⁸ molecules per crystal (on screen only); Bentley,
// Vermont, 1885, +5.000; Knight 1988, two nearly identical hollow columns; Libbrecht (Caltech) grew lab twins side by side,
// «casi idénticos», 2 mm in 16 min. All crystals are our own procedural drawings. Twins always differ a little (eps + odd).
// Everything is a pure function of t: no Math.random, no state between frames.
import * as E from '/src/stage/engine.js';
import {
  CREAM, GOLD, RED, ICE, LAMP, VIOLET, BANDS, backdrop, barn, box, chamber, cloud, column, curve, face, flake, hexPts, history, labRoom, lattice,
  line, magnifier, mitten, mix, night, oldCamera, oval, paper, person, photoPlate, plane, plate, round, shape, snowfall, sparkle, sparkles, storm, stroke, tipOf,
} from '/videos/copos-gemelos/cast.js';
const { clamp, lerp, inv, ease, tween, hash, at, ell, ink, text, INK, W, H, CX, TAU } = E;
const BLUE = '#2f7fb8', PINK = '#e0578f';

// ---------- helpers (same vocabulary as earlier videos) ----------
const pop = (t, a, d = .3) => ease.back(inv(a, a + d, t));
const big = (c, s, x, y, size, k, o = {}) => { if (k > 0) text(c, s, x, y, size, { s: k, fill: GOLD, lw: size * .16, ...o }); };
function tag(c, s, k, y = 150, fill = GOLD, size = 62, x = CX) {
  if (k <= 0) return;
  c.font = `${size}px Lilita`; const w = c.measureText(s).width + 90;
  at(c, x, y, -.03, k * .9, k * .9, () => { c.beginPath(); c.roundRect(-w / 2, -size * .9, w, size * 1.8, size * .9); ink(c, fill, 10); text(c, s, 0, 2, size, { lw: 0, fill: INK }); });
}
function stamp(c, s, x, y, k, rot = -.1, size = 84, col = RED) {
  if (k <= 0) return;
  c.font = `${size}px Lilita`; const w = c.measureText(s).width + 80;
  at(c, x, y, rot, k * 1.08, k * 1.08, () => { c.beginPath(); c.roundRect(-w / 2, -size * .85, w, size * 1.7, 18); c.fillStyle = 'rgba(255,248,240,.95)'; c.fill(); c.lineWidth = 26; c.strokeStyle = INK; c.stroke(); c.lineWidth = 14; c.strokeStyle = col; c.stroke(); text(c, s, 0, 4, size, { fill: col, lw: 12 }); });
}
function chip(c, s, x, y, k, size = 40, fill = 'rgba(20,24,70,.85)', col = CREAM) {
  if (k <= 0) return;
  c.font = `${size}px Lilita`; const w = c.measureText(s).width + 50;
  at(c, x, y, 0, k, k, () => { c.beginPath(); c.roundRect(-w / 2, -size * .8, w, size * 1.6, size * .8); ink(c, fill, 7); text(c, s, 0, 2, size, { lw: 0, fill: col }); });
}
function arrow(c, a, b, k = 1, col = CREAM) {
  if (k <= 0) return;
  const m = [lerp(a[0], b[0], .5) + (b[1] - a[1]) * .25, lerp(a[1], b[1], .5) - (b[0] - a[0]) * .25], e = [lerp(a[0], b[0], k), lerp(a[1], b[1], k)];
  c.save(); c.lineCap = 'round';
  c.beginPath(); c.moveTo(...a); c.quadraticCurveTo(lerp(a[0], m[0], k), lerp(a[1], m[1], k), ...e); c.lineWidth = 22; c.strokeStyle = INK; c.stroke(); c.lineWidth = 10; c.strokeStyle = col; c.stroke();
  if (k > .95) { const ang = Math.atan2(b[1] - m[1], b[0] - m[0]); at(c, b[0], b[1], ang, 1, 1, () => { c.beginPath(); c.moveTo(6, 0); c.lineTo(-30, -22); c.lineTo(-30, 22); c.closePath(); ink(c, col, 7); }); }
  c.restore();
}
// «10¹⁸» drawn by hand (the font may lack superscript digits). Returns nothing; centred at x.
function pow10(c, x, y, size, k, pre = '≈ ', post = '') {
  if (k <= 0) return;
  at(c, x, y, -.03, k, k, () => {
    c.font = `${size}px Lilita`; const a = c.measureText(pre + '10').width; c.font = `${size * .55}px Lilita`; const b = c.measureText('18').width; c.font = `${size}px Lilita`; const d = c.measureText(post).width;
    const w = a + b + d + 70; c.beginPath(); c.roundRect(-w / 2, -size * .95, w, size * 1.8, size * .9); ink(c, GOLD, 9);
    let x0 = -w / 2 + 35;
    text(c, pre + '10', x0 + a / 2, 4, size, { fill: INK, lw: 0 }); x0 += a;
    text(c, '18', x0 + b / 2 + 4, -size * .32, size * .55, { fill: INK, lw: 0 }); x0 += b + 8;
    if (post) text(c, post, x0 + d / 2, 4, size, { fill: INK, lw: 0 });
  });
}
function qmark(c, x, y, k, t, ph = 0) { if (k > 0) text(c, '?', x, y + 6 * Math.sin(t * 5 + ph), 70, { s: k, fill: CREAM, lw: 12, rot: .2 * Math.sin(ph * 3) }); }
// small six-faced flake: a face bubble on every arm tip
function tipFaces(c, x, y, R, rot, mood, t, o = {}) {
  const { look = null, k = 1, r = 44 } = o;
  if (k <= 0) return;
  for (let i = 0; i < 6; i++) {
    const [tx, ty] = tipOf(x, y, R, i, rot, 1, 1.1), lk = look ? look(i) : [Math.sin(t * 2 + i), 0];
    at(c, tx, ty, 0, k, k, () => { oval(c, 0, 0, r, r, ICE, 7); face(c, 0, 2, r * .9, typeof mood === 'function' ? mood(i) : mood, lk); });
  }
}

// ---------- fixed weather histories ----------
const TW = [{ h: .32, b: 0 }, { h: .72, b: 1 }, { h: .92, b: 2 }, { h: .4, b: 3 }, { h: .86, b: 4 }, { h: .64, b: 5 }]; // the twins
const HERO = [{ h: .3, b: 0 }, { h: .8, b: 2 }, { h: .44, b: 1 }, { h: .95, b: 3 }, { h: .6, b: 4 }, { h: .86, b: 5 }];
const VJ = [{ h: .3, b: 0 }, { h: .85, b: 1 }, { h: .42, b: 2 }, { h: .95, b: 3 }, { h: .55, b: 4 }, { h: .8, b: 5 }]; // the trip through the cloud
const TWIN_B = { eps: .14, epsSeed: 4, odd: { arm: 1, k: 4, f: 1.45 } };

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
    dicen: when('hook', 'dicen'), iguales0: when('hook', 'iguales'), fisico0: when('hook', 'físico'), fabrico: when('hook', 'fabricó'), gemelos0: when('hook', 'gemelos'),
    primero: when('seis', 'primero'), seis1: when('seis', 'seis'), brazos: when('seis', 'brazos'), brazosE: when('seis', 'brazos', 'end'),
    hielo: when('red', 'hielo'), ordena: when('red', 'ordena'), moleculas: when('red', 'moléculas'), hexagonos: when('red', 'hexágonos'), y2: when('red', 'y'), copo2: when('red', 'copo'), crece: when('red', 'crece'), esquinas: when('red', 'esquinas'),
    como: when('iguales', 'cómo'), crecen: when('iguales', 'crecen'), iguales3: when('iguales', 'iguales'),
    ni: when('nada', 'ni'), hablan: when('nada', 'hablan'), cada4: when('nada', 'cada'), suyo: when('nada', 'suyo'),
    viajan: when('viaje', 'viajan'), nube: when('viaje', 'nube'), frio5: when('viaje', 'frío'), humedad5: when('viaje', 'humedad'), vez: when('viaje', 'vez'),
    decide: when('forma', 'decide'), forma: when('forma', 'forma'), placas: when('forma', 'placas'), columnas: when('forma', 'columnas'), estrellas6: when('forma', 'estrellas'),
    cada7: when('camino', 'cada'), propio: when('camino', 'propio'), viaje7: when('camino', 'viaje'), eso7: when('camino', 'eso'), iguales7: when('camino', 'iguales'),
    granjero: when('bentley', 'granjero'), fotografio: when('bentley', 'fotografió'), mas: when('bentley', 'más'), cinco: when('bentley', 'cinco'), mil: when('bentley', 'mil'), nunca: when('bentley', 'nunca'), iguales8: when('bentley', 'iguales'),
    cientifica: when('knight', 'científica'), recogio: when('knight', 'recogió'), casi9: when('knight', 'casi'), identicos9: when('knight', 'idénticos'), pero9: when('knight', 'pero'), columnitas: when('knight', 'columnitas'), estrellas9: when('knight', 'estrellas'),
    fisico10: when('lab', 'físico'), hizo: when('lab', 'hizo'), crecer: when('lab', 'crecer'), lado: when('lab', 'lado'), mismos: when('lab', 'mismos'), cambios: when('lab', 'cambios'), frio10: when('lab', 'frío'), humedad10: when('lab', 'humedad'),
    resultado: when('gemelos', 'resultado'), gemelos: when('gemelos', 'gemelos'), verdad: when('gemelos', 'verdad'), casi11: when('gemelos', 'casi'), identicos11: when('gemelos', 'idénticos'),
    proxima: when('final', 'próxima'), nieve12: when('final', 'nieve'), mira: when('final', 'mira'), cerca: when('final', 'cerca'), mapa: when('final', 'mapa'), viaje12: when('final', 'viaje'),
  };
  const crece = k.y2 - .1, milCut = k.mas - .15, colCut = k.pero9 - .12;

  // 1: "they say no two are alike... but a physicist made twins"
  function hook(c, t) {
    night(c, t);
    const sway = i => .06 * Math.sin(t * .9 + i * 2), m = tween(t, k.fabrico, k.gemelos0 + .1, ease.io);
    const ya = 720 + 14 * Math.sin(t * 1.3), yb = 720 + 14 * Math.sin(t * 1.3 + 1.7);
    flake(c, 270, ya, 215, { hist: TW, rot: sway(0), mood: t > k.gemelos0 ? 'happy' : 'meh', look: [.6, 0], glow: m });
    flake(c, 810, yb, 215, { hist: history(8), rot: sway(1), a: 1 - m, mood: m < .5 ? 'meh' : null, look: [-.6, 0] });
    flake(c, 810, yb, 215, { hist: TW, ...TWIN_B, rot: sway(0), a: m, mood: m >= .5 ? 'happy' : null, look: [-.6, 0], glow: m });
    tag(c, '¿No hay dos copos iguales?', 1, 170, CREAM, 56);
    const ne = 1 - m;
    if (ne > 0) big(c, '≠', CX, 730, 150, ne * (.95 + .05 * Math.sin(t * 6)), { fill: RED });
    big(c, '≈', CX, 730, 150, pop(t, k.gemelos0 - .05, .3), { fill: GOLD });
    stamp(c, '¡GEMELOS!', CX, 380, pop(t, k.gemelos0, .3), -.08, 90, BLUE);
    if (t > k.gemelos0) sparkles(c, CX, 720, 420, t, k.gemelos0, 10, '#ffffff');
    // the physicist peeks in from the right as he is named
    const pk = tween(t, k.fisico0 - .25, k.fisico0 + .15, ease.out);
    if (pk > 0) { c.save(); c.beginPath(); c.rect(0, 0, W, 1320); c.clip(); person(c, lerp(1250, 980, pk), 1640, .7, { t, coat: '#f4f1ea', hat: 'beanie', glasses: true, mood: 'wink', arms: [.3, 2.4] }); c.restore(); }
  }

  // 2: first: why six arms?
  function seis(c, t) {
    night(c, t, { town: false, top: '#1a1f55', bottom: '#3c3a86' });
    const R = 360, x = CX, y = 800, rot = .05 * Math.sin(t * .8);
    flake(c, x, y, R, { hist: HERO, rot, mood: 'happy', look: [0, -.4] });
    for (let i = 0; i < 6; i++) {
      const kk = pop(t, lerp(k.seis1 - .1, k.brazosE - .1, i / 5), .25), [tx, ty] = tipOf(x, y, R, i, rot, 1, 1.16);
      if (kk > 0) at(c, tx, ty, 0, kk, kk, () => { oval(c, 0, 0, 46, 46, GOLD, 8); text(c, String(i + 1), 0, 3, 54, { fill: INK, lw: 0 }); });
    }
    tag(c, '¿Por qué 6 brazos?', pop(t, cut('seis') + .05), 150, CREAM, 60);
  }

  // 3: ice puts its molecules in hexagons...
  function red(c, t) {
    backdrop(c, '#1d2a5e', '#2c2466');
    snowfall(c, t, 18, { a: .5 });
    const mk = tween(t, cut('red') - .1, k.hielo + .2, ease.back), B = 96;
    magnifier(c, CX, 760, 400 * mk, () => {
      backdrop(c, '#3a73b8', '#24467e');
      lattice(c, CX + Math.sqrt(3) * B / 2, 760, B, t, { glow: tween(t, k.hexagonos - .15, k.hexagonos + .2), wob: 1 - tween(t, k.ordena - .2, k.moleculas + .2) });
    }, { handle: [1, 1.2] });
    tag(c, 'Dentro del hielo', pop(t, cut('red') + .05), 150, CREAM, 58);
    big(c, '¡hexágonos!', 790, 330, 76, pop(t, k.hexagonos, .3), { fill: GOLD, rot: -.08 });
    text(c, '(dibujo simplificado)', CX, 1290, 40, { fill: CREAM, lw: 9, s: pop(t, k.moleculas, .3) });
  }
  // 3b: ...and the crystal grows from the six corners
  function redCrece(c, t) {
    backdrop(c, '#1d2a5e', '#2c2466');
    c.save(); c.globalAlpha = .12; for (let j = 0; j < 9; j++) for (let i = 0; i < 6; i++) { const hx = i * 200 + (j % 2) * 100, hy = j * 170 + 120; c.beginPath(); for (const p of hexPts(90, TAU / 12)) c.lineTo(hx + p[0], hy + p[1]); c.closePath(); stroke(c, '#ffffff', 5); } c.restore();
    snowfall(c, t, 18, { a: .5 });
    const g = lerp(.02, 1, tween(t, k.crece - .1, L.red.end + .5, ease.io)), R = 400, rot = 0;
    flake(c, CX, 790, R, { hist: HERO, grow: g, rot, mood: g > .3 ? 'happy' : 'shock' });
    const ek = pop(t, k.esquinas - .15, .3);
    for (let i = 0; i < 6; i++) { const [cx, cy] = tipOf(CX, 790, R, i, rot, 0, 1.2); if (ek > 0) sparkle(c, cx, cy, 30 * ek * (1 + .2 * Math.sin(t * 9 + i)), '#fff3b0'); }
    tag(c, 'Y el copo crece…', pop(t, crece + .05), 150, CREAM, 58);
    big(c, '…desde las 6 esquinas', CX, 1270, 64, ek, { fill: GOLD });
  }

  // 4: how do the six grow the same?
  const HX = CX, HY = 790, HR = 330;
  function iguales(c, t) {
    night(c, t, { town: false, top: '#1a1f55', bottom: '#3c3a86' });
    const rot = .04 * Math.sin(t);
    flake(c, HX, HY, HR, { hist: HERO, rot, mood: 'meh', look: [Math.sin(t * 2), 0] });
    tipFaces(c, HX, HY, HR, rot, 'meh', t, { k: pop(t, cut('iguales') + .05, .3), look: i => [Math.cos(t * 2 + i), Math.sin(t * 2 + i) * .5] });
    for (let i = 0; i < 3; i++) qmark(c, [250, 830, 540][i], [500, 520, 1240][i], pop(t, k.crecen + i * .12, .25), t, i);
    tag(c, '¿Cómo crecen iguales?', pop(t, cut('iguales') + .05), 150, CREAM, 58);
  }
  // 5: they don't even talk: each arm goes its own way
  function nada(c, t) {
    night(c, t, { town: false, moon: false, top: '#1a1f55', bottom: '#3c3a86' });
    const rot = .04 * Math.sin(t), out = tween(t, k.cada4 - .1, k.cada4 + .3);
    flake(c, HX, HY, HR, { hist: HERO, rot, mood: t > k.cada4 ? 'wink' : 'shock' });
    tipFaces(c, HX, HY, HR, rot, i => (t > k.cada4 ? (i % 2 ? 'sleepy' : 'meh') : 'meh'), t, { look: i => { const a = rot + i * TAU / 6 - TAU / 4; return [Math.cos(a) * out, Math.sin(a) * out]; } });
    // a crossed-out speech bubble
    const bk = pop(t, k.ni - .1, .3);
    if (bk > 0) at(c, 840, 330, .05, bk, bk, () => {
      round(c, [[-120, -70], [0, -100], [120, -70], [130, 30], [40, 70], [-10, 120], [-20, 70], [-120, 40]], CREAM, 9);
      for (const dx of [-50, 0, 50]) oval(c, dx, -10, 14, 14, INK);
      line(c, [[-110, -100], [110, 100]], 34, INK); line(c, [[-110, -100], [110, 100]], 18, RED);
    });
    stamp(c, '¡NI SE HABLAN!', 360, 330, pop(t, k.hablan - .05, .3), -.08, 64, RED);
    tag(c, 'Cada brazo, a lo suyo', pop(t, k.cada4 - .05), 1270, CREAM, 52);
  }

  // 6: but they travel together through the cloud: same cold, same humidity, at the same time
  function viaje(c, t) {
    const u = 6 * tween(t, cut('viaje'), L.viaje.end + .2, x => x), BH = 560, FY = 760;
    backdrop(c, '#1d2456', '#2a2e6a');
    for (let bb = -2; bb < 9; bb++) {
      const b = (bb + 6) % 6, cy = FY + (bb + .5 - u) * BH; if (cy < -BH || cy > H + BH) continue;
      c.fillStyle = mix('#232a66', BANDS[VJ[b].b], .38); c.fillRect(0, cy - BH / 2, W, BH);
      line(c, [[0, cy - BH / 2], [W, cy - BH / 2]], 6, 'rgba(255,255,255,.25)');
      cloud(c, 120 + 700 * hash(bb + 1), cy - 120, .55, 'rgba(240,244,255,.9)', .35); cloud(c, 980 - 600 * hash(bb + 5), cy + 150, .45, 'rgba(240,244,255,.9)', .3);
      // band label: a thermometer (cold level) and drops (humidity)
      const cold = .3 + .6 * hash(b * 3 + 2), drops = VJ[b].h > .7 ? 3 : VJ[b].h > .5 ? 2 : 1;
      box(c, 70, cy - 90, 40, 170, 20, CREAM, 7); box(c, 80, cy + 70 - 150 * cold, 20, 150 * cold, 10, '#4aa8ff', 0); oval(c, 90, cy + 100, 30, 30, '#4aa8ff', 7);
      for (let d = 0; d < drops; d++) { const dx = 990 - d * 0, dy = cy - 80 + d * 70; c.beginPath(); c.moveTo(dx, dy - 30); c.quadraticCurveTo(dx + 26, dy + 4, dx, dy + 22); c.quadraticCurveTo(dx - 26, dy + 4, dx, dy - 30); ink(c, '#9ff0d0', 6); }
    }
    snowfall(c, t, 20, { a: .6 });
    const rot = .1 * Math.sin(t * 1.1);
    flake(c, CX + 30 * Math.sin(t * 1.4), FY, 330, { hist: VJ, grow: clamp(u / 6 + .02), tint: .85, rot, mood: 'happy', look: [0, 1] });
    tag(c, 'Viajan juntos por la nube', pop(t, cut('viaje') + .05), 150, CREAM, 54);
    chip(c, 'mismo frío', 300, 1160, pop(t, k.frio5 - .1, .3), 46, 'rgba(40,110,200,.95)');
    chip(c, 'misma humedad', 760, 1160, pop(t, k.humedad5 - .1, .3), 46, 'rgba(30,140,110,.95)');
    stamp(c, '¡A LA VEZ!', CX, 1275, pop(t, k.vez - .1, .3), -.06, 60, BLUE);
  }

  // 7: and that decides the shape: plates, columns, stars (simplified morphology diagram)
  const DX = [270, 540, 810], DY = [1040, 690];
  function forma(c, t) {
    backdrop(c, '#1d2456', '#2a2e6a'); snowfall(c, t, 14, { a: .4 });
    box(c, 70, 260, 940, 1040, 40, 'rgba(250,246,236,.96)', 10);
    // axes
    line(c, [[170, 1170], [960, 1170]], 9); shape(c, [[960, 1150], [995, 1170], [960, 1190]], INK, 4);
    line(c, [[150, 1170], [150, 520]], 9); shape(c, [[130, 520], [150, 485], [170, 520]], INK, 4);
    at(c, 108, 840, -Math.PI / 2, 1, 1, () => text(c, '+ humedad', 0, 0, 40, { fill: '#2a8a70', lw: 0 }));
    ['≈ −2 °C', '≈ −6 °C', '≈ −15 °C'].forEach((s, i) => text(c, s, DX[i], 1215, 40, { fill: '#3a3a6a', lw: 0 }));
    text(c, 'temperatura en la nube', 560, 1262, 34, { fill: '#7a6a8a', lw: 0 });
    for (const x of [405, 675]) line(c, [[x, 470], [x, 1140]], 4, 'rgba(60,60,100,.15)');
    const ks = [pop(t, k.placas - .1, .3), pop(t, k.columnas - .1, .3), pop(t, k.estrellas6 - .1, .3)], names = ['placas', 'columnas', 'estrellas'], cols = ['#3f7fd0', '#8a5fd0', '#e0578f'];
    ks.forEach((kk, i) => {
      if (kk <= 0) return;
      at(c, DX[i], DY[0], 0, kk, kk, () => { if (i === 0) plate(c, 0, 0, 70); else if (i === 1) column(c, 0, 0, 130, 46); else plate(c, 0, 0, 74); });
      at(c, DX[i], DY[1], 0, kk, kk, () => { if (i === 0) plate(c, 0, 0, 62, { branches: .5 }); else if (i === 1) column(c, 0, 0, 230, 22, { hollow: 0 }); else flake(c, 0, 0, 120, { hist: [{ h: .9, b: 0 }, { h: .95, b: 0 }, { h: .85, b: 0 }, { h: .95, b: 0 }, { h: .8, b: 0 }, { h: .9, b: 0 }] }); });
      text(c, names[i], DX[i], 470, 50, { fill: cols[i], lw: 10, stroke: '#fffaf0', s: kk });
    });
    tag(c, 'Frío + humedad = forma', pop(t, cut('forma') + .05), 150, CREAM, 56);
    text(c, 'Esquema simplificado · Nakaya, años 30', CX, 320, 34, { fill: '#7a6a8a', lw: 0, s: pop(t, k.decide, .3) });
  }

  // 8: each crystal makes its own trip; that's why no two are alike
  const ENDS = [[175, 930], [415, 990], [665, 930], [905, 990]];
  function camino(c, t) {
    night(c, t, { moon: false });
    const p = tween(t, cut('camino'), k.viaje7 + .5, ease.out);
    ENDS.forEach(([ex, ey], i) => {
      const xs = s => ex + 90 * Math.sin(s * (5 + i * 1.7) + i * 2) * (1 - s), ys = s => lerp(260, ey, s);
      c.save(); c.setLineDash([18, 16]); c.beginPath();
      for (let j = 0; j <= 40; j++) { const s = j / 40 * p; j ? c.lineTo(xs(s), ys(s)) : c.moveTo(xs(s), ys(s)); }
      stroke(c, BANDS[[0, 2, 3, 4][i]], 8); c.restore();
      flake(c, xs(p), ys(p), 105, { hist: history(11 + i * 7), grow: .25 + .75 * p, rot: t * .3 + i, tint: .3 });
    });
    tag(c, 'Cada uno, su viaje', pop(t, cut('camino') + .05), 150, CREAM, 58);
    stamp(c, '¡NO HAY DOS IGUALES!', CX, 1180, pop(t, k.eso7 - .05, .3), -.05, 62, RED);
    pow10(c, CX, 300, 46, pop(t, k.iguales7 - .1, .3), '≈ ', ' moléculas por copo');
  }

  // 9: a farmer photographed more than five thousand... and never saw two alike
  function bentley(c, t) {
    barn(c, t);
    const fl = Math.max(0, 1 - Math.abs(t - k.fotografio - .2) / .25);
    oldCamera(c, 330, 1215, 1, { t, flash: fl, slide: (x, y) => flake(c, x, y - 10, 34, { hist: history(5) }) });
    person(c, 770, 1225, .9, { t, coat: '#5c6e8a', hat: 'farmer', beard: 1, mood: t > k.fotografio ? 'happy' : 'meh', arms: [1.2 + .1 * Math.sin(t * 3), .3], look: [-.6, 0], scarf: '#c0504a' });
    tag(c, 'Vermont (EE. UU.), 1885', pop(t, cut('bentley') + .05), 150, CREAM, 54);
    chip(c, 'Wilson Bentley, granjero', 770, 1290, pop(t, k.granjero, .3), 40);
    if (fl > 0) { c.save(); c.globalAlpha = fl * .5; c.fillStyle = '#fffbe0'; c.fillRect(0, 0, W, H); c.restore(); }
  }
  function bentleyMil(c, t) {
    backdrop(c, '#2a1418', '#3e1e24');
    const N = 25, t0 = milCut - .3, t1 = k.mil + .2;
    for (let i = 0; i < N; i++) {
      const col = i % 5, row = Math.floor(i / 5), x = 130 + col * 205, y = 280 + row * 190, kk = i % 3 === 0 ? 1 : pop(t, lerp(t0, t1, hash(i * 3.1)), .2);
      photoPlate(c, x, y, 150, 20 + i, kk, .06 * (hash(i) - .5));
      if (t > k.nunca && kk > 0) { const ne = pop(t, k.nunca + hash(i) * .4, .2); if (ne > 0) text(c, '≠', x + 58, y + 50, 48, { s: ne, fill: RED, lw: 9 }); }
    }
    const n = Math.floor(5000 * ease.out(inv(milCut, k.mil + .3, t))), ns = n >= 1000 ? `${Math.floor(n / 1000)}.${String(n % 1000).padStart(3, '0')}` : String(n);
    at(c, CX, 660, -.04, 1, 1, () => { box(c, -300, -110, 600, 220, 40, GOLD, 12); text(c, '+' + ns, 0, 6, 150, { fill: INK, lw: 0 }); });
    tag(c, 'Fotos de copos', 1, 150, CREAM, 54);
    stamp(c, '¡TODOS DISTINTOS!', CX, 1230, pop(t, k.iguales8 - .1, .3), -.05, 64, RED);
  }

  // 10: a scientist collected two nearly identical ones... but they were little columns, not stars
  function knight(c, t) {
    storm(c, t);
    const px = lerp(-320, 1400, inv(cut('knight') - .6, L.knight.end + .4, t));
    plane(c, px, 420 + 20 * Math.sin(t * 2), .9, t, { rot: .03 * Math.sin(t * 1.5) });
    const pk = pop(t, cut('knight') + .05, .3), out = tween(t, k.casi9 - .3, k.casi9 + .1, ease.in);
    if (out < 1) at(c, CX, 880, 0, (1 - out) * pk, (1 - out) * pk, () => paper(c, 0, 0, 640, 520, -.04, '«¿No hay dos iguales?»', 'Nancy Knight (NCAR) · 1988'));
    const mk = tween(t, k.casi9 - .1, k.casi9 + .25, ease.back);
    if (mk > 0) magnifier(c, CX, 900, 300 * mk, () => {
      backdrop(c, '#1a2240', '#26305a');
      box(c, CX - 300, 820, 600, 160, 10, 'rgba(220,240,255,.25)', 0);
      column(c, CX - 110, 880, 170, 62, { rot: .1, mood: 'happy' }); column(c, CX + 110, 885, 175, 60, { rot: .14, mood: 'happy' });
      text(c, '≈', CX, 1050, 90, { fill: GOLD, lw: 14 });
    }, { handle: [1.2, 1] });
    tag(c, 'Una científica, 1988', pk, 150, CREAM, 56);
    big(c, 'casi idénticos', CX, 1290, 64, pop(t, k.identicos9 - .1, .3), { fill: GOLD });
  }
  function knightCol(c, t) {
    storm(c, t);
    magnifier(c, CX, 760, 330, () => {
      backdrop(c, '#1a2240', '#26305a');
      column(c, CX - 120, 750, 220, 76, { rot: .1, mood: 'shock' }); column(c, CX + 120, 756, 226, 74, { rot: .14, mood: 'shock' });
    }, { handle: [1.2, 1] });
    stamp(c, '¡COLUMNITAS!', CX, 270, pop(t, k.columnitas - .1, .3), -.06, 76, BLUE);
    text(c, 'huecas', 190, 520, 56, { fill: CREAM, lw: 10, s: pop(t, k.columnitas + .2, .3), rot: .12 });
    const sk = pop(t, k.estrellas9 - .15, .3);
    if (sk > 0) at(c, 300, 1220, 0, sk, sk, () => { text(c, 'no', -110, 0, 66, { fill: CREAM, lw: 12 }); flake(c, 40, 0, 66, { hist: TW }); line(c, [[-40, -90], [120, 90]], 26, INK); line(c, [[-40, -90], [120, 90]], 14, RED); });
  }

  // 11: and the physicist? two crystals side by side, with the same changes of cold and humidity
  function lab(c, t) {
    labRoom(c, t);
    const g = lerp(.03, 1, tween(t, k.crecer - .1, L.lab.end + .4, x => x));
    const step = s => [.3, .7, .45, .85, .55, .75][Math.min(5, Math.floor(clamp(s) * 6))];
    const cold = lerp(.3, step(g), tween(t, k.cambios - .4, k.cambios, ease.io)), hum = lerp(.3, step(g + .08), tween(t, k.cambios - .4, k.cambios, ease.io));
    chamber(c, 400, 1230, 640, 920, () => {
      snowfall(c, t, 10, { a: .5, size: .5 });
      flake(c, 255, 640, 150, { hist: TW, grow: g, rot: .1, mood: g > .2 ? 'happy' : null });
      flake(c, 545, 640, 150, { hist: TW, ...TWIN_B, grow: g, rot: .1, mood: g > .2 ? 'happy' : null });
      const lk = pop(t, k.lado - .1, .3);
      if (lk > 0) { line(c, [[300, 860], [500, 860]], 22, INK); line(c, [[300, 860], [500, 860]], 10, GOLD); for (const [x, d] of [[290, -1], [510, 1]]) shape(c, [[x + d * 20, 860], [x - d * 14, 836], [x - d * 14, 884]], GOLD, 6); chip(c, 'lado a lado', 400, 930, lk, 40, 'rgba(250,240,220,.95)', INK); }
    }, { t, cold, hum });
    person(c, 890, 1250, .8, { t, coat: '#f4f1ea', hat: 'beanie', glasses: true, mood: 'happy', arms: [1.4 + .1 * Math.sin(t * 2.5), .2], look: [-.7, 0] });
    tag(c, '¿Y el físico?', pop(t, cut('lab') + .05), 150, CREAM, 60);
    chip(c, 'Kenneth Libbrecht · Caltech', CX, 262, pop(t, k.fisico10 + .1, .3), 38);
    chip(c, 'mismos cambios', 880, 520, pop(t, k.mismos - .1, .3), 40, GOLD, INK);
  }

  // 12: result? twins! like real ones: nearly identical
  const GA = [280, 740], GB = [800, 740], GR = 240;
  function gemelos(c, t) {
    night(c, t, { town: false, top: '#231a55', bottom: '#4a3a8e' });
    const r = .04 * Math.sin(t * .9);
    flake(c, ...GA, GR, { hist: TW, rot: r, mood: 'happy', look: [.6, 0], glow: .6 });
    flake(c, ...GB, GR, { hist: TW, ...TWIN_B, rot: r, mood: t > k.casi11 ? 'wink' : 'happy', look: [-.6, 0], glow: .6 });
    big(c, '≈', CX, 750, 150, pop(t, cut('gemelos') + .2, .3), { fill: GOLD });
    tag(c, '¿Resultado?', pop(t, cut('gemelos') + .05) * (1 - inv(k.gemelos - .4, k.gemelos - .25, t)), 150, CREAM, 60);
    stamp(c, '¡GEMELOS!', CX, 250, pop(t, k.gemelos - .05, .3), -.06, 96, BLUE);
    if (t > k.gemelos) sparkles(c, CX, 720, 430, t, k.gemelos, 10, '#ffffff');
    const ck = tween(t, k.casi11 - .15, k.casi11 + .3, ease.out);
    if (ck > 0) { // circle the branch that came out a bit different
      const [ox, oy] = (() => { const a = r + 1 * TAU / 6 - TAU / 4, rr = GR * (.17 + .83 * (4.3 / 6)); return [GB[0] + Math.cos(a) * rr, GB[1] + Math.sin(a) * rr]; })();
      c.save(); ell(c, ox, oy, 70, 70, 0, -Math.PI / 2, -Math.PI / 2 + TAU * ck); c.lineWidth = 22; c.strokeStyle = INK; c.stroke(); c.lineWidth = 11; c.strokeStyle = RED; c.stroke(); c.restore();
    }
    big(c, 'casi idénticos', CX, 1120, 80, pop(t, k.casi11 - .1, .3), { fill: CREAM });
    chip(c, 'en el laboratorio: 2 mm · 16 min', CX, 1240, pop(t, k.verdad - .1, .3), 36);
  }

  // 13: next time it snows, look closely: it's the map of its trip
  function final(c, t) {
    night(c, t);
    const up = tween(t, cut('final'), k.proxima + .3, ease.out), my = lerp(1450, 1150, up);
    c.save(); c.beginPath(); c.rect(0, 0, W, 1330); c.clip();
    mitten(c, CX, my, .6, -.05);
    c.restore();
    const fall = tween(t, cut('final'), k.nieve12 + .3, ease.io); // a crystal drifts down into the mitten
    flake(c, CX + 120 * Math.sin(fall * 5) * (1 - fall), lerp(560, my - 95, fall), lerp(190, 55, fall), { hist: VJ, rot: .2 + (1 - fall) * t, glow: .5, mood: fall < .8 ? 'happy' : null });
    const mk = tween(t, k.mira - .15, k.mira + .25, ease.back);
    if (mk > 0) magnifier(c, CX, 650, 300 * mk, () => {
      backdrop(c, '#2a3170', '#3c3a86');
      flake(c, CX, 650, 265, { hist: VJ, rot: .2, tint: tween(t, k.mapa - .3, k.mapa + .3), mood: 'happy', look: [0, -.5] });
    }, { handle: [1.4, .5] });
    tag(c, 'Cuando nieve, mira de cerca', pop(t, cut('final') + .05), 150, CREAM, 52);
    stamp(c, '¡EL MAPA DE SU VIAJE!', CX, 1050, pop(t, k.mapa - .05, .3), -.05, 60, PINK);
    if (t > k.viaje12) sparkles(c, CX, 650, 360, t, k.viaje12, 8, '#ffffff');
  }

  const shots = [
    ['hook', 0, hook],
    ['seis', cut('seis'), seis],
    ['red', cut('red'), red],
    ['red_crece', crece, redCrece],
    ['iguales', cut('iguales'), iguales],
    ['nada', cut('nada'), nada],
    ['viaje', cut('viaje'), viaje],
    ['forma', cut('forma'), forma],
    ['camino', cut('camino'), camino],
    ['bentley', cut('bentley'), bentley],
    ['bentley_mil', milCut, bentleyMil],
    ['knight', cut('knight'), knight],
    ['knight_col', colCut, knightCol],
    ['lab', cut('lab'), lab],
    ['gemelos', cut('gemelos'), gemelos],
    ['final', cut('final'), final],
  ];
  const cue = (t, sfx, gain = 1, o = {}) => ({ t: +Math.max(0, t).toFixed(3), sfx, gain, ...o });
  const tinkles = (t0, t1, n, g = .3) => Array.from({ length: n }, (_, i) => cue(lerp(t0, t1, i / Math.max(1, n - 1)), 'tap', g, { pitch: 1.3 + .25 * (i % 3) }));
  const cues = [
    cue(.05, 'shimmer', .4), cue(k.iguales0 - .05, 'tap', .4, { pitch: 1.2 }), cue(k.fisico0 - .2, 'slide_up', .35), cue(k.fabrico, 'shimmer', .45), cue(k.gemelos0 - .05, 'pop', .55), cue(k.gemelos0, 'sting', .45),
    cue(cut('seis') + .05, 'whoosh', .35), ...Array.from({ length: 6 }, (_, i) => cue(lerp(k.seis1 - .1, k.brazosE - .1, i / 5), 'pop', .35, { pitch: .9 + i * .1 })),
    cue(cut('red'), 'whoosh', .4, { pitch: 1.2 }), cue(k.ordena - .1, 'bubbles', .3), cue(k.hexagonos - .1, 'snap', .45, { pitch: 1.3 }), cue(k.hexagonos, 'shimmer', .4),
    cue(crece, 'slide_up', .35, { pitch: 1.2 }), ...tinkles(k.crece, k.esquinas, 5), cue(k.esquinas - .1, 'shimmer', .45),
    cue(cut('iguales') + .05, 'pop', .35), cue(k.crecen, 'boing', .3, { pitch: 1.1 }),
    cue(k.ni - .1, 'pop', .4), cue(k.hablan - .05, 'thud', .5), cue(k.hablan, 'snap', .35), cue(k.cada4 - .05, 'slide_up', .3, { pitch: .8 }), cue(k.suyo, 'laugh_bubbles', .3),
    cue(cut('viaje') + .05, 'whoosh', .45, { pitch: .8 }), cue(k.frio5 - .1, 'tap', .4, { pitch: 1.2 }), cue(k.humedad5 - .1, 'bubble', .4), cue(k.vez - .1, 'sting', .4),
    cue(cut('forma') + .05, 'slide_up', .3), cue(k.placas - .1, 'pop', .4), cue(k.columnas - .1, 'pop', .4, { pitch: 1.15 }), cue(k.estrellas6 - .1, 'pop', .45, { pitch: 1.3 }), cue(k.estrellas6, 'shimmer', .35),
    cue(cut('camino') + .05, 'whoosh', .4), cue(k.eso7 - .05, 'thud', .5), cue(k.iguales7 - .1, 'pop', .35),
    cue(cut('bentley') + .05, 'pop', .35), cue(k.fotografio + .15, 'snap', .6, { pitch: .8 }), cue(k.fotografio + .2, 'shimmer', .3),
    cue(milCut, 'whoosh', .35), ...Array.from({ length: 8 }, (_, i) => cue(lerp(milCut, k.mil + .2, i / 7), 'pop', .22, { pitch: .9 + i * .06 })), cue(k.mil, 'sting', .45), cue(k.iguales8 - .1, 'thud', .45),
    cue(cut('knight'), 'jet', .3), cue(k.casi9 - .1, 'whoosh', .4, { pitch: 1.2 }), cue(k.identicos9 - .1, 'tap', .4), cue(colCut, 'pop', .35), cue(k.columnitas - .1, 'boing', .45), cue(k.estrellas9 - .15, 'snap', .4),
    cue(cut('lab') + .05, 'pop', .35), cue(k.crecer, 'slide_up', .3), cue(k.lado - .1, 'tap', .35), cue(k.cambios - .3, 'clonk', .35), cue(k.mismos - .1, 'pop', .35),
    cue(cut('gemelos') + .2, 'pop', .35), cue(k.gemelos - .05, 'sting', .5), cue(k.gemelos, 'shimmer', .5), cue(k.casi11 - .1, 'tap', .4, { pitch: 1.1 }),
    cue(cut('final') + .05, 'slide_up', .35), cue(k.mira - .15, 'whoosh', .4), cue(k.mapa - .05, 'pop', .45), cue(k.mapa, 'shimmer', .5), cue(L.final.end + .2, 'shimmer', .35),
  ].sort((a, b) => a.t - b.t);
  const music = { bpm: 96, sections: [{ t: 0, mood: 'sneaky' }, { t: cut('seis'), mood: 'walk' }, { t: cut('iguales'), mood: 'sneaky' }, { t: cut('viaje'), mood: 'warm' },
    { t: cut('camino'), mood: 'walk' }, { t: cut('bentley'), mood: 'warm' }, { t: cut('knight'), mood: 'sneaky' }, { t: cut('lab'), mood: 'walk' }, { t: cut('gemelos'), mood: 'warm' }] };
  return { duration, shots, cues, music };
}
