import type { Metadata } from "next";

/** The one spelling of every address. The bare domain is the real one; www and http both lead here. */
export const SITE = "https://kareemamgad.com";
export const UPDATED = "2026-12-24";
export type Lang = "en" | "ar";

export const at = (path: string) => (path === "/" ? SITE : SITE + path);
/** `/work/x` in English, `/ar/work/x` in Arabic. */
export const local = (lang: Lang, path: string) => (lang === "en" ? path : path === "/" ? "/ar" : `/ar${path}`);

const NAME = { en: "Kareem Amged", ar: "كريم أمجد" };
const SHARE = {
  en: { url: `${SITE}/og/kareem-amged.jpg`, alt: "Kareem Amged. AI automation, tracking, web systems and online stores" },
  ar: { url: `${SITE}/og/kareem-amged-ar.jpg`, alt: "كريم أمجد. أتمتة وذكاء اصطناعي وتتبّع ومواقع ومتاجر" },
};

export const HOME = {
  en: {
    title: "Kareem Amged | AI Automation That Does the Work",
    description: "I'm Kareem Amged. I build AI assistants, n8n automations, ad tracking you can trust and online stores. Remote contractor in Cairo, in Arabic and English.",
  },
  ar: {
    // A narrow browser tab keeps the last word of an Arabic title, so his name goes last.
    title: "أتمتة وذكاء اصطناعي تشتغل عنك | كريم أمجد",
    description: "أنا كريم أمجد من القاهرة. أبني مساعدين بالذكاء الاصطناعي، وأتمتة بـ n8n، وتتبّعًا صحيحًا للإعلانات، ومواقع ومتاجر إلكترونية. أعمل عن بُعد بالعربية والإنجليزية.",
  },
};

/**
 * Everything a page says about itself in its head. The root layout still carries the old site's words for pages that say
 * nothing, so every field is filled here on purpose, the empty keywords included.
 */
export function head(lang: Lang, path: string, t: { title: string; description: string }, type: "profile" | "article" = "article"): Metadata {
  const url = at(local(lang, path)), other = lang === "en" ? "ar" : "en";
  return {
    metadataBase: new URL(SITE),
    title: t.title,
    description: t.description,
    keywords: null,
    authors: [{ name: NAME[lang], url: at(local(lang, "/")) }],
    creator: NAME[lang],
    alternates: { canonical: url, languages: { en: at(path), ar: at(local("ar", path)), "x-default": at(path) } },
    openGraph: {
      title: t.title, description: t.description, url, siteName: NAME.en,
      locale: lang === "en" ? "en_US" : "ar_EG", alternateLocale: [other === "en" ? "en_US" : "ar_EG"],
      images: [{ ...SHARE[lang], width: 1200, height: 630, type: "image/jpeg" }],
      ...(type === "profile" ? { type, firstName: lang === "en" ? "Kareem" : "كريم", lastName: lang === "en" ? "Amged" : "أمجد" } : { type, authors: [SITE], modifiedTime: UPDATED }),
    },
    twitter: { card: "summary_large_image", title: t.title, description: t.description, images: [SHARE[lang]] },
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } },
    icons: { icon: [{ url: "/favicon.ico", sizes: "48x48" }, { url: "/icon-192.png", sizes: "192x192", type: "image/png" }], apple: "/apple-touch-icon.png" },
  };
}

const ME = `${SITE}/#kareem`, WEB = `${SITE}/#website`;

/** Him, once, with the same id on every page and in both languages. Only things the page itself shows and can prove. */
const person = (lang: Lang) => ({
  "@type": "Person", "@id": ME, name: NAME[lang], alternateName: lang === "en" ? [NAME.ar, "Kareem Amgad"] : [NAME.en, "Kareem Amgad"],
  url: SITE, email: "mailto:kareem@kareemamgad.com", description: HOME[lang].description,
  image: ["1x1", "4x3", "16x9"].map((r) => `${SITE}/og/kareem-amged-photo-${r}.jpg`),
  address: { "@type": "PostalAddress", addressLocality: lang === "en" ? "Cairo" : "القاهرة", addressCountry: "EG" },
  knowsLanguage: ["ar", "en"],
  knowsAbout: ["AI assistants", "Workflow automation", "n8n", "Ad tracking", "Online stores", "Python", "TypeScript", "Next.js", "Supabase", "Playwright"],
  alumniOf: { "@type": "CollegeOrUniversity", name: "Delta University for Science and Technology" },
  hasCredential: [
    { "@type": "EducationalOccupationalCredential", name: "Meta Front-End Developer", url: "https://www.coursera.org/account/accomplishments/verify/PWCRI9JRJGKV" },
    { "@type": "EducationalOccupationalCredential", name: "Meta Back-End Developer", url: "https://www.coursera.org/account/accomplishments/verify/1M7O1FYHXUD4" },
    { "@type": "EducationalOccupationalCredential", name: "React track, MCIT and DEPI", url: `${SITE}/certificates/mcit_react_cert.pdf` },
  ],
  sameAs: ["https://github.com/kareemxamged", "https://linkedin.com/in/kareemamged"],
});

export function homeData(lang: Lang) {
  const url = at(local(lang, "/")), web = { "@type": "WebSite", "@id": WEB, name: NAME.en, alternateName: [NAME.ar, "Kareem Amgad", "kareemamgad.com"], url: SITE, inLanguage: ["en", "ar"], publisher: { "@id": ME } };
  const page = {
    "@type": "ProfilePage", "@id": `${url}#page`, url, name: HOME[lang].title, description: HOME[lang].description, inLanguage: lang,
    isPartOf: { "@id": WEB }, mainEntity: { "@id": ME }, dateCreated: "2026-12-24", dateModified: UPDATED,
  };
  // The site's name belongs on the root address only.
  return { "@context": "https://schema.org", "@graph": lang === "en" ? [web, page, person(lang)] : [page, person(lang)] };
}

/** The page of plain answers about him. */
export function aboutData(lang: Lang, t: { title: string; description: string }) {
  const url = at(local(lang, "/about")), home = at(local(lang, "/"));
  return {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": ["AboutPage", "ProfilePage"], "@id": `${url}#page`, url, name: t.title, description: t.description, inLanguage: lang, isPartOf: { "@id": WEB }, mainEntity: { "@id": ME }, dateCreated: "2026-12-24", dateModified: UPDATED },
      person(lang),
      { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: NAME[lang], item: home }, { "@type": "ListItem", position: 2, name: t.title, item: url }] },
    ],
  };
}

export function caseData(lang: Lang, path: string, t: { title: string; description: string }, name: string, about: Record<string, unknown>) {
  const url = at(local(lang, path)), home = at(local(lang, "/"));
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article", "@id": `${url}#article`, headline: t.title.split(" | ")[0], description: t.description, inLanguage: lang, url, mainEntityOfPage: url,
        image: SHARE[lang].url, datePublished: "2026-12-24", dateModified: UPDATED, isPartOf: { "@id": WEB },
        author: { "@type": "Person", "@id": ME, name: NAME[lang], url: home }, about: { name, creator: { "@id": ME }, ...about },
      },
      { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: NAME[lang], item: home }, { "@type": "ListItem", position: 2, name, item: url }] },
    ],
  };
}
