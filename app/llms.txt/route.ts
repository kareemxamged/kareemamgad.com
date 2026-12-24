import { ABOUT } from "@/components/work/About";
import { CASES } from "@/components/work/cases";
import { HOME, at, local } from "@/lib/seo";

export const dynamic = "force-static";

/** The site as plain text, for assistants that look for it. It is built from the same words as the pages, so it cannot fall behind them. */
export function GET() {
  const say = (p: (typeof ABOUT)["en"]["parts"][number]) => `### ${p[0]}\n\n${p[1].map((b) => (typeof b === "string" ? b : `[${b[0]}](${b[1].startsWith("/#") ? at("/") + b[1] : b[1].startsWith("/") ? at(b[1]) : b[1]})`)).join("")}`;
  const list = (lang: "en" | "ar") => CASES.map((c) => `- [${c[lang].name}](${at(local(lang, `/work/${c.slug}`))}): ${c[lang].description}`).join("\n");
  const body = `# Kareem Amged (كريم أمجد)\n\n> ${ABOUT.en.description}\n\n${ABOUT.en.facts.map(([k, v]) => `- ${k}: ${v}`).join("\n")}\n- Email: kareem@kareemamgad.com\n- WhatsApp: https://wa.me/201014320839\n- LinkedIn: https://linkedin.com/in/kareemamged\n- GitHub: https://github.com/kareemxamged\n\n## Projects\n\n${list("en")}\n\n## Questions people ask\n\n${ABOUT.en.parts.map(say).join("\n\n")}\n\n## بالعربية\n\n- [${HOME.ar.title}](${at("/ar")}): ${HOME.ar.description}\n- [${ABOUT.ar.title}](${at("/ar/about")}): ${ABOUT.ar.description}\n${list("ar")}\n`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
