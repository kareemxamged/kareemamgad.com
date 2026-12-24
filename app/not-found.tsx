import type { Metadata } from "next";
import Frame from "@/components/work/Frame";

export const metadata: Metadata = {
  title: "Page not found | Kareem Amged", description: "There is no page at this address.", keywords: null,
  openGraph: { title: "Page not found | Kareem Amged", siteName: "Kareem Amged" }, twitter: null, icons: { icon: "/favicon.ico" },
};

export default function NotFound() {
  return (
    <Frame lang="en" away="/ar">
      <div className="w-lost">
        <h1 className="t">There is no page here.</h1>
        <p>The address may have changed. <a href="/">Go to the home page</a> or <a href="/#work">see the work</a>.</p>
        <p dir="rtl" lang="ar">الصفحة دي مش موجودة. ممكن يكون عنوانها اتغيّر. <a href="/ar">ارجع للصفحة الرئيسية</a>.</p>
      </div>
    </Frame>
  );
}
