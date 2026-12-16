// "La sonda de las unidades": choreography. Every action is keyed to a spoken word from timing.json.
// Colour code: CORAL = libras (lbf), MINT = newtons (N). No people and no company names: the two programs are cartoon
// computers on generic Colorado / California badges. Altitudes follow the board's set only (226 / ~57 / 80 km), and 57 is
// always marked as an after-the-fact estimate. The probe is never shown hitting the ground.
import * as E from '/src/stage/engine.js';
import { CREAM, MUSTARD, CORAL, MINT, RED, BLUE, LIMB, altArc, altPoint, altY, alarm, apple, arrow, badge, blueprint, computer, curve, earth, envelope,
  line, mars, marsLimb, night, oval, paper, pill, probe, probeIcon, readout, ruler, seesaw, sheet, signal, sparkle, sparkles, sun, weight, box } from '/videos/sonda-unidades/cast.js';
const { clamp, lerp, inv, ease, tween, keys, hash, ring, at, ink, text, INK, W, H, CX, TAU } = E;

// ---------- helpers ----------
const pop = (t, a, d = .3) => ease.back(inv(a, a + d, t));
const fade = (t, a, b) => 1 - inv(a, b, t);
const big = (c, s, x, y, size, k, o = {}) => { if (k > 0) text(c, s, x, y, size, { s: k, fill: MUSTARD, lw: size * .16, ...o }); };
function tag(c, s, k, y = 150, fill = MUSTARD, size = 58, x = CX) {
  if (k <= 0) return;
  c.font = `${size}px Lilita`; const w = c.measureText(s).width + 90;
  at(c, x, y, -.03, k * .9, k * .9, () => { c.beginPath(); c.roundRect(-w / 2, -size * .9, w, size * 1.8, size * .9); ink(c, fill, 10); text(c, s, 0, 2, size, { lw: 0, fill: INK }); });
}
function stamp(c, s, x, y, k, rot = -.12, size = 76, col = RED) {
  if (k <= 0) return;
  c.font = `${size}px Lilita`; const w = c.measureText(s).width + 80;
  at(c, x, y, rot, k * 1.08, k * 1.08, () => { c.beginPath(); c.roundRect(-w / 2, -size * .85, w, size * 1.7, 18); c.fillStyle = 'rgba(255,245,235,.94)'; c.fill(); c.lineWidth = 26; c.strokeStyle = INK; c.stroke(); c.lineWidth = 14; c.strokeStyle = col; c.stroke(); text(c, s, 0, 4, size, { fill: col, lw: 12 }); });
}
// «lbf ≠ N» / «1 lbf = 4,45 N» in the two story colours
function units(c, parts, x, y, size, k, rot = 0) {
  if (k <= 0) return;
  c.font = `${size}px Lilita`;
  const gap = size * .25, ws = parts.map(([s]) => c.measureText(s).width), tot = ws.reduce((a, b) => a + b, 0) + gap * (parts.length - 1);
  at(c, x, y, rot, k, k, () => { let px = -tot / 2; parts.forEach(([s, col], i) => { text(c, s, px + ws[i] / 2, 0, size, { fill: col, lw: size * .17 }); px += ws[i] + gap; }); });
}
const bez = (a, b, d, u) => [(1 - u) ** 2 * a[0] + 2 * (1 - u) * u * b[0] + u * u * d[0], (1 - u) ** 2 * a[1] + 2 * (1 - u) * u * b[1] + u * u * d[1]];

export function create(T) {
  const n = s => s.toLowerCase().replace(/[^a-záéíóúñü0-9]/g, '');
  const when = (line, word, edge = 'start', nth = 0) => { // a misspelt cue must fail loudly, not drift
    const w = T.words.filter(x => x.line === line && n(x.w) === word)[nth];
    if (!w) throw new Error(`cue not found: ${line}/${word}`);
    return w[edge];
  };
  const L = Object.fromEntries(T.lines.map(l => [l.id, l])), cut = id => L[id].start - .14;
  const duration = Math.round((L.final.end + 1.6) * 30) / 30;
  const k = {
    nasa0: when('hook', 'nasa'), perdio: when('hook', 'perdió'), sonda: when('hook', 'sonda'), marte0: when('hook', 'marte'), fallo: when('hook', 'fallo'), unidades: when('hook', 'unidades'),
    dos: when('equipos', 'dos'), equipos: when('equipos', 'equipos'), nave: when('equipos', 'nave'), colorado: when('equipos', 'colorado'), navegacion1: when('equipos', 'navegación'), california: when('equipos', 'california'),
    programa: when('libras', 'programa'), tierra: when('libras', 'tierra'), empujones: when('libras', 'empujones'), libras: when('libras', 'libras'),
    pero2: when('newtons', 'pero'), navegacion2: when('newtons', 'navegación'), leia: when('newtons', 'leía'), newtons: when('newtons', 'newtons'),
    libra: when('factor', 'libra'), empuja: when('factor', 'empuja'), casi: when('factor', 'casi'), cuatro: when('factor', 'cuatro'), veces: when('factor', 'veces'), y4: when('factor', 'y'), media: when('factor', 'media'), newton: when('factor', 'newton'),
    cada: when('muchos', 'cada'), contaba: when('muchos', 'contaba'), menos5: when('muchos', 'menos'), habia: when('muchos', 'había'), muchisimos: when('muchos', 'muchísimos'), previsto: when('muchos', 'previsto'),
    nueve: when('nueve', 'nueve'), sumando: when('nueve', 'sumando'), error6: when('nueve', 'error'), pequenito: when('nueve', 'pequeñito'),
    algo: when('avisos', 'algo'), cuadraba: when('avisos', 'cuadraba'), comento: when('avisos', 'comentó'), pero7: when('avisos', 'pero'), resolvio: when('avisos', 'resolvió'),
    pasar: when('plan', 'pasar'), doscientos: when('plan', 'doscientos'), kilometros: when('plan', 'kilómetros'), marte8: when('plan', 'marte'),
    paso: when('real', 'pasó'), calculo: when('real', 'calculó'), menos9: when('real', 'menos'), sesenta: when('real', 'sesenta'),
    debajo: when('limite', 'debajo'), ochenta: when('limite', 'ochenta'), sobrevivia: when('limite', 'sobrevivía'),
    metio: when('silencio', 'metió'), detras: when('silencio', 'detrás'), marte11: when('silencio', 'marte'), nunca: when('silencio', 'nunca'), volvio: when('silencio', 'volvió'), senal: when('silencio', 'señal'),
    desintegro: when('destino', 'desintegró'), reboto: when('destino', 'rebotó'), espacio: when('destino', 'espacio'), nadie12: when('destino', 'nadie'),
    dijo: when('final', 'dijo'), nasa13: when('final', 'nasa'), problema: when('final', 'problema'), error13: when('final', 'error'), fue2: when('final', 'fue', 'start', 1), nadie13: when('final', 'nadie'), pillo: when('final', 'pilló'),
  };

  // 1: the NASA lost a probe at Mars... over units. The probe sails in, slips behind the planet, and «lbf ≠ N» lands.
  function hook(c, t) {
    night(c, t);
    // the probe cruises in above Mars, gets scared on «perdió», and slips behind the planet's limb after «unidades»
    const u0 = k.unidades + .1, u1 = k.unidades + .6;
    const px = keys(t, [[0, 380], [u0, 790], [u1, 850, ease.in]]), py = keys(t, [[0, 520], [u0, 530], [u1, 880, ease.in]]);
    probe(c, { x: px, y: py + 10 * Math.sin(t * 2.5) * (1 - inv(u0, u1, t)), s: keys(t, [[0, .72], [u0, .55], [u1, .42]]), rot: .25 * inv(u0, u1, t), t,
      mood: t > k.perdio ? 'scared' : 'happy', look: t > k.perdio ? -.5 : .6, puff: t < k.perdio ? inv(.15, .6, t) : 0 });
    mars(c, 700, 960, 280, t);
    tag(c, 'NASA · 1999', pop(t, k.nasa0 - .1), 150, CREAM, 58);
    big(c, '?', 950, 700, 150, pop(t, u1 - .1, .3), { fill: CREAM, rot: .2 });
    units(c, [['lbf', CORAL], ['≠', CREAM], ['N', MINT]], CX, 360, 160, pop(t, k.unidades - .05, .35), -.04);
  }

  // 2: two teams: the spacecraft in Colorado, the navigation in California
  function equipos(c, t) {
    blueprint(c, t);
    tag(c, '1998 · un satélite del tiempo para Marte', pop(t, cut('equipos') + .05), 150, CREAM, 42);
    const a = pop(t, k.nave - .1), b = pop(t, k.navegacion1 - .1);
    if (a > 0) badge(c, 270, 400, a, 'mountain', t);
    if (b > 0) badge(c, 810, 400, b, 'palm', t);
    probeIcon(c, 580, 400, .9 * pop(t, k.dos - .1), 0);
    pill(c, 'LA NAVE', 270, 560, a, { size: 46, fill: MUSTARD });
    pill(c, 'NAVEGACIÓN', 810, 560, b, { size: 46, fill: MINT });
    if (a > 0) text(c, 'Colorado', 270, 640, 44, { s: pop(t, k.colorado - .1), fill: CREAM, lw: 8 });
    if (b > 0) text(c, 'California', 810, 640, 44, { s: pop(t, k.california - .1), fill: CREAM, lw: 8 });
    const ca = pop(t, cut('equipos') - .15), cb = pop(t, k.equipos - .12);
    const lp = (c2, x, kind) => computer(c, { x, y: 1210, s: .8 * (kind ? cb : ca), t, body: kind ? '#cfeee2' : '#f6dcc6', mood: 'happy', look: kind ? -.5 : .5, blink: hash(Math.floor(t * 3) + x) > .93 ? 1 : 0,
      screen: kind ? () => { c.save(); c.setLineDash([12, 12]); curve(c, [-110, 60], [-20, -110], [110, -40], 6, MINT); c.restore(); oval(c, 110, -40, 16, 16, CORAL, 4); } : () => { probeIcon(c, 30, 0, .9, 0); } });
    if (ca > 0) lp(c, 270, 0);
    if (cb > 0) lp(c, 810, 1);
    // a dotted link between the two desks, with a data blip travelling along it
    if (cb > .9) { c.save(); c.setLineDash([4, 26]); line(c, [[460, 1050], [620, 1050]], 10, BLUE[2]); c.restore(); oval(c, lerp(460, 620, (t * .8) % 1), 1050, 12, 12, MUSTARD, 4); }
  }

  // 3: a program on the ground wrote the thruster pushes... in pounds
  function libras(c, t) {
    blueprint(c, t, { pan: t * 10 });
    badge(c, 160, 560, .7, 'mountain', t);
    const lb = t > k.libras - .05;
    computer(c, { x: CX, y: 1250, s: 1.32, t, body: '#f6dcc6', mood: 'happy', look: .3, talk: inv(k.libras - .1, k.libras, t) * fade(t, k.libras + .5, k.libras + .6),
      screen: () => {
        const pf = t > k.empujones - .1 ? ((t - k.empujones + .1) * 1.4) % 1 : 0;
        probeIcon(c, -40, -50, .8, 0);
        if (pf > 0) for (let i = 0; i < 3; i++) oval(c, -10 + 30 * pf + i * 12, -82 - 20 * pf - i * 6, (8 + 5 * i) * Math.sin(pf * Math.PI), (7 + 4 * i) * Math.sin(pf * Math.PI), '#fffaf0', 0);
        readout(c, '1', lb ? 'lbf·s' : '…', lb ? CORAL : '#9fe8d0', { y: 55, size: 84, usize: 54 });
      } });
    tag(c, 'Un programa en tierra', pop(t, k.programa - .1), 150, CREAM, 56);
    big(c, '¡EN LIBRAS!', CX, 440, 120, pop(t, k.libras - .05, .3), { fill: CORAL, rot: -.05 });
    if (lb) weight(c, 900, lerp(300, 560, tween(t, k.libras, k.libras + .25, ease.in)), .5);
  }

  // 4: ...but the navigation program read them as newtons: same number, another unit
  function newtons(c, t) {
    blueprint(c, t);
    const fly = tween(t, k.pero2, k.leia, ease.io), arrived = t > k.leia;
    const nn = t > k.newtons - .05;
    computer(c, { x: 270, y: 1230, s: .84, t, body: '#f6dcc6', mood: 'happy', look: .6, screen: () => readout(c, '1', 'lbf·s', CORAL, { y: 0, size: 84, usize: 54 }) });
    computer(c, { x: 810, y: 1230, s: .84, t, body: '#cfeee2', mood: nn ? 'happy' : 'confused', look: arrived ? 0 : -.6,
      screen: () => { if (arrived) readout(c, '1', nn ? 'N·s' : '…', nn ? MINT : '#9fe8d0', { y: 0, size: 84, usize: 54 }); } });
    if (fly > 0 && !arrived) { const p = bez([270, 980], [540, 560], [810, 980], fly); sheet(c, p[0], p[1], .8 * (1 - .4 * fly), ['1', 'lbf·s'], { rot: -.2 + .4 * fly, col: CORAL }); }
    tag(c, 'El de navegación', pop(t, k.navegacion2 - .1), 150, CREAM, 56);
    pill(c, 'LIBRAS', 270, 730, pop(t, cut('newtons') + .1), { size: 50, fill: CORAL });
    pill(c, 'NEWTONS', 810, 730, pop(t, k.newtons - .05), { size: 50, fill: MINT });
    const m = pop(t, k.newtons + .35, .3);
    big(c, 'MISMO NÚMERO...', CX, 340, 84, m, { fill: CREAM, rot: -.03 });
    big(c, '¡OTRA UNIDAD!', CX, 450, 96, pop(t, k.newtons + .6, .3), { fill: MUSTARD, rot: -.03 });
  }

  // 5: one pound of force is almost four and a half newtons: an iron weight against apples on a seesaw
  function factor(c, t) {
    paper(c, t);
    const drops = [k.casi, k.cuatro, k.veces, k.y4, k.media];
    const nApples = drops.filter(d => t > d + .18).length;
    const ks = [[cut('factor'), 0], [k.libra + .2, .24, ease.out]];
    drops.forEach((d, i) => ks.push([d + .18, .24 * (1 - Math.min(4.45, i + 1) / (i < 4 ? 4.45 : 4.5)), ease.out]));
    let tilt = keys(t, ks);
    if (t > k.media + .18) tilt = 0;
    tilt += .03 * ring(t, k.libra + .2, 2, 4) + .02 * drops.reduce((a, d) => a + ring(t, d + .18, 3, 6), 0);
    const wy = lerp(-700, 0, tween(t, k.libra - .05, k.libra + .2, ease.in));
    const SLOTS = [[-110, 0], [0, 0], [110, 0], [-55, -92], [55, -92]];
    seesaw(c, CX, 1250, tilt, {
      left: c2 => { if (t > k.libra - .05) weight(c, 0, wy, .9); },
      right: c2 => drops.forEach((d, i) => {
        const yy = lerp(-800, 0, tween(t, d - .05, d + .18, ease.in)); if (t < d - .05) return;
        apple(c, SLOTS[i][0], SLOTS[i][1] + yy, .72, { half: i === 4 });
      }),
    });
    tag(c, 'Libra contra newton', pop(t, cut('factor') + .05), 150, CREAM, 56);
    const count = ['', '1', '2', '3', '4', '4 y ½'][nApples];
    if (nApples) { const px = CX + Math.cos(tilt) * 860 * .34, py = 1080 + Math.sin(-tilt) * 860 * .34 - 230; text(c, count, px, py, 76, { fill: MINT, lw: 13, s: 1 + .15 * ring(t, drops[nApples - 1] + .18, 3, 6) }); }
    units(c, [['1 lbf', CORAL], ['=', MUSTARD], ['4,45 N', MINT]], CX, 400, 118, pop(t, k.newton - .1, .35), -.03);
    if (t > k.newton) sparkles(c, CX, 400, 380, t, k.newton, 10, '#fff0a0');
  }

  // 6: each little push counted short... and there were many more of them than planned
  function muchos(c, t) {
    night(c, t);
    const slow = [], fast = [];
    for (let p = k.cada; p < k.habia - .1; p += .55) slow.push(p);
    for (let p = k.habia - .05; p < L.muchos.end + .6; p += .17) fast.push(p);
    const all = slow.concat(fast), last = all.filter(p => p <= t).at(-1) ?? -9;
    const pf = inv(last, last + .45, t);
    const dizzy = t > k.muchisimos + .3;
    probe(c, { x: 560, y: 600, s: 1, rot: .05 * Math.sin(t * 2) + (dizzy ? .08 * Math.sin(t * 9) : 0), t, mood: dizzy ? 'dizzy' : 'happy', look: -.4, puff: pf > 0 && pf < 1 ? pf : 0 });
    // the arrows: what each push really did vs what the navigation counted
    const ar = pop(t, k.contaba - .1) * fade(t, k.habia, k.habia + .3);
    if (ar > 0) {
      c.save(); c.globalAlpha = clamp(ar);
      const kick = 1 + .06 * ring(t, last, 3, 6);
      arrow(c, [830, 900], [830 - 420 * kick, 900], 24, CORAL);
      pill(c, 'REAL', 300, 900, ar, { size: 44, fill: CORAL });
      const mn = pop(t, k.menos5 - .1);
      arrow(c, [830, 1040], [830 - 94 * kick, 1040], 24, MINT);
      pill(c, 'CONTADO', 560, 1040, mn, { size: 44, fill: MINT });
      c.restore();
    }
    // tally marks: how many pushes happened
    const nT = fast.filter(p => p <= t).length;
    for (let i = 0; i < Math.min(nT, 30); i++) {
      const g = Math.floor(i / 5), j = i % 5, x0 = 130 + g * 150, y0 = 1010;
      if (j < 4) line(c, [[x0 + j * 26, y0], [x0 + j * 26, y0 + 110]], 10, CREAM);
      else line(c, [[x0 - 14, y0 + 90], [x0 + 92, y0 + 20]], 10, MUSTARD);
    }
    tag(c, '10 a 14 veces más de lo previsto', pop(t, k.muchisimos - .1), 150, CORAL, 46);
    if (t < k.muchisimos - .1) tag(c, 'Cada empujoncito...', pop(t, k.cada - .1), 150, CREAM, 52);
  }

  // 7: nine months adding up a tiny error: the real path slides below the planned one
  function nueve(c, t) {
    blueprint(c, t);
    const Ep = [170, 1130], Mp = [850, 330];
    earth(c, ...Ep, 62, t); mars(c, ...Mp, 110, t);
    const P = u => bez(Ep, [250, 360], [722, 236], u), R = u => { const a = P(u), b = bez(Ep, [330, 450], [748, 302], u), w = u ** 2.2; return [lerp(a[0], b[0], w), lerp(a[1], b[1], w)]; };
    c.save(); c.setLineDash([18, 18]); c.beginPath(); for (let i = 0; i <= 60; i++) { const p = P(i / 60); i ? c.lineTo(...p) : c.moveTo(...p); }
    c.lineCap = 'round'; c.lineWidth = 18; c.strokeStyle = INK; c.stroke(); c.lineWidth = 8; c.strokeStyle = MINT; c.stroke(); c.restore();
    const u = tween(t, cut('nueve') + .1, L.nueve.end + .2, x => x);
    c.beginPath(); for (let i = 0; i <= 60; i++) { const p = R(u * i / 60); i ? c.lineTo(...p) : c.moveTo(...p); }
    c.lineCap = 'round'; c.lineWidth = 20; c.strokeStyle = INK; c.stroke(); c.lineWidth = 10; c.strokeStyle = CORAL; c.stroke();
    for (let i = 1; i < 12; i++) { const uu = i / 12; if (uu > u) break; const p = R(uu); oval(c, p[0], p[1], 9, 9, '#fffaf0', 4); } // a little puff mark at each push
    const h = R(u), h2 = R(Math.min(1, u + .01)), ang = Math.atan2(h2[1] - h[1], h2[0] - h[0]);
    probeIcon(c, h[0], h[1], .9, ang);
    pill(c, 'PREVISTO', 430, 250, pop(t, cut('nueve') + .1), { size: 42, fill: MINT });
    pill(c, 'REAL', 640, 500, pop(t, k.sumando - .1), { size: 42, fill: CORAL });
    const month = Math.max(1, Math.min(9, 1 + Math.floor(u * 9)));
    at(c, 800, 960, .05, pop(t, k.nueve - .1), pop(t, k.nueve - .1), () => {
      box(c, -130, -120, 260, 240, 22, CREAM, 9);
      c.save(); c.beginPath(); c.roundRect(-130, -120, 260, 70, [22, 22, 0, 0]); c.fillStyle = CORAL; c.fill(); c.restore();
      line(c, [[-130, -50], [130, -50]], 8);
      text(c, 'MES', 0, -84, 42, { lw: 0, fill: INK }); text(c, String(month), 0, 40, 120, { lw: 0, fill: INK });
    });
    if (t > k.error6) { const a = pop(t, k.error6 - .05); text(c, '+ error', 560, 620, 60, { s: a, fill: CORAL, lw: 11, rot: -.06 }); }
  }

  // 8: something didn't add up; it was mentioned (by e-mail)... but never resolved
  function avisos(c, t) {
    paper(c, t);
    computer(c, { x: 250, y: 1240, s: .7, t, body: '#f6dcc6', mood: 'worried', look: .6, sweat: tween(t, k.cuadraba, k.cuadraba + .3), screen: () => { box(c, -110, -60, 150, 30, 8, MINT, 0); box(c, -110, 10, 210, 30, 8, CORAL, 0); if (Math.sin(t * 9) > 0) text(c, '≠', 90, -44, 64, { lw: 0, fill: CREAM }); } });
    computer(c, { x: 830, y: 1240, s: .7, t, body: '#cfeee2', mood: 'confused', look: -.6, screen: () => text(c, '?', 0, 0, 150, { lw: 0, fill: MUSTARD, s: 1 + .08 * Math.sin(t * 5) }) });
    const mails = [k.cuadraba + .1, k.comento - .1, k.comento + .2, k.pero7 - .05, k.pero7 + .25];
    mails.forEach((m, i) => {
      const u = inv(m, m + .7, t); if (u <= 0 || u >= 1) return;
      const dir = i % 2 ? -1 : 1, x = lerp(CX - dir * 290, CX + dir * 290, u), y = 960 - 150 * Math.sin(u * Math.PI);
      envelope(c, x, y, .65, .3 * dir * (u - .5), '?');
    });
    const al = t > k.resolvio;
    alarm(c, CX, 640, 1, { t, glow: 0 });
    tag(c, 'Algo no cuadraba', pop(t, k.algo - .1), 150, CREAM, 58);
    pill(c, 'por e-mail', CX, 1110, pop(t, k.comento - .1), { size: 42, fill: CREAM });
    pill(c, 'sin pulsar', CX, 700, pop(t, k.pero7 - .05) * (al ? 0 : 1), { size: 36, fill: MUSTARD });
    stamp(c, 'SIN RESOLVER', CX, 480, pop(t, k.resolvio - .05, .25), -.12, 80);
  }

  // 9-11: the arrival diagram. One Mars, three beats: the plan, what happened, the survival line.
  const XS = 200, XE = 940;
  const SWOOP = x => lerp(226, 57, ease.io(inv(XS + 60, 780, x))); // what really happened: a path that sinks as it goes
  function arrival(c, t, o) {
    const { alt, px, danger = 0, show57 = 0, show80 = 0, heat = 0, mood = 'happy', trail = null } = o;
    night(c, t);
    marsLimb(c, t, { danger });
    if (show80 > 0) { // the no-survival zone under 80 km
      const r = LIMB.R + 80 * LIMB.kmPx, cy = LIMB.top + LIMB.R;
      c.save(); c.beginPath(); c.arc(LIMB.cx, cy, r, Math.PI, TAU); c.arc(LIMB.cx, cy, LIMB.R, TAU, Math.PI, true); c.closePath();
      c.fillStyle = `rgba(232,67,79,${(.25 + .15 * Math.sin(t * 8)) * show80})`; c.fill(); c.restore();
    }
    altArc(c, 226, 8, MINT, [22, 20]);
    if (show80 > 0) { c.save(); c.globalAlpha = clamp(show80); altArc(c, 80, 10, RED); c.restore(); }
    if (trail) { c.beginPath(); trail.forEach((p, i) => i ? c.lineTo(...p) : c.moveTo(...p)); c.lineCap = 'round'; c.lineWidth = 20; c.strokeStyle = INK; c.stroke(); c.lineWidth = 10; c.strokeStyle = CORAL; c.stroke(); }
    ruler(c, 92, 1262, 1000, { rot: -Math.PI / 2, size: 84, ticks: 18, label: 1, step: 50, unit: '' });
    text(c, 'km', 92, 236, 44, { fill: MUSTARD, lw: 9 });
    const p = altPoint(alt, px), p2 = altPoint(alt, px + 4);
    probe(c, { x: p[0], y: p[1] - 30, s: .42, rot: Math.atan2(p2[1] - p[1], 4), t, mood, look: .5, heat });
    text(c, '(esquema)', 960, 1212, 34, { fill: CREAM, lw: 7 });
    if (show57 > 0) { altArc(c, 57, 6, CORAL, [8, 16]); }
  }
  function plan(c, t) {
    const px = lerp(XS + 60, 560, tween(t, cut('plan'), L.plan.end + .6, x => x));
    arrival(c, t, { alt: 226, px });
    tag(c, 'Llegada a Marte · 23 sept 1999', pop(t, cut('plan') + .05), 150, CREAM, 46);
    pill(c, '226 km · previsto', 760, altPoint(226, 760)[1] - 70, pop(t, k.doscientos - .1), { size: 44, fill: MINT });
  }
  function real(c, t) {
    const t0 = cut('real'), u = tween(t, k.paso, k.sesenta + .1, ease.io);
    const pxAt = tt => lerp(XS + 20, 860, tween(tt, t0, L.real.end + .4, x => x)), altAt = tt => SWOOP(pxAt(tt));
    const trail = []; for (let i = 0; i <= 30; i++) { const tt = lerp(t0, t, i / 30); trail.push(altPoint(altAt(tt), pxAt(tt))); }
    arrival(c, t, { alt: altAt(t), px: pxAt(t), mood: u > .5 ? 'scared' : 'worried', show57: pop(t, k.sesenta - .1), trail });
    pill(c, '226 km · previsto', 760, altPoint(226, 760)[1] - 70, 1, { size: 44, fill: MINT });
    pill(c, '≈57 km · estimado después', 600, 1150, pop(t, k.sesenta - .1), { size: 38, fill: CORAL });
    big(c, '¡MENOS DE 60 KM!', CX + 50, 230, 80, pop(t, k.menos9 - .05, .3), { fill: CORAL, rot: -.04 });
  }
  function limite(c, t) {
    const t0 = cut('real');
    const pxAt = tt => lerp(XS + 20, 860, tween(tt, t0, L.real.end + .4, x => x)) + 30 * Math.max(0, tt - L.real.end - .4);
    const trail = []; for (let i = 0; i <= 40; i++) { const tt = lerp(t0, t, i / 40); trail.push(altPoint(SWOOP(pxAt(tt)), pxAt(tt))); }
    const z = tween(t, k.ochenta - .1, k.ochenta + .3);
    arrival(c, t, { alt: 57, px: pxAt(t), mood: 'scared', show57: 1, show80: z, danger: z, heat: tween(t, k.ochenta, k.sobrevivia + .3), trail });
    pill(c, '≈57 km · estimado después', 600, 1150, 1, { size: 38, fill: CORAL });
    pill(c, 'Mínimo: 80 km', 330, altPoint(80, 330)[1] - 64, pop(t, k.ochenta - .1), { size: 46, fill: RED, col: CREAM });
    big(c, '¡DEMASIADO BAJO!', CX + 50, 230, 82, pop(t, k.sobrevivia - .05, .3), { fill: RED, rot: -.04 });
  }

  // 12: it slipped behind Mars... and never called again
  function silencio(c, t) {
    night(c, t);
    const E0 = [160, 300];
    earth(c, ...E0, 58, t);
    const MX = 600, MY = 860, MR = 320;
    const u = tween(t, cut('silencio'), k.marte11 + .1, ease.in);
    const p = [lerp(1000, MX + 60, u), lerp(470, MY - 40, u)];
    const hidden = Math.hypot(p[0] - MX, p[1] - MY) < MR - 30;
    if (!hidden) signal(c, p[0], p[1], t, 1, { ang: Math.atan2(E0[1] - p[1], E0[0] - p[0]), len: 260, col: MINT });
    probe(c, { x: p[0], y: p[1], s: lerp(.5, .3, u), rot: -.3, t, mood: 'worried', look: -.6 });
    mars(c, MX, MY, MR, t);
    if (t > k.nunca - .1) { // Earth keeps listening: rings that find nothing
      signal(c, E0[0], E0[1], t, pop(t, k.nunca - .1), { ang: Math.atan2(MY - E0[1], MX - E0[0]), len: 420, col: CREAM, speed: .8 });
      pill(c, 'SIN SEÑAL', 190, 420, pop(t, k.nunca), { size: 44, fill: RED, col: CREAM });
    }
    tag(c, '23 sept 1999', pop(t, cut('silencio') + .05), 150, CREAM, 56);
    pill(c, 'Se ocultó 49 s antes de lo previsto', CX, 1250, pop(t, k.marte11 - .05), { size: 38, fill: MUSTARD });
  }

  // 13: burnt up in the air? or bounced off into space? nobody knows
  function destino(c, t) {
    night(c, t);
    // left: the atmosphere streak
    c.save(); c.beginPath(); c.rect(0, 0, CX, H); c.clip();
    const g = c.createRadialGradient(270, 1700, 700, 270, 1700, 960); g.addColorStop(0, 'rgba(255,140,90,.6)'); g.addColorStop(1, 'rgba(255,140,90,0)'); c.fillStyle = g; c.fillRect(0, 700, CX, 1300);
    oval(c, 270, 1700, 700, 700, '#f08a62', 11);
    const a = tween(t, cut('destino') - .2, k.desintegro + 1.2, x => x), sp = [lerp(80, 400, a), lerp(520, 1000, a)];
    for (let i = 0; i < 14; i++) { const kk = i / 14, q = [sp[0] - 280 * kk, sp[1] - 420 * kk]; oval(c, q[0] + 8 * Math.sin(t * 20 + i), q[1], 30 * (1 - kk), 30 * (1 - kk), i % 2 ? 'rgba(255,200,90,.85)' : 'rgba(255,120,60,.8)'); }
    probe(c, { x: sp[0], y: sp[1], s: .3, rot: .9, t, mood: 'scared', heat: 1 });
    c.restore();
    // right: tumbling away towards the Sun's space
    c.save(); c.beginPath(); c.rect(CX, 0, CX, H); c.clip();
    sun(c, 930, 640, 70, t);
    const b = tween(t, k.reboto - .2, L.destino.end + 1.2, x => x);
    probe(c, { x: lerp(780, 930, b), y: lerp(1100, 880, b), s: lerp(.42, .2, b), rot: t * 3, t, mood: 'dizzy', look: 0 });
    c.restore();
    line(c, [[CX, 240], [CX, 1240]], 10, CREAM);
    pill(c, '¿Se desintegró?', 270, 330, pop(t, k.desintegro - .1), { size: 44, fill: CORAL });
    pill(c, '¿O rebotó al espacio?', 810, 330, pop(t, k.reboto - .1), { size: 40, fill: MINT });
    big(c, '?', CX, 760, 260, pop(t, k.nadie12 - .1, .35), { fill: MUSTARD, rot: .08 * Math.sin(t * 3) });
  }

  // 14: «the problem was not the error...»: the quote card, and the seesaw balanced at last
  function final(c, t) {
    paper(c, t);
    tag(c, 'Como dijo la NASA', pop(t, cut('final') + .05), 160, CREAM, 54);
    const cardK = pop(t, cut('final') - .05, .35);
    if (cardK > 0) at(c, CX, 560, -.02, cardK, cardK, () => {
      box(c, -470, -250, 940, 500, 34, '#fffaf0', 10);
      text(c, '«', -400, -170, 120, { fill: CORAL, lw: 0 });
      const ls = [['El problema no fue el error,', k.problema - .1], ['fue el fallo de nuestros', k.fue2 - .1], ['controles para detectarlo»', k.nadie13 - .1]];
      ls.forEach(([s, tt], i) => { const a = pop(t, tt, .3); if (a > 0) text(c, s, 0, -130 + i * 96, 60, { s: a, fill: INK, lw: 0 }); });
      text(c, 'Edward Weiler, NASA, 1999', 120, 190, 40, { fill: '#8a5a3a', lw: 0, s: pop(t, k.problema, .3) });
    });
    at(c, CX, 1250, 0, .62, .62, () => seesaw(c, 0, 0, .02 * Math.sin(t * 1.5), {
      left: () => weight(c, 0, 0, .9),
      right: () => [[-110, 0], [0, 0], [110, 0], [-55, -92], [55, -92]].forEach(([x, y], i) => apple(c, x, y, .72, { half: i === 4 })),
    }));
    units(c, [['1 lbf', CORAL], ['=', MUSTARD], ['4,45 N', MINT]], CX, 920, 76, pop(t, k.pillo + .2, .35), -.02);
    if (t > k.pillo + .2) sparkles(c, CX, 1000, 360, t, k.pillo + .2, 9, '#ffd25a');
  }

  const shots = [
    ['hook', 0, hook], ['equipos', cut('equipos'), equipos], ['libras', cut('libras'), libras], ['newtons', cut('newtons'), newtons],
    ['factor', cut('factor'), factor], ['muchos', cut('muchos'), muchos], ['nueve', cut('nueve'), nueve], ['avisos', cut('avisos'), avisos],
    ['plan', cut('plan'), plan], ['real', cut('real'), real], ['limite', cut('limite'), limite], ['silencio', cut('silencio'), silencio],
    ['destino', cut('destino'), destino], ['final', cut('final'), final],
  ];
  const cue = (t, sfx, gain = 1, o = {}) => ({ t: +Math.max(0, t).toFixed(3), sfx, gain, ...o });
  const cues = [
    cue(.15, 'jet', .35), cue(k.nasa0 - .1, 'pop', .5), cue(k.perdio, 'whoosh', .7, { pitch: .8 }), cue(k.marte0 + .35, 'pop', .5, { pitch: 1.3 }), cue(k.fallo - .1, 'slide_up', .5), cue(k.unidades - .05, 'clonk', .8),
    cue(cut('equipos') + .05, 'pop', .4), cue(k.dos - .1, 'pop', .4, { pitch: 1.2 }), cue(k.nave - .1, 'pop', .6), cue(k.navegacion1 - .1, 'pop', .6, { pitch: 1.15 }), cue(k.colorado, 'tap', .4), cue(k.california, 'tap', .4, { pitch: 1.2 }),
    cue(k.programa - .1, 'pop', .5), cue(k.empujones - .1, 'jet', .4, { pitch: 1.4 }), cue(k.libras - .05, 'thud', .9), cue(k.libras + .2, 'clonk', .5),
    cue(cut('newtons') + .1, 'pop', .4), cue(k.pero2, 'whoosh', .5), cue(k.leia, 'tap', .5), cue(k.newtons - .05, 'pop', .7, { pitch: 1.2 }), cue(k.newtons + .35, 'sting', .6), cue(k.newtons + .6, 'boing', .5),
    cue(k.libra + .15, 'thud', 1), ...[k.casi, k.cuatro, k.veces, k.y4, k.media].map((d, i) => cue(d + .16, 'boing', .45, { pitch: 1 + i * .1 })), cue(k.newton - .1, 'shimmer', .7),
    cue(k.contaba - .1, 'pop', .4), cue(k.menos5 - .1, 'boing', .4, { pitch: .7 }), ...[0, 1, 2, 3, 4, 5, 6, 7].map(i => cue(k.habia + i * .17, 'tap', .3, { pitch: 1.2 + i * .05 })), cue(k.muchisimos - .1, 'slide_up', .5),
    cue(k.nueve - .1, 'pop', .5), cue(k.sumando, 'slide_up', .4, { pitch: .7 }), cue(k.error6 - .05, 'pop', .5, { pitch: .9 }),
    cue(k.algo - .1, 'pop', .4), ...[k.cuadraba + .1, k.comento - .1, k.comento + .2, k.pero7 - .05, k.pero7 + .25].map((m, i) => cue(m, 'whoosh', .3, { pitch: 1.3 + i * .05 })), cue(k.resolvio - .05, 'thud', .9),
    cue(cut('plan') + .05, 'pop', .4), cue(k.doscientos - .1, 'pop', .5, { pitch: 1.1 }),
    cue(k.paso, 'slide_up', .5, { pitch: .6 }), cue(k.menos9 - .05, 'sting', .7), cue(k.sesenta - .1, 'pop', .5),
    cue(k.ochenta - .1, 'snap', .7), cue(k.sobrevivia - .05, 'thud', .8),
    cue(cut('silencio') + .05, 'pop', .4), cue(k.marte11 - .05, 'whoosh', .5, { pitch: .7 }), cue(k.nunca, 'pop', .3, { pitch: .8 }),
    cue(k.desintegro - .2, 'jet', .5, { pitch: .8 }), cue(k.reboto - .1, 'boing', .5), cue(k.nadie12 - .1, 'clonk', .6),
    cue(k.dijo, 'slide_up', .4), cue(k.problema - .1, 'pop', .4), cue(k.fue2 - .1, 'pop', .4, { pitch: 1.1 }), cue(k.nadie13 - .1, 'pop', .4, { pitch: 1.2 }), cue(k.pillo + .2, 'shimmer', .7),
  ].sort((a, b) => a.t - b.t);
  const music = { bpm: 100, sections: [{ t: 0, mood: 'walk' }, { t: cut('libras'), mood: 'sneaky' }, { t: cut('factor'), mood: 'walk' }, { t: cut('nueve'), mood: 'sneaky' },
    { t: cut('plan'), mood: 'danger' }, { t: cut('silencio'), mood: 'none' }, { t: cut('destino'), mood: 'sneaky' }, { t: cut('final'), mood: 'warm' }] };
  return { duration, shots, cues, music };
}
