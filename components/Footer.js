import Link from "next/link";
import { PAYMENTS, STORE } from "@/lib/constants";
import { whatsappLink } from "@/lib/format";

export default function Footer() {
  return (
    <footer className="site">
      <div className="zig" aria-hidden="true" />
      <div className="wrap">
        <div>
          <p className="brand">{STORE.name}</p>
          <p style={{ maxWidth: "30ch" }}>
            Les iPhone et leurs coques, à {STORE.city}, {STORE.country}.
          </p>
        </div>
        <div>
          <h3>Boutique</h3>
          <ul>
            <li><Link href="/iphone">iPhone</Link></li>
            <li><Link href="/coques">Coques iPhone</Link></li>
            <li><Link href="/panier">Mon panier</Link></li>
            <li><Link href="/a-propos">À propos</Link></li>
            <li><Link href="/contact">Contact et questions</Link></li>
          </ul>
        </div>
        <div>
          <h3>Nous joindre</h3>
          <ul>
            <li>{STORE.city}, {STORE.country}</li>
            <li>{STORE.hours}</li>
            {STORE.phoneLabel && <li>{STORE.phoneLabel}</li>}
            {STORE.whatsapp && (
              <li>
                <a href={whatsappLink(STORE.whatsapp, "Bonjour Adams Store,")} target="_blank" rel="noopener noreferrer">
                  Écrire sur WhatsApp
                </a>
              </li>
            )}
          </ul>
        </div>
        <div>
          <h3>Paiement</h3>
          <ul>
            {PAYMENTS.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </div>
        <p className="copyright">
          © {new Date().getFullYear()} {STORE.name}, {STORE.country}. iPhone est une marque d'Apple Inc.
          {" "}{STORE.name} n'est pas affilié à Apple.
        </p>
      </div>
    </footer>
  );
}
