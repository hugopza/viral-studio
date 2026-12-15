import { CX, INK, at, camera, ell, ink, lerp, text, tween, world } from '/src/stage/engine.js';
import { cannon, farmer, hbcMan, island, kaiser, pig, potatoes, soldierUK, soldierUS, warship } from '/videos/guerra-cerdo/cast.js';

const CREAM = '#fff3d4';
const GOLD = '#ffcb68';

function card(c, title, caption) {
  text(c, 'LA GUERRA DEL CERDO', CX, 161, 41, { fill: CREAM, lw: 10 });
  text(c, title, CX, 276, 112, { fill: GOLD, lw: 19, rot: -.025 });
  text(c, caption, CX, 1658, 48, { fill: CREAM, lw: 12 });
}

function starch(c, t) {
  const cam = camera(12 + Math.sin(t * 1.8) * 18, -235, 1.17);
  const eat = tween(t, .14, .44) * (1 - tween(t, .94, 1.27));
  const x = lerp(-150, -106, tween(t, 0, .37));
  island(c, cam, t);
  world(c, cam, () => {
    potatoes(c, 155, 22, 1.43, tween(t, .26, 1.28) * .78);
    pig(c, { x, y: 30, s: 2.03, t, eat, walk: 1 - tween(t, .08, .38),
      look: t > 1.15 ? 'surprised' : t > .73 ? 'smug' : 'happy' });
  });
  card(c, 'El cerdo', 'El huerto de patatas');
}

function argument(c, t) {
  const cam = camera(-4, -265, 1.18);
  const aim = tween(t, 1.72, 2.09) * (1 - tween(t, 2.4, 2.76));
  island(c, cam, t);
  world(c, cam, () => {
    farmer(c, { x: -227, y: 61, s: 1.30, t, aim, angry: aim, shrug: tween(t, 2.57, 2.91),
      walk: 1 - tween(t, 1.55, 1.82) });
    hbcMan(c, { x: 241, y: 61, s: 1.34, t, flip: true, angry: .9,
      walk: 1 - tween(t, 1.55, 1.89), point: tween(t, 1.61, 1.95) });
    if (t >= 2.52) pig(c, { x: 11, y: 17, s: .57, t, flip: true, look: 'scared' });
  });
  card(c, 'La disputa', 'Granjero  ·  Hudson’s Bay Company');
}

function ranks(c, t) {
  const cam = camera(530, -252, 1.12);
  const salute = tween(t, 3.67, 3.96) * (1 - tween(t, 4.65, 4.95));
  island(c, cam, t);
  world(c, cam, () => {
    for (let row = 0; row < 2; row++) {
      for (let i = 0; i < 4; i++) {
        const x = 170 + i * 75 + row * 22;
        const y = -132 + row * 107 + i * 4;
        const params = { y, s: .35, t, walk: 1 - tween(t, 3.64 + i * .06, 3.93 + i * .05),
          present: .8 + .2 * tween(t, 3.8, 4.08), bored: row * .72 };
        soldierUS(c, { ...params, x, salute: i === 1 ? salute : 0 });
        soldierUK(c, { ...params, x: 1060 - x, flip: true, salute: i === 2 ? salute : 0 });
      }
    }
    soldierUS(c, { x: 265, y: 213, s: 1.12, t, present: .16, salute, bored: 1 - salute });
    soldierUK(c, { x: 807, y: 210, s: 1.11, t, flip: true, bored: .94, present: 1 - salute * .14 });
    cannon(c, { x: 509, y: 216, s: .83, t, fire: tween(t, 4.65, 5.34) });
  });
  card(c, 'Las tropas', 'Ejército de EE. UU.  ·  Royal Marines');
}

function channel(c, t) {
  const cam = camera(671 + (t - 5.55) * 24, -714, 1.31);
  const dusk = tween(t, 6.42, 7.5) * .62;
  island(c, cam, t, { dusk });
  world(c, cam, () => {
    warship(c, { x: cam.x - 26 + Math.sin(t * 1.5) * 13, y: -509, s: 1.06, t, guns: tween(t, 5.68, 6.13) });
  });
  card(c, 'La fragata', 'Velas, vapor y cañoneras');
}

function seal(c, t) {
  const cam = camera(7, -253, 1.20);
  const stamp = tween(t, 8.44, 8.79) * (1 - tween(t, 8.98, 9.18));
  island(c, cam, t, { dusk: .45 });
  world(c, cam, () => {
    pig(c, { x: -227, y: 69, s: 1.47, t, halo: tween(t, 7.55, 7.94),
      look: t < 8.5 ? 'smug' : 'happy' });
    at(c, 12, 72, 0, 1, 1, () => {
      c.beginPath();
      c.roundRect(-68, -124, 149, 124, 9);
      ink(c, '#805454', 9);
      c.beginPath();
      c.roundRect(-84, -132, 180, 39, 10);
      ink(c, '#b17d5c', 9);
      c.beginPath();
      c.roundRect(-53, -134, 116, 22, 5);
      ink(c, CREAM, 5);
      if (t >= 8.79) {
        ell(c, 4, -122, 18, 5, -.11);
        c.fillStyle = '#b94f59';
        c.fill();
      }
    });
    kaiser(c, { x: 186, y: 70, s: 1.55, t, flip: true, nod: tween(t, 7.74, 8.46), stamp,
      point: tween(t, 9.25, 9.61) });
  });
  card(c, 'El káiser', 'Guillermo I  ·  El cerdo con halo');
}

export function create(T) {
  return {
    duration: T.duration,
    shots: [
      ['pig and potato patch', 0, starch],
      ['farmer and manager', 1.55, argument],
      ['two uniforms and cannon', 3.55, ranks],
      ['steam frigate', 5.55, channel],
      ['kaiser and angel pig', 7.55, seal],
    ],
    cues: [],
    music: { bpm: 100, sections: [{ t: 0, mood: 'walk' }] },
  };
}
