import Link from "next/link";

export default function NotFound() {
  return (
    <div className="wrap">
      <div className="empty">
        <h1 className="page-title">Page introuvable</h1>
        <p className="lead">Cette page n'existe pas ou le produit n'est plus disponible.</p>
        <div className="row" style={{ justifyContent: "center" }}>
          <Link className="btn primary" href="/">Retour à l'accueil</Link>
          <Link className="btn" href="/iphone">Voir les iPhone</Link>
        </div>
      </div>
    </div>
  );
}
