import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { company } from "@/components/legal-content";
import { orgId, organizationRatingLd, siteUrl, tymaId } from "@/lib/schema";
import { methode, methodeDates, methodePath, tymaLinks, tymaSameAs, tymaSite, type MethodeLang } from "@/components/methode-content";

export function methodeMetadata(lang: MethodeLang): Metadata {
  const c = methode[lang];
  return {
    title: c.title,
    description: c.description,
    alternates: {
      canonical: methodePath(lang),
      languages: { "fr-MA": methodePath("fr"), "ar-MA": methodePath("ar"), "x-default": methodePath("fr") },
    },
    openGraph: { type: "article", url: `${siteUrl}${methodePath(lang)}`, title: c.title, description: c.description, siteName: company.name },
  };
}

export function MethodePage({ lang }: { lang: MethodeLang }) {
  const c = methode[lang];
  const isAr = lang === "ar";
  const url = `${siteUrl}${methodePath(lang)}`;
  const locale = isAr ? "ar-MA" : "fr-MA";
  const person = {
    "@type": "Person",
    "@id": tymaId,
    name: "Tyma",
    jobTitle: c.personRole,
    description: c.personDescription,
    image: `${siteUrl}/tyma-logo.png`,
    url: tymaSite,
    worksFor: { "@id": orgId },
    founder: { "@id": orgId },
    sameAs: tymaSameAs,
  };
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "AboutPage",
      name: c.h1,
      description: c.description,
      url,
      inLanguage: locale,
      datePublished: methodeDates.published,
      dateModified: methodeDates.modified,
      isPartOf: { "@type": "WebSite", name: company.name, url: siteUrl },
      publisher: { "@id": orgId },
      mainEntity: person,
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      inLanguage: locale,
      mainEntity: c.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
  ];
  const formations = [
    { href: isAr ? "/ar/formation-maquillage-casablanca" : "/formation-maquillage-casablanca", label: isAr ? "تكوين المكياج بالدار البيضاء" : "Formation maquillage à Casablanca" },
    { href: isAr ? "/ar/formation-chignons-casablanca" : "/formation-chignons-casablanca", label: isAr ? "تكوين الشينيون بالدار البيضاء" : "Formation chignons à Casablanca" },
    { href: isAr ? "/ar/guides" : "/guides", label: isAr ? "أدلة خبيرة المكياج" : "Guides du makeup artist" },
  ];
  const cta = "inline-block cursor-pointer rounded-full border border-primary/40 px-6 py-3 text-sm font-semibold text-primary transition-colors hover:bg-primary hover:text-primary-foreground";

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
          <a href={company.whatsapp} className={`mt-6 ${cta}`}>
            {c.cta}
          </a>
          <section className="mt-12">
            <h2 className="font-heading text-xl font-semibold text-primary">{c.ui.wordLabel}</h2>
            <div className="mt-4 flex items-start gap-4">
              <Image src="/tyma-logo.png" alt={isAr ? "شعار Tyma Makeup Artist" : "Logo Tyma Makeup Artist"} width={72} height={72} className="size-[72px] shrink-0 rounded-2xl" />
              <div>
                {c.word.map((para) => (
                  <p key={para} className="mb-3 leading-relaxed text-foreground/85">
                    {para}
                  </p>
                ))}
                <p className="text-sm font-semibold">{c.ui.wordBy}</p>
              </div>
            </div>
          </section>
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
          <a href={company.whatsapp} className={`mt-10 ${cta}`}>
            {c.cta}
          </a>
          <section className="mt-12">
            <h2 className="font-heading text-lg font-semibold text-primary">{c.ui.formationsLabel}</h2>
            <ul className="mt-3 space-y-2">
              {formations.map((f) => (
                <li key={f.href}>
                  <Link href={f.href} className="cursor-pointer underline underline-offset-4 hover:text-primary">
                    {f.label}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
          <section className="mt-8">
            <h2 className="font-heading text-lg font-semibold text-primary">{c.ui.siteLabel}</h2>
            <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
              {tymaLinks.map((l) => (
                <li key={l.href}>
                  <a href={l.href} rel="noopener me" className="cursor-pointer underline underline-offset-4 hover:text-primary">
                    {isAr ? l.ar : l.fr}
                  </a>
                </li>
              ))}
            </ul>
          </section>
        </article>
      </main>
      <SiteFooter lang={lang} />
    </>
  );
}
