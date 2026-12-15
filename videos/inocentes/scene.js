// "Día de los Inocentes": choreography. Every action is keyed to a spoken word from timing.json.
// The biblical episode gets one calm shot (a calendar page and a candle) and no imagery at all. The cathedral is generic; the TV
// set has no logo and shows an invented spaghetti orchard in black and white; nobody is a portrait. Years appear on screen only.
import * as E from '/src/stage/engine.js';
import { CREAM, GOLD, RED, NIGHT, PAPER, adult, backPerson, backdrop, box, bubble, calendar, candle, cathedral, confetti, crozier, curve, decree, dictCard,
  facade, harvest, kid, line, livingRoom, mitre, monigote, oval, paperFish, phone, quill, shape, snow, sparkle, sparkles, spaghettiTree, stalls, steps, street,
  throne, tvSet, window50 } from '/videos/inocentes/cast.js';
const { clamp, lerp, inv, ease, tween, hash, at, ink, text, INK, W, H, CX, TAU } = E;

// ---------- helpers ----------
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
function callout(c, s, x, y, k, tx, ty, fill = CREAM, size = 52) {
  if (k <= 0) return;
  const ex = lerp(x, tx, clamp(k)), ey = lerp(y, ty, clamp(k));
  c.save(); c.lineCap = 'round'; c.beginPath(); c.moveTo(x, y); c.lineTo(ex, ey); c.lineWidth = 18; c.strokeStyle = INK; c.stroke(); c.lineWidth = 8; c.strokeStyle = fill; c.stroke(); c.restore();
  if (k > .95) oval(c, tx, ty, 16, 16, fill, 7);
  tag(c, s, k, y, fill, size, x);
}
// A music note that rises and fades from t0; phase i.
function note(c, x, y, t, t0, i) {
  if (t < t0) return;
  const ph = ((t - t0) * .7 + hash(i)) % 1, px = x + 30 * Math.sin(t * 3 + i), py = y - ph * 300;
  c.save(); c.globalAlpha = Math.sin(ph * Math.PI);
  oval(c, px, py, 20, 15, CREAM, 6, -.4); line(c, [[px + 18, py - 4], [px + 18, py - 70]], 7); line(c, [[px + 18, py - 70], [px + 44, py - 54]], 7);
  c.restore();
}
// Black-and-white "broadcast" look over a rectangle, with a TV frame around the whole screen.
function broadcast(c, t) {
  c.save(); c.globalCompositeOperation = 'saturation'; c.fillStyle = '#808080'; c.fillRect(0, 0, W, H); c.restore();
  c.save(); c.globalCompositeOperation = 'multiply'; c.fillStyle = '#dde6ee'; c.fillRect(0, 0, W, H); c.restore();
  c.fillStyle = 'rgba(255,255,255,.05)'; for (let y = 0; y < H; y += 10) c.fillRect(0, y + (t * 50) % 10, W, 4);
  c.save(); c.beginPath(); c.rect(0, 0, W, H); c.roundRect(34, 34, W - 68, H - 68, 120); c.fillStyle = '#7a4422'; c.fill('evenodd'); c.restore();
  c.beginPath(); c.roundRect(34, 34, W - 68, H - 68, 120); c.lineWidth = 12; c.strokeStyle = INK; c.stroke();
}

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
    hace: when('hook', 'hace'), nino0: when('hook', 'niño'), coro0: when('hook', 'coro'), hacia: when('hook', 'hacía'), obispo0: when('hook', 'obispo'), mandaba: when('hook', 'mandaba'), catedral: when('hook', 'catedral'),
    santos: when('fecha', 'santos'), recuerda: when('fecha', 'recuerda'), triste: when('fecha', 'triste'),
    edad: when('coro', 'edad'), fiesta: when('coro', 'fiesta'), ninos2: when('coro', 'niños'), coro2: when('coro', 'coro'),
    elegian: when('mitra', 'elegían'), obispo3: when('mitra', 'obispo'), mitra: when('mitra', 'mitra'), todo: when('mitra', 'todo'), presidia: when('mitra', 'presidía'), ceremonias: when('mitra', 'ceremonias'),
    iglesia: when('concilio', 'iglesia'), gracia: when('concilio', 'gracia'), acabo: when('concilio', 'acabó'), prohib: when('concilio', 'prohibiéndolo'),
    burgos: when('burgos', 'burgos'), hoy: when('burgos', 'hoy'), obispillo: when('burgos', 'obispillo'), dia5: when('burgos', 'día'),
    bromas: when('bromas', 'bromas'), sabe: when('bromas', 'sabe'), pero6: when('bromas', 'pero'), mundo: when('bromas', 'mundo'), reves: when('bromas', 'revés'),
    espana: when('monigote', 'españa'), clasica: when('monigote', 'clásica'), monigote: when('monigote', 'monigote'), papel: when('monigote', 'papel'), pegado: when('monigote', 'pegado'), espalda7: when('monigote', 'espalda'),
    francia: when('pez', 'francia'), abril8: when('pez', 'abril'), monigote8: when('pez', 'monigote'), pez: when('pez', 'pez'),
    otro: when('tele', 'otro'), abril9: when('tele', 'abril'), tele: when('tele', 'tele'), familia: when('tele', 'familia'), suiza: when('tele', 'suiza'),
    recogiendo: when('arboles', 'recogiendo'), espaguetis: when('arboles', 'espaguetis'), arboles: when('arboles', 'árboles'),
    vieron: when('llamadas', 'vieron'), millones: when('llamadas', 'millones'), y11: when('llamadas', 'y'), cientos: when('llamadas', 'cientos'), llamaron: when('llamadas', 'llamaron'), comprarse: when('llamadas', 'comprarse'),
    hasta: when('jefe', 'hasta'), director: when('jefe', 'director'), pico: when('jefe', 'picó'),
    ojo: when('final', 'ojo'), inocente: when('final', 'inocente'), enganar: when('final', 'engañar'), mirate: when('final', 'mírate'), espalda13: when('final', 'espalda'),
  };

  // 1: centuries ago, a choirboy played bishop... and ran the cathedral!
  function hook(c, t) {
    cathedral(c, t);
    const bow = tween(t, k.mandaba - .1, k.mandaba + .4);
    for (const [x, kind, fl] of [[150, 'cleric', false], [930, 'cleric2', true]]) adult(c, { x, y: 1250, s: .78, t, kind, flip: fl, arms: 'clasp', bow, mood: 'happy', look: fl ? -.6 : .6 });
    const landed = t >= k.obispo0 + .05, staff = pop(t, k.mandaba - .1, .35);
    const S = 1.2, headY = 1240 - 400 * S - 40 * S;
    kid(c, { x: CX, y: 1240, s: S, t, robe: 'choir', hat: landed ? 'mitre' : 'none', arms: staff > 0 ? 'staff' : 'sing', sing: landed ? 0 : .5 + .5 * Math.sin(t * 7), mood: t > k.mandaba ? 'laugh' : landed ? 'wow' : 'happy' });
    if (!landed) {
      const d = tween(t, k.hacia - .15, k.obispo0 + .05, ease.in), y = lerp(380 + 14 * Math.sin(t * 3), headY, d);
      mitre(c, CX, y, S, .1 * Math.sin(t * 2) * (1 - d));
      if (d < .2) sparkles(c, CX, 300, 160, t, 0, 8);
    }
    if (landed) sparkles(c, CX, headY - 120, 200, t, k.obispo0, 10);
    tag(c, 'Hace siglos…', pop(t, 0, .25) * (1 - inv(k.mandaba - .25, k.mandaba - .05, t)), 150, CREAM, 60);
    stamp(c, '¡UN NIÑO AL MANDO!', CX, 170, pop(t, k.mandaba - .05, .3), -.05, 70, RED);
  }

  // 2: it was Holy Innocents' Day, which recalls a very sad story from the Bible (calm: a calendar page and a candle only)
  function fecha(c, t) {
    backdrop(c, '#2b2550', '#4a3f78');
    for (let i = 0; i < 40; i++) oval(c, hash(i * 2.7) * W, hash(i * 4.3) * 1200, 3, 3, `rgba(255,255,255,${.3 + .3 * Math.sin(t * 2 + i)})`);
    const d = tween(t, cut('fecha'), cut('fecha') + .45, ease.out);
    calendar(c, 470, lerp(1400, 640, d), 1.05, { day: '28', month: 'DICIEMBRE', sub: 'Santos Inocentes', rot: lerp(.2, -.04, d) });
    const cin = tween(t, k.recuerda - .3, k.recuerda + .2, ease.out);
    c.save(); c.globalAlpha = cin; candle(c, 870, 1230, .85, t); c.restore();
    c.fillStyle = '#3a3266'; c.fillRect(0, 1240, W, H - 1240); line(c, [[0, 1240], [W, 1240]], 9);
  }

  // 3: but in the Middle Ages it was also the choirboys' feast
  function coro(c, t) {
    cathedral(c, t);
    stalls(c, CX, 1170, 1000, 1);
    const kids = [[200, 0], [420, 1], [660, 2], [880, 3]];
    kids.forEach(([x, i]) => {
      const kk = pop(t, k.ninos2 - .25 + i * .08, .3);
      kid(c, { x, y: 1250 + (1 - kk) * 8, s: .78, t, robe: 'choir', arms: t > k.fiesta ? (i % 2 ? 'up' : 'sing') : 'sing', sing: .5 + .5 * Math.sin(t * 6 + i), mood: t > k.fiesta ? 'laugh' : 'happy', phase: i, look: i < 2 ? .4 : -.4 });
      note(c, x + 40, 820, t, cut('coro') + i * .2, i);
    });
    if (t > k.fiesta) confetti(c, t, k.fiesta, { n: 36 });
    tag(c, 'Edad Media', pop(t, k.edad - .1), 150, CREAM, 64);
    stamp(c, '¡FIESTA DEL CORO!', CX, 300, pop(t, k.fiesta - .05, .3), -.06, 72, '#3f6fd0');
  }

  // 4: they chose one as bishop, mitre and all... and he presided over the ceremonies!
  function mitra(c, t) {
    cathedral(c, t, { shafts: 1.3 });
    steps(c, CX, 1110, 640, 3);
    throne(c, CX, 1110, 1.05);
    const bishop = t >= k.obispo3, hat = pop(t, k.mitra - .08, .35), staff = t >= k.presidia - .1, bow = tween(t, k.presidia, k.presidia + .4);
    for (const [x, kind, fl] of [[140, 'cleric2', false], [940, 'cleric', true]]) adult(c, { x, y: 1300, s: .7, t, kind, flip: fl, arms: 'clasp', bow, mood: 'happy', look: fl ? -.6 : .6 });
    const S = 1.15, headY = 1180 - 400 * S;
    kid(c, { x: CX, y: 1180, s: S, t, robe: bishop ? 'bishop' : 'choir', hat: hat > 0 ? 'mitre' : 'none', mitreS: hat, arms: staff ? 'staff' : 'down', mood: staff ? 'laugh' : bishop ? 'wow' : 'happy' });
    if (bishop) sparkles(c, CX, 900, 260, t, k.obispo3, 10);
    tag(c, 'Obispo por un día', pop(t, k.obispo3 - .1) * (1 - inv(k.presidia - .2, k.presidia, t)), 150, GOLD, 60);
    callout(c, 'mitra', 850, 420, pop(t, k.mitra - .05, .35) * (1 - inv(k.presidia - .2, k.presidia, t)), CX + 80, headY - 150);
    stamp(c, '¡PRESIDE ÉL!', CX, 170, pop(t, k.presidia - .05, .3), -.05, 76, RED);
  }

  // 5: the Church did not find it funny: it ended up banning it (1431 on the seal)
  function concilio(c, t) {
    backdrop(c, '#4a2a4a', '#6a3a4a');
    for (let i = 0; i < 9; i++) line(c, [[0, 200 + i * 160], [W, 200 + i * 160]], 4, 'rgba(0,0,0,.15)');
    const d = tween(t, cut('concilio'), cut('concilio') + .45, ease.out);
    const seal = tween(t, k.prohib - .05, k.prohib + .25, ease.in);
    decree(c, 600, lerp(-500, 640, d), .95, { seal, t });
    quill(c, 930, 1040, .9, .5 + .05 * Math.sin(t * 4));
    kid(c, { x: 175, y: 1250, s: .75, t, robe: 'bishop', hat: 'mitre', arms: 'down', mood: t > k.prohib ? 'wow' : 'happy', look: .6 });
    c.fillStyle = '#3a2238'; c.fillRect(0, 1250, W, H - 1250); line(c, [[0, 1250], [W, 1250]], 9);
    tag(c, 'A la Iglesia no le hizo gracia', pop(t, k.iglesia - .1) * (1 - inv(k.acabo - .2, k.acabo, t)), 150, CREAM, 50);
    stamp(c, '¡PROHIBIDO!', CX, 160, pop(t, k.prohib - .02, .3), -.08, 88, RED);
  }

  // 6: but in Burgos, even today there's an "obispillo" for a day
  function burgos(c, t) {
    backdrop(c, '#3a3a7a', '#f0a888');
    oval(c, 880, 330, 70, 70, 'rgba(255,250,230,.85)');
    const d = tween(t, cut('burgos'), cut('burgos') + .5, ease.out);
    at(c, 0, (1 - d) * 300, 0, 1, 1, () => facade(c, CX, 1240, .85, t));
    c.fillStyle = '#e8e4f0'; c.fillRect(0, 1240, W, H - 1240); line(c, [[0, 1240], [W, 1240]], 9);
    snow(c, t, { n: 40, speed: 60, alpha: .7 });
    const kk = pop(t, k.obispillo - .15, .35);
    if (kk > 0) kid(c, { x: CX, y: 1250, s: .95 * kk, t, robe: 'bishop', hat: 'mitre', arms: 'wave', mood: 'laugh' });
    tag(c, 'Burgos · hoy', pop(t, k.burgos - .1), 120, GOLD, 60);
    if (t > k.obispillo) sparkles(c, CX, 900, 240, t, k.obispillo, 10);
  }

  // 7: and the pranks? Nobody knows... but that day the world was already upside down
  function bromas(c, t) {
    backdrop(c, NIGHT, NIGHT);
    const r = tween(t, k.mundo - .25, k.reves + .3, ease.io);
    at(c, CX, 960, Math.PI * r, 1, 1, () => at(c, -CX, -960, 0, 1, 1, () => {
      cathedral(c, t);
      for (const [x, kind, fl] of [[170, 'cleric', false], [910, 'cleric2', true]]) adult(c, { x, y: 1250, s: .78, t, kind, flip: fl, arms: r > .5 ? 'surprise' : 'clasp', mood: r > .5 ? 'wow' : 'happy' });
      kid(c, { x: CX, y: 1240, s: 1.1, t, robe: 'bishop', hat: 'mitre', arms: r > .5 ? 'up' : 'staff', mood: 'laugh' });
    }));
    const q = pop(t, cut('bromas') + .05, .3) * (1 - inv(k.pero6 - .2, k.pero6, t));
    big(c, '?', 820, 560, 300, q, { fill: GOLD, rot: .08 * Math.sin(t * 3) });
    tag(c, '¿Y las bromas?', pop(t, cut('bromas') + .05) * (1 - inv(k.mundo - .3, k.mundo - .1, t)), 150, CREAM, 62);
    tag(c, 'No se sabe…', pop(t, k.sabe - .1) * (1 - inv(k.mundo - .3, k.mundo - .1, t)), 300, '#c8c0e0', 54);
    stamp(c, '¡EL MUNDO AL REVÉS!', CX, 170, pop(t, k.reves - .05, .3), -.05, 70, '#3f6fd0');
  }

  // 8: in Spain, the classic: a paper doll... stuck on your back!
  function monigoteShot(c, t) {
    street(c, t);
    const stuck = t >= k.pegado + .15, flinch = E.ring(t, k.pegado + .15, 3, 6) * .5;
    backPerson(c, { x: 400, y: 1250, s: 1, t, coat: '#8a5a8a', hair: '#4a2a1a', scarf: GOLD, flinch: Math.abs(flinch) * 0,
      back: stuck ? cc => monigote(cc, 0, 0, .6, .08 + .1 * E.ring(t, k.pegado + .15, 3, 5)) : null });
    // the prankster tiptoes in from the right, holding the paper doll
    const kx = lerp(1180, 760, tween(t, cut('monigote'), k.monigote - .1, ease.out)), reach = t >= k.papel;
    kid(c, { x: kx, y: 1250, s: .8, t, robe: 'modern', flip: true, arms: reach ? 'reach' : 'down', tip: 1, walk: t < k.monigote - .1 ? 1 : 0, mood: stuck ? 'laugh' : 'sly', look: -.6 });
    if (!stuck) {
      const hx = reach ? kx - 250 * .8 : kx - 104 * .8, hy = reach ? 1250 - 350 * .8 - 14 * .8 : 1250 - 150 * .8 - 14;
      const m = tween(t, k.pegado - .05, k.pegado + .15, ease.io);
      monigote(c, lerp(hx, 400, m), lerp(hy - 60, 850, m), .6, lerp(-.3, .08, m));
    }
    tag(c, 'España · 28 de diciembre', pop(t, k.espana - .1), 150, GOLD, 52);
    callout(c, 'monigote de papel', 760, 420, pop(t, k.monigote - .05, .35), stuck ? 400 : kx - 200, stuck ? 760 : 900, CREAM, 48);
    if (stuck) sparkles(c, 400, 850, 160, t, k.pegado + .15, 8);
  }

  // 9: in France it's the first of April... and the doll is a fish!
  function pez(c, t) {
    street(c, t, { sky: ['#8fc8f0', '#d8f0ff'], walls: ['#b8c8e0', '#e8d8c0', '#a8b8d8', '#f0e0d0'], lights: 0 });
    // spring blossom on the left
    for (let i = 0; i < 18; i++) oval(c, 60 + hash(i) * 260, 560 + hash(i + 4) * 240, 26, 22, i % 2 ? '#ffc8d8' : '#fff0f4', 5);
    const u = tween(t, k.pez - .2, k.pez + .15, ease.io), sx = Math.cos(u * Math.PI);
    backPerson(c, { x: CX, y: 1250, s: 1, t, coat: '#c8a060', hair: '#2a1a14', scarf: '#3f6fd0', hat: 'beret',
      back: cc => { const kk = pop(t, k.monigote8 - .1, .3); if (kk <= 0) return; at(cc, 0, 0, 0, Math.abs(sx) * kk, kk, () => { if (u < .5) monigote(cc, 0, 0, .6, .06); else paperFish(cc, 0, 0, .62, -.1); }); } });
    const ck = pop(t, k.abril8 - .2, .35);
    if (ck > 0) calendar(c, 870, 580, .42 * ck, { day: '1', month: 'ABRIL', head: '#3f6fd0', rot: -.06 });
    tag(c, 'Francia', pop(t, k.francia - .1), 140, CREAM, 64);
    if (u >= .5) { sparkles(c, CX, 820, 200, t, k.pez, 9); stamp(c, '¡UN PEZ DE PAPEL!', CX, 300, pop(t, k.pez, .3), -.06, 66, '#3f6fd0'); }
  }

  // 10: and another first of April, British TV showed a Swiss family... (zooms into the screen at the end)
  const TVX = CX, TVY = 790, TVS = 1.15, SCX = TVX - 60 * TVS, SCY = TVY - 85 * TVS;
  function tele(c, t) {
    const z = tween(t, k.suiza + .15, L.tele.end + .62, ease.in), zoom = lerp(1, 3.2, z);
    at(c, (CX - SCX) * z, (860 - SCY) * z, 0, 1, 1, () => at(c, SCX, SCY, 0, zoom, zoom, () => at(c, -SCX, -SCY, 0, 1, 1, () => {
      livingRoom(c, t, { floor: 1270 });
      window50(c, 880, 360, 230, 290, t);
      box(c, 60, 300, 150, 200, 10, '#f4e0a0', 8); line(c, [[135, 500], [135, 1270]], 10, '#8a6a4a'); // standard lamp
      tvSet(c, TVX, TVY, TVS, t, { screen: (cc, w, h) => harvest(cc, w, h, t, { pluck: (t - k.familia) * 1.2 }) });
    })));
    if (z < .3) {
      tag(c, 'Reino Unido · 1957', pop(t, k.tele - .1), 130, GOLD, 56);
      stamp(c, '1 ABRIL', 860, 280, pop(t, k.abril9 - .1, .3), .1, 64, '#3f6fd0');
      callout(c, 'una familia suiza', 300, 1180, pop(t, k.familia - .05, .35) * (1 - inv(k.suiza + .1, k.suiza + .3, t)), SCX + 30, SCY + 60, CREAM, 48);
    }
  }

  // 11: picking spaghetti from the trees! (full screen, black and white, inside a TV frame)
  function arboles(c, t) {
    const zz = lerp(1.04, 1.0, tween(t, cut('arboles'), cut('arboles') + .6, ease.out));
    at(c, CX - 100, 700, 0, zz, zz, () => harvest(c, W + 800, H + 400, t, { S: 1, pluck: (t - k.recogiendo) * 1.2 }));
    broadcast(c, t);
    tag(c, 'En la tele, 1957', pop(t, cut('arboles') + .1), 130, CREAM, 54);
    stamp(c, '¡ESPAGUETIS!', CX, 290, pop(t, k.espaguetis - .05, .3), -.06, 84, '#d88a2a');
    if (t > k.arboles) sparkles(c, 330, 750, 220, t, k.arboles, 10);
  }

  // 12a: millions watched (an in-line shot): many small screens light up
  function millones(c, t) {
    backdrop(c, '#2b2550', '#3a3266');
    for (let i = 0; i < 30; i++) oval(c, hash(i * 2.7) * W, hash(i * 4.3) * 600, 3, 3, 'rgba(255,255,255,.6)');
    for (let i = 0; i < 20; i++) {
      const col = i % 4, row = Math.floor(i / 4), kk = pop(t, cut('llamadas') + .02 * i, .25), x = 170 + col * 247, y = 420 + row * 190;
      if (kk <= 0) continue;
      at(c, x, y, 0, kk, kk, () => { box(c, -90, -70, 180, 140, 20, '#9a5a2e', 8); box(c, -70, -54, 120, 104, 18, `rgba(220,236,250,${.7 + .3 * Math.sin(t * 9 + i)})`, 5); oval(c, 76, -20, 8, 8, '#e8d4b0', 4); line(c, [[-50, 70], [-60, 100]], 8, '#6a3a1e'); line(c, [[50, 70], [60, 100]], 8, '#6a3a1e'); });
    }
    stamp(c, '¡8 MILLONES!', CX, 170, pop(t, k.millones - .05, .3), -.06, 84, '#3f6fd0');
  }
  // 12b: ...and hundreds called to buy one!
  function telefonos(c, t) {
    livingRoom(c, t, { wall: '#bfe6d8', dots: '#f6c9b2', floor: 1260 });
    const small = [[170, 640, .6], [910, 660, .6], [180, 1060, .55], [900, 1080, .55], [540, 1180, .5]];
    small.forEach(([x, y, s], i) => { const kk = pop(t, k.cientos - .1 + i * .09, .3); if (kk > 0) phone(c, x, y, s * kk, t + i * .3, { ring: 1, col: ['#c8434c', '#3f6fd0', '#3f8a5a', '#d88a2a', '#8a4fc0'][i] }); });
    phone(c, CX, 900, 1.25, t, { ring: 1, col: '#2a2a3a' });
    bubble(c, CX, 370, ['¿Dónde compro', 'un arbusto de espaguetis?'], pop(t, k.comprarse - .2, .3), CX - 40, 640, 54);
    tag(c, 'Cientos de llamadas', pop(t, k.cientos - .1), 1190, GOLD, 52);
  }

  // 13: even its director fell for it!
  function jefe(c, t) {
    livingRoom(c, t, { wall: '#c8d8f0', dots: '#f0e0a0', floor: 1270 });
    tvSet(c, 820, 700, .62, t, { screen: (cc, w, h) => harvest(cc, w, h, t, { pluck: t }) });
    adult(c, { x: 360, y: 1260, s: .98, t, kind: 'suit', arms: 'fork', mood: t > k.pico ? 'wow' : 'happy', look: .7 });
    for (let i = 0; i < 3; i++) { const kk = pop(t, k.pico + i * .08, .25); if (kk > 0) text(c, i === 1 ? '!' : '?', 470 + i * 60, 470 - i * 20, 110, { s: kk, fill: GOLD, lw: 16, rot: (i - 1) * .2 }); }
    tag(c, 'Su director', pop(t, k.director - .1), 150, CREAM, 60);
    stamp(c, '¡PICÓ!', 820, 1180, pop(t, k.pico - .02, .3), -.1, 96, RED);
  }

  // 14: and watch out: "inocente" also means easy to fool... check your back!
  function final(c, t) {
    at(c, CX, 700, 0, 1, 1, () => harvest(c, W + 600, H + 400, t, { S: 1, women: 0, tree: 0 }));
    spaghettiTree(c, 790, 1230, 1.05, t);
    kid(c, { x: 330, y: 1250, s: 1.05, t, robe: 'bishop', hat: 'mitre', arms: t > k.mirate ? 'wave' : 'staff', mood: t > k.mirate ? 'wink' : 'laugh', look: .5 });
    const dk = pop(t, k.inocente - .15, .35);
    if (dk > 0) dictCard(c, CX, 330, .9 * dk, { hl: tween(t, k.enganar - .1, k.enganar + .4, x => x) });
    // a paper doll lands on the viewer's side of the screen
    const m = tween(t, k.espalda13 - .3, k.espalda13 + .05, ease.out);
    if (m > 0) { monigote(c, lerp(1300, 820, m), lerp(400, 760, m), 1.25, lerp(.8, .12, m) + .06 * E.ring(t, k.espalda13 + .05, 3, 5)); }
    if (t > k.espalda13 + .05) { confetti(c, t, k.espalda13 + .05, { n: 40 }); stamp(c, '¡INOCENTE!', 760, 1120, pop(t, k.espalda13 + .2, .3), -.1, 84, RED); }
  }

  const shots = [
    ['hook', 0, hook],
    ['fecha', cut('fecha'), fecha],
    ['coro', cut('coro'), coro],
    ['mitra', cut('mitra'), mitra],
    ['concilio', cut('concilio'), concilio],
    ['burgos', cut('burgos'), burgos],
    ['bromas', cut('bromas'), bromas],
    ['monigote', cut('monigote'), monigoteShot],
    ['pez', cut('pez'), pez],
    ['tele', cut('tele'), tele],
    ['arboles', cut('arboles'), arboles],
    ['llamadas', cut('llamadas'), millones],
    ['telefonos', k.y11 - .05, telefonos],
    ['jefe', cut('jefe'), jefe],
    ['final', cut('final'), final],
  ];
  const cue = (t, sfx, gain = 1, o = {}) => ({ t: +Math.max(0, t).toFixed(3), sfx, gain, ...o });
  const cues = [
    cue(0.02, 'shimmer', .4), cue(k.hacia - .15, 'slide_up', .35, { pitch: .7 }), cue(k.obispo0 + .05, 'clonk', .6), cue(k.mandaba - .05, 'sting', .55), cue(k.mandaba + .1, 'laugh_bubbles', .25),
    cue(cut('fecha') + .05, 'whoosh', .3),
    cue(k.edad - .1, 'pop', .4), cue(k.ninos2 - .25, 'tap', .3, { pitch: 1.2 }), cue(k.fiesta - .05, 'shimmer', .5), cue(k.fiesta, 'pop', .4, { pitch: 1.3 }),
    cue(k.obispo3, 'shimmer', .45), cue(k.mitra - .08, 'boing', .45, { pitch: 1.2 }), cue(k.mitra - .05, 'pop', .35), cue(k.presidia - .05, 'sting', .5),
    cue(cut('concilio') + .05, 'whoosh', .4), cue(k.iglesia - .1, 'pop', .35), cue(k.prohib + .2, 'thud', .85), cue(k.prohib + .22, 'snap', .4),
    cue(cut('burgos') + .05, 'whoosh', .35), cue(k.burgos - .1, 'pop', .4), cue(k.obispillo - .15, 'boing', .4, { pitch: 1.4 }), cue(k.obispillo, 'shimmer', .45),
    cue(cut('bromas') + .05, 'pop', .45), cue(k.sabe - .1, 'pop', .3, { pitch: .8 }), cue(k.mundo - .25, 'slide_up', .45), cue(k.reves - .05, 'sting', .55),
    cue(cut('monigote') + .1, 'tap', .25, { pitch: 1.4 }), cue(cut('monigote') + .4, 'tap', .25, { pitch: 1.5 }), cue(k.espana - .1, 'pop', .35), cue(k.monigote - .05, 'pop', .4, { pitch: 1.2 }), cue(k.pegado + .15, 'snap', .6), cue(k.pegado + .25, 'laugh_bubbles', .3),
    cue(k.francia - .1, 'pop', .4), cue(k.abril8 - .2, 'whoosh', .35), cue(k.monigote8 - .1, 'pop', .35), cue(k.pez - .2, 'slide_up', .35, { pitch: 1.3 }), cue(k.pez, 'bubbles', .5), cue(k.pez + .02, 'sting', .45),
    cue(cut('tele') + .05, 'clonk', .35, { pitch: 1.4 }), cue(k.tele - .1, 'pop', .35), cue(k.abril9 - .1, 'thud', .45), cue(k.familia - .05, 'pop', .35), cue(k.suiza + .15, 'jet', .3, { pitch: 1.5 }),
    cue(cut('arboles') + .02, 'whoosh', .45), cue(k.espaguetis - .05, 'boing', .45, { pitch: 1.1 }), cue(k.arboles, 'shimmer', .55),
    ...Array.from({ length: 20 }, (_, i) => cue(cut('llamadas') + .02 * i, 'tap', .12, { pitch: 1 + i * .03 })), cue(k.millones - .05, 'sting', .45),
    ...[0, 1, 2, 3, 4].map(i => cue(k.cientos - .1 + i * .09, 'pop', .3, { pitch: 1 + i * .1 })), cue(k.comprarse - .2, 'bubble', .4),
    cue(cut('jefe') + .05, 'whoosh', .35), cue(k.director - .1, 'pop', .35), cue(k.pico - .02, 'boing', .5, { pitch: .7 }), cue(k.pico + .05, 'sting', .45),
    cue(k.inocente - .15, 'pop', .4), cue(k.enganar - .1, 'slide_up', .35), cue(k.espalda13 - .3, 'whoosh', .45), cue(k.espalda13 + .05, 'snap', .6), cue(k.espalda13 + .1, 'laugh_bubbles', .35), cue(k.espalda13 + .2, 'shimmer', .6),
  ].sort((a, b) => a.t - b.t);
  const music = { bpm: 100, sections: [{ t: 0, mood: 'sneaky' }, { t: cut('fecha'), mood: 'none' }, { t: cut('coro'), mood: 'warm' }, { t: cut('concilio'), mood: 'danger' },
    { t: cut('burgos'), mood: 'warm' }, { t: cut('bromas'), mood: 'sneaky' }, { t: cut('pez'), mood: 'walk' }, { t: cut('arboles'), mood: 'warm' }, { t: cut('llamadas'), mood: 'walk' },
    { t: cut('jefe'), mood: 'sneaky' }, { t: cut('final'), mood: 'warm' }] };
  return { duration, shots, cues, music };
}
