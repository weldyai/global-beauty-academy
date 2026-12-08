# Goal actif — Landing /inscription FR/AR

**Statut** : atteint sous réserve (6/7 critères ; build non vérifié, 4 décisions pour Brahim)

## Objectif
Finaliser la landing `/inscription` + `/ar/inscription` pour qu'elle soit prête à être mise en ligne par Brahim, sans intervention à chaque étape.

## Critère de fin (vérifiable)
1. `npm run build` + lint verts.
2. Parité FR/AR : contenu, CTA, métadonnées, `noindex`, pixel, codes LP-FR/LP-AR (contrôle code-review).
3. Rendu mobile (390 px) et desktop, FR et AR (RTL) : aucun chevauchement ni débordement (controle-rendu-agent + captures Chrome).
4. Chiffres : uniquement 4 500 DH (au lieu de 5 500 DH), 12 séances, « Depuis 2020 » ; aucun chiffre de diplômés ; un seul CTA WhatsApp +212 694863646 (verif-donnees-agent : GO).
5. Disciplines : maquillage, coiffure, onglerie ; jamais « esthétique ».
6. Darija relue (contre-avis agy/muse trié, consigné via `journal_contre_avis.sh`).
7. Variantes A/B : spécifiées dans `campagnes/` (pas de lancement).

## Périmètre
- Autorisé : `components/landing-inscription.tsx`, pages `inscription` FR/AR, `public/photos/`, `campagnes/`, `memory/`.
- Interdit : commit, push, publication, déploiement, dépense, Meta Ads Manager (lecture seule via Chrome, sur accord), Opus, upscale Higgsfield payant, autres fichiers du site.
- Droit à l'image des élèves : confirmé par Brahim le 03/12/2026.

## Budget
5 itérations max, checkpoint à l'itération 3.

## Plan (orchestrateur, Sonnet)
Ordre proposé : (1) parité + build, (2) chiffres/CTA/disciplines, (3) rendu mobile/RTL, (4) darija, (5) variantes A/B. L'orchestrateur peut réordonner.

## Vérificateurs
code-review (code), controle-rendu-agent (visuel), verif-donnees-agent (chiffres), agy/muse (darija).

## Journal
- It.1 (03/12) : parité FR/AR relue (contenu, métadonnées, hreflang, noindex, codes LP) OK ; tsc + lint verts ; dev server : /inscription et /ar/inscription 200, dir/lang corrects. `npm run build` KO (next/font/google non résolu, hors landing, non contourné) → critère 1 partiel. Écart : chiffres (verif-donnees-agent en cours), rendu mobile/RTL, darija, A/B.
- It.2 (03/12) : verif-donnees-agent GO (prix, 12 séances, 2020, ROI source Brahim, horaires, adresse, 1 seul CTA, disciplines, parité). Corrigé « vraies clientes » → « modèles » FR/AR. « Matériel pro inclus » et « pratique sur modèles » viennent des annonces gagnantes de Brahim (hub l.62), pas du site : à confirmer au passage final. Écart : rendu mobile/RTL, darija, A/B.
- It.3 (03/12) : Chrome (fenêtre min 606 px, dev local) FR et AR : pas de débordement horizontal, dir=rtl OK, hero lisible. Constat hors périmètre : la barre flottante du layout (« 3 places disponibles », 4 500 DH au lieu de 5 500 DH) et le bouton WhatsApp flottant s'affichent aussi sur la landing → chiffre « 3 places » non sourcé sur la landing + 2e CTA. Avertissement d'hydratation en dev (suppressHydrationWarning, probablement extension navigateur), non bloquant. Écart : décision barre flottante, darija, A/B, build.
- It.4 (03/12) : contre-avis agy + muse triés (journal_contre_avis). Confirmés/corrigés : `<a><button>` invalide + risque perte Lead (bouton onClick, fbq puis window.open _blank) ; CTA mi-page ajouté (hero/mi-page/final). Fausses alertes : ROI et « Depuis 2020 » (sources Brahim). À nuancer : « الدورة العادية » = nom du site pour « Cours accéléré » (à décider), risque Meta sur la promesse de revenus (tarifs pratiqués, formulation prudente). tsc + eslint verts. Écart : A/B à spécifier, rendu final, build KO (font), décision barre flottante.
- It.5 (03/12) : A/B déjà défini dans le hub (l.67-71 : FR vs darija, codes LP-FR / LP-AR, critère coût par inscription) → pas de doc ajouté. Retest build (`--webpack`, arrêt du dev, purge `.next/dev`) refusé par le classifieur : non contourné. CLÔTURE : critères 2-7 OK, critère 1 partiel (tsc + eslint verts, build KO sur next/font/google). À décider par Brahim : (1) masquer barre « 3 places » + WhatsApp flottant sur les landings ; (2) confirmer « matériel pro inclus » ; (3) nom de la formule AR (الدورة العادية vs مكثفة) ; (4) build font à diagnostiquer (hors landing). Serveur dev local :3123 encore actif.
- 03/12 (post-clôture) : demande Brahim — pictos sur bénéfices/formules/ROI/adresse (lucide-react), cartes mises en avant (icône dorée, bordure) ; « Makeup Artist » remplace « maquilleuse » FR/AR. Benchmark Cherry Academy ajouté (aucun prix publié). Constat : la barre flottante du layout affiche un compteur de places qui diminue (3 → 2, « une place vient d'être réservée ») : urgence non sourcée à confirmer.
