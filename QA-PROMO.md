# Popup de réservation directe — PROMO2027

## Source et présentation

Référence client : le popup public de `https://riad-alassala-fes.hotelrunner.com/bv3/search` et la capture fournie. Contenu vérifié sur ce moteur : Riad Alassala Fès, offre directe de 30 %, code `PROMO2027`. Aucune date de fin ou condition de séjour n’a été inventée ; aucune application automatique de paramètres HotelRunner n’a été ajoutée.

Reprise du fond radial crème `#fcf6ec` / `#f6ebd9` / `#f1e2c9`, du vert `#174a2a`, des filets et losanges dorés `#c9a24f`, des cartouches verts et de la hiérarchie typographique. La référence déclare Cormorant Garamond et Playfair Display, mais CDP `CSS.getPlatformFontsForNode` a confirmé **Georgia-Bold** comme police effectivement rendue pour le titre et la réduction. Georgia est donc utilisée sans téléchargement de police.

La carte de référence mesure 442 px de large sur grand écran. L’adaptation conserve cette largeur, ajoute un vrai bouton de copie et des cibles de fermeture de 44 px. Sur téléphone, les textes gardent une taille lisible ; en paysage court, la carte défile et la croix reste accessible. Apparition proposée par HWS : 200 ms sur opacité/translation, désactivée avec la préférence de mouvement réduit. Aucune durée de mouvement n’est présentée comme mesurée depuis une vidéo de la référence.

Attention : la réduction est le premier point focal, puis le code sélectionnable et son action de copie. Fermer ne bloque ni la découverte ni la réservation ; un « + » contrasté reste au bord droit pour rappeler l’offre à la demande.

## Comportement

- Montage uniquement dans `Home` ; aucun popup sur les offres ou le contact.
- Dialogue modal natif : croix, Échap, clic en dehors de la carte, focus contenu dans la fenêtre et retour au « + » à la fermeture.
- « + » fixe à mi-hauteur, au bord droit et hors encoche, avec un nom accessible ; une seule activation suffit pour rouvrir.
- Fermeture conservée pour l’onglet via `sessionStorage` ; la réouverture enlève cette préférence. Les contrôles restent fonctionnels si ce stockage est indisponible.
- Cookies prioritaires : l’offre apparaît après le choix de confidentialité, y compris après refus des cookies facultatifs. Le popup et le « + » sont suspendus pendant les préférences, le menu mobile et les contrôles de dates/voyageurs.
- Copie exacte de `PROMO2027`, confirmation uniquement après résolution du presse-papiers ; refus ou indisponibilité → explication pour sélection/copie manuelle. Texte et commandes FR/EN.
- Aucun script tiers, pixel ou événement analytique ajouté.

## Contrôles locaux effectués

Build de production servi sur `http://127.0.0.1:54881/`.

- `npm run build` : PASS ; pré-rendu des huit routes d’offres inchangé.
- `npm test` : PASS, 7 tests existants.
- Matrice Chromium : **18 cas FR/EN**, formats 320×740, 390×844, 430×932, 844×390, 768×1024, 1024×768, 1440×900, 1920×1080 et 720×450 (contrôle géométrique équivalent à 200 %).
- Touch/DPR 2 sur les formats de téléphone ; fermeture/réouverture à la première activation, limites de carte, absence de débordement interne, cibles ≥44 px, focus clavier, Échap, position droite après défilement et persistance après rechargement : PASS.
- Copie réelle puis relecture de `PROMO2027` dans le presse-papiers : PASS. Refus simulé et absence de faux succès : PASS à 390/1440 px dans les deux langues.
- Première visite avec cookies, refus, réouverture des préférences et absence de collision ; contrôle date et menu mobile : PASS.
- Changement de langue après fermeture puis réouverture : PASS.
- Absence de popup sur `/offers`, `/contact` et `/offers/soiree-reveillon` : PASS.
- WebKit avec touch : ouverture, fermeture et réouverture vérifiées à **390×844** et **844×390**. Il ne s’agit pas d’un test sur iPhone physique.
- Aucune exception JavaScript observée dans la matrice Chromium.

Preuves temporaires dans le répertoire système `opencode` : `alassala-promo-qa.cjs`, `alassala-promo-qa.json`, `promo-final-*.png`, `alassala-popup-reference.png`. Les contrôles vérifient le contenu et le fonctionnement du popup, pas l’acceptation commerciale du coupon sur toutes les dates/tous les tarifs.

Le build conserve les avertissements historiques Browserslist et bundle monolithique. Après publication, vérifier le commit réellement déployé et le domaine public avant d’annoncer la mise en ligne.
