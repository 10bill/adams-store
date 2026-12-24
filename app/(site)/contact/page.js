import ContactForm from "@/components/ContactForm";
import { PAYMENTS, STORE } from "@/lib/constants";

export const metadata = { title: "Contact" };

const FAQ = [
  ["Comment commander ?", "Ajoutez vos produits au panier, remplissez vos coordonnées et envoyez la commande. Nous vous contactons pour confirmer."],
  ["Comment payer ?", `${PAYMENTS.join(", ")}. Vous choisissez au moment de la commande.`],
  ["Comment choisir ma coque ?", "Sur la page d'une coque, indiquez votre modèle d'iPhone. Les coques MagSafe sont disponibles à partir de l'iPhone 12."],
  ["Vous avez un autre modèle d'iPhone ?", "Écrivez-nous le modèle recherché, nous vous répondons rapidement."],
];

export default function ContactPage() {
  return (
    <section className="block">
      <div className="wrap">
        <h1 className="page-title" style={{ marginBottom: 24 }}>Une question ? Écrivez-nous.</h1>

        <div className="info-grid">
          {STORE.phoneLabel && (
            <div className="info"><b>WhatsApp</b><span>{STORE.phoneLabel}</span></div>
          )}
          <div className="info"><b>Ville</b><span>{STORE.city}, {STORE.country}</span></div>
          <div className="info"><b>Horaires</b><span>{STORE.hours}</span></div>
          <div className="info"><b>Paiement</b><span>{PAYMENTS.join(", ")}</span></div>
        </div>

        <div className="two-col">
          <ContactForm />
          <div>
            <h2 className="h-md" style={{ marginBottom: 8 }}>Questions fréquentes</h2>
            {FAQ.map(([q, a]) => (
              <details key={q}>
                <summary>{q}</summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
