"use client";
import { useEffect } from "react";
import { intro } from "./intro";
import { clamp, ease, pass, scene, spot } from "./motion";
import { papers as loosePapers } from "./papers";
import { letters, orders } from "./parts";
import { sort } from "./sort";
import { shell } from "./shell";
import { walk } from "./walk";

type Words = { dark: string; light: string; modes: string[]; ar: boolean; add: string; fix: string; flow: { ok: string; miss: string; empty: string }; track: { fix: string; cut: string; missed: string; all: string; fixed: string; broke: string } };

export default function Live({ t: say }: { t: Words }) {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>(".d")!;
    const $ = <T extends HTMLElement = HTMLElement>(q: string) => root.querySelector<T>(q)!;
    const off = new AbortController(), on = { signal: off.signal }, timers = new Set<number>();
    const later = (f: () => void, ms: number) => { const t = window.setTimeout(() => { timers.delete(t); f(); }, ms); timers.add(t); };
    const live = root.dataset.live === "1";

    const play = shell(root, say, off.signal);

    // What a section does the first time it is seen.
    const enter = new Map<Element, () => void>();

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

    const kit = { live, ar: say.ar, on, later, play, enter };
    orders(root, kit, say.track);
    letters(root, kit);

    // Two languages.
    const split = $(".d-split"), range = split.querySelector("input")!;
    const slide = () => split.style.setProperty("--v", range.value); slide();
    let mine = false; range.addEventListener("input", () => { mine = true; slide(); }, on);
    const sweep = pass(split, 0.95, 0.3, (p) => { if (!mine) { range.value = String(Math.round(say.ar ? 4 + p * 46 : 96 - p * 46)); slide(); } });

    const { watch, wake } = walk(root, {
      live, ar: say.ar, signal: off.signal, later, enter, look: ".f,.d-part,.d-desk,.d-note,.d-board,.d-shop,.d-code,.d-mails,.d-index",
      scenes: (stir) => [loosePapers($(".d-open"), stir, off.signal, play), voice, dig, sweep], fit: () => { field(); aim(); },
    });
    intro(root, off.signal, watch).catch(() => { delete root.dataset.intro; }).then(watch);
    wake();
    return () => { off.abort(); timers.forEach(clearTimeout); };
  }, []);
  return null;
}
