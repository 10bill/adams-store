import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { isAdmin } from "@/lib/auth";
import { ORDER_STATUSES } from "@/lib/constants";
import Order from "@/models/Order";

// PATCH /api/orders/:id : change le statut d'une commande (admin).
export async function PATCH(req, { params }) {
  if (!(await isAdmin())) return NextResponse.json({ error: "Non autorisé." }, { status: 401 });
  const { id } = await params;

  let body;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Requête invalide." }, { status: 400 });
  }
  if (!(body?.status in ORDER_STATUSES)) {
    return NextResponse.json({ error: "Statut invalide." }, { status: 400 });
  }

  try {
    await connectDB();
    const order = await Order.findByIdAndUpdate(id, { status: body.status }, { new: true }).lean();
    if (!order) return NextResponse.json({ error: "Commande introuvable." }, { status: 404 });
    return NextResponse.json({ ok: true, status: order.status });
  } catch {
    return NextResponse.json({ error: "Commande introuvable." }, { status: 404 });
  }
}
