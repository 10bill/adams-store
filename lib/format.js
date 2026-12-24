// Prix en FCFA : 1 250 000 FCFA
export function fcfa(n) {
  return (
    new Intl.NumberFormat("fr-FR").format(n || 0).replace(/[\u202f\u00a0]/g, "\u00a0") +
    "\u00a0FCFA"
  );
}

export function slugify(s) {
  return String(s)
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

// Prix affiché sur les listes : le plus bas pour un iPhone, le prix fixe pour une coque.
export function minPrice(p) {
  if (p.type === "iphone" && p.storages?.length) {
    return Math.min(...p.storages.map((s) => s.price));
  }
  return p.basePrice;
}

// Lien WhatsApp vers un client. Un numéro à 8 chiffres reçoit l'indicatif du Burkina (226).
export function whatsappLink(phone, text = "") {
  let digits = String(phone || "").replace(/\D/g, "");
  if (digits.length === 8) digits = "226" + digits;
  const q = text ? `?text=${encodeURIComponent(text)}` : "";
  return `https://wa.me/${digits}${q}`;
}
