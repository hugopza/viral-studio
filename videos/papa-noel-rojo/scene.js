// "Papá Noel ya iba de rojo en 1896": choreography. Every action is keyed to a spoken word from timing.json.
// The myth is staged with a paint roller (the narration's «lo vistió de rojo»); the soft-drink brand is never named or drawn:
// the 1931 advert is a blank billboard with a cartoon Santa and an empty panel. Earlier Santas are shown in sepia or engraving
// black and white, so no specific earlier coat colour is claimed. Years appear on screen only.
import * as E from '/src/stage/engine.js';
import { CREAM, GOLD, RED, PAL, backdrop, billboard, blendPal, bookPage, box, bricks, browser, brush, cover, curve, graph, hill, kiosk, line, newsprint,
  oval, poster, press, printShop, rewindBg, rewindIcon, roller, santa, shape, skyline, snow, sparkle, sparkles, stage, street, table } from '/videos/papa-noel-rojo/cast.js';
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
// A label pill with an arrow to a point.
function callout(c, s, x, y, k, tx, ty, fill = CREAM, size = 52) {
  if (k <= 0) return;
  const ex = lerp(x, tx, clamp(k)), ey = lerp(y, ty, clamp(k));
  c.save(); c.lineCap = 'round'; c.beginPath(); c.moveTo(x, y); c.lineTo(ex, ey); c.lineWidth = 18; c.strokeStyle = INK; c.stroke(); c.lineWidth = 8; c.strokeStyle = fill; c.stroke(); c.restore();
  if (k > .95) { oval(c, tx, ty, 16, 16, fill, 7); }
  tag(c, s, k, y, fill, size, x);
}
function cross(c, x, y, r, k) {
  if (k <= 0) return;
  for (const [a, b] of [[[-1, -1], [1, 1]], [[1, -1], [-1, 1]]]) { const e = [lerp(a[0], b[0], clamp(k)), lerp(a[1], b[1], clamp(k))]; line(c, [[x + a[0] * r, y + a[1] * r], [x + e[0] * r, y + e[1] * r]], 58); line(c, [[x + a[0] * r, y + a[1] * r], [x + e[0] * r, y + e[1] * r]], 36, RED); }
}
function fizz(c, x, y, t, t0, n = 9) {
  if (t < t0) return;
  for (let i = 0; i < n; i++) { const ph = ((t - t0) * .9 + hash(i)) % 1, bx = x + (hash(i + 3) - .5) * 520 + 14 * Math.sin(t * 5 + i), by = y - ph * 260, r = 10 + 12 * hash(i + 7); c.save(); c.globalAlpha = 1 - ph; E.ell(c, bx, by, r); ink(c, 'rgba(255,255,255,.5)', 5); c.restore(); }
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
    dicen: when('hook', 'dicen'), vistio: when('hook', 'vistió'), rojo0: when('hook', 'rojo'), marca0: when('hook', 'marca'), refrescos: when('hook', 'refrescos'),
    mira: when('portada', 'mira'), portada1: when('portada', 'portada'), navidad1: when('portada', 'navidad'), ciento: when('portada', 'ciento'), anos1: when('portada', 'años'),
    mito: when('mito', 'mito'), pinto: when('mito', 'pintó'), anuncio2: when('mito', 'anuncio'), treinta2: when('mito', 'treinta'),
    pero3: when('rebobina', 'pero'), rebobinar: when('rebobina', 'rebobinar'), portadaA: when('rebobina', 'portada'), portadaB: when('rebobina', 'portada', 'start', 1),
    revista: when('revista', 'revista'), humor: when('revista', 'humor'), nueva: when('revista', 'nueva'), pintaba: when('revista', 'pintaba'), rojo4: when('revista', 'rojo'), navidad4: when('revista', 'navidad'),
    traje: when('traje', 'traje'), ribetes: when('traje', 'ribetes'), cinturon: when('traje', 'cinturón'),
    mas6: when('antes', 'más'), treinta6: when('antes', 'treinta'), antes6: when('antes', 'antes'), anuncio6: when('antes', 'anuncio'),
    colorearon: when('color', 'colorearon'), despues: when('color', 'después'), imprimio: when('color', 'imprimió'), color7: when('color', 'color'),
    atras: when('maneras', 'atrás'), mil: when('maneras', 'mil'), alto: when('maneras', 'alto'), flaco: when('maneras', 'flaco'), pequeno: when('maneras', 'pequeño'), duende: when('maneras', 'duende'),
    dibujante: when('barriga', 'dibujante'), barriga: when('barriga', 'barriga'), barba: when('barriga', 'barba'), saco: when('barriga', 'saco'), blanco: when('barriga', 'blanco'),
    anuncio10: when('fama', 'anuncio'), repitio: when('fama', 'repitió'), tanto: when('fama', 'tanto'), famoso: when('fama', 'famoso'),
    propia: when('reconoce', 'propia'), marca11: when('reconoce', 'marca'), reconoce: when('reconoce', 'reconoce'), rojo11: when('reconoce', 'rojo'),
    vistieron: when('final', 'vistieron'), ya: when('final', 'ya'), venia: when('final', 'venía'), rojo12: when('final', 'rojo', 'start', 1),
  };

  // 1: they say a soft-drink brand dressed Santa in red (the myth, staged as a paint roller over an unpainted Santa)
  function hook(c, t) {
    stage(c, t);
    const r = tween(t, k.vistio - .1, k.rojo0 + .55, ease.io), ry = lerp(330, 1320, r);
    const P0 = PAL.blank, P1 = PAL.flat, bob = Math.sin(t * 3) * 6;
    const S = { x: CX, y: 1250, s: 1.12, t, arms: t > k.refrescos ? 'wave' : 'down', look: t > k.marca0 ? .4 : 0, mood: r > .95 ? 'happy' : 'flat' };
    santa(c, { ...S, P: P0, mood: 'flat' });
    if (r > 0) { c.save(); c.beginPath(); c.rect(0, 0, W, ry); c.clip(); santa(c, { ...S, P: P1 }); c.restore(); }
    if (r > 0 && r < 1) roller(c, CX, ry + 30 + bob, 1.05, 0);
    else if (r >= 1) roller(c, CX + 900 * tween(t, k.rojo0 + .55, k.rojo0 + .95, ease.in), 1320, 1.05, 0);
    else roller(c, CX, lerp(-300, 330, tween(t, k.vistio - .45, k.vistio - .1, ease.out)), 1.05, 0);
    tag(c, 'Dicen que…', pop(t, k.dicen - .1) * (1 - inv(k.marca0 - .2, k.marca0, t)), 150, CREAM, 60);
    fizz(c, CX, 300, t, k.marca0 - .1);
    stamp(c, '¿UNA MARCA DE REFRESCOS?', CX, 170, pop(t, k.marca0 - .08, .3), -.05, 58, '#2f6a6a');
  }

  // 2: well, look at this cover... it is 130 years old!
  function portada(c, t) {
    table(c);
    const d = tween(t, cut('portada'), k.portada1 + .15, ease.out), shake = E.ring(t, k.portada1 + .15, 4, 6);
    cover(c, CX + 8 * shake, lerp(-160, 720, d), lerp(1.5, 1.08, d), { t, variant: 'v96', year: 1896, rot: lerp(.4, -.03, d) + .03 * shake });
    stamp(c, '¡HACE 130 AÑOS!', CX, 150, pop(t, k.ciento - .1, .3), -.06, 76, RED);
    if (t > k.anos1) sparkles(c, CX, 700, 460, t, k.anos1, 12);
  }

  // 3: the myth says an ad from the thirties painted him like that
  function mito(c, t) {
    street(c, t);
    const inK = pop(t, cut('mito'), .4);
    const paintK = tween(t, k.pinto - .05, k.pinto + .6, ease.io);
    at(c, 0, (1 - inK) * 900, 0, 1, 1, () => billboard(c, CX, 640, 1.12, { t, paint: paintK }));
    if (paintK > 0 && paintK < 1) at(c, CX - 190, 640 - 260 * 1.12 + 470 * 1.12 * paintK, 0, 1, 1, () => brush(c, 0, 0, .9, -.5 + .2 * Math.sin(t * 20)));
    tag(c, 'El mito', pop(t, k.mito - .1), 150, CREAM, 64);
    stamp(c, '1931', 860, 320, pop(t, k.treinta2 - .25, .3), .12, 84, '#2f6a6a');
  }

  // 4: but let's rewind... cover by cover
  const REW = [[1905, 'v05'], [1902, 'v02'], [1901, 'v01']];
  function rebobina(c, t) {
    const sp = tween(t, k.rebobinar - .2, k.rebobinar + .3);
    rewindBg(c, t, .3 + sp);
    const ts = [k.rebobinar + .1, k.portadaA - .05, k.portadaB - .05, L.rebobina.end + .4];
    // billboard of 1931 slides away to the right first
    const out = tween(t, cut('rebobina'), k.rebobinar + .2, ease.in);
    if (out < 1) billboard(c, CX + 1300 * out, 760, .9, { t, posts: false });
    REW.forEach(([year, v], i) => {
      const a = tween(t, ts[i], ts[i] + .3, ease.out), b = tween(t, ts[i + 1], ts[i + 1] + .3, ease.in);
      if (a <= 0 || b >= 1) return;
      cover(c, lerp(-700, CX, a) + 1300 * b, 800, .98, { t, variant: v, year, rot: lerp(-.4, .04 * (i - 1), a) + .3 * b });
    });
    const yi = ts.filter(x => t >= x).length - 1, year = yi < 0 ? 1931 : REW[Math.min(2, yi)][0];
    rewindIcon(c, 250, 175, .9, pop(t, k.pero3 - .1));
    at(c, 640, 175, 0, 1, 1, () => { box(c, -190, -72, 380, 144, 30, '#1e1830', 9); text(c, String(year), 0, 6, 104, { fill: GOLD, lw: 0, s: 1 + .12 * E.ring(t, ts[Math.max(0, yi)], 3, 7) }); });
  }

  // 5: a humour magazine in New York was already drawing him in red at Christmas
  function revista(c, t) {
    skyline(c, t);
    const yrs = [[1896, 'v96'], [1901, 'v01'], [1902, 'v02'], [1905, 'v05']];
    const covers = yrs.map(([year, variant], i) => { const kk = pop(t, cut('revista') + .05 + i * .12, .35); return { x: 165 + i * 250, y: 640 + (1 - kk) * -300, s: .34, year, variant, rot: .04 * Math.sin(t * 2 + i) }; });
    kiosk(c, t, { covers });
    yrs.forEach(([year], i) => { const kk = pop(t, k.rojo4 - .2 + i * .1, .3); if (kk > 0) text(c, String(year), 165 + i * 250, 880, 52, { s: kk, fill: GOLD, lw: 10 }); });
    tag(c, 'Una revista de humor', pop(t, k.revista - .1), 140, CREAM, 52);
    tag(c, 'Nueva York', pop(t, k.nueva - .1), 1190, GOLD, 58);
    if (t > k.rojo4) sparkles(c, CX, 640, 460, t, k.rojo4, 12);
  }

  // 6: red suit, white trim, black belt...
  function traje(c, t) {
    backdrop(c, '#f3d9a0', '#e8c080');
    for (let i = 0; i < 90; i++) oval(c, (i % 10) * 120 + 60 * (Math.floor(i / 10) % 2), Math.floor(i / 10) * 150 + 40, 8, 8, 'rgba(255,255,255,.35)');
    const z = tween(t, cut('traje'), k.cinturon + .5, ease.io);
    // the 1896 cover Santa, close up in his armchair
    at(c, CX, 1290, 0, lerp(1.0, 1.08, z), lerp(1.0, 1.08, z), () => {
      E.ell(c, 0, -420, 420, 520); /* armchair back */ c.beginPath(); c.roundRect(-380, -900, 760, 920, 120); ink(c, '#3f8a5a', 10);
      santa(c, { x: 0, y: 0, s: 1.12, t, P: PAL.litho, sit: 1, arms: 'belly', laugh: 1 });
      for (const sd of [-1, 1]) { box(c, sd * 400 - 70, -330, 140, 360, 50, '#3f8a5a', 10); oval(c, sd * 400, -330, 80, 46, '#4fa06a', 9); }
    });
    callout(c, 'traje rojo', 230, 330, pop(t, k.traje - .1, .35), 360, 860);
    callout(c, 'ribetes blancos', 760, 250, pop(t, k.ribetes - .1, .35), 630, 600);
    callout(c, 'cinturón negro', 800, 1190, pop(t, k.cinturon - .1, .35), 680, 1000);
    tag(c, 'Portada de 1896', pop(t, cut('traje') + .05), 120, GOLD, 46);
  }

  // 7: more than thirty years before the ad!
  function antes(c, t) {
    graph(c);
    const x0 = 160, x1 = 920, y = 1010, g = tween(t, k.mas6 - .05, k.anuncio6 + .3, ease.io);
    line(c, [[x0, y], [x1, y]], 26); line(c, [[x0, y], [x1, y]], 12, '#d8cfb8');
    line(c, [[x0, y], [lerp(x0, x1, g), y]], 26, INK); line(c, [[x0, y], [lerp(x0, x1, g), y]], 14, RED);
    for (const [x, yr] of [[x0, '1896'], [x1, '1931']]) { oval(c, x, y, 26, 26, CREAM, 8); text(c, yr, x, y + 80, 64, { fill: INK, lw: 0 }); }
    cover(c, 270, 560, .56, { t, variant: 'v96', year: 1896, rot: -.06 });
    billboard(c, 800, 600, .34, { t, posts: true });
    line(c, [[270, 820], [x0, y - 30]], 6, 'rgba(52,18,47,.4)'); line(c, [[800, 820], [x1, y - 30]], 6, 'rgba(52,18,47,.4)');
    const yrs = Math.round(lerp(0, 35, g));
    if (g > 0) text(c, `${yrs} años`, CX, 900, 92, { fill: GOLD, lw: 16, s: 1 + .1 * E.ring(t, k.anuncio6 + .3, 3, 6) });
    stamp(c, '¡35 AÑOS ANTES!', CX, 170, pop(t, k.anuncio6 - .05, .3), -.05, 84, RED);
  }

  // 8: and it wasn't coloured in later: it was printed in colour
  function color(c, t) {
    printShop(c, t);
    const out = tween(t, k.despues + .55, k.despues + .9, ease.in);
    // part 1: a brush «colouring it in later» on a black-and-white cover, crossed out
    if (out < 1) at(c, -1100 * out, 0, 0, 1, 1, () => {
      at(c, CX, 760, -.03, 1, 1, () => { cover(c, 0, 0, .8, { t, variant: 'v96', year: 1896, pal: 'engrave' }); });
      const bk = tween(t, k.colorearon - .1, k.despues, x => x);
      brush(c, CX + 120 + 80 * Math.sin(bk * 14), 640 + 140 * bk, 1.0, .5);
      cross(c, CX, 760, 260, tween(t, k.despues - .05, k.despues + .2));
      tag(c, '¿Coloreado a mano?', pop(t, k.colorearon - .15), 150, CREAM, 58);
    });
    // part 2: the press prints it in colour
    const pin = tween(t, k.despues + .55, k.despues + .9, ease.out);
    if (pin > 0) at(c, 1100 * (1 - pin), 0, 0, 1, 1, () => {
      const down = Math.max(tween(t, k.imprimio - .1, k.imprimio + .1, ease.in) - tween(t, k.imprimio + .35, k.imprimio + .7, ease.io), 0);
      const printed = t > k.imprimio + .1 ? 1 : 0;
      cover(c, CX, 830, .62, { t, variant: 'v96', year: 1896, print: printed, rot: 0 });
      press(c, CX, 830, .78, down, t);
      tag(c, 'Impreso en color', pop(t, k.color7 - .15), 150, GOLD, 62);
      if (t > k.imprimio + .1) sparkles(c, CX, 830, 330, t, k.imprimio + .1, 10);
    });
  }

  // 9: and further back? They drew him in a thousand ways: tall and thin... or small like an elf
  function maneras(c, t) {
    bookPage(c);
    const thin = tween(t, k.alto - .15, k.alto + .25, ease.back), elf = tween(t, k.pequeno - .15, k.pequeno + .3, ease.back);
    const wx = lerp(lerp(1, .55, thin), .9, elf), hy = lerp(lerp(1, 1.35, thin), .62, elf), sc = lerp(.95, 1.05, elf);
    santa(c, { x: CX, y: 1250, s: sc, t, P: PAL.sepia, wx, hy, elf: elf, hat: elf > .5 ? 'elf' : thin > .5 ? 'tall' : 'droop', arms: 'down', mood: 'happy' });
    tag(c, '¿Y más atrás?', pop(t, cut('maneras') + .05) * (1 - inv(k.mil - .2, k.mil, t)), 170, CREAM, 62);
    tag(c, 'Siglo XIX', pop(t, k.mil - .15), 170, '#e2cc9a', 60);
    big(c, 'alto y flaco…', 225, 640, 58, pop(t, k.alto - .1) * (1 - inv(k.pequeno - .25, k.pequeno - .05, t)), { fill: CREAM, rot: -.06 });
    big(c, '…o como un duende', CX, 400, 66, pop(t, k.pequeno - .05), { fill: CREAM, rot: -.05 });
  }

  // 10: a cartoonist gave him belly, beard and sack... but in black and white
  function barriga(c, t) {
    newsprint(c);
    santa(c, { x: CX + 40, y: 1250, s: 1.0, t, P: PAL.engrave, sack: 1, arms: 'sack', mood: 'happy' });
    tag(c, 'Década de 1860', pop(t, cut('barriga') + .05), 160, CREAM, 60);
    callout(c, 'barriga', 880, 1060, pop(t, k.barriga - .1, .35), 660, 920);
    callout(c, 'barba', 890, 760, pop(t, k.barba - .1, .35), 650, 740);
    callout(c, 'saco', 190, 400, pop(t, k.saco - .1, .35), 360, 660);
    stamp(c, 'EN BLANCO Y NEGRO', CX, 1170, pop(t, k.blanco - .1, .3), -.06, 66, '#6a6a74');
  }

  // 11: and the ad? It repeated him so much that it made him even more famous
  function fama(c, t) {
    bricks(c);
    const N = 12, t0 = k.repitio - .1, t1 = k.famoso - .2;
    for (let i = 0; i < N; i++) {
      const col = i % 3, row = Math.floor(i / 3), kk = pop(t, lerp(t0, t1, i / (N - 1)), .25);
      if (kk > 0) poster(c, 190 + col * 350 + 20 * (hash(i) - .5), 360 + row * 250 + 20 * (hash(i + 3) - .5), .78 * kk, .08 * (hash(i + 5) - .5), t + i);
    }
    const one = 1 - inv(t0 - .1, t0 + .1, t);
    if (one > 0) billboard(c, CX, 700, .95 * one, { t, posts: false });
    tag(c, '¿Y el anuncio?', pop(t, cut('fama') + .05), 150, CREAM, 62);
    stamp(c, '¡AÚN MÁS FAMOSO!', CX, 1170, pop(t, k.famoso - .05, .3), -.06, 76, '#2f6a6a');
  }

  // 12: but even the brand itself admits he already wore red
  function reconoce(c, t) {
    backdrop(c, '#bfe0ef', '#9ac8e0');
    for (let i = 0; i < 40; i++) oval(c, (i % 8) * 150 + 40, Math.floor(i / 8) * 300 + 80, 10, 10, 'rgba(255,255,255,.4)');
    const inK = pop(t, cut('reconoce'), .4);
    at(c, 0, (1 - inK) * 1200, 0, 1, 1, () => browser(c, CX, 740, .98, { t, hl: tween(t, k.reconoce - .1, k.rojo11 + .2, x => x), quote: ['«Papá Noel ya llevaba', 'abrigo rojo antes de', 'nuestros anuncios»'] }));
    tag(c, 'La web de la propia marca', pop(t, k.propia - .15), 140, CREAM, 50);
    text(c, '(resumido y traducido)', CX, 1300, 36, { fill: INK, lw: 0, s: pop(t, k.reconoce, .3) });
  }

  // 13: they didn't dress him in red... he came in red already!
  function final(c, t) {
    hill(c, t);
    snow(c, t, { n: 40, speed: 60, alpha: .7 });
    const wk = tween(t, k.ya - .3, k.ya + 1.2, ease.io);
    cover(c, 330, 860, .66, { t, variant: 'v96', year: 1896, rot: -.06, laugh: 0, empty: wk > 0 ? 1 : 0 });
    // the Santa steps out of the cover onto the snow and waves
    const sx = lerp(330, 760, wk), sy = 1260, sc = lerp(.42, .8, wk);
    if (wk > 0) santa(c, { x: sx, y: sy, s: sc, t, P: PAL.litho, sack: 1, arms: wk > .95 ? 'wave' : 'sack', walk: wk < .98 ? 1 : 0, mood: 'happy', wink: t > k.rojo12 ? 1 : 0 });
    big(c, 'No lo vistieron de rojo…', CX, 170, 64, pop(t, k.vistieron - .15, .3), { fill: CREAM, rot: -.03 });
    big(c, '¡ya venía de rojo!', CX, 300, 100, pop(t, k.ya - .05, .3), { fill: GOLD, rot: -.05 });
    if (t > k.rojo12) sparkles(c, 760, 900, 300, t, k.rojo12, 12);
  }

  const shots = [
    ['hook', 0, hook],
    ['portada', cut('portada'), portada],
    ['mito', cut('mito'), mito],
    ['rebobina', cut('rebobina'), rebobina],
    ['revista', cut('revista'), revista],
    ['traje', cut('traje'), traje],
    ['antes', cut('antes'), antes],
    ['color', cut('color'), color],
    ['maneras', cut('maneras'), maneras],
    ['barriga', cut('barriga'), barriga],
    ['fama', cut('fama'), fama],
    ['reconoce', cut('reconoce'), reconoce],
    ['final', cut('final'), final],
  ];
  const cue = (t, sfx, gain = 1, o = {}) => ({ t: +Math.max(0, t).toFixed(3), sfx, gain, ...o });
  const cues = [
    cue(k.dicen - .1, 'pop', .4), cue(k.vistio - .1, 'slide_up', .45, { pitch: .8 }), cue(k.rojo0, 'snap', .4), cue(k.rojo0 + .6, 'whoosh', .45), cue(k.marca0 - .08, 'bubbles', .5), cue(k.marca0, 'sting', .45),
    cue(k.mira - .1, 'whoosh', .5), cue(k.portada1 + .15, 'thud', .8), cue(k.ciento - .1, 'sting', .55), cue(k.anos1, 'shimmer', .5),
    cue(cut('mito') + .05, 'whoosh', .4), cue(k.mito - .1, 'pop', .45), cue(k.pinto, 'slide_up', .35, { pitch: 1.2 }), cue(k.treinta2 - .25, 'thud', .6),
    cue(k.pero3 - .1, 'pop', .4), cue(k.rebobinar - .2, 'jet', .35, { pitch: 1.6 }), cue(k.rebobinar + .1, 'whoosh', .45), cue(k.portadaA - .05, 'whoosh', .45), cue(k.portadaB - .05, 'whoosh', .45),
    ...[0, 1, 2, 3].map(i => cue(cut('revista') + .05 + i * .12, 'tap', .35, { pitch: 1 + i * .15 })), cue(k.revista - .1, 'pop', .4), cue(k.nueva - .1, 'pop', .4), cue(k.rojo4, 'shimmer', .5),
    cue(k.traje - .1, 'pop', .45), cue(k.ribetes - .1, 'pop', .45, { pitch: 1.15 }), cue(k.cinturon - .1, 'pop', .45, { pitch: 1.3 }),
    cue(k.mas6 - .05, 'slide_up', .45), cue(k.anuncio6 - .05, 'sting', .6), cue(k.anuncio6, 'thud', .5),
    ...[0, .2, .4, .6].map(d => cue(k.colorearon + d, 'tap', .3, { pitch: 1.2 })), cue(k.despues - .05, 'boing', .45, { pitch: .7 }), cue(k.despues + .55, 'whoosh', .45), cue(k.imprimio + .1, 'thud', .8), cue(k.color7 - .15, 'shimmer', .55),
    cue(cut('maneras') + .05, 'pop', .4), cue(k.mil - .15, 'pop', .4), cue(k.alto - .15, 'slide_up', .4, { pitch: 1.2 }), cue(k.pequeno - .15, 'boing', .45, { pitch: 1.6 }),
    cue(cut('barriga') + .05, 'pop', .4), cue(k.barriga - .1, 'boing', .35, { pitch: .8 }), cue(k.barba - .1, 'pop', .4), cue(k.saco - .1, 'pop', .4, { pitch: 1.2 }), cue(k.blanco - .1, 'thud', .6),
    cue(cut('fama') + .05, 'pop', .4), ...Array.from({ length: 12 }, (_, i) => cue(lerp(k.repitio - .1, k.famoso - .2, i / 11), 'tap', .25, { pitch: 1 + i * .05 })), cue(k.famoso - .05, 'sting', .55),
    cue(cut('reconoce'), 'whoosh', .45), cue(k.propia - .15, 'pop', .4), cue(k.reconoce - .1, 'slide_up', .35), cue(k.rojo11, 'snap', .4),
    cue(k.vistieron - .15, 'pop', .4), cue(k.ya - .05, 'sting', .6), cue(k.ya, 'laugh_bubbles', .3), cue(k.rojo12, 'shimmer', .7),
  ].sort((a, b) => a.t - b.t);
  const music = { bpm: 100, sections: [{ t: 0, mood: 'sneaky' }, { t: cut('portada'), mood: 'walk' }, { t: cut('mito'), mood: 'sneaky' }, { t: cut('rebobina'), mood: 'walk' },
    { t: cut('revista'), mood: 'warm' }, { t: cut('maneras'), mood: 'sneaky' }, { t: cut('fama'), mood: 'walk' }, { t: cut('reconoce'), mood: 'sneaky' }, { t: cut('final'), mood: 'warm' }] };
  return { duration, shots, cues, music };
}
