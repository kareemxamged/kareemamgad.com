import type { Play } from "./sound";

const clamp = (v: number, a = 0, b = 1) => (v < a ? a : v > b ? b : v);
const ease = (v: number) => { const t = clamp(v); return t * t * (3 - 2 * t); };

/**
 * The client papers behave like paper. The scroll swings them from side to side while they come into focus, then a last
 * draught lands them. After that they answer the mouse: a pointer passing close ruffles them, and each one can be picked
 * up, dragged and thrown. Every paper is one weak spring, so nothing runs once they have come to rest.
 */
export function papers(section: HTMLElement, wake: () => void, signal: AbortSignal, play: Play) {
  const stage = section.querySelector<HTMLElement>(".d-stage")!, els = [...section.querySelectorAll<HTMLElement>(".d-scrap")];
  const all = els.map((el, i) => ({ el, side: i % 2 ? 1 : -1, x: 0, y: 0, a: 0, vx: 0, vy: 0, va: 0, hx: 0, hy: 0, l: 0, t: 0, w: 0, h: 0 }));
  type Paper = (typeof all)[number];
  let top = 0, run = 1, W = 0, H = 0, was = scrollY, landed = false, over = 0, away = true;
  let held: { s: Paper; id: number; gx: number; gy: number; x: number; y: number } | null = null;
  let heard = true;
  const rustle = () => { heard = true; play("grab", { gain: 0.7, rate: 0.92 + Math.random() * 0.16 }); };
  const at = () => clamp((scrollY - top) / run);
  const put = (s: Paper) => { s.el.style.transform = `translate3d(${s.x.toFixed(2)}px,${s.y.toFixed(2)}px,0) rotate(calc(var(--r) + ${s.a.toFixed(2)}deg))`; };

  all.forEach((s) => {
    s.el.addEventListener("pointerdown", (e) => {
      if (e.button || held || at() < 0.56) return;
      if (e.pointerType === "mouse") e.preventDefault();
      s.el.setPointerCapture(e.pointerId); s.el.style.zIndex = String(2 + ++over); s.el.dataset.held = "1";
      held = { s, id: e.pointerId, gx: e.clientX - s.x, gy: e.clientY - s.y, x: s.x, y: s.y }; heard = false; if (e.pointerType === "mouse") rustle(); wake();
    }, { signal });
    s.el.addEventListener("pointermove", (e) => { if (held?.s === s && held.id === e.pointerId) { held.x = e.clientX - held.gx; held.y = e.clientY - held.gy; if (!heard && Math.abs(held.x - s.x) > 10 && Math.abs(held.x - s.x) > Math.abs(held.y - s.y)) rustle(); wake(); } }, { signal });
    const drop = (e: PointerEvent) => {
      if (held?.s !== s || held.id !== e.pointerId) return;
      held = null; delete s.el.dataset.held;
      // The harder the throw, the louder the paper.
      const speed = Math.hypot(s.vx, s.vy); if (e.type === "pointerup" && speed > Math.min(420, W * 0.6)) play("throw", { gain: clamp(speed / Math.min(2600, W * 2.4), 0.3, 1), rate: clamp(0.88 + speed / 12000, 0.88, 1.12) });
      // Thrown: it glides on in the same direction. It stays in reach at the sides, and at the bottom it may land on the next part.
      s.hx = clamp(s.x + s.vx * 0.22, -s.l - s.w * 0.1, W - s.l - s.w * 0.9); s.hy = clamp(s.y + s.vy * 0.22, -s.t - s.h * 0.3, H - s.t - s.h * 0.1); wake();
    };
    s.el.addEventListener("pointerup", drop, { signal }); s.el.addEventListener("pointercancel", drop, { signal }); s.el.addEventListener("lostpointercapture", drop, { signal });
  });
  stage.addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse" || held || e.buttons || at() < 0.62) return;
    const y0 = top + run - scrollY < 0 ? top + run - scrollY : 0, push = clamp(e.movementX, -40, 40), lift = clamp(e.movementY, -40, 40);
    let hit = false;
    for (const s of all) {
      const d = Math.hypot(e.clientX - (s.l + s.w / 2 + s.x), e.clientY - y0 - (s.t + s.h / 2 + s.y)) / Math.max(1, s.w);
      if (d < 1.1) { const k = 1.1 - d; s.vx += push * 5 * k; s.vy += lift * 3 * k; s.va += push * 2.4 * k; hit = true; }
    }
    if (hit) wake();
  }, { passive: true, signal });

  return {
    measure: () => {
      W = stage.clientWidth; H = stage.clientHeight; top = section.getBoundingClientRect().top + scrollY; run = section.offsetHeight - H;
      all.forEach((s) => { s.l = s.el.offsetLeft; s.t = s.el.offsetTop; s.w = s.el.offsetWidth; s.h = s.el.offsetHeight; }); away = false;
    },
    step: (dt: number) => {
      const p = at(), moved = clamp(scrollY - was, -90, 90); was = scrollY;
      if (p < 0.2 || scrollY > top + run + H * 1.7) {
        if (!away) { away = true; landed = false; all.forEach((s) => { s.x = s.y = s.a = s.vx = s.vy = s.va = s.hx = s.hy = 0; s.el.style.zIndex = ""; put(s); }); }
        return false;
      }
      away = false;
      const loose = 1 - ease((p - 0.36) / 0.36);
      if (p < 0.4) landed = false;
      if (!landed && p > 0.6) { landed = true; all.forEach((s) => { s.vx += s.side * W * 0.62; s.vy -= H * 0.24; s.va += s.side * 170; }); }
      let live = false;
      all.forEach((s, i) => {
        if (!s.w) return;
        const turn = p * 21 + i * 1.7, mine = held?.s === s ? held : null;
        const tx = s.hx + loose * W * 0.17 * Math.sin(turn), ty = s.hy + loose * H * 0.13 * Math.cos(turn * 0.6 + i), ta = mine ? clamp(s.vx * 0.022, -20, 20) : loose * 30 * Math.sin(turn + 0.7);
        if (!mine && moved) { s.vx += moved * s.side * 2.1; s.va += moved * s.side * 0.8; }
        const n = 2, d = dt / n;
        for (let k = 0; k < n; k++) {
          if (!mine) { s.vx += ((tx - s.x) * 34 - s.vx * 3.4) * d; s.vy += ((ty - s.y) * 34 - s.vy * 4.2) * d; s.x += s.vx * d; s.y += s.vy * d; }
          s.va += ((ta - s.a) * 40 - s.va * 3.2) * d; s.a += s.va * d;
        }
        if (mine) { const g = 1 - Math.exp(-dt * 26), nx = s.x + (mine.x - s.x) * g, ny = s.y + (mine.y - s.y) * g; s.vx += ((nx - s.x) / dt - s.vx) * 0.35; s.vy += ((ny - s.y) / dt - s.vy) * 0.35; s.x = nx; s.y = ny; }
        s.a = clamp(s.a, -55, 55);
        if (mine || Math.abs(s.vx) + Math.abs(s.vy) + Math.abs(s.va) > 1.2 || Math.abs(tx - s.x) + Math.abs(ty - s.y) + Math.abs(ta - s.a) > 0.4) live = true;
        else { s.x = tx; s.y = ty; s.a = ta; s.vx = s.vy = s.va = 0; }
        put(s);
      });
      return live;
    },
  };
}
