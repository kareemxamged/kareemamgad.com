import type { Play } from "./sound";

/** What the pieces of a page share: is motion on, is it the Arabic page, and the page's own clock, so nothing runs after it closes. */
export type Stage = { live: boolean; ar: boolean; on: { signal: AbortSignal }; later: (f: () => void, ms: number) => void; play: Play; enter: Map<Element, () => void> };

/** One order, four reports. */
export function orders(root: HTMLElement, { live, ar, on, later, play, enter }: Stage, say: { fix: string; cut: string; missed: string; all: string; fixed: string; broke: string }) {
  const board = root.querySelector<HTMLElement>(".d-board")!, total = board.querySelector<HTMLElement>(".d-source b")!, heard = root.querySelector<HTMLElement>(".d-track .d-verdict")!, wires = [...board.querySelectorAll("svg g")];
  const tags = [...board.querySelectorAll<HTMLElement>("li")].map((li, i) => ({ li, wire: wires[i], name: li.querySelector("span")!.textContent!, num: li.querySelector("b")!, btn: li.querySelector("button")! }));
  let count = 31, pressed = false;
  // An order is a small ball. It rolls down every track, and falls off where the tag is broken.
  const roll = () => {
    const o = board.getBoundingClientRect(), box = board.querySelector("svg")!.getBoundingClientRect(), flat = !box.width, s = total.getBoundingClientRect();
    tags.forEach(({ li, wire, num }) => {
      const dead = li.classList.contains("is-off"), ball = document.createElement("i"), steps = 14, stop = dead ? 0.52 : 1, pts: number[][] = [];
      if (flat) { const n = num.getBoundingClientRect(), x0 = s.left + s.width / 2 - o.left, y0 = s.bottom - o.top, x1 = n.left + n.width / 2 - o.left, y1 = n.top + n.height / 2 - o.top; for (let k = 0; k <= steps; k++) { const u = (k / steps) * stop; pts.push([x0 + (x1 - x0) * u * u, y0 + (y1 - y0) * u]); } }
      else { const line = wire.querySelector("path")!, len = line.getTotalLength(); for (let k = 0; k <= steps; k++) { const q = line.getPointAtLength((k / steps) * stop * len); pts.push([(ar ? box.right - (q.x / 200) * box.width : box.left + (q.x / 200) * box.width) - o.left, box.top + (q.y / 400) * box.height - o.top]); } }
      ball.className = "d-ball"; board.append(ball);
      const frames: Keyframe[] = pts.map(([x, y], k) => ({ transform: `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`, opacity: 1, offset: (k / steps) * (dead ? 0.5 : 1) }));
      if (dead) { const [x, y] = pts[steps], d = ar ? -1 : 1; frames[steps].easing = "cubic-bezier(.4,0,1,.6)"; frames.push({ transform: `translate(${x + d * 26}px,${y + 96}px) scale(.8)`, opacity: 0, offset: 1 }); }
      ball.animate(frames, { duration: dead ? 1300 : 820, easing: "linear", fill: "forwards" }).finished.catch(() => {}).then(() => ball.remove());
    });
  };
  enter.set(board, () => { for (let i = 0; i < 3; i++) later(() => { if (!pressed) order(); }, 500 + i * 1150); });
  board.querySelector(".d-source .d-btn")!.addEventListener("click", () => { pressed = true; order(); chord(); }, on);
  // One rising note for every report that heard the order. A broken one leaves a hole in the tune.
  const chord = () => tags.filter(({ li }) => !li.classList.contains("is-off")).forEach((g, k) => { const i = tags.indexOf(g); play("note", { cut: !k, rate: [1, 1.26, 1.5, 2][i], gain: i === 3 ? 0.6 : 0.8, wait: (live ? 0.66 : 0.02) + i * 0.13 }); });
  const order = () => {
    if (live) roll();
    total.textContent = String(++count);
    tags.forEach(({ li, num }) => {
      if (li.classList.contains("is-off")) return;
      const next = String(Number(num.textContent) + 1); num.textContent = next; if (live) num.animate([{ opacity: 1, filter: "blur(5px)" }, { opacity: 1, filter: "none" }], { duration: 420, delay: 640, fill: "backwards" });
    });
    const deaf = tags.filter(({ li }) => li.classList.contains("is-off")).map(({ name }) => name);
    later(() => { heard.textContent = deaf.length ? `${deaf.join(ar ? "، " : ", ")} ${say.missed}` : say.all; }, live ? 700 : 0);
  };
  tags.forEach(({ li, wire, btn }) => btn.addEventListener("click", () => {
    const dead = li.classList.toggle("is-off"); wire.classList.toggle("is-off", dead);
    btn.firstChild!.textContent = dead ? say.fix : say.cut; heard.textContent = dead ? say.broke : say.fixed;
  }, on));
}

/** What is stuck: pick a paper, get a message that is ready to send. `sign` may add to the words before they leave. Returns a way to write the links again. */
export function letters(root: HTMLElement, { live, on }: Stage, sign = (words: string) => words) {
  const desk = root.querySelector<HTMLElement>(".d-desk")!, papers = [...desk.querySelectorAll<HTMLAnchorElement>("li a")], ask = desk.querySelector("textarea")!, start = desk.querySelector<HTMLElement>(".d-sheet p span")!, sheet = root.querySelector<HTMLElement>(".d-sheet")!;
  const send = sheet.querySelector<HTMLAnchorElement>(".d-btn")!, post = sheet.querySelector<HTMLAnchorElement>(".d-link")!;
  const link = () => { const q = encodeURIComponent(sign(ask.value)); send.href = `https://wa.me/201014320839?text=${q}`; post.href = `mailto:kareem@kareemamgad.com?body=${q}`; };
  ask.addEventListener("input", link, on);
  papers.forEach((a) => { a.setAttribute("role", "button"); a.removeAttribute("target"); a.addEventListener("click", (e) => {
    e.preventDefault(); papers.forEach((x) => { if (x === a) x.setAttribute("aria-current", "true"); else x.removeAttribute("aria-current"); });
    ask.value = a.dataset.msg!; start.textContent = a.dataset.first!; link();
    if (live) [ask, start].forEach((x, i) => x.animate([{ filter: "blur(9px)", opacity: 0.3 }, { filter: "none", opacity: 1 }], { duration: 480, delay: i * 90, easing: "cubic-bezier(.16,1,.3,1)", fill: "backwards" }));
    const r = sheet.getBoundingClientRect(); if (r.top > innerHeight - 220) sheet.scrollIntoView({ block: "center", behavior: live ? "smooth" : "auto" });
  }, on); a.addEventListener("keydown", (e) => { if (e.key === " ") { e.preventDefault(); a.click(); } }, on); });
  return link;
}
