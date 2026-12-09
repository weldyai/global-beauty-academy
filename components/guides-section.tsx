import Link from "next/link";
import { BlurFade } from "@/components/ui/blur-fade";
import { guidePath, guides, guideSlugs, guidesIndex, guidesIndexPath, type GuideLang } from "@/components/guides-content";

const heading = {
  fr: { title: "Guides du makeup artist", all: "Tous les guides" },
  ar: { title: "أدلة الـ Makeup Artist", all: "كل الأدلة" },
};

export function GuidesSection({ lang = "fr" }: { lang?: GuideLang }) {
  const t = heading[lang];
  return (
    <section id="guides" className="mx-auto max-w-6xl px-6 py-24">
      <BlurFade>
        <h2 className="mb-2 text-center font-heading text-3xl font-semibold md:text-4xl">{t.title}</h2>
        <p className="mx-auto mb-12 max-w-xl text-center text-muted-foreground">{guidesIndex[lang].intro}</p>
      </BlurFade>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {guideSlugs.slice(0, 3).map((slug, i) => (
          <BlurFade key={slug} delay={0.1 * i}>
            <Link
              href={guidePath(slug, lang)}
              className="block h-full rounded-2xl border border-primary/10 bg-card/60 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/25"
            >
              <h3 className="mb-2 font-heading text-lg font-semibold text-primary">{guides[slug][lang].title}</h3>
              <p className="text-sm text-muted-foreground">{guides[slug][lang].description}</p>
            </Link>
          </BlurFade>
        ))}
      </div>
      <p className="mt-8 text-center">
        <Link href={guidesIndexPath(lang)} className="text-sm font-semibold text-primary underline underline-offset-4">
          {t.all}
        </Link>
      </p>
    </section>
  );
}
