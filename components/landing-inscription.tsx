"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import Script from "next/script";
import { Award, GraduationCap, CalendarCheck, CalendarDays, Camera, ChevronDown, ChevronLeft, ChevronRight, ListChecks, Heart, House, Lightbulb, MapPin, Palette, Quote, Sparkles, Star, Sun, TrendingUp, Users, Wallet, X } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { ShimmerButton } from "@/components/ui/shimmer-button";
import { BlurFade } from "@/components/ui/blur-fade";
import { LegalLinks } from "@/components/legal-links";

const benefitIcons = [CalendarCheck, Users, Palette, Award];
const tileIcons = [CalendarDays, CalendarCheck, Sun, Users];
const factIcons = [Wallet, Award, CalendarCheck];
const pathIcons = [Heart, Sparkles, House, Camera];
const methodIcons = [Lightbulb, ListChecks, Users];

const googleReviews = [
  { name: "Yasmine P.", text: "C'était une formation complète et une expérience intéressante à Global Beauty Academy." },
  { name: "Bouchra E.", text: "L'école est magnifique… elle nous explique toutes les méthodes de travail." },
  { name: "Farida Z.", text: "Une formation de qualité, pertinente et professionnelle." },
];

const gallery = ["IMG_1167", "IMG_1170", "IMG_1175", "IMG_4926", "IMG_4980", "IMG_4932", "IMG_8977", "IMG_8158", "IMG_8156"];

const PIXEL_ID = "1125095737009317";
const TIKTOK_PIXEL_ID = "DCE1CHBC77UDL63HBC4G";
const WHATSAPP = "212708276986";

type Lang = "fr" | "ar";

const monthNames = {
  fr: ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"],
  ar: ["يناير", "فبراير", "مارس", "أبريل", "ماي", "يونيو", "يوليوز", "غشت", "شتنبر", "أكتوبر", "نونبر", "دجنبر"],
};

const content = {
  fr: {
    code: "LP-FR",
    message: "Bonjour, je souhaite réserver ma place pour la formation Makeup Artist (4 500 DH)",
    title: "Devenez Makeup Artist professionnelle en seulement 12 séances",
    subtitle:
      "Depuis 2020, Global Beauty Academy forme des Makeup Artists à Casablanca. Formation Makeup Artist avec certificat GBA à Sidi Maarouf : pratique dès la formation, matériel professionnel inclus.",
    since: "Depuis 2020 à Casablanca",
    cta: "Réserver ma place sur WhatsApp",
    ctaNote: "Réponse directe sur WhatsApp, sans engagement.",
    imageAlt: "Maquillage de mariée réalisé à Global Beauty Academy",
    galleryTitle: "Ce que vous pourrez réaliser après la formation",
    lightbox: { close: "Fermer", prev: "Photo précédente", next: "Photo suivante", open: "Agrandir la photo" },
    galleryAlts: ["Maquillage de mariée, coiffure ondulée", "Maquillage de mariée avec voile perlé", "Maquillage de mariée, regard baissé", "Maquillage de soirée glamour", "Maquillage de soirée, coiffure brushing", "Maquillage de soirée, regard sublimé", "Maquillage naturel lumineux, cabine de maquillage", "Maquillage teint éclatant, coiffure ondulée", "Maquillage sourire, cabine de maquillage"],
    facts: [
      { value: "4 500 DH", label: "au lieu de 5 500 DH" },
      { value: "Certificat", label: "Global Beauty Academy" },
      { value: "12 séances", label: "soit 375 DH par séance" },
    ],
    ratingLabel: "21 avis Google",
    level: "Formation pour débutantes : aucun niveau requis",
    reviewsTitle: "Ce que disent nos élèves",
    reviewsSource: "Avis Google · Global Beauty Academy",
    galleryMore: "Voir plus de réalisations",
    galleryLess: "Voir moins",
    resultsNote: "Réalisations de la formation. Résultats individuels, variables selon chaque élève.",
    methodTitle: "La méthode Tyma Makeup Artist",
    methodIntro: "Vous apprenez la méthode de Tyma Makeup Artist, pas à pas : les astuces de la professionnelle et l'organisation d'une vraie prestation.",
    method: [
      { title: "Les astuces de pro", desc: "Teint, yeux, mariée : les gestes et les repères qui font gagner du temps et du résultat." },
      { title: "L'organisation", desc: "Préparer son kit, gérer son temps et enchaîner les étapes comme sur une vraie prestation." },
      { title: "La pratique, étape par étape", desc: "Chaque technique est travaillée pas à pas." },
    ],
    roiTitle: "Le métier de Makeup Artist",
    roiPaths: ["Mariées", "Soirées & événements", "À domicile", "Shootings & photo"],
    roiPriceValue: "1 500 à 5 000 DH",
    roiPriceLabel: "par mariée · tarifs pratiqués, à titre indicatif",
    roiEqLabel: "Pour comparaison",
    roiEqLeft: "La formation",
    roiEqLeftValue: "4 500 DH",
    roiEqRight: "1 à 3 prestations mariée",
    roiNote: "Information à titre indicatif. Aucun revenu ni résultat n'est garanti.",
    faqTitle: "Vos questions",
    faq: [
      { q: "Combien coûte la formation ?", a: "4 500 DH au lieu de 5 500 DH pour la prochaine session, 12 séances." },
      { q: "Qui fournit les modèles ?", a: "Les modèles sont à la charge des élèves. L'école vous autorise à les amener à chaque séance." },
      { q: "Faut-il un niveau pour s'inscrire ?", a: "Non, la formation s'adresse aux débutantes : aucun niveau n'est requis." },
      { q: "Quand et où ont lieu les cours ?", a: "Du lundi au vendredi, en session du matin ou de l'après-midi ; les horaires s'adaptent au groupe. Prochaine session : {debut}, inscriptions en cours. À Sidi Maarouf, Casablanca." },
      { q: "Y a-t-il un certificat ?", a: "Oui, un certificat Global Beauty Academy est remis à la fin de la formation." },
      { q: "Comment réserver ma place ?", a: "Écrivez-nous sur WhatsApp : nous répondons directement, sans engagement. Les groupes sont de 6 élèves maximum : une fois le groupe complet, vous passez à la session du mois suivant." },
    ],
    benefitsTitle: "Ce que vous obtenez",
    benefits: [
      { title: "12 séances", desc: "Un programme complet de maquillage professionnel, du teint au maquillage mariée." },
      { title: "Pratique dès la formation", desc: "Vous pratiquez dès la formation, pas seulement en théorie." },
      { title: "Matériel professionnel inclus", desc: "Vous apprenez avec les produits et les outils utilisés par les professionnelles." },
      { title: "Certificat Global Beauty Academy", desc: "Remis à la fin de la formation pour lancer votre activité." },
    ],
    sessionsTitle: "Prochaine session",
    priceNow: "4 500 DH",
    priceBefore: "5 500 DH",
    perSession: "soit 375 DH par séance",
    openLabel: "Inscriptions ouvertes",
    tiles: [
      { big: "{Debut}", small: "Prochaine session" },
      { big: "Lundi → Vendredi", small: "Du lundi au vendredi" },
      { big: "Matin ou après-midi", small: "Horaires adaptés au groupe" },
      { big: "6 élèves max", small: "Par groupe" },
    ],
    sessionHint: "Groupe complet ? Vous passez à la session du mois suivant.",
    place: "Global Beauty Academy · Bd Abou Bakr El Kadiri, Panorama Offices, Sidi Maarouf, Casablanca",
    finalTitle: "Votre place vous attend",
    finalText: "Une école de confiance depuis 2020. Groupes de 6 élèves maximum, une nouvelle session chaque mois. Écrivez-nous sur WhatsApp dès maintenant pour réserver la vôtre.",
  },
  ar: {
    code: "LP-AR",
    message: "السلام، بغيت نحجز بلاصتي فتكوين Makeup Artist (4500 درهم)",
    title: "ولّي Makeup Artist محترفة فـ 12 حصة فقط",
    subtitle:
      "من 2020، Global Beauty Academy كتكوّن الـ Makeup Artists فالدار البيضاء. تكوين Makeup Artist بشهادة فسيدي معروف: تطبيق من نهار التكوين والأدوات الاحترافية مشمولة.",
    since: "من 2020 فالدار البيضاء",
    cta: "احجزي بلاصتك فواتساب",
    ctaNote: "جواب مباشر فواتساب، بلا التزام.",
    imageAlt: "ماكياج عروسة تخدم فأكاديمية Global Beauty Academy",
    galleryTitle: "شنو غادي تقدري تديري من بعد التكوين",
    lightbox: { close: "سدّي", prev: "الصورة اللي قبل", next: "الصورة اللي موراها", open: "كبّري الصورة" },
    galleryAlts: ["ماكياج عروسة، تسريحة مموجة", "ماكياج عروسة بالفوال", "ماكياج عروسة، نظرة نازلة", "ماكياج سهرة كلامورو", "ماكياج سهرة، تسريحة بروشينغ", "ماكياج سهرة، نظرة مزيانة", "ماكياج طبيعي منور، كابينة الماكياج", "ماكياج بشرة مشرقة، تسريحة مموجة", "ماكياج بالبسمة، كابينة الماكياج"],
    facts: [
      { value: "4500 درهم", label: "عوض 5500 درهم" },
      { value: "شهادة", label: "Global Beauty Academy" },
      { value: "12 حصة", label: "يعني 375 درهم للحصة" },
    ],
    ratingLabel: "21 تقييم على Google",
    level: "تكوين للمبتدئات: ما كاين حتى مستوى مطلوب",
    reviewsTitle: "شنو كيقولو التلميذات ديالنا",
    reviewsSource: "تقييمات Google · Global Beauty Academy",
    galleryMore: "شوفي بزاف د النماذج",
    galleryLess: "شوفي أقل",
    resultsNote: "نماذج من خدمة التكوين. النتيجة كتختلف من وحدة لوحدة.",
    methodTitle: "طريقة Tyma Makeup Artist",
    methodIntro: "كتتعلمي طريقة Tyma Makeup Artist خطوة بخطوة: حيل المحترفين وتنظيم الخدمة الحقيقية.",
    method: [
      { title: "حيل المحترفين", desc: "تحضير البشرة، العيون، العروسة: الحركات والمقاييس اللي كتربح ليك الوقت والنتيجة." },
      { title: "التنظيم", desc: "كيفاش تجهزي الكيت ديالك، تسيري وقتك وتدوزي المراحل بحال فخدمة حقيقية." },
      { title: "التطبيق خطوة بخطوة", desc: "كل تقنية كتخدميها مرحلة بمرحلة." },
    ],
    roiTitle: "مهنة Makeup Artist",
    roiPaths: ["العرائس", "السهرات والمناسبات", "فالدار عند الزبونة", "التصوير"],
    roiPriceValue: "من 1500 إلى 5000 درهم",
    roiPriceLabel: "على كل عرس · أثمنة مطبقة، للمعلومة فقط",
    roiEqLabel: "للمقارنة",
    roiEqLeft: "التكوين",
    roiEqLeftValue: "4500 درهم",
    roiEqRight: "1 حتى 3 عراسات",
    roiNote: "معلومة للإرشاد فقط. ما كاين حتى ضمان ديال المداخيل ولا النتايج.",
    faqTitle: "أسئلتكم",
    faq: [
      { q: "شحال ثمن التكوين؟", a: "4500 درهم عوض 5500 درهم للدورة الجاية، 12 حصة." },
      { q: "شكون كيجيب الموديلات؟", a: "الموديلات على حساب التلميذات. المدرسة كتسمح ليك تجيبيهم فكل حصة." },
      { q: "واش خاصني مستوى باش نسجل؟", a: "لا، التكوين موجه للمبتدئات: ما كاين حتى مستوى مطلوب." },
      { q: "فوقاش وفين كتكون الحصص؟", a: "من الاثنين للجمعة، دورة الصباح ولا دورة العشية، والوقت كيتكيف مع المجموعة. الدورة الجاية: {debut}، التسجيل مفتوح. فسيدي معروف، الدار البيضاء." },
      { q: "واش كاينة شهادة؟", a: "إيه، كتتسلمي شهادة Global Beauty Academy فآخر التكوين." },
      { q: "كيفاش نحجز بلاصتي؟", a: "كتبي لينا فواتساب: كنجاوبو مباشرة، بلا التزام. المجموعات فيها 6 تلميذات فأقصى تقدير: ملي كتكمل، كتدوزي للدورة د الشهر اللي من بعد." },
    ],
    benefitsTitle: "شنو غادي تاخدي",
    benefits: [
      { title: "12 حصة", desc: "برنامج كامل فالماكياج الاحترافي، من تحضير البشرة حتى ماكياج العروسة." },
      { title: "تطبيق من نهار التكوين", desc: "كتطبقي من نهار التكوين، ماشي غير نظري." },
      { title: "أدوات احترافية مشمولة", desc: "كتتعلمي بنفس المنتوجات والأدوات اللي كتخدم بيها المحترفات." },
      { title: "شهادة Global Beauty Academy", desc: "كتتسلميها فآخر التكوين باش تبداي خدمتك." },
    ],
    sessionsTitle: "الدورة الجاية",
    priceNow: "4500 درهم",
    priceBefore: "5500 درهم",
    perSession: "يعني 375 درهم للحصة",
    openLabel: "التسجيل مفتوح",
    tiles: [
      { big: "{Debut}", small: "الدورة الجاية" },
      { big: "الاثنين ← الجمعة", small: "من الاثنين للجمعة" },
      { big: "الصباح ولا العشية", small: "الوقت كيتكيف مع المجموعة" },
      { big: "6 تلميذات", small: "فكل مجموعة" },
    ],
    sessionHint: "المجموعة كملات؟ كتدوزي للدورة د الشهر اللي من بعد.",
    place: "Global Beauty Academy · شارع أبو بكر القادري، بانوراما أوفيس، سيدي معروف، الدار البيضاء",
    finalTitle: "بلاصتك كتسناك",
    finalText: "مدرسة موثوقة من 2020. مجموعات من 6 تلميذات فأقصى تقدير، ودورة جديدة كل شهر. كتبي لينا فواتساب دابا باش تحجزي بلاصتك.",
  },
};

const chignonsContent = {
  fr: {
    code: "LP-CH-FR",
    message: "Bonjour, je souhaite réserver ma place pour la formation chignons (3 000 DH)",
    title: "Devenez spécialiste des chignons en seulement 10 séances",
    subtitle:
      "Depuis 2020, Global Beauty Academy forme à Casablanca. Formation chignons / hairstyle avec certificat GBA à Sidi Maarouf : pratique dès la formation, matériel professionnel inclus.",
    facts: [
      { value: "3 000 DH", label: "au lieu de 4 000 DH" },
      { value: "Certificat", label: "Global Beauty Academy" },
      { value: "10 séances", label: "soit 300 DH par séance" },
    ],
    methodTitle: "Notre méthode",
    methodIntro: "",
    method: [
      { title: "Les astuces de pro", desc: "Les gestes et les repères qui font gagner du temps et du résultat." },
      { title: "L'organisation", desc: "Préparer son matériel, gérer son temps et enchaîner les étapes comme sur une vraie prestation." },
      { title: "La pratique, étape par étape", desc: "Chaque technique est travaillée pas à pas." },
    ],
    faq: [
      { q: "Combien coûte la formation ?", a: "3 000 DH au lieu de 4 000 DH pour la prochaine session, 10 séances." },
      { q: "Qui fournit les modèles ?", a: "Les modèles sont à la charge des élèves. L'école vous autorise à les amener à chaque séance." },
      { q: "Faut-il un niveau pour s'inscrire ?", a: "Non, la formation s'adresse aux débutantes : aucun niveau n'est requis." },
      { q: "Quand et où ont lieu les cours ?", a: "Du lundi au vendredi, en session du matin ou de l'après-midi ; les horaires s'adaptent au groupe. Prochaine session : {debut}, inscriptions en cours. À Sidi Maarouf, Casablanca." },
      { q: "Y a-t-il un certificat ?", a: "Oui, un certificat Global Beauty Academy est remis à la fin de la formation." },
      { q: "Comment réserver ma place ?", a: "Écrivez-nous sur WhatsApp : nous répondons directement, sans engagement. Les groupes sont de 6 élèves maximum : une fois le groupe complet, vous passez à la session du mois suivant." },
    ],
    benefits: [
      { title: "10 séances", desc: "Un programme complet de chignons, étape par étape." },
      { title: "Pratique dès la formation", desc: "Vous pratiquez dès la formation, pas seulement en théorie." },
      { title: "Matériel professionnel inclus", desc: "Vous apprenez avec les produits et les outils utilisés par les professionnelles." },
      { title: "Certificat Global Beauty Academy", desc: "Remis à la fin de la formation pour lancer votre activité." },
    ],
    priceNow: "3 000 DH",
    priceBefore: "4 000 DH",
    perSession: "soit 300 DH par séance",
  },
  ar: {
    code: "LP-CH-AR",
    message: "السلام، بغيت نحجز بلاصتي فتكوين الشينيون (3000 درهم)",
    title: "ولّي متخصصة فالشينيون فـ 10 حصص فقط",
    subtitle:
      "من 2020، Global Beauty Academy كتكوّن فالدار البيضاء. تكوين الشينيون / الهيرستايل بشهادة فسيدي معروف: تطبيق من نهار التكوين والأدوات الاحترافية مشمولة.",
    facts: [
      { value: "3000 درهم", label: "عوض 4000 درهم" },
      { value: "شهادة", label: "Global Beauty Academy" },
      { value: "10 حصص", label: "يعني 300 درهم للحصة" },
    ],
    methodTitle: "طريقتنا",
    methodIntro: "",
    method: [
      { title: "حيل المحترفين", desc: "الحركات والمقاييس اللي كتربح ليك الوقت والنتيجة." },
      { title: "التنظيم", desc: "كيفاش تجهزي الأدوات ديالك، تسيري وقتك وتدوزي المراحل بحال فخدمة حقيقية." },
      { title: "التطبيق خطوة بخطوة", desc: "كل تقنية كتخدميها مرحلة بمرحلة." },
    ],
    faq: [
      { q: "شحال ثمن التكوين؟", a: "3000 درهم عوض 4000 درهم للدورة الجاية، 10 حصص." },
      { q: "شكون كيجيب الموديلات؟", a: "الموديلات على حساب التلميذات. المدرسة كتسمح ليك تجيبيهم فكل حصة." },
      { q: "واش خاصني مستوى باش نسجل؟", a: "لا، التكوين موجه للمبتدئات: ما كاين حتى مستوى مطلوب." },
      { q: "فوقاش وفين كتكون الحصص؟", a: "من الاثنين للجمعة، دورة الصباح ولا دورة العشية، والوقت كيتكيف مع المجموعة. الدورة الجاية: {debut}، التسجيل مفتوح. فسيدي معروف، الدار البيضاء." },
      { q: "واش كاينة شهادة؟", a: "إيه، كتتسلمي شهادة Global Beauty Academy فآخر التكوين." },
      { q: "كيفاش نحجز بلاصتي؟", a: "كتبي لينا فواتساب: كنجاوبو مباشرة، بلا التزام. المجموعات فيها 6 تلميذات فأقصى تقدير: ملي كتكمل، كتدوزي للدورة د الشهر اللي من بعد." },
    ],
    benefits: [
      { title: "10 حصص", desc: "برنامج كامل فالشينيون، خطوة بخطوة." },
      { title: "تطبيق من نهار التكوين", desc: "كتطبقي من نهار التكوين، ماشي غير نظري." },
      { title: "أدوات احترافية مشمولة", desc: "كتتعلمي بنفس المنتوجات والأدوات اللي كتخدم بيها المحترفات." },
      { title: "شهادة Global Beauty Academy", desc: "كتتسلميها فآخر التكوين باش تبداي خدمتك." },
    ],
    priceNow: "3000 درهم",
    priceBefore: "4000 درهم",
    perSession: "يعني 300 درهم للحصة",
  },
};

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
    ttq?: { track: (event: string, params?: Record<string, unknown>) => void };
  }
}

function IconCards({ items, icons, cols }: { items: { title: string }[]; icons: LucideIcon[]; cols: string }) {
  return (
    <div className={`grid grid-cols-2 gap-3 ${cols}`}>
      {items.map((item, i) => {
        const Icon = icons[i];
        return (
          <div
            key={item.title}
            className={`flex flex-col items-center justify-center gap-4 rounded-2xl border border-primary/30 bg-card px-3 py-7 text-center shadow-lg shadow-primary/5 ${items.length % 2 === 1 ? "max-sm:last:col-span-2" : ""}`}
          >
            <span className="flex size-14 items-center justify-center rounded-full bg-primary text-[#141138]">
              <Icon className="size-7" aria-hidden />
            </span>
            <h3 className="font-heading text-lg font-bold leading-tight text-white sm:text-xl">{item.title}</h3>
          </div>
        );
      })}
    </div>
  );
}

function WhatsAppIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.14-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.08.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.7.63.71.23 1.36.2 1.88.12.57-.09 1.76-.72 2-1.41.25-.69.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35zM12.04 2a9.93 9.93 0 0 0-8.5 15.05L2 22l5.07-1.33A9.93 9.93 0 1 0 12.04 2zm0 18.15c-1.5 0-2.96-.4-4.24-1.16l-.3-.18-3.01.79.8-2.93-.2-.31a8.2 8.2 0 1 1 6.95 3.79z" />
    </svg>
  );
}

function CtaButton({ lang, label, className = "", message, code }: { lang: Lang; label: string; className?: string; message: string; code: string }) {
  const href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(`${message} (${code})`)}`;
  return (
    <span
      className={`relative mx-auto flex overflow-hidden rounded-full p-[3px] shadow-[0_0_26px_rgba(37,211,102,0.55)] ${className.includes("w-full") ? "w-full max-w-md" : "w-fit"}`}
    >
      <span
        aria-hidden
        className="absolute inset-[-100%] animate-[spin_2.4s_linear_infinite] bg-[conic-gradient(from_0deg,transparent_0deg,transparent_200deg,#25D366_300deg,#b6ffd2_345deg,transparent_360deg)] motion-reduce:animate-none"
      />
    <ShimmerButton
      type="button"
      onClick={() => {
        try {
          if (!sessionStorage.getItem("gba_lead_sent")) {
            window.fbq?.("track", "Lead", { content_name: code });
            window.ttq?.track("Contact", { content_name: code });
            sessionStorage.setItem("gba_lead_sent", "1");
          }
        } catch {
          window.fbq?.("track", "Lead", { content_name: code });
          window.ttq?.track("Contact", { content_name: code });
        }
        setTimeout(() => window.location.assign(href), 200);
      }}
      background="linear-gradient(135deg, #d4af37 0%, #ca8a04 100%)"
      shimmerColor="#25D366"
      shimmerSize="0.1em"
      className={`relative w-full gap-2.5 px-8 py-4 text-base font-bold text-[#141138] ${className}`}
    >
      <WhatsAppIcon className="size-6 shrink-0" />
      {label}
    </ShimmerButton>
    </span>
  );
}

function Lightbox({ lang, index, onChange }: { lang: Lang; index: number | null; onChange: (i: number | null) => void }) {
  const t = content[lang];
  const touchX = useRef<number | null>(null);
  const total = gallery.length;

  useEffect(() => {
    if (index === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onChange(null);
      if (e.key === "ArrowLeft") onChange((index! + total - 1) % total);
      if (e.key === "ArrowRight") onChange((index! + 1) % total);
    }
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [index, onChange, total]);

  if (index === null) return null;
  const go = (delta: number) => onChange((index + total + delta) % total);

  return (
    <div
      dir="ltr"
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/90"
      onClick={() => onChange(null)}
      onTouchStart={(e) => {
        touchX.current = e.touches[0].clientX;
      }}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        touchX.current = null;
        if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
      }}
    >
      <div className="relative h-[80vh] w-full max-w-3xl" onClick={(e) => e.stopPropagation()}>
        <Image
          src={`/photos/${gallery[index]}.jpg`}
          alt={t.galleryAlts[index]}
          fill
          sizes="(min-width: 768px) 768px, 100vw"
          className="object-contain"
        />
      </div>
      <button type="button" aria-label={t.lightbox.close} onClick={() => onChange(null)} className="absolute top-4 right-4 flex size-11 items-center justify-center rounded-full bg-white/15 text-white">
        <X className="size-6" aria-hidden />
      </button>
      <button type="button" aria-label={t.lightbox.prev} onClick={(e) => { e.stopPropagation(); go(-1); }} className="absolute left-3 flex size-11 items-center justify-center rounded-full bg-white/15 text-white">
        <ChevronLeft className="size-6" aria-hidden />
      </button>
      <button type="button" aria-label={t.lightbox.next} onClick={(e) => { e.stopPropagation(); go(1); }} className="absolute right-3 flex size-11 items-center justify-center rounded-full bg-white/15 text-white">
        <ChevronRight className="size-6" aria-hidden />
      </button>
    </div>
  );
}

function StickyCta({ lang, show, message, code }: { lang: Lang; show: boolean; message: string; code: string }) {
  const t = content[lang];
  return (
    <div
      aria-hidden={!show}
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-primary/20 bg-background/95 px-4 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur transition-transform duration-300 ${show ? "translate-y-0" : "translate-y-full"}`}
    >
      <div className={show ? "" : "pointer-events-none invisible"}>
        <CtaButton lang={lang} label={t.cta} message={message} code={code} className="w-full max-w-md py-3" />
      </div>
    </div>
  );
}

export function LandingInscription({ lang, formation = "makeup" }: { lang: Lang; formation?: "makeup" | "chignons" }) {
  const isChignons = formation === "chignons";
  const base = isChignons ? { ...content[lang], ...chignonsContent[lang] } : content[lang];
  const month = useSyncExternalStore(
    () => () => {},
    () => (new Date().getMonth() + 1) % 12,
    () => null,
  );
  const debut =
    month === null
      ? lang === "fr" ? "début de chaque mois" : "بداية كل شهر"
      : `${lang === "fr" ? "début" : "بداية"} ${monthNames[lang][month]}`;
  const fill = (text: string) => text.replace("{Debut}", debut.charAt(0).toUpperCase() + debut.slice(1)).replace("{debut}", debut);
  const t = {
    ...base,
    faq: base.faq.map((f) => ({ ...f, a: fill(f.a) })),
    tiles: base.tiles.map((x) => ({ ...x, big: fill(x.big) })),
  };
  const [lightbox, setLightbox] = useState<number | null>(null);
  const [ctaVisible, setCtaVisible] = useState(true);
  const [showAll, setShowAll] = useState(false);
  const heroCtaRef = useRef<HTMLDivElement>(null);
  const midCtaRef = useRef<HTMLDivElement>(null);
  const finalCtaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const targets = [heroCtaRef.current, midCtaRef.current, finalCtaRef.current].filter((el): el is HTMLDivElement => el !== null);
    if (targets.length === 0) return;
    const visible = new Set<Element>();
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) visible.add(entry.target);
        else visible.delete(entry.target);
      }
      setCtaVisible(visible.size > 0);
    });
    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <Script id="meta-pixel" strategy="afterInteractive">
        {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${PIXEL_ID}');fbq('track','PageView');`}
      </Script>

      <Script id="tiktok-pixel" strategy="afterInteractive">
        {`!function (w, d, t) {w.TiktokAnalyticsObject=t;var ttq=w[t]=w[t]||[];ttq.methods=["page","track","identify","instances","debug","on","off","once","ready","alias","group","enableCookie","disableCookie","holdConsent","revokeConsent","grantConsent"],ttq.setAndDefer=function(t,e){t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}};for(var i=0;i<ttq.methods.length;i++)ttq.setAndDefer(ttq,ttq.methods[i]);ttq.instance=function(t){for(var e=ttq._i[t]||[],n=0;n<ttq.methods.length;n++)ttq.setAndDefer(e,ttq.methods[n]);return e},ttq.load=function(e,n){var r="https://analytics.tiktok.com/i18n/pixel/events.js",o=n&&n.partner;ttq._i=ttq._i||{},ttq._i[e]=[],ttq._i[e]._u=r,ttq._t=ttq._t||{},ttq._t[e]=+new Date,ttq._o=ttq._o||{},ttq._o[e]=n||{};n=document.createElement("script");n.type="text/javascript",n.async=!0,n.src=r+"?sdkid="+e+"&lib="+t;e=document.getElementsByTagName("script")[0];e.parentNode.insertBefore(n,e)};ttq.load('${TIKTOK_PIXEL_ID}');ttq.page();}(window, document, 'ttq');`}
      </Script>

      <header dir="ltr" className="flex items-center justify-center gap-3 border-b border-primary/25 px-6 py-4" aria-label="Global Beauty Academy">
        <span
          aria-hidden
          className="h-[34px] w-[84px] bg-gradient-to-br from-[#f3d77a] via-[#d4af37] to-[#a8861f]"
          style={{
            WebkitMaskImage: "url(/logo-mask.png)",
            maskImage: "url(/logo-mask.png)",
            WebkitMaskSize: "contain",
            maskSize: "contain",
            WebkitMaskRepeat: "no-repeat",
            maskRepeat: "no-repeat",
            WebkitMaskPosition: "center",
            maskPosition: "center",
          }}
        />
        <span className="flex flex-col border-l border-primary/50 pl-3 text-left">
          <span className="font-heading text-[13px] font-semibold tracking-[0.04em] text-foreground">Global Beauty</span>
          <span className="mt-0.5 text-[9px] font-medium uppercase tracking-[0.28em] text-primary">Academy · Casablanca</span>
        </span>
      </header>

      <main className="flex-1 pb-24">
        <section className="relative overflow-hidden px-6 pt-8 pb-16">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_10%,rgba(212,175,55,0.12),transparent_60%)]" />
          <div className="relative mx-auto flex max-w-2xl flex-col items-center text-center">
            <BlurFade delay={0.05}>
              <div className="flex flex-wrap items-center justify-center gap-2">
                <span className="rounded-full bg-primary px-4 py-1 text-xs font-semibold text-[#141138]">
                  {t.since}
                </span>
              </div>
            </BlurFade>
            <BlurFade delay={0.1}>
              <h1 className="mt-6 font-heading text-3xl font-semibold leading-tight text-balance md:text-5xl">
                {t.title}
              </h1>
            </BlurFade>
            <BlurFade delay={0.15}>
              <p className="mt-3 max-w-xl text-base text-muted-foreground md:text-lg">{t.subtitle}</p>
            </BlurFade>
            <BlurFade delay={0.2}>
              <div className="mt-6 flex items-center justify-center gap-3">
                <span className="font-heading text-4xl font-bold text-primary">{t.priceNow}</span>
                <span className="whitespace-nowrap text-lg text-muted-foreground line-through">{t.priceBefore}</span>
              </div>
              {t.perSession && <p className="mt-1 text-sm font-medium text-primary/90">{t.perSession}</p>}
              <div ref={heroCtaRef} className="mt-6">
                <CtaButton lang={lang} label={t.cta} message={t.message} code={t.code} />
              </div>
              <p className="mt-3 text-xs text-muted-foreground">{t.ctaNote}</p>
            </BlurFade>
            {!isChignons && <BlurFade delay={0.35} className="w-full max-w-xl">
              <div className="relative mt-10 aspect-[4/3] w-full overflow-hidden rounded-2xl border border-primary/10">
                <Image
                  src="/photos/IMG_1173.jpg"
                  alt={t.imageAlt}
                  fill
                  priority
                  sizes="(min-width: 768px) 576px, 100vw"
                  className="object-cover object-[50%_22%]"
                />
              </div>
            </BlurFade>}
          </div>
        </section>

        <section className="mx-auto max-w-4xl px-6 pb-12">
          <div className="grid grid-cols-3 gap-3">
            {t.facts.map((item, i) => {
              const Icon = factIcons[i];
              return (
                <div key={item.value} className="flex flex-col items-center rounded-2xl border border-primary/30 bg-card px-2 py-5 text-center shadow-lg shadow-primary/5">
                  <span className="mb-3 flex size-11 items-center justify-center rounded-full bg-primary text-[#141138]">
                    <Icon className="size-6" aria-hidden />
                  </span>
                  <span className="font-heading text-lg font-bold leading-tight text-primary md:text-2xl">{item.value}</span>
                  <span className="mt-1 text-xs leading-tight text-foreground/80 md:text-sm">{item.label}</span>
                </div>
              );
            })}
          </div>
          <p className="mt-4 flex items-center justify-center gap-3 rounded-2xl border border-primary/30 bg-primary/10 px-4 py-4 text-center text-base font-semibold md:text-lg">
            <GraduationCap className="size-7 shrink-0 text-primary" aria-hidden />
            {t.level}
          </p>
        </section>

        {!isChignons && <><section className="mx-auto max-w-4xl px-6 pb-16">
          <BlurFade>
            <h2 className="mb-8 text-center font-heading text-2xl font-semibold md:text-3xl">{t.galleryTitle}</h2>
          </BlurFade>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {gallery.map((name, i) => (i < 6 || showAll) && (
              <BlurFade key={name} delay={0.06 * i}>
                <button
                  type="button"
                  aria-label={`${t.lightbox.open} : ${t.galleryAlts[i]}`}
                  onClick={() => setLightbox(i)}
                  className="relative block aspect-[3/4] w-full cursor-zoom-in overflow-hidden rounded-xl border border-primary/10"
                >
                  <Image
                    src={`/photos/${name}.jpg`}
                    alt={t.galleryAlts[i]}
                    fill
                    sizes="(min-width: 640px) 256px, 50vw"
                    className="object-cover object-top"
                  />
                </button>
              </BlurFade>
            ))}
          </div>
          <div className="mt-6 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAll((v) => !v)}
              aria-expanded={showAll}
              className="rounded-full border border-primary/40 px-6 py-2 text-sm font-semibold text-primary transition hover:bg-primary/10"
            >
              {showAll ? t.galleryLess : t.galleryMore}
            </button>
          </div>
        </section>

        <p className="mx-auto -mt-8 mb-12 max-w-4xl px-6 text-center text-xs text-muted-foreground">{t.resultsNote}</p></>}

        <section className="bg-card/40 px-6 py-14">
        <div className="mx-auto max-w-4xl">
          <BlurFade>
            <h2 className="mb-8 text-center font-heading text-2xl font-semibold text-primary md:text-3xl">{t.methodTitle}</h2>
          </BlurFade>
          <IconCards items={t.method} icons={methodIcons} cols="sm:grid-cols-3" />
        </div>
        </section>

        <section className="mx-auto max-w-4xl px-6 pb-16">
          <BlurFade>
            <h2 className="mb-3 text-center font-heading text-2xl font-semibold md:text-3xl">{t.reviewsTitle}</h2>
            <div className="mb-8 flex flex-col items-center gap-1">
              <div className="flex gap-1 text-primary" aria-label="5 sur 5">
                {[0, 1, 2, 3, 4].map((n) => (
                  <Star key={n} className="size-6 fill-current" aria-hidden />
                ))}
              </div>
              <p className="text-sm text-muted-foreground">
                <span className="font-heading text-lg font-bold text-foreground">5,0/5</span> · {t.ratingLabel}
              </p>
            </div>
          </BlurFade>
          <div className="grid gap-5 md:grid-cols-3">
            {googleReviews.map((rv, i) => (
              <BlurFade key={rv.name} delay={0.08 * i}>
                <figure className="relative h-full rounded-2xl border border-primary/20 bg-card p-6 shadow-lg shadow-primary/5">
                  <Quote className="absolute -top-3 left-5 size-8 rounded-full bg-primary p-1.5 text-[#141138]" aria-hidden />
                  <div className="mb-3 flex gap-0.5 text-primary" aria-hidden>
                    {[0, 1, 2, 3, 4].map((n) => (
                      <Star key={n} className="size-4 fill-current" />
                    ))}
                  </div>
                  <blockquote dir="ltr" lang="fr" className="text-left text-sm leading-relaxed text-foreground/90">
                    « {rv.text} »
                  </blockquote>
                  <figcaption className="mt-4 text-xs text-muted-foreground">
                    <span className="font-semibold text-foreground">{rv.name}</span> · {t.reviewsSource}
                  </figcaption>
                </figure>
              </BlurFade>
            ))}
          </div>
        </section>

        {!isChignons && <section className="bg-card px-6 py-14">
          <BlurFade>
            <div className="mx-auto max-w-2xl text-center">
              <span className="mx-auto mb-4 flex size-14 items-center justify-center rounded-full bg-primary/15 text-primary">
                <TrendingUp className="size-7" aria-hidden />
              </span>
              <h2 className="mb-8 font-heading text-2xl font-semibold text-primary md:text-3xl">{t.roiTitle}</h2>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {t.roiPaths.map((label, i) => {
                  const Icon = pathIcons[i];
                  return (
                    <div key={label} className="flex flex-col items-center gap-3 rounded-2xl border border-primary/20 bg-background/40 px-2 py-5">
                      <span className="flex size-12 items-center justify-center rounded-full bg-primary text-[#141138]">
                        <Icon className="size-6" aria-hidden />
                      </span>
                      <span className="text-sm font-semibold leading-tight">{label}</span>
                    </div>
                  );
                })}
              </div>
              <div className="mt-6 rounded-2xl border border-primary/30 bg-primary/10 px-4 py-5">
                <p className="font-heading text-3xl font-bold text-primary md:text-4xl">{t.roiPriceValue}</p>
                <p className="mt-1 text-xs text-foreground/80 md:text-sm">{t.roiPriceLabel}</p>
              </div>
              <p className="mt-6 text-xs font-semibold uppercase tracking-wide text-muted-foreground">{t.roiEqLabel}</p>
              <div className="mt-2 flex items-center justify-center gap-3">
                <div className="flex-1 rounded-xl border border-primary/20 bg-background/40 px-3 py-3">
                  <p className="font-heading text-xl font-bold text-primary">{t.roiEqLeftValue}</p>
                  <p className="text-xs text-foreground/80">{t.roiEqLeft}</p>
                </div>
                <span className="text-2xl font-bold text-primary" aria-hidden>≈</span>
                <div className="flex-1 rounded-xl border border-primary/20 bg-background/40 px-3 py-3 text-sm font-semibold">
                  {t.roiEqRight}
                </div>
              </div>
              <p className="mt-4 text-xs text-muted-foreground">{t.roiNote}</p>
            </div>
          </BlurFade>
        </section>}

        <section className="mx-auto max-w-4xl px-6 py-16">
          <BlurFade>
            <h2 className="mb-8 text-center font-heading text-2xl font-semibold md:text-3xl">{t.benefitsTitle}</h2>
          </BlurFade>
          <IconCards items={t.benefits} icons={benefitIcons} cols="sm:grid-cols-4" />
          <div ref={midCtaRef} className="mt-10 flex justify-center">
            <CtaButton lang={lang} label={t.cta} message={t.message} code={t.code} />
          </div>
        </section>

        <section className="bg-card/40 px-6 py-14">
        <div className="mx-auto max-w-4xl">
          <BlurFade>
            <h2 className="mb-4 text-center font-heading text-2xl font-semibold md:text-3xl">{t.sessionsTitle}</h2>
            <p className="mx-auto mb-8 flex w-fit items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-4 py-1.5 text-sm font-semibold text-primary">
              <span className="relative flex size-2.5">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary opacity-75" />
                <span className="relative inline-flex size-2.5 rounded-full bg-primary" />
              </span>
              {t.openLabel}
            </p>
          </BlurFade>
          <div className="mx-auto grid max-w-xl grid-cols-2 gap-3">
            {t.tiles.map((x, i) => {
              const Icon = tileIcons[i];
              return (
                <BlurFade key={i} delay={0.08 * i}>
                  <div className="flex h-full flex-col items-center rounded-2xl border border-primary/20 bg-card px-3 py-5 text-center shadow-lg shadow-primary/5">
                    <span className="mb-3 flex size-12 items-center justify-center rounded-full bg-primary text-[#141138]">
                      <Icon className="size-6" aria-hidden />
                    </span>
                    <span className="font-heading text-lg font-bold leading-tight text-primary">{x.big}</span>
                    <span className="mt-1 text-xs text-foreground/70">{x.small}</span>
                  </div>
                </BlurFade>
              );
            })}
          </div>
          <p className="mx-auto mt-6 max-w-md text-center text-sm font-medium text-foreground/90">{t.sessionHint}</p>
          <p className="mt-4 flex items-center justify-center gap-1.5 text-center text-xs text-muted-foreground">
            <MapPin className="size-4 shrink-0 text-primary" aria-hidden />
            {t.place}
          </p>
        </div>
        </section>

        <section className="mx-auto max-w-2xl px-6 pb-16">
          <h2 className="mb-6 text-center font-heading text-2xl font-semibold md:text-3xl">{t.faqTitle}</h2>
          <div className="space-y-3">
            {t.faq.map((f) => (
              <details key={f.q} className="group rounded-xl border border-primary/15 bg-card px-5 py-4">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-3 font-semibold">
                  {f.q}
                  <ChevronDown className="size-5 shrink-0 text-primary transition-transform group-open:rotate-180" aria-hidden />
                </summary>
                <p className="mt-3 text-sm text-muted-foreground">{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="border-t border-primary/10 px-6 pt-16 text-center">
          <BlurFade>
            <h2 className="font-heading text-2xl font-semibold md:text-3xl">{t.finalTitle}</h2>
            <p className="mx-auto mt-3 max-w-md text-muted-foreground">{t.finalText}</p>
            <div ref={finalCtaRef} className="mt-8">
              <CtaButton lang={lang} label={t.cta} message={t.message} code={t.code} />
            </div>
          </BlurFade>
        </section>
      </main>

      <footer className="px-6 pt-10 pb-28 text-center">
        <LegalLinks lang={lang} />
        <p className="mt-3 text-xs text-muted-foreground/70">
          © {new Date().getFullYear()} Global Beauty Academy SARL · RC 481441 · IF 47275175 · ICE 002662626000066
        </p>
      </footer>

      <Lightbox lang={lang} index={lightbox} onChange={setLightbox} />
      <StickyCta lang={lang} show={!ctaVisible && lightbox === null} message={t.message} code={t.code} />
    </>
  );
}
