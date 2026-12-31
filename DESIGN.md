# DESIGN.md · Portfolio de Marie-Ange Viard

> La référence des valeurs de l'interface. À lire en entier avant toute retouche de l'interface.
> Prendre chaque valeur par son rôle ou son nom de variable. Un rôle qui manque s'ajoute ici
> et dans `src/styles/global.css` dans la même modification. Pas de valeur hors de ce fichier.
>
> Ce fichier décrit le site tel qu'il est. Il ne propose pas de nouveau style : la direction
> ci-dessous est celle de la maquette de Marie-Ange, et aucune direction tirée au sort
> (better-design, `deal_direction`) ne doit la remplacer.

Mis à jour : 2026-12-31

## Direction

- **Concept :** une planche de graphiste sur papier crème : beaucoup de blanc, des titres très
  fins, un mot en italique cerclé au crayon, et les projets qui apportent la couleur.
- **Qualités :** sobre, éditorial, précis.
- **À éviter :** les dégradés et effets « tech », les cartes à ombre portée, une couleur
  d'accent globale qui concurrence les visuels des projets.
- **Mouvement :** lent et posé (0,8 à 1,3 s), courbes qui freinent en fin de course.
  Le geste signature est l'ellipse qui se trace autour d'un mot.
- **Détails signature :** l'ellipse au trait inclinée de -6° (`Ellipse.astro`) ; une pastille
  de couleur par projet (`.point`). Effets de la bibliothèque better-design : aucun.

## Variables dans le code

| Plateforme | Fichier | Nommage |
| --- | --- | --- |
| Web (Astro) | `src/styles/global.css` (`:root`) | `--fond`, `--encre`, `--marge`… en français |
| Données projet | `src/data/projets.ts` (champ `couleur`) | passée en `--c` / `--accent` sur la page |

Unités : px et rem CSS (1rem = 16px). Les tailles fluides utilisent `clamp()`.

## Polices

| Rôle | Famille | Secours | Graisses | Chargement | Notes |
| --- | --- | --- | --- | --- | --- |
| Texte et titres | Inter Variable (`--sans`) | Helvetica Neue, Arial, sans-serif | 250, 350, 400, 450, 500, 550 | `@fontsource-variable/inter` | Accents français couverts |
| Mot en italique | Lora italique (`--italique`) | Georgia, serif | 400 italique seulement | `@fontsource/lora/400-italic.css` | Un mot ou deux par titre, jamais un paragraphe |

Pas d'autre famille sur le site. Les numéros (projets, réalisations) sont en chiffres tabulaires.
Exception : à l'intérieur des visuels et mockups de projet, les polices des projets eux-mêmes.

## Échelle typographique

| Rôle | Classe ou sélecteur | Taille | Interlignage | Graisse | Approche | Usage |
| --- | --- | --- | --- | --- | --- | --- |
| affiche | `h1` page projet | clamp(2.75rem, 7.6vw, 7rem) | 1 | 250 | -0.035em | Titre d'un projet |
| titre | `.titre` accueil, pied de page, contact | clamp(2.5rem, 7vw, 6rem) | 1 | 250 | -0.035em | Titre d'accueil, « Un poste, un projet ? » |
| titre-suivant | `.suivant a` | clamp(2.25rem, 6vw, 5.5rem) | 1 | 250 | -0.035em | Lien vers le projet suivant |
| section | `h2` diaporama, feuilleteur, lecture | clamp(2rem, 4.6vw, 4rem) | 1 | 250 | -0.035em | Titre d'un bloc de présentation |
| récit | `.bloc p`, `.taches li` | clamp(1rem → 1.0625rem, …, 1.1875rem → 1.375rem) | 1.45 à 1.5 | 350 | -0.005em | Contexte et réalisations |
| intro | `.intro`, `.resume` | clamp(0.9375rem → 1rem, …, 1.0625rem → 1.125rem) | 1.6 | 400 | 0 | Chapeau |
| corps | `body` | 1rem | 1.55 | 400 | 0 | Texte courant ; 350 et 1.65 sur les pages de texte |
| nom | `.carte-titre`, `.numero`, `.signature` | 0.9375rem | 1.55 | 450 | -0.01em (signature) | Nom de projet, signature |
| petit | `.carte-cat` | 0.875rem | 1.55 | 400 | 0 | Catégorie de la vignette |
| interface | nav, `.bouton`, `.retour`, pied | 0.8125rem | 1.45 à 1.55 | 400 | 0 | Liens, boutons, livrable |
| étiquette | `.pastille`, `.compte`, numéros | 0.75rem | 1.2 | 400 | 0 | Filtres, compteurs |
| surtitre | `.surtitre` | 0.6875rem | 1.55 | 500 | 0.14em, capitales | Intitulés de rubrique (Rôle, Le contexte…) |

Graisse de mise en avant dans un texte (`strong`) : 550. Le mot en Lora garde 400 italique
et une approche de -0.01em.

## Couleurs

Le site n'a qu'un thème, clair. Pas de mode sombre.

| Rôle | Variable | Valeur | Usage |
| --- | --- | --- | --- |
| fond | `--fond` | #fbfaf7 | Fond de page, `theme-color` |
| fond-2 | `--fond-2` | #f1efe9 | Fond des images en chargement, survol des filtres |
| encre | `--encre` | #121212 | Texte, filets forts, bouton plein, anneau de focus |
| gris | `--gris` | #6b6a65 | Texte secondaire, catégories, liens de navigation |
| filet | `--filet` | #e2dfd7 | Filets fins de séparation (décoratifs) |
| accent | `--accent` | #121212 par défaut | Remplacé par la couleur du projet sur sa page |
| projet | `--c` (depuis `couleur`) | une par projet | Pastille `.point`, focus et vignette active des diaporamas |

Sélection de texte : fond `--encre`, texte `--fond`.

Bloc inversé : les présentations (`Diaporama`, `Lecture`) sont posées sur `--encre` avec le
texte en `--fond`, et un halo flou de la couleur du projet derrière l'écran. C'est le seul
endroit où un dégradé est permis.

Contrastes mesurés :

| Paire | Rapport | Exigence |
| --- | --- | --- |
| encre / fond | 17.95 | 4.5 |
| encre / fond-2 | 16.29 | 4.5 |
| gris / fond | 5.19 | 4.5 |
| gris / fond-2 | 4.71 | 4.5 |
| filet / fond | 1.28 | décoratif seulement, jamais seul porteur d'information |

Couleur de projet : elle n'est jamais du texte. Utilisée comme anneau de focus, elle doit
atteindre 3:1 sur le fond où elle se trouve ; sinon le focus reste en `--encre` (ou `--fond`
sur un bloc inversé). Sur #fbfaf7, Umyst (#f6c400, 1.57), Paris 2024 (#c9a94f, 2.17),
AlloCiné (#ff6a2a, 2.74) et We Love Green (#ff4fa3, 2.92) n'y arrivent pas.

## Espacements

- Marge de page : `--marge` = clamp(16px, 4.2vw, 64px).
- Gouttière : `--gouttiere` = clamp(14px, 2vw, 28px), entre colonnes et visuels côte à côte.
- Dans un groupe (pastille et texte, titre de vignette et catégorie) : 6 à 12px.
- Entre éléments d'un même ensemble (filtres, liens) : 8px ; liens de nav clamp(14px, 2.4vw, 32px).
- Entre blocs d'une page projet : clamp(64px, 9vw, 128px).
- Avant le pied de page : clamp(120px, 16vw, 220px).
- Les espacements fluides se notent en `clamp()` ; les petits écarts fixes restent dans
  4, 6, 8, 10, 12, 14, 16, 20, 24px.

## Alignements

- Tout le contenu suit le `.cadre` : largeur max `--largeur` (1360px), marges `--marge`.
- Les titres de vignette alignent leur pastille au centre de la ligne (décalage optique -1px).
- Les listes numérotées (Réalisations) ont une colonne de numéros de 2.25rem.
- L'ellipse déborde volontairement du mot qu'elle entoure (`--m`, 0.14 à 0.22em).

## Rayons

| Rôle | Valeur | Usage |
| --- | --- | --- |
| visuel | `--rayon` = 14px | Vignettes, couvertures, galerie, planche |
| pastille | 999px | Boutons, filtres, étiquettes, lien d'évitement |
| petit | 4px | Anneau de focus, miniatures de diaporama |
| rond | 50% | `.point` |

Les écrans et appareils dessinés dans les mockups (ordinateur, téléphone, livre) gardent
les rayons de l'objet représenté ; ils ne font pas partie du système.

## Filets et profondeur

- Filet fin : 1px `--filet`. Filet fort : 1px `--encre`, pour ouvrir une section
  (bandeau d'un projet, pied de page).
- Pas d'ombre sur l'interface. Les ombres n'existent que dans les mockups pour poser un objet.
- En-tête collant : fond `--fond` à 95 % avec flou de 10px (le gris des liens reste lisible quand un visuel sombre passe dessous).

## Icônes

Pas de jeu d'icônes. Les flèches et symboles sont des caractères de texte.
La pastille de couleur (`.point`, 9px) tient lieu de repère visuel.

## Composants

### Bouton (`.bouton`)

Hauteur min 44px, marges 8px 18px, filet 1px `--encre`, rayon 999px, 0.8125rem.
Survol : fond `--encre`, texte `--fond`, en 0,25 s. Un seul par zone (« Écrivez-moi »).

### Pastille (`.pastille`, `.pastille.pleine`)

Marges 5px 12px, filet 1px couleur du texte, rayon 999px, 0.75rem. Version pleine pour le
filtre actif. Hauteur min des filtres : 32px sur ordinateur, 44px sur téléphone.

### Vignette projet (`.carte`)

Visuel 16:10 rayon `--rayon` sur `--fond-2`, puis ligne titre (pastille + nom, 0.9375rem/450)
et catégorie à droite (0.875rem `--gris`), puis la ligne « livrable » (0.8125rem `--gris`).
Grille de 2 colonnes, une seule sous 760px. Chaque projet peut avoir son animation de survol
(`survol` dans `projets.ts`), souris seulement.

### Page projet

Retour, numéro et catégorie, titre avec un mot dans l'ellipse, résumé, bandeau
Rôle / Livrables / Outils / Équipe (`.surtitre` + 0.8125rem), couverture, Le contexte et
Réalisations sur deux colonnes, galerie en 6 colonnes (large, moitié, tiers), projet suivant.
Pas de légende sous les visuels.
Un projet sans visuel (`visuels: []`) passe du bandeau au récit : ni couverture, ni galerie.

### Ellipse (`Ellipse.astro`)

SVG au trait de 1.1, couleur du texte, inclinée de -6°. Au plus une par écran visible.

Cibles tactiles : 44px minimum pour tout lien ou bouton isolé.

## Mise en page

- Points de rupture : 600px (en-tête resserré), 760px (une colonne).
- Largeur max : 1360px ; mesure de lecture 46ch (chapeau) à 68ch (pages de texte).
- Accueil : 8 projets au plus, grille 2 colonnes.

## Mouvement

| Rôle | Valeur | Où |
| --- | --- | --- |
| survol simple | 0,2 à 0,25 s, courbe par défaut | Liens, filtres, bouton |
| apparition | 0,9 s `power3.out`, décalage 20px, déclenchée à 92 % de l'écran | `[data-apparait]` |
| cascade des vignettes | 0,8 s `power3.out`, décalage 28px, intervalle 0,08 s | `.carte` |
| tracé de l'ellipse | 1,3 s `power2.inOut` à l'entrée (après 0,35 s), 0,9 s au survol | `.ellipse` |
| changement de page | fondu 0,3 s ; éléments communs 0,6 s, cubic-bezier(0.2, 0.7, 0.2, 1) | `global.css`, `scripts/transitions.js` |
| tri des projets | 0,6 s, même courbe | Filtres de l'accueil |
| tracé du filet fort | 0,9 s, même courbe, après 0,15 s | `[data-filet]` : bandeau d'un projet, pied de page |
| survols de vignette | 0,6 à 0,9 s, cubic-bezier(0.2, 0.7, 0.2, 1) ou (0.4, 0, 0.2, 1) | `CarteVisuel.astro` |

GSAP + ScrollTrigger dans la page ; entre deux pages, les transitions de vue du navigateur
(aucune bibliothèque en plus). Un navigateur qui ne les connaît pas ouvre la page normalement.
D'une vignette au projet, le visuel devient la couverture et la pastille suit. D'un projet au
suivant, le titre du bas monte à sa place. Rien d'autre ne voyage d'une page à l'autre.
Avec « réduire les animations », rien ne bouge : les éléments
sont visibles d'emblée, les vidéos restent sur leur image avec leurs commandes.
Le mouvement accompagne, il n'est jamais le sujet du site (profil print et digital).

## Rédaction

- Français, vouvoiement du visiteur (« Écrivez-moi »). Ton direct, phrases courtes.
- Rubrique « Réalisations » (jamais « Ma part » ni « Mes tâches »).
- Métier : « graphiste print et digital » et « maquettiste ». Jamais « cofondatrice ».
- Pas de tiret long (—). Guillemets français « » avec espaces.
- Apostrophes courbes et espaces insécables : posées à la construction (`integrations/typographie.mjs`).
- Pas de phrases qui décrivent la page (« Découvrez ici… »), pas de slogans creux.

## Interdits dans ce projet

- Une nouvelle famille de police, une couleur d'accent globale, des ombres sur l'interface.
- Les effets de la bibliothèque better-design (points, trame, globe) et les fonds en dégradé
  (sauf le halo des blocs de présentation).
- Les légendes sous les visuels de projet.
- Exception assumée au catalogue « AI slop » de better-design : le `.surtitre` en petites
  capitales espacées fait partie de la maquette d'origine. On le garde pour les intitulés
  de rubrique, sans en ajouter ailleurs.

## Écarts connus

| Règle | Où | Raison | Source |
| --- | --- | --- | --- |
| Rayon 3px sur l'écran des présentations | `Diaporama.astro`, `Lecture.astro` | Écran de l'appareil dessiné | code actuel |
| Rayon 12px et ombres | `EsquareScene.astro` | Fenêtres du mockup 3D | code actuel |
| Taille 1.1rem des flèches | `Feuilleteur.astro` | Caractère flèche agrandi, hors échelle | code actuel |
| Focus en couleur de projet | `Feuilleteur.astro` (fond clair) | Conforme aujourd'hui (Aldren #1b3f7a, 9.87) ; à revoir si un projet clair l'utilise | mesure 2026-12-02 |
| Cartes blanches rayon 10px, police Montserrat, rouge #e5484d des « à éviter » | `CharteAchylles.astro` | Contenu du projet (charte du logo Achylles), pas l'interface du site | 2026-12-18 |
