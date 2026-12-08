# Sujet — Campagnes de recrutement GBA (inscriptions)

> Hub du sujet. Un fait va dans sa facette (landing = `app/`, créas = `design/`), 1 ligne datée ici.

## Objectif
Booster les inscriptions (appels entrants Google organiques déjà actifs). Canal de conversion : WhatsApp (+212 694863646). Formation phare : maquillage, 4 500 DH au lieu de 5 500 DH (réduction permanente pour créer l'urgence), 12 séances.

## Dispositif
- Landing de conversion `/inscription` (FR + AR) : à construire, CTA unique WhatsApp, lien `wa.me` avec texte prérempli + identifiant campagne.
- Test A/B : clic direct WhatsApp (ancien mode) vs landing. Critère : coût par conversation qualifiée, puis par inscrit.
- Suivi : Pixel Meta + API conversions (rien d'installé au 02/12/2026), tracker `campagnes/tracker.csv`.
- Pas de Shopify : la vente se fait par WhatsApp, sans paiement en ligne. À reconsidérer seulement pour vendre des produits ou une formation en ligne payante.

## Comptes Meta (Business Manager « tymabeauty »)
- 2203770939673871 : 118 campagnes, surtout des posts Instagram boostés (Tyma Beauty).
- CM factory : 530350684416382.
- 306857386 (portefeuille « Tyma Beauty ») : 9 campagnes, aucune donnée de résultat ni de dépense visible.
- Brouillons non publiés dans 306857386 et 2203770939673871 : ne pas toucher sans accord.
- Mesure : depuis le 05/11/2026, les résultats « clic » ne comptent que les conversions après clic sur un lien.

## Multi-modèles
Contrat : `.claude/rules/contrat_campagnes.md`. Claude décide et applique ; `agy` (Gemini) pour recherche, gros exports et retouche d'images ; Muse pour contre-avis. Aucun modèle autre que Claude ne touche à Ads Manager.

## Benchmark Maroc (bibliothèque publicitaire Meta, 02/12/2026)
Détail : `campagnes/benchmark-concurrents.md`. Constat : prix concurrents annoncés 1 200-1 500 DH, CTA quasi toujours WhatsApp direct, aucune landing vue, darija utilisé par Jamila Academy et Lamassat. Impressions et budgets non visibles : on ne sait pas qui performe.

## État
- 02/12/2026 : benchmark fait ; lecture des comptes publicitaires en cours (compte 2203770939673871, période « Maximum » à analyser).
- Aucun budget décidé, aucune campagne lancée.

## Prochaines actions
1. Lire les 118 campagnes (dépense, résultats, coût par conversation) et en tirer les créas/ciblages qui ont marché.
2. Brahim : avis Google réels (note, nombre), photos d'élèves, Pixel Meta, session visée, budget.
3. Construire la landing `/inscription` (FR/AR) + tracking.
4. Préparer 3 à 4 créas dont une en darija, puis le plan de test A/B pour validation avant tout lancement.

## Décisions
- 02/12/2026 : lecture des comptes via Chrome, en lecture seule. Aucun réglage modifié, aucune publication.

## Lecture des comptes (02/12/2026, Chrome, lecture seule, période Maximum)
- CM factory (530350684416382) : 66 campagnes, 4 brouillons. Seules les 7 premières lignes sont lisibles (tri par statut), colonnes dépense masquées. Vu : messages 03/08/2023 = 12 851 conversations à 0,46 $ (dépense estimée ~5 900 $, à confirmer) ; Interactions = 306 conversations à 0,22 $ ; « rituels Interactions » = 6 conversations à 7,01 $ ; messages 07/08/2025 = 7 746 clics à 0,01 $.
- Les 3 comptes lus : aucune campagne n'est identifiée comme « inscriptions GBA ». Prochaine étape : export CSV (accord de Brahim requis, téléchargement) ou noms des campagnes d'inscription.

## Export CSV CM factory (02/12/2026, fichier ~/Downloads/CM-factory-Campagnes-2-nov-2023-2-déc-2026.csv)
- Dépense totale : ~7 921 USD sur 61 campagnes. 75 % (5 946 USD) sur « Campagne de messages sur mesure 03/08/2023 » : 12 851 conversations à 0,46 USD (CPM, CTR lien 0,53 %).
- Posts Instagram boostés : très peu chers (0,007-0,06 USD par clic ou visite de profil) mais ce sont des clics, pas des inscriptions.
- « Interactions » (messages) : 306 conversations à 0,22 USD ; « rituels Interactions » : 6 conversations à 7,01 USD (échec).
- Conversations ≠ inscriptions : le taux conversation → inscrit n'est mesuré nulle part (tracker.csv à alimenter).

## Annonces qui ont le plus recruté (indiquées par Brahim, 02/12/2026) — compte CM factory
- IDs 120203555644740641 et 23857161315900640, dans « Campagne de messages sur mesure 03/08/2023 » (5 946 USD, 12 851 conversations).
- « Publicité - lassitude » : 7 774 conversations, couverture 1 322 205, fréquence 3,19.
- « Publicité » : 5 077 conversations, couverture 810 694, fréquence 3,18.
- À faire : ouvrir l'aperçu des deux créas (visuel, texte, message d'accueil WhatsApp) et le ciblage de l'ensemble de publicités pour s'en servir de base ; l'angle « lassitude » est le plus performant des deux.

## Diplômés (proxy du nombre d'inscrits) — Drive > Mirror > Be&So > TYMA > Diplomes (02/12/2026)
- Comptage par fichiers (pdf = diplôme exporté, ai = source) ; ordre de grandeur, à vérifier : 2020-2021 ~119 (ai seulement) ; 2022 : 130 ai / 37 pdf ; 2023 : 97 pdf / 85 ai ; 2024 : 82 / 82 ; 2025 : 18 pdf / 20 ai ; 2026 : 6 pdf / 8 ai. Total estimé ~450 diplômés.
- Limites : diplômés ≠ inscrits (abandons exclus), toutes sources confondues (Google organique, bouche à oreille, pubs). Hypothèse basse du coût par diplômé de la campagne de messages : 5 946 USD / (97+82 diplômés 2023-2024) ≈ 33 USD si TOUS venaient de cette campagne ; donc coût réel supérieur.

- 02/12/2026 (fin de session) : état = analyse faite, structure en place, rien lancé. Prochaine action : aperçu des 2 annonces gagnantes puis landing `/inscription`.

- 02/12/2026 : aperçu des 2 annonces gagnantes lu (Ads Manager, lecture seule). Texte identique : « Devenez une experte en Beauté avec GLOBAL BEAUTY ACADEMY ! », accroche arabe, 4 disciplines listées (Makeup Artist, Onglerie, Microblading, Hairstyle), Sidi Maârouf, « Places limitées », tél. 0694 86 36 46, bouton WhatsApp « إستفيدي من الخصم », aucun prix affiché. Créa 1 (« lassitude ») : fond rose, titre arabe « تريدين أن تصبحي محترفة في فن الميكاب ? », puces FR (formation certifiante, matériel pro inclus, pratique sur modèles, cours accéléré), 3,4 K réactions / 948 commentaires / 164 partages. Créa 2 : fond turquoise, puces en arabe, 2 K / 669 / 117. Écarts avec les règles : Microblading hors disciplines GBA, remise sans prix réel (4 500 DH au lieu de 5 500 DH). Ciblage non encore lu (onglet Ensembles de publicités).

- 02/12/2026 : ciblage lu (éditeur Ads Manager, rien enregistré). Ensemble de pubs unique « Campagne de messages sur mesure 03/08/2023 » (id 23857161315910640), les 2 annonces gagnantes y sont. Objectif : conversations WhatsApp (+212 694-863646), enchère volume le plus élevé, Advantage+ activé. Audience : Casablanca +40 km, femmes, 18-65+, aucun centre d'intérêt, aucune audience personnalisée, taille estimée 3,4-4 M. Améliorations Advantage+ activées (superpositions, retouches visuelles, musique). Campagne désactivée.

## Feuille de route des tests (validée par Brahim, 02/12/2026)
1. Langue : même campagne, version française vs version arabe (annonce + landing dans la langue). Critère : coût par inscription réelle (code A/B ou FR/AR dans le message WhatsApp pré-rempli).
2. Landing : une fois la langue tranchée, test de 2 variantes (A carrière/ROI, B preuve/réassurance).
3. Créas : avec la meilleure landing, test des créas pour constituer un deck de créas gagnantes.
4. Puis itérations (ciblage, offre, darija…) toujours une variable à la fois.
Règles : une seule variable par test, même budget et mêmes dates, Test A/B Meta (audiences séparées) ; publication et budget validés par Brahim. Précisé par Brahim : « arabe » = darija écrite en caractères arabes, telle qu'utilisée dans les publicités marocaines courantes ; pas d'arabe classique. Test 1 = FR vs darija (alphabet arabe).

- 02/12/2026 : Business Manager audité ; pixel « GBA site » créé (ID 1125095737009317, dans `tymabeauty`). Structure cible : un portefeuille par marque + agence CM factory en partenaire. Prochaine action : créer le portefeuille GBA (infos SARL/associé requises), puis `/inscription`. Détail : `memory/reprise.md`.

- 02/12/2026 : contrainte = préserver historique/ancienneté/facilités de paiement des comptes pub. GBA utilise le compte CM factory (530350684416382) ; pixel « GBA site » (1125095737009317) associé. Tyma → compte 2203770939673871. Portefeuille GBA séparé repoussé. Prochaine action : domaine + WhatsApp, puis `/inscription` FR/darija. Détail : `memory/reprise.md`.
- 03/12/2026 : landing /inscription FR+AR construite (pas publiée) ; photos Instagram récupérées en basse définition. Prochaine action : intégrer photos, relire darija. Détail : memory/reprise.md.
- 03/12/2026 : photos + « Depuis 2020 » intégrés à /inscription FR/AR. Prochaine action : contrôle visuel mobile, relecture darija, droit à l'image. Détail : memory/reprise.md.
- 03/12/2026 : landing /inscription enrichie (preuve sociale Google 5,0/21 avis, ancrages prix/certificat/12 séances, débutantes sans niveau requis, modèles à la charge des élèves, onglerie/microblading masqués) ; nom Google soumis « Global Beauty Academy ». Prochaine action : revérifier le titre EN/AR, poser photos/filigrane, Brahim met en ligne. Détail : memory/reprise.md.
- 03/12/2026 : fiche Google corrigée (assistance n° 9-7183000041474, catégories/description en examen) ; domaine : globalbeautyacademy.ma libre (reco) + gbacademy.ma. Prochaine action : Brahim achète le domaine, puis services Google, post sessions, site web.

## Dépendances
- Attend : domaine-deploiement (landing en ligne), pixel « GBA site » actif, budget validé par Brahim, site-contenu tranché (prix, preuves), profils-sociaux cohérents.
- Débloque : reels-video (reprise après lancement).
- Lié : seo-geo (`/inscription` reste noindex, hors sitemap).
- 04/12/2026 : landing CTA collant + lightbox + hero allégé ; chantiers séparés (index sujets/INDEX.md). Prochaine action : décisions site-contenu, domaine. Détail : memory/reprise.md.
- 04/12/2026 : landing finalisée côté forme (CTA collant, lightbox, darija, mobile). Prochaine action : domaine puis lancement validé par Brahim. Détail : memory/reprise.md.
- 04/12/2026 : benchmark Gemini+Muse trié, corrections landing appliquées (revenus reformulés, CTA, darija). Prochaine action : infos Brahim (formule, inclus, prix barré, programme, paiement), puis domaine. Détail : memory/reprise.md.
- 08/12/2026 : pages légales + confiance Meta/SEO/GEO ajoutées au site (détail : memory/reprise.md). Prochaine action : Brahim valide textes (remboursement, RC/IF), puis commit.
