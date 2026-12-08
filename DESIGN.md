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
  rank-paper: "#f4f2ec"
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
radius: { none: 0, sm: 4px, bib: 6px }
sizing: { target-min: 44px, nav-height: 64px, content-max: 1440px }
---

# Atelier

Le site ressemble à une séance photo en studio : fond anthracite, coureurs détourés sur un dégradé, nom en filigrane derrière eux. Les chiffres et les tableaux sont sobres et lisibles ; la couleur sert à dire quelque chose.

## Fichiers

| Fichier | Rôle |
|---|---|
| `assets/css/base.css` | Socle : remise à zéro et règles de base (texte, tableaux, formulaires, barre de défilement). Remplace l'ancien thème Bootstrap / Geekfolio, supprimé. |
| `assets/css/velo-design.css` | Ancienne couche « Velo », recolorée avec les variables Atelier. |
| `assets/css/atelier.css` | Le design system : variables `--a-*` et composants `a-*`. Chargé en dernier. |
| `assets/js/atelier-dropdown.js` | Menus déroulants Atelier (`AtelierDropdown.enhance(select, …)` ; un script qui change le `<select>` envoie `a-dd-sync`). |
| `assets/js/rider-fit.js` | Cadrage automatique des photos des podiums et des leaders (voir plus bas). |
| `assets/js/road-stats.js` | Tri des tableaux de statistiques. |

Aucune dépendance externe hors Google Fonts (Barlow) et OneSignal : pas de jQuery, pas de Bootstrap.

## Couleurs

| Rôle | Couleur | Usage |
|---|---|---|
| L'équipe | rouge Specialized `#E8002D` | marqueur de titre (trait 32×3 px), soulignement du menu actif, lignes rouges des bandeaux, « LILLE » vertical des cartes coureur, liens d'action (« Toutes les courses → ») |
| Route | bleu ciel `#a9d8f2` | label Route |
| Cyclo-cross | rouge `#E8002D` (texte et contour) | label CX |
| VTT, victoire | vert `#14cf93` | label VTT, top 10 |
| Médailles | or / argent / bronze | places 1 à 3 uniquement |
| Abandon | `#ff4d6d` | « AB » et autres statuts, en capitales, gardé au survol |

Le menu porte la bande du maillot sur toute sa hauteur : bleu ciel à gauche, rayures obliques bleu nuit puis vert d'eau, vert clair à droite ; logo et liens en noir, rubrique active soulignée de rouge, logo rouge au survol. Sur mobile, les rayures passent entre le logo et le bouton menu.

Sur fond clair (bande du maillot, papier des dossards), le texte rouge passe en `#C8002A` et l'or en `#946a1c`.

## Règles

- Une seule police : Barlow (400, 500, 700, 800, 800 italique, 900 italique pour les grands titres).
- Cibles tactiles d'au moins 44 px (boutons, lignes de tableau, dossards, pagination).
- Pas de texte sous 12 px, sauf les mentions secondaires des dossards étroits.
- Filtres : bloc segmenté à bord rouge 2 px, segment actif plein rouge, capitales 800 en 13 px.
- Menus déroulants : `AtelierDropdown` sur un `<select>` natif.
- Tableaux : ligne survolée surlignée, label de discipline inversé au survol (fond de la couleur de la discipline, texte de la couleur du fond de ligne, sans contour blanc).
- Colonne Résultat : place, mini-dossard et abandon à la même taille (17 px) ; « /N » partants en 13 px.

## Composants

### En-tête studio (`.a-studio`)

Filigrane en italique 800 derrière la figure. Sur les pages coureur, le filigrane est le nom de famille en blanc ; un coureur sans photo reçoit l'avatar dessiné `assets/img/profil.webp`, réduit à environ 75 % pour garder l'échelle d'un vrai coureur.

| Coureurs de l'équipe sur la course | Figure |
|---|---|
| 1 | portrait seul |
| 2 à 3 | portraits groupés |
| 4 à 5 | groupés sur ordinateur, 3 premiers sur mobile |
| 6 et plus | portraits par catégorie qui défilent (4,5 s, pause, points de navigation) ; photo d'équipe sans JavaScript |

### Haut de l'accueil (`.a-home-hero`)

« TEAM SPECIALIZED » en filigrane derrière la photo de groupe, « LILLE » en lettres détourées blanches (`-webkit-text-stroke`) devant les jambes. Le bas du titre est toujours 12 à 14 px au-dessus des têtes : la photo fait 3:2 et les têtes commencent à 15 % de sa hauteur, d'où `bottom: largeur_photo / 1,5 × 0,85 + 14px`. La hauteur du bloc suit le contenu (pas de vide au-dessus du titre). Photo en 800 / 1280 / 1920 px via `srcset`, tirée de l'original 5568 px.

### Mini-dossard de place (`td .velo-rank--1/2/3`)

Carré papier `#f4f2ec` de 30 px, bord haut de 7 px or / argent / bronze, chiffre noir centré, sans « er / e ». Utilisé dans tous les tableaux pour les places 1 à 3.

### Dossard (`.a-bib`)

Papier `#f4f2ec`, coins arrondis 6 px, légère rotation, quatre épingles. Bande du haut à la couleur de la médaille (nom et challenge), centre (place ou nom du coureur), bande rouge en bas (points à gauche, « TEAM SPECIALIZED LILLE » à droite). Les tailles suivent la largeur du dossard (`container-type: inline-size`, unités `cqw`) ; sous 290 px les points passent au-dessus de l'équipe, chacun sur une ligne.

- **Podium des challenges** : photo, numéro « 01 » et tag « Series leader », dossard avec la place.
- **Leaders sur l'accueil** (`.a-leader`) : sans tag ni numéro ; en-tête « CHALLENGE ROUTE 2026 », nom de famille en grand et prénom au centre ; toute la carte mène au challenge présélectionné (`/challenge/?type=…&year=…`).
- **Dossard de course** (`.a-bib2`) : bande du maillot avec « TEAM SPECIALIZED LILLE », bouton de partage 44 px qui exporte une image PNG transparente 1080×720.

### Cadrage automatique des photos détourées

Les photos sont mesurées au chargement sur un canvas (zone non transparente) :
- **cartes coureur de l'accueil** : même zoom ×1,6 pour la photo normale et la photo fun, haut de la tête à 6 % de la carte, centrage sur le buste ; les bras levés peuvent être coupés, jamais la tête ;
- **podiums et leaders** (`rider-fit.js`) : la largeur des épaules égale la largeur du dossard ; photo et dossard plafonnés ensemble à 320 px sur la page Challenges.

### Cartes coureur de l'accueil (`.a-rider`)

Plein cadre (380 px de haut, 280 px sur mobile) sur halo gris ; nom de famille vertical en rouge, italique 900, posé en bas à gauche sur la photo, aligné sur le texte à sa droite (disciplines et catégorie, prénom en blanc) ; dégradé noir en bas. Photo fun au survol sur ordinateur seulement (chargée à la demande). Sans photo : logo Specialized centré.

### Bandeau des dernières courses (`_includes/race-strip.html`)

Six dernières courses (la course affichée exclue sur une page course), meilleur résultat de l'équipe en 34 px (26 px mobile) : place, podium, « AB » ou « NC » à la même taille. Trait rouge en haut et en bas. « Toutes les courses → » en rouge, fond rouge au survol. Sur l'accueil sous la photo ; sur les pages course entre « Précédente / Suivante » et les partenaires, limité à 3 courses sur mobile.

### Bloc Challenges et Statistiques de l'accueil (`.a-teasers--home`)

Deux colonnes (Challenges 60 %, Statistiques 40 %), titres alignés, milieux des dossards et des tuiles sur la même ligne horizontale sur ordinateur. Tuiles statistiques (`.a-medals`) : une par saison (route, boue VTT / CX), « x courses » aligné sur le bord droit du top 10, trois médailles à ruban (`_includes/medal.html`) réparties sur la largeur : or « 1 » victoires, argent « 3 » podiums, vert « 10 » top 10. Le nombre de courses (`summary.events`) est calculé par `_plugins/challenges.rb` : une course = discipline + date + nom.

## Pages

- **Accueil** : haut studio (« LILLE » détouré), bandeau des dernières courses, grille de tous les coureurs filtrable par discipline et catégorie, bloc Challenges et Statistiques.
- **Coureur** : en-tête studio au nom du coureur, bande de chiffres, palmarès par saison en tableau (la saison la plus récente s'ouvre seule).
- **Course** : en-tête studio, dossards des coureurs de l'équipe, scratch limité aux lignes de l'équipe avec « Voir les N autres », course précédente et suivante, bandeau des dernières courses.
- **Résultats, pages par discipline, Challenges, Statistiques, Recherche** : en-tête simple avec filigrane, filtres segmentés, tableaux Atelier. Les coureurs à 0 partout n'apparaissent pas dans les statistiques.
- **Présentation** (`/presentation/`) : page autonome d'attente avant la soirée de présentation (compte à rebours, réglé dans `_data/settings.yml`).
