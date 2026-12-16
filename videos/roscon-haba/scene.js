// "El haba del roscón": choreography. Every action is keyed to a spoken word from timing.json.
// Facts on screen follow sources.json: «en muchas casas» the bean pays (a family custom, not a rule); in Flanders and France a
// bean hidden in an Epiphany cake made the finder king of the feast (our own feast, not Jordaens's painting); in Navarre the
// court fed poor children on Epiphany and, the city says, a bean in a rosco crowned a «Rey de la Faba» (1381–1439; Olite,
// Estella, Tudela...); revived and still held each year; French fèves became porcelain about 1875 and kept the name; later the
// crown went to the figurine. Years appear on screen only. The castle, map, children and bakery are generic.
// Everything is a pure function of t: no Math.random, no state between frames.
import * as E from '/src/stage/engine.js';
import {
  CREAM, GOLD, RED, TOWNS, backdrop, bakery, bean, box, bunting, candle, castle, coin, confetti, countryside, crossSection, curve, figurine, flatCake,
  goblet, goldCrown, hall, kitchen, line, longTable, navarraMap, oval, paperCrown, person, plate, receipt, roscon, shape, shield, slice, sparkles, townSquare,
} from '/videos/roscon-haba/cast.js';
const { clamp, lerp, inv, ease, tween, hash, at, ink, text, INK, W, H, CX } = E;

// ---------- helpers (same vocabulary as the other videos) ----------
const pop = (t, a, d = .3) => ease.back(inv(a, a + d, t));
function tag(c, s, k, y = 150, fill = GOLD, size = 62, x = CX) {
  if (k <= 0) return;
  c.font = `${size}px Lilita`; const w = c.measureText(s).width + 90;
  at(c, x, y, -.03, k * .9, k * .9, () => { c.beginPath(); c.roundRect(-w / 2, -size * .9, w, size * 1.8, size * .9); ink(c, fill, 10); text(c, s, 0, 2, size, { lw: 0, fill: INK }); });
}
function stamp(c, s, x, y, k, rot = -.08, size = 84, col = RED) {
  if (k <= 0) return;
  c.font = `${size}px Lilita`; const w = c.measureText(s).width + 80;
  at(c, x, y, rot, k * 1.08, k * 1.08, () => { c.beginPath(); c.roundRect(-w / 2, -size * .85, w, size * 1.7, 18); c.fillStyle = 'rgba(255,248,240,.95)'; c.fill(); c.lineWidth = 26; c.strokeStyle = INK; c.stroke(); c.lineWidth = 14; c.strokeStyle = col; c.stroke(); text(c, s, 0, 4, size, { fill: col, lw: 12 }); });
}
function chip(c, s, x, y, k, size = 44, fill = 'rgba(52,18,47,.88)', col = CREAM) {
  if (k <= 0) return;
  c.font = `${size}px Lilita`; const w = c.measureText(s).width + 50;
  at(c, x, y, 0, k, k, () => { c.beginPath(); c.roundRect(-w / 2, -size * .8, w, size * 1.6, size * .8); ink(c, fill, 7); text(c, s, 0, 2, size, { lw: 0, fill: col }); });
}
const fade = (t, a, b) => 1 - inv(a, b, t);
const flash = (c, t, t0, d = .18) => { const k = 1 - inv(t0, t0 + d, t); if (t >= t0 && k > 0) { c.fillStyle = `rgba(255,250,230,${(.85 * k).toFixed(3)})`; c.fillRect(0, 0, W, H); } };
const arc = (a, b, h, u) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u) - h * Math.sin(u * Math.PI)];
// clothes for the medieval children (plain, patched) and the feast guests
const KIDS = [
  { top: '#9a7a5a', top2: '#6e5440', hair: '#4a2a1a', skin: '#f1c09a' },
  { top: '#7a8a6a', top2: '#56664a', hair: '#c8843a', skin: '#e8b48a', hairStyle: 'long' },
  { top: '#8a6a7a', top2: '#644a58', hair: '#2a1a14', skin: '#c88a5a' },
  { top: '#a08a6a', top2: '#78664a', hair: '#7a3e22', skin: '#f4caa4', hairStyle: 'long' },
];
const GUESTS = [
  { top: '#3a6ec8', top2: '#2a52a0', hair: '#7a3e22', skin: '#f1c09a', beard: true },
  { top: '#c8434c', top2: '#9a2e3a', hair: '#e8c070', skin: '#f4caa4', hairStyle: 'long' },
  { top: '#3fa86a', top2: '#2a7a4a', hair: '#3a2418', skin: '#d8a078' },
];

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
    casas: when('hook', 'casas'), toca0: when('hook', 'toca'), haba0: when('hook', 'haba'), roscon0: when('hook', 'roscón'), pagas: when('hook', 'pagas'),
    siglos: when('rey', 'siglos'), esa: when('rey', 'esa'), hacia: when('rey', 'hacía'), rey1: when('rey', 'rey'),
    francia2: when('pastel', 'francia'), flandes: when('pastel', 'flandes'), escondian: when('pastel', 'escondían'), haba2: when('pastel', 'haba'), pastel: when('pastel', 'pastel'),
    encontraba3: when('fiesta', 'encontraba'), rey3: when('fiesta', 'rey'), fiesta: when('fiesta', 'fiesta'),
    navarra4: when('navarra', 'navarra'), serio: when('navarra', 'serio'),
    dia: when('comida', 'día'), reyes5: when('comida', 'reyes'), reyes5b: when('comida', 'reyes', 'start', 1), navarra5: when('comida', 'navarra'), comer: when('comida', 'comer'), ninos: when('comida', 'niños'),
    dicen: when('rosco', 'dicen'), repartian: when('rosco', 'repartían'), rosco: when('rosco', 'rosco'), con6: when('rosco', 'con'), haba6: when('rosco', 'haba'), dentro: when('rosco', 'dentro'),
    nino7: when('faba', 'niño'), encontraba7: when('faba', 'encontraba'), coronado: when('faba', 'coronado'), rey7: when('faba', 'rey'), faba: when('faba', 'faba'),
    olite: when('olite', 'olite'), estella: when('olite', 'estella'), tudela: when('olite', 'tudela'), hace8: when('olite', 'hace'), seiscientos: when('olite', 'seiscientos'),
    navarra9: when('hoy', 'navarra'), celebra: when('hoy', 'celebra'), cada9: when('hoy', 'cada'), pueblo: when('hoy', 'pueblo'), corona9: when('hoy', 'corona'), nina: when('hoy', 'niña'),
    francia10: when('feve', 'francia'), porcelana: when('feve', 'porcelana'), pero10: when('feve', 'pero'), llaman: when('feve', 'llaman'), haba10: when('feve', 'haba', 'start', 1),
    tiempo: when('figurita', 'tiempo'), corona11: when('figurita', 'corona'), paso: when('figurita', 'pasó'), figurita: when('figurita', 'figurita'),
    haba12: when('pagar', 'haba'), quedo: when('pagar', 'quedó'), cuenta: when('pagar', 'cuenta'),
    toca13: when('final', 'toca'), haba13: when('final', 'haba'), exige: when('final', 'exige'), corona13: when('final', 'corona'), luego: when('final', 'luego'), eso: when('final', 'eso'), paga: when('final', 'paga'),
  };

  // 1: in many homes, if the bean is in your slice of roscón... you pay! (a slice slides out, the bean pops up, a receipt lands)
  const SL = [790, 1230], BN = [790, 860];
  function hook(c, t) {
    kitchen(c, t, { tableY: 1000 });
    const out = tween(t, k.toca0 - .25, k.toca0 + .2, ease.out);
    roscon(c, 430, 1000, 400, 165, t, { gap: out > 0 ? [-.42, .42] : null });
    const sx = lerp(700, SL[0], out), sy = lerp(1010, SL[1], out);
    if (out > 0) slice(c, sx, sy, 1.15, t, { bean: 0 });
    const bk = pop(t, k.haba0 - .05, .35);
    if (bk > 0) {
      const sad = t > k.pagas;
      bean(c, BN[0], lerp(sy - 140, BN[1], bk) - 14 * Math.abs(E.ring(t, k.pagas + .1, 3, 6)), 1.45 * Math.max(.01, bk), t, { mood: sad ? 'sad' : 'happy', arms: sad ? 'down' : 'wave', look: -.3 });
    }
    const rf = tween(t, k.pagas - .2, k.pagas + .1, ease.in);
    if (rf > 0) receipt(c, BN[0] - 10, lerp(-700, 390, rf), 240, 330, .08);
    tag(c, 'En muchas casas…', pop(t, .1), 150, CREAM, 58);
    stamp(c, '¡PAGAS!', 320, 520, pop(t, k.pagas - .02, .3), -.1, 104);
  }

  // 2: but centuries ago, that bean made you... king! (the receipt flies off, the room warms, a crown lands)
  function rey(c, t) {
    const warm = tween(t, k.siglos - .1, k.siglos + .6), BX = CX, BY = 770, BS = 2.3;
    kitchen(c, t, { tableY: 1000, warm });
    slice(c, CX, 1250, 1.9, t);
    const crowned = t >= k.rey1 + .02, up = tween(t, k.siglos - .1, k.siglos + .5, ease.in);
    const cf = tween(t, k.rey1 - .3, k.rey1 + .02, ease.in);
    const by = BY - 16 * Math.abs(E.ring(t, k.rey1 + .02, 3, 6));
    bean(c, BX, by, BS, t, { mood: crowned ? 'proud' : t > k.siglos ? 'wow' : 'sad', arms: crowned ? 'up' : 'down', crown: crowned ? 1 : 0 });
    if (up < 1) receipt(c, BX - 10 + 400 * up, lerp(250, -1000, up), 300, 360, .06 + .8 * up);
    if (!crowned && cf > 0) paperCrown(c, BX + 8 * BS, lerp(-200, by - 64 * BS, cf), .72 * BS, .3 * (1 - cf));
    if (crowned) sparkles(c, BX, by - 260, 260, t, k.rey1, 12);
    tag(c, 'Hace siglos…', pop(t, k.siglos - .15) * fade(t, k.rey1 - .25, k.rey1 - .05), 150, GOLD, 62);
    stamp(c, '¡REY!', CX, 300, pop(t, k.rey1 + .35, .3), -.08, 110, '#c88a10');
  }

  // 3: at Epiphany, in France or Flanders, they hid a bean in a cake (our own generic feast)
  const feastBack = (c, t, o = {}) => {
    hall(c, t);
    GUESTS.forEach((g, i) => person(c, { x: [220, 540, 860][i], y: 1260, s: .82, t, ph: i * 1.3, look: (1 - i) * .4, ...g, ...(o.each ? o.each(i) : {}) }));
    longTable(c, 1010);
    [[150, 1010], [930, 1010]].forEach(([x, y]) => candle(c, x, y, t, 1));
    [[300, 1010], [780, 1010]].forEach(([x, y]) => goblet(c, x, y, 1));
  };
  function pastel(c, t) {
    feastBack(c, t, { each: i => ({ mood: t > k.haba2 && i === 1 ? 'laugh' : 'happy', arms: i === 1 && t > k.escondian - .1 && t < k.haba2 + .2 ? 'point' : 'down' }) });
    const wob = Math.abs(E.ring(t, k.haba2 + .25, 4, 6));
    flatCake(c, CX, 990 - 10 * wob, 230, 70);
    const f = tween(t, k.escondian - .1, k.haba2 + .25, ease.io);
    if (f > 0 && f < 1) { const [bx, by] = arc([720, 450], [CX, 980], 220, f); bean(c, bx, by, .8 * (1 - .4 * f), t, { mood: 'wow', rot: f * 6 }); }
    if (t > k.haba2 + .25 && t < k.haba2 + .9) sparkles(c, CX, 960, 120, t, k.haba2 + .25, 6);
    tag(c, 'Francia', pop(t, k.francia2 - .1), 150, CREAM, 56, 300);
    tag(c, 'Flandes', pop(t, k.flandes - .1), 150, CREAM, 56, 780);
    chip(c, '¡un haba dentro!', CX, 610, pop(t, k.pastel - .05, .3), 44);
  }

  // 4: and whoever found it? King of the feast! (a paper crown lands on the guest holding up the bean)
  function fiesta(c, t) {
    const found = t > k.encontraba3 - .05, crowned = t >= k.rey3 + .05;
    hall(c, t);
    [[160, 0], [920, 2]].forEach(([x, gi]) => person(c, { x, y: 1280, s: .7, t, ph: gi, ...GUESTS[gi], arms: crowned ? 'cheer' : 'down', mood: crowned ? 'laugh' : 'wow', flip: x > CX, look: x < CX ? .5 : .5 }));
    const S = .95, X = CX, headY = 1260 - 650 * S;
    person(c, { x: X, y: 1260, s: S, t, ...GUESTS[0], arms: found ? 'up' : 'down', mood: crowned ? 'laugh' : found ? 'wow' : 'happy', hat: crowned ? 'paper' : 'none' });
    longTable(c, 1040);
    flatCake(c, CX, 1030, 200, 60, { gap: .7 });
    goblet(c, 250, 1040, 1); goblet(c, 830, 1040, 1);
    if (found) bean(c, X + 150 * S, 1260 - 740 * S - 40, .42, t, { mood: 'proud' });
    const cf = tween(t, k.rey3 - .25, k.rey3 + .05, ease.in);
    if (!crowned && cf > 0) paperCrown(c, X, lerp(-150, headY - 60 * S, cf), .92 * S, .3 * (1 - cf));
    if (crowned) sparkles(c, X, headY - 130, 160, t, k.rey3, 10);
    stamp(c, '¡REY DE LA FIESTA!', CX, 260, pop(t, k.rey3 - .02, .3), -.06, 72);
  }

  // 5: in Navarre it was even more serious (a royal castle rises; banners)
  function navarra(c, t) {
    countryside(c, t, { ground: 1200 });
    const d = tween(t, cut('navarra'), cut('navarra') + .5, ease.out);
    castle(c, CX, 1190 + (1 - d) * 900, .82, t);
    const bump = Math.abs(E.ring(t, k.serio, 3, 5));
    if (t > k.serio) { sparkles(c, CX, 520, 200, t, k.serio, 8); goldCrown(c, CX, 690 - 30 * bump, .9 * pop(t, k.serio - .05, .3)); }
    tag(c, 'Reino de Navarra', pop(t, k.navarra4 - .15), 150, GOLD, 62);
    chip(c, 'Edad Media', CX, 270, pop(t, k.navarra4 + .2, .3), 42);
  }

  // 6: on the day of the Kings, the kings of Navarre invited poor children to eat (a monarch serves; the children eat)
  function comida(c, t) {
    hall(c, t);
    const served = t > k.comer - .1;
    person(c, { x: 850, y: 1240, s: .9, t, top: '#5a3a9a', top2: '#43287a', hair: '#5a3a24', skin: '#f1c09a', beard: true, hat: 'gold', cape: 1, arms: served ? 'serve' : 'down', mood: 'happy', flip: true, look: .4 });
    [150, 330, 510, 680].slice(0, 3).forEach((x, i) => person(c, { x, y: 1250, s: 1, child: true, t, ph: i * 1.7, ...KIDS[i], patch: i !== 1, arms: served ? 'eat' : 'down', mood: t > k.ninos ? 'laugh' : 'happy', look: .3 }));
    longTable(c, 1030);
    [150, 330, 510].forEach((x, i) => { plate(c, x, 1030, 70, 20); if (served) oval(c, x, 1022, 40, 14, '#d89a5a', 5); });
    goblet(c, 760, 1030, 1);
    tag(c, '6 de enero', pop(t, k.dia - .1) * fade(t, k.reyes5b - .2, k.reyes5b), 150, GOLD, 62);
    tag(c, 'Reyes de Navarra', pop(t, k.reyes5b - .05), 150, GOLD, 62);
    if (t > k.reyes5b) sparkles(c, 850, 520, 110, t, k.reyes5b, 6);
    chip(c, 'niños pobres', 330, 330, pop(t, k.ninos - .05, .3), 44);
  }

  // 7: they say a rosco was shared with a bean hidden inside (slices go out; an X-ray cut shows the bean)
  function rosco(c, t) {
    const xr = t >= k.con6;
    if (!xr) {
      hall(c, t, { floorY: 1150 });
      longTable(c, 1000);
      const g = tween(t, k.repartian - .1, k.rosco + .1, ease.out);
      roscon(c, CX, 960, 320, 130, t, { plain: true, gap: g > 0 ? [-.3 - .6 * g, .3 + .6 * g] : null });
      [0, 1, 2].forEach(i => { const u = tween(t, k.repartian + i * .15, k.repartian + i * .15 + .4, ease.out); if (u > 0) slice(c, lerp(760, [160, 920, 540][i], u), lerp(980, [1010, 1010, 1240][i], u), lerp(.45, [.5, .5, .75][i], u), t, { plain: true }); });
    } else {
      backdrop(c, '#3a2648', '#7a4a3a');
      const g = c.createRadialGradient(CX, 800, 60, CX, 800, 760); g.addColorStop(0, 'rgba(255,200,120,.45)'); g.addColorStop(1, 'rgba(255,200,120,0)'); c.fillStyle = g; c.fillRect(0, 0, W, H);
      const o = tween(t, k.con6, k.con6 + .35, ease.out);
      at(c, CX, 1200, 0, lerp(.6, 1, o), lerp(.6, 1, o), () => crossSection(c, 0, 0, 900, 660, t, { bx: .05, beanK: 1.4 * pop(t, k.haba6 - .05, .35), mood: t > k.dentro ? 'sheepish' : 'wow', plain: true }));
      chip(c, '¡un haba!', CX, 330, pop(t, k.haba6 + .05, .3), 52, 'rgba(52,18,47,.9)', GOLD);
    }
    flash(c, t, k.con6);
    tag(c, 'Dicen que…', pop(t, k.dicen - .15), 150, CREAM, 60);
  }

  // 8: and the child who found it was crowned «Rey de la Faba»! (gold crown and a red cape)
  function faba(c, t) {
    hall(c, t);
    const found = t > k.encontraba7 - .05, crowned = t >= k.coronado + .1, S = 1.25, headY = 1260 - 650 * .72 * S;
    [[150, 1], [930, 3]].forEach(([x, ki]) => person(c, { x, y: 1260, s: .85, child: true, t, ph: ki, ...KIDS[ki], patch: true, arms: crowned ? 'cheer' : 'down', mood: crowned ? 'laugh' : 'wow', flip: x > CX, look: .5 }));
    person(c, { x: CX, y: 1260, s: S, child: true, t, ...KIDS[0], patch: !crowned, arms: found ? 'up' : 'down', mood: crowned ? 'laugh' : found ? 'wow' : 'happy', hat: crowned ? 'gold' : 'none', cape: tween(t, k.coronado, k.rey7 + .1, ease.out) });
    if (found) bean(c, CX + 150 * .72 * S, 1260 - 740 * .72 * S - 40, .42, t, { mood: crowned ? 'proud' : 'wow' });
    const cf = tween(t, k.coronado - .3, k.coronado + .1, ease.in);
    if (!crowned && cf > 0) goldCrown(c, CX, lerp(-150, headY - 60 * 1.12 * .72 * S, cf), .9 * 1.12 * .72 * S, .3 * (1 - cf));
    if (crowned) sparkles(c, CX, headY - 140, 170, t, k.coronado, 10);
    stamp(c, 'REY DE LA FABA', CX, 230, pop(t, k.faba - .02, .3), -.06, 78, '#c88a10');
    chip(c, 'faba = haba', 250, 450, pop(t, k.faba + .25, .3), 44);
  }

  // 9: it happened in Olite, Estella, Tudela... about six hundred years ago (schematic map; years on screen only)
  function olite(c, t) {
    backdrop(c, '#5a3a4a', '#3a2a3a');
    const d = tween(t, cut('olite'), cut('olite') + .4, ease.out);
    at(c, 0, (1 - d) * 400, 0, 1, 1, () => {
      navarraMap(c, t);
      const extra = [[700, 700], [520, 960], [470, 690], [760, 600]];
      extra.forEach(([x, y], i) => { const kk = pop(t, k.hace8 + i * .08, .25); if (kk > 0) oval(c, x, y, 13 * kk, 13 * kk, '#c8434f', 5); });
      const dot = (p, t0, r = 22) => { const kk = pop(t, t0, .3); if (kk > 0) oval(c, p[0], p[1], r * kk, r * kk, RED, 6); return kk; };
      const kp = dot(TOWNS.pamplona, k.hace8, 16);
      if (kp > 0) chip(c, 'Pamplona', TOWNS.pamplona[0] + 10, TOWNS.pamplona[1] - 56, kp, 34);
      const ko = dot(TOWNS.olite, k.olite - .05);
      if (ko > 0) { castle(c, TOWNS.olite[0] + 150, TOWNS.olite[1] + 40, .16 * ko, t); tag(c, 'Olite', ko, TOWNS.olite[1] - 60, GOLD, 46, TOWNS.olite[0] + 150); }
      const ke = dot(TOWNS.estella, k.estella - .05);
      tag(c, 'Estella', ke, TOWNS.estella[1] + 66, CREAM, 44, TOWNS.estella[0] - 10);
      const kt = dot(TOWNS.tudela, k.tudela - .05);
      tag(c, 'Tudela', kt, TOWNS.tudela[1] - 60, CREAM, 44, TOWNS.tudela[0] + 140);
    });
    tag(c, 'Reino de Navarra', pop(t, cut('olite') + .1) * fade(t, k.seiscientos - .25, k.seiscientos - .05), 150, CREAM, 58);
    stamp(c, '1381 – 1439', CX, 170, pop(t, k.seiscientos - .05, .3), -.05, 80, '#c88a10');
  }

  // 10: and Navarre still celebrates it: each year a town crowns a boy or a girl (raised on a shield; generic cartoon child)
  function hoy(c, t) {
    townSquare(c, t, { ground: 1180 });
    bunting(c, [-20, 330], [W + 20, 300], 120, t);
    const raise = tween(t, k.corona9 - .4, k.corona9 + .1, ease.out), crowned = t >= k.corona9;
    const sy = lerp(880, 760, raise) - 10 * Math.abs(E.ring(t, k.corona9 + .1, 2.5, 5));
    [[350, '#3a6ec8', '#2a52a0'], [730, '#3fa86a', '#2a7a4a']].forEach(([x, top, top2], i) => person(c, { x, y: 1250, s: .74, t, ph: i * 2, top, top2, hair: i ? '#2a1a14' : '#c8843a', skin: i ? '#c88a5a' : '#f1c09a', arms: 'up', mood: 'laugh', flip: i === 1, look: .3 }));
    shield(c, CX, sy, 230, 54);
    person(c, { x: CX, y: sy - 6, s: .78, child: true, t, top: '#fbf6ee', top2: '#d8cfc0', hair: '#6a3a1e', skin: '#f1c09a', hairStyle: 'long', hat: crowned ? 'gold' : 'none', cape: crowned ? 1 : 0, arms: crowned ? 'cheer' : 'down', mood: crowned ? 'laugh' : 'happy' });
    if (crowned) confetti(c, t, k.corona9, 46);
    tag(c, 'Hoy, en Navarra', pop(t, k.navarra9 - .15), 150, GOLD, 60);
    chip(c, 'cada año, un pueblo', 270, 290, pop(t, k.cada9 - .05, .3), 40);
  }

  // 11: in France, the bean became porcelain... but they still call it «bean»! (bakery window; fève on screen)
  function feve(c, t) {
    bakery(c, t);
    flatCake(c, CX, 960, 250, 66);
    paperCrown(c, 250, 990, .55, -.15); paperCrown(c, 830, 990, .55, .15);
    const p = tween(t, k.porcelana - .1, k.porcelana + .4, ease.io), jump = Math.abs(E.ring(t, k.porcelana + .3, 3, 6));
    bean(c, CX, 760 - 30 * jump, 1.5, t, { mood: p > .5 ? (t > k.llaman ? 'laugh' : 'wow') : 'happy', porcelain: p, arms: 'none' });
    if (t > k.porcelana + .1) sparkles(c, CX, 680, 200, t, k.porcelana + .1, 8, '#ffffff');
    tag(c, 'Francia', pop(t, k.francia10 - .15) * fade(t, k.porcelana - .2, k.porcelana), 150, CREAM, 60);
    tag(c, 'Hacia 1875', pop(t, k.porcelana - .05), 150, GOLD, 60);
    stamp(c, '«FÈVE» = HABA', CX, 455, pop(t, k.haba10 - .1, .3), -.05, 70, '#3f6fd0');
  }

  // 12: and in time, the crown went to the figurine... (the paper crown hops from the bean to a porcelain figurine)
  const B12 = [320, 900], F12 = [760, 1000];
  function figurita(c, t) {
    kitchen(c, t, { tableY: 1000 });
    plate(c, CX, 1050, 420, 110);
    const f = tween(t, k.corona11, k.figurita + .2, ease.io), landed = f >= 1;
    bean(c, B12[0], B12[1], 1.3, t, { mood: f > 0 ? (landed ? 'sad' : 'wow') : 'proud', crown: f > 0 ? 0 : 1, look: f > 0 ? .5 : 0 });
    figurine(c, F12[0], F12[1], 1.5, t, { crown: landed ? 1 : 0, mood: landed ? 'laugh' : 'happy' });
    if (f > 0 && !landed) { const [x, y] = arc([B12[0] + 10, B12[1] - 83], [F12[0], F12[1] - 291], 320, f); paperCrown(c, x, y, lerp(.94, .75, f), f * 6.28); }
    if (landed) sparkles(c, F12[0], F12[1] - 340, 130, t, k.figurita + .2, 8);
    tag(c, 'Con el tiempo…', pop(t, k.tiempo - .2), 150, CREAM, 58);
  }

  // 13: ...and the bean got stuck with the bill (a long receipt unrolls onto it)
  function pagar(c, t) {
    kitchen(c, t, { tableY: 1000 });
    figurine(c, 870, 1060, 1, t, { crown: 1, mood: 'laugh' });
    const r = tween(t, k.cuenta - .3, k.cuenta + .05, ease.in), hit = Math.abs(E.ring(t, k.cuenta + .05, 3, 6));
    bean(c, 470, 900 + 10 * hit, 1.9, t, { mood: t > k.cuenta ? 'sad' : t > k.quedo ? 'wow' : 'happy', arms: t > k.cuenta ? 'hold' : 'none', look: -.2 });
    if (r > 0) receipt(c, 470, lerp(-620, 330, r), 320, 440, -.05);
    stamp(c, '¡LA CUENTA!', 760, 250, pop(t, k.cuenta + .3, .3), .08, 74);
  }

  // 14: so if you get the bean... demand your crown! And then, yes... pay. (crown, confetti, then a sheepish coin)
  function final(c, t) {
    kitchen(c, t, { tableY: 1000, warm: .4 });
    roscon(c, CX, 1060, 380, 150, t, { gap: [-.4, .4] });
    const bk = pop(t, cut('final') + .15, .35), crowned = t >= k.corona13, paid = t >= k.paga - .1;
    const by = lerp(1060, 820, bk) - 12 * Math.abs(E.ring(t, k.corona13, 3, 6));
    if (bk > 0) bean(c, CX, by, 1.5 * Math.max(.01, bk), t, { mood: paid ? 'sheepish' : crowned ? 'proud' : t > k.exige ? 'proud' : 'happy', arms: paid ? 'wave' : t > k.exige - .05 ? 'fist' : 'wave', crown: crowned ? pop(t, k.corona13 - .05, .3) : 0 });
    if (crowned) { sparkles(c, CX, by - 150, 170, t, k.corona13, 10); confetti(c, t, k.corona13, 40); }
    if (paid) { const ck = pop(t, k.paga - .1, .3); coin(c, CX + 215, by - 165 - 30 * ck, 1.1 * ck, .2 * Math.sin(t * 6)); }
    stamp(c, '¡EXIGE TU CORONA!', CX, 300, pop(t, k.exige - .05, .3) * fade(t, k.luego - .1, k.luego + .1), -.06, 66);
    stamp(c, '¡FELICES REYES!', CX, 300, pop(t, k.paga + .45, .3), -.06, 80, '#c88a10');
  }

  const shots = [
    ['hook', 0, hook],
    ['rey', cut('rey'), rey],
    ['pastel', cut('pastel'), pastel],
    ['fiesta', cut('fiesta'), fiesta],
    ['navarra', cut('navarra'), navarra],
    ['comida', cut('comida'), comida],
    ['rosco', cut('rosco'), rosco],
    ['faba', cut('faba'), faba],
    ['olite', cut('olite'), olite],
    ['hoy', cut('hoy'), hoy],
    ['feve', cut('feve'), feve],
    ['figurita', cut('figurita'), figurita],
    ['pagar', cut('pagar'), pagar],
    ['final', cut('final'), final],
  ];
  const cue = (t, sfx, gain = 1, o = {}) => ({ t: +Math.max(0, t).toFixed(3), sfx, gain, ...o });
  const cues = [
    cue(0.02, 'shimmer', .35), cue(.1, 'pop', .35), cue(k.toca0 - .25, 'slide_up', .35), cue(k.haba0 - .05, 'boing', .45, { pitch: 1.2 }), cue(k.pagas - .2, 'whoosh', .35, { pitch: 1.2 }), cue(k.pagas, 'thud', .55), cue(k.pagas + .02, 'sting', .45),
    cue(k.siglos - .1, 'whoosh', .4, { pitch: .8 }), cue(k.siglos + .1, 'shimmer', .4), cue(k.rey1 - .3, 'slide_up', .3, { pitch: 1.3 }), cue(k.rey1 + .02, 'clonk', .5, { pitch: 1.3 }), cue(k.rey1 + .25, 'sting', .5), cue(k.rey1 + .1, 'laugh_bubbles', .25),
    cue(cut('pastel') + .05, 'whoosh', .35), cue(k.francia2 - .1, 'pop', .35), cue(k.flandes - .1, 'pop', .35, { pitch: 1.15 }), cue(k.escondian - .1, 'slide_up', .3), cue(k.haba2 + .25, 'thud', .45, { pitch: 1.3 }), cue(k.pastel - .05, 'pop', .3, { pitch: 1.3 }),
    cue(k.encontraba3 - .05, 'boing', .4, { pitch: 1.1 }), cue(k.rey3 + .05, 'clonk', .5, { pitch: 1.2 }), cue(k.rey3 - .02, 'sting', .5), cue(k.fiesta, 'laugh_bubbles', .3),
    cue(cut('navarra') + .05, 'slide_up', .4, { pitch: .7 }), cue(k.navarra4 - .15, 'pop', .35), cue(k.serio - .05, 'snap', .4), cue(k.serio, 'shimmer', .45),
    cue(cut('comida') + .05, 'whoosh', .3), cue(k.dia - .1, 'pop', .35), cue(k.reyes5b - .05, 'pop', .35, { pitch: 1.2 }), cue(k.comer - .1, 'tap', .35), cue(k.comer + .2, 'tap', .3, { pitch: 1.2 }), cue(k.ninos - .05, 'pop', .3, { pitch: 1.3 }),
    cue(k.dicen - .15, 'pop', .3), ...[0, 1, 2].map(i => cue(k.repartian + i * .15, 'slide_up', .25, { pitch: 1 + i * .15 })), cue(k.con6, 'whoosh', .45), cue(k.haba6 - .05, 'boing', .45, { pitch: 1.3 }), cue(k.haba6, 'shimmer', .45),
    cue(k.encontraba7 - .05, 'boing', .4), cue(k.coronado - .3, 'slide_up', .3, { pitch: 1.2 }), cue(k.coronado + .1, 'clonk', .55, { pitch: 1.1 }), cue(k.faba - .02, 'sting', .55), cue(k.faba + .1, 'laugh_bubbles', .3),
    cue(cut('olite') + .05, 'whoosh', .35), cue(k.olite - .05, 'pop', .4), cue(k.estella - .05, 'pop', .4, { pitch: 1.1 }), cue(k.tudela - .05, 'pop', .4, { pitch: 1.2 }), ...[0, 1, 2, 3].map(i => cue(k.hace8 + i * .08, 'tap', .25, { pitch: 1.2 + i * .1 })), cue(k.seiscientos - .05, 'thud', .55),
    cue(cut('hoy') + .05, 'shimmer', .35), cue(k.navarra9 - .15, 'pop', .35), cue(k.cada9 - .05, 'pop', .3, { pitch: 1.2 }), cue(k.corona9 - .4, 'slide_up', .35), cue(k.corona9, 'sting', .5), cue(k.corona9 + .05, 'laugh_bubbles', .3),
    cue(cut('feve') + .05, 'whoosh', .3), cue(k.francia10 - .15, 'pop', .35), cue(k.porcelana - .1, 'shimmer', .5), cue(k.porcelana + .3, 'clonk', .4, { pitch: 1.6 }), cue(k.haba10 - .1, 'snap', .45),
    cue(k.tiempo - .2, 'pop', .3), cue(k.corona11, 'slide_up', .35, { pitch: 1.2 }), cue(k.figurita + .2, 'clonk', .45, { pitch: 1.5 }), cue(k.figurita + .25, 'shimmer', .4),
    cue(k.quedo, 'pop', .3, { pitch: .8 }), cue(k.cuenta - .25, 'slide_up', .4, { pitch: .7 }), cue(k.cuenta + .05, 'thud', .5), cue(k.cuenta + .3, 'snap', .45),
    cue(cut('final') + .05, 'shimmer', .35), cue(cut('final') + .15, 'boing', .4, { pitch: 1.2 }), cue(k.exige - .05, 'sting', .45), cue(k.corona13, 'clonk', .5, { pitch: 1.3 }), cue(k.corona13 + .05, 'shimmer', .5),
    cue(k.paga - .1, 'pop', .4, { pitch: .9 }), cue(k.paga + .45, 'sting', .5), cue(k.paga + .5, 'laugh_bubbles', .3),
  ].sort((a, b) => a.t - b.t);
  const music = { bpm: 100, sections: [{ t: 0, mood: 'sneaky' }, { t: cut('rey'), mood: 'warm' }, { t: cut('pastel'), mood: 'walk' }, { t: cut('navarra'), mood: 'warm' },
    { t: cut('olite'), mood: 'walk' }, { t: cut('feve'), mood: 'sneaky' }, { t: cut('figurita'), mood: 'walk' }, { t: cut('pagar'), mood: 'sneaky' }, { t: cut('final'), mood: 'warm' }] };
  return { duration, shots, cues, music };
}
