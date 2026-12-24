import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { isAdmin } from "@/lib/auth";
import { cleanProduct } from "@/lib/productInput";
import Product from "@/models/Product";

// GET /api/products?type=iphone|case : liste publique des produits actifs.
export async function GET(req) {
  const type = new URL(req.url).searchParams.get("type");
  const q = { active: true };
  if (type === "iphone" || type === "case") q.type = type;
  await connectDB();
  const products = await Product.find(q).sort({ year: -1, name: 1 }).lean();
  return NextResponse.json(products);
}

// POST /api/products : ajoute un produit (admin).
export async function POST(req) {
  if (!(await isAdmin())) return NextResponse.json({ error: "Non autorisé." }, { status: 401 });

  let body;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Requête invalide." }, { status: 400 });
  }

  const { data, error } = cleanProduct(body);
  if (error) return NextResponse.json({ error }, { status: 400 });

  try {
    await connectDB();
    const product = await Product.create(data);
    return NextResponse.json({ id: String(product._id) }, { status: 201 });
  } catch (e) {
    if (e?.code === 11000) return NextResponse.json({ error: "Ce lien (slug) existe déjà. Changez-le." }, { status: 409 });
    console.error(e);
    return NextResponse.json({ error: "Enregistrement impossible." }, { status: 500 });
  }
}
