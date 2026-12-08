"use client";

import * as React from "react";

export interface WarpCard {
  title: string;
  subtitle?: string;
  tags?: string[];
  image?: string;
  mesh?: string[];
}

export interface WarpCarouselProps {
  cards: WarpCard[];
  progress: number;
  onProgressChange?: (progress: number) => void;
  onSelect?: (index: number) => void;
  font?: string;
  ariaLabel?: string;
  className?: string;
  style?: React.CSSProperties;
}

const CW = 256;
const CH = 160;
const CR = 10;
const PITCH = 275; // distance between card centres
const STAGE_W = 667;
const STAGE_H = 246;
const MOBILE_STAGE_W = 320;
const MOBILE_STAGE_H = 180;
const MOBILE_SHIFT = 40;
const TABLET_STAGE_MIN_W = 460;
const TABLET_START = 768;
const WIDE_STAGE_START = 1280;
const FLARE_START = 148;

function stageDimensions(width: number) {
  if (width < TABLET_START) {
    return {
      width: MOBILE_STAGE_W,
      height: MOBILE_STAGE_H,
      mobile: true,
    };
  }

  const tabletProgress = Math.min(
    (width - TABLET_START) / (WIDE_STAGE_START - TABLET_START),
    1,
  );
  return {
    width: TABLET_STAGE_MIN_W + (STAGE_W - TABLET_STAGE_MIN_W) * tabletProgress,
    height: STAGE_H,
    mobile: false,
  };
}

function lensX(a: number, a1: number): number {
  const ah = FLARE_START + (Math.max(a1, FLARE_START + 40) - FLARE_START) * 0.4;
  if (a <= ah) return a;
  const L = Math.max(a1 - ah, 1);
  const d = a - ah;
  const u = Math.min(d / L, 1);
  return ah + d - 0.25 * L * u * u * u;
}

function parseColor(
  c: string,
  fallback: [number, number, number] = [0, 0, 0],
): [number, number, number] {
  const s = (c || "").trim();
  let m = /^#([0-9a-f]{3,8})$/i.exec(s);
  if (m) {
    let h = m[1];
    if (h.length <= 4)
      h = h
        .split("")
        .map((x) => x + x)
        .join("");
    const n = parseInt(h.slice(0, 6), 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }
  m = /^rgba?\(([^)]+)\)$/i.exec(s);
  if (m) {
    const p = m[1]
      .split(/[ ,/]+/)
      .filter(Boolean)
      .map((x) => parseFloat(x));
    return [p[0] || 0, p[1] || 0, p[2] || 0];
  }
  if (typeof document !== "undefined" && s) {
    const cv = document.createElement("canvas");
    cv.width = cv.height = 1;
    const cx = cv.getContext("2d");
    if (cx) {
      cx.fillStyle = s;
      cx.fillRect(0, 0, 1, 1);
      const d = cx.getImageData(0, 0, 1, 1).data;
      return [d[0], d[1], d[2]];
    }
  }
  return fallback;
}

function bspline(t: number, out: number[]) {
  const it = 1 - t;
  out[0] = (it * it * it) / 6;
  out[1] = (3 * t * t * t - 6 * t * t + 4) / 6;
  out[2] = (-3 * t * t * t + 3 * t * t + 3 * t + 1) / 6;
  out[3] = (t * t * t) / 6;
}

function meshGrid(mesh: string[] | undefined): [number, number, number][] {
  const fallback = ["#0b0b0d", "#17171c", "#26262e", "#0b0b0d"];
  const src = mesh && mesh.length ? mesh : fallback;
  const cols = src.map((c) => parseColor(c));
  const out: [number, number, number][] = [];
  for (let j = 0; j < 7; j++)
    for (let i = 0; i < 6; i++) {
      if (cols.length === 42) out.push(cols[j * 6 + i]);
      else {
        const k = Math.min(
          cols.length - 1,
          Math.round(((j * 6 + i) / 41) * (cols.length - 1)),
        );
        out.push(cols[k]);
      }
    }
  return out;
}

function paintMesh(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  mesh: string[] | undefined,
) {
  const grid = meshGrid(mesh);
  const img = ctx.createImageData(w, h);
  const d = img.data;
  const wx = new Float32Array(w * 4);
  const ix = new Int32Array(w * 4);
  const tmp = [0, 0, 0, 0];
  for (let x = 0; x < w; x++) {
    const u = ((x + 0.5) / w) * 5;
    const i = Math.floor(u);
    bspline(u - i, tmp);
    for (let k = 0; k < 4; k++) {
      wx[x * 4 + k] = tmp[k];
      ix[x * 4 + k] = Math.min(5, Math.max(0, i - 1 + k));
    }
  }
  const row = new Float32Array(6 * 3);
  let seed = 1234567;
  for (let y = 0; y < h; y++) {
    const v = ((y + 0.5) / h) * 6;
    const j = Math.floor(v);
    bspline(v - j, tmp);
    row.fill(0);
    for (let k = 0; k < 4; k++) {
      const jj = Math.min(6, Math.max(0, j - 1 + k));
      const wy = tmp[k];
      for (let i = 0; i < 6; i++) {
        const c = grid[jj * 6 + i];
        row[i * 3] += c[0] * wy;
        row[i * 3 + 1] += c[1] * wy;
        row[i * 3 + 2] += c[2] * wy;
      }
    }
    for (let x = 0; x < w; x++) {
      let r = 0;
      let g = 0;
      let b = 0;
      for (let k = 0; k < 4; k++) {
        const wgt = wx[x * 4 + k];
        const i3 = ix[x * 4 + k] * 3;
        r += row[i3] * wgt;
        g += row[i3 + 1] * wgt;
        b += row[i3 + 2] * wgt;
      }
      seed = (seed * 1103515245 + 12345) & 0x7fffffff;
      const n = (seed / 0x7fffffff - 0.5) * 1.6;
      const o = (y * w + x) * 4;
      d[o] = r + n;
      d[o + 1] = g + n;
      d[o + 2] = b + n;
      d[o + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
}

function fontStr(weight: number, px: number, family: string) {
  return `${weight} ${px}px ${family}`;
}

function sizeForCap(
  ctx: CanvasRenderingContext2D,
  weight: number,
  family: string,
  cap: number,
  sample = "0",
) {
  ctx.font = fontStr(weight, 100, family);
  const m = ctx.measureText(sample);
  const asc = m.actualBoundingBoxAscent || 71;
  return (cap / asc) * 100;
}

function wrapLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxW: number,
): string[] {
  const words = text.split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let line = "";
  for (const word of words) {
    const test = line ? `${line} ${word}` : word;
    if (line && ctx.measureText(test).width > maxW) {
      lines.push(line);
      line = word;
    } else line = test;
  }
  if (line) lines.push(line);
  return lines;
}

function ellipsize(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxW: number,
): string {
  if (ctx.measureText(text).width <= maxW) return text;
  let t = text;
  while (t.length > 1 && ctx.measureText(`${t}…`).width > maxW)
    t = t.slice(0, -1);
  return `${t.trimEnd()}…`;
}

function drawCover(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  w: number,
  h: number,
): boolean {
  const iw = img.naturalWidth || 1200;
  const ih = img.naturalHeight || 750;
  const s = Math.max(w / iw, h / ih);
  const dw = iw * s;
  const dh = ih * s;
  try {
    ctx.fillStyle = "#0d0d10";
    ctx.fillRect(0, 0, w, h);
    ctx.drawImage(img, (w - dw) / 2, (h - dh) / 2, dw, dh);
    return true;
  } catch {
    return false;
  }
}

function paintCard(
  cv: HTMLCanvasElement,
  card: WarpCard,
  family: string,
  img: HTMLImageElement | null,
  pending = false,
) {
  const w = cv.width;
  const h = cv.height;
  const ctx = cv.getContext("2d");
  if (!ctx) return;
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.clearRect(0, 0, w, h);
  if (img && drawCover(ctx, img, w, h)) return;
  // image still loading: flat fill instead of the costly per-pixel mesh it would replace
  if (pending) {
    ctx.fillStyle = "#0d0d10";
    ctx.fillRect(0, 0, w, h);
    return;
  }

  paintMesh(ctx, w, h, card.mesh);
  const k = w / CW;
  ctx.setTransform(k, 0, 0, k, 0, 0);
  ctx.textBaseline = "alphabetic";
  const maxW = CW - 34;

  const small = sizeForCap(ctx, 300, family, 7.9, "H");
  ctx.font = fontStr(300, small, family);
  ctx.fillStyle = "rgba(255, 255, 255, 0.88)";
  if (card.subtitle) ctx.fillText(ellipsize(ctx, card.subtitle, maxW), 17, 30);
  if (card.tags && card.tags.length)
    ctx.fillText(ellipsize(ctx, card.tags.join("  ·  "), maxW), 17, CH - 17);

  let size = 36;
  let lines: string[] = [];
  for (; size >= 16; size -= 2) {
    ctx.font = fontStr(300, size, family);
    lines = wrapLines(ctx, card.title, maxW);
    if (
      lines.length <= 2 &&
      lines.every((l) => ctx.measureText(l).width <= maxW)
    )
      break;
  }
  ctx.font = fontStr(300, size, family);
  ctx.fillStyle = "#ffffff";
  const lead = size * 1.05;
  const last = CH - 44;
  lines.forEach((ln, i) =>
    ctx.fillText(ln, 17, last - (lines.length - 1 - i) * lead),
  );
}

const VERT = `#version 300 es
in vec2 aPos;
void main(){ gl_Position = vec4(aPos, 0.0, 1.0); }`;

const FRAG = `#version 300 es
precision highp float;
precision highp sampler2DArray;
uniform sampler2DArray uTex;
uniform vec2 uRes;
uniform float uUnit;
uniform float uP;
uniform float uCount;
uniform float uBlur;
uniform float uShift;
out vec4 outColor;

const float CW = ${CW.toFixed(1)};
const float CH = ${CH.toFixed(1)};
const float CR = ${CR.toFixed(1)};
const float PITCH = ${PITCH.toFixed(1)};
const float A0 = ${FLARE_START.toFixed(1)};
const float SEDGE = 1.535;  // vertical stretch at the edge of the screen

float flare(float a, float a1){
  float t = clamp((a - A0) / max(a1 - A0, 40.0), 0.0, 1.0);
  return pow(t, 1.6);
}
float lensStart(float a1){ return A0 + (max(a1, A0 + 40.0) - A0) * 0.4; }
float lensX(float a, float a1){
  float ah = lensStart(a1);
  if (a <= ah) return a;
  float L = max(a1 - ah, 1.0);
  float d = a - ah;
  float u = min(d / L, 1.0);
  return ah + d - 0.25 * L * u * u * u;
}
float lensSlope(float a, float a1){
  float ah = lensStart(a1);
  if (a <= ah) return 1.0;
  float u = min((a - ah) / max(a1 - ah, 1.0), 1.0);
  return 1.0 - 0.75 * u * u;
}

float sdRound(vec2 p, vec2 b, float r){
  vec2 q = abs(p) - b + r;
  return min(max(q.x, q.y), 0.0) + length(max(q, 0.0)) - r;
}

// premultiplied colour of the row at one output column and height; cc is the colour channel offset (-1, 0, 1)
vec4 sampleRow(float a, float sgn, float Y, float a1, float cc){
  float px = 1.0 / uUnit;
  float w = flare(a, a1);
  float S = (1.0 + (SEDGE - 1.0) * w) * (1.0 + cc * 0.015 * w);
  float sy = (Y - uShift * w) / S;
  float sx = sgn * (lensX(a, a1) + cc * 3.0 * w * w);
  float fx = px * max(lensSlope(a, a1), 0.05) * (1.0 + uBlur);
  float fy = px / S * (1.0 + uBlur * 0.12);
  float i = floor(sx / PITCH + uP + 0.5);
  float lx = sx - (i - uP) * PITCH;
  vec2 p = vec2(lx, sy);
  vec2 half_ = vec2(CW, CH) * 0.5;
  float d = sdRound(p, half_, CR);
  vec2 q = abs(p) - half_ + CR;
  vec2 n = q.x > q.y ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
  if (q.x > 0.0 && q.y > 0.0) n = normalize(q);
  float fp = length(vec2(fx * n.x, fy * n.y)) + 1e-4;
  if (d > fp) return vec4(0.0);
  float cov = clamp(0.5 - d / fp, 0.0, 1.0);
  if (cov <= 0.0) return vec4(0.0);
  vec2 uv = vec2(lx / CW + 0.5, 0.5 - sy / CH);
  vec4 tex = textureGrad(uTex, vec3(uv, mod(i, uCount)), vec2(fx / CW, 0.0), vec2(0.0, fy / CH));
  return vec4(tex.rgb, 1.0) * cov;
}

void main(){
  vec2 fc = gl_FragCoord.xy;
  float X = (fc.x - 0.5 * uRes.x) / uUnit;
  float Y = (fc.y - 0.5 * uRes.y) / uUnit + uShift;
  float a = abs(X);
  float sgn = X < 0.0 ? -1.0 : 1.0;
  float a1 = 0.5 * uRes.x / uUnit;
  float w = flare(a, a1);

  vec4 cards;
  if (w < 0.01) {
    cards = sampleRow(a, sgn, Y, a1, 0.0);
  } else {
    // one sample per colour channel, each stretched a little differently, so the edges split into a rim
    vec3 acc = vec3(0.0);
    float accA = 0.0;
    for (int ch = 0; ch < 3; ch++){
      float cc = ch == 0 ? 1.0 : (ch == 1 ? 0.0 : -1.0);
      vec4 c = sampleRow(a, sgn, Y, a1, cc);
      acc[ch] = c[ch];
      accA += c.a;
    }
    cards = vec4(acc, accA / 3.0);
  }

  // fade to dark toward the screen edges so the cards sink into the page
  cards.rgb *= 1.0 - 0.6 * w;
  outColor = cards;
}`;

interface GLState {
  gl: WebGL2RenderingContext;
  prog: WebGLProgram;
  tex: WebGLTexture;
  loc: Record<string, WebGLUniformLocation | null>;
  aniso: EXT_texture_filter_anisotropic | null;
}

function createGL(canvas: HTMLCanvasElement): GLState | null {
  const gl = canvas.getContext("webgl2", {
    antialias: false,
    alpha: true,
    premultipliedAlpha: true,
    preserveDrawingBuffer: false,
  });
  if (!gl) return null;
  const sh = (type: number, src: string) => {
    const s = gl.createShader(type)!;
    gl.shaderSource(s, src);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
      console.warn(gl.getShaderInfoLog(s));
      return null;
    }
    return s;
  };
  const vs = sh(gl.VERTEX_SHADER, VERT);
  const fs = sh(gl.FRAGMENT_SHADER, FRAG);
  if (!vs || !fs) return null;
  const prog = gl.createProgram()!;
  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.bindAttribLocation(prog, 0, "aPos");
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
    console.warn(gl.getProgramInfoLog(prog));
    return null;
  }
  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(
    gl.ARRAY_BUFFER,
    new Float32Array([-1, -1, 3, -1, -1, 3]),
    gl.STATIC_DRAW,
  );
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  const tex = gl.createTexture()!;
  const loc: Record<string, WebGLUniformLocation | null> = {};
  for (const n of [
    "uTex",
    "uRes",
    "uUnit",
    "uP",
    "uCount",
    "uBlur",
    "uShift",
  ])
    loc[n] = gl.getUniformLocation(prog, n);
  const aniso = gl.getExtension("EXT_texture_filter_anisotropic");
  return { gl, prog, tex, loc, aniso };
}

function uploadCard(st: GLState, cv: HTMLCanvasElement, layer: number) {
  const { gl, tex } = st;
  gl.bindTexture(gl.TEXTURE_2D_ARRAY, tex);
  gl.texSubImage3D(
    gl.TEXTURE_2D_ARRAY,
    0,
    0,
    0,
    layer,
    cv.width,
    cv.height,
    1,
    gl.RGBA,
    gl.UNSIGNED_BYTE,
    cv,
  );
  gl.generateMipmap(gl.TEXTURE_2D_ARRAY);
}

function uploadCards(st: GLState, canvases: HTMLCanvasElement[]) {
  const { gl, tex, aniso } = st;
  const w = canvases[0].width;
  const h = canvases[0].height;
  gl.bindTexture(gl.TEXTURE_2D_ARRAY, tex);
  gl.texImage3D(
    gl.TEXTURE_2D_ARRAY,
    0,
    gl.RGBA8,
    w,
    h,
    canvases.length,
    0,
    gl.RGBA,
    gl.UNSIGNED_BYTE,
    null,
  );
  canvases.forEach((cv, i) => {
    gl.texSubImage3D(
      gl.TEXTURE_2D_ARRAY,
      0,
      0,
      0,
      i,
      w,
      h,
      1,
      gl.RGBA,
      gl.UNSIGNED_BYTE,
      cv,
    );
  });
  gl.generateMipmap(gl.TEXTURE_2D_ARRAY);
  gl.texParameteri(
    gl.TEXTURE_2D_ARRAY,
    gl.TEXTURE_MIN_FILTER,
    gl.LINEAR_MIPMAP_LINEAR,
  );
  gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  if (aniso)
    gl.texParameterf(gl.TEXTURE_2D_ARRAY, aniso.TEXTURE_MAX_ANISOTROPY_EXT, 8);
}

function usePrefersReducedMotion() {
  const [reduced, setReduced] = React.useState(false);
  React.useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const on = () => setReduced(mq.matches);
    on();
    mq.addEventListener?.("change", on);
    return () => mq.removeEventListener?.("change", on);
  }, []);
  return reduced;
}

export function WarpCarousel({
  cards,
  progress,
  onProgressChange,
  onSelect,
  font,
  ariaLabel = "Carousel",
  className,
  style,
}: WarpCarouselProps) {
  const wrapRef = React.useRef<HTMLDivElement>(null);
  const canvasRef = React.useRef<HTMLCanvasElement>(null);
  const reduced = usePrefersReducedMotion();
  const count = cards.length;
  const wrapIndex = (n: number) => (count ? ((n % count) + count) % count : 0);

  const target = React.useRef(progress);
  target.current = progress;
  const shown = React.useRef(progress);
  const dragging = React.useRef(false);
  const reducedRef = React.useRef(reduced);
  reducedRef.current = reduced;
  const kick = React.useRef<() => void>(() => {});

  React.useEffect(() => {
    kick.current();
  }, [progress]);

  React.useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas || !count) return;
    const family = font ?? getComputedStyle(wrap).fontFamily;
    let gls: GLState | null = createGL(canvas);
    let ctx2d: CanvasRenderingContext2D | null = null;
    if (!gls) ctx2d = canvas.getContext("2d");
    let cardCanvases: HTMLCanvasElement[] = [];
    let texW = 0;
    let raf = 0;
    let disposed = false;
    let visible = true;
    let blur = 0;
    const imgs: (HTMLImageElement | null)[] = cards.map(() => null);
    const failed = new Set<number>();
    const pending = (i: number) =>
      !!cards[i].image && !imgs[i] && !failed.has(i);

    const paintAll = (w: number) => {
      cardCanvases = cards.map((card, i) => {
        const cv = document.createElement("canvas");
        cv.width = w;
        cv.height = Math.round((w * CH) / CW);
        paintCard(cv, card, family, imgs[i], pending(i));
        return cv;
      });
      texW = w;
      if (gls) uploadCards(gls, cardCanvases);
    };
    // one image arrived: repaint and upload just that card, not all of them
    const paintOne = (i: number) => {
      const cv = cardCanvases[i];
      if (!cv) return;
      paintCard(cv, cards[i], family, imgs[i], pending(i));
      if (gls) uploadCard(gls, cv, i);
      draw();
    };

    let W = 0;
    let H = 0;
    let unit = 1;
    let shift = 33;
    const resize = () => {
      const r = wrap.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const stage = stageDimensions(r.width);
      W = Math.max(2, Math.round(r.width * dpr));
      H = Math.max(2, Math.round(r.height * dpr));
      if (canvas.width !== W) canvas.width = W;
      if (canvas.height !== H) canvas.height = H;

      unit = Math.min(W / stage.width, H / stage.height);
      shift = stage.mobile
        ? Math.min(MOBILE_SHIFT, Math.max(0, (H / unit - CH) / 2 - 4))
        : 33;
      const want = Math.min(1024, Math.max(256, Math.round(CW * unit * 1.25)));
      if (want !== texW) paintAll(want);
    };

    const draw = () => {
      if (disposed) return;
      const P = count
        ? shown.current - count * Math.floor(shown.current / count)
        : 0;
      if (gls) {
        const { gl, prog, loc } = gls;
        gl.viewport(0, 0, W, H);
        gl.useProgram(prog);
        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D_ARRAY, gls.tex);
        gl.uniform1i(loc.uTex, 0);
        gl.uniform2f(loc.uRes, W, H);
        gl.uniform1f(loc.uUnit, unit);
        gl.uniform1f(loc.uP, P);
        gl.uniform1f(loc.uCount, count);
        gl.uniform1f(loc.uBlur, blur);
        gl.uniform1f(loc.uShift, shift);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
      } else if (ctx2d) {
        ctx2d.setTransform(1, 0, 0, 1, 0, 0);
        ctx2d.clearRect(0, 0, W, H);
        const cy = H / 2 + shift * unit;
        for (let i = Math.floor(P) - 3; i <= Math.floor(P) + 4; i++) {
          const cv = cardCanvases[((i % count) + count) % count];
          const x = W / 2 + (i - P) * PITCH * unit - (CW / 2) * unit;
          if (!cv || x > W || x + CW * unit < 0) continue;
          ctx2d.drawImage(cv, x, cy - (CH / 2) * unit, CW * unit, CH * unit);
        }
      }
    };

    let last = performance.now() / 1000;
    const frame = () => {
      raf = 0;
      if (disposed || !visible) return;
      const now = performance.now() / 1000;
      const dt = Math.min(0.05, Math.max(0.001, now - last));
      last = now;
      const prev = shown.current;
      const k =
        reducedRef.current || dragging.current ? 1 : 1 - Math.exp(-dt * 9);
      shown.current += (target.current - shown.current) * k;
      if (Math.abs(target.current - shown.current) < 1e-3)
        shown.current = target.current;
      const vel = Math.abs(shown.current - prev) / dt;
      blur = reducedRef.current ? 0 : Math.min(6, vel * 2.5);
      draw();
      if (shown.current !== target.current) raf = requestAnimationFrame(frame);
      else if (blur > 0) {
        blur = 0;
        raf = requestAnimationFrame(frame);
      }
    };
    const run = () => {
      last = performance.now() / 1000;
      if (!raf && !disposed && visible) raf = requestAnimationFrame(frame);
    };
    kick.current = run;

    resize();
    const ro = new ResizeObserver(() => {
      resize();
      draw();
    });
    ro.observe(wrap);

    cards.forEach((card, i) => {
      if (!card.image) return;
      const im = new Image();
      im.decoding = "async";
      im.onload = () => {
        if (disposed) return;
        imgs[i] = im;
        paintOne(i);
      };
      im.onerror = () => {
        if (disposed) return;
        failed.add(i);
        paintOne(i);
      };
      im.src = card.image;
    });

    const io = new IntersectionObserver((ents) => {
      visible = ents.some((e) => e.isIntersecting);
      if (visible) {
        draw();
        run();
      }
    });
    io.observe(wrap);

    let lost = false;
    const onLost = (e: Event) => {
      e.preventDefault();
      lost = true;
    };
    const onRestored = () => {
      if (!lost) return;
      lost = false;
      gls = createGL(canvas);
      texW = 0;
      resize();
      draw();
    };
    canvas.addEventListener("webglcontextlost", onLost);
    canvas.addEventListener("webglcontextrestored", onRestored);

    const fonts = (document as unknown as { fonts?: FontFaceSet }).fonts;
    const repaint = () => {
      if (disposed) return;
      texW = 0;
      resize();
      draw();
    };
    fonts?.addEventListener?.("loadingdone", repaint);

    draw();
    run();
    return () => {
      disposed = true;
      if (raf) cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      canvas.removeEventListener("webglcontextlost", onLost);
      canvas.removeEventListener("webglcontextrestored", onRestored);
      fonts?.removeEventListener?.("loadingdone", repaint);
      kick.current = () => {};
      if (gls) {
        gls.gl.deleteTexture(gls.tex);
        gls.gl.deleteProgram(gls.prog);
      }
    };
  }, [cards, count, font]);

  const unitCss = () => {
    const r = wrapRef.current!.getBoundingClientRect();
    const stage = stageDimensions(r.width);
    return Math.min(r.width / stage.width, r.height / stage.height);
  };
  const cardAt = (clientX: number) => {
    const wrap = wrapRef.current;
    if (!wrap) return -1;
    const r = wrap.getBoundingClientRect();
    const stage = stageDimensions(r.width);
    const unit = Math.min(r.width / stage.width, r.height / stage.height);
    const x = (clientX - r.left - r.width / 2) / unit;
    const sx = (x < 0 ? -1 : 1) * lensX(Math.abs(x), r.width / 2 / unit);
    const P = shown.current;
    const i = Math.floor(sx / PITCH + P + 0.5);
    const lx = sx - (i - P) * PITCH;
    return Math.abs(lx) <= CW / 2 ? wrapIndex(i) : -1;
  };

  const drag = React.useRef({
    active: false,
    moved: false,
    startX: 0,
    startP: 0,
    lastX: 0,
    lastT: 0,
    v: 0,
    p: 0,
  });

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button > 0) return;
    const d = drag.current;
    e.currentTarget.setPointerCapture?.(e.pointerId);
    d.active = true;
    d.moved = false;
    d.startX = e.clientX;
    d.lastX = e.clientX;
    d.lastT = performance.now() / 1000;
    d.startP = shown.current;
    d.p = shown.current;
    d.v = 0;
  };
  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d.active) return;
    if (!d.moved && Math.abs(e.clientX - d.startX) > 5) {
      d.moved = true;
      dragging.current = true;
      e.currentTarget.style.cursor = "grabbing";
    }
    if (!d.moved) return;
    const now = performance.now() / 1000;
    const dt = Math.max(1 / 240, now - d.lastT);
    const p = d.startP - (e.clientX - d.startX) / (unitCss() * PITCH);
    d.v = 0.6 * d.v + 0.4 * ((p - d.p) / dt);
    d.p = p;
    d.lastT = now;
    d.lastX = e.clientX;
    onProgressChange?.(p);
  };
  const onPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d.active) return;
    d.active = false;
    e.currentTarget.style.cursor = "grab";
    if (!d.moved) {
      const i = cardAt(e.clientX);
      if (i >= 0) onSelect?.(i);
      return;
    }
    dragging.current = false;
    const idle = performance.now() / 1000 - d.lastT > 0.08;
    const settle = Math.round(d.p + (idle ? 0 : d.v * 0.2));
    onProgressChange?.(settle);
    kick.current();
  };
  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (!onSelect) return;
    const front = Math.round(target.current);
    if (e.key === "ArrowRight") onSelect(wrapIndex(front + 1));
    else if (e.key === "ArrowLeft") onSelect(wrapIndex(front - 1));
    else if (e.key === "Enter") onSelect(wrapIndex(front));
    else return;
    e.preventDefault();
  };

  const front = cards[wrapIndex(Math.round(progress))];
  return (
    <div
      ref={wrapRef}
      className={className}
      role="region"
      aria-roledescription="carousel"
      aria-label={ariaLabel}
      tabIndex={0}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      onKeyDown={onKeyDown}
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        overflow: "hidden",
        cursor: "grab",
        touchAction: "pan-y",
        userSelect: "none",
        outline: "none",
        ...style,
      }}
    >
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          display: "block",
        }}
      />
      <div
        aria-live="polite"
        style={{
          position: "absolute",
          width: 1,
          height: 1,
          overflow: "hidden",
          clipPath: "inset(50%)",
        }}
      >
        {front
          ? `${front.title}${front.subtitle ? `: ${front.subtitle}` : ""}`
          : ""}
      </div>
    </div>
  );
}

export default WarpCarousel;
