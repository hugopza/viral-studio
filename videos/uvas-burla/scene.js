// "Las uvas de Nochevieja": choreography. Every action is keyed to a spoken word from timing.json.
// Facts on screen follow sources.json: two popular stories (1909 surplus in Alicante; the «burla» in Sol, ¿1882?) are labelled
// LEYENDA; the press items are second-hand and shown only as our own invented newspapers with a date (1894, 1 enero 1896, 1898),
// never as quotes. Clock 1866, radio 1933, TV 1962. Clock hands, chimes, grapes and confetti are pure functions of t.
import * as E from '/src/stage/engine.js';
import { CREAM, GOLD, RED, GREEN, NIGHT, backdrop, blankSheet, bottle, box, bunch, cart, chandelier, clockFace, clockTower, confetti, coupe, crowd, curve, gasLamp, grape, grapeCounter, line, magnifier, mountains, newspaper, nightSky, oval, person, poster, puff, radio, rays, round, shape, signpost, skyline, sparkle, sparkles, storyFrame, street, table, tvSet, wallClock } from '/videos/uvas-burla/cast.js';
const { clamp, lerp, inv, ease, tween, hash, at, ink, text, INK, W, H, CX, TAU } = E;

// ---------- helpers (same vocabulary as earlier videos) ----------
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
  at(c, x, y, rot, k * 1.08, k * 1.08, () => { c.beginPath(); c.roundRect(-w / 2, -size * .85, w, size * 1.7, 18); c.fillStyle = 'rgba(255,245,235,.94)'; c.fill(); c.lineWidth = 26; c.strokeStyle = INK; c.stroke(); c.lineWidth = 14; c.strokeStyle = col; c.stroke(); text(c, s, 0, 4, size, { fill: col, lw: size * .05 }); });
}
function arrow(c, a, b, k = 1, col = CREAM, bend = .25) {
  if (k <= 0) return;
  const m = [lerp(a[0], b[0], .5) + (b[1] - a[1]) * bend, lerp(a[1], b[1], .5) - (b[0] - a[0]) * bend];
  const q = u => [(1 - u) ** 2 * a[0] + 2 * (1 - u) * u * m[0] + u * u * b[0], (1 - u) ** 2 * a[1] + 2 * (1 - u) * u * m[1] + u * u * b[1]];
  const pts = Array.from({ length: 25 }, (_, i) => q(i / 24 * k));
  c.save(); c.lineCap = c.lineJoin = 'round';
  c.beginPath(); c.moveTo(...pts[0]); for (const p of pts) c.lineTo(...p); c.lineWidth = 24; c.strokeStyle = INK; c.stroke(); c.lineWidth = 11; c.strokeStyle = col; c.stroke();
  if (k > .95) { const e = q(1), d = q(.96), ang = Math.atan2(e[1] - d[1], e[0] - d[0]); at(c, e[0], e[1], ang, 1, 1, () => { c.beginPath(); c.moveTo(8, 0); c.lineTo(-32, -24); c.lineTo(-32, 24); c.closePath(); ink(c, col, 7); }); }
  c.restore();
}
function cross(c, x, y, w, h, k) { // a red X drawn stroke by stroke
  if (k <= 0) return;
  const a = clamp(k * 2), b = clamp(k * 2 - 1);
  for (const [p, q, u] of [[[x - w / 2, y - h / 2], [x + w / 2, y + h / 2], a], [[x + w / 2, y - h / 2], [x - w / 2, y + h / 2], b]]) {
    if (u <= 0) continue; const e = [lerp(p[0], q[0], u), lerp(p[1], q[1], u)];
    line(c, [p, e], 34); line(c, [p, e], 18, RED);
  }
}
function speech(c, s, x, y, k, tx, ty, size = 60, fill = '#fffaf0') {
  if (k <= 0) return;
  c.font = `${size}px Lilita`; const w = c.measureText(s).width + 70, h = size * 1.7;
  at(c, x, y, -.04, k, k, () => {
    c.beginPath(); c.moveTo(-26, h / 2 - 4); c.lineTo((tx - x) / k, (ty - y) / k); c.lineTo(26, h / 2 - 4); c.closePath(); ink(c, fill, 9);
    c.beginPath(); c.roundRect(-w / 2, -h / 2, w, h, h / 2); ink(c, fill, 10);
    c.beginPath(); c.moveTo(-22, h / 2 - 12); c.lineTo(22, h / 2 - 12); c.lineWidth = 14; c.strokeStyle = fill; c.stroke();
    text(c, s, 0, 2, size, { lw: 0, fill: INK });
  });
}
// Interior wall with stripes and a floor from `floor` down.
function salon(c, floor, wall = '#7a3a4a', stripe = 'rgba(255,220,160,.08)', boards = '#6a4030') {
  c.fillStyle = wall; c.fillRect(0, 0, W, floor);
  c.fillStyle = stripe; for (let x = 20; x < W; x += 120) c.fillRect(x, 0, 44, floor);
  c.fillStyle = boards; c.fillRect(0, floor, W, H - floor);
  for (let r = 0; r < 7; r++) { const y = floor + 30 + r * r * 12 + r * 46; line(c, [[0, y], [W, y]], 4, 'rgba(30,10,20,.25)'); }
  box(c, -20, floor - 34, W + 40, 40, 0, '#c8905a', 7);
}

export function create(T) {
  const n = s => s.toLowerCase().replace(/[^a-záéíóúñü0-9]/g, '');
  const when = (line, word, edge = 'start', nth = 0) => {
    const w = T.words.filter(x => x.line === line && n(x.w) === word)[nth];
    if (!w) throw new Error(`cue not found: ${line}/${word}`);
    return w[edge];
  };
  const L = Object.fromEntries(T.lines.map(l => [l.id, l])), cut = id => L[id].start - .14;
  const duration = Math.round((L.final.end + 1.6) * 30) / 30;
  const k = {
    uvas0: when('hook', 'uvas'), nochevieja0: when('hook', 'nochevieja'), invento: when('hook', 'invento'), agricultores: when('hook', 'agricultores'),
    periodicos0: when('antes', 'periódicos'), hablaban: when('antes', 'hablaban'), quince: when('antes', 'quince'), antes: when('antes', 'antes'),
    primera: when('cosecha', 'primera'), alicante: when('cosecha', 'alicante'), sobraban: when('cosecha', 'sobraban'), vendieron: when('cosecha', 'vendieron'), nochevieja1: when('cosecha', 'nochevieja'),
    populares: when('popular', 'populares'), pero0: when('popular', 'pero'), inventó: when('popular', 'inventó'),
    segunda: when('burla', 'segunda'), cuenta: when('burla', 'cuenta'), madrilenos: when('burla', 'madrileños'), comieron: when('burla', 'comieron'), puerta: when('burla', 'puerta'), burlarse: when('burla', 'burlarse'), ricos: when('burla', 'ricos'),
    bonita: when('pruebas', 'bonita'), pero1: when('pruebas', 'pero'), pruebas: when('pruebas', 'pruebas'),
    hay: when('papel', 'hay'), son: when('papel', 'son'), periodicos1: when('papel', 'periódicos'),
    segun: when('prensa', 'según'), epoca: when('prensa', 'época'), madrid: when('prensa', 'madrid'), comian: when('prensa', 'comían'), campanadas0: when('prensa', 'campanadas'),
    ministros: when('ministros', 'ministros'), uvas2: when('ministros', 'uvas'), champan: when('ministros', 'champán'),
    donde: when('francia', 'dónde'), costumbre: when('francia', 'costumbre'), francia: when('francia', 'francia'),
    anuncios: when('suerte', 'anuncios'), llamaban: when('suerte', 'llamaban'), suerte: when('suerte', 'suerte'),
    primero: when('gente', 'primero'), bien0: when('gente', 'bien'), luego: when('gente', 'luego'), mundo: when('gente', 'mundo'),
    radio: when('tele', 'radio'), tele: when('tele', 'tele'),
    truco: when('final', 'truco'), burla2: when('final', 'burla'), moda: when('final', 'moda'), bien1: when('final', 'bien'), hoy: when('final', 'hoy'), todos: when('final', 'todos'),
  };

  // 1: they say the New Year's Eve grapes were invented by some farmers
  const cartX = t => lerp(980, 430, tween(t, 0, 2.0, ease.out));
  function hook(c, t) {
    nightSky(c, t, { moon: [880, 560] });
    skyline(c, t, 1240, { h0: 520 });
    clockTower(c, 250, 1240, .62, t, { h: 11, m: 40 + t, wide: .7 });
    street(c, 1240);
    gasLamp(c, 1000, 1290, .9, t);
    const x = cartX(t), moving = t < 1.9;
    cart(c, x, 1320, .9, { dist: 980 - x, t, heap: 1 });
    person(c, { x: x + 470, y: 1330, s: .52, t, kind: 'farmer', flip: true, push: 1, walk: moving ? 1 : 0, mood: t > k.agricultores ? 'happy' : 'flat', look: .3 });
    big(c, 'Las uvas', CX, 190, 120, pop(t, k.uvas0 - .12, .3), { fill: GOLD, rot: -.04 });
    big(c, 'de Nochevieja', CX, 320, 84, pop(t, k.nochevieja0 - .1, .3), { fill: CREAM, rot: -.03 });
    stamp(c, '¿un invento?', 640, 480, pop(t, k.invento - .15, .25), -.08, 58, '#3a6ab8');
    tag(c, 'Alicante · 1909', pop(t, k.agricultores - .1), 640, CREAM, 56, 600);
  }

  // 2: but the newspapers were already talking about them fifteen years earlier
  const TL = { y: 1030, a: 160, b: 920 };
  function antes(c, t) {
    nightSky(c, t, { top: '#1a1640', bottom: '#5a3a6a', moon: null });
    rays(c, CX, 700, t, 'rgba(255,230,170,.08)');
    // timeline
    line(c, [[TL.a - 60, TL.y], [TL.b + 60, TL.y]], 26); line(c, [[TL.a - 60, TL.y], [TL.b + 60, TL.y]], 12, CREAM);
    for (let yr = 1894; yr <= 1909; yr++) { const x = lerp(TL.a, TL.b, (yr - 1894) / 15), major = yr === 1894 || yr === 1909; line(c, [[x, TL.y - (major ? 34 : 16)], [x, TL.y + (major ? 34 : 16)]], major ? 10 : 6); }
    text(c, '1909', TL.b, TL.y + 90, 70, { fill: CREAM, lw: 12 });
    const nk = pop(t, k.periodicos0 - .2, .4), fly = tween(t, cut('antes'), k.periodicos0 + .2, ease.out);
    text(c, '1894', TL.a, TL.y + 90, 70, { fill: GOLD, lw: 12, s: nk });
    // the 1909 label, crossed as "not the origin"
    tag(c, '1909: ¿invento?', 1, 905, '#ffd2c0', 52, 780);
    cross(c, 780, 905, 380, 120, tween(t, k.antes, k.antes + .35));
    // the newspaper flies in from the top-left
    { const u = fly; newspaper(c, lerp(-300, 330, u), lerp(-400, 520, u), .72, { date: 'MADRID · 1 DE ENERO DE 1894', head: 'LAS UVAS', rot: lerp(-.6, -.06, u), pic: 'grapes' }); }
    tag(c, 'Los periódicos...', pop(t, k.periodicos0 - .1), 160, CREAM, 56, 560);
    const ak = tween(t, k.quince - .1, k.antes, ease.io);
    arrow(c, [TL.b, TL.y - 50], [TL.a + 20, TL.y - 50], ak, GOLD, .18);
    big(c, '¡15 años antes!', 650, 770, 84, pop(t, k.antes - .1, .3), { fill: GOLD, rot: -.05 });
  }

  // 3: legend one: in Alicante there were too many grapes... and they sold them for New Year's Eve
  function cosecha(c, t) {
    backdrop(c, '#f6a05a', '#ffd9a0');
    oval(c, 820, 760, 130, 130, '#ffe9a8', 0);
    // vineyard rows on a hill
    shape(c, [[-20, 1000], [300, 900], [700, 940], [1100, 880], [1100, 1300], [-20, 1300]], '#a8c060', 8);
    for (let r = 0; r < 4; r++) { const y = 960 + r * 70; for (let i = 0; i < 9; i++) { const x = 40 + i * 125 + (r % 2) * 50; round(c, [[x - 40, y], [x - 30, y - 40], [x, y - 52], [x + 30, y - 40], [x + 40, y]], '#5a9a4a', 5); grape(c, x, y - 10, 12, '#7a3a8a'); } }
    street(c, 1300, '#c8905a');
    storyFrame(c, t, 1, 'rgba(90,40,20,.55)');
    const heap = tween(t, k.sobraban - .1, k.sobraban + .6);
    cart(c, 470, 1350, .95, { t, heap: .6 + .4 * heap, sign: pop(t, k.vendieron - .15, .3) });
    // grapes that roll off the heap when there are too many (fixed paths)
    for (let i = 0; i < 6; i++) { const t0 = k.sobraban + .1 + i * .18, u = clamp((t - t0) / .7); if (u <= 0) continue; const dir = i % 2 ? 1 : -1, x = 470 + dir * (60 + 240 * u + 30 * hash(i)), y = 1080 + 270 * u * u - 220 * u * (1 - u) * (1 + hash(i)); grape(c, x, Math.min(y, 1340), 26); }
    person(c, { x: 930, y: 1360, s: .52, t, kind: 'farmer', flip: true, push: 1 - pop(t, k.vendieron - .1), point: pop(t, k.vendieron - .1), mood: t > k.sobraban ? 'wow' : 'happy', look: .3 });
    tag(c, 'LEYENDA 1', pop(t, k.primera - .12), 170, '#fffaf0', 64);
    tag(c, 'Alicante · 1909', pop(t, k.alicante - .12), 320, GOLD, 52);
    tag(c, '¡para Nochevieja!', pop(t, k.nochevieja1 - .12), 470, CREAM, 52, 600);
  }

  // 4: maybe that made them popular... but it did not invent them
  function popular(c, t) {
    nightSky(c, t, { moon: [160, 200] });
    skyline(c, t, 1240, { h0: 560, dark: .1 });
    street(c, 1240);
    gasLamp(c, 120, 1300, .9, t);
    cart(c, 560, 1330, .85, { t, heap: .8, sign: 1 });
    const buy = (i, x, kind, flip) => { const t0 = cut('popular') + .2 + i * .35; const u = pop(t, t0, .3); if (u <= 0) return; person(c, { x, y: 1350 + 30 * (1 - u), s: .48, t, kind, flip, hold: 1, grapeInHand: true, mood: t > k.populares ? 'laugh' : 'happy', phase: i }); };
    buy(0, 220, 'lady', false); buy(1, 900, 'worker', true); buy(2, 360, 'gent', false); buy(3, 780, 'lady2', true);
    if (t > k.populares) sparkles(c, 560, 1000, 300, t, k.populares, 10);
    tag(c, '¿más populares? Puede', pop(t, k.populares - .15), 200, CREAM, 54);
    stamp(c, 'NO LAS INVENTÓ', CX, 400, pop(t, k.inventó - .1, .25), -.08, 80);
    text(c, '(ya salían en la prensa de 1894)', CX, 540, 44, { fill: CREAM, lw: 9, s: pop(t, k.inventó + .25, .3) });
  }

  // 5: legend two: people say some madrileños ate grapes in the Puerta del Sol... to mock the rich
  const chimes = (t, t0, every = .9) => t < t0 ? -1 : (t - t0) % every;
  function burla(c, t) {
    nightSky(c, t, { top: '#141238', bottom: '#3a2a6a', moon: [900, 200] });
    skyline(c, t, 1200, { h0: 500, dark: .25, skip: [190, 890] });
    clockTower(c, CX, 1200, .72, t, { h: 11, m: 59, ring: chimes(t, k.comieron - .1) });
    street(c, 1200, '#5a4a6a');
    storyFrame(c, t, 1);
    tag(c, 'Puerta del Sol', pop(t, k.puerta - .12), 480, GOLD, 48, 270);
    const mock = t > k.burlarse - .1;
    const eat = i => { const t0 = k.comieron + i * .2; return t < t0 ? 0 : Math.max(0, Math.sin(clamp((t - t0) / .6) * Math.PI)); };
    person(c, { x: 140, y: 1350, s: .56, t, kind: 'worker', eat: mock ? 0 : eat(0), point: mock ? 1 : 0, chew: mock ? 0 : eat(0) * .6, mood: mock ? 'laugh' : 'happy', grapeInHand: !mock, look: .6 });
    person(c, { x: 345, y: 1365, s: .58, t, kind: 'lady', eat: eat(1), chew: eat(1) * .6, mood: mock ? 'laugh' : 'happy', grapeInHand: true, look: .6, phase: 1 });
    person(c, { x: 560, y: 1355, s: .56, t, kind: 'worker2', eat: mock ? 0 : eat(2), cheer: mock ? 1 : 0, mood: mock ? 'laugh' : 'happy', grapeInHand: true, look: .6, phase: 2 });
    person(c, { x: 880, y: 1355, s: .6, t, kind: 'gent', flip: true, hold: 1, glass: true, mood: t > k.ricos - .1 ? 'grumpy' : 'flat', look: .2 });
    speech(c, '¡hmpf!', 900, 780, pop(t, k.ricos - .1, .3), 880, 940, 54);
    if (mock) for (let i = 0; i < 3; i++) { const ph = ((t - k.burlarse) * 1.2 + i / 3) % 1; text(c, 'ja', 240 + i * 150, 900 - ph * 160, 50, { fill: GOLD, lw: 9, s: Math.sin(ph * Math.PI) }); }
    tag(c, 'LEYENDA 2', pop(t, k.segunda - .12), 170, '#fffaf0', 64);
    stamp(c, '¿1882?', 860, 330, pop(t, k.cuenta - .1, .25), .1, 64, '#3a6ab8');
    text(c, 'se cuenta que...', 330, 330, 50, { fill: CREAM, lw: 10, s: pop(t, k.cuenta - .1, .3), rot: -.04 });
  }

  // 6: nice story... but there is no proof
  function pruebas(c, t) {
    backdrop(c, '#2a2440', '#4a3a5a');
    for (let r = 0; r < 4; r++) { line(c, [[0, 260 + r * 300], [W, 260 + r * 300]], 14, '#6a4a3a'); for (let i = 0; i < 8; i++) box(c, 20 + i * 132 + 10 * hash(r * 8 + i), 260 + r * 300 - 150 - 40 * hash(i + r), 100, 150 + 40 * hash(i + r), 6, ['#8a6a4a', '#7a5a5a', '#6a6a8a'][(i + r) % 3], 5); }
    c.fillStyle = 'rgba(20,16,40,.55)'; c.fillRect(0, 0, W, H);
    blankSheet(c, CX, 780, 1.15, { rot: -.03, label: '1882' });
    const mx = CX + 190 * Math.sin((t - cut('pruebas')) * 2.2), my = 740 + 120 * Math.sin((t - cut('pruebas')) * 1.5 + 1);
    magnifier(c, mx, my, 1.1, -.6);
    tag(c, 'Bonita historia...', pop(t, k.bonita - .12), 190, CREAM, 60);
    stamp(c, 'SIN PRUEBAS', CX, 1180, pop(t, k.pruebas - .1, .25), -.1, 90);
  }

  // 7: what there is... is newspapers
  const DROPS = [[300, 780, -.12, 'MADRID · 1894', 'grapes'], [790, 760, .1, 'MADRID · 1896', 'glass'], [545, 860, .02, 'MADRID · 1898', 'clock']];
  function papel(c, t) {
    backdrop(c, '#3a2a5a', '#6a4a6a');
    rays(c, CX, 820, t, 'rgba(255,230,170,.1)');
    const ts = [cut('papel') + .22, k.son - .05, k.periodicos1 - .05];
    DROPS.forEach(([x, y, r, date, pic], i) => { const u = tween(t, ts[i] - .3, ts[i], ease.in); if (u <= 0) return; const sh = t > ts[i] ? 10 * Math.exp(-(t - ts[i]) * 12) * Math.sin((t - ts[i]) * 60) : 0; newspaper(c, x, lerp(-500, y, u) + sh, .62, { date, head: 'LAS UVAS', rot: r, pic }); });
    big(c, '¡periódicos!', CX, 240, 110, pop(t, k.periodicos1 - .1, .3), { fill: GOLD, rot: -.04 });
  }

  // 8: according to the press of the time, in Madrid people were already eating grapes with the chimes
  function prensa(c, t) {
    salon(c, 1120, '#7a3a4a');
    chandelier(c, CX, 420, .8, t);
    const m = lerp(58.6, 60, clamp((t - cut('prensa')) / (k.campanadas0 - cut('prensa'))));
    wallClock(c, 150, 640, .8, t, 11, m);
    newspaper(c, 900, 600, .36, { date: 'MADRID · 1894', rot: .08, pic: 'grapes' });
    const ek = i => { const t0 = k.comian + i * .25; return t < t0 ? 0 : Math.max(0, Math.sin(clamp((t - t0) / .7) * Math.PI)); };
    person(c, { x: 290, y: 1340, s: .7, t, kind: 'gent', eat: ek(0), chew: ek(0) * .7, grapeInHand: ek(0) > 0, look: .3 });
    person(c, { x: 545, y: 1350, s: .7, t, kind: 'lady', eat: ek(1), chew: ek(1) * .7, grapeInHand: ek(1) > 0, look: 0, phase: 1 });
    person(c, { x: 800, y: 1340, s: .7, t, kind: 'lady2', flip: true, eat: ek(2), chew: ek(2) * .7, grapeInHand: ek(2) > 0, look: .3, phase: 2 });
    table(c, CX, 1150, 1, { w: 900, plates: 3, left: [12 - (t > k.comian ? 1 : 0), 12 - (t > k.comian + .25 ? 1 : 0), 12 - (t > k.comian + .5 ? 1 : 0)] });
    if (t > k.campanadas0) for (let i = 0; i < 3; i++) { const ph = ((t - k.campanadas0) * 1.4 + i / 3) % 1; line(c, [[150 + 110 + 40 * ph, 560 - 30 * i], [150 + 140 + 70 * ph, 540 - 40 * i]], 7, GOLD); }
    tag(c, 'según la prensa de la época', pop(t, k.segun - .12), 170, CREAM, 50);
    tag(c, 'Madrid · 1894', pop(t, k.madrid - .12), 300, GOLD, 56);
  }

  // 9: even the ministers, with grapes... and champagne!
  function ministros(c, t) {
    backdrop(c, '#6a1a2a', '#a8343a');
    rays(c, CX, 600, t, 'rgba(255,220,150,.1)');
    for (let i = 0; i < 4; i++) { box(c, 60 + i * 260, 520, 180, 600, [90, 90, 0, 0], 'rgba(255,220,160,.12)', 0); }
    c.fillStyle = '#5a2a20'; c.fillRect(0, 1220, W, H - 1220); line(c, [[0, 1220], [W, 1220]], 9);
    chandelier(c, CX, 500, .85, t);
    const toast = tween(t, k.champan - .2, k.champan + .2, ease.back);
    const eat = i => { const t0 = k.uvas2 - .1 + i * .15; return t < t0 ? 0 : Math.max(0, Math.sin(clamp((t - t0) / .6) * Math.PI)); };
    person(c, { x: 210, y: 1350, s: .68, t, kind: 'minister', eat: eat(0) * (1 - toast), toast, glass: t > k.champan - .2, grapeInHand: t < k.champan - .2, chew: eat(0) * .6, mood: toast > .5 ? 'laugh' : 'happy', look: .4 });
    person(c, { x: 540, y: 1360, s: .7, t, kind: 'minister2', eat: eat(1) * (1 - toast), toast, glass: t > k.champan - .2, grapeInHand: t < k.champan - .2, chew: eat(1) * .6, mood: toast > .5 ? 'laugh' : 'happy', phase: 1 });
    person(c, { x: 870, y: 1350, s: .68, t, kind: 'gent', flip: true, eat: eat(2) * (1 - toast), toast, glass: t > k.champan - .2, grapeInHand: t < k.champan - .2, chew: eat(2) * .6, mood: toast > .5 ? 'laugh' : 'happy', look: .4, phase: 2 });
    if (t > k.champan) { sparkles(c, CX, 920, 300, t, k.champan, 12); for (let i = 0; i < 10; i++) { const ph = ((t - k.champan) * .8 + hash(i)) % 1; oval(c, 300 + 480 * hash(i + 3), 940 - ph * 300, 8, 8, '#fff5c0', 4); } }
    tag(c, '¡los ministros!', pop(t, k.ministros - .12), 170, GOLD, 64);
    text(c, '1 de enero de 1896', CX, 280, 48, { fill: CREAM, lw: 10, s: pop(t, k.ministros + .1, .3) });
    big(c, '¡y champán!', CX, 720, 96, pop(t, k.champan - .1, .3), { fill: '#ffe27a', rot: -.05 });
  }

  // 10: and where did they say the custom came from? From France!
  function francia(c, t) {
    nightSky(c, t, { top: '#16244a', bottom: '#3a5a8a', moon: [180, 260] });
    mountains(c, 1040, '#4a5a9a');
    c.fillStyle = '#4a6a5a'; c.fillRect(0, 1040, W, H - 1040); line(c, [[0, 1040], [W, 1040]], 9);
    shape(c, [[460, 1040], [620, 1040], [900, H], [180, H]], '#c8b08a', 0);
    signpost(c, 540, 1330, .8, [['FRANCIA', 1, '#a8c8ff'], ['MADRID', -1, GOLD]], { k: tween(t, cut('francia') - .01, cut('francia') + .35) });
    // a bunch in a top hat hops from France (right) over the mountains towards Madrid (left)
    const u = tween(t, k.francia - .3, L.francia.end + .6, ease.io);
    if (t > k.francia - .3) { const x = lerp(1000, 300, u), y = 760 - 160 * Math.abs(Math.sin(u * Math.PI * 2)); bunch(c, x, y, .9, { t, rot: -.1 }); at(c, x - 10, y - 90, -.15, .9, .9, () => { box(c, -40, -90, 80, 90, 8, '#1e1c26', 7); oval(c, 0, 0, 66, 14, '#1e1c26', 7); box(c, -40, -26, 80, 14, 0, RED, 0); }); }
    tag(c, '¿de dónde?', pop(t, k.donde - .12), 170, CREAM, 60);
    big(c, '¡DE FRANCIA!', CX, 330, 110, pop(t, k.francia - .1, .3), { fill: GOLD, rot: -.04 });
    text(c, '(eso decía un periódico de 1894)', CX, 460, 42, { fill: CREAM, lw: 9, s: pop(t, k.francia + .2, .3) });
  }

  // 11: and the adverts already called them «lucky grapes»
  function suerte(c, t) {
    c.fillStyle = '#8a4a3a'; c.fillRect(0, 0, W, H);
    for (let r = 0; r < 30; r++) for (let i = 0; i < 9; i++) box(c, (i + (r % 2) * .5) * 130 - 60, r * 46, 124, 40, 4, r % 3 ? '#9a5a44' : '#a8644a', 0);
    c.fillStyle = 'rgba(16,14,50,.45)'; c.fillRect(0, 0, W, H);
    const g = c.createRadialGradient(CX, 760, 80, CX, 760, 640); g.addColorStop(0, 'rgba(255,220,150,.45)'); g.addColorStop(1, 'rgba(255,220,150,0)'); c.fillStyle = g; c.fillRect(0, 0, W, H);
    c.fillStyle = '#4a3a4a'; c.fillRect(0, 1260, W, H - 1260); line(c, [[0, 1260], [W, 1260]], 9);
    const u = tween(t, k.anuncios - .3, k.anuncios + .15, ease.back);
    if (u > 0) at(c, CX, 790, 0, 1, u, () => poster(c, 0, 0, .9, { t, rot: -.02 }));
    if (t > k.suerte) sparkles(c, CX, 760, 360, t, k.suerte, 12, GOLD);
    gasLamp(c, 980, 1300, .85, t);
    tag(c, 'en los anuncios', pop(t, k.anuncios - .12), 170, CREAM, 56);
  }

  // 12: first it was a thing for well-off people. Then for everyone
  const TOPS = 7;
  function gente(c, t) {
    nightSky(c, t, { moon: [900, 180] });
    skyline(c, t, 1180, { h0: 480, dark: .25, skip: [200, 880] });
    clockTower(c, CX, 1180, .7, t, { h: 11, m: 50 });
    text(c, 'reloj de 1866', 830, 720, 44, { fill: CREAM, lw: 9, rot: -.04 }); arrow(c, [760, 760], [640, 810], 1, CREAM, .2);
    street(c, 1180, '#5a4a6a');
    const reveal = i => i < TOPS ? cut('gente') + .1 + i * .08 : k.luego - .1 + (i - TOPS) * .05;
    crowd(c, t, { y: 1360, n: 24, rows: 3, x0: 50, x1: 980, s: .85, reveal, kindOf: i => i < TOPS ? 1 : [0, 2, 0, 1, 2, 3][i % 6] });
    tag(c, 'primero: gente bien', pop(t, k.primero - .12), 170, GOLD, 54);
    tag(c, 'luego: todo el mundo', pop(t, k.luego - .12), 300, CREAM, 54);
    text(c, 'hacia 1916, la plaza llena', CX, 420, 42, { fill: CREAM, lw: 9, s: pop(t, k.mundo, .3) });
  }

  // 13: then came the radio... and the TV
  function tele(c, t) {
    salon(c, 1200, '#3a5a6a', 'rgba(255,255,255,.06)', '#6a4a3a');
    const rk = pop(t, k.radio - .15, .3), vk = pop(t, k.tele - .15, .3);
    radio(c, 270, 1230, .85, t, t > k.radio - .1 ? 1 : 0); tag(c, '1933', rk, 700, GOLD, 62, 270);
    if (vk > 0) { tvSet(c, 780, 1240, .82 * vk, t, { h: 11, m: 59.5 }); tag(c, '1962', vk, 590, GOLD, 62, 780); }
    tag(c, 'las campanadas, en...', 1, 190, CREAM, 56);
    text(c, 'radio', 270, 1290, 48, { fill: CREAM, lw: 10 });
    text(c, 'tele', 780, 1290, 48, { fill: CREAM, lw: 10, s: vk });
  }

  // 14: neither a trick nor a proven mockery: a fashion of well-off people... that today we all eat
  const CH0 = () => k.moda - .05, DCH = .26, chimeT = i => CH0() + i * DCH; // twelve chimes, pure function of t
  function final(c, t) {
    nightSky(c, t, { top: '#101236', bottom: '#3a2a6a', moon: null });
    skyline(c, t, 1150, { h0: 480, dark: .3, skip: [170, 910] });
    const done = chimeT(11) + .3;
    const nCh = t < CH0() ? 0 : Math.min(12, Math.floor((t - CH0()) / DCH) + 1);
    const ring = t < CH0() ? -1 : nCh < 12 ? (t - CH0()) % DCH : t - chimeT(11);
    clockTower(c, CX, 1150, .8, t, { h: 11, m: t < CH0() ? lerp(59.2, 60, clamp((t - cut('final')) / (CH0() - cut('final')))) : 60, ball: tween(t, cut('final') + .3, CH0() - .1), ring });
    street(c, 1150, '#5a4a6a');
    crowd(c, t, { y: 1360, n: 24, rows: 3, x0: 50, x1: 980, s: .85, grapes: CH0() });
    confetti(c, t, done, { n: 90, ymax: 1290 });
    if (t > done) sparkles(c, CX, 500, 380, t, done, 14, GOLD);
    const off = clamp((t - k.moda + .2) / .2);
    stamp(c, '¿truco? NO', 300, 250, pop(t, k.truco - .12, .25) * (1 - off), -.1, 58);
    stamp(c, '¿burla? SIN PRUEBAS', 640, 400, pop(t, k.burla2 - .12, .25) * (1 - off), .06, 50, '#3a6ab8');
    tag(c, 'una moda de gente bien...', pop(t, k.moda - .12) * (1 - clamp((t - k.hoy + .1) / .2)), 200, GOLD, 54);
    tag(c, '...que hoy comemos todos', pop(t, k.hoy - .12), 200, CREAM, 54);
    grapeCounter(c, CX, 340, nCh, { k: pop(t, CH0() - .2, .3) * (1 - clamp((t - done - .3) / .3)), r: 24, gap: 66 });
    big(c, '¡Feliz Año!', CX, 360, 120, pop(t, done + .1, .35), { fill: GOLD, rot: -.05 });
  }

  const shots = [
    ['hook', 0, hook], ['antes', cut('antes'), antes], ['cosecha', cut('cosecha'), cosecha], ['popular', cut('popular'), popular],
    ['burla', cut('burla'), burla], ['pruebas', cut('pruebas'), pruebas], ['papel', cut('papel'), papel], ['prensa', cut('prensa'), prensa],
    ['ministros', cut('ministros'), ministros], ['francia', cut('francia'), francia], ['suerte', cut('suerte'), suerte], ['gente', cut('gente'), gente],
    ['tele', cut('tele'), tele], ['final', cut('final'), final],
  ];
  const cue = (t, sfx, gain = 1, o = {}) => ({ t: +Math.max(0, t).toFixed(3), sfx, gain, ...o });
  const burlaChimes = []; for (let i = 0; ; i++) { const tt = k.comieron - .1 + i * .9; if (tt > L.burla.end + .3) break; burlaChimes.push(cue(tt, 'clonk', .3, { pitch: .7 })); }
  const finalChimes = Array.from({ length: 12 }, (_, i) => cue(chimeT(i), 'clonk', .45, { pitch: .75 }));
  const cues = [
    cue(.1, 'slide_up', .3, { pitch: .8 }), cue(k.uvas0 - .12, 'pop', .45), cue(k.nochevieja0 - .1, 'shimmer', .35), cue(k.invento - .15, 'snap', .45), cue(k.agricultores - .1, 'pop', .4, { pitch: 1.2 }),
    cue(cut('antes') + .05, 'whoosh', .35), cue(k.periodicos0 - .25, 'whoosh', .45, { pitch: 1.2 }), cue(k.periodicos0 + .2, 'thud', .45), cue(k.quince - .1, 'slide_up', .4), cue(k.antes, 'snap', .5), cue(k.antes - .1, 'sting', .45),
    cue(cut('cosecha') + .05, 'whoosh', .4), cue(k.primera - .12, 'pop', .45), cue(k.alicante - .12, 'pop', .35, { pitch: 1.2 }), cue(k.sobraban + .1, 'boing', .4), cue(k.sobraban + .3, 'tap', .3), cue(k.sobraban + .5, 'tap', .3, { pitch: 1.2 }), cue(k.vendieron - .15, 'pop', .45), cue(k.nochevieja1 - .12, 'shimmer', .35),
    cue(cut('popular') + .05, 'whoosh', .35), cue(cut('popular') + .2, 'pop', .3), cue(cut('popular') + .55, 'pop', .3, { pitch: 1.15 }), cue(cut('popular') + .9, 'pop', .3, { pitch: 1.3 }), cue(k.populares - .15, 'shimmer', .4), cue(k.inventó - .1, 'thud', .55), cue(k.inventó - .05, 'snap', .4),
    cue(cut('burla') + .05, 'whoosh', .4), cue(k.segunda - .12, 'pop', .45), cue(k.cuenta - .1, 'snap', .4), ...burlaChimes, cue(k.burlarse, 'laugh_bubbles', .4), cue(k.ricos - .1, 'boing', .45, { pitch: .8 }),
    cue(cut('pruebas') + .05, 'slide_up', .3, { pitch: .7 }), cue(k.bonita - .12, 'pop', .4), cue(k.pruebas - .1, 'thud', .6), cue(k.pruebas - .05, 'sting', .4),
    cue(k.hay - .05, 'thud', .45), cue(k.son - .05, 'thud', .45, { pitch: 1.1 }), cue(k.periodicos1 - .05, 'thud', .5, { pitch: 1.2 }), cue(k.periodicos1 - .1, 'pop', .4),
    cue(cut('prensa') + .05, 'whoosh', .35), cue(k.segun - .12, 'pop', .35), cue(k.madrid - .12, 'pop', .35, { pitch: 1.2 }), cue(k.comian, 'bubble', .3), cue(k.comian + .25, 'bubble', .3, { pitch: 1.2 }), cue(k.comian + .5, 'bubble', .3, { pitch: 1.4 }), cue(k.campanadas0, 'clonk', .45, { pitch: .8 }),
    cue(cut('ministros') + .05, 'whoosh', .35), cue(k.ministros - .12, 'pop', .4), cue(k.uvas2 - .1, 'bubble', .3), cue(k.champan - .15, 'pop', .6, { pitch: .9 }), cue(k.champan, 'bubbles', .45), cue(k.champan + .1, 'tap', .35, { pitch: 1.6 }),
    cue(cut('francia') + .05, 'slide_up', .35), cue(k.donde - .12, 'pop', .35), cue(k.francia - .1, 'sting', .5), cue(k.francia + .1, 'boing', .35, { pitch: 1.2 }),
    cue(k.anuncios - .3, 'slide_up', .45), cue(k.anuncios - .12, 'pop', .35), cue(k.suerte, 'shimmer', .5),
    cue(cut('gente') + .1, 'pop', .3), cue(k.primero - .12, 'pop', .35), cue(k.luego - .1, 'whoosh', .4), cue(k.luego + .2, 'laugh_bubbles', .3), cue(k.mundo, 'shimmer', .3),
    cue(k.radio - .15, 'pop', .45), cue(k.tele - .15, 'pop', .45, { pitch: 1.2 }), cue(k.tele, 'shimmer', .35),
    cue(cut('final') + .05, 'whoosh', .4), cue(k.truco - .12, 'snap', .45), cue(k.burla2 - .12, 'snap', .45, { pitch: 1.2 }), cue(k.moda - .12, 'pop', .35), ...finalChimes, cue(chimeT(11) + .3, 'sting', .5), cue(chimeT(11) + .35, 'pop', .55), cue(chimeT(11) + .5, 'laugh_bubbles', .4),
  ].sort((a, b) => a.t - b.t);
  const music = { bpm: 112, sections: [{ t: 0, mood: 'walk' }, { t: cut('cosecha'), mood: 'sneaky' }, { t: cut('papel'), mood: 'walk' }, { t: cut('ministros'), mood: 'warm' },
    { t: cut('francia'), mood: 'sneaky' }, { t: cut('suerte'), mood: 'walk' }, { t: cut('final'), mood: 'warm' }] };
  return { duration, shots, cues, music };
}
