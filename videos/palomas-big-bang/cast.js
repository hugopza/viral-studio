import { W, H, CX, CY, TAU, INK, at, blob, clamp, ell, hash, ink, lerp, shadow, spline, world } from '/src/stage/engine.js';

const CREAM = '#fff5db';
const GOLD = '#ffc65e';

function stroke(c, color, width) {
  c.strokeStyle = color;
  c.lineWidth = width;
  c.lineCap = c.lineJoin = 'round';
  c.stroke();
}

function path(c, points, close = false) {
  c.beginPath();
  c.moveTo(...points[0]);
  for (const point of points.slice(1)) c.lineTo(...point);
  if (close) c.closePath();
}

function line(c, points, width, color = INK) {
  path(c, points);
  stroke(c, color, width);
}

function curve(c, start, control, end, width, color = INK) {
  c.beginPath();
  c.moveTo(...start);
  c.quadraticCurveTo(...control, ...end);
  stroke(c, color, width);
}

function paint(c, color, width) {
  if (width) ink(c, color, width);
  else {
    c.fillStyle = color;
    c.fill();
  }
}

function shape(c, points, color, width = 8) {
  path(c, points, true);
  paint(c, color, width);
}

function round(c, points, color, width = 8) {
  c.beginPath();
  blob(c, points);
  paint(c, color, width);
}

function oval(c, x, y, rx, ry, color, width = 0, rot = 0) {
  ell(c, x, y, rx, ry, rot);
  paint(c, color, width);
}

function box(c, x, y, w, h, r, color, width = 7) {
  c.beginPath();
  c.roundRect(x, y, w, h, r);
  paint(c, color, width);
}

function limb(c, points, width, color) {
  path(c, spline(points, 5));
  stroke(c, INK, width + 13);
  stroke(c, color, width);
}

function figure(c, { x = 0, y = 0, s = 1, flip = false }, draw) {
  at(c, x, y, 0, flip ? -s : s, s, draw);
}

const between = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k)];

function mix(a, b, k) {
  const channel = i => Math.round(lerp(parseInt(a.slice(i, i + 2), 16), parseInt(b.slice(i, i + 2), 16), k));
  return `rgb(${channel(1)},${channel(3)},${channel(5)})`;
}

// ---------- pigeons ----------
const GREY = { body: '#a2a3b6', belly: '#c4bfd0', wing: '#858699', bar: '#53556f', tail: '#53536f', neck: '#557f7d', sheen: '#826b96' };
const BROWN = { body: '#ad9290', belly: '#d8b8ab', wing: '#947781', bar: '#655064', tail: '#6f5261', neck: '#777984', sheen: '#a06d83' };

function twigNest(c, front) {
  if (!front) oval(c, -19, 3, 104, 24, '#8e5748', 7);
  else {
    c.beginPath();
    c.moveTo(-124, 6);
    c.quadraticCurveTo(-31, 30, 86, 5);
    c.quadraticCurveTo(57, 34, -26, 34);
    c.quadraticCurveTo(-94, 34, -124, 6);
    ink(c, '#bd8555', 7);
  }
  for (let i = 0; i < 13; i++) {
    const x = -117 + i * 15, y = (front ? 12 : -7) + hash(i + 42) * 11;
    line(c, [[x, y + 6], [x + 25, y], [x + 42, y - 10 + hash(i + 93) * 19]], 4,
      i % 3 === 0 ? '#e5aa6b' : '#6c453e');
  }
}

function pigeonWing(c, px, py, angle, scale, palette, flight, far = false) {
  at(c, px, py, angle, scale, scale, () => {
    const reach = 39 * flight;
    c.beginPath();
    c.moveTo(20, -15);
    c.bezierCurveTo(-18, -38, -88, -7, -121 - reach, 37);
    c.quadraticCurveTo(-133 - reach, 57, -107 - reach, 54);
    c.quadraticCurveTo(-113 - reach * .8, 70, -81 - reach * .67, 63);
    c.quadraticCurveTo(-83 - reach * .5, 76, -48 - reach * .42, 64);
    c.bezierCurveTo(-5, 64, 42, 18, 20, -15);
    ink(c, far ? palette.tail : palette.wing, 8);
    if (!far) {
      curve(c, [-88 - reach * .54, 15], [-71, 31], [-74 - reach * .48, 57], 12, palette.bar);
      curve(c, [-63 - reach * .35, 3], [-39, 20], [-47 - reach * .30, 56], 12, palette.bar);
      curve(c, [-28, -12], [-9, -15], [6, -6], 5, palette.belly);
    }
  });
}

function pigeonFace(c, look, peck, coo, t) {
  const smug = look === 'smug', guilty = look === 'guilty', surprise = look === 'surprised';
  const mouth = Math.max(surprise ? 10 : 0, 5 * coo * (1 + Math.sin(t * 19)), peck * 5);
  round(c, [[27, 1], [41, 5], [68, 16], [52, 23 + mouth], [36, 20], [28, 12]], '#54455c', 5);
  if (mouth > 2) curve(c, [41, 18], [49, 21 + mouth * .5], [56, 20], 4, '#df958d');
  shape(c, [[34, 3], [48, 6], [69, 16], [51, 15], [34, 15]], '#746174', 4);
  oval(c, 37, 8, 9, 6, '#f1ded6', 3, .15); // fleshy cere
  const ey = smug ? -13 : -18;
  oval(c, 15, ey, surprise ? 21 : 18, smug ? 12 : surprise ? 23 : 19, CREAM, 5, -.11);
  const gaze = guilty ? -5 : surprise ? 1 : 5;
  oval(c, 15 + gaze, ey + 1, 10, smug ? 8 : 12, '#d77c45');
  oval(c, 16 + gaze, ey + 1, surprise ? 6 : 7, smug ? 6 : 9, INK);
  oval(c, 13 + gaze, ey - 3, 3.2, 3.4, '#fffaf0');
  if (smug) curve(c, [-4, -15], [11, -23], [32, -19], 5.5);
  else if (guilty) curve(c, [-4, -33], [5, -31], [20, -40], 5.5);
  else curve(c, [-3, surprise ? -44 : -38], [8, surprise ? -51 : -45], [26, surprise ? -43 : -38], 5);
}

export function pigeon(c, o = {}) {
  const { t = 0, variant = 0, walk = 0, coo = 0, peck = 0, fly = 0, look = 'happy', nest = false } = o;
  const p = variant === 1 ? BROWN : GREY;
  const phase = t * TAU * 2.45;
  const dip = peck * (.48 + .52 * Math.cos(t * TAU * 2.8) ** 2);
  const pulse = coo * (14 + 5 * Math.sin(t * 10));
  const lift = fly * (69 + 13 * Math.sin(t * TAU * 3.1));
  const walking = walk * (1 - fly);
  const bob = -lift - 7 * walking * Math.abs(Math.sin(phase)) + dip * 11;
  const wingBeat = Math.sin(t * TAU * 4.7);
  const angle = dip * 1.07 - coo * .08;
  const hx = 30 + 47 * dip + Math.sin(phase) * walking * 7;
  const hy = -143 + 72 * dip - pulse * .27;
  const head = (x, y) => [hx + x * Math.cos(angle) - y * Math.sin(angle), hy + x * Math.sin(angle) + y * Math.cos(angle)];

  figure(c, o, () => {
    shadow(c, -16, 5, 110 - fly * 31, .23 - fly * .13);
    if (nest) twigNest(c, false);
    for (const i of [-1, 1]) {
      const step = Math.sin(phase + (i < 0 ? Math.PI : 0));
      const x = i * 23 + walking * step * 24 - fly * 20;
      const y = -walking * Math.max(0, step) * 15 + fly * (bob - 15) + (i < 0 ? -6 : 0);
      const leg = i < 0 ? '#a65764' : '#df7c7b';
      const foot = [[i * 19, -47 + bob], [x - 6, y - 18], [x, y - 5], [x + 21, y - 4]];
      line(c, foot, 13);
      line(c, foot, 6, leg);
      line(c, [[x - 5, y - 5], [x + 6, y - 1], [x + 18, y]], 7);
      line(c, [[x - 5, y - 5], [x + 6, y - 1], [x + 18, y]], 3, leg);
    }

    at(c, 0, bob, 0, 1, 1, () => {
      const tailY = -89 - 19 * dip + wingBeat * fly * 6;
      shape(c, [[-63, -87], [-160, tailY - 38], [-153, tailY - 14], [-166, tailY - 7], [-139, tailY + 13], [-72, -45]], p.tail, 8);
      line(c, [[-146, tailY - 16], [-94, -70]], 4, p.wing);
      if (fly > 0) pigeonWing(c, -38, -105, fly * (1.32 + .79 * wingBeat), .86, p, fly, true);

      function outline() {
        c.beginPath();
        c.moveTo(-87, -49);
        c.bezierCurveTo(-117, -65, -96, -110, -64, -118);
        c.bezierCurveTo(-48, -122, ...head(-44, 13), ...head(-40, -7));
        c.bezierCurveTo(...head(-48, -40), ...head(-11, -64), ...head(24, -45));
        c.bezierCurveTo(...head(43, -36), ...head(45, -15), ...head(38, 6));
        c.bezierCurveTo(...head(31, 24), 94 + pulse, -95, 92 + pulse + dip * 4, -67);
        c.bezierCurveTo(98 + pulse, -18, 36, -21, 10, -23);
        c.bezierCurveTo(-26, -20, -64, -26, -87, -49);
        c.closePath();
      }

      outline();
      paint(c, p.body, 0);
      c.save();
      outline();
      c.clip();
      round(c, [[-56, -45], [-9, -37], [42, -49], [74 + pulse, -77], [111 + pulse, -86], [123 + pulse, -22], [15, -12]], p.belly, 0);
      round(c, [head(-36, -1), head(-16, 16), head(15, 26), head(33, 17), [112 + pulse, -88], [56 + pulse, -78], [-16, -106], [-37, -121]], p.neck, 0);
      curve(c, head(-22, 16), head(-10, 39), [50 + pulse, lerp(-94, -63, dip)], 10, p.sheen);
      if (variant === 1) round(c, [head(-37, -20), head(-22, -14), head(-11, -3), head(-21, 11), head(-41, 13)], '#fff5e3', 0);
      if (variant === 0) curve(c, head(-34, -28), head(-23, -42), head(-7, -43), 5, '#c6bfca');
      c.restore();
      outline();
      stroke(c, INK, 8);

      pigeonWing(c, -15, -91, fly * (.93 + .87 * wingBeat) - dip * .07, 1, p, fly);
      at(c, hx, hy, angle, 1, 1, () => pigeonFace(c, look, dip, coo, t));
    });
    if (nest) twigNest(c, true);
  });
}

// ---------- people and props ----------
const TALL = { skin: '#f1bf97', shade: '#d58c78', hair: '#514052', shirt: '#f3e8cd', sleeve: '#daceb5', pants: '#536674', shoe: '#453241' };
const SHORT = { skin: '#cb8d66', shade: '#a45d54', hair: '#54303d', shirt: '#648e85', sleeve: '#b5c5a5', pants: '#a46c53', shoe: '#523344' };

function broomAt(c, x, y, angle, scale = 1) {
  at(c, x, y, angle, scale, scale, () => {
    line(c, [[0, -89], [0, 153]], 16);
    line(c, [[0, -89], [0, 153]], 8, '#d8a16b');
    shape(c, [[-19, 140], [20, 140], [38, 182], [30, 190], [-33, 190], [-39, 181]], '#d29d58', 6);
    box(c, -22, 138, 44, 13, 4, '#a95850', 5);
    for (let i = -2; i <= 2; i++) line(c, [[i * 8, 159], [i * 12, 185]], 3.5, '#855341');
  });
}

function handset(c, x, y) {
  at(c, x, y, .48, 1, 1, () => {
    curve(c, [-9, -32], [8, -8], [-9, 20], 23);
    curve(c, [-9, -32], [8, -8], [-9, 20], 13, '#52616a');
    box(c, -24, -45, 28, 18, 8, '#627b7c', 5);
    box(c, -25, 16, 29, 19, 8, '#627b7c', 5);
  });
}

export function crate(c, x, y, s = 1, o = {}) {
  const { open = 0 } = o;
  at(c, x, y, 0, s, s, () => {
    const frontL = [-97, -106], frontR = [70, -106], backR = [102, -130], backL = [-65, -130];
    shape(c, [frontR, backR, [102, -24], [70, 0]], '#986249', 7);
    shape(c, [frontL, frontR, [70, 0], [-97, 0]], '#cb915e', 7);
    shape(c, [frontL, backL, backR, frontR], '#664345', 5);
    const theta = open * 1.73;
    const lidL = [-65 - 32 * Math.cos(theta), -130 + 24 * Math.cos(theta) - 87 * Math.sin(theta)];
    const lidR = [lidL[0] + 167, lidL[1]];
    shape(c, [lidL, backL, backR, lidR], '#e0b07a', 7);
    line(c, [between(lidL, backL, .53), between(lidR, backR, .53)], 3, '#ad724e');
    line(c, [[-95, -67], [69, -67], [101, -91]], 4, '#85553f');
    line(c, [[-95, -31], [69, -31], [101, -55]], 4, '#85553f');
    box(c, -91, -102, 14, 99, 2, '#e6ae73', 4);
    box(c, 50, -102, 14, 99, 2, '#e6ae73', 4);
    for (const ax of [-63, -32, 0, 32]) oval(c, ax, -84, 7, 6, INK);
    for (const ax of [-84, 57]) for (const ay of [-92, -13]) oval(c, ax, ay, 2.8, 2.8, '#80504a');
    box(c, -42, -55, 71, 37, 3, CREAM, 3);
    c.font = 'bold 12px monospace';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.fillStyle = '#654750';
    c.fillText('HOLMDEL', -6, -40);
    line(c, [[-32, -30], [5, -30]], 2, '#9a7165');
  });
}

function scientistHead(c, p, short, tilt, cheer, scratch, headphones) {
  at(c, 5, -304, tilt, 1, 1, () => {
    if (headphones > 0) {
      c.save();
      c.globalAlpha *= headphones;
      oval(c, 44, -3, 12, 19, '#4b4c60', 5);
      c.restore();
    }
    const face = short
      ? [[-43, -30], [-25, -51], [21, -47], [41, -21], [45, 12], [35, 40], [13, 49], [-21, 43], [-41, 23]]
      : [[-34, -42], [-14, -53], [22, -50], [38, -27], [42, 10], [35, 41], [15, 54], [-13, 49], [-33, 31]];
    round(c, face, p.skin, 7);
    const hair = short
      ? [[-44, 2], [-52, -25], [-38, -52], [-22, -57], [1, -64], [34, -57], [41, -43], [27, -31], [7, -34], [-13, -24], [-24, -6], [-28, 15]]
      : [[-35, 8], [-43, -22], [-33, -50], [-5, -58], [24, -63], [39, -57], [33, -43], [18, -33], [-9, -35], [-20, -23], [-23, 8]];
    round(c, hair, p.hair, 7);
    curve(c, short ? [-36, -36] : [-25, -44], [-8, -53], [22, -50], 4, '#a77b7b');
    oval(c, -27, 8, 10, 14, p.skin, 5, -.11);
    curve(c, [-30, 7], [-25, 1], [-22, 10], 3, p.shade);
    const eyeY = -7 - scratch * 2;
    for (const x of [6, 32]) {
      if (cheer > .65) curve(c, [x - 6, eyeY + 1], [x, eyeY - 9], [x + 6, eyeY + 1], 4.5);
      else {
        oval(c, x, eyeY, 8, 10, CREAM, short ? 3.5 : 0);
        oval(c, x + 2, eyeY + 1, 3.8, 6, INK);
      }
    }
    if (!short) {
      line(c, [[-19, -10], [-7, -9]], 4.5);
      line(c, [[17, -8], [22, -8]], 4.5);
      for (const x of [5, 33]) {
        c.beginPath();
        c.roundRect(x - 11, -20, 22, 23, 6);
        stroke(c, INK, 4.3);
      }
    } else {
      curve(c, [-1, -22], [8, -26 - 5 * scratch], [15, -20], 4.5);
      curve(c, [26, -21], [33, -25], [39, -21], 4);
    }
    c.beginPath();
    c.moveTo(30, 0);
    c.quadraticCurveTo(51, 9, 43, 16);
    c.quadraticCurveTo(39, 20, 33, 17);
    stroke(c, INK, 4.3);
    oval(c, 2, 20, 9, 5, p.shade);
    if (cheer > .12) {
      round(c, [[7, 27], [20, 30], [35, 25], [29, 33 + 10 * cheer], [17, 36 + 9 * cheer], [8, 34]], '#673648', 4);
      curve(c, [12, 30], [24, 34], [32, 28], 3, CREAM);
    } else if (scratch > .4) curve(c, [12, 33], [21, 25], [32, 29], 4.5);
    else curve(c, [10, 29], [23, 38], [33, 26], 4.5);

    if (headphones > 0) {
      c.save();
      c.globalAlpha *= headphones;
      curve(c, [-39, -9], [-55, -92], [35, -53], 13);
      curve(c, [-39, -9], [-55, -92], [35, -53], 6, '#75818b');
      box(c, -48, -12, 29, 39, 10, '#547478', 6);
      box(c, -48, -5, 11, 25, 4, GOLD, 0);
      c.restore();
    }
  });
}

export function scientist(c, o = {}) {
  const { t = 0, variant = 0, walk = 0, scrub = 0, headphones = 0, scratch = 0, cheer = 0, prop = 'broom', hold = o.prop ? 1 : 0 } = o;
  const short = variant === 1, p = short ? SHORT : TALL;
  const phase = t * TAU * 1.65;
  const step = Math.sin(phase);
  const bounce = -walk * Math.abs(step) * 7 - cheer * Math.max(0, Math.sin(t * 11)) * 12;
  const torsoY = (short ? 13 : -18) + bounce;
  const broom = Math.max(scrub, prop === 'broom' ? hold : 0);
  const broomAngle = -.37 + scrub * Math.sin(t * 13) * .32;
  const broomGrip = [77 + scrub * Math.sin(t * 13) * 21, -169 + scrub * Math.cos(t * 13) * 8];
  const otherGrip = [broomGrip[0] - Math.sin(broomAngle) * 46, broomGrip[1] + Math.cos(broomAngle) * 46];
  const pose = side => {
    const i = side === 1 ? 0 : 1;
    const k = side * step * walk;
    let e = [side * 48 - k * 12, -195], h = [side * 52 - k * 24, -154 - Math.abs(k) * 9];
    const aim = (targetE, targetH, weight) => {
      e = between(e, targetE, weight);
      h = between(h, targetH, weight);
    };
    aim([[68, -224], [-66, -207]][i], [broomGrip, otherGrip][i], broom);
    if (prop === 'crate') aim([[78, -200], [-42, -174]][i], [[145, -171], [21, -171]][i], hold);
    if (prop === 'phone') aim([72, -218], [40, -295], hold * (1 - i));
    aim([side * 80, -251], [side * 96, -318 + 6 * Math.sin(t * 11 + i)], cheer);
    aim([73, -260], [35 + Math.sin(t * 18) * 6, -335], scratch * (1 - i));
    return [e, h];
  };

  figure(c, o, () => {
    shadow(c, 5, 1, 78, .23);
    for (const side of [-1, 1]) {
      const stride = side * step * walk, fx = side * 24 + stride * 35;
      const fy = -Math.max(0, stride) * 22 + Math.min(0, bounce * cheer);
      limb(c, [[side * 22, -149 + torsoY], [lerp(side * 24, fx, .50), -78 + torsoY * .38], [fx, fy - 16]], short ? 30 : 27, p.pants);
      round(c, [[fx - 16, fy - 17], [fx + 12, fy - 17], [fx + 29, fy - 8], [fx + 27, fy], [fx - 17, fy], [fx - 21, fy - 6]], p.shoe, 6);
    }

    at(c, 0, torsoY, 0, 1, 1, () => {
      const drawArm = (side, [elbow, hand]) => {
        const shoulder = [side * 39, -244];
        const cuff = between(elbow, hand, short ? .20 : .70);
        limb(c, [shoulder, elbow, cuff], short ? 26 : 24, p.shirt);
        limb(c, [cuff, between(cuff, hand, .55), hand], 17, p.skin);
        limb(c, [between(elbow, cuff, .8), cuff], short ? 26 : 22, p.sleeve);
      };
      const back = pose(-1), front = pose(1);
      drawArm(-1, back);
      box(c, -13, -271, 32, 32, 7, p.shade, 6);
      round(c, [[-50, -245], [-33, -261], [21, -261], [47, -247], [44, -203], [47, -144], [-43, -144], [-47, -185]], p.shirt, 8);
      box(c, -44, -153, 89, 15, 5, p.pants, 6);
      box(c, -4, -152, 17, 12, 3, short ? '#b89674' : '#987b6d', 3);
      shape(c, [[-25, -263], [3, -246], [-12, -225], [-37, -254]], short ? '#98b5a2' : '#fff5db', 5);
      shape(c, [[19, -262], [33, -252], [20, -227], [3, -246]], short ? '#98b5a2' : '#fff5db', 5);
      if (short) {
        line(c, [[4, -231], [3, -160]], 3, '#476865');
        for (const y of [-215, -192, -169]) oval(c, 7, y, 3.2, 3.2, CREAM);
        box(c, 21, -211, 20, 22, 3, '#83a395', 3);
      } else {
        shape(c, [[4, -237], [15, -233], [23, -175], [13, -164], [4, -174]], '#95515d', 5);
        shape(c, [[-1, -245], [15, -245], [19, -235], [10, -228], [1, -234]], '#b3676a', 4);
      }
      scientistHead(c, p, short, -.11 * cheer - .15 * scratch + step * walk * .04, cheer, scratch, headphones);

      if (broom > 0) broomAt(c, ...front[1], broomAngle, lerp(.55, 1, broom));
      if (hold > 0 && prop === 'crate') crate(c, front[1][0] - 62 * hold, front[1][1] + 56 * hold, .65 * hold);
      if (hold > 0 && prop === 'phone') handset(c, ...front[1]);
      if (broom > 0 || (hold > 0 && prop === 'crate')) oval(c, ...back[1], 12, 11, p.skin, 5);
      else if (back[1][0] < -47) oval(c, ...back[1], 12, 11, p.skin, 5);
      drawArm(1, front);
      oval(c, ...front[1], 12, 11, p.skin, 5);
      if (cheer > .3) curve(c, [front[1][0] - 4, front[1][1] - 2], [front[1][0] + 3, front[1][1] - 4], [front[1][0] + 5, front[1][1] + 1], 3, p.shade);
    });
  });
}

// ---------- Holmdel horn ----------
const METAL = ['#e1e3d9', '#b7c3ba', '#879e9e', '#506776', '#304858'];

function seam(c, a, b, count = 6, color = '#738986') {
  line(c, [a, b], 3.5, color);
  for (let i = 1; i <= count; i++) {
    const [x, y] = between(a, b, i / (count + 1));
    oval(c, x, y, 3.2, 3.2, color);
    oval(c, x - .7, y - 1, 1.4, 1.4, '#e0e0cb');
  }
}

function cabin(c, throat) {
  at(c, throat[0] - 16, throat[1] + 47, 0, 1, 1, () => {
    line(c, [[-116, 22], [-116, 106], [-20, 25], [-20, 103]], 15);
    line(c, [[-116, 22], [-116, 106], [-20, 25], [-20, 103]], 8, METAL[3]);
    shape(c, [[-126, -104], [-77, -132], [32, -132], [-13, -104]], METAL[0], 7);
    shape(c, [[-13, -104], [32, -132], [32, -4], [-13, 30]], METAL[2], 7);
    box(c, -126, -104, 113, 134, 3, '#d6d3b9', 7);
    for (let x = -115; x <= -22; x += 9) line(c, [[x, -98], [x, 24]], 2, '#a5aa98');
    box(c, -112, -77, 69, 43, 3, '#577583', 5);
    shape(c, [[-108, -73], [-73, -73], [-91, -38], [-108, -38]], '#92b2ad', 0);
    line(c, [[-77, -76], [-77, -35]], 5);
    box(c, -94, -21, 64, 51, 2, '#bec2ab', 4);
    oval(c, -40, 4, 4, 4, INK);
  });
}

function droppings(c, a, b, d, e, dirt, height = 1) {
  for (let i = 0; i < 13; i++) {
    const reach = hash(i * 5 + 6), spread = hash(i * 5 + 18);
    const center = between(between(a, b, .24 + reach * .64), between(d, e, .24 + reach * .64), .12 + spread * .72);
    const size = clamp(dirt * 2.7 - hash(i * 5 + 27) * 1.6) * (8 + hash(i + 83) * 17) * lerp(.5, 1, reach);
    if (size < .5) continue;
    const [x, y] = center;
    const sy = size * height;
    round(c, [[x - size, y + sy * .2], [x - size * .5, y - sy * .32], [x - size * .35, y - sy],
      [x + size * .17, y - sy * .59], [x + size * .92, y - sy * .25], [x + size * .63, y + sy * .28],
      [x + size * .78, y + sy * .87], [x, y + sy * .61], [x - size * .54, y + sy * .69]], '#fbefcf', 0);
    oval(c, x + size * 1.18, y - sy * .65, size * .16, sy * .19, '#fff8e4');
  }
}

// Local origin is the center of the rail bed at ground level. Full opening
// exposes the near wall for staging, while the roof and square rim stay in place.
export function hornAntenna(c, o = {}) {
  const { t = 0, rot = 0, open = 0, dirt = 0, glow = 0 } = o;
  const turn = clamp(rot);
  const mouth = [[123, -552], [386, -645], [420, -315], [145, -224]];
  const turned = [[73, -583], [409, -626], [426, -300], [88, -254]];
  const [ul, ur, lr, ll] = mouth.map((p, i) => between(p, turned[i], turn));
  const [au, bu, bd, ad] = [[-270 + 52 * turn, -298], [-245 + 52 * turn, -310], [-239 + 52 * turn, -249], [-270 + 52 * turn, -235]];
  const hoopX = 53 - turn * 18;

  figure(c, o, () => {
    shadow(c, -21, 5, 437, .22);
    oval(c, -20, -19, 424, 72, '#9c9b8b', 8);
    oval(c, -20, -30, 424, 68, '#d4c8ad', 7);
    for (let i = 0; i < 20; i++) {
      const a = i * TAU / 20;
      line(c, [[-20 + 392 * Math.cos(a), -30 + 54 * Math.sin(a)], [-20 + 414 * Math.cos(a), -30 + 65 * Math.sin(a)]], 7, '#847872');
    }
    ell(c, -20, -30, 403, 59);
    stroke(c, METAL[4], 6);
    oval(c, -17, -45, 349, 47, '#839298', 7);
    oval(c, -17, -53, 349, 40, '#b0b7ad', 7);

    const cabinFoot = -371 + 53 * turn;
    shape(c, [[cabinFoot, -73], [315, -73], [297, -41], [cabinFoot + 11, -40]], METAL[3], 8);
    for (let i = 0; i < 4; i++) {
      const x = lerp(cabinFoot + 23, 163, i / 3);
      line(c, [[x, -69], [x + 25, -146], [x + 95, -67]], 19);
      line(c, [[x, -69], [x + 25, -146], [x + 95, -67]], 10, METAL[2]);
    }
    shape(c, [[cabinFoot - 12, -153], [257, -153], [239, -125], [cabinFoot, -126]], METAL[2], 8);
    line(c, [[hoopX - 101, -238], [hoopX + 116, -145]], 15);
    line(c, [[hoopX - 101, -238], [hoopX + 116, -145]], 8, METAL[2]);
    ell(c, hoopX + 27, -243, 136, 158, -.23);
    stroke(c, INK, 22);
    stroke(c, METAL[2], 14);
    for (const x of [hoopX - 79, hoopX + 106]) {
      oval(c, x, -104, 29, 25, METAL[3], 8);
      oval(c, x, -104, 10, 9, METAL[1], 4);
    }
    cabin(c, au);

    // Outside top and far wall, then the open planes leading back to the throat.
    shape(c, [au, bu, ur, ul], METAL[0], 8);
    shape(c, [bu, ur, lr, bd], METAL[2], 7);
    for (const k of [.29, .57, .81]) seam(c, between(au, ul, k), between(bu, ur, k), 5, '#a0aaa2');
    const center = [ul, ur, lr, ll].reduce(([x, y], p) => [x + p[0] / 4, y + p[1] / 4], [0, 0]);
    const [iu, iv, iw, iz] = [ul, ur, lr, ll].map(p => between(p, center, .085));
    const well = [iu, iv, iw, iz];
    const [su, sv, sw, sz] = [au, bu, bd, ad].map((p, i) => between(p, well[i], lerp(.56, .10, open)));
    const ridge = between(ad, ll, .16);
    const ridgeTop = between(au, ul, .16);

    shape(c, [su, sv, sw, sz], '#243541', 6);
    shape(c, [su, sv, iv, iu], '#718a8e', 4);
    shape(c, [sv, sw, iw, iv], '#435d6b', 4);
    shape(c, [sz, sw, iw, iz], '#acb9a8', 4);
    for (const k of [.36, .69]) {
      seam(c, between(sv, iv, k), between(sw, iw, k), 6, '#819896');
      seam(c, between(sz, iz, k), between(sw, iw, k), 5, '#7b9390');
    }
    if (dirt > 0) {
      c.save();
      path(c, [sv, sw, iw, iv], true);
      c.clip();
      droppings(c, sv, iv, sw, iw, dirt * .8, 1.13);
      c.restore();
      c.save();
      path(c, [sz, sw, iw, iz], true);
      c.clip();
      droppings(c, sz, iz, sw, iw, dirt, .53);
      c.restore();
    }

    // Slide the opaque near panel below the sill to reveal the throat in profile.
    const cut = between(ul, ll, open * .94);
    const backCut = between(ridgeTop, ridge, open * .70);
    shape(c, [au, ridgeTop, backCut, cut, ll, ad], METAL[1], 7);
    for (const k of [.28, .56, .81]) {
      seam(c, between(backCut, cut, k), between(ad, ll, lerp(.16, 1, k)), open > .72 ? 3 : 6);
    }
    line(c, [au, ridgeTop, backCut, cut], 4.5, open > .01 ? '#ede8cc' : '#cdd5c9');

    for (const [a, b, i, j, color] of [[ul, ur, iu, iv, METAL[0]], [ur, lr, iv, iw, METAL[1]],
      [lr, ll, iw, iz, METAL[2]], [ll, ul, iz, iu, METAL[1]]]) {
      shape(c, [a, b, j, i], color, 5);
      const edgeA = between(a, i, .43), edgeB = between(b, j, .43);
      for (let n = 1; n <= 6; n++) oval(c, ...between(edgeA, edgeB, n / 7), 2.7, 2.7, METAL[3]);
    }
    // The near edge of the elevation wheel sits above the rollers.
    c.beginPath();
    c.ellipse(hoopX + 27, -243, 136, 158, -.23, 1.2, 2.43);
    stroke(c, INK, 17);
    stroke(c, METAL[2], 10);

    for (let i = 0; glow > 0 && i < 3; i++) {
      const phase = ((t * .57 + i / 3) % 1 + 1) % 1;
      const alpha = clamp(glow) * Math.sin(phase * Math.PI) * .67;
      const dx = (34 + 184 * phase) * lerp(1, .84, turn), dy = -27 - 118 * phase;
      const ring = [ul, ur, lr, ll].map(p => [p[0] + dx, p[1] + dy]);
      c.beginPath();
      c.moveTo(...between(ring[0], ring[1], .45));
      c.quadraticCurveTo(...ring[1], ...between(ring[1], ring[2], .49));
      c.quadraticCurveTo(...ring[2], ...between(ring[2], ring[3], .37));
      stroke(c, `rgba(255,244,191,${alpha})`, 5 + 2 * phase);
    }
  });
}

// ---------- receiver ----------
function dial(c, x, y, r, value) {
  oval(c, x, y, r, r, '#415063', 5);
  const angle = lerp(-2.61, -.52, value);
  for (let i = 0; i < 7; i++) {
    const a = lerp(-2.61, -.52, i / 6);
    line(c, [[x + Math.cos(a) * (r + 6), y + Math.sin(a) * (r + 6)],
      [x + Math.cos(a) * (r + 10), y + Math.sin(a) * (r + 10)]], 2.8, METAL[4]);
  }
  line(c, [[x, y], [x + Math.cos(angle) * r * .74, y + Math.sin(angle) * r * .74]], 3.8, CREAM);
}

export function receiver(c, o = {}) {
  const { t = 0, hiss = 0 } = o;
  figure(c, o, () => {
    shadow(c, 9, 3, 155, .25);
    box(c, -121, -17, 40, 17, 4, '#514758', 5);
    box(c, 78, -17, 40, 17, 4, '#514758', 5);
    shape(c, [[-136, -409], [-97, -435], [151, -435], [116, -409]], '#b6b9a2', 7);
    shape(c, [[116, -409], [151, -435], [151, -36], [116, -9]], '#657677', 7);
    box(c, -136, -409, 252, 400, 8, '#424e5b', 8);
    for (let i = 0; i < 6; i++) line(c, [[126, -359 + 12 * i], [143, -371 + 12 * i]], 3.8, '#394b58');

    box(c, -123, -396, 226, 95, 4, '#c6c6af', 5);
    box(c, -105, -379, 71, 57, 6, '#526573', 5);
    c.beginPath();
    c.moveTo(-97, -331);
    c.quadraticCurveTo(-70, -407, -42, -331);
    c.closePath();
    ink(c, '#e8d7a1', 3);
    const meter = .5 + hiss * (.19 * Math.sin(t * 19) + .13 * Math.sin(t * 31 + 1));
    line(c, [[-69, -332], [lerp(-90, -49, meter), -354]], 2.8, '#a54852');
    for (let i = 0; i < 3; i++) dial(c, -11 + i * 41, -345, i === 1 ? 14 : 11, .33 + i * .12);
    oval(c, 83, -380, 6, 6, mix('#90605b', '#ffbc68', hiss), 3);

    box(c, -123, -294, 226, 140, 4, '#b0b8a7', 5);
    box(c, -106, -279, 188, 94, 4, '#464c60', 4);
    box(c, -97, -271, 169, 79, 2, '#fff0d3', 0);
    c.save();
    c.beginPath();
    c.rect(-97, -271, 169, 79);
    c.clip();
    for (let i = 0; i < 15; i++) {
      const x = -102 + i * 13 - (t * 29 % 13 + 13) % 13;
      line(c, [[x, -271], [x, -192]], 1.4, '#e2c3ab');
    }
    for (let y = -260; y <= -201; y += 14) line(c, [[-97, y], [72, y]], 1.4, '#e2c3ab');
    const plotY = (x, at) => -230 + Math.sin(x * .5 + at * 11) * 1.6 + hiss * (
      Math.sin(x * 1.21 + at * 35) * 10 + Math.sin(x * .41 + at * 12) * 8 + Math.sin(x * .23 + at * 7) * 7);
    const trace = [];
    for (let x = -97; x < 56; x += 2) trace.push([x, plotY(x, t)]);
    trace.push([56, plotY(56, t)]);
    line(c, trace, 3.4, '#a54e5e');
    line(c, [[77, -252], [56, plotY(56, t)]], 4.5, '#465361');
    c.restore();
    line(c, [[-30, -168], [20, -168]], 5, METAL[4]);

    box(c, -123, -147, 226, 122, 4, '#c6c6af', 5);
    box(c, -103, -131, 135, 88, 8, '#53616a', 5);
    for (let i = 0; i < 6; i++) line(c, [[-91, -119 + i * 12], [20, -119 + i * 12]], 4, '#303e4d');
    dial(c, 66, -94, 17, .7);
    oval(c, 66, -57, 5, 5, '#ca7b62', 3);
    for (const y of [-387, -285, -139, -34]) for (const x of [-116, 95]) oval(c, x, y, 2.8, 2.8, '#647275');
  });
}

export function medal(c, x, y, s = 1, t = 0) {
  at(c, x, y, .085 * Math.sin(t * 2.6), s, s, () => {
    shape(c, [[-68, -224], [-14, -224], [30, -76], [-9, -53]], '#ab4b64', 7);
    shape(c, [[16, -224], [72, -224], [18, -52], [-23, -73]], '#576f86', 7);
    line(c, [[27, -219], [-16, -81]], 6, '#e2bb8a');
    line(c, [[62, -217], [17, -77]], 6, '#e2bb8a');
    oval(c, 0, -72, 17, 22, '#bc7646', 6);
    oval(c, 0, -73, 7, 11, '#6d4653', 3);
    oval(c, 5, 3, 71, 70, '#ae653e', 8);
    oval(c, 0, -2, 69, 69, GOLD, 7);
    oval(c, 0, -2, 56, 56, '#e7a850', 4);
    oval(c, -1, -3, 51, 51, '#f3bb5c');
    const star = Array.from({ length: 8 }, (_, i) => {
      const a = i * Math.PI / 4, r = i % 2 ? 9 : 26;
      return [Math.sin(a) * r, -10 - Math.cos(a) * r];
    });
    shape(c, star, '#ffe49a', 4);
    for (const side of [-1, 1]) {
      curve(c, [side * 7, 38], [side * 32, 29], [side * 37, 3], 3.4, '#9e6543');
      for (let i = 0; i < 4; i++) oval(c, side * (18 + i * 6), 29 - i * 7, 4.8, 8, '#c38343', 0, -side * (.92 - .19 * i));
    }
    curve(c, [-56, -23], [-46, -48], [-20, -56], 5, '#ffefab');
    const k = .50 + .50 * Math.sin(t * 4);
    const px = 47 + 12 * k, py = -39 - k * 15;
    const r = 11 * k;
    if (r > .5) shape(c, [[px, py - r], [px + r * .2, py - r * .2], [px + r, py], [px + r * .2, py + r * .2],
      [px, py + r], [px - r * .2, py + r * .2], [px - r, py], [px - r * .2, py - r * .2]], '#fff8d3', 0);
  });
}

export function universe(c, t = 0, o = {}) {
  const k = clamp(o.k ?? 0);
  c.save();
  const sky = c.createLinearGradient(0, 0, W * .7, H);
  sky.addColorStop(0, mix('#a04458', '#101c3a', k));
  sky.addColorStop(.4, mix('#e36147', '#253455', k));
  sky.addColorStop(1, mix('#8b314b', '#13152e', k));
  c.fillStyle = sky;
  c.fillRect(0, 0, W, H);

  for (let i = 0; i < 45; i++) {
    const x = W * hash(i * 3 + 39) + Math.sin(t * .41 + i) * 22;
    const y = H * hash(i * 3 + 80) + Math.cos(t * .33 + i) * 18;
    const radius = (185 + 296 * hash(i * 3 + 91)) * lerp(.75, 1.35, k);
    const hot = i % 4 === 0 ? '#fff1aa' : i % 3 === 0 ? '#ffb65c' : '#f9834a';
    const cold = i % 4 === 0 ? '#6aa6a9' : i % 3 === 0 ? '#5d6d96' : '#55517c';
    const fog = c.createRadialGradient(x, y, 0, x, y, radius);
    fog.addColorStop(0, mix(hot, cold, k));
    fog.addColorStop(1, 'transparent');
    c.globalAlpha = lerp(.45, .16, k);
    c.fillStyle = fog;
    c.fillRect(x - radius, y - radius, radius * 2, radius * 2);
  }

  const wavelength = lerp(87, 510, k);
  const spacing = lerp(49, 210, k);
  for (let i = -10; i < 22; i++) {
    const y = CY + i * spacing;
    if (y < -250 || y > H + 250) continue;
    c.beginPath();
    for (let x = -12; x < W + 24; x += 9) {
      const yy = y + x * -.25 + Math.sin(x * TAU / wavelength + i * .44 - t * 1.43) * lerp(17, 45, k);
      if (x === -12) c.moveTo(x, yy);
      else c.lineTo(x, yy);
    }
    c.globalAlpha = (.4 + .6 * hash(i * 7 + 4)) * lerp(.35, .29, k);
    stroke(c, mix('#ffe2a1', '#86c6d1', k), lerp(2.5, 3.7, k));
  }
  c.restore();
}

// ---------- Crawford Hill ----------
function cloud(c, x, y, s, color) {
  at(c, x, y, 0, s, s, () => {
    c.beginPath();
    c.moveTo(-105, 18);
    c.bezierCurveTo(-113, 1, -89, -12, -66, -10);
    c.bezierCurveTo(-59, -35, -29, -41, -4, -26);
    c.bezierCurveTo(13, -60, 68, -47, 76, -15);
    c.bezierCurveTo(120, -18, 139, 4, 127, 17);
    c.bezierCurveTo(100, 34, -73, 35, -105, 18);
    c.closePath();
    paint(c, color, 0);
  });
}

function tree(c, x, y, s, night, seed, far = false) {
  at(c, x, y, 0, s, s, () => {
    const foot = mix('#745a53', '#3e425f', night);
    const edge = far ? mix('#638579', '#303c56', night) : mix('#53634f', '#323852', night);
    const leaves = [mix('#6a8c70', '#394962', night), mix('#83a16f', '#43526d', night), mix('#a3ad76', '#4b5972', night)];
    shadow(c, 7, 2, 51, .14);
    shape(c, [[-10, 0], [-4, -93], [-33, -137], [-21, -147], [3, -120], [19, -152], [28, -146], [13, -93], [12, 0]], foot, far ? 0 : 4);
    const crown = [[-72, -110], [-96, -144], [-74, -177], [-48, -192], [-19, -220], [24, -223],
      [50, -202], [79, -187], [95, -153], [81, -115], [38, -105], [5, -91], [-31, -103]];
    const points = crown.map(([a, b], i) => [a + (hash(seed + i) - .5) * 23, b + (hash(seed + i + 71) - .5) * 29]);
    c.beginPath();
    blob(c, points);
    paint(c, leaves[0], 0);
    if (!far) stroke(c, edge, 5);
    round(c, [[-74, -145], [-50, -185], [-23, -186], [1, -211], [42, -204], [69, -180], [69, -155],
      [35, -160], [8, -144], [-27, -158], [-50, -138]], leaves[1], 0);
    curve(c, [-15, -189], [1, -203], [24, -198], 5, leaves[2]);
  });
}

export function holmdel(c, cam, t = 0, o = {}) {
  const night = clamp(o.night ?? 0);
  c.save();
  const sky = c.createLinearGradient(0, 0, 0, H * .64);
  sky.addColorStop(0, mix('#7fb7c1', '#222846', night));
  sky.addColorStop(1, mix('#f1e4b7', '#586883', night));
  c.fillStyle = sky;
  c.fillRect(0, 0, W, H);

  const sunX = 860 - cam.x * .065, sunY = 419 - cam.y * .08;
  oval(c, sunX, sunY, 111, 111, mix('#a6c2b5', '#394661', night));
  oval(c, sunX, sunY, 91, 91, mix('#f3d996', '#c4cbd2', night));
  for (let i = 0; i < 6; i++) {
    const x = -88 + i * 249 - cam.x * .087 + Math.sin(t * .26 + i) * 24;
    const y = 266 + hash(i * 7 + 1) * 374 - cam.y * .14;
    cloud(c, x, y, .6 + hash(i + 72) * .68, mix('#f0ebce', '#59627a', night));
  }

  const distant = { x: cam.x * .34, y: cam.y * .40, z: lerp(1, cam.z, .35) };
  world(c, distant, () => {
    const reach = 4000 + Math.abs(cam.x);
    c.beginPath();
    c.moveTo(-reach, -268);
    c.bezierCurveTo(-780, -237, -641, -520, -376, -390);
    c.bezierCurveTo(-84, -262, 160, -454, 433, -419);
    c.bezierCurveTo(697, -384, 825, -247, reach, -383);
    c.lineTo(reach, 3300);
    c.lineTo(-reach, 3300);
    c.closePath();
    paint(c, mix('#9bab89', '#515d73', night), 0);
    for (let i = 0; i < 19; i++) {
      const x = -1410 + i * 153;
      const y = -253 + Math.cos(i * .49) * 48 + hash(i + 51) * 54;
      tree(c, x, y, .24 + hash(i + 82) * .22, night, 74 + 6 * i, true);
    }
  });

  world(c, cam, () => {
    const reach = 4200 + Math.abs(cam.x);
    c.beginPath();
    c.moveTo(-reach, -88);
    c.bezierCurveTo(-710, -19, -481, -130, -159, -142);
    c.bezierCurveTo(283, -185, 460, -69, reach, -124);
    c.lineTo(reach, 3800);
    c.lineTo(-reach, 3800);
    c.closePath();
    paint(c, mix('#acb57b', '#4b5864', night), 0);
    c.beginPath();
    c.moveTo(-reach, 277);
    c.bezierCurveTo(-830, 420, -558, 274, -223, 260);
    c.bezierCurveTo(155, 227, 588, 432, reach, 346);
    c.lineTo(reach, 3800);
    c.lineTo(-reach, 3800);
    c.closePath();
    paint(c, mix('#a0a972', '#424f5d', night), 0);

    // Narrow road at the crest, widening as it curves down the hill.
    c.beginPath();
    c.moveTo(642, -112);
    c.bezierCurveTo(493, -19, 551, 64, 359, 119);
    c.bezierCurveTo(81, 209, -346, 259, -549, 458);
    c.bezierCurveTo(-720, 612, -694, 811, -798, 1360);
    c.lineTo(-524, 1360);
    c.bezierCurveTo(-455, 877, -536, 691, -386, 534);
    c.bezierCurveTo(-186, 337, 114, 266, 399, 149);
    c.bezierCurveTo(602, 69, 532, -18, 665, -112);
    c.closePath();
    paint(c, mix('#cebd99', '#726b73', night), 0);
    curve(c, [-467, 560], [-382, 450], [-295, 409], 5, mix('#e0cba2', '#8a7a7b', night));
    for (let i = 0; i < 115; i++) {
      const x = lerp(-1950, 1750, hash(i * 3 + 138));
      const y = lerp(-60, 1250, hash(i * 3 + 290));
      const width = 4 + hash(i * 3 + 24) * 9;
      if ((x > -385 && x < 670 && y < 510) || (x > -820 && x < -370 && y > 320)) continue;
      line(c, [[x - width, y - 4], [x, y], [x + width * .7, y - width]], 2.5, mix('#87945f', '#374c56', night));
      if (i % 7 === 0) oval(c, x + width, y - 10, 2.8, 3.4, mix('#e9d297', '#7b7f81', night));
    }
    for (const [x, y, s, seed] of [[-528, -53, .9, 11], [-388, -98, .62, 96], [532, -83, .74, 44], [689, -48, .97, 63], [1020, 160, 1.15, 125]]) {
      tree(c, x, y, s, night, seed);
    }
  });
  c.restore();
}
