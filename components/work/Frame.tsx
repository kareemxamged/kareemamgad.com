import { COPY } from "@/components/home/copy";
import { face, MAIL, Me, Social, Top } from "@/components/home/scenes";
import Shell from "./Shell";
import "@/components/home/d.css";
import "./work.css";

/** What stands around every page but the home page: the glass bar, his colours, and a way to write to him at the end. */
export default function Frame({ lang, away, bare, children }: { lang: "en" | "ar"; away: string; bare?: boolean; children: React.ReactNode }) {
  const c = COPY[lang];
  return (
    <main className={`d w ${face.variable}`} lang={c.lang} dir={c.dir} data-theme="light" suppressHydrationWarning>
      <script dangerouslySetInnerHTML={{ __html: `(function(r){var t;r.dataset.js="1";try{t=localStorage.getItem("d-theme")}catch(e){}r.dataset.theme=t||(matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light")})(document.currentScript.parentElement)` }} />
      <Top c={c} away={away} />
      {children}
      <footer className="w-end">
        <div>
          <h2 className="t">{c.end}</h2><p>{c.endp}</p>
          <div className="d-go"><a className="d-btn" href={MAIL} dir="ltr">kareem@kareemamgad.com</a><a className="d-link" href={`${MAIL}?subject=Your%20CV`}>{c.cv}</a>{bare ? null : <a className="d-link" href={lang === "ar" ? "/ar/about" : "/about"}>{c.about}</a>}</div>
          <Social wa={c.wa} />
        </div>
        {bare ? null : <Me alt={c.alt} late />}
      </footer>
      <Shell t={{ dark: c.dark, light: c.light, modes: c.modes, ar: lang === "ar" }} />
    </main>
  );
}
