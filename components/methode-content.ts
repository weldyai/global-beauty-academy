export type MethodeLang = "fr" | "ar";

export const methodeSlug = "la-methode-tyma";
export const methodeDates = { published: "2026-12-16", modified: "2026-12-16" };

export const methodePath = (lang: MethodeLang) => (lang === "ar" ? `/ar/${methodeSlug}` : `/${methodeSlug}`);

export const tymaSite = "https://www.tymamakeupartist.com";
export const tymaSameAs = [
  tymaSite,
  "https://www.instagram.com/tymabeauty/",
  "https://www.facebook.com/tymamakeupartist/",
  "https://www.tiktok.com/@tyma.beauty",
  "https://www.youtube.com/@TymaBeauty",
  "https://maps.app.goo.gl/zGSM3uYb2D1Eqwiq8",
  "https://www.linkedin.com/in/tyma-makeup-artist/",
];

export const tymaLinks: { fr: string; ar: string; href: string }[] = [
  { fr: "Site de Tyma", ar: "موقع Tyma", href: tymaSite },
  { fr: "Instagram", ar: "إنستغرام", href: "https://www.instagram.com/tymabeauty/" },
  { fr: "Facebook", ar: "فيسبوك", href: "https://www.facebook.com/tymamakeupartist/" },
  { fr: "TikTok", ar: "تيك توك", href: "https://www.tiktok.com/@tyma.beauty" },
  { fr: "YouTube", ar: "يوتيوب", href: "https://www.youtube.com/@TymaBeauty" },
  { fr: "Fiche Google", ar: "صفحة Google", href: "https://maps.app.goo.gl/zGSM3uYb2D1Eqwiq8" },
];

type Section = { h: string; p?: string[]; list?: string[] };

type MethodeContent = {
  title: string;
  description: string;
  h1: string;
  answer: string;
  cta: string;
  ui: { updated: string; wordLabel: string; wordBy: string; factsLabel: string; faqLabel: string; siteLabel: string; formationsLabel: string };
  word: string[];
  facts: { label: string; value: string }[];
  sections: Section[];
  faq: { q: string; a: string }[];
  personRole: string;
  personDescription: string;
};

export const methode: Record<MethodeLang, MethodeContent> = {
  fr: {
    title: "La méthode Tyma, enseignée à l'académie",
    description:
      "Global Beauty Academy enseigne la méthode de Tyma, makeup artist au Maroc : préparation de la peau, produits professionnels, matériel désinfecté et astuces de terrain.",
    h1: "La méthode Tyma, enseignée à Global Beauty Academy",
    answer:
      "Global Beauty Academy enseigne la méthode de Tyma, makeup artist professionnelle au Maroc avec plus de 11 ans d'expérience : une préparation de la peau rigoureuse, des produits professionnels choisis pour tenir, un matériel désinfecté après chaque prestation et les astuces de terrain accumulées sur plus de 500 mariées. Cette méthode est transmise en 12 séances pratiques à Global Beauty Academy, Casablanca.",
    cta: "Réserver ma place sur WhatsApp",
    ui: {
      updated: "Mis à jour le 16 décembre 2026",
      wordLabel: "Le mot de la fondatrice",
      wordBy: "Tyma, makeup artist et fondatrice de Global Beauty Academy",
      factsLabel: "Tyma en chiffres",
      faqLabel: "Questions fréquentes",
      siteLabel: "Retrouver Tyma",
      formationsLabel: "Les formations",
    },
    word: [
      "Depuis plus de 11 ans, je maquille des mariées, des clientes de soirée et en shooting photo au Maroc. J'ai formé plus de 100 maquilleuses.",
      "À Global Beauty Academy, je transmets ce que j'applique chaque jour sur le terrain : la préparation de la peau, le choix des produits, l'hygiène du matériel et les petits gestes qui font qu'un maquillage tient toute la journée.",
      "Chaque élève est accompagnée pas à pas, même si elle débute. Mon objectif : que vous sortiez de la formation avec une méthode de professionnelle, pas seulement avec des techniques.",
    ],
    facts: [
      { label: "Expérience", value: "Plus de 11 ans" },
      { label: "Mariées maquillées", value: "Plus de 500" },
      { label: "Shootings photo", value: "Plus de 100" },
      { label: "Maquilleuses formées", value: "Plus de 100" },
      { label: "Formation initiale", value: "Maquillage professionnel, Institut Supérieur de Beauté, Casablanca" },
      { label: "Perfectionnement", value: "Mariage et coiffure nuptiale, Paris, 2022" },
    ],
    sections: [
      {
        h: "Qui est Tyma ?",
        p: [
          "Tyma est une makeup artist marocaine, spécialisée dans le maquillage de mariée, de soirée et de shooting photo. Diplômée en maquillage professionnel de l'Institut Supérieur de Beauté de Casablanca, elle s'est perfectionnée en mariage et coiffure nuptiale à Paris en 2022.",
          "Elle est maquilleuse attitrée de plusieurs agences photo et productions télévisées au Maroc. Cette pratique quotidienne alimente directement le contenu des séances à Global Beauty Academy.",
        ],
      },
      {
        h: "La préparation : ce qui distingue une professionnelle",
        p: ["Un maquillage réussi commence avant le premier produit. À l'académie, vous apprenez à travailler comme sur une vraie prestation, avec l'ordre des gestes et la rigueur d'une professionnelle. Ce savoir-faire, Tyma l'a construit sur le terrain pendant plus de 11 ans : vous le pratiquez dès les premières séances, pour repartir autonome."],
        list: [
          "Préparer la peau et choisir la base adaptée à chaque cliente.",
          "Observer la carnation et le sous-ton avant de choisir les teintes (colorimétrie).",
          "Fixer le teint avec des produits professionnels pour la tenue.",
          "Valider le rendu sous différentes lumières avant de conclure un look.",
          "Organiser son kit et son temps comme lors d'une prestation.",
        ],
      },
      {
        h: "Les produits",
        p: ["Tyma travaille exclusivement avec des marques professionnelles haut de gamme. Les critères enseignés à l'académie :"],
        list: [
          "Fonds de teint longue tenue et waterproof pour les longues journées.",
          "Produits HD conçus pour résister aux flashs et à la lumière des caméras.",
          "Fixateurs professionnels : le maquillage peut tenir de 12 h à 16 h selon les conditions.",
          "Produits vegan et hypoallergéniques pour les peaux sensibles, avec un test cutané lors de l'essai.",
        ],
      },
      {
        h: "Le matériel et l'hygiène",
        p: ["L'hygiène est une règle de professionnelle, pas une option. Les élèves apprennent à travailler comme sur une vraie prestation :"],
        list: [
          "Pinceaux, éponges et applicateurs désinfectés après chaque personne.",
          "Matériel renouvelé quand il l'exige.",
          "Un kit organisé, pour gagner du temps et rester propre pendant la prestation.",
        ],
      },
      {
        h: "Les astuces de terrain",
        p: ["Ce sont les gestes appris au fil des années, sur des centaines de mariées, que l'on ne trouve pas dans un manuel :"],
        list: [
          "L'essai, pour affiner le look avec la cliente avant le jour J.",
          "Coordonner le maquillage avec la tenue (keswa, takchita, caftan, robe) et la coiffure.",
          "Gérer le temps d'une séance mariée, qui dure entre 2 h 30 et 3 h 30.",
          "Anticiper les retouches et la tenue sur toute la journée.",
        ],
      },
      {
        h: "Comment la méthode est transmise à l'académie",
        p: [
          "La formation Makeup Artist de Global Beauty Academy dure 12 séances et coûte 4 500 DH, en groupes de 6 élèves maximum, du lundi au vendredi, à l'académie. C'est une formation pratique. Le matériel et les produits sont disponibles à l'académie, et un certificat GBA est remis en fin de formation.",
          "La formation chignons, de 10 séances à 3 000 DH, suit la même logique : de la préparation des cheveux à la finition.",
        ],
      },
    ],
    faq: [
      {
        q: "Qu'est-ce que la méthode Tyma ?",
        a: "C'est la façon de travailler de Tyma, makeup artist au Maroc depuis plus de 11 ans : préparation de la peau, produits professionnels, hygiène du matériel et astuces de terrain. Global Beauty Academy l'enseigne en séances pratiques.",
      },
      {
        q: "Tyma donne-t-elle elle-même la formation ?",
        a: "Tyma est la fondatrice de Global Beauty Academy et l'auteure de la méthode enseignée. Pour savoir qui anime une séance donnée, écrivez-nous sur WhatsApp.",
      },
      {
        q: "Faut-il avoir de l'expérience pour suivre la formation ?",
        a: "Non. La formation est accessible aux débutantes. Chaque élève est accompagnée pas à pas, en groupe de 6 maximum.",
      },
      {
        q: "Quels produits sont utilisés pendant la formation ?",
        a: "Le matériel et les produits sont disponibles à l'académie. L'enseignement s'appuie sur des produits professionnels : longue tenue, waterproof, HD et adaptés aux peaux sensibles.",
      },
    ],
    personRole: "Makeup artist et fondatrice de Global Beauty Academy",
    personDescription:
      "Tyma est une makeup artist marocaine avec plus de 11 ans d'expérience en maquillage de mariée, de soirée et de shooting photo, fondatrice de Global Beauty Academy à Casablanca.",
  },
  ar: {
    title: "منهجية Tyma، تُدرَّس في الأكاديمية",
    description:
      "تدرّس أكاديمية جلوبال بيوتي منهجية Tyma، خبيرة المكياج بالمغرب: تحضير البشرة، منتجات احترافية، أدوات معقّمة ونصائح من الميدان.",
    h1: "منهجية Tyma، تُدرَّس في أكاديمية جلوبال بيوتي",
    answer:
      "تدرّس أكاديمية جلوبال بيوتي منهجية Tyma، خبيرة مكياج محترفة بالمغرب بخبرة تفوق 11 سنة: تحضير دقيق للبشرة، منتجات احترافية تدوم طويلاً، أدوات معقّمة بعد كل جلسة، ونصائح ميدانية اكتسبتها مع أكثر من 500 عروس. تُنقل هذه المنهجية في 12 حصة تطبيقية في أكاديمية جلوبال بيوتي، الدار البيضاء.",
    cta: "احجزي مكانك عبر واتساب",
    ui: {
      updated: "آخر تحديث: 16 دجنبر 2026",
      wordLabel: "كلمة المؤسِّسة",
      wordBy: "Tyma، خبيرة مكياج ومؤسِّسة أكاديمية جلوبال بيوتي",
      factsLabel: "Tyma بالأرقام",
      faqLabel: "أسئلة شائعة",
      siteLabel: "تابعي Tyma",
      formationsLabel: "التكوينات",
    },
    word: [
      "منذ أكثر من 11 سنة وأنا أضع المكياج للعرائس ولزبونات السهرات وفي جلسات التصوير بالمغرب. كوّنت أكثر من 100 خبيرة مكياج.",
      "في أكاديمية جلوبال بيوتي، أنقل ما أطبّقه كل يوم في الميدان: تحضير البشرة، اختيار المنتجات، نظافة الأدوات، والحركات الصغيرة التي تجعل المكياج يدوم طوال اليوم.",
      "ترافَق كل طالبة خطوة بخطوة، حتى لو كانت مبتدئة. هدفي أن تخرجي من التكوين بمنهجية محترفة، وليس فقط بتقنيات.",
    ],
    facts: [
      { label: "الخبرة", value: "أكثر من 11 سنة" },
      { label: "عرائس تم تجهيزهن", value: "أكثر من 500" },
      { label: "جلسات تصوير", value: "أكثر من 100" },
      { label: "خبيرات مكياج كوّنتهن", value: "أكثر من 100" },
      { label: "التكوين الأساسي", value: "مكياج احترافي، المعهد العالي للتجميل، الدار البيضاء" },
      { label: "التخصص", value: "مكياج العروس وتسريحة العروس، باريس، 2022" },
    ],
    sections: [
      {
        h: "من هي Tyma؟",
        p: [
          "Tyma خبيرة مكياج مغربية، متخصصة في مكياج العروس والسهرة وجلسات التصوير. حاصلة على دبلوم في المكياج الاحترافي من المعهد العالي للتجميل بالدار البيضاء، وتخصصت في مكياج العروس وتسريحة العروس بباريس سنة 2022.",
          "هي خبيرة المكياج المعتمدة لدى عدة وكالات تصوير وإنتاجات تلفزيونية بالمغرب. هذه الممارسة اليومية تغذّي مباشرة محتوى الحصص في أكاديمية جلوبال بيوتي.",
        ],
      },
      {
        h: "التحضير: ما يميّز المحترفة",
        p: ["المكياج الناجح يبدأ قبل أول منتج. في الأكاديمية تتعلمين العمل كما في جلسة حقيقية، بترتيب الحركات ودقة المحترفة. هذه الخبرة بنتها Tyma في الميدان خلال أكثر من 11 سنة: تمارسينها منذ الحصص الأولى، بشكل تطبيقي، لتخرجي مستقلة."],
        list: [
          "تحضير البشرة واختيار القاعدة المناسبة لكل زبونة.",
          "ملاحظة لون البشرة ودرجتها الأساسية قبل اختيار الألوان (علم الألوان).",
          "تثبيت المكياج بمنتجات احترافية لضمان الثبات.",
          "التأكد من النتيجة تحت إضاءات مختلفة قبل اعتماد اللوك.",
          "تنظيم الحقيبة والوقت كما في جلسة حقيقية.",
        ],
      },
      {
        h: "المنتجات",
        p: ["تشتغل Tyma حصرياً بماركات احترافية راقية. المعايير التي تُدرَّس في الأكاديمية:"],
        list: [
          "فوندوطون طويل المفعول ومقاوم للماء لليالي والأيام الطويلة.",
          "منتجات HD تقاوم الفلاش وضوء الكاميرا.",
          "مثبّتات احترافية: قد يدوم المكياج من 12 إلى 16 ساعة حسب الظروف.",
          "منتجات نباتية (vegan) ومضادة للحساسية للبشرة الحساسة، مع اختبار على الجلد أثناء التجربة.",
        ],
      },
      {
        h: "الأدوات والنظافة",
        p: ["النظافة قاعدة المحترفات وليست اختياراً. تتعلم الطالبات العمل كما في جلسة حقيقية:"],
        list: [
          "فرش وإسفنج وأدوات تطبيق معقّمة بعد كل زبونة.",
          "تجديد الأدوات عند الحاجة.",
          "حقيبة منظّمة لربح الوقت والحفاظ على النظافة أثناء الجلسة.",
        ],
      },
      {
        h: "نصائح من الميدان",
        p: ["هي حركات اكتُسبت عبر السنين، مع مئات العرائس، ولا توجد في أي كتاب:"],
        list: [
          "التجربة المسبقة لتعديل اللوك مع الزبونة قبل يوم الزفاف.",
          "تنسيق المكياج مع اللباس (قفطان، تكشيطة، كسوة، فستان) ومع التسريحة.",
          "تدبير وقت جلسة العروس، التي تستغرق بين ساعتين ونصف وثلاث ساعات ونصف.",
          "توقّع الرتوشات وثبات المكياج طوال اليوم.",
        ],
      },
      {
        h: "كيف تُنقل المنهجية في الأكاديمية",
        p: [
          "يدوم تكوين Makeup Artist بأكاديمية جلوبال بيوتي 12 حصة بثمن 4 500 درهم، في مجموعات من 6 طالبات كحد أقصى، من الاثنين إلى الجمعة، في الأكاديمية. التكوين تطبيقي. الأدوات والمنتجات متوفرة بالأكاديمية، وتُسلَّم شهادة GBA في نهاية التكوين.",
          "تكوين الشينيون، 10 حصص بثمن 3 000 درهم، يتبع المنطق نفسه: من تحضير الشعر إلى اللمسة الأخيرة.",
        ],
      },
    ],
    faq: [
      {
        q: "ما هي منهجية Tyma؟",
        a: "هي طريقة عمل Tyma، خبيرة المكياج بالمغرب منذ أكثر من 11 سنة: تحضير البشرة، منتجات احترافية، نظافة الأدوات ونصائح ميدانية. تدرّسها أكاديمية جلوبال بيوتي في حصص تطبيقية.",
      },
      {
        q: "هل تقدّم Tyma التكوين بنفسها؟",
        a: "Tyma هي مؤسِّسة أكاديمية جلوبال بيوتي وصاحبة المنهجية المُدرَّسة. لمعرفة من تؤطّر حصة معيّنة، راسلينا على واتساب.",
      },
      {
        q: "هل يجب أن تكون لدي خبرة لمتابعة التكوين؟",
        a: "لا. التكوين مفتوح للمبتدئات، وترافَق كل طالبة خطوة بخطوة في مجموعة من 6 كحد أقصى.",
      },
      {
        q: "ما المنتجات المستعملة أثناء التكوين؟",
        a: "الأدوات والمنتجات متوفرة بالأكاديمية. يعتمد التكوين على منتجات احترافية: طويلة المفعول، مقاومة للماء، HD ومناسبة للبشرة الحساسة.",
      },
    ],
    personRole: "خبيرة مكياج ومؤسِّسة أكاديمية جلوبال بيوتي",
    personDescription:
      "Tyma خبيرة مكياج مغربية بخبرة تفوق 11 سنة في مكياج العروس والسهرة وجلسات التصوير، ومؤسِّسة أكاديمية جلوبال بيوتي بالدار البيضاء.",
  },
};
