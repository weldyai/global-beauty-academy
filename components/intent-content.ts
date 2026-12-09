import type { GuideLang, GuideSlug } from "@/components/guides-content";

export type IntentSlug = "formation-maquillage-casablanca" | "formation-chignons-casablanca";

export const intentSlugs: IntentSlug[] = ["formation-maquillage-casablanca", "formation-chignons-casablanca"];

export const intentDates = { modified: "2026-12-09" };

export function intentPath(slug: IntentSlug, lang: GuideLang): string {
  return lang === "ar" ? `/ar/${slug}` : `/${slug}`;
}

export interface Intent {
  title: string;
  description: string;
  h1: string;
  answer: string;
  courseName: string;
  courseDescription: string;
  price: string;
  facts: { label: string; value: string }[];
  sections: { h: string; p?: string[]; list?: string[] }[];
  faq: { q: string; a: string }[];
  guides: GuideSlug[];
  cta: string;
  ui: {
    home: string;
    factsLabel: string;
    faqLabel: string;
    guidesLabel: string;
    otherLabel: string;
    updated: string;
  };
}

export const intents: Record<IntentSlug, Record<GuideLang, Intent>> = {
  "formation-maquillage-casablanca": {
    fr: {
      title: "Formation Maquillage Professionnel à Casablanca : Makeup Artist, 12 séances",
      description:
        "Formation Makeup Artist à Sidi Maarouf, Casablanca : 12 séances, groupes de 6 élèves, 4 500 DH, certificat GBA. Aucun niveau requis, nouvelle session chaque mois.",
      h1: "Formation de maquillage professionnel à Casablanca",
      answer:
        "Global Beauty Academy propose à Sidi Maarouf, Casablanca, une formation Makeup Artist de 12 séances à 4 500 DH, en groupes de 6 élèves maximum, du lundi au vendredi. Aucun niveau n'est requis, le matériel professionnel est inclus et un certificat GBA est remis à la fin. Une nouvelle session démarre chaque mois.",
      courseName: "Maquillage professionnel (Makeup Artist)",
      courseDescription:
        "Formation Makeup Artist en 12 séances : du teint au maquillage de mariée, de soirée et éditorial, avec pratique dès la formation et certificat Global Beauty Academy.",
      price: "4500",
      facts: [
        { label: "Prix", value: "4 500 DH" },
        { label: "Durée", value: "12 séances" },
        { label: "Groupes", value: "6 élèves maximum" },
        { label: "Rythme", value: "Du lundi au vendredi, matin ou après-midi" },
        { label: "Lieu", value: "Sidi Maarouf, Casablanca" },
        { label: "Certificat", value: "Certificat Global Beauty Academy" },
        { label: "Niveau requis", value: "Aucun, débutantes acceptées" },
        { label: "Prochaine session", value: "Une session chaque mois" },
      ],
      sections: [
        {
          h: "Ce que vous apprenez",
          list: [
            "Les bases : préparation de la peau, teint, yeux, sourcils, lèvres.",
            "Le maquillage de mariée, de soirée et éditorial.",
            "Les astuces de la méthode Tyma Makeup Artist, pas à pas.",
            "L'organisation d'une vraie prestation : préparer son kit, gérer son temps.",
          ],
        },
        {
          h: "Pour qui est cette formation",
          p: [
            "Elle s'adresse aux débutantes comme aux personnes en reconversion professionnelle, sans prérequis scolaire. Vous pratiquez dès la formation : les modèles sont à la charge des élèves, qui peuvent les amener à chaque séance.",
          ],
        },
        {
          h: "Comment se déroule la formation",
          p: [
            "Les cours ont lieu du lundi au vendredi, en session du matin ou de l'après-midi, à Sidi Maarouf. Les groupes sont limités à 6 élèves pour que chaque élève soit vue et corrigée. Une fois le groupe complet, vous passez à la session du mois suivant.",
          ],
        },
        {
          h: "Comment s'inscrire",
          p: [
            "Écrivez-nous sur WhatsApp : nous répondons directement, sans engagement. L'inscription se fait par échange avec l'académie ; aucun paiement n'est collecté sur ce site.",
          ],
        },
      ],
      faq: [
        { q: "Combien coûte la formation de maquillage à Casablanca chez GBA ?", a: "4 500 DH pour 12 séances." },
        { q: "Faut-il un niveau pour s'inscrire ?", a: "Non, la formation s'adresse aux débutantes : aucun niveau n'est requis." },
        { q: "Y a-t-il un certificat ?", a: "Oui, un certificat Global Beauty Academy est remis à la fin de la formation." },
        { q: "Qui fournit les modèles ?", a: "Les modèles sont à la charge des élèves, qui peuvent les amener à chaque séance." },
        { q: "Où ont lieu les cours ?", a: "À Sidi Maarouf, Casablanca, du lundi au vendredi, en session du matin ou de l'après-midi." },
      ],
      guides: ["devenir-makeup-artist-au-maroc", "choisir-formation-makeup-artist-casablanca", "kit-makeup-artist-debutante"],
      cta: "Réserver ma place sur WhatsApp",
      ui: {
        home: "← Accueil",
        factsLabel: "La formation en un coup d'œil",
        faqLabel: "Questions fréquentes",
        guidesLabel: "Guides pour aller plus loin",
        otherLabel: "Voir aussi : formation chignons à Casablanca",
        updated: "Mis à jour le 9 décembre 2026",
      },
    },
    ar: {
      title: "تكوين المكياج الاحترافي بالدار البيضاء: Makeup Artist في 12 حصة",
      description:
        "تكوين Makeup Artist بسيدي معروف، الدار البيضاء: 12 حصة، مجموعات من 6 طالبات، 4500 درهم، شهادة GBA. دون مستوى مسبق ودورة جديدة كل شهر.",
      h1: "تكوين المكياج الاحترافي بالدار البيضاء",
      answer:
        "تقترح أكاديمية جلوبال بيوتي بسيدي معروف في الدار البيضاء تكوين Makeup Artist من 12 حصة بثمن 4500 درهم، في مجموعات من 6 طالبات كحد أقصى، من الاثنين إلى الجمعة. لا يُشترط أي مستوى والعتاد الاحترافي مشمول وتُسلَّم شهادة GBA في النهاية. وتنطلق دورة جديدة كل شهر.",
      courseName: "المكياج الاحترافي (Makeup Artist)",
      courseDescription:
        "تكوين Makeup Artist في 12 حصة: من التيّنت إلى مكياج العروس والسهرة والإديتوريال، مع التطبيق منذ بداية التكوين وشهادة أكاديمية جلوبال بيوتي.",
      price: "4500",
      facts: [
        { label: "الثمن", value: "4500 درهم" },
        { label: "المدة", value: "12 حصة" },
        { label: "المجموعات", value: "6 طالبات كحد أقصى" },
        { label: "الإيقاع", value: "من الاثنين إلى الجمعة، صباحا أو بعد الظهر" },
        { label: "المكان", value: "سيدي معروف، الدار البيضاء" },
        { label: "الشهادة", value: "شهادة أكاديمية جلوبال بيوتي" },
        { label: "المستوى المطلوب", value: "لا شيء، المبتدئات مقبولات" },
        { label: "الدورة المقبلة", value: "دورة جديدة كل شهر" },
      ],
      sections: [
        {
          h: "ماذا ستتعلمين",
          list: [
            "الأساسيات: تحضير البشرة والتيّنت والعيون والحواجب والشفاه.",
            "مكياج العروس والسهرة والإديتوريال.",
            "حيل منهجية Tyma Makeup Artist خطوة بخطوة.",
            "تنظيم خدمة حقيقية: تحضير العدة وتدبير الوقت.",
          ],
        },
        {
          h: "لمن هذا التكوين",
          p: [
            "موجه للمبتدئات وللراغبات في إعادة التوجيه المهني، دون شرط دراسي. تطبقين منذ بداية التكوين: الموديلات على عاتق الطالبات اللواتي يمكنهن إحضارها في كل حصة.",
          ],
        },
        {
          h: "كيف يسير التكوين",
          p: [
            "تُقام الدروس من الاثنين إلى الجمعة، في دورة صباحية أو بعد الظهر، بسيدي معروف. المجموعات محدودة في 6 طالبات ليتم تتبع كل طالبة وتصحيحها. وعند اكتمال المجموعة تنتقلين إلى دورة الشهر الموالي.",
          ],
        },
        {
          h: "كيف تسجلين",
          p: [
            "راسلينا على واتساب: نجيب مباشرة وبدون التزام. يتم التسجيل بالتواصل مع الأكاديمية، ولا يتم أي أداء عبر هذا الموقع.",
          ],
        },
      ],
      faq: [
        { q: "كم يكلف تكوين المكياج بالدار البيضاء في GBA؟", a: "4500 درهم لـ 12 حصة." },
        { q: "هل يجب أن يكون لدي مستوى للتسجيل؟", a: "لا، التكوين موجه للمبتدئات ولا يشترط أي مستوى." },
        { q: "هل توجد شهادة؟", a: "نعم، تُسلَّم شهادة أكاديمية جلوبال بيوتي في نهاية التكوين." },
        { q: "من يوفر الموديلات؟", a: "الموديلات على عاتق الطالبات اللواتي يمكنهن إحضارها في كل حصة." },
        { q: "أين تُقام الدروس؟", a: "بسيدي معروف في الدار البيضاء، من الاثنين إلى الجمعة، صباحا أو بعد الظهر." },
      ],
      guides: ["devenir-makeup-artist-au-maroc", "choisir-formation-makeup-artist-casablanca", "kit-makeup-artist-debutante"],
      cta: "احجزي مكانك على واتساب",
      ui: {
        home: "← الرئيسية",
        factsLabel: "التكوين في لمحة",
        faqLabel: "الأسئلة الشائعة",
        guidesLabel: "أدلة للتعمق أكثر",
        otherLabel: "اطلعي أيضا على: تكوين الشينيون بالدار البيضاء",
        updated: "آخر تحديث: 9 دجنبر 2026",
      },
    },
  },
  "formation-chignons-casablanca": {
    fr: {
      title: "Formation Chignons à Casablanca : 10 séances, certificat GBA",
      description:
        "Formation chignons (hairstyle) à Sidi Maarouf, Casablanca : 10 séances, groupes de 6 élèves, 3 000 DH, certificat GBA. Aucun niveau requis.",
      h1: "Formation chignons à Casablanca",
      answer:
        "Global Beauty Academy propose à Sidi Maarouf, Casablanca, une formation chignons de 10 séances à 3 000 DH, en groupes de 6 élèves maximum, du lundi au vendredi. Aucun niveau n'est requis, le matériel professionnel est inclus et un certificat GBA est remis à la fin. La formation porte uniquement sur les chignons : ni coupe ni coloration.",
      courseName: "Hairstyle : chignons",
      courseDescription:
        "Formation chignons en 10 séances : techniques de chignon étape par étape, pratique dès la formation et certificat Global Beauty Academy. Ni coupe ni coloration.",
      price: "3000",
      facts: [
        { label: "Prix", value: "3 000 DH" },
        { label: "Durée", value: "10 séances" },
        { label: "Groupes", value: "6 élèves maximum" },
        { label: "Rythme", value: "Du lundi au vendredi, matin ou après-midi" },
        { label: "Lieu", value: "Sidi Maarouf, Casablanca" },
        { label: "Certificat", value: "Certificat Global Beauty Academy" },
        { label: "Niveau requis", value: "Aucun, débutantes acceptées" },
        { label: "Périmètre", value: "Chignons uniquement, ni coupe ni coloration" },
      ],
      sections: [
        {
          h: "Ce que vous apprenez",
          list: [
            "Les chignons pas à pas, de la préparation des cheveux à la finition.",
            "Les astuces de pro pour une coiffure qui tient.",
            "L'organisation d'une prestation : préparer son matériel, gérer son temps.",
          ],
        },
        {
          h: "Pour qui est cette formation",
          p: [
            "Elle s'adresse aux débutantes : aucun niveau n'est requis. Les modèles sont à la charge des élèves, qui peuvent les amener à chaque séance pour pratiquer dès la formation.",
          ],
        },
        {
          h: "Comment se déroule la formation",
          p: [
            "Les cours ont lieu du lundi au vendredi, en session du matin ou de l'après-midi, à Sidi Maarouf. Les groupes sont limités à 6 élèves. Une fois le groupe complet, vous passez à la session du mois suivant.",
          ],
        },
        {
          h: "Comment s'inscrire",
          p: [
            "Écrivez-nous sur WhatsApp : nous répondons directement, sans engagement. Aucun paiement n'est collecté sur ce site.",
          ],
        },
      ],
      faq: [
        { q: "Combien coûte la formation chignons à Casablanca ?", a: "3 000 DH pour 10 séances." },
        { q: "Faut-il savoir coiffer pour s'inscrire ?", a: "Non, la formation s'adresse aux débutantes : aucun niveau n'est requis." },
        { q: "La formation inclut-elle la coupe ou la coloration ?", a: "Non, elle porte uniquement sur les chignons." },
        { q: "Y a-t-il un certificat ?", a: "Oui, un certificat Global Beauty Academy est remis à la fin de la formation." },
        { q: "Où ont lieu les cours ?", a: "À Sidi Maarouf, Casablanca, du lundi au vendredi, en session du matin ou de l'après-midi." },
      ],
      guides: ["devenir-specialiste-chignons", "chignon-mariee-et-invitee-conseils"],
      cta: "Réserver ma place sur WhatsApp",
      ui: {
        home: "← Accueil",
        factsLabel: "La formation en un coup d'œil",
        faqLabel: "Questions fréquentes",
        guidesLabel: "Guides pour aller plus loin",
        otherLabel: "Voir aussi : formation maquillage à Casablanca",
        updated: "Mis à jour le 9 décembre 2026",
      },
    },
    ar: {
      title: "تكوين الشينيون بالدار البيضاء: 10 حصص وشهادة GBA",
      description:
        "تكوين الشينيون (هيرستايل) بسيدي معروف، الدار البيضاء: 10 حصص، مجموعات من 6 طالبات، 3000 درهم، شهادة GBA. دون مستوى مسبق.",
      h1: "تكوين الشينيون بالدار البيضاء",
      answer:
        "تقترح أكاديمية جلوبال بيوتي بسيدي معروف في الدار البيضاء تكوين شينيون من 10 حصص بثمن 3000 درهم، في مجموعات من 6 طالبات كحد أقصى، من الاثنين إلى الجمعة. لا يُشترط أي مستوى والعتاد الاحترافي مشمول وتُسلَّم شهادة GBA في النهاية. التكوين يخص الشينيون فقط: بدون قص وبدون صباغة.",
      courseName: "هيرستايل: الشينيون",
      courseDescription:
        "تكوين الشينيون في 10 حصص: تقنيات الشينيون خطوة بخطوة، مع التطبيق منذ بداية التكوين وشهادة أكاديمية جلوبال بيوتي. بدون قص وبدون صباغة.",
      price: "3000",
      facts: [
        { label: "الثمن", value: "3000 درهم" },
        { label: "المدة", value: "10 حصص" },
        { label: "المجموعات", value: "6 طالبات كحد أقصى" },
        { label: "الإيقاع", value: "من الاثنين إلى الجمعة، صباحا أو بعد الظهر" },
        { label: "المكان", value: "سيدي معروف، الدار البيضاء" },
        { label: "الشهادة", value: "شهادة أكاديمية جلوبال بيوتي" },
        { label: "المستوى المطلوب", value: "لا شيء، المبتدئات مقبولات" },
        { label: "النطاق", value: "الشينيون فقط، بدون قص وبدون صباغة" },
      ],
      sections: [
        {
          h: "ماذا ستتعلمين",
          list: [
            "الشينيون خطوة بخطوة، من تحضير الشعر إلى التشطيب.",
            "حيل المحترفين لتسريحة تدوم.",
            "تنظيم الخدمة: تحضير الأدوات وتدبير الوقت.",
          ],
        },
        {
          h: "لمن هذا التكوين",
          p: [
            "موجه للمبتدئات: لا يُشترط أي مستوى. الموديلات على عاتق الطالبات اللواتي يمكنهن إحضارها في كل حصة للتطبيق منذ بداية التكوين.",
          ],
        },
        {
          h: "كيف يسير التكوين",
          p: [
            "تُقام الدروس من الاثنين إلى الجمعة، في دورة صباحية أو بعد الظهر، بسيدي معروف. المجموعات محدودة في 6 طالبات. وعند اكتمال المجموعة تنتقلين إلى دورة الشهر الموالي.",
          ],
        },
        {
          h: "كيف تسجلين",
          p: ["راسلينا على واتساب: نجيب مباشرة وبدون التزام. لا يتم أي أداء عبر هذا الموقع."],
        },
      ],
      faq: [
        { q: "كم يكلف تكوين الشينيون بالدار البيضاء؟", a: "3000 درهم لـ 10 حصص." },
        { q: "هل يجب أن أعرف تصفيف الشعر للتسجيل؟", a: "لا، التكوين موجه للمبتدئات ولا يشترط أي مستوى." },
        { q: "هل يشمل التكوين القص أو الصباغة؟", a: "لا، التكوين يخص الشينيون فقط." },
        { q: "هل توجد شهادة؟", a: "نعم، تُسلَّم شهادة أكاديمية جلوبال بيوتي في نهاية التكوين." },
        { q: "أين تُقام الدروس؟", a: "بسيدي معروف في الدار البيضاء، من الاثنين إلى الجمعة، صباحا أو بعد الظهر." },
      ],
      guides: ["devenir-specialiste-chignons", "chignon-mariee-et-invitee-conseils"],
      cta: "احجزي مكانك على واتساب",
      ui: {
        home: "← الرئيسية",
        factsLabel: "التكوين في لمحة",
        faqLabel: "الأسئلة الشائعة",
        guidesLabel: "أدلة للتعمق أكثر",
        otherLabel: "اطلعي أيضا على: تكوين المكياج بالدار البيضاء",
        updated: "آخر تحديث: 9 دجنبر 2026",
      },
    },
  },
};
