import About, { ABOUT } from "@/components/work/About";
import { head } from "@/lib/seo";

export const metadata = head("en", "/about", ABOUT.en, "profile");
export default function Page() { return <About lang="en" />; }
