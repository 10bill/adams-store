import { CartProvider } from "@/components/CartProvider";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";

// Mise en page du site public : en-tête, contenu, pied de page.
// L'espace admin (app/admin) a sa propre mise en page.
export default function SiteLayout({ children }) {
  return (
    <CartProvider>
      <Header />
      <main>{children}</main>
      <Footer />
      <WhatsAppFloat />
    </CartProvider>
  );
}
