# 🚗 AutoNova — site de marketing pour la vente de voitures

Site de marketing d'**AutoNova**, une concession en ligne fictive de voitures neuves et d'occasion récentes, avec livraison à domicile. Le site présente le service et pousse les visiteurs à **s'inscrire** ou à **prendre contact**.

**🔗 Démo en ligne : https://adjaifouad40-spec.github.io/autonova/**

Projet de fin de formation (Lab Phase « Marketing Website ») — GOMYCODE, *Introduction au développement web avec compétences en IA*.

## 📄 Pages

| Page | Fichier | Contenu |
|---|---|---|
| Accueil | `index.html` | Grande image, présentation d'AutoNova, chiffres clés, cartes vers chaque page de fonctionnalité, étapes d'achat |
| Catalogue | `catalogue.html` | 8 véhicules, filtres par type, état et budget, tri, mensualité indicative, bouton « Réserver un essai » |
| Vendre ma voiture | `vendre.html` | Formulaire pour les particuliers qui veulent vendre leur voiture : marque, modèle, année, kilométrage, énergie, boîte, état, historique, accident, options, prix souhaité, documents, photos et coordonnées. Les demandes arrivent dans l'Espace vendeur |
| Reprise | `reprise.html` | Estimation de reprise selon la catégorie, l'année, le kilométrage et l'état, avec validation |
| Garantie & livraison | `garantie-livraison.html` | Contrôle en 120 points, tableau des garanties, étapes de livraison, FAQ |
| Inscription | `inscription.html` | Landing page avec offre de bienvenue et formulaire d'inscription validé en JavaScript |
| Contact | `contact.html` | Formulaire de contact validé et coordonnées |
| Fiche véhicule | `vehicule.html?id=…` | Badge **Neuf** ou **Occasion**, photos, vidéo, prix, chiffres clés, historique (occasion) ou garantie (neuf), caractéristiques rangées par thème |
| Espace vendeur | `espace-vendeur.html` | Ajouter, modifier, supprimer ou exporter une fiche, avec photos et vidéo depuis le téléphone ou l'ordinateur |

## ✅ Les 3 phases du projet

1. **Squelette du site** : une page d'accueil avec photographie et vue d'ensemble, et des pages de fonctionnalités liées depuis l'accueil (Catalogue, Vendre ma voiture, Reprise, Garantie & livraison).
2. **Page d'inscription** : une landing page qui pousse à s'inscrire avec un formulaire (`inscription.html`).
3. **Composant Contact** : une page de contact avec formulaire. Un bandeau d'appel à l'action « Contactez-nous » figure **en bas de toutes les pages sauf la page Contact**.

## 🚘 Fiches véhicules et Espace vendeur
- **Une fiche par voiture**, avec des caractéristiques rangées en 5 thèmes : moteur et performances · boîte et transmission · consommation et autonomie · carrosserie et dimensions · châssis, roues et freinage. Les chiffres clés (puissance, 0–100 km/h, consommation, boîte) sont mis en avant.
- **Neuf ou occasion** : un badge différent, et des champs différents (neuf : garantie, délai, finitions, couleurs ; occasion : année, kilométrage, propriétaires, entretien, contrôle technique, état).
- **Coller une fiche technique** : on colle le nom puis une ligne « Caractéristique | Donnée » par caractéristique. Chaque valeur est placée dans le bon champ, et les lignes inconnues vont dans « Autres caractéristiques ».
- **Photos (10 max.) et vidéo (150 Mo max.)** avec aperçu. Sur téléphone, on peut utiliser l'appareil photo ou la galerie.
- **Stockage** : IndexedDB, dans le navigateur. Limite : les fiches ajoutées ne sont visibles que sur l'appareil où elles ont été créées. Pour publier une fiche pour tous, le bouton « Exporter » donne le texte à coller dans `js/vehicules.js`.

## ✨ Fonctionnalités JavaScript
- Menu mobile (bouton ☰), et apparition des sections au défilement (`IntersectionObserver`)
- Catalogue généré à partir d'un tableau de données, avec filtres et tri en direct
- Filtres et formulaires pré-remplis par l'URL : `catalogue.html?type=suv`, `inscription.html?modele=Hyundai%20Santa%20Fe%201.6%20T-GDi%20HEV`
- « Vendre ma voiture » : demande validée champ par champ, avec photos, puis visible dans l'Espace vendeur. « Créer la fiche » pré-remplit une fiche d'occasion
- Estimation de reprise avec décote selon l'âge, le kilométrage et l'état
- Validation des formulaires avec des règles déclarées dans le HTML (`data-rules="required email"`), messages sous chaque champ, puis confirmation

## 🚀 Lancer le projet
```bash
git clone https://github.com/adjaifouad40-spec/autonova.git
cd autonova
# ouvrir index.html dans le navigateur : aucune installation nécessaire
```

## 🗂️ Structure
```
index.html, catalogue.html, vendre.html, reprise.html,
garantie-livraison.html, inscription.html, contact.html,
vehicule.html, espace-vendeur.html
css/style.css        styles communs (variables, grilles, responsive)
js/main.js           menu mobile, animations, format des prix
js/vehicules.js      données des véhicules, thèmes, stockage IndexedDB, lecture d'une fiche collée
js/catalogue.js      filtres et tri du catalogue
js/fiche.js          page fiche véhicule
js/vendeur.js        Espace vendeur
js/vendre.js         formulaire « Vendre ma voiture »
js/accueil.js        sélection de voitures de l'accueil
js/reprise.js        estimation de reprise
js/forms.js          validation des formulaires
images/              illustrations SVG (secours si une photo Unsplash ne charge pas)
spec.md              spécifications détaillées
```

## 🎨 Design
Style minimaliste et premium : fond beige `#F5F5F0`, texte noir `#111111` et **une seule couleur d'accent**, le rouge `#E31E24`. Police **DM Sans**, hébergée dans `fonts/` (licence OFL). Les surtitres sont en majuscules espacées précédées d'un point rouge, les titres très gras et serrés, avec le dernier mot en rouge. Un badge jaune façon post-it est posé sur la photo du hero.

## 🔧 Technologies
HTML5 sémantique · CSS3 (variables, Flexbox, Grid, media queries) · JavaScript ES6 · GitHub Pages

## ♿ Accessibilité
Lien « Aller au contenu », `aria-current` sur la page active, `label` reliés à chaque champ, messages d'erreur sous les champs, focus visible, animations désactivées si `prefers-reduced-motion` est activé.

## ⚠️ À savoir
- AutoNova et ses coordonnées sont **fictifs**. Les voitures du catalogue sont des **modèles réels** (Suzuki, Honda, Mercedes-Benz, Toyota, Hyundai, Volkswagen, Opel, Dongfeng). Leurs caractéristiques reprennent les données publiées par les constructeurs ; les prix en F CFA sont **indicatifs**, et l'année, le kilométrage et l'historique des occasions sont inventés pour la démonstration.
- Le site est statique : les formulaires sont validés puis affichent une confirmation, mais **aucune donnée n'est envoyée**.
- Les photos viennent d'**Unsplash** (licence Unsplash : usage gratuit, y compris commercial, sans autorisation à demander). Elles sont chargées depuis le CDN d'Unsplash. Si une photo ne charge pas, le site affiche à la place l'illustration SVG du dossier `images/`. Chaque photo montre le modèle de la fiche ; la couleur et les options peuvent différer.
- La fiche Dongfeng Aeolus Mage garde son illustration SVG en attendant de vraies photos du modèle, pour ne pas montrer une autre voiture sous son nom.

## 📷 Crédits photos (Unsplash)
| Emplacement | Photographe | Photo |
|---|---|---|
| Accueil (hero, Volkswagen Taos) | Zac Gudakov | [Lme_aDugnVQ](https://unsplash.com/fr/photos/Lme_aDugnVQ) |
| Suzuki Swift | Ionut Vlad | [Opu5OoMb1pU](https://unsplash.com/fr/photos/Opu5OoMb1pU) |
| Honda Jazz e:HEV | proudlyswazi | [Vo2uRtjyDxI](https://unsplash.com/fr/photos/Vo2uRtjyDxI) |
| Mercedes-Benz Classe S (W221) | Ilya Godze | [TxaKLQQmN2Y](https://unsplash.com/fr/photos/TxaKLQQmN2Y) |
| Toyota Corolla Berline Hybride | Bestami Sarıkaya | [73XAgT8DOpo](https://unsplash.com/fr/photos/73XAgT8DOpo) |
| Hyundai Santa Fe | Dmytro Vynohradov | [DkGP-zAbAPQ](https://unsplash.com/fr/photos/DkGP-zAbAPQ) |
| Volkswagen Taos | Zac Gudakov | [UjSyBfqC6bA](https://unsplash.com/fr/photos/UjSyBfqC6bA) |
| Opel Mokka Electric | Autotrader UK | [rBxw_aQedmk](https://unsplash.com/fr/photos/rBxw_aQedmk) |
| Volkswagen ID.3 | Autotrader UK | [C-uDQzjsY7o](https://unsplash.com/fr/photos/C-uDQzjsY7o) |
| Garantie & livraison | Vitaly Gariev | [mXo2EpTE7MY](https://unsplash.com/fr/photos/mXo2EpTE7MY) |

🔍 Voir les spécifications détaillées dans [spec.md](./spec.md).

## 📸 Captures
| Accueil | Catalogue | Fiche véhicule |
|---|---|---|
| ![accueil](captures/accueil.png) | ![catalogue](captures/catalogue.png) | ![fiche](captures/fiche-neuf.png) |

| Espace vendeur | Fiche avec photos | Mobile |
|---|---|---|
| ![vendeur](captures/espace-vendeur.png) | ![photos](captures/fiche-avec-photos.png) | ![mobile](captures/mobile-accueil.png) |

## 📄 Licence
MIT
