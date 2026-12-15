// "El día perdido": choreography. Every action is keyed to a spoken word from timing.json.
// Historical people are generic period cartoons, not likenesses; the diary is Pigafetta's, Elcano is only shown at the helm.
// No deaths or violence: the other four ships simply are not in the return shot.
// The sunrise tallies are illustrative (a few suns stand for about three years); only the difference of one is literal.
import * as E from '/src/stage/engine.js';
import { calendar, clock, diary, globe, island, nao, ocean, pacific, person, plane, quill, sky, sparkle, sunFace, tally, waterline, mix, CREAM, GOLD, RED } from '/videos/dia-perdido/cast.js';
const { clamp, lerp, inv, ease, tween, keys, hash, at, ell, ink, text, INK, W, H, CX, TAU } = E;
const SKY = '#a9e3ee', GREEN = '#7fc98a';

// ---------- helpers ----------
function curve(c, p, q, r, w, col = INK) { c.beginPath(); c.moveTo(...p); c.quadraticCurveTo(...q, ...r); c.lineWidth = w; c.strokeStyle = col; c.lineCap = 'round'; c.stroke(); }
const pop = (t, a, d = .3) => ease.back(inv(a, a + d, t));
const big = (c, s, x, y, size, k, o = {}) => { if (k > 0) text(c, s, x, y, size, { s: k, fill: GOLD, lw: size * .16, ...o }); };
function tag(c, s, k, y = 150, fill = GOLD, size = 62, x = CX) {
  if (k <= 0) return;
  c.font = `${size}px Lilita`; const w = c.measureText(s).width + 90;
  at(c, x, y, -.03, k * .9, k * .9, () => { c.beginPath(); c.roundRect(-w / 2, -size * .9, w, size * 1.8, size * .9); ink(c, fill, 10); text(c, s, 0, 2, size, { lw: 0, fill: INK }); });
}
function bubble(c, s, x, y, k, o = {}) { // a speech bubble; (tx,ty) is where the tail points
  if (k <= 0) return;
  const { size = 70, tx = x - 80, ty = y + 160, fill = '#fffaf0', col = INK } = o;
  c.font = `${size}px Lilita`; const w = c.measureText(s).width + 110, h = size * 2;
  at(c, x, y, o.rot ?? 0, k, k, () => {
    c.beginPath(); c.moveTo(-w * .12, h / 2 - 4); c.lineTo((tx - x) / k, (ty - y) / k); c.lineTo(w * .1, h / 2 - 4); c.closePath(); ink(c, fill, 10);
    c.beginPath(); c.roundRect(-w / 2, -h / 2, w, h, h / 2); ink(c, fill, 10);
    c.beginPath(); c.rect(-w * .12 + 6, h / 2 - 16, w * .22 - 12, 14); c.fillStyle = fill; c.fill();
    text(c, s, 0, 4, size, { lw: 0, fill: col });
  });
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
function check(c, x, y, r, k) { // a big green tick drawn on
  if (k <= 0) return;
  const a = [x - r, y], b = [x - r * .3, y + r * .7], d = [x + r, y - r * .8];
  c.save(); c.lineCap = c.lineJoin = 'round';
  const seg = (p, q, kk) => { if (kk <= 0) return; c.beginPath(); c.moveTo(...p); c.lineTo(lerp(p[0], q[0], kk), lerp(p[1], q[1], kk)); c.lineWidth = 44; c.strokeStyle = INK; c.stroke(); c.lineWidth = 26; c.strokeStyle = GREEN; c.stroke(); };
  seg(a, b, clamp(k * 2)); seg(b, d, clamp(k * 2 - 1)); c.restore();
}
function arrow(c, x0, y0, x1, y1, k, col = GOLD, w = 26) { // a fat arrow drawn from (x0,y0) towards (x1,y1)
  if (k <= 0) return;
  const x = lerp(x0, x1, k), y = lerp(y0, y1, k), a = Math.atan2(y1 - y0, x1 - x0);
  c.save(); c.lineCap = 'round';
  c.beginPath(); c.moveTo(x0, y0); c.lineTo(x, y); c.lineWidth = w + 16; c.strokeStyle = INK; c.stroke(); c.lineWidth = w; c.strokeStyle = col; c.stroke();
  at(c, x, y, a, 1, 1, () => { c.beginPath(); c.moveTo(w * 1.8, 0); c.lineTo(-w * .6, -w * 1.5); c.lineTo(-w * .6, w * 1.5); c.closePath(); ink(c, col, 8); });
  c.restore();
}
function cabin(c, t) { // the inside of the stern cabin: planks, a lantern, a little window on the sea
  c.fillStyle = '#8a5a3c'; c.fillRect(0, 0, W, H);
  for (let i = 0; i < 14; i++) { c.fillStyle = i % 2 ? '#7f5236' : '#93603f'; c.fillRect(0, i * 140, W, 140); c.fillStyle = 'rgba(52,18,47,.5)'; c.fillRect(0, i * 140, W, 5); }
  c.beginPath(); c.roundRect(700, 170, 280, 220, 110); ink(c, '#7cc8e8', 12);
  c.save(); c.beginPath(); c.roundRect(700, 170, 280, 220, 110); c.clip(); c.fillStyle = '#3aa6c4'; c.fillRect(700, 300 + 6 * Math.sin(t * 2), 280, 100); c.restore();
  E.ell(c, 840, 280, 110, 100); c.lineWidth = 6; c.strokeStyle = INK; c.stroke();
  const sw = .08 * Math.sin(t * 1.8); // swinging lantern
  at(c, 220, 60, sw, 1, 1, () => {
    c.beginPath(); c.moveTo(0, 0); c.lineTo(0, 160); c.lineWidth = 6; c.strokeStyle = INK; c.stroke();
    const g = c.createRadialGradient(0, 230, 10, 0, 230, 260); g.addColorStop(0, 'rgba(255,220,130,.45)'); g.addColorStop(1, 'rgba(255,220,130,0)'); c.fillStyle = g; c.fillRect(-260, -30, 520, 520);
    c.beginPath(); c.roundRect(-44, 160, 88, 130, 16); ink(c, '#ffd88a', 8);
    c.beginPath(); c.moveTo(-54, 160); c.lineTo(0, 120); c.lineTo(54, 160); c.closePath(); ink(c, '#4a3a3a', 7);
  });
}
function hall(c) { // a Spanish hall: warm wall, arches, tiled floor
  c.fillStyle = '#f3dcb4'; c.fillRect(0, 0, W, H);
  for (const x of [180, 540, 900]) { c.beginPath(); c.moveTo(x - 130, 1100); c.lineTo(x - 130, 420); c.arc(x, 420, 130, Math.PI, 0); c.lineTo(x + 130, 1100); ink(c, '#e8c896', 8); }
  c.fillStyle = '#b5683f'; c.fillRect(0, 1100, W, H);
  for (let i = 0; i < 9; i++) for (let j = 0; j < 7; j++) if ((i + j) % 2) { c.fillStyle = '#a35a36'; c.fillRect(i * 120, 1100 + j * 120, 120, 120); }
  c.beginPath(); c.moveTo(0, 1100); c.lineTo(W, 1100); c.lineWidth = 8; c.strokeStyle = INK; c.stroke();
}

export function create(T) {
  const n = s => s.toLowerCase().replace(/[^a-záéíóúñü0-9]/g, '');
  const when = (line, word, edge = 'start', nth = 0) => { // a misspelt cue must fail loudly, not drift
    const w = T.words.filter(x => x.line === line && n(x.w) === word)[nth];
    if (!w) throw new Error(`cue not found: ${line}/${word}`);
    return w[edge];
  };
  const L = Object.fromEntries(T.lines.map(l => [l.id, l])), cut = id => L[id].start - .14;
  const duration = Math.round((L.final.end + 1.7) * 30) / 30;
  const k = {
    primera: when('hook', 'primera'), vuelta0: when('hook', 'vuelta'), volvieron: when('hook', 'volvieron'), dia0: when('hook', 'día'), menos0: when('hook', 'menos'),
    cinco: when('barcos', 'cinco'), barcos: when('barcos', 'barcos'), tres: when('barcos', 'tres'), volvio: when('barcos', 'volvió'), uno: when('barcos', 'uno'), victoria: when('barcos', 'victoria'), elcano: when('barcos', 'elcano'),
    llegan: when('caboverde', 'llegan'), cabo: when('caboverde', 'cabo'), preguntan: when('caboverde', 'preguntan'), que: when('caboverde', 'qué'),
    jueves: when('jueves', 'jueves'), pero: when('jueves', 'pero'), barco: when('jueves', 'barco'), miercoles: when('jueves', 'miércoles'),
    pigafetta: when('pigafetta', 'pigafetta'), apuntado: when('pigafetta', 'apuntado'), todos: when('pigafetta', 'todos'), sin: when('pigafetta', 'sin'), ni: when('pigafetta', 'ni'), uno1: when('pigafetta', 'uno'),
    cronista: when('bisiesto', 'cronista'), martir: when('bisiesto', 'mártir'), preguntaron: when('bisiesto', 'preguntaron'), bisiesto: when('bisiesto', 'bisiesto'), tambien: when('bisiesto', 'sí'), contado: when('bisiesto', 'contado'),
    error: when('error', 'error'), iban: when('error', 'iban'), persiguiendo: when('error', 'persiguiendo'), sol: when('error', 'sol'),
    navegando: when('tarde', 'navegando'), oeste: when('tarde', 'oeste'), cada: when('tarde', 'cada'), amanecer0: when('tarde', 'amanecer'), tarde: when('tarde', 'tarde'),
    dar: when('menos', 'dar'), entera: when('menos', 'entera'), vieron: when('menos', 'vieron'), menos: when('menos', 'menos'), casa: when('menos', 'casa'),
    hoy: when('linea', 'hoy'), linea: when('linea', 'línea'), pacifico: when('linea', 'pacífico'), cruzarla: when('linea', 'cruzarla'), calendario: when('linea', 'calendario'), salta: when('linea', 'salta'), dia1: when('linea', 'día'),
    siglos: when('verne', 'siglos'), julio: when('verne', 'julio'), vuelta1: when('verne', 'vuelta'), phileas: when('verne', 'phileas'), viajo: when('verne', 'viajó'), este: when('verne', 'este'),
    gano: when('final', 'ganó'), apuesta: when('final', 'apuesta'), gracias: when('final', 'gracias'), dia2: when('final', 'día'), tenia: when('final', 'tenía'),
  };

  // 1: the globe, the ship goes all the way round... and comes back one day short
  function hook(c, t) {
    const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#141a3e'); g.addColorStop(1, '#2c2a62'); c.fillStyle = g; c.fillRect(0, 0, W, H);
    for (let i = 0; i < 90; i++) { const r = (1.5 + 3 * hash(i * 7 + 5) ** 3) * (.6 + .4 * Math.sin(t * 2 + i)); ell(c, W * hash(i * 7 + 1), H * hash(i * 7 + 3), r); c.fillStyle = '#fff6dc'; c.fill(); }
    const loop = tween(t, 0, k.volvieron + .1, ease.io);
    const sunA = -1.1 + t * 1.6;
    sunFace(c, CX + Math.cos(sunA) * 440, 760 + Math.sin(sunA) * 470, 70, t, { mood: 'cheeky' });
    globe(c, CX, 760, 360, t, { ship: .04 + .96 * loop, a0: Math.PI / 2 + .1, sunA, home: 'España' });
    tag(c, 'La primera vuelta al mundo', pop(t, k.primera - .25), 150, GOLD, 56);
    const cal = pop(t, k.volvieron + .05, .35);
    calendar(c, 850, 1060, .62 * cal, 'DÍAS', '−1', { rot: .08, bigSize: 150 });
    stamp(c, '¡UN DÍA DE MENOS!', CX, 1240 - 60 * (1 - pop(t, k.menos0 - .15)), pop(t, k.menos0 - .15, .25) * (t > k.menos0 - .15 ? 1 : 0), -.06, 64);
  }

  // 2a: five ships set out
  function barcos(c, t) {
    sky(c, t, { horizon: 1050 }); ocean(c, t, { horizon: 1050 });
    tag(c, '1519: salen de España', pop(t, cut('barcos') + .05), 150, CREAM, 56);
    for (let i = 0; i < 5; i++) {
      const kk = pop(t, k.cinco - .1 + i * .09, .3); if (kk <= 0) continue;
      const x = 150 + i * 195 - (t - cut('barcos')) * 25, y = 900 + (i % 2) * 140;
      nao(c, { x, y, s: .3 * kk, t: t + i, flip: true });
    }
    big(c, '5 barcos', CX, 420, 130, pop(t, k.cinco, .3), { rot: -.04 });
  }
  // 2b: three years later only the Victoria comes back, with Elcano in command
  function vuelta(c, t) {
    sky(c, t, { horizon: 1050, dawn: .25 }); ocean(c, t, { horizon: 1050, dawn: .25 });
    const x = lerp(CX + 120, CX - 10, tween(t, k.tres - .1, L.barcos.end + .4));
    const capt = pop(t, k.elcano - .3, .35);
    nao(c, { x, y: 1170, s: .95, t, flip: true, sails: 1, label: 'VICTORIA', deck: capt > 0 ? () => person(c, { x: 230, y: -150, s: .42 * capt, t, kind: 'elcano', point: tween(t, k.elcano, k.elcano + .3), mood: 'happy', flip: true }) : null });
    waterline(c, x, 1180, 900, t);
    big(c, 'De 5, solo 1', 300, 330, 92, pop(t, k.uno - .1, .3), { rot: -.05 });
    tag(c, 'Tres años después', pop(t, k.tres - .15), 150, CREAM, 54);
    tag(c, 'Nao Victoria', pop(t, k.victoria - .1), 560, GOLD, 58, 720);
    tag(c, 'Elcano, al mando', pop(t, k.elcano - .05), 700, CREAM, 50, 720);
  }

  // 3: back near Africa, they reach Cape Verde and ask what day it is
  function caboverde(c, t) {
    sky(c, t, { horizon: 1000 }); ocean(c, t, { horizon: 1000 });
    island(c, 360, 1010, 1.05, t);
    const x = lerp(1050, 820, tween(t, cut('caboverde'), k.preguntan, ease.out));
    nao(c, { x, y: 1160, s: .55, t, flip: true, crew: 3 });
    waterline(c, x, 1166, 560, t);
    tag(c, 'Cabo Verde · julio de 1522', pop(t, k.cabo - .2), 150, GOLD, 52);
    bubble(c, '¿Qué día es?', 640, 470, pop(t, k.que - .2, .3), { tx: 800, ty: 760, size: 76 });
  }

  // 4a: "Thursday", they say on land
  function jueves(c, t) {
    sky(c, t, { horizon: 1000 }); ocean(c, t, { horizon: 1000 });
    c.fillStyle = '#f0d49a'; c.beginPath(); c.moveTo(0, 1000); c.quadraticCurveTo(500, 960, W, 1080); c.lineTo(W, H); c.lineTo(0, H); c.closePath(); ink(c, '#f0d49a', 8);
    for (const [px, ph] of [[120, 520], [930, 460]]) { curve(c, [px, 1060], [px + 20, 1060 - ph / 2], [px - 10, 1060 - ph], 26); curve(c, [px, 1060], [px + 20, 1060 - ph / 2], [px - 10, 1060 - ph], 13, '#a8764a'); for (let i = 0; i < 5; i++) { const a = -Math.PI + i / 4 * Math.PI; curve(c, [px - 10, 1060 - ph], [px - 10 + Math.cos(a) * 80, 1060 - ph - 50], [px - 10 + Math.cos(a) * 140, 1060 - ph + 50], 18, '#5aa060'); } }
    person(c, { x: 420, y: 1290, s: 1.05, t, kind: 'islander', shout: tween(t, k.jueves - .3, k.jueves), mood: t > k.jueves - .1 && t < k.pero ? 'shout' : 'happy', look: .4 });
    bubble(c, '¡JUEVES!', 700, 430, pop(t, k.jueves - .1, .3), { tx: 520, ty: 640, size: 110, fill: '#d8f2c8', rot: .04 });
    tag(c, 'En tierra', pop(t, cut('jueves') + .05), 150, GREEN, 54);
  }
  // 4b: but on board it was Wednesday
  function abordo(c, t) {
    sky(c, t, { horizon: 1050 }); ocean(c, t, { horizon: 1050 });
    nao(c, { x: CX + 40, y: 1250, s: .9, t, flip: true, crew: 4, faces: ['wow', 'wow', 'wow', 'wow'] });
    waterline(c, CX + 40, 1256, 1000, t);
    calendar(c, 290, 420, .78, 'TIERRA', 'JUEVES', { rot: -.06, bigSize: 62, head: '#4f9a5c' });
    calendar(c, 790, 420, .78 * pop(t, k.miercoles - .15, .35), 'BARCO', 'MIÉRCOLES', { rot: .06, bigSize: 50, head: '#4f6fb0' });
    big(c, 'vs', CX, 440, 110, pop(t, k.miercoles + .2, .3), { fill: CREAM });
    tag(c, 'A bordo', pop(t, k.barco - .2), 150, SKY, 54);
  }

  // 5: Pigafetta had written down every single day
  function pigafetta(c, t) {
    cabin(c, t);
    person(c, { x: 300, y: 1250, s: 1.1, t, kind: 'pigafetta', write: 1, look: .5, mood: t > k.sin ? 'happy' : 'neutral', prop: h => quill(c, h, t) });
    E.ell(c, 0, 0, 0); c.beginPath(); c.roundRect(-40, 1000, W + 80, 40, 10); ink(c, '#6d4230', 9); // desk top
    c.beginPath(); c.rect(-40, 1040, W + 80, 300); ink(c, '#5a3626', 9);
    const days = ['lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado', 'domingo'];
    const flip = Math.floor(clamp((t - k.apuntado) / .32, 0, 9)); // pages turn on the words
    const shown = Math.min(7, Math.floor((t - cut('pigafetta')) / .3) + 1 + flip);
    diary(c, 700, 840, .82, { left: days.slice(0, 7), right: [], crossed: Math.min(7, shown), rot: -.05, title: '' });
    if (t > k.apuntado) at(c, 700, 840, -.05, .82, .82, () => { // the right page fills up, then the turned page shows that day
      const page = ['lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado', 'domingo'];
      for (let i = 0; i < Math.min(7, flip); i++) text(c, page[i], 158, -140 + i * 52, 38, { fill: INK, lw: 0 });
    });
    tag(c, 'Pigafetta, día a día', pop(t, k.pigafetta - .1), 150, GOLD, 56);
    big(c, '¡Ni uno sin apuntar!', CX, 330, 72, pop(t, k.ni - .1, .3), { fill: CREAM, rot: -.03 });
    tag(c, 'El piloto Albo también: miércoles', pop(t, k.uno1 + .05), 470, SKY, 46);
  }

  // 6: in Spain, the chronicler asks about the leap year; they had counted it
  function bisiesto(c, t) {
    hall(c);
    person(c, { x: 820, y: 1260, s: 1.02, t, kind: 'martyr', mood: t < k.tambien ? 'grumpy' : 'wow', point: tween(t, k.preguntaron - .2, k.preguntaron + .2) * (1 - tween(t, k.tambien, k.tambien + .3)), look: -.6, flip: true });
    const yes = tween(t, k.tambien - .1, k.tambien + .2);
    person(c, { x: 200, y: 1260, s: .86, t, kind: 'sailor', look: .5, nod: yes, cheer: yes * .7, mood: yes > .3 ? 'happy' : 'neutral' });
    person(c, { x: 420, y: 1290, s: .9, t: t + .7, kind: 'pigafetta', look: .5, hold: 1, nod: yes, mood: yes > .3 ? 'happy' : 'neutral' });
    const cal = pop(t, k.bisiesto - .2, .35);
    calendar(c, 470, 560, .9 * cal, 'FEB 1520', '29', { rot: -.05, bigSize: 170 });
    check(c, 640, 600, 80, tween(t, k.tambien, k.contado + .1));
    tag(c, 'Según el cronista Pedro Mártir', pop(t, k.cronista - .2), 150, CREAM, 50);
    tag(c, '¿Y el año bisiesto?', pop(t, k.bisiesto - .2) * (1 - tween(t, k.tambien - .1, k.tambien + .1)), 290, GOLD, 52);
    tag(c, '¡Contado!', pop(t, k.tambien), 290, GREEN, 60);
  }

  // 7a: it was not a mistake
  function error(c, t) {
    cabin(c, t);
    diary(c, CX, 760, 1.25, { left: ['lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado', 'domingo'], right: ['lunes', 'martes', 'miércoles'], crossed: 7, hi: 2, rot: -.04 });
    stamp(c, '¡NO ERA UN ERROR!', CX, 1120, pop(t, k.error - .15, .25), -.1, 76, '#2f8a4a');
  }
  // 7b: they were chasing the sun westwards
  function persigue(c, t) {
    const u = t - k.iban;
    sky(c, t, { horizon: 1080, dawn: .15 }); ocean(c, t, { horizon: 1080 });
    const sx = lerp(760, 300, tween(t, k.iban - .2, L.error.end + .6));
    sunFace(c, sx, 450 + 10 * Math.sin(t * 14), 120, t, { legs: 1, look: -1, mood: 'cheeky' });
    nao(c, { x: 700 - 40 * tween(t, k.iban, L.error.end + .6), y: 1250, s: .85, t, flip: true, crew: 3 });
    waterline(c, 700, 1256, 1100, t);
    arrow(c, 980, 760, 120, 760, tween(t, k.persiguiendo - .2, k.sol + .2), CREAM);
    tag(c, 'Hacia el OESTE', pop(t, k.iban - .1), 150, CREAM, 62);
    void u;
  }

  // 8: going west, every sunrise came a little later
  function tarde(c, t) {
    const per = 1.05, t0 = cut('tarde') + .2, ci = Math.max(0, Math.floor((t - t0) / per)), ph = Math.max(0, (t - t0) / per - ci);
    const rise = ease.out(clamp(ph * 1.4));
    sky(c, t, { horizon: 1080, dawn: 1 - .6 * rise, night: .45 * (1 - rise) });
    sunFace(c, 840, lerp(1180, 760, rise), 110, t, { mood: 'happy', look: -1 });
    ocean(c, t, { horizon: 1080, dawn: .6, night: .3 * (1 - rise) });
    nao(c, { x: 360, y: 1250, s: .7, t, flip: true, crew: 2 });
    waterline(c, 360, 1256, 900, t);
    const mins = 4 * Math.min(ci, 6) + 4 * tween(ph, .6, .9);
    at(c, 250, 470, 0, pop(t, k.cada - .2), pop(t, k.cada - .2), () => clock(c, 0, 0, 130, mins));
    tag(c, 'Hacia el oeste', pop(t, k.oeste - .2), 150, CREAM, 56);
    tag(c, 'Amanecer: cada vez más tarde', pop(t, k.amanecer0 - .1), 290, GOLD, 46);
    big(c, '+4 min por grado', 640, 640, 64, pop(t, k.tarde - .05, .3), { fill: CREAM, rot: -.04 });
  }

  // 9: once round the world: one sunrise fewer than at home
  function menos(c, t) {
    c.fillStyle = '#2c2a62'; c.fillRect(0, 0, W, H);
    for (let i = 0; i < 70; i++) { const r = 1.5 + 3 * hash(i * 7 + 5) ** 3; ell(c, W * hash(i * 7 + 1), H * hash(i * 7 + 3), r); c.fillStyle = '#fff6dc'; c.fill(); }
    const p = tween(t, cut('menos'), k.menos, ease.io);
    tally(c, CX, 280, 'En casa', 7 * p, 7, { col: '#4f9a5c', t });
    tally(c, CX, 530, 'En el barco', 6 * p, 7, { col: '#4f6fb0', t, missing: pop(t, k.menos - .1) });
    globe(c, CX, 1040, 200, t, { ship: .03 + .97 * tween(t, k.dar - .2, k.entera + .4), a0: Math.PI / 2 + .1, sunA: t * 2.4, home: '' });
    stamp(c, '−1 amanecer', CX, 735, pop(t, k.menos, .25), -.08, 70);
    tag(c, 'Ilustrativo: 3 años, 1 amanecer de diferencia', pop(t, k.casa - .2), 1300, CREAM, 32);
  }

  // 10: today, the date line in the Pacific
  function linea(c, t) {
    pacific(c, t, { line: tween(t, k.linea - .2, k.linea + .4) });
    tag(c, 'Hoy: la línea de cambio de fecha', pop(t, k.hoy - .1), 150, GOLD, 50);
    const px = lerp(1150, -250, tween(t, k.cruzarla - .7, k.salta + .3, ease.io));
    plane(c, { x: px, y: 560, s: .9, t });
    const dropK = tween(t, k.salta - .05, k.salta + .45, ease.in);
    calendar(c, 790, 1060, .7 * pop(t, k.calendario - .25, .35), 'HOY', 'LUNES', { drop: dropK, under: ['MAÑANA', 'MARTES'], rot: .05, bigSize: 72 });
    tag(c, 'Hacia el oeste: +1 día', pop(t, k.salta + .2), 290, CREAM, 46);
    text(c, '180°', 640, 1230, 44, { fill: CREAM, lw: 8, s: pop(t, k.pacifico) });
  }

  // 11: Jules Verne turned it around: Phileas Fogg went east
  function verne(c, t) {
    c.fillStyle = '#f3e2c4'; c.fillRect(0, 0, W, H);
    for (let i = 0; i < 8; i++) { c.fillStyle = i % 2 ? '#ecd5ae' : '#f3e2c4'; c.fillRect(i * 140, 0, 140, 1100); }
    c.fillStyle = '#8a5a3c'; c.fillRect(0, 1100, W, H); c.beginPath(); c.moveTo(0, 1100); c.lineTo(W, 1100); c.lineWidth = 8; c.strokeStyle = INK; c.stroke();
    const fk = pop(t, k.julio - .1, .35);
    person(c, { x: 790, y: 1270, s: 1.05 * Math.max(.001, fk), t, kind: 'fogg', mood: 'happy', look: -.4, point: tween(t, k.este - .4, k.este) });
    // the novel, as a plain book with our own cover
    const bk = pop(t, cut('verne') + .05, .35);
    if (bk > 0) at(c, 300, 560, -.08, bk, bk, () => {
      c.beginPath(); c.roundRect(-170, -230, 340, 460, 18); ink(c, '#4f6fb0', 10);
      c.beginPath(); c.roundRect(-140, -200, 280, 400, 10); c.lineWidth = 5; c.strokeStyle = GOLD; c.stroke();
      text(c, 'La vuelta', 0, -110, 52, { fill: CREAM, lw: 8 }); text(c, 'al mundo', 0, -50, 52, { fill: CREAM, lw: 8 }); text(c, 'en 80 días', 0, 10, 52, { fill: GOLD, lw: 8 });
      E.ell(c, 0, 110, 60); ink(c, '#7cc8e8', 6); E.ell(c, 0, 110, 60, 22); c.lineWidth = 4; c.strokeStyle = INK; c.stroke();
    });
    tag(c, 'Siglos después...', pop(t, cut('verne') + .1) * (1 - tween(t, k.julio - .25, k.julio - .1)), 150, CREAM, 56);
    tag(c, 'Julio Verne', pop(t, k.julio - .15), 150, GOLD, 58);
    tag(c, 'Phileas Fogg', pop(t, k.phileas - .1), 1000, CREAM, 50, 760);
    // east: an arrow round a little globe, the other way
    const ek = tween(t, k.viajo - .2, k.este + .4);
    if (ek > 0) {
      globe(c, 300, 1040, 150, t, { a0: Math.PI / 2 });
      c.beginPath(); c.arc(300, 1040, 200, Math.PI * .5, Math.PI * .5 - TAU * .8 * ek, true); c.lineWidth = 40; c.strokeStyle = INK; c.stroke(); c.lineWidth = 24; c.strokeStyle = GOLD; c.stroke();
      const a = Math.PI * .5 - TAU * .8 * ek; at(c, 300 + Math.cos(a) * 200, 1040 + Math.sin(a) * 200, a - Math.PI / 2, 1, 1, () => { c.beginPath(); c.moveTo(0, -40); c.lineTo(-30, 16); c.lineTo(30, 16); c.closePath(); ink(c, GOLD, 8); });
      tag(c, 'Hacia el ESTE', pop(t, k.este - .1), 290, SKY, 60);
    }
  }

  // 12: and he won his bet thanks to a day he did not know he had
  function final(c, t) {
    c.fillStyle = '#f3e2c4'; c.fillRect(0, 0, W, H);
    for (let i = 0; i < 8; i++) { c.fillStyle = i % 2 ? '#ecd5ae' : '#f3e2c4'; c.fillRect(i * 140, 0, 140, 1100); }
    c.fillStyle = '#8a5a3c'; c.fillRect(0, 1100, W, H); c.beginPath(); c.moveTo(0, 1100); c.lineTo(W, 1100); c.lineWidth = 8; c.strokeStyle = INK; c.stroke();
    const ch = tween(t, k.gano - .1, k.gano + .3);
    person(c, { x: 620, y: 1290, s: 1.08, t, kind: 'fogg', mood: ch > .3 ? 'wow' : 'happy', cheer: ch, look: -.2 });
    sparkles(c, 620, 700, 360, t, k.gano, 12);
    big(c, '¡APUESTA GANADA!', CX, 300, 96, pop(t, k.apuesta - .05, .3), { rot: -.04 });
    calendar(c, 240, 720, .7 * pop(t, k.dia2 - .2, .35), 'FOGG', '+1 día', { rot: -.07, bigSize: 84, head: '#4f9a5c' });
    const end = pop(t, L.final.end + .25, .4);
    tag(c, 'Hacia el oeste: −1 · hacia el este: +1', end, 470, CREAM, 42);
  }

  const shots = [
    ['hook', 0, hook],
    ['barcos', cut('barcos'), barcos], ['barcos: vuelta', k.tres - .2, vuelta],
    ['caboverde', cut('caboverde'), caboverde],
    ['jueves', cut('jueves'), jueves], ['jueves: a bordo', k.pero - .15, abordo],
    ['pigafetta', cut('pigafetta'), pigafetta],
    ['bisiesto', cut('bisiesto'), bisiesto],
    ['error', cut('error'), error], ['error: sol', k.iban - .25, persigue],
    ['tarde', cut('tarde'), tarde],
    ['menos', cut('menos'), menos],
    ['linea', cut('linea'), linea],
    ['verne', cut('verne'), verne],
    ['final', cut('final'), final],
  ];
  const cue = (t, sfx, gain = 1, o = {}) => ({ t: +Math.max(0, t).toFixed(3), sfx, gain, ...o });
  const cues = [
    cue(k.primera - .25, 'pop', .5), cue(.2, 'whoosh', .5, { pitch: 1.2 }), cue(k.volvieron + .05, 'snap', .6), cue(k.menos0 - .15, 'sting', .8), cue(k.menos0 - .1, 'thud', .7),
    cue(cut('barcos') + .05, 'pop', .4), ...[0, 1, 2, 3, 4].map(i => cue(k.cinco - .1 + i * .09, 'pop', .45, { pitch: 1 + i * .1 })), cue(k.tres - .2, 'whoosh', .6), cue(k.uno - .1, 'clonk', .6), cue(k.victoria - .1, 'pop', .5), cue(k.elcano - .05, 'pop', .4, { pitch: 1.2 }),
    cue(cut('caboverde'), 'whoosh', .4), cue(k.cabo - .2, 'pop', .5), cue(k.que - .2, 'boing', .5, { pitch: 1.1 }),
    cue(k.jueves - .1, 'pop', .8, { pitch: .9 }), cue(k.pero - .15, 'whoosh', .5), cue(k.miercoles - .15, 'snap', .7), cue(k.miercoles + .2, 'sting', .6),
    cue(k.pigafetta - .1, 'pop', .5), ...[0, 1, 2, 3, 4, 5, 6].map(i => cue(k.apuntado + i * .32, 'tap', .35, { pitch: 1 + i * .06 })), cue(k.ni - .1, 'pop', .5), cue(k.uno1 + .1, 'pop', .4, { pitch: 1.2 }),
    cue(k.cronista - .2, 'pop', .4), cue(k.bisiesto - .2, 'boing', .5), cue(k.tambien, 'slide_up', .6), cue(k.contado, 'shimmer', .7),
    cue(k.error - .15, 'thud', .9), cue(k.iban - .25, 'whoosh', .6), ...[0, 1, 2, 3, 4].map(i => cue(k.iban + i * .22, 'tap', .3, { pitch: 1.5 })),
    cue(k.oeste - .2, 'pop', .4), ...[0, 1, 2, 3].map(i => cue(cut('tarde') + .2 + i * 1.05 + .3, 'shimmer', .3, { pitch: 1 + i * .05 })), cue(k.tarde - .05, 'pop', .5),
    cue(k.dar - .2, 'whoosh', .4), cue(k.menos, 'thud', .8), cue(k.menos + .05, 'sting', .6), cue(k.casa - .2, 'pop', .3),
    cue(k.hoy - .1, 'pop', .5), cue(k.linea - .2, 'slide_up', .4), cue(k.cruzarla - .7, 'jet', .7), cue(k.salta - .05, 'snap', .7), cue(k.salta + .2, 'pop', .5),
    cue(cut('verne') + .05, 'pop', .5), cue(k.julio - .15, 'pop', .4), cue(k.phileas - .3, 'boing', .5), cue(k.viajo - .2, 'whoosh', .5), cue(k.este - .1, 'pop', .5),
    cue(k.gano - .1, 'laugh_bubbles', .5), cue(k.apuesta - .05, 'sting', .7), cue(k.dia2 - .2, 'pop', .5), cue(L.final.end + .25, 'shimmer', .6),
  ].sort((a, b) => a.t - b.t);
  const music = { bpm: 100, sections: [{ t: 0, mood: 'sneaky' }, { t: cut('barcos'), mood: 'walk' }, { t: cut('caboverde'), mood: 'sneaky' }, { t: k.pero - .15, mood: 'danger' },
    { t: cut('pigafetta'), mood: 'sneaky' }, { t: cut('error'), mood: 'warm' }, { t: cut('linea'), mood: 'walk' }, { t: cut('verne'), mood: 'warm' }] };
  return { duration, shots, cues, music };
}
