---
name: Team Specialized Lille — Atelier
description: Fond anthracite façon studio photo, Barlow seule, rouge Specialized pour l'équipe, bleu ciel et vert du maillot pour les disciplines.
colors:
  bg-000: "#000000"
  bg-100: "#111111"
  bg-200: "#1b1b1b"
  bg-300: "#1f1f1f"
  bg-400: "#2c2c2c"
  line: "#3d3d3d"
  watermark: "#262626"
  ink: "#f8f8f8"
  ink-muted: "#a3a3a3"
  ink-inverse: "#2c2c2c"
  specialized-red: "#E8002D"
  red-on-light: "#C8002A"
  gold-on-paper: "#946a1c"
  red-text: "#ff8098"
  jersey-sky: "#a9d8f2"
  jersey-teal: "#14cf93"
  medal-gold: "#d9a93a"
  medal-silver: "#c0c9d0"
  medal-bronze: "#c98a5a"
  gold-wash: "#2a2418"
  danger: "#ff4d6d"
typography:
  family: "Barlow, 'Helvetica Neue', Helvetica, Arial, sans-serif"
  watermark: { size: "clamp(72px, 14vw, 220px)", weight: 800, style: italic, color: watermark }
  display: { size: "clamp(38px, 4.5vw, 64px)", weight: 700 }
  logotype: { size: 26px, weight: 800, style: italic }
  heading: { size: 32px, weight: 700 }
  year: { size: 28px, weight: 800, style: italic }
  title: { size: 22px, weight: 700 }
  lead: { size: 20px, weight: 400 }
  body: { size: 16px, weight: 400 }
  label: { size: 13px, weight: 700, letterSpacing: "0.06em", transform: uppercase }
  num-xl: { size: 44px, weight: 700 }
radius: { none: 0, sm: 4px, pill: 22px }
sizing: { target-min: 44px, nav-height: 64px, content-max: 1440px }
---

# Atelier

Le site ressemble à une séance photo en studio : fond anthracite, coureurs détourés sur un dégradé, nom en filigrane derrière eux. Les chiffres et les tableaux sont sobres et lisibles ; la couleur sert à dire quelque chose.

Code : `assets/css/atelier.css` (variables `--a-*` et composants `a-*`), chargé après `assets/css/velo-design.css`, lui-même recoloré avec les mêmes variables. Référence visuelle : maquettes Figma « Team Specialized » et artefact Design System Atelier.

## Couleurs

| Rôle | Couleur | Usage |
|---|---|---|
| L'équipe | rouge Specialized `#E8002D` | marqueur de titre (trait 32×3 px), soulignement du menu actif, bord haut de la bande de chiffres, lignes de l'équipe dans le scratch, étiquette du coureur |
| Route | bleu ciel `#a9d8f2` | tag Route, liens « Voir plus » |
| Cyclo-cross | rouge texte `#ff8098` sur bord rouge | tag CX |
| VTT, victoire | vert `#14cf93` | tag VTT, carte de victoire, top 10 |
| Médailles | or / argent / bronze | places 1 à 3 uniquement |

Le menu porte la bande du maillot sur toute sa hauteur : bleu ciel à gauche, rayures obliques bleu nuit puis vert d'eau, vert clair à droite ; logo et liens en noir, rubrique active soulignée de rouge, logo rouge au survol. Sur mobile, les rayures passent entre le logo et le bouton menu.

Le rouge `#E8002D` n'est jamais utilisé pour du texte courant sur fond sombre : on prend `#ff8098`. Sur fond clair (bande du maillot, papier des dossards), le texte rouge passe en `#C8002A` (4,7:1 sur le vert) et l'or des places en `#946a1c` (4,3:1 sur le papier).

## Règles

- Une seule police : Barlow (400, 500, 700, 800, 800 italique).
- Cibles tactiles d'au moins 44 px (pastilles, boutons, pagination).
- Pas de texte sous 12 px.
- Bouton principal blanc plein, bouton secondaire contour blanc.
- Pastilles de filtre arrondies (22 px) ; l'état actif passe en blanc.
- Abandons en `#ff4d6d`, en capitales.

## En-tête studio (`.a-studio`)

Filigrane en italique 800, couleur `#262626`, derrière la figure.

| Coureurs de l'équipe sur la course | Figure |
|---|---|
| 1 | portrait seul |
| 2 à 3 | portraits groupés |
| 4 à 5 | groupés sur ordinateur, 3 premiers sur mobile |
| 6 et plus | portraits par catégorie qui défilent (4,5 s, pause, points de navigation) ; photo d'équipe sans JavaScript |

## Pages

- **Accueil** : photo d'équipe en studio, bande des 6 dernières courses (victoire en vert), grille de tous les coureurs filtrable par discipline, encarts Challenges et Statistiques.
- **Coureur** : en-tête studio au nom du coureur, bande de chiffres (courses, victoires, podiums, top 10, classements challenge), palmarès par saison en tableau.
- **Course** : en-tête studio, bande de chiffres, cartes des coureurs de l'équipe par catégorie, scratch limité aux lignes de l'équipe avec « Voir les N autres », course précédente et suivante.
- **Résultats, Challenges, Statistiques** : en-tête simple avec filigrane, filtres en pastilles, tableaux Atelier.
