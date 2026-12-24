"use client";
import { useEffect } from "react";
import { shell } from "@/components/home/shell";

/** The theme button, the language switch, the glass and the sounds, on pages that have no scenes to run. */
export default function Shell({ t }: { t: { dark: string; light: string; modes: string[]; ar: boolean } }) {
  useEffect(() => { const off = new AbortController(); shell(document.querySelector<HTMLElement>(".d")!, t, off.signal); return () => off.abort(); }, [t]);
  return null;
}
