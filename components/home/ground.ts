/** Sheets of paper lying on each other behind the page, a little out of focus. Where the hand is, they rise, their edges go sharp and finer lines appear. */
const FULL = "#version 300 es\nvoid main() { gl_Position = vec4(vec2(gl_VertexID == 1 ? 3. : -1., gl_VertexID == 2 ? 3. : -1.), 0., 1.); }";
const PAINT = `#version 300 es
precision highp float;
uniform float dpr, tall, time, on, shade, ink, span;
uniform vec2 at[3];
uniform vec3 low, mid, high, line;
out vec4 paint;
// Waves from five directions, bent once: islands and bays with no grain to them.
float land(vec2 p) {
  vec2 q = p / span;
  q += .5 * vec2(sin(q.y * .83 + time * .1 + 1.3), cos(q.x * .71 - time * .08 + .6));
  return .5 * (sin(q.x * .92 + q.y * .27 + .8 + time * .05) + sin(q.x * .08 - q.y * 1.03 + 2.1) + sin(q.x * .61 + q.y * .86 + 4.4 - time * .06)
    + .8 * sin(q.x * 1.24 - q.y * .78 + 1.2) + .6 * sin(-q.x * .7 + q.y * 1.62 + 3.3 + time * .07));
}
void main() {
  vec2 p = vec2(gl_FragCoord.x, tall - gl_FragCoord.y) / dpr;
  float near = 0., lift = 0.;
  // The hand, and two shadows of it that arrive later.
  for (int i = 0; i < 3; i++) {
    vec2 d = p - at[i]; float r = dot(d, d);
    lift += exp(-r / 24000.) * (i == 0 ? .62 : .26);
    near = max(near, exp(-r / 62000.) * (1. - .22 * float(i)));
  }
  near *= on;
  float v = (land(p) + lift * on) * 1.32 + 2.62;
  vec2 g = vec2(dFdx(v), -dFdy(v)) * dpr;
  float slope = max(length(g), 1e-4), k = floor(v + .5), s = clamp((v - k) / slope, -60., 60.), e = mix(2.6, .7, smoothstep(.1, .75, near));
  float up = smoothstep(-e, e, s), level = clamp(k - 1. + up, 0., 5.) / 5.;
  vec3 c = level < .5 ? mix(low, mid, level * 2.) : mix(mid, high, level * 2. - 1.);
  // The light stands at the top left, so a sheet drops its shadow to the lower right.
  float side = .5 + .5 * dot(g / slope, normalize(vec2(.55, .85))), edge = smoothstep(.0008, .004, slope);
  c *= 1. - shade * edge * (1. - up) * exp(s / mix(15., 9., near)) * mix(.35, 1., 1. - side);
  c += (1. - shade) * .05 * edge * up * exp(-s / 2.2) * side;
  float f = v * 4., sub = abs(fract(f + .5) - .5) / (slope * 4.);
  c = mix(c, line, ink * edge * (exp(-s * s / 1.1) * mix(.16, .8, near) + exp(-min(sub * sub / .56, 40.)) * .46 * smoothstep(.25, .8, near)));
  // A breath of noise, or the wide flat tones show steps.
  paint = vec4(c + (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - .5) / 255., 1.);
}`;

export type Ground = { tint: () => void };

/** Returns nothing when the graphics card cannot draw it: the page then keeps its plain colour. `still` draws it once and leaves it. */
export async function ground(root: HTMLElement, still: boolean, signal: AbortSignal): Promise<Ground | undefined> {
  const canvas = document.createElement("canvas"); canvas.className = "d-ground"; canvas.setAttribute("aria-hidden", "true");
  const gl = canvas.getContext("webgl2", { alpha: false, antialias: false, depth: false, stencil: false, powerPreference: "low-power", failIfMajorPerformanceCaveat: true });
  if (!gl) return;
  const program = gl.createProgram()!;
  for (const [kind, text] of [[gl.VERTEX_SHADER, FULL], [gl.FRAGMENT_SHADER, PAINT]] as const) { const s = gl.createShader(kind)!; gl.shaderSource(s, text); gl.compileShader(s); gl.attachShader(program, s); }
  gl.linkProgram(program);
  // The driver builds the program on its own thread. Asking for the result early would hold the page.
  const side = gl.getExtension("KHR_parallel_shader_compile");
  do await new Promise((r) => setTimeout(r, 120)); while (side && !signal.aborted && !gl.getProgramParameter(program, side.COMPLETION_STATUS_KHR));
  if (signal.aborted || !gl.getProgramParameter(program, gl.LINK_STATUS)) { gl.getExtension("WEBGL_lose_context")?.loseContext(); return; }
  gl.useProgram(program);
  const names = ["dpr", "tall", "time", "on", "shade", "ink", "span", "at", "low", "mid", "high", "line"] as const, u = {} as Record<(typeof names)[number], WebGLUniformLocation | null>;
  names.forEach((n) => { u[n] = gl.getUniformLocation(program, n); });

  const touch = matchMedia("(pointer: coarse)").matches, hands = [0, 0, 0, 0, 0, 0], to = [0, 0], opt = { passive: true, signal };
  let fine = 1, scale = 1, on = 0, want = 0, time = 40, last = 0, drawn = 0, raf = 0, slow = 0, quiet = 0, under = false, lost = false;
  const draw = () => {
    if (lost) return;
    gl.uniform1f(u.time, time); gl.uniform1f(u.on, on); gl.uniform2fv(u.at, hands); gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
  const size = () => {
    scale = Math.min(devicePixelRatio, touch ? 1.25 : 1.5) * fine;
    const w = Math.round(canvas.clientWidth * scale), h = Math.round(canvas.clientHeight * scale);
    if (!w || (w === canvas.width && h === canvas.height)) return;
    canvas.width = w; canvas.height = h; gl.viewport(0, 0, w, h); gl.uniform1f(u.dpr, scale); gl.uniform1f(u.tall, h); gl.uniform1f(u.span, Math.min(182, 96 + canvas.clientWidth * 0.09)); draw();
  };
  const tint = () => {
    const css = getComputedStyle(root), rgb = (n: string) => { const x = css.getPropertyValue(n).trim(); return [1, 3, 5].map((i) => parseInt(x.slice(i, i + 2), 16) / 255); };
    gl.uniform3fv(u.low, rgb("--under")); gl.uniform3fv(u.mid, rgb("--milk")); gl.uniform3fv(u.high, rgb("--over")); gl.uniform3fv(u.line, rgb("--ridge"));
    gl.uniform1f(u.shade, +css.getPropertyValue("--drop")); gl.uniform1f(u.ink, +css.getPropertyValue("--ridges")); draw();
  };
  const frame = (t: number) => {
    raf = requestAnimationFrame(frame);
    const gap = t - last; last = t;
    // The drift is slow, so thirty pictures a second carry it. A hand gets every one.
    const busy = want !== on || Math.abs(to[0] - hands[4]) + Math.abs(to[1] - hands[5]) > 0.6;
    // While the page scrolls it has the machine to itself.
    if (t - drawn < (t < quiet ? (busy && !touch ? 24 : 1e9) : busy ? 0 : 30)) return;
    const dt = Math.min(0.05, (t - drawn) / 1000); drawn = t; time += dt;
    // A machine that cannot keep up gets a coarser picture, twice at most.
    if (busy && t > quiet && gap < 200) { slow = gap > 26 ? slow + 1 : Math.max(0, slow - 1); if (slow > 24 && fine > 0.5) { fine *= 0.7; slow = 0; size(); } }
    on += (want - on) * (1 - Math.exp(-dt * (want ? 5 : 2.4))); if (Math.abs(want - on) < 0.002) on = want;
    [9, 3.6, 2.1].forEach((v, i) => { const k = 1 - Math.exp(-dt * v); for (const a of [0, 1]) hands[i * 2 + a] += ((i ? hands[i * 2 - 2 + a] : to[a]) - hands[i * 2 + a]) * k; });
    draw();
  };
  const go = () => { if (!raf && !still && !lost && !under) { last = drawn = performance.now(); raf = requestAnimationFrame(frame); } };
  const move = (x: number, y: number) => { to[0] = x; to[1] = y; if (on < 0.01) for (let i = 0; i < 6; i++) hands[i] = to[i % 2]; want = 1; };
  if (!still) {
    addEventListener("scroll", () => { quiet = performance.now() + 160; }, opt);
    // A dark scene that fills the window hides the sheets, so nothing is drawn behind it.
    const lid = root.querySelector(".d-radar"), ends = [false, false];
    if (lid) ["0px 0px -100% 0px", "-100% 0px 0px 0px"].forEach((rootMargin, i) => {
      const eye = new IntersectionObserver(([e]) => { ends[i] = e.isIntersecting; under = ends[0] && ends[1]; if (!under) go(); else { cancelAnimationFrame(raf); raf = 0; } }, { rootMargin });
      eye.observe(lid); signal.addEventListener("abort", () => eye.disconnect(), { once: true });
    });
    addEventListener("pointermove", (e) => { if (e.pointerType !== "touch") move(e.clientX, e.clientY); }, opt);
    document.documentElement.addEventListener("pointerleave", () => { want = 0; }, opt);
    for (const n of ["touchstart", "touchmove"] as const) addEventListener(n, (e) => move(e.touches[0].clientX, e.touches[0].clientY), opt);
    for (const n of ["touchend", "touchcancel"] as const) addEventListener(n, () => { want = 0; }, opt);
  }
  canvas.addEventListener("webglcontextlost", () => { lost = true; cancelAnimationFrame(raf); raf = 0; canvas.remove(); }, opt);
  root.prepend(canvas); size(); tint();
  const watch = new ResizeObserver(size); watch.observe(canvas);
  signal.addEventListener("abort", () => { watch.disconnect(); cancelAnimationFrame(raf); lost = true; canvas.remove(); gl.getExtension("WEBGL_lose_context")?.loseContext(); }, { once: true });
  go();
  return { tint };
}
