import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import HeroStage from "@/components/HeroStage";
import ModelFinder from "@/components/ModelFinder";
import Reveal from "@/components/Reveal";
import { getIphoneModelNames, getProductBySlug, listProducts } from "@/lib/queries";
import { HERO_SLIDES, PAYMENTS, STORE } from "@/lib/constants";
import { fcfa, minPrice, whatsappLink } from "@/lib/format";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  let phones = await listProducts({ type: "iphone", featured: true, limit: 4 });
  if (!phones.length) phones = await listProducts({ type: "iphone", limit: 4 });
  let cases = await listProducts({ type: "case", featured: true, limit: 6 });
  if (!cases.length) cases = await listProducts({ type: "case", limit: 6 });
  const models = await getIphoneModelNames();

  // Écran d'accueil : les photos de HERO_SLIDES dont le produit existe dans la base (prix lu en base).
  const found = await Promise.all(HERO_SLIDES.map((s) => getProductBySlug(s.slug)));
  const slides = HERO_SLIDES.map((s, k) =>
    found[k] && found[k].inStock !== false
      ? { ...s, name: found[k].name, price: fcfa(minPrice(found[k])) }
      : null
  ).filter(Boolean);
  const star = phones[0];
  const first = models[0] || "iPhone 11";
  const last = models[models.length - 1] || "iPhone 16 Pro Max";
  const headline = "Les iPhone et leurs coques, au même endroit.".split(" ");

  // Bandeau défilant : les modèles vendus, puis les moyens de paiement.
  const ticker = [...[...models].reverse(), "Prix en FCFA", ...PAYMENTS];

  return (
    <>
      <section className="hero">
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <h1 aria-label="Les iPhone et leurs coques, au même endroit.">
              {headline.map((w, i) => (
                <span key={i} aria-hidden="true"><span className="w" style={{ "--i": i }}>{w}</span>{" "}</span>
              ))}
            </h1>
            <p className="lead rise" style={{ "--d": "0.55s" }}>
              Du {first} au {last}, et les coques pour les protéger. Vous choisissez le
              modèle, la couleur et le stockage. Nous confirmons votre commande avec vous.
            </p>
            <div className="row rise" style={{ "--d": "0.7s" }}>
              <Link className="btn primary" href="/iphone">Voir les iPhone</Link>
              <Link className="btn" href="/coques">Choisir une coque</Link>
            </div>
            {STORE.whatsapp && (
              <a
                className="link-more rise"
                style={{ "--d": "0.85s", color: "var(--star)" }}
                href={whatsappLink(STORE.whatsapp, "Bonjour Adams Store,")}
                target="_blank"
                rel="noopener noreferrer"
              >
                Une question ? Écrivez-nous sur WhatsApp
              </a>
            )}
          </div>

          <HeroStage slides={slides} colors={star?.colors} pro={star?.pro ?? true} />
        </div>
      </section>

      <div className="ticker" aria-hidden="true">
        <div className="ticker-track">
          {[0, 1].map((n) => (
            <ul key={n}>
              {ticker.map((t) => (
                <li key={`${n}-${t}`}>{t}</li>
              ))}
            </ul>
          ))}
        </div>
      </div>

      <section className="block">
        <div className="wrap">
          <Reveal className="tiles" stagger>
            <Link className="tile" href="/iphone">
              <div>
                <h2>iPhone</h2>
                <p>Du {first} au {last}.</p>
                <span className="link-more">Voir les iPhone</span>
              </div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/hero/iphone-17-pro-max-orange.png" alt="iPhone 17 Pro Max orange" className="tile-img" />
            </Link>
            <Link className="tile" href="/coques">
              <div>
                <h2>Coques</h2>
                <p>Silicone, antichoc, MagSafe, portefeuille et plus.</p>
                <span className="link-more">Voir les coques</span>
              </div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/hero/coque-cuir-magsafe.webp" alt="Coque en cuir MagSafe marron" className="tile-img tall" />
            </Link>
          </Reveal>
        </div>
      </section>

      {phones.length > 0 && (
        <section className="block" style={{ paddingTop: 8 }}>
          <div className="wrap">
            <div className="head">
              <h2>iPhone à la une</h2>
              <Link className="link-more" href="/iphone">Tous les iPhone</Link>
            </div>
            <Reveal className="grid" stagger>
              {phones.map((p) => <ProductCard key={p._id} product={p} />)}
            </Reveal>
          </div>
        </section>
      )}

      <ModelFinder models={models} />

      {cases.length > 0 && (
        <section className="block">
          <div className="wrap">
            <div className="head">
              <h2>Coques les plus demandées</h2>
              <Link className="link-more" href="/coques">Toutes les coques</Link>
            </div>
            <Reveal className="grid three" stagger>
              {cases.map((p) => <ProductCard key={p._id} product={p} />)}
            </Reveal>
          </div>
        </section>
      )}

      <section className="band">
        <div className="wrap block">
          <div className="head"><h2>Commander en trois étapes</h2></div>
          <Reveal as="ol" className="steps" stagger>
            <li>
              <h3>Vous choisissez</h3>
              <p>Modèle, stockage, couleur. Pour une coque, vous indiquez votre iPhone et vous obtenez la bonne taille.</p>
            </li>
            <li>
              <h3>Vous envoyez la commande</h3>
              <p>Nom, téléphone, quartier. Aucun paiement n'est demandé à ce moment-là.</p>
            </li>
            <li>
              <h3>Nous confirmons avec vous</h3>
              <p>Nous vous contactons pour la disponibilité et la livraison. Vous payez par {PAYMENTS.slice(0, -1).join(" ou ")}, ou en espèces à la livraison.</p>
            </li>
          </Reveal>
        </div>
      </section>

      <section className="cta">
        <Reveal className="wrap cta-in">
          <h2>Une question avant de commander ?</h2>
          <div className="row">
            {STORE.whatsapp && (
              <a className="btn dark" href={whatsappLink(STORE.whatsapp, "Bonjour Adams Store,")} target="_blank" rel="noopener noreferrer">
                Écrire sur WhatsApp
              </a>
            )}
            <Link className="btn" href="/contact">Voir la page contact</Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
