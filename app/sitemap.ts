import type { MetadataRoute } from "next";
import { CASES } from "@/components/work/cases";
import { SITE, UPDATED, at, local } from "@/lib/seo";

const pair = (en: string, ar: string, images?: string[], date?: string): MetadataRoute.Sitemap => {
  const languages = { en: at(en), ar: at(ar) };
  return [en, ar].map((path) => ({ url: at(path), lastModified: date, alternates: { languages }, images }));
};

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...pair("/", local("ar", "/"), [`${SITE}/og/kareem-amged-photo-1x1.jpg`], UPDATED),
    ...pair("/about", local("ar", "/about"), [`${SITE}/og/kareem-amged-photo-4x3.jpg`], UPDATED),
    ...CASES.flatMap(({ slug, shot }) => pair(`/work/${slug}`, local("ar", `/work/${slug}`), shot ? [`${SITE}/home/web/${shot}-wide.webp`] : undefined, UPDATED)),
    ...pair("/stores/en", "/stores"),
  ];
}
