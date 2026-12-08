# Contrat multi-modèles — campagnes de recrutement GBA (neutre : valable pour tout modèle)

## Répartition des rôles
| Étape | Modèle | Mode |
|---|---|---|
| Décision, arbitrage, application, tri des avis | Claude (Sonnet ; Opus seulement avec accord de Brahim) | écriture |
| Recherche concurrents, gros exports (CSV Ads Manager), lecture de longs documents | Gemini via `agy` | lecture seule (`--mode plan --sandbox`) |
| Contre-avis sur plan de campagne, copy, landing | Muse (`muse_review.sh`) et/ou `agy_review.sh` | lecture seule |
| Retouche / détourage d'images de créas | `agy` via `executer.sh` (staging) | écriture en staging, diff relu par Claude |
| Chiffres avant livraison | `verif-donnees-agent` | lecture seule |

## Tâche
Contre-avis ou recherche sur : plan de campagne, textes d'annonces (FR / AR / darija), landing `/inscription`, benchmark `campagnes/benchmark-concurrents.md`.

## Entrées
- Fichiers cibles + `CLAUDE.md` + `.claude/rules/campagnes.md` + `.claude/rules/hard-rules.md` si présent.
- Jamais fournis aux autres modèles : identifiants de comptes publicitaires, numéros de leads, jetons, données personnelles de prospects, mémoire personnelle de Brahim.

## Règles non négociables
- Revue/recherche : lecture seule. Exécution : uniquement via `~/.claude/scripts/executer.sh` (staging), jamais sur l'original.
- Aucun modèle ne touche à Meta Ads Manager (ni lecture ni écriture) : Claude seul, via Chrome, en lecture seule.
- Chaque remarque cite fichier:ligne ou source ; statut vérifié | non vérifié. Un chiffre sans source est écarté.
- Rien n'est appliqué tel quel : tri par Claude (confirmé / fausse alerte / à nuancer), consigné par `~/.claude/scripts/journal_contre_avis.sh`.
- Verrou avant écriture : `~/.claude/scripts/verrou.sh poser <dossier> <claude|gemini|muse> "<note>"`, puis `lever`.
- Points de vigilance : prix réels (4 500 DH au lieu de 5 500 DH, 12 séances), un seul CTA WhatsApp, disciplines maquillage / coiffure / onglerie, parité FR/AR.

## Sortie
Max 10 puces : bloquant / important / mineur. Format : `[fichier:Lx–Ly ou source] titre — risque concret — règle concernée — vérifié | non vérifié`.

## Critère de réussite
Au moins 1 remarque confirmée au tri ; sinon noté dans `~/.claude/knowledge/usage/matrice_modeles.md`.

## Repli
Quota Claude atteint : recherche et contre-avis basculent sur `agy` ou Muse ; reprise par `~/.claude/scripts/reprise_modele.sh <dossier> "<question>"`. Les écritures attendent Claude.

## Appel
`~/.claude/scripts/agy_review.sh <cible> .claude/rules/contrat_campagnes.md` ou `muse_review.sh <cible> .claude/rules/contrat_campagnes.md`.
