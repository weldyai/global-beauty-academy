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
    title: "الهيرستايل: الشينيون",
    desc: "تكوين الشينيون، 10 حصص، 3000 درهم عوض 4000 درهم. تكملة لتكوين المكياج.",
  },
];


export default function HomeAr() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationRatingLd) }} />
      <SiteHeader lang="ar" />
      <main className="flex-1">
        <section className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden px-6 pt-24 text-center">
          <div className="absolute inset-0 md:right-auto md:left-0 md:w-1/2 md:[mask-image:linear-gradient(to_left,transparent,black_45%)]">
            <Image
              src="/photos/IMG_1173.jpg"
              alt="مكياج عروس من إنجاز أكاديمية جلوبال بيوتي"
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
                تكوين بالدار البيضاء منذ 2020
              </AnimatedShinyText>
            </div>
          </BlurFade>
          <BlurFade delay={0.2}>
            <h1 className="max-w-3xl font-heading text-4xl font-semibold leading-tight text-balance md:text-6xl">
              كوني <span className="text-primary">Makeup Artist</span> بالدار البيضاء
            </h1>
          </BlurFade>
          <BlurFade delay={0.3}>
            <p className="mx-auto mt-6 max-w-xl text-lg text-muted-foreground">
              أكاديمية جلوبال بيوتي (GBA) تكوّن خبيرات المكياج الاحترافي بسيدي معروف، الدار
              البيضاء، شهادة GBA، وسائل تقنية كاملة، مواكبة نحو الإدماج المهني. الشينيون
              كخيار إضافي.
            </p>
          </BlurFade>
          <BlurFade delay={0.4}>
            <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row">
              <a href={whatsappHref("ar", "HERO")}>
                <ShimmerButton
                  background="linear-gradient(135deg, #d4af37 0%, #ca8a04 100%)"
                  className="px-8 py-4 text-base font-semibold text-[#141138]"
                >
                  احجزي مكانك
                </ShimmerButton>
              </a>
              <a
                href="#formations"
                className="cursor-pointer rounded-full border border-primary/30 px-8 py-4 text-base font-semibold text-foreground transition-colors hover:border-primary hover:text-primary"
              >
                اكتشفي التكوينات
              </a>
            </div>
          </BlurFade>
          <BlurFade delay={0.5}>
            <div className="mt-16 flex flex-wrap items-center justify-center gap-10 border-t border-primary/10 pt-10">
              <Stat value={21} suffix="" label="تقييما على غوغل، بمعدل 5,0" />
              <Stat value={6} suffix="" label="تلميذات كحد أقصى في المجموعة" />
              <Stat value={12} suffix="" label="حصة تكوينية" />
            </div>
          </BlurFade>
        </section>

        <section aria-label="باختصار" className="mx-auto max-w-3xl px-6 pt-4 pb-2 text-center">
          <p className="leading-relaxed text-foreground/90">
            أكاديمية جلوبال بيوتي مدرسة للمكياج والشينيون بسيدي معروف في الدار البيضاء، تعمل منذ 2020. تكوين Makeup Artist من 12 حصة بثمن 4500 درهم، وتكوين الشينيون من 10 حصص بثمن 3000 درهم، في مجموعات من 6 طالبات كحد أقصى، دون مستوى مسبق، مع شهادة GBA.
          </p>
          <p className="mt-3 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm">
            <Link href="/ar/formation-maquillage-casablanca" className="underline underline-offset-4 hover:text-primary">
              تكوين المكياج بالدار البيضاء
            </Link>
            <Link href="/ar/formation-chignons-casablanca" className="underline underline-offset-4 hover:text-primary">
              تكوين الشينيون بالدار البيضاء
            </Link>
          </p>
          <p className="mt-4 text-sm leading-relaxed text-foreground/80">
            منهجية محترفة: تدرّس الأكاديمية منهجية Tyma، خبيرة المكياج منذ أكثر من 11 سنة ومؤسِّسة GBA.{" "}
            <Link href="/ar/la-methode-tyma" className="underline underline-offset-4 hover:text-primary">
              اكتشفي منهجية Tyma
            </Link>
          </p>
        </section>

        <section id="formations" className="mx-auto max-w-6xl px-6 py-24">
          <BlurFade>
            <h2 className="mb-2 text-center font-heading text-3xl font-semibold md:text-4xl">
              تكوين Makeup Artist
            </h2>
            <p className="mx-auto mb-14 max-w-xl text-center text-muted-foreground">
              البرنامج الأكثر طلبًا، تؤطره أستاذات خبيرات، وسائل تقنية احترافية، شهادة GBA.
            </p>
          </BlurFade>
          <BlurFade>
            <div className="grid items-center gap-0 overflow-hidden rounded-3xl border border-primary/20 bg-card transition-all duration-300 hover:border-primary/40 hover:shadow-2xl hover:shadow-primary/10 md:grid-cols-2">
              <div className="relative h-64 w-full sm:h-80 md:order-2 md:h-full md:min-h-[320px]">
                <Image
                  src="/photos/IMG_4926.jpg"
                  alt="مكياج سهرة من إنجاز أكاديمية جلوبال بيوتي"
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="object-cover object-[50%_25%]"
                />
              </div>
              <div className="p-8 sm:p-10 md:order-1 md:p-14">
                <span className="mb-4 inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                  4500 درهم <span className="text-primary/60 line-through">5500 درهم</span>
                </span>
                <h3 className="mb-4 font-heading text-3xl font-semibold text-primary">
                  المكياج الاحترافي: Makeup Artist
                </h3>
                <p className="max-w-2xl text-muted-foreground">
                  تقنيات مكياج العرائس والسهرات والتصوير، منتجات احترافية، تكوين في الجانب
                  المهني لإطلاق النشاط الحر. 12 حصة، شهادة في النهاية.
                </p>
                <a
                  href="#sessions"
                  className="mt-6 inline-block cursor-pointer rounded-full border border-primary/40 px-6 py-2.5 text-sm font-semibold text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
                >
                  الدورات والأسعار
                </a>
              </div>
            </div>
          </BlurFade>

          <BlurFade delay={0.15}>
            <p className="mb-6 mt-16 text-center text-sm uppercase tracking-widest text-muted-foreground">
              كتكملة، بعد إتقان المكياج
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
                    href="/ar/formation-chignons-casablanca"
                    className="mt-4 inline-block text-sm font-semibold text-primary underline underline-offset-4"
                  >
                    اكتشفي تكوين الشينيون
                  </Link>
                </div>
              </BlurFade>
            ))}
          </div>
        </section>

        <SessionsSection lang="ar" />

        <section id="temoignages" className="bg-card px-6 py-24 text-center">
          <BlurFade>
            <h2 className="mb-4 font-heading text-3xl font-semibold md:text-4xl">
              تقييمات حقيقية على غوغل
            </h2>
            <p className="mb-8 text-lg text-muted-foreground">
              <span aria-hidden className="text-primary">★★★★★</span> 5,0 من 5 على 21 تقييما على خريطة غوغل
            </p>
            <a
              href="https://www.google.com/maps?cid=8559074135449049401"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block cursor-pointer rounded-full border border-primary/40 px-6 py-2.5 text-sm font-semibold text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
            >
              اقرئي التقييمات على غوغل
            </a>
          </BlurFade>
        </section>

        <WhySection lang="ar" />
        <GuidesSection lang="ar" />
        <FaqSection lang="ar" />
        <FinalCta lang="ar" />
      </main>
      <SiteFooter lang="ar" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd("ar")) }}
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
