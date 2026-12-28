import { lens, rim, type Side } from "./shape";

export const clamp = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
export const ease = (v: number) => { const t = clamp(v); return t * t * (3 - 2 * t); };

/**
 * One camera: from the photo, through a lens of his glasses, to the scene behind it. Reversed at the end of the page.
 * It uses the first `share` of the pinned stretch, and `then` plays the rest of it.
 */
export function camera(section: HTMLElement, inner: HTMLElement, side: Side, back: boolean, share = 1, then?: (p: number) => void) {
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
  const draw = (all: number) => {
    const p = clamp(all / share);
    if (share < 1) then?.(clamp((all - share) / (1 - share)));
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
export function scene(el: HTMLElement, draw: (p: number) => void) {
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
export function pass(el: HTMLElement, from: number, to: number, draw: (p: number) => void) {
  let top = 0, was = -1;
  return { measure: () => { top = el.getBoundingClientRect().top + scrollY; was = -1; }, step: () => { const p = clamp((scrollY + innerHeight * from - top) / (innerHeight * (from - to))); if (p !== was) { was = p; draw(p); } return false; } };
}

/** Where an element sits inside another one, ignoring any movement it is in the middle of. */
export const spot = (e: HTMLElement, root: HTMLElement) => { let x = 0, y = 0, n: HTMLElement | null = e; while (n && n !== root) { x += n.offsetLeft; y += n.offsetTop; n = n.offsetParent as HTMLElement | null; } return [x + e.offsetWidth / 2, y + e.offsetHeight / 2]; };
