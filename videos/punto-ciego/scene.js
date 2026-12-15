// "El punto ciego": choreography. Every action is keyed to a spoken word from timing.json.
// The centrepiece is a phone test: a cross and a dot near the top of the frame, held still on a plain background
// for the whole of "prueba", "acerca" and "ajusta" (about 16 s). Nothing moves in the upper half during the test;
// only a small diagram in the lower half animates, and captions stay in their band at y = 1400.
// The brain "painting" the gap is a metaphor for filling-in (the mechanism is not settled); the eye diagrams are simplified.
import * as E from '/src/stage/engine.js';
import { CREAM, GOLD, RED, PAPER, R_EYE, DISC, backdrop, brain, eyeCut, eyeFront, mix, moon, night, oldWall, paperDot, rays, savant, sparkle, testDiagram, view } from '/videos/punto-ciego/cast.js';
const { clamp, lerp, inv, ease, tween, keys, hash, camera, world, at, ell, ink, text, INK, W, H, CX, TAU } = E;
const SKY = '#a9e3ee', PINK = '#f6aabb', GREEN = '#8fe08a';

// The phone test layout (px in the 1080 x 1920 frame). About 85 % of the width apart; see research.md, item 6.
export const TEST = { y: 430, crossX: 90, dotX: 1000, arm: 46, dotR: 52 };

// ---------- helpers ----------
const pop = (t, a, d = .3) => ease.back(inv(a, a + d, t));
const flash = (c, t, a, d = .25) => { const k = 1 - inv(a, a + d, t); if (t >= a && k > 0) { c.fillStyle = `rgba(255,250,235,${k})`; c.fillRect(0, 0, W, H); } };
const big = (c, s, x, y, size, k, o = {}) => { if (k > 0) text(c, s, x, y, size, { s: k, fill: GOLD, lw: size * .16, ...o }); };
function tag(c, s, k, y = 150, fill = GOLD, size = 62, x = CX) {
  if (k <= 0) return;
  c.font = `${size}px Lilita`; const w = c.measureText(s).width + 90;
  at(c, x, y, -.03, k * .9, k * .9, () => { c.beginPath(); c.roundRect(-w / 2, -size * .9, w, size * 1.8, size * .9); ink(c, fill, 10); text(c, s, 0, 2, size, { lw: 0, fill: INK }); });
}
function stamp(c, s, x, y, k, rot = -.14, size = 84, col = RED) {
  if (k <= 0) return;
  c.font = `${size}px Lilita`; const w = c.measureText(s).width + 80;
  at(c, x, y, rot, k * 1.08, k * 1.08, () => { c.beginPath(); c.roundRect(-w / 2, -size * .85, w, size * 1.7, 18); c.fillStyle = 'rgba(255,245,235,.92)'; c.fill(); c.lineWidth = 26; c.strokeStyle = INK; c.stroke(); c.lineWidth = 14; c.strokeStyle = col; c.stroke(); text(c, s, 0, 4, size, { fill: col, lw: 12 }); });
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
// A jagged black hole in the picture
function hole(c, x, y, r, k, t) {
  if (k <= 0) return;
  const n = 18, pts = [];
  for (let i = 0; i < n; i++) { const a = i / n * TAU, rr = r * k * (.86 + .14 * hash(i * 3 + 1)) * (1 + .03 * Math.sin(t * 6 + i)); pts.push([x + Math.cos(a) * rr, y + Math.sin(a) * rr]); }
  c.beginPath(); E.blob(c, pts); ink(c, '#1a0f22', 10);
}
// Redraw the background inside the hole, wiping from left to right (k: 0..1): the gap gets "painted in".
function paintIn(c, x, y, r, k, bg) {
  if (k <= 0) return;
  c.save(); ell(c, x, y, r * 1.12); c.clip(); c.beginPath(); c.rect(x - r * 1.2, y - r * 1.2, r * 2.4 * k, r * 2.4); c.clip(); bg(); c.restore();
}
const brushAt = (x, y, r, k) => [x - r + 2 * r * k, y + r * .55 * Math.sin(k * TAU * 2.5)];
// The phone-test marks: a cross and a solid dot. Plain, high contrast, never moving once shown.
function marks(c, k, dot = 1) {
  if (k <= 0) return;
  const { y, crossX, dotX, arm, dotR } = TEST;
  at(c, crossX, y, 0, k, k, () => { c.fillStyle = INK; c.fillRect(-arm, -8, 2 * arm, 16); c.fillRect(-8, -arm, 16, 2 * arm); });
  if (dot > 0) at(c, dotX, y, 0, k, k, () => { ell(c, 0, 0, dotR); c.fillStyle = INK; c.fill(); });
}
function step(c, n, s, x, y, k, size = 48, fill = CREAM) { // a numbered instruction card
  if (k <= 0) return;
  c.font = `${size}px Lilita`; const w = c.measureText(s).width + 150;
  at(c, x, y, 0, k, k, () => {
    c.beginPath(); c.roundRect(-w / 2, -size * .85, w, size * 1.7, size * .5); ink(c, fill, 9);
    if (n) { ell(c, -w / 2 + 52, 0, 34); ink(c, GOLD, 7); text(c, n, -w / 2 + 52, 2, 44, { lw: 0, fill: INK }); }
    text(c, s, n ? 38 : 0, 2, size, { lw: 0, fill: INK });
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
    agujero0: when('hook', 'agujero'), ves: when('hook', 'ves'), cerebro0: when('hook', 'cerebro'), tapando: when('hook', 'tapando'),
    cada: when('nervio', 'cada'), punto0: when('nervio', 'punto'), salen: when('nervio', 'salen'), cables0: when('nervio', 'cables'), nervio: when('nervio', 'nervio'), optico: when('nervio', 'óptico'),
    conos: when('luz', 'conos'), bastones: when('luz', 'bastones'), nada: when('luz', 'nada'), luz: when('luz', 'luz', 'start', 0),
    enorme: when('lunas', 'enorme'), hueco: when('lunas', 'hueco'), diez: when('lunas', 'diez'), lunas: when('lunas', 'lunas'), fila: when('lunas', 'fila'),
    pruebalo: when('prueba', 'pruébalo'), tapa: when('prueba', 'tapa'), izquierdo: when('prueba', 'izquierdo'), mira: when('prueba', 'mira'), cruz: when('prueba', 'cruz'),
    acerca: when('acerca', 'acerca'), despacio: when('acerca', 'despacio'), palmo: when('acerca', 'palmo'), hasta: when('acerca', 'hasta'), punto1: when('acerca', 'punto'), desaparezca: when('acerca', 'desaparezca'),
    ido: when('ajusta', 'ido'), si: when('ajusta', 'si'), cerca: when('ajusta', 'cerca'), lejos: when('ajusta', 'lejos'),
    agujero1: when('relleno', 'agujero'), cerebro1: when('relleno', 'cerebro'), rellena: when('relleno', 'rellena'), lado: when('relleno', 'lado'),
    descubrio: when('mariotte', 'descubrió'), mariot: when('mariotte', 'mariot'), y1668: when('mariotte', '1668'), dos: when('mariotte', 'dos'), papelitos: when('mariotte', 'papelitos'), pared: when('mariotte', 'pared'),
    pero: when('error', 'pero'), conclusion: when('error', 'conclusión'), equivocada: when('error', 'equivocada'), penso: when('error', 'pensó'), retina0: when('error', 'retina'),
    pulpo: when('pulpo', 'pulpo'), cables1: when('pulpo', 'cables'), detras: when('pulpo', 'detrás'), retina1: when('pulpo', 'retina'), tiene: when('pulpo', 'tiene'), ciego1: when('pulpo', 'ciego'),
    tu: when('final', 'tú'), cadaojo: when('final', 'cada'), cerebro2: when('final', 'cerebro'), vida: when('final', 'vida'), tapandolo: when('final', 'tapándolo'),
  };
  const testStart = cut('prueba'), testEnd = cut('relleno');

  // 1: right now there is a hole in what you see... and your brain is covering it
  const HX = 700, HY = 760, HR = 150;
  function hook(c, t) {
    const bg = () => view(c, t);
    bg();
    hole(c, HX, HY, HR, tween(t, k.agujero0 - .1, k.agujero0 + .3, ease.back), t);
    const pk = tween(t, k.tapando - .1, L.hook.end + .45);
    paintIn(c, HX, HY, HR, pk, bg);
    const by = lerp(H + 300, 1180, tween(t, k.cerebro0 - .35, k.cerebro0 + .1, ease.back));
    if (t > k.cerebro0 - .4) {
      const hand = brushAt(HX, HY, HR, pk), s = .9, bx = 400;
      brain(c, { x: bx, y: by, s, t, mood: pk > 0 && pk < 1 ? 'busy' : 'happy', look: [.6, -.6], brush: { hand: [(hand[0] - bx) / s, (hand[1] - by) / s], k: tween(t, k.cerebro0, k.tapando), paint: '#9fdcf0', ang: -.5 } });
    }
    tag(c, 'Ahora mismo', pop(t, .05), 150, CREAM, 58);
    if (t < k.cerebro0) big(c, '¡un agujero!', HX, HY - HR - 90, 84, pop(t, k.agujero0 + .1, .3), { fill: CREAM, rot: -.05 });
    if (pk >= 1) sparkles(c, HX, HY, HR, t, L.hook.end + .45, 9);
  }

  // 2: every eye has a blind spot, right where its cables leave: the optic nerve
  const EYE = [CX - 80, 860];
  function nervio(c, t) {
    backdrop(c, '#2f6f8f', '#1b3d5c'); rays(c, EYE[0], EYE[1], t, 'rgba(255,240,200,.07)');
    const s = lerp(.95, 1, tween(t, cut('nervio'), L.nervio.end));
    eyeCut(c, { x: EYE[0], y: EYE[1], s, t, cables: tween(t, k.cables0 - .1, k.cables0 + .3), flow: tween(t, k.salen, k.cables0), gap: tween(t, k.punto0, k.punto0 + .3), look: .5 });
    tag(c, 'En cada ojo', pop(t, cut('nervio') + .05), 150, CREAM, 58);
    for (const [i, x] of [[0, 400], [1, 680]]) { const kk = pop(t, k.cada + i * .12, .3); if (kk > 0) eyeFront(c, { x, y: 330, s: .32 * kk, t, look: [i ? -.3 : .3, .2], blink: Math.max(0, Math.sin((t - k.cada) * 3 + i) - .96) * 25 }); }
    const dx = EYE[0] + Math.cos(DISC) * (R_EYE - 55) * s, dy = EYE[1] + Math.sin(DISC) * (R_EYE - 55) * s;
    const pk = pop(t, k.punto0 + .1, .3);
    if (pk > 0) { arrow(c, [760, 1230], [dx + 20, dy + 60], tween(t, k.punto0 + .1, k.punto0 + .4)); tag(c, 'PUNTO CIEGO', pk, 1250, RED, 54, 690); }
    const nk = pop(t, k.nervio - .05, .3);
    if (nk > 0) text(c, 'nervio óptico', 850, 1060, 56, { s: nk, fill: '#ffe14a', lw: 11, rot: -.12 });
    const ck = pop(t, k.cables0 - .05, .3) * (1 - inv(k.nervio - .1, k.nervio + .1, t));
    if (ck > 0) text(c, 'cables', EYE[0] + 40, 520, 64, { s: ck, fill: '#ffe14a', lw: 12, rot: -.06 });
  }

  // 3: no cones, no rods there: nothing to catch the light
  const ZC = camera(Math.cos(DISC) * (R_EYE - 55) - 40, Math.sin(DISC) * (R_EYE - 55) - 30, 2.4);
  function luz(c, t) {
    backdrop(c, '#2f6f8f', '#1b3d5c');
    const z = lerp(1.6, 2.4, tween(t, cut('luz'), k.conos, ease.out));
    const cam = camera(ZC.x, ZC.y, z);
    world(c, cam, () => eyeCut(c, { x: 0, y: 0, s: 1, t, cables: .5, gap: tween(t, k.nada, k.nada + .3), light: tween(t, k.nada - .3, k.nada + .1), beamAt: 1, face: false }));
    const sx = x => CX + (x - cam.x) * cam.z, sy = y => E.CY + (y - cam.y) * cam.z;
    // pointers to a cone and a rod, then the empty gap
    const ra = DISC - .26, rr = R_EYE - 36 - 12, rb = DISC + .29;
    const ck = pop(t, k.conos - .05, .3), bk = pop(t, k.bastones - .05, .3);
    if (ck > 0) { arrow(c, [250, 330], [sx(Math.cos(ra) * rr), sy(Math.sin(ra) * rr)], tween(t, k.conos - .05, k.conos + .25)); text(c, 'conos', 250, 260, 70, { s: ck, fill: '#d9a8ff', lw: 13 }); }
    if (bk > 0) { arrow(c, [300, 1260], [sx(Math.cos(rb) * rr), sy(Math.sin(rb) * rr)], tween(t, k.bastones - .05, k.bastones + .25)); text(c, 'bastones', 300, 1300, 70, { s: bk, fill: '#9fd0ff', lw: 13 }); }
    tag(c, 'Aquí: 0 conos, 0 bastones', pop(t, k.nada - .1), 150, CREAM, 54);
    big(c, '?', sx(Math.cos(DISC) * (R_EYE - 55)) + 150, sy(Math.sin(DISC) * (R_EYE - 55)) - 160, 160, pop(t, k.luz - .1, .3), { fill: CREAM, rot: .15 });
  }

  // 4: and it is huge: about ten full moons in a row would fit in it
  const OV = { x: CX, y: 800, rx: 400, ry: 520 }, MR = 38;
  function lunas(c, t) {
    night(c, t);
    const ok = tween(t, cut('lunas'), k.enorme + .3, ease.back);
    if (ok > 0) {
      c.save(); ell(c, OV.x, OV.y, OV.rx * ok, OV.ry * ok); c.fillStyle = 'rgba(8,6,20,.85)'; c.fill();
      c.setLineDash([30, 22]); c.lineDashOffset = -t * 30; c.lineWidth = 12; c.strokeStyle = RED; c.stroke(); c.restore();
    }
    tag(c, 'Tu punto ciego', pop(t, cut('lunas') + .05), 150, RED, 58);
    big(c, '¡ENORME!', OV.x, OV.y - 300, 110, pop(t, k.enorme, .3) * (1 - inv(k.hueco - .1, k.hueco + .1, t)), { fill: CREAM, rot: -.06 });
    for (let i = 0; i < 10; i++) { // ten moons pop in, one after another, across the middle
      const a = lerp(k.diez - .05, k.fila, i / 9), m = pop(t, a, .25);
      moon(c, OV.x + (i - 4.5) * 2 * MR, OV.y, MR * m, 1);
    }
    const cnt = Math.round(keys(t, [[k.diez - .05, 0], [k.fila, 10, ease.out]]));
    if (t > k.diez - .1) big(c, `≈ ${Math.max(1, cnt)} lunas llenas`, OV.x, OV.y - 170, 70, pop(t, k.diez - .1, .3), { fill: '#f4efd8' });
    if (t > k.fila + .3) text(c, '(cada una, del tamaño con que ves la Luna)', OV.x, OV.y + 140, 34, { fill: CREAM, lw: 7, s: pop(t, k.fila + .3, .3) });
    moon(c, 900, 1130 + 10 * Math.sin(t), 34, 1 - tween(t, k.diez - .4, k.diez)); // the real moon, before they line up
  }

  // 5-7: THE TEST. Plain paper background; the cross and the dot never move after they appear.
  function testBase(c, t) {
    c.fillStyle = PAPER; c.fillRect(0, 0, W, H);
    marks(c, pop(t, testStart + .05, .35));
    // lower half only: instructions and a moving diagram (keeps the frame alive without touching the marks)
    const d = .5 + .5 * Math.sin((t - k.acerca) * 2.2);
    const dk = pop(t, k.acerca - .1, .35);
    if (dk > 0) at(c, CX, 0, 0, 1, 1, () => testDiagram(c, 0, 1250, .8 * dk, t > k.acerca ? d : 0));
  }
  function steps(c, t) {
    step(c, '1', 'Tapa el ojo IZQUIERDO', CX, 600, pop(t, k.tapa - .1, .3));
    step(c, '2', 'Mira fijamente la  +', CX, 710, pop(t, k.mira - .1, .3));
    step(c, '3', 'Acerca o aleja despacio', CX, 820, pop(t, k.acerca - .1, .3));
  }
  function prueba(c, t) {
    testBase(c, t); steps(c, t);
    tag(c, '¡Pruébalo!', pop(t, k.pruebalo - .1) * (1 - inv(k.tapa - .2, k.tapa, t)), 600, GOLD, 60);
  }
  function acerca(c, t) {
    testBase(c, t); steps(c, t);
    step(c, '', '…hasta que el punto desaparezca', CX, 930, pop(t, k.hasta - .1, .3), 40, GOLD);
  }
  function ajusta(c, t) {
    testBase(c, t); steps(c, t);
    step(c, '', '¿No? Más cerca… o más lejos', CX, 930, pop(t, k.si - .1, .3), 42, '#ffd9a8');
  }

  // 8: you don't see a hole: your brain fills it with what is around it
  const PH = { x: CX, y: 600, w: 820, h: 560 }, GX = PH.x + 300, GY = PH.y;
  function relleno(c, t) {
    backdrop(c, '#f7d9a8', '#eeb98a'); rays(c, CX, 600, t, 'rgba(255,255,255,.18)');
    // a phone showing the test, seen from outside
    c.beginPath(); c.roundRect(PH.x - PH.w / 2 - 30, PH.y - PH.h / 2 - 30, PH.w + 60, PH.h + 60, 50); ink(c, '#3d3f58', 10);
    const screen = () => { c.fillStyle = PAPER; c.fillRect(PH.x - PH.w / 2, PH.y - PH.h / 2, PH.w, PH.h); at(c, PH.x - 300, PH.y, 0, 1, 1, () => { c.fillStyle = INK; c.fillRect(-40, -7, 80, 14); c.fillRect(-7, -40, 14, 80); }); };
    screen();
    const hk = tween(t, k.agujero1 - .15, k.agujero1 + .2, ease.back), pk = tween(t, k.rellena - .1, k.lado + .2);
    if (pk < 1) { ell(c, GX, GY, 46); c.fillStyle = INK; c.fill(); }
    if (hk > 0) { hole(c, GX, GY, 95, hk, t); text(c, '?', GX, GY, 90, { fill: CREAM, lw: 0, s: hk }); }
    paintIn(c, GX, GY, 95, pk, screen);
    const s = .8, bx = 330, by = lerp(H + 300, 1180, tween(t, k.cerebro1 - .35, k.cerebro1 + .1, ease.back));
    if (t > k.cerebro1 - .4) { const hand = brushAt(GX, GY, 95, pk); brain(c, { x: bx, y: by, s, t, mood: pk > 0 && pk < 1 ? 'busy' : 'happy', look: [.7, -.7], brush: { hand: [(hand[0] - bx) / s, (hand[1] - by) / s], k: tween(t, k.cerebro1, k.rellena), paint: PAPER, ang: -.4 } }); }
    tag(c, 'No ves un agujero', pop(t, cut('relleno') + .05), 150, CREAM, 58);
    tag(c, 'Lo rellena con lo de al lado', pop(t, k.lado - .1), 1010, GOLD, 46, 640);
    if (pk >= 1) sparkles(c, GX, GY, 110, t, k.lado + .2, 8);
  }

  // 9: Edme Mariotte found it in 1668 with two little papers on a wall
  const P1 = [560, 520], P2 = [900, 600];
  function mariotte(c, t) {
    oldWall(c, t);
    const pk = pop(t, k.dos - .1, .3), gone = tween(t, k.pared + .1, k.pared + .45);
    paperDot(c, ...P1, 46, 1); paperDot(c, ...P2, 46, 1 - gone);
    if (pk > 0 && gone < 1) for (const p of [P1, P2]) { ell(c, p[0], p[1], 70 + 6 * Math.sin(t * 8)); c.lineWidth = 8; c.strokeStyle = `rgba(255,216,74,${pk})`; c.stroke(); }
    if (gone > 0) { E.puff(c, t, k.pared + .1, P2[0], P2[1] + 30, 14, { v: 160, r: 26 }); stamp(c, '¡DESAPARECE!', 780, 760, pop(t, k.pared + .2, .3), -.1, 60); }
    savant(c, { x: 260, y: 1300, s: 1.05, t, cover: tween(t, k.papelitos, k.pared), look: .6, mood: gone > .5 ? 'wow' : 'happy' });
    tag(c, 'Edme Mariotte', pop(t, k.mariot - .1), 150, CREAM, 60);
    big(c, 'Francia, 1668', CX, 300, 76, pop(t, k.y1668, .3), { rot: -.04 });
    if (t > k.pared) text(c, 'a unos 3 metros', 780, 900, 46, { fill: CREAM, lw: 9, s: pop(t, k.pared + .35, .3) });
  }

  // 10: but he drew the wrong conclusion: he thought we don't see with the retina
  const EE = [CX + 150, 760];
  function error(c, t) {
    oldWall(c, t);
    eyeCut(c, { x: EE[0], y: EE[1], s: .78, t, cables: .3, face: false });
    const s = .78, ret = [EE[0] + Math.cos(-.7) * (R_EYE - 55) * s, EE[1] + Math.sin(-.7) * (R_EYE - 55) * s], cho = [EE[0] + Math.cos(.75) * (R_EYE - 26) * s, EE[1] + Math.sin(.75) * (R_EYE - 26) * s];
    const ck = pop(t, k.conclusion - .1, .3), rk = pop(t, k.retina0 - .05, .3);
    if (ck > 0) { arrow(c, [560, 1170], cho, tween(t, k.conclusion - .1, k.conclusion + .25), '#d97a88'); text(c, 'coroides', 700, 1205, 54, { s: ck, fill: '#ff9aa8', lw: 11 }); text(c, '«se ve aquí»', 700, 1262, 40, { s: ck, fill: CREAM, lw: 8 }); }
    stamp(c, '¡ERROR!', 780, 1070, pop(t, k.equivocada + .1, .25), -.12, 80);
    if (rk > 0) { arrow(c, [880, 330], ret, tween(t, k.retina0 - .05, k.retina0 + .25), '#ffb08a'); text(c, 'retina ✔', 860, 280, 62, { s: rk, fill: GREEN, lw: 12 }); }
    savant(c, { x: 200, y: 1300, s: .95, t, think: tween(t, cut('error'), k.pero + .2), mood: t > k.equivocada ? 'sad' : 'happy', look: .8 });
    tag(c, 'Pero se equivocó', pop(t, k.pero - .1), 150, CREAM, 58);
    if (t > k.retina0) sparkles(c, ret[0], ret[1], 80, t, k.retina0, 7);
  }

  // 11: the octopus: its cables leave from behind the retina, and it has no blind spot
  const TOP = [CX + 120, 500], BOT = [CX + 120, 1020];
  function pulpo(c, t) {
    backdrop(c, '#1f5f7a', '#123a52');
    rays(c, CX, 300, t, 'rgba(180,240,255,.06)');
    const s = .66, bk = pop(t, k.pulpo - .1, .35);
    eyeCut(c, { x: TOP[0], y: TOP[1], s, t, cables: .4, gap: tween(t, k.ciego1 - .1, k.ciego1 + .2), face: false });
    text(c, 'TÚ', 150, TOP[1], 76, { fill: CREAM, lw: 14 });
    if (bk > 0) {
      at(c, BOT[0], BOT[1], 0, bk, bk, () => eyeCut(c, { x: 0, y: 0, s, t, octo: true, cables: tween(t, k.detras - .1, k.detras + .3), flow: tween(t, k.cables1, k.cables1 + .3), face: false }));
      E.rest(c, { x: 170, y: 1260, s: .38 * bk, t, look: [.6, -.3], happy: t > k.ciego1 ? 1 : 0 });
    }
    tag(c, 'Ojo de pulpo', bk, 150, '#ff9a62', 58);
    if (t > k.cables1) text(c, 'cables por detrás', BOT[0], BOT[1] + 250, 50, { fill: '#ffe14a', lw: 10, s: pop(t, k.cables1 + .1, .3) });
    if (t > k.ciego1 - .2) text(c, 'punto ciego', TOP[0] + 60, TOP[1] + 230, 46, { fill: '#ff9aa8', lw: 9, s: pop(t, k.ciego1 - .2, .3) });
    stamp(c, '¡SIN PUNTO CIEGO!', CX + 40, BOT[1] - 60, pop(t, k.ciego1 + .15, .3), -.1, 58, '#2f9e6a');
  }

  // 12: you have one, in each eye, and your brain has been covering it all your life
  function final(c, t) {
    backdrop(c, '#ffd28a', '#f19a6a'); rays(c, CX, 600, t);
    const lk = [.15 * Math.sin(t * 1.3), .1];
    const ek = tween(t, k.cadaojo - .1, k.cadaojo + .3);
    for (const [x, side] of [[320, -1], [760, 1]]) {
      eyeFront(c, { x, y: 560, s: .8, t, look: lk, blink: t > k.tapandolo + .1 && t < k.tapandolo + .35 ? 1 : 0 });
      if (ek > 0) { // the blind spot of each eye lies to the outer side of where it looks
        const bx = x + side * 120, by = 590;
        c.save(); c.setLineDash([14, 10]); ell(c, bx, by, 34 * ek, 44 * ek); c.lineWidth = 8; c.strokeStyle = RED; c.stroke(); c.restore();
      }
    }
    tag(c, '¡Tú sí!', pop(t, k.tu - .1), 150, CREAM, 64);
    if (ek > 0) text(c, '1 punto ciego en cada ojo', CX, 810, 50, { fill: CREAM, lw: 10, s: pop(t, k.cadaojo, .3) });
    const s = .78, bx = CX, by = lerp(H + 300, 1215, tween(t, k.cerebro2 - .35, k.cerebro2 + .1, ease.back));
    if (t > k.cerebro2 - .4) brain(c, { x: bx, y: by, s, t, mood: t > k.tapandolo ? 'wink' : 'happy', look: [0, -.4], brush: { hand: [250, -120 + 20 * Math.sin(t * 6)], k: tween(t, k.vida - .2, k.vida + .2), paint: '#ffd28a', ang: -.3 } });
    big(c, 'toda la vida', CX, 905, 72, pop(t, k.vida - .1, .3), { fill: GOLD, rot: -.05 });
    if (t > k.tapandolo) sparkles(c, bx, by - 100, 260, t, k.tapandolo, 10);
  }

  const shots = [
    ['hook', 0, hook],
    ['nervio', cut('nervio'), nervio],
    ['luz', cut('luz'), luz],
    ['lunas', cut('lunas'), lunas],
    ['prueba', cut('prueba'), prueba],
    ['acerca', cut('acerca'), acerca],
    ['ajusta', cut('ajusta'), ajusta],
    ['relleno', cut('relleno'), relleno],
    ['mariotte', cut('mariotte'), mariotte],
    ['error', L.error.start - .12, error],
    ['pulpo', cut('pulpo'), pulpo],
    ['final', cut('final'), final],
  ];
  const cue = (t, sfx, gain = 1, o = {}) => ({ t: +Math.max(0, t).toFixed(3), sfx, gain, ...o });
  const cues = [
    cue(.05, 'pop', .5), cue(k.agujero0 - .1, 'thud', .8), cue(k.agujero0, 'boing', .4, { pitch: .7 }), cue(k.cerebro0 - .35, 'slide_up', .6), cue(k.tapando, 'whoosh', .5, { pitch: 1.4 }), cue(L.hook.end + .45, 'shimmer', .6),
    cue(cut('nervio') + .05, 'pop', .5), cue(k.cada, 'pop', .4, { pitch: 1.2 }), cue(k.cada + .12, 'pop', .4, { pitch: 1.35 }), cue(k.punto0 + .1, 'sting', .6), cue(k.cables0 - .05, 'shimmer', .5), cue(k.nervio - .05, 'pop', .5),
    cue(cut('luz'), 'whoosh', .5, { pitch: .8 }), cue(k.conos - .05, 'tap', .5, { pitch: 1.2 }), cue(k.bastones - .05, 'tap', .5, { pitch: 1.4 }), cue(k.nada - .3, 'slide_up', .4), cue(k.luz - .1, 'boing', .5, { pitch: .8 }),
    cue(cut('lunas'), 'whoosh', .6, { pitch: .7 }), cue(k.enorme, 'thud', .7), ...Array.from({ length: 10 }, (_, i) => cue(lerp(k.diez - .05, k.fila, i / 9), 'tap', .35, { pitch: 1 + i * .07 })), cue(k.fila + .3, 'shimmer', .5),
    cue(testStart + .05, 'snap', .5), cue(k.tapa - .1, 'pop', .4), cue(k.mira - .1, 'pop', .4, { pitch: 1.15 }),
    cue(k.acerca - .1, 'pop', .4, { pitch: 1.3 }), cue(k.hasta - .1, 'pop', .3, { pitch: 1.4 }), cue(k.si - .1, 'pop', .3, { pitch: 1.2 }),
    cue(cut('relleno') + .05, 'pop', .5), cue(k.agujero1 - .15, 'boing', .5, { pitch: .7 }), cue(k.cerebro1 - .35, 'slide_up', .5), cue(k.rellena, 'whoosh', .5, { pitch: 1.4 }), cue(k.lado + .2, 'shimmer', .6),
    cue(k.mariot - .1, 'pop', .5), cue(k.y1668, 'clonk', .6), cue(k.dos - .1, 'tap', .5), cue(k.dos + .05, 'tap', .5, { pitch: 1.2 }), cue(k.pared + .1, 'pop', .7, { pitch: .8 }), cue(k.pared + .2, 'thud', .6),
    cue(k.pero - .1, 'pop', .4), cue(k.conclusion - .1, 'slide_up', .4, { pitch: .7 }), cue(k.equivocada + .1, 'thud', .9), cue(k.equivocada + .12, 'sting', .5), cue(k.retina0 - .05, 'shimmer', .6),
    cue(k.pulpo - .1, 'bubbles', .7), cue(k.cables1, 'shimmer', .4), cue(k.ciego1 - .2, 'tap', .4), cue(k.ciego1 + .15, 'snap', .8), cue(k.ciego1 + .2, 'laugh_bubbles', .4),
    cue(k.tu - .1, 'pop', .5), cue(k.cadaojo, 'pop', .4, { pitch: 1.2 }), cue(k.cerebro2 - .35, 'slide_up', .5), cue(k.vida - .1, 'pop', .5), cue(k.tapandolo, 'boing', .5, { pitch: 1.2 }), cue(k.tapandolo + .2, 'shimmer', .7),
  ].sort((a, b) => a.t - b.t);
  const music = { bpm: 100, sections: [{ t: 0, mood: 'sneaky' }, { t: cut('nervio'), mood: 'walk' }, { t: cut('lunas'), mood: 'warm' }, { t: testStart, mood: 'none' },
    { t: cut('relleno'), mood: 'warm' }, { t: cut('mariotte'), mood: 'walk' }, { t: L.error.start - .12, mood: 'sneaky' }, { t: cut('pulpo'), mood: 'walk' }, { t: cut('final'), mood: 'warm' }] };
  return { duration, shots, cues, music };
}
