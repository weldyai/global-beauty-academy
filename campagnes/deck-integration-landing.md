# Deck d'intégration — Landing `/inscription` GBA
À destination du modèle d'exécution. Source : `campagnes/audit-landing-meta.md` (audit Meta + benchmark, 04/12/2026). Contrat applicable : `.claude/rules/contrat_campagnes.md`.

## Objectif
Passer la landing `/inscription` (FR + darija) au standard des landings formation à 5 %+ de conversion, sans casser ce qui marche. Cible : 5 % visite→conversation WhatsApp.

## Fichiers concernés
- `components/landing-inscription.tsx` (page principale, FR + AR)
- `public/photos/` (poids des images)
- Ne pas toucher : Pixel ID, codes LP-FR/LP-AR, messages WhatsApp pré-remplis, prix (4 500 / 5 500 DH, 12 séances), disciplines.

## Lots de travail (ordre d'exécution)
### Lot 1 — Hero mobile (P1)
- Remonter prix + CTA au-dessus de la photo hero sur mobile (ou photo compacte 16/10).
- Fusionner la promesse en 1 ligne sous le H1.
- Critère : H1 + prix + CTA visibles sans scroll sur iPhone SE.

### Lot 2 — Équation ROI (P4)
- Ajouter 1 phrase explicite : « la formation = le prix d'1 à 3 prestations mariée ».
- Garder le disclaimer tel quel (rejets Meta).

### Lot 3 — Preuve sociale (P2, bench n°1)
- Passer à 5-6 avis ; ajouter lien/badge Google cliquable vers les 21 avis.
- Prévoir l'emplacement d'1 témoignage vidéo vertical < 30 s en hero ou section avis.
- Bloqué sur contenus réels Brahim : en attendant, structurer + placeholders propres.

### Lot 4 — Galerie (P3)
- Ordonner : mariée d'abord, puis soirée, puis naturel. Vérifier que la photo hero montre un visage mariée vendeur.

### Lot 5 — Dates + urgence réelle (P5)
- Afficher la vraie date de démarrage + places restantes réelles par formule.
- Bloqué sur infos Brahim : prévoir les slots, aucun faux compte à rebours.

### Lot 6 — Perf images
- Vérifier le poids des JPG, passer en AVIF/WebP + lazy-load sous la ligne de flottaison. Cible LCP < 2,5 s en 4G.

## Règles dures
- Parité FR/AR à chaque modification, RTL vérifié.
- Un seul CTA (WhatsApp), prix réels uniquement, jamais « esthétique ».
- Rien commité ni publié sans validation Brahim.

## Infos à demander à Brahim (bloquantes lots 3 + 5)
Date prochaine session, places restantes par formule, photos/vidéos élèves réelles, lien Google Avis.
