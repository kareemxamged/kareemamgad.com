import { lens, rim, type Side } from "./shape";

/**
 * The opening. Threads run in from both sides and tangle; the tangle keeps turning while the page loads.
 * Once the font and the photo are here the threads pull tight into the mark, then loosen again and draw
 * his glasses exactly where they sit in the photo. The lenses open: first his eyes, then the whole page.
 */
type P = [number, number];
const clamp = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
const smooth = (v: number) => { const t = clamp(v); return t * t * (3 - 2 * t); };
const inOut = (v: number) => { const t = clamp(v); return t < 0.5 ? 8 * t ** 4 : 1 - (-2 * t + 2) ** 4 / 2; };
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

// Middle lines of the three strokes of the mark, in the mark's own units. The K is a stem and an arm; the kaf runs back along the bar to meet it.
const bowl: P[] = Array.from({ length: 13 }, (_, i) => { const a = -Math.PI / 2 + (i / 12) * Math.PI; return [1095 + 122 * Math.cos(a), -201 + 134 * Math.sin(a)]; });
const STROKES: { at: P[]; caps: [number, number] }[] = [
  { at: [[135, -529], [135, -67]], caps: [1, 1] },
  { at: [[416, -530], [268, -340], [262, -318], [285, -285], [420, -96], [440, -76], [470, -67], [660, -67]], caps: [1, 0] },
  { at: [[1012, -558], [918, -452], [890, -412], [884, -372], [893, -346], [920, -335], ...bowl, [640, -67]], caps: [1, 0] },
];
const EACH = 8, N = 72, HALF = 76;

/** One thread of a stroke: the middle line, moved sideways, resampled to N even steps. */
function thread(s: (typeof STROKES)[number], off: number): P[] {
  const cap = Math.sqrt(Math.max(0, HALF * HALF - off * off)), p = s.at.map((q) => [...q] as P), last = p.length - 1;
  const push = (i: number, j: number, by: number) => { const dx = p[i][0] - p[j][0], dy = p[i][1] - p[j][1], l = Math.hypot(dx, dy); p[i] = [p[i][0] + (dx / l) * by, p[i][1] + (dy / l) * by]; };
  push(0, 1, cap * s.caps[0]); push(last, last - 1, cap * s.caps[1]);
  const side = p.map((_, i) => { const a = p[Math.max(0, i - 1)], b = p[Math.min(last, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [p[i][0] - ((b[1] - a[1]) / l) * off, p[i][1] + ((b[0] - a[0]) / l) * off] as P; });
  const run = [0]; for (let i = 1; i <= last; i++) run.push(run[i - 1] + Math.hypot(side[i][0] - side[i - 1][0], side[i][1] - side[i - 1][1]));
  let k = 0;
  return Array.from({ length: N }, (_, n) => { const d = (n / (N - 1)) * run[last]; while (k < last - 1 && run[k + 1] < d) k++; const t = (d - run[k]) / (run[k + 1] - run[k] || 1); return [mix(side[k][0], side[k + 1][0], t), mix(side[k][1], side[k + 1][1], t)]; });
}

export async function intro(root: HTMLElement, signal: AbortSignal, opened: () => void) {
  const box = root.querySelector<HTMLElement>(".d-intro")!;
  if (!root.dataset.intro) return;
  const sky = box.querySelector("canvas")!, pen = sky.getContext("2d")!, off = new AbortController();
  signal.addEventListener("abort", () => off.abort());
  let hurry = 0, done = 0;
  for (const e of ["wheel", "touchstart", "keydown", "pointerdown"]) addEventListener(e, () => { hurry ||= tick || 1; }, { passive: true, signal: off.signal });

  const me = root.querySelector<HTMLElement>(".d-hero .d-me")!, pics = [...me.querySelectorAll("img")];
  const jobs: Promise<unknown>[] = [document.fonts.ready, ...pics.map((e) => e.decode())];
  jobs.forEach((j) => j.catch(() => {}).then(() => { done++; }));

  const look = getComputedStyle(root), ground = look.getPropertyValue("--act").trim(), TINTS = [1, 2, 3, 4].map((i) => look.getPropertyValue(`--t${i}`).trim()), solid = new Path2D(root.querySelector(".d-mark path")!.getAttribute("d")!);
  let w = 0, h = 0, r = 1, cx = 0, cy = 0, R = 0, f = 0;
  const fit = () => { w = innerWidth; h = innerHeight; r = Math.min(devicePixelRatio, w < 900 ? 2 : 1.25); sky.width = w * r; sky.height = h * r; cx = w / 2; cy = h / 2; R = Math.min(w * 0.4, h * 0.34); f = Math.min(w * 0.66, 560, h * 0.95) / 1244; };
  fit(); addEventListener("resize", fit, { signal: off.signal });

  let seed = 11; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const threads = STROKES.flatMap((s, b) => Array.from({ length: EACH }, (_, i) => ({
    logo: thread(s, ((i + 0.5) / EACH - 0.5) * 2 * HALF), from: b === 0 ? -1 : b === 2 ? 1 : i % 2 ? 1 : -1, tint: TINTS[(i + b) % TINTS.length],
    phase: rnd() * 6.283, tilt: rnd() * 3.1416, a: 0.6 + rnd() * 0.42, b: 0.24 + rnd() * 0.5, y: (rnd() - 0.5) * 0.62, late: rnd() * 0.32, eye: "l" as Side, rim: 0, now: Array.from({ length: N }, () => [0, 0] as P),
  })));
  threads.forEach((t, i) => { t.eye = i % 2 ? "r" : "l"; t.rim = ((i >> 1) / 11 - 0.5) * 7; });

  let pull = 0, tick = 0, last = 0;
  root.dataset.met = "1"; box.style.background = "none"; box.dataset.on = "1";
  for (;;) {
    // Its own clock: a slow frame makes the opening longer, it never skips a part.
    const real = await new Promise<number>((ok) => requestAnimationFrame(ok));
    if (signal.aborted) return;
    tick += Math.min(34, last ? real - last : 16); last = real;
    const now = tick, age = now / 1000;
    if (!pull && ((done === jobs.length && age > 1.15) || age > 6 || hurry)) pull = now;
    const t = pull ? (now - pull) / 1000 : 0;
    // The timeline after loading: tighten, hold, draw the glasses, open them. Any key, tap or scroll jumps to the opening.
    const quick = hurry ? (now - hurry) / 1000 : 0, tight = t / 0.85, full = smooth((t - 0.74) / 0.16) * (1 - smooth((t - 1.24) / 0.14)), glass = (t - 1.24) / 0.62, open = hurry ? Math.max(quick / 0.5, (t - 1.8) / 0.8) : (t - 1.8) / 0.8;
    if (open > 0 && root.dataset.intro) { delete root.dataset.intro; box.dataset.open = "1"; opened(); }
    if (open >= 1) break;

    const m = me.getBoundingClientRect(), k = m.width / 1024, here = scrollY < 8 && m.width > 0;
    const spot = (s: Side): P => (here ? [m.left + lens[s].c[0] * k, m.top + lens[s].c[1] * k] : [cx + (s === "l" ? -110 : 110), cy]);
    const eyes = { l: spot("l"), r: spot("r") }, size = here ? k : 1;

    pen.setTransform(r, 0, 0, r, 0, 0); pen.globalCompositeOperation = "source-over"; pen.globalAlpha = 1; pen.fillStyle = ground; pen.fillRect(0, 0, w, h);
    const fade = 1 - smooth(open * 2.4);
    if (fade > 0) {
      const spin = age * 1.35, wide = Math.max(2.2, Math.min(4, w / 400)), band = ((HALF * 2) / EACH) * f * 0.94;
      for (const s of threads) {
        for (let n = 0; n < N; n++) {
          const u = n / (N - 1), q = s.now[n];
          // Loose: in from the edge, then round and round the middle.
          const th = s.phase + u * 9.4 + spin, ex = s.a * R * Math.cos(th), ey = s.b * R * Math.sin(th), c = Math.cos(s.tilt), d = Math.sin(s.tilt), into = smooth((u - 0.12) / 0.4);
          let x = mix(cx + s.from * w * 0.62 * (1 - u * 1.7), cx + ex * c - ey * d, into), y = mix(cy + s.y * h + Math.sin(u * 8 + age * 2.4 + s.phase) * h * 0.05, cy + ex * d + ey * c, into);
          // Tight: the inner end settles first and drags the rest in after it.
          const g = inOut(tight * 1.45 - (1 - u) * 0.45);
          if (g > 0) { x = mix(x, cx + (s.logo[n][0] - 673) * f, g); y = mix(y, cy + (s.logo[n][1] + 310) * f, g); }
          const v = inOut(glass * 1.35 - u * 0.35);
          if (v > 0) { const an = u * 6.35 - 1.57, e = (rim(s.eye, an) + 5 + s.rim) * size; x = mix(x, eyes[s.eye][0] + Math.cos(an) * e, v); y = mix(y, eyes[s.eye][1] + Math.sin(an) * e, v); }
          q[0] = x; q[1] = y;
        }
      }
      const gt = inOut(tight * 1.2 - 0.2), gl = smooth(glass), line = mix(mix(wide, band, gt), 1.5, gl);
      pen.lineCap = "butt"; pen.lineJoin = "round"; pen.globalAlpha = fade;
      // Drawn in short lengths, each with a dark edge, so the threads pass over and under each other.
      const BITS = 6, step = (N - 1) / BITS;
      for (let b = 0; b < BITS; b++) for (const s of threads) {
        const reach = (pull ? 1 : 1 - (1 - clamp((age - s.late) / 1.05)) ** 3) * (N - 1), a = Math.floor(b * step), z = Math.min(Math.ceil((b + 1) * step), Math.floor(reach));
        if (z <= a) continue;
        pen.beginPath(); pen.moveTo(s.now[a][0], s.now[a][1]);
        for (let n = a + 1; n <= z; n++) pen.lineTo(s.now[n][0], s.now[n][1]);
        if (gt < 0.9 && !gl) { pen.lineWidth = line + 5 * (1 - gt); pen.strokeStyle = ground; pen.stroke(); }
        pen.lineWidth = line; pen.strokeStyle = s.tint; pen.stroke();
      }
      if (full > 0) { const pop = 1 + 0.045 * Math.sin(clamp((t - 0.78) / 0.3) * Math.PI); pen.save(); pen.globalAlpha = full; pen.translate(cx, cy); pen.scale(f * pop, f * pop); pen.translate(-673, 310); pen.fillStyle = TINTS[0]; pen.fill(solid); pen.restore(); }
      if (gl > 0.6) { pen.save(); pen.globalAlpha = fade * smooth((gl - 0.6) / 0.4); pen.translate(eyes.l[0], eyes.l[1]); pen.scale(size, size); pen.translate(-lens.l.c[0], -lens.l.c[1]); pen.lineWidth = 11; pen.lineCap = "round"; pen.strokeStyle = TINTS[0]; pen.stroke(new Path2D("M471 402Q496 388 521 398M327 398L300 406M664 382L700 384")); pen.restore(); }
    }
    if (open > 0) {
      pen.globalCompositeOperation = "destination-out"; pen.globalAlpha = smooth(open * 5); pen.fillStyle = "#000";
      const grow = Math.exp(Math.log((Math.hypot(w, h) * 1.15) / (84 * size)) * inOut((open - 0.16) / 0.84));
      for (const e of ["l", "r"] as Side[]) { pen.beginPath(); for (let a = 0; a < 6.283; a += 0.09) { const d = (rim(e, a) + 2) * size * grow; pen.lineTo(eyes[e][0] + Math.cos(a) * d, eyes[e][1] + Math.sin(a) * d); } pen.closePath(); pen.fill(); }
    }
  }
  box.dataset.gone = "1"; off.abort();
}
