"use client";
import { useEffect } from "react";
import { clamp, ease, scene } from "../home/motion";
import { letters, orders } from "../home/parts";
import { shell } from "../home/shell";
import { walk } from "../home/walk";
import type { Run, Shop } from "./proof";

type Say = { proof: { shops: Shop[]; on: string[]; faster: string } | null; dark: string; light: string; modes: string[]; ar: boolean; tail: string; track: { fix: string; cut: string; missed: string; all: string; fixed: string; broke: string } };

/** The part of the opening that belongs to the zoom. The visit has the rest. */
const SHARE = 0.27;

export default function Live({ t: say }: { t: Say }) {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>(".d")!, $ = <T extends HTMLElement = HTMLElement>(q: string) => root.querySelector<T>(q)!;
    const off = new AbortController(), on = { signal: off.signal }, timers = new Set<number>(), live = root.dataset.live === "1";
    const later = (f: () => void, ms: number) => { const t = window.setTimeout(() => { timers.delete(t); f(); }, ms); timers.add(t); };
    const play = shell(root, say, off.signal), enter = new Map<Element, () => void>();
    const flag = (e: HTMLElement, name: string, yes: boolean) => { if (yes !== name in e.dataset) { if (yes) e.dataset[name] = ""; else delete e.dataset[name]; } };

    // The visit. Each beat: the ad, a tap, the fault, then his lens opens over the same screen and it works.
    const visit = $(".s-visit"), coins = [...visit.querySelectorAll<HTMLElement>(".s-coins i")];
    const beats = [...visit.querySelectorAll<HTMLElement>(".s-beat")].map((li) => ({ li, ok: li.querySelector<HTMLElement>(".s-scr.is-ok"), ring: li.querySelector<HTMLElement>(".s-ring"), huge: li.querySelector<HTMLElement>(".s-huge span")!, load: li.querySelector<HTMLElement>(".s-load"), num: li.querySelector(".s-huge span")!.textContent!, scr: [...li.querySelectorAll<HTMLElement>(".s-scr")] }));
    // Seventeen phone screens are a lot to draw at once on a cheap phone. They are drawn one by one after the page is up, or just before their turn.
    const lit = (k: number) => beats[k]?.scr.forEach((e) => flag(e, "lit", true)), rest = beats.flatMap((b) => b.scr);
    const warm = () => { const e = rest.find((x) => !("lit" in x.dataset)); if (e) { flag(e, "lit", true); later(warm, 90); } };
    if (live) { if (document.readyState === "complete") later(warm, 600); else addEventListener("load", () => later(warm, 600), on); }
    const act = (p: number) => {
      const n = beats.length, at = Math.min(n - 1e-6, p * n), i = Math.floor(at), q = at - i;
      // Beats already passed keep their fixed state, the ones to come go back to the ad, so scrolling either way or jumping starts each one right.
      beats.forEach(({ li }, k) => { flag(li, "now", k === i); if (k !== i) { for (const n of ["bad", "hit", "ok"]) flag(li, n, k < i); flag(li, "wipe", false); flag(li, "tap", false); } });
      if (p > 0) { lit(i); lit(i + 1); }
      flag(visit, "end", i === n - 1);
      const { li, ok, ring, huge, load, num } = beats[i];
      if (i === n - 1) { li.style.setProperty("--spin", `${(ease((q - 0.1) / 0.34) * 180).toFixed(1)}deg`); flag(li, "ok", q > 0.42); flag(li, "bad", q > 0.05); }
      else {
        const w = ease((q - 0.58) / 0.24);
        flag(li, "tap", (q > 0.1 && q < 0.26) || (li.classList.contains("b-jump") && q > 0.32 && q < 0.95)); flag(li, "press", (q > 0.17 && q < 0.26) || (li.classList.contains("b-jump") && ((q > 0.42 && q < 0.56) || q > 0.86)));
        flag(li, "bad", q > 0.22); flag(li, "hit", q > 0.4); flag(li, "ok", q > 0.68); flag(li, "wipe", w > 0.03 && w < 0.998);
        // The lens starts small in the middle of the trouble. It keeps the shape of a real lens, wider than tall, until it is bigger than the phone.
        const x = 50 - w * 130, y = 50 - w * 59.5, cut = w >= 0.998 ? "none" : `inset(${y.toFixed(2)}% ${x.toFixed(2)}% round 46% 44% 50% 50% / 42% 40% 60% 58%)`;
        if (ok!.style.clipPath !== cut) { ok!.style.clipPath = cut; ring!.style.setProperty("--k", Math.max(0.01, w).toFixed(4)); }
        if (load) { const s = clamp((q - 0.22) / 0.42); load.style.setProperty("--load", (0.06 + s * 0.8).toFixed(3)); const n = q > 0.68 ? "2.5" : (s * +num).toFixed(1); if (huge.textContent !== n) huge.textContent = n; }
      }
      coins.forEach((c, k) => { const is = k > i || (k === i && q < 0.2) ? "" : k < i || q > 0.68 ? "saved" : "spent"; if (c.dataset.is !== is) c.dataset.is = is; });
    };
    if (live) act(0);

    const kit = { live, ar: say.ar, on, later, play, enter };
    orders(root, kit, say.track);
    // The link of the store goes to the end of whichever message is on the sheet.
    const field = $<HTMLInputElement>("#s-link"), again = letters(root, kit, (m) => (field.value.trim() ? `${m}\n${say.tail}: ${field.value.trim()}` : m));
    field.addEventListener("input", again, on);

    // Four layers. The scroll pulls them apart, then stops at each one.
    const under = $(".s-under"), pile = under.querySelector<HTMLElement>(".s-pile")!, sheets = [...pile.querySelectorAll<HTMLElement>(".s-sheet")].reverse(), told = [...under.querySelectorAll<HTMLElement>(".s-told li")];
    const peel = scene(under, (p) => {
      const i = Math.min(3, Math.floor(clamp((p - 0.14) / 0.86) * 4)), open = ease(p / 0.2);
      pile.style.setProperty("--lift", (0.1 + open * 0.9).toFixed(3));
      told.forEach((e, k) => { if ((k === i) !== (e.dataset.on === "1")) { if (k === i) e.dataset.on = "1"; else delete e.dataset.on; } });
      pile.style.setProperty("--at", String(i)); sheets.forEach((e, k) => { flag(e, "lit", open > 0.7 && k === i); flag(e, "gone", k < i); });
    });

    // Before and after. The second lens starts where the first one is, and the scroll cleans it.
    const scenes = [peel], proof = say.proof, box = root.querySelector<HTMLElement>(".s-proof");
    if (proof && box) {
      const [was, now] = [...box.querySelectorAll<HTMLElement>(".s-lens")], gain = box.querySelector<HTMLElement>(".s-gain")!, KEYS = ["score", "fcp", "lcp", "tbt", "cls"] as const;
      const nums = [was, now].map((l) => KEYS.map((k) => l.querySelector<HTMLElement>(`[data-n="${k}"]`)!)), arcs = [was, now].map((l) => l.querySelector<SVGPathElement>(".s-fill")!), glass = now.querySelector<HTMLElement>(":scope > div")!;
      let shop = 0, on2: "phone" | "computer" = "phone", at = live ? 0 : 1;
      const put = (n: number, run: Run) => { nums[n].forEach((e, i) => { const v = run[KEYS[i]], t = i === 0 || i === 3 ? String(Math.round(v)) : v.toFixed(i === 4 ? 2 : 1); if (e.textContent !== t) e.textContent = t; }); arcs[n].style.setProperty("--score", run.score.toFixed(1)); flag(arcs[n] as unknown as HTMLElement, "good", run.score >= 90); };
      const show = (t: number) => {
        at = t; const [a, b] = proof.shops[shop][on2], mix = (k: (typeof KEYS)[number]) => a[k] + (b[k] - a[k]) * t;
        put(1, { score: mix("score"), fcp: mix("fcp"), lcp: mix("lcp"), tbt: mix("tbt"), cls: mix("cls") });
        glass.style.filter = t > 0.02 && t < 0.7 ? `blur(${(Math.sin((t / 0.7) * Math.PI) * 5).toFixed(1)}px)` : "none";
        gain.style.opacity = t > 0.96 ? "1" : "0";
      };
      const pick = () => {
        const [a, b] = proof.shops[shop][on2]; put(0, a); show(at);
        gain.textContent = proof.faster.replace("{d}", say.ar ? proof.on[on2 === "phone" ? 0 : 1] : proof.on[on2 === "phone" ? 0 : 1].toLowerCase()).replace("{n}", (a.lcp - b.lcp).toFixed(1));
        box.querySelectorAll<HTMLAnchorElement>("[data-report]").forEach((e) => { const r = [a, b][+e.dataset.report!].report; e.hidden = !r; if (r) e.href = r; });
      };
      box.querySelectorAll<HTMLButtonElement>(".s-pick button").forEach((b) => b.addEventListener("click", () => {
        b.parentElement!.querySelectorAll("button").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
        if (b.dataset.shop) shop = +b.dataset.shop; else on2 = b.dataset.on as typeof on2;
        pick();
        if (live) [was, now].forEach((l) => l.querySelector<HTMLElement>(":scope > div")!.animate([{ filter: "blur(12px)", opacity: 0.3 }, { filter: "none", opacity: 1 }], { duration: 520, easing: "cubic-bezier(.16,1,.3,1)" }));
      }, on));
      pick();
      if (live) scenes.push(scene(box.querySelector<HTMLElement>(".s-run")!, (p) => show(ease((p - 0.16) / 0.5))));
    }

    const { watch, wake } = walk(root, {
      live, ar: say.ar, signal: off.signal, later, enter, look: ".f,.d-part,.d-desk,.d-board",
      scenes: () => scenes, share: SHARE, then: act,
      // The visit starts where the zoom ends, inside the opening.
      stops: { "#visit": () => { const o = $(".d-open"); return Math.round((o.offsetHeight - innerHeight) * (SHARE + 0.004)); } },
    });
    watch(); wake();
    return () => { off.abort(); timers.forEach(clearTimeout); };
  }, []);
  return null;
}
