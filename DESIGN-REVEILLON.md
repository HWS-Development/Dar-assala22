# Offre Réveillon — direction et contenu

## Périmètre

La dernière pièce jointe, `Website - Offre réveillon (1).pdf`, fait foi, notamment pour les trois desserts et les prestations de minuit absents de la première version. La photo provient du fichier Drive client `1Hx7566GGuN2xXAi6O4pgZGEqaxo5BOn8` (PNG, 1672 × 941 px).

- Soirée du 31 décembre 2026, 19 h 00 à 00 h 30 ; 750 MAD par personne.
- Réservation préalable : `reservations@riadalassalafes.com`, `+212 608 039 658`.
- Aucun hébergement, alcool, capacité, réduction ou condition d’annulation ajouté à cette offre.
- Réveillon en première position ; l’offre Été et la réservation directe restent présentes et conservent leurs pages.

## Composition retenue après retours

La première adaptation de la maquette en deux colonnes étroites a été rejetée par le client. La page Réveillon dispose donc de sa propre composition, sans modifier la présentation des anciennes offres :

1. Photo immersive, titre serif modéré, date et appel direct dans le hero.
2. Bandeau de réservation avec date, horaires, prix et lien e-mail.
3. Introduction éditoriale ample ; pas de colonne latérale vide.
4. Menu en chapitres : accueil et mises en bouche, entrées et plats de fête côte à côte sur grand écran, desserts en trois colonnes.
5. Chapitre de minuit avec photographie et panneau sombre.
6. Invitation finale avec rappel des conditions et contacts réels.

Les sections sont numérotées **1 à 6**, dans des cercles noirs de 32 px avec chiffres blancs. Pas de zéro initial. L’étoile a été remplacée par un SVG original à fines volutes dorées ; les autres étoiles décoratives ont également été retirées. La mention décorative « 2026 / 2027 » a été supprimée du hero.

## Identité et responsive

- Georgia pour les titres, Jost/Arial pour les textes, dans la continuité du site. Aucun nouveau téléchargement de police ou bibliothèque d’animation.
- Papier crème `#f5f1e9`, encre `#26312b`, dorure `#947036`, bouton `#d4b578`, panneau nocturne `#1c3028`, badges `#151515`.
- Titre du hero plafonné à 78 px ; 74,88 px observés à 1440 px, 40,95 px à 390 px, 38 px à 320 px. Paysage court : 44 px.
- Menu empilé sur petit écran ; prix et contacts visibles avant le menu. Bandeau de rappel mobile uniquement après la sortie du hero et avant l’invitation finale.
- Tous les contacts restent accessibles sans bandeau fixe ni JavaScript. Pas de scroll forcé, pinning ou révélation cachant le texte.
- Transitions CSS de 200 ms sur les actions, 240 ms sur le rappel mobile ; désactivées avec `prefers-reduced-motion`. Ce sont des choix HWS, pas des durées attribuées à une référence externe.

Les références Elbergo/Luxra du guide HWS servent de contexte éditorial, mais la charte existante et les retours du client priment. Une inspection Luxra a été enregistrée dans le répertoire temporaire ; aucune mécanique d’animation précise n’est revendiquée comme reproduite.

## Images et SEO

La photo client est réellement convertie en WebP : variantes paysage 480/768/1024/1440/1672 px et recadrages portrait 480/705 px pour la carte principale. Le portrait évite de charger une petite image paysage puis de l’agrandir fortement pour remplir une carte haute. `srcset`, `sizes`, dimensions et textes alternatifs FR/EN sont présents. Hero prioritaire ; photo de minuit différée.

Routes équivalentes : `/offers/soiree-reveillon` et `/en/offers/new-years-eve`. Les listes et les deux anciennes offres ont aussi des équivalents EN. Le build pré-rend ces huit routes avec les mêmes composants React et traductions, puis les hydrate : contenu, titres, descriptions, canonical, hreflang et fil d’Ariane JSON-LD sont dans le HTML initial. Aucun état de consentement n’est capturé. Le sitemap généré est limité à ce périmètre Offres ; il ne prétend pas inventorier toutes les pages historiques du site.
