"use client";

import Link from "next/link";
import { useCart } from "@/components/CartProvider";
import ProductImage from "@/components/ProductImage";
import { fcfa } from "@/lib/format";

export default function CartView() {
  const { items, ready, setQty, remove, total } = useCart();

  if (!ready) return <div className="wrap"><p className="muted" style={{ padding: "64px 0" }}>Chargement du panier…</p></div>;

  if (!items.length) {
    return (
      <div className="wrap">
        <div className="empty">
          <h1 className="page-title">Votre panier est vide</h1>
          <p className="lead">Ajoutez un iPhone ou une coque pour préparer votre commande.</p>
          <div className="row" style={{ justifyContent: "center" }}>
            <Link className="btn primary" href="/iphone">Voir les iPhone</Link>
            <Link className="btn" href="/coques">Voir les coques</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="wrap">
      <h1 className="page-title" style={{ paddingTop: 28 }}>Mon panier</h1>
      <div className="cart-layout">
        <div className="lines">
          {items.map((l) => (
            <div className="line" key={l.key}>
              <div className="thumb">
                <ProductImage src={l.image} alt={l.name} art={l.art} />
              </div>
              <div className="info">
                <div>
                  <h3><Link href={`/produit/${l.slug}`}>{l.name}</Link></h3>
                  <p>{l.detail}</p>
                </div>
                <div className="ctrl">
                  <div className="qty">
                    <button aria-label="Retirer un" onClick={() => setQty(l.key, l.qty - 1)}>−</button>
                    <output aria-label="Quantité">{l.qty}</output>
                    <button aria-label="Ajouter un" onClick={() => setQty(l.key, l.qty + 1)}>+</button>
                  </div>
                  <b>{fcfa(l.price * l.qty)}</b>
                </div>
                <button className="linkbtn" onClick={() => remove(l.key)}>Retirer</button>
              </div>
            </div>
          ))}
        </div>

        <div className="panel">
          <div className="total"><span>Total</span><span>{fcfa(total)}</span></div>
          <p className="note">Livraison non comprise, à confirmer avec vous après la commande.</p>
          <Link className="btn primary block" href="/commande">Passer la commande</Link>
          <Link className="btn block" href="/iphone">Continuer mes achats</Link>
        </div>
      </div>
    </div>
  );
}
