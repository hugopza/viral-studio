import { W, H, CX, at, camera, ink, lerp, text, tween, world } from '/src/stage/engine.js';
import { crate, holmdel, hornAntenna, medal, pigeon, receiver, scientist, universe } from '/videos/palomas-big-bang/cast.js';

const CREAM = '#fff3d4';
const GOLD = '#ffcb68';

function card(c, title, caption) {
  text(c, 'LAS PALOMAS QUE OYERON EL BIG BANG', CX, 161, 41, { fill: CREAM, lw: 10 });
  text(c, title, CX, 276, 100, { fill: GOLD, lw: 18, rot: -.025 });
  if (caption) text(c, caption, CX, 1658, 48, { fill: CREAM, lw: 12 });
}

function hilltop(c, t) {
  const cam = camera(0, -235, 1.01);
  holmdel(c, cam, t);
  world(c, cam, () => {
    hornAntenna(c, { x: -18, y: 1, s: .97, t, rot: tween(t, .35, 1.37), glow: .65 });
    scientist(c, { x: -227 + 49 * tween(t, 0, 1.35), y: 195, s: .4, t, walk: .78 });
    scientist(c, { x: -96, y: 195, s: .4, t, variant: 1, flip: true, scratch: .62 });
    pigeon(c, { x: 122, y: 234, s: .4, t, walk: 1 });
    pigeon(c, { x: 229, y: 235, s: .4, t, variant: 1, flip: true, look: 'smug' });
  });
  card(c, 'La antena', 'Holmdel, Nueva Jersey · 1964');
}

function birds(c, t) {
  const cam = camera(0, -218, 1.03);
  const takeoff = tween(t, 2.26, 2.64) * (1 - tween(t, 3.04, 3.4));
  const peck = tween(t, 2.3, 2.72) * (1 - tween(t, 3.18, 3.42));
  holmdel(c, cam, t);
  world(c, cam, () => {
    pigeon(c, { x: -182, y: 78, s: 1.91, t, look: takeoff > .2 ? 'surprised' : 'happy', coo: .86,
      fly: takeoff, walk: (1 - tween(t, 1.6, 1.98)) * .7 });
    pigeon(c, { x: 194, y: 149, s: 1.79, t, variant: 1, flip: true, nest: true,
      look: peck > .5 ? 'guilty' : 'smug', coo: .25, peck });
  });
  card(c, 'Las palomas', 'Arrullo, picoteo y vuelo');
}

function inside(c, t) {
  const cam = camera(-20, -274, 1.02);
  const open = .84 + .16 * tween(t, 3.46, 4.03);
  holmdel(c, cam, t);
  world(c, cam, () => {
    hornAntenna(c, { x: -46, y: 31, s: 1.04, t, rot: .16, open, dirt: 1 });
    pigeon(c, { x: 10, y: -230, s: .47, t, nest: true, look: 'guilty' });
    pigeon(c, { x: 119, y: -245, s: .42, t, variant: 1, flip: true, look: 'surprised' });
    scientist(c, { x: -150, y: 302, t, s: .86, scratch: 1 });
    const carry = tween(t, 4.30, 4.78);
    scientist(c, { x: 191 - carry * 51, y: 294, t, s: .79, variant: 1, flip: true, prop: 'crate',
      hold: 1, walk: 1 - tween(t, 4.72, 5.18) });
    crate(c, 286, 323, .79, { open: .83 * tween(t, 3.52, 4.03) });
  });
  card(c, 'Dentro de la antena', 'Nido, manchas y caja de transporte');
}

function listening(c, t) {
  const cam = camera(0, -208, 1.11);
  c.fillStyle = '#b7c3b0';
  c.fillRect(0, 0, W, H);
  c.fillStyle = '#a4b09d';
  c.fillRect(0, 318, W, 787);
  c.fillStyle = '#89988e';
  c.fillRect(0, 1097, W, 11);
  c.fillStyle = '#c9bea5';
  c.fillRect(0, 1108, W, 812);
  const phone = t >= 6.42;
  world(c, cam, () => {
    at(c, -125, -156, 0, 1, 1, () => {
      c.beginPath();
      c.roundRect(-330, -302, 345, 214, 9);
      ink(c, '#7b8e88', 7);
      c.beginPath();
      c.rect(-314, -285, 313, 179);
      ink(c, '#d4ddbf', 5);
      c.beginPath();
      c.moveTo(-314, -127);
      c.quadraticCurveTo(-232, -188, -148, -157);
      c.quadraticCurveTo(-86, -143, -1, -190);
      c.lineTo(-1, -106);
      c.lineTo(-314, -106);
      c.closePath();
      c.fillStyle = '#96a988';
      c.fill();
    });
    receiver(c, { x: 121, y: 34, s: 1.33, t, hiss: .92 });
    scientist(c, { x: -230, y: 114, s: 1.46, t, headphones: phone ? 0 : 1,
      prop: phone ? 'phone' : 'broom', hold: phone ? 1 : 0 });
    scientist(c, { x: 283, y: 333, s: 1.04, t, variant: 1, flip: true, scrub: .87 });
  });
  card(c, 'El siseo', 'Receptor, auriculares y escoba');
}

function expansion(c, t) {
  const k = tween(t, 7.05, 7.83);
  universe(c, t, { k });
  card(c, 'La luz se estira', 'Del universo joven a las microondas');
}

function prize(c, t) {
  const cam = camera(0, -192, 1.02);
  holmdel(c, cam, t, { night: .93 });
  world(c, cam, () => {
    scientist(c, { x: -248, y: 270, s: .98, t, cheer: .9 });
    scientist(c, { x: 251, y: 270, s: 1.02, t, variant: 1, flip: true, cheer: .9 });
    pigeon(c, { x: -71, y: 315, s: .62, t, look: 'smug', coo: 1 });
    pigeon(c, { x: 81, y: 316, s: .61, t, variant: 1, flip: true, look: 'happy', coo: .8 });
  });
  medal(c, CX, lerp(816, 856, tween(t, 7.85, 8.29)), 2.06, t);
  card(c, 'El premio', '1978');
}

export function create(T) {
  return {
    duration: T.duration,
    shots: [
      ['hilltop and rotating horn', 0, hilltop],
      ['pigeon walk, coo, peck and flight', 1.55, birds],
      ['horn cutaway and pigeon crate', 3.45, inside],
      ['receiver, headphones and cleaning', 5.30, listening],
      ['expanding waves', 7.05, expansion],
      ['medal and night celebration', 7.85, prize],
    ],
    cues: [],
    music: { bpm: 100, sections: [{ t: 0, mood: 'walk' }] },
  };
}
