import Link from "next/link";
import { LogoMark } from "@/components/Logo";
import LogoutButton from "@/components/admin/LogoutButton";
import { isAdmin } from "@/lib/auth";

export const dynamic = "force-dynamic";

export const metadata = {
  title: { default: "Espace admin", template: "%s | Admin Adams Store" },
  robots: { index: false, follow: false },
};

// Mise en page de l'espace admin. Chaque page protège elle-même son accès (voir requireAdmin).
export default async function AdminLayout({ children }) {
  const logged = await isAdmin();
  return (
    <>
      <div className="admin-bar">
        <div className="wrap">
          <Link className="logo-inner" href="/admin/produits" style={{ textDecoration: "none" }}>
            <LogoMark size={32} />
            <span><b>Admin</b></span>
          </Link>
          {logged && (
            <nav aria-label="Navigation admin">
              <Link href="/admin/produits">Produits</Link>
              <Link href="/admin/commandes">Commandes</Link>
              <Link href="/">Voir le site</Link>
              <LogoutButton />
            </nav>
          )}
        </div>
      </div>
      <div className="wrap admin-main">{children}</div>
    </>
  );
}
