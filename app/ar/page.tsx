import Data from "@/components/home/Data";
import Home from "@/components/home/Home";
import { HOME, head, homeData } from "@/lib/seo";

export const metadata = head("ar", "/", HOME.ar, "profile");
export default function Page() { return <><Data of={homeData("ar")} /><Home lang="ar" /></>; }
