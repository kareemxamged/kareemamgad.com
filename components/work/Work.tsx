import { COPY } from "@/components/home/copy";
import Data from "@/components/home/Data";
import { Code, Mails, Said } from "@/components/home/scenes";
import { caseData, local, type Lang } from "@/lib/seo";
import { CASES, type Case } from "./cases";
import Frame from "./Frame";

const SAY = {
  en: { all: "All projects", open: "Open the site", code: "How it is built, on GitHub", next: "Next project", on: ["on a laptop", "on a phone"] },
  ar: { all: "كل المشاريع", open: "افتح الموقع", code: "شرح المشروع على GitHub", next: "المشروع التالي", on: ["على اللابتوب", "على الجوال"] },
};

/* eslint-disable @next/next/no-img-element */
function Scene({ item, lang }: { item: Case; lang: Lang }) {
  const c = COPY[lang], w = item[lang];
  if (item.look === "voice") return <div className="w-scene d-pair" data-nosnippet=""><Said n={0} rows={c.broker.takes[0].rows} /></div>;
  if (item.look === "code") return <div className="w-scene d-code" data-nosnippet=""><Code c={c} /></div>;
  if (item.look === "audit") return <div className="w-scene"><Mails alt={c.mail.alt} /></div>;
  return (
    <div className="w-scene d-screens">
      {(["wide", "tall"] as const).map((k, i) => <div className={`d-${k}`} key={k}><div><img src={`/home/web/${item.shot}-${k}.webp`} width={i ? 420 : 1200} height={i ? 909 : 750} alt={`${w.name}, ${SAY[lang].on[i]}`} /></div></div>)}
    </div>
  );
}

export const path = (slug: string) => `/work/${slug}`;

export default function Work({ lang, slug }: { lang: Lang; slug: string }) {
  const i = CASES.findIndex((e) => e.slug === slug), item = CASES[i], next = CASES[(i + 1) % CASES.length], w = item[lang], say = SAY[lang];
  return (
    <>
      <Data of={caseData(lang, path(slug), w, w.name, item.about)} />
      <Frame lang={lang} away={local(lang === "en" ? "ar" : "en", path(slug))}>
        <article>
          <header className={`w-top is-${item.tone} l-${item.look}`}>
            <div>
              <p className="w-back"><a href={`${local(lang, "/")}#work`}>{say.all}</a></p>
              <h1>{w.name} <span>{w.h1}</span></h1>
              <p className="w-lead">{w.lead}</p>
              {item.live || item.code ? <p className="d-go">{item.live ? <a className="d-btn" href={item.live} target="_blank" rel="noreferrer">{say.open}</a> : null}{item.code ? <a className="d-link" href={item.code} target="_blank" rel="noreferrer">{say.code}</a> : null}</p> : null}
            </div>
            <Scene item={item} lang={lang} />
          </header>
          <dl className="w-facts">{w.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
          {w.parts.map(([h, p]) => <section className="w-part" key={h}><h2>{h}</h2><p>{p}</p></section>)}
        </article>
        <a className={`w-next is-${next.tone}`} href={local(lang, path(next.slug))}><span>{say.next}</span><b>{next[lang].name}</b><span>{next[lang].h1}</span></a>
      </Frame>
    </>
  );
}
