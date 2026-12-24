import { connectDB } from "@/lib/db";
import Product from "@/models/Product";
import Order from "@/models/Order";
import { minPrice } from "@/lib/format";

// Convertit les documents MongoDB en objets simples (utilisables dans les composants).
const plain = (d) => JSON.parse(JSON.stringify(d));

// Noms des iPhone du catalogue, du plus ancien au plus récent.
export async function getIphoneModelNames() {
  await connectDB();
  const list = await Product.find({ type: "iphone", active: true })
    .sort({ year: 1, basePrice: 1 })
    .select("name")
    .lean();
  return list.map((p) => p.name);
}

export async function getSeries() {
  await connectDB();
  const series = await Product.distinct("serie", { type: "iphone", active: true });
  return series.filter(Boolean).sort((a, b) => Number(b) - Number(a));
}

export async function listProducts({ type, serie, style, model, sort = "recent", featured, limit } = {}) {
  await connectDB();
  const q = { active: true };
  if (type) q.type = type;
  if (serie && serie !== "all") q.serie = serie;
  if (style && style !== "all") q.style = style;
  if (featured) q.featured = true;

  let list = await Product.find(q).lean();

  // Coques : ne garder que celles compatibles avec le modèle choisi.
  if (type === "case" && model && model !== "all") {
    const names = await getIphoneModelNames();
    const idx = names.indexOf(model);
    if (idx >= 0) list = list.filter((c) => !c.minModel || names.indexOf(c.minModel) <= idx);
  }

  if (sort === "asc") list.sort((a, b) => minPrice(a) - minPrice(b));
  else if (sort === "desc") list.sort((a, b) => minPrice(b) - minPrice(a));
  else {
    list.sort(
      (a, b) =>
        (b.year || 0) - (a.year || 0) ||
        (a.type === "case" ? minPrice(a) - minPrice(b) : minPrice(b) - minPrice(a))
    );
  }
  if (limit) list = list.slice(0, limit);
  return plain(list);
}

export async function getProductBySlug(slug) {
  await connectDB();
  const p = await Product.findOne({ slug, active: true }).lean();
  return p ? plain(p) : null;
}

export async function getProductById(id) {
  await connectDB();
  try {
    const p = await Product.findById(id).lean();
    return p ? plain(p) : null;
  } catch {
    return null;
  }
}

export async function listAllProducts() {
  await connectDB();
  const list = await Product.find({}).sort({ type: 1, year: -1, name: 1 }).lean();
  return plain(list);
}

export async function listOrders() {
  await connectDB();
  const list = await Order.find({}).sort({ createdAt: -1 }).limit(200).lean();
  return plain(list);
}

export async function getOrderByNumber(number) {
  await connectDB();
  const o = await Order.findOne({ number }).lean();
  return o ? plain(o) : null;
}
