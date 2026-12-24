import lens from "./lens.json";

/** The outline of his real lenses, traced from the photo, in photo pixels (1024 x 912). */
export type Side = "l" | "r";
export function rim(side: Side, a: number) {
  const k = lens[side].k;
  let r = k[0];
  for (let i = 1; i < 7; i++) r += k[2 * i - 1] * Math.cos(i * a) + k[2 * i] * Math.sin(i * a);
  return r;
}
export function points(side: Side, n: number, grow = 0): [number, number][] {
  const [cx, cy] = lens[side].c;
  return Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2, r = rim(side, a) + grow;
    return [+(cx + Math.cos(a) * r).toFixed(1), +(cy + Math.sin(a) * r).toFixed(1)];
  });
}
export const path = (side: Side, grow = 0) => "M" + points(side, 72, grow).map((p) => p.join(" ")).join("L") + "Z";
export { lens };
