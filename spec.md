# AutoNova — spec.md

## 1. Objectif
Site de marketing pour le lancement d'AutoNova, une concession de voitures 100 % en ligne. Le site doit **présenter le service**, **détailler ses fonctionnalités** et **convertir** les visiteurs : inscription aux offres ou prise de contact.

## 2. Exigences du projet et réponses
| Exigence (énoncé GOMYCODE) | Réalisation |
|---|---|
| Accueil avec photographie et vue d'ensemble | `index.html` : héros avec image, chiffres clés, « Comment ça marche » |
| Pages de fonctionnalités liées depuis l'accueil | 4 cartes vers `catalogue`, `vendre`, `reprise` et `garantie-livraison` |
| Landing page d'inscription avec formulaire | `inscription.html` : offre de 300 000 F CFA, avantages, formulaire validé |
| Page Contact avec formulaire | `contact.html` |
| Lien d'appel à l'action vers Contact en bas de chaque page, sauf Contact | Bandeau `.cta-band` sur 6 pages, absent de `contact.html` |

## 3. Arborescence et navigation
```
Accueil ──┬── Catalogue ─────── (Réserver un essai) ──► Inscription?modele=…
          ├── Vendre ma voiture ─ (demande) ─────────► Espace vendeur ─► fiche
          ├── Reprise
          ├── Garantie & livraison
          ├── Inscription
          └── Contact   ◄── bandeau CTA en bas des 6 autres pages
```
La barre de navigation est identique sur toutes les pages, et `aria-current="page"` marque la page active.

## 4. Composants communs
- **En-tête fixe** : logo, liens, bouton « S'inscrire » mis en avant, menu repliable sous 760 px.
- **Héros de page** (`.page-hero`) : fil d'Ariane, titre, sous-titre.
- **Cartes** (`.feature-card`, `.car-card`), **étapes numérotées** (`.steps`), **tableaux**, **FAQ** (`<details>`).
- **Bandeau d'appel à l'action** (`.cta-band`) et **pied de page**.

## 5. Données
```js
// js/catalogue.js
{ id: "hyundai-santa-fe-hev", name: "Hyundai Santa Fe 1.6 T-GDi HEV", type: "suv", energy: "Hybride", year: 2026, km: 0, price: 32000000, image: "images/suv-rouge.svg", photo: "https://images.unsplash.com/…", isNew: true }
```
Le catalogue compte 8 véhicules. Les types sont `citadine`, `berline`, `suv` et `electrique`.

## 6. Fonctions JavaScript principales
| Fichier | Fonction | Rôle |
|---|---|---|
| `main.js` | `formatPrice(v)` | Formate un prix en francs CFA (XOF) (`Intl.NumberFormat`) |
| `catalogue.js` | `createCarCard(car)` | Construit une carte véhicule (`createElement` et `textContent`) |
| `catalogue.js` | `render()` | Applique les filtres type, état et budget et le tri, puis met à jour le compteur |
| `catalogue.js` | `monthlyEstimate(price)` | Mensualité indicative (60 mois, 10 % d'apport, 4,9 %) |
| `vendre.js` | envoi de la demande | Valide la demande et l'enregistre (store `demandes`) avec ses photos |
| `reprise.js` | `estimate({...})` | Valeur de base × 0,85^âge × décote kilométrique × état |
| `forms.js` | `validateField(field)` | Applique les règles `data-rules` et affiche l'erreur |
| `forms.js` | `setupForm(form)` | Validation au blur et à l'envoi, focus sur la 1re erreur, message de succès |

## 7. Règles de validation
| Formulaire | Champ | Règles |
|---|---|---|
| Inscription | Prénom, nom | obligatoire, 2 caractères minimum |
| Inscription | E-mail | obligatoire, format valide |
| Inscription | Téléphone | facultatif, 8 à 20 chiffres ou symboles téléphoniques |
| Inscription | Consentement | case cochée obligatoire |
| Contact | Prénom, e-mail, sujet, message | obligatoires (message : 10 caractères minimum) |
| Reprise | Année | entre 1995 et l'année en cours |
| Reprise | Kilométrage | entre 0 et 500 000 km |
| Vendre ma voiture | Marque, modèle, année, km, énergie, boîte, état, accident, prix, photos (≥ 1), prénom, nom, téléphone, ville, consentement | obligatoires ; année entre 1980 et l'année en cours ; prix ≥ 100 000 F CFA |

## 8. Responsive
Les points de rupture sont 900 px (colonnes empilées), 760 px (menu mobile, formulaires sur une colonne) et 480 px (boutons pleine largeur). Les grilles utilisent `repeat(auto-fit, minmax(250px, 1fr))`.

## 9. Fiches véhicules et Espace vendeur
- **Modèle de données** : `{ id, name, brand, type, energy, isNew, year, km, price, image, specs: [[libellé, valeur]], details: [[libellé, valeur]], photos?: File[], video?: File }`. Un `price` à `null` s'affiche « Prix sur demande ».
- **Thèmes** (`SPEC_GROUPS`) : chaque libellé connu (`SPEC_FIELDS`) appartient à un thème. Les libellés inconnus sont rattachés par mots-clés (coffre → carrosserie, autonomie → consommation), sinon ils vont dans « Autres caractéristiques ».
- **Neuf / occasion** : `NEW_FIELDS` ou `USED_FIELDS`. Les champs de l'autre état sont masqués et désactivés.
- **Lecture d'une fiche collée** (`parseSpecSheet`) : une ligne seule donne le nom ; ensuite les séparateurs acceptés sont la tabulation, `:`, `|` ou 2 espaces ; la ligne d'en-tête « Caractéristique » est ignorée.
- **Stockage** : IndexedDB (`autonova` / `vehicules`), qui accepte les fichiers image et vidéo. Les fiches locales sont fusionnées avec `STATIC_VEHICLES` dans le catalogue et les fiches.
- **Validation** : nom et catégorie obligatoires ; pour l'occasion, année (1980 à l'année en cours) et kilométrage obligatoires ; 10 photos de 15 Mo maximum, 1 vidéo de 150 Mo maximum.

## 10. Limites connues et suites possibles
- Aucun serveur : les formulaires ne sont pas envoyés. On pourrait les brancher sur un service comme Formspree.
- Les fiches de l'Espace vendeur restent dans le navigateur : pour un vrai partage entre appareils, il faudrait un service en ligne (Firebase, Supabase) avec une connexion sécurisée.
- Illustrations SVG à remplacer par de vraies photos.
