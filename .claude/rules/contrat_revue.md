# Contrat de tâche multi-modèles — GBA (école de beauté, Casablanca, FR/AR) (neutre : valable pour tout modèle)

## Tâche
Revue de code ou de contenu du site (Next.js 16, Tailwind v4, shadcn, FR/AR) avant modification.

## Entrées
- Périmètre : `app/(fr)/` et `app/(ar)/ar/`, JSON-LD, hreflang, sitemap, contenus.
- Règles du projet : `CLAUDE.md` (Hard Rules) et `.claude/rules/hard-rules.md` si présent.
- Aucune donnée réelle, clé ou token n'est fourni : tout ce qui en dépend est « non vérifié ».

## Règles non négociables
- Revue/recherche : lecture seule. Exécution : uniquement via `~/.claude/scripts/executer.sh` (staging), jamais sur l'original.
- Chaque remarque cite fichier:ligne ; sans ligne, elle est écartée. Statut : vérifié | non vérifié.
- Rien n'est appliqué tel quel : tri par la session principale (confirmé / fausse alerte / à nuancer), consigné par `journal_contre_avis.sh`.

## Points de vigilance propres au projet
- Parité FR/AR à chaque changement (contenu, JSON-LD, hreflang, sitemap) ; RTL vérifié en AR.
- Disciplines : maquillage, coiffure, onglerie/nail art ; jamais « esthétique » ni soins du visage.
- Charte : navy #141138, or #d4af37, lavande #9089e0 ; pas de retour au noir/or.
- Prix et chiffres réels seulement (formation maquillage 4 500 DH, 12 séances) : tout chiffre inventé = bloquant.
- Un seul CTA répété ; placeholders signalés. Ni publication ni commit sans accord.

## Sortie
Max 10 puces : bloquant / important / mineur. Format : `[fichier:Lx–Ly] titre — risque concret — règle concernée — vérifié | non vérifié`.

## Critère de réussite
Au moins 1 remarque confirmée au tri ; sinon noté dans `~/.claude/knowledge/usage/matrice_modeles.md`.

## Appel
`~/.claude/scripts/agy_review.sh <cible> .claude/rules/contrat_revue.md` ou `muse_review.sh` ; tri et corrections par Claude (Sonnet).
