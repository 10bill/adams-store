"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useCart } from "@/components/CartProvider";
import { fcfa } from "@/lib/format";
import { PAYMENTS, STORE } from "@/lib/constants";

export default function CheckoutForm() {
  const router = useRouter();
  const { items, ready, total, clear } = useCart();
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  if (!ready) return <div className="wrap"><p className="muted" style={{ padding: "64px 0" }}>Chargement…</p></div>;

  if (!items.length) {
    return (
      <div className="wrap">
        <div className="empty">
          <h1 className="page-title">Votre panier est vide</h1>
          <Link className="btn primary" href="/iphone">Voir les iPhone</Link>
        </div>
      </div>
    );
  }

  async function onSubmit(e) {
    e.preventDefault();
    setError("");
    setSending(true);
    const f = new FormData(e.currentTarget);
    const payload = {
      items: items.map((i) => ({
        productId: i.productId,
        qty: i.qty,
        storage: i.storage,
        color: i.color,
        model: i.model,
      })),
      customer: {
        name: f.get("name"),
        phone: f.get("phone"),
        city: f.get("city"),
        area: f.get("area"),
        note: f.get("note"),
      },
      payment: f.get("payment"),
    };
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "La commande n'a pas pu être envoyée.");
      clear();
      router.push(`/commande/merci?ref=${encodeURIComponent(data.number)}`);
    } catch (err) {
      setError(err.message);
      setSending(false);
    }
  }

  return (
    <div className="wrap">
      <h1 className="page-title" style={{ paddingTop: 28 }}>Finaliser ma commande</h1>
      <div className="cart-layout">
        <form className="panel" onSubmit={onSubmit}>
          <h2 className="h-sm">Mes coordonnées</h2>
          <div className="field">
            <label htmlFor="name">Nom et prénom</label>
            <input className="input" id="name" name="name" required autoComplete="name" maxLength={80} />
          </div>
          <div className="field">
            <label htmlFor="phone">Téléphone (WhatsApp de préférence)</label>
            <input className="input" id="phone" name="phone" type="tel" required autoComplete="tel" inputMode="tel" maxLength={25} />
          </div>
          <div className="field">
            <label htmlFor="city">Ville</label>
            <input className="input" id="city" name="city" required defaultValue={STORE.city} autoComplete="address-level2" maxLength={60} />
          </div>
          <div className="field">
            <label htmlFor="area">Quartier (pour la livraison)</label>
            <input className="input" id="area" name="area" maxLength={100} />
          </div>
          <div className="field">
            <label htmlFor="payment">Paiement</label>
            <select className="input" id="payment" name="payment">
              {PAYMENTS.map((p) => (
                <option key={p}>{p}</option>
              ))}
            </select>
          </div>
          <div className="field">
            <label htmlFor="note">Message (facultatif)</label>
            <textarea className="input" id="note" name="note" maxLength={400} />
          </div>
          {error && <p className="error" role="alert">{error}</p>}
          <button className="btn primary block" type="submit" disabled={sending}>
            {sending ? "Envoi en cours…" : "Envoyer ma commande"}
          </button>
          <p className="note">Aucun paiement n'est demandé maintenant. Nous vous contactons pour confirmer.</p>
        </form>

        <div className="panel">
          <h2 className="h-sm">Récapitulatif</h2>
          <ul className="recap">
            {items.map((l) => (
              <li key={l.key}>
                <span>{l.name} <small>{l.detail}</small> × {l.qty}</span>
                <b>{fcfa(l.price * l.qty)}</b>
              </li>
            ))}
          </ul>
          <div className="total"><span>Total</span><span>{fcfa(total)}</span></div>
          <p className="note">Livraison non comprise.</p>
          <Link className="linkbtn-plain" href="/panier">Modifier mon panier</Link>
        </div>
      </div>
    </div>
  );
}
