"use client";

import { usePathname } from "next/navigation";
import { STORE } from "@/lib/constants";
import { whatsappLink } from "@/lib/format";

// Bouton WhatsApp fixe, affiché seulement si le numéro est renseigné dans .env.local.
// Il se cache sur la fiche produit, le panier et la commande pour ne pas gêner les boutons d'achat.
export default function WhatsAppFloat() {
  const pathname = usePathname();
  if (!STORE.whatsapp) return null;
  if (/^\/(produit|panier|commande)/.test(pathname)) return null;

  return (
    <a
      className="wa-float"
      href={whatsappLink(STORE.whatsapp, "Bonjour Adams Store, j'ai une question.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Écrire à Adams Store sur WhatsApp"
    >
      <svg viewBox="0 0 32 32" width="28" height="28" fill="currentColor" aria-hidden="true">
        <path d="M16.04 3C8.84 3 3 8.8 3 15.96c0 2.28.6 4.5 1.74 6.46L3 29l6.76-1.7a13.1 13.1 0 0 0 6.28 1.6C23.24 28.9 29 23.1 29 15.96 29 8.8 23.24 3 16.04 3Zm0 23.8c-1.98 0-3.9-.54-5.58-1.54l-.4-.24-4.02 1 1.06-3.9-.26-.4a10.7 10.7 0 0 1-1.66-5.76c0-5.92 4.86-10.74 10.86-10.74 5.98 0 10.84 4.82 10.84 10.74S22.02 26.8 16.04 26.8Zm5.96-8.02c-.32-.16-1.94-.96-2.24-1.06-.3-.12-.52-.16-.74.16-.22.32-.84 1.06-1.04 1.28-.18.22-.38.24-.7.08-.32-.16-1.38-.5-2.6-1.6-.96-.86-1.6-1.9-1.8-2.22-.18-.32-.02-.5.14-.66.14-.14.32-.38.5-.56.16-.2.22-.32.32-.54.1-.22.06-.4-.02-.56-.08-.16-.74-1.78-1-2.44-.26-.64-.54-.54-.74-.56h-.62c-.22 0-.56.08-.86.4-.3.32-1.12 1.1-1.12 2.68 0 1.58 1.16 3.1 1.32 3.32.16.22 2.26 3.44 5.46 4.82.76.34 1.36.54 1.82.68.76.24 1.46.2 2.02.12.62-.1 1.94-.8 2.2-1.56.28-.76.28-1.4.2-1.54-.08-.14-.3-.22-.62-.38Z" />
      </svg>
      <span>Une question ?</span>
    </a>
  );
}
