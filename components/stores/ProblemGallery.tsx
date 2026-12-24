"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { Camera, CircleCheck, PenLine } from "lucide-react";
import { copy, type ExampleId, type Lang } from "./copy";
import { PhoneFrame } from "./phone";
import { ExampleScene } from "./scenes";
import { useInView } from "./useReducedMotion";

const ORDER: ExampleId[] = ["ad404", "sizes", "rawkey", "whatsapp", "shift"];
const REAL: Partial<Record<ExampleId, boolean>> = { rawkey: true };

export function ProblemGallery({ lang }: { lang: Lang }) {
  const t = copy[lang].examples;
  const [selected, setSelected] = useState<ExampleId>("ad404");
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const stageRef = useRef<HTMLDivElement>(null);
  const inView = useInView(stageRef, 0.15);
  const item = t.items[selected];
  const isReal = Boolean(REAL[selected]);

  const select = (id: ExampleId, focus = false) => {
    setSelected(id);
    if (focus) tabRefs.current[id]?.focus();
  };

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const i = ORDER.indexOf(selected);
    const rtl = lang === "ar";
    let next = -1;
    if (e.key === "ArrowDown" || e.key === (rtl ? "ArrowLeft" : "ArrowRight")) next = (i + 1) % ORDER.length;
    if (e.key === "ArrowUp" || e.key === (rtl ? "ArrowRight" : "ArrowLeft")) next = (i - 1 + ORDER.length) % ORDER.length;
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = ORDER.length - 1;
    if (next >= 0) {
      e.preventDefault();
      select(ORDER[next], true);
    }
  };

  return (
    <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
      {/* Example picker: a chip rail on small screens, a list on large screens */}
      <div
        role="tablist"
        aria-label={t.listLabel}
        onKeyDown={onKeyDown}
        className="st-rail -mx-4 flex snap-x gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 lg:col-span-4 lg:flex-col lg:flex-nowrap lg:gap-1.5"
      >
        {ORDER.map((id) => {
          const active = id === selected;
          const ex = t.items[id];
          return (
            <button
              key={id}
              ref={(el) => {
                tabRefs.current[id] = el;
              }}
              role="tab"
              id={`ex-tab-${id}`}
              aria-selected={active}
              aria-controls="ex-panel"
              tabIndex={active ? 0 : -1}
              onClick={() => select(id)}
              className={`group shrink-0 snap-start rounded-xl border text-start transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400 lg:w-full lg:border-s-2 lg:px-4 lg:py-3.5 ${
                active
                  ? "border-emerald-500/40 bg-emerald-500/[0.07] lg:border-y-transparent lg:border-e-transparent lg:border-s-emerald-400 lg:bg-zinc-900/70"
                  : "border-zinc-800 bg-zinc-950/40 hover:border-zinc-700 lg:border-transparent lg:hover:border-transparent lg:hover:bg-zinc-900/40"
              } px-3.5 py-2`}
            >
              <span className={`hidden text-xs lg:block ${active ? "text-emerald-300/90" : "text-zinc-400"}`}>{ex.niche}</span>
              <span
                className={`block whitespace-nowrap text-sm font-semibold lg:mt-0.5 lg:whitespace-normal lg:text-[15px] ${
                  active ? "text-white" : "text-zinc-400 group-hover:text-zinc-200"
                }`}
              >
                {ex.title}
              </span>
            </button>
          );
        })}
      </div>

      {/* Selected example */}
      <div
        role="tabpanel"
        id="ex-panel"
        aria-labelledby={`ex-tab-${selected}`}
        className="grid items-center gap-8 sm:grid-cols-[auto_1fr] sm:gap-10 lg:col-span-8"
      >
        <div ref={stageRef} className="relative mx-auto">
          <div aria-hidden className="pointer-events-none absolute inset-0 -z-0 m-auto h-56 w-56 rounded-full bg-rose-500/10 blur-[80px]" />
          <div className="relative w-[228px] sm:w-[248px]">
            <PhoneFrame>
              <div key={selected} className="st-fade-in absolute inset-0">
                <ExampleScene id={selected} paused={!inView} rawAlt={`${item.title}. ${t.typeReal}`} />
              </div>
            </PhoneFrame>
          </div>
        </div>

        <div key={selected} className="st-fade-in min-w-0">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs ${
              isReal ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-300" : "border-zinc-700 bg-zinc-900 text-zinc-300"
            }`}
          >
            {isReal ? <Camera className="h-3.5 w-3.5" /> : <PenLine className="h-3.5 w-3.5" />}
            {isReal ? t.typeReal : t.typeIllustration}
          </span>
          <p className="mt-4 text-sm text-zinc-400">{item.niche}</p>
          <h3 className="mt-1 text-2xl font-bold leading-snug text-white">{item.title}</h3>

          <dl className="mt-6 space-y-5">
            <div>
              <dt className="text-sm font-semibold text-rose-300/90">{t.whatLabel}</dt>
              <dd className="mt-1.5 max-w-[34rem] leading-[1.85] text-zinc-300">{item.what}</dd>
            </div>
            <div>
              <dt className="flex items-center gap-1.5 text-sm font-semibold text-emerald-300/90">
                <CircleCheck className="h-4 w-4" />
                {t.fixLabel}
              </dt>
              <dd className="mt-1.5 max-w-[34rem] leading-[1.85] text-zinc-300">{item.fix}</dd>
            </div>
          </dl>

          {item.metric && (
            <p className="mt-6 max-w-[34rem] rounded-lg border border-zinc-800 bg-zinc-950/60 px-3.5 py-2.5 text-sm leading-7 text-zinc-400">
              {item.metric}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
