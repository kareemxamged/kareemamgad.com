"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpLeft, ArrowUpRight } from "lucide-react";
import { copy, type Lang } from "./copy";
import { PhoneFrame } from "./phone";

type Project = (typeof copy)["ar"]["design"]["projects"][number];

export function ProjectShowcase({ project, lang, flip }: { project: Project; lang: Lang; flip?: boolean }) {
  const t = copy[lang].design;
  const [index, setIndex] = useState(0);
  const variant = project.variants[index];
  const Arrow = lang === "ar" ? ArrowUpLeft : ArrowUpRight;

  return (
    <article className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
      <div className={`lg:col-span-7 ${flip ? "lg:order-last" : ""}`}>
        <div className="relative pb-10 sm:pb-14">
          {/* Browser window with the desktop screenshot */}
          <div className="overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900 shadow-[0_40px_80px_-40px_rgba(0,0,0,0.9)]">
            <div className="flex h-8 items-center gap-3 border-b border-zinc-800 px-3" dir="ltr">
              <span className="flex gap-1.5" aria-hidden>
                <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
                <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
                <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
              </span>
              <span className="mx-auto truncate rounded-md bg-zinc-950/70 px-3 py-0.5 font-mono text-[11px] text-zinc-500">
                {variant.domain}
              </span>
              <span className="w-[42px]" aria-hidden />
            </div>
            <Image
              key={variant.desktop}
              src={variant.desktop}
              alt={`${project.name}, ${variant.label}: ${t.viewDesktop}`}
              width={1200}
              height={750}
              sizes="(min-width: 1024px) 640px, 100vw"
              className="st-fade-in block h-auto w-full"
            />
          </div>
          {/* Phone with the mobile screenshot */}
          <div className="absolute bottom-0 end-3 w-[24%] min-w-[92px] max-w-[150px] sm:end-6">
            <PhoneFrame size="sm">
              <Image
                key={variant.mobile}
                src={variant.mobile}
                alt={`${project.name}, ${variant.label}: ${t.viewMobile}`}
                fill
                sizes="150px"
                className="st-fade-in object-cover object-top"
              />
            </PhoneFrame>
          </div>
        </div>

        {project.variants.length > 1 && (
          <div role="group" aria-label={project.name} className="mt-2 inline-flex rounded-full border border-zinc-800 bg-zinc-950/60 p-1">
            {project.variants.map((v, i) => (
              <button
                key={v.label}
                type="button"
                aria-pressed={i === index}
                onClick={() => setIndex(i)}
                className={`rounded-full px-4 py-1.5 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400 ${
                  i === index ? "bg-zinc-100 font-semibold text-zinc-950" : "text-zinc-400 hover:text-zinc-200"
                }`}
              >
                {v.label}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="lg:col-span-5">
        <span
          className={`inline-flex items-center gap-2 rounded-full border px-2.5 py-1 text-xs ${
            project.live ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-300" : "border-amber-500/30 bg-amber-500/10 text-amber-200"
          }`}
        >
          <span className={`h-1.5 w-1.5 rounded-full ${project.live ? "bg-emerald-400" : "bg-amber-300"}`} />
          {project.status}
        </span>
        <h3 className="mt-4 text-2xl font-bold text-white sm:text-[1.7rem]">{project.name}</h3>
        <p className="mt-3 max-w-[36rem] leading-[1.9] text-zinc-300">{project.desc}</p>
        <ul className="mt-5 flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <li key={tag} className="rounded-md border border-zinc-800 px-2 py-0.5 text-xs text-zinc-400">
              {tag}
            </li>
          ))}
        </ul>
        <div className="mt-7 flex flex-wrap gap-x-6 gap-y-3">
          {project.links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-300 underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-400"
            >
              {l.label}
              <Arrow className="h-4 w-4" />
            </a>
          ))}
        </div>
      </div>
    </article>
  );
}
