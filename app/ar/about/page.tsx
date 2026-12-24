import About, { ABOUT } from "@/components/work/About";
import { head } from "@/lib/seo";

export const metadata = head("ar", "/about", ABOUT.ar, "profile");
export default function Page() { return <About lang="ar" />; }
