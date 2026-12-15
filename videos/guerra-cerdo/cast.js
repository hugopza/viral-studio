import { W, H, CX, CY, TAU, INK, at, blob, clamp, ease, ell, hash, ink, lerp, shadow, spline, world } from '/src/stage/engine.js';

const CREAM = '#fff5db';
const SKIN = '#f6bc89';
const SKIN_SHADE = '#df906d';
const BOOT = '#513044';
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

function paint(c, color, width) {
  if (width) ink(c, color, width);
  else {
    c.fillStyle = color;
    c.fill();
  }
}

function limb(c, points, width, color) {
  path(c, spline(points, 5));
  stroke(c, INK, width + 15);
  stroke(c, color, width);
}

function figure(c, { x = 0, y = 0, s = 1, flip = false }, draw) {
  at(c, x, y, 0, flip ? -s : s, s, draw);
}

function eye(c, x, y, rx, ry, gaze = 0, lid = 0) {
  const h = Math.max(2.5, ry * (1 - lid));
  oval(c, x, y, rx, h, CREAM, 5.5);
  const px = x + gaze * rx * .32, py = y + h * .09;
  oval(c, px, py, rx * .45, h * .65, INK);
  if (h > 5) oval(c, px - rx * .13, py - h * .23, rx * .16, h * .19, '#fff');
}

export function pig(c, o = {}) {
  const { t = 0, walk = 0, eat = 0, look = 'happy', halo = 0 } = o;
  const phase = t * TAU * 1.65;
  const air = halo * (25 + Math.sin(t * 3) * 9);
  const bob = -air - walk * Math.abs(Math.sin(phase)) * 7;
  const startled = look === 'surprised', scared = look === 'scared', smug = look === 'smug';
  figure(c, o, () => {
    shadow(c, -8, 3, 104 - air * .55, .25 - halo * .13);
    const leg = (x, offset, far = false) => {
      const step = Math.sin(phase + offset);
      const fx = x + step * walk * 20;
      const fy = (far ? -11 : 0) - Math.max(0, Math.cos(phase + offset)) * walk * 18 - air;
      limb(c, [[x, -65 + bob], [lerp(x, fx, .6), fy - 30], [fx, fy - 11]], 17, far ? '#ce6384' : '#f897ab');
      round(c, [[fx - 10, fy - 19], [fx + 9, fy - 18], [fx + 15, fy - 6], [fx + 9, fy], [fx - 9, fy - 1]], '#744052', 7);
      line(c, [[fx + 4, fy - 7], [fx + 3, fy - 2]], 3);
    };
    leg(-71, Math.PI, true);
    leg(42, 0, true);
    at(c, -91, -106 + bob, .21 * Math.sin(t * 5), 1, 1, () => {
      c.beginPath();
      c.moveTo(6, 9);
      c.bezierCurveTo(-28, 12, -48, -10, -38, -27);
      c.bezierCurveTo(-25, -49, -10, -25, -23, -15);
      c.quadraticCurveTo(-35, -7, -47, -19);
      stroke(c, INK, 12);
      stroke(c, '#f694a9', 5);
    });
    const wing = (x, y, angle, scale) => {
      if (halo <= 0) return;
      at(c, x, y + bob, angle, scale * halo, scale * halo, () => {
        round(c, [[7, 17], [-43, 9], [-77, -16], [-84, -39], [-62, -33], [-69, -58],
          [-39, -45], [-45, -72], [-13, -54], [9, -23]], CREAM, 8);
        curve(c, [-52, -25], [-38, -14], [-19, -10], 4, '#cf9a9f');
      });
    };
    wing(26, -136, .78 - Math.sin(t * 8) * .22, .82);
    leg(-65, 0);
    leg(32, Math.PI);
    oval(c, -30, -94 + bob, 87, 67, '#f898ad', 9, -.06);
    round(c, [[-112, -77 + bob], [-69, -62 + bob], [-16, -61 + bob], [44, -80 + bob],
      [29, -54 + bob], [-13, -34 + bob], [-67, -39 + bob]], '#df7799', 0);
    wing(-29, -109, -.22 + Math.sin(t * 8) * .19, .89);
    const chew = eat * Math.sin(t * 22);
    at(c, 56 + eat * 13, -115 + bob + eat * 64, eat * .52 + .04 * Math.sin(t * 3) - halo * .15, 1, 1, () => {
      round(c, [[37, -37], [38, -72], [70, -83], [70, -53], [58, -35]], '#e783a1', 8);
      oval(c, 8, 0, 62, 54, '#ffadba', 9, .18);
      round(c, [[-48, 10], [-31, 29], [-4, 36], [32, 32], [49, 22], [28, 46], [-1, 50], [-31, 36]], '#f187a1', 0);
      round(c, [[-33, -36], [-48, -68], [-42, -81], [-8, -71], [6, -52], [-7, -38]], '#ff9db2', 8);
      round(c, [[-31, -49], [-38, -68], [-18, -62], [-10, -50]], '#d86587', 0);
      const wide = startled || scared;
      const sit = smug ? .56 : eat * .47;
      eye(c, 40, -20, 12, wide ? 18 : 15, scared ? -.8 : .55, sit);
      eye(c, 13, -18, 15, wide ? 22 : 18, scared ? -.8 : .55, sit);
      if (wide) {
        curve(c, [-2, -43], [7, -51 - scared * 4], [22, -42], 5);
        curve(c, [32, -40], [43, -49], [51, -38], 5);
      }
      oval(c, -16, 11, 13, 8, '#eb718c', 0, -.2);
      if (wide) oval(c, 20, 31, 10 + scared * 4, 8 + startled * 4, '#783045', 5);
      else if (eat > .35) oval(c, 26, 34, 13, 3 + (chew + 1) * 4, '#864257', 4);
      else curve(c, [3, 27], [20, 46 - smug * 6], [40, 26], 5.5);
      oval(c, 52, 8 + chew * 3, 33, 22, '#fa8ea6', 8, .13);
      oval(c, 42, 7 + chew * 3, 4.5, 7, '#a64167', 0, .13);
      oval(c, 65, 10 + chew * 3, 4.5, 7, '#a64167', 0, .13);
    });
    if (halo > 0) {
      at(c, 63, -218 + bob, -.14 + Math.sin(t * 3) * .12, halo, halo, () => {
        ell(c, 0, 0, 38, 12);
        stroke(c, INK, 10);
        stroke(c, '#ffda70', 5);
        curve(c, [-23, -8], [-12, -13], [1, -12], 3, '#fff8c6');
      });
    }
  });
}

const FARMER = { coat: '#e49b59', shade: '#c67546', pants: '#628ea2', leg: '#416779', trim: '#ffd899' };
const MANAGER = { coat: '#426d5e', shade: '#2a4c46', pants: '#8e7469', leg: '#6e5456', trim: '#dcc087' };
const US = { coat: '#375681', shade: '#293958', pants: '#6b9eb6', leg: '#4b6c8a', trim: '#f5cb70' };
const UK = { coat: '#cb4e49', shade: '#a43848', pants: '#435067', leg: '#32384f', trim: '#fff3d4' };
const KAISER = { coat: '#536360', shade: '#35484a', pants: '#5d555f', leg: '#443a50', trim: '#e9b64d' };

function humanLegs(c, t, walk, bob, p) {
  const phase = t * TAU * 1.6;
  for (const far of [true, false]) {
    const side = far ? 1 : -1;
    const dx = Math.sin(phase) * 29 * walk * side;
    const x = side * 27 + dx;
    const y = (far ? -11 : 0) - Math.max(0, Math.cos(phase) * side) * walk * 16;
    limb(c, [[side * 23, -105 + bob], [side * 24 + dx * .45, lerp(-56 + bob, y, .2)],
      [x, y - 18]], 28, far ? p.leg : p.pants);
    round(c, [[x - 17, y - 26], [x + 12, y - 25], [x + 19, y - 14],
      [x + 32, y - 11], [x + 33, y - 2], [x + 18, y], [x - 17, y - 1]], far ? '#3d293d' : BOOT, 7);
  }
}

function torso(c, kind, p) {
  const long = kind === 'manager' ? 13 : 0;
  round(c, [[-54, -182], [-36, -204], [24, -207], [51, -180], [52, -137],
    [46, -94 + long], [2, -88 + long * .27], [-45, -96 + long]], p.coat, 9);
  round(c, [[-48, -164], [-27, -142], [15, -107], [46, -112],
    [39, -96 + long * .6], [0, -94 + long * .25], [-41, -102 + long * .6]], p.shade, 0);
  if (kind === 'farmer') {
    line(c, [[-32, -192], [-24, -144]], 18);
    line(c, [[34, -190], [28, -144]], 18);
    line(c, [[-32, -192], [-24, -144]], 9, p.pants);
    line(c, [[34, -190], [28, -144]], 9, p.pants);
    round(c, [[-31, -153], [32, -152], [45, -103], [27, -90], [-39, -99]], p.pants, 7);
    oval(c, -20, -145, 5, 5, GOLD);
    oval(c, 24, -145, 5, 5, GOLD);
    curve(c, [-13, -126], [1, -111], [15, -125], 4, p.leg);
  } else {
    shape(c, [[-27, -202], [16, -199], [39, -193], [13, -161], [0, -183], [-13, -165]], kind === 'manager' ? CREAM : p.shade, 6);
    if (kind === 'manager') {
      shape(c, [[-15, -183], [13, -190], [26, -177], [11, -164]], '#923f53', 5);
      line(c, [[12, -162], [9, -105]], 4, p.shade);
    }
    if (kind === 'uk' || kind === 'kaiser') {
      line(c, [[-34, -191], [4, -152], [42, -124]], 17, p.shade);
      line(c, [[-34, -191], [4, -152], [42, -124]], 11, p.trim);
    }
    if (kind === 'uk' || kind === 'us') {
      line(c, [[-46, -124], [-6, -121], [42, -127]], 15, kind === 'uk' ? CREAM : INK);
      box(c, -4, -129, 20, 15, 4, GOLD, 4);
    }
    if (kind === 'kaiser') {
      for (const [x, color] of [[11, '#f07b67'], [27, '#77adb1'], [40, '#f9d376']]) {
        line(c, [[x, -168], [x, -155]], 6, color);
        oval(c, x, -151, 5, 6, GOLD, 3);
      }
    } else {
      for (const y of [-154, -138, -105]) oval(c, 12, y, 4.5, 4.5, p.trim);
    }
  }
}

function head(c, kind, t, angry, bored, nod) {
  const whisker = kind === 'farmer' ? '#774835' : kind === 'manager' ? '#553341' : CREAM;
  const blink = Math.max(0, 1 - Math.abs((((t + (kind === 'uk' ? .7 : 0)) % 4) + 4) % 4 - 3.78) / .075);
  at(c, 1, -230, nod * (.28 + Math.sin(t * 9) * .1) + bored * -.08, 1, 1, () => {
    oval(c, -13, -4, 48, 55, SKIN, 9, -.13);
    round(c, [[-58, 0], [-43, 24], [-15, 36], [25, 30], [16, 47], [-13, 48], [-41, 31]], SKIN_SHADE, 0);
    oval(c, -53, 5, 15, 17, SKIN, 7);
    curve(c, [-57, 8], [-56, -3], [-48, 3], 4, '#b7615d');
    eye(c, 31, -11, 12, 16, .43, Math.max(blink, bored * .55));
    eye(c, 6, -11, 15, 18, .43, Math.max(blink, bored * .61));
    curve(c, [-7, -31 + angry * 3], [3, -37 + angry * 2], [17, -31 + angry * 10], 6);
    curve(c, [23, -29 + angry * 8], [31, -36 + angry * 2], [42, -28 + angry * 2], 5);
    oval(c, 42, 6, 16, 12, '#ffc696', 6, .2);
    oval(c, -20, 12, 12, 7, '#e58d76');
    if (kind === 'farmer') {
      round(c, [[-48, 15], [-27, 24], [0, 22], [27, 20], [38, 31], [20, 53], [-14, 53], [-38, 39]], whisker, 7);
    }
    if (kind === 'manager' || kind === 'kaiser') {
      round(c, [[-43, 3], [-31, 12], [-32, 27], [-13, 30], [-9, 42], [-27, 47], [-48, 33]], whisker, 6);
      round(c, [[39, 18], [45, 28], [41, 42], [30, 47], [25, 39], [32, 27]], whisker, 5);
    }
    if (kind === 'kaiser') {
      round(c, [[27, 14], [41, 18], [53, 13], [52, 27], [40, 32], [25, 25],
        [9, 33], [-10, 28], [-18, 16], [-5, 21], [13, 15]], CREAM, 5.5);
    }
    const grin = kind === 'farmer' ? '#ffe4ba' : INK;
    curve(c, [7, 32 + angry * 5], [21, 43 - angry * 19 - bored * 11], [31, 31 + angry * 6], 5.5, grin);
    hat(c, kind);
  });
}

function hat(c, kind) {
  if (kind === 'farmer') {
    oval(c, -9, -47, 76, 15, '#f3bd62', 8, -.09);
    round(c, [[-55, -52], [-44, -93], [-24, -98], [-7, -88], [18, -96],
      [40, -81], [48, -57], [8, -47]], '#f9cb75', 8);
    curve(c, [-49, -58], [-8, -51], [42, -64], 9, '#ac5f42');
    curve(c, [-71, -43], [-31, -35], [16, -45], 4.5, '#d18b4d');
  } else if (kind === 'manager') {
    round(c, [[-55, -43], [-59, -105], [-69, -120], [-28, -133], [33, -128],
      [46, -116], [36, -94], [44, -53]], '#46354c', 8);
    curve(c, [-52, -60], [-5, -56], [40, -68], 12, '#88605b');
    oval(c, -3, -46, 67, 12, '#59465b', 8, -.08);
    curve(c, [-37, -117], [-15, -123], [19, -119], 5, '#776276');
  } else if (kind === 'us') {
    round(c, [[-55, -36], [-60, -64], [-51, -85], [-2, -83], [30, -69], [43, -48],
      [25, -34]], '#405984', 8);
    shape(c, [[9, -42], [40, -49], [61, -41], [63, -34], [45, -30], [13, -33]], '#313045', 7);
    oval(c, 25, -58, 6, 6, GOLD, 3);
  } else if (kind === 'uk') {
    round(c, [[-55, -40], [-66, -101], [-52, -112], [35, -114], [48, -102],
      [41, -52], [21, -36]], '#3d364e', 8);
    shape(c, [[9, -42], [40, -51], [63, -43], [63, -35], [43, -32], [12, -35]], '#28263b', 7);
    curve(c, [-59, -91], [-17, -83], [44, -97], 5, CREAM);
    shape(c, [[23, -91], [33, -79], [23, -64], [12, -77]], GOLD, 4);
    oval(c, -39, -115, 8, 12, '#e9695c', 5, -.18);
  } else {
    shape(c, [[-27, -91], [-20, -106], [-16, -131], [-3, -108], [7, -91]], GOLD, 7);
    round(c, [[-61, -49], [-58, -72], [-35, -93], [-7, -96], [26, -87],
      [43, -60], [42, -42], [1, -38]], '#3d3c4d', 8);
    shape(c, [[-64, -48], [-19, -49], [36, -52], [64, -42], [60, -35], [20, -32], [-56, -35]], '#5b4955', 7);
    shape(c, [[8, -75], [19, -69], [28, -78], [32, -66], [24, -56], [7, -56], [-1, -66]], GOLD, 4);
    curve(c, [-49, -66], [-40, -81], [-23, -85], 5, '#696275');
  }
}

function hand(c, x, y, color, angle = 0) {
  oval(c, x, y, 15, 12, color, 7, angle);
}

function sleeve(c, shoulder, elbow, wrist, color) {
  limb(c, [shoulder, elbow, wrist], 24, color);
}

function pointHand(c, x, y, point) {
  line(c, [[x, y - 4], [x + 23 * point, y - 4 - 5 * point]], 17);
  line(c, [[x, y - 4], [x + 23 * point, y - 4 - 5 * point]], 9, SKIN);
  hand(c, x, y, SKIN, -.24);
}

// A broad wooden stock and a single dark silhouette keep the prop legible in a crowd.
function rifle(c, x, y, angle) {
  at(c, x, y, angle, 1, 1, () => {
    shape(c, [[-67, -12], [-25, -7], [8, -9], [49, -9], [51, 2], [3, 6],
      [-29, 10], [-62, 20], [-69, 13]], '#ad714d', 7);
    line(c, [[-1, -10], [92, -10]], 13);
    line(c, [[4, -11], [92, -11]], 5, '#727785');
  });
}

function offset(x, y, angle, u, v) {
  return [x + u * Math.cos(angle) - v * Math.sin(angle), y + u * Math.sin(angle) + v * Math.cos(angle)];
}

function human(c, o, kind, p) {
  const { t = 0, walk = 0, angry = 0, aim = 0, shrug = 0, point = 0, present = 0, bored = 0,
    salute = 0, nod = 0, stamp = 0 } = o;
  const phase = t * TAU * 1.6;
  const bob = -Math.abs(Math.sin(phase)) * 7 * walk;
  const swing = Math.sin(phase) * 24 * walk;
  figure(c, o, () => {
    shadow(c, 5, 5, 75);
    humanLegs(c, t, walk, bob, p);
    at(c, 0, bob, 0, 1, 1, () => {
      let rear = [-47 - swing, -119], front = [50 + swing, -115];
      let elbow = [55 + swing * .4, -146];
      let prop;
      const shrugPose = shrug * (1 - aim);
      if (kind === 'farmer') {
        prop = [lerp(64, 71, aim), lerp(-130, -197, aim), lerp(1.09, -.12, aim)];
        front = offset(...prop, lerp(-9, -26, aim), 0);
        rear = [-47 - swing - 53 * shrugPose, -119 - 50 * shrugPose];
        const support = offset(...prop, 46, -1);
        rear = rear.map((value, i) => lerp(value, support[i], aim));
        elbow = [lerp(48, 36, aim), lerp(-151, -143, aim)];
      } else if (kind === 'manager') {
        front = [lerp(front[0], 102, point), lerp(front[1], -167 - 5 * Math.sin(t * 10), point)];
        elbow = [lerp(elbow[0], 59, point), lerp(elbow[1], -161, point)];
      } else if (kind === 'us' || kind === 'uk') {
        prop = [lerp(61, 74, present), lerp(-112, -164, present), lerp(.95, -1.41, present)];
        rear = offset(...prop, -14, 0);
        front = [lerp(52 + swing * .45, 59, salute) + Math.sin(Math.PI * salute) * 29,
          lerp(-117, -255, salute)];
        elbow = [lerp(42, 96, salute), lerp(-141, -205, salute)];
      } else {
        rear = [-55 - 18 * point, -121 - 17 * point];
        front = [lerp(lerp(64, 105, stamp), 108, point), lerp(-163, -132, stamp) - 6 * point];
        elbow = [lerp(41, 66, Math.max(stamp, point)), -150 + 11 * stamp];
      }
      const soldier = kind === 'us' || kind === 'uk';
      const rearElbow = kind === 'farmer' || soldier ?
        [lerp(-58 - shrugPose * 23, rear[0] - 18, kind === 'farmer' ? aim : .8),
          lerp(-152 + shrugPose * 11, rear[1] + 20, kind === 'farmer' ? aim : .65)] :
        [-53, -148];
      sleeve(c, [-33, -182], rearElbow, rear, p.shade);
      if (!soldier && kind !== 'farmer') hand(c, ...rear, SKIN_SHADE, -.2);
      torso(c, kind, p);
      if (prop) rifle(c, ...prop);
      if (kind === 'farmer' && shrugPose > .1) oval(c, rear[0] - 3, rear[1], 17, 10, SKIN, 6, -.2);
      else if (kind === 'farmer' || soldier) hand(c, ...rear, SKIN_SHADE, -.35);
      sleeve(c, [33, -180], elbow, front, p.coat);
      if (kind === 'uk' || kind === 'kaiser') {
        const cuff = [lerp(elbow[0], front[0], .82), lerp(elbow[1], front[1], .82)];
        line(c, [cuff, front], 21, p.trim);
      }
      if (kind === 'kaiser' && point < 1) {
        const [x, y] = front;
        at(c, x, y, point * 1.2, 1 - point, 1 - point, () => {
          oval(c, 7, -9, 12, 14, '#ac6046', 7);
          box(c, -1, 8, 18, 25, 5, '#b77c55');
          box(c, -20, 28, 56, 23, 7, '#b77c55');
          box(c, -19, 44, 54, 9, 3, '#8e4353', 5);
        });
      }
      if ((kind === 'manager' || kind === 'kaiser') && point > .25) pointHand(c, ...front, clamp((point - .25) / .75));
      else if (soldier && salute > 0) oval(c, front[0] + 4 * salute, front[1] - 2 * salute,
        lerp(15, 20, salute), lerp(12, 9, salute), SKIN, 7, -.22);
      else hand(c, ...front, SKIN, -.33);
      head(c, kind, t, angry, bored, nod);
    });
  });
}

export function farmer(c, o = {}) { human(c, o, 'farmer', FARMER); }
export function hbcMan(c, o = {}) { human(c, o, 'manager', MANAGER); }
export function soldierUS(c, o = {}) { human(c, o, 'us', US); }
export function soldierUK(c, o = {}) { human(c, o, 'uk', UK); }
export function kaiser(c, o = {}) { human(c, o, 'kaiser', KAISER); }

export function cannon(c, o = {}) {
  const { t = 0, fire = 0 } = o;
  const kick = 21 * Math.sin(Math.PI * clamp(fire / .65)) * (1 - fire * .5);
  figure(c, o, () => {
    shadow(c, -14, 7, 152);
    const wheel = (x, y, r, color) => {
      oval(c, x, y, r, r, color, 9);
      oval(c, x, y, r - 14, r - 14, '#594055', 6);
      for (let i = 0; i < 8; i++) {
        const angle = i * TAU / 8 + kick * .011;
        const end = [x + Math.cos(angle) * (r - 12), y + Math.sin(angle) * (r - 12)];
        line(c, [[x, y], end], 13);
        line(c, [[x, y], end], 6, color);
      }
      oval(c, x, y, 14, 14, GOLD, 7);
    };
    at(c, -kick, 0, 0, 1, 1, () => {
      wheel(52, -62, 53, '#b47754');
      shape(c, [[14, -103], [49, -77], [-108, -15], [-147, -18], [-137, -36]], '#b77954', 9);
      shape(c, [[-58, -104], [-42, -80], [137, -128], [136, -152], [104, -153], [-38, -129]], '#4d6170', 9);
      line(c, [[-31, -116], [112, -145]], 6, '#81929a');
      oval(c, -56, -108, 16, 20, '#566576', 8, -.23);
      oval(c, 137, -141, 13, 19, '#352f43', 8, -.23);
      oval(c, 138, -141, 5, 9, '#221c32', 0, -.23);
      wheel(-23, -66, 64, '#d79b5e');
      curve(c, [-77, -74], [-81, -92], [-67, -107], 5, '#f2b976');
      oval(c, 35, -43, 3 + .8 * Math.sin(t * 3), 3, '#eab576');
    });
    if (fire > 0 && fire < 1) {
      const spread = ease.out(fire);
      c.save();
      c.globalAlpha *= Math.min(1, fire * 13) * (1 - fire ** 2);
      const mouth = 139 - kick;
      curve(c, [mouth, -141], [mouth + 37, -158], [mouth + 60 * spread, -145 - 37 * spread],
        13, '#f5e1bd');
      at(c, mouth + 24 + 44 * spread, -149 - 39 * spread, -.29, .55 + spread * .64, .55 + spread * .64, () => {
        round(c, [[-19, 17], [-35, 3], [-28, -10], [-12, -12], [-9, -28],
          [11, -34], [29, -23], [43, -18], [46, -3], [34, 8], [26, 22], [8, 24]],
          '#f6e3c9', 5.5);
        curve(c, [-15, 5], [-8, 14], [6, 14], 4, '#d6ac9c');
        oval(c, 55 + spread * 8, -22 - spread * 8, 8, 6, '#eddeca', 3);
      });
      c.restore();
    }
  });
}

function sail(c, x, y, w, h, wind) {
  c.beginPath();
  c.moveTo(x - w * .48, y);
  c.quadraticCurveTo(x + w * .06, y + 9, x + w * .5, y);
  c.quadraticCurveTo(x + w * (.43 + wind), y + h * .53, x + w * .61, y + h);
  c.quadraticCurveTo(x + w * -.03, y + h * .76, x - w * .5, y + h * .98);
  c.quadraticCurveTo(x - w * (.7 - wind), y + h * .46, x - w * .48, y);
  c.closePath();
  ink(c, CREAM, 7);
  curve(c, [x + w * .29, y + 9], [x + w * (.20 + wind), y + h * .50],
    [x + w * .39, y + h * .89], 6, '#d4b68f');
  line(c, [[x - w * .58, y - 2], [x + w * .58, y - 2]], 6, '#644655');
}

export function warship(c, o = {}) {
  const { t = 0, guns = 0 } = o;
  const swell = Math.sin(t * 2.2);
  figure(c, o, () => {
    for (let i = 0; i < 5; i++) {
      const phase = ((t * .48 + i / 5) % 1 + 1) % 1;
      const x = -24 + phase * 125 + (hash(i + 30) - .5) * 21;
      const y = -192 - phase * 171 + swell * 7;
      c.save();
      c.globalAlpha *= Math.sin(phase * Math.PI) * .79;
      oval(c, x, y, 12 + phase * 38, 9 + phase * 19, '#64637b');
      c.restore();
    }
    at(c, 0, swell * 8, .027 * Math.sin(t * 2.2 + 1), 1, 1, () => {
      const masts = [[-205, -241, 97], [-104, -326, 132], [127, -301, 127]];
      for (const [x, y] of masts) {
        line(c, [[x, y], [x + 16, -55]], 12, '#5d3e51');
        line(c, [[x + 3, y + 24], [x - 57, -61]], 3.5, '#6f6065');
        line(c, [[x + 4, y + 22], [x + 67, -61]], 3.5, '#6f6065');
      }
      line(c, [[-197, -226], [-105, -308], [127, -284], [316, -83]], 4, '#685366');
      line(c, [[243, -68], [333, -89]], 8, '#674554');
      shape(c, [[133, -251], [318, -88], [233, -105], [199, -132]], '#f3e7c7', 7);
      for (const [x, y, width] of masts) {
        const wind = .08 * Math.sin(t * 3 + x);
        sail(c, x + 3, y + 24, width * .66, 56, wind);
        sail(c, x + 9, y + 93, width, x === -205 ? 62 : 89, wind);
      }
      shape(c, [[-38, -75], [-43, -183], [-3, -183], [-4, -78]], '#4e4b60', 8);
      box(c, -47, -193, 47, 19, 6, '#67516c', 7);
      line(c, [[-33, -162], [-31, -88]], 6, '#9b6b64');
      shape(c, [[-105, -324], [-42, -327 + swell * 5], [-64, -310], [-103, -305]], '#b94753', 5);
      box(c, -239, -92, 63, 24, 5, '#a77559', 6);
      box(c, 68, -87, 67, 24, 5, '#b78c5d', 6);
      c.beginPath();
      c.moveTo(-291, -83);
      c.quadraticCurveTo(-137, -55, 51, -65);
      c.quadraticCurveTo(187, -58, 282, -85);
      c.quadraticCurveTo(248, -20, 198, 9);
      c.quadraticCurveTo(4, 33, -230, 15);
      c.quadraticCurveTo(-273, 1, -291, -83);
      c.closePath();
      ink(c, '#674450', 10);
      c.save();
      c.clip();
      curve(c, [-309, -64], [-48, -9], [291, -66], 22, '#e7b87e');
      curve(c, [-289, 7], [5, 33], [253, 3], 26, '#a75d55');
      curve(c, [-274, -24], [-34, 19], [262, -31], 4, '#94646a');
      c.restore();
      for (let i = 0; i < 10; i++) {
        const x = -233 + i * 48;
        const y = -51 + 14 * Math.sin(i / 9 * Math.PI);
        box(c, x - 11, y, 22, 18, 3, lerpColor('#97614e', '#2b263a', guns), 5);
        if (guns > 0) {
          line(c, [[x - 10, y], [x + 10, y - 8 * guns]], 5, '#e5b47c');
          oval(c, x + 1, y + 10, 6.5 * guns, 4.5 * guns, '#7b7c86');
        }
      }
      oval(c, -254, -36, 6, 8, GOLD, 4);
    });
    for (let i = 0; i < 5; i++) {
      const x = -296 + i * 136 + Math.sin(t * 2.6 + i) * 9;
      const y = 16 + (i % 3) * 10 + Math.sin(t * 2.6 + i) * 5 + swell * 4;
      curve(c, [x - 30, y], [x, y + 12], [x + 43, y + 1], 6, '#def3dd');
    }
  });
}

function lerpColor(a, b, amount) {
  const rgb = [1, 3, 5].map(i => {
    const from = parseInt(a.slice(i, i + 2), 16);
    const to = parseInt(b.slice(i, i + 2), 16);
    return Math.round(lerp(from, to, clamp(amount)));
  });
  return `rgb(${rgb.join(',')})`;
}

function leaves(c, x, y, height, color, width = 4) {
  round(c, [[x, y], [x - height * .77, y - height * .65], [x - height * .52, y - height * .7],
    [x - height * .16, y - height * .3], [x - height * .2, y - height * .88],
    [x + height * .14, y - height], [x + height * .26, y - height * .65],
    [x + height * .16, y - height * .28], [x + height * .65, y - height * .6],
    [x + height * .8, y - height * .36]], color, width);
}

export function potatoes(c, x, y, s = 1, eaten = 0) {
  at(c, x, y, 0, s, s, () => {
    oval(c, 0, 4, 66, 16, '#79513d', 6, -.04);
    const crop = [[-35, -10, 24, .38], [0, -16, 29, -.36], [36, -7, 22, .21]];
    crop.forEach(([px, py, size, angle], i) => {
      const remain = 1 - clamp(eaten * 3 - (2 - i));
      if (remain <= 0) {
        oval(c, px, py + 11, 9, 3, '#53394a');
        return;
      }
      at(c, px, py, angle, 1, 1, () => {
        if (i !== 2 && remain > .72) leaves(c, -8, -9, 24, '#8aab61');
        const bite = 1 - remain;
        round(c, [[-size, 0], [-size * .68, -size * .56], [size * (.29 - bite), -size * .62],
          [size * (.24 - bite), -size * .14 + bite * 6], [size * (1 - bite), -size * .07],
          [size * (.76 - bite), size * .5], [-size * .52, size * .61]], '#e7ac65', 7);
        if (remain > .45) {
          oval(c, -size * .53, 0, 2.5, 2.5, '#9b6549');
          oval(c, -size * .2, size * .29, 2.8, 2, '#9b6549');
        }
      });
    });
  });
}

function terrain(c, cam, depth, height, color, outline, width = 5) {
  const y = x => CY + (height((x - CX) / cam.z + cam.x * depth) - cam.y) * cam.z;
  c.beginPath();
  c.moveTo(-12, H + 20);
  for (let x = -12; x < W + 48; x += 24) c.lineTo(x, y(x));
  c.lineTo(W + 36, H + 20);
  c.closePath();
  paint(c, color, 0);
  if (outline) {
    c.beginPath();
    c.moveTo(-12, y(-12));
    for (let x = 12; x < W + 48; x += 24) c.lineTo(x, y(x));
    stroke(c, outline, width);
  }
}

function fir(c, x, y, s, color, darker) {
  at(c, x, y, 0, s, s, () => {
    line(c, [[0, 4], [2, -126]], 12, '#5d4b4d');
    shape(c, [[-6, -184], [28, -128], [15, -131], [49, -90], [32, -92],
      [67, -54], [45, -56], [77, -24], [12, -29], [-59, -18], [-42, -49],
      [-55, -46], [-25, -88], [-37, -85], [-14, -126], [-24, -120]], color, 7);
    shape(c, [[-6, -173], [15, -131], [42, -94], [28, -97], [58, -57],
      [42, -59], [67, -29], [12, -35], [24, -55], [11, -56], [18, -87],
      [8, -85]], darker, 0);
  });
}

function fences(c, points, color) {
  for (const offset of [-50, -22]) {
    line(c, points.map(([x, y]) => [x, y + offset]), 15, '#63464b');
    line(c, points.map(([x, y]) => [x, y + offset]), 8, color);
  }
  for (const [x, y] of points) {
    shape(c, [[x - 8, y], [x - 7, y - 70], [x + 1, y - 77], [x + 9, y - 69], [x + 8, y]], color, 5.5);
  }
}

function farm(c, dusk) {
  const color = (a, b) => lerpColor(a, b, dusk);
  const wood = color('#c99563', '#b06f60');
  const wall = color('#ffce8b', '#c9846b');
  const roof = color('#ad5750', '#7b4253');
  oval(c, -248, -134, 139, 23, color('#858a5c', '#635969'), 0, -.02);
  shape(c, [[-369, -137], [-368, -218], [-302, -262], [-232, -212], [-231, -137]], wall, 8);
  shape(c, [[-231, -137], [-152, -159], [-150, -240], [-232, -214]], color('#d79162', '#a9625d'), 7);
  shape(c, [[-303, -267], [-215, -285], [-137, -239], [-224, -210]], roof, 8);
  shape(c, [[-383, -216], [-306, -273], [-222, -216], [-229, -204], [-304, -254], [-374, -206]], roof, 8);
  box(c, -330, -195, 37, 57, 4, '#936357', 6);
  box(c, -272, -199, 26, 30, 4, '#fff0b0', 6);
  line(c, [[-259, -196], [-259, -173]], 3, '#906865');
  line(c, [[-269, -185], [-249, -186]], 3, '#906865');
  box(c, -339, -140, 55, 10, 3, wood, 5);
  fences(c, [[-173, -101], [-96, -110], [-20, -114], [57, -110], [135, -101], [214, -92]], wood);
  round(c, [[-191, -83], [-76, -97], [97, -94], [216, -59], [236, 5],
    [167, 47], [-13, 41], [-192, 16], [-237, -35]], color('#aa754f', '#855767'), 8);
  for (let j = 0; j < 3; j++) {
    curve(c, [-188 + j * 12, -58 + j * 31], [-20, -87 + j * 33],
      [189 + j * 6, -51 + j * 32], 8, color('#915c45', '#72465b'));
    for (let i = 0; i < 7; i++) {
      const x = -163 + i * 52 + j * 8;
      const y = -67 + j * 29 + Math.abs(i - 3) ** 1.6 * 2.1;
      if (x > -20 && x < 111 && j === 2) continue;
      leaves(c, x, y, 17 + hash(i + j * 11) * 8, color('#83a55d', '#777c60'));
    }
  }
  fences(c, [[-226, -38], [-193, 34], [-116, 49]], wood);
  fences(c, [[126, 54], [205, 43], [239, -8], [214, -92]], wood);
}

export function island(c, cam, t, o = {}) {
  const dusk = clamp(o.dusk ?? 0);
  const color = (day, evening) => lerpColor(day, evening, dusk);
  const farCam = { ...cam, y: cam.y * .45 };
  const horizon = CY + (-435 - farCam.y) * cam.z;
  c.save();
  const sky = c.createLinearGradient(0, horizon - 900 * cam.z, 0, horizon + 16);
  sky.addColorStop(0, color('#67b9d1', '#585782'));
  sky.addColorStop(.63, color('#a6d9db', '#bf7f8e'));
  sky.addColorStop(1, color('#fae9ba', '#f7bd91'));
  c.fillStyle = sky;
  c.fillRect(0, 0, W, H);
  const sunX = CX + (327 - cam.x * .07) * cam.z;
  const sunY = horizon - lerp(293, 157, dusk) * cam.z;
  oval(c, sunX, sunY, 101 * cam.z, 101 * cam.z, 'rgba(255,235,171,.23)');
  oval(c, sunX, sunY, 76 * cam.z, 76 * cam.z, color('#fff1b7', '#ffcf93'));
  for (let i = 0; i < 8; i++) {
    const x = CX + ((i - 3.5) * 371 - cam.x * .12 + t * 9) * cam.z;
    const y = horizon - (180 + hash(i + 39) * 540) * cam.z;
    const s = cam.z * (.63 + hash(i + 13) * .51);
    at(c, x, y, 0, s, s, () => round(c,
      [[-111, 12], [-94, -4], [-65, -12], [-50, -35], [-10, -48], [27, -25],
        [55, -28], [85, -9], [116, -5], [133, 16], [55, 24], [-45, 28]],
      color('#e0eee2', '#e4ad9e'), 0));
  }
  terrain(c, farCam, .12, x => -443 - 88 * Math.sin(x / 226 + 1) ** 2 - 52 * Math.sin(x / 103 + .2) ** 2,
    color('#81adb0', '#977a90'));
  terrain(c, farCam, .23, x => -425 - 81 * Math.sin(x / 312 - .79) ** 2 - 23 * Math.sin(x / 66) ** 2,
    color('#608f96', '#746982'));
  const water = c.createLinearGradient(0, horizon, 0, horizon + 1100 * cam.z);
  water.addColorStop(0, color('#6bbbc0', '#ab8393'));
  water.addColorStop(.36, color('#509ba8', '#77728c'));
  water.addColorStop(1, color('#337282', '#53596e'));
  c.fillStyle = water;
  c.fillRect(0, horizon, W, Math.max(0, H - horizon));
  for (let row = 0; row < 13; row++) {
    const k = row / 12;
    const y = horizon + (13 + k ** 1.5 * 800) * cam.z;
    const span = 124 + k * 160, p = .27 + k * .2;
    const i0 = Math.floor((cam.x * p - 600 / cam.z) / span);
    const i1 = Math.ceil((cam.x * p + 600 / cam.z) / span);
    for (let i = i0; i <= i1; i++) {
      const n = hash(i * 19 + row * 37);
      const x = CX + (span * (i + n * .66) - cam.x * p + Math.sin(t * 1.6 + n * 9) * 14) * cam.z;
      const w = (18 + 56 * n) * cam.z * (.45 + k);
      curve(c, [x - w, y], [x, y + (7 + k * 10) * cam.z], [x + w, y - 1],
        (2 + 3 * k) * cam.z, 'rgba(255,244,204,.29)');
    }
  }
  const coast = x => -268 + 57 * Math.sin(x / 370 + .65) + 77 * Math.sin(x / 640 - .4);
  terrain(c, cam, .64, x => coast(x) - 87 - 30 * Math.sin(x / 91),
    color('#758d7b', '#76677a'));
  terrain(c, cam, .83, x => coast(x) + 22, color('#d6a177', '#b57570'), color('#7c615a', '#805766'));
  terrain(c, cam, .86, x => coast(x) - 7, color('#8d9d64', '#877a66'), color('#626e55', '#665770'));
  const treeline = { x: cam.x * .86, y: cam.y, z: cam.z };
  world(c, treeline, () => {
    const i0 = Math.floor((treeline.x - 680 / cam.z) / 81), i1 = Math.ceil((treeline.x + 660 / cam.z) / 81);
    for (let i = i0; i <= i1; i++) {
      const x = i * 81 + hash(i + 50) * 50;
      if (Math.abs(x + 78) < 225) continue;
      fir(c, x, coast(x) + 16, .43 + .51 * hash(i * 6 + 82),
        color('#416d62', '#4b5360'), color('#355950', '#414558'));
    }
  });
  const grass = x => -156 + 47 * Math.sin(x / 290 - .5) + 24 * Math.sin(x / 566);
  terrain(c, cam, 1, grass, color('#acac69', '#9c8468'), color('#858c59', '#746472'), 4);
  terrain(c, cam, 1, x => 126 + 58 * Math.sin(x / 374 + .4), color('#b6a36b', '#9b776c'));
  terrain(c, cam, 1, x => 392 + 79 * Math.sin(x / 427 - .75), color('#a69a67', '#876870'));
  world(c, cam, () => {
    const i0 = Math.floor((cam.x - 630 / cam.z) / 108), i1 = Math.ceil((cam.x + 630 / cam.z) / 108);
    for (let j = 0; j < 11; j++) {
      for (let i = i0; i <= i1; i++) {
        const h = hash(i + j * 61), x = (i + h * .85) * 108;
        const y = grass(x) + 26 + j * 110 + hash(i - j * 16) * 55;
        if (h < .32 || (j < 2 && x > -410 && x < 275)) continue;
        const w = 7 + h * 18;
        line(c, [[x - w, y - 5], [x, y], [x + w * .39, y - 13 * h]], 3 + h * 2,
          color('#92945c', '#856e66'));
        if (h > .82) oval(c, x + w, y - 9, 3.5, 3.5, color('#edd391', '#d2a07c'));
      }
    }
    if (Math.abs(cam.x + 58) < 550 / cam.z + 335) farm(c, dusk);
  });
  c.restore();
}
