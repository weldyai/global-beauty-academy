# Chantier — Contenu et qualité du site (accueil, formation, landings)
Session dédiée : « reprise site-contenu ». Code et textes seulement ; pas de Google ni Meta ici.

## À trancher / corriger (Brahim décide)
- Barre flottante layout (compteur « places » 3→2, urgence non sourcée) : masquer sur les landings ? (accord attendu)
- Prix barré 5 500 DH : preuve que c'était le prix réel.
- Liste réelle de ce qui est inclus (matériel, suivi), « places limitées ».
- Témoignages à prénoms sur l'accueil (Sara, Imane, Nour) non sourcés : vérifier ou retirer.
- `CLAUDE.md` projet cite encore l'onglerie (masquée) : mettre à jour sur accord.
- Relire la darija de `/ar/inscription` ; LCP à mesurer (PageSpeed) ; rendu mobile FR/AR.

## Règles
Parité FR/AR, RTL, chiffres réels (4 500 DH, 12 séances), un seul CTA WhatsApp, onglerie/microblading masqués.

## Dépendances
- Débloque : domaine-deploiement et campagnes-recrutement (contenu à trancher avant mise en ligne et lancement).
- Partage `app/` et `components/` avec seo-geo : coordination via PILOTAGE.md, un seul chantier écrit à la fois (verrou.sh).

## Historique
- 04/12/2026 : `/inscription` FR/AR : CTA WhatsApp collant (visible hors hero et CTA final), lightbox galerie (flèches, Esc, balayage), hero allégé (pastille « Places limitées » retirée, sous-titre descendu au-dessus des 3 cartes). Barre flottante du layout masquée sur `/inscription` (`floating-seats-bar.tsx`). tsc + eslint verts, rendu desktop vérifié ; mobile réel et AR en lightbox non revérifiés. Rien commité.
- 04/12/2026 : darija /ar/inscription corrigée (« عوض » au lieu de « بدلا من », « تحضير البشرة » au lieu de « التيّن », alt « بشرة مشرقة », « حيل المحترفين ») ; mobile : prix barré sans coupure, 9e photo centrée. Contrôle 390 px FR/AR OK ; reste « مشمولة » (matériel inclus, non vérifié) ; accueil et barre flottante restent en arabe standard. Rien commité.
- 04/12/2026 : site-contenu : darija corrigée, mobile contrôlé, titre galerie changé (« après la formation »). Prochaine action : décisions Brahim (inclus, prix barré, témoignages), puis domaine. Détail : memory/reprise.md.
- 04/12/2026 : benchmark Gemini+Muse trié, corrections landing appliquées (revenus reformulés, CTA, darija). Prochaine action : infos Brahim (formule, inclus, prix barré, programme, paiement), puis domaine. Détail : memory/reprise.md.
