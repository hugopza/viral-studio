// "Llamaron a Papá Noel y contestó un coronel": choreography. Every action is keyed to a spoken word from timing.json.
// Cold War is only a backdrop: a map with blips and a radar scope, no weapons. The digit swap illustrates «una llamada equivocada»;
// nobody knows whether the caller or the newspaper got the number wrong, and the shot says so with a «?» on both sides.
import * as E from '/src/stage/engine.js';
import { CREAM, GOLD, RED, GREEN, SANTA, FUR, GLASS, adPaper, backdrop, bubbleSay, deskPhone, desk, frontPage, garland, glassMap, hall, homeCorner, line, mapPt, night,
  opsRoom, oval, person, radarScope, rays, receiver, rooftops, rotary, santaHead, sleighSketch, smallHand, snow, sparkle, star, team, box } from '/videos/norad-santa/cast.js';
const { clamp, lerp, inv, ease, tween, hash, at, ell, ink, text, INK, W, H, CX, TAU } = E;

// ---------- helpers (same vocabulary as videos 5-9) ----------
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
const qmark = (c, x, y, k, col = GOLD, size = 140) => { if (k > 0) text(c, '?', x, y, size, { s: k, fill: col, lw: size * .16, rot: .12 * Math.sin(x) }); };
// A bubble holding a tiny Santa and a question mark (the caller's question, shown without words so the cover text does not repeat it)
function santaBubble(c, x, y, k, tx, ty, t) {
  if (k <= 0) return;
  bubbleSay(c, x, y, k, ['      '], tx, ty, { size: 150 });
  at(c, x, y, 0, k, k, () => { santaHead(c, -60, 20, .62, { t, look: .3 }); text(c, '?', 110, 10, 150, { fill: RED, lw: 0 }); });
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
    llamaron: when('hook', 'llamaron'), noel0: when('hook', 'noel'), contesto0: when('hook', 'contestó'), coronel0: when('hook', 'coronel'),
    guerra: when('guerra', 'guerra'), aqui: when('guerra', 'aquí'), vigilaba: when('guerra', 'vigilaba'), cielo: when('guerra', 'cielo'), ataque: when('guerra', 'ataque'),
    suena: when('llamada', 'suena'), telefono1: when('llamada', 'teléfono'), harry: when('llamada', 'harry'), vocecita: when('llamada', 'vocecita'), eres: when('llamada', 'eres'), noel1: when('llamada', 'noel'),
    numero2: when('anuncio', 'número'), anuncio2: when('anuncio', 'anuncio'), periodico2: when('anuncio', 'periódico'), llama: when('anuncio', 'llama'),
    avisaba: when('aviso', 'avisaba'), marca: when('aviso', 'marca'), numero3: when('aviso', 'número'),
    sabe: when('duda', 'sabe'), quien: when('duda', 'quién'), fallo: when('duda', 'falló'), quien2: when('duda', 'quien'), marco: when('duda', 'marcó'), periodico4: when('duda', 'periódico'),
    segun: when('respuesta', 'según'), prensa5: when('respuesta', 'prensa'), contesto5: when('respuesta', 'contestó'), preocupaba: when('respuesta', 'preocupaba'), polo: when('respuesta', 'polo'), no5: when('respuesta', 'no'), noel5: when('respuesta', 'noel'),
    navidad: when('trineo', 'navidad'), dibujo: when('trineo', 'dibujó'), trineo: when('trineo', 'trineo'), mapa: when('trineo', 'mapa'), aviones: when('trineo', 'aviones'),
    borrarlo: when('dejalo', 'borrarlo'), pero: when('dejalo', 'pero'), dijo: when('dejalo', 'dijo'), dejalo: when('dejalo', 'déjalo'),
    avisaron: when('prensa', 'avisaron'), prensa7: when('prensa', 'prensa'), noel7: when('prensa', 'noel'), escolta: when('prensa', 'escolta'),
    siguiente: when('hoy', 'siguiente'), repitieron: when('hoy', 'repitieron'), hoy: when('hoy', 'hoy'), norad: when('hoy', 'norad'), nochebuena: when('hoy', 'nochebuena'),
    mil: when('voluntarios', 'mil'), voluntarios: when('voluntarios', 'voluntarios'), telefono8: when('voluntarios', 'teléfono'), tambien: when('voluntarios', 'también'), espanol: when('voluntarios', 'español'),
    equivocaron: when('final', 'equivocaron'), numero9: when('final', 'número'), acertaron: when('final', 'acertaron'),
  };
  const rings = []; // a bell trill: fast high clonks
  const ring = (t0, d) => { for (let x = t0; x < t0 + d; x += .055) rings.push(x); };

  // 1: they called Santa... and a colonel answered
  ring(0, .5); ring(.75, .5);
  function hook(c, t) {
    opsRoom(c, t);
    glassMap(c, CX, 330, 760, 360, t, { poleLabel: '' });
    const up = tween(t, k.contesto0 - .25, k.contesto0 + .1, ease.out);
    person(c, { x: 620, y: 1420, s: 1.05, t, kind: 'colonel', legs: false, phone: up, mood: up > .5 ? 'wow' : 'stern', look: up > .5 ? -.4 : -.8, lookY: up > .5 ? 0 : 1 });
    desk(c, CX, 1110, 900);
    const ringing = t < k.contesto0 - .2 ? 1 : 0;
    deskPhone(c, 270, 1090, .85, { t, ring: ringing, lifted: up });
    santaBubble(c, 290, 640, pop(t, k.llamaron - .05, .3), 270, 900, t);
    tag(c, '1955', pop(t, .05, .3), 140, CREAM, 70);
    big(c, '¡UN CORONEL!', 760, 560, 90, pop(t, k.coronel0 - .05, .3), { rot: -.06 });
  }

  // 2: Cold War. Here they watched the sky in case an attack came
  function guerra(c, t) {
    opsRoom(c, t);
    const alert = t > k.ataque ? .5 + .5 * Math.sin((t - k.ataque) * 10) : 0;
    glassMap(c, CX, 640, 920, 660, t, { pole: 0 });
    radarScope(c, 170, 1110, 110, t);
    for (const [x, kind, ph] of [[470, 'airman', 0], [800, 'officer', 1]]) person(c, { x, y: 1460, s: .72, t: t + ph, kind, legs: false, mood: 'neutral', look: -.2, lookY: -1 });
    desk(c, 640, 1160, 720, { col: '#5a5a72', top: '#7a7a92' });
    tag(c, 'Guerra Fría', pop(t, k.guerra - .1), 140, CREAM, 66);
    big(c, 'vigilaban el cielo', CX, 260, 64, pop(t, k.vigilaba - .05, .3), { fill: GLASS, rot: -.04 });
    if (alert > 0) { c.save(); c.globalAlpha = .25 * alert; c.fillStyle = '#ff5050'; c.fillRect(0, 0, W, H); c.restore(); }
    for (const lx of [80, 1000]) oval(c, lx, 330, 30, 30, t > k.ataque ? (alert > .5 ? '#ff5a5a' : '#8a2a2a') : '#5a3a3a', 7);
  }

  // 3: the colonel's phone rings. A little voice: are you Santa?
  ring(k.suena - .05, .5); ring(k.suena + .7, .5);
  function llamada(c, t) {
    opsRoom(c, t, { lamp: 1 });
    const up = tween(t, k.harry, k.harry + .35, ease.out), ringing = t < k.harry ? 1 : 0;
    person(c, { x: 640, y: 1610, s: 1.35, t, kind: 'colonel', legs: false, phone: up, mood: t > k.noel1 ? 'wow' : t > k.vocecita ? 'puzzled' : 'stern', look: up > .5 ? -.3 : -.8, lookY: up > .5 ? 0 : 1 });
    desk(c, CX, 1170, 1100);
    deskPhone(c, 230, 1150, 1.0, { t, ring: ringing, lifted: up });
    tag(c, 'Coronel Harry Shoup', pop(t, k.harry - .1), 140, CREAM, 58);
    text(c, '(dibujo, no retrato)', CX, 230, 34, { fill: CREAM, lw: 8, s: pop(t, k.harry + .1, .3) });
    bubbleSay(c, 330, 520, pop(t, k.eres - .1, .3), ['¿Eres', 'Papá Noel?'], 470, 760, { size: 70 });
    if (t > k.vocecita - .1 && t < k.eres) text(c, '…', 330, 520, 120, { fill: CREAM, s: pop(t, k.vocecita - .1, .3) });
  }

  // 4: the number came from a newspaper ad: call Santa!
  function anuncio(c, t) {
    backdrop(c, '#f7d9a8', '#eeb98a'); rays(c, CX, 820, t, 'rgba(255,255,255,.22)');
    const inK = tween(t, cut('anuncio'), cut('anuncio') + .35, ease.out);
    const glow = t > k.numero2 ? .5 + .5 * Math.sin((t - k.numero2) * 7) : 0;
    adPaper(c, CX, lerp(1100, 820, inK), .92, { t, rot: lerp(.1, -.03, inK) });
    if (glow > 0 && t < k.llama) { c.save(); c.globalAlpha = .6 * glow; c.lineWidth = 14; c.strokeStyle = GOLD; c.beginPath(); c.roundRect(CX - 262, 820 + 210 * .92 - 70, 524, 140, 30); c.stroke(); c.restore(); }
    tag(c, 'Unos grandes almacenes', pop(t, k.anuncio2 - .1), 140, CREAM, 54);
    text(c, '(anuncio y número inventados)', CX, 238, 32, { fill: INK, lw: 0, s: pop(t, k.periodico2, .3) });
    if (t > k.llama) sparkles(c, CX, 420, 320, t, k.llama, 10);
  }

  // 5: and the ad even warned: dial the right number!
  function aviso(c, t) {
    backdrop(c, '#c88a5a', '#a86d3a');
    const z = tween(t, cut('aviso'), k.avisaba, ease.io), s = lerp(.92, 1.45, z), y = lerp(820, 330, z);
    adPaper(c, CX, y, s, { t, fine: tween(t, k.avisaba, k.avisaba + .3), rot: lerp(-.03, 0, z) });
    const fy = y + 336 * s;
    const pk = pop(t, cut('aviso') + .1, .35), dial = .8 * Math.max(0, Math.sin((t - k.marca) * 2.4)) * (t > k.marca ? 1 : 0);
    if (pk > 0) at(c, 0, (1 - pk) * 500, 0, 1, 1, () => { deskPhone(c, 640, 1260, 1.05, { t, dial }); smallHand(c, 790 - 40 * dial, 1220 - 20 * dial, .95, -.6); });
    arrow(c, [160, fy + 300], [210, fy + 40], tween(t, k.marca - .1, k.marca + .2), GOLD);
    stamp(c, '¡MARCA BIEN!', 330, fy + 190, pop(t, k.marca - .05, .25), -.08, 70, RED);
  }

  // 6: to this day nobody knows who got it wrong: the caller... or the newspaper
  function duda(c, t) {
    backdrop(c, '#3a3560', '#5a4a7a'); rays(c, CX, 700, t, 'rgba(255,240,200,.06)');
    const ka = pop(t, cut('duda') + .05, .35), kb = pop(t, k.quien2 - .2, .35), kc = pop(t, k.periodico4 - .25, .35);
    tag(c, '¿Quién falló?', pop(t, k.quien - .1), 140, GOLD, 64);
    // panel A: the caller dials (a small hand only)
    if (ka > 0) at(c, 0, 0, 0, 1, 1, () => {
      c.save(); c.globalAlpha = clamp(ka);
      box(c, 60, 250, 960, 500, 40, '#2f6a8a', 10);
      text(c, '¿quien marcó?', 300, 320, 50, { fill: CREAM, lw: 9 });
      const turn = .9 * Math.max(0, Math.sin((t - cut('duda')) * 2.2));
      rotary(c, 330, 540, .95, turn);
      smallHand(c, 470 - 60 * turn, 640 - 30 * turn, .9, -.5);
      qmark(c, 820, 520, kb, GOLD, 170);
      c.restore();
    });
    // panel B: the newspaper's number, two digits trading places
    if (kc > 0) at(c, 0, 0, 0, 1, 1, () => {
      c.save(); c.globalAlpha = clamp(kc);
      box(c, 60, 790, 960, 460, 40, '#7a2f3a', 10);
      text(c, '¿o el periódico?', 330, 860, 50, { fill: CREAM, lw: 9 });
      at(c, 470, 1060, 0, 1, 1, () => {
        box(c, -300, -90, 600, 180, 20, '#f4ecd6', 8);
        const sw = .5 - .5 * Math.cos(Math.max(0, t - k.periodico4) * 3.2);
        // invented number 55-1955; the 9 and the middle 5 trade places (55-1595)
        c.font = '110px Lilita';
        const parts = ['55-1', '9', '5', '5'], ws = parts.map(p => c.measureText(p).width), x0 = -ws.reduce((a, b) => a + b) / 2;
        const xs = parts.map((_, i) => x0 + ws.slice(0, i).reduce((a, b) => a + b, 0) + ws[i] / 2);
        text(c, parts[0], xs[0], 6, 110, { fill: INK, lw: 0 });
        text(c, parts[3], xs[3], 6, 110, { fill: INK, lw: 0 });
        text(c, '9', lerp(xs[1], xs[2], sw), 6 - 60 * Math.sin(sw * Math.PI), 110, { fill: RED, lw: 0 });
        text(c, '5', lerp(xs[2], xs[1], sw), 6 + 60 * Math.sin(sw * Math.PI), 110, { fill: RED, lw: 0 });
      });
      qmark(c, 900, 1030, kc, GOLD, 170);
      c.restore();
    });
  }

  // 7: according to the press, the colonel said that what worried him from the North Pole... was not Santa
  function respuesta(c, t) {
    opsRoom(c, t);
    const mx = CX, my = 560, mw = 900, mh = 620;
    glassMap(c, mx, my, mw, mh, t, { pole: tween(t, k.polo - .1, k.polo + .3), poleLabel: 'Polo Norte' });
    const P = (u, v) => mapPt(mx, my + mh * .06, mw * .92, mh * .86, u, v), [px, py] = P(50, 1);
    // what he watched for: unknown dots coming from the north (just dots, no weapons)
    const wk = tween(t, k.preocupaba - .1, k.preocupaba + .3);
    if (wk > 0) for (let i = 0; i < 3; i++) { const u = 36 + i * 14, v = 6 + 10 * ((t - k.preocupaba) * .25 % 1) + i * 3, [bx, by] = P(u, v), bl = .5 + .5 * Math.sin(t * 9 + i); oval(c, bx, by, 13 * wk, 13 * wk, `rgba(255,${90 + 60 * bl},90,1)`, 4); }
    person(c, { x: 800, y: 1560, s: 1.05, t, kind: 'colonel', legs: false, phone: 1, mood: t > k.noel5 - .2 ? 'wink' : 'stern', look: -.6, lookY: -.6 });
    desk(c, 760, 1230, 600);
    tag(c, 'Según la prensa, 1955', pop(t, k.segun - .1), 140, CREAM, 56);
    arrow(c, [640, 980], [px + 20, py + 70], tween(t, k.polo - .3, k.polo, ease.out), GOLD);
    // Santa is not the worry: a smiling Santa by the pole, waved through with a check
    const sk = pop(t, k.noel5 - .3, .35);
    if (sk > 0) at(c, px - 250, py + 150, 0, sk, sk, () => { oval(c, 0, 0, 105, 105, '#fffaf0', 9); santaHead(c, 0, 10, .55, { t, look: .3 }); });
    if (sk > 0) at(c, px - 170, py + 80, 0, sk, sk, () => { ell(c, 0, 0, 40); ink(c, GREEN, 8); line(c, [[-18, 2], [-4, 16], [20, -14]], 12, '#fff'); });
    big(c, '¡no era Papá Noel!', 310, 1020, 70, pop(t, k.no5 - .05, .3), { fill: GOLD, rot: -.05 });
  }

  // 8: that Christmas, someone drew a sleigh on the map where they tracked aircraft
  const SK = [36, 42]; // map coords (Canada) where the sketch is drawn
  function trineo(c, t) {
    opsRoom(c, t);
    snowWindow(c, t);
    const mx = CX, my = 700, mw = 1000, mh = 780;
    glassMap(c, mx, my, mw, mh, t, { poleLabel: 'Polo Norte' });
    const [sx, sy] = mapPt(mx, my + mh * .06, mw * .92, mh * .86, ...SK);
    const dk = tween(t, k.dibujo - .1, k.trineo + .7, x => x);
    sleighSketch(c, sx, sy, 1.4, dk);
    // the airman's arm reaches in from the bottom-left with a marker
    const tip = [sx - 80 + 330 * dk, sy - 50 + 40 * Math.sin(dk * 20)];
    person(c, { x: tip[0] - 250, y: tip[1] + 690, s: .95, t, kind: 'airman', legs: false, marker: 1, mood: 'happy', look: .6, lookY: -.6 });
    tag(c, 'Navidad de 1955', pop(t, k.navidad - .1), 140, CREAM, 60);
    big(c, 'el mapa de los aviones', CX, 1220, 54, pop(t, k.mapa - .05, .3), { fill: GLASS, rot: -.03 });
  }
  function snowWindow(c, t) { /* the ops room has no window; snow is kept for the night shots */ }

  // 9: they were going to wipe it off. But the colonel said: leave it there!
  function dejalo(c, t) {
    opsRoom(c, t);
    const mx = CX, my = 700, mw = 940, mh = 640;
    glassMap(c, mx, my, mw, mh, t, { poleLabel: '' });
    const [sx, sy] = mapPt(mx, my + mh * .06, mw * .92, mh * .86, ...SK);
    sleighSketch(c, sx, sy, 1.2, 1);
    const stopK = tween(t, k.dejalo - .3, k.dejalo, ease.out);
    const reach = tween(t, cut('dejalo'), k.borrarlo + .3) * (1 - .7 * stopK);
    person(c, { x: 210, y: 1600, s: 1.0, t, kind: 'officer', legs: false, eraser: 1, reach, mood: t > k.dejalo ? 'wow' : 'neutral', look: .4, lookY: -.8 });
    person(c, { x: 840, y: 1600, s: 1.0, t: t + 1, kind: 'colonel', legs: false, stop: stopK, mood: t > k.dejalo ? 'happy' : 'stern', look: -.7, lookY: -.3 });
    if (t < k.pero) bubbleSay(c, 300, 260, pop(t, k.borrarlo - .15, .3), ['¿Lo borro?'], 220, 380, { size: 60 });
    stamp(c, '¡DÉJALO AHÍ!', CX, 250, pop(t, k.dejalo - .05, .25), -.06, 84, RED);
  }

  // 10: and they told the press: Santa would have an escort!
  function prensa(c, t) {
    backdrop(c, '#ffd28a', '#f19a6a'); rays(c, CX, 760, t);
    const kk = tween(t, cut('prensa'), k.prensa7 + .1, ease.out);
    frontPage(c, CX, 780, lerp(.5, .95, kk), { t, rot: (1 - kk) * TAU * .5, headline: ['¡PAPÁ NOEL', 'TENDRÁ ESCOLTA!'] });
    stamp(c, '¡NOTICIA!', 760, 1180, pop(t, k.escolta - .05, .25), -.1, 64, RED);
    if (t > k.escolta) sparkles(c, CX, 700, 380, t, k.escolta, 10);
  }

  // 11: the next year, they did it again. And today NORAD tracks him every Christmas Eve...
  function hoy(c, t) {
    night(c, t, { moon: [860, 330], moonR: 150 });
    snow(c, t, { n: 40, speed: 70, alpha: .7 });
    rooftops(c, t, 1300);
    const u = tween(t, cut('hoy'), L.hoy.end + .3, x => x), sx = lerp(230, 560, u), sy = 760 - 120 * Math.sin(u * Math.PI * .9);
    // dotted track behind the sleigh
    c.save(); c.setLineDash([4, 26]); c.lineCap = 'round'; c.beginPath();
    for (let i = 0; i <= 40; i++) { const uu = u * i / 40, xx = lerp(230, 560, uu) - 120, yy = 760 - 120 * Math.sin(uu * Math.PI * .9) - 40; i ? c.lineTo(xx, yy) : c.moveTo(-200, yy); }
    c.lineWidth = 12; c.strokeStyle = 'rgba(159,255,176,.85)'; c.stroke(); c.restore();
    team(c, sx, sy, .5, { t, wave: 1 });
    const lock = pop(t, k.norad - .1, .3);
    if (lock > 0) at(c, sx + 120, sy - 80, t * .8, lock, lock, () => { c.beginPath(); c.arc(0, 0, 210, 0, TAU); c.lineWidth = 8; c.strokeStyle = '#9fffb0'; c.stroke(); for (let i = 0; i < 4; i++) at(c, 0, 0, i * TAU / 4, 1, 1, () => line(c, [[190, 0], [240, 0]], 8, '#9fffb0')); });
    const y1 = pop(t, k.siguiente - .1) * (1 - inv(k.hoy - .2, k.hoy, t));
    tag(c, '1956: ¡otra vez!', y1, 140, CREAM, 60);
    tag(c, 'NORAD, desde 1958', pop(t, k.norad - .1), 140, GLASS, 58);
    tag(c, 'Cada 24 de diciembre', pop(t, k.nochebuena - .1), 260, GOLD, 50);
  }

  // 12: with more than a thousand volunteers on the phone! In Spanish too.
  function voluntarios(c, t) {
    hall(c, t);
    const kinds = ['vol1', 'vol2', 'vol3', 'vol4'];
    kinds.forEach((kind, i) => {
      const talk = Math.sin(t * 1.3 + i * 2) > 0 ? 1 : 0;
      person(c, { x: 150 + i * 260, y: 1420, s: .9, t: t + i, kind, legs: false, talk, mood: 'happy', look: (i - 1.5) * .3, hold: 1 - talk * .5 });
    });
    desk(c, CX, 1180, 1100, { col: '#7a5a8a', top: '#9a7aa8' });
    for (let i = 0; i < 4; i++) deskPhone(c, 150 + i * 260, 1170, .42, { t, ring: Math.sin(t * 2 + i * 1.7) > .6 ? 1 : 0, col: ['#e0574f', '#3a3a48', '#4a7aa8', '#3a3a48'][i] });
    const ck = pop(t, k.mil - .1, .3);
    big(c, '+ de 1.000 voluntarios', CX, 300, 76, ck, { fill: GOLD, rot: -.04 });
    const cnt = Math.floor(lerp(0, 380000, ease.out(inv(k.voluntarios, k.telefono8 + .6, t))));
    const nk = pop(t, k.voluntarios - .1, .3);
    if (nk > 0) at(c, CX, 470, 0, nk, nk, () => { box(c, -330, -70, 660, 140, 40, '#fffaf0', 9); text(c, `${cnt.toLocaleString('es-ES').replace(/\s/g, '.')} llamadas`, 0, 0, 62, { fill: INK, lw: 0 }); });
    text(c, 'en 2024', CX, 580, 40, { fill: CREAM, lw: 8, s: nk });
    stamp(c, '¡También en español!', CX, 740, pop(t, k.tambien - .05, .25), -.06, 60, '#2f9e6a');
  }

  // 13: they got the number wrong... and got it right!
  function final(c, t) {
    night(c, t, { moon: [560, 640], moonR: 280 });
    snow(c, t, { n: 50, speed: 80, alpha: .8 });
    rooftops(c, t, 1280);
    const u = tween(t, cut('final'), duration, x => x);
    team(c, lerp(200, 400, u), 720 - 40 * Math.sin(u * 3), .5, { t, wave: 1 });
    big(c, 'Se equivocaron de número…', CX, 180, 66, pop(t, k.equivocaron - .1, .3), { fill: CREAM, rot: -.03 });
    big(c, '¡y acertaron!', CX, 300, 110, pop(t, k.acertaron - .05, .3), { fill: GOLD, rot: -.05 });
    if (t > k.acertaron) sparkles(c, CX, 600, 380, t, k.acertaron, 12);
  }

  const shots = [
    ['hook', 0, hook],
    ['guerra', cut('guerra'), guerra],
    ['llamada', cut('llamada'), llamada],
    ['anuncio', cut('anuncio'), anuncio],
    ['aviso', cut('aviso'), aviso],
    ['duda', cut('duda'), duda],
    ['respuesta', cut('respuesta'), respuesta],
    ['trineo', cut('trineo'), trineo],
    ['dejalo', cut('dejalo'), dejalo],
    ['prensa', cut('prensa'), prensa],
    ['hoy', cut('hoy'), hoy],
    ['voluntarios', cut('voluntarios'), voluntarios],
    ['final', cut('final'), final],
  ];
  const cue = (t, sfx, gain = 1, o = {}) => ({ t: +Math.max(0, t).toFixed(3), sfx, gain, ...o });
  const cues = [
    ...rings.map((x, i) => cue(x, 'clonk', .22, { pitch: i % 2 ? 3.6 : 3.3 })),
    cue(k.llamaron - .05, 'bubble', .5), cue(k.contesto0 - .2, 'clonk', .6, { pitch: .9 }), cue(k.coronel0 - .05, 'sting', .55),
    cue(k.guerra - .1, 'pop', .45), cue(k.vigilaba - .05, 'slide_up', .35, { pitch: .8 }), cue(k.ataque, 'boing', .35, { pitch: .6 }),
    cue(k.harry - .05, 'clonk', .6, { pitch: .9 }), cue(k.harry - .1, 'pop', .4), cue(k.eres - .1, 'bubble', .6, { pitch: 1.4 }),
    cue(cut('anuncio'), 'whoosh', .5), cue(k.anuncio2 - .1, 'pop', .45), cue(k.llama, 'shimmer', .5),
    cue(k.avisaba, 'slide_up', .4), cue(k.marca - .05, 'thud', .7), cue(k.marca, 'snap', .4),
    cue(cut('duda') + .05, 'whoosh', .45), ...[0, .15, .3, .45].map(d => cue(cut('duda') + .3 + d, 'tap', .35, { pitch: 1.4 })), cue(k.quien - .1, 'pop', .45), cue(k.quien2 - .2, 'boing', .4, { pitch: 1.2 }), cue(k.periodico4 - .25, 'boing', .4, { pitch: .9 }),
    cue(k.segun - .1, 'pop', .45), cue(k.polo - .1, 'slide_up', .4), cue(k.noel5 - .25, 'pop', .5), cue(k.noel5, 'laugh_bubbles', .35),
    cue(k.navidad - .1, 'shimmer', .4), cue(k.dibujo - .1, 'slide_up', .3, { pitch: 1.3 }), cue(k.trineo, 'tap', .35), cue(k.mapa - .05, 'pop', .4),
    cue(k.borrarlo - .1, 'bubble', .4), cue(k.dejalo - .05, 'thud', .8), cue(k.dejalo, 'snap', .5),
    cue(cut('prensa'), 'whoosh', .55), cue(k.prensa7 + .1, 'thud', .6), cue(k.escolta - .05, 'sting', .55), cue(k.escolta + .1, 'shimmer', .45),
    cue(cut('hoy'), 'jet', .3, { pitch: 1.3 }), cue(k.siguiente - .1, 'pop', .4), cue(k.norad - .1, 'pop', .45), cue(k.norad, 'slide_up', .3, { pitch: 1.5 }), cue(k.nochebuena - .1, 'shimmer', .4),
    cue(k.mil - .1, 'pop', .5), cue(k.voluntarios - .1, 'slide_up', .35), cue(k.tambien - .05, 'sting', .5),
    cue(k.equivocaron - .1, 'boing', .4, { pitch: .8 }), cue(k.acertaron - .05, 'sting', .6), cue(k.acertaron, 'shimmer', .7),
  ].sort((a, b) => a.t - b.t);
  const music = { bpm: 100, sections: [{ t: 0, mood: 'sneaky' }, { t: cut('guerra'), mood: 'danger' }, { t: cut('llamada'), mood: 'sneaky' }, { t: cut('anuncio'), mood: 'walk' },
    { t: cut('duda'), mood: 'sneaky' }, { t: cut('trineo'), mood: 'walk' }, { t: cut('prensa'), mood: 'warm' }] };
  return { duration, shots, cues, music };
}
