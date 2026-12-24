"use client";

import { useEffect, useState } from "react";
import { MessageCircle } from "lucide-react";

/* The root layout says lang="en". Keep <html> in step with this page. */
export function HtmlLangSync({ lang, dir }: { lang: string; dir: "rtl" | "ltr" }) {
  useEffect(() => {
    const html = document.documentElement;
    const prev = { lang: html.lang, dir: html.dir };
    html.lang = lang;
    html.dir = dir;
    return () => {
      html.lang = prev.lang;
      html.dir = prev.dir;
    };
  }, [lang, dir]);
  return null;
}

/* Phone-only WhatsApp bar: shows after the hero, hides near the contact block. */
export function StickyCta({ href, label }: { href: string; label: string }) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const contact = document.getElementById("contact");
    let contactVisible = false;
    const update = () => setShow(window.scrollY > 560 && !contactVisible);
    const io =
      contact && typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(([entry]) => {
            contactVisible = entry.isIntersecting;
            update();
          })
        : null;
    if (contact && io) io.observe(contact);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => {
      window.removeEventListener("scroll", update);
      io?.disconnect();
    };
  }, []);

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-50 border-t border-zinc-800 bg-[#09090b]/95 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur transition-transform duration-300 sm:hidden ${
        show ? "translate-y-0" : "pointer-events-none translate-y-full"
      }`}
      aria-hidden={!show}
    >
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        tabIndex={show ? 0 : -1}
        className="flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-emerald-500 text-[15px] font-bold text-zinc-950 active:bg-emerald-400"
      >
        <MessageCircle className="h-5 w-5" />
        {label}
      </a>
    </div>
  );
}
