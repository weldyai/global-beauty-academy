import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import type { Metadata } from "next";
import { company, legalDocs, legalPath, type LegalLang, type LegalSlug } from "@/components/legal-content";

const siteUrl = "https://www.globalbeautyacademy.ma";

export function legalMetadata(slug: LegalSlug, lang: LegalLang): Metadata {
  const doc = legalDocs[slug][lang];
  return {
    title: doc.title,
    description: doc.description,
    alternates: {
      canonical: legalPath(slug, lang),
      languages: { "fr-MA": legalPath(slug, "fr"), "ar-MA": legalPath(slug, "ar"), "x-default": legalPath(slug, "fr") },
    },
    openGraph: { type: "website", url: `${siteUrl}${legalPath(slug, lang)}`, title: doc.title, description: doc.description, siteName: company.name },
  };
}

export function LegalPage({ slug, lang }: { slug: LegalSlug; lang: LegalLang }) {
  const doc = legalDocs[slug][lang];
  const isAr = lang === "ar";
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: doc.title,
    url: `${siteUrl}${legalPath(slug, lang)}`,
    inLanguage: isAr ? "ar-MA" : "fr-MA",
    isPartOf: { "@type": "WebSite", name: company.name, url: siteUrl },
    publisher: { "@type": "EducationalOrganization", name: company.name, url: siteUrl },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <SiteHeader lang={isAr ? "ar" : "fr"} />
      <main className="mx-auto w-full max-w-3xl flex-1 px-6 pb-12 pt-28">
        <h1 className="font-heading text-3xl font-semibold text-balance md:text-4xl">{doc.title}</h1>
        <p className="mt-2 text-xs text-muted-foreground">{doc.updated}</p>
        <div className="mt-10 space-y-8">
          {doc.sections.map((s) => (
            <section key={s.h}>
              <h2 className="font-heading text-xl font-semibold text-primary">{s.h}</h2>
              {s.p.map((para) => (
                <p key={para} className="mt-3 leading-relaxed text-foreground/85">
                  {para}
                </p>
              ))}
            </section>
          ))}
        </div>
      </main>
      <SiteFooter lang={isAr ? "ar" : "fr"} />
    </>
  );
}
