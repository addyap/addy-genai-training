// The hero's signature visual: « Résume ce rapport de 40 pages en 5 points ».
//
// A fanned report is drawn as thousands of particles while the instruction types.
// When it is sent, most of the report evaporates into dust; the rest streams, line
// after line like generated tokens, into the actual five-point answer, spelled out
// in particles. The brand promise (a plain sentence in, a reliable result out),
// performed rather than illustrated.
//
// Raw WebGL2, no library: one buffer, one shader, a few kilobytes. The same renderer
// draws the Remotion showreel (video/), frame by frame, from the same state.
// Without WebGL2, or for a still frame, drawStill() paints the answer in Canvas 2D.

export interface FieldRegion { x: number; y: number; w: number; h: number }

export interface FieldLayoutInput {
  /** Canvas size in CSS px. */
  width: number;
  height: number;
  /** Where the report and the answer live, in canvas CSS px. */
  region: FieldRegion;
  /** The five answer lines. */
  lines: string[];
  /** Ambient dust across the whole canvas (0 to disable). */
  ambient: number;
  /** Scales the particle budget (phones use less). */
  density?: number;
  fontFamily?: string;
}

export interface FieldLayout {
  /** Top-left of the answer block and bottom of the report, in canvas CSS px (for labels). */
  answerTop: { x: number; y: number };
  deckBottom: { x: number; y: number };
  answerFont: number;
  count: number;
}

export interface FieldState {
  /** Seconds, monotonic. */
  time: number;
  /** Report assembly, 0..1 (follows the typing). */
  build: number;
  /** Seconds since the instruction was sent (negative: not yet). */
  flow: number;
  /** Pointer in canvas CSS px, and how present it is (0..1). */
  pointer: { x: number; y: number; on: number };
  /** Gentle deck tilt from the pointer, -1..1. */
  tilt: { x: number; y: number };
  /** First-scroll dissolve, 0..1. */
  scroll: number;
  /** CTA-hover warmth, 0..1. */
  warm: number;
  /** Global opacity multiplier. */
  fade: number;
}

/** Seconds from "sent" until every line has landed. */
export const FLOW_DURATION = 3.4;

// ------------------------------------------------------------------ geometry

const enum Kind { Text = 0, Outline = 1, Title = 2, Highlight = 3, Ambient = 4, Sheet = 5 }

function rng(seed: number) {
  return () => {
    seed |= 0; seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

interface Src { x: number; y: number; z: number; page: number; v: number; kind: Kind }

/**
 * The report, literally: forty page thumbnails laid out on a tilted plane, each with
 * a title, lines of text, the odd chart or table, and a few highlighted facts.
 */
function buildDeck(w: number, h: number, focal: number, density: number, rand: () => number) {
  const pts: Src[] = [];
  const PAGES = 40;
  const tall = h > w * 1.15;
  const cols = tall ? 5 : 8, rows = PAGES / cols;
  const gapK = 0.2;
  const tiltX = (tall ? 38 : 52) * Math.PI / 180, tiltY = -16 * Math.PI / 180;
  // fit the plane's footprint inside the region
  const pwW = (w * 0.98) / (cols + (cols - 1) * gapK);
  const pwH = (h * 0.82) / ((rows * 1.414 + (rows - 1) * gapK) * Math.cos(tiltX));
  const pw = Math.min(pwW, pwH), ph = pw * 1.414, gap = pw * gapK;
  const planeW = cols * pw + (cols - 1) * gap, planeH = rows * ph + (rows - 1) * gap;
  const sp = pw / (22 * Math.sqrt(density)); // dot pitch on a page
  const cX = Math.cos(tiltX), sX = Math.sin(tiltX), cY = Math.cos(tiltY), sY = Math.sin(tiltY);
  let minX = Infinity, maxY = -Infinity;

  for (let i = 0; i < PAGES; i++) {
    const col = i % cols, row = Math.floor(i / cols);
    const ox = -planeW / 2 + col * (pw + gap) + pw / 2;
    const oy = -planeH / 2 + row * (ph + gap) + ph / 2;
    const put = (u: number, v: number, kind: Kind) => {
      const x = ox + u, yy = oy + v;
      // lay the plane down (top edge away from us), then turn it a little
      const y1 = yy * cX, z1 = yy * sX;
      const x2 = x * cY + z1 * sY, z2 = -x * sY + z1 * cY;
      pts.push({ x: x2, y: y1, z: z2, page: i, v: (v + ph / 2) / ph, kind });
      const sc = focal / (focal - z2);
      minX = Math.min(minX, x2 * sc); maxY = Math.max(maxY, y1 * sc);
    };
    // outline and a sparse sheet
    const os = sp * 1.5;
    for (let u = -pw / 2; u <= pw / 2 + 0.01; u += os) { put(u, -ph / 2, Kind.Outline); put(u, ph / 2, Kind.Outline); }
    for (let v = -ph / 2 + os; v < ph / 2; v += os) { put(-pw / 2, v, Kind.Outline); put(pw / 2, v, Kind.Outline); }
    const fs = sp * 3;
    for (let v = -ph / 2 + fs; v < ph / 2 - fs / 2; v += fs) for (let u = -pw / 2 + fs; u < pw / 2 - fs / 2; u += fs) put(u, v, Kind.Sheet);

    const mx = pw * 0.13, left = -pw / 2 + mx, right = pw / 2 - mx;
    let y = -ph / 2 + ph * 0.1;
    if (i === 0) {
      // cover: a big title, a subtitle, an amber band
      for (let r = 0; r < 4; r++) for (let u = left; u < right - sp * 3; u += sp) put(u, y + ph * 0.18 + r * sp, Kind.Title);
      for (let u = left; u < left + (right - left) * 0.6; u += sp) put(u, y + ph * 0.18 + sp * 7, Kind.Text);
      for (let r = 0; r < 2; r++) for (let u = left; u < left + (right - left) * 0.35; u += sp) put(u, ph / 2 - ph * 0.16 + r * sp, Kind.Highlight);
      continue;
    }
    // heading
    const tw = (right - left) * (0.45 + rand() * 0.35);
    for (let r = 0; r < 2; r++) for (let u = left; u < left + tw; u += sp) put(u, y + r * sp, Kind.Title);
    y += sp * 4.5;
    const block = rand();
    const blockAt = -ph / 2 + ph * (0.38 + rand() * 0.2);
    let placed = false;
    while (y < ph / 2 - ph * 0.08) {
      if (!placed && y > blockAt && block < 0.5) {
        placed = true;
        const bh = ph * 0.22;
        if (block < 0.22) {
          // bar chart
          const bars = 5, bw = (right - left) / (bars * 1.7);
          const peak = Math.floor(rand() * bars);
          for (let k = 0; k < bars; k++) {
            const hh = bh * (k === peak ? 1 : 0.3 + rand() * 0.55), x0 = left + k * bw * 1.7;
            for (let v = 0; v < hh; v += sp) for (let u = 0; u < bw; u += sp) put(x0 + u, y + bh - v, k === peak ? Kind.Highlight : Kind.Title);
          }
        } else if (block < 0.38) {
          // table
          for (let r = 0; r <= 4; r++) for (let u = left; u <= right; u += sp) put(u, y + (r * bh) / 4, Kind.Text);
          for (let c = 0; c <= 3; c++) for (let v = 0; v <= bh; v += sp * 1.4) put(left + ((right - left) * c) / 3, y + v, Kind.Text);
        } else {
          // picture
          for (let v = 0; v < bh; v += sp * 1.6) for (let u = left; u < right; u += sp * 1.6) put(u, y + v, Kind.Outline);
        }
        y += bh + sp * 3;
        continue;
      }
      const end = rand() < 0.2 ? left + (right - left) * (0.35 + rand() * 0.4) : right - rand() * sp * 3;
      let u = left;
      while (u < end) {
        const wl = sp * (1 + Math.floor(rand() * 5));
        const hl = rand() < 0.035 ? Kind.Highlight : Kind.Text;
        for (let k = 0; k < wl && u + k < end; k += sp) put(u + k, y, hl);
        u += wl + sp * 1.4;
      }
      y += sp * 2.4;
    }
  }
  // Fit what is actually projected (the turn makes it lopsided) into the region, centred.
  let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
  for (const p of pts) {
    const sc = focal / (focal - p.z);
    x0 = Math.min(x0, p.x * sc); x1 = Math.max(x1, p.x * sc);
    y0 = Math.min(y0, p.y * sc); y1 = Math.max(y1, p.y * sc);
  }
  const k = Math.min(1, (w * 0.94) / (x1 - x0), (h * 0.86) / (y1 - y0));
  const mxc = (x0 + x1) / 2, myc = (y0 + y1) / 2;
  minX = Infinity; maxY = -Infinity;
  for (const p of pts) {
    p.x = (p.x - mxc) * k; p.y = (p.y - myc) * k; p.z *= k;
    const sc = focal / (focal - p.z);
    minX = Math.min(minX, p.x * sc); maxY = Math.max(maxY, p.y * sc);
  }
  return { pts, pw: pw * k, ph: ph * k, deckLeft: minX, deckBottom: maxY };
}

interface Dst { x: number; y: number; amber: number; line: number }

/** Sample the answer's glyphs into points. Numbers are amber. */
function sampleAnswer(lines: string[], w: number, h: number, family: string) {
  const c = document.createElement('canvas');
  const g = c.getContext('2d', { willReadFrequently: true })!;
  const font = (px: number) => `700 ${px}px ${family}`;
  // The display face has an optical-size axis: glyphs widen as the size drops,
  // so measure at the size actually used, and refine twice.
  const widestAt = (px: number) => { g.font = font(px); return Math.max(...lines.map((l) => g.measureText(l).width)) / px; };
  let fz = 30;
  for (let pass = 0; pass < 3; pass++) {
    fz = Math.min((w * 0.92) / (widestAt(fz) + 1.35), (h * 0.62) / (lines.length * 1.5));
    fz = Math.max(13, Math.min(46, fz));
  }
  const widest = widestAt(fz) * 1.02;
  const lh = fz * 1.52, numW = fz * 1.35;
  const bw = numW + widest * fz, bh = (lines.length - 1) * lh + fz * 1.25;
  const k = 2; // supersample
  c.width = Math.ceil(bw * k) + 4; c.height = Math.ceil(bh * k) + 4;
  g.scale(k, k);
  g.textBaseline = 'alphabetic';
  g.fillStyle = '#000'; g.fillRect(0, 0, bw + 2, bh + 2);
  lines.forEach((l, i) => {
    const base = fz * 0.95 + i * lh;
    g.font = font(fz);
    g.fillStyle = '#f00'; g.fillText(String(i + 1), 0, base);
    g.fillStyle = '#0f0'; g.fillText(l, numW, base);
  });
  const data = g.getImageData(0, 0, c.width, c.height).data;
  const step = Math.max(1.2, Math.min(2.2, fz / 16));
  const out: Dst[] = [];
  const x0 = -bw / 2, y0 = -bh / 2;
  for (let y = 0; y < bh; y += step) {
    for (let x = 0; x < bw; x += step) {
      const i = (Math.floor(y * k) * c.width + Math.floor(x * k)) * 4;
      const r = data[i], gg = data[i + 1];
      if (r + gg < 140) continue;
      const line = Math.min(lines.length - 1, Math.max(0, Math.floor((y - fz * 0.1) / lh)));
      out.push({ x: x0 + x, y: y0 + y, amber: r > gg ? 1 : 0, line });
    }
  }
  return { pts: out, fz, step, bw, bh };
}

// ------------------------------------------------------------------ WebGL

const VERT = `#version 300 es
in vec3 aSrc; in vec3 aDst; in vec4 aSeed; in vec4 aMeta;
uniform vec2 uRes, uCenter, uPointer, uTilt;
uniform float uDpr, uTime, uBuild, uFlow, uScroll, uWarm, uLag, uPointerOn, uFocal, uPages, uTextPx, uPagePx, uAnswerW, uFade;
out vec4 vCol; out float vSoft;

vec3 rotY(vec3 p, float a) { float c = cos(a), s = sin(a); return vec3(p.x * c + p.z * s, p.y, -p.x * s + p.z * c); }
vec3 rotX(vec3 p, float a) { float c = cos(a), s = sin(a); return vec3(p.x, p.y * c - p.z * s, p.y * s + p.z * c); }

const vec3 LAV = vec3(0.78, 0.74, 1.0);
const vec3 WHITE = vec3(0.97, 0.96, 1.0);
const vec3 AMBER = vec3(0.965, 0.643, 0.388);
const vec3 HOT = vec3(0.86, 0.80, 1.0);

void main() {
  float kind = aMeta.w, page = aMeta.x, v = aMeta.y, line = aMeta.z;
  float t = uTime - uLag;
  float flow = uFlow - uLag;
  vec3 pos; float alpha; vec3 col; float size; float inflight = 0.0; vSoft = 0.0;

  if (abs(kind - 4.0) < 0.5) {
    // ambient dust: always there, barely, drifting
    pos = aSrc + vec3(sin(t * 0.07 + aSeed.x * 40.0) * 26.0, cos(t * 0.05 + aSeed.y * 40.0) * 20.0, 0.0);
    pos.xy += uTilt * vec2(-18.0, -12.0) * (0.4 + aSeed.z);
    alpha = (0.05 + aSeed.w * 0.16) * (0.65 + 0.35 * sin(t * (0.6 + aSeed.z) + aSeed.x * 20.0));
    col = aSeed.y < 0.12 ? AMBER : mix(LAV, vec3(0.55, 0.5, 0.9), aSeed.z);
    size = 1.1 + aSeed.z * 1.4;
    vSoft = 0.6;
  } else {
    // the report: pages arrive one by one as the instruction types, text "prints" downward
    float a = clamp((uBuild * 1.12 - page / uPages) * 7.0, 0.0, 1.0);
    float ea = 1.0 - pow(1.0 - a, 3.0);
    float scan = clamp((ea * 1.35 - v) * 5.0, 0.0, 1.0);
    vec3 src = aSrc + vec3(0.0, -10.0 * (1.0 - ea), 60.0 * (1.0 - ea));
    src = rotY(rotX(src, uTilt.y * 0.10), uTilt.x * 0.16);
    float depth = 1.0;
    float srcA = (kind < 0.5 ? 0.78 : kind < 1.5 ? 0.55 : kind < 2.5 ? 0.95 : kind < 3.5 ? 1.0 : 0.16) * depth * ea * (kind > 4.5 || kind < 1.5 && kind > 0.5 ? ea : scan);
    vec3 srcC = abs(kind - 3.0) < 0.5 ? AMBER : (abs(kind - 2.0) < 0.5 ? vec3(0.92, 0.9, 1.0) : LAV);
    float srcS = uPagePx * (kind > 4.5 ? 0.8 : kind > 1.5 ? 1.15 : 1.0);

    if (line > -0.5) {
      // kept: streams into the answer, line after line
      float start = 0.15 + line * 0.36 + aSeed.x * 0.42;
      float dur = 0.95 + aSeed.y * 0.45;
      float e = clamp((flow - start) / dur, 0.0, 1.0);
      float s = e < 0.5 ? 4.0 * e * e * e : 1.0 - pow(-2.0 * e + 2.0, 3.0) / 2.0;
      vec3 dst = vec3(aDst.xy, 0.0);
      vec3 p = mix(src, dst, s);
      float arc = sin(3.14159265 * s);
      // each line arrives as one coherent stream, bowing in from its own side
      vec2 dir = normalize(vec2(0.55 - line * 0.28, -0.85) + (aSeed.zw - 0.5) * 0.5);
      p.xy += dir * arc * (36.0 + 70.0 * aSeed.z);
      p.z += arc * (50.0 + 70.0 * aSeed.w);
      p.x += sin(t * 1.9 + aSeed.x * 23.0) * arc * 6.0;
      p.y += cos(t * 1.4 + aSeed.y * 19.0) * arc * 6.0;
      pos = p;
      inflight = arc;
      float landed = step(0.999, e);
      vec3 endC = aDst.z > 0.5 ? mix(AMBER, vec3(1.0, 0.78, 0.5), uWarm * 0.6) : mix(WHITE, vec3(1.0, 0.93, 0.85), uWarm * 0.35);
      col = mix(mix(srcC, HOT, smoothstep(0.0, 0.25, s)), endC, smoothstep(0.7, 1.0, s));
      float endA = 0.92 + 0.08 * sin(t * 1.6 + aSeed.x * 6.283);
      // a slow reading sweep across the answer, line by line
      float sweep = fract(t / 7.5) * (uAnswerW + 700.0) - uAnswerW * 0.5 - 350.0 - line * 70.0;
      float band = exp(-pow((aDst.x - sweep) / 46.0, 2.0)) * landed;
      endA += band * 0.35;
      col = mix(col, aDst.z > 0.5 ? vec3(1.0, 0.85, 0.6) : vec3(1.0, 0.95, 0.88), band * 0.5);
      alpha = mix(max(srcA, step(0.001, e) * 0.5), endA, smoothstep(0.0, 1.0, s)) + arc * 0.12;
      size = mix(srcS, uTextPx, s) * (1.0 + arc * 0.5);
      vSoft = arc;
    } else {
      // dropped: lifts off the page and evaporates; a few grains linger as dust
      // pages dissolve in reading order, a ripple across the report
      float start = page / uPages * 0.7 + aSeed.x * 0.35;
      float dur = 0.8 + aSeed.y * 0.7;
      float e = clamp((flow - start) / dur, 0.0, 1.0);
      float s = 1.0 - pow(1.0 - e, 3.0);
      vec2 dir = normalize(vec2(aSeed.z - 0.5, -0.9 + (aSeed.w - 0.5) * 0.6) + 1e-4);
      vec3 p = src + vec3(dir * (40.0 + aSeed.z * 170.0) * s, 50.0 * s);
      p.xy += vec2(sin(t * 0.13 + aSeed.x * 30.0), cos(t * 0.11 + aSeed.y * 30.0)) * 22.0 * s;
      pos = p;
      inflight = sin(3.14159265 * e) * 0.6;
      float dust = aSeed.w < 0.28 ? 0.06 + aSeed.y * 0.1 : 0.0;
      alpha = mix(srcA, dust, s) + inflight * srcA * 0.4;
      col = mix(srcC, LAV, s);
      size = srcS * (1.0 + inflight * 0.6);
      vSoft = 0.4 * s;
    }
  }

  // motion ghosts only exist while something moves
  if (uLag > 0.0) alpha *= inflight;

  pos.y -= uScroll * 90.0;
  alpha *= (1.0 - uScroll) * uFade;

  float sc = uFocal / (uFocal - pos.z);
  vec2 scr = uCenter + pos.xy * sc;
  vec2 d = scr - uPointer;
  float f = exp(-dot(d, d) / (2.0 * 64.0 * 64.0)) * uPointerOn;
  scr += (dot(d, d) > 0.01 ? normalize(d) : vec2(0.0)) * f * 14.0;

  gl_Position = vec4(scr.x / uRes.x * 2.0 - 1.0, 1.0 - scr.y / uRes.y * 2.0, 0.0, 1.0);
  gl_PointSize = max(1.0, size * sc * uDpr * (1.0 + vSoft * 0.8));
  vCol = vec4(col, clamp(alpha, 0.0, 1.0));
}`;

const FRAG = `#version 300 es
precision mediump float;
in vec4 vCol; in float vSoft;
out vec4 o;
void main() {
  vec2 c = gl_PointCoord * 2.0 - 1.0;
  float d = dot(c, c);
  if (d > 1.0) discard;
  float a = mix(smoothstep(1.0, 0.45, d), exp(-d * 3.0), clamp(vSoft, 0.0, 1.0));
  o = vec4(vCol.rgb * vCol.a * a, vCol.a * a);
}`;

const STRIDE = 14; // floats per particle: src3 dst3 seed4 meta4

export interface HeroField {
  layout: (input: FieldLayoutInput) => FieldLayout;
  draw: (state: FieldState) => void;
  dispose: () => void;
}

/** Builds the particle data for a layout (shared by WebGL and the still painter). */
function buildData(input: FieldLayoutInput) {
  const { region, lines, ambient, width, height } = input;
  const density = input.density ?? 1;
  const family = input.fontFamily ?? '"Bricolage Grotesque", system-ui, sans-serif';
  const rand = rng(20261205);
  const ans = sampleAnswer(lines, region.w, region.h, family);
  const focal = Math.max(700, region.w * 2);
  const deck = buildDeck(region.w, region.h, focal, density, rand);
  const src = deck.pts;
  const n = src.length + ambient;
  const data = new Float32Array(n * STRIDE);

  // amber digits come from the report's highlighted facts first
  const order = src.map((_, i) => i);
  for (let i = order.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [order[i], order[j]] = [order[j], order[i]]; }
  const hi = order.filter((i) => src[i].kind === Kind.Highlight);
  const rest = order.filter((i) => src[i].kind !== Kind.Highlight);
  const dstFor = new Int32Array(src.length).fill(-1);
  const amberDst = ans.pts.map((p, i) => (p.amber ? i : -1)).filter((i) => i >= 0);
  const textDst = ans.pts.map((p, i) => (p.amber ? -1 : i)).filter((i) => i >= 0);
  const pool = [...hi, ...rest];
  let pi = 0;
  for (const di of amberDst) if (pi < pool.length) dstFor[pool[pi++]] = di;
  // text: draw from what's left, randomly (pool order is already shuffled)
  const left = pool.slice(pi);
  for (let k = 0; k < textDst.length && k < left.length; k++) dstFor[left[k]] = textDst[k];

  let o = 0;
  for (let i = 0; i < src.length; i++) {
    const s = src[i], di = dstFor[i];
    const d = di >= 0 ? ans.pts[di] : null;
    data.set([s.x, s.y, s.z, d ? d.x : 0, d ? d.y : 0, d ? d.amber : 0, rand(), rand(), rand(), rand(), s.page, s.v, d ? d.line : -1, s.kind], o);
    o += STRIDE;
  }
  // ambient dust, spread over the whole canvas (relative to the region centre)
  const cx = region.x + region.w / 2, cy = region.y + region.h / 2;
  for (let i = 0; i < ambient; i++) {
    data.set([rand() * width * 1.1 - width * 0.05 - cx, rand() * height * 1.1 - height * 0.05 - cy, 0, 0, 0, 0, rand(), rand(), rand(), rand(), 0, 0, -1, Kind.Ambient], o);
    o += STRIDE;
  }
  return {
    data, n, deck, ans, focal, pages: 40,
    center: { x: cx, y: cy },
    pagePx: Math.max(1.15, (deck.pw / 22) * 0.66),
    textPx: Math.max(1.3, ans.step * 1.05),
    layout: {
      answerTop: { x: cx - ans.bw / 2, y: cy - ans.bh / 2 },
      deckBottom: { x: cx + deck.deckLeft, y: cy + deck.deckBottom + 16 },
      answerFont: ans.fz,
      count: n,
    } as FieldLayout,
  };
}

export function createHeroField(canvas: HTMLCanvasElement, opts: { dpr?: number; preserveDrawingBuffer?: boolean } = {}): HeroField | null {
  const gl = canvas.getContext('webgl2', { alpha: true, antialias: false, premultipliedAlpha: true, preserveDrawingBuffer: !!opts.preserveDrawingBuffer });
  if (!gl) return null;
  const dpr = opts.dpr ?? Math.min(window.devicePixelRatio || 1, 2);

  const sh = (type: number, src: string) => {
    const s = gl.createShader(type)!;
    gl.shaderSource(s, src); gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s) || 'shader');
    return s;
  };
  const prog = gl.createProgram()!;
  const vs = sh(gl.VERTEX_SHADER, VERT), fs = sh(gl.FRAGMENT_SHADER, FRAG);
  gl.attachShader(prog, vs); gl.attachShader(prog, fs); gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(prog) || 'link');
  gl.useProgram(prog);

  const vao = gl.createVertexArray()!;
  const buf = gl.createBuffer()!;
  gl.bindVertexArray(vao);
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  ([['aSrc', 3, 0], ['aDst', 3, 3], ['aSeed', 4, 6], ['aMeta', 4, 10]] as const).forEach(([name, size, off]) => {
    const loc = gl.getAttribLocation(prog, name);
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, size, gl.FLOAT, false, STRIDE * 4, off * 4);
  });

  const U: Record<string, WebGLUniformLocation | null> = {};
  for (const name of ['uRes', 'uCenter', 'uPointer', 'uTilt', 'uDpr', 'uTime', 'uBuild', 'uFlow', 'uScroll', 'uWarm', 'uLag', 'uPointerOn', 'uFocal', 'uPages', 'uTextPx', 'uPagePx', 'uAnswerW', 'uFade']) {
    U[name] = gl.getUniformLocation(prog, name);
  }

  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE);
  gl.disable(gl.DEPTH_TEST);

  let count = 0, W = 1, H = 1;
  let built: ReturnType<typeof buildData> | null = null;

  return {
    layout(input) {
      built = buildData(input);
      W = input.width; H = input.height;
      canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.bufferData(gl.ARRAY_BUFFER, built.data, gl.STATIC_DRAW);
      count = built.n;
      return built.layout;
    },
    draw(s) {
      if (!built) return;
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      if (s.fade <= 0.001 || s.scroll >= 0.999) return;
      gl.useProgram(prog);
      gl.bindVertexArray(vao);
      gl.uniform2f(U.uRes, W, H);
      gl.uniform2f(U.uCenter, built.center.x, built.center.y);
      gl.uniform2f(U.uPointer, s.pointer.x, s.pointer.y);
      gl.uniform2f(U.uTilt, s.tilt.x, s.tilt.y);
      gl.uniform1f(U.uDpr, dpr);
      gl.uniform1f(U.uTime, s.time);
      gl.uniform1f(U.uBuild, s.build);
      gl.uniform1f(U.uFlow, s.flow);
      gl.uniform1f(U.uScroll, s.scroll);
      gl.uniform1f(U.uWarm, s.warm);
      gl.uniform1f(U.uPointerOn, s.pointer.on);
      gl.uniform1f(U.uFocal, built.focal);
      gl.uniform1f(U.uPages, built.pages);
      gl.uniform1f(U.uTextPx, built.textPx);
      gl.uniform1f(U.uPagePx, built.pagePx);
      gl.uniform1f(U.uAnswerW, built.ans.bw);
      gl.uniform1f(U.uFade, s.fade);
      // two faint ghosts trail whatever is in flight, then the particles themselves
      const moving = s.flow > 0 && s.flow < FLOW_DURATION + 1.5;
      const passes: [number][] = moving ? [[0.05], [0.025], [0]] : [[0]];
      for (const [lag] of passes) {
        gl.uniform1f(U.uLag, lag);
        gl.drawArrays(gl.POINTS, 0, count);
      }
    },
    dispose() {
      gl.deleteBuffer(buf); gl.deleteVertexArray(vao);
      gl.deleteProgram(prog); gl.deleteShader(vs); gl.deleteShader(fs);
      gl.getExtension('WEBGL_lose_context')?.loseContext();
    },
  };
}

/**
 * One composed frame without WebGL (reduced motion, no WebGL2): the answer in
 * particles, a few grains of dust. Returns the label positions.
 */
export function drawStill(canvas: HTMLCanvasElement, input: FieldLayoutInput, dpr = Math.min(window.devicePixelRatio || 1, 2)): FieldLayout | null {
  const g = canvas.getContext('2d');
  if (!g) return null;
  const b = buildData(input);
  canvas.width = Math.round(input.width * dpr); canvas.height = Math.round(input.height * dpr);
  g.setTransform(dpr, 0, 0, dpr, 0, 0);
  g.clearRect(0, 0, input.width, input.height);
  const { x: cx, y: cy } = b.center;
  const r = b.textPx / 2;
  for (let i = 0; i < b.n; i++) {
    const o = i * STRIDE;
    const line = b.data[o + 12], kind = b.data[o + 13];
    if (kind === Kind.Ambient) {
      g.fillStyle = `rgba(190,180,250,${0.05 + b.data[o + 9] * 0.12})`;
      g.fillRect(cx + b.data[o], cy + b.data[o + 1], 1.4, 1.4);
    } else if (line >= 0) {
      g.fillStyle = b.data[o + 5] > 0.5 ? 'rgba(246,164,99,0.95)' : 'rgba(247,245,255,0.9)';
      g.beginPath(); g.arc(cx + b.data[o + 3], cy + b.data[o + 4], r, 0, 6.2832); g.fill();
    }
  }
  return b.layout;
}
