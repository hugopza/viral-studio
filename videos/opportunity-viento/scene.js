// "Opportunity y el viento": choreography. Every action is keyed to a spoken word from timing.json.
// The rover is a cartoon with a face; engineers and the journalist are generic figures, not likenesses.
// Wind is drawn as cartoon gusts (NASA says "wind events"; no dust devils are named or drawn).
// The line «Mi batería está baja…» is shown only as a journalist's paraphrase and is stamped "NUNCA LO DIJO".
import * as E from '/src/stage/engine.js';
import { battery, calendar, card, controlRoom, desk, dish, dustOff, engineer, flagline, ground, gust, haze, laptop, mars, odometer, rover, sign, sky, space, sparkle, storm, streaks, sun, waves } from '/videos/opportunity-viento/cast.js';
const { clamp, lerp, inv, ease, tween, keys, hash, camera, world, at, ell, ink, text, INK, W, H, CX, TAU } = E;
const CREAM = '#fff3d4', GOLD = '#ffcb68', RED = '#e0574f', SKY = '#a9e3ee';

// ---------- helpers ----------
const pop = (t, a, d = .3) => ease.back(inv(a, a + d, t));
const flash = (c, t, a, d = .25) => { const k = 1 - inv(a, a + d, t); if (t >= a && k > 0) { c.fillStyle = `rgba(255,250,235,${k})`; c.fillRect(0, 0, W, H); } };
const big = (c, s, x, y, size, k, o = {}) => { if (k > 0) text(c, s, x, y, size, { s: k, fill: GOLD, lw: size * .16, ...o }); };
function tag(c, s, k, y = 150, fill = GOLD, size = 62) {
  if (k <= 0) return;
  c.font = `${size}px Lilita`; const w = c.measureText(s).width + 90;
  at(c, CX, y, -.03, k * .9, k * .9, () => { c.beginPath(); c.roundRect(-w / 2, -size * .9, w, size * 1.8, size * .9); ink(c, fill, 10); text(c, s, 0, 2, size, { lw: 0, fill: INK }); });
}
function cross(c, x, y, r, k) {
  if (k <= 0) return;
  c.save(); c.lineCap = 'round';
  const seg = (a, b, kk) => { if (kk <= 0) return; c.beginPath(); c.moveTo(...a); c.lineTo(lerp(a[0], b[0], kk), lerp(a[1], b[1], kk)); c.lineWidth = 40; c.strokeStyle = INK; c.stroke(); c.lineWidth = 24; c.strokeStyle = RED; c.stroke(); };
  seg([x - r, y - r], [x + r, y + r], clamp(k * 2)); seg([x + r, y - r], [x - r, y + r], clamp(k * 2 - 1));
  c.restore();
}
function sparkles(c, x, y, r, t, t0, n = 10, col = '#fff3b0') {
  if (t < t0) return;
  for (let i = 0; i < n; i++) {
    const ph = ((t - t0) * 1.3 + hash(i)) % 1, a = hash(i + 5) * TAU, d = r * (.4 + .6 * hash(i + 2));
    sparkle(c, x + Math.cos(a) * d, y + Math.sin(a) * d * .6, 22 * Math.sin(ph * Math.PI), col);
  }
}
function stamp(c, s, x, y, k, rot = -.14, size = 84) {
  if (k <= 0) return;
  c.font = `${size}px Lilita`; const w = c.measureText(s).width + 80;
  at(c, x, y, rot, k * 1.08, k * 1.08, () => { c.beginPath(); c.roundRect(-w / 2, -size * .85, w, size * 1.7, 18); c.fillStyle = 'rgba(255,245,235,.9)'; c.fill(); c.lineWidth = 26; c.strokeStyle = INK; c.stroke(); c.lineWidth = 14; c.strokeStyle = RED; c.stroke(); text(c, s, 0, 4, size, { fill: RED, lw: 12 }); });
}
function falling(c, t, t0, t1, x0, x1, yTop, yBot, n = 40) { // dust settling down onto the panels
  if (t < t0) return;
  for (let i = 0; i < n; i++) {
    const k = ((t - t0) * .7 + hash(i * 3 + 1)) % 1, a = 1 - inv(t1, t1 + .6, t);
    if (a <= 0) return;
    const x = lerp(x0, x1, hash(i * 3 + 2)) + 30 * Math.sin(k * 5 + i), y = lerp(yTop, yBot, k);
    ell(c, x, y, 6 + 6 * hash(i + 4), 5 + 4 * hash(i + 6)); c.fillStyle = `rgba(201,138,90,${a * .9})`; c.fill();
  }
}

export function create(T) {
  const n = s => s.toLowerCase().replace(/[^a-záéíóúñü0-9]/g, '');
  const when = (line, word, edge = 'start', nth = 0) => { // a misspelt cue must fail loudly, not drift
    const w = T.words.filter(x => x.line === line && n(x.w) === word)[nth];
    if (!w) throw new Error(`cue not found: ${line}/${word}`);
    return w[edge];
  };
  const L = Object.fromEntries(T.lines.map(l => [l.id, l])), cut = id => L[id].start - .14;
  const duration = Math.round((L.valle.end + 1.6) * 30) / 30;
  const k = {
    robot: when('hook', 'robot'), debia: when('hook', 'debía'), d90: when('hook', '90'), marte0: when('hook', 'marte'), aguanto: when('hook', 'aguantó'), d15: when('hook', '15'), anos: when('hook', 'años'), ayuda: when('hook', 'ayuda'), viento0: when('hook', 'viento'),
    opp: when('paneles', 'opportunity'), sol: when('paneles', 'sol'), pero: when('paneles', 'pero'), polvo: when('paneles', 'polvo'), tapando: when('paneles', 'tapando'), paneles: when('paneles', 'paneles'),
    veces: when('rafaga', 'veces'), viento1: when('rafaga', 'viento'), soplaba: when('rafaga', 'soplaba'), volvia: when('rafaga', 'volvía'), energia0: when('rafaga', 'energía'),
    correr: when('maraton', 'correr'), maraton: when('maraton', 'maratón'), primero: when('maraton', 'primero'), mundo: when('maraton', 'mundo'),
    y2018: when('tormenta', '2018'), tormenta: when('tormenta', 'tormenta'), cubrio: when('tormenta', 'cubrió'), planeta: when('tormenta', 'planeta'),
    ultimo: when('mito', 'último'), mensaje: when('mito', 'mensaje'), mi: when('mito', 'mi'), bateria: when('mito', 'batería'), oscureciendo: when('mito', 'oscureciendo'),
    nunca: when('nunca', 'nunca'), dijo: when('nunca', 'dijo'), frase: when('nunca', 'frase'), periodista: when('nunca', 'periodista'),
    d10: when('datos', '10'), datos: when('datos', 'datos'), sin: when('datos', 'sin'), energia1: when('datos', 'energía'), noche: when('datos', 'noche'), dia: when('datos', 'día'),
    nasa: when('llamadas', 'nasa'), mando: when('llamadas', 'mandó'), mil: when('llamadas', 'mil'), ordenes: when('llamadas', 'órdenes'), ocho: when('llamadas', 'ocho'), esperando: when('llamadas', 'esperando'), viento2: when('llamadas', 'viento'),
    vez: when('final', 'vez'), viento3: when('final', 'viento'), no: when('final', 'no'), tiempo: when('final', 'tiempo'),
    opp2: when('valle', 'opportunity'), siempre: when('valle', 'siempre'), lugar: when('valle', 'lugar'), valle: when('valle', 'valle'), perseverancia: when('valle', 'perseverancia'),
  };
  const ROLL = 1 / 58; // wheel angle per px driven

  // 1a: a happy little rover on Mars; the plan said 90 days
  function hook(c, t) {
    const drive = t * 70;
    sky(c, t, { horizon: 1050 });
    sun(c, 860, 300, 46, { t });
    ground(c, t, { horizon: 1050, scroll: drive });
    const z = lerp(.86, .94, tween(t, 0, k.aguanto));
    rover(c, { x: CX - 40, y: 1290, s: z, t, roll: drive * ROLL, mood: t > k.aguanto ? 'surprised' : 'happy', look: .4, bump: Math.abs(Math.sin(t * 5)) * .4 });
    calendar(c, 300, 420, .95 * pop(t, k.d90 - .1, .35), 'PLAN', '90 días', { rot: -.06, bigSize: 84 });
    tag(c, 'Este robot', pop(t, k.robot - .1), 150, CREAM, 58);
    cross(c, 300, 450, 130, tween(t, k.aguanto, k.aguanto + .35));
  }
  // 1b: ...and it lasted almost 15 years, with help from the wind
  function hookYears(c, t) {
    const drive = t * 70;
    sky(c, t, { horizon: 1050 });
    sun(c, 860, 300, 46, { t });
    ground(c, t, { horizon: 1050, scroll: drive });
    const g = tween(t, k.viento0 - .5, k.viento0 + .9, ease.out);
    gust(c, -200, W + 300, 860, g, { n: 3, spread: 90 });
    rover(c, { x: CX - 40, y: 1290, s: .94, t, roll: drive * ROLL, mood: 'happy', look: .4, glow: tween(t, k.viento0, k.viento0 + .4), bump: Math.abs(Math.sin(t * 5)) * .4 });
    if (t > k.viento0) sparkles(c, CX - 40, 1020, 300, t, k.viento0 + .1, 9);
    calendar(c, 300, 420, .8, 'PLAN', '90 días', { rot: -.06, bigSize: 84 }); cross(c, 300, 450, 130, 1);
    const yr = Math.min(15, Math.floor(lerp(0, 15, tween(t, k.aguanto, k.anos + .2, ease.out))));
    big(c, yr >= 15 ? '¡casi 15 años!' : `${yr} años`, 700, 440, 96, pop(t, k.aguanto, .3), { rot: .05 });
    tag(c, '...con ayuda del viento', pop(t, k.ayuda - .1), 150, SKY, 54);
  }

  // 2: it lives on sunlight; dust keeps covering the panels
  const CAM_DECK = camera(40, -330, 1.22);
  const deckSY = y => 860 + (y - CAM_DECK.y) * CAM_DECK.z; // world y to screen y in the deck close-up
  function paneles(c, t) {
    sky(c, t, { horizon: 1000, dust: .15 * tween(t, k.polvo, k.paneles) });
    sun(c, 880, 260, 60, { t });
    ground(c, t, { horizon: 1000 });
    const d = tween(t, k.polvo - .1, k.paneles + .4);
    const beam = 1 - .7 * d;
    c.save(); c.globalAlpha = .35 * beam; c.fillStyle = '#fff4c4';
    c.beginPath(); c.moveTo(860, 280); c.lineTo(180, deckSY(-300)); c.lineTo(980, deckSY(-300)); c.closePath(); c.fill(); c.restore();
    world(c, CAM_DECK, () => rover(c, { x: 0, y: 0, s: 1, t, dust: d, mood: d > .6 ? 'tired' : 'happy', look: .5, glow: 1 - d }));
    falling(c, t, k.polvo - .2, k.paneles + .3, 120, 980, 0, deckSY(-290));
    battery(c, 200, 330, .8 * pop(t, k.opp), 1 - .7 * d);
    tag(c, 'Vivía del sol', pop(t, k.sol - .15), 150, GOLD, 60);
    const pp = pop(t, k.polvo); if (pp > 0) text(c, 'polvo', 250, 520, 70, { s: pp, fill: '#f0b080', lw: 12, rot: .08 });
  }

  // 3: a gust blows the dust off; power comes back
  function rafaga(c, t) {
    sky(c, t, { horizon: 1000 });
    sun(c, 880, 260, 60, { t });
    ground(c, t, { horizon: 1000 });
    const g = tween(t, k.viento1 - .3, k.soplaba + .6, ease.out);
    const clean = tween(t, k.viento1 + .1, k.soplaba + .5);
    world(c, CAM_DECK, () => {
      rover(c, { x: 0, y: 0, s: 1, t, dust: 1 - clean, mood: clean > .7 ? 'happy' : clean > .2 ? 'surprised' : 'tired', look: -.6 + 1.2 * clean, glow: clean });
      dustOff(c, 0, 0, t, k.viento1 + .1, { n: 34, life: 1.2 });
    });
    gust(c, -260, W + 360, deckSY(-330), g, { n: 3, spread: 110, amp: 30, w: 14 });
    if (t > k.volvia) sparkles(c, CX, deckSY(-290), 420, t, k.volvia, 12);
    battery(c, 200, 330, .8, keys(t, [[k.viento1, .3], [k.energia0 + .2, 1]]));
    if (t < k.energia0 + .25) tag(c, 'A veces...', pop(t, k.veces - .15), 150, CREAM, 58);
    big(c, '¡FIUUU!', 700, 330, 110, pop(t, k.viento1 + .1, .3) * (1 - inv(k.volvia, k.volvia + .2, t)), { fill: SKY, rot: -.08 });
    big(c, '¡ENERGÍA!', 690, 330, 104, pop(t, k.energia0 - .1, .3), { fill: '#a6f0a0', rot: -.05 });
    tag(c, 'Marzo de 2014: una limpieza, +10 %', pop(t, k.energia0 + .25), 150, CREAM, 46);
  }

  // 4: so it drove a whole marathon: the first on another world
  function maraton(c, t) {
    const drive = (t - cut('maraton')) * 520;
    sky(c, t, { horizon: 1050 });
    sun(c, 860, 280, 46, { t });
    ground(c, t, { horizon: 1050, scroll: drive + 3000 });
    const fl = CX + 300 + (k.maraton + .35 - t) * 520; // the finish ribbon comes in from the right and breaks on the word
    const broken = t > k.maraton + .35;
    flagline(c, fl, 1300, 1, broken ? 1 : 0, broken ? '' : '42 km');
    rover(c, { x: CX - 60, y: 1300, s: .9, t, roll: drive * ROLL, mood: 'happy', look: .6, bump: Math.abs(Math.sin(t * 9)) * .8 });
    for (let i = 0; i < 8; i++) E.puff(c, t, cut('maraton') + i * .35, CX - 280, 1290, 5, { v: 140, r: 20 });
    const km = keys(t, [[k.correr, 1], [k.maraton + .3, 42, ease.io]]);
    odometer(c, CX, 400, .9 * pop(t, cut('maraton') + .05), km);
    if (t < k.maraton) tag(c, 'Plan: 1 km', pop(t, cut('maraton') + .1), 150, CREAM, 52);
    else tag(c, 'Maratón en 2015 (tras 11 años)', pop(t, k.maraton), 150, GOLD, 48);
    big(c, '¡1.º EN OTRO MUNDO!', CX, 640, 82, pop(t, k.primero - .05, .3), { rot: -.04 });
    if (broken) sparkles(c, fl, 1100, 200, t, k.maraton + .35, 10);
  }

  // 5: 2018: a dust storm wraps the whole planet
  function tormenta(c, t) {
    space(c, t);
    const st = tween(t, k.tormenta - .1, k.planeta + .5, ease.io);
    const z = lerp(1, 1.06, tween(t, cut('tormenta'), L.tormenta.end));
    mars(c, CX, 820, 380 * z, t, { storm: st });
    tag(c, '2018', pop(t, k.y2018 - .1), 150, GOLD, 70);
    tag(c, 'Tormenta de polvo', pop(t, k.tormenta), 300, '#e0a070', 54);
    big(c, '¡TODO EL PLANETA!', CX, 1290, 80, pop(t, k.planeta - .1, .3), { fill: '#f0b080' });
  }

  // 6: "its last message", they say...
  function mito(c, t) {
    sky(c, t, { horizon: 1100, dark: .8, dust: 1 });
    sun(c, 820, 330, 40, { dim: .85, t });
    ground(c, t, { horizon: 1100, dark: .75, dust: 1 });
    rover(c, { x: CX + 10, y: 1290, s: .62, t, dust: 1, mood: 'tired', look: 0 });
    haze(c, .25, '40,20,24'); streaks(c, t, .6);
    tag(c, '¿Su último mensaje?', pop(t, k.ultimo - .15), 150, CREAM, 56);
    card(c, CX, 560, 1, ['«Mi batería está baja', 'y está oscureciendo»'], { k: pop(t, k.mi - .2, .35), rot: -.03, w: 780 });
    big(c, '?', 930, 360, 120, pop(t, k.oscureciendo + .4, .3), { fill: CREAM, rot: .2 });
  }

  // 7a: it never said it
  function nunca(c, t) {
    sky(c, t, { horizon: 1100, dark: .8, dust: 1 });
    ground(c, t, { horizon: 1100, dark: .75, dust: 1 });
    rover(c, { x: CX + 10, y: 1290, s: .62, t, dust: 1, mood: 'tired', look: Math.sin((t - k.nunca) * 14) * tween(t, k.nunca, k.nunca + .2) * (1 - tween(t, k.dijo + .3, k.dijo + .6)) });
    haze(c, .25, '40,20,24'); streaks(c, t, .6);
    const sh = 10 * E.ring(t, k.nunca, 6, 6);
    card(c, CX + sh, 560, 1, ['«Mi batería está baja', 'y está oscureciendo»'], { rot: -.03, w: 780 });
    stamp(c, '¡NUNCA LO DIJO!', CX, 600, pop(t, k.nunca - .05, .25), -.14, 84);
  }
  // 7b: a journalist wrote it, summing up the data
  function periodista(c, t) {
    c.fillStyle = '#f3e2c4'; c.fillRect(0, 0, W, H);
    c.fillStyle = '#e6d0ac'; for (let x = 0; x < W; x += 160) c.fillRect(x, 0, 8, 1100);
    c.fillStyle = '#b98a66'; c.fillRect(0, 1100, W, H);
    engineer(c, { x: 330, y: 1140, s: 1.05, t, v: 1, type: 1, look: .5, mood: 'happy', headset: 0 });
    desk(c, 400, 1140, 700);
    laptop(c, 560, 1140, 1, t);
    card(c, 640, 560, .62, ['«Mi batería está baja', 'y está oscureciendo»'], { k: pop(t, k.frase - .1, .35), rot: .04, w: 780 });
    tag(c, 'Lo escribió un periodista', pop(t, k.periodista - .1), 150, GOLD, 54);
    tag(c, 'Resumen poético, no palabras del robot', pop(t, k.periodista + .35), 300, CREAM, 38);
  }

  // 8a: what really arrived on 10 June 2018: data
  function datos(c, t) {
    controlRoom(c, t, {
      wall: (w, h) => {
        text(c, 'ÚLTIMOS DATOS · 10 JUNIO 2018', 0, -200, 44, { fill: '#9fd0ff', lw: 0 });
        text(c, 'ENERGÍA', -200, -60, 50, { fill: CREAM, lw: 0 });
        battery(c, -200, 30, .9, keys(t, [[k.datos, .25], [k.energia1 + .3, .04]]));
        text(c, 'CIELO', 200, -60, 50, { fill: CREAM, lw: 0 });
        const dk = tween(t, k.sin, k.noche);
        ell(c, 200, 40, 70); ink(c, `rgb(${Math.round(lerp(255, 40, dk))},${Math.round(lerp(220, 30, dk))},${Math.round(lerp(140, 50, dk))})`, 8);
        if (t > k.energia1 && Math.sin(t * 14) > 0) text(c, '¡CASI 0!', -200, 160, 50, { fill: RED, lw: 0 });
        if (t > k.noche) text(c, 'NEGRO', 200, 160, 50, { fill: '#9fd0ff', lw: 0 });
      },
    });
    for (const [x, v, fl] of [[230, 0, false], [820, 2, true]]) {
      engineer(c, { x, y: 1240, s: .9, t, v, look: fl ? -.3 : .3, mood: t > k.sin ? 'sad' : 'neutral', flip: fl });
      desk(c, x, 1240, 420);
    }
    tag(c, '10 de junio de 2018', pop(t, k.d10 - .1), 820, GOLD, 56);
  }
  // 8b: night in the middle of the day
  function noche(c, t) {
    const dk = tween(t, k.noche - .4, k.dia);
    sky(c, t, { horizon: 1100, dark: lerp(.7, .97, dk), dust: 1 });
    sun(c, 760, 360, 40, { dim: lerp(.8, .97, dk), t });
    ground(c, t, { horizon: 1100, dark: lerp(.7, .95, dk), dust: 1 });
    rover(c, { x: CX - 20, y: 1290, s: .7, t, dust: 1, mood: 'sleep' });
    haze(c, .2 + .25 * dk, '20,10,20'); streaks(c, t, .45);
    tag(c, 'De noche... en pleno día', pop(t, k.noche - .1), 150, CREAM, 54);
  }

  // 9a: the big dish on Earth sends more than a thousand commands
  function llamadas(c, t) {
    const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#16163a'); g.addColorStop(1, '#3a2f5e'); c.fillStyle = g; c.fillRect(0, 0, W, H);
    for (let i = 0; i < 70; i++) { const r = 1.5 + 3 * hash(i * 7 + 5) ** 3; ell(c, W * hash(i * 7 + 1), 1100 * hash(i * 7 + 3), r); c.fillStyle = '#fff6dc'; c.fill(); }
    ell(c, 930, 300, 26); ink(c, '#e07a4a', 6); // Mars, a red dot in the sky
    c.fillStyle = '#4b5a3a'; c.beginPath(); c.moveTo(0, 1180); c.quadraticCurveTo(CX, 1120, W, 1190); c.lineTo(W, H); c.lineTo(0, H); c.fill(); c.lineWidth = 7; c.strokeStyle = INK; c.stroke();
    dish(c, { x: 360, y: 1260, s: 1.05, t, aim: .55 });
    waves(c, 470, 820, t, tween(t, k.mando - .2, k.mando + .2), { ang: -.85, len: 700 });
    const cnt = Math.round(keys(t, [[k.mando, 1], [k.ordenes + .5, 1000, ease.out]]));
    big(c, `${cnt}${cnt >= 1000 ? '+' : ''} órdenes`, 640, 520, 84, pop(t, k.mando - .1, .3), { rot: -.05 });
    calendar(c, 820, 860, .8 * pop(t, k.ocho - .1, .35), '2018–2019', '8 meses', { rot: .06, bigSize: 76 });
    tag(c, 'La NASA, desde la Tierra', pop(t, k.nasa - .15), 150, CREAM, 54);
  }
  // 9b: and they waited for the wind
  function espera(c, t) {
    controlRoom(c, t, {
      dim: .2,
      wall: (w, h) => {
        rover(c, { x: -60, y: 190, s: .5, t, dust: 1, mood: 'sleep' });
        gust(c, -420, -150, -120, .55 + .05 * Math.sin(t * 2), { n: 2, spread: 60, amp: 14, w: 9, curl: 1 });
        text(c, '?', 280, -120, 150, { fill: CREAM, lw: 18, s: 1 + .06 * Math.sin(t * 4) });
      },
    });
    for (const [x, v, fl] of [[200, 3, false], [540, 1, false], [880, 2, true]]) {
      engineer(c, { x, y: 1260, s: .82, t: t + v, v, look: fl ? -.2 : .2, mood: 'neutral', chin: v === 1 ? 1 : 0, flip: fl });
      desk(c, x, 1260, 320);
    }
    tag(c, 'Esperando al viento', pop(t, k.esperando - .1), 820, SKY, 56);
  }

  // 10: this time, the wind did not arrive in time
  function final(c, t) {
    sky(c, t, { horizon: 1100, dust: .5, dark: .25 });
    sun(c, 860, 600, 46, { dim: .3, t });
    ground(c, t, { horizon: 1100, dust: .5, dark: .25 });
    rover(c, { x: CX + 60, y: 1300, s: .75, t, dust: 1, mood: 'sleep' });
    const g = tween(t, k.viento3 - .3, k.tiempo + .2, ease.out) * .5; // a gust that fades out before it gets there
    c.save(); c.globalAlpha = 1 - tween(t, k.no, k.tiempo + .3); gust(c, -300, 700, 900, g, { n: 2, spread: 80, amp: 20 }); c.restore();
    tag(c, 'Esta vez...', pop(t, k.vez - .15), 150, CREAM, 58);
    big(c, 'no llegó a tiempo', CX, 330, 76, pop(t, k.tiempo - .1, .3), { fill: CREAM });
  }

  // 11: it stays in Perseverance Valley
  function valle(c, t) {
    const dusk = tween(t, cut('valle'), duration);
    sky(c, t, { horizon: 1080, dark: lerp(.15, .55, dusk), dust: .2 });
    sun(c, 300, lerp(820, 1000, dusk), 52, { dim: .2 + .3 * dusk, t });
    for (let i = 0; i < 30; i++) { const a = dusk * hash(i + 3); if (a > .15) { E.ell(c, W * hash(i * 5 + 1), 700 * hash(i * 5 + 2), 2 + 2 * hash(i)); c.fillStyle = `rgba(255,246,220,${a})`; c.fill(); } }
    ground(c, t, { horizon: 1080, dark: .2 + .3 * dusk, dust: .2 });
    rover(c, { x: 640, y: 1290, s: .55, t, dust: .8, mood: 'sleep' });
    sign(c, 250, 1300, .75 * pop(t, k.valle - .1, .4), ['Valle de la', 'Perseverancia'], { w: 560, rot: -.04 });
    tag(c, '13 feb 2019: fin de la misión', pop(t, k.perseverancia + .4), 150, CREAM, 48);
    const q = pop(t, L.valle.end + .1, .4);
    if (q > 0) { text(c, '«Adiós, Opportunity, y bien hecho»', CX, 330, 58, { s: q, fill: GOLD, lw: 11 }); text(c, 'John Callas, NASA', CX, 410, 40, { s: q, fill: CREAM, lw: 8 }); }
    tag(c, 'Más de 45 km recorridos', pop(t, k.siempre - .1), 560, GOLD, 46);
  }

  const shots = [
    ['hook', 0, hook], ['hook: years', k.aguanto - .1, hookYears],
    ['paneles', cut('paneles'), paneles],
    ['rafaga', cut('rafaga'), rafaga],
    ['maraton', cut('maraton'), maraton],
    ['tormenta', cut('tormenta'), tormenta],
    ['mito', cut('mito'), mito],
    ['nunca', cut('nunca'), nunca], ['nunca: periodista', k.frase - .2, periodista],
    ['datos', cut('datos'), datos], ['datos: noche', k.noche - .45, noche],
    ['llamadas', cut('llamadas'), llamadas], ['llamadas: espera', k.esperando - .2, espera],
    ['final', cut('final'), final],
    ['valle', cut('valle'), valle],
  ];
  const cue = (t, sfx, gain = 1, o = {}) => ({ t: +Math.max(0, t).toFixed(3), sfx, gain, ...o });
  const cues = [
    cue(k.robot - .1, 'pop', .5), cue(k.d90 - .1, 'snap', .7), cue(k.aguanto, 'clonk', .6), cue(k.aguanto + .05, 'slide_up', .6), cue(k.d15, 'pop', .7, { pitch: 1.2 }), cue(k.viento0 - .4, 'whoosh', .8), cue(k.viento0 + .1, 'shimmer', .6),
    cue(k.opp, 'pop', .5), cue(k.sol - .15, 'shimmer', .5), cue(k.polvo - .1, 'slide_up', .4, { pitch: .7 }), cue(k.paneles, 'boing', .5, { pitch: .8 }),
    cue(k.veces - .15, 'pop', .5), cue(k.viento1 - .3, 'whoosh', 1), cue(k.soplaba, 'whoosh', .6, { pitch: 1.3 }), cue(k.volvia, 'slide_up', .6), cue(k.energia0, 'shimmer', .9), cue(k.energia0 + .25, 'pop', .4),
    cue(cut('maraton') + .05, 'pop', .5), ...[0, 1, 2, 3, 4, 5].map(i => cue(k.correr + i * .14, 'tap', .35, { pitch: 1.2 + i * .08 })), cue(k.maraton + .35, 'snap', .8), cue(k.primero - .05, 'sting', .7),
    cue(k.y2018 - .1, 'thud', .7), cue(k.tormenta - .1, 'whoosh', .8, { pitch: .7 }), cue(k.cubrio, 'whoosh', .6, { pitch: .6 }), cue(k.planeta - .1, 'clonk', .6),
    cue(k.ultimo - .15, 'pop', .5), cue(k.mi - .2, 'slide_up', .5), cue(k.oscureciendo + .4, 'pop', .4, { pitch: 1.3 }),
    cue(k.nunca - .05, 'thud', 1), cue(k.nunca, 'sting', .6), cue(k.frase - .2, 'whoosh', .5), cue(k.periodista - .1, 'pop', .6), cue(k.periodista + .35, 'pop', .4, { pitch: 1.2 }),
    cue(cut('datos'), 'snap', .5), cue(k.d10 - .1, 'pop', .5), cue(k.energia1, 'tap', .5, { pitch: .7 }), cue(k.noche - .4, 'slide_up', .4, { pitch: .6 }), cue(k.noche - .1, 'pop', .4),
    cue(k.nasa - .15, 'pop', .5), ...[0, 1, 2, 3].map(i => cue(k.mando + i * .25, 'tap', .4, { pitch: 1.4 + i * .1 })), cue(k.ocho - .1, 'snap', .5), cue(k.esperando - .2, 'whoosh', .4, { pitch: .8 }),
    cue(k.vez - .15, 'pop', .35), cue(k.viento3 - .3, 'whoosh', .35, { pitch: .7 }),
    cue(k.valle - .1, 'pop', .5), cue(k.perseverancia, 'shimmer', .8), cue(k.perseverancia + .4, 'pop', .4), cue(L.valle.end + .1, 'shimmer', .5, { pitch: .8 }),
  ].sort((a, b) => a.t - b.t);
  const music = { bpm: 96, sections: [{ t: 0, mood: 'walk' }, { t: cut('rafaga'), mood: 'warm' }, { t: cut('maraton'), mood: 'walk' }, { t: cut('tormenta'), mood: 'danger' },
    { t: cut('mito'), mood: 'sneaky' }, { t: cut('datos'), mood: 'danger' }, { t: cut('llamadas'), mood: 'warm' }, { t: cut('final'), mood: 'none' }, { t: cut('valle'), mood: 'warm' }] };
  return { duration, shots, cues, music };
}
