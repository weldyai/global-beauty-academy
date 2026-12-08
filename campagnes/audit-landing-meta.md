# Audit Meta Ads — Landing `/inscription` GBA (FR + darija)
Date : 04/12/2026. Rôle : avis du spécialiste Meta, principal apporteur de trafic. Aucune modification faite — ce rapport est le livrable pour le modèle d'intégration.
Page auditée : `components/landing-inscription.tsx` (FR + AR/darija), routes `/inscription` et `/ar/inscription` (noindex = trafic payant).

## Verdict : oui, elle peut convertir — avec réserves
La structure est saine pour du trafic Meta Maroc : un seul CTA WhatsApp répété (hero, mi-page, final + sticky), prix affiché avec ancrage (4 500 / 5 500 DH), preuve sociale (Google 5,0/21 avis), galerie de réalisations, FAQ qui lève les objections, Pixel Meta + event Lead sur clic CTA, parité FR/darija avec codes LP-FR/LP-AR pour l'A/B test.
Réserve principale : la page convertit SI le chaînon manquant est réglé — le suivi WhatsApp humain (vitesse de réponse) et 3-4 frictions mobile décrites ci-dessous. Sans ça, prévoir un CPL élevé et des leads froids.

## Ce qui est déjà bon (ne pas casser)
- CTA unique WhatsApp, message pré-rempli avec code de tracking (LP-FR / LP-AR).
- Sticky CTA mobile qui s'efface devant les CTA visibles (bonne logique anti-doublon).
- Prix affiché tôt (hero) : indispensable au Maroc, filtre les curieux.
- FAQ honnête (modèles à la charge des élèves) : évite les leads déçus.
- Disclaimer revenus + note galerie : protège contre les rejets Meta (promesses de revenus = motif de rejet fréquent).

## Blocages conversion, par priorité
### P0 — Vitesse de réponse WhatsApp (hors page, mais n°1 du ROI)
Au Maroc, un lead Meta refroidit en < 15 min. Recommandation : réponse < 5 min en journée, message d'accueil + catalogue WhatsApp Business, relance J+1/J+3 des conversations sans inscription. Sans ça, même une landing parfaite sous-performe.

### P1 — Hero mobile : le CTA arrive trop bas
Ordre actuel : badge → H1 → grande photo (aspect 4/3) → prix → CTA. Sur mobile, le CTA est sous la ligne de flottaison après une photo plein écran. Recommandation : remonter prix + CTA au-dessus de la photo (ou photo plus compacte en hero, p. ex. 16/10), garder la grande galerie plus bas. Objectif : H1 + prix + CTA visibles sans scroll.

### P2 — Preuve sociale trop faible pour du trafic froid
3 avis texte courts, sans photo ni vidéo, prénoms + initiale. Le trafic Meta froid ne connaît pas GBA. Recommandations : passer à 5-6 avis avec photo/vidéo d'élève si disponible ; ajouter 1 témoignage vidéo vertical (format Reels, < 30 s) ; afficher le lien/badge Google (cliquable vers les 21 avis) ; ajouter 1-2 « avant/après » élèves avec prénom + ville.

### P3 — Galerie : 9 photos, pas de visage humain identifiable en premier
La 1re image vue (hero IMG_1173) doit montrer un résultat aspirable + humain. Recommandation : vérifier que la photo hero montre un visage maquillé vendeur (mariée de préférence — c'est le segment ROI mis en avant) ; ordonner la galerie : mariée d'abord (panier le plus élevé), puis soirée, puis naturel.

### P4 — Section ROI : le calcul ne calcule rien
Titre « repères de tarifs » + texte 1 500–5 000 DH/mariage, mais pas de mise en équation avec le prix (4 500 DH ≈ 1 à 3 mariages). C'est l'argument n°1 validé par Brahim. Recommandation : ajouter une phrase équation explicite (« la formation = le prix d'1 à 3 prestations mariée »), garder le disclaimer tel quel.

### P5 — Frictions diverses
- Pas de date de prochaine session (« session en cours » vague) : ajouter la vraie date de démarrage + places restantes réelles par formule (chiffres vrais uniquement, jamais de faux compte à rebours).
- Hero FR : le H1 est bon, mais le sous-titre (sous la photo) arrive trop tard — fusionner la promesse en 1 ligne sous le H1.
- `aria-hidden` + `invisible` sur le sticky CTA quand masqué : OK, mais vérifier qu'il ne recouvre pas le CTA final sur petits écrans (pb-24 présent, à tester sur iPhone SE).
- Event Lead tiré au clic CTA, 1×/session : bon. Prévoir côté campagnes : optimiser sur Lead après ~30-50 events/semaine, sinon optimiser sur clic WhatsApp / ViewContent en démarrage.
- Pas de CAPI : le Pixel seul sous-compte sur iOS au Maroc (forte part iPhone). Recommandation : ajouter Conversions API via le compte pub GBA dès le lancement (event Lead dédupliqué avec le Pixel).
- Vitesse : 9 photos + BlurFade partout. Recommandation : vérifier le poids des JPG (`public/photos/`), format AVIF/WebP + lazy-load natif sous la ligne de flottaison, LCP < 2,5 s en 4G.

## Best practices Meta Maroc — checklist lancement
- [ ] Variantes FR vs darija en Test A/B Meta natif, même campagne, même budget, même créa adaptée (pas 2 campagnes séparées au début).
- [ ] Message WhatsApp pré-rempli différent par variante (déjà : LP-FR / LP-AR) + suivi dans `campagnes/tracker.csv`.
- [ ] Ciblage : femmes 18-34, Casa + 25 km d'abord, puis élargir (Rabat/Marrakech = formation en ligne, autre page).
- [ ] Créa : vidéo verticale UGC/testimonial > carrousel photos > visuel statique ; hook 3 s en darija même pour la variante FR.
- [ ] Page de destination = `/inscription` direct, jamais la homepage (le header/nav de la homepage disperse).
- [ ] Budget : ne pas juger avant ~3× le CPL cible de dépense par variante.

## Benchmark — ce que font les landings qui vendent en volume (sources web, 04/12/2026)
Repères chiffrés : landings éducation ≈ 5-6 % de conversion médiane, top quartile ≈ 11 % (Unbounce 2025, n≈44 000 pages ; Owlclaw 2026). Beauté/santé ≈ 4,5 %. Formations > 200 $ : 3-6 %, haut de fourchette avec vidéo (Samcart 2026). Cible réaliste GBA : 5 % clic→conversation WhatsApp, puis 10-20 % conversation→inscription payée.

Convergences des landings formation/beauté à gros volume, et position GBA :
1. **Outcome d'abord, pas le programme** (« deviens X en Y », transformation > plan de cours). GBA : partiellement — H1 OK, mais la transformation (revenus mariée, freelance) est reléguée en section 5. Best practice : rappeler l'outcome sous le H1 + à chaque CTA.
2. **Vidéo < 60 s en hero ou preuve** (VSL, témoignage vertical). Les pages avec vidéo performent en haut de fourchette. GBA : manquant — prio contenu n°1.
3. **Preuve massive et vérifiable** : dizaines d'avis + photos/vidéos élèves + logos presse/partenaires. GBA : 3 avis texte — plus gros écart vs le bench.
4. **Un seul CTA, répété 3-4× + sticky mobile** (hero, prix, preuve, final). GBA : conforme, c'est le point fort de la page.
5. **Prix affiché + ancrage + équation ROI** (« = X prestations »). GBA : prix + ancrage OK, équation ROI à ajouter (P4).
6. **FAQ objection-killer + garantie** : les landings à volume affichent une garantie (satisfait/remboursé, reprise gratuite). GBA : FAQ OK, garantie absente — à discuter (ex : « séance de rattrapage offerte », vrai et sans risque).
7. **Message pré-rempli WhatsApp = 2e moitié de la créa** : chaque pub a son message + réponse auto avec 2-3 boutons de qualification (formule ? ville ? dispo ?). GBA : messages LP-FR/LP-AR OK côté page ; côté WhatsApp Business : à mettre en place (accueil auto + qualification avant humain).
8. **Optimiser sur Lead qualifié, pas sur conversation** : optimiser les campagnes sur l'event Lead (puis lead qualifié remonté à Meta), pas sur le volume de conversations. Conforme au plan P5.

Point de vigilance bench : les pubs click-to-WhatsApp direct (sans landing) battent souvent landing + CTA sur le CPL brut, mais avec des leads moins qualifiés. Le test historique GBA (campagne messages 2023, ~13 000 conv.) était probablement du direct. Recommandation : tester les 2 chemins — CTWA direct vs landing `/inscription` — et comparer au coût par inscrite payée, pas au CPL.

## Ordre d'intégration suggéré (pour l'autre modèle)
1. P1 hero mobile (CTA + prix remontés).
2. P4 équation ROI en 1 phrase.
3. P5 date session réelle + places réelles (infos à demander à Brahim).
4. P2 preuve sociale renforcée (contenus réels à fournir par Brahim : photos/vidéos élèves, lien Google).
5. P3 ordre galerie (mariée d'abord).
6. Poids images + LCP.
7. CAPI (côté BM/compte pub, pas dans le code seul).

