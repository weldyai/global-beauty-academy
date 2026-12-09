import { notFound } from "next/navigation";
import { GuidePage, guideMetadata } from "@/components/guide-page";
import { guideSlugs, type GuideSlug } from "@/components/guides-content";

export const dynamicParams = false;

export function generateStaticParams() {
  return guideSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!guideSlugs.includes(slug as GuideSlug)) notFound();
  return guideMetadata(slug as GuideSlug, "ar");
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!guideSlugs.includes(slug as GuideSlug)) notFound();
  return <GuidePage slug={slug as GuideSlug} lang="ar" />;
}
