import Link from "next/link";
import type { Metadata } from "next";
import { orgId, organizationRatingLd } from "@/lib/schema";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { company } from "@/components/legal-content";
import { guidePath, guides, type GuideLang } from "@/components/guides-content";
import { intentDates, intentPath, intents, type IntentSlug } from "@/components/intent-content";
import { methodePath } from "@/components/methode-content";

const siteUrl = "https://www.globalbeautyacademy.ma";
const mapsUrl = "https://www.google.com/maps?cid=8559074135449049401";

const provider = {
  "@type": "EducationalOrganization",
  "@id": orgId,
  name: company.name,
  url: siteUrl,
  sameAs: [
    mapsUrl,
    "https://web.facebook.com/gbaacademy/",
    "https://www.instagram.com/gbamaroc/",
    "https://www.tiktok.com/@global.beauty.academy",
  ],
};

const otherOf = (slug: IntentSlug): IntentSlug =>
  slug === "formation-maquillage-casablanca" ? "formation-chignons-casablanca" : "formation-maquillage-casablanca";

const metaTitles: Record<IntentSlug, Record<GuideLang, string>> = {
  "formation-maquillage-casablanca": {
    fr: "Formation Maquillage Casablanca : 12 séances",
    ar: "تكوين المكياج الاحترافي بالدار البيضاء (12 حصة)",
  },
  "formation-chignons-casablanca": {
    fr: "Formation Chignons Casablanca : 10 séances",
    ar: "تكوين الشينيون بالدار البيضاء (10 حصص)",
  },
};

export function intentMetadata(slug: IntentSlug, lang: GuideLang): Metadata {
  const c = intents[slug][lang];
  const metaTitle = metaTitles[slug][lang];
  return {
    title: metaTitle,
    description: c.description,
    alternates: {
      canonical: intentPath(slug, lang),
      languages: { "fr-MA": intentPath(slug, "fr"), "ar-MA": intentPath(slug, "ar"), "x-default": intentPath(slug, "fr") },
    },
    openGraph: {
      type: "website",
      locale: lang === "ar" ? "ar_MA" : "fr_MA",
      url: `${siteUrl}${intentPath(slug, lang)}`,
      siteName: company.name,
      title: metaTitle,
      description: c.description,
      images: [{ url: "/og-image.png", width: 1200, height: 630, alt: company.name }],
    },
  };
}

export function IntentPage({ slug, lang }: { slug: IntentSlug; lang: GuideLang }) {
  const c = intents[slug][lang];
  const url = `${siteUrl}${intentPath(slug, lang)}`;
  const locale = lang === "ar" ? "ar-MA" : "fr-MA";

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Course",
      name: c.courseName,
      description: c.courseDescription,
      url,
      inLanguage: locale,
      provider,
      educationalCredentialAwarded: lang === "ar" ? "شهادة أكاديمية جلوبال بيوتي" : "Certificat Global Beauty Academy",
      offers: {
        "@type": "Offer",
        price: c.price,
        priceCurrency: "MAD",
        availability: "https://schema.org/LimitedAvailability",
        url,
      },
      hasCourseInstance: {
        "@type": "CourseInstance",
        courseMode: "onsite",
        location: {
          "@type": "Place",
          name: company.name,
          address: { "@type": "PostalAddress", addressLocality: "Sidi Maarouf, Casablanca", addressCountry: "MA" },
        },
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      inLanguage: locale,
      mainEntity: c.faq.map((f) => ({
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
        { "@type": "ListItem", position: 2, name: c.h1, item: url },
      ],
    },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationRatingLd) }} />
      <SiteHeader lang={lang} />
      <main className="mx-auto w-full max-w-3xl flex-1 px-6 pb-12 pt-28">
        <article>
          <h1 className="font-heading text-3xl font-semibold text-balance md:text-4xl">{c.h1}</h1>
          <p className="mt-2 text-xs text-muted-foreground">{c.ui.updated}</p>
          <p className="mt-8 rounded-2xl border border-primary/20 bg-primary/5 p-6 leading-relaxed text-foreground/90">{c.answer}</p>
          <p className="mt-4 text-sm leading-relaxed text-foreground/80">
            {lang === "ar" ? "تكوين مبني على منهجية Tyma، خبيرة المكياج منذ أكثر من 11 سنة. " : "Une formation construite sur la méthode Tyma, makeup artist depuis plus de 11 ans. "}
            <Link href={methodePath(lang)} className="underline underline-offset-4 hover:text-primary">
              {lang === "ar" ? "اكتشفي المنهجية" : "Découvrir la méthode Tyma"}
            </Link>
          </p>
          <a
            href={company.whatsapp}
            className="mt-6 inline-block cursor-pointer rounded-full border border-primary/40 px-6 py-3 text-sm font-semibold text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
          >
            {c.cta}
          </a>
          <section className="mt-12">
            <h2 className="font-heading text-xl font-semibold text-primary">{c.ui.factsLabel}</h2>
            <dl className="mt-4 divide-y divide-primary/10 rounded-2xl border border-primary/15 bg-card/60">
              {c.facts.map((f) => (
                <div key={f.label} className="flex flex-wrap justify-between gap-x-6 gap-y-1 px-5 py-3">
                  <dt className="text-sm text-muted-foreground">{f.label}</dt>
                  <dd className="text-sm font-semibold">{f.value}</dd>
                </div>
              ))}
            </dl>
          </section>
          <div className="mt-10 space-y-8">
            {c.sections.map((s) => (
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
            <h2 className="font-heading text-xl font-semibold text-primary">{c.ui.faqLabel}</h2>
            <div className="mt-4 space-y-5">
              {c.faq.map((f) => (
                <div key={f.q}>
                  <h3 className="font-semibold">{f.q}</h3>
                  <p className="mt-1 leading-relaxed text-foreground/85">{f.a}</p>
                </div>
              ))}
            </div>
          </section>
          <a
            href={company.whatsapp}
            className="mt-10 inline-block cursor-pointer rounded-full border border-primary/40 px-6 py-3 text-sm font-semibold text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
          >
            {c.cta}
          </a>
        </article>
        <section className="mt-12">
          <h2 className="font-heading text-lg font-semibold text-primary">{c.ui.guidesLabel}</h2>
          <ul className="mt-3 space-y-2">
            {c.guides.map((g) => (
              <li key={g}>
                <Link href={guidePath(g, lang)} className="underline underline-offset-4 hover:text-primary">
                  {guides[g][lang].title}
                </Link>
              </li>
            ))}
            <li>
              <Link href={intentPath(otherOf(slug), lang)} className="underline underline-offset-4 hover:text-primary">
                {c.ui.otherLabel}
              </Link>
            </li>
          </ul>
        </section>
      </main>
      <SiteFooter lang={lang} />
    </>
  );
}

export const intentLastModified = intentDates.modified;
