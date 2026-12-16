// "La nieve de ¡Qué bello es vivir! llevaba espuma de extintor": choreography. Every action is keyed to a spoken word from timing.json.
// The film is named as typed text only; no actor, character, scene, still, poster or music of it. The award is a plain certificate
// (no statuette, no logo) and is never called «Óscar». Snow is a closed-form function of t (see snowfall in cast.js).
import * as E from '/src/stage/engine.js';
import { CREAM, GOLD, RED, SNOW, SNOW2, backlot, boomMic, booth, box, canister, certificate, clapper, cornflake, curtains, curve, envelope, extinguisher,
  flakeBox, flakeHeap, flakeStream, flame, foamJet, footprint, line, lightbulb, oval, person, round, shape, snowfall, soapBar, soundstage, sparkle, sparkles,
  stageFloor, sugarSack, thermometer, townSet, vat, vuMeter, waterJug, windFan, workshop } from '/videos/nieve-falsa/cast.js';
const { clamp, lerp, inv, ease, tween, hash, at, ink, text, INK, W, H, CX, TAU } = E;

// ---------- helpers ----------
const pop = (t, a, d = .3) => ease.back(inv(a, a + d, t));
const big = (c, s, x, y, size, k, o = {}) => { if (k > 0) text(c, s, x, y, size, { s: k, fill: GOLD, lw: size * .16, ...o }); };
function tag(c, s, k, y = 150, fill = GOLD, size = 62, x = CX) {
  if (k <= 0) return;
  c.font = `${size}px Lilita`; const w = c.measureText(s).width + 90;
  at(c, x, y, -.03, k * .9, k * .9, () => { c.beginPath(); c.roundRect(-w / 2, -size * .9, w, size * 1.8, size * .9); ink(c, fill, 10); text(c, s, 0, 2, size, { lw: 0, fill: INK }); });
}
function stamp(c, s, x, y, k, rot = -.14, size = 84, col = RED) {
  if (k <= 0) return;
  c.font = `${size}px Lilita`; const w = c.measureText(s).width + 80;
  at(c, x, y, rot, k * 1.08, k * 1.08, () => { c.beginPath(); c.roundRect(-w / 2, -size * .85, w, size * 1.7, 18); c.fillStyle = 'rgba(255,245,235,.94)'; c.fill(); c.lineWidth = 26; c.strokeStyle = INK; c.stroke(); c.lineWidth = 14; c.strokeStyle = col; c.stroke(); text(c, s, 0, 4, size, { fill: col, lw: 12 }); });
}
function callout(c, s, x, y, k, tx, ty, fill = CREAM, size = 50) {
  if (k <= 0) return;
  const ex = lerp(x, tx, clamp(k)), ey = lerp(y, ty, clamp(k));
  c.save(); c.lineCap = 'round'; c.beginPath(); c.moveTo(x, y); c.lineTo(ex, ey); c.lineWidth = 18; c.strokeStyle = INK; c.stroke(); c.lineWidth = 8; c.strokeStyle = fill; c.stroke(); c.restore();
  if (k > .95) oval(c, tx, ty, 16, 16, fill, 7);
  tag(c, s, k, y, fill, size, x);
}
// Typed title card: characters appear one by one from t0.
function typed(c, s, t, t0, y = 150, size = 54) {
  if (t < t0) return;
  const n = Math.min(s.length, Math.floor((t - t0) * 34) + 1), shown = s.slice(0, n);
  c.font = `${size}px Lilita`; const w = c.measureText(s).width + 90;
  at(c, CX, y, -.02, 1, 1, () => {
    c.beginPath(); c.roundRect(-w / 2, -size * .95, w, size * 1.9, 16); ink(c, CREAM, 10);
    text(c, shown, -w / 2 + 45, 2, size, { lw: 0, fill: INK, align: 'left' });
    if (n < s.length || Math.floor(t * 2.5) % 2 === 0) { c.font = `${size}px Lilita`; box(c, -w / 2 + 50 + c.measureText(shown).width, -size * .5, 8, size, 2, INK, 0); }
  });
}
// Comic onomatopoeia burst.
function burst(c, s, x, y, k, rot = 0, size = 70, fill = '#fff3b0') {
  if (k <= 0) return;
  at(c, x, y, rot, k, k, () => {
    const pts = []; for (let i = 0; i < 18; i++) { const a = i / 18 * TAU, r = (i % 2 ? .62 : 1) * size * 2.1; pts.push([Math.cos(a) * r * 1.25, Math.sin(a) * r * .8]); }
    shape(c, pts, fill, 9);
    text(c, s, 0, 4, size, { fill: RED, lw: 12 });
  });
}
const fade = (t, a, b, d = .15) => inv(a, a + d, t) * (1 - inv(b, b + d, t));
function micStand(c, x, y, s) { at(c, x, y, 0, s, s, () => { box(c, -90, -24, 180, 24, 10, '#3a3a48', 7); line(c, [[0, -20], [0, -560]], 14); line(c, [[0, -20], [0, -560]], 6, '#9a9aa8'); line(c, [[0, -560], [-60, -620]], 12); box(c, -120, -690, 80, 110, 36, '#5a5a6a', 8); for (let i = 0; i < 3; i++) line(c, [[-110, -660 + i * 26], [-50, -660 + i * 26]], 4, '#9a9aa8'); }); }
function bubbleSay(c, s, x, y, k, w = 220) { if (k <= 0) return; at(c, x, y, 0, k, k, () => { c.beginPath(); c.roundRect(-w / 2, -60, w, 110, 40); ink(c, '#fff', 8); shape(c, [[-30, 46], [-70, 100], [6, 48]], '#fff', 0); text(c, s, 0, -4, 50, { fill: INK, lw: 0 }); }); }
function check(c, x, y, k) { if (k <= 0) return; at(c, x, y, 0, k, k, () => { oval(c, 0, 0, 60, 60, '#5aa86a', 9); line(c, [[-28, 2], [-6, 26], [30, -24]], 16, '#fff'); }); }

export function create(T) {
  const n = s => s.toLowerCase().replace(/[^a-záéíóúñü0-9]/g, '');
  const when = (line, word, edge = 'start', nth = 0) => {
    const w = T.words.filter(x => x.line === line && n(x.w) === word)[nth];
    if (!w) throw new Error(`cue not found: ${line}/${word}`);
    return w[edge];
  };
  const L = Object.fromEntries(T.lines.map(l => [l.id, l])), cut = id => L[id].start - .14;
  const duration = Math.round((L.final.end + 1.5) * 30) / 30;
  const k = {
    nieve0: when('hook', 'nieve'), que: when('hook', 'qué'), llevaba: when('hook', 'llevaba'), espuma0: when('hook', 'espuma'), extintor0: when('hook', 'extintor'),
    antes: when('antes', 'antes'), cine1: when('antes', 'cine'), nevar1: when('antes', 'nevar'), copos: when('antes', 'copos'), pintados: when('antes', 'pintados'), blanco: when('antes', 'blanco'),
    problema: when('crujen', 'problema'), pisarlos: when('crujen', 'pisarlos'), crujian: when('crujen', 'crujían'),
    tanto: when('doblar', 'tanto'), volver: when('doblar', 'volver'), grabar3: when('doblar', 'grabar'), dialogos: when('doblar', 'diálogos'),
    pelicula4: when('efectos', 'película'), equipo: when('efectos', 'equipo'), efectos4: when('efectos', 'efectos'), probo: when('efectos', 'probó'), otra: when('efectos', 'otra'),
    cronicas: when('receta', 'crónicas'), espuma5: when('receta', 'espuma'), jabon: when('receta', 'jabón'), azucar: when('receta', 'azúcar'), agua: when('receta', 'agua'),
    miles: when('litros', 'miles'), presion: when('litros', 'presión'), ventiladores: when('litros', 'ventiladores'), enormes: when('litros', 'enormes'), silenciosos: when('litros', 'silenciosos'),
    quedaba: when('huellas', 'quedaba'), ropa: when('huellas', 'ropa'), dejaba: when('huellas', 'dejaba'), huellas: when('huellas', 'huellas'), no7: when('huellas', 'no'), crujia: when('huellas', 'crujía'),
    fin: when('directo', 'fin'), grabar8: when('directo', 'grabar'), sonido: when('directo', 'sonido'), directo: when('directo', 'directo'),
    escenas: when('verano', 'escenas'), rodaron: when('verano', 'rodaron'), verano: when('verano', 'verano'), ola: when('verano', 'ola'), calor: when('verano', 'calor'),
    pelicula10: when('nominada', 'película'), cinco: when('nominada', 'cinco'), nominaciones: when('nominada', 'nominaciones'), oscar: when('nominada', 'óscar'), no10: when('nominada', 'no'), ninguno: when('nominada', 'ninguno'),
    anos: when('premio', 'años'), despues: when('premio', 'después'), tecnicos: when('premio', 'técnicos'), estudio: when('premio', 'estudio'), premio: when('premio', 'premio'), academia: when('premio', 'academia'),
    nueva: when('final', 'nueva'), nevar12: when('final', 'nevar'), cine12: when('final', 'cine'),
  };
  const TITLE = '¡Qué bello es vivir! (1946)';

  // 1: the snow of the film... contained fire-extinguisher foam!
  function hook(c, t) {
    soundstage(c, t);
    townSet(c, t);
    const sp = tween(t, k.llevaba - .4, k.llevaba + .3, ease.out);
    snowfall(c, t, { n: 70, alpha: .95 * tween(t, k.llevaba, k.espuma0 + .2), wind: .05, y1: 1300 });
    extinguisher(c, 170, 1290, 1.02, { t, spray: sp, ang: -.95, len: 640, rot: .04 * E.ring(t, k.llevaba - .3, 4, 5) });
    typed(c, TITLE, t, .15, 150, 54);
    stamp(c, '¡ESPUMA DE EXTINTOR!', CX, 320, pop(t, k.espuma0 + .1, .3), -.06, 66, RED);
  }

  // 2: before, in films it used to "snow"... cornflakes painted white
  function antes(c, t) {
    soundstage(c, t, { beams: .7 });
    townSet(c, t, { snowRoofs: 0, snowDepth: 0 });
    stageFloor(c, 1300);
    const fall = tween(t, k.nevar1 - .2, k.nevar1 + .4);
    snowfall(c, t, { n: 34, flakes: 'flake', alpha: fall, speed: 160, y1: 1300, seed: 2 });
    flakeHeap(c, 540, 1230, 900, tween(t, k.nevar1, L.antes.end + .3));
    // the grip pours a plain box from the left
    const inP = tween(t, cut('antes'), cut('antes') + .4, ease.out);
    person(c, { x: lerp(-200, 230, inP), y: 1290, s: .95, t, role: 'grip', arms: 'pour', mood: 'happy', held: () => flakeBox(c, 200, -700, .7, 2.3) });
    const bx = lerp(-200, 230, inP) + 200 * .95 + 79, by = 1290 - 700 * .95 + 70;
    flakeStream(c, bx, by, 1230, t, tween(t, k.cine1, k.nevar1));
    tag(c, 'Antes…', pop(t, cut('antes') + .05) * (1 - inv(k.copos - .25, k.copos - .1, t)), 150, CREAM, 64);
    tag(c, '¡Copos de maíz!', pop(t, k.copos - .1, .35), 330, GOLD, 62, 700);
    tag(c, 'pintados de blanco', pop(t, k.pintados - .05), 450, CREAM, 50, 700);
    const ck = pop(t, k.copos - .05, .35); if (ck > 0) cornflake(c, 760, 640, 70 * ck, .3 * Math.sin(t * 2));
  }

  // 3: the problem? stepping on them... they crunched!
  function crujen(c, t) {
    soundstage(c, t, { beams: .7 });
    townSet(c, t, { snowRoofs: 0, snowDepth: 0 });
    stageFloor(c, 1300);
    flakeHeap(c, 540, 1230, 1000, 1);
    const w = tween(t, cut('crujen'), L.crujen.end + .3, x => x), ex = lerp(140, 520, w);
    person(c, { x: ex, y: 1280, s: .88, t, role: 'extra', walk: w < 1 ? 1 : 0, mood: t > k.crujian ? 'shock' : 'happy' });
    const loud = t > k.pisarlos - .1;
    person(c, { x: 890, y: 1290, s: .82, t, role: 'sound', arms: t > k.crujian - .1 ? 'ears' : 'down', mood: loud ? 'wince' : 'flat', flip: true, shake: t > k.crujian ? 1 : 0 });
    tag(c, '¿El problema?', pop(t, k.problema - .15) * (1 - inv(k.pisarlos - .1, k.pisarlos + .05, t)), 150, CREAM, 62);
    // footstep crunches on a fixed schedule
    const steps = [k.pisarlos, k.pisarlos + .39, k.crujian, k.crujian + .39, k.crujian + .78];
    steps.forEach((ts, i) => { const kk = pop(t, ts, .18) * (1 - inv(ts + .7, ts + .9, t)); burst(c, i % 2 ? '¡CRUNCH!' : '¡CRAC!', 260 + (i % 3) * 230, 300 + (i % 2) * 260, kk * (i >= 2 ? 1.1 : .8), (i % 2 ? .12 : -.12), 58); });
  }

  // 4: so much that dialogue often had to be recorded again
  function doblar(c, t) {
    booth(c, t, { rec: t > k.grabar3 ? 1 : 0 });
    person(c, { x: 360, y: 1290, s: .95, t, role: 'extra', arms: 'down', mood: t > k.volver ? 'flat' : 'happy' });
    micStand(c, 610, 1290, 1);
    bubbleSay(c, '¡Otra vez!', 760, 560, pop(t, k.dialogos - .1), 320);
    // the sound engineer behind the window
    c.save(); c.beginPath(); c.roundRect(560, 240, 440, 300, 16); c.clip();
    person(c, { x: 800, y: 760, s: .62, t, role: 'sound', arms: 'down', mood: 'flat' });
    c.restore();
    const cl = pop(t, k.tanto - .1, .35);
    if (cl > 0) clapper(c, 820, 1060, .68 * cl, 1 - tween(t, k.volver - .05, k.volver + .05), 'TOMA 2', .08);
    tag(c, 'Diálogos', pop(t, k.grabar3 - .15), 150, GOLD, 64);
  }

  // 5: for this film, the effects team tried something else
  function efectos(c, t) {
    workshop(c, t);
    const inP = tween(t, cut('efectos'), cut('efectos') + .45, ease.out);
    person(c, { x: lerp(1000, 540, inP), y: 1290, s: 1.02, t, role: 'tech', arms: t > k.otra ? 'point' : 'down', mood: t > k.otra ? 'happy' : 'flat', look: t > k.probo ? 0 : -.6 });
    typed(c, TITLE, t, cut('efectos') + .05, 150, 50);
    tag(c, 'Equipo de efectos', pop(t, k.efectos4 - .1), 290, GOLD, 58);
    lightbulb(c, 820, 600, .7, pop(t, k.otra - .05, .35));
  }

  // 6: according to accounts: extinguisher foam, soap, sugar and water
  function receta(c, t) {
    workshop(c, t, { board: false });
    const items = [[k.espuma5, 'espuma de extintor'], [k.jabon, 'jabón'], [k.azucar, 'azúcar'], [k.agua, 'agua']];
    const fill = clamp(items.filter(([ts]) => t > ts + .35).length / 4 + tween(t, k.espuma5, k.espuma5 + 1) * .2);
    vat(c, 540, 870, 1, { t, fill: Math.min(1, fill), stir: .3 * Math.sin(t * 3) * inv(k.agua, k.agua + .4, t), bubble: inv(k.agua, k.agua + .5, t) });
    // extinguisher squirts into the vat
    const xIn = tween(t, cut('receta'), k.espuma5 - .2, ease.out);
    extinguisher(c, lerp(-200, 120, xIn), 1290, .72, { t, spray: tween(t, k.espuma5, k.espuma5 + .3) * (1 - tween(t, k.jabon, k.jabon + .3)), ang: -.55, len: 560 });
    // the rest fly in from the right on an arc
    const fly = (ts, draw) => { const u = tween(t, ts - .2, ts + .3, ease.in); if (u <= 0 || u >= 1) return; draw(lerp(1150, 560, u), lerp(620, 900, u) - 220 * Math.sin(u * Math.PI), 1 - .5 * u); };
    fly(k.jabon, (x, y, s) => soapBar(c, x, y, .8 * s, t * 3));
    fly(k.azucar, (x, y, s) => sugarSack(c, x, y, .8 * s, -.4));
    fly(k.agua, (x, y, s) => waterJug(c, x, y, .8 * s, -1.2));
    tag(c, 'Según las crónicas', pop(t, cut('receta') + .05), 140, CREAM, 52);
    items.forEach(([ts, s], i) => tag(c, s, pop(t, ts - .08), 270 + i * 120, GOLD, 58));
    if (t > k.agua + .3) sparkles(c, 540, 880, 300, t, k.agua + .3, 10);
  }

  // 7: thousands of litres, shot under pressure with huge fans... and almost silent
  function litros(c, t) {
    soundstage(c, t);
    townSet(c, t);
    const gust = tween(t, k.ventiladores - .2, k.ventiladores + .6);
    snowfall(c, t, { n: 90, wind: .05 + .5 * gust, speed: 140, y1: 1300, seed: 5 });
    const fz = pop(t, k.ventiladores - .15, .35);
    windFan(c, 210, 700, .78 + .12 * fz, { t, spin: .4 + 1.2 * gust });
    for (const [x, s] of [[860, .55], [990, .5]]) canister(c, x, 1290, s, { t, p: lerp(.2, .95, tween(t, k.presion - .1, k.presion + .2, ease.back)) });
    const hose = tween(t, k.presion - .1, k.presion + .2);
    if (hose > 0) foamJet(c, 860, 1020, -1.9, 380 * hose, t, 18);
    tag(c, '¡Miles de litros!', pop(t, k.miles - .1), 150, GOLD, 62);
    stamp(c, '¡CASI SILENCIOSOS!', CX + 60, 330, pop(t, k.silenciosos - .05, .3), -.06, 62, '#2f6a6a');
    if (t > k.silenciosos) bubbleSay(c, 'shhh…', 400, 500, pop(t, k.silenciosos + .05), 220);
  }

  // 8: it stayed on clothes. It left footprints... and didn't crunch!
  function huellas(c, t) {
    soundstage(c, t, { beams: .8 });
    townSet(c, t, { ground: 1010 });
    round(c, [[-60, 1000], [400, 980], [800, 1000], [1140, 990], [1140, 1310], [-60, 1310]], SNOW, 9);
    stageFloor(c, 1300);
    snowfall(c, t, { n: 40, speed: 80, y1: 1300, seed: 8, alpha: .8 });
    // footprints appear walking away to the back right
    const fp = [[620, 1250, .9], [720, 1190, .8], [790, 1130, .7], [880, 1085, .6], [940, 1045, .5]];
    fp.forEach(([x, y, s], i) => footprint(c, x, y, s * 1.3, pop(t, k.dejaba + i * .16, .2), i % 2 ? .25 : -.1));
    person(c, { x: 330, y: 1280, s: .98, t, role: 'extra', mood: 'happy' });
    // snow sticking to the coat
    const st = tween(t, k.quedaba, k.ropa + .2);
    for (let i = 0; i < 14; i++) if (hash(i + 2) < st) oval(c, 330 + (hash(i) - .5) * 260, 1280 - .98 * (160 + 300 * hash(i + 7)), 10 + 6 * hash(i + 3), 10 + 6 * hash(i + 3), '#fff', 4);
    callout(c, 'en la ropa', 190, 420, pop(t, k.ropa - .15, .35), 222, 1060, CREAM, 52);
    callout(c, 'huellas', 800, 860, pop(t, k.huellas - .1, .35), 760, 1140, GOLD, 52);
    const mk = pop(t, k.no7 - .2, .3);
    if (mk > 0) { at(c, 820, 360, 0, mk, mk, () => vuMeter(c, 0, 0, .9, .04 + .02 * Math.sin(t * 9))); check(c, 980, 260, pop(t, k.crujia, .3)); }
  }

  // 9: finally they could record the sound live
  function directo(c, t) {
    soundstage(c, t);
    townSet(c, t);
    snowfall(c, t, { n: 70, speed: 110, y1: 1300, seed: 11, wind: .05 });
    person(c, { x: 450, y: 1250, s: .72, t, role: 'extra', walk: 1, look: .3 });
    const bm = tween(t, cut('directo'), k.grabar8, ease.out);
    boomMic(c, lerp(1500, 1120, bm), 470, 1, -.08);
    person(c, { x: 870, y: 1290, s: .9, t, role: 'sound', arms: t > k.directo - .1 ? 'thumb' : 'down', mood: 'happy', flip: true });
    // REC light
    const on = t > k.grabar8;
    at(c, 220, 330, 0, 1, 1, () => { box(c, -150, -55, 300, 110, 20, on ? '#e0403a' : '#5a2a2a', 9); text(c, 'GRABANDO', 0, 2, 46, { fill: on ? '#fff' : '#8a5a5a', lw: 0 }); });
    stamp(c, '¡SONIDO EN DIRECTO!', CX, 150, pop(t, k.sonido - .05, .3), -.05, 64, RED);
  }

  // 10: and the snow scenes... were shot in high summer, in a heat wave!
  function verano(c, t) {
    const z = lerp(1.55, 1, tween(t, k.rodaron - .1, k.verano + .1, ease.io));
    at(c, CX, 1300, 0, z, z, () => { c.translate(-CX, -1300); backlot(c, t); townSet(c, t, { ground: 1220 }); });
    c.fillStyle = '#6a3e1e'; c.fillRect(0, 1300, W, H - 1300); line(c, [[0, 1300], [W, 1300]], 9); // dark ground under the captions
    const T0 = 20 + 12 * tween(t, k.verano - .2, k.calor + .3, ease.io);
    const th = tween(t, k.rodaron - .1, k.verano, ease.out);
    if (th > 0) thermometer(c, lerp(1250, 940, th), 1270, .78, T0, { t });
    if (t > k.calor) text(c, '32 °C', 940, 480, 74, { fill: '#fff3b0', lw: 14, s: pop(t, k.calor, .3), rot: -.08 });
    const pIn = tween(t, k.rodaron, k.verano, ease.out);
    if (pIn > 0) person(c, { x: lerp(-250, 330, pIn), y: 1290, s: .9, t, role: 'grip', arms: 'fan', mood: 'sweat' });
    tag(c, 'Escenas de nieve…', pop(t, k.escenas - .1) * (1 - inv(k.verano - .3, k.verano - .1, t)), 150, CREAM, 60);
    tag(c, 'Julio de 1946', pop(t, k.verano - .1), 150, CREAM, 60);
    stamp(c, '¡OLA DE CALOR!', CX - 60, 310, pop(t, k.ola - .05, .3), -.06, 72, RED);
  }

  // 11: the film had five Oscar nominations... and won none
  function nominada(c, t) {
    curtains(c, t);
    for (let i = 0; i < 5; i++) {
      const kk = pop(t, cut('nominada') + .05 + i * .08, .3), hop = E.ring(t, k.cinco + i * .1, 3, 6), op = tween(t, k.no10 + i * .07, k.no10 + i * .07 + .3, ease.out);
      if (kk > 0) envelope(c, 148 + i * 196, 780 - 40 * hop, .72 * kk, { open: op, mark: 'x', rot: .05 * Math.sin(i * 2 + t) });
    }
    tag(c, 'Óscar: 5 nominaciones', pop(t, k.nominaciones - .1), 330, GOLD, 64);
    stamp(c, '¡NINGUNO!', CX, 1080, pop(t, k.ninguno - .05, .3), -.06, 96, RED);
  }

  // 12: but years later, the studio's effects technicians received a technical award from the Academy...
  function premio(c, t) {
    curtains(c, t, { spot: 1 });
    const cr = [[260, 'tech', false, {}], [540, 'grip', false, {}], [820, 'tech', true, { top: '#5aa06a', top2: '#3f7a4f', skin: '#b07a52', hair: '#2a1f2a' }]];
    cr.forEach(([x, role, flip, tint], i) => { const hop = Math.max(0, E.ring(t, k.tecnicos + i * .1, 2, 4)); person(c, { x, y: 1290 - 80 * hop, s: .6, t, role, flip, tint, arms: t > k.premio + .2 ? 'cheer' : 'down', mood: t > k.tecnicos ? 'happy' : 'flat' }); });
    if (t > k.academia) sparkles(c, CX, 560, 480, t, k.academia, 12);
    const cd = tween(t, k.premio - .25, k.premio + .3, ease.out);
    if (cd > 0) certificate(c, CX, lerp(-500, 540, cd), .95, { t, rot: lerp(-.2, -.02, cd), lines: [['PREMIO TÉCNICO', 72, RED], ['de la Academia', 54], ['MARZO DE 1949', 42, '#2f6a6a'], ['«un nuevo método', 46], ['para simular nieve que cae»', 46]] });
    tag(c, 'Años después…', pop(t, k.anos - .15) * (1 - inv(k.premio - .4, k.premio - .25, t)), 150, CREAM, 62);
  }

  // 13: for a new way of making it snow in films!
  function final(c, t) {
    soundstage(c, t);
    townSet(c, t);
    snowfall(c, t, { n: 80, wind: .12, speed: 120, y1: 1300, seed: 13 });
    extinguisher(c, 160, 1290, .9, { t, spray: 1, ang: -.95, len: 760 });
    person(c, { x: 790, y: 1290, s: .8, t, role: 'tech', arms: t > k.nevar12 ? 'cheer' : 'down', mood: 'happy' });
    big(c, '¡Una nueva forma', CX, 170, 76, pop(t, k.nueva - .15, .3), { fill: CREAM, rot: -.03 });
    big(c, 'de hacer nevar!', CX, 290, 92, pop(t, k.nevar12 - .1, .3), { fill: GOLD, rot: -.04 });
    if (t > k.cine12) sparkles(c, 640, 560, 320, t, k.cine12, 12);
  }

  const shots = [
    ['hook', 0, hook],
    ['antes', cut('antes'), antes],
    ['crujen', cut('crujen'), crujen],
    ['doblar', cut('doblar'), doblar],
    ['efectos', cut('efectos'), efectos],
    ['receta', cut('receta'), receta],
    ['litros', cut('litros'), litros],
    ['huellas', cut('huellas'), huellas],
    ['directo', cut('directo'), directo],
    ['verano', cut('verano'), verano],
    ['nominada', cut('nominada'), nominada],
    ['premio', cut('premio'), premio],
    ['final', cut('final'), final],
  ];
  const cue = (t, sfx, gain = 1, o = {}) => ({ t: +Math.max(0, t).toFixed(3), sfx, gain, ...o });
  const cues = [
    cue(.15, 'tap', .3, { pitch: 1.4 }), cue(.4, 'tap', .3, { pitch: 1.5 }), cue(.65, 'tap', .3, { pitch: 1.4 }), cue(k.llevaba - .4, 'jet', .45, { pitch: 1.3 }), cue(k.espuma0 + .1, 'sting', .5), cue(k.extintor0 + .2, 'shimmer', .4),
    cue(cut('antes') + .05, 'whoosh', .4), cue(k.nevar1 - .2, 'bubbles', .35, { pitch: .7 }), cue(k.copos - .1, 'pop', .45), cue(k.pintados - .05, 'pop', .4, { pitch: 1.2 }),
    cue(k.problema - .15, 'pop', .4), ...[k.pisarlos, k.pisarlos + .39, k.crujian, k.crujian + .39, k.crujian + .78].map((ts, i) => cue(ts, 'snap', .55, { pitch: .8 + .1 * (i % 3) })), cue(k.crujian, 'clonk', .4, { pitch: .7 }),
    cue(k.tanto - .1, 'pop', .4), cue(k.volver, 'snap', .7, { pitch: .9 }), cue(k.grabar3 - .15, 'pop', .4), cue(k.dialogos - .1, 'boing', .4, { pitch: .8 }),
    cue(cut('efectos') + .05, 'whoosh', .45), cue(k.efectos4 - .1, 'pop', .4), cue(k.otra - .05, 'shimmer', .5),
    cue(cut('receta') + .05, 'pop', .35), cue(k.espuma5, 'jet', .4, { pitch: 1.5 }), cue(k.espuma5 + .3, 'bubbles', .4), cue(k.jabon + .3, 'bubble', .5), cue(k.azucar + .3, 'thud', .45, { pitch: 1.3 }), cue(k.agua + .3, 'bubbles', .45, { pitch: 1.2 }), cue(k.agua + .35, 'shimmer', .4),
    cue(k.miles - .1, 'pop', .4), cue(k.presion - .1, 'jet', .35, { pitch: .9 }), cue(k.ventiladores - .15, 'whoosh', .5, { pitch: .7 }), cue(k.silenciosos - .05, 'sting', .4),
    cue(k.ropa - .15, 'pop', .4), ...[0, 1, 2, 3, 4].map(i => cue(k.dejaba + i * .16, 'tap', .22, { pitch: .7 })), cue(k.huellas - .1, 'pop', .4, { pitch: 1.2 }), cue(k.crujia, 'shimmer', .45),
    cue(cut('directo') + .05, 'slide_up', .35), cue(k.grabar8, 'clonk', .4, { pitch: 1.4 }), cue(k.sonido - .05, 'sting', .5),
    cue(k.rodaron - .1, 'whoosh', .45), cue(k.verano - .1, 'slide_up', .45, { pitch: .9 }), cue(k.ola - .05, 'sting', .5), cue(k.calor, 'boing', .35, { pitch: .7 }),
    ...[0, 1, 2, 3, 4].map(i => cue(k.cinco + i * .1, 'tap', .3, { pitch: 1 + i * .1 })), cue(k.nominaciones - .1, 'pop', .4), cue(k.no10, 'clonk', .45, { pitch: .6 }), cue(k.ninguno - .05, 'thud', .7),
    cue(k.anos - .15, 'whoosh', .4), cue(k.tecnicos - .1, 'pop', .4), cue(k.premio - .25, 'slide_up', .4), cue(k.premio + .3, 'thud', .5), cue(k.academia, 'shimmer', .6),
    cue(k.nueva - .15, 'pop', .4), cue(k.nevar12 - .1, 'sting', .55), cue(k.nevar12, 'laugh_bubbles', .3), cue(k.cine12, 'shimmer', .7),
  ].sort((a, b) => a.t - b.t);
  const music = { bpm: 100, sections: [{ t: 0, mood: 'sneaky' }, { t: cut('antes'), mood: 'walk' }, { t: cut('efectos'), mood: 'sneaky' }, { t: cut('receta'), mood: 'warm' },
    { t: cut('litros'), mood: 'walk' }, { t: cut('verano'), mood: 'danger' }, { t: cut('nominada'), mood: 'sneaky' }, { t: cut('premio'), mood: 'warm' }] };
  return { duration, shots, cues, music };
}
