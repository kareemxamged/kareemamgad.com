import { glass } from "./glass";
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
  toggle.addEventListener("click", () => {
    root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark"; paint(); play("whoosh", { rate: root.dataset.theme === "dark" ? 0.96 : 1.08 });
    try { localStorage.setItem("d-theme", root.dataset.theme); } catch {}
  }, on);
  system.addEventListener("change", () => { if (!saved()) { root.dataset.theme = system.matches ? "dark" : "light"; paint(); } }, on);
  paint();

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
