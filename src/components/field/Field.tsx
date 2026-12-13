"use client";

import { useEffect, useRef } from "react";
import { CHAPTERS, LAST, clampCh, field, isResumeOpen, progress } from "./store";
import { builds, chaos, funnel, katana, landscape, network, party, torii, type Formation } from "./formations";

// About a hundred thousand points that fly between formations, one per chapter.
// Positions are stateless: each frame the vertex shader blends formation A into
// formation B with a per-point delay and a swirl in the middle of the flight.

const VERT = `#version 300 es
precision highp float;
in vec4 aA;
in vec4 aB;
in float aSeed;
uniform mat4 uProj;
uniform mat4 uView;
uniform float uMix;
uniform float uTime;
uniform float uSize;
uniform float uAspect;
uniform float uFocus;
uniform float uEnergy;
uniform vec3 uMouse;
out vec3 vCol;

// Twilight palette: moonlight, sakura, blossom, and crimson for the blade.
const vec3 W = vec3(.9, .92, 1.);
const vec3 O = vec3(1., .56, .74);
const vec3 P = vec3(1., .8, .88);
const vec3 CR = vec3(1., .1, .2);

vec3 flow(vec3 p, float t) {
  return vec3(sin(p.y * 1.7 + t * .31) + sin(p.z * 2.3 - t * .23),
              sin(p.z * 1.9 + t * .27) + sin(p.x * 2.1 + t * .35),
              sin(p.x * 1.5 - t * .29) + sin(p.y * 2.7 + t * .21)) * .5;
}
vec3 col(float k) {
  if (k >= 40.) return W * (k - 40.);
  if (k >= 30.) {
    float j = k - 30.;
    return j < 1. ? W * j : O * (j - 1.);
  }
  if (k >= 20.) return CR * (k - 20.);
  if (k >= 10.) return P * .95;
  if (k < 1.) return W * k;
  if (k < 2.) return O * (k - 1.);
  float g = floor(k - 2.);
  float i = fract(k - 2.);
  if (abs(g - uFocus) < .5) return O * (.55 + i * .7);
  return W * i * (uFocus < -.5 ? 1. : .4);
}
// Petals fall through a loop and sway; everything else holds its place.
vec3 place(vec4 a) {
  // Hair, scarf and coat move in the wind, more the further they trail.
  if (a.w >= 30. && a.w < 40.) {
    float w = clamp((.35 - a.x) * .9, 0., 1.2);
    vec3 q = a.xyz;
    q.x += sin(uTime * 1.3 + a.y * 7. + a.x * 4.) * .022 * w;
    q.y += sin(uTime * 1.8 + a.x * 8.) * .036 * w + sin(uTime * 3.1 + a.x * 17.) * .008 * w;
    return q;
  }
  if (a.w < 10. || a.w >= 20.) return a.xyz;
  float ph = fract(a.w);
  float sp = .045 + ph * .05;
  float y = mod(a.y - uTime * sp + 1.8, 3.6) - 1.8;
  return vec3(a.x + sin(uTime * .4 + ph * 40.) * .18, y, a.z + cos(uTime * .3 + ph * 23.) * .1);
}
void main() {
  float e = clamp((uMix - aSeed * .35) / .65, 0., 1.);
  e = e * e * (3. - 2. * e);
  vec3 p = mix(place(aA), place(aB), e);
  float petal = mix(step(10., aA.w) * step(aA.w, 20.), step(10., aB.w) * step(aB.w, 20.), e);
  float mid = sin(e * 3.14159);
  p += flow(p * 1.1 + aSeed * 6.283, uTime * .5) * mid * .55;
  p += flow(p * 2.3 + aSeed * 2., uTime * .25) * (.008 + uEnergy * .05);

  vCol = mix(col(aA.w), col(aB.w), e) * (1. + uEnergy * .6);
  // Polished steel: a glint of light runs along the blade every few seconds.
  float steel = mix(step(40., aA.w), step(40., aB.w), e);
  float gp = mod(uTime * .7, 7.) - 2.;
  float gl = exp(-pow(dot(p.xy, vec2(.99, .12)) - gp, 2.) * 26.) * steel;
  vCol += (W * 1.8 + O * .5) * gl * (.4 + fract(aSeed * 31.));
  vec4 v = uView * vec4(p, 1.);
  vec4 c = uProj * v;
  vec2 ndc = c.xy / c.w;
  vec2 d = (ndc - uMouse.xy) * vec2(uAspect, 1.);
  float L = length(d);
  float f = uMouse.z * exp(-L * L * 14.);
  ndc += (d / max(L, 1e-3)) / vec2(uAspect, 1.) * f * .07;
  c.xy = ndc * c.w;
  gl_Position = c;
  gl_PointSize = uSize * (1. + f * 1.2 + mid * .6 + petal * .9) / max(.5, -v.z);
  vCol *= 1. + f * 1.5;
}`;

const FRAG = `#version 300 es
precision highp float;
in vec3 vCol;
uniform float uGain;
out vec4 o;
void main() {
  vec2 q = gl_PointCoord * 2. - 1.;
  float r = dot(q, q);
  if (r > 1.) discard;
  float a = (1. - r);
  a *= a;
  o = vec4(vCol * a * uGain, 1.);
}`;

const BG_VERT = `#version 300 es
in vec2 p;
out vec2 vUv;
void main() {
  vUv = p * .5 + .5;
  gl_Position = vec4(p, 0., 1.);
}`;

const BG_FRAG = `#version 300 es
precision highp float;
in vec2 vUv;
uniform vec2 uGlow;
uniform float uAspect;
out vec4 o;
void main() {
  // Sumi ink night: near black, a faint ember warmth behind the scene, low mist.
  vec3 top = vec3(.012, .011, .018);
  vec3 bot = vec3(.034, .026, .036);
  vec3 c = mix(bot, top, smoothstep(0., 1., vUv.y));
  vec2 q = (vUv - uGlow) * vec2(uAspect, 1.);
  c += vec3(.11, .03, .06) * exp(-dot(q, q) * 2.6) * .5;
  c += vec3(.03, .022, .032) * exp(-pow((vUv.y - .14) * 5., 2.));
  o = vec4(c, 1.);
}`;

// Per chapter: camera tilt, whether it spins, and where it sits on wide and tall screens.
const TILT = [0, 0.12, 0.42, 0.62, 0.05, 0.04, 0.06];
const SPIN = [0, 0.08, 0.11, 0.05, 0, 0, 0];
const WIDE_X = [0.72, 1.15, 1.2, 1.05, 1.2, 1.1, 1.2];
const WIDE_Y = [0.05, 0, 0, -0.05, 0, -0.05, 0.05];
const TALL_Y = [0.75, 0.95, 0.95, 0.95, 0.95, 0.95, 0.95];
// On tall screens, how much of the width each formation may take (the name is the widest).
const TALL_K = [0.78, 1.15, 1.15, 1.05, 1.2, 1.15, 1.2];

function lerpArr(a: number[], p: number) {
  const i = Math.floor(p);
  const f = p - i;
  return a[Math.min(LAST, i)] * (1 - f) + a[Math.min(LAST, i + 1)] * f;
}

type M = Float32Array;
const mul = (a: M, b: M) => {
  const o = new Float32Array(16);
  for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) o[j * 4 + i] = a[i] * b[j * 4] + a[4 + i] * b[j * 4 + 1] + a[8 + i] * b[j * 4 + 2] + a[12 + i] * b[j * 4 + 3];
  return o;
};
const persp = (fov: number, asp: number, n: number, f: number) => {
  const t = 1 / Math.tan(fov / 2);
  return new Float32Array([t / asp, 0, 0, 0, 0, t, 0, 0, 0, 0, (f + n) / (n - f), -1, 0, 0, (2 * f * n) / (n - f), 0]);
};
const rx = (a: number) => new Float32Array([1, 0, 0, 0, 0, Math.cos(a), Math.sin(a), 0, 0, -Math.sin(a), Math.cos(a), 0, 0, 0, 0, 1]);
const ry = (a: number) => new Float32Array([Math.cos(a), 0, -Math.sin(a), 0, 0, 1, 0, 0, Math.sin(a), 0, Math.cos(a), 0, 0, 0, 0, 1]);
const tr = (x: number, y: number, z: number) => new Float32Array([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, x, y, z, 1]);
const sc = (s: number) => new Float32Array([s, 0, 0, 0, 0, s, 0, 0, 0, 0, s, 0, 0, 0, 0, 1]);

function compile(gl: WebGL2RenderingContext, type: number, src: string) {
  const s = gl.createShader(type)!;
  gl.shaderSource(s, src);
  gl.compileShader(s);
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s) ?? "shader");
  return s;
}

export default function Field() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const small = Math.min(window.innerWidth, window.innerHeight) < 700;
    const N = small ? 60000 : 120000;

    // ---- Input: wheel, touch and keys move along the film; the page never scrolls.
    let idle = 0;
    let lastDir = 1;
    const snap = () => {
      const t = field.target;
      const f = t - Math.floor(t);
      field.target = clampCh(lastDir > 0 ? (f > 0.12 ? Math.ceil(t) : Math.floor(t)) : f < 0.88 ? Math.floor(t) : Math.ceil(t));
    };
    const nudge = (d: number) => {
      lastDir = Math.sign(d) || lastDir;
      field.target = clampCh(field.target + d);
      clearTimeout(idle);
      idle = window.setTimeout(snap, 170);
    };
    const owns = (t: EventTarget | null) => isResumeOpen() || !!(t as Element | null)?.closest?.("[data-own-scroll], [cmdk-root]");
    const onWheel = (e: WheelEvent) => {
      if (owns(e.target)) return;
      const d = e.deltaMode === 1 ? e.deltaY * 30 : e.deltaY;
      nudge(Math.abs(d) >= 60 ? Math.sign(d) * 0.36 : d / 650);
    };
    let ty = 0;
    let tx = 0;
    let touching = false;
    const onTouchStart = (e: TouchEvent) => {
      if (owns(e.target)) return;
      touching = true;
      ty = e.touches[0].clientY;
      tx = e.touches[0].clientX;
    };
    const onTouchMove = (e: TouchEvent) => {
      if (!touching) return;
      const y = e.touches[0].clientY;
      const x = e.touches[0].clientX;
      if (Math.abs(y - ty) > Math.abs(x - tx) * 0.6) nudge((ty - y) / (window.innerHeight * 0.55));
      else drag.yaw += (x - tx) * 0.006;
      ty = y;
      tx = x;
    };
    const onTouchEnd = () => {
      touching = false;
    };
    const onKey = (e: KeyboardEvent) => {
      if (isResumeOpen() || e.metaKey || e.ctrlKey || e.altKey) return;
      if ((e.target as Element).closest?.("input, textarea, [cmdk-root]")) return;
      const k = e.key;
      if (k === "ArrowDown" || k === "PageDown" || k === " " || k === "ArrowRight") {
        e.preventDefault();
        field.target = clampCh(Math.round(field.target) + 1);
      } else if (k === "ArrowUp" || k === "PageUp" || k === "ArrowLeft") {
        e.preventDefault();
        field.target = clampCh(Math.round(field.target) - 1);
      } else if (k === "Home") field.target = 0;
      else if (k === "End") field.target = LAST;
    };

    // Pointer: the cloud leans toward it and parts around it. Drag to turn it.
    const mouse = { x: 0, y: 0, on: 0, want: 0 };
    const drag = { yaw: 0, tilt: 0, down: false, px: 0, py: 0 };
    const onMove = (e: PointerEvent) => {
      mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.y = -((e.clientY / window.innerHeight) * 2 - 1);
      mouse.want = e.pointerType === "mouse" ? 1 : 0;
      if (drag.down) {
        drag.yaw += (e.clientX - drag.px) * 0.005;
        drag.tilt = Math.max(-0.6, Math.min(0.6, drag.tilt + (e.clientY - drag.py) * 0.003));
        drag.px = e.clientX;
        drag.py = e.clientY;
      }
    };
    const onDown = (e: PointerEvent) => {
      if (e.target !== canvas || e.pointerType !== "mouse") return;
      drag.down = true;
      drag.px = e.clientX;
      drag.py = e.clientY;
      canvas.style.cursor = "grabbing";
    };
    const onUp = () => {
      drag.down = false;
      canvas.style.cursor = "";
    };
    const onLeave = () => (mouse.want = 0);

    window.addEventListener("wheel", onWheel, { passive: true });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: true });
    window.addEventListener("touchend", onTouchEnd);
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    document.documentElement.addEventListener("pointerleave", onLeave);

    const cleanupInput = () => {
      clearTimeout(idle);
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", onTouchEnd);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };

    // ---- WebGL.
    const gl = canvas.getContext("webgl2", { antialias: false, alpha: false, premultipliedAlpha: false, powerPreference: "high-performance" });
    let raf = 0;
    let last = performance.now();
    if (!gl) {
      // No GPU: the chapters still move.
      const tick = (now: number) => {
        raf = requestAnimationFrame(tick);
        const dt = Math.min(0.05, (now - last) / 1000);
        last = now;
        const p = progress.get();
        progress.set(p + (field.target - p) * (1 - Math.exp(-dt * 7)));
      };
      raf = requestAnimationFrame(tick);
      return () => {
        cancelAnimationFrame(raf);
        cleanupInput();
      };
    }

    let prog: WebGLProgram;
    try {
      prog = gl.createProgram()!;
      gl.attachShader(prog, compile(gl, gl.VERTEX_SHADER, VERT));
      gl.attachShader(prog, compile(gl, gl.FRAGMENT_SHADER, FRAG));
      gl.linkProgram(prog);
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(prog) ?? "link");
    } catch (e) {
      console.error(e);
      cleanupInput();
      return;
    }
    gl.useProgram(prog);
    const u = (n: string) => gl.getUniformLocation(prog, n);
    const U = {
      proj: u("uProj"),
      view: u("uView"),
      mix: u("uMix"),
      time: u("uTime"),
      size: u("uSize"),
      aspect: u("uAspect"),
      focus: u("uFocus"),
      energy: u("uEnergy"),
      mouse: u("uMouse"),
      gain: u("uGain"),
    };
    const locA = gl.getAttribLocation(prog, "aA");
    const locB = gl.getAttribLocation(prog, "aB");
    const locS = gl.getAttribLocation(prog, "aSeed");

    const seeds = new Float32Array(N);
    for (let i = 0; i < N; i++) seeds[i] = Math.random();
    const vao = gl.createVertexArray();
    gl.bindVertexArray(vao);
    const sb = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, sb);
    gl.bufferData(gl.ARRAY_BUFFER, seeds, gl.STATIC_DRAW);
    gl.enableVertexAttribArray(locS);
    gl.vertexAttribPointer(locS, 1, gl.FLOAT, false, 0, 0);

    const upload = (f: Formation) => {
      const b = gl.createBuffer()!;
      gl.bindBuffer(gl.ARRAY_BUFFER, b);
      gl.bufferData(gl.ARRAY_BUFFER, f, gl.STATIC_DRAW);
      return b;
    };
    const CHAOS = upload(chaos(N));
    const bufs: (WebGLBuffer | null)[] = [upload(katana(N)), upload(network(N)), upload(funnel(N)), upload(landscape(N)), upload(builds(N)), upload(party(N)), upload(torii(N))];
    const introAt = performance.now() + 250;

    let boundA: WebGLBuffer | null = null;
    let boundB: WebGLBuffer | null = null;
    const bind = (loc: number, b: WebGLBuffer, cur: WebGLBuffer | null) => {
      if (b === cur) return b;
      gl.bindBuffer(gl.ARRAY_BUFFER, b);
      gl.enableVertexAttribArray(loc);
      gl.vertexAttribPointer(loc, 4, gl.FLOAT, false, 0, 0);
      return b;
    };

    // The sky: a quiet indigo gradient with a soft glow behind the formation.
    const bg = gl.createProgram()!;
    gl.attachShader(bg, compile(gl, gl.VERTEX_SHADER, BG_VERT));
    gl.attachShader(bg, compile(gl, gl.FRAGMENT_SHADER, BG_FRAG));
    gl.linkProgram(bg);
    const BGU = { glow: gl.getUniformLocation(bg, "uGlow"), aspect: gl.getUniformLocation(bg, "uAspect") };
    const bgVao = gl.createVertexArray();
    gl.bindVertexArray(bgVao);
    const bgBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, bgBuf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const bgLoc = gl.getAttribLocation(bg, "p");
    gl.enableVertexAttribArray(bgLoc);
    gl.vertexAttribPointer(bgLoc, 2, gl.FLOAT, false, 0, 0);
    gl.bindVertexArray(vao);
    gl.useProgram(prog);

    gl.disable(gl.DEPTH_TEST);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE);
    gl.clearColor(0.02, 0.02, 0.018, 1);

    let W = 0;
    let H = 0;
    let dpr = 1;
    const size = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      W = Math.floor(window.innerWidth * dpr);
      H = Math.floor(window.innerHeight * dpr);
      canvas.width = W;
      canvas.height = H;
      gl.viewport(0, 0, W, H);
    };
    size();
    window.addEventListener("resize", size);

    let yaw = 0;
    const t0 = performance.now();
    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      const real = Math.max(0, Math.min(0.3, (now - last) / 1000));
      const dt = Math.min(0.05, real);
      last = now;
      const t = reduce ? 0 : (now - t0) / 1000;

      // Chapter motion runs on wall time, so a slow GPU still arrives on time.
      const p0 = progress.get();
      const p = Math.abs(field.target - p0) < 0.0005 ? field.target : p0 + (field.target - p0) * (1 - Math.exp(-real * (reduce ? 20 : 3.2)));
      progress.set(p);

      const asp = W / H;
      const wide = asp > 1.05;
      const spin = lerpArr(SPIN, p);
      if (spin > 0.01) yaw += dt * spin;
      else yaw += (Math.round(yaw / (Math.PI * 2)) * Math.PI * 2 - yaw) * (1 - Math.exp(-dt * 2));
      if (!drag.down) {
        drag.yaw *= Math.exp(-dt * 0.8);
        drag.tilt *= Math.exp(-dt * 1.5);
      }
      mouse.on += (mouse.want - mouse.on) * (1 - Math.exp(-dt * 3));

      const scale = wide ? Math.min(1, asp / 1.45) : Math.min(1, asp * lerpArr(TALL_K, p));
      const ox = wide ? lerpArr(WIDE_X, p) * Math.min(1, asp / 1.6) : 0;
      const oy = wide ? lerpArr(WIDE_Y, p) : lerpArr(TALL_Y, p);
      const sway = Math.sin(t * 0.18) * 0.06;
      const view = mul(
        tr(ox + mouse.x * 0.06, oy + mouse.y * 0.04, -4.4),
        mul(rx(lerpArr(TILT, p) + drag.tilt - mouse.y * 0.08), mul(ry(yaw + sway + drag.yaw + mouse.x * 0.18), sc(scale)))
      );
      gl.uniformMatrix4fv(U.proj, false, persp((38 * Math.PI) / 180, asp, 0.1, 50));
      gl.uniformMatrix4fv(U.view, false, view);

      // Which two formations to blend.
      let A: WebGLBuffer;
      let B: WebGLBuffer;
      let mix: number;
      const intro = Math.max(0, Math.min(1, (now - introAt) / (reduce ? 1 : 2600)));
      const i = Math.min(LAST, Math.floor(p));
      if (!bufs[0] || intro < 1) {
        A = CHAOS;
        B = bufs[0] ?? CHAOS;
        mix = intro;
      } else {
        A = bufs[i]!;
        B = bufs[Math.min(LAST, i + 1)]!;
        mix = p - i;
      }
      boundA = bind(locA, A, boundA);
      boundB = bind(locB, B, boundB);

      const ch = Math.round(p);
      const focus = field.focus >= 0 ? field.focus : ch === 5 ? 0 : -1;
      gl.uniform1f(U.mix, mix);
      gl.uniform1f(U.time, t);
      gl.uniform1f(U.size, 6.2 * dpr * Math.sqrt(H / dpr / 900) * (small ? 1.25 : 1));
      gl.uniform1f(U.aspect, asp);
      gl.uniform1f(U.focus, focus);
      gl.uniform1f(U.energy, Math.min(1, field.energy()));
      gl.uniform3f(U.mouse, mouse.x, mouse.y, mouse.on);
        gl.uniform1f(U.gain, (small ? 0.6 : 0.46) * (1 + Math.max(0, 1 - p) * 0.45));

      // Sky first, then the particles added on top of it.
      gl.disable(gl.BLEND);
      gl.useProgram(bg);
      gl.bindVertexArray(bgVao);
      const vw = Math.tan((19 * Math.PI) / 180) * 4.4;
      gl.uniform2f(BGU.glow, 0.5 + (ox / (vw * asp)) * 0.5, 0.5 + (oy / vw) * 0.5);
      gl.uniform1f(BGU.aspect, asp);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      gl.enable(gl.BLEND);
      gl.useProgram(prog);
      gl.bindVertexArray(vao);
      gl.drawArrays(gl.POINTS, 0, N);
    };
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      cleanupInput();
      window.removeEventListener("resize", size);
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    };
  }, []);

  return <canvas ref={ref} aria-hidden className="fixed inset-0 z-0 block h-full w-full cursor-grab" data-chapters={CHAPTERS.length} />;
}
