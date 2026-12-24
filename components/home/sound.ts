type Name = "whoosh" | "knock" | "confirm" | "page" | "tap" | "note" | "grab" | "throw";
type How = { rate?: number; gain?: number; wait?: number; dull?: boolean; cut?: boolean };
export type Play = (name: Name, how?: How) => void;

const FILES: Name[] = ["whoosh", "knock", "confirm", "page", "tap", "note", "grab", "throw"];

/**
 * Short effects that answer a hand: a click, a paper, an order. Nothing plays by itself, on scroll or on hover. The files
 * (38 KB) arrive once the page is idle, and the first press opens the sound, which is the earliest a browser allows.
 */
export function sound(root: HTMLElement, signal: AbortSignal): Play {
  let ctx: AudioContext | null = null, out: GainNode;
  const clips = new Map<Name, AudioBuffer>(), playing = new Map<Name, Set<AudioBufferSourceNode>>();
  const load = () => {
    if (signal.aborted || !window.OfflineAudioContext) return;
    const reader = new OfflineAudioContext(1, 1, 44100);
    FILES.forEach(async (n) => { try { const r = await fetch(`/home/snd/${n}.mp3`, { signal }); if (r.ok) clips.set(n, await reader.decodeAudioData(await r.arrayBuffer())); } catch {} });
  };
  const idle = () => { const rest = (window as { requestIdleCallback?: typeof requestIdleCallback }).requestIdleCallback; if (rest) rest(load, { timeout: 2500 }); else setTimeout(load, 1200); };
  if (document.readyState === "complete") idle(); else addEventListener("load", idle, { once: true, signal });

  const open = () => {
    if (navigator.userActivation && !navigator.userActivation.isActive) return;
    if (!ctx) { ctx = new AudioContext(); out = ctx.createGain(); out.gain.value = 0.5; out.connect(ctx.destination); }
    if (ctx.state !== "running") ctx.resume().catch(() => {});
  };
  for (const e of ["pointerdown", "pointerup", "keydown"]) addEventListener(e, open, { capture: true, passive: true, signal });

  const fire: Play = (name, { rate = 1, gain = 1, wait = 0, dull = false } = {}) => {
    const clip = clips.get(name); if (!ctx || !clip) return;
    const src = ctx.createBufferSource(), vol = ctx.createGain(), set = playing.get(name) ?? new Set();
    src.buffer = clip; src.playbackRate.value = rate; vol.gain.value = gain;
    if (dull) { const low = ctx.createBiquadFilter(); low.type = "lowpass"; low.frequency.value = 700; src.connect(low).connect(vol); } else src.connect(vol);
    vol.connect(out); set.add(src); playing.set(name, set); src.onended = () => set.delete(src);
    src.start(ctx.currentTime + wait);
  };
  const play: Play = (name, how) => {
    if (!ctx) return;
    // The same sound never piles up on itself: a new one takes over. Sounds planned ahead belong together, unless one asks to cut the last.
    if (how?.cut ?? !how?.wait) playing.get(name)?.forEach((s) => { try { s.stop(); } catch {} });
    if (ctx.state === "running") return fire(name, how);
    const t = performance.now(); ctx.resume().then(() => { if (performance.now() - t < 300) fire(name, how); }).catch(() => {});
  };
  // Every button and link has the same knock on glass, and the question papers turn like a page. The theme, broken and
  // approve buttons have a sound of their own. The social links and the two CV links stay silent.
  root.addEventListener("click", (e) => {
    const b = e.isTrusted && (e.target as Element).closest("button, a[href]");
    if (b && !b.matches(".d-toggle, .d-add, .d-alert button, .d-social a, a[href*='subject=Your%20CV']")) play(b.matches(".d-desk li a") ? "page" : "knock");
  }, { capture: true, signal });
  document.addEventListener("visibilitychange", () => { if (!ctx) return; if (document.hidden) ctx.suspend().catch(() => {}); else ctx.resume().catch(() => {}); }, { signal });
  signal.addEventListener("abort", () => { ctx?.close().catch(() => {}); ctx = null; }, { once: true });
  return play;
}
