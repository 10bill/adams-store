import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import { getIphoneModelNames, listProducts } from "@/lib/queries";
import { CASE_STYLES } from "@/lib/constants";

export const dynamic = "force-dynamic";
export const metadata = { title: "Coques iPhone" };

export default async function CasesPage({ searchParams }) {
  const sp = await searchParams;
  const style = sp?.type || "all";
  const model = sp?.model || "all";

  const [models, products] = await Promise.all([
    getIphoneModelNames(),
    listProducts({ type: "case", style, model }),
  ]);

  const href = (s) => `/coques?type=${s}&model=${encodeURIComponent(model)}`;

  return (
    <section className="block">
      <div className="wrap">
        <div className="head">
          <div>
            <h1 className="page-title">Coques iPhone</h1>
          </div>
          <p className="count">{products.length} coque{products.length > 1 ? "s" : ""}</p>
        </div>

        <div className="toolbar">
          <div className="chips" role="group" aria-label="Filtrer par type">
            {["all", ...Object.keys(CASE_STYLES)].map((s) => (
              <Link key={s} className="chip" href={href(s)} aria-current={style === s ? "true" : undefined}>
                {s === "all" ? "Toutes" : CASE_STYLES[s]}
              </Link>
            ))}
          </div>
          <form className="inline-field" method="get" action="/coques">
            <input type="hidden" name="type" value={style} />
            <label htmlFor="model" className="note">Mon iPhone</label>
            <select className="input" id="model" name="model" defaultValue={model}>
              <option value="all">Tous les modèles</option>
              {[...models].reverse().map((m) => (
                <option key={m} value={m}>{m}</option>
              ))}
            </select>
            <button className="btn" type="submit">Filtrer</button>
          </form>
        </div>

        {products.length ? (
          <div className="grid">{products.map((p) => <ProductCard key={p._id} product={p} />)}</div>
        ) : (
          <p className="lead">Aucune coque de ce type pour ce modèle.</p>
        )}
      </div>
    </section>
  );
}
