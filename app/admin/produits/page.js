import Link from "next/link";
import { requireAdmin } from "@/lib/auth";
import { listAllProducts } from "@/lib/queries";
import { fcfa, minPrice } from "@/lib/format";

export const dynamic = "force-dynamic";
export const metadata = { title: "Produits" };

export default async function AdminProducts() {
  await requireAdmin();
  const products = await listAllProducts();

  return (
    <>
      <div className="head">
        <h1 className="page-title">Produits</h1>
        <Link className="btn primary" href="/admin/produits/nouveau">Ajouter un produit</Link>
      </div>

      {products.length === 0 ? (
        <p className="lead">
          Aucun produit en base. Lancez <code>npm run seed</code> dans le terminal pour charger le catalogue de départ,
          ou ajoutez un produit.
        </p>
      ) : (
        <div className="table-wrap">
          <table className="admin">
            <thead>
              <tr><th>Nom</th><th>Type</th><th>Prix</th><th>Stock</th><th>Visible</th><th></th></tr>
            </thead>
            <tbody>
              {products.map((p) => (
                <tr key={p._id}>
                  <td><b>{p.name}</b>{p.featured && <> <span className="pill">À la une</span></>}</td>
                  <td>{p.type === "iphone" ? "iPhone" : "Coque"}</td>
                  <td>{p.type === "iphone" ? "dès " : ""}{fcfa(minPrice(p))}</td>
                  <td>{p.inStock ? "En stock" : <span className="pill off">Rupture</span>}</td>
                  <td>{p.active ? "Oui" : <span className="pill off">Masqué</span>}</td>
                  <td><Link className="link-more" href={`/admin/produits/${p._id}`}>Modifier</Link></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
