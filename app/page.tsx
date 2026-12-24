import Data from "@/components/home/Data";
import Home from "@/components/home/Home";
import { HOME, head, homeData } from "@/lib/seo";

export const metadata = head("en", "/", HOME.en, "profile");
export default function Page() { return <><Data of={homeData("en")} /><Home lang="en" /></>; }
