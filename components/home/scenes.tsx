import { Readex_Pro } from "next/font/google";
import type { Copy } from "./copy";
import { LOGOS } from "./logos";
import { PATHS } from "./name-data";
import { lens, path } from "./shape";

// Pieces of the home page that the project pages show too.
export const face = Readex_Pro({ subsets: ["latin", "arabic"], variable: "--face", display: "swap" });
export const MAIL = "mailto:kareem@kareemamgad.com";

// What the broker says. A number points at the row that part of the sentence fills.
const VOICE: [string, number?][][] = [
  [["لسه قافل مع"], ["أستاذ خالد،", 0], ["محتاج"], ["شقة 3 أوض", 1], ["في"], ["التجمع الخامس،", 2], ["ميزانيته"], ["8 مليون كاش،", 3], ["ومش عايز"], ["دور أرضي.", 4], ["هنعاين يوم"], ["الخميس.", 5]],
  [["توني مكلّم"], ["أبو فهد،", 0], ["يبغى"], ["فيلا 5 غرف", 1], ["في"], ["النرجس بالرياض،", 2], ["ميزانيته"], ["3 مليون ريال كاش،", 3], ["ويبغاها"], ["جاهزة.", 4], ["موعدنا"], ["الأحد.", 5]],
];
const REPLIED = new Set([1, 4, 8, 11, 13, 17, 20, 22, 26, 29, 31, 35, 38]);
const BARS = Array.from({ length: 44 }, (_, i) => Math.round(10 + 78 * Math.abs(Math.sin(i * 0.9) * Math.cos(i * 0.31 + 1))));

/* eslint-disable @next/next/no-img-element */
function Glasses() {
  return (
    <svg viewBox="296 358 408 146" aria-hidden="true">
      <path className="g-lens" d={path("l")} /><path className="g-lens" d={path("r")} />
      <path className="g-rim" d={path("l", 3)} /><path className="g-rim" d={path("r", 3)} />
      <path className="g-rim" d="M471 402Q496 388 521 398M327 398L300 406M664 382L700 384" />
    </svg>
  );
}

/** His photo. The eyes are their own layer, so a lens can be looked through. */
export function Me({ alt, late, first }: { alt: string; late?: boolean; first?: boolean }) {
  return (
    <div className="d-me">
      <img src="/home/kareem-amged.webp" width={1024} height={912} loading={late ? "lazy" : undefined} fetchPriority={first ? "high" : undefined} alt={alt} />
      {(["l", "r"] as const).map((s) => {
        const [x, y] = lens[s].c.map((c) => Math.round(c) - 80);
        return (
          <span className={`d-eye is-${s}`} key={s} aria-hidden="true" style={{ left: `${x / 10.24}%`, top: `${y / 9.12}%` }}>
            <img src={`/home/eye-${s}.webp`} width={160} height={160} loading={late ? "lazy" : undefined} alt="" />
            <svg viewBox={`${x} ${y} 160 160`}><path d={path(s, 1)} /></svg>
          </span>
        );
      })}
    </div>
  );
}

export function Social({ wa, code = true }: { wa: string; code?: boolean }) {
  const all = [["whatsapp", wa, "https://wa.me/201014320839"], ["linkedin", "LinkedIn", "https://linkedin.com/in/kareemamged"], ["github", "GitHub", "https://github.com/kareemxamged"]] as const;
  return <ul className="d-social">{all.filter(([id]) => code || id !== "github").map(([id, name, url]) => <li key={id}><a href={url} target="_blank" rel="me noreferrer" aria-label={name} title={name}><svg viewBox="0 0 24 24" aria-hidden="true"><path d={LOGOS[id]} /></svg></a></li>)}</ul>;
}

/** The glass bar. `away` is set on every page but the home page: the address of the same page in the other language. */
export function Top({ c, away }: { c: Pick<Copy, "lang" | "home" | "main" | "nav" | "other" | "modes" | "dark">; away?: string }) {
  const [mx0, my0, mx1, my1] = PATHS.markBox, home = c.lang === "ar" ? "/ar" : "/";
  return (
    <header className="d-top">
      <a href={away ? home : "#top"} className="d-mark d-glass" aria-label={c.home}><svg viewBox={`${mx0} ${-my1} ${mx1 - mx0} ${my1 - my0}`} aria-hidden="true"><path fillRule="evenodd" d={PATHS.mark} /></svg></a>
      <nav className="d-glass" aria-label={c.main}>{away ? null : <i className="d-drop" aria-hidden="true" />}{c.nav.map(([h, t], i) => <a href={away ? home + h : h} key={h} style={{ "--i": i } as React.CSSProperties}>{t}</a>)}</nav>
      <div className="d-tools d-glass">
      <a className="d-lang" href={away ?? c.other.href} lang={c.other.lang} hrefLang={c.other.lang} aria-label={`${c.other.label} ${c.lang === "ar" ? "EN" : "ع"}`} title={c.other.label}>{c.lang === "ar" ? <><b aria-hidden="true">EN</b><b className="is-ar" aria-hidden="true">ع</b></> : <><b className="is-ar" aria-hidden="true">ع</b><b aria-hidden="true">EN</b></>}</a>
      <button type="button" className="d-toggle" aria-label={c.modes[0]}><Glasses /><span>{c.dark}</span></button>
      </div>
    </header>
  );
}

/** The sentence the broker says, and the card it fills. */
export function Said({ n, rows }: { n: number; rows: string[][] }) {
  return (
    <>
      <div className="d-lens is-in" dir="rtl" lang="ar">
        <div className="d-wave" aria-hidden="true">{[0, 1].map((k) => <svg key={k} viewBox="0 0 440 100" preserveAspectRatio="none"><path d={BARS.map((h, i) => `M${i * 10 + 5} ${50 - h / 2}v${h}`).join("")} /></svg>)}</div>
        <p>{VOICE[n].flatMap(([v, row], i) => (row === undefined ? v.split(" ") : [v]).map((w, j) => <span key={`${i}-${j}`} data-row={row}>{w} </span>))}</p>
      </div>
      <i className="d-bridge" aria-hidden="true" />
      <dl className="d-lens is-out">{rows.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
    </>
  );
}

/** 81 green marks under a piece of code whose key is hidden. */
export function Code({ c }: { c: Copy }) {
  return (
    <>
      <pre dir="ltr" lang="en" role="group" aria-label={c.repo.code}><code><span>{`const store = connect({`}</span><span>{`  region: "eu-west",`}</span><span>{`  key: `}<b><i>{`"example-key-9f27c1e4"`}</i><em>{`"${c.repo.hidden}"`}</em></b>,</span><span>{`});`}</span><span>{`await store.orders.list();`}</span></code></pre>
      <div className="d-tests" role="img" aria-label={c.repo.tests}>{Array.from({ length: 81 }, (_, i) => <i key={i} style={{ ["--i" as string]: i }} />)}</div>
    </>
  );
}

/** Forty envelopes. Thirteen came back open. */
export function Mails({ alt }: { alt: string }) {
  return (
    <div className="d-mails" role="img" aria-label={alt}>
      {Array.from({ length: 40 }, (_, i) => REPLIED.has(i)
        ? <svg key={i} className="is-back" viewBox="0 0 60 60" style={{ ["--i" as string]: [...REPLIED].indexOf(i), ["--c" as string]: i % 8, ["--r" as string]: i >> 3 }}><path className="e-in" d="M5 27L30 8l25 19v27H5z" /><path className="e-let" d="M12 12h36v32H12z" /><path className="e-ln" d="M19 21h22M19 28h14" /><path className="e-fr" d="M5 27l25 16 25-16v27H5z" /><g className="e-shut"><path className="e-box" d="M5 20h50v34H5z" /><path className="e-ln" d="M5 20l25 19 25-19" /></g></svg>
        : <svg key={i} viewBox="0 0 60 60" style={{ ["--c" as string]: i % 8, ["--r" as string]: i >> 3 }}><path className="e-box" d="M5 20h50v34H5z" /><path className="e-ln" d="M5 20l25 19 25-19" /></svg>)}
    </div>
  );
}
