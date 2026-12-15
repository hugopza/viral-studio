// "La guerra que empezó por un cerdo": choreography. Every action is keyed to a spoken word from timing.json.
import * as E from '/src/stage/engine.js';
import { cannon, farmer, hbcMan, island, kaiser, pig, potatoes, soldierUK, soldierUS, warship } from '/videos/guerra-cerdo/cast.js';
const { lerp, inv, ease, tween, keys, ring, hash, camera, world, at, ell, ink, text, shadow, puff, INK, W, CX } = E;
const CREAM = '#fff3d4', GOLD = '#ffcb68', RED = '#e0574f';

// ---------- small props drawn here ----------
function flag(c, x, y, s, kind, t, up = 1) { // pole foot at (x, y); up 0..1 raises it
  if (up <= 0) return;
  at(c, x, y, 0, s, s * up, () => {
    c.beginPath(); c.roundRect(-6, -330, 12, 330, 5); ink(c, '#8a5a3c', 6);
    const w = 190, h = 120, wave = k => Math.sin(t * 5 + k * 4) * 9 * k;
    c.save(); c.beginPath(); c.moveTo(6, -326);
    for (let i = 0; i <= 10; i++) c.lineTo(6 + w * i / 10, -326 + wave(i / 10));
    for (let i = 10; i >= 0; i--) c.lineTo(6 + w * i / 10, -326 + h + wave(i / 10));
    c.closePath(); c.fillStyle = kind === 'us' ? '#f4efe6' : '#2b4b8f'; c.fill(); c.clip();
    if (kind === 'us') {
      c.fillStyle = '#c8414a'; for (let i = 0; i < 7; i += 2) c.fillRect(0, -330 + i * h / 7, w + 20, h / 7 + 1);
      c.fillStyle = '#2b4b8f'; c.fillRect(0, -340, w * .42, h * .58);
    } else {
      c.lineCap = 'butt';
      c.strokeStyle = '#f4efe6'; c.lineWidth = 26; c.beginPath(); c.moveTo(0, -340); c.lineTo(w + 20, -326 + h + 20); c.moveTo(w + 20, -340); c.lineTo(0, -326 + h + 20); c.stroke();
      c.strokeStyle = '#c8414a'; c.lineWidth = 9; c.stroke();
      c.strokeStyle = '#f4efe6'; c.lineWidth = 40; c.beginPath(); c.moveTo(w / 2 + 6, -340); c.lineTo(w / 2 + 6, -200); c.moveTo(0, -326 + h / 2); c.lineTo(w + 20, -326 + h / 2); c.stroke();
      c.strokeStyle = '#c8414a'; c.lineWidth = 22; c.stroke();
    }
    c.restore();
    c.beginPath(); c.moveTo(6, -326);
    for (let i = 0; i <= 10; i++) c.lineTo(6 + w * i / 10, -326 + wave(i / 10));
    for (let i = 10; i >= 0; i--) c.lineTo(6 + w * i / 10, -326 + h + wave(i / 10));
    c.closePath(); c.lineWidth = 7; c.strokeStyle = INK; c.stroke();
  });
}
function tent(c, x, y, s, col) {
  at(c, x, y, 0, s, s, () => {
    c.beginPath(); c.moveTo(-170, 0); c.lineTo(0, -200); c.lineTo(170, 0); c.closePath(); ink(c, col, 8);
    c.beginPath(); c.moveTo(-34, 0); c.lineTo(0, -120); c.lineTo(34, 0); c.closePath(); ink(c, '#5b4038', 7);
  });
}
function tag(c, s, k, y = 150, fill = GOLD) { // rounded label at the top of the frame
  if (k <= 0) return;
  c.font = '66px Lilita'; const w = c.measureText(s).width + 90;
  at(c, CX, y, -.03, k * .9, k * .9, () => { c.beginPath(); c.roundRect(-w / 2, -60, w, 120, 60); ink(c, fill, 10); text(c, s, 0, 2, 66, { lw: 0, fill: INK }); });
}
const big = (c, s, x, y, size, k, o = {}) => { if (k > 0) text(c, s, x, y, size, { s: k, fill: GOLD, lw: size * .16, ...o }); };
const AWAY = 1400; // the island set draws the farm near x = 0: shots elsewhere move along the coast
const away = (cam) => ({ ...cam, x: cam.x + AWAY });
const there = (c, cam, fn) => world(c, cam, () => { c.translate(AWAY, 0); fn(); });
const pop = (t, a, d = .3) => ease.back(inv(a, a + d, t));
const flash = (c, t, a) => { const k = 1 - inv(a, a + .25, t); if (t >= a && k > 0) { c.fillStyle = `rgba(255,250,235,${k})`; c.fillRect(0, 0, W, 1920); } };

export function create(T) {
  const when = (line, word, edge = 'start') => { // a misspelt cue must fail loudly, not drift
    const n = s => s.toLowerCase().replace(/[^a-záéíóúñü0-9]/g, ''), w = T.words.find(x => x.line === line && n(x.w) === word);
    if (!w) throw new Error(`cue not found: ${line}/${word}`);
    return w[edge];
  };
  const L = Object.fromEntries(T.lines.map(l => [l.id, l])), cut = id => L[id].start - .14;
  const duration = Math.round((L.final.end + 1.1) * 30) / 30;
  const k = {
    guerra: when('hook', 'guerra'), motivo: when('hook', 'motivo'), cerdo0: when('hook', 'cerdo'),
    dos: when('isla', 'dos'), paises: when('isla', 'países'), misma: when('isla', 'misma'),
    granjero: when('patatas', 'granjero'), pillo: when('patatas', 'pilló'), y: when('patatas', 'y'), disparo: when('patatas', 'disparó'),
    compania: when('dueno', 'compañía'), exigieron: when('dueno', 'exigieron'), cien: when('dueno', 'cien'), detendrian: when('dueno', 'detendrían'),
    soldados: when('escalada', 'soldados'), sesenta: when('escalada', 'sesenta'), britanicos: when('escalada', 'británicos'), buques: when('escalada', 'buques'),
    cientos: when('cifras', 'cientos'), catorce: when('cifras', 'catorce'), cinco: when('cifras', 'cinco'), dosmil: when('cifras', 'dos'),
    almirante: when('almirante', 'almirante'), planto: when('almirante', 'plantó'), naciones: when('almirante', 'naciones'), cerdo1: when('almirante', 'cerdo'),
    quedaron: when('ocupacion', 'quedaron'), doce: when('ocupacion', 'doce'), punta: when('ocupacion', 'punta'),
    emperador: when('kaiser', 'emperador'), dio: when('kaiser', 'dio'), unidos: when('kaiser', 'unidos'),
    bajas: when('final', 'bajas'), una: when('final', 'una'), cerdo2: when('final', 'cerdo'),
  };

  // 1: two armies face each other... over one pig, there all along in the middle
  function hook(c, t) {
    const w = k.motivo + .45, z = t < w ? lerp(.92, 1.02, tween(t, 0, w)) : 2.7;
    const cam = t < w ? camera(0, -230, z, ring(t, k.guerra, 7, 6) * 5, t) : camera(lerp(-60, -10, tween(t, w, w + .3)), 95, z);
    island(c, cam, t);
    const ready = tween(t, .4, k.guerra);
    world(c, cam, () => {
      warship(c, { x: 330 + Math.sin(t * 1.2) * 8, y: -455, s: .42, t, guns: ready });
      for (let row = 0; row < 2; row++) for (let i = 0; i < 4; i++) {
        const p = { y: -40 + row * 110, s: .42, t, present: tween(t, .4 + i * .15, 1.2 + i * .15), bored: 0 };
        soldierUS(c, { ...p, x: -470 + i * 70 + row * 30 });
        soldierUK(c, { ...p, x: 470 - i * 70 - row * 30, flip: true });
      }
      cannon(c, { x: -190, y: 190, s: .62, t, fire: 0 });
      cannon(c, { x: 190, y: 190, s: .62, t, flip: true, fire: 0 });
      potatoes(c, 40, 120, .5, tween(t, 0, 5) * .6);
      pig(c, { x: -10, y: 120, s: .5, t, eat: t < k.cerdo0 ? 1 : 0, look: t < k.cerdo0 ? 'happy' : 'smug' });
    });
    flash(c, t, w);
    tag(c, 'Isla de San Juan, 1859', pop(t, .15) * (1 - tween(t, w - .2, w)));
  }

  // 2: both flags on the same island
  function claim(c, t) {
    const cam = away(camera(0, -150, 1.05));
    island(c, cam, t);
    const tug = tween(t, k.misma, k.misma + .5);
    there(c, cam, () => {
      flag(c, lerp(-420, -200, tug), 260, 1.9, 'us', t, pop(t, k.dos, .35));
      flag(c, lerp(40, -20, tug), 260, 1.9, 'uk', t, pop(t, k.paises, .35));
      if (tug > 0) puff(c, t, k.misma + .45, -110, 270, 14, { r: 40 });
    });
  }

  // 3: the farmer, the pig, the potatoes. The shot happens off a flash: no gore
  function potato(c, t) {
    const shot = k.disparo + .05, gone = t >= shot;
    const cam = camera(keys(t, [[cut('patatas'), 120], [k.granjero, 40]]), -180, keys(t, [[cut('patatas'), 1.25], [k.y, 1.35], [k.y + .3, 1.5]]), t > shot && t < shot + .3 ? 12 : 0, t);
    island(c, cam, t);
    world(c, cam, () => {
      potatoes(c, 250, 60, 1.3, tween(t, cut('patatas'), k.disparo) * .7);
      if (!gone) pig(c, { x: 190, y: 60, s: 1.25, t, eat: t < k.pillo + .3 ? 1 : 0, look: t < k.pillo + .3 ? 'happy' : t < k.y ? 'surprised' : 'scared', flip: true });
      else puff(c, t, shot, 190, 40, 18, { r: 46 });
      const fx = keys(t, [[k.granjero - .2, -720], [k.pillo, -240, ease.out]]);
      farmer(c, { x: fx, y: 70, s: 1.3, t, walk: t < k.pillo ? 1 : 0, angry: tween(t, k.pillo, k.pillo + .3), aim: tween(t, k.y, k.y + .35) * (gone ? 1 - tween(t, shot + .5, shot + .9) : 1), shrug: gone ? tween(t, shot + .6, shot + .9) : 0 });
    });
    flash(c, t, shot);
    big(c, '¡PUM!', CX + 60, 420, 210, pop(t, shot, .2) * (1 - tween(t, shot + .7, shot + .9)), { fill: RED, rot: -.08 });
  }

  // 4: the pig belonged to the British company: 100 dollars or jail
  function owner(c, t) {
    const cam = camera(0, -180, 1.2);
    island(c, cam, t);
    world(c, cam, () => {
      potatoes(c, 30, 60, 1, .7);
      farmer(c, { x: -260, y: 70, s: 1.2, t, angry: 1 - tween(t, k.cien, k.cien + .3), shrug: tween(t, k.detendrian, k.detendrian + .3) });
      const hx = keys(t, [[cut('dueno'), 760], [k.compania + .2, 260, ease.out]]);
      hbcMan(c, { x: hx, y: 70, s: 1.24, t, flip: true, walk: t < k.compania + .2 ? 1 : 0, angry: tween(t, k.exigieron - .2, k.exigieron + .1), point: tween(t, k.exigieron, k.exigieron + .3) });
    });
    tag(c, 'Hudson’s Bay Company', pop(t, k.compania - .1), 150, '#f3e3c3');
    big(c, '100 $', CX, 430, 200, pop(t, k.cien) * (1 + .08 * ring(t, k.cien + .2, 3, 4)), { fill: '#9be07a', rot: -.05 });
  }

  // 5a: the soldiers arrive
  function troops(c, t) {
    const cam = camera(0, -200, 1.05);
    island(c, cam, t);
    const n = Math.round(lerp(0, 64, tween(t, k.sesenta, k.sesenta + .9, ease.out)));
    world(c, cam, () => {
      for (let row = 0; row < 3; row++) for (let i = 0; i < 6; i++) {
        const delay = row * .12 + i * .05, x = keys(t, [[k.soldados - .4 + delay, -900], [k.soldados + .9 + delay, -330 + i * 120 + row * 40, ease.out]]);
        soldierUS(c, { x, y: -10 + row * 105, s: .42, t, walk: t < k.soldados + .9 + delay ? 1 : 0, present: tween(t, k.sesenta, k.sesenta + .4) });
      }
      flag(c, 380, 260, .8, 'us', t, pop(t, k.soldados + .6));
    });
    big(c, `${n}`, CX, 380, 240, n > 0 ? 1 + .1 * ring(t, k.sesenta + .9, 3, 4) : 0);
  }

  // 5b: the British answer with warships
  function ships(c, t) {
    const cam = away(camera(0, -560, 1.2));
    island(c, cam, t);
    there(c, cam, () => {
      const x = keys(t, [[k.britanicos - .3, 900], [k.buques + .3, 40, ease.out]]);
      warship(c, { x: x + Math.sin(t * 1.3) * 10, y: -450, s: 1.05, t, guns: tween(t, k.buques + .2, k.buques + .6) });
    });
  }

  // 6: the numbers by the end of August
  function count(c, t) {
    const cam = camera(0, -330, .78);
    island(c, cam, t);
    world(c, cam, () => {
      for (let i = 0; i < 5; i++) { const a = k.cinco + i * .12; if (t > a) warship(c, { x: -420 + i * 210 + Math.sin(t + i) * 8, y: -470 - (i % 2) * 40, s: .38 * pop(t, a, .25), t, guns: 1 }); }
      for (let row = 0; row < 3; row++) for (let i = 0; i < 8; i++) if (t > k.cientos + (row * 8 + i) * .02)
        soldierUS(c, { x: -600 + i * 68 + row * 25, y: 40 + row * 90, s: .32, t, present: 1 });
      for (let i = 0; i < 3; i++) if (t > k.catorce + i * .1) cannon(c, { x: -520 + i * 170, y: 360, s: .55, t });
    });
    big(c, '461 soldados', 800, 1010, 84, pop(t, k.cientos));
    big(c, '14 cañones', 800, 1130, 74, pop(t, k.catorce), { fill: '#f3e3c3' });
    big(c, '5 buques', CX, 200, 96, pop(t, k.cinco), { fill: '#f3e3c3' });
    big(c, '2.140 hombres', CX, 320, 110, pop(t, k.dosmil));
  }

  // 7: the admiral says no: the gun ports close one by one, and the pig looks on
  function admiral(c, t) {
    const cam = away(camera(0, -520, keys(t, [[cut('almirante'), 1.15], [k.naciones, 1.3]])));
    island(c, cam, t);
    there(c, cam, () => warship(c, { x: Math.sin(t * 1.2) * 10, y: -450, s: 1.05, t, guns: 1 - tween(t, k.planto, k.planto + .9) }));
    tag(c, 'Almirante Baynes', pop(t, k.almirante));
    const p = pop(t, k.cerdo1 - .15, .35);
    if (p > 0) there(c, away(camera(0, -40, 1.9)), () => pig(c, { x: 150, y: 260 - 120 * p, s: .9, t, look: 'smug', flip: true }));
  }

  // 8: twelve years, one camp at each end
  function camps(c, t) {
    const cam = away(camera(0, -150, 1.12));
    const yrs = Math.min(12, Math.floor(tween(t, k.doce - .2, k.doce + 1.6) * 12.999));
    island(c, cam, t, { dusk: .5 - .5 * Math.cos(Math.max(0, t - k.doce) * 7) });
    there(c, cam, () => {
      tent(c, -270, 150, .9, '#c9b48a'); tent(c, 270, 150, .9, '#e4d8c0');
      flag(c, -170, 170, .9, 'us', t); flag(c, 190, 170, .9, 'uk', t);
      soldierUS(c, { x: -300, y: 300, s: 1, t, bored: tween(t, k.quedaron, k.doce) });
      soldierUK(c, { x: 300, y: 300, s: 1, t, flip: true, bored: tween(t, k.quedaron, k.doce) });
    });
    big(c, `${yrs} ${yrs === 1 ? 'año' : 'años'}`, CX, 300, 170, yrs > 0 ? 1 : 0);
  }

  // 9: the Kaiser decides
  function kaiserShot(c, t) {
    const cam = away(camera(0, -230, 1.25));
    const stamp = tween(t, k.dio - .2, k.dio + .05) * (1 - tween(t, k.dio + .35, k.dio + .6));
    island(c, cam, t, { dusk: .3 });
    there(c, cam, () => {
      at(c, -60, 70, 0, 1, 1, () => {
        c.beginPath(); c.roundRect(-110, -150, 220, 150, 10); ink(c, '#805454', 9);
        c.beginPath(); c.roundRect(-130, -172, 260, 40, 10); ink(c, '#b17d5c', 9);
        c.beginPath(); c.roundRect(-80, -176, 160, 26, 5); ink(c, CREAM, 5);
      });
      if (t > k.dio) { ell(c, -60, -164, 26, 7, -.1); c.fillStyle = '#b94f59'; c.fill(); }
      if (t > k.unidos - .1) flag(c, -30, -170, .32, 'us', t, pop(t, k.unidos - .1));
      kaiser(c, { x: 170, y: 72, s: 1.45, t, flip: true, nod: tween(t, k.emperador, k.emperador + .5), stamp, point: tween(t, k.unidos + .2, k.unidos + .5) });
    });
    tag(c, '1872', pop(t, cut('kaiser') + .1));
  }

  // 10: casualties of the whole war: one. The pig, with a halo
  function end(c, t) {
    const cam = camera(0, -200, 1.15);
    island(c, cam, t, { dusk: .2 });
    world(c, cam, () => {
      for (let i = 0; i < 3; i++) {
        soldierUS(c, { x: -470 + i * 80, y: 40 + i * 30, s: .55, t, bored: 1 });
        soldierUK(c, { x: 470 - i * 80, y: 40 + i * 30, s: .55, t, flip: true, bored: 1 });
      }
      const h = tween(t, k.cerdo2 - .1, k.cerdo2 + .5, ease.out);
      if (t > k.cerdo2 - .2) pig(c, { x: 0, y: 120 - h * 160, s: 1.3, t, halo: h, look: 'happy' });
    });
    big(c, '1', CX, 420, 260, pop(t, k.una) * (t < k.cerdo2 - .2 ? 1 : 1 - tween(t, k.cerdo2 - .2, k.cerdo2)));
  }

  const shots = [['hook', 0, hook], ['isla', cut('isla'), claim], ['patatas', cut('patatas'), potato], ['dueno', cut('dueno'), owner],
    ['escalada', cut('escalada'), troops], ['buques', k.britanicos - .3, ships], ['cifras', cut('cifras'), count], ['almirante', cut('almirante'), admiral],
    ['ocupacion', cut('ocupacion'), camps], ['kaiser', cut('kaiser'), kaiserShot], ['final', cut('final'), end]];
  const cue = (t, sfx, gain = 1, o = {}) => ({ t: +Math.max(0, t).toFixed(3), sfx, gain, ...o });
  const march = (a, b, g) => Array.from({ length: Math.max(0, Math.floor((b - a) / .27)) }, (_, i) => cue(a + i * .27, 'tap', g * (i % 2 ? .75 : 1), { pitch: .8 + (i % 2) * .1 }));
  const cues = [
    ...[0, 1, 2, 3].map(i => cue(.45 + i * .15, 'clonk', .35, { pitch: 1.3 + i * .05 })), cue(k.guerra, 'sting', .9), cue(k.motivo + .4, 'whoosh', .9), cue(k.cerdo0, 'boing', .8),
    cue(k.dos, 'pop', .8), cue(k.paises, 'pop', .8, { pitch: 1.2 }), cue(k.misma + .4, 'thud', .7),
    cue(k.pillo, 'sting', .5), cue(k.y + .1, 'slide_up', .5), cue(k.disparo + .05, 'snap', 1.2, { pitch: .6 }), cue(k.disparo + .06, 'thud', 1.1),
    cue(k.compania - .1, 'pop', .6), cue(k.cien, 'shimmer', .8), cue(k.detendrian, 'clonk', .7, { pitch: .8 }),
    ...march(k.soldados - .4, k.soldados + 1.2, .6), cue(k.sesenta + .9, 'pop', .7), cue(k.buques, 'whoosh', .8), cue(k.buques + .3, 'clonk', .7, { pitch: .7 }),
    cue(k.cientos, 'pop', .7), cue(k.catorce, 'clonk', .7), ...[0, 1, 2, 3, 4].map(i => cue(k.cinco + i * .12, 'pop', .5, { pitch: 1 + i * .08 })), cue(k.dosmil, 'sting', .8),
    cue(k.almirante, 'pop', .5), ...[0, 1, 2, 3].map(i => cue(k.planto + i * .2, 'clonk', .5, { pitch: 1 - i * .06 })), cue(k.cerdo1 - .1, 'boing', .7),
    cue(k.doce, 'shimmer', .6), cue(k.dio + .05, 'thud', 1), cue(k.unidos, 'pop', .7),
    cue(k.una, 'pop', .8), cue(k.cerdo2, 'shimmer', 1), cue(k.cerdo2 + .1, 'slide_up', .6),
  ].sort((a, b) => a.t - b.t);
  const music = { bpm: 108, sections: [{ t: 0, mood: 'danger' }, { t: cut('isla'), mood: 'walk' }, { t: cut('patatas'), mood: 'sneaky' }, { t: cut('escalada'), mood: 'walk' },
    { t: cut('cifras'), mood: 'danger' }, { t: cut('ocupacion'), mood: 'warm' }, { t: cut('final'), mood: 'walk' }] };
  return { duration, shots, cues, music };
}
