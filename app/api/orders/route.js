import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { isAdmin } from "@/lib/auth";
import { PAYMENTS } from "@/lib/constants";
import Product from "@/models/Product";
import Order from "@/models/Order";

const fail = (error, status = 400) => NextResponse.json({ error }, { status });
const clean = (v, max) => (typeof v === "string" ? v.trim().slice(0, max) : "");

// POST /api/orders : le client envoie sa commande.
// Les prix sont relus dans la base : le navigateur ne peut pas les modifier.
export async function POST(req) {
  let body;
  try {
    body = await req.json();
  } catch {
    return fail("Requête invalide.");
  }

  const { items, customer, payment } = body || {};
  if (!Array.isArray(items) || items.length === 0 || items.length > 30) return fail("Votre panier est vide.");

  const c = {
    name: clean(customer?.name, 80),
    phone: clean(customer?.phone, 25),
    city: clean(customer?.city, 60),
    area: clean(customer?.area, 100),
    note: clean(customer?.note, 400),
  };
  if (!c.name || !c.city) return fail("Indiquez votre nom et votre ville.");
  if (c.phone.replace(/\D/g, "").length < 8) return fail("Indiquez un numéro de téléphone valide.");
  if (!PAYMENTS.includes(payment)) return fail("Choisissez un mode de paiement.");

  try {
    await connectDB();

    const ids = [...new Set(items.map((i) => String(i?.productId)))];
    const products = await Product.find({ _id: { $in: ids }, active: true }).lean();
    const byId = new Map(products.map((p) => [String(p._id), p]));

    const lines = [];
    for (const it of items) {
      const p = byId.get(String(it?.productId));
      if (!p) return fail("Un produit de votre panier n'est plus disponible.");
      if (!p.inStock) return fail(`${p.name} est en rupture de stock.`);

      const qty = Math.floor(Number(it.qty));
      if (!Number.isFinite(qty) || qty < 1 || qty > 20) return fail("Quantité invalide.");

      const color = clean(it.color, 60);
      if (p.colors?.length && !p.colors.some((x) => x.name === color)) return fail(`Couleur invalide pour ${p.name}.`);

      let unitPrice;
      let detail;
      if (p.type === "iphone") {
        const storage = p.storages.find((s) => s.label === it.storage);
        if (!storage) return fail(`Stockage invalide pour ${p.name}.`);
        unitPrice = storage.price;
        detail = [storage.label, color].filter(Boolean).join(", ");
      } else {
        const model = clean(it.model, 60);
        if (!model) return fail(`Indiquez votre iPhone pour ${p.name}.`);
        unitPrice = p.basePrice;
        detail = `Pour ${model}${color ? ", " + color : ""}`;
      }
      lines.push({ productId: p._id, name: p.name, kind: p.type, detail, unitPrice, qty });
    }

    const total = lines.reduce((a, l) => a + l.unitPrice * l.qty, 0);
    const number = `AS-${Date.now().toString(36).toUpperCase()}${Math.floor(Math.random() * 36).toString(36).toUpperCase()}`;

    await Order.create({ number, items: lines, total, customer: c, payment });
    return NextResponse.json({ number, total }, { status: 201 });
  } catch (e) {
    console.error("Erreur commande :", e);
    return fail("La commande n'a pas pu être enregistrée. Réessayez dans un instant.", 500);
  }
}

// GET /api/orders : liste des commandes (admin).
export async function GET() {
  if (!(await isAdmin())) return fail("Non autorisé.", 401);
  await connectDB();
  const orders = await Order.find({}).sort({ createdAt: -1 }).limit(200).lean();
  return NextResponse.json(orders);
}
