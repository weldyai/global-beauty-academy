import { whatsappHref } from "@/lib/whatsapp";
import Image from "next/image";
import Link from "next/link";
import { organizationRatingLd } from "@/lib/schema";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { ShimmerButton } from "@/components/ui/shimmer-button";
import { NumberTicker } from "@/components/ui/number-ticker";
import { AnimatedShinyText } from "@/components/ui/animated-shiny-text";
import { BlurFade } from "@/components/ui/blur-fade";
import { WhySection } from "@/components/why-section";
import { SessionsSection } from "@/components/sessions-section";
import { GuidesSection } from "@/components/guides-section";
import { FaqSection, faqJsonLd } from "@/components/faq-section";
import { FinalCta } from "@/components/final-cta";

const upsells = [
  {
    title: "Hairstyle : chignons",
    desc: "Formation chignons, 10 séances, 3 000 DH au lieu de 4 000 DH. Accessible aux débutantes, avec ou sans formation makeup.",
  },
];


export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationRatingLd) }} />
      <SiteHeader lang="fr" />
      <main className="flex-1">
        <section className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden px-6 pt-24 text-center">
          <div className="absolute inset-0 md:left-auto md:w-1/2 md:[mask-image:linear-gradient(to_right,transparent,black_45%)]">
            <Image
              src="/photos/IMG_1173.jpg"
              alt="Maquillage de mariée réalisé par Global Beauty Academy"
              fill
              priority
              sizes="100vw"
              className="object-cover object-[50%_25%] opacity-60 md:opacity-40"
            />
          </div>
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-background/15 via-background/65 to-background md:from-background/40 md:via-background/80" />
          <div className="pointer-events-none absolute inset-0 animate-pulse bg-[radial-gradient(circle_at_50%_20%,rgba(212,175,55,0.12),transparent_60%)] [animation-duration:5s]" />
          <div className="pointer-events-none absolute inset-0 animate-pulse bg-[radial-gradient(circle_at_80%_70%,rgba(217,169,160,0.1),transparent_55%)] [animation-duration:7s] [animation-delay:1.5s]" />
          <BlurFade delay={0.1}>
            <div className="mb-6 inline-flex items-center rounded-full border border-accent/30 bg-accent/10 px-4 py-1.5">
              <AnimatedShinyText className="text-sm font-medium text-accent dark:text-accent">
                Formation à Casablanca depuis 2020
              </AnimatedShinyText>
            </div>
          </BlurFade>
          <BlurFade delay={0.2}>
            <h1 className="max-w-3xl font-heading text-4xl font-semibold leading-tight text-balance md:text-6xl">
              Devenez <span className="text-primary">Makeup Artist</span> à Casablanca
            </h1>
          </BlurFade>
          <BlurFade delay={0.3}>
            <p className="mx-auto mt-6 max-w-xl text-lg text-muted-foreground">
              Global Beauty Academy (GBA) forme les futures makeup artists professionnelles à
              Sidi Maarouf, Casablanca, certificat GBA, plateau technique complet,
              insertion professionnelle accompagnée. Chignons en option.
            </p>
          </BlurFade>
          <BlurFade delay={0.4}>
            <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row">
              <a href={whatsappHref("fr", "HERO")}>
                <ShimmerButton
                  background="linear-gradient(135deg, #d4af37 0%, #ca8a04 100%)"
                  className="px-8 py-4 text-base font-semibold text-[#141138]"
                >
                  Réserver ma place
                </ShimmerButton>
              </a>
              <a
                href="#formations"
                className="cursor-pointer rounded-full border border-primary/30 px-8 py-4 text-base font-semibold text-foreground transition-colors hover:border-primary hover:text-primary"
              >
                Voir les formations
              </a>
            </div>
          </BlurFade>
          <BlurFade delay={0.5}>
            <div className="mt-16 flex flex-wrap items-center justify-center gap-10 border-t border-primary/10 pt-10">
              <Stat value={21} suffix="" label="Avis Google, note de 5,0" />
              <Stat value={6} suffix="" label="Élèves maximum par groupe" />
              <Stat value={12} suffix="" label="Séances de formation" />
            </div>
          </BlurFade>
        </section>

        <section aria-label="En bref" className="mx-auto max-w-3xl px-6 pt-4 pb-2 text-center">
          <p className="leading-relaxed text-foreground/90">
            Global Beauty Academy est une école de maquillage et de chignons à Sidi Maarouf, Casablanca, ouverte depuis 2020. La formation Makeup Artist compte 12 séances à 4 500 DH, la formation chignons 10 séances à 3 000 DH, en groupes de 6 élèves maximum, sans niveau requis, avec certificat GBA.
          </p>
          <p className="mt-3 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm">
            <Link href="/formation-maquillage-casablanca" className="underline underline-offset-4 hover:text-primary">
              Formation maquillage à Casablanca
            </Link>
            <Link href="/formation-chignons-casablanca" className="underline underline-offset-4 hover:text-primary">
              Formation chignons à Casablanca
            </Link>
          </p>
          <p className="mt-4 text-sm leading-relaxed text-foreground/80">
            Une méthode de professionnelle : l'académie enseigne la méthode de Tyma, makeup artist depuis plus de 11 ans et fondatrice de GBA.{" "}
            <Link href="/la-methode-tyma" className="underline underline-offset-4 hover:text-primary">
              Découvrir la méthode Tyma
            </Link>
          </p>
        </section>

        <section id="formations" className="mx-auto max-w-6xl px-6 py-24">
          <BlurFade>
            <h2 className="mb-2 text-center font-heading text-3xl font-semibold md:text-4xl">
              Formation Makeup Artist
            </h2>
            <p className="mx-auto mb-14 max-w-xl text-center text-muted-foreground">
              Le cursus le plus demandé, encadré par des formatrices expertes, plateau
              technique professionnel, certificat GBA.
            </p>
          </BlurFade>
          <BlurFade>
            <div className="grid items-center gap-0 overflow-hidden rounded-3xl border border-primary/20 bg-card transition-all duration-300 hover:border-primary/40 hover:shadow-2xl hover:shadow-primary/10 md:grid-cols-2">
              <div className="relative h-64 w-full sm:h-80 md:order-2 md:h-full md:min-h-[320px]">
                <Image
                  src="/photos/IMG_4926.jpg"
                  alt="Maquillage de soirée réalisé par Global Beauty Academy"
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="object-cover object-[50%_25%]"
                />
              </div>
              <div className="p-8 sm:p-10 md:order-1 md:p-14">
                <span className="mb-4 inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                  4 500 DH <span className="text-primary/60 line-through">5 500 DH</span>
                </span>
                <h3 className="mb-4 font-heading text-3xl font-semibold text-primary">
                  Maquillage Professionnel : Makeup Artist
                </h3>
                <p className="max-w-2xl text-muted-foreground">
                  Techniques mariée, soirée et éditorial, produits professionnels, posture
                  business pour démarrer en freelance. 12 séances, certificat à la clé.
                </p>
                <a
                  href="#sessions"
                  className="mt-6 inline-block cursor-pointer rounded-full border border-primary/40 px-6 py-2.5 text-sm font-semibold text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
                >
                  Voir les sessions & tarifs
                </a>
              </div>
            </div>
          </BlurFade>

          <BlurFade delay={0.15}>
            <p className="mb-6 mt-16 text-center text-sm uppercase tracking-widest text-muted-foreground">
              Aussi proposé : la formation chignons
            </p>
          </BlurFade>
          <div className="grid gap-6 sm:grid-cols-2">
            {upsells.map((p, i) => (
              <BlurFade key={p.title} delay={0.1 * i}>
                <div className="rounded-2xl border border-primary/10 bg-card/60 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/25">
                  <h3 className="mb-2 font-heading text-lg font-semibold text-accent">
                    {p.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">{p.desc}</p>
                  <Link
                    href="/formation-chignons-casablanca"
                    className="mt-4 inline-block text-sm font-semibold text-primary underline underline-offset-4"
                  >
                    Découvrir la formation chignons
                  </Link>
                </div>
              </BlurFade>
            ))}
          </div>
        </section>

        <SessionsSection lang="fr" />

        <section id="temoignages" className="bg-card px-6 py-24 text-center">
          <BlurFade>
            <h2 className="mb-4 font-heading text-3xl font-semibold md:text-4xl">
              Avis réels sur Google
            </h2>
            <p className="mb-8 text-lg text-muted-foreground">
              <span aria-hidden className="text-primary">★★★★★</span> 5,0 sur 5 · 21 avis sur Google Maps
            </p>
            <a
              href="https://www.google.com/maps?cid=8559074135449049401"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block cursor-pointer rounded-full border border-primary/40 px-6 py-2.5 text-sm font-semibold text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
            >
              Lire les avis sur Google
            </a>
          </BlurFade>
        </section>

        <WhySection lang="fr" />
        <GuidesSection lang="fr" />
        <FaqSection lang="fr" />
        <FinalCta lang="fr" />
      </main>
      <SiteFooter lang="fr" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd("fr")) }}
      />
    </>
  );
}

function Stat({ value, suffix, label }: { value: number; suffix: string; label: string }) {
  return (
    <div className="text-center">
      <p className="font-heading text-3xl font-bold text-primary">
        <NumberTicker value={value} />
        {suffix}
      </p>
      <p className="text-sm text-muted-foreground">{label}</p>
    </div>
  );
}
