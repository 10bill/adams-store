import Link from "next/link";
import { PAYMENTS, STORE } from "@/lib/constants";

export const metadata = { title: "À propos" };

export default function AboutPage() {
  const last = PAYMENTS[PAYMENTS.length - 1].toLowerCase();
  return (
    <section className="block">
      <div className="wrap">
        <div className="prose">
          <h1 className="page-title">Une boutique, un seul produit : l'iPhone.</h1>
          <p>
            {STORE.name} est une boutique du {STORE.country} qui ne vend que des iPhone et des coques pour
            iPhone. Ce choix est volontaire : en ne vendant que cela, nous connaissons chaque modèle, chaque
            stockage et chaque coque compatible.
          </p>
          <p>
            Sur le site, vous choisissez votre modèle, sa couleur et son stockage, puis la coque qui va avec.
            Les prix sont affichés en FCFA. Une fois votre commande envoyée, nous vous contactons pour
            confirmer la disponibilité avant tout paiement.
          </p>
          <p>
            Vous pouvez régler par {PAYMENTS.slice(0, -1).join(", ")} ou en {last}.
          </p>
          <div className="row">
            <Link className="btn primary" href="/iphone">Voir les iPhone</Link>
            <Link className="btn" href="/contact">Nous contacter</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
