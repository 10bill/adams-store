# Adams Store

Site de vente d'iPhone et de coques iPhone au Burkina Faso.
Technologies : **Next.js** (App Router), **Node.js**, **MongoDB** (avec Mongoose).

## Ce que fait le site

| Page | Adresse |
|---|---|
| Accueil | `/` |
| Liste des iPhone (filtre par série, tri par prix) | `/iphone` |
| Liste des coques (filtre par type et par modèle d'iPhone) | `/coques` |
| Fiche produit (stockage, couleur, modèle d'iPhone pour une coque) | `/produit/<slug>` |
| Panier | `/panier` |
| Finaliser la commande | `/commande` |
| Confirmation de commande | `/commande/merci` |
| À propos, Contact | `/a-propos`, `/contact` |
| **Espace admin** (produits, commandes) | `/admin` |

Quand un client envoie sa commande, elle est enregistrée dans MongoDB. Les prix sont relus dans la base côté serveur : le client ne peut pas les modifier. Le propriétaire voit les commandes dans `/admin/commandes`, change leur statut et peut écrire au client sur WhatsApp en un clic.

## Installation

Il faut **Node.js 20.9 ou plus récent** (https://nodejs.org) et une base **MongoDB**.

1. Ouvrir le dossier dans VS Code, puis un terminal (menu Terminal > Nouveau terminal).
2. Installer les dépendances :
   ```bash
   npm install
   ```
3. Créer le fichier de configuration : copier `.env.example` vers `.env.local`, puis le remplir.
   - `MONGODB_URI` : adresse de la base.
     - MongoDB installé sur l'ordinateur : `mongodb://127.0.0.1:27017/adams-store`
     - Sans installer MongoDB : créer une base gratuite sur https://www.mongodb.com/atlas et copier l'adresse de connexion fournie.
   - `ADMIN_PASSWORD` : mot de passe de l'espace admin.
   - `ADMIN_SECRET` : une longue phrase au hasard.
   - `NEXT_PUBLIC_WHATSAPP_NUMBER` : numéro WhatsApp de la boutique, format international sans `+` ni espaces (exemple `22670000000`).
   - `NEXT_PUBLIC_PHONE_LABEL`, `NEXT_PUBLIC_STORE_CITY`, `NEXT_PUBLIC_STORE_HOURS` : infos affichées sur le site.
4. Charger le catalogue de départ dans la base :
   ```bash
   npm run seed
   ```
5. Lancer le site :
   ```bash
   npm run dev
   ```
   Puis ouvrir http://localhost:3000. L'espace admin est sur http://localhost:3000/admin.

Les variables `.env.local` sont lues au démarrage : après un changement, arrêtez (Ctrl+C) et relancez `npm run dev`.

## Ajouter les photos des produits

1. Mettre les photos dans `public/images/products/`.
2. Les nommer avec le slug du produit, en `.jpg` : par exemple `iphone-15.jpg`, `iphone-16-pro-max.jpg`, `coque-silicone.jpg`. Le catalogue de départ attend déjà ces noms (voir `data/catalog.js`).
3. Une photo par couleur : dans `/admin/produits`, ouvrir le produit, puis dans « Couleurs » écrire `Nom | #code | /images/products/fichier.jpg`. La photo change quand le client choisit la couleur.
4. Écran d'accueil : les iPhone qui défilent sont définis dans `lib/constants.js` (`HERO_SLIDES`), avec des photos à fond transparent dans `public/images/hero/`.
5. Pour un autre nom ou plusieurs photos par produit : dans `/admin/produits`, ouvrir le produit et écrire les chemins dans « Photos » (un par ligne), par exemple `/images/products/iphone-15-face.jpg`.

Tant qu'une photo n'existe pas, le site affiche un dessin de téléphone à la place : rien n'est cassé.

## Animations et petits plus

- Accueil : les iPhone du haut changent de couleur quand on clique sur une pastille, un bandeau jaune fait défiler les modèles et les moyens de paiement, et les blocs apparaissent en douceur quand on descend dans la page (`components/HeroStage.js`, `components/Reveal.js`).
- Un bouton **WhatsApp** flottant apparaît dès que `NEXT_PUBLIC_WHATSAPP_NUMBER` est rempli dans `.env.local` (`components/WhatsAppFloat.js`).
- « Quelle coque pour votre iPhone ? » envoie vers la liste des coques déjà filtrée (`components/ModelFinder.js`).
- Toutes les animations s'arrêtent pour les visiteurs qui ont demandé « réduire les animations » dans leur téléphone. Les mouvements sont définis en bas de `app/globals.css`.

## Modifier les prix et les produits

- Dans l'espace admin : `/admin/produits` pour ajouter, modifier, masquer ou supprimer un produit, et le marquer « en rupture » ou « à la une ».
- Les prix du catalogue de départ sont des exemples. Pour repartir du fichier : modifier `data/catalog.js`, puis `npm run seed -- --reset` (attention, cela efface les produits de la base avant de les recréer).

## Structure du projet

```
app/
  (site)/            pages publiques (accueil, iphone, coques, produit, panier, commande, contact...)
  admin/             espace admin (connexion, produits, commandes)
  api/               routes API (commandes, produits, connexion admin)
  globals.css        tous les styles et les couleurs
components/          morceaux d'interface (en-tête, carte produit, panier, formulaires...)
  admin/             composants de l'espace admin
lib/                 connexion MongoDB, requêtes, connexion admin, formats de prix
models/              schémas MongoDB : Product, Order
data/catalog.js      catalogue de départ
scripts/seed.js      script qui charge le catalogue dans MongoDB
public/images/products/   photos des produits
```

## Changer l'apparence

- Couleurs : variables en haut de `app/globals.css` (`--accent` pour les boutons, `--brousse` pour le vert profond de l'en-tête et du pied de page, `--star` pour le jaune).
- Polices : Bricolage Grotesque (titres) et Instrument Sans (texte), installées avec le site (aucun appel à Google Fonts).
- Logo : `components/Logo.js` (et `app/icon.svg` pour l'icône de l'onglet).
- Textes de la page d'accueil, « À propos », « Contact » : dans `app/(site)/`.
- Modes de paiement : `lib/constants.js`.

## Mise en ligne

Le plus simple : héberger le site sur **Vercel** (https://vercel.com) avec une base **MongoDB Atlas**.
Dans Vercel, ajouter les mêmes variables que dans `.env.local` (avec l'adresse Atlas dans `MONGODB_URI`), et dans Atlas autoriser l'accès réseau de Vercel (Network Access).
Pensez à choisir un vrai `ADMIN_PASSWORD` et un `ADMIN_SECRET` long avant la mise en ligne.

## Commandes utiles

| Commande | Rôle |
|---|---|
| `npm run dev` | lance le site en mode développement |
| `npm run build` puis `npm start` | version de production |
| `npm run seed` | ajoute les produits du catalogue qui n'existent pas encore |
| `npm run seed -- --reset` | efface tous les produits puis recrée le catalogue |
