export type LegalLang = "fr" | "ar";
export type LegalSlug = "mentions-legales" | "conditions-generales" | "politique-de-confidentialite";

export interface LegalSection {
  h: string;
  p: string[];
}

export interface LegalDoc {
  title: string;
  description: string;
  updated: string;
  sections: LegalSection[];
}

export const legalSlugs: LegalSlug[] = ["mentions-legales", "conditions-generales", "politique-de-confidentialite"];

export const legalLabels: Record<LegalSlug, Record<LegalLang, string>> = {
  "mentions-legales": { fr: "Mentions légales", ar: "الإشعارات القانونية" },
  "conditions-generales": { fr: "Conditions générales", ar: "الشروط العامة" },
  "politique-de-confidentialite": { fr: "Confidentialité", ar: "سياسة الخصوصية" },
};

export function legalPath(slug: LegalSlug, lang: LegalLang): string {
  return lang === "ar" ? `/ar/${slug}` : `/${slug}`;
}

export const company = {
  name: "Global Beauty Academy",
  legalForm: "SARL",
  brand: "GBA",
  capital: "100 000 DH",
  ice: "002662626000066",
  rc: "481441",
  idFiscal: "47275175",
  patente: "36104090",
  phone: "+212 7 08 27 69 86",
  whatsapp: "https://wa.me/212708276986",
};

const updated = { fr: "Dernière mise à jour : 8 décembre 2026", ar: "آخر تحديث: 8 دجنبر 2026" };
const updatedPrivacy = { fr: "Dernière mise à jour : 13 décembre 2026", ar: "آخر تحديث: 13 دجنبر 2026" };

export const legalDocs: Record<LegalSlug, Record<LegalLang, LegalDoc>> = {
  "mentions-legales": {
    fr: {
      title: "Mentions légales",
      description:
        "Identité de l'éditeur du site Global Beauty Academy : société, siège à Sidi Maarouf (Casablanca), ICE, contact et hébergeur.",
      updated: updatedPrivacy.fr,
      sections: [
        {
          h: "Éditeur du site",
          p: [
            `Global Beauty Academy (enseigne : GBA), société à responsabilité limitée (SARL) au capital de ${company.capital}.`,
            "Siège social et lieu de formation : Bd Abou Bakr El Kadiri, Panorama Offices, Immeuble 3, Bureau 6, Sidi Maarouf, Casablanca 20200, Maroc.",
            `RC n° ${company.rc} (Casablanca) · IF n° ${company.idFiscal} · ICE : ${company.ice}. Taxe professionnelle (patente) n° ${company.patente}.`,
            `Contact : WhatsApp et téléphone ${company.phone}.`,
          ],
        },
        {
          h: "Activité",
          p: [
            "Formation professionnelle en maquillage (Makeup Artist) et chignons, dispensée à Casablanca. Les inscriptions se font par échange direct avec l'académie (WhatsApp ou sur place) ; aucun paiement n'est collecté sur ce site.",
          ],
        },
        {
          h: "Hébergement",
          p: ["Site hébergé par Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis (vercel.com)."],
        },
        {
          h: "Propriété intellectuelle",
          p: [
            "Les textes, logos, visuels et photographies du site sont la propriété de Global Beauty Academy ou utilisés avec l'accord de leurs auteurs. Toute reproduction sans autorisation écrite est interdite.",
          ],
        },
        {
          h: "Liens externes",
          p: [
            "Le site renvoie vers des services tiers (WhatsApp, Instagram, Facebook, TikTok, Google Maps). Global Beauty Academy n'est pas responsable de leur contenu ni de leurs pratiques de confidentialité.",
          ],
        },
      ],
    },
    ar: {
      title: "الإشعارات القانونية",
      description: "هوية الجهة الناشرة لموقع أكاديمية جلوبال بيوتي: الشركة، المقر بسيدي معروف (الدار البيضاء)، ICE، التواصل والاستضافة.",
      updated: updatedPrivacy.ar,
      sections: [
        {
          h: "الجهة الناشرة",
          p: [
            `أكاديمية جلوبال بيوتي (Global Beauty Academy، العلامة: GBA)، شركة ذات مسؤولية محدودة (SARL) برأسمال ${company.capital}.`,
            "المقر الاجتماعي ومكان التكوين: شارع أبو بكر القادري، بانوراما أوفيس، عمارة 3، مكتب 6، سيدي معروف، الدار البيضاء 20200، المغرب.",
            `السجل التجاري رقم ${company.rc} (الدار البيضاء) · التعريف الضريبي ${company.idFiscal} · المعرّف الموحد للمقاولة (ICE): ${company.ice}. الضريبة المهنية (الباتانتا) رقم ${company.patente}.`,
            `التواصل: واتساب وهاتف ${company.phone}.`,
          ],
        },
        {
          h: "النشاط",
          p: [
            "تكوين مهني في المكياج (Makeup Artist) والشينيون بالدار البيضاء. التسجيل يتم عبر التواصل المباشر مع الأكاديمية (واتساب أو بعين المكان)، ولا يتم أداء أي مبلغ عبر هذا الموقع.",
          ],
        },
        {
          h: "الاستضافة",
          p: ["الموقع مستضاف لدى Vercel Inc.، 440 N Barranca Ave #4133, Covina, CA 91723، الولايات المتحدة (vercel.com)."],
        },
        {
          h: "الملكية الفكرية",
          p: [
            "النصوص والشعارات والصور الموجودة بالموقع ملك لأكاديمية جلوبال بيوتي أو مستعملة بموافقة أصحابها. يمنع نسخها دون إذن كتابي.",
          ],
        },
        {
          h: "الروابط الخارجية",
          p: [
            "يحيل الموقع على خدمات خارجية (واتساب، إنستغرام، فيسبوك، تيك توك، خرائط غوغل). الأكاديمية غير مسؤولة عن محتواها ولا عن سياسات الخصوصية الخاصة بها.",
          ],
        },
      ],
    },
  },

  "conditions-generales": {
    fr: {
      title: "Conditions générales d'utilisation et de vente",
      description:
        "Conditions d'inscription, de paiement, d'annulation et de remboursement des formations Global Beauty Academy à Casablanca, et conditions d'utilisation du site.",
      updated: updated.fr,
      sections: [
        {
          h: "1. Objet",
          p: [
            "Ces conditions régissent l'utilisation du site et l'inscription aux formations dispensées par Global Beauty Academy à Sidi Maarouf, Casablanca. S'inscrire à une formation implique leur acceptation.",
          ],
        },
        {
          h: "2. Formations et tarifs",
          p: [
            "La formation Makeup Artist comprend 12 séances, en groupes de 6 élèves maximum. Le tarif est exprimé en dirhams marocains ; le tarif applicable est celui communiqué à l'élève avant son inscription.",
            "Les dates de début et les horaires de chaque session sont communiqués avant l'inscription. Les informations affichées sur le site sont données à titre d'information.",
          ],
        },
        {
          h: "3. Inscription",
          p: [
            "L'inscription se fait par échange direct avec l'académie (WhatsApp ou sur place). Elle est confirmée une fois les modalités de paiement convenues avec l'élève.",
          ],
        },
        {
          h: "4. Paiement",
          p: [
            "Modes de paiement acceptés : espèces sur place, virement bancaire, ou paiement échelonné. Le paiement échelonné fait l'objet d'un accord écrit (message ou document) précisant les montants et les dates.",
            "Aucun paiement n'est collecté en ligne sur ce site.",
          ],
        },
        {
          h: "5. Annulation et remboursement",
          p: [
            "Toute annulation avant le début de la session donne lieu au remboursement intégral des sommes versées, sur demande écrite de l'élève (WhatsApp ou message) adressée à l'académie avant la première séance.",
            "Si l'élève arrête la formation après son début, les séances non suivies sont remboursées au prorata : montant payé ÷ nombre total de séances × nombre de séances non suivies. Les séances déjà suivies ne sont pas remboursées. Le remboursement fait l'objet d'un document de confirmation signé par l'élève.",
            "Si l'académie annule ou reporte une session, l'élève peut obtenir le remboursement intégral ou le report de son inscription sur la session suivante.",
          ],
        },
        {
          h: "6. Déroulement et matériel",
          p: [
            "Les séances ont lieu dans les locaux de l'académie. L'académie ne fournit pas de modèles ; les élèves peuvent venir avec leur propre modèle aux séances.",
          ],
        },
        {
          h: "7. Certificat",
          p: ["Un certificat Global Beauty Academy est remis aux élèves à l'issue de la formation suivie."],
        },
        {
          h: "8. Aucune garantie de revenus",
          p: [
            "Les tarifs de prestations cités à titre d'exemple (par exemple pour une mariée) sont indicatifs. Ils ne constituent ni une promesse de revenus ni une garantie d'emploi : les résultats dépendent de chaque élève.",
          ],
        },
        {
          h: "9. Images des élèves",
          p: [
            "Les photographies et vidéos d'élèves ne sont publiées qu'avec leur accord. Une élève peut demander le retrait d'une image la concernant par message à l'académie.",
          ],
        },
        {
          h: "10. Utilisation du site",
          p: [
            "Le site est fourni à titre d'information. Son contenu est protégé (voir mentions légales). L'utilisateur s'interdit toute utilisation abusive ou frauduleuse du site.",
          ],
        },
        {
          h: "11. Réclamations et droit applicable",
          p: [
            `Toute réclamation peut être adressée à l'académie par WhatsApp au ${company.phone}. Les présentes conditions sont soumises au droit marocain ; à défaut d'accord amiable, les tribunaux de Casablanca sont compétents.`,
          ],
        },
      ],
    },
    ar: {
      title: "الشروط العامة للاستعمال والبيع",
      description: "شروط التسجيل والأداء والإلغاء والاسترجاع في تكوينات أكاديمية جلوبال بيوتي بالدار البيضاء، وشروط استعمال الموقع.",
      updated: updated.ar,
      sections: [
        {
          h: "1. الموضوع",
          p: [
            "تنظم هذه الشروط استعمال الموقع والتسجيل في التكوينات التي تقدمها أكاديمية جلوبال بيوتي بسيدي معروف، الدار البيضاء. التسجيل في أي تكوين يعني قبول هذه الشروط.",
          ],
        },
        {
          h: "2. التكوينات والأثمنة",
          p: [
            "يتكون تكوين Makeup Artist من 12 حصة، في مجموعات من 6 تلميذات كحد أقصى. الثمن بالدرهم المغربي، والثمن المعمول به هو المعلن للتلميذة قبل تسجيلها.",
            "تاريخ بداية كل دورة وأوقاتها تُعلَم للتلميذة قبل التسجيل. المعلومات المعروضة بالموقع للإخبار فقط.",
          ],
        },
        {
          h: "3. التسجيل",
          p: ["يتم التسجيل بالتواصل المباشر مع الأكاديمية (واتساب أو بعين المكان)، ويصبح مؤكدا بعد الاتفاق مع التلميذة على طريقة الأداء."],
        },
        {
          h: "4. الأداء",
          p: [
            "طرق الأداء المقبولة: نقدا بعين المكان، تحويل بنكي، أو أداء بالتقسيط. الأداء بالتقسيط يتم باتفاق كتابي (رسالة أو وثيقة) يحدد المبالغ والتواريخ.",
            "لا يتم أداء أي مبلغ عبر الإنترنت في هذا الموقع.",
          ],
        },
        {
          h: "5. الإلغاء والاسترجاع",
          p: [
            "كل إلغاء قبل انطلاق الدورة يمنح الحق في استرجاع كامل المبالغ المؤداة، بطلب كتابي من التلميذة (واتساب أو رسالة) موجه للأكاديمية قبل الحصة الأولى.",
            "إذا توقفت التلميذة عن التكوين بعد انطلاقه، تُسترجع الحصص التي لم تتابعها بالتناسب: المبلغ المؤدى ÷ العدد الإجمالي للحصص × عدد الحصص غير المتابعة. الحصص التي تابعتها لا تُسترجع. ويتم الاسترجاع بوثيقة تأكيد توقعها التلميذة.",
            "إذا ألغت الأكاديمية دورة أو أجلتها، يحق للتلميذة استرجاع كامل المبلغ أو تأجيل تسجيلها إلى الدورة الموالية.",
          ],
        },
        {
          h: "6. سير التكوين والعتاد",
          p: ["تتم الحصص في مقر الأكاديمية. الأكاديمية لا توفر موديلات؛ ويمكن للتلميذات إحضار الموديل الخاص بهن في الحصص."],
        },
        {
          h: "7. الشهادة",
          p: ["تسلَّم شهادة أكاديمية جلوبال بيوتي للتلميذات عند نهاية التكوين الذي تابعنه."],
        },
        {
          h: "8. لا ضمان للمداخيل",
          p: [
            "أثمنة الخدمات المذكورة كمثال (مثلا للعروس) هي للمعلومة فقط. وهي ليست وعدا بمداخيل ولا ضمانا للشغل: النتائج تختلف حسب كل تلميذة.",
          ],
        },
        {
          h: "9. صور التلميذات",
          p: ["لا تُنشر صور وفيديوهات التلميذات إلا بموافقتهن. يمكن لأي تلميذة طلب حذف صورة تخصها برسالة إلى الأكاديمية."],
        },
        {
          h: "10. استعمال الموقع",
          p: ["الموقع للإخبار، ومحتواه محمي (انظر الإشعارات القانونية). يُمنع أي استعمال تعسفي أو احتيالي للموقع."],
        },
        {
          h: "11. الشكايات والقانون المطبق",
          p: [
            `يمكن توجيه أي شكاية للأكاديمية عبر واتساب على الرقم ${company.phone}. تخضع هذه الشروط للقانون المغربي، وعند تعذر الحل الودي تختص محاكم الدار البيضاء.`,
          ],
        },
      ],
    },
  },

  "politique-de-confidentialite": {
    fr: {
      title: "Politique de confidentialité",
      description:
        "Comment Global Beauty Academy traite vos données personnelles (WhatsApp, cookies, Meta Pixel, TikTok Pixel), conformément à la loi marocaine 09-08.",
      updated: updated.fr,
      sections: [
        {
          h: "Responsable du traitement",
          p: [
            `Global Beauty Academy, Bd Abou Bakr El Kadiri, Panorama Offices, Immeuble 3, Bureau 6, Sidi Maarouf, Casablanca. Contact : WhatsApp ${company.phone}.`,
          ],
        },
        {
          h: "Données collectées",
          p: [
            "Le site ne comporte aucun compte utilisateur. Les seules données que nous recevons sont celles que vous nous envoyez volontairement : par WhatsApp (nom, numéro de téléphone, contenu de vos messages) ou via le formulaire d'inscription (prénom, téléphone, e-mail, ville, créneau souhaité, objectif).",
            "Le site mémorise votre langue (cookie « gba-lang », 12 mois) pour vous afficher la bonne version, et votre choix sur les cookies publicitaires (stockage local « gba-consent »).",
          ],
        },
        {
          h: "Finalités",
          p: [
            "Répondre à vos questions, traiter votre inscription et vous informer sur les sessions. Vos données ne sont ni vendues ni cédées à des tiers à des fins commerciales.",
          ],
        },
        {
          h: "Mesure publicitaire (Meta Pixel, TikTok Pixel, Google Tag Manager)",
          p: [
            "Le site utilise Google Tag Manager pour charger le Meta Pixel (Meta Platforms) et le TikTok Pixel (TikTok) afin de mesurer l'efficacité de nos annonces Facebook, Instagram et TikTok (visites de page, clics sur le bouton WhatsApp). Sur les pages d'information du site, ces outils ne sont activés qu'après votre accord : à votre première visite, un bandeau vous permet d'accepter ou de refuser ces cookies publicitaires. En cas de refus, aucun pixel publicitaire n'est chargé. Sur les pages d'inscription (accessibles depuis nos annonces), ces outils sont actifs dès votre arrivée, sans bandeau, sauf si vous avez déjà refusé ces cookies : vous pouvez vous y opposer à tout moment (voir ci-dessous).",
            "Si vous acceptez, Meta et TikTok peuvent déposer des cookies et traiter des données de navigation selon leur propre politique. Pour refuser ou modifier votre choix à tout moment, y compris sur les pages d'inscription, cliquez sur « Gérer mes cookies » en bas de page : le bandeau s'affichera. Vous pouvez aussi gérer ces cookies depuis votre compte Meta ou TikTok.",
          ],
        },
        {
          h: "Conservation",
          p: ["Les conversations WhatsApp liées à une demande ou une inscription sont conservées le temps nécessaire à leur traitement, puis supprimées sur demande."],
        },
        {
          h: "Vos droits (loi n° 09-08)",
          p: [
            "Conformément à la loi marocaine n° 09-08 relative à la protection des personnes physiques à l'égard du traitement des données à caractère personnel, vous disposez d'un droit d'accès, de rectification et d'opposition. Pour l'exercer, écrivez-nous par WhatsApp. Vous pouvez également saisir la Commission nationale de contrôle de la protection des données à caractère personnel (CNDP).",
          ],
        },
      ],
    },
    ar: {
      title: "سياسة الخصوصية",
      description: "كيف تعالج أكاديمية جلوبال بيوتي معطياتك الشخصية (واتساب، الكوكيز، Meta Pixel، TikTok Pixel) وفق القانون المغربي 09-08.",
      updated: updated.ar,
      sections: [
        {
          h: "المسؤول عن المعالجة",
          p: [
            `أكاديمية جلوبال بيوتي، شارع أبو بكر القادري، بانوراما أوفيس، عمارة 3، مكتب 6، سيدي معروف، الدار البيضاء. التواصل: واتساب ${company.phone}.`,
          ],
        },
        {
          h: "المعطيات التي نجمعها",
          p: [
            "الموقع لا يتضمن حسابات مستخدمين. المعطيات الوحيدة التي نتوصل بها هي التي ترسلينها لنا طوعا: عبر واتساب (الاسم، رقم الهاتف، محتوى الرسائل) أو عبر استمارة التسجيل (الاسم الشخصي، الهاتف، البريد الإلكتروني، المدينة، الموعد المفضل، الهدف).",
            "يحفظ الموقع لغتك (كوكي « gba-lang »، لمدة 12 شهرا) لعرض النسخة المناسبة، وكذلك اختيارك بخصوص الكوكيز الإشهارية (تخزين محلي « gba-consent »).",
          ],
        },
        {
          h: "الغايات",
          p: ["الرد على أسئلتك، معالجة تسجيلك وإخبارك بالدورات. لا نبيع معطياتك ولا نحيلها لأطراف أخرى لأغراض تجارية."],
        },
        {
          h: "القياس الإشهاري (Meta Pixel)",
          p: [
            "يستعمل الموقع Google Tag Manager لتحميل Meta Pixel (شركة Meta Platforms) وTikTok Pixel (شركة TikTok) بهدف قياس فعالية إعلاناتنا على فيسبوك وإنستغرام وتيك توك (زيارات الصفحة، النقر على زر واتساب). في صفحات المعلومات بالموقع لا تُفعَّل هذه الأدوات إلا بعد موافقتك: عند أول زيارة يتيح لك شريط الكوكيز قبول هذه الكوكيز الإشهارية أو رفضها. في حالة الرفض لا يتم تحميل أي بيكسل إشهاري. أما في صفحات التسجيل (التي تصلين إليها من إعلاناتنا) فتكون هذه الأدوات مفعّلة منذ وصولك دون شريط، ما لم تكوني قد رفضتِ هذه الكوكيز سابقا، ويمكنك الاعتراض في أي وقت (انظري أدناه).",
            "إذا قبلتِ، قد تضع Meta وTikTok كوكيز وتعالجان معطيات التصفح وفق سياستهما الخاصة. لرفض هذه الكوكيز أو تغيير اختيارك في أي وقت، بما في ذلك في صفحات التسجيل، اضغطي على « إدارة الكوكيز » أسفل الصفحة وسيظهر الشريط. يمكنك أيضا إدارة هذه الكوكيز من حسابك في Meta أو TikTok.",
          ],
        },
        {
          h: "مدة الاحتفاظ",
          p: ["نحتفظ بمحادثات واتساب المتعلقة بطلب أو تسجيل المدة اللازمة لمعالجتها، ثم تُحذف بطلب منك."],
        },
        {
          h: "حقوقك (القانون رقم 09-08)",
          p: [
            "طبقا للقانون المغربي رقم 09-08 المتعلق بحماية الأشخاص الذاتيين تجاه معالجة المعطيات ذات الطابع الشخصي، لك حق الولوج والتصحيح والاعتراض. لممارسته راسلينا عبر واتساب. ويمكنك أيضا اللجوء إلى اللجنة الوطنية لمراقبة حماية المعطيات ذات الطابع الشخصي (CNDP).",
          ],
        },
      ],
    },
  },
};
