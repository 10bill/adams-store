import Link from "next/link";
import { notFound } from "next/navigation";
import ProductForm from "@/components/admin/ProductForm";
import { requireAdmin } from "@/lib/auth";
import { getProductById } from "@/lib/queries";

export const dynamic = "force-dynamic";
export const metadata = { title: "Modifier un produit" };

export default async function EditProduct({ params }) {
  await requireAdmin();
  const { id } = await params;
  const product = await getProductById(id);
  if (!product) notFound();

  return (
    <>
      <p className="crumbs"><Link href="/admin/produits">← Produits</Link></p>
      <h1 className="page-title" style={{ margin: "12px 0 24px" }}>{product.name}</h1>
      <ProductForm product={product} />
    </>
  );
}
