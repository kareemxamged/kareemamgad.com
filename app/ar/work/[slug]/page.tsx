import type { Metadata } from "next";
import { CASES } from "@/components/work/cases";
import Work, { path } from "@/components/work/Work";
import { head } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => CASES.map(({ slug }) => ({ slug }));
export async function generateMetadata({ params }: Props): Promise<Metadata> { const { slug } = await params; return head("ar", path(slug), CASES.find((e) => e.slug === slug)!.ar); }
export default async function Page({ params }: Props) { return <Work lang="ar" slug={(await params).slug} />; }
