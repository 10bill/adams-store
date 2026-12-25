// Infos de la boutique. Les valeurs viennent du fichier .env.local.
export const STORE = {
  name: "ADAM'S SERVICE INTERNATIONAL",
  country: "Burkina Faso",
  city: process.env.NEXT_PUBLIC_STORE_CITY || "Ouagadougou",
  hours: process.env.NEXT_PUBLIC_STORE_HOURS || "Lundi au samedi, 8h à 19h",
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "",
  phoneLabel: process.env.NEXT_PUBLIC_PHONE_LABEL || "",
};

// Photos de l'écran d'accueil (fond transparent, dans public/images/hero/).
// Chaque ligne : le produit (son slug), la couleur montrée et la photo. Le prix affiché vient de la base.
// Pour changer l'accueil : remplacez les photos ou modifiez cette liste.
export const HERO_SLIDES = [
  { slug: "iphone-17-pro-max", color: "Orange cosmique", hex: "#e07a3a", image: "/images/hero/iphone-17-pro-max-orange.webp" },
  { slug: "iphone-15", color: "Rose", hex: "#eacfd0", image: "/images/hero/iphone-15-rose.webp" },
  { slug: "iphone-14-pro", color: "Or", hex: "#e6d3ad", image: "/images/hero/iphone-14-pro-or.webp" },
  { slug: "iphone-15", color: "Bleu", hex: "#a9c2d6", image: "/images/hero/iphone-15-bleu.webp" },
];

export const PAYMENTS = ["Orange Money", "Moov Money", "Espèces à la livraison"];

export const CASE_STYLES = {
  silicone: "Silicone",
  clear: "Transparente",
  magsafe: "MagSafe",
  rugged: "Antichoc",
  wallet: "Portefeuille",
  ring: "Avec anneau",
};

export const ORDER_STATUSES = {
  nouvelle: "Nouvelle",
  confirmee: "Confirmée",
  livree: "Livrée",
  annulee: "Annulée",
};
