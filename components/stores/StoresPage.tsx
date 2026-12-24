import Link from "next/link";
import { preload } from "react-dom";
import {
  Activity,
  Check,
  Crosshair,
  Gauge,
  Languages,
  LayoutTemplate,
  Mail,
  Megaphone,
  MessageCircle,
  ShieldCheck,
  Smartphone,
  Wrench,
  X,
  ChevronDown,
} from "lucide-react";
import { CONTACT, copy, whatsappHref, type Lang } from "./copy";
import { HeroJourneyPhone } from "./HeroJourneyPhone";
import { ProblemGallery } from "./ProblemGallery";
import { ProjectShowcase } from "./ProjectShowcase";
import { HtmlLangSync, StickyCta } from "./client-bits";

const STATION_ICONS = [Megaphone, Smartphone, Activity];
const SERVICE_ICONS = { design: LayoutTemplate, speed: Gauge, tracking: Crosshair, fixes: Wrench } as const;

const focusRing = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400";

function SectionHead({ title, intro, id }: { title: string; intro?: string; id?: string }) {
  return (
    <div className="max-w-2xl">
      <h2 id={id} className="text-[1.75rem] font-bold leading-snug tracking-tight text-white sm:text-4xl sm:leading-tight">
        {title}
      </h2>
      {intro && <p className="mt-4 text-base leading-[1.9] text-zinc-400 sm:text-[17px]">{intro}</p>}
    </div>
  );
}

export function StoresPage({ lang }: { lang: Lang }) {
  const t = copy[lang];
  const isAr = lang === "ar";
  const dir = isAr ? "rtl" : "ltr";
  const wa = whatsappHref(lang);

  // Preload the two weights the first screen uses, in the page's main script.
  const subset = isAr ? "arabic" : "latin";
  for (const w of [400, 700]) {
    preload(`/stores/fonts/plex-arabic-${subset}-${w}.woff2`, { as: "font", type: "font/woff2", crossOrigin: "anonymous" });
  }

  return (
    <div lang={lang} dir={dir} className="min-h-[100dvh] bg-[#09090b] bg-grid-subtle pb-24 text-zinc-100 sm:pb-0">
      <HtmlLangSync lang={lang} dir={dir} />

      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-zinc-800/70 bg-[#09090b]/85 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
          <Link href="/" className={`flex min-w-0 items-center gap-2 rounded text-sm ${focusRing}`}>
            <span className="h-2 w-2 shrink-0 rounded-full bg-emerald-400" />
            <span className="truncate font-semibold text-zinc-100">{t.nav.brand}</span>
            <span className="text-zinc-600">/</span>
            <span className="text-zinc-400">{t.nav.section}</span>
          </Link>

          <nav aria-label={t.nav.section} className="hidden items-center gap-7 text-sm text-zinc-400 lg:flex">
            {t.nav.links.map((l) => (
              <a key={l.href} href={l.href} className={`rounded transition-colors hover:text-zinc-100 ${focusRing}`}>
                {l.label}
              </a>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <Link
              href={t.nav.switchHref}
              hrefLang={t.nav.switchLang}
              lang={t.nav.switchLang}
              className={`inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-zinc-800 px-2.5 text-xs text-zinc-300 transition-colors hover:border-zinc-700 hover:text-white ${focusRing}`}
            >
              <Languages className="h-3.5 w-3.5 text-zinc-500" />
              {t.nav.switchLabel}
            </Link>
            <a
              href={wa}
              target="_blank"
              rel="noopener noreferrer"
              className={`hidden min-h-9 items-center gap-1.5 rounded-lg bg-emerald-500 px-3 text-xs font-bold text-zinc-950 transition-colors hover:bg-emerald-400 sm:inline-flex ${focusRing}`}
            >
              <MessageCircle className="h-4 w-4" />
              {t.nav.whatsapp}
            </a>
          </div>
        </div>
      </header>

      <main>
        {/* 1. Hero */}
        <section className="relative overflow-hidden">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 top-0 h-[560px] bg-[radial-gradient(ellipse_at_top,rgba(16,185,129,0.11),transparent_62%)]"
          />
          <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-4 pb-20 pt-12 sm:px-6 sm:pt-16 lg:grid-cols-12 lg:gap-6 lg:pb-28 lg:pt-20">
            <div className="lg:col-span-7">
              <p className="text-sm leading-7 text-emerald-300/90">{t.hero.kicker}</p>
              <h1
                className={`mt-4 text-[2rem] font-bold tracking-tight text-white sm:text-5xl lg:text-[3.3rem] ${
                  isAr ? "leading-[1.35] sm:leading-[1.3]" : "leading-[1.12]"
                }`}
              >
                {t.hero.title}
              </h1>
              <p className="mt-6 max-w-[36rem] text-base leading-[1.95] text-zinc-300 sm:text-lg">{t.hero.sub}</p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <a
                  href={wa}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-emerald-500 px-6 text-[15px] font-bold text-zinc-950 transition-colors hover:bg-emerald-400 ${focusRing}`}
                >
                  <MessageCircle className="h-5 w-5" />
                  {t.hero.primary}
                </a>
                <a
                  href="#examples"
                  className={`inline-flex min-h-12 items-center justify-center rounded-xl border border-zinc-700 bg-zinc-900/60 px-6 text-[15px] font-semibold text-zinc-100 transition-colors hover:border-zinc-500 ${focusRing}`}
                >
                  {t.hero.secondary}
                </a>
              </div>
              <p className="mt-5 flex items-center gap-2 text-sm text-zinc-400">
                <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-500/70" />
                {t.hero.note}
              </p>
            </div>
            <div className="lg:col-span-5">
              <HeroJourneyPhone lang={lang} />
            </div>
          </div>
        </section>

        {/* 2. What we check: the ad journey */}
        <section id="journey" aria-labelledby="journey-title" className="scroll-mt-16 border-t border-zinc-800/60">
          <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24">
            <SectionHead id="journey-title" title={t.journey.title} intro={t.journey.intro} />
            <ol className="mt-14 grid gap-12 lg:grid-cols-3 lg:gap-0">
              {t.journey.stations.map((s, i) => {
                const Icon = STATION_ICONS[i];
                const last = i === t.journey.stations.length - 1;
                return (
                  <li key={s.name} className="lg:pe-10">
                    <div className="flex items-center gap-4">
                      <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl border border-zinc-800 bg-[#0d0d10] text-emerald-400">
                        <Icon className="h-6 w-6" />
                      </span>
                      <h3 className="text-xl font-bold text-white">{s.name}</h3>
                      {!last && (
                        <span aria-hidden className="hidden h-px flex-1 bg-linear-to-l from-zinc-700 to-transparent ltr:bg-linear-to-r lg:block" />
                      )}
                    </div>
                    <p className="mt-5 text-[17px] leading-8 text-zinc-200">{s.question}</p>
                    <ul className="mt-4 space-y-3">
                      {s.items.map((it) => (
                        <li key={it} className="flex gap-2.5 text-[15px] leading-7 text-zinc-400">
                          <Check className="mt-1.5 h-4 w-4 shrink-0 text-emerald-500/80" />
                          {it}
                        </li>
                      ))}
                    </ul>
                    {s.note && (
                      <p className="mt-5 rounded-xl border border-amber-500/20 bg-amber-500/[0.05] p-3.5 text-sm leading-7 text-amber-100/80">
                        {s.note}
                      </p>
                    )}
                  </li>
                );
              })}
            </ol>
            <p className="mt-14 border-t border-zinc-800/60 pt-6 text-sm leading-7 text-zinc-400">{t.journey.sources}</p>
          </div>
        </section>

        {/* 3. Services */}
        <section id="services" aria-labelledby="services-title" className="scroll-mt-16 border-t border-zinc-800/60">
          <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24">
            <SectionHead id="services-title" title={t.services.title} intro={t.services.intro} />
            <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-800 sm:grid-cols-2">
              {t.services.items.map((s) => {
                const Icon = SERVICE_ICONS[s.key as keyof typeof SERVICE_ICONS];
                return (
                  <div key={s.key} className="bg-[#0b0b0d] p-6 sm:p-8">
                    <Icon className="h-6 w-6 text-emerald-400" />
                    <h3 className="mt-5 text-lg font-bold text-white">{s.title}</h3>
                    <p className="mt-2 text-[15px] leading-7 text-zinc-400">{s.desc}</p>
                    <ul className="mt-5 flex flex-wrap gap-1.5">
                      {s.tags.map((tag) => (
                        <li key={tag} className="rounded-md border border-zinc-800 px-2 py-0.5 text-xs text-zinc-400">
                          {tag}
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 4. Real examples */}
        <section id="examples" aria-labelledby="examples-title" className="scroll-mt-16 border-t border-zinc-800/60">
          <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24">
            <SectionHead id="examples-title" title={t.examples.title} intro={t.examples.intro} />
            <div className="mt-12">
              <ProblemGallery lang={lang} />
            </div>
          </div>
        </section>

        {/* 5. Design work */}
        <section id="design" aria-labelledby="design-title" className="scroll-mt-16 border-t border-zinc-800/60">
          <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24">
            <SectionHead id="design-title" title={t.design.title} intro={t.design.intro} />
            <div className="mt-14 space-y-24">
              {t.design.projects.map((p, i) => (
                <ProjectShowcase key={p.key} project={p} lang={lang} flip={i % 2 === 1} />
              ))}
            </div>
          </div>
        </section>

        {/* 6. Method */}
        <section id="method" aria-labelledby="method-title" className="scroll-mt-16 border-t border-zinc-800/60">
          <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24">
            <SectionHead id="method-title" title={t.method.title} />
            <ol className="mt-12 grid gap-10 sm:grid-cols-2 sm:gap-x-8 lg:grid-cols-4">
              {t.method.steps.map((s, i) => (
                <li key={s.title} className="border-t border-zinc-700 pt-5">
                  <span className="font-mono text-3xl font-semibold text-emerald-400">{i + 1}</span>
                  <h3 className="mt-3 text-lg font-bold text-white">{s.title}</h3>
                  <p className="mt-2 text-[15px] leading-7 text-zinc-400">{s.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* 7 + 8. What we don't do, and FAQ */}
        <section aria-label={`${t.dont.title}, ${t.faq.title}`} className="border-t border-zinc-800/60">
          <div className="mx-auto grid max-w-6xl gap-16 px-4 py-20 sm:px-6 sm:py-24 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <h2 className="text-[1.75rem] font-bold leading-snug text-white sm:text-3xl">{t.dont.title}</h2>
              <ul className="mt-8 space-y-4">
                {t.dont.items.map((it) => (
                  <li key={it} className="flex gap-3 text-[15px] leading-7 text-zinc-300">
                    <span className="mt-1 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-rose-500/10 text-rose-400">
                      <X className="h-3 w-3" strokeWidth={3} />
                    </span>
                    {it}
                  </li>
                ))}
              </ul>
            </div>

            <div id="faq" className="scroll-mt-20 lg:col-span-7">
              <h2 className="text-[1.75rem] font-bold leading-snug text-white sm:text-3xl">{t.faq.title}</h2>
              <div className="mt-6 divide-y divide-zinc-800 border-y border-zinc-800">
                {t.faq.items.map((f) => (
                  <details key={f.q} className="st-faq group">
                    <summary
                      className={`flex cursor-pointer items-center justify-between gap-4 rounded py-4 text-[16px] font-semibold text-zinc-100 hover:text-white ${focusRing}`}
                    >
                      {f.q}
                      <ChevronDown className="st-chevron h-4 w-4 shrink-0 text-zinc-500 transition-transform duration-200" />
                    </summary>
                    <p className="pb-5 pe-8 text-[15px] leading-[1.9] text-zinc-400">{f.a}</p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 9. Contact */}
        <section id="contact" aria-labelledby="contact-title" className="scroll-mt-16">
          <div className="mx-auto max-w-6xl px-4 pb-20 sm:px-6 sm:pb-24">
          <div className="relative overflow-hidden rounded-3xl border border-emerald-500/20 bg-[#0b0d0c] px-6 py-12 sm:px-12 sm:py-16">
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(16,185,129,0.14),transparent_65%)]"
            />
            <div className="relative max-w-2xl">
              <h2 id="contact-title" className="text-[1.75rem] font-bold leading-snug text-white sm:text-4xl sm:leading-tight">
                {t.cta.title}
              </h2>
              <p className="mt-4 text-base leading-[1.9] text-zinc-300 sm:text-[17px]">{t.cta.body}</p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <a
                  href={wa}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-emerald-500 px-6 text-[15px] font-bold text-zinc-950 transition-colors hover:bg-emerald-400 ${focusRing}`}
                >
                  <MessageCircle className="h-5 w-5" />
                  {t.cta.whatsapp}
                </a>
                <a
                  href={`mailto:${CONTACT.email}`}
                  className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-zinc-700 px-5 text-[15px] text-zinc-200 transition-colors hover:border-zinc-500 ${focusRing}`}
                >
                  <Mail className="h-4 w-4 text-zinc-400" />
                  <span className="sr-only">{t.cta.emailLabel}: </span>
                  <span dir="ltr">{CONTACT.email}</span>
                </a>
              </div>
              <p className="mt-4 text-sm text-zinc-400">
                {t.nav.whatsapp}: <span dir="ltr">{CONTACT.whatsappDisplay}</span>
              </p>
            </div>
            <p className="relative mt-12 max-w-2xl border-t border-zinc-800 pt-6 text-[15px] leading-[1.9] text-zinc-400">{t.cta.about}</p>
          </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-zinc-800/60">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-6 text-sm text-zinc-400 sm:px-6">
          <span>© 2026 {t.footer.rights}</span>
          <Link href="/" className={`rounded hover:text-zinc-300 ${focusRing}`}>
            {t.footer.main}: <span dir="ltr">kareemamgad.com</span>
          </Link>
        </div>
      </footer>

      <StickyCta href={wa} label={t.sticky} />
    </div>
  );
}
