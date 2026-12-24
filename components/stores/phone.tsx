import type { ReactNode } from "react";
import { BatteryFull, ChevronLeft, Lock, Menu, Phone, ShoppingBag, Signal, Wifi } from "lucide-react";

/*
  Phone mockups for the /stores page. The store UI inside the phone is always
  Arabic and right-to-left, because the stores it represents are Gulf stores.
  Coordinates inside the scenes assume the screen's own box (no external CSS).
*/

export function PhoneFrame({
  children,
  size = "md",
  className = "",
}: {
  children: ReactNode;
  size?: "sm" | "md";
  className?: string;
}) {
  const outer = size === "sm" ? "rounded-[1.35rem] p-[4px]" : "rounded-[2.6rem] p-[7px]";
  const inner = size === "sm" ? "rounded-[1.1rem]" : "rounded-[2.15rem]";
  return (
    <div
      className={`relative bg-zinc-900 ring-1 ring-zinc-700/70 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.9)] ${outer} ${className}`}
    >
      <div dir="rtl" lang="ar" className={`relative aspect-[9/19.5] overflow-hidden bg-white text-zinc-900 ${inner}`}>
        {size === "md" && (
          <div aria-hidden className="absolute left-1/2 top-2 z-40 h-[18px] w-[32%] -translate-x-1/2 rounded-full bg-zinc-900" />
        )}
        {children}
      </div>
    </div>
  );
}

export function StatusBar() {
  return (
    <div aria-hidden className="absolute inset-x-0 top-0 z-30 flex h-9 items-center justify-between bg-white px-5 pt-1 text-[10px] font-semibold text-zinc-900">
      <span dir="ltr">9:41</span>
      <span className="flex items-center gap-1" dir="ltr">
        <Signal className="h-3 w-3" />
        <Wifi className="h-3 w-3" />
        <BatteryFull className="h-3.5 w-3.5" />
      </span>
    </div>
  );
}

export function UrlBar({ path, bad }: { path: string; bad?: string }) {
  return (
    <div className="mx-3 flex h-7 items-center justify-center gap-1 rounded-full bg-zinc-100 px-3 text-[9.5px] text-zinc-500">
      <Lock className="h-2.5 w-2.5 shrink-0" />
      <span dir="ltr" className="truncate">
        yourstore.com{path}
        {bad && <span className="rounded bg-rose-100 px-0.5 font-semibold text-rose-600">{bad}</span>}
      </span>
    </div>
  );
}

export function StoreHeader({ name = "متجرك" }: { name?: string }) {
  return (
    <div className="flex h-9 items-center justify-between border-b border-zinc-100 px-3.5 text-zinc-800">
      <Menu className="h-4 w-4" />
      <span className="text-[12px] font-bold tracking-tight">{name}</span>
      <ShoppingBag className="h-4 w-4" />
    </div>
  );
}

export function WhatsAppBubble({ className = "" }: { className?: string }) {
  return (
    <span className={`grid h-10 w-10 place-items-center rounded-full bg-[#25D366] text-white shadow-md ${className}`}>
      <Phone className="h-4 w-4 fill-white" />
    </span>
  );
}

export function TapMarker({ className = "" }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={`pointer-events-none absolute h-8 w-8 rounded-full border-2 border-sky-500 bg-sky-400/25 ${className}`}
    />
  );
}

/* Simple product drawings, so no store's real product photo is used. */
export function ProductArt({ variant }: { variant: "bottle" | "garment" | "box" | "shirt" }) {
  if (variant === "garment") {
    return (
      <svg viewBox="0 0 200 210" className="h-full w-full" preserveAspectRatio="xMidYMid slice" aria-hidden>
        <rect width="200" height="210" fill="#ece6df" />
        <ellipse cx="100" cy="196" rx="58" ry="6" fill="#d6cdc2" />
        <path d="M88 30 Q100 22 112 30 L118 44 Q150 52 160 74 L150 98 L138 90 L146 190 L54 190 L62 90 L50 98 L40 74 Q50 52 82 44 Z" fill="#1f1f23" />
        <path d="M100 44 L100 190" stroke="#2f2f35" strokeWidth="2" />
        <path d="M70 60 Q100 74 130 60" stroke="#3a3a42" strokeWidth="2" fill="none" />
      </svg>
    );
  }
  if (variant === "shirt") {
    return (
      <svg viewBox="0 0 200 150" className="h-full w-full" preserveAspectRatio="xMidYMid slice" aria-hidden>
        <rect width="200" height="150" fill="#e9ecef" />
        <path d="M76 26 L92 20 Q100 30 108 20 L124 26 L150 44 L138 64 L126 56 L126 130 L74 130 L74 56 L62 64 L50 44 Z" fill="#c2410c" />
        <path d="M92 20 Q100 30 108 20" stroke="#9a3412" strokeWidth="3" fill="none" />
      </svg>
    );
  }
  if (variant === "box") {
    return (
      <svg viewBox="0 0 200 200" className="h-full w-full" preserveAspectRatio="xMidYMid slice" aria-hidden>
        <defs>
          <linearGradient id="st-box-bg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#fde7d3" />
            <stop offset="1" stopColor="#f6c9a5" />
          </linearGradient>
        </defs>
        <rect width="200" height="200" fill="url(#st-box-bg)" />
        <ellipse cx="100" cy="164" rx="62" ry="8" fill="#e2a982" />
        <path d="M44 82 L100 60 L156 82 L156 150 L100 168 L44 150 Z" fill="#b7793f" />
        <path d="M44 82 L100 102 L156 82" stroke="#8f5a2a" strokeWidth="2" fill="none" />
        <path d="M100 102 L100 168" stroke="#8f5a2a" strokeWidth="2" />
        <path d="M72 71 L128 93 L128 110" stroke="#f3e2c7" strokeWidth="7" fill="none" />
        <text x="100" y="40" textAnchor="middle" fontSize="18" fontWeight="700" fill="#7c2d12">عرض الموسم</text>
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 200 200" className="h-full w-full" preserveAspectRatio="xMidYMid slice" aria-hidden>
      <defs>
        <linearGradient id="st-bottle-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f3ece4" />
          <stop offset="1" stopColor="#e6d8c8" />
        </linearGradient>
        <linearGradient id="st-bottle-body" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#e0a85a" />
          <stop offset="1" stopColor="#8a5a22" />
        </linearGradient>
      </defs>
      <rect width="200" height="200" fill="url(#st-bottle-bg)" />
      <ellipse cx="100" cy="172" rx="50" ry="7" fill="#d4c3ae" />
      <rect x="86" y="34" width="28" height="24" rx="4" fill="#2b2118" />
      <rect x="92" y="56" width="16" height="12" fill="#c9a26b" />
      <rect x="58" y="66" width="84" height="104" rx="16" fill="url(#st-bottle-body)" />
      <rect x="68" y="76" width="10" height="80" rx="5" fill="#ffffff" opacity="0.28" />
      <rect x="80" y="104" width="40" height="26" rx="3" fill="#f7efe3" opacity="0.9" />
    </svg>
  );
}

/* A social feed ad card, used by the hero and the 404 example. */
export function FeedAd({
  art,
  caption,
  cta,
  sponsored,
  store,
  tapClassName,
}: {
  art: "bottle" | "box";
  caption: string;
  cta: string;
  sponsored: string;
  store: string;
  tapClassName?: string;
}) {
  return (
    <div className="px-3">
      <div className="flex items-center gap-2 py-2">
        <span className="h-7 w-7 rounded-full bg-linear-to-br from-amber-300 to-rose-400" />
        <div className="leading-tight">
          <div className="text-[11px] font-bold">{store}</div>
          <div className="text-[9px] text-zinc-500">{sponsored}</div>
        </div>
      </div>
      <div className="aspect-square overflow-hidden rounded-lg">
        <ProductArt variant={art} />
      </div>
      <div className="relative mt-2 flex items-center justify-between rounded-md bg-zinc-100 px-3 py-2 text-[11px] font-semibold">
        <span>{cta}</span>
        <ChevronLeft className="h-3.5 w-3.5" />
        {tapClassName !== undefined && <TapMarker className={`left-1/2 top-1/2 -ml-4 -mt-4 ${tapClassName}`} />}
      </div>
      <p className="mt-2 text-[10px] leading-relaxed text-zinc-600">{caption}</p>
    </div>
  );
}
