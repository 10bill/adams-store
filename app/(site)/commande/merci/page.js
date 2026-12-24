import Link from "next/link";
import { getOrderByNumber } from "@/lib/queries";
import { fcfa } from "@/lib/format";
import { STORE } from "@/lib/constants";

export const dynamic = "force-dynamic";
export const metadata = { title: "Commande envoyée" };

export default async function ThanksPage({ searchParams }) {
  const sp = await searchParams;
  const ref = typeof sp?.ref === "string" ? sp.ref.slice(0, 40) : "";
  const order = ref ? await getOrderByNumber(ref) : null;

  const lines = order
    ? order.items.map((i) => `- ${i.name} (${i.detail}) x${i.qty}`).join("\n")
    : "";
  const msg = order
    ? `Bonjour ${STORE.name}, je viens de passer la commande ${order.number} :\n${lines}\nTotal : ${fcfa(order.total)}`
    : "";

  return (
    <section className="block">
      <div className="wrap">
        <div className="prose">
          <h1 className="page-title">Merci{order?.customer?.name ? `, ${order.customer.name.split(" ")[0]}` : ""} !</h1>
          {order ? (
            <>
              <p className="lead">
                Votre commande <b>{order.number}</b> est bien enregistrée. Nous vous contactons très vite pour
                confirmer la disponibilité, la livraison et le paiement ({order.payment}).
              </p>
              <ul className="recap panel">
                {order.items.map((i, k) => (
                  <li key={k}>
                    <span>{i.name} <small>{i.detail}</small> × {i.qty}</span>
                    <b>{fcfa(i.unitPrice * i.qty)}</b>
                  </li>
                ))}
                <li className="total"><span>Total</span><span>{fcfa(order.total)}</span></li>
              </ul>
              {STORE.whatsapp && (
                <p>
                  <a className="btn primary" target="_blank" rel="noopener noreferrer" href={`https://wa.me/${STORE.whatsapp}?text=${encodeURIComponent(msg)}`}>
                    Écrire sur WhatsApp
                  </a>
                </p>
              )}
            </>
          ) : (
            <p className="lead">Votre commande a bien été envoyée. Nous vous contactons très vite.</p>
          )}
          <div className="row">
            <Link className="btn" href="/iphone">Continuer mes achats</Link>
            <Link className="btn" href="/">Retour à l'accueil</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
