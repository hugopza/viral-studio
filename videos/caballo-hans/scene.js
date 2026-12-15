// "El caballo Hans": choreography. Every action is keyed to a spoken word from timing.json.
// Taps are a pure function of t (cast.taps): each strike lands at t0 + (i + .85) * period, and a 'tap' sound is cued there.
// The head lift is drawn exaggerated and labelled so; the real one was usually under a millimetre (sources: millimetre).
import * as E from '/src/stage/engine.js';
import { CREAM, GOLD, RED, GREEN, backdrop, blackboard, box, car, counter, courtyard, curve, hans, hansHead, headProfile, horsePhoto, lab, laptop, line, office, oval, person, photoTag, rays, sparkle, struck, tapTimes, taps, verdict } from '/videos/caballo-hans/cast.js';
const { clamp, lerp, inv, ease, tween, hash, at, ell, ink, text, INK, W, H, CX, TAU } = E;

// ---------- helpers (same vocabulary as videos 5-7) ----------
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
  at(c, x, y, rot, k * 1.08, k * 1.08, () => { c.beginPath(); c.roundRect(-w / 2, -size * .85, w, size * 1.7, 18); c.fillStyle = 'rgba(255,245,235,.92)'; c.fill(); c.lineWidth = 26; c.strokeStyle = INK; c.stroke(); c.lineWidth = 14; c.strokeStyle = col; c.stroke(); text(c, s, 0, 4, size, { fill: col, lw: 12 }); });
}
function sparkles(c, x, y, r, t, t0, n = 10, col = '#fff3b0') {
  if (t < t0) return;
  for (let i = 0; i < n; i++) {
    const ph = ((t - t0) * 1.3 + hash(i)) % 1, a = hash(i + 5) * TAU, d = r * (.4 + .6 * hash(i + 2));
    sparkle(c, x + Math.cos(a) * d, y + Math.sin(a) * d * .6, 22 * Math.sin(ph * Math.PI), col);
  }
}
function arrow(c, a, b, k = 1, col = CREAM) {
  if (k <= 0) return;
  const m = [lerp(a[0], b[0], .5) + (b[1] - a[1]) * .25, lerp(a[1], b[1], .5) - (b[0] - a[0]) * .25], e = [lerp(a[0], b[0], k), lerp(a[1], b[1], k)];
  c.save(); c.lineCap = 'round';
  c.beginPath(); c.moveTo(...a); c.quadraticCurveTo(lerp(a[0], m[0], k), lerp(a[1], m[1], k), ...e); c.lineWidth = 22; c.strokeStyle = INK; c.stroke(); c.lineWidth = 10; c.strokeStyle = col; c.stroke();
  if (k > .95) { const ang = Math.atan2(b[1] - m[1], b[0] - m[0]); at(c, b[0], b[1], ang, 1, 1, () => { c.beginPath(); c.moveTo(6, 0); c.lineTo(-30, -22); c.lineTo(-30, 22); c.closePath(); ink(c, col, 7); }); }
  c.restore();
}
// A thought bubble with a little trail of dots toward (tx, ty)
function thought(c, x, y, k, s, tx, ty, col = '#fffaf0') {
  if (k <= 0) return;
  for (let i = 0; i < 3; i++) { const u = .25 + i * .22; ell(c, lerp(tx, x, u), lerp(ty, y, u), (8 + i * 6) * k); ink(c, col, 5); }
  at(c, x, y, 0, k, k, () => {
    c.beginPath(); E.blob(c, Array.from({ length: 10 }, (_, i) => { const a = i / 10 * TAU; return [Math.cos(a) * (95 + 10 * (i % 2)), Math.sin(a) * (72 + 8 * (i % 2))]; })); ink(c, col, 8);
    text(c, s, 0, 4, 90, { fill: INK, lw: 0 });
  });
}
const check = (c, x, y, k, col = GREEN) => { if (k > 0) at(c, x, y, 0, k, k, () => { ell(c, 0, 0, 46); ink(c, col, 8); line(c, [[-20, 2], [-4, 18], [22, -16]], 12, '#fff'); }); };
const cross = (c, x, y, k) => { if (k > 0) at(c, x, y, 0, k, k, () => { ell(c, 0, 0, 46); ink(c, RED, 8); line(c, [[-16, -16], [16, 16]], 12, '#fff'); line(c, [[16, -16], [-16, 16]], 12, '#fff'); }); };
// Hans tapping with a counter above his head; returns the strike times for sound cues
function tapper(c, t, o, t0, period, n, cx, cy, extra = {}) {
  const tp = taps(t, t0, period, n), cnt = struck(t, t0, period, n);
  hans(c, { ...o, t, lift: tp.lift });
  if (t > t0 - .2) {
    const since = t - (t0 + (Math.max(1, cnt) - 1 + .85) * period), bump = cnt > 0 && since >= 0 && since < .15 ? 1 - since / .15 : 0;
    counter(c, cx, cy, cnt, { bump, r: extra.r ?? 80, col: extra.col ?? CREAM });
  }
}

export function create(T) {
  const n = s => s.toLowerCase().replace(/[^a-záéíóúñü0-9]/g, '');
  const when = (line, word, edge = 'start', nth = 0) => {
    const w = T.words.filter(x => x.line === line && n(x.w) === word)[nth];
    if (!w) throw new Error(`cue not found: ${line}/${word}`);
    return w[edge];
  };
  const L = Object.fromEntries(T.lines.map(l => [l.id, l])), cut = id => L[id].start - .14;
  const duration = Math.round((L.final.end + 1.3) * 30) / 30;
  const k = {
    caballo: when('hook', 'caballo'), sumas0: when('hook', 'sumas'), si0: when('hook', 'si'), sabias: when('hook', 'sabías'), respuesta0: when('hook', 'respuesta'),
    hans0: when('patio', 'hans'), respondia: when('patio', 'respondía'), pezuna: when('patio', 'pezuña'), paraba: when('patio', 'paraba'), correcto0: when('patio', 'correcto'),
    examino: when('expertos', 'examinó'), expertos: when('expertos', 'expertos'), ningun: when('expertos', 'ningún'), truco: when('expertos', 'truco'),
    psicologo: when('pfungst', 'psicólogo'), oskar: when('pfungst', 'oskar'), probo: when('pfungst', 'probó'), quien0: when('pfungst', 'quien'), sepa: when('pfungst', 'sepa'), respuesta1: when('pfungst', 'respuesta'),
    sabia: when('cifras', 'sabía'), todas: when('cifras', 'todas'), sino: when('cifras', 'si', 'start', 1), ninguna: when('cifras', 'ninguna'),
    anteojeras: when('anteojeras', 'anteojeras'), ver: when('anteojeras', 'ver'), fallaba: when('anteojeras', 'fallaba'), siempre1: when('anteojeras', 'siempre'),
    clave: when('cabeza', 'clave'), llegar: when('cabeza', 'llegar'), correcto1: when('cabeza', 'correcto'), levantaba: when('cabeza', 'levantaba'), cabeza: when('cabeza', 'cabeza'),
    nunca: when('milimetro', 'nunca'), milimetro: when('milimetro', 'milímetro'), sin: when('milimetro', 'sin'), cuenta: when('milimetro', 'cuenta'),
    dueno: when('dueno', 'dueño'), enganaba: when('dueno', 'engañaba'), proposito: when('dueno', 'propósito'), convencido: when('dueno', 'convencido'),
    efecto: when('programa', 'efecto'), hans2: when('programa', 'hans'), hace: when('programa', 'hace'), programa: when('programa', 'programa'), caballos: when('programa', 'caballos'),
    etiqueta: when('etiqueta', 'etiqueta'), esquina: when('etiqueta', 'esquina'), ponian: when('etiqueta', 'ponían'), coche: when('etiqueta', 'coche'), decia: when('etiqueta', 'decía'), caballo2: when('etiqueta', 'caballo'),
    hans3: when('final', 'hans'), sumar: when('final', 'sumar'), te: when('final', 'te'), leyendo: when('final', 'leyendo'), ti: when('final', 'ti'),
  };
  const tapsSfx = [];
  const plan = (t0, period, nn, gain = .7, pitch = 1) => { for (const x of tapTimes(t0, period, nn)) tapsSfx.push({ t: x, gain, pitch }); return [t0, period, nn]; };

  // 1: this horse got sums right almost every time... if YOU knew the answer
  const TAP1 = plan(.35, .27, 8);
  function hook(c, t) {
    courtyard(c, t);
    blackboard(c, CX, 390, .85, ['3 + 5 = ?']);
    const done = struck(t, ...TAP1) >= 8;
    person(c, { x: 860, y: 1230, s: .95, t, kind: 'osten', flip: true, lean: done ? 0 : .7, mood: t > k.sabias ? 'happy' : 'neutral', look: .4 });
    tapper(c, t, { x: 300, y: 1230, s: 1, mood: done ? 'proud' : 'happy', look: [.5, -.2], headUp: done ? .2 : 0 }, ...TAP1, 430, 600);
    check(c, 520, 560, pop(t, TAP1[0] + 8 * TAP1[1], .3));
    thought(c, 820, 420, pop(t, k.sabias - .15, .3), '8', 860, 640);
    tag(c, 'Si TÚ sabías la respuesta…', pop(t, k.si0 - .1), 130, GOLD, 52);
  }

  // 2: his name was Hans; he answered by tapping his hoof... and stopped right on the correct number
  const TAP2 = plan(k.respondia - .05, .34, 9);
  function patio(c, t) {
    courtyard(c, t);
    for (let i = 0; i < 7; i++) { // a small audience by the far wall
      const kinds = ['lady', 'boy', 'prof', 'lady', 'circus', 'boy', 'zoo'];
      const ch = t > k.correcto0 + .1 ? 1 : 0;
      person(c, { x: 80 + i * 150 + (i > 2 ? 60 : 0), y: 1170, s: .42, t: t + i, kind: kinds[i], cheer: ch, mood: ch ? 'wow' : 'happy', look: i < 4 ? .5 : -.5, flip: i > 3 });
    }
    blackboard(c, 780, 360, .75, ['4 + 5 = ?']);
    const s = lerp(1.05, 1.12, tween(t, cut('patio'), L.patio.end));
    tapper(c, t, { x: 330, y: 1250, s, mood: t > k.correcto0 ? 'proud' : 'happy', look: [.6, -.3] }, ...TAP2, 470, 560, { r: 90 });
    tag(c, 'Berlín, 1904', pop(t, cut('patio') + .05), 150, CREAM, 62);
    big(c, 'Hans', 250, 330, 110, pop(t, k.hans0 - .05, .3), { fill: GOLD, rot: -.08 });
    stamp(c, '¡CORRECTO!', 760, 660, pop(t, k.correcto0, .25), -.1, 70, '#2f9e6a');
    if (t > k.correcto0) sparkles(c, 470, 560, 140, t, k.correcto0, 8);
  }

  // 3: a group of experts examined him... and found no trick
  function expertos(c, t) {
    courtyard(c, t);
    hans(c, { x: 290, y: 1200, s: 1, t, mood: t > k.truco ? 'proud' : 'happy', look: [.4, 0], lift: 0 });
    const ins = Math.sin(t * 3);
    person(c, { x: 95, y: 1250, s: .72, t, kind: 'circus', mood: t > k.truco ? 'wow' : 'puzzled', look: .6, think: 1 });
    person(c, { x: 790, y: 1250, s: .72, t: t + 1, kind: 'prof', flip: true, magnifier: 1, look: .5 + .2 * ins, mood: t > k.truco ? 'wow' : 'neutral' });
    person(c, { x: 990, y: 1250, s: .72, t: t + 2, kind: 'zoo', flip: true, mood: t > k.truco ? 'wow' : 'puzzled', look: .3, hold: 0 });
    tag(c, '13 expertos', pop(t, k.expertos - .1), 150, CREAM, 64);
    text(c, 'Berlín, 12 de septiembre de 1904', CX, 255, 38, { fill: CREAM, lw: 8, s: pop(t, k.expertos + .1, .3) });
    const lk = pop(t, k.examino, .3) * (1 - inv(k.ningun - .2, k.ningun, t));
    if (lk > 0) { text(c, 'director de circo', 180, 520, 36, { fill: GOLD, lw: 8, s: lk, rot: -.05 }); text(c, 'director del zoo', 900, 520, 36, { fill: GOLD, lw: 8, s: lk, rot: .05 }); text(c, 'profesores…', 760, 440, 36, { fill: GOLD, lw: 8, s: lk }); }
    stamp(c, '¡NINGÚN TRUCO!', CX, 520, pop(t, k.truco - .05, .25), -.1, 80);
  }

  // 4: until the psychologist Oskar Pfungst tried something: the person asking must not know the answer
  function pfungst(c, t) {
    lab(c, t);
    const cardK = tween(t, k.quien0 - .2, k.quien0 + .2);
    person(c, { x: 290, y: 1230, s: 1, t, kind: 'pfungst', notebook: 1 - cardK, hold: cardK, card: cardK > .5 ? '' : null, mood: t > k.sepa ? 'happy' : 'neutral', look: .5 });
    hans(c, { x: 800, y: 1230, s: .9, t, flip: true, mood: 'happy', look: [.5, 0] });
    tag(c, 'Oskar Pfungst, psicólogo', pop(t, k.oskar - .15), 150, CREAM, 54);
    thought(c, 260, 470, pop(t, k.sepa - .1, .3), '?', 280, 640);
    if (t > k.sepa) text(c, 'no sabe qué carta es', 290, 330, 42, { fill: GOLD, lw: 9, s: pop(t, k.sepa, .3), rot: -.04 });
    if (cardK > .5) arrow(c, [520, 520], [440, 800], tween(t, k.quien0 + .1, k.quien0 + .4), GOLD);
    if (cardK > .5) text(c, 'carta oculta', 600, 480, 40, { fill: CREAM, lw: 8, s: pop(t, k.quien0 + .1, .3) });
  }

  // 5: if the questioner knew it, he got almost all right. If not... almost none (Pfungst's numeral cards)
  const TAPA = plan(k.sabia - .1, .13, 8, .45, 1.15), TAPB = plan(k.sino, .11, 14, .45, .9);
  function cifras(c, t) {
    backdrop(c, '#3a3560', '#5a4a7a'); rays(c, CX, 700, t, 'rgba(255,240,200,.06)');
    const pa = 1, pb = pop(t, k.sino - .15, .35);
    const panel = (x, k2, col, title, pct, ok, TAP, pk, bubble) => {
      if (k2 <= 0) return;
      at(c, x, 0, 0, 1, 1, () => {
        c.save(); c.globalAlpha = clamp(k2);
        box(c, -250, 230, 500, 1000, 40, col, 10);
        text(c, title, 0, 300, 44, { fill: CREAM, lw: 9 });
        thought(c, 0, 420, k2, bubble, 0, 500);
        tapper(c, t, { x: -60, y: 1190, s: .6, mood: ok ? 'proud' : 'puzzled', look: [.4, -.2] }, ...TAP, 110, 790, { r: 58 });
        big(c, pct, 0, 610, 150, pk, { fill: ok ? '#9fff9a' : '#ff9aa8' });
        c.restore();
      });
    };
    panel(275, pa, '#2f6a4a', 'Sabía la respuesta', '98 %', true, TAPA, pop(t, k.todas - .1, .3), '8');
    panel(805, pb, '#7a2f3a', 'No la sabía', '8 %', false, TAPB, pop(t, k.ninguna - .1, .3), '?');
    check(c, 420, 760, pop(t, TAPA[0] + 8 * TAPA[1], .25));
    cross(c, 950, 760, pop(t, TAPB[0] + 14 * TAPB[1], .25));
    tag(c, 'Tarjeta con un 8', pop(t, cut('cifras') + .1), 150, CREAM, 52);
    text(c, 'aciertos, en 42 y 49 pruebas', CX, 1275, 36, { fill: CREAM, lw: 8, s: pop(t, k.ninguna + .1, .3) });
  }

  // 6: and with blinkers, unable to see the questioner, he failed almost every time
  function anteojeras(c, t) {
    lab(c, t);
    const bk = tween(t, cut('anteojeras'), k.anteojeras + .2, ease.back), str = .5 + .5 * Math.sin((t - k.ver) * 5);
    person(c, { x: 950, y: 1210, s: .8, t, kind: 'osten', flip: true, lean: .5, mood: 'neutral', look: .3 });
    hans(c, { x: 560, y: 1230, s: 1.15, t, flip: true, blinkers: bk, stretch: t > k.ver ? str * .8 : 0, headUp: t > k.ver ? -.3 * str : 0, look: [-.9, -.1], mood: t > k.fallaba ? 'puzzled' : 'happy' });
    tag(c, 'Anteojeras grandes', pop(t, k.anteojeras - .1), 150, CREAM, 58);
    if (t > k.ver) text(c, '¿dónde está?', 330, 380, 56, { fill: CREAM, lw: 11, s: pop(t, k.ver, .3), rot: -.06 });
    const sk = pop(t, k.fallaba - .1, .3);
    if (sk > 0) { at(c, 760, 400, .04, sk, sk, () => { box(c, -170, -110, 340, 220, 30, '#fffaf0', 10); text(c, '2 / 35', 0, -10, 100, { fill: RED, lw: 0 }); text(c, 'aciertos', 0, 70, 40, { fill: INK, lw: 0 }); }); }
  }

  // 7: the key: when the correct number came, the questioner raised his head (drawn exaggerated)
  const TAP7 = plan(k.llegar - .9, .3, 5, .6);
  function cabeza(c, t) {
    backdrop(c, '#f7d9a8', '#eeb98a'); rays(c, 700, 640, t, 'rgba(255,255,255,.18)');
    const up = tween(t, k.levantaba - .05, k.levantaba + .15, ease.out), lean = 1 - up;
    // the zoomed head in a round "lens"
    ell(c, 680, 640, 330); ink(c, '#fff3da', 12);
    c.save(); ell(c, 680, 640, 324); c.clip();
    headProfile(c, 720, 700, 1.3, up, { flip: true, lean: lean * (t > k.llegar - 1 ? 1 : 0) });
    c.restore();
    ell(c, 680, 640, 330); c.lineWidth = 14; c.strokeStyle = INK; c.stroke();
    if (up > 0) { arrow(c, [960, 760], [960, 420], up, GOLD); text(c, '(exagerado)', 680, 1030, 46, { fill: INK, lw: 0, s: pop(t, k.levantaba + .1, .3) }); }
    tapper(c, t, { x: 200, y: 1250, s: .6, flip: false, mood: struck(t, ...TAP7) >= 5 ? 'proud' : 'happy', look: [.6, -.6] }, ...TAP7, 220, 740, { r: 66 });
    text(c, '2 + 3', 220, 620, 60, { fill: CREAM, lw: 11 });
    tag(c, '¿La clave?', pop(t, cut('cabeza') + .05), 150, CREAM, 64);
    if (t > k.levantaba) text(c, '¡STOP!', 220, 900, 70, { fill: RED, lw: 13, s: pop(t, k.levantaba + .05, .25), rot: -.1 });
  }

  // 8: almost never more than a millimetre. And without noticing
  function milimetro(c, t) {
    backdrop(c, '#2f6f8f', '#1b3d5c'); rays(c, CX, 600, t, 'rgba(255,240,200,.06)');
    // a ruler magnified: 0, 1, 2 mm
    const rk = 1;
    at(c, CX, 680, 0, rk, rk, () => {
      box(c, -420, -90, 840, 180, 16, '#ffe9a8', 10);
      for (let i = 0; i <= 20; i++) { const x = -380 + i * 38, l = i % 10 === 0 ? 90 : i % 5 === 0 ? 60 : 36; line(c, [[x, -90], [x, -90 + l]], 6); }
      text(c, '0', -380, 50, 48, { fill: INK, lw: 0 }); text(c, '1 mm', 0, 50, 48, { fill: INK, lw: 0 }); text(c, '2 mm', 330, 50, 48, { fill: INK, lw: 0 });
      const span = tween(t, k.nunca, k.milimetro + .2);
      box(c, -380, -150, 760 / 2 * span, 40, 14, RED, 7);
    });
    big(c, 'casi siempre < 1 mm', CX, 480, 86, pop(t, k.milimetro - .1, .3), { fill: CREAM, rot: -.04 });
    // the questioner, unaware: whistling, eyes elsewhere
    const pk = pop(t, cut('milimetro'), .35);
    if (pk > 0) person(c, { x: CX, y: 1500 - 170 * pk, s: .8, t, kind: 'osten', mood: 'happy', look: Math.sin(t * 2) * .8, headUp: .15 * Math.max(0, Math.sin(t * 6)) });
    tag(c, 'el movimiento real', pop(t, cut('milimetro') + .1), 150, CREAM, 54);
    if (t > k.cuenta - .1) big(c, '¡sin darse cuenta!', CX, 300, 70, pop(t, k.cuenta - .1, .3), { fill: GOLD, rot: -.05 });
  }

  // 9: his owner was not deceiving anyone on purpose: he was convinced
  function dueno(c, t) {
    courtyard(c, t);
    hans(c, { x: 260, y: 1230, s: 1.05, t, mood: 'happy', look: [.5, -.3], carrot: t > k.convencido });
    person(c, { x: 820, y: 1230, s: 1.05, t, kind: 'osten', flip: true, carrot: t < k.convencido ? tween(t, k.proposito - .3, k.proposito) : 0, cheer: t > k.convencido ? .6 : 0, mood: 'happy', look: .4 });
    tag(c, 'Su dueño, el señor von Osten', pop(t, k.dueno - .1), 150, CREAM, 50);
    stamp(c, 'NO ENGAÑABA ADREDE', 560, 380, pop(t, k.enganaba - .05, .25) * (1 - inv(k.convencido - .2, k.convencido, t)), -.08, 64, RED);
    big(c, '¡Estaba convencido!', CX, 400, 84, pop(t, k.convencido - .05, .3), { fill: GOLD, rot: -.05 });
    if (t > k.convencido) sparkles(c, 820, 560, 160, t, k.convencido, 10);
  }

  // 10: today it is called the Clever Hans effect. And some years ago, a program recognised horses...
  function programa(c, t) {
    backdrop(c, '#ffd28a', '#f19a6a'); rays(c, CX, 640, t);
    hans(c, { x: 330, y: 1230, s: 1.1, t, mood: 'proud', look: [.4, -.5], headUp: .3 });
    const ek = pop(t, k.efecto - .1, .35);
    if (ek > 0) at(c, CX, 330, -.04, ek, ek, () => { box(c, -420, -120, 840, 240, 40, '#fffaf0', 12); text(c, 'efecto', 0, -50, 60, { fill: INK, lw: 0 }); text(c, 'Clever Hans', 0, 40, 110, { fill: RED, lw: 0 }); });
    text(c, '(«Hans el Listo»)', CX, 520, 44, { fill: INK, lw: 0, s: pop(t, k.hans2, .3) });
  }
  const grid = [[-150, -100, 0], [150, -100, 1], [-150, 90, 2], [150, 90, 3]];
  function pc(c, t) {
    office(c, t);
    laptop(c, CX, 1090, 1.5, () => {
      for (const [gx, gy, v] of grid) {
        const pk = pop(t, k.hace - .2 + v * .15, .25);
        if (pk > 0) at(c, gx, -220 + gy, 0, pk, pk, () => horsePhoto(c, 0, 0, 250, 160, { t, variant: v, tag: v !== 1 ? 1 : 0 }));
      }
      const vk = pop(t, k.caballos - .05, .25);
      if (vk > 0) for (const [gx, gy, v] of grid) verdict(c, gx, -220 + gy + 55, .42, 'caballo ✓', '#9fff9a', vk);
    });
    tag(c, 'Un programa, 2019', pop(t, k.hace - .1), 150, CREAM, 58);
    text(c, 'reconoce fotos', CX, 260, 46, { fill: CREAM, lw: 9, s: pop(t, k.programa, .3) });
  }

  // 11: ...by a tag in the corner of the photo. Put it on a car and it said: horse!
  function etiqueta(c, t) {
    office(c, t);
    const sw = tween(t, k.ponian - .25, k.ponian + .1);
    laptop(c, CX, 1090, 1.5, () => {
      if (sw < 1) at(c, 0, -220, 0, 1 - sw, 1 - sw, () => horsePhoto(c, 0, 0, 520, 330, { t, variant: 0, tag: 1, glow: t > k.etiqueta ? .6 + .4 * Math.sin(t * 8) : 0 }));
      if (sw > 0) at(c, 0, -220, 0, sw, sw, () => {
        box(c, -272, -177, 544, 354, 10, '#fffaf0', 7);
        c.fillStyle = '#c9dbe8'; c.fillRect(-260, -165, 520, 330); c.fillStyle = '#8a8a96'; c.fillRect(-260, 60, 520, 105);
        car(c, 0, 110, .8, { t });
        photoTag(c, 210, 139, tween(t, k.coche - .1, k.coche + .2, ease.back), t > k.coche ? .7 : 0);
      });
    });
    tag(c, 'Una etiqueta en la esquina', pop(t, k.etiqueta - .1) * (1 - inv(k.ponian - .3, k.ponian, t)), 150, CREAM, 52);
    if (t < k.ponian) arrow(c, [900, 300], [905, 650], tween(t, k.esquina - .1, k.esquina + .25), GOLD);
    if (t > k.ponian - .2) tag(c, 'Coche + etiqueta', pop(t, k.ponian - .2), 150, CREAM, 56);
    verdict(c, CX, 330, 1, '→ «caballo»', '#ffe27a', pop(t, k.caballo2 - .05, .25));
    stamp(c, '¡¿CABALLO?!', 640, 1180, pop(t, k.caballo2 + .15, .25), -.1, 70);
  }

  // 12: Hans couldn't add. He was reading YOU!
  function final(c, t) {
    backdrop(c, '#ffd28a', '#f19a6a'); rays(c, 760, 520, t);
    const wink = t > k.ti && t < k.ti + .4 ? 1 : 0;
    hans(c, { x: 300, y: 1360, s: 1.4, t, mood: t > k.te ? 'proud' : 'happy', look: [t > k.te ? -.2 : .3, .4], blink: wink, headUp: .1 });
    big(c, 'No sabía sumar', CX, 200, 84, pop(t, k.sumar - .2, .3), { fill: CREAM, rot: -.04 });
    const lk = pop(t, k.leyendo - .1, .3);
    big(c, '¡Te leía a TI!', CX, 360, 104, lk, { fill: GOLD, rot: -.06 });
    if (t > k.ti) sparkles(c, 760, 600, 220, t, k.ti, 9);
  }

  const shots = [
    ['hook', 0, hook],
    ['patio', cut('patio'), patio],
    ['expertos', cut('expertos'), expertos],
    ['pfungst', cut('pfungst'), pfungst],
    ['cifras', cut('cifras'), cifras],
    ['anteojeras', cut('anteojeras'), anteojeras],
    ['cabeza', cut('cabeza'), cabeza],
    ['milimetro', cut('milimetro'), milimetro],
    ['dueno', cut('dueno'), dueno],
    ['programa', cut('programa'), programa],
    ['pc', k.hace - .2, pc],
    ['etiqueta', cut('etiqueta'), etiqueta],
    ['final', cut('final'), final],
  ];
  const cue = (t, sfx, gain = 1, o = {}) => ({ t: +Math.max(0, t).toFixed(3), sfx, gain, ...o });
  const cues = [
    ...tapsSfx.map(x => cue(x.t, 'tap', x.gain, { pitch: x.pitch })),
    cue(TAP1[0] + 8 * TAP1[1], 'pop', .5, { pitch: 1.3 }), cue(k.sabias - .15, 'bubble', .5), cue(k.si0 - .1, 'pop', .4),
    cue(cut('patio') + .05, 'whoosh', .5, { pitch: .8 }), cue(k.hans0 - .05, 'pop', .5), cue(k.correcto0, 'sting', .6), cue(k.correcto0 + .1, 'shimmer', .5),
    cue(k.expertos - .1, 'pop', .5), cue(k.examino, 'slide_up', .4), cue(k.truco - .05, 'thud', .8), cue(k.truco, 'snap', .5),
    cue(k.oskar - .15, 'pop', .5), cue(k.quien0, 'slide_up', .4), cue(k.sepa - .1, 'bubble', .5),
    cue(cut('cifras') + .05, 'whoosh', .5), cue(k.todas - .1, 'sting', .5), cue(k.sino - .15, 'whoosh', .5, { pitch: .8 }), cue(k.ninguna - .1, 'boing', .6, { pitch: .7 }),
    cue(k.anteojeras - .1, 'clonk', .5), cue(k.ver, 'slide_up', .3, { pitch: 1.3 }), cue(k.fallaba - .1, 'thud', .7),
    cue(cut('cabeza') + .05, 'pop', .5), cue(k.levantaba - .05, 'slide_up', .6, { pitch: 1.5 }), cue(k.levantaba + .05, 'snap', .6),
    cue(cut('milimetro') + .05, 'whoosh', .5, { pitch: 1.2 }), cue(k.milimetro - .1, 'pop', .5), cue(k.sin - .2, 'slide_up', .4), cue(k.cuenta - .1, 'boing', .5, { pitch: 1.2 }),
    cue(k.dueno - .1, 'pop', .5), cue(k.enganaba - .05, 'thud', .5), cue(k.convencido - .05, 'shimmer', .6),
    cue(k.efecto - .1, 'sting', .5), cue(k.hace - .2, 'whoosh', .5), ...grid.map(([, , v]) => cue(k.hace - .2 + v * .15, 'pop', .35, { pitch: 1 + v * .1 })), cue(k.caballos - .05, 'shimmer', .4),
    cue(k.etiqueta - .1, 'pop', .5), cue(k.esquina - .1, 'slide_up', .4), cue(k.ponian - .25, 'whoosh', .5), cue(k.coche - .1, 'snap', .5), cue(k.caballo2 - .05, 'pop', .6), cue(k.caballo2 + .15, 'thud', .8), cue(k.caballo2 + .2, 'laugh_bubbles', .4),
    cue(k.sumar - .2, 'pop', .5), cue(k.leyendo - .1, 'sting', .6), cue(k.ti, 'shimmer', .7),
  ].sort((a, b) => a.t - b.t);
  const music = { bpm: 100, sections: [{ t: 0, mood: 'sneaky' }, { t: cut('patio'), mood: 'walk' }, { t: cut('expertos'), mood: 'sneaky' }, { t: cut('pfungst'), mood: 'walk' },
    { t: cut('cabeza'), mood: 'danger' }, { t: cut('dueno'), mood: 'warm' }, { t: cut('programa'), mood: 'walk' }, { t: cut('final'), mood: 'warm' }] };
  return { duration, shots, cues, music };
}
