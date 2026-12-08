# GBA — Global Beauty Academy (site)

## Context
Site premium d'une école de beauté à Casablanca (Sidi Maarouf), bilingue FR/AR, avec SEO et GEO soignés. Nouveau projet dans `website/GBA` : l'ancien site vanilla a été supprimé (26/10/2026).
État et prochaine action : `memory/reprise.md`.

## Stack
- Next.js 16 (App Router) + TypeScript + Tailwind v4 + shadcn/ui (Radix, RTL natif) + Magic UI + Framer Motion
- Routes : `app/(fr)/` (→ `/`) et `app/(ar)/ar/` (→ `/ar`), chacune avec son root layout (`dir`/`lang`)
- Pages : accueil et `formation-maquillage-en-ligne`, en FR et en AR
- Polices : Playfair Display + Inter (FR), Cairo (AR)

## Hard Rules
- Disciplines : maquillage (Makeup Artist), coiffure, onglerie / nail art. Jamais « esthétique » ni soins du visage
- Charte officielle : navy `#141138`, or `#d4af37`, lavande `#9089e0`. Ne pas revenir au noir/or
- Parité FR/AR à chaque modification (contenu, JSON-LD, hreflang, sitemap), et RTL vérifié en AR
- Prix et chiffres réels uniquement : formation maquillage 4 500 DH, 12 séances. Pas de chiffre inventé
- Un seul CTA répété (hero, mi-page, footer) ; contenu placeholder à remplacer par le contenu réel
- Brahim met en ligne lui-même : ne jamais publier ni déployer
- Ne jamais committer sans confirmation ; ne jamais committer de secrets

## Agent Routing
- Design / visuel → `chef-projet-design`
- SEO / GEO → skills `seo-weekly-report`, `content-opportunities`, `indexing-audit`, `cannibalization-check` ; méthode de référence : Tyma (`website/tyma/memory/reprise.md`)
- Campagnes de recrutement (Meta, landing, suivi) → `pilote-campagnes` ; hub : `memory/sujets/campagnes-recrutement.md`, règles : `.claude/rules/campagnes.md`
- Tâches multi-étapes → `orchestrator`

## Output Rules
- Langue : français (darija si darija, anglais si anglais)
- Réponses : max 5 lignes sauf si la tâche exige plus

@AGENTS.md

## Skills design partagés
- `banner-design`, `brand`, `design`, `design-system`, `ui-styling` : liens symboliques vers `packages/design-commons/skills/` (ne pas dupliquer ; modifier à la source).

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
