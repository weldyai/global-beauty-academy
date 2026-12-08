# Chantier — Domaine et mise en ligne
Session dédiée : « reprise domaine-deploiement ». Brahim déploie lui-même ; Claude ne publie jamais.

## État (03/12/2026)
- Libres (WHOIS .ma) : globalbeautyacademy.ma (reco, déjà dans JSON-LD/llms.txt/canonical), gbacademy.ma (redirection). gba.ma perdu.
- 04/12/2026 : `npm run build` OK (11 pages), tsc et eslint sans erreur, aucun fichier modifié (l'échec du 03/12 ne se reproduit plus ; cause probable : téléchargement Google Fonts hors ligne). À refaire juste avant déploiement.
- Landings `/inscription` et `/ar/inscription` : noindex, hors sitemap.

## Prochaine action
1. Brahim achète globalbeautyacademy.ma (+ gbacademy.ma).
2. Claude : build/tsc/eslint OK au 04/12 ; reste à les relancer juste avant déploiement.
3. Brahim déploie, branche le domaine ; vérifier canonical/hreflang/sitemap FR/AR.
4. Ensuite : site web sur la fiche Google, profils IG/FB, Pixel actif.

## Règle
Pas de commit sans confirmation ; aucun déploiement par Claude.

## Dépendances
- Débloque : fiche-google (site web), profils-sociaux (liens Tyma), campagnes-recrutement (pixel, landing), seo-geo (indexation, canonical, sitemap).
- Attend : achat du domaine par Brahim. Doit être précédé des décisions de site-contenu (prix barré, témoignages, « inclus »).
