import type { Metadata } from "next";
import { StoresPage } from "@/components/stores/StoresPage";
import { copy } from "@/components/stores/copy";

const t = copy.ar.meta;

export const metadata: Metadata = {
  title: t.title,
  description: t.description,
  alternates: {
    canonical: "https://kareemamgad.com/stores",
    languages: {
      ar: "https://kareemamgad.com/stores",
      en: "https://kareemamgad.com/stores/en",
    },
  },
  openGraph: {
    title: t.title,
    description: t.description,
    url: "https://kareemamgad.com/stores",
    siteName: "Kareem Amged",
    locale: "ar_SA",
    alternateLocale: ["en_US"],
    type: "website",
  },
};

export default function StoresArabicPage() {
  return <StoresPage lang="ar" />;
}
