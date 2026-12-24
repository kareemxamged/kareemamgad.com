import type { Metadata } from "next";
import { StoresPage } from "@/components/stores/StoresPage";
import { copy } from "@/components/stores/copy";

const t = copy.en.meta;

export const metadata: Metadata = {
  title: t.title,
  description: t.description,
  alternates: {
    canonical: "https://kareemamgad.com/stores/en",
    languages: {
      ar: "https://kareemamgad.com/stores",
      en: "https://kareemamgad.com/stores/en",
    },
  },
  openGraph: {
    title: t.title,
    description: t.description,
    url: "https://kareemamgad.com/stores/en",
    siteName: "Kareem Amged",
    locale: "en_US",
    alternateLocale: ["ar_SA"],
    type: "website",
  },
};

export default function StoresEnglishPage() {
  return <StoresPage lang="en" />;
}
