import Link from "next/link";
import ProductImage from "@/components/ProductImage";
import { artOf } from "@/components/PhoneArt";
import { fcfa, minPrice } from "@/lib/format";

export default function ProductCard({ product: p }) {
  const sub =
    p.type === "iphone"
      ? (p.storages || []).map((s) => s.label).join(" / ")
      : `${p.colors?.length || 0} coloris`;
  const colors = (p.colors || []).slice(0, 5);

  return (
    <Link className="card" href={`/produit/${p.slug}`} data-type={p.type}>
      <div className="thumb">
        <ProductImage src={p.images?.[0]} alt={p.name} art={artOf(p)} />
        {!p.inStock && <span className="tag-out">Rupture</span>}
      </div>
      <div className="cbody">
        <h3>{p.name}</h3>
        <p className="sub">{sub}</p>
        {p.type === "iphone" && colors.length > 0 && (
          <div className="dots" aria-hidden="true">
            {colors.map((c) => (
              <i key={c.name} style={{ background: c.hex }} />
            ))}
          </div>
        )}
        <p className="price">
          {p.type === "iphone" && <small>dès</small>}
          {fcfa(minPrice(p))}
        </p>
      </div>
    </Link>
  );
}
