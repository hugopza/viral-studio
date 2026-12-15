// "El pulpo que se lleva la casa a cuestas": choreography. Every action is keyed to a spoken word from timing.json.
import * as E from '/src/stage/engine.js';
const { clamp, lerp, inv, ease, tween, keys, ring, hash, camera, world, sea, body, rest, stilts, HOME, coco, fish, diver, bubble, bubbles, puff, shadow, arm, joint, text, at, ell, ink, INK, W, CX, CY, TAU } = E;
const SPEED = 235; // px/s of the stilt walk
const blink = t => { const k = (t * .37) % 1; return k > .96 ? Math.sin((k - .96) / .04 * Math.PI) : 0; };
const jump = (t, a, b, h) => { const k = inv(a, b, t); return 4 * h * k * (1 - k); };
const over = (pts, side) => Object.assign(pts, { over: 1, side });

export function create(T) {
  const when = (line, word, edge = 'start') => { // a misspelt cue must fail loudly, not drift
    const n = s => s.toLowerCase().replace(/[^a-záéíóúñü0-9]/g, ''), w = T.words.find(x => x.line === line && n(x.w) === word);
    if (!w) throw new Error(`cue not found: ${line}/${word}`);
    return w[edge];
  };
  const L = Object.fromEntries(T.lines.map(l => [l.id, l])), cut = id => L[id].start - .14;
  const duration = Math.round((L.final.end + .75) * 30) / 30;
  const k0 = {
    coco: when('hook', 'coco'), mira: when('hook', 'pues'), quien: when('hook', 'quién'), go: when('hook', 'pulpo'),
    arena: when('arena', 'arena'), esc: when('arena', 'escondites'), blanda: when('arena', 'tiene'), bocado: when('arena', 'bocado'),
    halla: when('coco', 'encuentra'), saca: when('coco', 'saca'), limpia: when('coco', 'limpia'), agua: when('coco', 'agua', 'end'),
    apila: when('zancos', 'encaja'), encaja: when('zancos', 'dentro'), sienta: when('zancos', 'sienta'), ocho: when('zancos', 'ocho'), zancos: when('zancos', 'zancos'), anda: when('zancos', 'echa'),
    metros: when('metros', 'metros', 'end'), raro: when('metros', 'raro'), prot: when('metros', 'protegen'), nada: when('metros', 'nada'),
    luego: when('peligro', 'luego'), peligro: when('peligro', 'peligro'), junta: when('peligro', 'junta'), mete: when('peligro', 'mete'), cierra: when('peligro', 'cierra'),
    herr: when('tool', 'herramientas'), impro: when('tool', 'improvisa'), hablan: when('tool', 'hablan'), lleva: when('tool', 'lleva'), caso: when('tool', 'acaso'),
    reido: when('risa', 'reído'), pulpo: when('final', 'pulpo'), mudanza: when('final', 'mudanza'),
  };

  // 1: "¿Ves este coco?" A coconut alone on the sand, then eight arms come out and it stands up and walks off
  function hook(c, t) {
    const R = k0.quien - .08, go = k0.go, tw = ring(t, k0.coco + .15, 5, 6);
    const grow = t < R ? 0 : ease.back(inv(R, R + .38, t)), rise = ease.out(inv(R + .12, R + .62, t));
    const X = t < go ? 0 : SPEED * ((t - go) - .25 * (1 - Math.exp(-(t - go) / .25)));
    const pull = ease.io(inv(R, R + .95, t));
    const cam = camera(X * .92 + lerp(0, 25, pull), lerp(-95, -370, pull), lerp(2.05, 1.1, pull), t > R && t < R + .12 ? 6 : 0, t);
    sea(c, cam, t);
    world(c, cam, () => stilts(c, {
      x: X, t, grow, rise, sink: keys(t, [[k0.mira - .05, 420], [k0.mira + .2, 175, ease.back], [R, 175], [R + .3, 0, ease.out]]), walk: t < go ? 0 : 1, stiff: () => ease.out(inv(R + .2, R + .5, t)), tilt: tw * .07, dy: -Math.abs(tw) * 14, sq: ring(t, R + .5, 4, 5) * .14,
      look: t < R ? [Math.sin(t * 6) * .8, .6] : t < go ? [0, .2] : [.9, .1], lid: t < R + .2 ? .3 : Math.max(.1, blink(t)), brow: t < go ? .5 : -.2, lag: -.34 * inv(go, go + .5, t),
    }));
    for (let i = 0; i < 4; i++) bubbles(c, t, .3 + i * .9, 420, 560, 4, { r: 12 });
  }

  // 2: from the palm trees down to an empty plain
  function island(c, cam, t) {
    const sy = CY + (-4200 - cam.y) * cam.z;
    if (sy < -60) return;
    const g = c.createLinearGradient(0, sy - 1300, 0, sy); g.addColorStop(0, '#4fb9ee'); g.addColorStop(.7, '#bfeaf2'); g.addColorStop(1, '#ffe9bd');
    c.fillStyle = g; c.fillRect(0, 0, W, sy);
    ell(c, 820, sy - 800, 150); c.fillStyle = 'rgba(255,245,190,.35)'; c.fill(); ell(c, 820, sy - 800, 105); c.fillStyle = '#fff3b5'; c.fill();
    for (const [x, y, r] of [[160, 900, 70], [250, 930, 95], [345, 895, 62], [700, 560, 48], [770, 575, 66]]) { ell(c, x + t * 8, sy - y, r * 1.5, r * .72); c.fillStyle = 'rgba(255,255,255,.85)'; c.fill(); }
    c.beginPath(); c.moveTo(40, sy + 40); c.quadraticCurveTo(190, sy - 160, 470, sy - 190); c.quadraticCurveTo(800, sy - 170, 1010, sy + 40); ink(c, '#f3d79b', 9);
    c.beginPath(); c.moveTo(190, sy - 130); c.quadraticCurveTo(440, sy - 330, 700, sy - 155); c.closePath(); ink(c, '#3f9a5b', 9);
    for (const [x, h, b, s] of [[330, 470, -90, 1], [600, 400, 110, .86], [470, 560, 40, 1.05]]) {
      const tx = x + b + Math.sin(t * 1.6 + x) * 12, ty = sy - 180 - h;
      c.beginPath(); c.moveTo(x - 22, sy - 170); c.quadraticCurveTo(x + b * .1 - 10, ty + h * .4, tx - 11, ty); c.lineTo(tx + 13, ty); c.quadraticCurveTo(x + b * .1 + 26, ty + h * .4, x + 24, sy - 170); ink(c, '#a56a3d', 8);
      for (let i = 0; i < 7; i++) { // arched leaves: rises from the crown, then droops
        const u = [-1, 1, -.72, .72, -.4, .4, .14][i], w = Math.sin(t * 2 + i) * 8, l = 225 * s, ex = tx + u * l, ey = ty - 60 + Math.abs(u) ** 1.6 * 175 * s + w - (1 - Math.abs(u)) * 60;
        const mx = tx + u * l * .55, my = ty - (150 - 55 * Math.abs(u)) * s; c.beginPath(); c.moveTo(tx, ty + 6); c.quadraticCurveTo(mx, my, ex, ey); c.quadraticCurveTo(mx + (u ? 0 : 62), my + 92 * s, tx + (u ? 0 : 18), ty + 10); c.closePath(); ink(c, i % 2 ? '#3fae62' : '#2f8f58', 7);
      }
      for (const q of [-20, 16]) { ell(c, tx + q, ty + 22, 25); ink(c, '#8a4f2c', 7); }
    }
    const wave = () => { for (let x = -10; x <= W + 20; x += 18) c.lineTo(x, sy + Math.sin(x / 70 + t * 2.4) * 13); };
    const f = c.createLinearGradient(0, sy + 40, 0, sy + 420); f.addColorStop(0, 'rgba(127,230,214,1)'); f.addColorStop(1, 'rgba(127,230,214,0)');
    c.beginPath(); c.moveTo(-10, sy + 420); wave(); c.lineTo(W + 10, sy + 420); c.closePath(); c.fillStyle = f; c.fill();
    c.beginPath(); wave(); c.lineWidth = 13; c.strokeStyle = '#f5fffb'; c.stroke();
  }
  const steel = '#e8eff6';
  function arena(c, t) {
    const s0 = cut('arena'), close = k0.blanda - .16, B = k0.bocado;
    if (t < close) {
      const k = tween(t, s0 + .62, k0.arena - .2, q => q < .5 ? 8 * q ** 4 : 1 - 8 * (1 - q) ** 4), cam = camera(0, lerp(-4370, -560, k), lerp(1, .62, k));
      sea(c, cam, t); island(c, cam, t);
      const v = Math.sin(clamp(k) * Math.PI);
      if (v > .02 && cam.y > -3900) for (let i = 0; i < 34; i++) bubble(c, hash(i + 2) * W, ((hash(i) * 2600 - cam.y * (1 + hash(i + 4) * .5) * .5) % 2300 + 2300) % 2300 - 200, 8 + hash(i + 8) * 26, v);
      world(c, cam, () => { const l = Math.sin((t - k0.arena) * 4.2); rest(c, { x: 0, t, s: .62, look: [l > 0 ? .95 : -.95, -.1], lid: blink(t), brow: -.7, eye: 1 + .12 * tween(t, k0.esc - .1, k0.esc + .3), lag: -l * .18 }); });
      return;
    }
    const cam = camera(0, -262, keys(t, [[close, 1.42], [B - .1, 1.5], [B + .12, 1.16], [99, 1.1]])), served = t > B; // poked like jelly, then served on a plate
    const poke = keys(t, [[close + .12, 0], [close + .34, 1], [close + .5, 1], [close + .58, 0]]), j = ring(t, close + .56, 4.2, 3.2), b = tween(t, B - .08, B + .2, ease.back);
    sea(c, cam, t);
    world(c, cam, () => {
      const py = 20 - b * 46;
      if (b > .01) {
        shadow(c, 0, 40, 470 * b); ell(c, 0, py + 26, 440 * b, 92 * b); ink(c, '#dfe9f2', 9); ell(c, 0, py + 14, 440 * b, 88 * b); ink(c, '#fbfdff', 9);
        ell(c, 0, py + 10, 330 * b, 58 * b); c.lineWidth = 6; c.strokeStyle = '#a9c4da'; c.stroke();
      }
      const reach = t < B - .1 ? { 6: over([[190, -70], [320, -110], [lerp(370, 310, poke), -220], [lerp(330, 176, poke), lerp(-210, -292, poke)]], 1) } : {};
      rest(c, {
        x: 0, y: b * -30, t, reach, poke, lag: j * .9, sq: j * .16 + ring(t, B, 4, 4) * .16, eye: served ? 1.1 : 1, look: served ? [Math.sin((t - B) * 5) * .9, .1] : [.6, -.5], brow: served ? -1 : -.2, lid: served ? .04 : .2,
      });
      if (b <= .01) return;
      for (const [x, y, r] of [[-322, py + 2, .2], [322, py + 4, -.3]]) at(c, x, y, r, b, b, () => {
        ell(c, 0, 0, 62, 34); ink(c, '#ffe06a', 7); ell(c, 0, -2, 46, 23); ink(c, '#fff6c0', 4); c.lineWidth = 4; c.strokeStyle = '#f2c23c';
        for (let i = 0; i < 6; i++) { c.beginPath(); c.moveTo(0, -2); c.lineTo(Math.cos(i * 1.05) * 44, -2 + Math.sin(i * 1.05) * 22); c.stroke(); }
      });
      const n = (1 - b) * 420;
      at(c, -375 - n, -330, -.16 + j * .05, .82, .82, () => { c.beginPath(); c.roundRect(-17, 0, 34, 300, 16); ink(c, steel, 9); for (const q of [-40, -13, 14]) { c.beginPath(); c.roundRect(q, -196, 24, 150, 10); ink(c, steel, 8); } c.beginPath(); c.roundRect(-52, -80, 104, 96, 30); ink(c, steel, 9); });
      at(c, 375 + n, -330, .16, .82, .82, () => { c.beginPath(); c.roundRect(-17, 0, 34, 300, 16); ink(c, steel, 9); c.beginPath(); c.moveTo(-24, 12); c.lineTo(-24, -210); c.quadraticCurveTo(64, -150, 40, 12); c.closePath(); ink(c, '#f7fbff', 9); });
    });
  }

  // 3: dig it up, hose it down
  function dig(c, t) {
    const pop = k0.saca + .18, s0 = cut('coco'), clean = tween(t, k0.limpia + .25, k0.agua - .1, k => k), gone = t >= pop, hold = t > pop + .5;
    const cam = camera(keys(t, [[s0, -40], [k0.saca, 0], [k0.limpia, -40]]), -290, keys(t, [[s0, .98], [k0.saca, 1.08], [k0.limpia - .1, .98], [99, 1.02]]), gone && t < pop + .2 ? 9 : 0, t);
    sea(c, cam, t);
    world(c, cam, () => {
      const strain = gone ? 0 : inv(k0.halla + .5, pop, t), tr = strain * Math.sin(t * 46) * 7;
      const ox = keys(t, [[s0, -420], [k0.halla + .25, -165], [pop, -175], [pop + .2, -235]]), cx = keys(t, [[pop, 235], [pop + .5, 215]]);
      const cy = gone ? lerp(-20, -158, inv(pop, pop + .5, t)) - jump(t, pop, pop + .5, 340) : -20 - strain * 34, rot = gone ? lerp(Math.PI + .35, TAU + .08, ease.out(inv(pop, pop + .55, t))) : Math.PI + .35 + tr * .006;
      const jet = t > k0.limpia + .18 && t < k0.agua + .05, wob = jet ? Math.sin(t * 50) * 5 : 0;
      const reach = hold ? { 7: over([[40, -20], [150, 2], [225, -14], [270 + wob, -40 + wob]]) }
        : strain > 0 ? { 6: over([[60, -130], [130 + tr, -128], [170 + tr, -60]]), 7: over([[30, -40], [100, -52 + tr], [160 + tr, -26]]) } : {};
      const actor = () => rest(c, {
        x: ox, t, s: .94, reach, look: gone ? (hold ? [.95, .2] : [.6, -.95]) : [.95, .7], eye: gone && !hold ? 1.14 : 1, lid: strain > 0 ? .42 : jet ? .36 : blink(t), brow: strain > 0 || jet ? .9 : -.3,
        sq: strain * .16 - (gone ? ring(t, pop, 3.5, 4) * .22 : 0) + (jet ? .07 + Math.sin(t * 30) * .015 : 0), lag: strain * -.42 + (jet ? -.2 : 0), siphon: jet ? 1 : tween(t, k0.limpia - .1, k0.limpia + .15) * .5,
      });
      if (!gone) {
        coco(c, cx + tr, cy, { rot, r: 150, open: 0, mud: 1 }); actor();
        ell(c, cx + 20, 52, 235, 62); c.fillStyle = '#e6c98f'; c.fill();
        c.beginPath(); c.ellipse(cx + 20, 52, 235, 62, 0, Math.PI * 1.04, Math.PI * 1.96); c.lineWidth = 6; c.strokeStyle = 'rgba(125,78,52,.6)'; c.stroke();
      } else {
        ell(c, 235, 34, 190, 36); c.fillStyle = 'rgba(125,78,52,.4)'; c.fill();
        const shell = () => coco(c, cx + wob, cy + wob * .5, { rot, r: 150, open: .26, mud: 1 - clean });
        if (hold) { shell(); actor(); } else { actor(); shell(); }
      }
      puff(c, t, pop, 235, 10, 26, { v: 330, r: 36 });
      for (let i = 0; i < 4; i++) puff(c, t, k0.halla + .5 + i * .28, 220, 10, 7, { v: 130, r: 18, life: .5 });
      if (jet) {
        const x0 = ox + 172, y0 = -128;
        for (let i = 0; i < 44; i++) { const k = (t * 3.4 + hash(i)) % 1; ell(c, lerp(x0, cx - 60, k), y0 + (hash(i + 9) - .5) * 92 * k + 22 * k * k, 8 + 17 * k * hash(i + 2) + 4); c.fillStyle = i % 4 ? 'rgba(214,250,255,.72)' : 'rgba(255,255,255,.95)'; c.fill(); }
        for (let i = 0; i < 22; i++) { const k = (t * 2.3 + hash(i + 70)) % 1, a = -2.4 + hash(i + 30) * 3.4; ell(c, cx - 30 + Math.cos(a) * 250 * k, -105 + Math.sin(a) * 220 * k + 170 * k * k, (7 + 15 * hash(i)) * (1 - k * .6)); c.fillStyle = hash(i + 5) < clean ? 'rgba(225,252,255,.85)' : '#746a50'; c.fill(); }
      }
      if (clean >= 1) for (let i = 0; i < 4; i++) {
        const k = inv(k0.agua - .1 + i * .06, k0.agua + .3 + i * .06, t), q = Math.sin(k * Math.PI) * 42;
        at(c, cx + [-110, 90, 10, 130][i], -150 + [0, -40, 70, 60][i], k, 1, 1, () => { c.beginPath(); for (let a = 0; a < 8; a++) c.lineTo(Math.cos(a * TAU / 8) * (a % 2 ? q * .28 : q), Math.sin(a * TAU / 8) * (a % 2 ? q * .28 : q)); c.closePath(); c.fillStyle = '#fffbe0'; c.fill(); });
      }
    });
  }

  // 4: stack, sit, lock eight arms one by one, go
  const ORDER = [0, 2, 5, 7, 1, 3, 4, 6], stiffT = i => k0.ocho - .08 + ORDER[i] * (k0.zancos + .3 - k0.ocho) / 8;
  function stack(c, t) {
    const s0 = cut('zancos'), drop = k0.encaja + .12, sit = k0.sienta + .4, go = k0.anda + .05, up1 = k0.zancos + .3;
    const X = t < go ? 0 : SPEED * ((t - go) - .25 * (1 - Math.exp(-(t - go) / .25)));
    const rise = keys(t, [[k0.ocho - .05, 0], [up1, 1, k => k >= 1 ? 1 : (Math.floor(k * 8) + ease.back(k * 8 % 1)) / 8]]);
    const cam = camera(keys(t, [[s0, -130], [sit, 0]]) + X * .92, keys(t, [[s0, -300], [k0.ocho, -260], [up1, -350]]), keys(t, [[s0, 1.02], [k0.ocho, 1.2], [up1, 1.06]]), t > drop && t < drop + .14 ? 8 : 0, t);
    sea(c, cam, t);
    world(c, cam, () => {
      if (t < sit) {
        const land = t >= drop, y1 = land ? -230 - Math.abs(ring(t, drop, 3, 8)) * 46 : keys(t, [[s0, -430], [drop - .5, -450], [drop - .2, -540], [drop, -230, ease.in]]);
        const up = inv(k0.sienta - .12, sit, t), h = jump(t, k0.sienta - .12, sit, 330), jx = lerp(-340, 0, ease.io(up));
        shadow(c, 0, 10, 190); coco(c, 0, -172, { r: 165, open: .2 });
        coco(c, ring(t, drop, 5, 7) * 10, y1, { r: 165, open: .2, rot: ring(t, drop, 4, 6) * .1 + (land ? 0 : -.12) });
        if (up <= 0) {
          const crouch = tween(t, k0.sienta - .3, k0.sienta - .12), reach = land ? {} : { 3: [[jx + 170, -150], [-150, y1 + 250], [-40, y1 + 190], [90, y1 + 150]], 7: over([[jx + 150, -120], [-130, y1 + 190], [-60, y1 + 168], [50, y1 + 160]]) };
          rest(c, { x: jx, t, s: .94, reach, sq: crouch * .34, look: [.9, land ? .1 : -.4], lid: blink(t), brow: land ? -.2 : .4, lag: land ? 0 : .12 });
        } else {
          const fl = Math.sin(up * Math.PI), q = -lerp(58, 250, up) - h;
          for (let i = 0; i < 8; i++) { const d = i % 4 < 2 ? -1 : 1; arm(c, [[jx + d * 60, q], [jx + d * (130 + i * 7), q + 60 - fl * 110], [jx + d * (200 + i * 9), q + 80 - fl * 190 + (i % 4) * 28]], { back: i < 4, side: -d, w: 44 }); }
          body(c, { x: jx, y: q + 10, s: .96, t, sq: -.24 * fl, look: [.5, .9], eye: 1.08, lag: -.3 * fl });
        }
      } else {
        const b = ring(t, sit, 3.6, 5), settled = t < go;
        stilts(c, {
          x: X, t, rise, stiff: i => ease.back(inv(stiffT(i), stiffT(i) + .13, t)), walk: settled ? 0 : 1, sq: b * .3 + (settled ? ring(t, up1, 4, 5) * .12 : 0), tilt: b * .05,
          look: t < k0.ocho ? [0, .2] : settled ? [Math.sin(t * 9) * .7, .85] : [.9, 0], lid: t < k0.ocho ? .5 : Math.max(.08, blink(t)), brow: t < k0.ocho ? -.5 : settled ? .5 : -.1, lag: -.34 * inv(go, go + .5, t),
        });
        for (let i = 4; i < 8; i++) puff(c, t, stiffT(i) + .1, HOME[i] * .95, 12, 6, { v: 80, r: 14, life: .45 });
      }
      puff(c, t, drop, 0, 0, 14, { v: 190 });
    });
  }

  // 5: twenty metres of dignity, zero protection
  function metres(c, t) {
    const m0 = cut('metros'), bare = k0.raro - .2, arrive = k0.metros - .15;
    if (t < bare) {
      const x = -520 + 560 * (t - m0), X20 = -520 + 560 * (arrive - m0), m = 20 * clamp((x + 520) / (X20 + 520)), cam = camera(x + 190, -470, keys(t, [[m0, .66], [bare, .74]]));
      sea(c, cam, t);
      world(c, cam, () => {
        for (let i = 0; i < 3; i++) {
          const px = lerp(-520, X20, i / 2) + 340; c.beginPath(); c.roundRect(px - 13, -520, 26, 520, 8); ink(c, '#a56a3d', 9);
          at(c, px, -560, i % 2 ? .05 : -.04, 1, 1, () => { c.beginPath(); c.roundRect(-120, -74, 240, 136, 22); ink(c, '#e7b273', 10); text(c, `${i * 10} m`, 0, -2, 88, { lw: 0, fill: '#4b2032' }); });
        }
        stilts(c, { x, t, s: .95, look: [.95, 0], lid: .16, brow: .35, lag: -.5 });
      });
      text(c, `${Math.round(m)} m`, 500, 420, 190, { s: 1 + .16 * Math.max(0, ring(t, arrive, 3, 5)), fill: m >= 19.5 ? '#ffd84a' : '#fff' });
      return;
    }
    const x = SPEED * .7 * (t - bare), cam = camera(x - 10, -570, keys(t, [[bare, 1.14], [k0.prot, 1.2], [k0.nada, 1.3], [99, 1.32]])), bites = [k0.prot, k0.prot + .34, k0.nada, k0.nada + .3];
    sea(c, cam, t);
    world(c, cam, () => {
      const hit = bites.reduce((a, b) => a + ring(t, b, 4, 6), 0), seen = t > k0.prot - .5;
      stilts(c, { x, t, look: seen ? [-.95, -.55] : [.9, .1], lid: seen ? .02 : .3, eye: seen ? 1.1 : 1, brow: seen ? -1 : -.1, sq: hit * .12, lag: -.3 + hit * .35 });
      const reef = [[-1, 0, ['#f2c230', '#c98a1b', '#ffe89a'], 256, 10], [1, .17, ['#4cc3c9', '#227f95', '#baf0e6'], 250, -40], [-1, .33, ['#e87fb0', '#a83f7c', '#ffd0e4'], 270, 190]];
      reef.forEach(([d, o, col, gap, dy], i) => { // little reef fish test the unprotected part
        const a = tween(t, k0.raro + .3 + i * .16, k0.prot + o * .4, ease.out), n = Math.sin((t - k0.prot - o) * 15);
        fish(c, x - 30 + d * lerp(900, gap + Math.max(0, n) * 46, a), -760 + dy - 40 * (1 - a), .3, { flip: d, t: t + i, mouth: a > .95 ? Math.max(0, -n) * .8 : 0, angry: 0, col, rot: 0 });
      });
    });
    const s = tween(t, k0.nada - .05, k0.nada + .14, ease.back);
    if (s > 0) text(c, '¡Sin protección!', 500, 270, 112, { s, rot: -.05, fill: '#ff6b57', stroke: '#fff8e6', lw: 22 });
  }

  // 6: the point of it all
  function frontWall(c, x, y) {
    c.save(); c.beginPath(); c.moveTo(x - 200, y); c.lineTo(x - 165, y); c.ellipse(x, y, 165, 165 * .24, 0, Math.PI, 0, true); c.lineTo(x + 200, y); c.lineTo(x + 200, y + 220); c.lineTo(x - 200, y + 220); c.closePath(); c.clip();
    coco(c, x, y, { r: 165, open: .24 }); c.restore();
  }
  function danger(c, t) {
    const s0 = cut('peligro'), P = k0.peligro, leap = k0.junta - .12, inT = k0.mete, snap = k0.cierra + .12, dark = tween(t, P - .9, P + .1), shut = t > snap;
    const cam = camera(keys(t, [[s0, 0], [P - .6, 0], [P + .2, 130], [inT, 40], [snap, 0]]), keys(t, [[s0, -600], [P - .6, -570], [P + .2, -410], [k0.junta, -400], [snap, -230]]), keys(t, [[s0, 1.4], [P - .6, 1.3], [P + .2, .84], [inT, 1.0], [snap, 1.2]]), shut && t < snap + .22 ? 13 : 0, t);
    sea(c, cam, t, { dark: dark * .72 });
    world(c, cam, () => {
      if (t < leap) {
        const scared = t > P - .25, asks = t < k0.luego, up = tween(t, k0.luego - .05, k0.luego + .15, ease.back) * (1 - tween(t, P - .5, P - .3));
        stilts(c, {
          x: 0, t, walk: 0, look: scared ? [.95, -.5] : asks ? [Math.sin(t * 5) * .5, -.8] : [.1, 0], lid: scared ? 0 : asks ? .3 : blink(t), brow: scared ? -1 : asks ? .3 : -.3, eye: scared ? 1.2 : 1,
          sq: scared ? .1 + Math.sin(t * 44) * .012 : 0, lag: scared ? -.5 : asks ? Math.sin(t * 3) * .12 : 0,
          gesture: up > .01 ? { 7: { k: up, pts: [[176, -24], [214, -120], [218, -230], [236, -330]] } } : undefined,
        });
        if (asks) text(c, '?', 215, -860, 170, { rot: .15 + Math.sin(t * 6) * .1, s: tween(t, s0 + .1, s0 + .3, ease.back), fill: '#ffd84a' });
      } else {
        const a = inv(leap, leap + .5, t), s = inv(inT - .1, snap - .2, t), cl = ease.in(inv(snap - .22, snap, t)), k = ring(t, snap, 6, 6), by = -158, peek = tween(t, snap + .24, snap + .36, ease.out);
        const tx = lerp(-310 * ease.out(a), 0, ease.io(s)), ty = lerp(lerp(lerp(-470, -600, ease.out(a)), -520, ease.io(s)) - Math.sin(s * Math.PI) * 250, by - 4, cl) - peek * 44, bx = k * 9, rot = -lerp(Math.PI * .8 * ease.io(a), Math.PI, ease.io(s)) + k * .05; // swings round the side, never over the face
        const oy = lerp(-560 - jump(t, leap, leap + .5, 60), by + 120, ease.io(s)), sc = lerp(1, .66, s);
        const ly = lerp(-420, by, ease.io(a)), rim = (u, v, r, g) => [u + Math.cos(r) * g, v + Math.sin(r) * g], hold = rim(tx, ty, rot, 150), other = rim(tx, ty, rot, -150), low = [bx + 150, ly - 4];
        shadow(c, 0, 12, 200); coco(c, bx, ly, { r: 165, open: .24 });
        if (cl < 1) { // the animal goes between the bowl's back and front walls
          for (let i = 0; i < 4; i++) { const d = i < 2 ? -1 : 1, e = i % 2; const q = ease.io(inv(.12, .62, s)), w = e * 16, far = d < 0 ? [[-190, oy - 20 + w], [lerp(-230, hold[0] - 40, .6), lerp(oy, hold[1], .6) + w], [hold[0] + w, hold[1]]] : [[200, oy - 6 + w], [265, lerp(oy, ly, .5)], [low[0] + w, low[1]]], near = [[d * 112, oy - 70 + w], [d * 158, lerp(oy, d < 0 ? hold[1] : other[1], .5)], d < 0 ? [hold[0] + w, hold[1]] : [other[0] - w, other[1]]]; arm(c, [[d * 50 * sc, oy - 30], ...far.map((p, i) => [lerp(p[0], near[i][0], q), lerp(p[1], near[i][1], q)])], { back: !e, side: -d, w: 40 * sc }); }
          c.save(); c.beginPath(); c.rect(-900, -2000, 1800, s > .35 ? 2000 + by + 60 : 2400); c.clip();
          body(c, { x: 0, y: oy, s: sc, t, look: [.95, -.4], eye: 1.18, brow: -1, sq: .1 + s * .28, lag: -.2 }); c.restore();
          if (s > .35) frontWall(c, bx, by);
        }
        if (peek > .02) {
          ell(c, 0, by - 20, 150, 44); c.fillStyle = '#2a0f28'; c.fill();
          for (const e of [-46, 46]) { ell(c, e, by - 14, 32, 27 * peek); ink(c, '#fff8e6', 5); ell(c, e + 12 * Math.sin((t - snap) * 8), by - 14, 14, 12); c.fillStyle = '#1c0b22'; c.fill(); }
          frontWall(c, bx, by);
        }
        coco(c, tx + bx, ty, { r: 168, open: 0, rot });
        puff(c, t, snap, 0, 0, 24, { v: 300 });
        const z = inv(snap, snap + .3, t);
        if (shut && z < 1) for (let i = 0; i < 12; i++) { const g = i / 12 * TAU, r0 = 210 + 120 * z, r1 = 240 + 220 * z; c.beginPath(); c.moveTo(Math.cos(g) * r0, -165 + Math.sin(g) * r0); c.lineTo(Math.cos(g) * r1, -165 + Math.sin(g) * r1); c.lineWidth = 15 * (1 - z); c.lineCap = 'round'; c.strokeStyle = '#fffbe0'; c.stroke(); }
      }
      if (t > P - .9) fish(c, keys(t, [[P - .9, 1350], [P + .25, 620], [leap, 680], [inT + .1, 690], [snap - .04, 455, ease.in], [snap + .1, 500, ease.out], [snap + 1, 640]]), keys(t, [[P - .9, -760], [P + .25, -680], [inT, -560], [snap - .04, -260], [snap + 1, -330]]), .95, {
        t, mouth: shut ? .12 : keys(t, [[P, .25], [P + .3, 1], [leap, .5], [snap - .25, 1], [snap - .03, .5]]), rot: shut ? ring(t, snap, 4, 4) * .2 + .08 : 0, dizzy: shut,
      });
    });
    bubbles(c, t, snap, 540, 900, 12, { spread: 420, r: 18 });
  }

  // 7: a tool is something you bring with you
  const TOOLS = [
    c => { c.beginPath(); c.roundRect(-14, -20, 28, 210, 10); ink(c, '#d98a45', 8); c.beginPath(); c.roundRect(-78, -74, 150, 64, 14); ink(c, '#9fb2c4', 8); },
    c => { c.beginPath(); c.roundRect(-16, -10, 32, 200, 14); ink(c, '#b9c9d6', 8); c.beginPath(); c.arc(0, -46, 52, -.9, Math.PI + .9); c.lineTo(-18, -62); c.lineTo(18, -62); c.closePath(); ink(c, '#b9c9d6', 8); },
    c => { c.beginPath(); c.roundRect(-9, -84, 18, 166, 5); ink(c, '#c9d6e0', 7); c.beginPath(); c.roundRect(-24, 70, 48, 124, 20); ink(c, '#f2643d', 8); },
  ];
  function tool(c, t) {
    const s0 = cut('tool'), toss = k0.impro - .05, hug = k0.lleva - .05;
    const cam = camera(0, keys(t, [[s0, -330], [toss, -340], [hug, -290]]), keys(t, [[s0, .96], [k0.herr, 1.02], [toss, 1.02], [hug, 1.02], [99, 1.24]]));
    sea(c, cam, t);
    world(c, cam, () => {
      const w = Math.sin(t * 5) * 10, P = [[-335, -450], [335, -470], [-350, -190]], k = inv(toss, toss + .7, t), h = tween(t, hug, hug + .3, ease.back), cp = ease.back(inv(k0.herr - .12, k0.herr + .12, t)); // tools first, then the real one
      const sway = i => w * (i % 2 ? 1 : -1), hand = P.map((p, i) => [lerp(p[0], Math.sign(p[0]) * 250, k), lerp(p[1] + sway(i), -60, k)]), cc = [lerp(320, 0, h), lerp(-250 + w, -16, h)];
      const reach = t > toss + .45 && t < hug ? { 7: over([[190, -20], [290, -40], [cc[0] + 10, cc[1] + 90]]) } : t < hug ? { 0: [[-190, -150], [-300, -300], [hand[0][0], hand[0][1] + 70]], 3: [[190, -150], [300, -300], [hand[1][0], hand[1][1] + 70]], 4: over([[-200, -20], [-300, -60], [hand[2][0], hand[2][1] + 60]]), 7: over([[190, -20], [290, -40], [cc[0] + 10, cc[1] + 90]]) } : { 4: null, 7: null };
      rest(c, {
        x: 0, t, reach, look: t < k0.herr ? [Math.sin(t * 4) * .7, -.5] : t < toss ? [.95, .2] : h > .1 ? [0, .5] : [-.7, -.6], lid: h > .5 ? .34 : blink(t),
        wink: t > k0.caso ? Math.sin(inv(k0.caso, k0.caso + .5, t) * Math.PI) ** .5 : 0, brow: -.2, sq: ring(t, hug + .1, 4, 5) * .14,
      });
      if (cp > 0) {
        const sh = lerp(cp, 1, h);
        if (h < .02) { c.lineWidth = 13; c.lineCap = 'round'; c.strokeStyle = '#ffe88a'; at(c, cc[0], cc[1], 0, cp, cp, () => { for (let i = 0; i < 12; i++) { const a = i / 12 * TAU + t * .5; c.beginPath(); c.moveTo(Math.cos(a) * 170, Math.sin(a) * 170); c.lineTo(Math.cos(a) * 208, Math.sin(a) * 208); c.stroke(); } }); }
        coco(c, cc[0], cc[1] - 30, { r: lerp(118, 92, h), sx: sh, sy: sh, open: .26, rot: lerp(-.12, 0, h) });
        if (h > .05) coco(c, cc[0], cc[1] - 34 - h * 6, { r: 94, open: 0, rot: Math.PI, sx: h, sy: h });
      }
      if (t >= hug) for (const d of [-1, 1]) { arm(c, [[d * 130, -70], [d * lerp(300, 222, h), -120], [d * lerp(280, 160, h), 4], [d * lerp(200, 44, h), -14 + d * 10]], { side: d, w: 46 }); joint(c, d * 122, -66, 34); }
      P.forEach((p, i) => {
        const s = ease.back(inv(s0 + .2 + i * .22, s0 + .46 + i * .22, t)), d = Math.sign(p[0]);
        if (s > 0 && k < 1) at(c, p[0] + d * 620 * k, p[1] + sway(i) - Math.sin(k * 2.2) * 330 + 520 * k * k, d * .16 + d * k * 9, s * 1.05, s * 1.05, () => TOOLS[i](c));
      });
    });
  }

  // 8: the scientist loses it
  function laugh(c, t) {
    const s0 = cut('risa'), R = k0.reido, l = tween(t, R - .7, R - .1), x = -620 + 140 * (t - s0), cam = camera(0, -430, keys(t, [[s0, .86], [R, 1], [99, 1.06]]), l * 2.5, t);
    sea(c, cam, t);
    world(c, cam, () => {
      diver(c, 160, -716 + Math.sin(t * 2) * 8, 1.0, t, .25 + .75 * l);
      stilts(c, { x, t, s: .56, look: t > R ? [.9, -.95] : [.95, 0], lid: t > R ? .46 : .1, brow: t > R ? .7 : -.1, lag: -.4 });
    });
    for (let i = 0; i < 12; i++) bubbles(c, t, R - .75 + i * .24, 660, 470, 6, { spread: 260, r: 22, rise: 620, gap: .02 });
  }

  // 9: moving day. Ends on the stride and framing of frame 0, so the loop is hard to spot.
  function move(c, t) {
    const s0 = cut('final'), x = (t - duration) * SPEED, out = tween(t, duration - .34, duration, ease.in), bone = ring(t, k0.pulpo, 3, 2.4);
    const cam = camera(x + 25, lerp(-490, -350, out), lerp(keys(t, [[s0, .9], [duration - .4, .84]]), 1.26, out));
    const a = tween(t, k0.mudanza - .8, k0.mudanza - .4, ease.back), fling = ease.in(inv(duration - .45, duration - .1, t)) * 1500;
    sea(c, cam, t);
    world(c, cam, () => stilts(c, {
      x, t, sep: .42, look: [.1, .1], lid: Math.max(.12, blink(t)), brow: -.2, lag: -.32 + bone * .9, sq: bone * .16,
      extra: h => {
        if (a <= .01) return;
        at(c, x - 34 + bone * 40, h - 380 + Math.sin(t * 8) * 6 - fling, -.05 + Math.sin(t * 4) * .03 + fling * .0006, a, a, () => {
          c.beginPath(); c.roundRect(-150, -190, 300, 190, 12); ink(c, '#d9a066', 10); c.fillStyle = '#f0d9a8'; c.fillRect(-26, -186, 52, 182); text(c, 'FRÁGIL', 0, -88, 66, { lw: 0, fill: '#a82c3a', rot: -.06 });
          for (let i = 0; i < 5; i++) { const g = -1.57 + (i - 2) * .45 + Math.sin(t * 5 + i) * .06, q = (r, o) => [-91 + Math.cos(g) * r + o, -262 + Math.sin(g) * r]; c.beginPath(); c.moveTo(-91, -258); c.quadraticCurveTo(...q(65, -18), ...q(130, 0)); c.quadraticCurveTo(...q(60, 18), -91, -258); ink(c, i % 2 ? '#3fae62' : '#2f8f58', 6); }
          c.beginPath(); c.roundRect(-128, -262, 74, 72, 12); ink(c, '#e2603e', 8);
          c.beginPath(); c.moveTo(74, -192); c.lineTo(74, -350); c.lineCap = 'round'; c.lineWidth = 24; c.strokeStyle = INK; c.stroke(); c.lineWidth = 11; c.strokeStyle = '#b9c9d6'; c.stroke();
          c.beginPath(); c.moveTo(38, -442); c.lineTo(110, -442); c.lineTo(148, -344); c.lineTo(0, -344); c.closePath(); ink(c, '#ffd84a', 9);
        });
      },
    }));
  }

  const shots = [['hook', 0, hook], ['arena', cut('arena'), arena], ['coco', cut('coco'), dig], ['zancos', cut('zancos'), stack], ['metros', cut('metros'), metres], ['peligro', cut('peligro'), danger], ['tool', cut('tool'), tool], ['risa', cut('risa'), laugh], ['final', cut('final'), move]];
  const cue = (t, sfx, gain = 1, o = {}) => ({ t: +Math.max(0, t).toFixed(3), sfx, gain, ...o }), stride = 210 / SPEED / 4;
  const steps = (a, b, gain) => Array.from({ length: Math.max(0, Math.floor((b - a) / stride)) }, (_, i) => cue(a + i * stride, 'tap', gain * (i % 2 ? .8 : 1), { pitch: 1 + (i % 4) * .06 }));
  const cues = [
    cue(k0.coco + .15, 'clonk', .7, { pitch: .9 }), cue(k0.mira - .05, 'slide_up', .35, { pitch: 1.3 }), cue(k0.quien - .1, 'pop', .9), cue(k0.quien, 'slide_up', .6), cue(k0.quien + .5, 'boing', .7), ...steps(k0.go + .1, cut('arena') - .1, .5),
    cue(cut('arena') + .55, 'whoosh', .9), cue(cut('arena') + .9, 'bubbles', .7, { dur: 1 }), cue(k0.blanda + .4, 'boing', .8), cue(k0.bocado - .06, 'pop', .9), cue(k0.bocado + .1, 'shimmer', .6),
    cue(k0.saca + .18, 'pop'), cue(k0.saca + .2, 'whoosh', .6), cue(k0.limpia + .18, 'jet', .9, { dur: k0.agua - k0.limpia - .15 }), cue(k0.agua, 'shimmer', .7),
    cue(k0.encaja + .12, 'clonk'), cue(k0.sienta - .12, 'slide_up', .5), cue(k0.sienta + .4, 'thud', .7), cue(k0.sienta + .41, 'clonk', .6, { pitch: .8 }),
    ...ORDER.map((o, i) => cue(stiffT(i) + .08, 'clonk', .4, { pitch: 1.2 + .09 * o })),
    ...steps(k0.anda + .1, k0.raro - .3, .45), cue(k0.metros - .15, 'shimmer', .6), ...[k0.prot, k0.prot + .34, k0.nada, k0.nada + .3].map((x, i) => cue(x, 'pop', .6, { pitch: 1 + i * .12 })),
    cue(k0.luego, 'pop', .5), cue(k0.peligro - .1, 'sting'), cue(k0.junta - .12, 'whoosh', .8), cue(k0.mete - .05, 'slide_up', .4), cue(k0.cierra + .12, 'snap', 1.1), cue(k0.cierra + .14, 'thud', .9), cue(k0.cierra + .2, 'bubbles', .6, { dur: .5 }),
    ...[0, 1, 2].map(i => cue(cut('tool') + .34 + i * .22, 'pop', .5, { pitch: 1 + i * .15 })), cue(k0.herr, 'shimmer', .7), cue(k0.impro, 'whoosh', .7), cue(k0.lleva + .15, 'clonk', .8), cue(k0.caso, 'pop', .5, { pitch: 1.4 }),
    cue(k0.reido - .6, 'laugh_bubbles', .8, { dur: 2.2 }), ...steps(cut('final') + .1, duration - .2, .45), cue(k0.pulpo, 'boing', .7), cue(k0.mudanza - .62, 'thud', .6), cue(k0.mudanza - .55, 'clonk', .6),
  ].sort((a, b) => a.t - b.t);
  const music = { bpm: 112, sections: [{ t: 0, mood: 'sneaky' }, { t: k0.quien - .1, mood: 'walk' }, { t: cut('arena'), mood: 'sneaky' }, { t: cut('zancos'), mood: 'walk' }, { t: k0.peligro - .9, mood: 'danger' }, { t: cut('tool'), mood: 'warm' }, { t: cut('final'), mood: 'walk' }] };
  return { duration, shots, cues, music };
}
