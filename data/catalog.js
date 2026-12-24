// Catalogue de départ, chargé dans MongoDB avec : npm run seed
// Les prix sont en FCFA et sont donnés à titre d'exemple : remplacez-les par ceux d'Adams Store
// (dans ce fichier puis "npm run seed -- --reset", ou directement dans l'espace admin).
//
// Les images : déposez vos photos dans public/images/products/ avec le nom du produit,
// par exemple public/images/products/iphone-15.jpg. Tant que la photo n'existe pas,
// un dessin de téléphone est affiché à la place.

const img = (slug) => [`/images/products/${slug}.jpg`];

export const iphones = [
  {
    name: "iPhone 17 Pro Max", slug: "iphone-17-pro-max", serie: "17", year: 2025, pro: true, featured: true,
    storages: [{ label: "256 Go", price: 1350000 }, { label: "512 Go", price: 1500000 }, { label: "1 To", price: 1700000 }],
    colors: [
      { name: "Orange cosmique", hex: "#e07a3a", image: "/images/products/iphone-17-pro-max.jpg" },
      { name: "Argent", hex: "#dfe1e4", image: "/images/products/iphone-17-pro-max-argent.jpg" },
    ],
    images: ["/images/products/iphone-17-pro-max.jpg", "/images/products/iphone-17-pro-max-detail.jpg", "/images/products/iphone-17-pro-max-argent.jpg"],
    specs: ["Écran Super Retina XDR 6,9 pouces", "Puce A19 Pro", "Triple caméra 48 Mpx", "Boîtier en aluminium", "USB-C"],
  },
  {
    name: "iPhone 16 Pro Max", slug: "iphone-16-pro-max", serie: "16", year: 2024, pro: true,
    storages: [{ label: "256 Go", price: 1150000 }, { label: "512 Go", price: 1300000 }],
    colors: [
      { name: "Titane noir", hex: "#3b3b3d", image: "/images/products/iphone-16-pro-max.webp" }, { name: "Titane blanc", hex: "#e4e1dc", image: "/images/products/iphone-16-pro-blanc.jpg" },
      { name: "Titane naturel", hex: "#b9b0a3", image: "/images/products/iphone-16-pro-naturel.jpg" }, { name: "Titane désert", hex: "#bfa48f", image: "/images/products/iphone 16 pro max désert.webp" },
    ],
    images: [
      "/images/products/iphone-16-pro-max.webp",
      "/images/products/iphone-16-pro-blanc.jpg",
      "/images/products/iphone-16-pro-naturel.jpg",
      "/images/products/iphone 16 pro max désert.webp",
    ],
    specs: ["Écran Super Retina XDR 6,9 pouces", "Puce A18 Pro", "Triple caméra 48 Mpx avec téléobjectif 5x", "Bouton Contrôle de la caméra", "USB-C"],
  },
  {
    name: "iPhone 16 Pro", slug: "iphone-16-pro", serie: "16", year: 2024, pro: true, featured: true,
    storages: [{ label: "128 Go", price: 900000 }, { label: "256 Go", price: 990000 }],
    colors: [
      { name: "Titane noir", hex: "#3b3b3d" },
      { name: "Titane blanc", hex: "#e4e1dc", image: "/images/products/iphone-16-pro-blanc.jpg" },
      { name: "Titane naturel", hex: "#b9b0a3", image: "/images/products/iphone-16-pro-naturel.jpg" },
      { name: "Titane désert", hex: "#bfa48f", image: "/images/products/iphone-16-pro-desert.webp" },
    ],
    images: [
      "/images/products/iphone-16-pro-blanc.jpg",
      "/images/products/iphone-16-pro-naturel.jpg",
      "/images/products/iphone-16-pro-desert.webp",
    ],
    specs: ["Écran Super Retina XDR 6,3 pouces", "Puce A18 Pro", "Triple caméra 48 Mpx", "Bouton Contrôle de la caméra", "USB-C"],
  },
  {
    name: "iPhone 16", slug: "iphone-16", serie: "16", year: 2024, pro: false,
    storages: [{ label: "128 Go", price: 760000 }, { label: "256 Go", price: 840000 }],
    colors: [
      { name: "Noir", hex: "#2f3033" }, { name: "Blanc", hex: "#ececea" }, { name: "Rose", hex: "#e9b8c7" },
      { name: "Sarcelle", hex: "#8fb6b5" }, { name: "Outremer", hex: "#8a9ce8" },
    ],
    specs: ["Écran Super Retina XDR 6,1 pouces", "Puce A18", "Double caméra 48 Mpx", "Bouton Contrôle de la caméra", "USB-C"],
  },
  {
    name: "iPhone 15 Pro Max", slug: "iphone-15-pro-max", serie: "15", year: 2023, pro: true,
    storages: [{ label: "256 Go", price: 980000 }, { label: "512 Go", price: 1150000 }],
    colors: [
      { name: "Titane naturel", hex: "#b9b0a3" }, { name: "Titane bleu", hex: "#3e4b5d" },
      { name: "Titane blanc", hex: "#e4e1dc" }, { name: "Titane noir", hex: "#3b3b3d" },
    ],
    specs: ["Écran Super Retina XDR 6,7 pouces", "Puce A17 Pro", "Triple caméra 48 Mpx avec téléobjectif 5x", "Structure en titane", "USB-C"],
  },
  {
    name: "iPhone 15", slug: "iphone-15", serie: "15", year: 2023, pro: false, featured: true,
    storages: [{ label: "128 Go", price: 680000 }, { label: "256 Go", price: 760000 }],
    colors: [
      { name: "Noir", hex: "#34363a" }, { name: "Bleu", hex: "#a9c2d6", image: "/images/products/iphone-15-bleu.jpg" },
      { name: "Vert", hex: "#b5cbb4" }, { name: "Jaune", hex: "#eadf9f" },
      { name: "Rose", hex: "#eacfd0", image: "/images/products/iphone-15.jpg" },
    ],
    images: ["/images/products/iphone-15.jpg", "/images/products/iphone-15-bleu.jpg"],
    specs: ["Écran Super Retina XDR 6,1 pouces", "Puce A16 Bionic", "Caméra principale 48 Mpx", "Dynamic Island", "USB-C"],
  },
  {
    name: "iPhone 14 Pro", slug: "iphone-14-pro", serie: "14", year: 2022, pro: true,
    storages: [{ label: "128 Go", price: 650000 }, { label: "256 Go", price: 730000 }],
    colors: [{ name: "Or", hex: "#e6d3ad", image: "/images/products/iphone-14-pro.jpg" }],
    images: ["/images/products/iphone-14-pro.jpg"],
    specs: ["Écran Super Retina XDR 6,1 pouces", "Puce A16 Bionic", "Triple caméra 48 Mpx", "Dynamic Island", "Port Lightning"],
  },
  {
    name: "iPhone 14", slug: "iphone-14", serie: "14", year: 2022, pro: false,
    storages: [{ label: "128 Go", price: 540000 }, { label: "256 Go", price: 600000 }],
    colors: [
      { name: "Minuit", hex: "#2b2f38" }, { name: "Lumière stellaire", hex: "#ede6dc" }, { name: "Bleu", hex: "#a9c2d6" },
      { name: "Mauve", hex: "#cfc3e0" }, { name: "Rouge", hex: "#c8322a" },
    ],
    specs: ["Écran Super Retina XDR 6,1 pouces", "Puce A15 Bionic", "Double caméra 12 Mpx", "Détection des accidents", "Port Lightning"],
  },
  {
    name: "iPhone 13", slug: "iphone-13", serie: "13", year: 2021, pro: false, featured: true,
    storages: [{ label: "128 Go", price: 430000 }, { label: "256 Go", price: 490000 }],
    colors: [
      { name: "Minuit", hex: "#2b2f38" }, { name: "Lumière stellaire", hex: "#ede6dc" }, { name: "Bleu", hex: "#a9c2d6" },
      { name: "Rose", hex: "#f2d3d3" }, { name: "Vert", hex: "#4f6b58" },
    ],
    specs: ["Écran Super Retina XDR 6,1 pouces", "Puce A15 Bionic", "Double caméra 12 Mpx", "Mode Cinéma", "Port Lightning"],
  },
  {
    name: "iPhone 12", slug: "iphone-12", serie: "12", year: 2020, pro: false,
    storages: [{ label: "64 Go", price: 300000 }, { label: "128 Go", price: 330000 }, { label: "256 Go", price: 380000 }],
    colors: [
      { name: "Noir", hex: "#2f3033" }, { name: "Blanc", hex: "#ececea" }, { name: "Bleu", hex: "#3f6286" },
      { name: "Vert", hex: "#aecdb5" }, { name: "Rouge", hex: "#c8322a" },
    ],
    specs: ["Écran Super Retina XDR 6,1 pouces", "Puce A14 Bionic", "Double caméra 12 Mpx", "Compatible MagSafe", "Port Lightning"],
  },
  {
    name: "iPhone 11", slug: "iphone-11", serie: "11", year: 2019, pro: false, featured: true,
    storages: [{ label: "64 Go", price: 235000 }, { label: "128 Go", price: 265000 }],
    colors: [
      { name: "Noir", hex: "#2f3033" }, { name: "Blanc", hex: "#ececea" }, { name: "Vert", hex: "#aecdb5" },
      { name: "Mauve", hex: "#cfc3e0" }, { name: "Jaune", hex: "#eadf9f" },
    ],
    specs: ["Écran Liquid Retina 6,1 pouces", "Puce A13 Bionic", "Double caméra 12 Mpx", "Face ID", "Port Lightning"],
  },
].map((p) => ({
  ...p,
  type: "iphone",
  description: `${p.name} : choisissez votre stockage et votre couleur, puis commandez et nous confirmons avec vous sur WhatsApp.`,
  basePrice: Math.min(...p.storages.map((s) => s.price)),
  images: p.images || img(p.slug),
}));

export const cases = [
  {
    name: "Coque silicone", slug: "coque-silicone", style: "silicone", basePrice: 8000, featured: true,
    colors: [
      { name: "Noir", hex: "#23272c" }, { name: "Rouge", hex: "#c8322a" }, { name: "Bleu nuit", hex: "#1d3557" },
      { name: "Vert sauge", hex: "#8aa58f" }, { name: "Rose", hex: "#e8a5b5" },
    ],
    specs: ["Silicone souple au toucher doux", "Bords surélevés autour de l'écran et de la caméra", "Découpes précises pour les boutons et les ports"],
  },
  {
    name: "Coque transparente renforcée", slug: "coque-transparente", style: "clear", basePrice: 5000,
    colors: [{ name: "Transparente", hex: "#aeb9c2" }, { name: "Fumée", hex: "#5b6670" }],
    specs: ["Laisse voir la couleur de votre iPhone", "Coins renforcés", "Bords surélevés autour de l'écran et de la caméra"],
  },
  {
    name: "Coque MagSafe transparente", slug: "coque-magsafe", style: "magsafe", basePrice: 12000, minModel: "iPhone 12", featured: true,
    colors: [{ name: "Transparente", hex: "#aeb9c2" }, { name: "Fumée", hex: "#5b6670" }],
    specs: ["Anneau magnétique compatible MagSafe", "Se fixe aux chargeurs et supports magnétiques", "Disponible pour iPhone 12 et plus récents"],
  },
  {
    name: "Coque antichoc renforcée", slug: "coque-antichoc", style: "rugged", basePrice: 10000, featured: true,
    colors: [{ name: "Noir", hex: "#23272c" }, { name: "Vert armée", hex: "#51614a" }, { name: "Bleu", hex: "#2f5d8a" }],
    specs: ["Coins renforcés contre les chutes", "Double matière rigide et souple", "Bords surélevés autour de l'écran et de la caméra"],
  },
  {
    name: "Étui portefeuille", slug: "etui-portefeuille", style: "wallet", basePrice: 15000, featured: true,
    colors: [{ name: "Noir", hex: "#23272c" }, { name: "Marron", hex: "#7a4a2b" }, { name: "Bordeaux", hex: "#6b1f2a" }],
    specs: ["Rabat avec emplacements pour cartes", "Fermeture magnétique", "Protège l'écran et l'arrière"],
  },
  {
    name: "Coque avec anneau support", slug: "coque-anneau", style: "ring", basePrice: 7000,
    colors: [{ name: "Noir", hex: "#23272c" }, { name: "Bleu", hex: "#2f5d8a" }, { name: "Rose", hex: "#e8a5b5" }],
    specs: ["Anneau intégré pour tenir le téléphone d'une main", "Sert aussi de support pour regarder des vidéos", "Bords surélevés autour de l'écran et de la caméra"],
  },
].map((p) => ({
  ...p,
  type: "case",
  description: `${p.name} pour iPhone : indiquez votre modèle sur la fiche produit pour obtenir la bonne taille.`,
  images: img(p.slug),
}));

export const catalog = [...iphones, ...cases];
