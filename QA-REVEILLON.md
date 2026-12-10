# Vérification locale — offre Réveillon et contact

## Commandes

- `npm run build` : PASS ; build Vite puis pré-rendu de 8 routes d’offres FR/EN.
- `npm test` : PASS, 7 tests (ordre/conservation des offres, correspondances de langue, menu complet, destination contact, acceptation explicite, refus HTTP 200, erreurs et interruption après délai).
- `git diff --check` : PASS.
- Production locale : `http://127.0.0.1:54881`.

## Navigateur

Chromium Playwright, réduction de mouvement active. Matrice de 16 cas FR/EN : 320×740, 390×844, 430×932, 768×1024, 1024×768, 1440×900, 1920×1080, 844×390.

- Réveillon en tête, Été et réservation directe conservés : PASS.
- Six chapitres, 16 éléments du menu/prestations, 750 MAD, date et horaires : PASS.
- Changement de langue vers la page équivalente, rechargement direct et navigation depuis/vers l’accueil : PASS.
- Un seul H1, un seul titre et canonical, hreflang FR/EN/x-default : PASS.
- Aucun débordement horizontal ni exception JavaScript ni réponse HTTP première partie en erreur dans la matrice : PASS.
- Lecture du menu complet et navigation liste → détail sans JavaScript : PASS en FR/EN.
- Lien de confidentialité à côté du copyright, ouverture clavier FR/EN à 390 et 1440 px : PASS.
- Appel du hero : lien `tel:+212608039658`, visible dans le premier écran des huit formats. Aucun appel réel lancé lors des tests.
- Revue ciblée supplémentaire : 720×450 (équivalent géométrique d’un affichage 1440×900 à 200 %), sans débordement ; bouton d’appel accessible.
- Badges 1–6 : chiffres blancs, cercles noirs 32×32 px, sans zéros initiaux ; ornement SVG sans étoile : PASS en FR/EN à 320/390/768/1440 px.
- Numéro visible à côté du bouton d’appel et option « Copier le numéro » dans le hero et le panneau final : PASS en FR/EN à 320/390/768/1440 px. Copie réelle dans le presse-papiers puis relecture de `+212 608 039 658` vérifiées. Refus d’autorisation simulé : message de copie indisponible, jamais de faux succès. Activation clavier et absence de débordement vérifiées. Sans JavaScript, le numéro reste lisible/sélectionnable et le bouton de copie est désactivé avec une explication. Preuves temporaires : `alassala-phone-copy-qa.cjs` et `alassala-phone-copy-qa.json`.

Captures et scripts temporaires : `alassala-reveillon-qa.cjs`, `reveillon-qa.json`, `reveillon-final-hero-*.png`, `reveillon-circles-*.png`, `reveillon-list-*.png`, `reveillon-detail-*.png` dans le répertoire système `opencode`.

## Formulaire de contact — distinction indispensable

Les formulaires Contact et Demande de devis utilisent FormSubmit avec la destination réelle `https://formsubmit.co/ajax/reservations@riadalassalafes.com`. Aucun SMTP ni accès à la boîte de réception n’est configuré dans ce dépôt.

Une soumission technique unique, identifiée `[TEST HWS]`, sans demande de réservation, a été tentée sur le site public pour vérifier le circuit existant. Aucune réponse FormSubmit n’a été obtenue dans les 30 secondes observées. **Réception dans la boîte mail : NON CONFIRMÉE.** Cela ne prouve ni la livraison, ni l’absence de livraison, ni l’état d’activation du destinataire. La réception et, si nécessaire, l’activation FormSubmit doivent être confirmées côté établissement.

Défaut corrigé localement : un simple HTTP 200 ne déclenche plus une réussite. Le code attend `success: true` ou `success: "true"` du fournisseur. Un délai de 15 secondes interrompt une demande bloquée. En cas d’erreur, Contact conserve les champs, affiche un message persistant et propose l’adresse e-mail directe. Le succès signifie seulement « accepté par le service d’envoi », pas « reçu en boîte » ou « réservation confirmée ».

Tests navigateur contrôlés, sans autre envoi réel : 6 cas FR/EN (HTTP 200 avec refus, acceptation explicite, réseau indisponible) : PASS. Champs obligatoires avant réseau, une seule requête, absence de faux succès et conservation du message en échec vérifiés. Preuves : `alassala-contact-qa.cjs` et `alassala-contact-qa.json` temporaires.

Les actions Réveillon sont des liens e-mail et téléphone, pas un faux formulaire. Le lien e-mail ouvre la messagerie avec un objet prérempli ; la réservation reste à confirmer par le riad.

## Limites et publication

- Le bundle historique reste monolithique : environ 267,1 kB gzip JS et 22,6 kB gzip CSS après cette mise à jour. Le budget initial JS de 170 kB n’est pas atteint ; aucune conformité Lighthouse ≥95 n’est annoncée. Une mesure Lighthouse a été interrompue et ne constitue pas un résultat exploitable.
- La feuille Google Fonts historique comporte une requête invalide pour Georgia ; les polices de secours restent actives. Les médias lourds des anciennes pages n’ont pas été refondus dans cette intervention.
- Le pré-rendu couvre les Offres ; le SEO et les routes 404 du reste de la SPA historique ne sont pas audités comme une nouvelle livraison complète.
- Les réécritures Vercel des huit routes sont prévues pour servir leur HTML pré-rendu ; l’effet sur le domaine public devra être vérifié après publication.
- Ces résultats concernent le build local. Après le commit et le push, le statut du build distant et le contenu du domaine public doivent être vérifiés avant de confirmer la mise en ligne au client. Un push seul ne prouve pas un déploiement réussi.
