"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import ProductImage from "@/components/ProductImage";
import { artOf } from "@/components/PhoneArt";
import { useCart } from "@/components/CartProvider";
import { fcfa } from "@/lib/format";
import { useRouter } from "next/navigation";

// Fiche produit : choix du stockage / du modèle d'iPhone, de la couleur, puis ajout au panier.
export default function ProductDetail({ product, models = [] }) {
  const router = useRouter();
  const { add } = useCart();
  const isPhone = product.type === "iphone";

  const [storageIdx, setStorageIdx] = useState(0);
  // On commence par la première couleur qui a une photo (sinon la première couleur).
  const [colorIdx, setColorIdx] = useState(() => Math.max(0, (product.colors || []).findIndex((c) => c.image)));
  const [model, setModel] = useState(models[0] || "");
  const [manual, setManual] = useState(null); // photo choisie dans la galerie (sinon : celle de la couleur)
  const [added, setAdded] = useState(false);
  const timer = useRef(null);
  useEffect(() => () => clearTimeout(timer.current), []);

  const price = isPhone ? product.storages?.[storageIdx]?.price ?? product.basePrice : product.basePrice;
  const color = product.colors?.[colorIdx];
  const images = product.images || [];
  // Photo affichée : celle choisie dans la galerie, sinon celle de la couleur. Si le produit a des photos
  // par couleur et que celle-ci n'en a pas, on montre le dessin de cette couleur plutôt qu'une mauvaise photo.
  const hasColorPhotos = (product.colors || []).some((c) => c.image);
  const shown = manual ?? color?.image ?? (hasColorPhotos ? undefined : images[0]);

  function buildItem() {
    const storage = isPhone ? product.storages?.[storageIdx]?.label : undefined;
    const colorName = color?.name || "";
    const detail = isPhone
      ? [storage, colorName].filter(Boolean).join(", ")
      : `Pour ${model}${colorName ? ", " + colorName : ""}`;
    return {
      key: `${product._id}|${storage || model}|${colorName}`,
      productId: product._id,
      slug: product.slug,
      name: product.name,
      kind: product.type,
      storage,
      color: colorName,
      model: isPhone ? undefined : model,
      detail,
      price,
      qty: 1,
      image: shown || "",
      art: artOf(product, colorIdx),
    };
  }

  function addToCart() {
    add(buildItem());
    setAdded(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setAdded(false), 3500);
  }

  function buyNow() {
    add(buildItem());
    router.push("/panier");
  }

  const disabled = !product.inStock || (!isPhone && !model);

  return (
    <div className="pdp">
      <div>
        <div className="pdp-img">
          <ProductImage src={shown} alt={product.name} art={artOf(product, colorIdx)} />
        </div>
        {images.length > 1 && (
          <div className="gallery">
            {images.map((src, i) => (
              <button
                key={src}
                className="gallery-btn"
                aria-label={`Photo ${i + 1}`}
                aria-pressed={src === shown}
                onClick={() => setManual(src)}
              >
                <ProductImage src={src} alt="" art={artOf(product, colorIdx)} />
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="pdp-info">
        <div>
          <h1 className="page-title">{product.name}</h1>
          {!isPhone && <p className="muted">Coque pour iPhone</p>}
        </div>
        <p className="pdp-price">{fcfa(price)}</p>

        {isPhone ? (
          <div className="opt">
            <span className="label">Stockage</span>
            <div className="chips" role="group" aria-label="Stockage">
              {product.storages.map((s, i) => (
                <button key={s.label} className="chip" aria-pressed={i === storageIdx} onClick={() => setStorageIdx(i)}>
                  {s.label}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="opt">
            <label className="label" htmlFor="pdp-model">Mon iPhone</label>
            <select id="pdp-model" className="input" value={model} onChange={(e) => setModel(e.target.value)}>
              {models.map((m) => (
                <option key={m}>{m}</option>
              ))}
            </select>
          </div>
        )}

        {product.colors?.length > 0 && (
          <div className="opt">
            <span className="label">
              Couleur : <span className="muted">{color?.name}</span>
            </span>
            <div className="chips" role="group" aria-label="Couleur">
              {product.colors.map((c, i) => (
                <button
                  key={c.name}
                  className="swatch"
                  style={{ background: c.hex }}
                  aria-label={c.name}
                  aria-pressed={i === colorIdx}
                  onClick={() => {
                    setColorIdx(i);
                    setManual(null);
                  }}
                />
              ))}
            </div>
          </div>
        )}

        {!product.inStock && <p className="notice">Ce produit est en rupture de stock. Écrivez-nous pour connaître la prochaine arrivée.</p>}

        <div className="row pdp-actions">
          <button className={`btn primary${added ? " is-added" : ""}`} onClick={addToCart} disabled={disabled}>
            {added ? (
              <>
                <svg className="check" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
                Ajouté
              </>
            ) : (
              "Ajouter au panier"
            )}
          </button>
          <button className="btn" onClick={buyNow} disabled={disabled}>
            Commander maintenant
          </button>
        </div>
        {added && (
          <p className="added" role="status">
            Ajouté au panier. <Link href="/panier">Voir le panier</Link>
          </p>
        )}

        {product.description && <p className="muted">{product.description}</p>}
        {product.specs?.length > 0 && (
          <ul className="specs">
            {product.specs.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        )}
        <p className="note">
          Prix en FCFA. Nous confirmons la disponibilité avec vous avant tout paiement.
        </p>
      </div>
    </div>
  );
}
