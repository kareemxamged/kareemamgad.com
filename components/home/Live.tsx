"use client";
import { useEffect } from "react";
import { intro } from "./intro";
import { papers as loosePapers } from "./papers";
import { lens, rim, type Side } from "./shape";
import { sort } from "./sort";
import { shell } from "./shell";

type Words = { dark: string; light: string; modes: string[]; ar: boolean; add: string; fix: string; flow: { ok: string; miss: string; empty: string }; track: { fix: string; cut: string; missed: string; all: string; fixed: string; broke: string } };

const clamp = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
const ease = (v: number) => { const t = clamp(v); return t * t * (3 - 2 * t); };

/** One camera: from the photo, through a lens of his glasses, to the scene behind it. Reversed at the end of the page. */
function camera(section: HTMLElement, inner: HTMLElement, side: Side, back: boolean) {
  const stage = section.querySelector<HTMLElement>(".d-stage")!;
  const me = section.querySelector<HTMLElement>(".d-me")!, say = section.querySelector<HTMLElement>(".d-say")!;
  const eye = me.querySelector<HTMLElement>(`.is-${side}`)!;
  const scraps = [...section.querySelectorAll<HTMLElement>(".d-scrap")], soft = scraps.map((e) => e.children[0] as HTMLElement), sharp = scraps.map((e) => e.children[1] as HTMLElement);
  const [lx, ly] = lens[side].c;
  const away = getComputedStyle(stage).direction === "rtl" ? 260 : -260;
  let top = 0, run = 1, W = 0, H = 0, k = 1, cx = 0, cy = 0, S = 30, cur = -1, want = 0, low = 0, floor = 0, rest = 0;
  // How much screen a phone adds under the stage while its browser bar is hidden. His photo stands on the bottom he sees.
  const sag = () => { floor = Math.min(160, Math.max(0, innerHeight - H)); };
  const measure = () => {
    W = stage.clientWidth; H = stage.clientHeight; sag(); low = floor;
    top = section.getBoundingClientRect().top + scrollY; run = section.offsetHeight - H;
    k = me.offsetWidth / 1024; cx = me.offsetLeft + lx * k; cy = me.offsetTop + ly * k; rest = me.offsetHeight - ly * k;
    // Just enough zoom for the lens to clear all four corners of the screen, with the browser bar hidden or not.
    const half = H / 2 + (matchMedia("(pointer: coarse)").matches ? Math.max(120, floor) : floor);
    S = 0;
    for (let a = 0; a < 6.28; a += 0.04) S = Math.max(S, (Math.min(W / 2 / Math.abs(Math.cos(a)), half / Math.abs(Math.sin(a))) * 1.05) / (rim(side, a) * k));
    me.style.transformOrigin = `${lx * k}px ${ly * k}px`;
    // The scene sits behind the open lens and grows with it, so nothing has to be masked or redrawn.
    inner.style.setProperty("--big", `${Math.ceil(148 * k * S)}px`);
  };
  const draw = (p: number) => {
    const z = back ? 1 - ease((p - 0.22) / 0.6) : ease(p / 0.62), full = z >= 0.999;
    const s = Math.exp(Math.log(S) * z), q = (1 - 1 / s) / (1 - 1 / S);
    // On the way to the middle of the screen, the edge of the photo never rises above the bottom of it.
    const x = cx + (W / 2 - cx) * q, y = Math.max(cy + low + (H / 2 - cy - low) * q, Math.min(cy + low, H + low - rest * s));
    me.style.transform = `translate3d(${(x - cx).toFixed(2)}px,${(y - cy).toFixed(2)}px,0) scale(${s.toFixed(4)})`;
    const t = clamp(1 - z * 5);
    say.style.opacity = String(t); say.style.visibility = t ? "visible" : "hidden";
    say.style.transform = `translate3d(${(z * away).toFixed(1)}px,0,0)`;
    // Behind the closed lens there is nothing to see, so nothing is there.
    inner.style.visibility = z > 0.002 ? "visible" : "hidden";
    eye.style.opacity = String(1 - ease((z - 0.04) / 0.36));
    inner.style.transform = full ? "none" : `translate3d(${(x - W / 2).toFixed(2)}px,${(y - H / 2).toFixed(2)}px,0) scale(${(s / S).toFixed(5)})`;
    if (!back) {
      // Before the scene lets go, its bottom edge opens and the papers may hang over what comes next.
      section.toggleAttribute("data-free", p > 0.9);
      scraps.forEach((_, i) => {
        const c = ease((p - 0.5 - i * 0.035) / 0.16);
        soft[i].style.opacity = (1 - c).toFixed(3); sharp[i].style.opacity = c.toFixed(3);
      });
    }
  };
  measure();
  return {
    measure: () => { measure(); cur = -1; },
    step: (dt: number) => {
      want = clamp((scrollY - top) / run);
      if (cur === want && low === floor) return false;
      const far = scrollY < top - H * 1.2 || scrollY > top + run + H * 1.2;
      cur = cur < 0 || far || Math.abs(want - cur) < 0.0004 ? want : cur + (want - cur) * (1 - Math.exp(-dt * 11));
      low = far || Math.abs(floor - low) < 0.5 ? floor : low + (floor - low) * (1 - Math.exp(-dt * 9));
      draw(cur);
      return cur !== want || low !== floor;
    },
    sag,
    end: () => top + run,
  };
}

/** A scene that the scroll plays: 0 when its pinned stage locks, 1 when it lets go. Positions are measured once, never while scrolling. */
function scene(el: HTMLElement, draw: (p: number) => void) {
  const pin = el.firstElementChild as HTMLElement;
  let top = 0, run = 1, cur = -1, want = 0;
  const measure = () => {
    const y = el.getBoundingClientRect().top + scrollY, spare = el.offsetHeight - pin.offsetHeight;
    // No room to pin (a short window): play it while it crosses the screen instead.
    if (spare > 40) { top = y; run = spare; } else { top = y - innerHeight * 0.7; run = Math.max(200, el.offsetHeight * 0.7); }
  };
  return {
    measure: () => { measure(); cur = -1; },
    step: (dt: number) => {
      want = clamp((scrollY - top) / run);
      if (cur === want) return false;
      cur = cur < 0 || Math.abs(want - cur) < 0.0006 ? want : cur + (want - cur) * (1 - Math.exp(-dt * 12));
      draw(cur);
      return cur !== want;
    },
  };
}

/** 0 when the top of an element is `from` screens down the window, 1 when it reaches `to`. */
function pass(el: HTMLElement, from: number, to: number, draw: (p: number) => void) {
  let top = 0, was = -1;
  return { measure: () => { top = el.getBoundingClientRect().top + scrollY; was = -1; }, step: () => { const p = clamp((scrollY + innerHeight * from - top) / (innerHeight * (from - to))); if (p !== was) { was = p; draw(p); } return false; } };
}

/** Where an element sits inside another one, ignoring any movement it is in the middle of. */
const spot = (e: HTMLElement, root: HTMLElement) => { let x = 0, y = 0, n: HTMLElement | null = e; while (n && n !== root) { x += n.offsetLeft; y += n.offsetTop; n = n.offsetParent as HTMLElement | null; } return [x + e.offsetWidth / 2, y + e.offsetHeight / 2]; };

export default function Live({ t: say }: { t: Words }) {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>(".d")!;
    const $ = <T extends HTMLElement = HTMLElement>(q: string) => root.querySelector<T>(q)!;
    const off = new AbortController(), on = { signal: off.signal }, timers = new Set<number>();
    const later = (f: () => void, ms: number) => { const t = window.setTimeout(() => { timers.delete(t); f(); }, ms); timers.add(t); };
    const live = root.dataset.live === "1";

    const play = shell(root, say, off.signal);

    // Sections that come into focus once.
    const enter = new Map<Element, () => void>();
    const seen = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { (e.target as HTMLElement).dataset.in = "1"; seen.unobserve(e.target); if (live) enter.get(e.target)?.(); } }), { rootMargin: "0px 0px -22% 0px", threshold: 0.12 });

    // Voice note: the scroll plays it, and each fact leaves the sentence for its line on the client card.
    const pin = $(".d-pin"), tabs = [...pin.querySelectorAll<HTMLButtonElement>(".d-tabs button")], next = pin.querySelector<HTMLElement>(".d-next")!;
    const takes = [...pin.querySelectorAll<HTMLElement>(".d-pair")].map((pair) => ({ pair, words: [...pair.querySelectorAll<HTMLElement>("p span")], rows: [...pair.querySelectorAll<HTMLElement>("dl div")], wave: pair.querySelector<HTMLElement>(".d-wave svg:last-child")! }));
    let now = 0, read = 0, alone = 0, clip = "";
    const aim = () => takes.forEach(({ pair, words, rows }) => words.forEach((w) => {
      if (!w.dataset.row) return;
      const dd = rows[+w.dataset.row].lastElementChild as HTMLElement, a = spot(w, pair), b = spot(dd, pair);
      dd.style.setProperty("--dx", `${Math.round(a[0] - b[0])}px`); dd.style.setProperty("--dy", `${Math.round(a[1] - b[1])}px`);
    }));
    const mark = (e: HTMLElement, on: boolean) => { if (on !== (e.dataset.on === "1")) { if (on) e.dataset.on = "1"; else delete e.dataset.on; } };
    const tell = (v: number) => {
      const { words, rows, wave } = takes[now], t = clamp((v - 0.04) / 0.76);
      const cut = `inset(0 0 0 ${Math.round((1 - t) * 44) / 0.44}%)`; if (cut !== clip) { clip = cut; wave.style.clipPath = cut; }
      words.forEach((w, i) => { const on = t > (i + 0.3) / words.length; mark(w, on); if (w.dataset.row) mark(rows[+w.dataset.row], on); });
      mark(next, v > 0.86);
    };
    const voice = scene($(".d-run"), (v) => { read = v; if (!alone) tell(v); });
    // Picking the other note plays it by itself, wherever the page is.
    const speak = () => {
      cancelAnimationFrame(alone); let t0 = 0; const from = scrollY;
      const go = (t: number) => { t0 ||= t; const v = (t - t0) / 5200; if (off.signal.aborted) return; if (v >= 1 || Math.abs(scrollY - from) > 60) { alone = 0; if (v < 1) tell(read); else tell(1); return; } tell(v); alone = requestAnimationFrame(go); };
      alone = requestAnimationFrame(go);
    };
    tabs.forEach((b, i) => b.addEventListener("click", () => {
      now = i; clip = ""; tabs.forEach((x, k) => x.setAttribute("aria-pressed", String(k === i)));
      takes.forEach(({ pair, words, rows }, k) => { if (k === i) delete pair.dataset.off; else pair.dataset.off = "1"; [...words, ...rows].forEach((e) => delete e.dataset.on); });
      if (live) { aim(); tell(0); speak(); }
    }, on));

    // 115 sources: a cloud settles into his glasses, the rules drop most of it, one dot stays and opens as an alert.
    const radar = $(".d-radar svg"), sky = $<HTMLCanvasElement>(".d-radar canvas"), pen = sky.getContext("2d")!, tally = $(".d-radar .is-num"), alert = $(".d-alert"), yes = alert.querySelector("button")!;
    let seed = 5; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const dots = [...radar.querySelectorAll("circle")].map((c) => ({ x: +c.getAttribute("cx")!, y: +c.getAttribute("cy")!, sx: (rnd() - 0.5) * 1080, sy: (rnd() - 0.5) * 400, d: rnd(), e: rnd() })), one = 12;
    let dug = 0, left = 115, sw = 0, sh = 0; const ink = getComputedStyle(root).getPropertyValue("--dots").trim();
    const plot = (p: number) => {
      dug = p; if (!sw) return;
      const r = Math.min(2, devicePixelRatio), f = Math.min(sw / 1120, sh / 430), q = Math.max(4.6, 1.9 / f), m = ease((p - 0.6) / 0.17); let stay = 0;
      pen.setTransform(f * r, 0, 0, f * r, (sw / 2) * r, (sh / 2) * r); pen.clearRect(-3000, -3000, 6000, 6000); pen.fillStyle = ink; pen.beginPath();
      dots.forEach((o, i) => {
        const v = clamp((p - 0.02 - o.d * 0.1) / 0.24), e = v < 0.5 ? 8 * v ** 4 : 1 - (-2 * v + 2) ** 4 / 2, drop = i === one ? 0 : clamp((p - 0.44 - o.e * 0.2) / 0.17);
        let a = o.sx + (o.x - o.sx) * e, b = o.sy + (o.y - o.sy) * e, z = q;
        if (drop < 0.5) stay++;
        if (drop >= 1) return;
        if (i === one) { a *= 1 - m; b *= 1 - m; z = q * (1 + m * 3) * (1 - ease((p - 0.8) / 0.06)); } else { b += drop * drop * 330; a += (o.e - 0.5) * drop * 60; z *= 1 - drop * drop; }
        pen.moveTo(a + z, b); pen.arc(a, b, z, 0, 6.2832);
      });
      pen.fill();
      if (stay !== left) { left = stay; tally.textContent = String(stay); }
      radar.dataset.say = p > 0.3 && p < 0.72 ? "1" : ""; mark(alert, p > 0.78);
    };

    const field = () => { const r = Math.min(2, devicePixelRatio); sw = radar.clientWidth; sh = radar.clientHeight; sky.width = Math.round(sw * r); sky.height = Math.round(sh * r); sky.style.width = `${sw}px`; sky.style.height = `${sh}px`; plot(dug); };
    const dig = scene($(".d-radar"), plot);
    yes.addEventListener("click", (e) => { if (yes.getAttribute("aria-disabled") === "true") return; if (e.isTrusted) play("confirm"); yes.textContent = yes.dataset.done!; yes.setAttribute("aria-disabled", "true"); }, on);

    // The broken button.
    const add = $(".d-add"), cart = $(".d-cart b"), log = [...root.querySelectorAll<HTMLElement>(".d-log li:not(.is-idle)")];
    let stage = 0, count = 0;
    add.addEventListener("click", (e) => {
      // The dead button thuds, the mended one clicks. The pointer that shows it first makes no sound.
      if (e.isTrusted) { if (stage < 2) play("tap", { rate: 0.55, dull: true }); else play("knock"); }
      if (stage === 0) {
        stage = 1; add.dataset.dead = "1"; $(".d-log").dataset.run = "1";
        log.forEach((l, i) => later(() => { l.dataset.on = "1"; }, 450 + i * 1000));
        later(() => { stage = 2; delete add.dataset.dead; add.textContent = say.fix; }, 3300);
      } else if (stage === 2) { stage = 3; add.textContent = say.add; add.dataset.ok = "1"; }
      else if (stage === 3) { cart.textContent = String(++count); cart.dataset.bump = String(count % 2); }
    }, on);

    // The tool does it first: a pointer walks in, presses the dead button, and the report starts.
    const hand = $(".d-hand"), shop = $(".d-shop");
    enter.set(shop, () => {
      if (stage) return;
      const a = spot(add, shop), path = [{ transform: `translate(${shop.offsetWidth * 0.96}px,${shop.offsetHeight + 40}px)`, opacity: 0 }, { transform: `translate(${a[0] + 60}px,${a[1] - 70}px)`, opacity: 1, offset: 0.45, easing: "cubic-bezier(.6,0,.2,1)" }, { transform: `translate(${a[0]}px,${a[1]}px)`, opacity: 1, offset: 0.72 }, { transform: `translate(${a[0]}px,${a[1]}px) scale(.78)`, opacity: 1, offset: 0.78 }, { transform: `translate(${a[0]}px,${a[1]}px)`, opacity: 1, offset: 0.84 }, { transform: `translate(${a[0] + 26}px,${a[1] + 34}px)`, opacity: 1 }];
      hand.animate(path, { duration: 2100, fill: "forwards", easing: "cubic-bezier(.2,.7,.2,1)" });
      later(() => { if (!stage) add.click(); }, 1640); later(() => hand.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 400, fill: "forwards" }), 4300);
    });

    // A messy message becomes a row.
    const form = $<HTMLFormElement>(".d-note"), msg = form.querySelector("textarea")!, row = $(".d-flow .is-new"), cells = [...row.querySelectorAll<HTMLElement>("bdi")], verdict = $(".d-flow .d-verdict");
    let turn = 0, typed = false, demo = false;
    // Each piece leaves the message and drops into its cell.
    const fly = (b: HTMLElement) => { if (!live) return; const f = msg.getBoundingClientRect(), t = b.getBoundingClientRect(), dx = f.left + f.width * 0.5 - t.left - t.width / 2, dy = f.top + f.height * 0.5 - t.top; b.animate([{ transform: `translate(${dx * 0.6}px,${dy}px) scale(1.5)`, opacity: 0 }, { opacity: 1, offset: 0.25 }, { transform: "none", opacity: 1 }], { duration: 760, easing: "cubic-bezier(.3,.9,.2,1)" }); };
    msg.addEventListener("input", () => { typed = true; }, on);
    enter.set(form, () => later(() => { if (!typed && !turn) { demo = true; form.requestSubmit(); demo = false; } }, 650));
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const id = ++turn, mine = !demo, out = sort(msg.value, say.ar), whole = out.every(Boolean);
      row.dataset.busy = "1"; verdict.textContent = "\u00a0"; delete verdict.dataset.miss;
      cells.forEach((b, i) => { b.parentElement!.dataset.wait = "1"; later(() => { if (id !== turn) return; b.textContent = out[i] || say.flow.empty; if (mine) play("tap", { rate: out[i] ? 1.2 + i * 0.09 : 0.6, gain: 0.6, wait: live ? 0.18 : 0.01, dull: !out[i] }); const c = b.parentElement!; fly(b); delete c.dataset.wait; if (out[i]) delete c.dataset.miss; else c.dataset.miss = "1"; }, live ? 260 + i * 260 : 0); });
      later(() => { if (id !== turn) return; delete row.dataset.busy; verdict.textContent = whole ? say.flow.ok : say.flow.miss; if (!whole) verdict.dataset.miss = "1"; }, live ? 1400 : 0);
    }, on);
    msg.addEventListener("keydown", (e) => { if (e.key === "Enter" && !e.shiftKey && !e.isComposing) { e.preventDefault(); form.requestSubmit(); } }, on);

    // One order, four reports.
    const board = $(".d-board"), total = board.querySelector<HTMLElement>(".d-source b")!, heard = $(".d-track .d-verdict"), wires = [...board.querySelectorAll("svg g")];
    const tags = [...board.querySelectorAll<HTMLElement>("li")].map((li, i) => ({ li, wire: wires[i], name: li.querySelector("span")!.textContent!, num: li.querySelector("b")!, btn: li.querySelector("button")! }));
    let orders = 31, pressed = false;
    // An order is a small ball. It rolls down every track, and falls off where the tag is broken.
    const roll = () => {
      const o = board.getBoundingClientRect(), box = board.querySelector("svg")!.getBoundingClientRect(), flat = !box.width, s = total.getBoundingClientRect();
      tags.forEach(({ li, wire, num }) => {
        const dead = li.classList.contains("is-off"), ball = document.createElement("i"), steps = 14, stop = dead ? 0.52 : 1, pts: number[][] = [];
        if (flat) { const n = num.getBoundingClientRect(), x0 = s.left + s.width / 2 - o.left, y0 = s.bottom - o.top, x1 = n.left + n.width / 2 - o.left, y1 = n.top + n.height / 2 - o.top; for (let k = 0; k <= steps; k++) { const u = (k / steps) * stop; pts.push([x0 + (x1 - x0) * u * u, y0 + (y1 - y0) * u]); } }
        else { const line = wire.querySelector("path")!, len = line.getTotalLength(); for (let k = 0; k <= steps; k++) { const q = line.getPointAtLength((k / steps) * stop * len); pts.push([(say.ar ? box.right - (q.x / 200) * box.width : box.left + (q.x / 200) * box.width) - o.left, box.top + (q.y / 400) * box.height - o.top]); } }
        ball.className = "d-ball"; board.append(ball);
        const frames: Keyframe[] = pts.map(([x, y], k) => ({ transform: `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`, opacity: 1, offset: (k / steps) * (dead ? 0.5 : 1) }));
        if (dead) { const [x, y] = pts[steps], d = say.ar ? -1 : 1; frames[steps].easing = "cubic-bezier(.4,0,1,.6)"; frames.push({ transform: `translate(${x + d * 26}px,${y + 96}px) scale(.8)`, opacity: 0, offset: 1 }); }
        ball.animate(frames, { duration: dead ? 1300 : 820, easing: "linear", fill: "forwards" }).finished.catch(() => {}).then(() => ball.remove());
      });
    };
    enter.set(board, () => { for (let i = 0; i < 3; i++) later(() => { if (!pressed) order(); }, 500 + i * 1150); });
    board.querySelector(".d-source .d-btn")!.addEventListener("click", () => { pressed = true; order(); chord(); }, on);
    // One rising note for every report that heard the order. A broken one leaves a hole in the tune.
    const chord = () => tags.filter(({ li }) => !li.classList.contains("is-off")).forEach((g, k) => { const i = tags.indexOf(g); play("note", { cut: !k, rate: [1, 1.26, 1.5, 2][i], gain: i === 3 ? 0.6 : 0.8, wait: (live ? 0.66 : 0.02) + i * 0.13 }); });
    const order = () => {
      if (live) roll();
      total.textContent = String(++orders);
      tags.forEach(({ li, num }) => {
        if (li.classList.contains("is-off")) return;
        const next = String(Number(num.textContent) + 1); num.textContent = next; if (live) num.animate([{ opacity: 1, filter: "blur(5px)" }, { opacity: 1, filter: "none" }], { duration: 420, delay: 640, fill: "backwards" });
      });
      const deaf = tags.filter(({ li }) => li.classList.contains("is-off")).map(({ name }) => name);
      later(() => { heard.textContent = deaf.length ? `${deaf.join(say.ar ? "، " : ", ")} ${say.track.missed}` : say.track.all; }, live ? 700 : 0);
    };
    tags.forEach(({ li, wire, btn }) => btn.addEventListener("click", () => {
      const dead = li.classList.toggle("is-off"); wire.classList.toggle("is-off", dead);
      btn.firstChild!.textContent = dead ? say.track.fix : say.track.cut; heard.textContent = dead ? say.track.broke : say.track.fixed;
    }, on));

    // What is stuck: pick a paper, get a message that is ready to send.
    const desk = $(".d-desk"), papers = [...desk.querySelectorAll<HTMLAnchorElement>("li a")], ask = desk.querySelector("textarea")!, start = desk.querySelector<HTMLElement>(".d-sheet p span")!, sheet = $(".d-sheet");
    const send = sheet.querySelector<HTMLAnchorElement>(".d-btn")!, post = sheet.querySelector<HTMLAnchorElement>(".d-link")!;
    const link = () => { const q = encodeURIComponent(ask.value); send.href = `https://wa.me/201014320839?text=${q}`; post.href = `mailto:kareem@kareemamgad.com?body=${q}`; };
    ask.addEventListener("input", link, on);
    papers.forEach((a) => { a.setAttribute("role", "button"); a.removeAttribute("target"); a.addEventListener("click", (e) => {
      e.preventDefault(); papers.forEach((x) => { if (x === a) x.setAttribute("aria-current", "true"); else x.removeAttribute("aria-current"); });
      ask.value = a.dataset.msg!; start.textContent = a.dataset.first!; link();
      if (live) [ask, start].forEach((x, i) => x.animate([{ filter: "blur(9px)", opacity: 0.3 }, { filter: "none", opacity: 1 }], { duration: 480, delay: i * 90, easing: "cubic-bezier(.16,1,.3,1)", fill: "backwards" }));
      const r = sheet.getBoundingClientRect(); if (r.top > innerHeight - 220) sheet.scrollIntoView({ block: "center", behavior: live ? "smooth" : "auto" });
    }, on); a.addEventListener("keydown", (e) => { if (e.key === " ") { e.preventDefault(); a.click(); } }, on); });

    // Two languages.
    const split = $(".d-split"), range = split.querySelector("input")!;
    const slide = () => split.style.setProperty("--v", range.value); slide();
    let mine = false; range.addEventListener("input", () => { mine = true; slide(); }, on);
    const sweep = pass(split, 0.95, 0.3, (p) => { if (!mine) { range.value = String(Math.round(say.ar ? 4 + p * 46 : 96 - p * 46)); slide(); } });

    // What plays on arrival waits for the opening to lift, so a link straight to a section still shows it.
    let watched = false; const opening = !!root.dataset.intro;
    const watch = () => { if (watched || off.signal.aborted) return; watched = true; later(() => { root.dataset.bar = "1"; }, opening ? 820 : 260); root.querySelectorAll(".f,.d-part,.d-desk,.d-note,.d-board,.d-shop,.d-code,.d-mails,.d-index").forEach((e) => seen.observe(e)); };

    const header = $(".d-top"), bar = header.querySelector("nav")!, drop = bar.querySelector<HTMLElement>(".d-drop")!, links = [...bar.querySelectorAll("a")], habits = [...root.querySelectorAll<HTMLElement>(".d-how li")], how = $(".d-how");
    const close = live ? camera($(".d-end"), $(".d-chart"), say.ar ? "l" : "r", true) : null;
    const open = live ? camera($(".d-open"), $(".d-inside"), say.ar ? "r" : "l", false) : null;
    const cams = close && open ? [open, close, loosePapers($(".d-open"), () => wake(), off.signal, play), voice, dig, sweep] : [];
    // Project cards: each one arrives soft and lands sharp, while the one it covers slips out of focus.
    const cards = [...root.querySelectorAll<HTMLElement>(".d-works li")].map((li) => ({ li, card: li.querySelector<HTMLElement>(".d-card")!, veil: li.querySelector<HTMLElement>(".d-veil")!, soft: [...li.querySelectorAll<HTMLElement>(".is-soft")], tall: li.querySelector<HTMLElement>(".d-tall")!, dock: 74, was: "" }));
    const works = $(".d-works ul");
    let lift = 0;
    const shelf = () => {
      const tall = cards.map((c) => c.li.offsetHeight); lift = Math.min(46, parseFloat(getComputedStyle(cards[0].card).paddingTop) - 3);
      cards.forEach((c, i) => { c.dock = Math.min(74, innerHeight - tall[i] - 12); c.li.style.top = `${c.dock}px`; });
    };
    const stack = () => {
      const box = works.getBoundingClientRect();
      if (box.top > innerHeight * 1.3 || box.bottom < -200) return;
      const at = cards.map(({ li }) => li.getBoundingClientRect());
      cards.forEach((c, i) => {
        const near = clamp((innerHeight - at[i].top) / Math.min(innerHeight - c.dock, innerHeight)), over = i === cards.length - 1 ? 0 : clamp(1 - (at[i + 1].top - cards[i + 1].dock) / Math.min(at[i].height, innerHeight));
        const blur = Math.max(1 - ease((near - 0.45) / 0.45), ease((over - 0.2) / 0.5)), key = `${near.toFixed(3)} ${over.toFixed(3)}`;
        if (key === c.was) return; c.was = key;
        c.card.style.transform = over ? `translate3d(0,${(-ease(over) * lift).toFixed(1)}px,0) scale(${(1 - ease(over) * 0.06).toFixed(4)})` : "none";
        c.veil.style.opacity = (ease(over) * 0.6).toFixed(3);
        c.soft.forEach((e) => { e.style.opacity = blur.toFixed(3); e.style.visibility = blur < 0.004 ? "hidden" : "visible"; });
        c.tall.style.transform = `translate3d(0,${((1 - ease(near)) * 34).toFixed(2)}%,0)`;
      });
    };
    // The drop of glass in the menu: under the link being pointed at, otherwise under the section on screen.
    let marks: number[] = [], here = -1, under = -1, hold = 0;
    const slip = (i: number) => {
      if (i === under) return;
      const a = links[i]; if (!a) { under = -1; delete drop.dataset.on; return; }
      drop.style.setProperty("--x", `${a.offsetLeft}px`); drop.style.setProperty("--w", `${a.offsetWidth}px`);
      if (under >= 0 && live) drop.animate([{ scale: "1 1" }, { scale: "1.14 .8", offset: 0.3 }, { scale: "1 1" }], { duration: 460, easing: "ease-out" });
      under = i; if (!drop.dataset.on) { void drop.offsetWidth; drop.dataset.on = "1"; }
    };
    const place = () => { let i = -1; const y = scrollY + innerHeight * 0.45; marks.forEach((m, k) => { if (y >= m) i = k; }); if (i !== here) { here = i; if (!bar.matches(":hover")) slip(here); links.forEach((a, k) => { if (k === i) a.setAttribute("aria-current", "location"); else a.removeAttribute("aria-current"); }); } };
    links.forEach((a, i) => { a.addEventListener("pointerenter", () => slip(i), on); a.addEventListener("focus", () => slip(i), on); a.addEventListener("blur", () => slip(here), on); });
    bar.addEventListener("pointerleave", () => slip(here), on);
    let raf = 0, last = 0, y0 = scrollY;
    const frame = (t: number) => {
      const dt = Math.min(0.05, (t - last) / 1000 || 0.016); last = t;
      const y = scrollY;
      place();
      if (t < hold) { header.dataset.state = "back"; y0 = y; } else if (Math.abs(y - y0) > 6 || y < 40) { header.dataset.state = y < 40 ? "top" : y < y0 ? "back" : "away"; y0 = y; }
      if (live) {
        const r = how.getBoundingClientRect();
        if (r.top < innerHeight && r.bottom > 0) {
          let best = 0, d = 1e9;
          habits.forEach((h, i) => { const b = h.getBoundingClientRect(), m = Math.abs((b.top + b.bottom) / 2 - innerHeight * 0.5); if (m < d) { d = m; best = i; } });
          habits.forEach((h, i) => h.classList.toggle("is-now", i === best));
        }
      }
      if (live) stack();
      const more = cams.map((c) => c.step(dt)).some(Boolean);
      raf = more ? requestAnimationFrame(frame) : 0;
    };
    const wake = () => { if (!raf) { last = performance.now(); raf = requestAnimationFrame(frame); } };
    const size = () => { if (live) { field(); shelf(); aim(); } cards.forEach((c) => { c.was = ""; }); cams.forEach((c) => c.measure()); marks = links.map((a) => { const e = root.querySelector(a.getAttribute("href")!)!; return e.getBoundingClientRect().top + scrollY; }); under = -1; slip(here); wake(); };
    addEventListener("scroll", wake, { passive: true, signal: off.signal });
    // Hover effects answer a hand that moves, not a page that scrolls under a resting pointer.
    addEventListener("scroll", () => { if (root.dataset.hand) delete root.dataset.hand; }, { passive: true, signal: off.signal });
    addEventListener("pointermove", (e) => { if (e.pointerType === "mouse" && (e.movementX || e.movementY)) root.dataset.hand = "1"; }, { passive: true, signal: off.signal });
    let bw = innerWidth, bh = innerHeight;
    addEventListener("resize", () => { if (innerWidth !== bw || Math.abs(innerHeight - bh) > 120) { bw = innerWidth; bh = innerHeight; size(); } else { open?.sag(); close?.sag(); wake(); } }, on);
    // The zoom aims at a lens of his glasses, so it measures again whenever his photo changes size.
    const grow = new ResizeObserver(() => size()); grow.observe(root); if (live) root.querySelectorAll(".d-me, .d-stage").forEach((e) => grow.observe(e));
    // Going to a section: a breath on the lens, the page moves behind it, and the new place comes clear.
    const fog = $(".d-fog"); let trip = 0;
    // The graphics card prepares the mist on one corner of the page, so the first trip does not stutter.
    if (live) { fog.style.cssText = "visibility:visible;inset:0 auto auto 0;width:64px;height:64px;opacity:.01;backdrop-filter:blur(16px)"; later(() => { if (!trip) fog.style.cssText = ""; }, 600); }
    const land = (hash: string) => {
      const to = root.querySelector<HTMLElement>(hash)!, html = document.documentElement, was = html.style.scrollBehavior;
      html.style.scrollBehavior = "auto";
      if (location.hash === hash) to.scrollIntoView(); else location.hash = hash;
      if (hash === "#write") scrollTo(0, close!.end()); else if (hash === "#top") scrollTo(0, 0);
      html.style.scrollBehavior = was; to.tabIndex = -1; to.focus({ preventScroll: true });
    };
    const travel = async (hash: string) => {
      const id = ++trip, clear = { backdropFilter: "blur(0px)", backgroundColor: "color-mix(in srgb, var(--milk) 0%, transparent)" }, misty = { backdropFilter: "blur(16px)", backgroundColor: "color-mix(in srgb, var(--milk) 88%, transparent)" };
      hold = performance.now() + 1500; fog.style.cssText = "visibility:visible";
      try {
        await fog.animate([clear, misty], { duration: 260, easing: "cubic-bezier(.4,0,.7,.4)", fill: "forwards" }).finished;
        if (id !== trip || off.signal.aborted) return;
        land(hash); wake(); await new Promise((r) => later(() => r(0), 90));
        if (id !== trip) return;
        await fog.animate([misty, clear], { duration: 620, easing: "cubic-bezier(.2,.6,.3,1)", fill: "forwards" }).finished;
      } catch {}
      if (id === trip) { fog.style.visibility = ""; fog.getAnimations().forEach((a) => a.cancel()); }
    };
    if (live) root.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach((a) => a.addEventListener("click", (e) => { if (e.metaKey || e.ctrlKey || e.shiftKey) return; e.preventDefault(); travel(a.getAttribute("href")!); }, on));
    intro(root, off.signal, watch).catch(() => { delete root.dataset.intro; }).then(watch);
    wake();
    return () => { off.abort(); seen.disconnect(); grow.disconnect(); cancelAnimationFrame(raf); timers.forEach(clearTimeout); };
  }, []);
  return null;
}
