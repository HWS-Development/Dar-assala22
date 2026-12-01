# Mise à jour du menu Le Verdoyant

## Livraison locale — 1 décembre 2026

- Dépôt cloné : `https://github.com/HWS-Development/Dar-assala22.git`.
- Révision de départ : `c003ab0`.
- Pages concernées : `/dining/LeVerdoyant` et `/dining/LeVerdoyantRooftop`.
- Source client : https://drive.google.com/file/d/1TrKw0aIris4STdAWJND8T4kw5URB_URp/view
- Le téléchargement Drive et `/Users/okkk/Downloads/Le Verdoyant (EN).pdf` ont le même SHA-256 : `6cee3be000a97d8c3c410469cb823be023e695e1c69d4010a4c0dde718b2b787`.

## Document publié par le build

`public/le-verdoyant-menu-en-2026-12.pdf` : 38 pages, 10 634 021 octets, contre 58 590 967 octets pour l'original (environ 82 % de réduction).

Optimisation Ghostscript : `pdfwrite`, compatibilité PDF 1.6, profil `/ebook`, images à 150 dpi, détection des images répétées. Les textes extraits des deux PDF avec `txtwrite` sont strictement identiques (`cmp` réussi). Les pages 5 (salades/prix) et 35 (boissons/prix) ont été rendues et inspectées visuellement.

SHA-256 du PDF web : `63e3b661b0422b2ea88cd053b597c57f758e58cfadd42e85f1b70f13ed9fcc2b`.

Le seul nouveau document fourni est en anglais. Les interfaces FR et EN ouvrent donc ce même fichier ; le bouton précise la langue du PDF. Le chemin versionné évite de réutiliser une ancienne copie en cache. Le menu est accessible directement depuis le site, sans connexion Google Drive.

La correspondance des URL du hero tolère désormais la casse et la barre oblique finale, comme le routeur. Cela corrige le bouton absent sur `/dining/LeVerdoyant`. Le contenu superposé occupe tout le hero, ce qui maintient le bouton dans le cadre mobile.

## Contrôles effectués

Build de production servi sur `http://127.0.0.1:54880`.

| Contrôle | Résultat |
| --- | --- |
| `npm ci`, puis `npm run build` avant modification | PASS |
| `npm run build` après modification | PASS |
| Deux pages, interfaces FR/EN, largeurs 1440, 390 et 320 px | PASS |
| Variante historique `/dining/leVerdoyant/` | PASS |
| Bouton PDF visible dans le hero, cible dans un nouvel onglet | PASS |
| Clic réel vers le PDF : HTTP 200, `application/pdf`, signature `%PDF-` | PASS |
| Texte, nombre de pages et prix préservés dans le PDF | PASS |
| Aucun débordement horizontal sur les pages testées | PASS |
| Changement FR/EN et langue conservée après rechargement | PASS |
| Aucune exception JavaScript ni réponse HTTP première partie en erreur pendant la matrice | PASS |
| Photos des deux heroes chargées et revue visuelle desktop/mobile | PASS |
| Contrôle rapide du hero d'accueil et du lien Coffee Shop | PASS |
| Lien cookies sans cadre à côté du copyright, footer de secours masqué, activation clavier à 1440/390/320 px | PASS |

Les avertissements existants du build restent présents : données Browserslist anciennes et bundle JS volumineux. La feuille Google Fonts existante contient une famille `Georgia` non proposée par Google Fonts ; son chargement est bloqué par ORB dans Chromium. Il ne s'agit pas d'un échec du PDF. Aucun audit Lighthouse ni nouvelle mesure de performance globale n'a été réalisé pour cette mise à jour documentaire.

## Consentement aux cookies

Le dépôt ne contenait pas de système de consentement. Le module HWS `@hws/cookie-consent` 1.0.1 est intégré depuis une archive locale versionnable, `hws-cookie-consent-1.0.1.tgz`, avec sa dépendance verrouillée `vanilla-cookieconsent` 3.3.0. Le build ne dépend pas du répertoire parent du workspace.

- Acceptation globale, refus des cookies optionnels et personnalisation FR/EN.
- Lien de préférences discret à côté de « © 2026 RIAD ALASSALA. », en FR/EN ; le footer de secours du module est masqué. La boîte de consentement reste hors de la racine React.
- Conservation du choix pendant 182 jours.
- Synchronisation de la langue HTML avec i18next et persistance de la langue choisie.
- Aucun chargeur ni émetteur analytique/publicitaire identifié dans les sources actuelles. Aucun appel vers Google Analytics, GTM, Clarity ou Meta Pixel observé pendant la matrice navigateur.
- Les catégories facultatives sont désactivées par défaut. Tout futur tracker doit utiliser `whenAllowed` pour son chargement et `allowed` pour ses événements ; importer uniquement le bandeau ne suffit pas.
- Première visite, refus/rechargement, consentement analytique seul/rechargement, tout accepter, réouverture, retrait/rechargement : PASS à 1440, 390 et 320 px.
- Préférences en anglais après changement de langue, une seule interface de consentement : PASS.

## Preuves et publication

La vérification Playwright temporaire et ses captures sont dans le répertoire système `opencode` : `alassala-menu-qa.cjs`, `alassala-menu-qa.json`, `alassala-consent-*.png` et `alassala-final-*.png`.

Les contrôles ci-dessus portent sur le build local. La mise à jour de `www.riadalassalafes.com` devra être vérifiée après déploiement ; un push Git ne prouve pas à lui seul une mise en production réussie.
