import Link from "next/link";
import { notFound } from "next/navigation";
import ProductCard from "@/components/ProductCard";
import ProductDetail from "@/components/ProductDetail";
import { getIphoneModelNames, getProductBySlug, listProducts } from "@/lib/queries";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = await getProductBySlug(slug);
  return { title: p ? p.name : "Produit introuvable" };
}

export default async function ProductPage({ params }) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) notFound();

  const isPhone = product.type === "iphone";

  // Coque : liste des iPhone compatibles. iPhone : quelques coques à proposer.
  let models = [];
  let related = [];
  if (isPhone) {
    related = (await listProducts({ type: "case", model: product.name })).slice(0, 4);
  } else {
    const names = await getIphoneModelNames();
    const from = product.minModel ? names.indexOf(product.minModel) : 0;
    models = names.slice(Math.max(from, 0)).reverse();
  }

  return (
    <>
      <div className="wrap">
        <p className="crumbs">
          <Link href={isPhone ? "/iphone" : "/coques"}>← {isPhone ? "Tous les iPhone" : "Toutes les coques"}</Link>
        </p>
        <ProductDetail product={product} models={models} />
      </div>

      {related.length > 0 && (
        <section className="block" style={{ paddingTop: 0 }}>
          <div className="wrap">
            <div className="head">
              <h2>Coques pour votre {product.name}</h2>
              <Link className="link-more" href="/coques">Toutes les coques</Link>
            </div>
            <div className="grid">{related.map((p) => <ProductCard key={p._id} product={p} />)}</div>
          </div>
        </section>
      )}
    </>
  );
}
