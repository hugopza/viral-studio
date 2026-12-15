// "Reyes Magos sin número": choreography. Every action is keyed to a spoken word from timing.json.
// Tone: a curiosity about texts and traditions, never mockery. Jesus and Mary are never drawn. The magi, the wall painting, the
// scrolls, the chest and the map are our own generic drawings. Verse text on screen is retyped from Reina-Valera 1909 (public domain).
// Years and centuries appear on screen only.
import * as E from '/src/stage/engine.js';
import { CREAM, GOLD, RED, MAGI, PARCH, NIGHT, backdrop, box, camel, chest, codex, crown, curve, desert, fresco, gift, line, magus, mapSheet, nameTag,
  oldPage, oval, panelBack, panelFrame, present, route, MAP, scroll, shadowMagus, shape, sparkles, star, textLines, tinyMagus, town } from '/videos/reyes-sin-numero/cast.js';
const { clamp, lerp, inv, ease, tween, hash, at, ink, text, INK, W, H, CX } = E;

// ---------- helpers (same vocabulary as the other videos) ----------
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
const fade = (t, a, b) => 1 - inv(a, b, t);
const WHO = ['mel', 'gas', 'bal'], ROW = [235, 540, 845], S = .68, FLOOR = 1250;
const headTop = s => FLOOR - 704 * s; // where a crown sits on a magus of scale s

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
    biblia: when('hook', 'biblia'), nunca: when('hook', 'nunca'), reyes0: when('hook', 'reyes'), tres0: when('hook', 'tres'),
    evangelio: when('mateo', 'evangelio'), mateo1: when('mateo', 'mateo'), unos: when('mateo', 'unos'), oriente1: when('mateo', 'oriente'),
    cuantos: when('cuantos', 'cuántos'), nolo: when('cuantos', 'no'), nombres2: when('cuantos', 'nombres'), tampoco2: when('cuantos', 'tampoco'),
    ojo: when('reyes', 'ojo'), siquiera: when('reyes', 'siquiera'), reyes3: when('reyes', 'reyes'),
    cuenta: when('regalos', 'cuenta'), tres4: when('regalos', 'tres'), oro: when('regalos', 'oro'), incienso: when('regalos', 'incienso'), mirra: when('regalos', 'mirra'),
    tres5: when('tres', 'tres'), pues: when('tres', 'pues'), magos5: when('tres', 'magos'),
    oriente6: when('doce', 'oriente'), tradicion6: when('doce', 'tradición'), doce: when('doce', 'doce'),
    yreyes: when('salmo', 'reyes'), tertuliano: when('salmo', 'tertuliano'), relaciono: when('salmo', 'relacionó'), salmo: when('salmo', 'salmo'),
    reyes8: when('coronas', 'reyes'), ofreceran: when('coronas', 'ofrecerán'), dones: when('coronas', 'dones'),
    camellos: when('camellos', 'camellos'), tampoco9: when('camellos', 'tampoco'), mateo9: when('camellos', 'mateo'), salen9: when('camellos', 'salen', 'start', 1), isaias: when('camellos', 'isaías'),
    melchor: when('nombres', 'melchor'), gaspar: when('nombres', 'gaspar'), baltasar10: when('nombres', 'baltasar'), escritos: when('nombres', 'escritos'), quinientos: when('nombres', 'quinientos'),
    pintar: when('baltasar', 'pintar'), baltasar11: when('baltasar', 'baltasar'), negro: when('baltasar', 'negro'), habitual: when('baltasar', 'habitual'), finales: when('baltasar', 'finales'),
    colonia: when('colonia', 'colonia'), suyos: when('colonia', 'suyos'), veneran: when('colonia', 'veneran'), restos: when('colonia', 'restos'), desde: when('colonia', 'desde'), ocho: when('colonia', 'ocho'),
    todo: when('tradicion', 'todo'), sumando: when('tradicion', 'sumando'), tradicion13: when('tradicion', 'tradición'), siglo1: when('tradicion', 'siglo'), siglo2: when('tradicion', 'siglo', 'start', 1),
    cada: when('final', 'cada'), seis: when('final', 'seis'), enero: when('final', 'enero'), siguen: when('final', 'siguen'), regalos14: when('final', 'regalos'),
  };
  const row = (c, t, o = {}) => WHO.forEach((who, i) => magus(c, { x: ROW[i], y: FLOOR, s: S, t, who, look: (1 - i) * .4, ...o, ...(o.each ? o.each(i) : {}) }));

  // 1: the Bible never says the Three Kings were three (a big «3» flips into «?»)
  function hook(c, t) {
    desert(c, t, { star: [870, 250, .6] });
    const flip = tween(t, k.tres0 + .05, k.tres0 + .35, ease.io), q = flip > .5;
    row(c, t, { mood: q ? 'wow' : 'happy', arms: q ? 'up' : 'down' });
    const kk = pop(t, k.reyes0 - .15, .35), sxk = Math.abs(Math.cos(flip * Math.PI));
    if (kk > 0) at(c, CX, 470, .04 * Math.sin(t * 3), sxk * kk, kk, () => text(c, q ? '?' : '3', 0, 0, 330, { fill: q ? GOLD : CREAM, lw: 40 }));
    tag(c, 'La Biblia…', pop(t, k.biblia - .1, .25) * fade(t, k.tres0, k.tres0 + .2), 150, CREAM, 60);
    if (q) sparkles(c, CX, 470, 200, t, k.tres0 + .2, 9);
  }

  // 2: Matthew's Gospel only speaks of «unos magos» from the East (verse retyped from Reina-Valera 1909)
  function mateo(c, t) {
    desert(c, t, { star: [880, 230, .5], dunes: 1 });
    const d = tween(t, cut('mateo'), cut('mateo') + .45, ease.out);
    at(c, 0, (1 - d) * 900, 0, 1, 1, () => {
      codex(c, CX, 760, 880, 640, { tilt: -.02 });
      at(c, CX, 760, -.02, 1, 1, () => {
        text(c, 'Mateo 2:1', -220, -240, 52, { lw: 0, fill: '#8a3a3a' });
        const hl = tween(t, k.unos - .05, k.unos + .35, x => x);
        if (hl > 0) box(c, -400, -84, 360 * hl, 84, 20, 'rgba(255,198,94,.85)', 0);
        ['«He aquí', 'unos magos', 'vinieron', 'del oriente…»'].forEach((s, i) => text(c, s, -220, -150 + i * 92, 62, { lw: 0, fill: i === 1 ? INK : '#5a3a2a' }));
        textLines(c, 40, -230, 360, 13, 36, 'rgba(80,50,30,.22)', 3);
      });
    });
    tag(c, 'Evangelio de Mateo', pop(t, k.evangelio - .1), 150, GOLD, 60);
    tag(c, 'Reina-Valera, 1909', pop(t, cut('mateo') + .5), 1150, CREAM, 40);
  }

  // 3: how many? It doesn't say. Their names? Neither (silhouettes, a «?», blank name tags)
  function cuantos(c, t) {
    desert(c, t, { star: [880, 270, .5], glow: '#b0708a' });
    ROW.forEach((x, i) => shadowMagus(c, x, FLOOR, S));
    const phase2 = t >= k.nombres2 - .1;
    big(c, '?', CX, 560, 260, pop(t, k.cuantos - .1, .3) * fade(t, k.nombres2 - .25, k.nombres2 - .1), { rot: .06 * Math.sin(t * 4) });
    ROW.forEach((x, i) => nameTag(c, '¿…?', x, FLOOR - 430 * S, pop(t, k.nombres2 + i * .08, .3), (i - 1) * .06, 46));
    tag(c, '¿Cuántos?', pop(t, k.cuantos - .1) * fade(t, k.nombres2 - .25, k.nombres2 - .1), 150, CREAM, 64);
    stamp(c, 'NO LO DICE', CX, 300, pop(t, k.nolo - .05, .3) * fade(t, k.nombres2 - .25, k.nombres2 - .1), -.06, 72, RED);
    if (phase2) tag(c, '¿Sus nombres?', pop(t, k.nombres2 - .1), 150, CREAM, 64);
    stamp(c, 'TAMPOCO', CX, 300, pop(t, k.tampoco2 - .05, .3), -.06, 72, RED);
  }

  // 4: and look... it doesn't even call them kings! (ghost crowns hover, then lift away)
  function reyes(c, t) {
    desert(c, t, { star: [880, 240, .55] });
    const gone = tween(t, k.reyes3 + .05, k.reyes3 + .5, ease.in);
    row(c, t, { mood: t > k.reyes3 ? 'wow' : 'happy' });
    ROW.forEach((x, i) => {
      const kk = pop(t, k.ojo + i * .12, .35);
      if (kk <= 0 || gone >= 1) return;
      c.save(); c.globalAlpha = .55 * (1 - gone); crown(c, x, headTop(S) - 120 - 600 * gone + 10 * Math.sin(t * 3 + i), .7 * kk, .1 * Math.sin(t * 2 + i)); c.restore();
      if (gone <= 0) text(c, '?', x + 80, headTop(S) - 210, 80, { s: kk, fill: GOLD, lw: 14 });
    });
    tag(c, 'Y ojo…', pop(t, k.ojo - .1) * fade(t, k.reyes3 - .2, k.reyes3), 150, CREAM, 64);
    stamp(c, 'MAGOS, NO REYES', CX, 220, pop(t, k.reyes3 - .02, .3), -.06, 72, RED);
  }

  // 5: what it does tell: three gifts, gold, incense and myrrh (they land one by one on the sand)
  const GX = [235, 540, 845], GY = 1215, GS = 1.85, GK = ['gold', 'incense', 'myrrh'];
  function regalos(c, t) {
    desert(c, t, { star: [CX, 300, .6] });
    const tl = [k.oro, k.incienso, k.mirra];
    GK.forEach((g, i) => {
      const t0 = k.tres4 + i * .12, f = tween(t, t0 - .3, t0, ease.in); if (f <= 0) return;
      const y = lerp(-200, GY, f) - 40 * Math.abs(E.ring(t, t0, 3, 7)) - 50 * Math.abs(E.ring(t, tl[i], 2.5, 6));
      gift(c, g, GX[i], y, GS, t);
      tag(c, ['oro', 'incienso', 'mirra'][i], pop(t, tl[i] - .05, .3), 760, CREAM, 54, GX[i]);
    });
    const bk = pop(t, cut('regalos'), .3) * fade(t, k.tres4 - .1, k.tres4 + .15);
    if (bk > 0) at(c, CX, 520, -.02, bk, bk, () => {
      codex(c, 0, 0, 760, 400, {});
      text(c, 'Mateo 2:11', -190, -130, 44, { lw: 0, fill: '#8a3a3a' });
      ['«le ofrecieron', 'dones: oro,', 'é incienso', 'y mirra»'].forEach((q, i) => text(c, q, i < 2 ? -190 : 190, -60 + (i % 2) * 70 + (i < 2 ? 0 : -40), 46, { lw: 0, fill: INK }));
    });
    tag(c, 'Lo que sí cuenta…', pop(t, k.cuenta - .2), 150, CREAM, 60);
    stamp(c, '¡TRES REGALOS!', CX, 420, pop(t, k.tres4 - .05, .3) * fade(t, k.oro - .15, k.oro), -.06, 76, RED);
  }

  // 6: three gifts... so, three magi! (the count jumps from the gifts to the magi; «hacia el año 200»)
  function tres(c, t) {
    desert(c, t, { star: [880, 300, .55] });
    const m = pop(t, k.pues - .05, .35), up = tween(t, k.tres5 + .5, k.pues + .1, ease.io);
    if (m < .5) GK.forEach((g, i) => gift(c, g, GX[i], GY, GS, t));
    if (m > 0) WHO.forEach((who, i) => magus(c, { x: GX[i], y: FLOOR, s: S * Math.max(.01, m), t, who, arms: 'hold', mood: t > k.magos5 ? 'laugh' : 'happy', look: (1 - i) * .4 }));
    GX.forEach((x, i) => { const kk = pop(t, k.tres5 + i * .15, .3); if (kk > 0) text(c, String(i + 1), x, lerp(870, 500, up), 150, { s: kk, fill: GOLD, lw: 24 }); });
    tag(c, 'Hacia el año 200', pop(t, k.magos5 - .05), 150, GOLD, 60);
    if (t > k.magos5) sparkles(c, CX, 520, 320, t, k.magos5, 10);
  }

  // 7: though in the East, another tradition counted... twelve! (our own plaster wall painting)
  function doce(c, t) {
    backdrop(c, '#3a2648', '#6a3e56');
    for (let i = 0; i < 8; i++) line(c, [[0, 180 + i * 150], [W, 180 + i * 150]], 4, 'rgba(0,0,0,.12)');
    const d = tween(t, cut('doce'), cut('doce') + .45, ease.out);
    at(c, 0, (1 - d) * 160, 0, 1, 1, () => {
      fresco(c, CX, 720, 900, 680, t);
      const cols = ['#3a6ec8', '#c8434c', '#8a4fc0', '#3fa86a', '#e0805a', '#2f7a8a'], skins = ['#f1c09a', '#e3a882', '#a8704a', '#c89068'];
      for (let i = 0; i < 12; i++) {
        const r = Math.floor(i / 6), col = i % 6, x = CX - 375 + col * 150, y = 640 + r * 300;
        const first = r === 1 && col >= 1 && col <= 3, kk = first ? 1 : pop(t, k.doce - .1 + i * .035, .25);
        if (kk > 0) tinyMagus(c, x, y, .95 * kk, cols[(i * 5) % 6], cols[(i * 5 + 2) % 6], skins[i % 4]);
      }
    });
    tag(c, 'En Oriente', pop(t, k.oriente6 - .1), 150, GOLD, 62);
    stamp(c, '¡DOCE!', CX, 1180, pop(t, k.doce - .02, .3), -.06, 90, '#3f6fd0');
    if (t > k.doce) sparkles(c, CX, 720, 380, t, k.doce, 12);
  }

  // 8: and the kings? Tertullian, a Christian author, linked them to a psalm (a scroll and a quill; «hacia el año 200»)
  function salmo(c, t) {
    backdrop(c, '#2e2244', '#5a3a4a');
    const lamp = .5 + .5 * Math.sin(t * 3);
    const g = c.createRadialGradient(CX, 760, 50, CX, 760, 700); g.addColorStop(0, `rgba(255,210,140,${(.25 + .05 * lamp).toFixed(3)})`); g.addColorStop(1, 'rgba(255,210,140,0)'); c.fillStyle = g; c.fillRect(0, 0, W, H);
    box(c, -20, 1180, W + 40, 200, 0, '#6a3e2a', 9);
    const u = lerp(.4, 1, tween(t, cut('salmo'), cut('salmo') + .5, ease.out)), hl = pop(t, k.salmo - .1, .3);
    scroll(c, CX, 720, 680, 760, u, cc => {
      at(cc, 0, -280, 0, 1 + .12 * hl, 1 + .12 * hl, () => text(cc, 'Salmo 72', 0, 0, 72, { lw: 0, fill: hl > 0 ? '#a8302a' : '#7a4a2a' }));
      textLines(cc, -260, -170, 520, 12, 40, 'rgba(90,60,30,.3)', 7);
    });
    // a quill writing on the right edge
    const qx = 800 + 14 * Math.sin(t * 9), qy = 980 + 8 * Math.cos(t * 9);
    at(c, qx, qy, -.6, 1, 1, () => { shape(c, [[0, 0], [-30, -160], [-10, -300], [20, -170]], '#fbf6ee', 6); line(c, [[0, 0], [-6, -220]], 4, '#c8b8a8'); });
    tag(c, '¿Y lo de reyes?', pop(t, k.yreyes - .2) * fade(t, k.tertuliano - .25, k.tertuliano - .05), 150, CREAM, 62);
    tag(c, 'Tertuliano · hacia el año 200', pop(t, k.tertuliano - .1), 150, GOLD, 52);
  }

  // 9: «the kings... shall bring gifts» (Psalm 72:10, RVA 1909): crowns fall onto the three magi one by one
  function coronas(c, t) {
    desert(c, t, { star: [880, 240, .5], glow: '#d88a6a' });
    const land = [k.reyes8 + .05, k.ofreceran + .05, k.dones + .05];
    WHO.forEach((who, i) => {
      const on = t >= land[i], b = on ? Math.abs(E.ring(t, land[i], 3, 6)) : 0;
      magus(c, { x: ROW[i], y: FLOOR, s: S, t, who, hat: on ? 'crown' : 'cap', arms: on ? 'up' : 'down', mood: on ? 'laugh' : 'happy', look: (1 - i) * .4 });
      if (!on) { const f = tween(t, land[i] - .4, land[i], ease.in); if (f > 0) crown(c, ROW[i], lerp(-120, headTop(S), f), .95 * S, .3 * (1 - f)); }
      else sparkles(c, ROW[i], headTop(S) - 40 - 20 * b, 90, t, land[i], 6);
    });
    const qk = pop(t, cut('coronas') + .02, .3);
    if (qk > 0) at(c, CX, 330, -.02, qk, qk, () => {
      box(c, -430, -150, 860, 300, 30, PARCH, 10);
      text(c, '«Los reyes…', 0, -60, 76, { lw: 0, fill: INK });
      text(c, 'ofrecerán dones»', 0, 30, 76, { lw: 0, fill: INK });
      text(c, 'Salmo 72:10 · Reina-Valera 1909', 0, 110, 34, { lw: 0, fill: '#8a5a3a' });
    });
  }

  // 10: and the camels? Not in Matthew either... they're in Isaiah! (camels walk out of the Isaiah side)
  function camellos(c, t) {
    desert(c, t, { star: [CX, 230, .45] });
    const d = tween(t, cut('camellos'), cut('camellos') + .4, ease.out);
    at(c, (1 - d) * -250, 0, 0, 1, 1, () => {
      codex(c, 290, 700, 420, 320, { tilt: -.05 });
      at(c, 290, 700, -.05, 1, 1, () => { text(c, 'Mateo 2', -105, -90, 46, { lw: 0, fill: '#8a3a3a' }); textLines(c, -190, -30, 160, 4, 40, 'rgba(80,50,30,.25)', 2); textLines(c, 30, -110, 160, 6, 40, 'rgba(80,50,30,.25)', 5); });
    });
    tag(c, 'ni un camello', pop(t, k.mateo9 - .1, .3), 950, CREAM, 46, 290);
    const u = tween(t, k.salen9 - .15, k.isaias + .2, ease.out);
    if (u > 0) scroll(c, 790, 640, 330, 360, u, cc => { text(cc, 'Isaías 60:6', 0, -110, 46, { lw: 0, fill: '#a8302a' }); text(cc, '«Multitud', 0, -20, 48, { lw: 0, fill: INK }); text(cc, 'de camellos»', 0, 50, 48, { lw: 0, fill: INK }); });
    const w = inv(k.isaias - .2, k.isaias + 1.3, t);
    if (w > 0) { camel(c, lerp(1300, 600, ease.out(w)), 1240, .66, t, { flip: true }); camel(c, lerp(1700, 930, ease.out(w)), 1262, .54, t + .4, { flip: true, rug: '#3f6fd0' }); }
    tag(c, '¿Y los camellos?', pop(t, k.camellos - .2), 150, CREAM, 62);
  }

  // 11: Melchor, Gaspar and Baltasar... first written down about five hundred years later (the chronicle's spelling)
  const SPELL = [['Melchor', 'Melchior'], ['Gaspar', 'Gathaspa'], ['Baltasar', 'Bithisarea']];
  const swap = (a, b, t, t0, dt = .06) => { const i = clamp(Math.floor((t - t0) / dt), 0, b.length); return b.slice(0, i) + a.slice(i); };
  function nombres(c, t) {
    desert(c, t, { star: [880, 220, .45] });
    row(c, t, { hat: 'crown', mood: 'happy' });
    const tn = [k.melchor, k.gaspar, k.baltasar10];
    SPELL.forEach(([a, b], i) => nameTag(c, t < k.escritos ? a : swap(a, b, t, k.escritos + i * .12), ROW[i], FLOOR - 430 * S, pop(t, tn[i] - .1, .3), (i - 1) * .05, 42));
    const pk = tween(t, k.escritos - .15, k.escritos + .3, ease.out);
    if (pk > 0) at(c, 0, (1 - pk) * -500, 0, 1, 1, () => {
      oldPage(c, CX, 360, 900, 300, -.02);
      text(c, 'Crónica · siglo VI', CX + 40, 290, 44, { lw: 0, fill: '#8a3a3a', rot: -.02 });
      text(c, '«Bithisarea, Melchior, Gathaspa»', CX, 390, 48, { lw: 0, fill: INK, rot: -.02 });
    });
  }

  // 12: painting Baltasar as a Black king became common in the late fifteenth century (a period frame around the same Baltasar)
  function baltasar(c, t) {
    desert(c, t, { star: null, glow: '#c07a6a' });
    const FX = CX, FY = 400, FW = 640, FH = 860;
    const f = tween(t, k.pintar - .1, k.baltasar11 + .05, ease.out), bg = tween(t, k.pintar, k.baltasar11 + .2);
    if (bg > 0) { c.save(); c.globalAlpha = bg; panelBack(c, FX, FY, FW, FH); c.restore(); }
    magus(c, { x: CX, y: 1230, s: .9, t, who: 'bal', hat: 'crown', arms: 'hold', mood: t > k.habitual ? 'laugh' : 'happy', look: -.2 });
    if (f > 0) at(c, 0, (1 - f) * -1400, 0, 1, 1, () => panelFrame(c, FX, FY, FW, FH));
    if (t > k.baltasar11 + .05) sparkles(c, CX, 420, 260, t, k.baltasar11 + .05, 8);
    tag(c, 'Finales del siglo XV', pop(t, k.finales - .1), 150, GOLD, 58);
  }

  // 13: in Cologne, remains venerated as theirs... for more than eight centuries (generic chest on a schematic map)
  function colonia(c, t) {
    backdrop(c, '#3a2a4a', '#5a3a4a');
    const d = tween(t, cut('colonia'), cut('colonia') + .4, ease.out);
    at(c, 0, (1 - d) * 500, 0, 1, 1, () => {
      mapSheet(c, t);
      const r = tween(t, k.veneran - .1, k.suyos, ease.io);
      const p = route(c, r);
      oval(c, ...MAP.milan, 18, 18, RED, 6); oval(c, ...MAP.cologne, 22, 22, RED, 6);
      chest(c, p[0], p[1] - 10, .5, t);
      tag(c, 'Milán', pop(t, k.veneran - .2, .3), MAP.milan[1] + 80, CREAM, 44, MAP.milan[0]);
      tag(c, 'Colonia', pop(t, k.colonia - .1, .3), MAP.cologne[1] + 10, GOLD, 50, MAP.cologne[0] + 230);
    });
    tag(c, 'Colonia', pop(t, k.colonia - .1) * fade(t, k.desde - .3, k.desde - .1), 150, CREAM, 62);
    stamp(c, 'DESDE 1164', CX, 210, pop(t, k.desde - .05, .3), -.05, 76, RED);
    if (t > k.desde) sparkles(c, MAP.cologne[0], MAP.cologne[1] - 80, 120, t, k.desde, 8);
  }

  // 14: everything else was added by tradition, century by century (a vertical timeline)
  function tradicion(c, t) {
    backdrop(c, NIGHT, '#4a3a6a');
    for (let i = 0; i < 40; i++) oval(c, hash(i * 2.7) * W, hash(i * 4.3) * H, 3, 3, `rgba(255,248,220,${(.3 + .3 * Math.sin(t * 2 + i)).toFixed(3)})`);
    const rows = [
      [k.todo - .1, 'Mateo 2', 'unos magos', 'book'],
      [k.sumando - .1, '~ 200', 'tres · reyes', 'crown'],
      [k.tradicion13 - .1, 'siglo VI', 'nombres', 'tag'],
      [k.siglo1 - .1, '1164', 'Colonia', 'chest'],
      [k.siglo2 - .1, 'siglo XV', 'Baltasar negro', 'frame'],
    ];
    const y0 = 330, dy = 215, shown = rows.filter(r => t >= r[0]).length;
    if (shown > 1) line(c, [[150, y0], [150, y0 + dy * (shown - 1) * clamp((t - rows[shown - 1][0]) / .25 + (shown - 2) / (shown - 1))]], 14, GOLD);
    rows.forEach(([t0, when2, what, icon], i) => {
      const kk = pop(t, t0, .3); if (kk <= 0) return; const y = y0 + i * dy;
      oval(c, 150, y, 30 * kk, 30 * kk, i ? GOLD : CREAM, 7);
      at(c, 0, 0, 0, 1, 1, () => {
        text(c, when2, 230, y - 10, 74, { s: kk, fill: i ? GOLD : CREAM, align: 'left', lw: 13 });
        text(c, what, 230, y + 62, 50, { s: kk, fill: CREAM, align: 'left', lw: 9 });
      });
      at(c, 860, y + 60, 0, kk * .95, kk * .95, () => {
        if (icon === 'book') codex(c, 0, -70, 200, 140, {});
        else if (icon === 'crown') crown(c, 0, 0, 1);
        else if (icon === 'tag') nameTag(c, 'Melchor', 0, -60, 1, -.05, 46);
        else if (icon === 'chest') chest(c, 0, -10, .6, t);
        else { panelBack(c, 0, -120, 120, 140); panelFrame(c, 0, -120, 120, 140, 18); }
      });
    });
    tag(c, 'Siglo a siglo', pop(t, k.siglo1 - .1), 150, GOLD, 60);
    tag(c, 'La tradición', pop(t, k.todo - .1) * fade(t, k.siglo1 - .3, k.siglo1 - .1), 150, CREAM, 60);
  }

  // 15: and every sixth of January... they still bring gifts! (crowned magi walk to a lit doorway in a town at night)
  function final(c, t) {
    desert(c, t, { star: [860, 560, .55], dunes: 0, glow: '#6a5aa0' });
    town(c, t);
    const arrive = k.regalos14 - .3, X = [640, 810, 980];
    WHO.forEach((who, i) => {
      const x = t < arrive ? lerp(X[i] + 320, X[i], inv(cut('final'), arrive, t)) : X[i];
      magus(c, { x, y: FLOOR, s: .5, t, who, hat: 'crown', flip: true, walk: t < arrive ? t * 1.8 + i * .33 : 0, arms: t > k.regalos14 ? 'wave' : 'down', mood: t > k.regalos14 ? 'laugh' : 'happy' });
    });
    const P = [[330, '#3f6fd0', GOLD], [440, RED, '#fff0c0'], [550, '#3fa86a', GOLD], [390, '#8a4fc0', CREAM], [500, '#f2a640', RED]];
    P.forEach(([x, col, rib], i) => { const kk = pop(t, k.regalos14 - .05 + i * .07, .3); if (kk > 0) present(c, x, i < 3 ? FLOOR + 2 : FLOOR - 98, .8 * kk, col, rib, (i - 2) * .05); });
    tag(c, '6 de enero', pop(t, k.seis, .3), 150, GOLD, 62);
    stamp(c, '¡FELICES REYES!', CX, 330, pop(t, k.regalos14 + .35, .3), -.06, 78, RED);
    if (t > k.regalos14) sparkles(c, 440, 1100, 200, t, k.regalos14, 12);
  }

  const shots = [
    ['hook', 0, hook],
    ['mateo', cut('mateo'), mateo],
    ['cuantos', cut('cuantos'), cuantos],
    ['reyes', cut('reyes'), reyes],
    ['regalos', cut('regalos'), regalos],
    ['tres', cut('tres'), tres],
    ['doce', cut('doce'), doce],
    ['salmo', cut('salmo'), salmo],
    ['coronas', cut('coronas'), coronas],
    ['camellos', cut('camellos'), camellos],
    ['nombres', cut('nombres'), nombres],
    ['baltasar', cut('baltasar'), baltasar],
    ['colonia', cut('colonia'), colonia],
    ['tradicion', cut('tradicion'), tradicion],
    ['final', cut('final'), final],
  ];
  const cue = (t, sfx, gain = 1, o = {}) => ({ t: +Math.max(0, t).toFixed(3), sfx, gain, ...o });
  const cues = [
    cue(0.02, 'shimmer', .4), cue(k.biblia - .1, 'pop', .35), cue(k.reyes0 - .15, 'pop', .45, { pitch: 1.1 }), cue(k.tres0 + .05, 'slide_up', .35), cue(k.tres0 + .3, 'sting', .5),
    cue(cut('mateo') + .05, 'whoosh', .4), cue(k.evangelio - .1, 'pop', .35), cue(k.unos - .05, 'slide_up', .3, { pitch: 1.2 }),
    cue(k.cuantos - .1, 'pop', .4), cue(k.nolo - .05, 'thud', .55), cue(k.nombres2, 'pop', .3, { pitch: 1.1 }), cue(k.nombres2 + .08, 'pop', .3, { pitch: 1.2 }), cue(k.nombres2 + .16, 'pop', .3, { pitch: 1.3 }), cue(k.tampoco2 - .05, 'thud', .55),
    cue(k.ojo, 'shimmer', .4), cue(k.reyes3 - .02, 'sting', .55), cue(k.reyes3 + .1, 'whoosh', .35, { pitch: 1.3 }),
    cue(k.cuenta - .2, 'pop', .35), cue(k.tres4 - .05, 'snap', .45), ...[0, 1, 2].map(i => cue(k.tres4 + i * .12, 'clonk', .45, { pitch: 1 + i * .15 })), cue(k.oro - .05, 'pop', .35), cue(k.incienso - .05, 'pop', .35, { pitch: 1.15 }), cue(k.mirra - .05, 'pop', .35, { pitch: 1.3 }),
    cue(k.tres5, 'tap', .4), cue(k.tres5 + .15, 'tap', .4, { pitch: 1.15 }), cue(k.tres5 + .3, 'tap', .4, { pitch: 1.3 }), cue(k.pues - .05, 'boing', .45, { pitch: 1.2 }), cue(k.magos5, 'shimmer', .5),
    cue(cut('doce') + .05, 'whoosh', .35), cue(k.oriente6 - .1, 'pop', .35), ...Array.from({ length: 9 }, (_, i) => cue(k.doce - .1 + [0, 1, 2, 3, 4, 5, 6, 10, 11][i] * .035, 'pop', .2, { pitch: 1 + i * .05 })), cue(k.doce - .02, 'sting', .5),
    cue(cut('salmo') + .1, 'slide_up', .35, { pitch: .8 }), cue(k.yreyes - .2, 'pop', .35), cue(k.tertuliano - .1, 'pop', .4), cue(k.salmo - .1, 'shimmer', .4),
    cue(k.reyes8 + .05, 'clonk', .5, { pitch: 1.2 }), cue(k.ofreceran + .05, 'clonk', .5, { pitch: 1.35 }), cue(k.dones + .05, 'clonk', .5, { pitch: 1.5 }), cue(k.dones + .1, 'shimmer', .5),
    cue(cut('camellos') + .05, 'whoosh', .35), cue(k.camellos - .2, 'pop', .35), cue(k.mateo9 - .1, 'pop', .3, { pitch: .9 }), cue(k.salen9 - .15, 'slide_up', .35), ...[0, 1, 2, 3].map(i => cue(k.isaias - .1 + i * .3, 'thud', .25, { pitch: 1.4 })),
    cue(k.melchor - .1, 'pop', .4), cue(k.gaspar - .1, 'pop', .4, { pitch: 1.1 }), cue(k.baltasar10 - .1, 'pop', .4, { pitch: 1.2 }), cue(k.escritos - .15, 'whoosh', .4), cue(k.escritos + .05, 'bubbles', .3),
    cue(k.pintar - .1, 'whoosh', .45, { pitch: .8 }), cue(k.baltasar11 + .05, 'thud', .6), cue(k.baltasar11 + .1, 'shimmer', .45), cue(k.finales - .1, 'pop', .4),
    cue(cut('colonia') + .05, 'slide_up', .35), cue(k.colonia - .1, 'pop', .4), cue(k.veneran - .1, 'jet', .25, { pitch: 1.5 }), cue(k.desde - .05, 'thud', .55), cue(k.desde, 'shimmer', .4),
    cue(k.todo - .1, 'pop', .35), cue(k.sumando - .1, 'pop', .35, { pitch: 1.1 }), cue(k.tradicion13 - .1, 'pop', .35, { pitch: 1.2 }), cue(k.siglo1 - .1, 'pop', .35, { pitch: 1.3 }), cue(k.siglo2 - .1, 'pop', .35, { pitch: 1.4 }),
    cue(cut('final') + .05, 'shimmer', .4), cue(k.cada + .1, 'pop', .35), ...[0, 1, 2, 3, 4].map(i => cue(k.regalos14 - .05 + i * .07, 'pop', .3, { pitch: 1 + i * .1 })), cue(k.regalos14 + .35, 'sting', .5), cue(k.regalos14 + .4, 'laugh_bubbles', .25), cue(k.regalos14 + .6, 'shimmer', .55),
  ].sort((a, b) => a.t - b.t);
  const music = { bpm: 96, sections: [{ t: 0, mood: 'sneaky' }, { t: cut('regalos'), mood: 'walk' }, { t: cut('doce'), mood: 'sneaky' }, { t: cut('salmo'), mood: 'warm' },
    { t: cut('camellos'), mood: 'walk' }, { t: cut('nombres'), mood: 'sneaky' }, { t: cut('baltasar'), mood: 'warm' }] };
  return { duration, shots, cues, music };
}
