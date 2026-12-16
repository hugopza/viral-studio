// "Wombat cubos": choreography. Every action is keyed to a spoken word from timing.json.
// Facts on screen follow sources.json: the common wombat (Australia) is the only known animal with cube-shaped poo;
// cubes of about 2 cm with rounded edges; CT scans show a round exit, so the cubes are made inside, in the last 17 % of
// the intestine; there the wall has bands twice as thick and four times stiffer; «según los investigadores» (hypothesis +
// model) the stiff bands make the corners when the gut squeezes; droppings left by rocks and logs as scent messages
// (never «territorio»); «quizá» they don't roll away, untested; Ig Nobel Prize in Physics 2019, «first laugh, then think».
// Everything is a pure function of t: no Math.random, no state between frames.
import * as E from '/src/stage/engine.js';
import {
  CREAM, GOLD, RED, TEAL, PINK, POO, WET, STIFF, SOFT, backdrop, box, bush, conveyor, crossSection, cube, curve, gut, line, log, lump,
  miniFace, mix, monitor, oval, pellet, rock, round, ruler, sausage, scent, shape, sparkle, sparkles, stroke, superPath, track, trophy, tube, wombat,
} from '/videos/wombat-cubos/cast.js';
const { clamp, lerp, inv, ease, tween, hash, at, ell, ink, text, ring, INK, W, H, CX, TAU } = E;
const BLUE = '#2f7fb8', AMBER = '#e8902a';

// ---------- helpers (same vocabulary as earlier videos) ----------
const pop = (t, a, d = .3) => ease.back(inv(a, a + d, t));
const big = (c, s, x, y, size, k, o = {}) => { if (k > 0) text(c, s, x, y, size, { s: k, fill: GOLD, lw: size * .16, ...o }); };
function tag(c, s, k, y = 150, fill = GOLD, size = 62, x = CX) {
  if (k <= 0) return;
  c.font = `${size}px Lilita`; const w = c.measureText(s).width + 90;
  at(c, x, y, -.03, k * .9, k * .9, () => { c.beginPath(); c.roundRect(-w / 2, -size * .9, w, size * 1.8, size * .9); ink(c, fill, 10); text(c, s, 0, 2, size, { lw: 0, fill: INK }); });
}
function stamp(c, s, x, y, k, rot = -.1, size = 84, col = RED) {
  if (k <= 0) return;
  c.font = `${size}px Lilita`; const w = c.measureText(s).width + 80;
  at(c, x, y, rot, k * 1.08, k * 1.08, () => { c.beginPath(); c.roundRect(-w / 2, -size * .85, w, size * 1.7, 18); c.fillStyle = 'rgba(255,248,240,.95)'; c.fill(); c.lineWidth = 26; c.strokeStyle = INK; c.stroke(); c.lineWidth = 14; c.strokeStyle = col; c.stroke(); text(c, s, 0, 4, size, { fill: col, lw: 12 }); });
}
function chip(c, s, x, y, k, size = 40, fill = 'rgba(40,20,50,.88)', col = CREAM) {
  if (k <= 0) return;
  c.font = `${size}px Lilita`; const w = c.measureText(s).width + 50;
  at(c, x, y, 0, k, k, () => { c.beginPath(); c.roundRect(-w / 2, -size * .8, w, size * 1.6, size * .8); ink(c, fill, 7); text(c, s, 0, 2, size, { lw: 0, fill: col }); });
}
function arrow(c, a, b, k = 1, col = CREAM, bend = .25) {
  if (k <= 0) return;
  const m = [lerp(a[0], b[0], .5) + (b[1] - a[1]) * bend, lerp(a[1], b[1], .5) - (b[0] - a[0]) * bend], e = [lerp(a[0], b[0], k), lerp(a[1], b[1], k)];
  c.save(); c.lineCap = 'round';
  c.beginPath(); c.moveTo(...a); c.quadraticCurveTo(lerp(a[0], m[0], k), lerp(a[1], m[1], k), ...e); c.lineWidth = 22; c.strokeStyle = INK; c.stroke(); c.lineWidth = 10; c.strokeStyle = col; c.stroke();
  if (k > .95) { const ang = Math.atan2(b[1] - m[1], b[0] - m[0]); at(c, b[0], b[1], ang, 1, 1, () => { c.beginPath(); c.moveTo(6, 0); c.lineTo(-30, -22); c.lineTo(-30, 22); c.closePath(); ink(c, col, 7); }); }
  c.restore();
}
function qmark(c, x, y, k, t, ph = 0, size = 90) { if (k > 0) text(c, '?', x, y + 6 * Math.sin(t * 5 + ph), size, { s: k, fill: CREAM, lw: 14, rot: .2 * Math.sin(ph * 3) }); }
function cross(c, x, y, r, k) { if (k <= 0) return; at(c, x, y, 0, k, k, () => { for (const s of [-1, 1]) { line(c, [[-r, -r * s], [r, r * s]], r * .42, INK); line(c, [[-r, -r * s], [r, r * s]], r * .24, RED); } }); }
function tick(c, x, y, r, k) { if (k <= 0) return; at(c, x, y, 0, k, k, () => { line(c, [[-r, 0], [-r * .25, r * .7], [r, -r * .7]], r * .42, INK); line(c, [[-r, 0], [-r * .25, r * .7], [r, -r * .7]], r * .24, '#7cd67c'); }); }
// thought bubble; inner() draws inside at (0, 0)
function thought(c, x, y, rx, ry, k, from, inner) {
  if (k <= 0) return;
  for (let i = 0; i < 3; i++) { const u = (i + 1) / 4; oval(c, lerp(from[0], x, u), lerp(from[1], y + ry, u), (10 + i * 8) * k, (10 + i * 8) * k, CREAM, 6); }
  at(c, x, y, 0, k, k, () => { round(c, [[-rx, 0], [-rx * .8, -ry * .8], [0, -ry], [rx * .8, -ry * .8], [rx, 0], [rx * .8, ry * .8], [0, ry], [-rx * .8, ry * .8]], CREAM, 9); inner?.(); });
}
// Food travelling through a tube: round and wet at the start, drier and boxier in the last 17 %.
function contents(c, T, t, n, r, speed = .1, glowFrom = .83) {
  for (let i = 0; i < n; i++) {
    const u = ((t * speed + i / n) % 1 + 1) % 1, [x, y, a] = T.at(u), dry = inv(.2, 1, u), sq = inv(glowFrom, glowFrom + .1, u);
    lump(c, x, y, r * lerp(1.05, .95, dry), 2 + 5 * sq, { rot: a, col: mix(WET, POO, dry), lw: Math.max(3, r * .22) });
  }
}

// the gut path inside the wombat (body coordinates): from the chest, coiling back to the rear
const GUT = [[150, -235], [40, -255], [-80, -240], [-150, -205], [-90, -170], [40, -175], [150, -150], [160, -100], [60, -72], [-80, -78], [-170, -108], [-214, -150]];
// the factory tube, screen coordinates
const FAB = [[-80, 420], [220, 340], [360, 520], [210, 700], [330, 860], [470, 900]];

export function create(T) {
  const n = s => s.toLowerCase().replace(/[^a-záéíóúñü0-9]/g, '');
  const when = (line, word, edge = 'start', nth = 0) => { // a misspelt cue must fail loudly, not drift
    const w = T.words.filter(x => x.line === line && n(x.w) === word)[nth];
    if (!w) throw new Error(`cue not found: ${line}/${word}`);
    return w[edge];
  };
  const L = Object.fromEntries(T.lines.map(l => [l.id, l])), cut = id => L[id].start - .14;
  const duration = Math.round((L.final.end + 1.3) * 30) / 30;
  const k = {
    caca0: when('hook', 'caca'), cubo0: when('hook', 'cubo'), y0: when('hook', 'y'), no0: when('hook', 'no'), trasero0: when('hook', 'trasero'), cuadrado: when('hook', 'cuadrado'),
    wombat1: when('unico', 'wómbat'), australia: when('unico', 'australia'), unico: when('unico', 'único'), conocido: when('unico', 'conocido'), hace1: when('unico', 'hace'),
    cubitos2: when('cubos', 'cubitos'), dos: when('cubos', 'dos'), cm: when('cubos', 'centímetros'), esquinas2: when('cubos', 'esquinas'), redondeadas: when('cubos', 'redondeadas'),
    trasero3: when('donde', 'trasero'), redondo: when('donde', 'redondo'), entonces: when('donde', 'entonces'), quien: when('donde', 'quién'), esquinas3: when('donde', 'esquinas'),
    intestino4: when('dentro', 'intestino'), ultimo: when('dentro', 'último'), tramo: when('dentro', 'tramo'),
    pared: when('pared', 'pared'), bandas5: when('pared', 'bandas'), doble: when('pared', 'doble'), gruesas: when('pared', 'gruesas'),
    cuatro: when('duras', 'cuatro'), duras6: when('duras', 'duras'),
    segun: when('aprieta', 'según'), apretar: when('aprieta', 'apretar'), intestino7: when('aprieta', 'intestino'), bandas7: when('aprieta', 'bandas'), marcan: when('aprieta', 'marcan'), esquinas7: when('aprieta', 'esquinas'),
    fabrica: when('fabrica', 'fábrica'), cubitos8: when('fabrica', 'cubitos'), sin: when('fabrica', 'sin'), molde: when('fabrica', 'molde'),
    deja: when('mensajes', 'deja'), rocas: when('mensajes', 'rocas'), troncos: when('mensajes', 'troncos'), mensajes: when('mensajes', 'mensajes'), olor: when('mensajes', 'olor'), otros: when('mensajes', 'otros'),
    cubos10: when('rodar', 'cubos'), quiza: when('rodar', 'quizá'), escapen: when('rodar', 'escapen'), rodando: when('rodar', 'rodando'), pero: when('rodar', 'pero'), nadie: when('rodar', 'nadie'), comprobado: when('rodar', 'comprobado'),
    estudiar: when('premio', 'estudiar'), caca11: when('premio', 'caca'), equipo: when('premio', 'equipo'), premio11: when('premio', 'premio'), ig: when('premio', 'ig'), fisica: when('premio', 'física'),
    premio12: when('final', 'premio'), primero: when('final', 'primero'), reir: when('final', 'reír'), luego: when('final', 'luego'), pensar: when('final', 'pensar'),
  };

  // 1: this animal poops cubes. And no, its bottom is not square!
  const H1 = { x: 590, y: 1180, s: 1.2 };
  function hook(c, t) {
    bush(c, t);
    const drop = t0 => { const u = t - t0; if (u < 0) return null; const y = Math.min(1180 - 58, 1010 + 900 * u * u); return { y, sq: y >= 1125 ? .5 * Math.exp(-(u - .35) * 8) * Math.abs(Math.sin((u - .35) * 20)) : 0 }; };
    const bubbleK = pop(t, k.y0 - .1, .35);
    wombat(c, H1.x, H1.y, H1.s, { t, mood: t < k.cubo0 ? 'happy' : t < k.cuadrado ? 'shock' : 'proud', look: t > k.cubo0 ? [-1, .3] : [0, 0], bob: 4 * Math.sin(t * 3) });
    // the cubes: small and cute, they drop behind the wombat
    const d1 = drop(k.cubo0 - .25), d2 = drop(k.cubo0 + .2);
    if (d1) cube(c, 140, d1.y, 110, { mood: t > k.cubo0 + .4 ? 'happy' : 'shock', sq: d1.sq });
    if (d2) cube(c, 270, d2.y, 100, { mood: 'wink', sq: d2.sq, rot: .04 });
    tag(c, '¿Caca en cubos?', pop(t, k.caca0 - .1), 160, CREAM, 64);
    thought(c, 760, 520, 190, 150, bubbleK, [720, 900], () => {
      box(c, -120, -95, 240, 190, 16, '#e8c9a8', 9);
      text(c, '¿trasero', 0, -22, 42, { fill: INK, lw: 0 }); text(c, 'cuadrado?', 0, 28, 42, { fill: INK, lw: 0 });
    });
    cross(c, 760, 520, 110, pop(t, k.cuadrado - .05, .3));
    stamp(c, '¡NO!', 400, 520, pop(t, k.no0 - .05, .3), -.12, 96, RED);
  }

  // 2: it's the wombat, from Australia: the only known animal that does it
  function unico(c, t) {
    bush(c, t, { sun: false });
    // shelf of poo shapes
    box(c, 70, 300, 940, 470, 40, 'rgba(255,246,230,.95)', 10);
    const sk = [pop(t, cut('unico'), .22), pop(t, cut('unico') + .1, .22), pop(t, k.unico - .2, .3)];
    at(c, 230, 560, 0, sk[0], sk[0], () => { pellet(c, -40, 20, 40, { mood: 'meh' }); pellet(c, 40, 30, 36); pellet(c, 0, -40, 38); });
    at(c, 540, 560, 0, sk[1], sk[1], () => sausage(c, 0, 0, 220, 90, { rot: -.08, mood: 'meh' }));
    const glow = tween(t, k.unico - .2, k.unico + .2);
    if (glow > 0) { oval(c, 850, 560, 150 * glow, 150 * glow, 'rgba(255,214,110,.45)'); sparkles(c, 850, 560, 200, t, k.unico, 8, '#ffe38a'); }
    at(c, 850, 560, 0, sk[2], sk[2], () => cube(c, 0, 0, 150, { mood: 'proud' }));
    text(c, 'redondas', 230, 700, 38, { fill: '#8a7a6a', lw: 0, s: sk[0] }); text(c, 'alargadas', 540, 700, 38, { fill: '#8a7a6a', lw: 0, s: sk[1] });
    text(c, '¡en cubo!', 850, 700, 46, { fill: '#c07a2a', lw: 0, s: sk[2] });
    stamp(c, '¡EL ÚNICO!', 760, 330, pop(t, k.unico - .05, .3), .08, 64, RED);
    wombat(c, 470, 1200, .8, { t, mood: t > k.unico ? 'proud' : 'happy', look: [.3, -.6], walk: null, bob: 3 * Math.sin(t * 3) });
    tag(c, 'Wombat común', pop(t, k.wombat1 - .1), 160, CREAM, 62);
    chip(c, 'Australia', 860, 900, pop(t, k.australia - .1, .3), 46, 'rgba(40,20,50,.9)');
    text(c, 'el único animal conocido', CX, 840, 50, { fill: CREAM, lw: 9, s: pop(t, k.conocido - .1, .3) });
  }

  // 3: cubes of about two centimetres, with rounded corners
  function cubos(c, t) {
    backdrop(c, '#4a3274', '#c2706a', 0, 1300); c.fillStyle = '#3a2420'; c.fillRect(0, 1180, W, H - 1180); line(c, [[0, 1180], [W, 1180]], 8);
    for (let i = 0; i < 18; i++) sparkle(c, hash(i) * W, 80 + hash(i + 40) * 600, 5 * (.6 + .4 * Math.sin(t * 2 + i)), 'rgba(255,248,220,.7)');
    const zk = tween(t, cut('cubos'), cut('cubos') + .45, ease.back), S = 380 * zk, x = 500, y = 740 + 8 * Math.sin(t * 2);
    cube(c, x, y, S, { mood: t > k.redondeadas ? 'wink' : 'happy', look: [0, .4] });
    // ruler under the front face
    const rk = pop(t, k.dos - .15, .3);
    if (rk > 0) at(c, 0, 0, 0, 1, 1, () => { c.save(); c.globalAlpha = clamp(rk); ruler(c, x - 190, 990, 380, { ticks: 20 }); c.restore(); });
    big(c, '≈ 2 cm', x, 1110, 76, pop(t, k.cm - .15, .3), { fill: GOLD });
    // rounded corners: four rings on the front face corners
    const ek = tween(t, k.esquinas2 - .1, k.esquinas2 + .3, ease.out);
    if (ek > 0) for (const [sx, sy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
      const cx = x + sx * S * .43, cy = y + sy * S * .43;
      c.save(); ell(c, cx, cy, 52, 52, 0, -Math.PI / 2, -Math.PI / 2 + TAU * ek); c.lineWidth = 20; c.strokeStyle = INK; c.stroke(); c.lineWidth = 10; c.strokeStyle = GOLD; c.stroke(); c.restore();
    }
    tag(c, 'Cubitos', pop(t, cut('cubos') + .05), 160, CREAM, 64);
    chip(c, 'esquinas redondeadas', CX, 300, pop(t, k.redondeadas - .15, .3), 44, GOLD, INK);
  }

  // 4: its bottom is round. So who makes the corners?
  function donde(c, t) {
    bush(c, t, { sun: false, night: .35 });
    const mk = pop(t, cut('donde') + .02, .35);
    at(c, CX, 560, 0, mk, mk, () => monitor(c, 0, 0, 560, 400, () => {
      backdrop(c, '#0d2a33', '#123a44');
      const rk = tween(t, k.redondo - .3, k.redondo + .1);
      ell(c, 0, 0, 120, 120); c.lineWidth = 40; c.strokeStyle = 'rgba(150,255,230,.25)'; c.stroke(); c.lineWidth = 12; c.strokeStyle = `rgba(160,255,230,${.4 + .6 * rk})`; c.stroke();
      text(c, 'TAC', -210, -150, 40, { fill: 'rgba(160,255,230,.8)', lw: 0 });
    }));
    tick(c, 760, 400, 60, pop(t, k.redondo, .3));
    chip(c, 'salida: redonda', CX, 860, pop(t, k.redondo - .05, .3), 44, 'rgba(40,20,50,.9)');
    const qk = pop(t, k.entonces - .1, .3);
    wombat(c, 300, 1200, .85, { t, mood: t > k.entonces ? 'think' : 'happy', look: [.6, -.8], flip: false });
    // a cube with question marks: where do the corners come from?
    if (qk > 0) {
      at(c, 830, 1080, 0, qk, qk, () => cube(c, 0, 0, 170, { mood: 'shock' }));
      const ek = pop(t, k.esquinas3 - .1, .3);
      for (const [sx, sy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) if (ek > 0) sparkle(c, 830 + sx * 78, 1080 + sy * 78, 26 * ek * (1 + .2 * Math.sin(t * 9 + sx + sy)), '#fff3b0');
      qmark(c, 690, 960, pop(t, k.quien - .05, .25), t, 0); qmark(c, 970, 940, pop(t, k.quien + .1, .25), t, 1);
    }
    tag(c, 'Su trasero es redondo', pop(t, cut('donde') + .05), 160, CREAM, 56);
  }

  // 5: the intestine! in its last stretch (cutaway)
  function dentro(c, t) {
    bush(c, t, { sun: false, night: .5 });
    const ck = tween(t, cut('dentro'), k.intestino4 + .1), gk = tween(t, k.ultimo - .2, k.ultimo + .2);
    wombat(c, 480, 1180, 1.5, { t, mood: 'happy', look: [0, .4], cut: ck, inside: () => {
      const Tt = tube(c, GUT, 26, { glow: [.83, 1, gk] });
      contents(c, Tt, t, 16, 11, .09);
    } });
    stamp(c, '¡EL INTESTINO!', CX, 330, pop(t, k.intestino4 - .05, .3), -.06, 78, BLUE);
    // label for the last 17 %
    const lk = pop(t, k.ultimo - .1, .3);
    chip(c, 'último 17 %', 230, 640, lk, 48, GOLD, INK);
    arrow(c, [230, 690], [215, 880], lk, GOLD, -.2);
  }

  // 6: there the wall has bands twice as thick...
  const RX = CX, RY = 780, RR = 330;
  function pared(c, t) {
    gut(c, t);
    const bk = tween(t, k.bandas5 - .2, k.bandas5 + .3);
    const zk = tween(t, cut('pared'), cut('pared') + .4, ease.back);
    at(c, RX, RY, 0, zk, zk, () => {
      if (bk < 1) { ell(c, 0, 0, RR); ink(c, PINK, 15); superPath(c, 0, 0, RR * .65, RR * .6, 2); c.fillStyle = '#5a2838'; c.fill(); superPath(c, 0, 0, RR * .6, RR * .52, 2); ink(c, WET, 6); }
      if (bk > 0) { c.save(); c.globalAlpha = bk; crossSection(c, 0, 0, RR, { t }); c.restore(); }
    });
    tag(c, 'Corte del último tramo', pop(t, cut('pared') + .05), 160, CREAM, 56);
    // small map: where this slice is
    const dk = pop(t, k.doble - .15, .3);
    chip(c, '×2 de grosor', RX, RY - RR - 70, dk, 48, STIFF, CREAM);
    chip(c, '×2 de grosor', RX, RY + RR + 70, dk, 48, STIFF, CREAM);
  }
  // 7: ...and four times stiffer!
  function duras(c, t) {
    gut(c, t);
    const gk = tween(t, k.cuatro - .1, k.duras6);
    crossSection(c, RX, RY, RR, { t, stiffGlow: gk });
    // a little finger poke: the soft band gives, the stiff one does not
    chip(c, 'dura', RX, RY - RR * .8, pop(t, k.cuatro - .1, .3), 44, INK, CREAM);
    chip(c, 'dura', RX, RY + RR * .8, pop(t, k.cuatro, .3), 44, INK, CREAM);
    chip(c, 'blanda', RX - RR * .8, RY, pop(t, k.cuatro + .15, .3), 40, CREAM, INK);
    chip(c, 'blanda', RX + RR * .8, RY, pop(t, k.cuatro + .2, .3), 40, CREAM, INK);
    stamp(c, '¡×4 MÁS DURAS!', CX, 250, pop(t, k.duras6 - .1, .3), -.06, 72, STIFF);
  }

  // 8: according to the researchers, when the gut squeezes, the stiff bands make the corners
  function aprieta(c, t) {
    gut(c, t);
    const sq = tween(t, k.apretar - .1, k.esquinas7, ease.io), pulse = .04 * Math.sin(t * 7) * sq * (1 - sq);
    crossSection(c, RX, RY, RR, { t, squeeze: clamp(sq + pulse), face: sq > .9 ? 'happy' : sq > .05 ? 'shock' : null });
    // squeeze arrows on the stiff bands
    const ak = pop(t, k.apretar - .1, .3), wob = 10 * Math.sin(t * 7);
    for (const s of [-1, 1]) arrow(c, [RX, RY + s * (RR + 190 + wob)], [RX, RY + s * (RR + 40)], ak, STIFF, 0);
    for (const s of [-1, 1]) arrow(c, [RX + s * (RR + 150), RY + 1], [RX + s * (RR + 50), RY + 1], pop(t, k.apretar + .1, .3), SOFT, 0);
    const ek = pop(t, k.esquinas7 - .05, .3), ri = RR * .5;
    if (ek > 0) for (const [sx, sy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) sparkle(c, RX + sx * ri * .86, RY + sy * ri * .86, 34 * ek * (1 + .2 * Math.sin(t * 9 + sx * 2 + sy)), '#fff3b0');
    tag(c, 'Según los investigadores', pop(t, cut('aprieta') + .05), 160, CREAM, 56);
    chip(c, 'hipótesis + modelo', CX, 270, pop(t, k.segun + .3, .3), 38);
    chip(c, '¡esquinas!', CX, 1240, ek, 50, GOLD, INK);
  }

  // 9: a cube factory, with no mould!
  function fabrica(c, t) {
    gut(c, t);
    const Tt = tube(c, FAB, 120, { glow: [.83, 1, 1] });
    contents(c, Tt, t, 7, 34, .18);
    // outlet ring
    oval(c, 470, 900, 30, 78, '#5a2838', 9);
    conveyor(c, 420, 1010, 640, t, 140);
    c.save(); c.beginPath(); c.rect(440, 0, 620, 1010); c.clip();
    for (let i = 0; i < 4; i++) {
      const x = 480 + ((t * 140 + i * 165) % 660), s = 105 * clamp((x - 470) / 60);
      cube(c, x, 1010 - 52 - 4 * Math.abs(Math.sin(t * 6 + i)), s, { mood: ['happy', 'wink', 'proud', 'happy'][i] });
    }
    c.restore();
    stamp(c, '¡FÁBRICA DE CUBITOS!', CX, 230, pop(t, k.fabrica - .1, .3), -.05, 60, BLUE);
    // the mould that does not exist
    const mk = pop(t, k.sin - .15, .3);
    if (mk > 0) at(c, 800, 560, .08, mk, mk, () => {
      box(c, -110, -110, 220, 220, 20, '#c8d0dc', 9); box(c, -60, -60, 120, 120, 8, '#3a3040', 7);
      text(c, 'molde', 0, 150, 44, { fill: CREAM, lw: 9 });
    });
    cross(c, 800, 560, 120, pop(t, k.molde - .05, .3));
  }

  // 10: then it leaves them by rocks and logs: scent messages for other wombats
  function mensajes(c, t) {
    bush(c, t, { night: .45, sun: false });
    const RK = { x: 640, y: 1185, s: 1.1 };
    rock(c, RK.x, RK.y, RK.s);
    const top = RK.y - 190 * RK.s;
    const ck = [pop(t, k.deja, .3), pop(t, k.deja + .2, .3), pop(t, k.rocas, .3)];
    [[-60, 0], [30, 0], [-15, -1]].forEach(([dx, row], i) => { if (ck[i] > 0) cube(c, RK.x + dx * 1.3, top - 40 + row * 78 - (1 - ck[i]) * 80, 80, { a: ck[i], mood: i === 2 ? 'happy' : null }); });
    // the log, front left, with its own cube
    log(c, 220, 1290, .62, { rot: -.03 });
    const lk = pop(t, k.troncos - .05, .3);
    if (lk > 0) cube(c, 250, 1290 - 70 - 40 - (1 - lk) * 80, 76, { a: lk, mood: 'wink' });
    // the wombat that leaves them walks off to the left
    const wx = lerp(330, -200, tween(t, k.troncos + .1, k.otros + .6, ease.in));
    wombat(c, wx, 1150, .7, { t, flip: true, mood: 'happy', walk: t > k.troncos + .1 ? t * 9 : null });
    // scent messages
    const sk = tween(t, k.mensajes - .2, k.olor + .3);
    scent(c, RK.x - 20, top - 110, t, sk); scent(c, 250, 1290 - 170, t, sk * .8);
    chip(c, 'mensajes de olor', CX, 300, pop(t, k.mensajes - .1, .3), 52, '#2e6a4a', CREAM);
    // another wombat comes to sniff
    const ok = tween(t, k.otros - .5, k.otros + .1, ease.out);
    if (ok > 0) wombat(c, lerp(1300, 990, ok), 1195, .72, { t, flip: true, mood: 'happy', sniff: tween(t, k.otros, k.otros + .3), look: [.4, .3] });
    tag(c, 'Junto a rocas y troncos', pop(t, cut('mensajes') + .05), 160, CREAM, 56);
  }

  // 11: why cubes? maybe so they don't roll away... but nobody has tested it
  function rodar(c, t) {
    bush(c, t, { night: .45, sun: false, trees: false });
    const RK = { x: 500, y: 1210, s: 1.5 }, top = RK.y - 195 * RK.s;
    rock(c, RK.x, RK.y, RK.s);
    cube(c, 420, top - 55, 110, { mood: t > k.rodando + .4 ? 'proud' : 'happy', look: [1, 0] });
    // a round one (hypothetical): rolls right along the top, then off the edge
    const rk = pop(t, k.quiza - .1, .3), u = Math.max(0, t - k.escapen);
    if (rk > 0) {
      let x = 600 + 260 * u * u * 1.6, y = top - 50 + Math.max(0, x - 780) * .25;
      if (x > 800) { const v = x - 800; y = top - 50 + v * .35 + .004 * v * v; }
      c.save(); c.globalAlpha = .92; pellet(c, x, y, 64 * rk, { rot: (x - 600) / 50, mood: u > .2 ? 'shock' : 'meh' }); c.restore();
      const lk = rk * (1 - inv(k.rodando + .4, k.rodando + .7, t)); if (lk > 0) text(c, '(si fuera redonda)', 700, top - 175, 46, { fill: CREAM, lw: 8, s: lk });
    }
    tag(c, '¿Por qué cubos?', pop(t, cut('rodar') + .05), 160, CREAM, 62);
    chip(c, 'quizá…', 300, 330, pop(t, k.quiza - .1, .3), 48, 'rgba(40,20,50,.9)');
    stamp(c, 'SIN COMPROBAR', CX, 520, pop(t, k.nadie - .1, .3), -.06, 72, AMBER);
  }

  // 12: studying this poo won the team an Ig Nobel Prize in Physics
  function premio(c, t) {
    backdrop(c, '#3a1e4a', '#1e1030');
    const sp = c.createRadialGradient(CX, 760, 40, CX, 760, 620); sp.addColorStop(0, 'rgba(255,230,160,.35)'); sp.addColorStop(1, 'rgba(255,230,160,0)'); c.fillStyle = sp; c.fillRect(0, 0, W, H);
    for (let i = 0; i < 7; i++) { const x = 80 + i * 150, y = 300 + 40 * Math.sin(i * 2.1); sparkle(c, x, y, 10 * (.5 + .5 * Math.sin(t * 3 + i)), '#ffe9a8'); }
    c.fillStyle = '#2a1424'; c.fillRect(0, 1180, W, H - 1180); box(c, 140, 1140, 800, 60, 20, '#6b3a5a', 9);
    const tk = tween(t, cut('premio'), cut('premio') + .45, ease.back), TS = 1.15;
    trophy(c, 580, 1150, TS * tk, { t, shine: tween(t, k.ig, k.ig + .3) });
    cube(c, 580, 1150 - (520 * TS + 62) * tk, 110 * tk, { mood: t > k.ig ? 'proud' : 'happy' });
    if (t > k.ig) sparkles(c, 580, 700, 360, t, k.ig, 10, '#fff3b0');
    wombat(c, 170, 1160, .62, { t, mood: t > k.ig ? 'laugh' : 'happy', look: [.5, -.5] });
    chip(c, 'Premio Ig Nobel', CX, 200, pop(t, k.ig - .1, .3), 60, GOLD, INK);
    chip(c, 'Física · 2019', CX, 320, pop(t, k.fisica - .1, .3), 50, 'rgba(40,20,50,.9)');
    chip(c, 'Georgia Tech + U. de Tasmania', CX, 1250, pop(t, k.equipo - .1, .3), 36);
  }

  // 13: the prize for what first makes you laugh... and then think!
  function final(c, t) {
    bush(c, t, { night: .2 });
    const th = t > k.luego - .1;
    wombat(c, 480, 1200, 1.2, { t, mood: th ? 'think' : t > k.primero ? 'laugh' : 'happy', look: [.4, -.8], bob: th ? 0 : 8 * Math.abs(Math.sin(t * 9)) * inv(k.primero, k.primero + .2, t), headTilt: th ? -.08 : 0 });
    const jk = pop(t, k.reir - .15, .3) * (1 - inv(k.luego - .2, k.luego, t));
    if (jk > 0) { text(c, '¡JA', 260, 620, 90, { fill: GOLD, lw: 14, s: jk, rot: -.15 }); text(c, 'JA!', 860, 600, 90, { fill: GOLD, lw: 14, s: jk, rot: .12 }); }
    const bk = pop(t, k.luego - .05, .35);
    thought(c, 780, 520, 200, 160, bk, [780, 900], () => {
      cube(c, -40, 10, 110, { mood: 'wink' });
      text(c, '?', 85, -10, 110, { fill: INK, lw: 0 });
    });
    tag(c, '1. Te ríes', pop(t, k.primero - .1), 160, CREAM, 58, 300);
    tag(c, '2. Piensas', pop(t, k.pensar - .1), 270, GOLD, 58, 330);
    if (t > k.pensar) sparkles(c, 780, 520, 260, t, k.pensar, 8, '#fff3b0');
  }

  const shots = [
    ['hook', 0, hook],
    ['unico', cut('unico'), unico],
    ['cubos', cut('cubos'), cubos],
    ['donde', cut('donde'), donde],
    ['dentro', cut('dentro'), dentro],
    ['pared', cut('pared'), pared],
    ['duras', cut('duras'), duras],
    ['aprieta', cut('aprieta'), aprieta],
    ['fabrica', cut('fabrica'), fabrica],
    ['mensajes', cut('mensajes'), mensajes],
    ['rodar', cut('rodar'), rodar],
    ['premio', cut('premio'), premio],
    ['final', cut('final'), final],
  ];
  const cue = (t, sfx, gain = 1, o = {}) => ({ t: +Math.max(0, t).toFixed(3), sfx, gain, ...o });
  const cues = [
    cue(.05, 'shimmer', .3), cue(k.caca0 - .1, 'pop', .35), cue(k.cubo0 - .25 + .38, 'clonk', .55), cue(k.cubo0 + .2 + .38, 'clonk', .5, { pitch: 1.15 }), cue(k.no0 - .05, 'thud', .5), cue(k.y0 - .1, 'bubble', .35), cue(k.cuadrado - .05, 'snap', .45),
    cue(cut('unico') + .05, 'pop', .3), cue(cut('unico') + .2, 'pop', .3, { pitch: 1.1 }), cue(k.wombat1 - .1, 'whoosh', .3), cue(k.australia - .1, 'tap', .35), cue(k.unico - .2, 'pop', .45, { pitch: 1.25 }), cue(k.unico - .05, 'sting', .45),
    cue(cut('cubos'), 'boing', .4), cue(k.dos - .15, 'slide_up', .3), cue(k.cm - .15, 'tap', .4, { pitch: 1.2 }), cue(k.esquinas2 - .1, 'shimmer', .4),
    cue(cut('donde') + .02, 'pop', .35), cue(k.redondo, 'snap', .35, { pitch: 1.2 }), cue(k.entonces - .1, 'boing', .35, { pitch: .9 }), cue(k.quien - .05, 'pop', .3), cue(k.esquinas3 - .1, 'shimmer', .35),
    cue(cut('dentro'), 'whoosh', .45, { pitch: .8 }), cue(k.intestino4 - .05, 'sting', .4), cue(k.intestino4 + .2, 'bubbles', .3), cue(k.ultimo - .1, 'pop', .4),
    cue(cut('pared'), 'whoosh', .35, { pitch: 1.2 }), cue(k.bandas5 - .2, 'slide_up', .3), cue(k.doble - .15, 'pop', .4),
    cue(k.cuatro - .1, 'tap', .4), cue(k.cuatro + .15, 'tap', .35, { pitch: 1.2 }), cue(k.duras6 - .1, 'thud', .5),
    cue(cut('aprieta') + .05, 'pop', .3), cue(k.apretar - .1, 'slide_up', .35, { pitch: .7 }), cue(k.bandas7, 'bubble', .35), cue(k.esquinas7 - .05, 'snap', .45), cue(k.esquinas7, 'shimmer', .45),
    cue(cut('fabrica'), 'clonk', .4), cue(k.fabrica - .1, 'pop', .45), ...Array.from({ length: 3 }, (_, i) => cue(k.fabrica + .3 + i * .4, 'clonk', .3, { pitch: 1 + i * .08 })), cue(k.sin - .15, 'pop', .35), cue(k.molde - .05, 'thud', .5),
    cue(k.deja, 'clonk', .4), cue(k.deja + .2, 'clonk', .35, { pitch: 1.1 }), cue(k.rocas, 'clonk', .35, { pitch: 1.2 }), cue(k.troncos - .05, 'clonk', .4, { pitch: .9 }), cue(k.mensajes - .2, 'shimmer', .35), cue(k.otros - .5, 'slide_up', .3), cue(k.otros + .05, 'bubbles', .3),
    cue(cut('rodar') + .05, 'pop', .35), cue(k.quiza - .1, 'boing', .35), cue(k.escapen + .2, 'slide_up', .3, { pitch: .8 }), cue(k.rodando + .3, 'whoosh', .35), cue(k.nadie - .1, 'thud', .5),
    cue(k.premio11 - .4, 'whoosh', .35), cue(k.premio11 - .1, 'pop', .4), cue(k.ig - .1, 'sting', .5), cue(k.ig, 'shimmer', .45), cue(k.fisica - .1, 'pop', .35),
    cue(k.primero - .1, 'pop', .35), cue(k.reir - .15, 'laugh_bubbles', .45), cue(k.luego - .05, 'bubble', .4), cue(k.pensar - .1, 'pop', .4), cue(k.pensar, 'shimmer', .45), cue(L.final.end + .3, 'shimmer', .3),
  ].sort((a, b) => a.t - b.t);
  const music = { bpm: 100, sections: [{ t: 0, mood: 'sneaky' }, { t: cut('unico'), mood: 'walk' }, { t: cut('donde'), mood: 'sneaky' }, { t: cut('fabrica'), mood: 'walk' },
    { t: cut('mensajes'), mood: 'warm' }, { t: cut('rodar'), mood: 'sneaky' }, { t: cut('premio'), mood: 'warm' }] };
  return { duration, shots, cues, music };
}
