import { PARTY, drawFox, drawKatana } from "./silhouettes";

// Point clouds the particles fly between, one per chapter. Every formation has
// exactly N points, each stored as x, y, z, tone.
//
// tone < 1        white at that intensity
// 1 <= tone < 2   orange at intensity (tone - 1)
// 2 <= tone < 10  belongs to group floor(tone - 2), intensity fract(tone): lit
//                 orange when that group is in focus
// tone >= 10      a sakura petal at intensity (tone - 10): pink, and it falls

export type Formation = Float32Array;

function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function maker(N: number, seed: number) {
  const out = new Float32Array(N * 4);
  const r = rng(seed);
  const g = () => {
    const u = Math.max(1e-7, r());
    return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * r());
  };
  const put = (i: number, x: number, y: number, z: number, t: number) => {
    out[i * 4] = x;
    out[i * 4 + 1] = y;
    out[i * 4 + 2] = z;
    out[i * 4 + 3] = t;
  };
  return { out, r, g, put };
}

/** Background dust shared by every formation, so nothing ever fully disappears. */
function dust(m: ReturnType<typeof maker>, i: number) {
  const a = m.r() * Math.PI * 2;
  const rad = 2.4 + m.r() * 2.2;
  m.put(i, Math.cos(a) * rad, m.g() * 0.55, Math.sin(a) * rad - 0.6, 0.06 + m.r() * 0.12);
}

/** Before anything loads: a slow galaxy of noise. */
export function chaos(N: number): Formation {
  const m = maker(N, 1);
  for (let i = 0; i < N; i++) {
    const a = m.r() * Math.PI * 2;
    const rad = Math.pow(m.r(), 0.6) * 3.4;
    const arm = Math.sin(a * 2 + rad * 1.4) * 0.25;
    m.put(i, Math.cos(a) * rad, m.g() * 0.2 + arm * 0.3, Math.sin(a) * rad, 0.08 + m.r() * 0.25);
  }
  return m.out;
}

/** About: a small neural network, one path through it lit. */
export function network(N: number): Formation {
  const m = maker(N, 3);
  const sizes = [5, 8, 10, 8, 3];
  const nodes = sizes.map((s, l) =>
    Array.from({ length: s }, (_, k) => [-1.25 + (l * 2.5) / (sizes.length - 1), ((k - (s - 1) / 2) * 0.27), (m.r() - 0.5) * 0.35] as const)
  );
  const path = sizes.map((s) => Math.floor(m.r() * s));
  for (let i = 0; i < N; i++) {
    const u = m.r();
    if (u < 0.3) {
      const l = Math.floor(m.r() * sizes.length);
      const k = Math.floor(m.r() * sizes[l]);
      const [x, y, z] = nodes[l][k];
      const lit = path[l] === k || l === sizes.length - 1;
      m.put(i, x + m.g() * 0.03, y + m.g() * 0.03, z + m.g() * 0.03, lit ? 1.6 + m.r() * 0.35 : 0.55 + m.r() * 0.4);
    } else if (u < 0.92) {
      const l = Math.floor(m.r() * (sizes.length - 1));
      const lit = m.r() < 0.12;
      const a = lit ? path[l] : Math.floor(m.r() * sizes[l]);
      const b = lit ? path[l + 1] : Math.floor(m.r() * sizes[l + 1]);
      const t = m.r();
      const [x1, y1, z1] = nodes[l][a];
      const [x2, y2, z2] = nodes[l + 1][b];
      m.put(i, x1 + (x2 - x1) * t + m.g() * 0.004, y1 + (y2 - y1) * t + m.g() * 0.004, z1 + (z2 - z1) * t, lit ? 1.25 + m.r() * 0.3 : 0.1 + m.r() * 0.16);
    } else dust(m, i);
  }
  return m.out;
}

/** Now: a vortex of mail narrowing to three decisions. */
export function funnel(N: number): Formation {
  const m = maker(N, 4);
  const out = [-0.42, 0, 0.42];
  for (let i = 0; i < N; i++) {
    const u = m.r();
    if (u < 0.8) {
      const d = Math.pow(m.r(), 0.75);
      const rad = 1.55 * Math.pow(1 - d, 1.5) + 0.05;
      const a = m.r() * Math.PI * 2 + d * 7;
      const arm = Math.floor(m.r() * 5);
      const aa = (arm / 5) * Math.PI * 2 + d * 9 + m.g() * 0.18;
      const ang = m.r() < 0.55 ? aa : a;
      m.put(i, Math.cos(ang) * rad, 0.95 - d * 1.6 + m.g() * 0.02, Math.sin(ang) * rad, 0.14 + d * 0.6 + m.r() * 0.15);
    } else if (u < 0.9) {
      const k = Math.floor(m.r() * 3);
      m.put(i, out[k] + m.g() * 0.045, -1.02 + m.g() * 0.045, m.g() * 0.045, 1.55 + m.r() * 0.4);
    } else if (u < 0.95) {
      const k = Math.floor(m.r() * 3);
      const t = m.r();
      m.put(i, out[k] * t + m.g() * 0.01, -0.65 - t * 0.37, m.g() * 0.01, 1.2 + t * 0.4);
    } else dust(m, i);
  }
  return m.out;
}

/** Research: a reward landscape, with the policy's path climbing to the peak. */
const H = (x: number, z: number) =>
  0.95 * Math.exp(-((x - 0.6) ** 2 + (z + 0.25) ** 2) / 0.3) +
  0.42 * Math.exp(-((x + 0.85) ** 2 + (z - 0.6) ** 2) / 0.22) +
  0.07 * Math.sin(x * 3.1) * Math.cos(z * 2.6) -
  0.55;

export function landscape(N: number): Formation {
  const m = maker(N, 5);
  const L = 1.6;
  const lines = 46;
  for (let i = 0; i < N; i++) {
    const u = m.r();
    if (u < 0.84) {
      const along = (m.r() * 2 - 1) * L;
      const q = ((Math.floor(m.r() * lines) / (lines - 1)) * 2 - 1) * L;
      const [x, z] = m.r() < 0.5 ? [along, q] : [q, along];
      const h = H(x, z);
      m.put(i, x, h, z, 0.12 + (h + 0.55) * 0.55 + m.r() * 0.08);
    } else if (u < 0.96) {
      const t = Math.pow(m.r(), 0.8);
      const x = -1.35 + (0.6 + 1.35) * t + Math.sin(t * 11) * 0.16 * (1 - t);
      const z = -1.25 + (-0.25 + 1.25) * t + Math.cos(t * 9) * 0.14 * (1 - t);
      m.put(i, x + m.g() * 0.012, H(x, z) + 0.035 + m.g() * 0.012, z + m.g() * 0.012, 1.25 + t * 0.7);
    } else dust(m, i);
  }
  return m.out;
}

/** Work: four objects, one per build, in a two by two grid. Groups 0..3. */
export function builds(N: number): Formation {
  const m = maker(N, 6);
  const at = [
    [-0.55, 0.52],
    [0.55, 0.52],
    [-0.55, -0.55],
    [0.55, -0.55],
  ];
  const s = 0.34;
  for (let i = 0; i < N; i++) {
    if (m.r() > 0.95) {
      dust(m, i);
      continue;
    }
    const gI = Math.floor(m.r() * 4);
    const [cx, cy] = at[gI];
    let x = 0;
    let y = 0;
    let z = 0;
    let k = 0.3 + m.r() * 0.6;
    if (gI === 0) {
      // WebMorph: an element box with its selection frame.
      if (m.r() < 0.6) {
        const e = Math.floor(m.r() * 12);
        const t = m.r() * 2 - 1;
        const sx = e & 1 ? 1 : -1;
        const sy = e & 2 ? 1 : -1;
        const ax = Math.floor(e / 4);
        [x, y, z] = ax === 0 ? [t, sx, sy] : ax === 1 ? [sx, t, sy] : [sx, sy, t];
        x *= s * 0.85;
        y *= s * 0.6;
        z *= s * 0.6;
        k = 0.7 + m.r() * 0.29;
      } else {
        x = (m.r() * 2 - 1) * s * 0.7;
        y = (m.r() * 2 - 1) * s * 0.45;
        z = (m.r() * 2 - 1) * s * 0.45;
        k = 0.2 + m.r() * 0.3;
      }
    } else if (gI === 1) {
      // VizData: bars.
      const hs = [0.35, 0.62, 0.45, 0.95, 0.7];
      const b = Math.floor(m.r() * 5);
      x = (b - 2) * s * 0.42 + (m.r() - 0.5) * s * 0.26;
      y = -s + m.r() * hs[b] * s * 2;
      z = (m.r() - 0.5) * s * 0.26;
    } else if (gI === 2) {
      // Reverse Repo: a file tree.
      const P = [
        [0, 0.8],
        [-0.6, 0.1],
        [0, 0.1],
        [0.6, 0.1],
      ];
      const leaves: number[][] = [];
      for (let a = 0; a < 3; a++) for (let b = 0; b < 3; b++) leaves.push([P[a + 1][0] + (b - 1) * 0.22, -0.75, a + 1]);
      if (m.r() < 0.35) {
        const n = m.r() < 0.3 ? P[Math.floor(m.r() * 4)] : leaves[Math.floor(m.r() * 9)];
        x = n[0] + m.g() * 0.05;
        y = n[1] + m.g() * 0.05;
        z = m.g() * 0.05;
        k = 0.75 + m.r() * 0.24;
      } else {
        const t = m.r();
        const [a, b] = m.r() < 0.35 ? [P[0], P[1 + Math.floor(m.r() * 3)]] : (() => {
          const l = leaves[Math.floor(m.r() * 9)];
          return [P[l[2]], l];
        })();
        x = a[0] + (b[0] - a[0]) * t;
        y = a[1] + (b[1] - a[1]) * t;
        z = m.g() * 0.01;
        k = 0.2 + m.r() * 0.25;
      }
      x *= s;
      y *= s;
      z *= s;
    } else {
      // Deepfake detection: a face split into real and fake halves, the fake one glitched.
      const th = Math.acos(m.r() * 2 - 1);
      const ph = m.r() * Math.PI * 2;
      x = Math.sin(th) * Math.cos(ph);
      y = Math.cos(th) * 1.15;
      z = Math.sin(th) * Math.sin(ph);
      if (x > 0) {
        const slice = Math.floor((y + 1.2) * 6);
        x += 0.12 + (slice % 3) * 0.06;
      } else x -= 0.08;
      x *= s * 0.8;
      y *= s * 0.8;
      z *= s * 0.8;
    }
    m.put(i, cx + x, cy + y, z, 2 + gI + Math.min(0.99, k));
  }
  return m.out;
}


/** Petals scattered through a box; the shader makes them fall and drift. */
function petal(m: ReturnType<typeof maker>, i: number, centers: number[][]) {
  const c = centers[Math.floor(m.r() * centers.length)];
  const a = c[3];
  const u = m.g() * 0.032;
  const v = m.g() * 0.014;
  // The fraction carries the petal's phase, so all of its points fall together.
  m.put(i, c[0] + u * Math.cos(a) - v * Math.sin(a), c[1] + u * Math.sin(a) + v * Math.cos(a), c[2], 10 + c[4]);
}
function petalCenters(m: ReturnType<typeof maker>, n: number) {
  return Array.from({ length: n }, () => [(m.r() * 2 - 1) * 2.8, (m.r() * 2 - 1) * 1.7, (m.r() * 2 - 1) * 1.1, m.r() * Math.PI, m.r() * 0.99]);
}

/** Contact: a torii gate under the moon, ripples at its feet, petals falling. */
export function torii(N: number): Formation {
  const m = maker(N, 10);
  const petals = petalCenters(m, 130);
  const fox = sampleDraw(drawFox);
  const box = (x0: number, x1: number, y0: number, y1: number, d: number, k: () => number, bend = 0) => {
    const x = x0 + (x1 - x0) * m.r();
    const t = (x - (x0 + x1) / 2) / ((x1 - x0) / 2);
    const y = y0 + (y1 - y0) * m.r() + bend * Math.pow(Math.abs(t), 3.2);
    return [x, y, (m.r() * 2 - 1) * d, k()];
  };
  for (let i = 0; i < N; i++) {
    if (m.r() < 0.13 && fox.x.length) {
      // A kitsune keeps watch at the gate.
      const k = pick(m, fox);
      const x = (fox.x[k] / 1000 - 0.5) * 0.95;
      const y = -(fox.y[k] / 1000 - 0.5) * 0.95 - 0.72;
      m.put(i, x, y, 0.3 + m.g() * 0.01, charTone(m, fox.kind[k], fox.edge[k]));
      continue;
    }
    const u = m.r();
    let p: number[];
    if (u < 0.2) {
      // Pillars, leaning in a little.
      const side = m.r() < 0.5 ? -1 : 1;
      const y = -1.15 + m.r() * 1.78;
      const lean = (0.63 - (y + 1.15) * 0.025) * side;
      const a = m.r() * Math.PI * 2;
      p = [lean + Math.cos(a) * 0.06, y, Math.sin(a) * 0.06, 1.5 + m.r() * 0.45];
    } else if (u < 0.3) {
      p = box(-1.12, 1.12, 0.7, 0.8, 0.07, () => (m.r() < 0.5 ? 0.75 + m.r() * 0.2 : 1.6 + m.r() * 0.3), 0.16);
    } else if (u < 0.35) {
      p = box(-0.98, 0.98, 0.6, 0.68, 0.06, () => 1.45 + m.r() * 0.4, 0.06);
    } else if (u < 0.42) {
      p = box(-0.9, 0.9, 0.3, 0.38, 0.05, () => 1.45 + m.r() * 0.4);
    } else if (u < 0.44) {
      p = box(-0.08, 0.08, 0.38, 0.6, 0.04, () => 0.85 + m.r() * 0.14);
    } else if (u < 0.6) {
      // The moon.
      const rim = m.r() < 0.3;
      const a = m.r() * Math.PI * 2;
      const rr = rim ? 0.92 : 0.92 * Math.sqrt(m.r());
      p = [Math.cos(a) * rr, 0.3 + Math.sin(a) * rr, -1.3, rim ? 0.4 + m.r() * 0.2 : 0.07 + m.r() * 0.08];
    } else if (u < 0.75) {
      // Ripples on the water at its feet.
      const ring = Math.floor(m.r() * 9);
      const a = m.r() * Math.PI * 2;
      const rr = 0.25 + ring * 0.24 + m.g() * 0.006;
      p = [Math.cos(a) * rr * 1.5, -1.17, Math.sin(a) * rr * 0.6, 0.1 + (1 - ring / 9) * 0.3];
    } else if (u < 0.95) {
      petal(m, i, petals);
      continue;
    } else {
      dust(m, i);
      continue;
    }
    m.put(i, p[0], p[1], p[2], p[3]);
  }
  return m.out;
}

/* Characters ----------------------------------------------------------------- */

type Sample = { x: number[]; y: number[]; kind: number[]; edge: number[]; mask: Uint8Array };

/** Rasterise a silhouette and keep every lit pixel, its colour kind and whether it is on the rim. */
function sampleDraw(draw: (ctx: CanvasRenderingContext2D) => void, R = 7): Sample {
  const S = 1000;
  const c = document.createElement("canvas");
  c.width = S;
  c.height = S;
  const ctx = c.getContext("2d", { willReadFrequently: true })!;
  draw(ctx);
  const d = ctx.getImageData(0, 0, S, S).data;
  const lit = (x: number, y: number) => {
    if (x < 0 || y < 0 || x >= S || y >= S) return false;
    const i = (y * S + x) * 4;
    return Math.max(d[i], d[i + 1], d[i + 2]) > 128;
  };
  const out: Sample = { x: [], y: [], kind: [], edge: [], mask: new Uint8Array((S / 2) * (S / 2)) };
  for (let y = 0; y < S; y += 2)
    for (let x = 0; x < S; x += 2) {
      const i = (y * S + x) * 4;
      const r = d[i];
      const g = d[i + 1];
      const b = d[i + 2];
      if (Math.max(r, g, b) < 128) continue;
      out.x.push(x);
      out.y.push(y);
      // The figure's shape, for occluding what stands behind it (ground excluded).
      if (!(b > 128 && r < 128 && g < 128)) out.mask[(y / 2) * (S / 2) + x / 2] = 1;
      const hr = r > 128;
      const hg = g > 128;
      const hb = b > 128;
      // white 0, red 1, blue 2, green 3, cyan (wind) 4, magenta (wind accent) 5, yellow (steel) 6
      out.kind.push(hr && hg && hb ? 0 : hr && hb ? 5 : hg && hb ? 4 : hr && hg ? 6 : hr ? 1 : hg ? 3 : 2);
      out.edge.push(!lit(x + R, y) || !lit(x - R, y) || !lit(x, y + R) || !lit(x, y - R) ? 1 : 0);
    }
  return out;
}

/** A random rim pixel. */
function pickRim(m: ReturnType<typeof maker>, sm: Sample & { rim?: number[] }) {
  if (!sm.rim) sm.rim = sm.edge.flatMap((e, k) => (e ? [k] : []));
  return sm.rim[Math.floor(m.r() * sm.rim.length)];
}

/** Pick a sampled pixel, favouring the rim so the outline reads clearly. */
function pick(m: ReturnType<typeof maker>, sm: Sample & { rim?: number[] }) {
  if (!sm.rim) sm.rim = sm.edge.flatMap((e, k) => (e ? [k] : []));
  if (sm.rim.length && m.r() < 0.38) return sm.rim[Math.floor(m.r() * sm.rim.length)];
  return Math.floor(m.r() * sm.x.length);
}

/** Tone for a sampled pixel: dim body with a bright rim, accent parts glowing. */
function charTone(m: ReturnType<typeof maker>, kind: number, edge: number) {
  if (kind === 1) return 1.55 + m.r() * 0.44;
  if (kind === 4) return 30 + (edge ? 0.85 + m.r() * 0.14 : 0.26 + m.r() * 0.14);
  if (kind === 5) return 31.55 + m.r() * 0.44;
  if (kind === 3) return edge ? 20.75 + m.r() * 0.24 : 20.4 + m.r() * 0.2;
  if (kind === 2) return 0.18 + m.r() * 0.14;
  return edge ? 0.85 + m.r() * 0.14 : 0.24 + m.r() * 0.14;
}

/**
 * The trail of a cut: a thin arc, sharp along its outer edge and tapering to
 * nothing at both ends, white hot at the edge and burning crimson behind it.
 */
function slash(m: ReturnType<typeof maker>, i: number, cx: number, cy: number, R: number, a0: number, a1: number, w: number, z: number, glow: number) {
  const t = m.r();
  const ang = a0 + t * (a1 - a0);
  const thick = w * Math.pow(Math.sin(Math.PI * t), 0.9) * (0.35 + 0.65 * t);
  const halo = m.r() < 0.22;
  const d = halo ? thick * (0.4 + m.r() * 1.2) : thick * Math.pow(m.r(), 1.7);
  const rr = R - d + (halo ? m.g() * 0.02 : 0);
  const x = cx + Math.cos(ang) * rr;
  const y = cy + Math.sin(ang) * rr;
  const k = thick > 0 ? d / thick : 1;
  // Outer edge in white steel so the glint crosses it; behind it, crimson fading out.
  const tone = halo ? 20.05 + m.r() * 0.08 * glow : k < 0.18 ? 40 + (0.75 + m.r() * 0.24) * glow : 20 + (0.75 - k * 0.5) * glow * (0.8 + m.r() * 0.2);
  m.put(i, x, y, z + m.g() * 0.01, tone);
}

/** Index: a black steel katana laid flat, its edge burning crimson, the trail of a cut behind it. */
export function katana(N: number): Formation {
  const m = maker(N, 11);
  // A thin rim: the blade is only a few dozen pixels tall, its faces must stay visible.
  const sm = sampleDraw(drawKatana, 3);
  const n = sm.x.length;
  const edgeIdx = sm.kind.flatMap((k, j) => (k === 4 ? [j] : []));
  const SC = 3.3;
  const OX = -0.05;
  const OY = 0.06;
  const petals = petalCenters(m, 18);
  const hidden = (x: number, y: number) => {
    const px = Math.round((((x - OX) / SC + 0.5) * 1000) / 2);
    const py = Math.round((((OY - y) / SC + 0.5) * 1000) / 2);
    if (px < 2 || py < 2 || px >= 498 || py >= 498) return false;
    for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) if (sm.mask[(py + dy) * 500 + px + dx]) return true;
    return false;
  };
  const at = (k: number) => [(sm.x[k] / 1000 - 0.5) * SC + OX, -(sm.y[k] / 1000 - 0.5) * SC + OY];
  const deg = Math.PI / 180;
  for (let i = 0; i < N; i++) {
    const u = m.r();
    if (u < 0.54 && n) {
      const k = m.r() < 0.25 && sm.edge.some(Boolean) ? pickRim(m, sm) : Math.floor(m.r() * n);
      const kd = sm.kind[k];
      const e = sm.edge[k];
      let tone: number;
      // Blackened steel that still catches the glint, and a hardened edge burning crimson.
      if (kd === 6) tone = 40 + (e ? 0.85 + m.r() * 0.12 : 0.22 + m.r() * 0.12);
      else if (kd === 3) tone = 40 + (e ? 0.55 + m.r() * 0.15 : 0.06 + m.r() * 0.05);
      else if (kd === 4) tone = 20 + (e ? 0.9 + m.r() * 0.09 : 0.5 + m.r() * 0.3);
      else if (kd === 1) tone = 1.75 + m.r() * 0.24;
      else if (kd === 2) tone = 0.08 + m.r() * 0.06;
      else tone = e ? 0.78 + m.r() * 0.2 : 0.26 + m.r() * 0.12;
      const [x, y] = at(k);
      // A little depth across the sword so dragging shows it in 3D.
      m.put(i, x + m.g() * 0.0015, y + m.g() * 0.0015, 0.1 + m.g() * 0.008, tone);
    } else if (u < 0.86) {
      // The cut it just made, and a fainter second one, both behind the sword.
      let tries = 0;
      const main = u < 0.78;
      do {
        // A long diagonal cut, upper right to lower left, bowing slightly, crossing behind the blade.
        if (main) slash(m, i, 2.68, -4.39, 5.37, 104 * deg, 138 * deg, 0.085, -0.08, 1);
        else slash(m, i, 2.86, -4.3, 5.3, 106 * deg, 133 * deg, 0.035, -0.12, 0.55);
      } while (hidden(m.out[i * 4], m.out[i * 4 + 1]) && ++tries < 8);
      if (tries >= 8) dust(m, i);
    } else if (u < 0.866 && edgeIdx.length) {
      // Sparks thrown off the edge.
      const [x, y] = at(edgeIdx[Math.floor(m.r() * edgeIdx.length)]);
      const r = 0.02 + Math.pow(m.r(), 2.5) * 0.22;
      const a = -Math.PI / 2 + m.g() * 0.9;
      m.put(i, x + Math.cos(a) * r * 1.6, y + Math.sin(a) * r * 0.8, 0.1 + m.g() * 0.05, 20.5 + m.r() * 0.49);
    } else if (u < 0.94) petal(m, i, petals);
    else dust(m, i);
  }
  return m.out;
}

/** Experience: the party, three heroes. Groups 0..2 follow roles order, 0 is now. */
export function party(N: number): Formation {
  const m = maker(N, 12);
  // PARTY is drawn left to right: scout (oldest team), mage, swordsman (now).
  const groups = [2, 1, 0];
  const sms = PARTY.map((d) => sampleDraw(d));
  const SC = 2.7;
  for (let i = 0; i < N; i++) {
    const u = m.r();
    if (u < 0.88) {
      const f = Math.floor(m.r() * 3);
      const sm = sms[f];
      const k = pick(m, sm);
      const x = (sm.x[k] / 1000 - 0.5) * SC;
      const y = -(sm.y[k] / 1000 - 0.5) * SC + 0.15;
      const e = sm.edge[k];
      const kd = sm.kind[k];
      const inten = kd === 1 ? 0.99 : kd === 2 ? 0.4 : e ? 0.9 + m.r() * 0.09 : 0.3 + m.r() * 0.14;
      m.put(i, x + m.g() * 0.003, y + m.g() * 0.003, m.g() * 0.03, 2 + groups[f] + Math.min(0.99, inten));
    } else if (u < 0.95) {
      // The ground they stand on.
      m.put(i, (m.r() * 2 - 1) * 1.7, -1.08 + m.g() * 0.01, (m.r() * 2 - 1) * 0.4, 0.12 + m.r() * 0.12);
    } else dust(m, i);
  }
  return m.out;
}
