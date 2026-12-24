import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import { getSeries, listProducts } from "@/lib/queries";

export const dynamic = "force-dynamic";
export const metadata = { title: "iPhone" };

const SORTS = [
  ["recent", "Plus récents"],
  ["asc", "Prix croissant"],
  ["desc", "Prix décroissant"],
];

export default async function IphonePage({ searchParams }) {
  const sp = await searchParams;
  const serie = sp?.serie || "all";
  const sort = sp?.sort || "recent";

  const [series, products] = await Promise.all([
    getSeries(),
    listProducts({ type: "iphone", serie, sort }),
  ]);

  const href = (s, o) => `/iphone?serie=${s}&sort=${o}`;

  return (
    <section className="block">
      <div className="wrap">
        <div className="head">
          <div>
            <h1 className="page-title">iPhone</h1>
          </div>
          <p className="count">{products.length} modèle{products.length > 1 ? "s" : ""}</p>
        </div>

        <div className="toolbar">
          <div className="chips" role="group" aria-label="Filtrer par série">
            {["all", ...series].map((s) => (
              <Link key={s} className="chip" href={href(s, sort)} aria-current={serie === s ? "true" : undefined}>
                {s === "all" ? "Tous" : `iPhone ${s}`}
              </Link>
            ))}
          </div>
          <div className="chips" role="group" aria-label="Trier par">
            {SORTS.map(([v, label]) => (
              <Link key={v} className="chip" href={href(serie, v)} aria-current={sort === v ? "true" : undefined}>
                {label}
              </Link>
            ))}
          </div>
        </div>

        {products.length ? (
          <div className="grid">{products.map((p) => <ProductCard key={p._id} product={p} />)}</div>
        ) : (
          <p className="lead">Aucun iPhone dans cette série pour le moment.</p>
        )}
      </div>
    </section>
  );
}
