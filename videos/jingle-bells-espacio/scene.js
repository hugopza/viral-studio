// "Avisaron de un objeto en órbita… y sonó Jingle Bells": choreography. Every action is keyed to a spoken word from timing.json.
// The radio words are our translation of the 1965 transcript; the English original is shown in small type. Nobody is named on screen.
// The melody itself is not played (the sound engine has no melody input): notes on screen and bell SFX suggest it.
import * as E from '/src/stage/engine.js';
import { CREAM, GOLD, RED, MINT, SKY, astronaut, backdrop, bells, box, bubbleSay, cabin, capsule, card, cmRuler, consoleDesk, controlRoom, controller, cup, curve, earth,
  gift, harmonica, line, note, noteStream, oval, panel, radio, rays, shape, snow, space, sparkle, sparkles, transcript, vitrine } from '/videos/jingle-bells-espacio/cast.js';
const { clamp, lerp, inv, ease, tween, hash, at, ell, ink, text, INK, W, H, CX, TAU } = E;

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
function arrow(c, a, b, k = 1, col = CREAM) {
  if (k <= 0) return;
  const m = [lerp(a[0], b[0], .5) + (b[1] - a[1]) * .25, lerp(a[1], b[1], .5) - (b[0] - a[0]) * .25], e = [lerp(a[0], b[0], k), lerp(a[1], b[1], k)];
  c.save(); c.lineCap = 'round';
  c.beginPath(); c.moveTo(...a); c.quadraticCurveTo(lerp(a[0], m[0], k), lerp(a[1], m[1], k), ...e); c.lineWidth = 20; c.strokeStyle = INK; c.stroke(); c.lineWidth = 9; c.strokeStyle = col; c.stroke();
  if (k > .95) { const ang = Math.atan2(b[1] - m[1], b[0] - m[0]); at(c, b[0], b[1], ang, 1, 1, () => { c.beginPath(); c.moveTo(6, 0); c.lineTo(-28, -20); c.lineTo(-28, 20); c.closePath(); ink(c, col, 6); }); }
  c.restore();
}
const qmark = (c, x, y, k, col = GOLD, size = 140) => { if (k > 0) text(c, '?', x, y, size, { s: k, fill: col, lw: size * .16, rot: .12 * Math.sin(x) }); };
const small = (c, s, x, y, k, size = 34, fill = CREAM) => { if (k > 0) text(c, s, x, y, size, { s: k, fill, lw: size * .22 }); };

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
    navidad0: when('hook', 'navidad'), nave: when('hook', 'nave'), orbita: when('hook', 'órbita'), avisa: when('hook', 'avisa'), radio0: when('hook', 'radio'), tenemos: when('hook', 'tenemos'), objeto0: when('hook', 'objeto'),
    parece: when('objeto', 'parece'), satelite: when('objeto', 'satélite'), va: when('objeto', 'va'), norte: when('objeto', 'norte'), sur: when('objeto', 'sur'), reentrar: when('objeto', 'reentrar'), pronto: when('objeto', 'pronto'),
    tierra2: when('tension', 'control'), voces: when('tension', 'voces'), tensas: when('tension', 'tensas'),
    entonces: when('entonces', 'entonces'), radio3: when('entonces', 'radio'),
    suena: when('jingle', 'suena'), jingle: when('jingle', 'jingle'), bells: when('jingle', 'bells'),
    no5: when('broma', 'no'), ningun: when('broma', 'ningún'), objeto5: when('broma', 'objeto'), era: when('broma', 'era'), broma: when('broma', 'broma'), navidad5: when('broma', 'navidad'),
    uno: when('armonica', 'uno'), armonica6: when('armonica', 'armónica'), cuatro: when('armonica', 'cuatro'), otro: when('armonica', 'otro'), cascabeles: when('armonica', 'cascabeles'),
    colgaban: when('colgados', 'colgaban'), pared: when('colgados', 'pared'), cabina: when('colgados', 'cabina'), hilo: when('colgados', 'hilo'), velcro: when('colgados', 'velcro'),
    ensayado: when('ensayo', 'ensayado'), dos: when('ensayo', 'dos'), tres: when('ensayo', 'tres'), sin: when('ensayo', 'sin'), nadie: when('ensayo', 'nadie'), tierra8: when('ensayo', 'tierra'),
    houston: when('houston', 'houston'), contestaron: when('houston', 'contestaron'), sois: when('houston', 'sois'), hay: when('houston', 'hay'),
    primeros: when('primeros', 'primeros'), instrumentos: when('primeros', 'instrumentos'), espacio: when('primeros', 'espacio'),
    hoy: when('museo', 'hoy'), museo: when('museo', 'museo'), washington: when('museo', 'washington'), antes: when('museo', 'antes'), donarla: when('museo', 'donarla'), probo: when('museo', 'probó'), armonica11: when('museo', 'armónica'), vez: when('museo', 'vez'),
    funciona: when('final', 'funciona'), bastante: when('final', 'bastante'), bien: when('final', 'bien'),
  };

  // 1: a few days before Christmas, a capsule in orbit radios: we have an object!
  function hook(c, t) {
    space(c, t);
    earth(c, CX, 2000, 820, t, { spin: .8 });
    const dx = 18 * Math.sin(t * .6);
    capsule(c, { x: 830 + dx * .5, y: 1010, s: .55, t, label: 'VII', glow: 0 });
    capsule(c, { x: 420 + dx, y: 840, s: 1.15, t, rot: -.06, label: 'VI' });
    radio(c, 420 + dx + 176 * 1.15, 840 - 100 * 1.15, t, tween(t, k.avisa - .1, k.avisa + .2), { ang: -1.1, len: 300 });
    tag(c, '16 DIC 1965', pop(t, .05, .3), 140, CREAM, 66);
    small(c, 'Gemini 6 (dibujo)', 330, 1040, pop(t, k.nave - .05, .3), 34, CREAM);
    bubbleSay(c, CX, 420, pop(t, k.tenemos - .08, .3), ['¡Tenemos', 'un objeto!'], 560, 660, { size: 92 });
    small(c, '"We have an object"', CX, 270, pop(t, k.objeto0, .3), 38, MINT);
  }

  // 2: it looks like a satellite, going north to south... and may re-enter soon. (The transcript, retyped; a track on the globe.)
  function objeto(c, t) {
    space(c, t, { n: 60 });
    const gx = CX, gy = 840, gr = 330;
    earth(c, gx, gy, gr, t, { spin: .8 });
    // the «object»: a blinking dot crossing the globe from the north pole to the south
    const u = tween(t, k.va - .2, k.pronto + .4, x => x);
    const dot = v => [gx + gr * .25 * Math.sin(v * Math.PI), gy - gr * 1.18 + v * gr * 2.36];
    if (t > k.parece) {
      c.save(); c.setLineDash([6, 22]); c.lineCap = 'round'; c.beginPath();
      for (let i = 0; i <= 40; i++) { const [xx, yy] = dot(u * i / 40); i ? c.lineTo(xx, yy) : c.moveTo(xx, yy); }
      c.lineWidth = 12; c.strokeStyle = 'rgba(255,198,94,.9)'; c.stroke(); c.restore();
      const [ox, oy] = dot(u), bl = .5 + .5 * Math.sin(t * 12), hot = tween(t, k.reentrar - .1, k.reentrar + .3);
      oval(c, ox, oy, 20, 20, hot > 0 ? `rgb(255,${Math.round(lerp(220, 120, hot))},80)` : '#ffe9a8', 6);
      c.beginPath(); c.arc(ox, oy, 26 + 20 * bl, 0, TAU); c.lineWidth = 5; c.strokeStyle = `rgba(255,233,168,${1 - bl})`; c.stroke();
      qmark(c, ox + 70, oy - 40, pop(t, k.satelite - .1, .3), GOLD, 100);
    }
    small(c, 'N', gx, gy - gr - 50, pop(t, k.norte - .1, .25), 52, CREAM);
    small(c, 'S', gx, gy + gr + 50, pop(t, k.sur - .1, .25), 52, CREAM);
    const ty = tween(t, cut('objeto'), cut('objeto') + .3, ease.out);
    transcript(c, CX, lerp(-200, 200, ty), 980, 300, [
      { s: '"We have an object, looks', size: 40 }, { s: ' like a satellite going from', size: 40 }, { s: ' north to south ... going to', size: 40 }, { s: ' reenter soon."', size: 40 },
    ], tween(t, cut('objeto'), k.pronto + .3, x => x));
    stamp(c, '¡REENTRA!', 820, 1210, pop(t, k.reentrar - .05, .25), -.08, 60, RED);
  }

  // 3: on the ground, the voices get tense
  function tension(c, t) {
    controlRoom(c, t, { alarm: tween(t, k.voces - .2, k.voces) });
    const tense = t > k.voces - .1;
    controller(c, { x: 200, y: 1010, s: .95, t, who: 'c1', mood: tense ? 'tense' : 'neutral', look: .6, lookY: -.8, sweat: tense ? 1 : 0, shake: tense ? 1 : 0 });
    controller(c, { x: 540, y: 1030, s: 1.05, t: t + 1, who: 'c2', mood: tense ? 'tense' : 'wow', look: 0, lookY: -1, sweat: tense ? 1 : 0, shake: tense ? 1 : 0 });
    controller(c, { x: 880, y: 1010, s: .95, t: t + 2, who: 'c3', mood: tense ? 'tense' : 'neutral', look: -.6, lookY: -.8, sweat: tense ? 1 : 0, shake: tense ? 1 : 0 });
    consoleDesk(c, 30, 1000, 1020, t);
    cup(c, 330, 990, 1, t, tense ? 1 : 0); cup(c, 760, 990, .9, t + .3, tense ? 1 : 0);
    tag(c, 'Control de Misión', pop(t, k.tierra2 - .1), 690, CREAM, 56);
    qmark(c, 350, 560, pop(t, k.voces - .1, .3), GOLD, 120);
    qmark(c, 740, 540, pop(t, k.tensas - .1, .3), GOLD, 150);
  }

  // 4: and then, over the radio... (in the cabin, one astronaut pulls out a tiny harmonica)
  function entonces(c, t) {
    cabin(c, t, { win: [540, 300], winR: 150 });
    const up = tween(t, k.radio3 - .1, k.radio3 + .5, ease.out);
    astronaut(c, { x: 300, y: 1290, s: .95, t, who: 'a', mood: 'sly', look: .5, harp: up });
    astronaut(c, { x: 790, y: 1300, s: .95, t: t + 1, who: 'b', mood: 'wink', look: -.5, jingle: up * .9, shake: 0 });
    panel(c, 0, 1240, W, t);
    small(c, '(dibujo, no retrato)', CX, 520, pop(t, cut('entonces') + .2, .3), 32, CREAM);
    for (let i = 0; i < 3; i++) sparkle(c, 320 + i * 30, 640 - i * 40, 18 * up * (.6 + .4 * Math.sin(t * 8 + i)));
  }

  // 5: Jingle Bells plays! Notes burst out of the capsule.
  function jingle(c, t) {
    space(c, t);
    rays(c, CX, 900, t * 2, 'rgba(255,230,160,.12)', 16);
    earth(c, CX, 2050, 820, t, { spin: .8 });
    const burst = tween(t, k.suena - .15, k.suena + .3, ease.out);
    capsule(c, { x: CX, y: 1000, s: 1.05, t, rot: -.04, shake: burst, faces: 1 });
    noteStream(c, CX + 40, 960, t, burst, { ang: -Math.PI / 2, spread: 1.2, n: 12, len: 640, speed: .9, size: 1 });
    bells(c, 170, 690, .7, { t, shake: burst, rot: .3 * Math.sin(t * 7) });
    harmonica(c, 900, 740, .55, { rot: -.3 + .1 * Math.sin(t * 9), shine: burst });
    const tk = pop(t, k.jingle - .08, .3);
    if (tk > 0) at(c, CX, 330, -.05 + .02 * Math.sin(t * 6), tk, tk, () => {
      text(c, 'JINGLE', 0, -70, 150, { fill: GOLD, lw: 26 }); text(c, 'BELLS', 0, 80, 150, { fill: RED, lw: 26 });
      note(c, -380, 30, .9, MINT); note(c, 330, 60, .9, CREAM, { pair: true });
    });
    small(c, '(Música: JINGLE BELLS, desde la nave VI)', CX, 1220, pop(t, k.bells, .3), 32, CREAM);
  }

  // 6: there was no object. It was a Christmas prank! (The blinking «object» turns into a present.)
  function broma(c, t) {
    space(c, t);
    earth(c, CX, 2000, 820, t, { spin: .8 });
    snow(c, t, { n: 30, speed: 60, alpha: .5, y1: 1250 });
    const gk = pop(t, k.era - .1, .35);
    if (gk < .5) {
      const bl = .5 + .5 * Math.sin(t * 12);
      oval(c, CX, 700, 34, 34, '#ffe9a8', 7); c.beginPath(); c.arc(CX, 700, 50 + 30 * bl, 0, TAU); c.lineWidth = 6; c.strokeStyle = `rgba(255,233,168,${1 - bl})`; c.stroke();
      const xk = pop(t, k.ningun - .1, .25);
      if (xk > 0) at(c, CX, 700, 0, xk, xk, () => { line(c, [[-110, -110], [110, 110]], 34, INK); line(c, [[110, -110], [-110, 110]], 34, INK); line(c, [[-110, -110], [110, 110]], 18, RED); line(c, [[110, -110], [-110, 110]], 18, RED); });
      small(c, '"objeto"', CX, 880, pop(t, k.no5 - .1, .3), 60, CREAM);
    }
    if (gk > 0) { gift(c, CX, 720, 1.4 * gk, { rot: .06 * Math.sin(t * 5) }); sparkles(c, CX, 680, 360, t, k.era, 12); }
    stamp(c, '¡BROMA DE NAVIDAD!', CX, 260, pop(t, k.broma - .05, .25), -.06, 76, RED);
    capsule(c, { x: 830, y: 1110, s: .5, t, faces: 1 });
  }

  // 7: one played a 4 cm harmonica. The other, some bells. (Catalogue sizes on screen.)
  function armonica(c, t) {
    backdrop(c, '#1d2550', '#2e2a5a'); rays(c, CX, 480, t, 'rgba(255,240,200,.06)');
    const hk = pop(t, cut('armonica') + .05, .35), rk = tween(t, k.cuatro - .15, k.cuatro + .25, ease.out), bk = pop(t, k.otro - .15, .35);
    // harmonica: 4 cm at 140 px/cm → 560 px
    if (hk > 0) at(c, CX, 430, 0, hk, hk, () => harmonica(c, 0, 0, 1.87, { shine: hk }));
    if (rk > 0) { c.save(); c.globalAlpha = clamp(rk * 1.5); cmRuler(c, CX - 280, 600, 4, 140); c.restore(); }
    small(c, 'Armónica: 4 × 1,3 × 1 cm', CX, 230, pop(t, k.armonica6 - .05, .3), 46, CREAM);
    if (bk > 0) bells(c, CX, 790, 1.5 * bk, { t, shake: tween(t, k.cascabeles - .1, k.cascabeles + .2), rot: .05 * Math.sin(t * 3) });
    small(c, 'Cascabeles: 8 × 8,5 × 1 cm', CX, 1205, pop(t, k.cascabeles - .05, .3), 46, CREAM);
    small(c, 'Medidas del catálogo del Smithsonian', CX, 1270, pop(t, k.cascabeles + .2, .3), 28, MINT);
  }

  // 8: they hung them on the cabin wall with dental floss and Velcro
  function colgados(c, t) {
    cabin(c, t, { win: [870, 250], winR: 120 });
    // a wall panel with two velcro patches; the instruments hang from floss and swing (damped from the cut)
    box(c, 90, 420, 900, 780, 26, '#5c6472', 9);
    for (let i = 0; i < 6; i++) oval(c, 130 + i * 164, 450, 7, 7, 'rgba(255,255,255,.25)');
    const sw = (t0, ph) => .35 * Math.exp(-(t - t0) * .9) * Math.cos((t - t0) * 4.2 + ph) + .05 * Math.sin(t * 1.3 + ph);
    const v1 = [330, 520], v2 = [740, 520];
    for (const [vx, vy] of [v1, v2]) { box(c, vx - 50, vy - 30, 100, 60, 8, '#e8e0c8', 6); for (let i = 0; i < 4; i++) line(c, [[vx - 38 + i * 25, vy - 20], [vx - 38 + i * 25, vy + 20]], 3, 'rgba(52,18,47,.3)'); }
    const a1 = sw(cut('colgados'), 0), a2 = sw(cut('colgados') + .2, 1.4);
    at(c, v1[0], v1[1] + 10, a1, 1, 1, () => { line(c, [[0, 0], [0, 300]], 5, '#fffaf0'); harmonica(c, 0, 340, .9, { rot: -a1 * .3 }); });
    at(c, v2[0], v2[1] + 10, a2, 1, 1, () => { line(c, [[0, 0], [0, 230]], 5, '#fffaf0'); bells(c, 0, 250, 1.1, { t, shake: .3 }); });
    const fk = pop(t, k.hilo - .1, .3), vk = pop(t, k.velcro - .1, .3);
    if (fk > 0) { arrow(c, [230, 1060], [v1[0] - 8 + 150 * Math.sin(a1), v1[1] + 150], fk, GOLD); tag(c, 'hilo dental', fk, 1120, GOLD, 52, 270); }
    if (vk > 0) { arrow(c, [800, 1040], [v2[0] + 40, v2[1] + 40], vk, MINT); tag(c, 'velcro', vk, 1120, MINT, 52, 800); }
    tag(c, 'En la pared de la cabina', pop(t, k.pared - .1), 140, CREAM, 52);
  }

  // 9: they had rehearsed it two or three times... without telling anyone on the ground
  function ensayo(c, t) {
    backdrop(c, '#2a3a5a', '#3a3050');
    // a chalkboard with tally marks: one, two, three?
    box(c, 140, 160, 800, 330, 20, '#2f4a3a', 12);
    box(c, 140, 160, 800, 330, 20, 'rgba(0,0,0,0)', 0);
    text(c, 'ENSAYOS', 540, 230, 58, { fill: '#e8f0e0', lw: 0 });
    const marks = [k.ensayado + .1, k.dos, k.tres];
    marks.forEach((m, i) => { const mk = tween(t, m - .1, m + .1); if (mk > 0) line(c, [[360 + i * 90, 300], [360 + i * 90, 300 + 140 * mk]], 14, '#e8f0e0'); });
    qmark(c, 700, 380, pop(t, k.tres + .05, .3), GOLD, 140);
    const sh = tween(t, k.sin - .15, k.sin + .2, ease.out);
    const play = 1 - sh;
    astronaut(c, { x: 300, y: 1290, s: .85, t, who: 'a', mood: sh > .5 ? 'sly' : 'happy', look: .4, harp: play, shh: sh });
    astronaut(c, { x: 780, y: 1290, s: .85, t: t + 1, who: 'b', mood: sh > .5 ? 'sly' : 'happy', look: -.4, jingle: play, shake: play, shh: sh });
    if (play > .3) noteStream(c, 300, 760, t, play, { n: 5, len: 200, size: .6, spread: .6 });
    stamp(c, '¡CHSSS!', 540, 640, pop(t, k.sin - .05, .25), -.06, 90, RED);
    tag(c, 'sin avisar a nadie en tierra', pop(t, k.nadie - .1), 1230, GOLD, 48);
  }

  // 10: and from Houston they answered: you're too much!
  function houston(c, t) {
    controlRoom(c, t);
    const laugh = t > k.sois - .1;
    controller(c, { x: 200, y: 1010, s: .95, t, who: 'c1', mood: laugh ? 'laugh' : 'wow', look: .6, lookY: -.8 });
    controller(c, { x: 540, y: 1030, s: 1.05, t: t + 1, who: 'c2', mood: laugh ? 'laugh' : 'wow', talk: t > k.contestaron - .1 && t < k.sois - .1 ? 1 : 0 });
    controller(c, { x: 880, y: 1010, s: .95, t: t + 2, who: 'c3', mood: laugh ? 'laugh' : 'wow', look: -.6, lookY: -.8 });
    consoleDesk(c, 30, 1000, 1020, t);
    cup(c, 330, 990, 1, t, 0); cup(c, 760, 990, .9, t + .3, 0);
    tag(c, 'Houston', pop(t, k.houston - .1), 150, CREAM, 66);
    bubbleSay(c, CX, 400, pop(t, k.sois - .1, .3), ["You're too much, VI!"], 560, 620, { size: 68 });
    small(c, 'Transcripción de NASA, 1965', CX, 290, pop(t, k.sois + .1, .3), 30, MINT);
    if (laugh) for (let i = 0; i < 3; i++) { const x = 200 + i * 340, ph = (t * 1.2 + i * .3) % 1; small(c, 'JA', [110, 360, 970][i], 760 - 60 * ph, 1 - ph * .5, 48, GOLD); }
  }

  // 11: they were the first instruments to sound in space
  function primeros(c, t) {
    space(c, t);
    const ex = CX, ey = 860, er = 260;
    earth(c, ex, ey, er, t, { spin: .8 });
    // the two instruments orbit the Earth on one ellipse
    const orb = (ph) => { const a = t * 1.1 + ph; return [ex + Math.cos(a) * 420, ey + Math.sin(a) * 150, Math.sin(a)]; };
    c.save(); c.setLineDash([4, 22]); c.lineCap = 'round'; ell(c, ex, ey, 420, 150); c.lineWidth = 8; c.strokeStyle = 'rgba(255,233,168,.6)'; c.stroke(); c.restore();
    const [hx, hy] = orb(0), [bx, by] = orb(Math.PI);
    const draw = () => { harmonica(c, hx, hy, .5, { rot: .2 * Math.sin(t * 3) }); bells(c, bx, by - 30, .55, { t, shake: .6 }); };
    if (Math.sin(t * 1.1) < 0) { draw(); earth(c, ex, ey, er, t, { spin: .8, glow: 0 }); } else draw();
    noteStream(c, hx, hy, t, .8, { n: 4, len: 180, size: .5, spread: .8 });
    const pk = pop(t, k.primeros - .1, .3);
    big(c, 'LOS PRIMEROS', CX, 230, 100, pk, { fill: CREAM, rot: -.03 });
    big(c, 'INSTRUMENTOS', CX, 350, 100, pop(t, k.instrumentos - .1, .3), { fill: GOLD, rot: -.03 });
    big(c, 'EN EL ESPACIO', CX, 470, 80, pop(t, k.espacio - .1, .3), { fill: CREAM, rot: -.03 });
    small(c, '(cantar, ya habían cantado unos cosmonautas en 1962)', CX, 1230, pop(t, k.espacio + .2, .3), 30, MINT);
  }

  // 12: today they are in a museum in Washington. And before donating it, the astronaut tried the harmonica again...
  function museo(c, t) {
    backdrop(c, '#7a4a46', '#5a3438');
    for (let i = 0; i < 5; i++) { const x = 120 + i * 210; c.save(); c.globalAlpha = .12; shape(c, [[x - 40, 0], [x + 40, 0], [x + 160, 1300], [x - 160, 1300]], '#fff3c4', 0); c.restore(); }
    c.fillStyle = '#4a2a2e'; c.fillRect(0, 1250, W, H - 1250);
    vitrine(c, CX, 1230, 820, 470, t);
    const lift = tween(t, k.donarla - .1, k.probo + .1, ease.io);
    bells(c, 720, 640, .8, { t, shake: 0 });
    card(c, 720, 935, .9, ['Cascabeles', 'A19670148001'], { w: 360 });
    card(c, 360, 935, .9, ['Armónica', 'A19670148000'], { w: 360 });
    // the harmonica rises out of the case into a sleeved hand (no face: «el astronauta», not a portrait)
    const hx = lerp(360, 470, lift), hy = lerp(800, 520, lift);
    if (lift > 0) { const ax = hx + 220, ay = hy + 60; line(c, [[W + 60, ay + 200], [ax + 40, ay + 10]], 90, INK); line(c, [[W + 60, ay + 200], [ax + 40, ay + 10]], 72, '#4a5a7a'); oval(c, ax, ay, 46, 40, '#f1c09a', 7); }
    harmonica(c, hx, hy, .75, { rot: -.05 + .06 * Math.sin(t * 9) * lift, shine: tween(t, k.probo, k.probo + .3) });
    if (t > k.probo) noteStream(c, hx, hy - 40, t, tween(t, k.probo, k.probo + .3), { n: 6, len: 260, size: .6, spread: .7 });
    tag(c, 'Smithsonian, Washington', pop(t, k.washington - .15), 150, CREAM, 56);
    small(c, 'Donados en 1967', CX, 250, pop(t, k.antes - .1, .3), 40, GOLD);
    small(c, '(vitrina dibujada)', CX, 1290, pop(t, k.museo, .3), 28, CREAM);
  }

  // 13: «it performs quite well!»
  function final(c, t) {
    space(c, t);
    snow(c, t, { n: 50, speed: 70, alpha: .7 });
    earth(c, CX, 2050, 820, t, { spin: .8 });
    const hk = .55 + .45 * pop(t, cut('final'), .35);
    if (hk > 0) at(c, CX, 860, .08 * Math.sin(t * 8), hk, hk, () => harmonica(c, 0, 0, 1.4, { shine: 1 }));
    noteStream(c, CX, 820, t, hk, { n: 10, len: 480, size: .8, spread: 1.3 });
    bells(c, 160, 1060, .6, { t, shake: 1, rot: .3 * Math.sin(t * 6) });
    big(c, '¡FUNCIONA', CX, 260, 120, pop(t, k.funciona - .05, .3), { fill: CREAM, rot: -.04 });
    big(c, 'BASTANTE BIEN!', CX, 400, 110, pop(t, k.bastante - .05, .3), { fill: GOLD, rot: -.04 });
    small(c, '"it performs quite well"', CX, 520, pop(t, k.bien + .1, .3), 40, MINT);
    if (t > k.bien) sparkles(c, CX, 860, 380, t, k.bien, 12);
  }

  const shots = [
    ['hook', 0, hook],
    ['objeto', cut('objeto'), objeto],
    ['tension', cut('tension'), tension],
    ['entonces', cut('entonces'), entonces],
    ['jingle', cut('jingle'), jingle],
    ['broma', cut('broma'), broma],
    ['armonica', cut('armonica'), armonica],
    ['colgados', cut('colgados'), colgados],
    ['ensayo', cut('ensayo'), ensayo],
    ['houston', cut('houston'), houston],
    ['primeros', cut('primeros'), primeros],
    ['museo', cut('museo'), museo],
    ['final', cut('final'), final],
  ];
  const cue = (t, sfx, gain = 1, o = {}) => ({ t: +Math.max(0, t).toFixed(3), sfx, gain, ...o });
  // bell shakes: quick high taps on a steady beat while the instruments play
  const shakes = (t0, d, beat = .2, gain = .22) => { const out = []; for (let x = t0, i = 0; x < t0 + d; x += beat, i++) out.push(cue(x, 'tap', gain, { pitch: i % 2 ? 6.2 : 5.6 })); return out; };
  const beeps = (t0, nB = 3) => Array.from({ length: nB }, (_, i) => cue(t0 + i * .12, 'clonk', .18, { pitch: 4.2 }));
  const cues = [
    cue(.05, 'pop', .4), ...beeps(k.avisa - .1), cue(k.tenemos - .08, 'bubble', .55), cue(k.objeto0, 'sting', .45, { pitch: .9 }),
    cue(cut('objeto'), 'slide_up', .35, { pitch: 1.2 }), ...beeps(cut('objeto') + .2, 2), cue(k.satelite - .1, 'boing', .35, { pitch: 1.2 }), cue(k.va - .1, 'whoosh', .4), cue(k.reentrar - .05, 'thud', .55),
    cue(k.voces - .2, 'boing', .35, { pitch: .7 }), cue(k.tensas - .1, 'clonk', .35, { pitch: .8 }),
    cue(k.radio3 - .1, 'slide_up', .35, { pitch: 1.4 }),
    cue(k.suena - .15, 'shimmer', .7), cue(k.jingle - .08, 'sting', .5, { pitch: 1.2 }), ...shakes(k.suena - .1, L.jingle.end - k.suena + .6), cue(k.bells, 'shimmer', .5, { pitch: 1.3 }),
    cue(k.ningun - .1, 'snap', .5), cue(k.era - .1, 'pop', .55), cue(k.broma - .05, 'thud', .7), cue(k.navidad5, 'shimmer', .6),
    cue(cut('armonica') + .05, 'pop', .45), cue(k.cuatro - .15, 'slide_up', .35), cue(k.otro - .15, 'pop', .45), cue(k.cascabeles - .1, 'shimmer', .55, { pitch: 1.1 }), ...shakes(k.cascabeles - .05, .7, .15, .18),
    cue(cut('colgados'), 'whoosh', .35), cue(k.hilo - .1, 'pop', .4), cue(k.velcro - .1, 'snap', .4),
    ...[k.ensayado + .1, k.dos, k.tres].map(x => cue(x, 'tap', .45, { pitch: 1.6 })), cue(k.tres + .05, 'boing', .35, { pitch: 1.3 }), ...shakes(cut('ensayo') + .2, k.sin - cut('ensayo') - .4, .25, .12), cue(k.sin - .05, 'whoosh', .4, { pitch: .8 }),
    cue(k.houston - .1, 'pop', .45), ...beeps(k.contestaron - .05, 2), cue(k.sois - .1, 'bubble', .5), cue(k.sois + .1, 'laugh_bubbles', .45),
    cue(k.primeros - .1, 'pop', .45), cue(k.instrumentos - .1, 'pop', .45), cue(k.espacio - .1, 'shimmer', .55),
    cue(k.washington - .15, 'pop', .45), cue(k.donarla - .1, 'slide_up', .3), cue(k.probo, 'shimmer', .35, { pitch: .9 }),
    cue(cut('final'), 'pop', .4), cue(k.funciona - .05, 'sting', .55), cue(k.bien, 'shimmer', .7), ...shakes(k.bien + .1, .9, .18, .16),
  ].sort((a, b) => a.t - b.t);
  const music = { bpm: 100, sections: [{ t: 0, mood: 'sneaky' }, { t: cut('tension'), mood: 'danger' }, { t: cut('entonces'), mood: 'none' }, { t: cut('jingle'), mood: 'warm' },
    { t: cut('armonica'), mood: 'walk' }, { t: cut('ensayo'), mood: 'sneaky' }, { t: cut('houston'), mood: 'walk' }, { t: cut('primeros'), mood: 'warm' }] };
  return { duration, shots, cues, music };
}
