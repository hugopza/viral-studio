// "Santa Teresa murió el 4 de octubre y la enterraron el 15": choreography. Every action is keyed to a spoken word from timing.json.
// Facts on screen follow sources.json: she died on the night of Thursday 4 October 1582 (about 9 p.m.) in Alba de Tormes and was
// buried the next morning, which the new calendar counted as Friday 15 October (convent and Town Council; no 16th-century account
// read). The bull Inter gravissimas removed 5–14 October; Philip II's pragmática gave October «veinte e un días e no más» and cut
// salaries for the ten days. The Julian year was about 11 minutes too long; since Nicaea (325, per RMG) that made about ten days,
// and Easter drifted. Her feast is 15 October. The saint is never shown: the calendars are the characters, and the Teresa beats
// stay quiet (no jokes about her death). Numbers appear on screen; the narration says them in words.
// Everything is a pure function of t: no Math.random, no state between frames.
import * as E from '/src/stage/engine.js';
import { CREAM, GOLD, RED, GREEN, PARCH, backdrop, blossom, box, bull, calPad, candle, coin, convent, curve, flag, flowers, leaf, line, monthGrid, oval, rays, scroll, sparkles, sunFace } from '/videos/calendario-1582/cast.js';
const { clamp, lerp, inv, ease, tween, hash, at, ink, text, INK, W, H, CX } = E;

// ---------- helpers (same vocabulary as the other videos) ----------
const pop = (t, a, d = .3) => ease.back(inv(a, a + d, t));
function tag(c, s, k, y = 150, fill = GOLD, size = 62, x = CX) {
  if (k <= 0) return;
  c.font = `${size}px Lilita`; const w = c.measureText(s).width + 90;
  at(c, x, y, -.03, k * .9, k * .9, () => { c.beginPath(); c.roundRect(-w / 2, -size * .9, w, size * 1.8, size * .9); ink(c, fill, 10); text(c, s, 0, 2, size, { lw: 0, fill: INK }); });
}
function stamp(c, s, x, y, k, rot = -.08, size = 84, col = RED) {
  if (k <= 0) return;
  c.font = `${size}px Lilita`; const w = c.measureText(s).width + 80;
  at(c, x, y, rot, k * 1.08, k * 1.08, () => { c.beginPath(); c.roundRect(-w / 2, -size * .85, w, size * 1.7, 18); c.fillStyle = 'rgba(255,248,240,.95)'; c.fill(); c.lineWidth = 26; c.strokeStyle = INK; c.stroke(); c.lineWidth = 14; c.strokeStyle = col; c.stroke(); text(c, s, 0, 4, size, { fill: col, lw: 12 }); });
}
function chip(c, s, x, y, k, size = 44, fill = 'rgba(52,18,47,.88)', col = CREAM) {
  if (k <= 0) return;
  c.font = `${size}px Lilita`; const w = c.measureText(s).width + 50;
  at(c, x, y, 0, k, k, () => { c.beginPath(); c.roundRect(-w / 2, -size * .8, w, size * 1.6, size * .8); ink(c, fill, 7); text(c, s, 0, 2, size, { lw: 0, fill: col }); });
}
const fade = (t, a, b) => 1 - inv(a, b, t);
const flash = (c, t, t0, d = .18) => { const k = 1 - inv(t0, t0 + d, t); if (t >= t0 && k > 0) { c.fillStyle = `rgba(255,250,230,${(.85 * k).toFixed(3)})`; c.fillRect(0, 0, W, H); } };
const arc = (a, b, h, u) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u) - h * Math.sin(u * Math.PI)];
const room = c => { backdrop(c, '#3a2a4e', '#6a4a4a'); const g = c.createRadialGradient(CX, 760, 60, CX, 760, 820); g.addColorStop(0, 'rgba(255,210,140,.35)'); g.addColorStop(1, 'rgba(255,210,140,0)'); c.fillStyle = g; c.fillRect(0, 0, W, H); };
const paperBg = (c, t) => { backdrop(c, '#f6dcae', '#e0a878'); rays(c, CX, 820, t, 'rgba(255,250,230,.22)'); };
const moon = (c, x, y, r, bg) => { oval(c, x, y, r, r, '#fff3c8', 6); oval(c, x + r * .4, y - r * .25, r * .85, r * .85, bg, 0); };
// October 1582 in Spain: Monday 1 ... Thursday 4, then Friday 15 ... Sunday 31 (21 days). Grid indices, Monday first.
const DAYS = Array.from({ length: 31 }, (_, i) => i + 1), GONE = d => d >= 5 && d <= 14, NEWI = d => d <= 4 ? d - 1 : d - 11;
const WDN = { 4: 'JUEVES', 15: 'VIERNES' };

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
    teresa: when('hook', 'teresa'), murio: when('hook', 'murió'), noche: when('hook', 'noche'), jueves: when('hook', 'jueves'), cuatro: when('hook', 'cuatro'),
    enterraron: when('entierro', 'enterraron'), manana: when('entierro', 'mañana'), siguiente: when('entierro', 'siguiente'), viernes: when('entierro', 'viernes'), quince: when('entierro', 'quince'), octubre2: when('entierro', 'octubre'),
    once: when('velatorio', 'once'), velatorio: when('velatorio', 'velatorio'), que3: when('velatorio', 'qué'), fue: when('velatorio', 'fue'), noche3: when('velatorio', 'noche'),
    ley: when('salto', 'ley'), calendario4: when('salto', 'calendario'), espana: when('salto', 'españa'), salto: when('salto', 'saltó'), diez4: when('salto', 'diez'), golpe: when('salto', 'golpe'),
    papa: when('bula', 'papa'), bula: when('bula', 'bula'), habia: when('bula', 'había'), borrar: when('bula', 'borrar'), cinco: when('bula', 'cinco'), catorce: when('bula', 'catorce'),
    felipe: when('felipe', 'felipe'), ley6: when('felipe', 'ley'), tendria: when('felipe', 'tendría'), veintiun: when('felipe', 'veintiún'), mas: when('felipe', 'más'),
    sueldo: when('sueldo', 'sueldo'), diez7: when('sueldo', 'diez'), descontaban: when('sueldo', 'descontaban'),
    lio: when('porque', 'lío'), calendario8: when('porque', 'calendario'), ano8: when('porque', 'año'), once8: when('porque', 'once'), largo: when('porque', 'largo'),
    concilio: when('nicea', 'concilio'), esos9: when('nicea', 'esos'), sumaban: when('nicea', 'sumaban'), diez9: when('nicea', 'diez'),
    pascua: when('pascua', 'pascua'), primavera: when('pascua', 'primavera'), iba: when('pascua', 'iba'), descolocando: when('pascua', 'descolocando'),
    santa11: when('final', 'santa'), cuatro11: when('final', 'cuatro'), celebra: when('final', 'celebra'), quince11: when('final', 'quince'),
  };

  // 1: Saint Teresa died on the night of Thursday 4 October (a quiet convent at night; the calendar is sad; no figure)
  const P1 = [300, 937, .7], P2 = [CX, 836, .95];
  function hook(c, t) {
    convent(c, t, { dawn: 0, glow: 1 });
    calPad(c, P1[0], P1[1], P1[2], t, { day: '4', wd: 'JUEVES', mood: t > k.murio ? 'sad' : 'calm', legs: 1, arms: 'down' });
    tag(c, 'Alba de Tormes · 1582', pop(t, .1), 150, CREAM, 56);
    chip(c, '9 de la noche', 700, 300, pop(t, k.noche - .05, .3), 46);
  }

  // 2: buried the next morning... Friday the 15th! (dawn, the bell swings, the page flips 4 -> 15)
  function entierro(c, t) {
    const dawn = tween(t, k.manana - .3, k.siguiente + .4), bell = .35 * Math.sin((t - k.manana) * 5) * clamp((t - k.manana) * 2) * (t > k.manana ? 1 : 0);
    convent(c, t, { dawn, glow: 1 - dawn, bell });
    const m = tween(t, k.enterraron - .1, k.manana + .2), flip = tween(t, k.viernes - .05, k.quince + .05, ease.io), done = flip > .5;
    calPad(c, lerp(P1[0], P2[0], m), lerp(P1[1], P2[1], m), lerp(P1[2], P2[2], m), t, { day: '4', wd: 'JUEVES', flip, under: { day: '15', wd: 'VIERNES' }, mood: done ? 'wow' : 'sad', legs: 1, arms: done ? 'shrug' : 'down' });
    if (done) sparkles(c, CX, 560, 260, t, k.quince + .05, 8);
    tag(c, 'A la mañana siguiente…', pop(t, k.manana - .1) * fade(t, k.viernes - .2, k.viernes), 150, CREAM, 54);
    stamp(c, '¡VIERNES 15!', CX, 300, pop(t, k.quince + .05, .3), -.06, 92);
  }

  // 3: eleven days of wake? Not at all: a single night (pages 5..14 pop in, then blow away; 4 and 15 meet around a moon)
  const G3 = d => { const i = d - 4; return [200 + 227 * (i % 4), 520 + 240 * Math.floor(i / 4)]; };
  function velatorio(c, t) {
    room(c);
    const gone = tween(t, k.que3 - .05, k.que3 + .6, ease.in), meet = tween(t, k.fue - .15, k.fue + .35, ease.out);
    for (let d = 5; d <= 14; d++) {
      const kk = pop(t, lerp(k.once - .05, k.velatorio + .2, (d - 5) / 9), .25); if (kk <= 0 || gone >= 1) continue;
      const [x, y] = G3(d), h = hash(d);
      leaf(c, x + gone * (900 + 400 * h), y - gone * (500 + 300 * h), .42 * kk, gone * (3 + 4 * h) - .05 + .1 * h, String(d), '', { col: '#efe6d6' });
    }
    const p4 = G3(4), p15 = G3(15);
    leaf(c, lerp(p4[0], 260, meet), lerp(p4[1], 760, meet), lerp(.42, .75, meet), -.05, '4', 'JUEVES', { col: GOLD });
    leaf(c, lerp(p15[0], 820, meet), lerp(p15[1], 760, meet), lerp(.42, .75, meet), .05, '15', 'VIERNES', { col: GOLD });
    if (meet > 0) { at(c, CX, 760, 0, meet, meet, () => moon(c, 0, 0, 60, '#4a3450')); }
    chip(c, '¿11 días?', CX, 300, pop(t, k.once - .05, .3) * fade(t, k.que3 - .1, k.que3 + .05), 64, 'rgba(52,18,47,.9)', GOLD);
    stamp(c, '¡QUÉ VA!', CX, 300, pop(t, k.que3 - .02, .3), -.07, 96);
    chip(c, 'una sola noche', CX, 1120, pop(t, k.noche3 - .1, .3), 54, 'rgba(52,18,47,.9)', GOLD);
  }

  // 4: by law, Spain's calendar jumped ten days at once (the pad hops; pages 5..14 peel off and fall)
  function salto(c, t) {
    paperBg(c, t);
    const j = tween(t, k.salto - .1, k.diez4 + .35, ease.io), hop = Math.sin(j * Math.PI), land = Math.abs(E.ring(t, k.diez4 + .35, 3, 6));
    const flip = tween(t, k.salto, k.diez4 + .2);
    for (let d = 5; d <= 14; d++) {
      const t0 = k.salto + (d - 5) * .06, dt = t - t0; if (dt <= 0) continue;
      const x = CX + (d - 9.5) * 80 + 60 * Math.sin(2.2 * dt + hash(d) * 6), y = 640 - 700 * dt + 1500 * dt * dt;
      if (y < 2200) leaf(c, x, y, .38, (hash(d + 3) - .5) * 5 * dt, String(d), '', { col: '#efe6d6' });
    }
    calPad(c, CX, 860 - 260 * hop + 12 * land, .78, t, { day: '4', wd: 'JUEVES', flip, under: { day: '15', wd: 'VIERNES' }, mood: j > 0 && j < 1 ? 'wow' : t > k.golpe ? 'proud' : 'happy', legs: 1 - .3 * hop, arms: j > 0 && j < 1 ? 'up' : 'down' });
    tag(c, 'Por ley', pop(t, k.ley - .1) * fade(t, k.espana - .2, k.espana), 150, GOLD, 60);
    tag(c, 'España · octubre de 1582', pop(t, k.espana - .05), 150, GOLD, 54);
    stamp(c, '−10 DÍAS', CX, 330, pop(t, k.golpe - .05, .3), -.07, 100);
  }

  // 5: the pope ordered it in a bull: remove the 5th to the 14th (parchment and seal; the month grid; red crosses)
  function bula(c, t) {
    paperBg(c, t);
    bull(c, CX, 400, .7, t, { seal: tween(t, k.bula - .2, k.bula + .1, ease.in) });
    const gk = pop(t, k.habia - .2, .35);
    if (gk > 0) at(c, CX, 800 + 300 * (1 - gk), 0, 1, 1, () => monthGrid(c, 0, 0, .76, DAYS, d => ({ k: 1, struck: GONE(d) ? tween(t, lerp(k.cinco - .05, k.catorce, (d - 5) / 9), lerp(k.cinco - .05, k.catorce, (d - 5) / 9) + .25) : 0, fill: GONE(d) ? '#f6e0da' : null })));
    tag(c, 'El papa · 1582', pop(t, k.papa - .15), 150, CREAM, 56);
    flash(c, t, k.bula + .1, .12);
  }

  // 6: Philip II made it law: that October would have twenty-one days... and no more! (scroll; the grid closes up to 3 rows)
  function felipe(c, t) {
    paperBg(c, t);
    const op = tween(t, k.felipe - .1, k.ley6 + .1, ease.out);
    scroll(c, CX, 230, 1, op, [{ s: 'FELIPE II · LISBOA, 1582', size: 40, col: '#9a5a3a' }, { s: '«…veinte e un días', size: 62, gap: 90 }, { s: 'e no más»', size: 62, gap: 90 }], { w: 820, h: 340 });
    const u = tween(t, k.tendria - .1, k.veintiun + .1, ease.io);
    monthGrid(c, CX, 720, .8, DAYS, d => {
      if (GONE(d)) return { k: 1 - u, struck: 1, fill: '#f6e0da' };
      const o = d - 1, nw = NEWI(d);
      return { k: 1, dx: ((nw % 7) - (o % 7)) * 128 * u, dy: (Math.floor(nw / 7) - Math.floor(o / 7)) * 112 * u, fill: u >= 1 ? '#fff3c8' : null };
    }, { rows: lerp(5, 3, u) });
    stamp(c, '21 DÍAS', CX, 1190, pop(t, k.veintiun - .02, .3) * fade(t, k.mas - .2, k.mas - .05), -.06, 96, '#c88a10');
    stamp(c, '¡Y NO MÁS!', CX, 1190, pop(t, k.mas - .05, .3), -.06, 96);
  }

  // 7: and the pay for those ten days... was docked! (each day of October is a coin; the ten coins drop away)
  function sueldo(c, t) {
    paperBg(c, t);
    const glow = tween(t, k.diez7 - .1, k.diez7 + .2), drop = t - (k.descontaban - .1);
    monthGrid(c, CX, 640, .8, DAYS, d => {
      if (!GONE(d)) return { k: 1, coin: true };
      const dt = Math.max(0, drop), i = d - 5;
      return { k: 1, coin: true, fill: glow > 0 ? `rgba(240,120,110,${(.6 * glow).toFixed(3)})` : null, dy: 900 * dt * dt * (1 + .2 * hash(i)) - 120 * dt, rot: dt * (hash(i + 2) - .5) * 6 };
    }, { title: 'SUELDO · OCTUBRE', head: GREEN });
    tag(c, 'Ley de Felipe II', pop(t, cut('sueldo') + .1), 150, GOLD, 56);
    stamp(c, '¡10 DÍAS SIN COBRAR!', CX, 330, pop(t, k.descontaban + .1, .3), -.06, 66);
  }

  // 8: why such a fuss? The old calendar made the year about eleven minutes too long (a race: the sun wins the lap)
  function porque(c, t) {
    paperBg(c, t);
    const race = t > k.calendario8 - .2;
    if (!race) {
      calPad(c, CX, 820, .85, t, { day: '?', wd: '', mood: 'wow', arms: 'shrug', legs: 1, old: .6 });
      chip(c, '¿por qué?', CX, 300, pop(t, cut('porque') + .1, .3), 70, 'rgba(52,18,47,.9)', GOLD);
      return;
    }
    const s0 = k.calendario8 - .2, sunU = tween(t, s0, k.ano8 + .2, ease.io), calU = tween(t, s0, k.once8 + .6, ease.io);
    for (const [y, lab] of [[560, 'año de las estaciones'], [1040, 'año del calendario']]) {
      box(c, 40, y + 120, 1000, 30, 15, 'rgba(120,70,40,.35)', 0);
      chip(c, lab, 330, y - 190, 1, 40);
    }
    flag(c, 930, 700, 1, t); flag(c, 930, 1180, 1, t);
    sunFace(c, lerp(130, 900, sunU), 560 - 30 * Math.abs(Math.sin(t * 9)) * (sunU < 1 ? 1 : 0), 80, t, { legs: 1, mood: sunU >= 1 ? 'happy' : 'cheeky', glow: .6 });
    calPad(c, lerp(130, 900, calU), 990 - 14 * Math.abs(Math.sin(t * 7)) * (calU < 1 ? 1 : 0), .42, t, { day: '?', wd: '', mood: 'tired', legs: 1, run: t * 12, old: .7, arms: 'down', faceOn: true });
    if (sunU >= 1 && calU < 1) chip(c, '¡ya!', 900, 380, pop(t, k.ano8 + .2, .25), 46, 'rgba(52,18,47,.9)', GOLD);
    stamp(c, '+11 MINUTOS', 560, 1230, pop(t, k.once8 - .05, .3), -.05, 70);
  }

  // 9: since the Council of Nicaea, those minutes added up to... about ten days! (year counter; ten day blocks fill)
  function nicea(c, t) {
    paperBg(c, t);
    const u = tween(t, k.esos9 - .2, k.diez9, ease.io), yr = Math.round(lerp(325, 1582, u));
    tag(c, 'Concilio de Nicea · año 325', pop(t, k.concilio - .1), 150, CREAM, 52);
    chip(c, 'AÑO', CX, 360, 1, 40);
    text(c, String(yr), CX, 500, 190, { fill: CREAM, lw: 30 });
    for (let i = 0; i < 10; i++) {
      const on = clamp(u * 10 - i), x = 135 + 90 * i;
      box(c, x - 38, 870, 76, 90, 12, on > 0 ? '#f6e0da' : 'rgba(255,255,255,.35)', 6);
      if (on > 0) at(c, x, 915, 0, ease.back(on), ease.back(on), () => text(c, String(i + 1), 0, 2, 46, { fill: RED, lw: 0 }));
    }
    chip(c, 'días de desfase', CX, 1040, pop(t, k.esos9, .3), 44);
    calPad(c, 200, 1190, .28, t, { day: '?', wd: '', mood: 'tired', old: .8, legs: 1 });
    stamp(c, '¡10 DÍAS!', CX, 720, pop(t, k.diez9 - .02, .3), -.07, 100);
  }

  // 10: and Easter, which follows the spring, kept drifting (the equinox marker slides from 21 to about 11 March)
  function pascua(c, t) {
    paperBg(c, t);
    const days = Array.from({ length: 15 }, (_, i) => i + 9), cw = 62, x0 = CX - cw * 7;
    box(c, x0 - cw / 2 - 15, 640, cw * 15 + 30, 260, 24, '#fbf7ee', 10);
    c.save(); c.beginPath(); c.roundRect(x0 - cw / 2 - 15, 640, cw * 15 + 30, 90, [24, 24, 0, 0]); c.fillStyle = GREEN; c.fill(); c.restore();
    c.beginPath(); c.roundRect(x0 - cw / 2 - 15, 640, cw * 15 + 30, 260, 24); E.ink(c, 'rgba(0,0,0,0)', 10);
    text(c, 'MARZO', CX, 686, 60, { fill: CREAM, lw: 0 });
    days.forEach((d, i) => text(c, String(d), x0 + cw * i, 810, d === 21 ? 50 : 40, { fill: d === 21 ? GREEN : INK, lw: 0 }));
    const u = tween(t, k.iba - .2, k.descolocando + .3, ease.io), mx = x0 + cw * (12 - 10 * u);
    line(c, [[x0 + cw * 12 - 34, 852], [x0 + cw * 12 + 34, 852]], 8, GREEN);
    sunFace(c, mx, 520, 62, t, { mood: u > 0 && u < 1 ? 'cheeky' : 'happy', glow: .5 });
    blossom(c, mx, 600, .8, t);
    if (u > 0) { c.save(); c.setLineDash([16, 14]); line(c, [[x0 + cw * 12, 940], [mx, 940]], 8, RED); c.restore(); }
    chip(c, 'Pascua', mx, 1010, pop(t, k.pascua - .1, .3), 50, 'rgba(52,18,47,.9)', GOLD);
    tag(c, 'Primavera: 21 de marzo', pop(t, k.primavera - .1), 150, CREAM, 54);
    stamp(c, '¡10 DÍAS ANTES!', CX, 1210, pop(t, k.descolocando + .3, .3), -.06, 74);
  }

  // 11: that is why Saint Teresa, who died on the 4th, is celebrated on the 15th (a quiet candle by the 4; flowers by the 15)
  function final(c, t) {
    backdrop(c, '#f6dcae', '#d89a72'); rays(c, 790, 700, t, 'rgba(255,250,230,.25)');
    const k4 = pop(t, k.cuatro11 - .15, .35), k15 = pop(t, k.quince11 - .1, .35);
    if (k4 > 0) { leaf(c, 270, 700, .8 * k4, -.05, '4', 'JUEVES', { col: '#efe6d6' }); candle(c, 270, 1180, .5 * k4, t); }
    if (k15 > 0) { calPad(c, 790, 720, .62 * k15, t, { day: '15', wd: 'VIERNES', mood: 'proud' }); flowers(c, 790, 1200, .7 * k15, t); sparkles(c, 790, 600, 230, t, k.quince11, 10); }
    tag(c, 'Santa Teresa de Jesús', pop(t, k.santa11 - .15), 150, GOLD, 58);
    chip(c, 'murió', 270, 420, k4, 46);
    chip(c, 'su fiesta', 790, 300, pop(t, k.celebra - .1, .3), 46);
    stamp(c, 'FIESTA: 15 DE OCTUBRE', CX, 1260, pop(t, k.quince11 + .45, .3), -.04, 60, '#c88a10');
  }

  const shots = [
    ['hook', 0, hook], ['entierro', cut('entierro'), entierro], ['velatorio', cut('velatorio'), velatorio], ['salto', cut('salto'), salto],
    ['bula', cut('bula'), bula], ['felipe', cut('felipe'), felipe], ['sueldo', cut('sueldo'), sueldo], ['porque', cut('porque'), porque],
    ['nicea', cut('nicea'), nicea], ['pascua', cut('pascua'), pascua], ['final', cut('final'), final],
  ];
  const cue = (t, sfx, gain = 1, o = {}) => ({ t: +Math.max(0, t).toFixed(3), sfx, gain, ...o });
  const cues = [
    cue(.02, 'shimmer', .25), cue(.1, 'pop', .25), cue(k.noche - .05, 'tap', .25, { pitch: .8 }),
    cue(k.manana - .2, 'shimmer', .35), ...[0, 1, 2].map(i => cue(k.manana + .1 + i * .62, 'tap', .3, { pitch: .6 })), cue(k.viernes - .05, 'slide_up', .35), cue(k.quince + .05, 'snap', .45), cue(k.quince + .1, 'sting', .45),
    ...Array.from({ length: 10 }, (_, i) => cue(lerp(k.once - .05, k.velatorio + .2, i / 9), 'tap', .22, { pitch: 1 + i * .06 })), cue(k.que3 - .05, 'whoosh', .45), cue(k.que3, 'sting', .45), cue(k.fue - .1, 'slide_up', .3), cue(k.noche3 - .1, 'shimmer', .4),
    cue(k.ley - .1, 'pop', .35), cue(k.espana - .05, 'pop', .35, { pitch: 1.15 }), cue(k.salto - .1, 'boing', .45), ...[0, 3, 6, 9].map(i => cue(k.salto + i * .06, 'slide_up', .2, { pitch: 1 + i * .05 })), cue(k.diez4 + .35, 'thud', .5), cue(k.golpe - .05, 'sting', .45),
    cue(k.papa - .15, 'pop', .3), cue(k.bula + .1, 'thud', .55), cue(k.habia - .2, 'slide_up', .35), ...Array.from({ length: 10 }, (_, i) => cue(lerp(k.cinco - .05, k.catorce, i / 9), 'snap', .18, { pitch: 1 + i * .05 })),
    cue(k.felipe - .1, 'slide_up', .4, { pitch: .8 }), cue(k.tendria - .1, 'whoosh', .4), cue(k.veintiun, 'thud', .5), cue(k.mas - .05, 'sting', .5),
    cue(cut('sueldo') + .1, 'pop', .3), cue(k.diez7 - .1, 'shimmer', .3), ...Array.from({ length: 5 }, (_, i) => cue(k.descontaban + .2 + i * .09, 'clonk', .25, { pitch: 1.2 + i * .1 })), cue(k.descontaban + .1, 'thud', .45),
    cue(cut('porque') + .1, 'pop', .35), cue(k.calendario8 - .2, 'whoosh', .4), cue(k.ano8 + .2, 'pop', .4, { pitch: 1.3 }), cue(k.once8 - .05, 'sting', .45), cue(k.once8 + .6, 'thud', .35, { pitch: 1.2 }),
    cue(k.concilio - .1, 'pop', .35), ...Array.from({ length: 10 }, (_, i) => cue(lerp(k.esos9 - .2, k.diez9, (i + .5) / 10), 'tap', .2, { pitch: 1 + i * .05 })), cue(k.diez9 - .02, 'sting', .5),
    cue(k.pascua - .1, 'pop', .35), cue(k.primavera - .1, 'shimmer', .35), cue(k.iba - .2, 'slide_up', .35, { pitch: .8 }), cue(k.descolocando + .3, 'thud', .4),
    cue(k.santa11 - .15, 'shimmer', .3), cue(k.cuatro11 - .15, 'pop', .3, { pitch: .8 }), cue(k.quince11 - .1, 'pop', .35, { pitch: 1.2 }), cue(k.quince11, 'shimmer', .45), cue(k.quince11 + .45, 'sting', .4),
  ].sort((a, b) => a.t - b.t);
  const music = { bpm: 92, sections: [{ t: 0, mood: 'warm' }, { t: cut('velatorio'), mood: 'sneaky' }, { t: cut('salto'), mood: 'walk' }, { t: cut('porque'), mood: 'sneaky' },
    { t: cut('nicea'), mood: 'walk' }, { t: cut('final'), mood: 'warm' }] };
  return { duration, shots, cues, music };
}
