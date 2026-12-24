import { CASES } from "@/components/work/cases";
import { COPY } from "./copy";
import Live from "./Live";
import { LOGOS } from "./logos";
import { Code, face, MAIL, Mails, Me, Said, Social, Top } from "./scenes";
import { points } from "./shape";
import "./d.css";

const CHART = [["Python"], ["TypeScript", "SQL"], ["Next.js", "React", "FastAPI"], ["Supabase", "Node.js", "Playwright", "n8n"], ["PostgreSQL", "Docker", "Linux", "Nginx", "SQLite", "Zapier"], ["OpenAI", "Anthropic", "Google", "Groq", "GitHub Actions", "Clay"]];
const SCRAPS = [["leads", 728, 624], ["order", 559, 767], ["store", 676, 611], ["voice", 611, 676], ["report", 585, 702], ["jobs", 585, 728]] as const;

// The 115 sources, standing on the outline of both lenses.
const DOTS = [...points("l", 57, 6), ...points("r", 58, 6)].map(([x, y]) => ({ x: +((x - 497) * 2.35).toFixed(1), y: +((y - 432) * 2.35).toFixed(1) }));

/* eslint-disable @next/next/no-img-element */
function Bottle({ ar }: { ar: boolean }) {
  return (
    <svg viewBox="0 0 220 300">
      <defs>
        <linearGradient id="d-oud" x1="0" x2="1"><stop offset="0" stopColor="#6d3412" /><stop offset=".22" stopColor="#c9762c" /><stop offset=".55" stopColor="#a9571c" /><stop offset="1" stopColor="#592709" /></linearGradient>
        <linearGradient id="d-cap" x1="0" x2="1"><stop offset="0" stopColor="#15110e" /><stop offset=".25" stopColor="#5a4f46" /><stop offset=".4" stopColor="#241d18" /><stop offset="1" stopColor="#0d0a08" /></linearGradient>
        <linearGradient id="d-glass" x1="0" x2="1"><stop offset="0" stopColor="#fff" stopOpacity=".85" /><stop offset=".5" stopColor="#fff" stopOpacity=".35" /><stop offset="1" stopColor="#fff" stopOpacity=".7" /></linearGradient>
      </defs>
      <ellipse cx="110" cy="286" rx="92" ry="9" fill="#3b1a10" opacity=".22" />
      <rect x="74" y="8" width="72" height="66" rx="7" fill="url(#d-cap)" /><rect x="86" y="74" width="48" height="16" fill="#c79a55" />
      <rect x="24" y="90" width="172" height="194" rx="20" fill="url(#d-glass)" /><rect x="38" y="122" width="144" height="144" rx="9" fill="url(#d-oud)" />
      <path d="M34 108c0-5 4-8 9-8h10v170H43c-5 0-9-3-9-8z" fill="#fff" opacity=".45" />
      <rect x="66" y="158" width="88" height="76" rx="3" fill="#f7eedd" /><text x="110" y={ar ? 209 : 202} textAnchor="middle" fontSize={ar ? 40 : 19} fontWeight="500" fill="#3a2212">{ar ? "عطر" : "Perfume"}</text>
    </svg>
  );
}

export default function Home({ lang }: { lang: "en" | "ar" }) {
  const c = COPY[lang], work = lang === "ar" ? "/ar/work/" : "/work/";
  const Part = ({ id }: { id: string }) => <header className="d-part" id={id}><h2 data-t={c.parts[id][0]}><span>{c.parts[id][0]}</span><i aria-hidden="true" /></h2><p>{c.parts[id][1]}</p></header>;
  return (
    <main className={`d ${face.variable}`} lang={c.lang} dir={c.dir} data-theme="light" suppressHydrationWarning>
      <script dangerouslySetInnerHTML={{ __html: `(function(r){var t;r.dataset.js="1";if(!matchMedia("(prefers-reduced-motion: reduce)").matches){r.dataset.live="1";try{var n=performance.getEntriesByType("navigation")[0];if(!sessionStorage.getItem("d-skip")&&(!sessionStorage.getItem("d-met")||n&&n.type==="reload"))r.dataset.intro="1";sessionStorage.setItem("d-met","1");sessionStorage.removeItem("d-skip")}catch(e){}}try{t=localStorage.getItem("d-theme")}catch(e){}r.dataset.theme=t||(matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light")})(document.currentScript.parentElement)` }} />
      <div className="d-intro" aria-hidden="true" data-nosnippet="">
        {[0, 1].map((k) => <svg key={k} viewBox="0 0 600 600" preserveAspectRatio="none">{["M0 150C160 90 300 260 560 210", "M0 250C190 330 330 170 590 290", "M0 330C150 250 330 400 520 330", "M0 430C210 500 300 330 575 400"].map((d) => <path key={d} d={d} />)}</svg>)}
        <canvas />
        {/* The graphics card prepares each kind of blur and shape once. It does that here, behind the opening, not in the middle of a scroll. */}
        <div className="d-warm">{[5, 7, 9, 10, 11].map((n) => <b key={n} style={{ filter: `blur(${n}px)` }}>Kك</b>)}<b className="d-lens">K</b><b className="w-clip">K</b><b className="w-drop">K</b></div>
      </div>
      <Top c={c} />

      <div className="d-fog" aria-hidden="true" />

      <section className="d-open" id="top">
        <div className="d-stage">
          <div className="d-hero">
            <div className="d-say">
              <h1>{c.h1}</h1>
              <p>{c.intro}</p>
              <div className="d-go"><a className="d-btn" href={MAIL}>{c.write}</a><a className="d-link" href="#work">{c.see}</a></div>
            </div>
            <Me alt={c.alt} first />
          </div>
          <div className="d-inside">
            {SCRAPS.map(([n, w, h]) => (
              <div className={`d-scrap s-${n}`} key={n} aria-hidden="true">
                <i className="is-soft" style={{ backgroundImage: `url(/home/${lang}/${n}-soft.webp)` }} /><img className="is-sharp" src={`/home/${lang}/${n}.webp`} width={w} height={h} loading="lazy" alt="" />
              </div>
            ))}
            <h2 className="t"><span>{c.get[0]}</span> <span>{c.get[1]}</span></h2>
            <p className="d-fine">{c.fine} <span className="d-toss">{c.toss}</span></p>
          </div>
        </div>
      </section>

      <nav className="d-index" id="work" aria-label={c.see}>
        <ul>{["ai", "growth", "systems", "web"].map((id) => <li key={id}><a href={`#${id}`}><b>{c.parts[id][0]}</b><span>{c.list[id]}</span></a></li>)}</ul>
      </nav>

      <Part id="ai" />
      <section className="d-sec d-broker">
        <div className="d-head"><h3 className="t f">{c.broker.h}</h3><p>{c.broker.p}</p></div>
        <div className="d-run" data-nosnippet="">
          <div className="d-pin">
            <div className="d-tabs" role="group" aria-label={c.broker.pick}>{c.broker.takes.map((t, i) => <button type="button" key={t.tab} aria-pressed={!i}>{t.tab}</button>)}</div>
            {c.broker.takes.map((t, n) => (
              <div className="d-pair" key={t.tab} data-off={n ? "1" : undefined}>
                <Said n={n} rows={t.rows} />
              </div>
            ))}
            <p className="d-next">{c.broker.next}</p>
          </div>
        </div>
        <div className="d-under"><p>{c.broker.note}</p><a className="d-link" href={`${work}minibroker-ai`}>{c.made.voice}</a></div>
      </section>

      <section className="d-sec d-flow">
        <div className="d-head"><h3 className="t f">{c.flow.h}</h3><p>{c.flow.p}</p></div>
        <form className="d-note">
          <label htmlFor="d-msg">{c.flow.label}</label>
          <textarea id="d-msg" rows={2} maxLength={180} defaultValue={c.flow.sample} spellCheck={false} />
          <button type="submit" className="d-btn">{c.flow.go}</button>
        </form>
        <table>
          <thead><tr>{c.flow.cols.map((t) => <th key={t} scope="col">{t}</th>)}</tr></thead>
          <tbody>
            {c.flow.old.map((r) => <tr key={r[0]}>{r.map((v, i) => <td key={i} data-label={c.flow.cols[i]}><bdi>{v}</bdi></td>)}</tr>)}
            <tr className="is-new">{c.flow.result.map((v, i) => <td key={i} data-label={c.flow.cols[i]}><bdi>{v}</bdi></td>)}</tr>
          </tbody>
        </table>
        <div className="d-under"><p className="d-verdict" aria-live="polite">{c.flow.ok}</p><p>{c.flow.foot}</p></div>
      </section>

      <section className="d-sec d-radar">
        <div className="d-dig">
          <div className="d-sky">
            <canvas aria-hidden="true" />
            <svg viewBox="-560 -215 1120 430" role="img" aria-label={c.radar.alt}>
              {DOTS.map((p, i) => <circle key={i} r="4.6" cx={p.x} cy={p.y} />)}
              <text className="is-num" x={lang === "ar" ? 238 : -232} y="34">115</text><text x={lang === "ar" ? -232 : 238} y="4">{c.radar.a}</text>
            </svg>
            <div className="d-alert" data-nosnippet=""><p>{c.radar.card[0]}</p><h4>{c.radar.card[1]}</h4><p>{c.radar.card[2]}</p><button type="button" className="d-btn" data-done={c.radar.card[4]}>{c.radar.card[3]}</button></div>
          </div>
          <div className="d-head"><h3 className="t">{c.radar.h}</h3><p>{c.radar.p}</p></div>
        </div>
      </section>

      <Part id="growth" />
      <section className="d-sec d-track">
        <div className="d-head"><h3 className="t f">{c.track.h}</h3><p>{c.track.p}</p></div>
        <div className="d-board" data-nosnippet="">
          <div className="d-source"><p>{c.track.shop}</p><b>31</b><button type="button" className="d-btn">{c.track.go}</button></div>
          <svg viewBox="0 0 200 400" preserveAspectRatio="none" aria-hidden="true">{[50, 150, 250, 350].map((y, i) => <g key={y} className={i === 2 ? "is-off" : ""}><path d={`M0 200C110 200 90 ${y} 200 ${y}`} /><path className="is-go" pathLength={100} d={`M0 200C110 200 90 ${y} 200 ${y}`} /></g>)}</svg>
          <ul>{c.track.names.map((n, i) => <li key={n} className={i === 2 ? "is-off" : ""}><span dir="ltr">{n}</span><b>{i === 2 ? 19 : 31}</b><button type="button">{i === 2 ? c.track.fix : c.track.cut}<span className="d-sr"> {n}</span></button></li>)}</ul>
        </div>
        <div className="d-under"><p className="d-verdict" aria-live="polite">{c.track.start}</p><p>{c.track.foot}</p></div>
      </section>

      <section className="d-sec d-audit">
        <div><h3 className="t f">{c.audit.h}</h3><p>{c.audit.p}</p><p className="d-links"><a href={`${work}store-audit-tool`}>{c.made.audit}</a></p></div>
        <div className="d-shop" data-nosnippet="">
          <div className="d-item" aria-hidden="true"><Bottle ar={lang === "ar"} /></div>
          <svg className="d-hand" viewBox="0 0 32 32" aria-hidden="true"><path d="M7 3l19 12-8.4 1.9L13.500 25z" /></svg>
          <div className="d-buy"><p className="d-cart">{c.audit.cart} <b>0</b></p><h4>{c.audit.item}</h4><button type="button" className="d-add">{c.audit.add}</button></div>
          <ol className="d-log" aria-live="polite"><li className="is-idle" aria-hidden="true">{c.audit.idle}</li>{c.audit.log.map((l) => <li key={l}>{l}</li>)}</ol>
        </div>
      </section>

      <section className="d-sec d-mail">
        <Mails alt={c.mail.alt} />
        <div className="d-head"><h3 className="t f">{c.mail.h}</h3><p>{c.mail.p}</p></div>
      </section>

      <Part id="systems" />
      <section className="d-sec d-rezgee">
        <div className="d-head"><h3 className="t f">{c.rezgee.h}</h3><p>{c.rezgee.p}</p></div>
        <div className="d-split">
          <img src="/home/rezgee-english.webp" width={1280} height={540} loading="lazy" decoding="async" alt={c.rezgee.en} />
          <div className="d-cut"><img className="is-ar" src="/home/rezgee-arabic.webp" width={1280} height={540} loading="lazy" decoding="async" alt={c.rezgee.ar} /></div>
          <i aria-hidden="true" /><input type="range" dir="ltr" min="0" max="100" defaultValue="50" aria-label={c.rezgee.range} />
        </div>
        <p className="d-links"><a href="https://rezgee.com" target="_blank" rel="noreferrer">{c.rezgee.open}</a><a href="https://github.com/kareemxamged/Rezgee" target="_blank" rel="noreferrer">{c.rezgee.code}</a><a href={`${work}rezgee`}>{c.made.rezgee}</a></p>
      </section>

      <section className="d-sec d-repo">
        <div className="d-code" data-nosnippet="">
          <Code c={c} />
        </div>
        <div className="d-head"><h3 className="t f">{c.repo.h}</h3><p>{c.repo.p}</p><p className="d-links"><a href={`${work}repopulse-ai`}>{c.made.repo}</a></p></div>
      </section>

      <section className="d-sec d-also">{c.also.map(([h, url, p]) => <div key={h}><h3>{url ? <a href={url} target="_blank" rel="noreferrer">{h}</a> : h}</h3><p>{p}</p></div>)}</section>

      <Part id="web" />
      <section className="d-works">
        <ul>
          {c.shops.list.map(([id, name, url, text, slug]) => (
            <li key={id}>
              <article className={`d-card c-${id}`}>
                <div className="d-tell"><h3>{name}</h3><p>{text}</p><div className="d-acts"><a className="d-btn" href={url} target="_blank" rel="noreferrer">{c.shops.open}<span className="d-sr"> {name}</span></a>{CASES.some((e) => e.slug === slug) ? <a className="d-link" href={work + slug}>{c.made.it}<span className="d-sr"> {name}</span></a> : null}</div></div>
                <div className="d-screens">
                  {(["wide", "tall"] as const).map((k, i) => (
                    <div className={`d-${k}`} key={k}><div><img src={`/home/web/${slug}-${k}.webp`} width={i ? 420 : 1200} height={i ? 909 : 750} loading="lazy" decoding="async" alt={`${name}, ${c.shops.on[i]}`} /><img className="is-soft" src={`/home/web/${slug}-${k}-soft.webp`} alt="" /></div></div>
                  ))}
                </div>
                <i className="d-veil" aria-hidden="true" />
              </article>
            </li>
          ))}
        </ul>
        <p className="d-more"><span>{c.shops.more}</span> <a className="d-btn" href={c.stores}>{c.shops.link}</a></p>
      </section>

      <section className="d-sec d-stuck" id="stuck">
        <div className="d-head"><h2 className="t f">{c.stuck.h}</h2><p>{c.stuck.p}</p></div>
        <div className="d-desk">
          <ul>{c.stuck.list.map(([q, m, a], i) => <li key={q}><a href={`https://wa.me/201014320839?text=${encodeURIComponent(m)}`} target="_blank" rel="noreferrer" data-msg={m} data-first={a} aria-current={i ? undefined : "true"}><span>{q}</span></a></li>)}</ul>
          <div className="d-sheet">
            <label htmlFor="d-ask">{c.stuck.label}</label>
            <textarea id="d-ask" rows={4} maxLength={600} defaultValue={c.stuck.list[0][1]} />
            <p><b>{c.stuck.first}</b> <span aria-live="polite">{c.stuck.list[0][2]}</span></p>
            <div className="d-go"><a className="d-btn" href={`https://wa.me/201014320839?text=${encodeURIComponent(c.stuck.list[0][1])}`} target="_blank" rel="noreferrer"><svg viewBox="0 0 24 24" aria-hidden="true"><path d={LOGOS.whatsapp} /></svg>{c.stuck.go}</a><a className="d-link" href={`${MAIL}?body=${encodeURIComponent(c.stuck.list[0][1])}`}>{c.stuck.mail}</a></div>
          </div>
        </div>
      </section>

      <section className="d-sec d-how" id="how">
        <h2 className="d-sr">{c.how}</h2>
        <ol>{c.habits.map(([a, b], i) => <li key={a} className={i ? "" : "is-now"}><h3>{a}</h3><p>{b}</p></li>)}</ol>
      </section>

      <section className="d-sec d-hire" id="hire">
        <div><h2 className="t f">{c.hire.h}</h2><div className="d-go"><a className="d-btn" href={`${MAIL}?subject=Your%20CV`}>{c.cv}</a><a className="d-link" href={lang === "ar" ? "/ar/about" : "/about"}>{c.about}</a></div><Social wa={c.wa} /></div>
        <dl>
          {c.hire.rows.map(([k, v]) => <div className="f" key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
          <div className="f"><dt>{c.facts.degree[0]}</dt><dd>{c.facts.degree[1]}</dd></div>
          <div className="f"><dt>{c.facts.certs}</dt><dd><a href="https://www.coursera.org/account/accomplishments/verify/PWCRI9JRJGKV" target="_blank" rel="noreferrer">{c.facts.list[0]}</a><a href="https://www.coursera.org/account/accomplishments/verify/1M7O1FYHXUD4" target="_blank" rel="noreferrer">{c.facts.list[1]}</a><a href="/certificates/mcit_react_cert.pdf">{c.facts.list[2]}</a></dd></div>
        </dl>
      </section>

      <section className="d-end" id="write">
        <div className="d-stage">
          <div className="d-chart"><h2>{c.chart}</h2><div dir="ltr">{CHART.map((r, i) => <p key={i} style={{ ["--r" as string]: i }}>{r.map((t) => <span key={t}>{t} </span>)}</p>)}</div></div>
          <div className="d-contact">
            <div className="d-say">
              <h2>{c.end}</h2>
              <p>{c.endp}</p>
              <div className="d-go"><a className="d-btn" href={MAIL} dir="ltr">kareem@kareemamgad.com</a><a className="d-link" href={`${MAIL}?subject=Your%20CV`}>{c.cv}</a></div>
              <Social wa={c.wa} />
            </div>
            <Me alt="" />
          </div>
        </div>
      </section>
      <Live t={{ dark: c.dark, light: c.light, modes: c.modes, flow: { ok: c.flow.ok, miss: c.flow.miss, empty: c.flow.empty }, track: c.track, add: c.audit.add, fix: c.audit.fix, ar: lang === "ar" }} />
    </main>
  );
}
