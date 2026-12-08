# Audit complet — 8 décembre 2026 (soir, après suppression de l'ancien thème)

18 pages types × 2 largeurs (1280 px et 390 px) : accueil, 4 fiches coureur (dont 2 sans photo), 2 pages course, Résultats (pages 1 et 5), 3 pages par discipline, Challenges (2 saisons), Statistiques, Recherche, 404, Présentation.

## Corrigé pendant l'audit
- Palmarès des coureurs : noms de course bruts (« FEIGNIES2 », « LIEU ST AMAND3 ») → nettoyés comme ailleurs.
- Résultats, pages du milieu sur mobile : la pagination débordait de 44 px → les numéros passent sur leur propre ligne.
- Titre d'onglet des pages 2, 3… de Résultats : « Page 5 of 27 for Résultats » → « Résultats — page 5 sur 27 ».
- Textes sous 12 px (labels des médailles, pagination, Précédente / Suivante, badges championnat, 404) → 12 px.

## Résultat
- Aucun débordement horizontal, aucune erreur JavaScript, aucune image cassée, aucune image sans texte alternatif, un seul H1 par page, description présente partout.
- Poids hors images : environ 170 Ko par page (contre plus de 1,2 Mo avant la suppression de l'ancien thème).

## Reste à voir (mineur)
- Leaders des challenges sur mobile : en-tête du dossard à 11 px et « TEAM SPECIALIZED LILLE » à 10 px, pour tenir sur une ligne dans un dossard de 173 px.
- Statistiques sur mobile : boutons de tri des colonnes 27 px de large (le tableau défile horizontalement).
- Liens des noms dans les tableaux (palmarès, scratch) : 18-21 px de haut, mais toute la ligne est cliquable.
- Photos des pages course et de la galerie coureur en JPG de 150 à 230 Ko : à convertir en WebP comme les portraits.
- Tableau de la page Résultats sur mobile : défile horizontalement pour voir la colonne Résultat.

---

# Audit design — site Team Specialized Lille

_Audit complet du 8 décembre 2026 sur la branche `design-atelier` (serveur local), ordinateur 1024 px et mobile 390 px, 11 pages : accueil, résultats, page par discipline, 2 courses, challenge, statistiques, 2 fiches coureur, présentation, 404. Mesures automatiques (tailles de texte, cibles tactiles, débordement, poids des images, titres) complétées par une relecture visuelle. L'audit du 6 décembre (ancienne version) est en fin de fichier._

## Ce qui est bon
- Aucun débordement horizontal, sur aucune page, ni sur ordinateur ni à 390 px.
- Aucune image cassée, toutes les images ont un attribut `alt`, un seul H1 par page.
- Accueil sans texte sous 12 px sur ordinateur comme sur mobile.
- Filtres, menus déroulants et bouton menu à 44 px ; menu lisible (noir sur bande du maillot : contraste 14:1).
- Page 404 bien renvoyée en 404.

## 1. Performance (priorité haute)
- **Accueil : 6 à 7 Mo d'images** sur mobile une fois la page parcourue (30 images). Photo d'équipe `team_2026.png` 460 Ko, chaque détourage `nobg` ~200 Ko **et** sa version `fun` ~200 Ko (chargée même sur téléphone, où il n'y a pas de survol).
- Pages course et challenge : ~1,8 Mo d'images (détourages en PNG). Fiche coureur : `…_large.jpeg` de 544 Ko chargé alors qu'il n'est pas affiché dans le nouveau design.
- **~1,2 Mo de CSS/JS hérités sur chaque page** : `plugins.js` 478 Ko, `style.css` 184 Ko, `bootstrap.min.css` 159 Ko, jQuery 88 Ko, Font Awesome 58 Ko. Le design Atelier n'en utilise presque plus rien.
- → Convertir les détourages en WebP ~600 px (−80 à 90 %), ne pas charger `fun` sur tactile, retirer `large` de la fiche, puis faire le ménage dans les feuilles et scripts de l'ancien thème.

## 2. Accessibilité
- **Contrastes insuffisants** (WCAG AA : 4,5:1 texte courant, 3:1 grand texte) :
  - « TEAM SPECIALIZED LILLE » rouge sur la bande du maillot : 3,6:1 sur le vert, 3,5:1 sur le bleu ciel (texte de 14–17 px → échoue).
  - Place « 1 » or `#b8862a` sur le papier des dossards : 2,9:1 (échoue même en grand). Argent 3,8:1 et bronze 4,0:1 passent en grand texte seulement.
- **Petites cibles tactiles** :
  - Liens des noms de course dans le palmarès : 21–23 px de haut (jusqu'à 38 cibles sur la fiche d'Hervé Defosse).
  - Points du carrousel de l'en-tête course : 24 × 24 px ; bouton pause 32 px.
  - Liens du fil d'Ariane (« Résultats », discipline) et des noms dans les cartes : ~20–23 px de haut.
  - Partenaires en pied de page : 24–31 px de haut.
- **Textes sous 12 px** restant dans les parties non refaites :
  - Dates des tableaux Résultats / catégories / palmarès sur ordinateur : 11 px (jusqu'à 65 occurrences par page).
  - Challenge : « SERIES LEADER » 9,6 px, « Mis à jour le… » 10,4 px, note des règles 11,5 px, libellés des dossards 11 px.
  - Statistiques : libellés des cartes 11,2 px. Fiche : badge « Championnat… » 10 px. 404 : 10,4 px.
- Titres : la page Résultats n'a qu'un H1, les courses passent de H1 à H3 directement par endroits (catégories).

## 3. Cohérence avec Atelier
- **Statistiques** encore à l'ancienne : cartes chiffres (pas la bande de chiffres Atelier), sélecteur de saison natif du navigateur (alors que l'accueil a les menus déroulants Atelier), tableau de 13 colonnes (1 300 px dans 342 px sur mobile, défilement sans colonne « coureur » figée).
- **Challenge** : même sélecteur de saison natif ; podium mélange l'étiquette « SERIES LEADER » (ancien style, en anglais) et les dossards.
- Sélecteurs de saison, filtres en bloc rouge et menus déroulants : trois styles de choix différents sur le site.
- H1 de la page Résultats « ARCHIVE DES COURSES » alors que le menu dit « Résultats ».

## 4. Contenu et données
- **Titres d'onglet** : « Cyclo Cross - WINGLES - 2027 » pour une course du 22 nov. 2026 (le front matter porte l'année de saison, pas l'année réelle) ; « Route - MAULDE 2 - 2026 » mais H1 « MAULDE » (la règle qui retire les chiffres finaux enlève un vrai « 2 »).
- Titre de l'accueil en double : « Team Specialized Lille | Team Specialized Lille - Équipe… ».
- Partenaires toujours en texte (pas de logos).
- Fiche coureur : aucune rubrique du menu active.

## Priorités proposées
1. Images : WebP + suppression des chargements inutiles (`fun` sur mobile, `large`). Gain estimé : 5 Mo sur l'accueil.
2. Contrastes : texte « TEAM SPECIALIZED LILLE » (fond, contour ou blanc) et or des dossards (or plus sombre, ~#8a6416).
3. Statistiques et challenge au format Atelier (bande de chiffres, menu déroulant de saison, colonne coureur figée).
4. Cibles tactiles des liens de tableaux (zone de clic sur toute la ligne) et du carrousel.
5. Titres d'onglet et règle des chiffres en fin de nom de course.
6. Ménage CSS/JS de l'ancien thème.

---

## Audit précédent (6 décembre 2026, ancienne version du site)

_Relevé du 6 décembre 2026 sur le site en ligne (ordinateur 1440 px et mobile 390 px), comparé à DESIGN.md._

## 1. Cohérence avec le design system
- Le bleu marine `#2f4a8d` colore le H1 de presque toutes les pages (accueil, résultats, challenge, stats, coureur) mais n'existe pas dans DESIGN.md. La page course a un H1 noir. Décider : l'ajouter au système (couleur du maillot ?) ou le retirer.
- Rouge et vert sans rôle clair : cadre rouge autour du bloc d'accueil, filet rose sous la navigation, chiffres verts dans les stats. Proposition : rouge = l'équipe / « nous », vert = résultat positif.

## 2. Lisibilité mobile
- Accueil : 111 textes sous 11 px ; cartes coureurs à 8,8 px (`velo-home-rider-card__cat`) et 9,6 px (`__num`, « DISCIPLINE »). Plancher conseillé : 11 px étiquettes, 13 px données.
- Cibles tactiles : 9 à 22 liens/boutons de moins de 32 px par page (pire : Statistiques). Viser 44 px sur filtres et onglets.
- Accueil : débordement horizontal de 8 px à 390 px, causé par `.velo-home-roster__filters` (règle « aucun scroll horizontal »).
- Accueil mobile très long : 20 cartes coureurs empilées une par ligne → grille 2 colonnes ou carrousel.

## 3. Performance
- Accueil ≈ 3,5 Mo d'images : PNG détourés ~400 Ko chacun, en double (`nobg` + `fun` au survol). Passer en WebP/AVIF 600 px (−80 à 90 %).
- L'image « fun » au survol est inutile sur tactile et contredit « Don't : dépendre d'un survol ».

## 4. Structure et contenu
- Bloc « Dernières courses » répété en bas de chaque page (course, challenge, stats, coureur) : le garder sur l'accueil et la course, le remplacer ailleurs par du contenu contextuel (ex. « ses dernières courses » sur la fiche coureur).
- Suffixes techniques visibles : « LOOS EN GOHELLE2 », « LIEU-ST-AMAND1 » ; titre d'onglet « … - 2027 » pour une course du 5 décembre 2026. Prévoir un `title` propre dans le front matter.
- Nommage incohérent : menu « Résultats », URL `/blog`, titre « Archive des courses ».
- Sponsors en texte gris : passer aux logos monochromes.
- Coureurs sans photo (Fontaine Hector, Lecourt Charlie) : logo Specialized en remplacement → silhouette ou initiales.

## 5. Tableaux
- Statistiques ordinateur : scroll horizontal. Mobile : 13 px, beaucoup de colonnes → colonne coureur figée, colonnes réduites, détail au tap.
- Page course : 30 lignes de participants → afficher les coureurs de l'équipe d'abord, « voir tout le classement » ensuite.

## Priorités proposées
1. Statut du bleu + rôle des couleurs d'accent.
2. Plancher typographique et cibles tactiles.
3. Allègement des images.
4. Grille coureurs mobile de l'accueil.
5. Ménage des blocs répétés.
