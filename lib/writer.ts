/* Freehand marker writing.

   Each word is drawn to a canvas and thinned down to a 1px skeleton
   (Zhang-Suen). The skeleton is traced into pen strokes, left to right,
   and the word is then revealed by "drawing" those strokes with a fat,
   round marker tip used as a mask, so it appears stroke by stroke as if
   someone were writing it. Works for any text in any loaded font. */

type Pt = [number, number];

interface Seg {
  pts: Pt[];
  cum: number[];
  len: number;
  lift: number;
  t0: number;
  t1: number;
}

interface Job {
  cv: HTMLCanvasElement;
  ctx: CanvasRenderingContext2D;
  tc: HTMLCanvasElement;
  segs: Seg[];
  size: number;
  ws: number;
  dpr: number;
  marker: number;
  k: number;
  passes: number;
  start: number;
  end: number;
  doneDrawn: boolean;
}

interface Measurement {
  span: HTMLElement;
  text: string;
  font: string;
  size: number;
  width: number;
  height: number;
  base: number;
}

export interface WriteStats {
  passes: number;
  strokes: number;
  points: number;
}

interface Piece {
  px: number[];
  cx: number;
}

// Straight steps first, so a walk never skips the corner pixel of a staircase.
const NB: readonly Pt[] = [
  [1, 0],
  [0, 1],
  [-1, 0],
  [0, -1],
  [1, 1],
  [-1, 1],
  [-1, -1],
  [1, -1],
];

/** Zhang-Suen thinning, in place. Returns the passes taken (about half the thickest stroke). */
function thin(img: Uint8Array, w: number, h: number): number {
  let passes = 0;
  let changed = true;
  const kill: number[] = [];
  while (changed) {
    changed = false;
    for (let step = 0; step < 2; step++) {
      kill.length = 0;
      for (let y = 1; y < h - 1; y++) {
        for (let x = 1; x < w - 1; x++) {
          const i = y * w + x;
          if (!img[i]) continue;
          const p2 = img[i - w], p3 = img[i - w + 1], p4 = img[i + 1], p5 = img[i + w + 1];
          const p6 = img[i + w], p7 = img[i + w - 1], p8 = img[i - 1], p9 = img[i - w - 1];
          const b = p2 + p3 + p4 + p5 + p6 + p7 + p8 + p9;
          if (b < 2 || b > 6) continue;
          const a =
            (p2 ? 0 : p3) + (p3 ? 0 : p4) + (p4 ? 0 : p5) + (p5 ? 0 : p6) +
            (p6 ? 0 : p7) + (p7 ? 0 : p8) + (p8 ? 0 : p9) + (p9 ? 0 : p2);
          if (a !== 1) continue;
          const blocked =
            step === 0
              ? (p2 && p4 && p6) || (p4 && p6 && p8)
              : (p2 && p4 && p8) || (p2 && p6 && p8);
          if (blocked) continue;
          kill.push(i);
        }
      }
      if (kill.length) {
        changed = true;
        for (const k of kill) img[k] = 0;
      }
    }
    passes++;
  }
  return passes;
}

/** Connected pieces of the skeleton (about one per letter), sorted left to right. */
function pieces(img: Uint8Array, w: number): Piece[] {
  const seen = new Uint8Array(img.length);
  const out: Piece[] = [];
  for (let i = 0; i < img.length; i++) {
    if (!img[i] || seen[i]) continue;
    const stack = [i];
    const px: number[] = [];
    let sx = 0;
    seen[i] = 1;
    while (stack.length) {
      const p = stack.pop()!;
      const x = p % w;
      const y = (p - x) / w;
      px.push(p);
      sx += x;
      for (const [dx, dy] of NB) {
        const q = (y + dy) * w + x + dx;
        if (img[q] && !seen[q]) {
          seen[q] = 1;
          stack.push(q);
        }
      }
    }
    out.push({ px, cx: sx / px.length });
  }
  return out.sort((a, b) => a.cx - b.cx);
}

/** Walk a piece into strokes: start at the top-left loose end, keep going
    as straight as possible, and lift the pen when the line runs out. */
function trace(piece: Piece, w: number): Pt[][] {
  const left = new Set(piece.px);
  const strokes: Pt[][] = [];
  const loose = (p: number) => {
    const x = p % w;
    const y = (p - x) / w;
    let c = 0;
    for (const [dx, dy] of NB) if (left.has((y + dy) * w + x + dx)) c++;
    return c <= 1;
  };

  while (left.size) {
    let start = -1;
    let best = Infinity;
    let top = -1;
    let topBest = Infinity;
    for (const p of left) {
      const x = p % w;
      const y = (p - x) / w;
      const score = y + x * 0.6;
      if (score < topBest) {
        topBest = score;
        top = p;
      }
      if (score < best && loose(p)) {
        best = score;
        start = p;
      }
    }
    if (start < 0) start = top;

    let cur = start;
    let hx = 0;
    let hy = 0;
    const pts: Pt[] = [[cur % w, (cur - (cur % w)) / w]];
    left.delete(cur);
    for (;;) {
      const x = cur % w;
      const y = (cur - x) / w;
      let next = -1;
      let bestS = -Infinity;
      let nx = 0;
      let ny = 0;
      for (let n = 0; n < NB.length; n++) {
        const [mx, my] = NB[n];
        const q = (y + my) * w + x + mx;
        if (!left.has(q)) continue;
        const s = (mx * hx + my * hy) / Math.hypot(mx, my) + (n < 4 ? 0.02 : 0);
        if (s > bestS) {
          bestS = s;
          next = q;
          nx = mx;
          ny = my;
        }
      }
      if (next < 0) break;
      const l = Math.hypot(nx, ny);
      hx = hx * 0.75 + (nx / l) * 0.25;
      hy = hy * 0.75 + (ny / l) * 0.25;
      const d = Math.hypot(hx, hy) || 1;
      hx /= d;
      hy /= d;
      left.delete(next);
      pts.push([x + nx, y + ny]);
      cur = next;
    }
    strokes.push(pts);
  }
  return strokes;
}

function rdp(pts: Pt[], eps: number): Pt[] {
  if (pts.length < 3) return pts;
  const keep = new Uint8Array(pts.length);
  keep[0] = keep[pts.length - 1] = 1;
  const stack: [number, number][] = [[0, pts.length - 1]];
  while (stack.length) {
    const [s, e] = stack.pop()!;
    const a = pts[s];
    const b = pts[e];
    const vx = b[0] - a[0];
    const vy = b[1] - a[1];
    const vl = Math.hypot(vx, vy) || 1;
    let idx = -1;
    let dmax = eps;
    for (let i = s + 1; i < e; i++) {
      const dd = Math.abs((pts[i][0] - a[0]) * vy - (pts[i][1] - a[1]) * vx) / vl;
      if (dd > dmax) {
        dmax = dd;
        idx = i;
      }
    }
    if (idx > 0) {
      keep[idx] = 1;
      stack.push([s, idx], [idx, e]);
    }
  }
  return pts.filter((_, i) => keep[i]);
}

function simplify(pts: Pt[], eps: number): Pt[] {
  if (pts.length < 3) return pts;
  const a = pts[0];
  const z = pts[pts.length - 1];
  if (Math.hypot(a[0] - z[0], a[1] - z[1]) > 3) return rdp(pts, eps);
  // A closed loop: split it at its far side so both halves simplify properly.
  let far = 0;
  let fd = -1;
  for (let i = 1; i < pts.length; i++) {
    const d = Math.hypot(pts[i][0] - a[0], pts[i][1] - a[1]);
    if (d > fd) {
      fd = d;
      far = i;
    }
  }
  return rdp(pts.slice(0, far + 1), eps).concat(rdp(pts.slice(far), eps).slice(1));
}

/** Batch DOM reads across all spans before creating or appending canvases. */
function measureSpans(spans: HTMLElement[]): Measurement[] {
  const probes = spans.map((span) => {
    const probe = document.createElement("i");
    probe.style.cssText = "display:inline-block;width:0;height:0;vertical-align:baseline";
    span.appendChild(probe);
    return probe;
  });

  const measurements = spans.map((span, idx) => {
    const cs = getComputedStyle(span);
    const size = parseFloat(cs.fontSize) || 16;
    const r = span.getBoundingClientRect();
    const pr = probes[idx].getBoundingClientRect();
    return {
      span,
      text: span.textContent ?? "",
      font: `${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`,
      size,
      width: r.width,
      height: r.height,
      base: pr.top - r.top,
    };
  });

  for (const probe of probes) probe.remove();
  return measurements;
}

function prepare(m: Measurement, ink: string, dpr: number): Job {
  const { span, text, font, size, width, height, base } = m;
  const padX = Math.ceil(size * 0.4);
  const padY = Math.ceil(size * 0.35);
  const W = Math.max(1, Math.ceil(width) + padX * 2);
  const H = Math.max(1, Math.ceil(height) + padY * 2);
  const ws = size < 40 ? 2 : 1; // trace very small text at 2x without stalling larger titles

  // 1. Find the pen strokes on a working canvas.
  const wc = document.createElement("canvas");
  wc.width = W * ws;
  wc.height = H * ws;
  const g = wc.getContext("2d", { willReadFrequently: true })!;
  g.scale(ws, ws);
  g.font = font;
  g.textBaseline = "alphabetic";
  g.fillText(text, padX, padY + base);
  const w = wc.width;
  const h = wc.height;
  const data = g.getImageData(0, 0, w, h).data;
  const img = new Uint8Array(w * h);
  for (let i = 0; i < img.length; i++) img[i] = data[i * 4 + 3] > 110 ? 1 : 0;
  for (let x = 0; x < w; x++) {
    img[x] = 0;
    img[(h - 1) * w + x] = 0;
  }
  for (let y = 0; y < h; y++) {
    img[y * w] = 0;
    img[y * w + w - 1] = 0;
  }

  const passes = thin(img, w, h);
  const minLen = Math.max(3, passes * 0.8);
  const segs: Seg[] = [];
  pieces(img, w).forEach((pc, pi) => {
    trace(pc, w).forEach((raw, si) => {
      if (raw.length < minLen && pc.px.length >= minLen) return; // a stray pixel; the marker covers it
      const pts = simplify(raw, 0.8);
      const cum = [0];
      for (let k = 1; k < pts.length; k++) {
        cum.push(cum[k - 1] + Math.hypot(pts[k][0] - pts[k - 1][0], pts[k][1] - pts[k - 1][1]));
      }
      segs.push({ pts, cum, len: Math.max(cum[cum.length - 1], 1), lift: si ? 30 : pi ? 60 : 0, t0: 0, t1: 0 });
    });
  });

  // 2. The visible canvas, plus a copy of the finished word to reveal through the strokes.
  const cv = document.createElement("canvas");
  cv.width = Math.round(W * dpr);
  cv.height = Math.round(H * dpr);
  cv.setAttribute("aria-hidden", "true");
  cv.style.cssText = `left:${-padX}px;top:${-padY}px;width:${W}px;height:${H}px`;
  const tc = document.createElement("canvas");
  tc.width = cv.width;
  tc.height = cv.height;
  const tg = tc.getContext("2d")!;
  tg.scale(dpr, dpr);
  tg.font = font;
  tg.textBaseline = "alphabetic";
  tg.fillStyle = ink;
  tg.fillText(text, padX, padY + base);
  span.appendChild(cv);

  return {
    cv,
    ctx: cv.getContext("2d")!,
    tc,
    segs,
    size,
    ws,
    dpr,
    marker: (passes * 2 + 2) * 1.15, // a tip wide enough to cover the thickest stroke
    k: dpr / ws,
    passes,
    start: 0,
    end: 0,
    doneDrawn: false,
  };
}

function strokeHead(s: Seg, target: number): Pt {
  const p = s.pts;
  if (p.length === 1) return p[0];
  for (let j = 1; j < p.length; j++) {
    if (s.cum[j] >= target) {
      const f = (target - s.cum[j - 1]) / (s.cum[j] - s.cum[j - 1] || 1);
      return [p[j - 1][0] + (p[j][0] - p[j - 1][0]) * f, p[j - 1][1] + (p[j][1] - p[j - 1][1]) * f];
    }
  }
  return p[p.length - 1];
}

function draw(job: Job, t: number, xray: boolean) {
  const c = job.ctx;
  const k = job.k;
  c.globalCompositeOperation = "source-over";
  c.clearRect(0, 0, job.cv.width, job.cv.height);

  if (xray) {
    // Faint ghost of the real glyph underneath, plus the 1px Zhang-Suen skeleton in blueprint cobalt.
    c.globalAlpha = 0.16;
    c.drawImage(job.tc, 0, 0);
    c.globalAlpha = 1;

    c.lineCap = "round";
    c.lineJoin = "round";
    c.lineWidth = Math.max(1.4, 1.5 * job.dpr);
    c.strokeStyle = "#1e4f8a";
    c.beginPath();
    const starts: Pt[] = [];
    let penTip: Pt | null = null;
    for (const s of job.segs) {
      if (t < s.t0) break;
      const doneFrac = Math.min(1, (t - s.t0) / (s.t1 - s.t0 || 1));
      const target = doneFrac * s.len;
      const p = s.pts;
      starts.push(p[0]);
      c.moveTo(p[0][0] * k, p[0][1] * k);
      if (p.length === 1) {
        c.lineTo(p[0][0] * k + 0.1, p[0][1] * k);
      } else {
        for (let j = 1; j < p.length; j++) {
          if (s.cum[j] <= target) {
            c.lineTo(p[j][0] * k, p[j][1] * k);
            continue;
          }
          const head = strokeHead(s, target);
          c.lineTo(head[0] * k, head[1] * k);
          break;
        }
      }
      if (doneFrac < 1) {
        penTip = strokeHead(s, target);
      }
    }
    c.stroke();

    // Vermilion red pen-down anchor dots at the start of every traced stroke.
    c.fillStyle = "#b53824";
    const r = 2.1 * job.dpr;
    for (const [sx, sy] of starts) {
      c.beginPath();
      c.arc(sx * k, sy * k, r, 0, Math.PI * 2);
      c.fill();
    }
    if (penTip) {
      c.strokeStyle = "#b53824";
      c.lineWidth = 1.5 * job.dpr;
      c.beginPath();
      c.arc(penTip[0] * k, penTip[1] * k, 3.8 * job.dpr, 0, Math.PI * 2);
      c.stroke();
    }
    return;
  }

  c.lineCap = "round";
  c.lineJoin = "round";
  c.lineWidth = job.marker * k;
  c.strokeStyle = "#000";
  c.beginPath();
  for (const s of job.segs) {
    if (t < s.t0) break;
    const target = Math.min(1, (t - s.t0) / (s.t1 - s.t0 || 1)) * s.len;
    const p = s.pts;
    c.moveTo(p[0][0] * k, p[0][1] * k);
    if (p.length === 1) {
      c.lineTo(p[0][0] * k + 0.1, p[0][1] * k);
      continue;
    }
    for (let j = 1; j < p.length; j++) {
      if (s.cum[j] <= target) {
        c.lineTo(p[j][0] * k, p[j][1] * k);
        continue;
      }
      const head = strokeHead(s, target);
      c.lineTo(head[0] * k, head[1] * k);
      break;
    }
  }
  c.stroke();
  c.globalCompositeOperation = "source-in";
  c.drawImage(job.tc, 0, 0);
}

/** Write the given word spans one after another. Calls `onDone` when finished.
    Returns a function that stops the animation and removes the canvases. */
export function write(
  spans: HTMLElement[],
  opts: {
    ink: string;
    max: number;
    xray?: boolean;
    keepCanvas?: boolean;
    onDone?: (stats: WriteStats) => void;
  },
): () => void {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const validSpans = spans.filter((s) => (s.textContent ?? "").trim().length > 0);
  if (!validSpans.length) {
    opts.onDone?.({ passes: 0, strokes: 0, points: 0 });
    return () => undefined;
  }

  const measurements = measureSpans(validSpans);
  const jobs = measurements.map((m) => prepare(m, opts.ink, dpr));
  const xray = Boolean(opts.xray);

  // Timeline: words one after another; small text writes faster per em than big text.
  let t = 0;
  let maxPasses = 0;
  let totalStrokes = 0;
  let totalPoints = 0;
  jobs.forEach((job, wi) => {
    const v = 0.9 + job.size * 0.008; // CSS px per ms
    if (wi) t += 110;
    const wordStart = t;
    for (const s of job.segs) {
      t += s.lift;
      s.t0 = t;
      t += s.len / job.ws / v;
      s.t1 = t;
      totalPoints += s.pts.length;
    }
    job.start = job.segs[0]?.t0 ?? wordStart;
    job.end = job.segs[job.segs.length - 1]?.t1 ?? wordStart;
    maxPasses = Math.max(maxPasses, job.passes);
    totalStrokes += job.segs.length;
  });

  const scale = t > opts.max ? opts.max / t : 1;
  for (const job of jobs) {
    job.start *= scale;
    job.end *= scale;
    for (const s of job.segs) {
      s.t0 *= scale;
      s.t1 *= scale;
    }
  }
  const total = t * scale;
  const stats: WriteStats = { passes: maxPasses, strokes: totalStrokes, points: totalPoints };
  const start = performance.now();
  let raf = 0;
  let stopped = false;

  const frame = (now: number) => {
    if (stopped) return;
    const e = now - start;
    for (const job of jobs) {
      if (job.doneDrawn || e < job.start) continue;
      if (e >= job.end) {
        draw(job, job.end, xray);
        job.doneDrawn = true;
      } else {
        draw(job, e, xray);
      }
    }
    if (e < total) {
      raf = requestAnimationFrame(frame);
      return;
    }
    if (!opts.keepCanvas) {
      for (const job of jobs) job.cv.remove();
    }
    opts.onDone?.(stats);
  };
  frame(start);

  return () => {
    stopped = true;
    cancelAnimationFrame(raf);
    for (const job of jobs) job.cv.remove();
  };
}
