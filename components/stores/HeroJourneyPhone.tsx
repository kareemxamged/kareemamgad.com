"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Lock } from "lucide-react";
import { copy, type Lang } from "./copy";
import { FeedAd, PhoneFrame, ProductArt, StatusBar, StoreHeader, WhatsAppBubble } from "./phone";
import { usePrefersReducedMotion } from "./useReducedMotion";

// Step timeline (ms from loop start):
// 0 ad, 1 tap, 2 page loading, 3 page ready, 4..7 the four checks pass.
const TIMELINE = [0, 1300, 1900, 2700, 3300, 3900, 4500, 5100];
const LOOP_MS = 9000;
const LAST = TIMELINE.length - 1;

export function HeroJourneyPhone({ lang }: { lang: Lang }) {
  const t = copy[lang].phone;
  const reduced = usePrefersReducedMotion();
  const [step, setStep] = useState(0);
  const [inView, setInView] = useState(true);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = rootRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.2 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (reduced) {
      setStep(LAST);
      return;
    }
    if (!inView) return;
    const wait = step >= LAST ? LOOP_MS - TIMELINE[LAST] : TIMELINE[step + 1] - TIMELINE[step];
    const id = window.setTimeout(() => setStep((s) => (s >= LAST ? 0 : s + 1)), wait);
    return () => window.clearTimeout(id);
  }, [step, inView, reduced]);

  const screen = step < 2 ? "ad" : step === 2 ? "loading" : "page";

  return (
    <div ref={rootRef} className="relative mx-auto w-full max-w-[400px] sm:max-w-[480px] lg:max-w-none">
      <div aria-hidden className="pointer-events-none absolute left-1/2 top-1/3 h-72 w-72 -translate-x-1/2 rounded-full bg-emerald-500/15 blur-[90px]" />

      <div className="relative mx-auto w-[236px] sm:ml-auto sm:mr-6 sm:w-[262px] lg:mr-0" aria-hidden>
        <PhoneFrame>
          <StatusBar />
          <div key={screen} className="st-fade-in absolute inset-x-0 bottom-0 top-9 bg-white">
            {screen === "ad" && (
              <div className="pt-1">
                <FeedAd
                  art="bottle"
                  store="متجرك"
                  sponsored="إعلان ممول"
                  caption="تشكيلة الموسم وصلت. التوصيل خلال يومين."
                  cta="تسوق الآن"
                  tapClassName={step === 1 ? "opacity-100 scale-125 transition duration-300" : "opacity-0"}
                />
              </div>
            )}

            {screen === "loading" && (
              <div className="pt-1">
                <PageUrl />
                <div className="mx-3 mt-2 h-0.5 overflow-hidden rounded-full bg-zinc-100">
                  <div className="h-full w-2/3 bg-sky-500" />
                </div>
                <div className="mt-3 px-3">
                  <div className="st-skeleton aspect-square rounded-lg" />
                  <div className="st-skeleton mt-3 h-3 w-2/3 rounded" />
                  <div className="st-skeleton mt-2 h-2.5 w-1/3 rounded" />
                </div>
              </div>
            )}

            {screen === "page" && (
              <div className="pt-1">
                <PageUrl />
                <div className="mt-1.5">
                  <StoreHeader />
                </div>
                <div className="mx-3 mt-2 aspect-[1/0.92] overflow-hidden rounded-lg">
                  <ProductArt variant="bottle" />
                </div>
                <div className="px-3 pt-2.5">
                  <div className="text-[12px] font-bold">عطر تشكيلة الموسم</div>
                  <div className="mt-2 flex gap-1.5">
                    {["50 مل", "100 مل"].map((s, i) => (
                      <span
                        key={s}
                        className={`rounded-md border px-2 py-1 text-[10px] font-semibold ${
                          i === 1 ? "border-zinc-900" : "border-zinc-300"
                        }`}
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="absolute inset-x-3 bottom-5 flex items-center gap-2">
                  <WhatsAppBubble className="h-9 w-9 shrink-0" />
                  <span className="grid h-9 flex-1 place-items-center rounded-lg bg-zinc-900 text-[11px] font-bold text-white">
                    أضف للسلة
                  </span>
                </div>
              </div>
            )}
          </div>
        </PhoneFrame>
      </div>

      {/* The check list. Physical left in both languages, so it never covers the Arabic text inside the phone. */}
      <div className="relative z-10 mx-auto -mt-4 w-[88%] max-w-[300px] rounded-2xl border border-zinc-800 bg-[#0d0d10]/95 p-4 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.9)] backdrop-blur sm:absolute sm:bottom-[22%] sm:left-0 sm:mt-0 sm:w-[244px] sm:max-w-none lg:left-[-2rem]">
        <div className="flex items-center gap-2 text-[13px] font-semibold text-zinc-200">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60 motion-safe:animate-ping" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
          </span>
          {t.checksTitle}
        </div>
        <ul className="mt-3 space-y-2.5">
          {t.checks.map((label, i) => {
            const done = step >= 4 + i;
            return (
              <li key={label} className="flex items-center gap-2.5 text-[13px]">
                <span
                  className={`grid h-5 w-5 shrink-0 place-items-center rounded-full border transition-colors duration-300 ${
                    done ? "border-emerald-400 bg-emerald-400 text-zinc-950" : "border-zinc-700 bg-transparent text-transparent"
                  }`}
                >
                  <Check className="h-3 w-3" strokeWidth={3} />
                </span>
                <span className={`transition-colors duration-300 ${done ? "text-zinc-100" : "text-zinc-500"}`}>{label}</span>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}

function PageUrl() {
  return (
    <div className="mx-3 flex h-7 items-center justify-center gap-1 rounded-full bg-zinc-100 px-3 text-[9.5px] text-zinc-500">
      <Lock className="h-2.5 w-2.5 shrink-0" />
      <span dir="ltr" className="truncate">yourstore.com/products/season-oud</span>
    </div>
  );
}

