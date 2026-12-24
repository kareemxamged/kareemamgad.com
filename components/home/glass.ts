const NS = "http://www.w3.org/2000/svg", BEZEL = 17, BEND = 46;

/** How far each pixel of a rounded bar looks past itself: nothing in the middle, more and more towards the rim, like the edge of a thick lens. */
function map(w: number, h: number) {
  const c = document.createElement("canvas"); c.width = w; c.height = h;
  const pen = c.getContext("2d", { willReadFrequently: true })!, img = pen.createImageData(w, h), r = h / 2;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const cx = Math.min(Math.max(x + 0.5, r), w - r), dx = x + 0.5 - cx, dy = y + 0.5 - r, far = Math.hypot(dx, dy) || 1;
    const t = Math.min(1, Math.max(0, 1 - (r - far) / BEZEL)), m = 1 - Math.sqrt(1 - t * t), i = (y * w + x) * 4;
    img.data[i] = 128 - (dx / far) * m * 127; img.data[i + 1] = 128 - (dy / far) * m * 127; img.data[i + 2] = 128; img.data[i + 3] = 255;
  }
  pen.putImageData(img, 0, 0); return c.toDataURL();
}

/**
 * Glass that bends what is behind it. Only Chromium can run an SVG filter behind an element, so the other browsers keep the
 * frosted version from the stylesheet. The map is drawn once for each size, and kept off the
 * graphics card: reading it back from there held the page for about 60 ms.
 */
export function glass(root: HTMLElement, els: HTMLElement[], signal: AbortSignal) {
  const brands = (navigator as Navigator & { userAgentData?: { brands: { brand: string }[] } }).userAgentData?.brands;
  if (!brands?.some((b) => b.brand === "Chromium")) return;
  const svg = document.createElementNS(NS, "svg"); svg.setAttribute("class", "d-lab"); svg.setAttribute("aria-hidden", "true"); root.append(svg);
  const make = (tag: string, at: Record<string, string | number>, to: Element) => { const e = document.createElementNS(NS, tag); for (const k in at) e.setAttribute(k, String(at[k])); to.append(e); return e; };
  const cut = (el: HTMLElement, i: number) => {
    const w = Math.round(el.offsetWidth), h = Math.round(el.offsetHeight), key = `${w}x${h}`;
    if (!w || el.dataset.cut === key) return; el.dataset.cut = key;
    const id = `d-bend-${i}-${key}`; svg.querySelector(`[data-i="${i}"]`)?.remove();
    const f = make("filter", { id, "data-i": i, x: 0, y: 0, width: w, height: h, filterUnits: "userSpaceOnUse", primitiveUnits: "userSpaceOnUse", "color-interpolation-filters": "sRGB" }, svg);
    make("feImage", { href: map(w, h), x: 0, y: 0, width: w, height: h, preserveAspectRatio: "none", result: "map" }, f);
    make("feGaussianBlur", { in: "SourceGraphic", stdDeviation: 2.6, result: "soft" }, f);
    make("feDisplacementMap", { in: "soft", in2: "map", scale: BEND, xChannelSelector: "R", yChannelSelector: "G", result: "bent" }, f);
    make("feColorMatrix", { in: "bent", type: "saturate", values: 1.5 }, f);
    el.style.setProperty("backdrop-filter", `url(#${id})`);
  };
  const size = new ResizeObserver((es) => es.forEach((e) => cut(e.target as HTMLElement, els.indexOf(e.target as HTMLElement))));
  els.forEach((e) => size.observe(e));
  signal.addEventListener("abort", () => { size.disconnect(); svg.remove(); els.forEach((e) => { e.style.removeProperty("backdrop-filter"); delete e.dataset.cut; }); }, { once: true });
}
