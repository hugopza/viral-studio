// "Yule Lads": choreography. Every action is keyed to a spoken word from timing.json.
// Facts on screen follow sources.json: 13 lads, one per night from 12 to 24 Dec; a shoe on the windowsill, a small gift
// (a potato if naughty, «dicen»); four of them by name (Icelandic name small, our Spanish translation big); their mother the
// ogress Grýla and father Leppalúði; the Yule Cat and new clothes; once bogeymen; 1746: one line of a household-discipline
// ordinance forbade scaring children with jólasveinar or ghosts. The cat never eats anyone; no poem is quoted.
import * as E from '/src/stage/engine.js';
import { CREAM, GOLD, RED, GREEN, SNOW, LADS, backdrop, bigWindow, box, burst, calendar, curve, flag, ghost, gift, ground, lad, line, mountains, ogress, oval, parchment, plop, pot, potato, rafter, round, santaIcon, sausages, seal, shape, shoe, sky, sleeper, slamDoor, snowfall, socks, sparkle, sparkles, turfHouse, yuleCat } from '/videos/yule-lads/cast.js';
const { clamp, lerp, inv, ease, tween, hash, at, ell, ink, text, spline, INK, W, H, CX, TAU } = E;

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
  at(c, x, y, rot, k * 1.08, k * 1.08, () => { c.beginPath(); c.roundRect(-w / 2, -size * .85, w, size * 1.7, 18); c.fillStyle = 'rgba(255,245,235,.94)'; c.fill(); c.lineWidth = 26; c.strokeStyle = INK; c.stroke(); c.lineWidth = 14; c.strokeStyle = col; c.stroke(); text(c, s, 0, 4, size, { fill: col, lw: 12 }); });
}
// Name card: our Spanish name big, the Icelandic name small underneath, and a small date chip.
function nameCard(c, es, is, chip, k, y = 300) {
  if (k <= 0) return;
  at(c, CX, y, -.02, k, k, () => {
    let size = 104; c.font = `${size}px Lilita`; while (c.measureText(es).width > 900) c.font = `${--size}px Lilita`;
    c.beginPath(); c.roundRect(-480, -110, 960, 250, 40); ink(c, 'rgba(255,250,240,.96)', 11);
    text(c, es, 0, -20, size, { fill: RED, lw: 0 });
    text(c, is, 0, 78, 46, { fill: '#6a5a7a', lw: 0 });
    if (chip) { c.font = '44px Lilita'; const w = c.measureText(chip).width + 50; at(c, 330, -118, .06, 1, 1, () => { c.beginPath(); c.roundRect(-w / 2, -36, w, 72, 36); ink(c, GOLD, 8); text(c, chip, 0, 2, 44, { fill: INK, lw: 0 }); }); }
  });
}
const shake = (t, t0, a = 18) => t < t0 ? 0 : a * Math.sin((t - t0) * 70) * Math.exp(-(t - t0) * 8);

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
    islandia: when('hook', 'islandia'), vez: when('hook', 'vez'), papa: when('hook', 'papá'), llegan: when('hook', 'llegan'), trece: when('hook', 'trece'),
    gamberros: when('gamberros', 'gamberros'),
    bajan: when('bajan', 'bajan'), montanas: when('bajan', 'montañas'), uno: when('bajan', 'uno'), doce: when('bajan', 'doce'), veinti: when('bajan', 'veinticuatro'), diciembre: when('bajan', 'diciembre'),
    ninos: when('zapato', 'niños'), zapato: when('zapato', 'zapato'), ventana: when('zapato', 'ventana'), noche: when('zapato', 'noche'), regalito: when('zapato', 'regalito'),
    portado: when('patata', 'portado'), mal: when('patata', 'mal'), dicen: when('patata', 'dicen'), patata: when('patata', 'patata'),
    nombres: when('nombres', 'nombres'), todo: when('nombres', 'todo'),
    lamec: when('cuchara', 'lamecucharas'), lame: when('cuchara', 'lame'), cuchara: when('cuchara', 'cuchara'), remover: when('cuchara', 'remover'),
    portazos: when('portazos', 'portazos'), dormir: when('portazos', 'dormir'), nadie: when('portazos', 'nadie'),
    birla: when('salchichas', 'birlasalchichas'), roba: when('salchichas', 'roba'), salchichas: when('salchichas', 'salchichas'), techo: when('salchichas', 'techo'),
    ultimo: when('velas', 'último'), nochebuena: when('velas', 'nochebuena'), pedivelas: when('velas', 'pedivelas'), viene: when('velas', 'viene'), velas: when('velas', 'velas'),
    madre: when('madre', 'madre'), ogra: when('madre', 'ogra'), montanas2: when('madre', 'montañas'),
    gato: when('gato', 'gato'), gigante: when('gato', 'gigante'), dicen2: when('gato', 'dicen'), zampa: when('gato', 'zampa'), estrena: when('gato', 'estrena'), ropa: when('gato', 'ropa'), navidad: when('gato', 'navidad'),
    antes: when('coco', 'antes'), coco: when('coco', 'coco'), ninos2: when('coco', 'niños'),
    trescientos: when('ley', 'trescientos'), ley: when('ley', 'ley'), prohibio: when('ley', 'prohibió'), asustar: when('ley', 'asustar'), ninos3: when('ley', 'niños'),
    ellos: when('fantasmas', 'ellos'), fantasmas: when('fantasmas', 'fantasmas'),
    hoy: when('final', 'hoy'), asustan: when('final', 'asustan'), dejan: when('final', 'dejan'), regalos: when('final', 'regalos'), pero: when('final', 'pero'), acaso: when('final', 'acaso'), estrena2: when('final', 'estrena'), calcetines: when('final', 'calcetines'),
  };

  // a night in Iceland: aurora, mountains and snow on the ground
  function night(c, t, o = {}) {
    const { gy = 1240, aurora = 1, house = null } = o;
    sky(c, t, { aurora });
    mountains(c, gy - 40);
    ground(c, gy);
    if (house) turfHouse(c, house[0], house[1], house[2], t);
  }

  // 1: in Iceland, instead of one Santa... thirteen arrive!
  // Thirteen lads pop up in two rows; arrival times are a fixed schedule.
  const crowd = (c, t, t0, o = {}) => {
    const { y1 = 1150, y2 = 1290, s1 = .36, s2 = .44, mood = 'grin' } = o;
    const back = [1, 3, 5, 7, 9, 11], front = [0, 2, 4, 6, 8, 10, 12];
    back.forEach((i, j) => { const ti = t0 + i * .05, u = pop(t, ti, .3); if (u > 0) lad(c, 150 + j * 156, y1 - 40 * Math.abs(Math.sin((t - ti) * 6)) * Math.exp(-(t - ti) * 3), s1 * u, { t, k: i, flip: j >= 3, mood, look: j >= 3 ? -.5 : .5 }); });
    front.forEach((i, j) => { const ti = t0 + i * .05, u = pop(t, ti, .3); if (u > 0) lad(c, 80 + j * 153, y2 - 40 * Math.abs(Math.sin((t - ti) * 6)) * Math.exp(-(t - ti) * 3), s2 * u, { t, k: i, flip: j >= 4, mood, look: j >= 4 ? -.5 : .5 }); });
  };
  function hook(c, t) {
    night(c, t, { gy: 1220 });
    snowfall(c, t, 30, { a: .7 });
    turfHouse(c, 820, 1150, .5, t);
    tag(c, 'En Islandia', pop(t, k.islandia - .15), 190, CREAM, 66, 600);
    flag(c, 200, 110, .7, t);
    // the Santa icon: in a circle, then crossed out and gone when the thirteen arrive
    const sk = pop(t, k.papa - .2, .3) * (1 - inv(k.llegan + .05, k.llegan + .3, t));
    if (sk > 0) at(c, CX, 640, 0, sk, sk, () => {
      ell(c, 0, 0, 220); ink(c, 'rgba(255,250,240,.9)', 11);
      santaIcon(c, 0, 50, .9, t);
      const xk = tween(t, k.noel ?? (k.papa + .3), (k.papa + .55));
      if (xk > 0) { line(c, [[-150, -150], [lerp(-150, 150, xk), lerp(-150, 150, xk)]], 34); line(c, [[-150, -150], [lerp(-150, 150, xk), lerp(-150, 150, xk)]], 18, RED); }
    });
    if (t < k.papa + .6) text(c, 'en vez de un Papá Noel...', CX, 340, 58, { fill: CREAM, lw: 11, s: pop(t, k.vez - .1, .3) });
    plop(c, CX, 640, t - k.llegan - .05, 140);
    crowd(c, t, k.llegan - .05);
    const nk = pop(t, k.trece - .15, .35);
    if (nk > 0) { burst(c, CX, 620, 260, nk, GOLD, .1 * Math.sin(t * 2)); big(c, '13', CX, 640, 300, nk, { fill: RED, rot: -.06, lw: 34 }); }
    if (t > k.trece - .1) sparkles(c, CX, 640, 320, t, k.trece, 10);
  }

  // 2: and they are troublemakers
  function gamberros(c, t) {
    night(c, t, { gy: 1250, aurora: .7 });
    turfHouse(c, 540, 1140, .62, t);
    const G = [[3, 190, .78, false], [6, 420, .86, false], [8, 660, .84, true], [12, 890, .8, true]];
    G.forEach(([i, x, s, fl], j) => { const hop = 30 * Math.abs(Math.sin(t * 5 + j * 1.3)); lad(c, x, 1330 - hop, s, { t, k: i, flip: fl, mood: j === 1 ? 'lick' : 'sneaky', look: fl ? -.6 : .6, tilt: .08 * Math.sin(t * 4 + j) }); });
    stamp(c, '¡GAMBERROS!', CX, 360, pop(t, k.gamberros - .1, .3), -.1, 110, RED);
    if (t > k.gamberros) sparkles(c, CX, 360, 400, t, k.gamberros, 8);
  }

  // 3: they come down from the mountains, one each night, from the 12th to the 24th of December
  const PATH = spline([[780, 470], [560, 600], [820, 760], [460, 930], [700, 1080], [320, 1210], [-200, 1320]], 12);
  const along = u => { const f = clamp(u) * (PATH.length - 1), i = Math.min(PATH.length - 2, Math.floor(f)), r = f - i; return [lerp(PATH[i][0], PATH[i + 1][0], r), lerp(PATH[i][1], PATH[i + 1][1], r)]; };
  function bajan(c, t) {
    sky(c, t, { aurora: .8 });
    // a crescent moon
    oval(c, 200, 300, 70, 70, '#fff3c0', 8); oval(c, 232, 284, 62, 62, '#1b2350');
    mountains(c, 1100, { near: '#8fa2d8' });
    // the trail: a dashed path in the snow
    c.save(); c.setLineDash([24, 22]); c.beginPath(); PATH.forEach((p, i) => i ? c.lineTo(...p) : c.moveTo(...p)); c.lineWidth = 14; c.strokeStyle = 'rgba(255,255,255,.75)'; c.lineCap = c.lineJoin = 'round'; c.stroke(); c.restore();
    ground(c, 1250);
    for (let i = 12; i >= 0; i--) {
      const t0 = k.bajan - .25 + i * .3, u = (t - t0) / 3.4;
      if (u <= 0 || u >= 1) continue;
      const [x, y] = along(u), s = lerp(.13, .55, u * u);
      lad(c, x, y, s, { t, k: i, walk: 1, flip: PATH[Math.min(PATH.length - 1, Math.floor(u * (PATH.length - 1)) + 1)][0] < x, mood: 'grin' });
    }
    const day = 12 + Math.floor(12 * inv(k.uno, k.diciembre - .1, t) + 1e-6);
    const ck = pop(t, k.uno - .25, .3);
    if (ck > 0) at(c, 830, 330, 0, ck, ck, () => { calendar(c, 0, 0, .8, day, 'DIC', { rot: .05 }); if (day === 24) sparkles(c, 0, 0, 160, t, k.diciembre, 6); });
    tag(c, 'uno cada noche', pop(t, k.uno - .15), 150, CREAM, 56, 470);
    if (t > k.doce - .1) text(c, 'del 12 al 24', 830, 560, 58, { fill: GOLD, lw: 11, s: pop(t, k.doce - .1, .3) });
    snowfall(c, t, 24, { a: .6 });
  }

  // 4: children put a shoe in the window... and each night, a little present
  const WIN = { x: CX, y: 720, w: 640, h: 540 }, SILL = WIN.y + WIN.h / 2 + 24;
  function windowScene(c, t, o = {}) {
    sky(c, t, { aurora: .9 });
    ground(c, 1260);
    bigWindow(c, WIN.x, WIN.y, t, { w: WIN.w, h: WIN.h });
    snowfall(c, t, 26, { a: .7 });
    const sk = o.shoe ?? 1;
    if (sk > 0) shoe(c, CX + 20, SILL - 4 - 200 * (1 - sk), 1.05 * (o.shoeS ?? 1), { rot: -.03 });
  }
  function zapato(c, t) {
    const sk = tween(t, k.zapato - .3, k.zapato + .05, ease.out);
    windowScene(c, t, { shoe: sk });
    if (sk > 0 && sk < 1) plop(c, CX, SILL - 40, t - k.zapato, 60);
    tag(c, 'un zapato en la ventana', pop(t, k.zapato - .1), 170, CREAM, 56);
    // a lad's arm reaches in from the right and drops a gift into the shoe
    const reach = tween(t, k.noche - .2, k.regalito - .1, ease.io) * (1 - tween(t, k.regalito + .35, k.regalito + .9));
    lad(c, lerp(1260, 930, reach), 1270, .85, { t, k: 1, flip: true, mood: 'sneaky', look: -.8, arms: [[-100, -150], [lerp(120, 330, reach), lerp(-200, -330, reach)]], hold: false });
    const gk = tween(t, k.regalito - .1, k.regalito + .2, ease.in);
    if (t > k.regalito - .1) { gift(c, lerp(CX + 230, CX + 10, gk), lerp(SILL - 330, SILL - 120, gk), .9, '#4a8fe0', .2 * (1 - gk)); }
    if (t > k.regalito + .1) { plop(c, CX + 10, SILL - 120, t - k.regalito - .1, 70); sparkles(c, CX + 10, SILL - 140, 160, t, k.regalito, 8); }
    big(c, '¡un regalito!', CX, 330, 84, pop(t, k.regalito - .05, .3), { fill: GOLD, rot: -.04 });
  }

  // 5: and if you have been naughty? They say... a potato!
  function patata(c, t) {
    windowScene(c, t);
    const q = pop(t, cut('patata') + .05, .3) * (1 - inv(k.patata - .2, k.patata, t));
    if (q > 0) at(c, CX, 300, -.03, q, q, () => { text(c, '¿Te has portado mal?', 0, 0, 76, { fill: CREAM, lw: 13 }); });
    tag(c, 'dicen que...', pop(t, k.dicen - .1) * (1 - inv(k.patata - .1, k.patata + .1, t)), 170, CREAM, 52);
    const pk = tween(t, k.patata - .25, k.patata + .02, ease.in);
    if (t > k.patata - .25) potato(c, CX + 10, lerp(SILL - 700, SILL - 130, pk), 1.05, t, { rot: .3 * (1 - pk) });
    if (t > k.patata) { plop(c, CX + 10, SILL - 130, t - k.patata, 90); }
    stamp(c, '¡UNA PATATA!', CX, 300, pop(t, k.patata, .3), -.08, 96, '#9a6a3a');
  }

  // 6: and their names say it all
  function nombres(c, t) {
    night(c, t, { gy: 1220, aurora: .8 });
    crowd(c, t, cut('nombres') - .7, { mood: 'grin' });
    big(c, 'SUS NOMBRES', CX, 420, 120, pop(t, k.nombres - .15, .3), { fill: GOLD, rot: -.04 });
    text(c, '...lo dicen todo', CX, 560, 70, { fill: CREAM, lw: 12, s: pop(t, k.todo - .15, .3) });
  }

  // a warm farmhouse kitchen
  function kitchen(c, o = {}) {
    const { floor = 1260, wall = '#8a5a3a' } = o;
    c.fillStyle = wall; c.fillRect(-40, -40, W + 80, floor + 40);
    for (let i = 0; i < 9; i++) line(c, [[i * 130 + 20, 0], [i * 130 + 20, floor]], 5, 'rgba(30,12,20,.3)');
    c.fillStyle = '#5a3a2a'; c.fillRect(-40, floor, W + 80, H - floor + 40); line(c, [[0, floor], [W, floor]], 9);
    for (let r = 0; r < 6; r++) line(c, [[0, floor + 40 + r * r * 14 + r * 40], [W, floor + 40 + r * r * 14 + r * 40]], 4, 'rgba(20,8,16,.3)');
    const g = c.createRadialGradient(CX, 700, 100, CX, 800, 900); g.addColorStop(0, 'rgba(255,200,120,.25)'); g.addColorStop(1, 'rgba(255,200,120,0)'); c.fillStyle = g; c.fillRect(-40, -40, W + 80, H + 80);
  }

  // 7: Spoon Licker: he licks... the stirring spoon!
  function cuchara(c, t) {
    kitchen(c);
    pot(c, 230, 1250, .95, t);
    const lk = tween(t, k.lame - .25, k.lame + .1);
    const hand = [lerp(130, 150, lk), lerp(-260, -150, lk)], rot = lerp(.15, -.52, lk);
    lad(c, 640, 1300, 1.0, { t, k: 3, flip: true, mood: t > k.lame ? 'lick' : 'sneaky', arms: [[-110, -170], hand], propRot: rot, look: -.4 });
    if (t > k.cuchara - .1) { sparkles(c, 560, 760, 140, t, k.cuchara, 6); }
    nameCard(c, 'Lamecucharas', 'Þvörusleikir', '15 dic', pop(t, k.lamec - .2, .3), 290);
    text(c, '¡slurp!', 330, 640, 72, { fill: '#ff9aa8', lw: 12, rot: -.1, s: pop(t, k.cuchara - .1, .3) });
  }

  // 8: Door Slammer, who lets nobody sleep
  function portazos(c, t) {
    const slam = k.portazos + .25, sh = shake(t, slam, 22);
    c.fillStyle = '#3a2a2a'; c.fillRect(0, 0, W, H);
    at(c, sh, sh * .4, 0, 1, 1, () => {
      kitchen(c, { wall: '#6a4a4a' });
      const dk = tween(t, cut('portazos'), slam, ease.in);
      slamDoor(c, 380, 1262, dk, { w: 320, h: 640 });
      lad(c, 760, 1300, .95, { t, k: 6, flip: true, mood: t > slam ? 'grin' : 'sneaky', arms: [[-100, -160], [lerp(200, 300, dk), -300]], hold: false, look: -.6 });
      // a sleepy kid in bed (left foreground) is woken up
      const wk = t > slam;
      box(c, 30, 1120, 300, 140, 18, '#c88a5a', 8); box(c, 30, 1090, 300, 70, 30, '#4a7fd0', 8);
      at(c, 100, 1060, wk ? -.1 : .2, 1, 1, () => { oval(c, 0, 0, 52, 50, '#f3c6a2', 7); for (const ex of [-16, 18]) wk ? (oval(c, ex, -6, 10, 14, '#fffaf0', 4), oval(c, ex, -4, 5, 7, INK)) : curve(c, [ex - 9, -6], [ex, 0], [ex + 9, -6], 5); if (wk) oval(c, 2, 26, 9, 12, '#8c2b4a', 4); round(c, [[-54, -10], [-40, -50], [10, -60], [50, -30], [20, -36]], '#5a3418', 6); });
      if (!wk) text(c, 'zzz', 170, 990, 50, { fill: CREAM, lw: 9 });
    });
    if (t > slam) { burst(c, 560, 700, 190, pop(t, slam - .02, .15) * (1 - inv(slam + .9, slam + 1.2, t)), GOLD, -.1); big(c, '¡PAM!', 560, 700, 110, pop(t, slam - .02, .15) * (1 - inv(slam + .9, slam + 1.2, t)), { fill: RED, rot: -.1 }); }
    nameCard(c, 'Portazos', 'Hurðaskellir', '18 dic', pop(t, k.portazos - .2, .3), 290);
    tag(c, '¡ni dormir!', pop(t, k.dormir - .1) * (t > slam + .9 ? 1 : 0), 700, CREAM, 64, 560);
  }

  // 9: Sausage Swiper, who steals the sausages from the roof
  function salchichas(c, t) {
    kitchen(c, { wall: '#7a503a' });
    rafter(c, 560, 90);
    const grab = tween(t, k.roba - .1, k.salchichas + .2, ease.io);
    const sw = .12 * Math.sin(t * 2.2);
    // the lad hangs upside down by his knees from the rafter
    at(c, 640, 640, Math.PI + .08 * Math.sin(t * 2), 1, 1, () => lad(c, 0, 0, .82, { t, k: 8, mood: t > k.roba ? 'grin' : 'sneaky', arms: [[-120, -200], [lerp(160, 260, grab), lerp(-300, -120, grab)]], hold: t > k.salchichas + .15, look: .4 }));
    if (t < k.salchichas + .15) sausages(c, lerp(330, 400, grab), 650, 1, t, { sw: sw + grab * .4 });
    tag(c, 'del techo', pop(t, k.techo - .15), 1180, CREAM, 56, 300);
    nameCard(c, 'Birlasalchichas', 'Bjúgnakrækir', '20 dic', pop(t, k.birla - .2, .3), 290);
    if (t > k.salchichas + .15) sparkles(c, 380, 900, 120, t, k.salchichas + .15, 6);
  }

  // 10: and the last, on Christmas Eve: Candle Beggar... who comes for the candles!
  function velas(c, t) {
    kitchen(c, { wall: '#6a3a3a' });
    // a little window with falling snow, and a table with three candles
    box(c, 90, 560, 280, 300, 12, '#1f2a5a', 9); for (let i = 0; i < 12; i++) oval(c, 100 + (hash(i) * 260 + 10 * Math.sin(t + i)) % 260, 570 + (hash(i + 3) * 280 + t * 60) % 280, 5, 5, '#fff'); line(c, [[230, 560], [230, 860]], 10, '#e8c890'); line(c, [[90, 710], [370, 710]], 10, '#e8c890');
    box(c, 80, 1080, 420, 40, 10, '#a06a3a', 8); for (const lx of [120, 440]) box(c, lx - 14, 1120, 28, 140, 6, '#8a5a30', 6);
    const fly = tween(t, k.velas - .15, k.velas + .3, ease.io);
    for (let i = 0; i < 3; i++) {
      const x0 = 180 + i * 110, x = lerp(x0, 780 + i * 40, fly), y = lerp(1080, 960 - i * 30, fly) - 100 * Math.sin(fly * Math.PI);
      at(c, x, y, .4 * fly, 1, 1, () => { box(c, -18, -120, 36, 120, 8, '#fff3d4', 6); const f = 1 + .1 * Math.sin(t * 12 + i); c.save(); c.globalAlpha = .35; oval(c, 0, -160, 44 * f, 44 * f, '#ffd36a'); c.restore(); round(c, [[0, -186 * f + 30], [14, -140], [0, -126], [-14, -140]], '#ffb340', 4); });
    }
    const walkIn = tween(t, cut('velas'), k.pedivelas, ease.out);
    lad(c, lerp(1020, 800, walkIn), 1300, 1.0, { t, k: 12, flip: true, walk: walkIn < 1 ? 1 : 0, mood: t > k.velas ? 'grin' : 'sneaky', look: -.6, arms: [[-120, -170], [130, lerp(-230, -320, fly)]] });
    const lk = pop(t, k.ultimo - .15);
    tag(c, '13.º y último', lk * (1 - inv(k.pedivelas - .3, k.pedivelas - .1, t)), 290, GOLD, 70);
    tag(c, '24 dic · Nochebuena', pop(t, k.nochebuena - .1) * (1 - inv(k.pedivelas - .3, k.pedivelas - .1, t)), 440, CREAM, 56);
    nameCard(c, 'Pedivelas', 'Kertasníkir', '24 dic', pop(t, k.pedivelas - .15, .3), 290);
    if (t > k.velas) sparkles(c, 820, 900, 180, t, k.velas, 8);
  }

  // 11: their mother is an ogress from the mountains
  function madre(c, t) {
    sky(c, t, { aurora: .6, top: '#141032', bottom: '#3a2a6a' });
    mountains(c, 1200, { far: '#3a3a78', mid: '#55559a', near: '#7a7ab8' });
    // the cave mouth
    round(c, [[-60, 1260], [-40, 760], [200, 560], [540, 520], [880, 560], [1120, 760], [1140, 1260]], '#3a3050', 10);
    round(c, [[90, 1260], [120, 840], [300, 690], [540, 660], [780, 690], [960, 840], [990, 1260]], '#1e1830', 0);
    ground(c, 1250, '#dfe6f6');
    const rise = tween(t, cut('madre'), k.madre + .2, ease.out);
    ogress(c, 470, 1300 + 300 * (1 - rise), .82, t, { look: .3 });
    sleeper(c, 860, 1290, .6, t);
    text(c, 'Leppalúði (papá)', 840, 1080, 42, { fill: CREAM, lw: 9, s: pop(t, k.montanas2 - .2, .3) });
    nameCard(c, 'Grýla', 'la madre: una ogra', '', pop(t, k.madre - .2, .3), 250);
  }

  // 12: and they keep a giant cat that, they say, gobbles up whoever doesn't get new clothes for Christmas
  function gato(c, t) {
    sky(c, t, { aurora: .9 });
    mountains(c, 1240);
    const rise = tween(t, cut('gato') - .2, k.gigante + .3, ease.out);
    const eyes = t < k.estrena ? 'open' : t < L.gato.end - .3 ? 'half' : 'shut';
    yuleCat(c, CX + 20, 1520 + 520 * (1 - rise), 1.25, t, { body: false, sniff: t > k.dicen2 && t < k.estrena ? 1 : 0, eyes, yawn: tween(t, L.gato.end - .3, L.gato.end + .2) * (1 - tween(t, L.gato.end + .5, L.gato.end + .8)), look: t > k.estrena ? -.6 : 0 });
    ground(c, 1250);
    turfHouse(c, 760, 1250, .38, t);
    // a clothesline with a new jumper and socks
    const ck = pop(t, k.estrena - .15, .35);
    if (ck > 0) at(c, 0, 0, 0, 1, 1, () => {
      line(c, [[60, 1060], [420, 1080]], 6, '#e8dcc8'); for (const px of [60, 420]) line(c, [[px, 1060], [px, 1260]], 12, '#8a5a30');
      at(c, 170, 1066, 0, ck, ck, () => { round(c, [[-70, 0], [70, 0], [110, 50], [80, 80], [60, 60], [56, 150], [-56, 150], [-60, 60], [-80, 80], [-110, 50]], '#3f9a5a', 7); for (const yy of [50, 90]) line(c, [[-56, yy], [56, yy]], 8, '#fff3d4'); });
      socks(c, 330, 1170, .5 * ck, RED, 0);
    });
    tag(c, 'el gato de Navidad', pop(t, k.gato - .1), 160, GOLD, 64);
    text(c, 'Jólakötturinn', CX, 270, 46, { fill: CREAM, lw: 9, s: pop(t, k.gato, .3) });
    tag(c, 'dicen...', pop(t, k.dicen2 - .1) * (1 - inv(k.estrena - .3, k.estrena - .1, t)), 400, CREAM, 56);
    tag(c, '¿sin ropa nueva?', pop(t, k.estrena - .1), 400, CREAM, 60);
  }

  // 13: before, they were the bogeymen of children
  function coco(c, t) {
    backdrop(c, '#2a1e28', '#4a3438');
    c.fillStyle = '#3a2a2a'; c.fillRect(0, 1240, W, H - 1240); line(c, [[0, 1240], [W, 1240]], 9);
    // candle light and the lads' shadows growing on the wall
    const g = c.createRadialGradient(240, 1100, 30, 240, 1000, 900); g.addColorStop(0, 'rgba(255,190,110,.55)'); g.addColorStop(1, 'rgba(255,190,110,0)'); c.fillStyle = g; c.fillRect(0, 0, W, H);
    const grow = tween(t, cut('coco'), k.coco + .2, ease.out);
    c.save(); c.filter = 'brightness(0)'; c.globalAlpha = .55;
    lad(c, 640, 1240, lerp(1.1, 1.7, grow), { t, k: 10, mood: 'sneaky', flip: true, arms: [[-160, -360], [200, -420]], hold: false });
    lad(c, 900, 1240, lerp(.9, 1.4, grow), { t, k: 11, mood: 'sneaky', flip: true, arms: [[-160, -300], [200, -440]], hold: true });
    c.restore();
    // a child hiding under a blanket, peeking
    at(c, 260, 1250, 0, 1, 1, () => { round(c, [[-170, 0], [-160, -170], [-60, -260], [60, -260], [160, -170], [170, 0]], '#c8433c', 9); for (let i = 0; i < 4; i++) line(c, [[-150, -40 - i * 50], [150, -40 - i * 50]], 6, 'rgba(255,240,210,.35)'); box(c, -80, -210, 160, 60, 30, '#3a1a2a', 6); for (const ex of [-30, 30]) { oval(c, ex, -180, 16, 20, '#fffaf0', 4); oval(c, ex + 6 * Math.sin(t * 3), -178, 7, 9, INK); } });
    box(c, 210, 1000, 30, 80, 6, '#fff3d4', 5); const f = 1 + .1 * Math.sin(t * 13); round(c, [[225, 1000 - 50 * f], [238, 990], [225, 1000], [212, 990]], '#ffb340', 4);
    tag(c, 'ANTES', pop(t, k.antes - .15), 220, CREAM, 72);
    stamp(c, '¡EL COCO!', CX, 420, pop(t, k.coco - .1, .3), -.08, 100, '#7a4a9a');
  }

  // 14 and 15: almost three hundred years ago, a law banned scaring children... with them or with ghosts!
  function decree(c, t, ghosts) {
    backdrop(c, '#3a4a7a', '#6a7ab0');
    for (let i = 0; i < 18; i++) { const x = hash(i) * W, y = hash(i + 4) * 1200; sparkle(c, x, y, 5 + 4 * hash(i + 2), 'rgba(255,255,255,.5)'); }
    const pk = pop(t, cut('ley'), .35);
    at(c, CX, 820, 0, pk, pk, () => {
      parchment(c, 0, 0, 1, -.02);
      text(c, 'ORDENANZA', 0, -320, 60, { fill: '#5a3a2a', lw: 0 });
      text(c, 'sobre la disciplina en casa', 0, -255, 44, { fill: '#5a3a2a', lw: 0 });
      const hk = tween(t, k.asustar - .1, k.asustar + .4);
      if (hk > 0) { c.save(); c.globalAlpha = .8; c.fillStyle = '#ffe36a'; c.fillRect(-330, -40, 660 * hk, 104); c.restore(); }
      text(c, 'prohibido asustar a los niños', 0, -10, 50, { fill: INK, lw: 0, s: pop(t, k.asustar - .15, .3) });
      text(c, 'con jólasveinar...', 0, 52, 50, { fill: INK, lw: 0, s: pop(t, k.ninos3 - .05, .3) });
      if (ghosts) { const gk = tween(t, k.fantasmas - .15, k.fantasmas + .25); c.save(); c.globalAlpha = .8; c.fillStyle = '#ffe36a'; c.fillRect(-250, 92, 500 * gk, 90); c.restore(); text(c, '...o con fantasmas', 0, 136, 54, { fill: RED, lw: 0, s: pop(t, k.fantasmas - .15, .3) }); }
      text(c, '(una línea entre muchas)', -120, 250, 34, { fill: '#7a5a4a', lw: 0, s: pop(t, k.prohibio, .3) });
    });
    if (pk > .5) seal(c, 720, 1190, pop(t, k.ley - .1, .25) * 1.6);
    big(c, '1746', CX, 260, 170, pop(t, k.trescientos - .15, .3), { fill: GOLD, rot: -.04 });
    // two lads peek in from the bottom corners, offended
    const pe = tween(t, k.ninos3 - .4, k.ninos3, ease.out);
    lad(c, 140, 1300 + 260 * (1 - pe), .7, { t, k: 4, mood: 'huff', look: .6, arms: [[-90, -150], [110, -170]], hold: false });
    lad(c, 950, 1300 + 260 * (1 - pe), .72, { t, k: 9, mood: ghosts && t > k.fantasmas ? 'wow' : 'huff', flip: true, look: -.6, arms: [[-90, -150], [110, -170]], hold: false });
    if (ghosts) { const gk = pop(t, k.fantasmas - .1, .35); if (gk > 0) { ghost(c, 880, 560, .9 * gk, t, { mood: 'boo' }); plop(c, 880, 560, t - k.fantasmas + .1, 90); } }
  }
  const ley = (c, t) => decree(c, t, false);
  const fantasmas = (c, t) => decree(c, t, true);

  // 16: today they don't scare: they leave presents. But you, just in case... wear new socks!
  function final(c, t) {
    windowScene(c, t, { shoeS: 1 });
    const gk = pop(t, k.regalos - .2, .3);
    if (gk > 0) { gift(c, CX - 70, SILL - 150, .85 * gk, '#4a8fe0', -.15); gift(c, CX + 110, SILL - 140, .75 * gk, '#3f9a5a', .2, '#ffd84a'); }
    if (t > k.regalos - .1) sparkles(c, CX + 20, SILL - 160, 220, t, k.regalos, 10);
    // three lads wave from below the sill
    const up = tween(t, cut('final'), k.dejan, ease.out);
    [[2, 230, false], [12, 560, false], [6, 860, true]].forEach(([i, x, fl], j) => lad(c, x, 1330 + 380 * (1 - up), .62, { t, k: i, flip: fl, mood: 'grin', arms: [[-100, -150], [140, -380 + 30 * Math.sin(t * 8 + j)]], hold: false }));
    tag(c, 'HOY', pop(t, k.hoy - .15) * (1 - inv(k.pero - .2, k.pero, t)), 170, CREAM, 70);
    text(c, '¡ya no asustan!', CX, 300, 76, { fill: GOLD, lw: 13, s: pop(t, k.asustan - .1, .3) * (1 - inv(k.pero - .2, k.pero, t)) });
    // the cat peeks up from below and the socks arrive
    const cu = tween(t, k.pero - .1, k.acaso, ease.out);
    if (cu > 0) yuleCat(c, 250, 1020, .6 * cu, t, { body: false, eyes: t > k.calcetines + .2 ? 'half' : 'open', look: t > k.calcetines ? 0 : .5 });
    const sk = pop(t, k.estrena2 - .1, .35);
    if (sk > 0) { socks(c, CX + 10, 300, 1.15 * sk, RED, .05 * Math.sin(t * 4)); plop(c, CX, 300, t - k.estrena2 + .1, 120); sparkles(c, CX, 300, 260, t, k.estrena2, 10); }
    tag(c, 'por si acaso...', pop(t, k.acaso - .2) * (1 - inv(k.estrena2 - .2, k.estrena2, t)), 300, CREAM, 64);
    big(c, '¡Feliz Navidad!', CX, 520, 96, pop(t, L.final.end + .2, .3), { fill: GOLD, rot: -.04 });
    text(c, 'Gleðileg jól', CX, 620, 50, { fill: CREAM, lw: 10, s: pop(t, L.final.end + .35, .3) });
  }

  const shots = [
    ['hook', 0, hook],
    ['gamberros', cut('gamberros'), gamberros],
    ['bajan', cut('bajan'), bajan],
    ['zapato', cut('zapato'), zapato],
    ['patata', cut('patata'), patata],
    ['nombres', cut('nombres'), nombres],
    ['cuchara', cut('cuchara'), cuchara],
    ['portazos', cut('portazos'), portazos],
    ['salchichas', cut('salchichas'), salchichas],
    ['velas', cut('velas'), velas],
    ['madre', cut('madre'), madre],
    ['gato', cut('gato'), gato],
    ['coco', cut('coco'), coco],
    ['ley', cut('ley'), ley],
    ['fantasmas', cut('fantasmas'), fantasmas],
    ['final', cut('final'), final],
  ];
  const cue = (t, sfx, gain = 1, o = {}) => ({ t: +Math.max(0, t).toFixed(3), sfx, gain, ...o });
  const pops13 = t0 => Array.from({ length: 13 }, (_, i) => cue(t0 + i * .05, 'pop', .22, { pitch: .9 + i * .04 }));
  const steps = (t0, t1, g = .14) => { const out = []; for (let tt = t0; tt < t1; tt += .3) out.push(cue(tt, 'tap', g, { pitch: .9 + .2 * hash(tt) })); return out; };
  const slam = k.portazos + .25;
  const cues = [
    cue(k.islandia - .15, 'shimmer', .35), cue(k.papa - .2, 'pop', .45), cue(k.papa + .3, 'snap', .4), cue(k.llegan - .05, 'whoosh', .45), ...pops13(k.llegan - .05), cue(k.trece - .15, 'sting', .5), cue(k.trece, 'boing', .45),
    cue(k.gamberros - .1, 'thud', .5), cue(k.gamberros, 'laugh_bubbles', .4),
    cue(cut('bajan') + .05, 'whoosh', .35), ...steps(k.bajan, L.bajan.end, .12), cue(k.uno - .25, 'pop', .4), cue(k.doce - .1, 'pop', .35, { pitch: 1.2 }), cue(k.diciembre, 'shimmer', .4),
    cue(k.zapato - .3, 'slide_up', .35, { pitch: .8 }), cue(k.zapato, 'pop', .45), cue(k.noche - .2, 'slide_up', .3), cue(k.regalito + .1, 'pop', .5, { pitch: 1.2 }), cue(k.regalito + .1, 'shimmer', .45),
    cue(cut('patata') + .05, 'pop', .35), cue(k.dicen - .1, 'slide_up', .3, { pitch: .7 }), cue(k.patata, 'thud', .6), cue(k.patata + .05, 'boing', .4, { pitch: .8 }),
    cue(cut('nombres') + .05, 'whoosh', .35), cue(k.nombres - .15, 'pop', .4), cue(k.todo - .15, 'pop', .35, { pitch: 1.2 }),
    cue(k.lamec - .2, 'pop', .45), cue(k.lame - .1, 'bubble', .45), cue(k.cuchara - .1, 'bubbles', .4), cue(k.cuchara, 'snap', .3, { pitch: 1.3 }),
    cue(k.portazos - .2, 'pop', .4), cue(slam - .1, 'whoosh', .35), cue(slam, 'thud', .8), cue(slam + .02, 'clonk', .5, { pitch: .7 }), cue(k.dormir - .1, 'boing', .35),
    cue(k.birla - .2, 'pop', .45), cue(k.roba - .1, 'slide_up', .35), cue(k.salchichas + .15, 'snap', .45), cue(k.techo - .15, 'pop', .35),
    ...steps(cut('velas') + .05, k.pedivelas, .12), cue(k.ultimo - .15, 'pop', .4), cue(k.nochebuena - .1, 'shimmer', .4), cue(k.pedivelas - .15, 'pop', .45), cue(k.velas - .15, 'whoosh', .4), cue(k.velas + .2, 'shimmer', .45),
    cue(cut('madre') + .05, 'slide_up', .4, { pitch: .6 }), cue(k.madre - .2, 'thud', .45), cue(k.ogra, 'sting', .35, { pitch: .7 }),
    cue(k.gato - .2, 'slide_up', .45, { pitch: .55 }), cue(k.dicen2, 'bubbles', .25), cue(k.estrena - .15, 'pop', .4), cue(L.gato.end - .3, 'slide_up', .3, { pitch: .5 }),
    cue(k.antes - .15, 'whoosh', .4), cue(k.coco - .1, 'sting', .45, { pitch: .8 }),
    cue(cut('ley'), 'slide_up', .35), cue(k.trescientos - .15, 'pop', .45), cue(k.ley - .1, 'thud', .55), cue(k.asustar - .15, 'snap', .35), cue(k.ninos3 - .4, 'slide_up', .3),
    cue(k.fantasmas - .1, 'pop', .5, { pitch: .8 }), cue(k.fantasmas, 'laugh_bubbles', .35),
    cue(k.hoy - .15, 'pop', .4), cue(k.regalos - .2, 'pop', .45, { pitch: 1.2 }), cue(k.regalos, 'shimmer', .4), cue(k.pero - .1, 'slide_up', .35, { pitch: .6 }), cue(k.estrena2 - .1, 'pop', .55), cue(k.calcetines, 'shimmer', .5), cue(L.final.end + .2, 'laugh_bubbles', .4),
  ].sort((a, b) => a.t - b.t);
  const music = { bpm: 112, sections: [{ t: 0, mood: 'sneaky' }, { t: cut('bajan'), mood: 'walk' }, { t: cut('zapato'), mood: 'warm' }, { t: cut('patata'), mood: 'sneaky' },
    { t: cut('nombres'), mood: 'walk' }, { t: cut('velas'), mood: 'warm' }, { t: cut('madre'), mood: 'danger' }, { t: cut('ley'), mood: 'walk' }, { t: cut('final'), mood: 'warm' }] };
  return { duration, shots, cues, music };
}
