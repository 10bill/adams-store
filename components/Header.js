"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Logo from "@/components/Logo";
import { useCart } from "@/components/CartProvider";

const LINKS = [
  ["/", "Accueil"],
  ["/iphone", "iPhone"],
  ["/coques", "Coques"],
  ["/a-propos", "À propos"],
  ["/contact", "Contact"],
];

export default function Header() {
  const pathname = usePathname();
  const { count } = useCart();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Referme le menu mobile quand on change de page.
  useEffect(() => setOpen(false), [pathname]);

  // L'en-tête se resserre et prend une ombre dès que l'on descend dans la page.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (href) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header className={`site${scrolled ? " scrolled" : ""}`}>
      <div className="wrap">
        <Link className="logo" href="/" aria-label="Adams Store, accueil">
          <Logo />
        </Link>
        <nav className={`main${open ? " open" : ""}`} id="nav" aria-label="Navigation principale">
          {LINKS.map(([href, label]) => (
            <Link key={href} href={href} aria-current={isActive(href) ? "page" : undefined}>
              {label}
            </Link>
          ))}
        </nav>
        <Link className="icon-btn" href="/panier" aria-label={`Panier, ${count} article(s)`}>
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M6 7h13l-1.5 9H8L6 4H3" />
            <circle cx="9" cy="20" r="1.2" />
            <circle cx="17" cy="20" r="1.2" />
          </svg>
          {count > 0 && <span className="badge" key={count}>{count}</span>}
        </Link>
        <button
          className="icon-btn menu-btn"
          aria-label="Menu"
          aria-expanded={open}
          aria-controls="nav"
          onClick={() => setOpen((o) => !o)}
        >
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <path d="M4 7h16M4 12h16M4 17h16" />
          </svg>
        </button>
      </div>
    </header>
  );
}
