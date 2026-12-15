// "La lotería nació en Cádiz": choreography. Every action is keyed to a spoken word from timing.json.
// Facts on screen follow sources.json: born in wartime Cádiz (first draw March 1812, city besieged); siege lifted Aug 1812;
// first Christmas draw 18 Dec 1812 in Cádiz (no siege then), number 03604, 40 reales -> 8.000 pesos; the name came in 1892.
import * as E from '/src/stage/engine.js';
import { CREAM, GOLD, RED, GREEN, BLUE, CADIZ, TOWNS, backdrop, ball, bicorne, bombo, box, calendar, cannon, chest, city, coin, curve, decimo, farShore, garland, heap, lathe, line, mapPoint, moth, oval, person, rays, salvo, sea, sparkle, spainMap, stars } from '/videos/loteria-cadiz/cast.js';
const { clamp, lerp, inv, ease, tween, hash, at, ell, ink, text, INK, W, H, CX, TAU } = E;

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
function thought(c, x, y, k, s, tx, ty, col = '#fffaf0') {
  if (k <= 0) return;
  for (let i = 0; i < 3; i++) { const u = .25 + i * .22; ell(c, lerp(tx, x, u), lerp(ty, y, u), (8 + i * 6) * k); ink(c, col, 5); }
  at(c, x, y, 0, k, k, () => {
    c.beginPath(); E.blob(c, Array.from({ length: 10 }, (_, i) => { const a = i / 10 * TAU; return [Math.cos(a) * (95 + 10 * (i % 2)), Math.sin(a) * (72 + 8 * (i % 2))]; })); ink(c, col, 8);
    text(c, s, 0, 4, 90, { fill: INK, lw: 0 });
  });
}
const bez = (p0, p1, p2, u) => [lerp(lerp(p0[0], p1[0], u), lerp(p1[0], p2[0], u), u), lerp(lerp(p0[1], p1[1], u), lerp(p1[1], p2[1], u), u)];
// a rooftop terrace in Cádiz looking across the bay; dusk 0..1
function terrace(c, t, o = {}) {
  const { shoreY = 800, guns = [760, 900], shots = [], dusk = 0 } = o;
  backdrop(c, dusk ? '#1f2550' : '#3a3f7a', dusk ? '#7a4a70' : '#f0a070');
  if (dusk) stars(c, t, 30, shoreY - 200);
  sea(c, t, shoreY + 20, '#3a6f9a', '#2c5a82');
  farShore(c, shoreY, { guns });
  salvo(c, t, shots, 56);
  // white houses framing both sides
  box(c, -20, 560, 200, 700, 0, '#fff4e2', 8); box(c, 20, 470, 110, 100, 0, '#fff4e2', 8); box(c, 4, 448, 142, 28, 4, '#e9b866', 6); box(c, 60, 500, 30, 50, 8, dusk ? '#ffd36a' : '#3f8a5f', 5);
  box(c, 960, 640, 140, 640, 0, '#f4dfbd', 8); for (let i = 0; i < 3; i++) box(c, 1000, 700 + i * 150, 34, 60, 8, dusk ? '#ffd36a' : '#3f8a5f', 5);
  // parapet and tiled floor
  c.fillStyle = '#e2b98c'; c.fillRect(0, 1180, W, H - 1180);
  for (let r = 0; r < 8; r++) { const y = 1210 + r * r * 10 + r * 40; line(c, [[0, y], [W, y]], 4, 'rgba(52,18,47,.25)'); }
  box(c, -20, 1100, W + 40, 90, 0, '#fff4e2', 9); line(c, [[-20, 1110], [W + 20, 1110]], 9, '#e9b866');
}

export function create(T) {
  const n = s => s.toLowerCase().replace(/[^a-záéíóúñü0-9]/g, '');
  const when = (line, word, edge = 'start', nth = 0) => {
    const w = T.words.filter(x => x.line === line && n(x.w) === word)[nth];
    if (!w) throw new Error(`cue not found: ${line}/${word}`);
    return w[edge];
  };
  const L = Object.fromEntries(T.lines.map(l => [l.id, l])), cut = id => L[id].start - .14;
  const duration = Math.round((L.final.end + 1.4) * 30) / 30;
  const k = {
    loteria0: when('hook', 'lotería'), navidad0: when('hook', 'navidad'), guerra0: when('hook', 'guerra'), napoleon: when('hook', 'napoleón'), cadiz0: when('hook', 'cádiz'),
    ocupada: when('ocupada', 'ocupada'), franceses0: when('ocupada', 'franceses'), gobierno: when('ocupada', 'gobierno'), cadiz1: when('ocupada', 'cádiz'),
    necesitaba: when('dinero', 'necesitaba'), dinero: when('dinero', 'dinero'), urgente: when('dinero', 'urgente'),
    como: when('idea', 'cómo'), apretar: when('idea', 'apretar'), gente: when('idea', 'gente'), loteria1: when('idea', 'lotería'),
    primer0: when('marzo', 'primer'), marzo: when('marzo', 'marzo'), ciudad: when('marzo', 'ciudad'), sitiada: when('marzo', 'sitiada'),
    agosto: when('agosto', 'agosto'), levantaron: when('agosto', 'levantaron'), sitio: when('agosto', 'sitio'), venderse: when('agosto', 'venderse'), ciudades: when('agosto', 'ciudades'),
    artesano: when('bolas', 'artesano'), fabricaba: when('bolas', 'fabricaba'), miles: when('bolas', 'miles'), bolas: when('bolas', 'bolas'), madera: when('bolas', 'madera'),
    diciembre0: when('diciembre', 'diciembre'), cadiz2: when('diciembre', 'cádiz'), sorteo1: when('diciembre', 'sorteo'), navidad1: when('diciembre', 'navidad'),
    numero: when('numero', 'número'), ganador: when('numero', 'ganador'), este: when('numero', 'este'),
    compro: when('premio', 'compró'), monedas: when('premio', 'monedas'), llevo: when('premio', 'llevó'), fortuna: when('premio', 'fortuna'),
    nombre: when('nombre', 'nombre'), sorteo2: when('nombre', 'sorteo'), llego: when('nombre', 'llegó'), despues: when('nombre', 'después'),
    invento: when('invento', 'invento'), sacar: when('invento', 'sacar'), dinero2: when('invento', 'dinero'), guerra2: when('invento', 'guerra'),
    hoy: when('final', 'hoy'), diciembre2: when('final', 'diciembre'), pais: when('final', 'país'), entero: when('final', 'entero'),
  };

  // cannon shots across the bay (fixed times) for the siege scenes
  const SH1 = [[.4, 760, 700], [1.5, 900, 690], [k.guerra0 - .05, 760, 700], [k.guerra0 + .35, 900, 690], [k.napoleon + .6, 760, 700]];
  // 1: the Christmas lottery was born in a war... with Napoleon at the gates of Cádiz
  function hook(c, t) {
    terrace(c, t, { shots: SH1 });
    const nk = pop(t, k.napoleon - .1, .35);
    if (nk > 0) { bicorne(c, 640, 790, .55 * nk); text(c, 'Napoleón', 610, 640, 46, { fill: CREAM, lw: 9, s: nk }); }
    bombo(c, 360, 960, .82, t * 2.2, { glow: t > k.navidad0 ? .6 : 0 });
    big(c, 'LOTERÍA DE NAVIDAD', CX, 230, 92, pop(t, k.loteria0 - .1, .3), { fill: GOLD, rot: -.04 });
    big(c, 'nació en plena guerra', CX, 350, 70, pop(t, k.guerra0 - .1, .3), { fill: CREAM, rot: -.04 });
    tag(c, 'Cádiz, 1812', pop(t, k.cadiz0 - .1), 480, CREAM, 56, 760);
  }

  // 2: half of Spain occupied by the French; the government held out in Cádiz...
  const MX = CX, MY = 780, MS = .95, CZ = mapPoint(MX, MY, MS, CADIZ);
  function ocupada(c, t) {
    backdrop(c, '#3c7fae', '#2f6a96');
    spainMap(c, MX, MY, MS, t, { sea: false, occ: tween(t, k.ocupada - .3, k.franceses0 + .4), glow: t > k.cadiz1 - .1 ? 1 : 0 });
    tag(c, '1812', pop(t, cut('ocupada') + .05), 150, CREAM, 64);
    tag(c, 'Ocupada por Napoleón', pop(t, k.ocupada - .1), 290, '#a8c0f0', 52);
    const ck = pop(t, k.cadiz1 - .15, .3);
    if (ck > 0) { arrow(c, [640, 1230], [CZ[0] + 40, CZ[1] + 30], ck, GOLD); text(c, '¡Cádiz resiste!', 760, 1240, 56, { fill: GOLD, lw: 11, s: ck, rot: -.04 }); }
  }

  // 3: ...and it urgently needed money
  function dinero(c, t) {
    backdrop(c, '#f7d9a8', '#eeb98a'); rays(c, 420, 900, t, 'rgba(255,255,255,.18)');
    c.fillStyle = '#b48a62'; c.fillRect(0, 1180, W, H - 1180); line(c, [[0, 1180], [W, 1180]], 9);
    const lid = tween(t, k.necesitaba - .1, k.necesitaba + .25, ease.back);
    chest(c, 400, 1200, 1.25, lid, { coins: 2 });
    if (t > k.dinero - .1) { const u = clamp((t - k.dinero + .1) / 1.6); moth(c, 400 + 260 * u + 30 * Math.sin(t * 6), 980 - 420 * u, 1.1, t); }
    person(c, { x: 880, y: 1240, s: .85, t, kind: 'minister', flip: true, mood: t > k.necesitaba ? 'sad' : 'neutral', look: .5, think: t > k.dinero ? 1 : 0 });
    tag(c, 'El Tesoro, en guerra', pop(t, cut('dinero') + .05), 150, CREAM, 56);
    stamp(c, '¡DINERO URGENTE!', CX, 380, pop(t, k.urgente - .1, .25), -.08, 76);
  }

  // 4: how to get it without squeezing people more? With a lottery!
  function idea(c, t) {
    backdrop(c, '#f7d9a8', '#eeb98a'); rays(c, 780, 820, t, 'rgba(255,255,255,.2)');
    c.fillStyle = '#b48a62'; c.fillRect(0, 1180, W, H - 1180); line(c, [[0, 1180], [W, 1180]], 9);
    const lot = t > k.loteria1 - .1;
    person(c, { x: 300, y: 1250, s: 1, t, kind: 'minister', mood: lot ? 'happy' : 'puzzled', look: .5, quill: lot ? 0 : 1, point: lot ? 1 : 0 });
    thought(c, 330, 470, pop(t, k.como - .1, .3) * (lot ? 0 : 1), '?', 330, 640);
    const ik = pop(t, k.apretar - .1, .3) * (1 - inv(k.loteria1 - .25, k.loteria1 - .05, t));
    if (ik > 0) at(c, 770, 640, .04, ik, ik, () => {
      box(c, -200, -90, 400, 180, 20, '#fffaf0', 9); text(c, '¿Más', 0, -36, 60, { fill: INK, lw: 0 }); text(c, 'impuestos?', 0, 34, 60, { fill: INK, lw: 0 });
      const xk = tween(t, k.gente - .2, k.gente + .1); if (xk > 0) { line(c, [[-170, -80], [lerp(-170, 170, xk), lerp(-80, 80, xk)]], 18, RED); if (xk > .5) line(c, [[170, -80], [lerp(170, -170, (xk - .5) * 2), lerp(-80, 80, (xk - .5) * 2)]], 18, RED); }
    });
    const bk = pop(t, k.loteria1 - .15, .35);
    if (bk > 0) { bombo(c, 770, 760, .7 * bk, t * 2.6, { glow: 1 }); sparkles(c, 770, 760, 260, t, k.loteria1, 10); }
    big(c, '¡UNA LOTERÍA!', CX, 260, 104, pop(t, k.loteria1 - .1, .3), { fill: GOLD, rot: -.05 });
  }

  // 5: the first draw was held in March, with the city besieged
  const SH5 = [[cut('marzo') + .2, 820, 560], [k.marzo - .2, 960, 550], [k.sitiada - .2, 700, 565], [k.sitiada + .1, 880, 555], [k.sitiada + .5, 980, 560]];
  function marzo(c, t) {
    backdrop(c, '#7a9ad0', '#f0c8a0');
    sea(c, t, 640, '#3a6f9a', '#2c5a82');
    farShore(c, 620, { x0: 560, x1: W, guns: [720, 860, 980] });
    salvo(c, t, SH5, 58);
    city(c, t, { x0: -20, x1: 760, base: 1080, s: 1 });
    c.fillStyle = '#3a6f9a'; c.fillRect(0, 1150, W, H - 1150);
    const mk = pop(t, k.primer0 - .15, .35);
    if (mk > 0) at(c, 250, 470, 0, mk, mk, () => { ell(c, 0, 0, 170); ink(c, '#fff1cf', 12); bombo(c, 0, -50, .42, t * 2.4); text(c, '1.er sorteo', 0, 210, 46, { fill: INK, lw: 0 }); });
    tag(c, '4 de marzo de 1812', pop(t, k.marzo - .15), 150, CREAM, 60);
    stamp(c, 'CÁDIZ, SITIADA', 600, 900, pop(t, k.sitiada - .1, .25), -.08, 76);
    text(c, 'franceses', 860, 380, 48, { fill: CREAM, lw: 9, s: pop(t, k.ciudad - .2, .3) });
  }

  // 6: in August the French lifted the siege, and the lottery began to be sold in more cities
  function agosto(c, t) {
    backdrop(c, '#3c7fae', '#2f6a96');
    const free = tween(t, k.levantaron - .1, k.sitio + .5) * 330;
    spainMap(c, MX, MY, MS, t, { sea: false, occ: 1, free, glow: 1 });
    tag(c, 'Agosto de 1812: fin del sitio', pop(t, k.agosto - .1), 150, CREAM, 52);
    TOWNS.forEach((p, i) => {
      const t0 = k.venderse - .2 + i * .14, u = tween(t, t0, t0 + .45), q = mapPoint(MX, MY, MS, p);
      if (u <= 0) return;
      const pos = bez(CZ, [lerp(CZ[0], q[0], .5), Math.min(CZ[1], q[1]) - 120], q, u);
      if (u < 1) at(c, pos[0], pos[1], -.2 + .4 * u, 1, 1, () => { box(c, -30, -18, 60, 36, 6, '#fff4dc', 5); line(c, [[-18, 0], [18, 0]], 4, RED); });
      else { oval(c, q[0], q[1], 16, 16, GOLD, 5); sparkle(c, q[0], q[1] - 30, 14 * Math.max(0, 1 - (t - t0 - .45) * 2)); }
    });
    tag(c, 'La lotería llega a más ciudades', pop(t, k.venderse - .15), 290, GOLD, 46);
  }

  // 7: meanwhile a Cádiz craftsman was making thousands of wooden balls...
  function bolas(c, t) {
    backdrop(c, '#e8c49a', '#c89a6a');
    c.fillStyle = 'rgba(255,255,255,.12)'; for (let x = 0; x < W; x += 140) c.fillRect(x, 0, 60, 1180);
    c.fillStyle = '#8a6444'; c.fillRect(0, 1180, W, H - 1180); line(c, [[0, 1180], [W, 1180]], 9);
    person(c, { x: 230, y: 1250, s: .95, t, kind: 'artisan', mood: 'happy', look: .6, hold: 1 });
    lathe(c, 560, 1000, 1, t);
    heap(c, 850, 1240, tween(t, k.fabricaba - .2, L.bolas.end + .3), 32);
    const cnt = Math.floor(lerp(0, 25000, ease.out(inv(k.miles - .3, L.bolas.end, t))));
    if (t > k.miles - .3) big(c, `${cnt.toLocaleString('es-ES').replace(/ /g, '.').replace(/,/g, '.')} bolas`, CX, 300, 100, pop(t, k.miles - .3, .3), { fill: GOLD, rot: -.04 });
    tag(c, 'Un artesano de Cádiz', pop(t, k.artesano - .15), 150, CREAM, 56);
    text(c, 'de madera de boj · entrega: 15–20 dic.', CX, 420, 40, { fill: CREAM, lw: 9, s: pop(t, k.madera - .1, .3) });
  }

  // 8: and in December, in Cádiz, the first Christmas draw was held
  function diciembre(c, t) {
    backdrop(c, '#1f2550', '#6a3a6a'); stars(c, t, 36, 560);
    city(c, t, { x0: -20, x1: W + 20, base: 1060, s: .9, dusk: 1 });
    c.fillStyle = '#c89a6a'; c.fillRect(0, 1120, W, H - 1120); line(c, [[0, 1120], [W, 1120]], 8);
    garland(c, t, -20, W + 20, 250, 80, 14);
    const sp = t * (t > k.sorteo1 ? 4 : 2.2);
    bombo(c, CX, 790, .95, sp, { glow: t > k.navidad1 - .1 ? 1 : .3 });
    const ch = t > k.navidad1 ? 1 : 0;
    [[90, 'lady'], [220, 'gent'], [860, 'boy'], [990, 'sailor']].forEach(([x, kind], i) => person(c, { x, y: 1290, s: .5, t: t + i, kind, cheer: ch, mood: ch ? 'wow' : 'happy', look: x < CX ? .6 : -.6, flip: x > CX, bob: ch }));
    tag(c, '18 de diciembre de 1812', pop(t, k.diciembre0 - .1), 150, CREAM, 56);
    if (ch) sparkles(c, CX, 760, 300, t, k.navidad1, 12);
  }

  // 9: the winning number? This one!
  function numero(c, t) {
    backdrop(c, '#2a2a5e', '#6a3a6a'); rays(c, CX, 700, t, 'rgba(255,220,120,.1)');
    garland(c, t, -20, W + 20, 120, 70, 14);
    const u = tween(t, k.ganador - .1, k.este + .05, ease.io);
    bombo(c, CX, 820, .8, t * 3, { glow: .4 });
    const p = bez([CX, 1000], [980, 1150], [CX, 700], u), r = lerp(34, 210, ease.out(inv(k.este - .3, k.este + .1, t)));
    if (t > k.ganador - .1) { if (t > k.este) { c.save(); c.globalAlpha = .55; oval(c, p[0], p[1], r + 60, r + 60, '#ffd84a'); c.restore(); } ball(c, p[0], p[1], r, '03604', { rot: t > k.este ? 0 : (1 - u) * 3 }); }
    tag(c, 'Número ganador', pop(t, k.numero - .15), 280, GOLD, 60);
    if (t > k.este) sparkles(c, CX, 700, 300, t, k.este, 12);
  }

  // 10: whoever bought it paid a few coins... and took home a fortune
  function premio(c, t) {
    backdrop(c, '#ffd28a', '#f19a6a'); rays(c, CX, 800, t);
    decimo(c, CX, 470, 1.5, { rot: -.04, price: '40 reales' });
    const ck = pop(t, k.monedas - .15, .3);
    if (ck > 0) at(c, 270, 1000, 0, ck, ck, () => { for (let i = 0; i < 5; i++) coin(c, -70 + i * 35, 40 - i * 4 - (i % 2) * 14, 40, i * .3); text(c, '40 reales', 0, 140, 56, { fill: CREAM, lw: 11 }); });
    arrow(c, [400, 1000], [600, 1000], tween(t, k.llevo - .2, k.llevo + .2), CREAM);
    const fk = pop(t, k.fortuna - .25, .35);
    if (fk > 0) at(c, 800, 1060, 0, fk, fk, () => {
      for (let i = 0; i < 18; i++) { const row = Math.floor(Math.sqrt(i * 2)), j = i - row * (row + 1) / 2; coin(c, (j - row / 2) * 60 + 30 * hash(i), -i * 8 - row * 6 - 20, 42, hash(i) * 3); }
      text(c, '8.000 pesos', 0, 90, 72, { fill: GOLD, lw: 13 });
    });
    if (t > k.fortuna) sparkles(c, 800, 960, 200, t, k.fortuna, 10);
    tag(c, 'El primer premio', pop(t, cut('premio') + .05), 150, CREAM, 56);
  }

  // 11: but the name "Sorteo de Navidad" only came many years later
  function nombre(c, t) {
    backdrop(c, '#f5e6c4', '#e8cf9a');
    const X = 230, stops = [[440, '1812', 'Cádiz', cut('nombre') - .3], [720, '1814', 'Madrid', k.nombre + .2], [1020, '1892', '«Sorteo de Navidad»', k.sorteo2 - .1]];
    line(c, [[X, 380], [X, lerp(560, 1080, tween(t, cut('nombre'), k.sorteo2))]], 16, '#8a5a3a');
    stops.forEach(([y, yr, lab, t0], i) => {
      const sk = pop(t, t0, .3); if (sk <= 0) return;
      at(c, X, y, 0, sk, sk, () => { ell(c, 0, 0, 82); ink(c, i === 2 ? RED : '#fff4dc', 10); text(c, yr, 0, 4, 58, { fill: i === 2 ? CREAM : INK, lw: 0 }); });
      text(c, lab, i === 2 ? 640 : 520, y, i === 2 ? 62 : 70, { fill: i === 2 ? RED : INK, lw: 0, s: sk });
    });
    tag(c, '¿Y el nombre?', pop(t, k.nombre - .15), 170, GOLD, 64);
    if (t > k.despues - .1) text(c, '80 años después', 640, 1130, 50, { fill: INK, lw: 0, s: pop(t, k.despues - .1, .3), rot: -.04 });
  }

  // 12: an invention to raise money in the middle of a war...
  const SH12 = [[cut('invento') + .3, 820, 600], [k.guerra2 - .1, 960, 590], [k.guerra2 + .3, 700, 605]];
  function invento(c, t) {
    backdrop(c, '#5a5a8a', '#f0a070');
    sea(c, t, 680, '#3a6f9a', '#2c5a82');
    farShore(c, 660, { x0: 560, x1: W, guns: [720, 860, 980] });
    salvo(c, t, SH12, 58);
    c.fillStyle = '#e2b98c'; c.fillRect(0, 1180, W, H - 1180); line(c, [[0, 1180], [W, 1180]], 9);
    bombo(c, 330, 920, .72, t * 2.5);
    chest(c, 820, 1210, .85, 1, { coins: 4 });
    for (let i = 0; i < 6; i++) { const u = ((t - cut('invento')) * .9 + i / 6) % 1; if (t < k.sacar - .2) break; const p = bez([400, 760], [620, 420], [820, 1050], u); coin(c, p[0], p[1], 26, u * 6); }
    big(c, 'Para sacar dinero', CX, 220, 84, pop(t, k.sacar - .15, .3), { fill: CREAM, rot: -.04 });
    big(c, 'en plena guerra', CX, 330, 84, pop(t, k.guerra2 - .1, .3), { fill: GOLD, rot: -.04 });
  }

  // 13: ...that today, every December, thrills the whole country
  function final(c, t) {
    backdrop(c, '#1f2550', '#3c3a7a'); stars(c, t, 40, 1200);
    garland(c, t, -20, W + 20, 120, 70, 14);
    spainMap(c, MX, 820, .9, t, { sea: false, lights: tween(t, k.hoy - .1, k.entero + .2), glow: 1 });
    const ck = pop(t, k.diciembre2 - .15, .35);
    if (ck > 0) calendar(c, 860, 400, .75 * ck, '22', 'DICIEMBRE', { rot: .06 });
    tag(c, 'Hoy', pop(t, k.hoy - .15), 330, GOLD, 64, 300);
    big(c, '¡Suerte!', CX, 1230, 110, pop(t, L.final.end + .1, .3), { fill: GOLD, rot: -.05 });
    if (t > k.pais) sparkles(c, CX, 820, 380, t, k.pais, 14);
  }

  const shots = [
    ['hook', 0, hook],
    ['ocupada', cut('ocupada'), ocupada],
    ['dinero', cut('dinero'), dinero],
    ['idea', cut('idea'), idea],
    ['marzo', cut('marzo'), marzo],
    ['agosto', cut('agosto'), agosto],
    ['bolas', cut('bolas'), bolas],
    ['diciembre', cut('diciembre'), diciembre],
    ['numero', cut('numero'), numero],
    ['premio', cut('premio'), premio],
    ['nombre', cut('nombre'), nombre],
    ['invento', cut('invento'), invento],
    ['final', cut('final'), final],
  ];
  const cue = (t, sfx, gain = 1, o = {}) => ({ t: +Math.max(0, t).toFixed(3), sfx, gain, ...o });
  const boom = (list, g = .45) => list.map(([t0]) => cue(t0, 'thud', g, { pitch: .6 }));
  const cues = [
    ...boom(SH1), cue(k.loteria0 - .1, 'pop', .5), cue(k.navidad0, 'shimmer', .4), cue(k.guerra0 - .1, 'sting', .4), cue(k.napoleon - .1, 'slide_up', .4), cue(k.cadiz0 - .1, 'pop', .4),
    cue(cut('ocupada') + .05, 'whoosh', .5), cue(k.ocupada - .3, 'slide_up', .5, { pitch: .7 }), cue(k.cadiz1 - .15, 'pop', .5),
    cue(k.necesitaba - .1, 'clonk', .6), cue(k.dinero - .1, 'boing', .4, { pitch: 1.3 }), cue(k.urgente - .1, 'thud', .7),
    cue(k.como - .1, 'bubble', .5), cue(k.apretar - .1, 'pop', .4), cue(k.gente - .2, 'snap', .5), cue(k.loteria1 - .15, 'sting', .6), cue(k.loteria1, 'shimmer', .5),
    ...boom(SH5), cue(k.primer0 - .15, 'pop', .5), cue(k.marzo - .15, 'pop', .4), cue(k.sitiada - .1, 'thud', .7),
    cue(cut('agosto') + .05, 'whoosh', .5), cue(k.levantaron - .1, 'slide_up', .5), ...TOWNS.map((_, i) => cue(k.venderse - .2 + i * .14 + .45, 'pop', .3, { pitch: 1 + i * .06 })),
    cue(k.artesano - .15, 'pop', .4), ...Array.from({ length: 8 }, (_, i) => cue(k.fabricaba + i * .45, 'tap', .35, { pitch: 1 + (i % 3) * .1 })), cue(k.miles - .3, 'slide_up', .5),
    cue(cut('diciembre') + .05, 'whoosh', .5), cue(k.diciembre0 - .1, 'pop', .4), cue(k.sorteo1, 'bubbles', .4), cue(k.navidad1 - .1, 'shimmer', .6), cue(k.navidad1, 'laugh_bubbles', .3),
    cue(k.numero - .15, 'pop', .4), cue(k.ganador - .1, 'slide_up', .5), cue(k.este - .05, 'sting', .7), cue(k.este, 'shimmer', .5),
    cue(k.monedas - .15, 'clonk', .5, { pitch: 1.4 }), cue(k.llevo - .2, 'whoosh', .4), cue(k.fortuna - .25, 'pop', .6), cue(k.fortuna, 'shimmer', .7),
    cue(k.nombre - .15, 'pop', .5), cue(k.nombre + .2, 'pop', .4), cue(k.sorteo2 - .1, 'snap', .6),
    ...boom(SH12, .4), cue(k.sacar - .15, 'pop', .5), cue(k.guerra2 - .1, 'thud', .6),
    cue(k.hoy - .15, 'pop', .5), cue(k.diciembre2 - .15, 'slide_up', .5), cue(k.pais, 'shimmer', .7), cue(L.final.end + .1, 'pop', .6),
  ].sort((a, b) => a.t - b.t);
  const music = { bpm: 100, sections: [{ t: 0, mood: 'danger' }, { t: cut('dinero'), mood: 'sneaky' }, { t: cut('idea'), mood: 'walk' }, { t: cut('marzo'), mood: 'danger' },
    { t: cut('agosto'), mood: 'walk' }, { t: cut('diciembre'), mood: 'warm' }, { t: cut('nombre'), mood: 'walk' }, { t: cut('invento'), mood: 'warm' }] };
  return { duration, shots, cues, music };
}
