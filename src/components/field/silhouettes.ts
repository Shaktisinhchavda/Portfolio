// Original characters, drawn as flat silhouettes on a 1000 by 1000 canvas and
// then sampled into particles. Colour channels carry meaning:
//   white   body, sampled dim with a bright rim (anime rim light)
//   red     accent parts (scarf, tails, orb), sampled in the accent colour
//   blue    ground and props, sampled faint
// None of these are existing characters; they are generic anime archetypes.

type C = CanvasRenderingContext2D;

/** Fill a polygon; with gap, first cut a dark outline so it separates from what is behind. */
function poly(ctx: C, pts: number[][], gap = 0) {
  ctx.beginPath();
  ctx.moveTo(pts[0][0], pts[0][1]);
  for (const p of pts.slice(1)) {
    if (p.length === 4) ctx.quadraticCurveTo(p[0], p[1], p[2], p[3]);
    else ctx.lineTo(p[0], p[1]);
  }
  ctx.closePath();
  if (gap) {
    const fill = ctx.fillStyle;
    ctx.lineWidth = gap;
    ctx.lineJoin = "round";
    ctx.strokeStyle = "#000";
    ctx.stroke();
    ctx.fillStyle = fill;
  }
  ctx.fill();
}

/** A ribbon along a quadratic curve that tapers to a point. */
function ribbon(ctx: C, a: number[], c: number[], b: number[], w: number, wave = 0) {
  const n = 40;
  const top: number[][] = [];
  const bot: number[][] = [];
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    const x = (1 - t) * (1 - t) * a[0] + 2 * (1 - t) * t * c[0] + t * t * b[0];
    const y = (1 - t) * (1 - t) * a[1] + 2 * (1 - t) * t * c[1] + t * t * b[1];
    const dx = 2 * (1 - t) * (c[0] - a[0]) + 2 * t * (b[0] - c[0]);
    const dy = 2 * (1 - t) * (c[1] - a[1]) + 2 * t * (b[1] - c[1]);
    const l = Math.hypot(dx, dy) || 1;
    const hw = (w / 2) * (1 - t * 0.85) * (1 + Math.sin(t * 9) * wave);
    top.push([x - (dy / l) * hw, y + (dx / l) * hw]);
    bot.push([x + (dy / l) * hw, y - (dx / l) * hw]);
  }
  poly(ctx, [...top, ...bot.reverse()]);
}

function stick(ctx: C, a: number[], b: number[], w: number) {
  ctx.lineWidth = w;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(a[0], a[1]);
  ctx.lineTo(b[0], b[1]);
  ctx.stroke();
}

const WHITE = "#fff";
const RED = "#f00";
const BLUE = "#00f";

const STEEL = "#ff0"; // polished blade, catches the travelling glint

const DARK_STEEL = "#0f0"; // shinogi-ji: the shaded face between ridge and spine
const EDGE = "#0ff"; // the hardened edge below the temper line, brightest steel

/**
 * A katana in side profile, laid horizontally: pommel cap at the left, the tip at
 * the right, cutting edge facing down so the blade rises gently toward the point.
 * Proportions follow a real sword (about 100 cm overall): a 26 cm handle, a thin
 * guard between washers, the blade collar, then a 70 cm blade 3.1 cm wide at the
 * base, tapering to 2.1 cm, with a medium point. Widths are drawn 1.5x so the
 * blade's anatomy survives being turned into particles.
 */
export function drawKatana(ctx: C) {
  const K = 9.4; // px per cm
  const X0 = 30;
  const Y0 = 520;
  const WX = 1.5; // width exaggeration
  const X = (cm: number) => X0 + cm * K;
  const T_HAB = 27.8; // where the blade leaves the handle side (munemachi)
  const T_TIP = 100;
  const T_YOK = 96.2; // yokote: where the point begins
  const RISE = 42; // how far the tip sits above the handle line, from the curve
  /** Centreline y at cm along the sword. */
  const cy = (cm: number) => {
    const u = Math.max(0, (cm - T_HAB + 6) / (T_TIP - T_HAB + 6));
    return Y0 - RISE * u * u;
  };
  /** Blade half width at cm. */
  const hw = (cm: number) => {
    const u = Math.min(1, Math.max(0, (cm - T_HAB) / (T_YOK - T_HAB)));
    return ((3.1 - u * 1.0) / 2) * K * WX;
  };
  /** A point offset from the centreline: o = -1 at the spine, +1 at the edge. */
  const at = (cm: number, o: number) => [X(cm), cy(cm) + o * hw(cm)];
  const path = (c0: number, c1: number, o: (cm: number, i: number) => number, n = 160) =>
    Array.from({ length: n + 1 }, (_, i) => {
      const cm = c0 + (i / n) * (c1 - c0);
      return at(cm, o(cm, i));
    });

  // Point (kissaki): the spine runs on, dipping slightly; the edge sweeps up in a curve to meet it.
  const tipSpine = path(T_YOK, T_TIP, (cm) => -1 + 0.25 * Math.pow((cm - T_YOK) / (T_TIP - T_YOK), 2), 24);
  const tipEdge = path(T_YOK, T_TIP, (cm) => 1 - 1.75 * Math.pow((cm - T_YOK) / (T_TIP - T_YOK), 1.6), 24);

  // Blade: spine (mune) above, edge (ha) below.
  ctx.fillStyle = STEEL;
  poly(ctx, [...path(T_HAB, T_YOK, () => -1), ...tipSpine.slice(1), ...tipEdge.reverse(), ...path(T_HAB, T_YOK, () => 1).reverse()], 7);

  // Hardened edge: from the temper line (hamon) down to the edge, a gentle wave.
  const wave = (cm: number) => 0.42 + Math.sin(cm * 1.9) * 0.07 + Math.sin(cm * 0.73) * 0.05;
  ctx.fillStyle = EDGE;
  poly(ctx, [
    ...path(T_HAB + 3.6, T_YOK, (cm) => wave(cm)),
    // The temper line turns back inside the point (boshi).
    ...path(T_YOK, T_TIP - 1.2, (cm) => {
      const k = (cm - T_YOK) / (T_TIP - T_YOK);
      return wave(T_YOK) - 1.5 * k * k;
    }, 16).slice(1),
    ...path(T_YOK, T_TIP - 0.6, (cm) => 1 - 1.75 * Math.pow((cm - T_YOK) / (T_TIP - T_YOK), 1.6) - 0.06, 16).reverse(),
    ...path(T_HAB + 3.6, T_YOK, () => 0.94).reverse(),
  ]);
  // Hamon, the temper line itself, glowing.
  ctx.strokeStyle = RED;
  ctx.lineWidth = 4.5;
  ctx.beginPath();
  path(T_HAB + 3.6, T_YOK, (cm) => wave(cm)).forEach((q, i) => (i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1])));
  ctx.stroke();

  // Shinogi-ji: the narrow upper face from spine to ridge, shaded, with a groove (bo-hi).
  const SH = -0.3; // ridge line (shinogi)
  ctx.fillStyle = DARK_STEEL;
  poly(ctx, [...path(T_HAB, T_YOK, () => -0.9), ...path(T_HAB, T_YOK, () => SH).reverse()]);
  ctx.strokeStyle = "#000";
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  path(T_HAB, T_YOK, () => SH).forEach((q, i) => (i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1])));
  // Ko-shinogi: the ridge continues into the point.
  path(T_YOK, T_TIP, (cm) => SH - 0.62 * ((cm - T_YOK) / (T_TIP - T_YOK)), 12).forEach((q) => ctx.lineTo(q[0], q[1]));
  ctx.stroke();
  ctx.lineWidth = 3.5;
  ctx.lineCap = "round";
  ctx.beginPath();
  path(T_HAB + 6, T_YOK - 9, () => -0.6).forEach((q, i) => (i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1])));
  ctx.stroke();
  // Yokote: the line across the blade where the point begins.
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  const y0 = at(T_YOK, SH);
  const y1 = at(T_YOK + 0.25, 1);
  ctx.moveTo(y0[0], y0[1]);
  ctx.lineTo(y1[0], y1[1]);
  ctx.stroke();

  // Habaki: the collar locking the blade to the guard, a little proud of the blade.
  ctx.fillStyle = RED;
  poly(ctx, [at(T_HAB, -1.16), at(T_HAB + 2.9, -1.08), at(T_HAB + 2.9, 1.08), at(T_HAB, 1.16)], 6);
  ctx.strokeStyle = "#000";
  ctx.lineWidth = 2;
  ctx.beginPath();
  const h0 = at(T_HAB + 1, -1.1);
  const h1 = at(T_HAB + 2.2, 1.1);
  ctx.moveTo(h0[0], h0[1]);
  ctx.lineTo(h1[0], h1[1]);
  ctx.stroke();

  const hy = cy(26); // the handle line
  const band = (c0: number, c1: number, h0: number, h1: number, fill: string, gap = 6) => {
    ctx.fillStyle = fill;
    poly(ctx, [[X(c0), hy - h0], [X(c1), hy - h1], [X(c1), hy + h1], [X(c0), hy + h0]], gap);
  };
  // Washers (seppa) and the guard (tsuba), seen edge on: a thin plate, much taller than the blade.
  band(T_HAB - 0.45, T_HAB, 24, 24, WHITE, 4);
  ctx.fillStyle = WHITE;
  ctx.beginPath();
  ctx.ellipse(X(T_HAB - 0.95), hy, 7.5, 3.9 * K * WX * 0.9, 0, 0, Math.PI * 2);
  ctx.lineWidth = 6;
  ctx.strokeStyle = "#000";
  ctx.stroke();
  ctx.fill();
  band(T_HAB - 1.9, T_HAB - 1.45, 24, 24, WHITE, 4);

  // Handle (tsuka): collar (fuchi), silk wrap over ray skin, pommel cap (kashira).
  const th = (cm: number) => (1.62 - 0.08 * Math.sin((cm / 24) * Math.PI)) * K * WX; // a slight waist
  const C0 = 2.1;
  const C1 = 24.4;
  ctx.fillStyle = BLUE;
  poly(ctx, [...Array.from({ length: 30 }, (_, i) => [X(C0 + ((C1 - C0) * i) / 29), hy - th(C0 + ((C1 - C0) * i) / 29)]),
    ...Array.from({ length: 30 }, (_, i) => [X(C1 - ((C1 - C0) * i) / 29), hy + th(C1 - ((C1 - C0) * i) / 29)])], 6);
  // The wrap: crossing bands that leave diamond windows of ray skin.
  const nd = 9;
  const seg = (C1 - C0) / nd;
  for (let k = 0; k < nd; k++) {
    const a = C0 + k * seg;
    const m = a + seg / 2;
    const b = a + seg;
    const t = th(m);
    ctx.fillStyle = WHITE;
    // Upper and lower triangles of each crossing, with a dark seam.
    poly(ctx, [[X(a), hy - th(a)], [X(b), hy - th(b)], [X(m), hy - t * 0.36]], 3);
    poly(ctx, [[X(a), hy + th(a)], [X(b), hy + th(b)], [X(m), hy + t * 0.36]], 3);
    poly(ctx, [[X(a), hy - th(a) * 0.9], [X(a) + seg * K * 0.34, hy], [X(a), hy + th(a) * 0.9], [X(a) - seg * K * 0.34, hy]], 3);
  }
  // Ornament (menuki) peeking through the wrap.
  ctx.fillStyle = RED;
  ctx.beginPath();
  ctx.ellipse(X(14.2), hy - 2, 16, 7, 0, 0, Math.PI * 2);
  ctx.fill();
  // Fuchi and kashira, slightly larger than the wrap.
  band(C1, T_HAB - 1.9, th(C1) + 2, th(C1) + 3, WHITE);
  ctx.fillStyle = WHITE;
  poly(ctx, [[X(C0), hy - th(C0) - 2], [X(0.5), hy - th(0) * 0.95], [X(0), hy - th(0) * 0.6], [X(0), hy + th(0) * 0.6], [X(0.5), hy + th(0) * 0.95], [X(C0), hy + th(C0) + 2]], 6);
}

function figure(ctx: C, cx: number, kind: "sword" | "mage" | "scout") {
  const s = 1;
  ctx.fillStyle = WHITE;
  ctx.strokeStyle = WHITE;
  // Cape behind.
  if (kind !== "mage") {
    poly(ctx, [
      [cx - 52, 478],
      [cx - 110, 800],
      [cx - 40, 770],
      [cx, 800],
      [cx + 40, 770],
      [cx + 104, 796],
      [cx + 52, 478],
    ]);
  }
  // Legs.
  poly(ctx, [
    [cx - 44, 740],
    [cx - 58, 900],
    [cx - 14, 900],
    [cx, 790],
    [cx + 14, 900],
    [cx + 58, 900],
    [cx + 44, 740],
  ]);
  // Body: a coat, longer for the mage.
  const hem = kind === "mage" ? 880 : 770;
  poly(ctx, [
    [cx - 58 * s, 480],
    [cx, 462, cx + 58, 480],
    [cx + 78, hem],
    [cx + 20, hem - 18],
    [cx - 20, hem - 6],
    [cx - 78, hem],
  ]);
  // Arms.
  poly(ctx, [
    [cx - 58, 486],
    [cx - 86, 620],
    [cx - 70, 660],
    [cx - 52, 620],
    [cx - 44, 520],
  ]);
  poly(ctx, [
    [cx + 58, 486],
    [cx + 86, 620],
    [cx + 70, 660],
    [cx + 52, 620],
    [cx + 44, 520],
  ]);
  // Head.
  ctx.beginPath();
  ctx.ellipse(cx, 418, 36, 42, 0, 0, Math.PI * 2);
  ctx.fill();

  if (kind === "sword") {
    // Spiky hair, scarf, katana resting on the shoulder.
    poly(ctx, [
      [cx - 40, 420],
      [cx - 54, 380],
      [cx - 30, 388],
      [cx - 36, 348],
      [cx - 10, 372],
      [cx + 2, 334],
      [cx + 16, 370],
      [cx + 42, 350],
      [cx + 34, 392],
      [cx + 56, 384],
      [cx + 40, 424],
    ]);
    ctx.strokeStyle = WHITE;
    stick(ctx, [cx + 64, 610], [cx - 40, 300], 11);
    ctx.fillStyle = RED;
    ribbon(ctx, [cx - 30, 468], [cx - 120, 450], [cx - 190, 500], 24, 0.12);
  } else if (kind === "mage") {
    // Wide hat, staff with an orb and sound waves, for the voice era.
    poly(ctx, [
      [cx - 96, 400],
      [cx - 30, 384],
      [cx + 4, 290],
      [cx + 30, 384],
      [cx + 96, 400],
      [cx + 40, 410],
      [cx - 40, 410],
    ]);
    ctx.strokeStyle = BLUE;
    stick(ctx, [cx + 100, 380], [cx + 100, 900], 9);
    ctx.fillStyle = RED;
    ctx.beginPath();
    ctx.arc(cx + 100, 364, 22, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = RED;
    ctx.lineWidth = 5;
    for (let k = 1; k <= 3; k++) {
      ctx.beginPath();
      ctx.arc(cx + 100, 364, 22 + k * 20, -0.7, 0.7);
      ctx.stroke();
    }
  } else {
    // Hood, and a scroll of benchmark tasks.
    poly(ctx, [
      [cx - 48, 450],
      [cx - 50, 400],
      [cx - 20, 360],
      [cx + 26, 362],
      [cx + 52, 404],
      [cx + 48, 452],
    ]);
    ctx.fillStyle = RED;
    poly(ctx, [
      [cx - 104, 600],
      [cx - 40, 588],
      [cx - 36, 640],
      [cx - 100, 652],
    ]);
  }
}

/** The party: three heroes, one per team. Returns draw calls per member, left to right. */
export const PARTY: ((ctx: C) => void)[] = [
  (ctx) => figure(ctx, 230, "scout"),
  (ctx) => figure(ctx, 500, "mage"),
  (ctx) => figure(ctx, 770, "sword"),
];

/** A kitsune spirit, sitting, three tails fanned behind it. */
export function drawFox(ctx: C) {
  // Three fluffy tails fanned up behind it, tips in the accent colour.
  for (const [cx, cy, rot] of [
    [380, 560, -0.55],
    [520, 470, 0.05],
    [660, 560, 0.6],
  ]) {
    ctx.fillStyle = WHITE;
    ctx.beginPath();
    ctx.ellipse(cx, cy, 70, 210, rot, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = RED;
    ctx.beginPath();
    ctx.ellipse(cx + Math.sin(rot) * 150, cy - Math.cos(rot) * 150, 52, 70, rot, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = WHITE;
  const G = 18;
  // Head first in the outline pass, so the tails read as behind it.
  ctx.beginPath();
  ctx.ellipse(500, 500, 72, 64, 0, 0, Math.PI * 2);
  ctx.lineWidth = G;
  ctx.strokeStyle = "#000";
  ctx.stroke();
  // Body.
  poly(ctx, [
    [430, 560],
    [400, 700],
    [420, 860],
    [600, 860],
    [610, 720],
    [570, 560],
  ], G);
  // Front legs.
  poly(ctx, [
    [450, 700],
    [452, 900],
    [486, 900],
    [490, 720],
  ]);
  poly(ctx, [
    [520, 700],
    [524, 900],
    [558, 900],
    [556, 720],
  ]);
  // Ears, then head, then snout.
  poly(ctx, [
    [440, 470],
    [418, 360],
    [486, 444],
  ], G);
  poly(ctx, [
    [560, 470],
    [582, 360],
    [514, 444],
  ], G);
  ctx.beginPath();
  ctx.ellipse(500, 500, 72, 64, 0, 0, Math.PI * 2);
  ctx.fill();
  poly(ctx, [
    [470, 520],
    [500, 600],
    [530, 520],
  ]);
}

