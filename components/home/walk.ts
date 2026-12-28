import { camera, clamp, ease } from "./motion";

type Scene = { measure: () => void; step: (dt: number) => boolean };
type Walk = {
  live: boolean; ar: boolean; signal: AbortSignal; later: (f: () => void, ms: number) => void;
  /** What a section does the first time it is seen, and which ones to look out for. */
  enter: Map<Element, () => void>; look: string;
  /** The scenes between the opening and the end, and what to measure again when the window changes. */
  scenes: (wake: () => void) => Scene[]; fit?: () => void;
  /** The opening may go on after the zoom: the part of the scroll the zoom takes, and what plays in the rest. */
  share?: number; then?: (p: number) => void;
  /** Sections that start somewhere other than their own top edge. */
  stops?: Record<string, () => number>;
};

/** The page under a hand that scrolls: the two cameras, the covering cards, the bar at the top and the trips between sections. */
export function walk(root: HTMLElement, o: Walk) {
  const { live, ar, signal, later } = o, on = { signal };
  const $ = <T extends HTMLElement = HTMLElement>(q: string) => root.querySelector<T>(q)!;
  // Sections that come into focus once.
  const seen = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { (e.target as HTMLElement).dataset.in = "1"; seen.unobserve(e.target); if (live) o.enter.get(e.target)?.(); } }), { rootMargin: "0px 0px -22% 0px", threshold: 0.12 });
  // What plays on arrival waits for the opening to lift, so a link straight to a section still shows it.
  let watched = false; const opening = !!root.dataset.intro;
  const watch = () => { if (watched || signal.aborted) return; watched = true; later(() => { root.dataset.bar = "1"; }, opening ? 820 : 260); root.querySelectorAll(o.look).forEach((e) => seen.observe(e)); };

  const header = $(".d-top"), bar = header.querySelector("nav")!, drop = bar.querySelector<HTMLElement>(".d-drop")!, links = [...bar.querySelectorAll("a")], habits = [...root.querySelectorAll<HTMLElement>(".d-how li")], how = $(".d-how");
  const close = live ? camera($(".d-end"), $(".d-chart"), ar ? "l" : "r", true) : null;
  const open = live ? camera($(".d-open"), $(".d-inside"), ar ? "r" : "l", false, o.share, o.then) : null;
  const cams: Scene[] = close && open ? [open, close, ...o.scenes(() => wake())] : [];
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
  const size = () => { if (live) { o.fit?.(); shelf(); } cards.forEach((c) => { c.was = ""; }); cams.forEach((c) => c.measure()); marks = links.map((a) => { const e = root.querySelector(a.getAttribute("href")!)!; return e.getBoundingClientRect().top + scrollY; }); under = -1; slip(here); wake(); };
  addEventListener("scroll", wake, { passive: true, signal: signal });
  // Hover effects answer a hand that moves, not a page that scrolls under a resting pointer.
  addEventListener("scroll", () => { if (root.dataset.hand) delete root.dataset.hand; }, { passive: true, signal: signal });
  addEventListener("pointermove", (e) => { if (e.pointerType === "mouse" && (e.movementX || e.movementY)) root.dataset.hand = "1"; }, { passive: true, signal: signal });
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
    if (hash === "#write") scrollTo(0, close!.end()); else if (hash === "#top") scrollTo(0, 0); else if (o.stops?.[hash]) scrollTo(0, o.stops[hash]());
    html.style.scrollBehavior = was; to.tabIndex = -1; to.focus({ preventScroll: true });
  };
  const travel = async (hash: string) => {
    const id = ++trip, clear = { backdropFilter: "blur(0px)", backgroundColor: "color-mix(in srgb, var(--milk) 0%, transparent)" }, misty = { backdropFilter: "blur(16px)", backgroundColor: "color-mix(in srgb, var(--milk) 88%, transparent)" };
    hold = performance.now() + 1500; fog.style.cssText = "visibility:visible";
    try {
      await fog.animate([clear, misty], { duration: 260, easing: "cubic-bezier(.4,0,.7,.4)", fill: "forwards" }).finished;
      if (id !== trip || signal.aborted) return;
      land(hash); wake(); await new Promise((r) => later(() => r(0), 90));
      if (id !== trip) return;
      await fog.animate([misty, clear], { duration: 620, easing: "cubic-bezier(.2,.6,.3,1)", fill: "forwards" }).finished;
    } catch {}
    if (id === trip) { fog.style.visibility = ""; fog.getAnimations().forEach((a) => a.cancel()); }
  };
  if (live) root.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach((a) => a.addEventListener("click", (e) => { if (e.metaKey || e.ctrlKey || e.shiftKey) return; e.preventDefault(); travel(a.getAttribute("href")!); }, on));
  wake();
  signal.addEventListener("abort", () => { seen.disconnect(); grow.disconnect(); cancelAnimationFrame(raf); }, { once: true });
  return { watch, wake };
}
