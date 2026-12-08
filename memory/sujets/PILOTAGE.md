# Pilotage global GBA (tableau de bord)
Session « pilotage » : lit les hubs, arbitre, ne code pas. Chaque chantier tient son hub ; ici seulement état, blocages, dépendances. Dernière synchro : 03/12/2026.

## Tableau de bord
| # | Chantier | Hub | État | Bloqué par | Prochaine action (qui) |
|---|---|---|---|---|---|
| 1 | Domaine et déploiement | [domaine-deploiement](domaine-deploiement.md) | Build KO (next/font/google) ; domaines libres | Achat domaine (Brahim) | Brahim achète globalbeautyacademy.ma (+ gbacademy.ma) ; Claude corrige le build |
| 2 | Fiche Google | [fiche-google](fiche-google.md) | Titre EN et catégories en examen ; description remplacée | Réponse Google n° 9-7183000041474 ; site web vide | Revérifier titre/catégories, puis services ; photos/filigrane (Brahim) |
| 3 | Site et contenu | [site-contenu](site-contenu.md) | Décisions en attente | Accords Brahim | Trancher : barre flottante, prix barré 5 500 DH, inclus réels, témoignages non sourcés |
| 4 | Profils sociaux | [profils-sociaux](profils-sociaux.md) | Audit fait, kit photos prêt | Déploiement (liens), titre Google | Brahim nettoie bio IG et intro FB |
| 5 | Campagnes recrutement | [campagnes-recrutement](campagnes-recrutement.md) | Analyse + landing /inscription faites, rien lancé | Domaine, pixel actif, budget validé | Contrôle mobile, relecture darija, droit à l'image |
| 6 | SEO et GEO | `seo-geo.md` (à créer par sa session) | Session ouverte 03/12 ; état à renseigner | Domaine (canonical, sitemap, indexation) | La session SEO/GEO crée son hub et alimente la ligne |
| 7 | Reels vidéo | [reels-video](reels-video.md) | En pause (v3 « pas top ») | Domaine + campagnes lancées | Rien |

## Dépendances (chemin critique)
- **Domaine → tout** : achat Brahim → build corrigé → déploiement → canonical/hreflang/sitemap FR/AR vérifiés.
- Domaine → site web sur fiche Google → profils IG/FB (liens Tyma à remplacer) → pixel actif → campagnes.
- Fiche Google (titre) → alignement du nom FB.
- Site-contenu (prix barré, inclus, témoignages) → doit être tranché **avant** déploiement et campagnes.
- SEO/GEO ↔ site-contenu : contenu et JSON-LD partagés ; ↔ domaine : indexation seulement après mise en ligne ; `/inscription` reste noindex hors sitemap.
- Reels : après domaine + campagnes.

## Attente externe (ne bloque pas les autres)
Réponse Google n° 9-7183000041474 · examen des catégories Google · achat du domaine par Brahim.

## Décisions attendues de Brahim (consolidées)
1. Acheter globalbeautyacademy.ma (+ gbacademy.ma).
2. Site-contenu : barre flottante sur les landings, preuve du prix 5 500 DH, liste « inclus », témoignages Sara/Imane/Nour.
3. Photos + filigrane pour la fiche Google ; nettoyage bio IG / intro FB.
4. Budget et accord de publication Meta (action par action).
5. Reels : crédits Higgsfield/Runway ou version gratuite (en pause).

## Règles de coordination
- Une session = un chantier ; elle écrit dans son hub + sa facette. Une dépendance se note dans les deux hubs concernés.
- Un seul chantier écrit dans `app/` et `components/` à la fois (`verrou.sh poser`). SEO/GEO et site-contenu se coordonnent ici avant d'éditer les mêmes pages.
- **Fusion SEO/GEO (validé 03/12/2026)** : si `seo-geo` chevauche un autre chantier (mêmes fichiers `app/` ou `components/`, mêmes pages, mêmes décisions), on le fusionne dans ce chantier (candidat probable : `site-contenu`) : un seul hub, une seule session, `seo-geo.md` archivé avec renvoi. `pilote-gba` signale le chevauchement ; Brahim confirme la fusion.
- Règles transverses : `CLAUDE.md` + `.claude/rules/` (prix 4 500 DH, 12 séances, charte, disciplines, parité FR/AR, un seul CTA). Jamais redéfinies dans un hub.
- Fin de session : 1 ligne datée dans son hub, puis mise à jour de la ligne du chantier ici.
- Brahim publie, déploie et commit ; Meta et fiche Google : accord action par action.

## Journal
- 03/12/2026 : création du tableau de bord à partir des 6 hubs ; chantier SEO/GEO ajouté (session ouverte, hub à créer).
