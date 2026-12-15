// "Las gafas del Hubble": choreography. Every action is keyed to a spoken word from timing.json.
// Astronauts and technicians are generic cartoons, not likenesses. Galaxy and telescope are our drawings.
import * as E from '/src/stage/engine.js';
import { costar, earth, galaxy, hair, hubble, mirror, museum, person, plinth, profile, rig, rope, shuttle, space, sparkle, specs, stanchion } from '/videos/hubble-gafas/cast.js';
const { clamp, lerp, inv, ease, tween, keys, ring, hash, camera, world, at, ell, ink, text, INK, W, H, CX, TAU } = E;
const CREAM = '#fff3d4', GOLD = '#ffcb68', RED = '#e0574f', SKY = '#a9e3ee';

// ---------- helpers ----------
const pop = (t, a, d = .3) => ease.back(inv(a, a + d, t));
const flash = (c, t, a, d = .25) => { const k = 1 - inv(a, a + d, t); if (t >= a && k > 0) { c.fillStyle = `rgba(255,250,235,${k})`; c.fillRect(0, 0, W, H); } };
const big = (c, s, x, y, size, k, o = {}) => { if (k > 0) text(c, s, x, y, size, { s: k, fill: GOLD, lw: size * .16, ...o }); };
function tag(c, s, k, y = 150, fill = GOLD, size = 62) {
  if (k <= 0) return;
  c.font = `${size}px Lilita`; const w = c.measureText(s).width + 90;
  at(c, CX, y, -.03, k * .9, k * .9, () => { c.beginPath(); c.roundRect(-w / 2, -size * .9, w, size * 1.8, size * .9); ink(c, fill, 10); text(c, s, 0, 2, size, { lw: 0, fill: INK }); });
}
function arrow(c, a, b, k, col = GOLD) { // hand-drawn arrow that grows from a to b
  if (k <= 0) return;
  const p = [lerp(a[0], b[0], k), lerp(a[1], b[1], k)], ang = Math.atan2(b[1] - a[1], b[0] - a[0]);
  c.save(); c.lineCap = 'round';
  c.beginPath(); c.moveTo(...a); c.lineTo(...p); c.lineWidth = 30; c.strokeStyle = INK; c.stroke(); c.lineWidth = 16; c.strokeStyle = col; c.stroke();
  at(c, p[0], p[1], ang, 1, 1, () => { c.beginPath(); c.moveTo(18, 0); c.lineTo(-26, -26); c.lineTo(-26, 26); c.closePath(); ink(c, col, 8); });
  c.restore();
}
function cross(c, x, y, r, k) {
  if (k <= 0) return;
  c.save(); c.lineCap = 'round';
  const seg = (a, b, kk) => { if (kk <= 0) return; c.beginPath(); c.moveTo(...a); c.lineTo(lerp(a[0], b[0], kk), lerp(a[1], b[1], kk)); c.lineWidth = 40; c.strokeStyle = INK; c.stroke(); c.lineWidth = 24; c.strokeStyle = RED; c.stroke(); };
  seg([x - r, y - r], [x + r, y + r], clamp(k * 2)); seg([x + r, y - r], [x - r, y + r], clamp(k * 2 - 1));
  c.restore();
}
function sparkles(c, x, y, r, t, t0, n = 10, col = '#fff3b0') {
  if (t < t0) return;
  for (let i = 0; i < n; i++) {
    const ph = ((t - t0) * 1.3 + hash(i)) % 1, a = hash(i + 5) * TAU, d = r * (.4 + .6 * hash(i + 2));
    sparkle(c, x + Math.cos(a) * d, y + Math.sin(a) * d * .8, 20 * Math.sin(ph * Math.PI), col);
  }
}
function cleanroom(c) { // pale clean-room wall with ceiling filters and a grey floor
  c.fillStyle = '#dfe9ee'; c.fillRect(0, 0, W, H);
  c.fillStyle = '#cbd9e1'; for (let x = 0; x < W; x += 216) c.fillRect(x, 0, 10, 1130);
  for (let x = 40; x < W; x += 260) { c.beginPath(); c.roundRect(x, 40, 200, 70, 10); ink(c, '#f6fbfd', 6); }
  c.fillStyle = '#9fb0bb'; c.fillRect(0, 1130, W, 14);
  c.fillStyle = '#bcc8cf'; c.fillRect(0, 1144, W, H);
  c.strokeStyle = 'rgba(70,90,110,.18)'; c.lineWidth = 4; for (let x = -400; x < W + 400; x += 160) { c.beginPath(); c.moveTo(CX + (x - CX) * .4, 1144); c.lineTo(x, H); c.stroke(); }
}
function photo(c, x, y, w, h, k, rot, draw) { // a polaroid that pops in
  if (k <= 0) return;
  at(c, x, y, rot, k, k, () => {
    c.beginPath(); c.roundRect(-w / 2 - 26, -h / 2 - 26, w + 52, h + 110, 10); ink(c, '#fbf6ea', 10);
    c.save(); c.beginPath(); c.rect(-w / 2, -h / 2, w, h); c.clip(); c.fillStyle = '#141a3e'; c.fillRect(-w / 2, -h / 2, w, h); draw(); c.restore();
    c.beginPath(); c.rect(-w / 2, -h / 2, w, h); c.lineWidth = 6; c.strokeStyle = INK; c.stroke();
  });
}
function gadget(c, x, y, s, t, alarm, seed) { // a small test instrument with a warning lamp
  at(c, x, y, 0, s, s, () => {
    E.shadow(c, 0, 4, 120, .22);
    c.beginPath(); c.roundRect(-110, -180, 220, 180, 16); ink(c, '#7d8fa3', 9);
    c.beginPath(); c.roundRect(-86, -156, 120, 84, 8); ink(c, '#22324a', 6);
    c.beginPath(); for (let i = 0; i <= 20; i++) c.lineTo(-80 + i * 5.4, -114 + Math.sin(i * 1.3 + t * 8 + seed) * 18 * (alarm > 0 ? 1 : .3)); c.lineWidth = 5; c.strokeStyle = alarm > 0 ? '#ff8a7a' : '#9ff0c0'; c.stroke();
    for (let i = 0; i < 3; i++) { ell(c, 70, -150 + i * 36, 13); ink(c, '#cfd6dc', 5); }
    c.beginPath(); c.moveTo(-30, -180); c.lineTo(-30, -220); c.lineWidth = 10; c.strokeStyle = INK; c.stroke();
    const on = alarm > 0 && Math.sin(t * 16) > -.2;
    ell(c, -30, -236, 26); ink(c, on ? '#ff5a4a' : '#8a3a3a', 7);
    if (on) { const g = c.createRadialGradient(-30, -236, 0, -30, -236, 110); g.addColorStop(0, 'rgba(255,90,74,.45)'); g.addColorStop(1, 'rgba(255,90,74,0)'); c.fillStyle = g; c.fillRect(-140, -346, 220, 220); }
  });
}

export function create(T) {
  const n = s => s.toLowerCase().replace(/[^a-záéíóúñü0-9]/g, '');
  const when = (line, word, edge = 'start', nth = 0) => { // a misspelt cue must fail loudly, not drift
    const w = T.words.filter(x => x.line === line && n(x.w) === word)[nth];
    if (!w) throw new Error(`cue not found: ${line}/${word}`);
    return w[edge];
  };
  const L = Object.fromEntries(T.lines.map(l => [l.id, l])), cut = id => L[id].start - .14;
  const duration = Math.round((L.final.end + 1.2) * 30) / 30;
  const k = {
    hubble: when('hook', 'hubble'), gafas0: when('hook', 'gafas'), error: when('hook', 'error'), pelo: when('hook', 'pelo'), cincuenta: when('hook', 'cincuenta'),
    lanzaron: when('borroso', 'lanzaron'), noventa: when('borroso', 'noventa'), fotos: when('borroso', 'fotos'), borrosas: when('borroso', 'borrosas'),
    culpable: when('espejo', 'culpable'), espejo: when('espejo', 'espejo'), metros: when('espejo', 'metros'), pulieron: when('espejo', 'pulieron'), plano: when('espejo', 'plano'), borde: when('espejo', 'borde'),
    median: when('aparato', 'medían'), lente: when('aparato', 'lente'), descolocada: when('aparato', 'descolocada'), milimetro: when('aparato', 'milímetro'),
    que: when('tapa', 'qué'), luz: when('tapa', 'luz'), reboto: when('tapa', 'rebotó'), trocito: when('tapa', 'trocito'), tapa: when('tapa', 'tapa'), debia: when('tapa', 'debía'),
    pruebas: when('avisos', 'pruebas'), avisaron: when('avisos', 'avisaron'), descartaron: when('avisos', 'descartaron'), creian: when('avisos', 'creían'), fallaban: when('avisos', 'fallaban'), ellas: when('avisos', 'ellas'),
    anos: when('mision', 'años'), astronautas: when('mision', 'astronautas'), transbordador: when('mision', 'transbordador'), cinco: when('mision', 'cinco'), paseos: when('mision', 'paseos'),
    camara: when('gafas', 'cámara'), corregida: when('gafas', 'corregida'), caja: when('gafas', 'caja'), diez: when('gafas', 'diez'), espejitos: when('gafas', 'espejitos'), gafas1: when('gafas', 'gafas'),
    fin: when('nitido', 'fin'), universo: when('nitido', 'universo'), nitido: when('nitido', 'nítido'),
    y2009: when('final', '2009'), necesitaba: when('final', 'necesitaba'), quitaron: when('final', 'quitaron'), hoy: when('final', 'hoy'), gafas2: when('final', 'gafas'), museo: when('final', 'museo'),
  };

  // 1a: the telescope squints in space... and gets glasses
  function hook(c, t) {
    space(c, t, { drift: t });
    earth(c, 300, 2250, 1000, t);
    const g = tween(t, k.gafas0 - .25, k.gafas0 + .2);
    const z = lerp(.82, .9, tween(t, 0, k.gafas0));
    hubble(c, { x: CX + 20, y: 820, s: z, t, rot: -.08 + .03 * Math.sin(t * 1.3), mood: g > .6 ? 'happy' : 'squint', specs: g, door: .9 });
    for (let i = 0; i < 6 && g < .6; i++) { // what it sees: fuzzy blobs
      const x = 140 + hash(i * 3) * 800, y = 260 + hash(i * 3 + 1) * 280;
      c.save(); c.filter = 'blur(10px)'; ell(c, x, y, 26); c.fillStyle = 'rgba(255,246,220,.7)'; c.fill(); c.restore();
    }
    if (g > .6) sparkles(c, CX + 150, 780, 220, t, k.gafas0 + .1, 8);
    big(c, '¡GAFAS!', CX, 300, 150, pop(t, k.gafas0, .25), { rot: -.06 });
  }
  // 1b: a hair, magnified; the error is a fiftieth of its thickness
  function hookPelo(c, t) {
    c.fillStyle = '#2a2f5c'; c.fillRect(0, 0, W, H);
    for (let i = 0; i < 9; i++) { ell(c, CX, 760, 140 + i * 110); c.lineWidth = 3; c.strokeStyle = 'rgba(255,255,255,.06)'; c.stroke(); }
    const s = pop(t, k.error - .1, .35);
    hair(c, CX, 760, 1300 * s, 260 * Math.max(.01, s), { sliver: tween(t, k.cincuenta, k.pelo + .2) });
    arrow(c, [860, 470], [700, 600], tween(t, k.cincuenta, k.cincuenta + .3, ease.out));
    tag(c, '1/50 de un pelo', pop(t, k.pelo - .05), 330, GOLD, 70);
    tag(c, 'Un pelo, visto de cerca', pop(t, k.error), 1100, CREAM, 44);
    const ee = pop(t, k.cincuenta + .2); if (ee > 0) text(c, 'el error', 900, 430, 56, { s: ee, fill: GOLD, lw: 11 });
  }

  // 2a: released from the shuttle in 1990
  function borroso(c, t) {
    const cam = camera(0, lerp(-40, -120, tween(t, cut('borroso'), k.fotos)), .78);
    space(c, t, { drift: t * .5 });
    earth(c, CX, 2500, 1250, t);
    world(c, cam, () => {
      shuttle(c, { x: -60, y: 420, s: .95, bay: 1, t, rot: .04 });
      const up = tween(t, k.lanzaron - .3, k.noventa + .4, ease.out);
      hubble(c, { x: -10, y: lerp(260, -60, up), s: .62, t, rot: -.05, panels: tween(t, k.lanzaron, k.noventa + .3), door: up, mood: 'happy' });
    });
    tag(c, 'Abril de 1990', pop(t, k.noventa - .1), 150, GOLD, 62);
  }
  // 2b: its first photos: blurry
  function foto(c, t) {
    space(c, t, { tint: .3 });
    const b = lerp(4, 16, tween(t, k.fotos, k.borrosas));
    photo(c, CX, 640, 640, 560, pop(t, k.fotos - .15, .35), -.04, () => galaxy(c, 0, 0, 260, t, { blur: b }));
    hubble(c, { x: 830, y: 1200, s: .42, t, mood: t > k.borrosas ? 'sad' : 'squint', panels: 1 });
    big(c, '¿?', 250, 1150, 150, pop(t, k.borrosas, .3), { fill: CREAM, rot: -.1 });
    tag(c, 'BORROSAS', pop(t, k.borrosas, .25), 150, '#f0a0a0', 66);
  }

  // 3a: the culprit: the main mirror inside
  function espejo(c, t) {
    space(c, t);
    const cutK = tween(t, k.culpable - .1, k.culpable + .4);
    const cam = camera(lerp(0, -170, tween(t, k.espejo - .2, k.espejo + .4)), -40, lerp(.95, 1.35, tween(t, k.espejo - .2, k.espejo + .4)));
    world(c, cam, () => hubble(c, { x: 0, y: 0, s: 1, t, cut: cutK, panels: 1, mood: 'sad' }));
    const mx = CX + (-140 - cam.x) * cam.z, my = 860 + (0 - cam.y) * cam.z; // the mirror on screen
    arrow(c, [mx - 230, my + 330], [mx - 30, my + 110], tween(t, k.espejo, k.espejo + .3, ease.out));
    const el = pop(t, k.espejo); if (el > 0) text(c, 'el espejo', mx - 200, my + 410, 60, { s: el, fill: SKY, lw: 12 });
    tag(c, '¿El culpable?', pop(t, k.culpable - .15), 150, CREAM, 62);
    tag(c, '2,4 metros', pop(t, k.metros - .1), 320, GOLD, 58);
  }
  // 3b: polished too flat at the edge (exaggerated)
  function perfil(c, t) {
    cleanroom(c);
    mirror(c, CX, 1060, 380, { t, tilt: .28, edge: tween(t, k.borde - .1, k.borde + .2) });
    const f = tween(t, k.plano - .2, k.plano + .3);
    profile(c, CX, 640, 820, { flat: f, ideal: 1, exaggerate: 1.6 });
    tag(c, 'Demasiado plano', pop(t, k.plano - .05), 150, '#f0a0a0', 60);
    const lb = (s, x, y, col, a) => { const p = pop(t, a); if (p > 0) text(c, s, x, y, 54, { s: p, fill: col, lw: 11 }); };
    lb('así debía ser', 330, 400, GOLD, k.pulieron); lb('así quedó', 800, 450, SKY, k.plano);
    for (const x of [CX - 360, CX + 360]) { const p = pop(t, k.borde, .3); if (p > 0) { ell(c, x, 560, 80 * p); c.lineWidth = 12; c.strokeStyle = RED; c.stroke(); } }
    tag(c, '(exagerado)', pop(t, k.plano + .3), 1220, CREAM, 36);
  }

  // 4: the test instrument: one lens out of place
  function aparato(c, t) {
    cleanroom(c);
    const z = keys(t, [[cut('aparato'), .85], [k.lente, .95], [k.descolocada + .3, 1.12]]);
    world(c, camera(-20, lerp(20, -60, tween(t, k.lente, k.descolocada + .3)), z), () => {
      mirror(c, 0, 260, 330, { t, tilt: .25 });
      rig(c, { x: 0, y: 190, s: .95, t, lens: 70 * tween(t, k.descolocada - .1, k.descolocada + .4), warn: tween(t, k.lente, k.lente + .3) });
      person(c, { kind: 'tech', x: -300, y: 280, s: .95, t, point: tween(t, k.lente - .2, k.lente + .2), look: 1, mood: t > k.descolocada ? 'sad' : 'happy' });
    });
    tag(c, 'Un aparato de prueba', pop(t, k.median - .1), 150, CREAM, 56);
    const m = pop(t, k.milimetro - .1);
    if (m > 0) tag(c, '1,3 mm fuera de sitio', m, 320, GOLD, 56);
  }

  // 5: why: the light bounced off a worn patch of a cap
  function tapa(c, t) {
    c.fillStyle = '#26314d'; c.fillRect(0, 0, W, H);
    const cx = CX, cy = 860;
    // the metal rod, seen end on, with its cap
    ell(c, cx, cy, 300); ink(c, '#9aa3ad', 12);
    ell(c, cx, cy, 250); ink(c, '#2b2f3a', 10);
    ell(c, cx, cy, 46); ink(c, '#e8eef2', 8); // the rod end, seen through the hole
    // the worn patch near the hole (bare metal shines)
    const wp = [cx + 92, cy - 70];
    E.blob(c, [[wp[0] - 50, wp[1] - 10], [wp[0] - 10, wp[1] - 46], [wp[0] + 46, wp[1] - 30], [wp[0] + 54, wp[1] + 20], [wp[0] + 6, wp[1] + 46], [wp[0] - 40, wp[1] + 30]]);
    ink(c, '#c8ced4', 7);
    const shine = tween(t, k.trocito - .1, k.trocito + .3);
    if (shine > 0) sparkles(c, wp[0], wp[1], 60, t, k.trocito, 5);
    // the beam comes down and bounces off the patch, not the hole
    const bIn = tween(t, k.luz - .2, k.luz + .3), bOut = tween(t, k.reboto, k.reboto + .35);
    const src = [cx + 360, -40], hit = wp, out = [cx + 470, 320];
    c.save(); c.lineCap = 'round';
    const beam = (a, b, kk) => { if (kk <= 0) return; const p = [lerp(a[0], b[0], kk), lerp(a[1], b[1], kk)]; c.beginPath(); c.moveTo(...a); c.lineTo(...p); c.lineWidth = 34; c.strokeStyle = 'rgba(255,240,160,.35)'; c.stroke(); c.lineWidth = 12; c.strokeStyle = '#fff1a6'; c.stroke(); };
    beam(src, hit, bIn); beam(hit, out, bOut);
    if (t > k.debia) { c.setLineDash([20, 18]); c.beginPath(); c.moveTo(...src); c.lineTo(cx, cy); c.lineWidth = 10; c.strokeStyle = 'rgba(150,240,180,.9)'; c.stroke(); c.setLineDash([]); }
    c.restore();
    tag(c, '¿Por qué?', pop(t, k.que - .1), 150, CREAM, 64);
    const lab = (s, x, y, col, a) => { const p = pop(t, a); if (p > 0) text(c, s, x, y, 58, { s: p, fill: col, lw: 12 }); };
    lab('trocito pelado', cx + 250, cy + 370, GOLD, k.trocito);
    lab('una tapa', cx - 250, cy + 370, CREAM, k.tapa);
    lab('aquí debía rebotar', cx - 80, cy - 360, '#a6f0c0', k.debia);
    big(c, '¡ups!', 230, 420, 110, pop(t, k.reboto + .2, .3), { fill: '#f0a0a0', rot: -.12 });
  }

  // 6: two tests warned, and were dismissed
  function avisos(c, t) {
    cleanroom(c);
    const al = t > k.avisaron - .1 ? 1 : 0;
    const shove = tween(t, k.descartaron, k.descartaron + .4, ease.out);
    gadget(c, 250 - 120 * shove, 1060, .95, t, al, 1);
    gadget(c, 560 + 60 * shove, 1060, .95, t, al, 4);
    person(c, { kind: 'tech', x: 860, y: 1180, s: .9, t, flip: true, shrug: tween(t, k.creian, k.creian + .3), point: tween(t, k.descartaron - .2, k.descartaron + .1) * (1 - tween(t, k.creian - .1, k.creian + .2)), mood: 'happy' });
    if (al && t < k.descartaron) { big(c, '¡ERROR!', 250, 690, 70, pop(t, k.avisaron, .25), { fill: '#ff8a7a' }); big(c, '¡ERROR!', 560, 690, 70, pop(t, k.avisaron + .1, .25), { fill: '#ff8a7a' }); }
    tag(c, 'Dos pruebas', pop(t, k.pruebas - .1), 150, CREAM, 60);
    if (t > k.descartaron) { // the stamp
      const p = pop(t, k.descartaron, .25);
      at(c, 400, 560, -.18, p * 1.1, p * 1.1, () => { c.beginPath(); c.roundRect(-300, -70, 600, 140, 18); c.lineWidth = 26; c.strokeStyle = INK; c.stroke(); c.lineWidth = 14; c.strokeStyle = RED; c.stroke(); text(c, 'DESCARTADAS', 0, 4, 78, { fill: RED, lw: 12 }); });
    }
    if (t > k.fallaban) { big(c, '?', 250, 830, 130, pop(t, k.fallaban, .3), { fill: CREAM }); big(c, '?', 600, 830, 130, pop(t, k.ellas, .3), { fill: CREAM, rot: .2 }); }
  }

  // 7: 1993, astronauts on a shuttle, five spacewalks
  function mision(c, t) {
    space(c, t, { drift: t * .4 });
    earth(c, 200, 2350, 1100, t);
    const cam = camera(0, -60, lerp(.62, .72, tween(t, cut('mision'), L.mision.end)));
    world(c, cam, () => {
      shuttle(c, { x: 40, y: 520, s: 1.1, bay: 1, t });
      hubble(c, { x: -20, y: 40, s: .62, t, mood: 'squint', panels: 1, door: .9, rot: -.04 });
      const p1 = pop(t, k.astronautas - .1, .4), p2 = pop(t, k.astronautas + .1, .4);
      if (p1 > 0) person(c, { kind: 'astro', x: -470, y: -60, s: .75 * p1, t, float: 1, wave: 1 });
      if (p2 > 0) person(c, { kind: 'astro', x: 450, y: -140, s: .72 * p2, t: t + 1.3, float: 1, flip: true, variant: 1, reach: 1, target: [140, -260] });
    });
    tag(c, 'Diciembre de 1993', pop(t, k.anos - .1), 150, GOLD, 58);
    for (let i = 0; i < 5; i++) { // five spacewalks, counted
      const p = pop(t, k.cinco + i * .13, .25); if (p <= 0) continue;
      at(c, 180 + i * 180, 330, 0, p, p, () => { ell(c, 0, 0, 62); ink(c, CREAM, 9); text(c, String(i + 1), 0, 4, 70, { fill: INK, lw: 0 }); });
    }
  }

  // 8a: a new camera that came corrected
  function gafas(c, t) {
    space(c, t, { drift: t * .3 });
    world(c, camera(-60, -80, .9), () => {
      hubble(c, { x: 60, y: 0, s: .95, t, mood: 'squint', panels: 1, rot: .02 });
      const slide = tween(t, k.camara, k.corregida + .2);
      person(c, { kind: 'astro', x: lerp(-470, -380, slide), y: 390, s: .8, t, float: 1, reach: 1, target: [220, -200],
        hold: ([hx, hy]) => { c.beginPath(); c.roundRect(hx - 20, hy - 70, 190, 130, 14); ink(c, '#e8e2d2', 8); c.beginPath(); c.roundRect(hx + 10, hy - 46, 60, 34, 8); ink(c, '#4f86c6', 5); } });
    });
    tag(c, 'Cámara nueva, ya corregida', pop(t, k.camara - .1), 150, CREAM, 52);
    if (t > k.corregida) sparkles(c, 300, 760, 120, t, k.corregida, 6);
  }
  // 8b: a box with ten little mirrors: its glasses
  function costarShot(c, t) {
    space(c, t, { tint: .2 });
    const o = tween(t, k.diez - .1, k.espejitos + .3);
    costar(c, { x: CX - 20, y: 1150, s: 1.15, t, open: o, glasses: 1.5 * pop(t, k.gafas1 - .05, .35) });
    for (let i = 0; i < 10 && o > .8; i++) { const p = pop(t, k.espejitos + i * .04, .2); if (p > 0) text(c, String(i + 1), CX - 20 + (i % 2 ? 250 : -270), 1150 - 1.15 * (290 - Math.floor(i / 2) * 60) - 60, 34 * p, { fill: GOLD, lw: 7 }); }
    tag(c, 'Una caja con 10 espejitos', pop(t, k.caja - .1), 150, CREAM, 52);
    big(c, '¡SUS GAFAS!', CX, 330, 120, pop(t, k.gafas1, .25), { rot: -.05 });
  }

  // 9: sharp at last
  function nitido(c, t) {
    space(c, t, { tint: .1 });
    const s = tween(t, k.nitido - .35, k.nitido + .15);
    galaxy(c, CX, 600, 380, t, { blur: lerp(18, 0, s) });
    if (s > .9) sparkles(c, CX, 600, 330, t, k.nitido, 12);
    hubble(c, { x: 760, y: 1160, s: .42, t, specs: 1, mood: s > .5 ? 'happy' : 'squint', panels: 1, rot: -.15 });
    big(c, '¡NÍTIDO!', 380, 1000, 120, pop(t, k.nitido, .25), { fill: SKY, rot: -.05 });
    flash(c, t, k.nitido, .2);
  }

  // 10a: 2009: the glasses come off
  function final(c, t) {
    space(c, t, { drift: t * .3 });
    earth(c, 900, 2400, 1100, t);
    const off = tween(t, k.quitaron - .15, k.quitaron + .45);
    hubble(c, { x: CX + 40, y: 820, s: .85, t, specs: off > 0 ? 0 : 1, mood: 'happy', panels: 1, rot: -.04 });
    // the glasses float off the telescope into an astronaut's glove
    const ax = 230, ay = 700, as = .6, hand = [ax + as * 130, ay - as * 230];
    const gx = lerp(CX + 40 + .85 * 191, hand[0] + 30, off), gy = lerp(820 - .85 * 18, hand[1] - 10, off) - 120 * Math.sin(off * Math.PI);
    person(c, { kind: 'astro', x: ax, y: ay, s: as, t, float: 1, wave: 1 - tween(t, k.quitaron - .4, k.quitaron), reach: tween(t, k.quitaron - .4, k.quitaron), target: [130, -230], visor: .7 });
    if (off > 0) specs(c, gx, gy, lerp(.53, .4, off), { arm: 1 - off, rot: off * .3 });
    tag(c, '2009', pop(t, k.y2009 - .1), 150, GOLD, 66);
    if (t > k.necesitaba && t < k.quitaron) text(c, 'ya no las necesitaba', CX, 330, 50, { s: pop(t, k.necesitaba), fill: CREAM, lw: 10 });
  }
  // 10b: today, in a museum
  function museo(c, t) {
    museum(c, t);
    c.beginPath(); c.roundRect(690, 300, 300, 250, 10); ink(c, '#8a5a3c', 10); // a framed photo of the telescope, glasses off
    c.save(); c.beginPath(); c.rect(706, 316, 268, 218); c.clip(); c.fillStyle = '#1d2450'; c.fillRect(706, 316, 268, 218); hubble(c, { x: 850, y: 425, s: .24, t, mood: 'happy', panels: 1 }); c.restore();
    plinth(c, 420, 1150, 460, 300);
    text(c, '1993–2009', 420, 1001, 36, { fill: INK, lw: 0 });
    costar(c, { x: 420, y: 850, s: .8, t, open: 1, label: true, glasses: 1 });
    stanchion(c, 120, 1340); stanchion(c, 720, 1340); rope(c, [120, 1164], [720, 1164]);
    tag(c, 'Hoy: Washington', pop(t, k.hoy - .1), 150, CREAM, 58);
    big(c, 'MUSEO', 840, 700, 100, pop(t, k.museo, .25), { rot: -.06 });
    sparkles(c, 420, 400, 220, t, k.museo, 10);
  }

  const shots = [
    ['hook', 0, hook], ['hook: a hair', k.error - .15, hookPelo],
    ['borroso', cut('borroso'), borroso], ['borroso: first photo', k.fotos - .2, foto],
    ['espejo', cut('espejo'), espejo], ['espejo: too flat', k.pulieron - .2, perfil],
    ['aparato', cut('aparato'), aparato],
    ['tapa', cut('tapa'), tapa],
    ['avisos', cut('avisos'), avisos],
    ['mision', cut('mision'), mision],
    ['gafas', cut('gafas'), gafas], ['gafas: costar', k.caja - .2, costarShot],
    ['nitido', cut('nitido'), nitido],
    ['final', cut('final'), final], ['final: museum', k.hoy - .2, museo],
  ];
  const cue = (t, sfx, gain = 1, o = {}) => ({ t: +Math.max(0, t).toFixed(3), sfx, gain, ...o });
  const cues = [
    cue(k.hubble, 'whoosh', .5), cue(k.gafas0 - .2, 'slide_up', .6), cue(k.gafas0, 'pop', .9), cue(k.gafas0 + .05, 'shimmer', .6),
    cue(k.error - .1, 'whoosh', .6), cue(k.cincuenta, 'tap', .6, { pitch: 1.5 }), cue(k.pelo, 'boing', .7),
    cue(k.lanzaron - .3, 'jet', .5), cue(k.noventa - .1, 'pop', .6), cue(k.fotos - .15, 'snap', .7), cue(k.borrosas, 'boing', .7, { pitch: .8 }),
    cue(k.culpable - .15, 'pop', .6), cue(k.espejo, 'whoosh', .5), cue(k.metros, 'pop', .5, { pitch: 1.2 }), cue(k.plano, 'slide_up', .5), cue(k.borde, 'snap', .7),
    cue(k.median - .1, 'pop', .6), cue(k.lente, 'tap', .6), cue(k.descolocada, 'slide_up', .5, { pitch: .8 }), cue(k.milimetro, 'clonk', .7),
    cue(k.que - .1, 'pop', .6), cue(k.luz - .2, 'shimmer', .5), cue(k.reboto, 'boing', .8), cue(k.reboto + .2, 'clonk', .5, { pitch: 1.3 }),
    cue(k.avisaron - .05, 'sting', .5), cue(k.avisaron + .1, 'tap', .5, { pitch: 2 }), cue(k.descartaron, 'thud', .9), cue(k.fallaban, 'pop', .5), cue(k.ellas, 'pop', .5, { pitch: 1.2 }),
    cue(k.anos - .1, 'whoosh', .6), cue(k.astronautas - .1, 'pop', .6), cue(k.astronautas + .1, 'pop', .6, { pitch: 1.2 }),
    ...[0, 1, 2, 3, 4].map(i => cue(k.cinco + i * .13, 'pop', .6, { pitch: 1 + i * .1 })),
    cue(k.camara - .1, 'slide_up', .5), cue(k.corregida, 'shimmer', .6), cue(k.caja - .1, 'pop', .6), cue(k.diez, 'whoosh', .5),
    ...[0, 1, 2, 3, 4].map(i => cue(k.espejitos + i * .08, 'tap', .4, { pitch: 1.4 + i * .1 })), cue(k.gafas1, 'sting', .8),
    cue(k.nitido - .3, 'slide_up', .5), cue(k.nitido, 'shimmer', 1),
    cue(k.y2009 - .1, 'pop', .6), cue(k.quitaron, 'whoosh', .7), cue(k.hoy - .1, 'snap', .6), cue(k.museo, 'shimmer', .9), cue(k.museo + .05, 'pop', .6),
  ].sort((a, b) => a.t - b.t);
  const music = { bpm: 100, sections: [{ t: 0, mood: 'walk' }, { t: cut('borroso'), mood: 'walk' }, { t: cut('espejo'), mood: 'sneaky' }, { t: cut('avisos'), mood: 'danger' },
    { t: cut('mision'), mood: 'walk' }, { t: cut('nitido'), mood: 'warm' }, { t: cut('final'), mood: 'walk' }] };
  return { duration, shots, cues, music };
}
