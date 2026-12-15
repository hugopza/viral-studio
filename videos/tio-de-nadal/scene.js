// "El tió de Nadal": choreography. Every action is keyed to a spoken word from timing.json.
// Facts on screen follow sources.json: many families bring it out on 8 Dec (la Puríssima); blanket; fed; at Christmas the kids
// go to another room, come back, tap it while singing; lift the blanket: turrón, sweets, small presents; it ends with coal or a herring;
// the song asks it not to poop herrings (too salty); face and barretina are about 50 years old; before that it was firewood (Latin titio).
import * as E from '/src/stage/engine.js';
import { CREAM, GOLD, RED, GREEN, backdrop, bowl, bread, box, calendar, candy, coal, cookie, curve, door, garland, hearth, herring, kid, line, mandarin, neula, note, oval, plop, radiator, rays, room, snowWindow, sparkle, sparkles, tio, toy, turron } from '/videos/tio-de-nadal/cast.js';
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
function arrow(c, a, b, k = 1, col = CREAM) {
  if (k <= 0) return;
  const m = [lerp(a[0], b[0], .5) + (b[1] - a[1]) * .25, lerp(a[1], b[1], .5) - (b[0] - a[0]) * .25], e = [lerp(a[0], b[0], k), lerp(a[1], b[1], k)];
  c.save(); c.lineCap = 'round';
  c.beginPath(); c.moveTo(...a); c.quadraticCurveTo(lerp(a[0], m[0], k), lerp(a[1], m[1], k), ...e); c.lineWidth = 22; c.strokeStyle = INK; c.stroke(); c.lineWidth = 10; c.strokeStyle = col; c.stroke();
  if (k > .95) { const ang = Math.atan2(b[1] - m[1], b[0] - m[0]); at(c, b[0], b[1], ang, 1, 1, () => { c.beginPath(); c.moveTo(6, 0); c.lineTo(-30, -22); c.lineTo(-30, 22); c.closePath(); ink(c, col, 7); }); }
  c.restore();
}
// A speech bubble with a tail pointing at (tx, ty).
function speech(c, s, x, y, k, tx, ty, size = 72, fill = '#fffaf0') {
  if (k <= 0) return;
  c.font = `${size}px Lilita`; const w = c.measureText(s).width + 80, h = size * 1.7;
  at(c, x, y, -.04, k, k, () => {
    c.beginPath(); c.moveTo(-30, h / 2 - 4); c.lineTo((tx - x) / k, (ty - y) / k); c.lineTo(30, h / 2 - 4); c.closePath(); ink(c, fill, 9);
    c.beginPath(); c.roundRect(-w / 2, -h / 2, w, h, h / 2); ink(c, fill, 10);
    c.beginPath(); c.moveTo(-26, h / 2 - 12); c.lineTo(26, h / 2 - 12); c.lineWidth = 14; c.strokeStyle = fill; c.stroke();
    text(c, s, 0, 2, size, { lw: 0, fill: INK });
  });
}
// The song card: a Catalan line (bouncing with the beat) and the Spanish translation below.
function songCard(c, t, k, ca, es, beat0, y = 390) {
  if (k <= 0) return;
  at(c, CX, y, -.02, k, k, () => {
    c.beginPath(); c.roundRect(-470, -190, 940, 380, 46); ink(c, '#fffaf0', 12);
    c.beginPath(); c.roundRect(-450, -170, 900, 340, 34); c.lineWidth = 8; c.strokeStyle = RED; c.setLineDash([26, 18]); c.stroke(); c.setLineDash([]);
    ca.forEach((s, i) => { const b = Math.max(0, Math.sin(((t - beat0) * 2 + i * .5) * Math.PI)) * 10 * (t > beat0 ? 1 : 0); text(c, s, 0, -100 + i * 96 - b, 84, { fill: RED, lw: 0 }); });
    let es_ = 46; c.font = `${es_}px Lilita`; while (c.measureText(es).width > 840) c.font = `${--es_}px Lilita`;
    text(c, es, 0, 122, es_, { fill: INK, lw: 0 });
    note(c, -400, -96, .7, GOLD); note(c, 392, -96, .7, GOLD);
  });
}
// Stick taps at 120 bpm: phase p in [0, 1) per beat; the stick hits at p = .25.
const BEAT = .5;
const swingAt = (t, t0, off = 0) => { if (t < t0) return 0; const p = (((t - t0) / BEAT + off) % 1 + 1) % 1; return p < .25 ? ease.in(p / .25) : 1 - ease.io((p - .25) / .75); };
const hitAge = (t, t0, offs) => { if (t < t0) return 9; let best = 9; for (const off of offs) { const since = ((t - t0) / BEAT + off - .25) % 1; const a = (since < 0 ? since + 1 : since) * BEAT; if ((t - t0) / BEAT + off - .25 >= 0) best = Math.min(best, a); } return best; };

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
    cataluna: when('hook', 'cataluña'), regalos: when('hook', 'regalos'), nadie: when('hook', 'nadie'), caga: when('hook', 'caga'), tronco0: when('hook', 'tronco'),
    tio: when('tio', 'tió'), tapan: when('tio', 'tapan'), manta0: when('tio', 'manta'), frio: when('tio', 'frío'),
    familias: when('comer', 'familias'), sacan: when('comer', 'sacan'), ocho: when('comer', 'ocho'), diciembre: when('comer', 'diciembre'), dan0: when('comer', 'dan'), comer: when('comer', 'comer'),
    navidad: when('noche', 'navidad'), ninos: when('noche', 'niños'), van: when('noche', 'van'), habitacion: when('noche', 'habitación'), cantar: when('noche', 'cantar'),
    vuelven: when('palos', 'vuelven'), palos: when('palos', 'palos'), golpecitos: when('palos', 'golpecitos'), cantan: when('palos', 'cantan'),
    pide0: when('cancion', 'pide'), cancion0: when('cancion', 'canción'), cague0: when('cancion', 'cague'), turron0: when('cancion', 'turrón'),
    levantan: when('manta', 'levantan'), manta1: when('manta', 'manta'), sorpresa: when('manta', 'sorpresa'), turrones: when('manta', 'turrones'), dulces: when('manta', 'dulces'), regalito: when('manta', 'regalito'),
    empezar: when('fin', 'empezar'), tronco1: when('fin', 'tronco'), basta: when('fin', 'basta'),
    como: when('arenque', 'cómo'), carbon: when('arenque', 'carbón'), arenque: when('arenque', 'arenque'),
    cancion1: when('salado', 'canción'), no1: when('salado', 'no'), estan: when('salado', 'están'), salados: when('salado', 'salados'),
    cara: when('cara', 'cara'), gorro: when('cara', 'gorro'), pusieron: when('cara', 'pusieron'), cincuenta: when('cara', 'cincuenta'),
    antes: when('origen', 'antes'), lena: when('origen', 'leña'), gordo: when('origen', 'gordo'), quemaba: when('origen', 'quemaba'), fuego: when('origen', 'fuego'),
    hoy: when('final', 'hoy'), chimenea: when('final', 'chimenea'), arder: when('final', 'arder'), reparte: when('final', 'reparte'), turron2: when('final', 'turrón'),
  };

  // 1: in Catalonia, nobody brings the Christmas presents... a log "poops" them!
  function hook(c, t) {
    room(c, t, { floor: 1180 });
    garland(c, t, -20, W + 20, 60, 60, 12);
    snowWindow(c, t, 820, 640, 190, 220);
    const mood = t > k.caga ? 'giggle' : 'smile';
    const sq = t > k.caga ? Math.max(0, E.ring(t, k.caga, 3, 4)) : 0;
    tio(c, 470, 1290, 1.35, { t, mood, squash: sq, look: .3 });
    // presents slide out from under the blanket's hem
    const g = [[candy, 700, 1290, 1.1, '#ff5a6a'], [turron, 880, 1280, 1.1], [candy, 1010, 1296, 1, '#5ab0ff']];
    g.forEach(([f, x, y, s, col], i) => { const t0 = k.caga + .1 + i * .28, u = tween(t, t0, t0 + .35, ease.out); if (u <= 0) return; const xx = lerp(660, x, u), yy = y - 60 * Math.sin(u * Math.PI); f === turron ? turron(c, xx, yy, s, .2 * (1 - u)) : candy(c, xx, yy, s, col, .3 * (1 - u)); plop(c, 660, 1260, t - t0, 70); });
    tag(c, 'En Cataluña', pop(t, k.cataluna - .15), 200, CREAM, 64);
    big(c, 'los regalos de Navidad', CX, 340, 76, pop(t, k.regalos - .1, .3), { fill: CREAM, rot: -.03 });
    const nk = pop(t, k.nadie - .2, .25) * (1 - inv(k.caga - .15, k.caga, t));
    if (nk > 0) stamp(c, 'no los trae nadie...', CX, 470, nk, -.06, 62, INK);
    big(c, '¡los «caga» un tronco!', CX, 480, 92, pop(t, k.caga - .1, .3), { fill: GOLD, rot: -.05 });
    if (t > k.tronco0) sparkles(c, 780, 1200, 240, t, k.tronco0, 8);
  }

  // 2: it's called the tió. And they cover it with a blanket... so it doesn't get cold
  function tioShot(c, t) {
    room(c, t, { floor: 1160, wall: '#f2cf9a' });
    snowWindow(c, t, 80, 380, 240, 300);
    const bk = tween(t, k.manta0 - .35, k.manta0 + .15, ease.out);
    const mood = t < k.tapan ? 'smile' : bk < 1 ? 'shiver' : 'smile';
    const jit = mood === 'shiver' ? 4 * Math.sin(t * 50) : 0;
    tio(c, 600 + jit, 1250, 1.45, { t, mood, blanket: bk, look: -.2 });
    tag(c, 'el TIÓ', pop(t, k.tio - .15), 250, GOLD, 92, 690);
    text(c, '(Tió de Nadal)', 690, 380, 46, { fill: CREAM, lw: 9, s: pop(t, k.tio + .05, .3) });
    if (mood === 'shiver') for (let i = 0; i < 3; i++) { const yy = 860 + i * 70; line(c, [[180 + 6 * Math.sin(t * 30 + i), yy], [230, yy - 10]], 7, '#8ac8f0'); }
    const fk = pop(t, k.frio - .15, .3);
    if (fk > 0) { tag(c, '¡calentito!', fk, 650, '#ffd2c0', 56, 820); sparkles(c, 720, 960, 220, t, k.frio, 8); }
  }

  // 3: many families bring it out on 8 December... and they feed it!
  const land = () => cut('comer') + .45, fall = t => { const u = inv(cut('comer'), land(), t); return u < 1 ? -600 * (1 - ease.in(u)) : -60 * Math.abs(Math.sin((t - land()) * 9)) * Math.exp(-(t - land()) * 6); };
  function comer(c, t) {
    room(c, t, { floor: 1100, wall: '#f6d6a6' });
    garland(c, t, -20, W + 20, 60, 60, 12);
    const ck = pop(t, k.ocho - .2, .3);
    if (ck > 0) calendar(c, 250, 470, .85 * ck, '8', 'DICIEMBRE', { rot: -.06 });
    text(c, 'la Puríssima', 250, 690, 46, { fill: CREAM, lw: 9, s: pop(t, k.diciembre, .3), rot: -.04 });
    tag(c, 'Muchas familias...', pop(t, k.familias - .15), 200, CREAM, 56, 640);
    const y = 1170 + fall(t);
    if (t > land() && t < land() + 1.2) plop(c, 700, 1160, t - land(), 90);
    tio(c, 700, y, 1.15, { t, mood: t > k.comer ? 'giggle' : 'wow', look: -.6 });
    const fk = pop(t, k.dan0 - .2, .3);
    kid(c, { x: 190, y: 1210, s: .9, t, kind: 1, hand: fk, look: .5, mood: 'happy' });
    if (fk > 0) mandarin(c, lerp(266, 352, fk), lerp(1048, 958, fk), .85);
    bowl(c, 590, 1192, 1.1);
    [[mandarin, 545], [bread, 600], [cookie, 655]].forEach(([f, x], i) => { const u = pop(t, k.comer - .2 + i * .22, .3); if (u > 0) f(c, x, 1162 - 10 * (i % 2), .66 * u); });
    if (t > k.comer) sparkles(c, 570, 1120, 120, t, k.comer, 6);
  }

  // 4: and at Christmas the children go to another room to sing
  const DOOR = 760;
  function noche(c, t) {
    room(c, t, { floor: 1180, wall: '#d8b88a', dark: .55 });
    snowWindow(c, t, 70, 400, 240, 300);
    garland(c, t, -20, W + 20, 60, 60, 12);
    door(c, DOOR, 1180, tween(t, k.ninos - .3, k.ninos + .2), { w: 260, h: 600 });
    tio(c, 330, 1260, .95, { t, mood: 'smile', look: .7 });
    // three kids walk out to the door (the door frame hides them as they pass)
    for (let i = 0; i < 3; i++) {
      const t0 = k.ninos - .1 + i * .25, u = tween(t, t0, t0 + 1.4, ease.io), x = lerp(560 + i * 90, DOOR + 160, u);
      if (u >= 1) continue;
      c.save(); c.beginPath(); c.rect(0, 0, DOOR + 130 + (u > .7 ? 0 : 300), H); c.clip();
      kid(c, { x, y: 1290 + i * 8, s: .62, t, kind: i, walk: u > 0 && u < 1 ? 1 : 0, look: .8 });
      c.restore();
    }
    if (t > k.cantar - .1) for (let i = 0; i < 4; i++) { const ph = ((t - k.cantar) * .7 + i / 4) % 1; note(c, DOOR + 70 + 90 * Math.sin(i * 2 + ph * 3), 620 - ph * 360, .8, ['#ffd84a', '#ffb0c0', '#a8e0ff', '#c8f0a0'][i]); }
    tag(c, 'Nochebuena o Navidad', pop(t, k.navidad - .15), 200, GOLD, 58);
    tag(c, 'a otra habitación', pop(t, k.habitacion - .15), 340, CREAM, 50, 620);
  }

  // 5: they come back with sticks... and tap it while they sing!
  function tapping(c, t, t0, o = {}) {
    const { mood = 'giggle', x = 540 } = o, age = hitAge(t, t0, [0, .5]);
    const sq = t > t0 ? Math.exp(-age * 9) : 0;
    tio(c, x, 1240, 1.1, { t, mood: t > t0 ? mood : 'smile', squash: sq, look: 0 });
    if (t > t0 && age < .18) for (const side of [-1, 1]) for (let i = 0; i < 3; i++) { const a = -.6 + i * .6; line(c, [[x + side * 300 + Math.cos(a) * 40 * side, 960 + Math.sin(a) * 40], [x + side * 300 + Math.cos(a) * 80 * side, 960 + Math.sin(a) * 80]], 7, GOLD); }
  }
  function kidsWithSticks(c, t, t0, enter = -1) {
    const u = enter < 0 ? 1 : tween(t, enter, enter + .7, ease.out);
    kid(c, { x: lerp(-200, 170, u), y: 1300, s: .85, t, kind: 0, swing: swingAt(t, t0, 0), sing: t > t0 ? .5 + .5 * Math.sin(t * 8) : 0, walk: u < 1 ? 1 : 0, look: .4 });
    kid(c, { x: lerp(1280, 920, u), y: 1300, s: .85, t, kind: 1, flip: true, swing: swingAt(t, t0, .5), sing: t > t0 ? .5 + .5 * Math.sin(t * 8 + 1) : 0, walk: u < 1 ? 1 : 0, look: .4 });
  }
  function palos(c, t) {
    room(c, t, { floor: 1180, wall: '#f6d6a6' });
    garland(c, t, -20, W + 20, 60, 60, 12);
    tapping(c, t, k.golpecitos - .12);
    kidsWithSticks(c, t, k.golpecitos - .12, cut('palos'));
    tag(c, '¡con palos!', pop(t, k.palos - .15), 230, GOLD, 70);
    if (t > k.golpecitos) for (let i = 0; i < 3; i++) { const ph = ((t - k.golpecitos) * .8 + i / 3) % 1; note(c, 300 + i * 220 + 40 * Math.sin(ph * 6), 700 - ph * 300, .8, ['#ffd84a', '#ffb0c0', '#a8e0ff'][i]); }
    stamp(c, '¡suavecito!', 820, 400, pop(t, k.cantan - .2, .3), .1, 50, GREEN);
  }

  // 6: and what does the song ask for? That it poops turrón!
  function cancion(c, t) {
    room(c, t, { floor: 1180, wall: '#f6d6a6' });
    tapping(c, t, cut('cancion'));
    kidsWithSticks(c, t, cut('cancion'));
    songCard(c, t, pop(t, k.pide0 - .2, .35), ['Caga tió,', 'caga torró'], t > k.cague0 - .15 ? 'Caga, tió, caga turrón' : '', k.cague0, 380);
    const tk = pop(t, k.turron0 - .1, .3);
    if (tk > 0) { turron(c, 860, 700, 1.1 * tk, -.15); sparkles(c, 860, 700, 120, t, k.turron0, 6); }
  }

  // 7: they lift the blanket and... surprise! Turrones, sweets and a little present
  function manta(c, t) {
    room(c, t, { floor: 1180, wall: '#f8dcae' });
    rays(c, 560, 1100, t, 'rgba(255,255,255,.16)');
    garland(c, t, -20, W + 20, 60, 60, 12);
    const lift = tween(t, k.levantan, k.sorpresa - .1, ease.io);
    tio(c, 440, 1270, 1.3, { t, mood: t > k.sorpresa ? 'giggle' : 'smile', lift, look: .4 });
    const G = [[turron, 560, 1250, 1.3, k.sorpresa], [candy, 730, 1270, 1.05, k.sorpresa + .12, '#ff5a6a'], [neula, 870, 1250, 1.05, k.sorpresa + .24], [candy, 650, 1190, .9, k.dulces, '#5ab0ff'], [toy, 980, 1250, 1.05, k.regalito]];
    G.forEach(([f, x, y, s, t0, col]) => { const u = pop(t, t0 - .1, .3); if (u <= 0) return; f === candy ? candy(c, x, y, s * u, col, .2) : f === toy ? toy(c, x, y, s * u, t) : f(c, x, y, s * u, .1); plop(c, x, y - 20, t - t0 + .1, 50); });
    if (t > k.sorpresa) sparkles(c, 740, 1180, 260, t, k.sorpresa, 12);
    big(c, '¡SORPRESA!', CX, 300, 120, pop(t, k.sorpresa - .1, .3), { fill: GOLD, rot: -.05 });
    tag(c, 'turrones, dulces, regalitos', pop(t, k.turrones - .1), 470, CREAM, 50);
    text(c, '(los regalos grandes, con los Reyes)', CX, 590, 40, { fill: CREAM, lw: 9, s: pop(t, k.regalito, .3) });
  }

  // 8: and again... until the log says enough
  function fin(c, t) {
    room(c, t, { floor: 1180, wall: '#f6d6a6' });
    garland(c, t, -20, W + 20, 60, 60, 12);
    const t0 = cut('fin'), stop = k.basta - .1;
    const tt = Math.min(t, stop);
    tapping(c, tt, t0, { mood: t > stop ? 'wow' : 'giggle' });
    kidsWithSticks(c, tt, t0);
    tag(c, '¡otra vez!', pop(t, k.empezar - .2), 220, CREAM, 64);
    speech(c, '¡BASTA!', 330, 640, pop(t, k.basta - .15, .3), 320, 930, 84);
  }

  // 9: how? By letting out coal... or a herring!
  function arenque(c, t) {
    backdrop(c, '#f8dcae', '#e8b980');
    rays(c, 620, 1100, t, 'rgba(255,255,255,.2)');
    c.fillStyle = '#b5784a'; c.fillRect(0, 1180, W, H - 1180); line(c, [[0, 1180], [W, 1180]], 9);
    tio(c, 420, 1270, 1.4, { t, mood: t > k.arenque ? 'oops' : t > k.carbon ? 'wow' : 'smile', lift: tween(t, cut('arenque'), k.carbon - .2), look: .5 });
    const ck = pop(t, k.carbon - .15, .3);
    if (ck > 0) { coal(c, 660, 1250, 1.3 * ck); plop(c, 660, 1230, t - k.carbon + .15, 60); text(c, 'carbón', 640, 1120, 56, { fill: CREAM, lw: 10, s: ck }); }
    const hk = pop(t, k.arenque - .15, .35);
    if (hk > 0) { herring(c, 880, 1200, .95 * hk, t, { rot: -.2 }); plop(c, 880, 1200, t - k.arenque + .15, 80); text(c, 'arenque', 880, 1050, 62, { fill: GOLD, lw: 11, s: hk }); }
    const ek = pop(t, L.arenque.end + .05, .25);
    tag(c, '¿Cómo?', pop(t, k.como - .15) * (1 - clamp(ek * 3)), 230, CREAM, 70);
    stamp(c, '¡SE ACABÓ!', CX, 240, ek, -.08, 84);
  }

  // 10: exactly what the song asks it not to do: they're too salty!
  function salado(c, t) {
    backdrop(c, '#a8d8f0', '#e8f4fa');
    rays(c, CX, 1000, t, 'rgba(255,255,255,.3)');
    songCard(c, t, pop(t, cut('salado') + .05, .35), ['no caguis arengades', 'que són massa salades'], t > k.no1 - .2 ? 'no cagues arenques: ¡demasiado salados!' : '', k.cancion1, 380);
    const sk = tween(t, k.salados - .2, k.salados + .2);
    herring(c, 520, 950, 1.6, t, { salt: sk, rot: -.08 });
    if (t > k.salados) sparkles(c, 520, 950, 300, t, k.salados, 10, '#ffffff');
    stamp(c, '¡SALADO!', 760, 1170, pop(t, k.salados - .1, .25), .08, 70, BLUE_SALT);
  }
  const BLUE_SALT = '#3a7ab8';

  // 11: and the face and the hat were put on only about fifty years ago
  function cara(c, t) {
    backdrop(c, '#f6d6a6', '#eec08a');
    rays(c, 560, 900, t, 'rgba(255,255,255,.16)');
    c.fillStyle = '#b5784a'; c.fillRect(0, 1200, W, H - 1200); line(c, [[0, 1200], [W, 1200]], 9);
    const off = tween(t, L.cara.end - .05, L.cara.end + .35);
    tio(c, 600, 1250, 1.55, { t, mood: 'smile', face: 1 - off, hat: 1 - off, blanket: 0, legs: off < .5, look: -.3 });
    if (t > L.cara.end - .05) plop(c, 290, 920, t - L.cara.end + .05, 110);
    const ak = off > 0 ? 0 : pop(t, k.cara - .15, .3), gk = off > 0 ? 0 : pop(t, k.gorro - .15, .3);
    if (ak > 0) { arrow(c, [120, 760], [235, 930], ak, CREAM); text(c, 'cara', 130, 700, 60, { fill: CREAM, lw: 11, s: ak }); }
    if (gk > 0) { arrow(c, [760, 520], [520, 640], gk, CREAM); text(c, 'barretina', 820, 470, 60, { fill: CREAM, lw: 11, s: gk }); }
    tag(c, 'hace unos 50 años', pop(t, k.cincuenta - .2), 260, GOLD, 70);
  }

  // 12: before, it was just firewood: the fat log that burned in the Christmas fire
  function origen(c, t) {
    backdrop(c, '#3a2a3a', '#5a3a3a');
    c.fillStyle = '#6a4a3a'; c.fillRect(0, 1240, W, H - 1240); line(c, [[0, 1240], [W, 1240]], 9);
    hearth(c, CX, 1250, 1.0, t, { fire: tween(t, cut('origen'), k.quemaba, ease.out) * .7 + .3 });
    tag(c, 'Antes: solo leña', pop(t, k.antes - .1), 200, CREAM, 64);
    const qk = pop(t, k.quemaba - .2, .3);
    if (qk > 0) at(c, CX, 320, -.02, qk, qk, () => { text(c, '«tió», del latín TITIO:', 0, 0, 54, { fill: GOLD, lw: 10 }); });
    text(c, 'tronco para quemar en el hogar', CX, 390, 46, { fill: CREAM, lw: 10, s: pop(t, k.fuego - .1, .3) });
  }

  // 13: today hardly anyone has a chimney... so instead of burning, it hands out turrón!
  function final(c, t) {
    room(c, t, { floor: 1180, wall: '#f6d6a6' });
    garland(c, t, -20, W + 20, 60, 60, 12);
    radiator(c, 160, 1180, .75);
    const ck = pop(t, k.chimenea - .2, .3);
    if (ck > 0) at(c, 210, 520, 0, ck, ck, () => {
      ell(c, 0, 0, 150); ink(c, '#3a2a3a', 10);
      c.save(); ell(c, 0, 0, 144); c.clip(); hearth(c, 0, 120, .3, t); c.restore();
      line(c, [[-104, -104], [104, 104]], 30, INK); line(c, [[-104, -104], [104, 104]], 18, RED);
    });
    text(c, '¿chimenea?', 210, 700, 44, { fill: CREAM, lw: 9, s: ck }); text(c, 'casi nadie', 210, 752, 44, { fill: CREAM, lw: 9, s: ck });
    const rk = pop(t, k.reparte - .1, .3);
    tio(c, 600, 1280, 1.3, { t, mood: t > k.reparte ? 'giggle' : 'smile', lift: tween(t, k.arder, k.reparte, ease.io) * .9, look: -.3 });
    if (rk > 0) {
      [[turron, 700, 1262, 1.2], [candy, 850, 1280, 1, '#ff5a6a'], [turron, 980, 1270, 1], [neula, 780, 1200, .9]].forEach(([f, x, y, s, col], i) => { const u = pop(t, k.reparte - .1 + i * .15, .3); if (u > 0) f === candy ? candy(c, x, y, s * u, col, .2) : f(c, x, y, s * u, .1 * i); });
      plop(c, 780, 1240, t - k.reparte, 90); sparkles(c, 800, 1180, 260, t, k.reparte, 12);
    }
    big(c, '¡reparte turrón!', 660, 300, 96, pop(t, k.turron2 - .2, .3), { fill: GOLD, rot: -.04 });
    big(c, '¡Bon Nadal!', 680, 440, 84, pop(t, L.final.end + .25, .3), { fill: CREAM, rot: -.04 });
  }

  const shots = [
    ['hook', 0, hook],
    ['tio', cut('tio'), tioShot],
    ['comer', cut('comer'), comer],
    ['noche', cut('noche'), noche],
    ['palos', cut('palos'), palos],
    ['cancion', cut('cancion'), cancion],
    ['manta', cut('manta'), manta],
    ['fin', cut('fin'), fin],
    ['arenque', cut('arenque'), arenque],
    ['salado', cut('salado'), salado],
    ['cara', cut('cara'), cara],
    ['origen', cut('origen'), origen],
    ['final', cut('final'), final],
  ];
  const cue = (t, sfx, gain = 1, o = {}) => ({ t: +Math.max(0, t).toFixed(3), sfx, gain, ...o });
  // stick taps on the beat (two kids, half a beat apart) from t0 to t1
  const taps = (t0, t1, g = .35) => { const out = []; for (let i = 0; ; i++) { const tt = t0 + (i * .5 + .25) * BEAT; if (tt > t1) break; out.push(cue(tt, 'tap', g, { pitch: i % 2 ? 1.15 : .95 })); } return out; };
  const cues = [
    cue(k.cataluna - .15, 'pop', .4), cue(k.regalos - .1, 'shimmer', .35), cue(k.nadie - .2, 'snap', .4), cue(k.caga + .1, 'pop', .7), cue(k.caga + .38, 'pop', .5, { pitch: 1.2 }), cue(k.caga + .66, 'pop', .5, { pitch: 1.4 }), cue(k.caga + .05, 'laugh_bubbles', .35),
    cue(cut('tio') + .05, 'whoosh', .4), cue(k.tio - .15, 'pop', .5), cue(k.manta0 - .35, 'slide_up', .45, { pitch: .8 }), cue(k.frio - .15, 'shimmer', .4),
    cue(k.familias - .15, 'pop', .35), cue(cut('comer') + .42, 'boing', .55), cue(k.ocho - .2, 'pop', .45), cue(k.dan0 - .2, 'slide_up', .35), cue(k.comer - .2, 'pop', .4), cue(k.comer + .02, 'pop', .35, { pitch: 1.2 }), cue(k.comer + .24, 'pop', .35, { pitch: 1.4 }),
    cue(k.navidad - .15, 'shimmer', .4), cue(k.ninos - .3, 'slide_up', .35, { pitch: .7 }), cue(k.habitacion - .15, 'pop', .35), cue(k.cantar, 'bubbles', .3),
    cue(cut('palos') + .05, 'whoosh', .45), cue(k.palos - .15, 'pop', .45), ...taps(k.golpecitos - .12, L.palos.end + .3), cue(k.golpecitos + .2, 'laugh_bubbles', .3), cue(k.cantan - .2, 'pop', .35),
    ...taps(cut('cancion'), L.cancion.end + .3, .3), cue(k.pide0 - .2, 'slide_up', .4), cue(k.turron0 - .1, 'shimmer', .5),
    cue(k.levantan, 'slide_up', .45), cue(k.sorpresa - .1, 'sting', .55), cue(k.sorpresa, 'pop', .6), cue(k.sorpresa + .12, 'pop', .45, { pitch: 1.2 }), cue(k.sorpresa + .24, 'pop', .45, { pitch: 1.4 }), cue(k.dulces - .1, 'pop', .4, { pitch: 1.3 }), cue(k.regalito - .1, 'pop', .45, { pitch: 1.1 }), cue(k.sorpresa + .1, 'shimmer', .4),
    ...taps(cut('fin'), k.basta - .1, .3), cue(k.empezar - .2, 'pop', .4), cue(k.basta - .15, 'boing', .6),
    cue(cut('arenque') + .05, 'whoosh', .4), cue(k.como - .15, 'pop', .4), cue(k.carbon - .15, 'clonk', .6), cue(k.arenque - .15, 'pop', .6, { pitch: .8 }), cue(k.arenque, 'sting', .5), cue(L.arenque.end + .05, 'thud', .55),
    cue(cut('salado') + .05, 'slide_up', .4), cue(k.salados - .2, 'shimmer', .55), cue(k.salados - .1, 'snap', .45),
    cue(k.cara - .15, 'pop', .4), cue(k.gorro - .15, 'pop', .4, { pitch: 1.2 }), cue(k.cincuenta - .2, 'slide_up', .4), cue(L.cara.end - .05, 'pop', .55, { pitch: .8 }),
    cue(cut('origen') + .05, 'whoosh', .45), cue(k.antes - .1, 'pop', .35), cue(k.quemaba - .2, 'shimmer', .4),
    cue(k.chimenea - .2, 'snap', .45), cue(k.arder, 'slide_up', .35), cue(k.reparte - .1, 'pop', .6), cue(k.reparte + .05, 'pop', .45, { pitch: 1.2 }), cue(k.reparte + .2, 'pop', .45, { pitch: 1.4 }), cue(k.turron2, 'shimmer', .6), cue(L.final.end + .25, 'laugh_bubbles', .4),
  ].sort((a, b) => a.t - b.t);
  const music = { bpm: 120, sections: [{ t: 0, mood: 'warm' }, { t: cut('comer'), mood: 'walk' }, { t: cut('noche'), mood: 'sneaky' }, { t: cut('palos'), mood: 'walk' },
    { t: cut('manta'), mood: 'warm' }, { t: cut('fin'), mood: 'walk' }, { t: cut('arenque'), mood: 'sneaky' }, { t: cut('cara'), mood: 'warm' }] };
  return { duration, shots, cues, music };
}
