import { slugify } from "@/lib/format";
import { CASE_STYLES } from "@/lib/constants";

const str = (v, max = 300) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const lines = (v, max = 20) =>
  (Array.isArray(v) ? v : []).map((x) => str(x, 200)).filter(Boolean).slice(0, max);

// Vérifie et nettoie les données d'un produit reçues depuis l'espace admin.
// Retourne { data } si tout est bon, sinon { error }.
export function cleanProduct(body) {
  if (!body || typeof body !== "object") return { error: "Données invalides." };

  const type = body.type;
  if (type !== "iphone" && type !== "case") return { error: "Le type doit être iPhone ou coque." };

  const name = str(body.name, 120);
  if (!name) return { error: "Le nom est obligatoire." };
  const slug = slugify(str(body.slug, 120) || name);
  if (!slug) return { error: "Le lien (slug) est invalide." };

  const colors = (Array.isArray(body.colors) ? body.colors : [])
    .map((c) => {
      const image = str(c?.image, 200);
      return {
        name: str(c?.name, 60),
        hex: str(c?.hex, 9),
        ...(image.startsWith("/") || /^https?:\/\//.test(image) ? { image } : {}),
      };
    })
    .filter((c) => c.name && /^#[0-9a-fA-F]{3,8}$/.test(c.hex))
    .slice(0, 20);

  const images = lines(body.images).filter((u) => u.startsWith("/") || /^https?:\/\//.test(u));

  const data = {
    type,
    name,
    slug,
    description: str(body.description, 1000),
    colors,
    images,
    specs: lines(body.specs),
    featured: !!body.featured,
    active: body.active !== false,
    inStock: body.inStock !== false,
  };

  if (type === "iphone") {
    const storages = (Array.isArray(body.storages) ? body.storages : [])
      .map((s) => ({ label: str(s?.label, 30), price: Math.round(Number(s?.price)) }))
      .filter((s) => s.label && Number.isFinite(s.price) && s.price >= 0)
      .slice(0, 8);
    if (!storages.length) return { error: "Ajoutez au moins un stockage avec son prix (ex. 128 Go | 680000)." };
    data.storages = storages;
    data.basePrice = Math.min(...storages.map((s) => s.price));
    data.serie = str(body.serie, 10);
    data.year = Number.isFinite(Number(body.year)) ? Number(body.year) : undefined;
    data.pro = !!body.pro;
  } else {
    const price = Math.round(Number(body.basePrice));
    if (!Number.isFinite(price) || price < 0) return { error: "Le prix de la coque est invalide." };
    data.basePrice = price;
    data.storages = [];
    const style = str(body.style, 20);
    data.style = style in CASE_STYLES ? style : "silicone";
    data.minModel = str(body.minModel, 60) || undefined;
  }

  return { data };
}
