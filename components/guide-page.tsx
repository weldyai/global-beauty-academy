import Link from "next/link";
import { orgId, tymaId } from "@/lib/schema";
import { methodePath, tymaSameAs } from "@/components/methode-content";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import type { Metadata } from "next";
import { intentPath } from "@/components/intent-content";
import { company } from "@/components/legal-content";
import {
  guideDates,
  guidePath,
  guides,
  guideSlugs,
  guidesIndex,
  guidesIndexPath,
  type GuideLang,
  type GuideSlug,
} from "@/components/guides-content";

const siteUrl = "https://www.globalbeautyacademy.ma";
const mapsUrl = "https://www.google.com/maps?cid=8559074135449049401";
const socialUrls = {
  instagram: "https://www.instagram.com/gbamaroc/",
  facebook: "https://web.facebook.com/gbaacademy/",
  tiktok: "https://www.tiktok.com/@global.beauty.academy",
};

const tymaAuthor = (lang: GuideLang) => ({
  "@type": "Person",
  "@id": tymaId,
  name: "Tyma",
  jobTitle: lang === "ar" ? "خبيرة مكياج ومؤسِّسة أكاديمية جلوبال بيوتي" : "Makeup artist et fondatrice de Global Beauty Academy",
  url: `${siteUrl}${methodePath(lang)}`,
  sameAs: tymaSameAs,
});

const publisher = {
  "@type": "EducationalOrganization",
  "@id": orgId,
  name: company.name,
  url: siteUrl,
  sameAs: [mapsUrl, socialUrls.facebook, socialUrls.instagram, socialUrls.tiktok],
};

function localeOf(lang: GuideLang) {
  return lang === "ar" ? "ar-MA" : "fr-MA";
}

const metaTitlesFr: Record<GuideSlug, string> = {
  "devenir-makeup-artist-au-maroc": "Devenir makeup artist au Maroc : les étapes",
  "metier-makeup-artist": "Makeup artist : métier, missions, spécialités",
  "choisir-formation-makeup-artist-casablanca": "Choisir sa formation makeup artist à Casablanca",
  "kit-makeup-artist-debutante": "Kit de makeup artist débutante : l'essentiel",
  "maquillage-mariee-conseils": "Maquillage de mariée : conseils de pro",
  "devenir-specialiste-chignons": "Devenir spécialiste des chignons au Maroc",
  "chignon-mariee-et-invitee-conseils": "Chignon de mariée et d'invitée : conseils",
  "maquillage-soiree-conseils": "Maquillage de soirée : conseils de pro",
};

export function guideMetadata(slug: GuideSlug, lang: GuideLang): Metadata {
  const g = guides[slug][lang];
  const metaTitle = lang === "fr" ? metaTitlesFr[slug] : g.title;
  return {
    title: metaTitle,
    description: g.description,
    alternates: {
      canonical: guidePath(slug, lang),
      languages: { "fr-MA": guidePath(slug, "fr"), "ar-MA": guidePath(slug, "ar"), "x-default": guidePath(slug, "fr") },
    },
    openGraph: {
      type: "article",
      locale: lang === "ar" ? "ar_MA" : "fr_MA",
      url: `${siteUrl}${guidePath(slug, lang)}`,
      siteName: company.name,
      title: metaTitle,
      description: g.description,
      publishedTime: guideDates.published,
      modifiedTime: guideDates.modified,
      images: [{ url: "/og-image.png", width: 1200, height: 630, alt: company.name }],
    },
  };
}

export function guidesIndexMetadata(lang: GuideLang): Metadata {
  const t = guidesIndex[lang];
  return {
    title: t.title,
    description: t.description,
    alternates: {
      canonical: guidesIndexPath(lang),
      languages: { "fr-MA": guidesIndexPath("fr"), "ar-MA": guidesIndexPath("ar"), "x-default": guidesIndexPath("fr") },
    },
    openGraph: {
      type: "website",
      locale: lang === "ar" ? "ar_MA" : "fr_MA",
      url: `${siteUrl}${guidesIndexPath(lang)}`,
      siteName: company.name,
      title: t.title,
      description: t.description,
      images: [{ url: "/og-image.png", width: 1200, height: 630, alt: company.name }],
    },
  };
}

function PageHeader({ lang }: { lang: GuideLang }) {
  return <SiteHeader lang={lang} />;
}

function FindUs({ lang }: { lang: GuideLang }) {
  const t = guidesIndex[lang];
  const home = lang === "ar" ? `${siteUrl}/ar` : siteUrl;
  const items = [
    { href: home, label: t.links.site },
    { href: mapsUrl, label: t.links.maps },
    { href: socialUrls.instagram, label: t.links.instagram },
    { href: socialUrls.facebook, label: t.links.facebook },
    { href: socialUrls.tiktok, label: t.links.tiktok },
  ];
  return (
    <section className="mt-12 rounded-2xl border border-primary/15 bg-card/60 p-6">
      <h2 className="font-heading text-lg font-semibold text-primary">{t.find}</h2>
      <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm">
        {items.map((i) => (
          <li key={i.href}>
            <a
              href={i.href}
              target={i.href === home ? undefined : "_blank"}
              rel={i.href === home ? undefined : "me noopener noreferrer"}
              className="underline underline-offset-4 hover:text-primary"
            >
              {i.label}
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Cta({ lang }: { lang: GuideLang }) {
  return (
    <a
      href={company.whatsapp}
      className="mt-10 inline-block cursor-pointer rounded-full border border-primary/40 px-6 py-3 text-sm font-semibold text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
    >
      {guidesIndex[lang].cta}
    </a>
  );
}

function PageFooter({ lang }: { lang: GuideLang }) {
  return <SiteFooter lang={lang} />;
}

export function GuidePage({ slug, lang }: { slug: GuideSlug; lang: GuideLang }) {
  const g = guides[slug][lang];
  const t = guidesIndex[lang];
  const url = `${siteUrl}${guidePath(slug, lang)}`;
  const others = guideSlugs.filter((s) => s !== slug);

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: g.title,
      description: g.description,
      url,
      mainEntityOfPage: url,
      inLanguage: localeOf(lang),
      datePublished: guideDates.published,
      dateModified: guideDates.modified,
      image: `${siteUrl}/og-image.png`,
      author: slug.includes("chignon") ? publisher : tymaAuthor(lang),
      publisher,
      about: {
        "@type": "Thing",
        name: slug.includes("chignon")
          ? lang === "ar" ? "الشينيون" : "Chignons"
          : lang === "ar" ? "Makeup Artist" : "Makeup artist",
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      inLanguage: localeOf(lang),
      mainEntity: g.faq.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: company.name, item: lang === "ar" ? `${siteUrl}/ar` : siteUrl },
        { "@type": "ListItem", position: 2, name: t.title, item: `${siteUrl}${guidesIndexPath(lang)}` },
        { "@type": "ListItem", position: 3, name: g.title, item: url },
      ],
    },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHeader lang={lang} />
      <main className="mx-auto w-full max-w-3xl flex-1 px-6 pb-12 pt-28">
        <nav aria-label="Breadcrumb" className="mb-4 text-xs text-muted-foreground">
          <Link href={guidesIndexPath(lang)} className="hover:text-primary">
            {t.title}
          </Link>
        </nav>
        <article>
          <h1 className="font-heading text-3xl font-semibold text-balance md:text-4xl">{g.title}</h1>
          <p className="mt-2 text-xs text-muted-foreground">
            {slug.includes("chignon") ? (
              t.byline
            ) : (
              <>
                {lang === "ar" ? "وفق منهجية " : "D'après la méthode de "}
                <Link href={methodePath(lang)} className="underline underline-offset-2 hover:text-primary">
                  Tyma
                </Link>
                {lang === "ar" ? "، خبيرة مكياج ومؤسِّسة GBA" : ", makeup artist et fondatrice de GBA"}
              </>
            )}{" "}
            · {t.updated}
          </p>
          <div className="mt-8 rounded-2xl border border-primary/20 bg-primary/5 p-6">
            <p className="font-heading text-sm font-semibold uppercase tracking-widest text-primary">{t.summaryLabel}</p>
            <p className="mt-2 leading-relaxed text-foreground/90">{g.summary}</p>
          </div>
          <div className="mt-10 space-y-8">
            {g.sections.map((s) => (
              <section key={s.h}>
                <h2 className="font-heading text-xl font-semibold text-primary">{s.h}</h2>
                {s.p?.map((para) => (
                  <p key={para} className="mt-3 leading-relaxed text-foreground/85">
                    {para}
                  </p>
                ))}
                {s.list && (
                  <ul className="mt-3 list-disc space-y-2 ps-6 leading-relaxed text-foreground/85">
                    {s.list.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>
          <section className="mt-12">
            <h2 className="font-heading text-xl font-semibold text-primary">{t.faqLabel}</h2>
            <div className="mt-4 space-y-5">
              {g.faq.map((f) => (
                <div key={f.q}>
                  <h3 className="font-semibold">{f.q}</h3>
                  <p className="mt-1 leading-relaxed text-foreground/85">{f.a}</p>
                </div>
              ))}
            </div>
          </section>
          <Cta lang={lang} />
        </article>
        <section className="mt-12">
          <h2 className="font-heading text-lg font-semibold text-primary">{t.related}</h2>
          <ul className="mt-3 space-y-2">
            {others.map((s) => (
              <li key={s}>
                <Link href={guidePath(s, lang)} className="underline underline-offset-4 hover:text-primary">
                  {guides[s][lang].title}
                </Link>
              </li>
            ))}
            <li>
              <Link href={intentPath("formation-maquillage-casablanca", lang)} className="underline underline-offset-4 hover:text-primary">
                {t.links.training}
              </Link>
            </li>
            <li>
              <Link href={intentPath("formation-chignons-casablanca", lang)} className="underline underline-offset-4 hover:text-primary">
                {lang === "ar" ? "تكوين الشينيون بالدار البيضاء" : "Formation chignons à Casablanca"}
              </Link>
            </li>
          </ul>
        </section>
        <FindUs lang={lang} />
      </main>
      <PageFooter lang={lang} />
    </>
  );
}

export function GuidesIndexPage({ lang }: { lang: GuideLang }) {
  const t = guidesIndex[lang];
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: t.title,
    description: t.description,
    url: `${siteUrl}${guidesIndexPath(lang)}`,
    inLanguage: localeOf(lang),
    publisher,
    mainEntity: {
      "@type": "ItemList",
      itemListElement: guideSlugs.map((s, i) => ({
        "@type": "ListItem",
        position: i + 1,
        url: `${siteUrl}${guidePath(s, lang)}`,
        name: guides[s][lang].title,
      })),
    },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHeader lang={lang} />
      <main className="mx-auto w-full max-w-3xl flex-1 px-6 pb-12 pt-28">
        <h1 className="font-heading text-3xl font-semibold text-balance md:text-4xl">{t.title}</h1>
        <p className="mt-4 leading-relaxed text-foreground/85">{t.intro}</p>
        <ul className="mt-10 space-y-6">
          {guideSlugs.map((s) => (
            <li key={s} className="rounded-2xl border border-primary/15 bg-card/60 p-6">
              <h2 className="font-heading text-xl font-semibold text-primary">
                <Link href={guidePath(s, lang)} className="hover:underline">
                  {guides[s][lang].title}
                </Link>
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{guides[s][lang].description}</p>
              <Link href={guidePath(s, lang)} className="mt-3 inline-block text-sm font-semibold text-primary underline underline-offset-4">
                {t.read}
              </Link>
            </li>
          ))}
        </ul>
        <Cta lang={lang} />
        <FindUs lang={lang} />
      </main>
      <PageFooter lang={lang} />
    </>
  );
}
