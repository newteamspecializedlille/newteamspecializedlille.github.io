---
name: Team Specialized Lille
description: Système éditorial noir et blanc, typographie Inter ultra-grasse, accents rouge Specialized et vert maillot.
colors:
  ink: "#000000"
  paper: "#ffffff"
  surface: "#f9f9f9"
  surface-gray: "#f5f5f5"
  graphite: "#666666"
  hairline: "#cccccc"
  specialized-red: "#E8002D"
  jersey-teal: "#14cf93"
  jersey-teal-deep: "#0da878"
  medal-gold: "#C9962A"
  medal-silver: "#8A9BA8"
  medal-bronze: "#A0522D"
typography:
  display:
    fontFamily: "Inter, -apple-system, BlinkMacSystemFont, sans-serif"
    fontSize: "clamp(56px, 10vw, 112px)"
    fontWeight: 900
    lineHeight: 0.92
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Inter, -apple-system, BlinkMacSystemFont, sans-serif"
    fontSize: "clamp(18px, 2.5vw, 28px)"
    fontWeight: 900
    letterSpacing: "-0.03em"
  body:
    fontFamily: "Inter, -apple-system, BlinkMacSystemFont, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Inter, -apple-system, BlinkMacSystemFont, sans-serif"
    fontSize: "11px"
    fontWeight: 700
    letterSpacing: "0.1em"
rounded:
  none: "0"
  round: "50%"
spacing:
  gutter: "24px"
  margin: "clamp(24px, 5vw, 64px)"
  section-gap: "128px"
  section-gap-mobile: "64px"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0.75rem 2rem"
  button-primary-hover:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0.75rem 2rem"
  button-secondary-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
---

# Design System: Team Specialized Lille

## Overview

**Creative North Star: "Le Maillot Monochrome"**

Le site se porte comme un maillot : une base noire et blanche franche, des lettres massives, et quelques couleurs d'équipe qui marquent l'appartenance. Le CSS le nomme lui-même « Monochrome Velo » (`assets/css/velo-design.css`). Tout est à angle droit, plat, séparé par des filets de 1px. La hiérarchie vient du contraste et de la taille des lettres, jamais de la décoration.

Le ton est éditorial et sportif : titres en capitales Inter 900 serrées, étiquettes minuscules très espacées, données denses (classements, palmarès) lisibles d'un coup d'œil sur téléphone. Les couleurs d'accent, rouge Specialized et vert maillot, sont des couleurs de marque de même rang ; les médailles ajoutent trois teintes métalliques réservées aux podiums.

**Key Characteristics:**
- Noir sur blanc, contraste maximal, aucune teinte de gris décorative.
- Inter seule famille, du 400 au 900 ; capitales pour titres et étiquettes.
- Zéro arrondi et zéro ombre par défaut, avec quelques exceptions assumées.
- Filets 1px noirs ou gris clair pour structurer.
- Mobile d'abord : marges fluides, sections resserrées, pas de scroll horizontal.

## Colors

Une base monochrome, deux couleurs d'équipe à parts égales, trois teintes de médaille.

### Primary
- **Encre** (#000000) : texte, titres, bordures, boutons pleins, bandeau du loader.

### Secondary
- **Rouge Specialized** (#E8002D) : marqueur d'équipe et d'état ; barre latérale `inset 3px` sur les lignes mises en avant.
- **Vert maillot** (#14cf93) : couleur du maillot de l'équipe. Sa version foncée **Vert maillot profond** (#0da878) sert pour le texte, où le contraste du vert clair est insuffisant.

### Tertiary
- **Or** (#C9962A), **Argent** (#8A9BA8), **Bronze** (#A0522D) : exclusivement podiums et médailles.

### Neutral
- **Papier** (#ffffff) : fond de page.
- **Surface** (#f9f9f9) et **Surface grise** (#f5f5f5) : bandes de section, lignes alternées.
- **Graphite** (#666666) : texte secondaire, métadonnées.
- **Filet** (#cccccc) : séparateurs légers.

### Named Rules
**The Jersey Pair Rule.** Rouge et vert partagent le rang d'accent ; aucun n'est « la » couleur principale. Un écran n'en mélange pas plus de deux sans raison de contenu.

**The Medal Reserve Rule.** Or, argent et bronze ne servent qu'à marquer des places de podium, jamais à décorer.

## Typography

**Display Font:** Inter (avec -apple-system, BlinkMacSystemFont, sans-serif)
**Body Font:** Inter
**Label/Mono Font:** Inter

**Character:** Une seule famille poussée à ses extrêmes : 900 serré pour l'impact, 400 pour la lecture, 700 espacé pour les étiquettes.

### Hierarchy
- **Display** (900, clamp(56px, 10vw, 112px), 0.92) : titre du hero, capitales, interlettrage -0.04em.
- **Headline** (900, clamp(18px, 2.5vw, 28px)) : titres de sections, capitales, -0.03em.
- **Title** (900, 14px, capitales) : logo de la barre de navigation.
- **Body** (400, 14px, 1.5) : récits de course, descriptions.
- **Label** (700, 10 à 11px, +0.1em, capitales) : boutons, filtres, en-têtes de tableau, métadonnées.

### Named Rules
**The Heavy-Light Rule.** Les titres sont en 900 ou en 400, presque jamais entre les deux ; le milieu de gamme est réservé aux étiquettes en 700.

## Layout

Marges latérales fluides `clamp(24px, 5vw, 64px)`, gouttière de 24px, barre de navigation fixe de 72px. Espace entre sections de 128px sur grand écran, 64px sous 768px (marges à 24px). Le contenu se lit en colonnes pleine largeur séparées par des filets. Sur mobile, les tableaux de palmarès sont compacts, les filtres passent sous le titre, et aucun scroll horizontal n'est toléré.

## Elevation & Depth

Plat par défaut : un reset global impose `box-shadow: none` et `text-shadow: none`. La profondeur se lit par les filets 1px et le contraste noir/blanc. Exceptions assumées : un anneau de focus `0 0 0 2px` en encre, et la barre rouge `inset 3px 0 0` sur les lignes mises en avant, qui est un marqueur et non une ombre.

### Named Rules
**The Flat Unless Marked Rule.** Aucune ombre portée décorative. Seuls le focus et le marqueur latéral rouge ont droit à un `box-shadow`.

## Shapes

Angles droits partout (`border-radius: 0`, imposé globalement). Exception assumée : les éléments circulaires en 50 % (avatars, pastilles). Les bordures sont des filets 1px, en encre pour la structure forte, en gris clair pour la structure légère.

## Components

### Buttons
- **Shape:** rectangle à angles droits, bordure 1px encre.
- **Primary:** fond encre, texte blanc, étiquette 11px/700 capitales +0.1em, padding 0.75rem 2rem.
- **Hover / Focus:** inversion en 0.15s (fond blanc, texte noir).
- **Secondary:** transparent, bordure encre ; au survol, inversion vers le fond encre.

### Navigation
Barre fixe de 72px, fond blanc à 96 %, filet encre en bas, logo en capitales 900 14px. Les liens sont masqués sous le seuil desktop et remplacés par un menu mobile.

### Hero
Titre display en capitales sur fond blanc, avec ligne de statistiques (ex. « 17 coureurs ») en dessous.

### Tableaux de résultats
Lignes séparées par des filets, en-têtes en étiquettes capitales, ligne mise en avant marquée par la barre rouge, podiums en or, argent, bronze. Version compacte sans scroll horizontal sur mobile.

## Do's and Don'ts

### Do:
- **Do** utiliser Inter uniquement, en 900 pour les titres et 400 pour la lecture.
- **Do** structurer par des filets 1px (#000000 ou #cccccc) plutôt que par des ombres ou des fonds colorés.
- **Do** garder `border-radius: 0`, sauf éléments circulaires (50 %).
- **Do** utiliser #0da878 pour le texte vert, jamais #14cf93 sur fond blanc.
- **Do** tester chaque tableau sans scroll horizontal à 375px.

### Don't:
- **Don't** ajouter d'arrondis, d'ombres portées ou de dégradés décoratifs.
- **Don't** utiliser or, argent ou bronze hors podiums.
- **Don't** introduire une deuxième famille typographique.
- **Don't** faire dépendre la lecture d'un survol : l'usage principal est tactile.
