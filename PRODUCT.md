# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
- Coéquipiers du Team Specialized Lille (≈17 coureurs) : consultent résultats, classements challenge/boue et leur palmarès personnel, surtout sur téléphone.
- Familles et proches : suivent les courses, les photos et les récits publiés.

## Product Purpose
Site du Team Specialized Lille, équipe cycliste du nord de la France (Route, CX, VTT). Il joue deux rôles à égalité : outil de résultats (archive vivante des courses UFOLEP, palmarès par coureur, classements) et vitrine de l'équipe (image, sponsors, ambiance, récits de course). Succès : un coureur retrouve ses résultats en quelques secondes, un proche retrouve l'ambiance de la dernière course.

## Positioning
Contrairement à un blog de club, les résultats sont importés de PDF UFOLEP et les classements challenge et boue se calculent automatiquement au build à partir des règles de points (`_data/challenge_rules.json`).

## Operating Context
- Ajout des courses : PDF de classements UFOLEP convertis en posts (`_posts`), `_data/team.json` et `_data/races.json`.
- Photos synchronisées depuis Google Drive (workflow CI) et insérées dans les posts.
- Site statique Jekyll, domaine teamspecializedlille.cc.

## Capabilities and Constraints
- Stack existante : Jekyll sur GitHub Pages, à conserver.
- Mobile d'abord : usage majoritaire sur téléphone, pas de scroll horizontal.
- Contenu en français.
- Pages : accueil, blog/posts de course, résultats, challenge, statistiques, fiches coureurs (`_coureurs`), recherche.
- Vocabulaire : challenge, boue, palmarès, discipline (route / CX / VTT).

## Brand Commitments
Identité Specialized et sponsors existants à respecter (logo `assets/images/specialized.webp`, sponsors affichés sur le site).

## Evidence on Hand
Environ 525 posts de courses, fiches de 17 coureurs, photos d'équipe dans `assets/imgs/team`. Aucun témoignage ni chiffre externe à inventer.

## Product Principles
1. Les résultats priment sur la décoration : lisibles, triés, retrouvables vite.
2. Mobile d'abord, sans compromis sur la lisibilité des tableaux.
3. L'esprit d'équipe (bonne humeur, photos) reste visible à côté des chiffres.
4. Tout reste maintenable par ajout de PDF et de données, sans outillage lourd.
