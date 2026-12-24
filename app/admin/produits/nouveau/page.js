import Link from "next/link";
import ProductForm from "@/components/admin/ProductForm";
import { requireAdmin } from "@/lib/auth";

export const dynamic = "force-dynamic";

export const metadata = { title: "Nouveau produit" };

export default async function NewProduct() {
  await requireAdmin();
  return (
    <>
      <p className="crumbs"><Link href="/admin/produits">← Produits</Link></p>
      <h1 className="page-title" style={{ margin: "12px 0 24px" }}>Nouveau produit</h1>
      <ProductForm />
    </>
  );
}
