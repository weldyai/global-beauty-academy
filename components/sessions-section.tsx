import { whatsappHref } from "@/lib/whatsapp";
import { ShimmerButton } from "@/components/ui/shimmer-button";
import { BlurFade } from "@/components/ui/blur-fade";

const content = {
  fr: {
    badge: "Inscriptions ouvertes",
    title: "Formation Makeup Artist : Formule phare",
    subtitle: "12 séances, groupes de 6 élèves maximum, certificat GBA.",
    priceNow: "4 500 DH",
    priceBefore: "5 500 DH",
    sessions: [
      {
        name: "Prochaine session",
        days: "Début de chaque mois",
        hours: "Inscriptions ouvertes en continu",
      },
      {
        name: "Jours et horaires",
        days: "Du lundi au vendredi",
        hours: "Matin ou après-midi, selon le groupe",
      },
    ],
    cta: "Réserver ma place",
  },
  ar: {
    badge: "التسجيل مفتوح",
    title: "تكوين المكياج الاحترافي: البرنامج الرئيسي",
    subtitle: "12 حصة، مجموعات من 6 تلميذات كحد أقصى، شهادة GBA.",
    priceNow: "4500 درهم",
    priceBefore: "5500 درهم",
    sessions: [
      {
        name: "الدورة المقبلة",
        days: "بداية كل شهر",
        hours: "التسجيل مفتوح بشكل مستمر",
      },
      {
        name: "الأيام والأوقات",
        days: "من الاثنين إلى الجمعة",
        hours: "صباحا أو بعد الزوال، حسب المجموعة",
      },
    ],
    cta: "احجزي مكانك",
  },
};

export function SessionsSection({ lang = "fr" }: { lang?: "fr" | "ar" }) {
  const t = content[lang];
  return (
    <section id="sessions" className="mx-auto max-w-6xl px-6 py-24">
      <BlurFade>
        <div className="mb-4 flex justify-center">
          <span className="rounded-full border border-primary/20 bg-primary/5 px-4 py-1 text-xs font-semibold uppercase tracking-wide text-primary">
            {t.badge}
          </span>
        </div>
        <h2 className="mb-2 text-center font-heading text-3xl font-semibold md:text-4xl">
          {t.title}
        </h2>
        <p className="mx-auto mb-10 max-w-xl text-center text-muted-foreground">{t.subtitle}</p>
        <div className="mb-12 flex items-center justify-center gap-3">
          <span className="font-heading text-4xl font-bold text-primary">{t.priceNow}</span>
          <span className="text-lg text-muted-foreground line-through">{t.priceBefore}</span>
        </div>
      </BlurFade>

      <div className="grid gap-6 sm:grid-cols-2">
        {t.sessions.map((s, i) => (
          <BlurFade key={s.name} delay={0.1 * i}>
            <div className="rounded-2xl border border-primary/10 bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/25 hover:shadow-xl hover:shadow-primary/5">
              <h3 className="mb-3 font-heading text-lg font-semibold text-primary">{s.name}</h3>
              <p className="text-sm text-foreground/90">{s.days}</p>
              <p className="text-sm text-muted-foreground">{s.hours}</p>
            </div>
          </BlurFade>
        ))}
      </div>

      <BlurFade delay={0.2}>
        <div className="mt-12 text-center">
          <a href={whatsappHref(lang, "SESSIONS")} className="inline-block">
            <ShimmerButton
              background="linear-gradient(135deg, #d4af37 0%, #ca8a04 100%)"
              className="px-8 py-4 text-base font-semibold text-[#141138]"
            >
              {t.cta}
            </ShimmerButton>
          </a>
        </div>
      </BlurFade>
    </section>
  );
}
