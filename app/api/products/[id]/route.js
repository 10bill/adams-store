import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { isAdmin } from "@/lib/auth";
import { cleanProduct } from "@/lib/productInput";
import Product from "@/models/Product";

const unauthorized = () => NextResponse.json({ error: "Non autorisé." }, { status: 401 });
const notFound = () => NextResponse.json({ error: "Produit introuvable." }, { status: 404 });

// PUT /api/products/:id : modifie un produit (admin).
export async function PUT(req, { params }) {
  if (!(await isAdmin())) return unauthorized();
  const { id } = await params;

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
    // $unset enlève les champs qui ne concernent pas ce type de produit.
    const unset = data.type === "iphone" ? { style: "", minModel: "" } : { serie: "", year: "", pro: "" };
    if (data.type === "case" && !data.minModel) unset.minModel = "";
    if (data.type === "iphone" && data.year === undefined) unset.year = "";
    const product = await Product.findByIdAndUpdate(id, { $set: data, $unset: unset }, { new: true }).lean();
    if (!product) return notFound();
    return NextResponse.json({ ok: true });
  } catch (e) {
    if (e?.code === 11000) return NextResponse.json({ error: "Ce lien (slug) existe déjà. Changez-le." }, { status: 409 });
    if (e?.name === "CastError") return notFound();
    console.error(e);
    return NextResponse.json({ error: "Enregistrement impossible." }, { status: 500 });
  }
}

// DELETE /api/products/:id : supprime un produit (admin).
export async function DELETE(_req, { params }) {
  if (!(await isAdmin())) return unauthorized();
  const { id } = await params;
  try {
    await connectDB();
    const res = await Product.findByIdAndDelete(id);
    if (!res) return notFound();
    return NextResponse.json({ ok: true });
  } catch {
    return notFound();
  }
}
