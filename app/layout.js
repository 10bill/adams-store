import "@fontsource-variable/bricolage-grotesque/wdth.css";
import "@fontsource-variable/instrument-sans/index.css";
import "./globals.css";

export const metadata = {
  title: {
    default: "Adams Store | iPhone et coques au Burkina Faso",
    template: "%s | Adams Store",
  },
  description:
    "Adams Store vend uniquement des iPhone et des coques pour iPhone au Burkina Faso. Prix en FCFA, paiement Orange Money, Moov Money ou à la livraison.",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0c3b29",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr" data-scroll-behavior="smooth">
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
