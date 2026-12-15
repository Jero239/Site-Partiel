# fiama : site e-commerce (prototype frontend)

Site vitrine et boutique de la marque **fiama, eau pétillante**, en HTML5, CSS3 et JavaScript vanilla.
Aucun framework, aucun serveur : le panier est simulé dans le navigateur (LocalStorage).

**En ligne :** https://jero239.github.io/Site-Partiel/

**Ouvrir le site :** double-cliquer sur `index.html` (fonctionne sans serveur).
Si le navigateur bloque les fichiers locaux (Opera installé en « snap » sous Linux), copier le dossier dans votre dossier personnel ou lancer `python3 -m http.server` dans ce dossier puis ouvrir `http://localhost:8000`.

## Pages

| Fichier | Contenu |
| --- | --- |
| `index.html` | Accueil : héros, la marque, « Une bouteille, deux vies », les deux teintes de verre, le pack et son coffret cadeau, toutes les fêtes, le film publicitaire, l’animation du stand de Noël, lancement |
| `boutique.html` | Les trois produits, avec photos, descriptions, prix et ajout au panier |
| `produit.html?id=…` | Fiche produit (galerie, description, caractéristiques, seconde vie) |
| `offres.html` | Nos offres : le pack (4 bouteilles + 2 bougies) et, à part, le coffret cadeau (1 bouteille + bâtonnets et liquide parfumé), son contenu, son mode d’emploi, ses détails |
| `panier.html` | Panier complet et commande simulée |
| `mentions-legales.html` | Mentions légales provisoires |

Le panier latéral s’ouvre depuis toutes les pages (bouton « Panier » de l’en-tête).

## Organisation

```
css/
  tokens.css        couleurs, polices, tailles, espacements, durées : TOUTE l’identité est ici
  base.css          remise à zéro, typographie, étiquettes « à compléter »
  components.css    boutons, arche, prix, quantité, accordéon, messages, présentation produit
  layout.css        en-tête, menu mobile, panier latéral, pied de page
  motion.css        apparitions, titres animés, parallaxe, réduction des animations
  pages/            styles propres à chaque page
js/
  config.js         nom, LOGO, réseaux sociaux, affichage des mentions « à compléter »
  data/products.js  catalogue (textes, prix, photos, caractéristiques)
  cart.js           logique du panier (ajout, quantités, total, sauvegarde)
  ui/               en-tête et pied de page communs, affichage du panier, animations
  pages/            scripts propres à chaque page
assets/
  brand/            logo (clair et foncé) et favicon
  video/            film publicitaire (MP4, 1 min 16), boucle du stand de Noël (1 min, sans son) et leurs images d’affiche
  img/produits/     photos de la bouteille (onglet Identité & packaging du Google Doc)
  img/ambiance/     photos d’ambiance (provisoires)
  icons/            illustrations du kit parfumé (provisoires)
  fonts/            polices auto-hébergées
tests/cart.test.js  test du panier : `node tests/cart.test.js`
```

## Modifier rapidement

- **Le logo (provisoire)** : remplacer `assets/brand/logo-clair.svg` (sur fond sombre) et `logo-fonce.svg` (sur fond clair) par les nouveaux fichiers, en gardant les mêmes noms. Ou changer les chemins dans `js/config.js`. Rien d’autre à toucher : aucune couleur ni mise en page ne dépend du logo.
- **Les couleurs** : `css/tokens.css`, bloc « Palette Figma ». Les nuances et les rôles se recalculent.
- **Un prix, un texte, une photo produit** : `js/data/products.js` (prix en centimes : `129` = 1,29 €, `null` = « Prix à définir »).
- **Les réseaux sociaux** : renseigner les adresses dans `js/config.js`.
- **Masquer les étiquettes « à compléter »** pour une présentation : `showDraftNotes: false` dans `js/config.js`.

## Sources

- Google Doc « Projet Partiel » : cible et persona, concept et positionnement, photos packaging (bouteille en verre cannelé bordeaux ou clair, « fiama » en relief, bouchon eau pétillante et bouchon diffuseur, « Une seconde vie, pleine de sens »).
- Maquette Figma (capture du 09/12) : palette #641C2B, #A45E69, #F7F1E6, #899F89, #113D33, détails #C5A46D ; forme en arche des pastilles ; logo « fiama » + « eau pétillante ».
- Brief du partiel : eau minérale produite en France, 75 cl, prix 0,80 à 1,50 €, grande distribution, lancement Noël 2027.

## Valeurs inventées (absentes des documents)

À la demande de la marque (09/12), les informations absentes du Google Doc ont été complétées avec des valeurs plausibles. À remplacer si l’équipe en décide d’autres :
- Prix : 1,29 € la bouteille (fourchette du brief 0,80 à 1,50 €), 24,90 € l’offre pack + coffret.
- Livraison : offerte dès 30 €, sinon 4,90 € (`js/config.js`).
- Source et composition de l’eau (`js/data/products.js`, `bottleSpecs`).
- Parfum figue et bois de cèdre, bougies 25 h, 8 bâtonnets en rotin de 25 cm, 100 ml de liquide.
- Teintes de l’offre : pack 2 bordeaux + 2 claires, coffret 1 bordeaux.
- Réseaux sociaux : noms de comptes sans lien (`js/config.js`, champ `url` à remplir).
- Les étiquettes « à compléter » restent dans le code mais sont masquées (`showDraftNotes: false`).

## Choix de conception

- **Direction artistique « Une bouteille, deux vies »** : le site raconte ce qui distingue la marque dans le Google Doc, une bouteille qui décore la table puis devient diffuseur. Le moment fort est la section où l’image change d’étape au défilement.
- **L’arche** des pastilles Figma sert de cadre aux bouteilles (et seulement à elles), avec un filet doré décalé.
- **Typographies** : Fraunces en version « douce » pour répondre aux rondeurs du logo, Hanken Grotesk pour la lecture et l’interface, Satisfy en petites touches manuscrites, comme les marque-places d’une table, en écho au « eau pétillante » du logo.
- **Couleurs hiérarchisées** : ivoire en fond, vert profond pour le texte, bordeaux pour les moments de marque, or uniquement en détail, rose en accent rare.
- **Animations** : un seul moment orchestré par page (titre du héros, ouverture du coffret), le reste répond aux actions (ajout au panier, survol, galerie). Toutes s’arrêtent si le système demande moins d’animations. Pas de GSAP : rien ici ne le justifiait.

## Skills utilisés

- **lia-slot** : pas de cartes en série, pas de boutons pilule, pas de dégradés décoratifs ; palette limitée et composition asymétrique.
- **ponytail (lite)** : pas de dépendance, pas de module, le minimum de code pour chaque fonction ; un test pour la logique d’argent du panier.
- **frontend-design** : plan de couleurs et de typographie avant le code, un seul élément signature, textes écrits du point de vue de la cliente.
- **apple-design** : contrastes calculés (texte vert sur ivoire 10,7:1, ivoire sur bordeaux 10,7:1, or sur bordeaux 5,1:1), boutons principaux d’au moins 44 px de haut, focus clavier visible, panneaux natifs (`<dialog>`) fermables par Échap, annulation après suppression.
