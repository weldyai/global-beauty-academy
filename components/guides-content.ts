export type GuideLang = "fr" | "ar";

export interface GuideSection {
  h: string;
  p?: string[];
  list?: string[];
}

export interface Guide {
  title: string;
  description: string;
  summary: string;
  sections: GuideSection[];
  faq: { q: string; a: string }[];
}

export const guideSlugs = [
  "devenir-makeup-artist-au-maroc",
  "metier-makeup-artist",
  "choisir-formation-makeup-artist-casablanca",
  "kit-makeup-artist-debutante",
  "maquillage-mariee-conseils",
  "devenir-specialiste-chignons",
  "chignon-mariee-et-invitee-conseils",
  "maquillage-soiree-conseils",
] as const;

export type GuideSlug = (typeof guideSlugs)[number];

export const guideDates = { published: "2026-12-09", modified: "2026-12-09" };

export const guidesIndex = {
  fr: {
    title: "Guides du makeup artist",
    description:
      "Guides pratiques de Global Beauty Academy : devenir makeup artist au Maroc, le métier, bien choisir sa formation à Casablanca, le kit de départ et le maquillage de mariée.",
    intro:
      "Des guides pratiques écrits par l'équipe de Global Beauty Academy, école de maquillage et de chignons à Sidi Maarouf, Casablanca, pour comprendre le métier de makeup artist et bien démarrer.",
    back: "← Accueil",
    read: "Lire le guide",
    related: "À lire aussi",
    find: "Retrouver Global Beauty Academy",
    cta: "Une question sur la formation ? Écrivez-nous sur WhatsApp",
    updated: "Mis à jour le 9 décembre 2026",
    summaryLabel: "En bref",
    faqLabel: "Questions fréquentes",
    byline: "Par l'équipe Global Beauty Academy",
    links: {
      maps: "Fiche Google Maps (avis)",
      instagram: "Instagram",
      facebook: "Facebook",
      tiktok: "TikTok",
      site: "Site officiel",
      training: "Formation Makeup Artist à Casablanca",
    },
  },
  ar: {
    title: "أدلة الـ Makeup Artist",
    description:
      "أدلة عملية من أكاديمية جلوبال بيوتي: كيف تصبحين Makeup Artist بالمغرب، المهنة، اختيار التكوين بالدار البيضاء، عدة البداية ومكياج العروس.",
    intro:
      "أدلة عملية كتبها فريق أكاديمية جلوبال بيوتي، مدرسة المكياج والشينيون بسيدي معروف بالدار البيضاء، لفهم مهنة الـ Makeup Artist والانطلاق بشكل سليم.",
    back: "← الرئيسية",
    read: "قراءة الدليل",
    related: "اقرئي أيضا",
    find: "تابعي أكاديمية جلوبال بيوتي",
    cta: "عندك سؤال حول التكوين؟ راسلينا على واتساب",
    updated: "آخر تحديث: 9 دجنبر 2026",
    summaryLabel: "باختصار",
    faqLabel: "الأسئلة الشائعة",
    byline: "من فريق أكاديمية جلوبال بيوتي",
    links: {
      maps: "صفحة خرائط غوغل (التقييمات)",
      instagram: "إنستغرام",
      facebook: "فيسبوك",
      tiktok: "تيك توك",
      site: "الموقع الرسمي",
      training: "تكوين Makeup Artist بالدار البيضاء",
    },
  },
} as const;

export function guidesIndexPath(lang: GuideLang): string {
  return lang === "ar" ? "/ar/guides" : "/guides";
}

export function guidePath(slug: GuideSlug, lang: GuideLang): string {
  return `${guidesIndexPath(lang)}/${slug}`;
}

export const guides: Record<GuideSlug, Record<GuideLang, Guide>> = {
  "devenir-makeup-artist-au-maroc": {
    fr: {
      title: "Comment devenir makeup artist au Maroc : les étapes pour se lancer",
      description:
        "Les étapes concrètes pour devenir makeup artist au Maroc : apprendre les bases, se former, construire un portfolio, trouver ses premières clientes et se structurer.",
      summary:
        "Pour devenir makeup artist au Maroc, il faut maîtriser les techniques de base, pratiquer sur des visages variés, se former avec un encadrement, construire un portfolio, puis trouver ses premières clientes, souvent par le bouche-à-oreille et les réseaux sociaux. À Global Beauty Academy, aucun prérequis scolaire n'est demandé.",
      sections: [
        {
          h: "1. Apprendre les bases du maquillage",
          p: [
            "Tout commence par la maîtrise des fondamentaux : préparation de la peau, réalisation du teint, yeux, sourcils, lèvres, et surtout colorimétrie. Comprendre quelles teintes s'accordent avec quelle carnation et quelle forme de visage fait la différence entre un maquillage correct et un maquillage professionnel.",
            "L'hygiène fait aussi partie des bases : un makeup artist travaille sur la peau de ses clientes et doit nettoyer ses outils et désinfecter son matériel entre chaque personne.",
          ],
        },
        {
          h: "2. Pratiquer sur des visages différents",
          p: [
            "La technique se construit par la répétition. Il est important de travailler sur des carnations, des âges et des formes de visage variés, car une cliente ne ressemble jamais à la précédente. Plus vous pratiquez sur des modèles réels, plus vous gagnez en rapidité et en précision.",
          ],
        },
        {
          h: "3. Se former avec un encadrement",
          p: [
            "Apprendre seule avec des vidéos permet de découvrir, mais un retour direct d'une formatrice corrige les mauvais réflexes plus vite. Une formation en petit groupe permet d'être vue, corrigée et guidée geste par geste.",
            "La formation Makeup Artist de Global Beauty Academy compte 12 séances, en groupes de 6 élèves maximum, avec des techniques mariée, soirée et éditorial. Une nouvelle session démarre chaque mois.",
          ],
        },
        {
          h: "4. Construire un portfolio",
          p: [
            "Votre portfolio est votre carte de visite. Photographiez vos réalisations en lumière naturelle, avec l'accord de chaque modèle, et gardez uniquement vos meilleurs résultats. Montrez la variété : maquillage naturel, soirée, mariée.",
          ],
        },
        {
          h: "5. Trouver ses premières clientes",
          list: [
            "Commencez par votre entourage, puis par le bouche-à-oreille.",
            "Publiez régulièrement vos réalisations sur Instagram et TikTok.",
            "Collaborez avec des photographes, des coiffeuses et des organisatrices d'événements.",
            "Affichez des tarifs clairs et expliquez ce qui est inclus dans chaque prestation.",
          ],
        },
        {
          h: "6. Se structurer",
          p: [
            "Constituez votre kit professionnel progressivement, organisez vos réservations et prévoyez un échange clair avec chaque cliente avant le rendez-vous. Pour le cadre juridique et fiscal de votre activité, renseignez-vous auprès d'un professionnel avant de vous déclarer.",
          ],
        },
      ],
      faq: [
        {
          q: "Faut-il un diplôme pour devenir makeup artist ?",
          a: "Les clientes jugent surtout votre niveau technique et votre portfolio. Chez Global Beauty Academy, aucun prérequis scolaire n'est demandé pour s'inscrire, et un certificat GBA est remis à l'issue de la formation.",
        },
        {
          q: "Combien de temps faut-il pour se former ?",
          a: "Cela dépend de votre rythme et de votre pratique. La formation Makeup Artist de Global Beauty Academy se déroule sur 12 séances, du lundi au vendredi, avec une nouvelle session chaque mois.",
        },
        {
          q: "Peut-on démarrer en freelance ?",
          a: "Oui, beaucoup de makeup artists démarrent en freelance : mariées, soirées, shootings photo. Un portfolio solide et de bons contacts locaux aident à trouver ses premières clientes.",
        },
      ],
    },
    ar: {
      title: "كيف تصبحين Makeup Artist بالمغرب: خطوات الانطلاق",
      description:
        "خطوات عملية لتصبحي Makeup Artist بالمغرب: تعلم الأساسيات، التكوين، بناء ملف الأعمال، إيجاد الزبونات الأوليات وتنظيم النشاط.",
      summary:
        "لتصبحي Makeup Artist بالمغرب، عليك إتقان التقنيات الأساسية، والتمرن على وجوه مختلفة، والتكوين مع مؤطرة، وبناء ملف أعمال، ثم إيجاد الزبونات الأوليات، غالبا عبر الكلمة الطيبة ومواقع التواصل. في أكاديمية جلوبال بيوتي لا يُشترط أي مستوى دراسي مسبق.",
      sections: [
        {
          h: "1. تعلم أساسيات المكياج",
          p: [
            "كل شيء يبدأ بإتقان الأساسيات: تحضير البشرة، تنفيذ البشرة الموحدة، العيون، الحواجب، الشفاه، وخصوصا تناسق الألوان. فهم الألوان التي تناسب كل لون بشرة وشكل وجه هو ما يميز المكياج العادي عن المكياج الاحترافي.",
            "النظافة جزء من الأساسيات أيضا: الـ Makeup Artist تشتغل على بشرة زبوناتها، ويجب أن تنظف أدواتها وتعقم عدتها بين كل زبونة وأخرى.",
          ],
        },
        {
          h: "2. التمرن على وجوه مختلفة",
          p: [
            "التقنية تُبنى بالتكرار. من المهم الاشتغال على ألوان بشرة وأعمار وأشكال وجه متنوعة، لأن الزبونة لا تشبه السابقة أبدا. كلما تمرنتِ على نماذج حقيقية، زادت سرعتك ودقتك.",
          ],
        },
        {
          h: "3. التكوين مع التأطير",
          p: [
            "التعلم بمفردك عبر الفيديوهات يمنحك اكتشافا، لكن ملاحظة مباشرة من مكونة تصحح الأخطاء أسرع. التكوين في مجموعة صغيرة يتيح لك أن تُشاهَدي وتُصحَّحي وتُوجَّهي حركة بحركة.",
            "تكوين Makeup Artist بأكاديمية جلوبال بيوتي يضم 12 حصة، في مجموعات من 6 تلميذات كحد أقصى، مع تقنيات العروس والسهرة والمكياج التحريري. تنطلق دورة جديدة كل شهر.",
          ],
        },
        {
          h: "4. بناء ملف الأعمال",
          p: [
            "ملف أعمالك هو بطاقتك التعريفية. صوري أعمالك في ضوء طبيعي وبموافقة كل عارضة، واحتفظي فقط بأفضل النتائج. أظهري التنوع: مكياج طبيعي، سهرة، عروس.",
          ],
        },
        {
          h: "5. إيجاد الزبونات الأوليات",
          list: [
            "ابدئي بمحيطك القريب ثم بالكلمة الطيبة.",
            "انشري أعمالك بانتظام على إنستغرام وتيك توك.",
            "تعاوني مع المصورات والمصففات ومنظمات الحفلات.",
            "اعرضي أثمنة واضحة، ووضحي ما تشمله كل خدمة.",
          ],
        },
        {
          h: "6. تنظيم النشاط",
          p: [
            "كوني عدتك المهنية تدريجيا، ونظمي حجوزاتك، واتفقي بوضوح مع كل زبونة قبل الموعد. وبالنسبة للإطار القانوني والضريبي لنشاطك، استشيري مختصا قبل التصريح به.",
          ],
        },
      ],
      faq: [
        {
          q: "هل أحتاج إلى دبلوم لأصبح Makeup Artist؟",
          a: "الزبونات يحكمن أساسا على مستواك التقني وملف أعمالك. في أكاديمية جلوبال بيوتي لا يُشترط أي مستوى دراسي مسبق للتسجيل، وتُسلَّم شهادة GBA عند نهاية التكوين.",
        },
        {
          q: "كم من الوقت يلزم للتكوين؟",
          a: "يتوقف ذلك على وتيرتك وممارستك. تكوين Makeup Artist بأكاديمية جلوبال بيوتي يمتد على 12 حصة، من الاثنين إلى الجمعة، مع دورة جديدة كل شهر.",
        },
        {
          q: "هل يمكن البدء كمستقلة؟",
          a: "نعم، كثيرات من الـ Makeup Artists يبدأن كمستقلات: عرائس، سهرات، جلسات تصوير. ملف أعمال قوي وعلاقات محلية جيدة يساعدان على إيجاد الزبونات الأوليات.",
        },
      ],
    },
  },

  "metier-makeup-artist": {
    fr: {
      title: "Makeup artist : le métier, les missions et les spécialités",
      description:
        "Que fait un makeup artist ? Missions, spécialités (mariée, soirée, éditorial, shooting), compétences clés et lieux d'exercice : le point complet sur le métier.",
      summary:
        "Un makeup artist (maquilleuse professionnelle) sublime le visage de ses clientes selon l'occasion, la lumière et la personnalité de chacune. Il peut se spécialiser en mariée, soirée, éditorial ou shooting, et travailler en freelance, en institut ou pour des agences événementielles.",
      sections: [
        {
          h: "Ce que fait un makeup artist",
          p: [
            "Le makeup artist prépare la peau, réalise le teint, structure le visage, maquille les yeux et les lèvres, puis fixe le résultat pour qu'il tienne dans le temps. Sa mission ne se limite pas à la technique : il écoute la demande de la cliente, conseille et adapte le maquillage à l'événement, à la tenue et à l'éclairage.",
          ],
        },
        {
          h: "Les principales spécialités",
          list: [
            "Maquillage de mariée : essai, longue tenue, rendu photo et vidéo.",
            "Maquillage de soirée et d'événement : looks plus marqués, rapidité d'exécution.",
            "Maquillage éditorial et shooting : travail avec des photographes, direction artistique.",
            "Maquillage du quotidien et naturel : conseils personnalisés, cours individuels.",
          ],
        },
        {
          h: "Les compétences clés",
          list: [
            "Maîtrise des techniques et de la colorimétrie.",
            "Connaissance des types de peau et des carnations.",
            "Hygiène rigoureuse du matériel.",
            "Écoute et sens du service.",
            "Gestion du temps, surtout les jours d'événements.",
          ],
        },
        {
          h: "Où exercer",
          p: [
            "Un makeup artist peut travailler en freelance, en institut ou en salon, ou pour des agences événementielles. Beaucoup combinent plusieurs de ces voies, par exemple des clientes en direct pour les mariages et des collaborations ponctuelles pour des shootings.",
          ],
        },
        {
          h: "Une activité qui s'appuie sur la réputation",
          p: [
            "Dans ce métier, la confiance se construit par les résultats visibles : portfolio, avis de clientes, recommandations. Un travail soigné et une communication claire sur les prestations et les tarifs font revenir les clientes.",
          ],
        },
      ],
      faq: [
        {
          q: "Quelle est la différence entre maquilleuse et makeup artist ?",
          a: "Dans l'usage, makeup artist met l'accent sur une pratique professionnelle et technique du maquillage, avec une maîtrise de plusieurs univers : mariée, soirée, éditorial. Les deux termes décrivent la même activité de base.",
        },
        {
          q: "Quelles spécialités choisir au départ ?",
          a: "Beaucoup commencent par la mariée et la soirée, des demandes fréquentes. Vous pouvez ensuite orienter votre activité vers l'éditorial ou le shooting selon vos contacts et vos goûts.",
        },
        {
          q: "Faut-il savoir dessiner pour devenir makeup artist ?",
          a: "Le dessin peut aider à comprendre les volumes, mais il n'est pas obligatoire. La technique, la colorimétrie et le geste s'apprennent par la pratique encadrée.",
        },
      ],
    },
    ar: {
      title: "الـ Makeup Artist: المهنة والمهام والتخصصات",
      description:
        "ماذا تفعل الـ Makeup Artist؟ المهام، التخصصات (عروس، سهرة، تحريري، تصوير)، المهارات الأساسية وأماكن الاشتغال: نظرة شاملة على المهنة.",
      summary:
        "الـ Makeup Artist (خبيرة التجميل في المكياج) تُبرز جمال وجه زبوناتها حسب المناسبة والإضاءة وشخصية كل واحدة. يمكنها التخصص في العروس أو السهرة أو المكياج التحريري أو التصوير، والاشتغال كمستقلة أو في مركز أو مع وكالات تنظيم الحفلات.",
      sections: [
        {
          h: "ماذا تفعل الـ Makeup Artist",
          p: [
            "تحضّر الـ Makeup Artist البشرة، وتنجز البشرة الموحدة، وتُبرز ملامح الوجه، وتزين العيون والشفاه، ثم تثبّت النتيجة لتدوم طويلا. مهمتها لا تقتصر على التقنية: فهي تستمع لطلب الزبونة، وتنصحها، وتكيّف المكياج مع المناسبة واللباس والإضاءة.",
          ],
        },
        {
          h: "أهم التخصصات",
          list: [
            "مكياج العروس: تجربة مسبقة، ثبات طويل، مظهر جيد في الصور والفيديو.",
            "مكياج السهرة والمناسبات: إطلالات أقوى وسرعة في التنفيذ.",
            "المكياج التحريري والتصوير: العمل مع المصورين والتوجيه الفني.",
            "المكياج اليومي والطبيعي: نصائح شخصية ودروس فردية.",
          ],
        },
        {
          h: "المهارات الأساسية",
          list: [
            "إتقان التقنيات وتناسق الألوان.",
            "معرفة أنواع البشرة وألوانها.",
            "نظافة صارمة للأدوات.",
            "الإنصات وحس الخدمة.",
            "تدبير الوقت، خصوصا في أيام المناسبات.",
          ],
        },
        {
          h: "أين تشتغل",
          p: [
            "يمكن للـ Makeup Artist أن تشتغل كمستقلة، أو في مركز تجميل أو صالون، أو مع وكالات تنظيم الحفلات. كثيرات يجمعن بين عدة مسارات، مثلا زبونات مباشرات في الأعراس وتعاون ظرفي في جلسات التصوير.",
          ],
        },
        {
          h: "نشاط يقوم على السمعة",
          p: [
            "في هذه المهنة تُبنى الثقة بالنتائج الظاهرة: ملف الأعمال وآراء الزبونات والتوصيات. العمل المتقن والتواصل الواضح حول الخدمات والأثمنة يجعلان الزبونات يعدن.",
          ],
        },
      ],
      faq: [
        {
          q: "ما الفرق بين المكياجية والـ Makeup Artist؟",
          a: "في الاستعمال، تركز عبارة Makeup Artist على ممارسة مهنية وتقنية للمكياج مع التحكم في عدة عوالم: العروس والسهرة والتحريري. العبارتان تصفان النشاط الأساسي نفسه.",
        },
        {
          q: "أي تخصص أختار في البداية؟",
          a: "كثيرات يبدأن بالعروس والسهرة لأنهما طلبان متكرران. بعدها يمكنك توجيه نشاطك نحو التحريري أو التصوير حسب علاقاتك وميولك.",
        },
        {
          q: "هل يجب أن أجيد الرسم لأصبح Makeup Artist؟",
          a: "الرسم قد يساعد على فهم الأحجام لكنه ليس إلزاميا. التقنية وتناسق الألوان وحركة اليد تُكتسب بالممارسة المؤطرة.",
        },
      ],
    },
  },

  "choisir-formation-makeup-artist-casablanca": {
    fr: {
      title: "Bien choisir sa formation de makeup artist à Casablanca : les critères",
      description:
        "Programme pratique, effectif, formatrices, certificat, tarifs et remboursement : les critères pour choisir une formation de makeup artist à Casablanca.",
      summary:
        "Pour bien choisir une formation de makeup artist à Casablanca, vérifiez la part de pratique, la taille des groupes, le profil des formatrices, ce que représente réellement le certificat, la transparence des tarifs et des conditions de remboursement, et lisez des avis réels.",
      sections: [
        {
          h: "1. La part de pratique",
          p: [
            "Le maquillage s'apprend avec les mains. Demandez combien de séances sont consacrées à la pratique sur modèles et quels univers sont couverts : mariée, soirée, éditorial.",
          ],
        },
        {
          h: "2. La taille des groupes",
          p: [
            "Plus le groupe est petit, plus la formatrice peut corriger chaque élève. Un groupe réduit permet un suivi personnalisé, alors qu'un grand groupe limite le temps de pratique de chacune.",
          ],
        },
        {
          h: "3. Les formatrices et le plateau technique",
          p: [
            "Renseignez-vous sur l'expérience des formatrices et sur le matériel mis à disposition. Visiter les locaux avant de vous inscrire est un bon réflexe.",
          ],
        },
        {
          h: "4. Ce que représente le certificat",
          p: [
            "Un certificat d'école atteste que vous avez suivi la formation. Il n'a pas la même valeur qu'un diplôme d'État. Méfiez-vous des promesses floues : demandez toujours de quel type de document il s'agit et qui le délivre.",
          ],
        },
        {
          h: "5. Les tarifs et le remboursement",
          p: [
            "Le tarif, les dates de session et les conditions d'annulation doivent être clairs avant l'inscription. Vérifiez ce qui se passe si vous devez arrêter en cours de route.",
          ],
        },
        {
          h: "6. Les avis réels",
          p: [
            "Consultez les avis Google des élèves, qui sont publics et vérifiables, plutôt que des témoignages sans source.",
          ],
        },
        {
          h: "Ce que propose Global Beauty Academy",
          list: [
            "Formation Makeup Artist : 12 séances, techniques mariée, soirée et éditorial.",
            "Groupes de 6 élèves maximum, à Sidi Maarouf, Casablanca.",
            "4 500 DH, avec une session chaque mois du lundi au vendredi, le matin ou l'après-midi.",
            "Certificat GBA remis à la fin de la formation.",
            "Remboursement intégral avant la première séance, au prorata des séances non suivies ensuite (voir les conditions générales).",
            "Une note de 5,0 sur 5 pour 21 avis Google.",
          ],
        },
      ],
      faq: [
        {
          q: "Quel est le prix d'une formation de makeup artist à Casablanca ?",
          a: "Chaque école fixe ses tarifs. À Global Beauty Academy, la formation Makeup Artist coûte 4 500 DH pour 12 séances, en groupes de 6 élèves maximum.",
        },
        {
          q: "Peut-on visiter l'école avant de s'inscrire ?",
          a: "Vous pouvez contacter Global Beauty Academy sur WhatsApp pour échanger avant l'inscription. L'école se situe à Sidi Maarouf, Casablanca.",
        },
        {
          q: "Que se passe-t-il si j'arrête la formation ?",
          a: "Selon les conditions générales de Global Beauty Academy, une annulation avant la première séance donne lieu à un remboursement intégral, et un arrêt en cours de formation à un remboursement au prorata des séances non suivies.",
        },
      ],
    },
    ar: {
      title: "كيف تختارين تكوين Makeup Artist بالدار البيضاء: المعايير",
      description:
        "الجانب التطبيقي، عدد التلميذات، المكونات، الشهادة، الأثمنة والاسترجاع: معايير اختيار تكوين Makeup Artist بالدار البيضاء.",
      summary:
        "لاختيار تكوين Makeup Artist بالدار البيضاء، تحققي من حصة الممارسة، وحجم المجموعات، وخبرة المكونات، وما تمثله الشهادة فعليا، ووضوح الأثمنة وشروط الاسترجاع، واطلعي على آراء حقيقية.",
      sections: [
        {
          h: "1. حصة الممارسة",
          p: [
            "المكياج يُتعلم باليدين. اسألي كم حصة مخصصة للتطبيق على عارضات، وما هي العوالم المغطاة: العروس والسهرة والتحريري.",
          ],
        },
        {
          h: "2. حجم المجموعات",
          p: [
            "كلما صغرت المجموعة تمكنت المكونة من تصحيح كل تلميذة. المجموعة الصغيرة تتيح تتبعا شخصيا، بينما المجموعة الكبيرة تقلص وقت الممارسة لكل واحدة.",
          ],
        },
        {
          h: "3. المكونات والتجهيزات",
          p: [
            "استفسري عن خبرة المكونات وعن التجهيزات الموضوعة رهن إشارتك. زيارة المقر قبل التسجيل عادة جيدة.",
          ],
        },
        {
          h: "4. ما تمثله الشهادة",
          p: [
            "شهادة المؤسسة تثبت أنك تابعتِ التكوين، وليست لها نفس قيمة دبلوم الدولة. احذري من الوعود الغامضة: اسألي دائما عن نوع الوثيقة ومن يسلمها.",
          ],
        },
        {
          h: "5. الأثمنة والاسترجاع",
          p: [
            "يجب أن يكون الثمن وتواريخ الدورات وشروط الإلغاء واضحة قبل التسجيل. تحققي مما يحدث إذا اضطررتِ إلى التوقف أثناء التكوين.",
          ],
        },
        {
          h: "6. الآراء الحقيقية",
          p: [
            "اطلعي على تقييمات غوغل للتلميذات، فهي علنية ويمكن التحقق منها، بدل شهادات بلا مصدر.",
          ],
        },
        {
          h: "ما تقدمه أكاديمية جلوبال بيوتي",
          list: [
            "تكوين Makeup Artist: 12 حصة، بتقنيات العروس والسهرة والمكياج التحريري.",
            "مجموعات من 6 تلميذات كحد أقصى، بسيدي معروف، الدار البيضاء.",
            "4500 درهم، ودورة كل شهر من الاثنين إلى الجمعة، صباحا أو بعد الزوال.",
            "شهادة GBA تُسلَّم عند نهاية التكوين.",
            "استرجاع كامل قبل الحصة الأولى، وبنسبة الحصص غير المتابعة بعد ذلك (انظري الشروط العامة).",
            "تقييم 5,0 من 5 على 21 تقييما في غوغل.",
          ],
        },
      ],
      faq: [
        {
          q: "كم يكلف تكوين Makeup Artist بالدار البيضاء؟",
          a: "كل مؤسسة تحدد أثمنتها. في أكاديمية جلوبال بيوتي يكلف تكوين Makeup Artist ‏4500 درهم لـ 12 حصة، في مجموعات من 6 تلميذات كحد أقصى.",
        },
        {
          q: "هل يمكن زيارة المدرسة قبل التسجيل؟",
          a: "يمكنك التواصل مع أكاديمية جلوبال بيوتي عبر واتساب قبل التسجيل. تقع المدرسة بسيدي معروف، الدار البيضاء.",
        },
        {
          q: "ماذا يحدث إذا توقفت عن التكوين؟",
          a: "حسب الشروط العامة لأكاديمية جلوبال بيوتي، الإلغاء قبل الحصة الأولى يمنح استرجاعا كاملا، والتوقف أثناء التكوين يمنح استرجاعا بنسبة الحصص غير المتابعة.",
        },
      ],
    },
  },

  "kit-makeup-artist-debutante": {
    fr: {
      title: "Le kit de makeup artist débutante : les essentiels pour commencer",
      description:
        "Teint, yeux, lèvres, pinceaux, hygiène et organisation : la liste des essentiels pour composer son premier kit de makeup artist sans se tromper.",
      summary:
        "Un premier kit de makeup artist réunit des produits pour le teint adaptés à plusieurs carnations, une palette neutre pour les yeux, des produits lèvres et joues, des pinceaux de qualité, du matériel d'hygiène et une bonne organisation. Mieux vaut le constituer progressivement.",
      sections: [
        {
          h: "Préparation de la peau",
          list: [
            "Nettoyant, hydratant et base de maquillage.",
            "Lingettes et coton pour corriger et nettoyer.",
          ],
        },
        {
          h: "Le teint",
          list: [
            "Fonds de teint couvrant plusieurs carnations, ou teintes à mélanger.",
            "Correcteurs pour les cernes et les imperfections.",
            "Poudre de fixation et spray fixateur.",
            "Produits de contouring, blush et illuminateur.",
          ],
        },
        {
          h: "Les yeux et les sourcils",
          list: [
            "Palette neutre aux teintes mates et irisées.",
            "Eye-liner, crayons et mascara.",
            "Faux cils et colle adaptée.",
            "Produits pour les sourcils.",
          ],
        },
        {
          h: "Les lèvres",
          list: ["Crayons contour et rouges à lèvres dans une gamme de teintes nude, rose et rouge."],
        },
        {
          h: "Pinceaux et éponges",
          p: [
            "Quelques pinceaux de bonne qualité valent mieux qu'une grande quantité de pinceaux médiocres. Prévoyez des pinceaux pour le teint, la poudre, les yeux et les lèvres, ainsi qu'une éponge.",
          ],
        },
        {
          h: "Hygiène et organisation",
          list: [
            "Désinfectant pour pinceaux et matériel.",
            "Spatules et palettes de mélange pour ne pas puiser directement dans les produits.",
            "Un miroir, une bonne source de lumière et une valise de transport organisée.",
          ],
        },
        {
          h: "Nos conseils",
          p: [
            "Testez les produits avant de les acheter, choisissez en fonction des carnations que vous maquillez le plus et complétez votre kit au fil de votre pratique. Pendant la formation Makeup Artist de Global Beauty Academy, vous apprenez à reconnaître les produits adaptés à chaque situation avant d'investir.",
          ],
        },
      ],
      faq: [
        {
          q: "Combien coûte un premier kit de makeup artist ?",
          a: "Le budget dépend des produits choisis et de leur gamme. Il est conseillé de commencer par l'essentiel et de compléter progressivement, plutôt que d'acheter un kit complet d'un seul coup.",
        },
        {
          q: "Faut-il acheter des marques professionnelles dès le début ?",
          a: "Pas forcément. L'important est de choisir des produits fiables et adaptés à la peau de vos clientes. Vous pouvez investir dans des références professionnelles au fur et à mesure.",
        },
        {
          q: "Comment entretenir ses pinceaux ?",
          a: "Nettoyez-les régulièrement et désinfectez-les entre chaque cliente, puis laissez-les sécher à plat pour préserver les poils.",
        },
      ],
    },
    ar: {
      title: "عدة الـ Makeup Artist المبتدئة: الأساسيات للانطلاق",
      description:
        "البشرة، العيون، الشفاه، الفرشاة، النظافة والتنظيم: قائمة الأساسيات لتكوين عدتك الأولى كـ Makeup Artist دون أخطاء.",
      summary:
        "تضم العدة الأولى للـ Makeup Artist منتجات للبشرة تناسب عدة ألوان، وباليت محايدة للعيون، ومنتجات للشفاه والخدود، وفرشاة جيدة، ومعدات للنظافة، وتنظيما جيدا. الأفضل تكوينها بشكل تدريجي.",
      sections: [
        {
          h: "تحضير البشرة",
          list: ["منظف ومرطب وبرايمر للمكياج.", "مناديل وقطن للتصحيح والتنظيف."],
        },
        {
          h: "البشرة الموحدة",
          list: [
            "كريم أساس يغطي عدة ألوان بشرة، أو ألوان قابلة للمزج.",
            "كونسيلر للهالات والعيوب.",
            "بودرة تثبيت وسبراي مثبت.",
            "منتجات الكونتورينغ والبلاشر والهايلايتر.",
          ],
        },
        {
          h: "العيون والحواجب",
          list: [
            "باليت محايدة بدرجات مطفية ولامعة.",
            "إيلاينر وأقلام وماسكارا.",
            "رموش اصطناعية وغراء مناسب.",
            "منتجات للحواجب.",
          ],
        },
        {
          h: "الشفاه",
          list: ["أقلام محددة وأحمر شفاه بمجموعة ألوان نود ووردي وأحمر."],
        },
        {
          h: "الفرشاة والإسفنج",
          p: [
            "بضع فرشات جيدة خير من كمية كبيرة من فرشات رديئة. تحتاجين فرشاة للبشرة والبودرة والعيون والشفاه، مع إسفنجة.",
          ],
        },
        {
          h: "النظافة والتنظيم",
          list: [
            "معقم للفرشاة والأدوات.",
            "ملاعق وباليتات للمزج حتى لا تغرفي مباشرة من المنتجات.",
            "مرآة ومصدر ضوء جيد وحقيبة نقل منظمة.",
          ],
        },
        {
          h: "نصائحنا",
          p: [
            "جربي المنتجات قبل شرائها، واختاري حسب ألوان البشرة التي تشتغلين عليها أكثر، وأكملي عدتك مع تقدم ممارستك. خلال تكوين Makeup Artist بأكاديمية جلوبال بيوتي تتعلمين التعرف على المنتجات المناسبة لكل حالة قبل أن تستثمري.",
          ],
        },
      ],
      faq: [
        {
          q: "كم تكلف العدة الأولى للـ Makeup Artist؟",
          a: "الميزانية تتوقف على المنتجات المختارة ودرجة جودتها. يُنصح بالبدء بالأساسيات وإكمالها تدريجيا بدل شراء عدة كاملة دفعة واحدة.",
        },
        {
          q: "هل يجب شراء ماركات احترافية منذ البداية؟",
          a: "ليس بالضرورة. المهم اختيار منتجات موثوقة تناسب بشرة زبوناتك. يمكنك الاستثمار في مراجع احترافية مع مرور الوقت.",
        },
        {
          q: "كيف أعتني بفرشاتي؟",
          a: "نظفيها بانتظام وعقميها بين كل زبونة وأخرى، ثم اتركيها تجف في وضع أفقي للحفاظ على شعيراتها.",
        },
      ],
    },
  },

  "maquillage-mariee-conseils": {
    fr: {
      title: "Maquillage de mariée : conseils pour une tenue parfaite le jour J",
      description:
        "Essai, préparation de la peau, tenue, retouches et choix de la makeup artist : les conseils essentiels pour réussir le maquillage de mariée.",
      summary:
        "Pour réussir un maquillage de mariée, prévoyez un essai bien avant le jour J, préparez la peau, adaptez le maquillage à la robe, à la coiffure et à la lumière, choisissez des produits longue tenue et gardez un kit de retouches. Choisissez votre makeup artist sur son portfolio et son essai.",
      sections: [
        {
          h: "1. Faire un essai maquillage",
          p: [
            "L'essai permet de valider le style, les couleurs et la tenue avant le grand jour. Prévoyez-le plusieurs semaines à l'avance pour avoir le temps d'ajuster. Apportez des photos de référence et la tenue ou la coiffure prévues.",
          ],
        },
        {
          h: "2. Préparer la peau",
          p: [
            "Un beau maquillage commence par une peau bien préparée : hydratation régulière dans les semaines qui précèdent et évitement des nouveaux produits ou soins juste avant le mariage, pour limiter les réactions.",
          ],
        },
        {
          h: "3. Adapter le maquillage à l'ensemble",
          p: [
            "Le maquillage doit s'accorder avec la robe, les bijoux, la coiffure et la lumière du lieu. Les photographies et les vidéos exigent un teint uniforme et des contours bien définis, alors que la lumière du jour et celle de la soirée ne rendent pas les couleurs de la même façon.",
          ],
        },
        {
          h: "4. Miser sur la tenue",
          list: [
            "Produits longue tenue pour le teint, les yeux et les lèvres.",
            "Fixation soignée avec poudre et spray.",
            "Prévoir assez de temps : un maquillage de mariée ne se précipite pas.",
          ],
        },
        {
          h: "5. Prévoir les retouches",
          p: [
            "Gardez avec vous un petit kit de retouches : rouge à lèvres, poudre compacte et papier matifiant. Une proche peut ainsi corriger rapidement le maquillage pendant la journée.",
          ],
        },
        {
          h: "6. Bien choisir sa makeup artist",
          list: [
            "Regardez son portfolio, notamment des mariées aux carnations proches de la vôtre.",
            "Lisez les avis de clientes et demandez un essai.",
            "Vérifiez les tarifs, les horaires et ce que comprend la prestation.",
          ],
        },
      ],
      faq: [
        {
          q: "Quand faire l'essai maquillage de mariée ?",
          a: "Idéalement plusieurs semaines avant le mariage, afin de pouvoir ajuster les couleurs, la tenue et le style si nécessaire.",
        },
        {
          q: "Comment faire tenir le maquillage toute la soirée ?",
          a: "Préparez bien la peau, choisissez des produits longue tenue, fixez avec poudre et spray, et gardez quelques produits pour les retouches.",
        },
        {
          q: "Comment savoir si une makeup artist est fiable ?",
          a: "Consultez son portfolio, les avis de ses clientes et demandez un essai. Une professionnelle explique clairement ses tarifs et ses conditions.",
        },
      ],
    },
    ar: {
      title: "مكياج العروس: نصائح لثبات مثالي يوم الزفاف",
      description:
        "التجربة المسبقة، تحضير البشرة، الثبات، التعديلات واختيار الـ Makeup Artist: أهم النصائح لنجاح مكياج العروس.",
      summary:
        "لنجاح مكياج العروس، خصصي تجربة مسبقة قبل اليوم الموعود بمدة كافية، وحضّري البشرة، وكيّفي المكياج مع الفستان والتسريحة والإضاءة، واختاري منتجات ثابتة، واحتفظي بعدة للتعديلات. اختاري الـ Makeup Artist بناء على ملف أعمالها وتجربتها.",
      sections: [
        {
          h: "1. إجراء تجربة مكياج",
          p: [
            "التجربة تتيح التأكد من الأسلوب والألوان والثبات قبل اليوم الكبير. خصصيها قبل الزفاف بعدة أسابيع لتتوفر لك مهلة للتعديل. أحضري صورا مرجعية واللباس أو التسريحة المقررة.",
          ],
        },
        {
          h: "2. تحضير البشرة",
          p: [
            "المكياج الجميل يبدأ ببشرة محضّرة جيدا: ترطيب منتظم خلال الأسابيع السابقة، وتجنب المنتجات أو العلاجات الجديدة قبيل الزفاف للحد من التفاعلات.",
          ],
        },
        {
          h: "3. تكييف المكياج مع الإطلالة كاملة",
          p: [
            "يجب أن يتناسق المكياج مع الفستان والمجوهرات والتسريحة وإضاءة المكان. الصور والفيديو تتطلب بشرة موحدة وملامح محددة جيدا، كما أن ضوء النهار وضوء السهرة لا يُظهران الألوان بنفس الشكل.",
          ],
        },
        {
          h: "4. الرهان على الثبات",
          list: [
            "منتجات ثابتة للبشرة والعيون والشفاه.",
            "تثبيت متقن بالبودرة والسبراي.",
            "تخصيص وقت كاف: مكياج العروس لا يُنجز على عجل.",
          ],
        },
        {
          h: "5. التحضير للتعديلات",
          p: [
            "احتفظي بعدة صغيرة للتعديلات: أحمر شفاه وبودرة مضغوطة وورق ماص للدهون. بذلك يمكن لقريبة أن تصحح المكياج بسرعة خلال اليوم.",
          ],
        },
        {
          h: "6. اختيار الـ Makeup Artist بعناية",
          list: [
            "اطلعي على ملف أعمالها، خصوصا عرائس بألوان بشرة قريبة من بشرتك.",
            "اقرئي آراء الزبونات واطلبي تجربة.",
            "تحققي من الأثمنة والمواعيد وما تشمله الخدمة.",
          ],
        },
      ],
      faq: [
        {
          q: "متى أجري تجربة مكياج العروس؟",
          a: "يفضل قبل الزفاف بعدة أسابيع، لإتاحة تعديل الألوان والثبات والأسلوب عند الحاجة.",
        },
        {
          q: "كيف أجعل المكياج يثبت طوال السهرة؟",
          a: "حضّري البشرة جيدا، واختاري منتجات ثابتة، وثبّتي بالبودرة والسبراي، واحتفظي ببعض المنتجات للتعديلات.",
        },
        {
          q: "كيف أعرف أن الـ Makeup Artist موثوقة؟",
          a: "اطلعي على ملف أعمالها وآراء زبوناتها واطلبي تجربة. المحترفة توضح أثمنتها وشروطها بشكل صريح.",
        },
      ],
    },
  },
  "devenir-specialiste-chignons": {
    fr: {
      title: "Devenir spécialiste des chignons au Maroc : se former et se lancer",
      description:
        "Comment devenir spécialiste des chignons au Maroc : les techniques à maîtriser, l'intérêt d'une formation encadrée, la pratique sur modèles et les premières clientes.",
      summary:
        "Devenir spécialiste des chignons demande de maîtriser la préparation des cheveux, les techniques de tenue et la finition, puis de pratiquer sur des modèles variés. À Global Beauty Academy, la formation chignons compte 10 séances à Sidi Maarouf, Casablanca, avec certificat GBA, sans niveau requis.",
      sections: [
        {
          h: "1. Comprendre le métier",
          p: [
            "Le chignon est une coiffure d'occasion : mariages, soirées, fêtes de famille. Le métier consiste à réaliser des coiffures tenues et élégantes, adaptées à la texture des cheveux, à la tenue et au visage de la cliente. La formation de Global Beauty Academy se limite aux chignons : ni coupe, ni coloration.",
          ],
        },
        {
          h: "2. Maîtriser les bases techniques",
          list: [
            "Préparer les cheveux : brossage, séparation en sections, fixation des bases.",
            "Choisir la bonne structure selon la longueur et la densité.",
            "Fixer avec épingles et produits pour que la coiffure tienne toute la soirée.",
            "Soigner la finition : volume, contours, accessoires.",
          ],
        },
        {
          h: "3. Pratiquer sur des modèles",
          p: [
            "Chaque chevelure réagit différemment. Pratiquer sur plusieurs modèles permet de gagner en rapidité et de régler les problèmes de tenue. À Global Beauty Academy, les modèles sont à la charge des élèves, qui peuvent les amener à chaque séance.",
          ],
        },
        {
          h: "4. Se former avec un encadrement",
          p: [
            "Le retour direct d'une formatrice corrige les gestes plus vite que des vidéos seules. La formation chignons compte 10 séances, du lundi au vendredi, en groupes de 6 élèves maximum, avec le matériel professionnel inclus et un certificat GBA à la fin.",
          ],
        },
        {
          h: "5. Trouver ses premières clientes",
          list: [
            "Proposez d'abord vos services à votre entourage.",
            "Publiez vos réalisations en photos et vidéos sur Instagram et TikTok.",
            "Travaillez avec des makeup artists, photographes et organisatrices d'événements.",
            "Annoncez clairement vos tarifs et ce qu'ils incluent.",
          ],
        },
      ],
      faq: [
        {
          q: "Faut-il savoir coiffer pour s'inscrire à la formation chignons ?",
          a: "Non. La formation chignons de Global Beauty Academy s'adresse aux débutantes : aucun niveau n'est requis.",
        },
        {
          q: "Combien coûte la formation chignons ?",
          a: "3 000 DH pour 10 séances. Les groupes comptent 6 élèves maximum et une nouvelle session démarre chaque mois.",
        },
        {
          q: "La formation inclut-elle la coupe ou la coloration ?",
          a: "Non. La formation porte uniquement sur les chignons.",
        },
      ],
    },
    ar: {
      title: "كيف تصبحين متخصصة في الشينيون بالمغرب: التكوين والانطلاق",
      description:
        "كيف تصبحين متخصصة في الشينيون بالمغرب: التقنيات الواجب إتقانها، أهمية التكوين مع مؤطرة، التطبيق على موديلات وإيجاد الزبونات الأوليات.",
      summary:
        "لتصبحي متخصصة في الشينيون عليك إتقان تحضير الشعر وتقنيات التثبيت والتشطيب، ثم التمرن على موديلات مختلفة. في أكاديمية جلوبال بيوتي يتكون تكوين الشينيون من 10 حصص بسيدي معروف في الدار البيضاء، مع شهادة GBA ودون مستوى مسبق.",
      sections: [
        {
          h: "1. فهم المهنة",
          p: [
            "الشينيون تسريحة للمناسبات: أعراس وسهرات وحفلات عائلية. تقوم المهنة على إنجاز تسريحات أنيقة وثابتة تناسب نوع الشعر واللباس وملامح الزبونة. التكوين في أكاديمية جلوبال بيوتي يقتصر على الشينيون: بدون قص وبدون صباغة.",
          ],
        },
        {
          h: "2. إتقان التقنيات الأساسية",
          list: [
            "تحضير الشعر: تمشيط وتقسيم إلى خصل وتثبيت القواعد.",
            "اختيار البنية المناسبة حسب الطول والكثافة.",
            "التثبيت بالدبابيس والمنتجات لتدوم التسريحة طوال السهرة.",
            "العناية بالتشطيب: الحجم والخطوط الخارجية والإكسسوارات.",
          ],
        },
        {
          h: "3. التطبيق على موديلات",
          p: [
            "كل شعر يتفاعل بشكل مختلف. التمرن على عدة موديلات يمنحك السرعة ويحل مشاكل الثبات. في أكاديمية جلوبال بيوتي تتكفل الطالبات بالموديلات ويمكنهن إحضارها في كل حصة.",
          ],
        },
        {
          h: "4. التكوين مع مؤطرة",
          p: [
            "ملاحظات المؤطرة المباشرة تصحح الحركات أسرع من الفيديوهات وحدها. يتكون تكوين الشينيون من 10 حصص من الاثنين إلى الجمعة، في مجموعات من 6 طالبات كحد أقصى، مع العتاد الاحترافي مشمولا وشهادة GBA في النهاية.",
          ],
        },
        {
          h: "5. إيجاد الزبونات الأوليات",
          list: [
            "ابدئي بعرض خدماتك على محيطك.",
            "انشري أعمالك بالصور والفيديو على إنستغرام وتيك توك.",
            "اشتغلي مع الـ Makeup Artists والمصورين ومنظمات الحفلات.",
            "أعلني أثمنتك بوضوح وما تشمله.",
          ],
        },
      ],
      faq: [
        {
          q: "هل يجب أن أعرف تصفيف الشعر للتسجيل في تكوين الشينيون؟",
          a: "لا. تكوين الشينيون في أكاديمية جلوبال بيوتي موجه للمبتدئات ولا يشترط أي مستوى.",
        },
        {
          q: "كم يكلف تكوين الشينيون؟",
          a: "3000 درهم لـ 10 حصص. المجموعات من 6 طالبات كحد أقصى وتنطلق دورة جديدة كل شهر.",
        },
        {
          q: "هل يشمل التكوين القص أو الصباغة؟",
          a: "لا. التكوين يخص الشينيون فقط.",
        },
      ],
    },
  },
  "chignon-mariee-et-invitee-conseils": {
    fr: {
      title: "Chignon de mariée et d'invitée : conseils pour une coiffure qui tient",
      description:
        "Conseils pour réussir un chignon de mariée ou d'invitée : essai, préparation des cheveux, tenue, accessoires et choix de la coiffeuse.",
      summary:
        "Pour un chignon réussi le jour J, faites un essai à l'avance, préparez des cheveux propres et adaptés, choisissez une structure qui tient selon votre texture et accordez la coiffure à la tenue et au voile ou aux accessoires. Une coiffeuse spécialisée chignons peut aussi proposer des retouches rapides.",
      sections: [
        {
          h: "1. Faire un essai",
          p: [
            "L'essai permet de valider le style, la tenue et le confort avant le grand jour. Apportez des photos de référence et la tenue ou les accessoires prévus, y compris le voile ou le bijou de tête.",
          ],
        },
        {
          h: "2. Préparer les cheveux",
          p: [
            "Les cheveux doivent être propres et sans excès de soin gras. Demandez conseil sur le lavage de la veille : des cheveux trop lisses tiennent parfois moins bien. Évitez toute coupe ou nouveauté capillaire juste avant l'événement.",
          ],
        },
        {
          h: "3. Choisir une coiffure adaptée à la texture",
          p: [
            "Un chignon bas, haut, tressé ou structuré ne rend pas pareil selon la longueur et la densité des cheveux. Une coiffeuse expérimentée adapte la technique à votre chevelure plutôt que de copier une photo à l'identique.",
          ],
        },
        {
          h: "4. Accorder chignon, tenue et accessoires",
          list: [
            "Tenez compte de l'encolure : un col haut ou un dos dénudé change la coiffure idéale.",
            "Prévoyez la fixation du voile ou du bijou de tête dès l'essai.",
            "Pensez au confort : la coiffure doit tenir plusieurs heures.",
          ],
        },
        {
          h: "5. Choisir sa coiffeuse chignons",
          list: [
            "Regardez son portfolio, surtout des chignons sur des cheveux proches des vôtres.",
            "Demandez un essai et les conditions de la prestation.",
            "Clarifiez le tarif et le lieu de la prestation avant la date.",
          ],
        },
      ],
      faq: [
        {
          q: "Faut-il faire un essai avant un chignon de mariée ?",
          a: "C'est recommandé : l'essai permet de valider le style, la tenue et la compatibilité avec la tenue et les accessoires.",
        },
        {
          q: "Comment faire tenir un chignon toute la soirée ?",
          a: "Une bonne préparation des cheveux, une structure adaptée à votre texture, des épingles et des produits de fixation bien placés.",
        },
        {
          q: "Peut-on apprendre à faire des chignons soi-même ?",
          a: "Oui. Global Beauty Academy propose à Casablanca une formation chignons de 10 séances, accessible aux débutantes.",
        },
      ],
    },
    ar: {
      title: "شينيون العروس والمدعوة: نصائح لتسريحة تدوم",
      description:
        "نصائح لإنجاح شينيون العروس أو المدعوة: التجربة وتحضير الشعر والثبات والإكسسوارات واختيار المصففة.",
      summary:
        "لشينيون ناجح يوم المناسبة، أجري تجربة مسبقا، وحضّري شعرا نظيفا ومناسبا، واختاري بنية ثابتة تناسب نوع شعرك، وانسجي التسريحة مع اللباس والطرحة أو الإكسسوارات. ويمكن لمصففة متخصصة في الشينيون أن تقترح أيضا تعديلات سريعة.",
      sections: [
        {
          h: "1. إجراء تجربة",
          p: [
            "التجربة تتيح التأكد من الأسلوب والثبات والراحة قبل اليوم الكبير. أحضري صورا مرجعية واللباس أو الإكسسوارات المقررة، بما فيها الطرحة أو تاج الرأس.",
          ],
        },
        {
          h: "2. تحضير الشعر",
          p: [
            "يجب أن يكون الشعر نظيفا وخاليا من الزيوت الزائدة. اسألي عن طريقة الغسل في اليوم السابق، فالشعر الأملس جدا قد يثبت أقل. تجنبي أي قص أو تغيير جديد في الشعر قبيل المناسبة.",
          ],
        },
        {
          h: "3. اختيار تسريحة تناسب نوع الشعر",
          p: [
            "الشينيون المنخفض أو العالي أو المضفور لا يظهر بنفس الشكل حسب الطول والكثافة. المصففة الخبيرة تكيّف التقنية مع شعرك بدل نسخ صورة بشكل حرفي.",
          ],
        },
        {
          h: "4. الانسجام بين الشينيون واللباس والإكسسوارات",
          list: [
            "انتبهي لفتحة العنق: الياقة العالية أو الظهر العاري يغيّران التسريحة المثالية.",
            "فكري في تثبيت الطرحة أو تاج الرأس منذ التجربة.",
            "اهتمي بالراحة: يجب أن تدوم التسريحة عدة ساعات.",
          ],
        },
        {
          h: "5. اختيار مصففة الشينيون",
          list: [
            "اطلعي على ملف أعمالها، خصوصا شينيون على شعر قريب من شعرك.",
            "اطلبي تجربة واستفسري عن شروط الخدمة.",
            "اتفقي على الثمن ومكان الخدمة قبل الموعد.",
          ],
        },
      ],
      faq: [
        {
          q: "هل يجب إجراء تجربة قبل شينيون العروس؟",
          a: "يُنصح بذلك: التجربة تتيح التأكد من الأسلوب والثبات وملاءمته للباس والإكسسوارات.",
        },
        {
          q: "كيف أجعل الشينيون يدوم طوال السهرة؟",
          a: "بتحضير جيد للشعر وبنية تناسب نوعه ودبابيس ومنتجات تثبيت موضوعة جيدا.",
        },
        {
          q: "هل يمكن تعلم الشينيون؟",
          a: "نعم. تقترح أكاديمية جلوبال بيوتي بالدار البيضاء تكوين شينيون من 10 حصص مناسبا للمبتدئات.",
        },
      ],
    },
  },
  "maquillage-soiree-conseils": {
    fr: {
      title: "Maquillage de soirée : conseils pour un résultat qui tient et se remarque",
      description:
        "Conseils pour réussir un maquillage de soirée : préparation de la peau, teint, yeux, lèvres, tenue et retouches pendant l'événement.",
      summary:
        "Un maquillage de soirée réussi repose sur une peau bien préparée, un teint unifié et durable, un point fort (yeux ou lèvres) et une bonne fixation. Prévoyez aussi quelques produits pour retoucher pendant la soirée.",
      sections: [
        {
          h: "1. Préparer la peau",
          p: [
            "Hydratez la peau avant le maquillage et laissez le temps aux produits de pénétrer. Une base bien préparée aide le fond de teint à tenir plus longtemps et à mieux se fondre.",
          ],
        },
        {
          h: "2. Réaliser un teint unifié",
          p: [
            "Choisissez un fond de teint proche de votre carnation et travaillez par fines couches. En soirée, la lumière artificielle et les photos exigent un teint régulier, avec des zones lumineuses bien placées.",
          ],
        },
        {
          h: "3. Choisir un point fort",
          p: [
            "Pour que le maquillage soit équilibré, choisissez entre des yeux marqués ou des lèvres franches. Les yeux intenses se marient bien avec des lèvres plus discrètes, et inversement.",
          ],
        },
        {
          h: "4. Assortir couleurs et tenue",
          list: [
            "Tenez compte de la couleur de la tenue, des bijoux et de la coiffure.",
            "Adaptez l'intensité au lieu et à la lumière de la soirée.",
            "Choisissez des teintes qui vous flattent plutôt que de suivre une tendance.",
          ],
        },
        {
          h: "5. Fixer et prévoir les retouches",
          list: [
            "Fixez avec de la poudre et un spray adapté.",
            "Glissez dans votre sac un rouge à lèvres, une poudre compacte et des papiers matifiants.",
            "Évitez de retoucher en surcharge : mieux vaut peu de produit, bien placé.",
          ],
        },
      ],
      faq: [
        {
          q: "Comment faire tenir un maquillage de soirée ?",
          a: "Préparez la peau, utilisez des produits longue tenue, fixez à la poudre et au spray, et gardez quelques produits pour les retouches.",
        },
        {
          q: "Faut-il choisir entre yeux et lèvres marqués ?",
          a: "C'est une bonne règle d'équilibre : un point fort à la fois donne un résultat plus élégant.",
        },
        {
          q: "Où apprendre le maquillage de soirée à Casablanca ?",
          a: "La formation Makeup Artist de Global Beauty Academy à Sidi Maarouf couvre les techniques mariée, soirée et éditorial en 12 séances.",
        },
      ],
    },
    ar: {
      title: "مكياج السهرة: نصائح لنتيجة تدوم وتلفت الأنظار",
      description:
        "نصائح لإنجاح مكياج السهرة: تحضير البشرة والتيّنت والعيون والشفاه واللباس والتعديلات خلال المناسبة.",
      summary:
        "يعتمد مكياج السهرة الناجح على بشرة محضّرة جيدا وتيّنت موحد وثابت ونقطة قوة واحدة (العيون أو الشفاه) وتثبيت متقن. احتفظي أيضا ببعض المنتجات للتعديل خلال السهرة.",
      sections: [
        {
          h: "1. تحضير البشرة",
          p: [
            "رطّبي البشرة قبل المكياج واتركي للمنتجات وقتا لتتشربها. القاعدة المحضّرة جيدا تساعد الفوندوتان على الثبات لفترة أطول والاندماج أفضل.",
          ],
        },
        {
          h: "2. تحقيق تيّنت موحد",
          p: [
            "اختاري فوندوتان قريبا من لون بشرتك واشتغلي بطبقات رقيقة. في السهرة، الإضاءة الاصطناعية والصور تتطلب تيّنت منتظما مع مناطق إضاءة موضوعة جيدا.",
          ],
        },
        {
          h: "3. اختيار نقطة قوة",
          p: [
            "لتوازن المكياج، اختاري بين عيون بارزة أو شفاه واضحة. العيون القوية تنسجم مع شفاه هادئة والعكس صحيح.",
          ],
        },
        {
          h: "4. تنسيق الألوان واللباس",
          list: [
            "راعي لون اللباس والمجوهرات والتسريحة.",
            "كيّفي الحدة مع مكان السهرة وإضاءتها.",
            "اختاري درجات تناسبك بدل اتباع الموضة فقط.",
          ],
        },
        {
          h: "5. التثبيت والتحضير للتعديلات",
          list: [
            "ثبّتي بالبودرة وسبراي مناسب.",
            "ضعي في حقيبتك أحمر شفاه وبودرة مضغوطة وورق ماص للدهون.",
            "تجنبي الإفراط في التعديل: قليل من المنتج في مكانه الصحيح أفضل.",
          ],
        },
      ],
      faq: [
        {
          q: "كيف أجعل مكياج السهرة يثبت؟",
          a: "حضّري البشرة واستعملي منتجات ثابتة وثبّتي بالبودرة والسبراي واحتفظي ببعض المنتجات للتعديل.",
        },
        {
          q: "هل يجب الاختيار بين العيون والشفاه؟",
          a: "هي قاعدة توازن جيدة: نقطة قوة واحدة تعطي نتيجة أكثر أناقة.",
        },
        {
          q: "أين أتعلم مكياج السهرة بالدار البيضاء؟",
          a: "يغطي تكوين Makeup Artist في أكاديمية جلوبال بيوتي بسيدي معروف تقنيات العروس والسهرة والإديتوريال في 12 حصة.",
        },
      ],
    },
  },
};
