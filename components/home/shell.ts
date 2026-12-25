import { glass } from "./glass";
import type { Ground } from "./ground";
import { sound } from "./sound";

/** What every page of the site shares: the theme button, the language switch, the glass bar and the sounds. */
export function shell(root: HTMLElement, say: { dark: string; light: string; modes: string[]; ar: boolean }, signal: AbortSignal) {
  const on = { signal }, play = sound(root, signal), header = root.querySelector<HTMLElement>(".d-top")!;
  // The root layout is written in English for every page, so an Arabic page names its own language once it is running.
  if (say.ar) { const html = document.documentElement, was = html.lang; html.lang = "ar"; signal.addEventListener("abort", () => { html.lang = was; }, { once: true }); }

  // Theme: follows the system until he or she picks one.
  const toggle = root.querySelector<HTMLElement>(".d-toggle")!, word = toggle.querySelector("span")!, system = matchMedia("(prefers-color-scheme: dark)");
  const paint = () => { const d = root.dataset.theme === "dark"; toggle.setAttribute("aria-label", say.modes[+d]); word.textContent = d ? say.light : say.dark; };
  const saved = () => { try { return localStorage.getItem("d-theme"); } catch { return null; } };
  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  let land: Ground | undefined;
  const wear = (t: string) => { root.dataset.theme = t; paint(); land?.tint(); };
  toggle.addEventListener("click", () => {
    const next = root.dataset.theme === "dark" ? "light" : "dark"; play("whoosh", { rate: next === "dark" ? 0.96 : 1.08 });
    try { localStorage.setItem("d-theme", next); } catch {}
    if (calm.matches || !document.startViewTransition) { wear(next); return; }
    // The browser keeps a picture of the page as it was. The new colours open over it, in a circle from the glasses in the bar to the far corner.
    const b = toggle.querySelector("svg")!.getBoundingClientRect(), x = b.left + b.width / 2, y = b.top + b.height / 2;
    const far = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y)), id = String(performance.now());
    root.dataset.swap = id;
    const swap = document.startViewTransition(() => wear(next));
    swap.ready.then(() => document.documentElement.animate({ clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${Math.ceil(far)}px at ${x}px ${y}px)`] }, { duration: 820, easing: "cubic-bezier(.6,.02,.24,1)", pseudoElement: "::view-transition-new(root)" })).catch(() => {});
    swap.finished.finally(() => { if (root.dataset.swap === id) delete root.dataset.swap; });
  }, on);
  system.addEventListener("change", () => { if (!saved()) wear(system.matches ? "dark" : "light"); }, on);
  paint();

  // The sheets behind the page come last. Starting them asks the graphics card a question, and while the card is busy with the opening or a scroll the page would stand still for the answer.
  let rolled = 0;
  addEventListener("scroll", () => { rolled = performance.now(); }, { passive: true, signal });
  const lay = () => {
    if (signal.aborted) return;
    if (performance.now() - rolled < 300) { setTimeout(lay, 300); return; }
    (window.requestIdleCallback ?? ((f: () => void) => setTimeout(f, 200)))(() => {
      if (!signal.aborted) import("./ground").then((g) => g.ground(root, calm.matches, signal)).then((g) => { land = g; g?.tint(); }).catch(() => {});
    });
  };
  if (root.dataset.live && !root.dataset.bar) {
    const ready = new MutationObserver(() => { if (root.dataset.bar) { ready.disconnect(); setTimeout(lay, 900); } });
    ready.observe(root, { attributeFilter: ["data-bar"] }); signal.addEventListener("abort", () => ready.disconnect(), { once: true });
  } else setTimeout(lay, 300);

  // The light on the rim follows the hand.
  header.addEventListener("pointermove", (e) => { if (e.pointerType === "mouse") header.style.setProperty("--turn", `${Math.round(250 + (e.clientX / innerWidth) * 100)}deg`); }, { passive: true, signal });
  glass(root, [...header.querySelectorAll<HTMLElement>(".d-glass")], signal);

  // The mark rolls over and the press is heard, then the page changes.
  const lang = root.querySelector<HTMLAnchorElement>(".d-lang")!;
  lang.addEventListener("click", (e) => {
    try { sessionStorage.setItem("d-skip", "1"); } catch {}
    if (e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault(); lang.dataset.go = "1"; setTimeout(() => location.assign(lang.href), 240);
  }, on);
  addEventListener("pageshow", () => { delete lang.dataset.go; }, on);
  return play;
}
