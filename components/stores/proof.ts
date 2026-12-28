/**
 * Speed before and after, one entry per shop. Only numbers read from an original PageSpeed Insights report go in here,
 * with the day it was made. With no entries the section is not on the page.
 */
export type Run = { score: number; fcp: number; lcp: number; tbt: number; cls: number; report?: string };
export type Shop = { name: { ar: string; en: string }; page: string; days: [string, string]; phone: [Run, Run]; computer: [Run, Run] };

export const PROOF: Shop[] = [];

/** Placeholder numbers, for looking at the layout only. They are never on the live site: they need a build made with STORES_SAMPLE=1, and a label says what they are. */
export const SAMPLE: Shop[] = [1, 2, 3].map((n) => ({
  name: { ar: `متجر ${n}`, en: `Shop ${n}` }, page: "example-shop.com", days: ["00-00", "00-00"],
  phone: [{ score: 31 + n * 4, fcp: 4.1, lcp: 9.2 - n, tbt: 1180 - n * 90, cls: 0.46 }, { score: 88 + n * 2, fcp: 1.3, lcp: 2.1, tbt: 120, cls: 0.02 }],
  computer: [{ score: 52 + n * 3, fcp: 1.6, lcp: 3.4, tbt: 430, cls: 0.31 }, { score: 96 + n, fcp: 0.5, lcp: 0.9, tbt: 30, cls: 0.01 }],
}));
