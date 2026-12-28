import type { Metadata } from "next";
import { SITE } from "@/lib/seo";
import { WORDS } from "./words";

/** Arabic is the main address here, the other way round from the rest of the site, so the head is written on its own. */
export function head(lang: "ar" | "en"): Metadata {
  const c = WORDS[lang], ar = `${SITE}/stores`, en = `${SITE}/stores/en`, url = lang === "ar" ? ar : en;
  const image = { url: `${SITE}/og/stores-${lang}.jpg`, width: 1200, height: 630, type: "image/jpeg", alt: c.h1.replace("\u00a0", " ") };
  return {
    metadataBase: new URL(SITE), title: c.title, description: c.description, keywords: null,
    authors: [{ name: lang === "ar" ? "كريم أمجد" : "Kareem Amged", url: SITE }], creator: lang === "ar" ? "كريم أمجد" : "Kareem Amged",
    alternates: { canonical: url, languages: { ar, en } },
    openGraph: { title: c.title, description: c.description, url, siteName: "Kareem Amged", locale: lang === "ar" ? "ar_SA" : "en_US", alternateLocale: [lang === "ar" ? "en_US" : "ar_SA"], type: "website", images: [image] },
    twitter: { card: "summary_large_image", title: c.title, description: c.description, images: [image] },
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
    icons: { icon: [{ url: "/favicon.ico", sizes: "48x48" }, { url: "/icon-192.png", sizes: "192x192", type: "image/png" }], apple: "/apple-touch-icon.png" },
  };
}
