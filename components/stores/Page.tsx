import { COPY } from "../home/copy";
import { LOGOS } from "../home/logos";
import { face, Me, Social, Top } from "../home/scenes";
import { lens, path } from "../home/shape";
import { SITE } from "@/lib/seo";
import { Item, Shelf } from "./art";
import Live from "./Live";
import { PROOF, SAMPLE, type Run, type Shop } from "./proof";
import Visit from "./Visit";
import { WORDS, type Words } from "./words";
import "../home/d.css";
import "./s.css";

const WA = "https://wa.me/201014320839?text=", MAIL = "mailto:kareem@kareemamgad.com";
const sample = !PROOF.length && process.env.STORES_SAMPLE === "1", shops: Shop[] = sample ? SAMPLE : PROOF;

/* eslint-disable @next/next/no-img-element */
/** One lens of his glasses. The rim fills up to the score. */
function Lens({ side, after, run, c }: { side: "l" | "r"; after?: boolean; run: Run; c: Words["proof"] }) {
  const [x, y] = lens[side].c;
  return (
    <div className={`s-lens is-${after ? "now" : "was"}`}>
      <svg viewBox={`${x - 86} ${y - 80} 172 160`} aria-hidden="true"><path className="s-glass" d={path(side)} /><path className="s-rim" d={path(side)} /><path className="s-fill" data-good={run.score >= 90 ? "" : undefined} d={path(side)} pathLength={100} style={{ ["--score" as string]: run.score }} /></svg>
      <div>
        <p className="s-when">{after ? c.now : c.was}</p>
        <p className="s-score"><b data-n="score">{run.score}</b><span>{c.of}</span></p>
        <dl>{[["fcp", run.fcp, c.sec], ["lcp", run.lcp, c.sec], ["tbt", run.tbt, c.ms], ["cls", run.cls, ""]].map(([k, v, u], i) => <div key={k}><dt>{c.rows[i]}</dt><dd><b data-n={k}>{v}</b>{u ? ` ${u}` : ""}</dd></div>)}</dl>
      </div>
    </div>
  );
}

function data(c: Words) {
  const url = c.lang === "ar" ? `${SITE}/stores` : `${SITE}/stores/en`, me = { "@type": "Person", "@id": `${SITE}/#kareem`, name: c.lang === "ar" ? "كريم أمجد" : "Kareem Amged", url: SITE };
  return { "@context": "https://schema.org", "@graph": [
    { "@type": "WebPage", "@id": `${url}#page`, url, name: c.title, description: c.description, inLanguage: c.lang, about: { "@id": `${url}#service` } },
    { "@type": "Service", "@id": `${url}#service`, name: c.lang === "ar" ? "بناء المتاجر الإلكترونية وإصلاحها وتسريعها" : "Building, fixing and speeding up online stores", description: c.description, provider: me, availableLanguage: ["ar", "en"], hasOfferCatalog: { "@type": "OfferCatalog", name: c.under.h, itemListElement: c.under.layers.map(([name, description]) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name, description } })) } },
    { "@type": "FAQPage", "@id": `${url}#faq`, inLanguage: c.lang, mainEntity: c.faq.list.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) },
  ] };
}

export default function Stores({ lang }: { lang: "ar" | "en" }) {
  const c = WORDS[lang], home = COPY[lang], ar = lang === "ar", ask = c.stuck.list[0];
  const bar = { lang: c.lang, home: c.home, other: c.other, nav: c.nav, main: home.main, modes: home.modes, dark: home.dark };
  return (
    <main className={`d s ${face.variable}`} lang={c.lang} dir={c.dir} data-theme="light" suppressHydrationWarning>
      <script dangerouslySetInnerHTML={{ __html: `(function(r){var t;r.dataset.js="1";if(!matchMedia("(prefers-reduced-motion: reduce)").matches)r.dataset.live="1";try{t=localStorage.getItem("d-theme")}catch(e){}r.dataset.theme=t||(matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light")})(document.currentScript.parentElement)` }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data(c)) }} />
      <Shelf />
      <Top c={bar} />
      <div className="d-fog" aria-hidden="true" />

      <section className="d-open" id="top">
        <div className="d-stage">
          <div className="d-hero">
            <div className="d-say">
              <h1>{c.h1}</h1>
              <p>{c.intro}</p>
              <div className="d-go"><a className="d-btn" href="#check">{c.check}</a><a className="d-link" href="#shops">{c.see}</a></div>
            </div>
            <Me alt={home.alt} first />
          </div>
          <div className="d-inside"><Visit v={c.visit} check={c.check} /></div>
        </div>
      </section>

      {shops.length ? (
        <section className="d-sec s-proof" id="proof">
          <div className="d-head"><h2 className="t f">{c.proof.h}</h2><p>{c.proof.p}</p></div>
          <div className="s-run"><div className="s-pin">
            <div className="s-pick">
              <div role="group" aria-label={c.proof.pick}>{shops.map((s, i) => <button type="button" key={s.name.en} data-shop={i} aria-pressed={!i}>{s.name[lang]}</button>)}</div>
              <div role="group" aria-label={c.proof.device}>{c.proof.on.map((d, i) => <button type="button" key={d} data-on={i ? "computer" : "phone"} aria-pressed={!i}>{d}</button>)}</div>
            </div>
            <div className="s-pair"><Lens side={ar ? "r" : "l"} run={shops[0].phone[0]} c={c.proof} /><svg className="s-nose" viewBox="0 0 60 34" aria-hidden="true"><path d="M-4 31C10 5 50 5 64 31" /></svg><Lens side={ar ? "l" : "r"} after run={shops[0].phone[1]} c={c.proof} /></div>
            <p className="s-gain" aria-live="polite" />
            {sample ? <p className="s-sample">{c.proof.sample}</p> : <p className="s-links"><a className="d-link" data-report="0" target="_blank" rel="noreferrer" hidden>{c.proof.report[0]}</a><a className="d-link" data-report="1" target="_blank" rel="noreferrer" hidden>{c.proof.report[1]}</a></p>}
          </div></div>
        </section>
      ) : null}

      <header className="d-part" id="shops"><h2 data-t={c.shops.part[0]}><span>{c.shops.part[0]}</span><i aria-hidden="true" /></h2><p>{c.shops.part[1]}</p></header>
      <section className="d-works">
        <ul>
          {c.shops.list.map(([id, name, url, text, slug]) => (
            <li key={id}>
              <article className={`d-card c-${id}`}>
                <div className="d-tell"><h3>{name}</h3><p>{text}</p><div className="d-acts"><a className="d-btn" href={url} target="_blank" rel="noreferrer">{c.shops.open}<span className="d-sr"> {name}</span></a></div></div>
                <div className="d-screens">
                  {(["wide", "tall"] as const).map((k, i) => (
                    <div className={`d-${k}`} key={k}><div><img src={`/home/web/${slug}-${k}.webp`} width={i ? 420 : 1200} height={i ? 909 : 750} loading="lazy" decoding="async" alt={`${name}، ${c.shops.on[i]}`.replace("،", ar ? "،" : ",")} /><img className="is-soft" src={`/home/web/${slug}-${k}-soft.webp`} loading="lazy" alt="" /></div></div>
                  ))}
                </div>
                <i className="d-veil" aria-hidden="true" />
              </article>
            </li>
          ))}
        </ul>
      </section>

      <section className="s-under" id="work"><div className="s-under-pin">
        <div className="s-told">
          <h2 className="t f">{c.under.h}</h2><p>{c.under.p}</p>
          <ol>{c.under.layers.map(([h, p]) => <li key={h}><h3>{h}</h3><p>{p}</p></li>)}</ol>
        </div>
        <div className="s-pile" aria-hidden="true" data-nosnippet=""><div>
          <div className="s-sheet is-run">{c.under.rows.map(([a, b]) => <p key={a}><b>{a}</b><span>{b}</span></p>)}</div>
          <div className="s-sheet is-tag">{c.track.names.map((n) => <p key={n}><i />{n}</p>)}</div>
          <div className="s-sheet is-fast">{c.under.names.map((n, i) => <p key={n}><span>{n}</span><i style={{ ["--a" as string]: [0, 8, 14, 46][i], ["--b" as string]: [30, 16, 20, 48][i] }} /></p>)}</div>
          <div className="s-sheet is-look"><div className="t-gone"><Item id="gone" /></div><h4>{c.visit.ui.items.gone[0]}</h4><p>{ar ? `${c.visit.ui.items.gone[1]} ${c.visit.ui.cur}` : `$${c.visit.ui.items.gone[1]}`}</p><b>{c.visit.ui.add}</b></div>
        </div></div>
      </div></section>

      <section className="d-sec d-track">
        <div className="d-head"><h2 className="t f">{c.track.h}</h2><p>{c.track.p}</p></div>
        <div className="d-board" data-nosnippet="">
          <div className="d-source"><p>{c.track.shop}</p><b>31</b><button type="button" className="d-btn">{c.track.go}</button></div>
          <svg viewBox="0 0 200 400" preserveAspectRatio="none" aria-hidden="true">{[50, 150, 250, 350].map((y, i) => <g key={y} className={i === 2 ? "is-off" : ""}><path d={`M0 200C110 200 90 ${y} 200 ${y}`} /><path className="is-go" d={`M0 200C110 200 90 ${y} 200 ${y}`} pathLength={100} /></g>)}</svg>
          <ul>{c.track.names.map((n, i) => <li key={n} className={i === 2 ? "is-off" : ""}><span lang="en" dir="ltr">{n}</span><b>{i === 2 ? 19 : 31}</b><button type="button">{i === 2 ? c.track.fix : c.track.cut}<span className="d-sr"> {n}</span></button></li>)}</ul>
        </div>
        <div className="d-under"><p className="d-verdict" aria-live="polite">{c.track.start}</p><p>{c.track.foot}</p></div>
      </section>

      <section className="d-sec d-how" id="how">
        <h2 className="d-sr">{c.how}</h2>
        <ol>{c.habits.map(([a, b], i) => <li key={a} className={i ? "" : "is-now"}><h3>{a}</h3><p>{b}</p></li>)}</ol>
      </section>

      <section className="d-sec s-faq" id="faq">
        <h2 className="t f">{c.faq.h}</h2>
        <div>{c.faq.list.map(([q, a], i) => <details key={q} name="s-faq" open={!i}><summary>{q}<i aria-hidden="true" /></summary><p>{a}</p></details>)}</div>
      </section>

      <section className="d-sec d-stuck" id="check">
        <div className="d-head"><h2 className="t f">{c.stuck.h}</h2><p>{c.stuck.p}</p></div>
        <div className="d-desk">
          <ul>{c.stuck.list.map(([q, m, a], i) => <li key={q}><a href={WA + encodeURIComponent(m)} target="_blank" rel="noreferrer" data-msg={m} data-first={a} aria-current={i ? undefined : "true"}><span>{q}</span></a></li>)}</ul>
          <div className="d-sheet">
            <label htmlFor="s-link">{c.stuck.link}</label>
            <input id="s-link" className="s-link" type="url" inputMode="url" dir="ltr" placeholder="https://" autoComplete="off" maxLength={400} />
            <label htmlFor="d-ask">{c.stuck.label}</label>
            <textarea id="d-ask" rows={3} maxLength={600} defaultValue={ask[1]} />
            <p><b>{c.stuck.first}</b> <span aria-live="polite">{ask[2]}</span></p>
            <div className="d-go"><a className="d-btn" href={WA + encodeURIComponent(ask[1])} target="_blank" rel="noreferrer"><svg viewBox="0 0 24 24" aria-hidden="true"><path d={LOGOS.whatsapp} /></svg>{c.stuck.go}</a><a className="d-link" href={`${MAIL}?body=${encodeURIComponent(ask[1])}`}>{c.stuck.mail}</a></div>
          </div>
        </div>
      </section>

      <section className="d-end" id="write">
        <div className="d-stage">
          <div className="d-chart"><h2>{c.chart}</h2><div>{c.lines.map((r, i) => <p key={i} style={{ ["--r" as string]: i }}>{r.map((t) => <span key={t}>{t} </span>)}</p>)}</div></div>
          <div className="d-contact">
            <div className="d-say">
              <h2>{c.end}</h2>
              <p>{c.endp}</p>
              <div className="d-go"><a className="d-btn" href={WA + encodeURIComponent(c.hello)} target="_blank" rel="noreferrer">{c.stuck.go}</a><a className="d-link" href={MAIL} dir="ltr">kareem@kareemamgad.com</a></div>
              <Social wa={c.wa} code={false} />
            </div>
            <Me alt="" />
          </div>
        </div>
      </section>
      <Live t={{ dark: home.dark, light: home.light, modes: home.modes, ar, tail: c.stuck.tail, track: c.track, proof: shops.length ? { shops, on: c.proof.on, faster: c.proof.faster } : null }} />
    </main>
  );
}
