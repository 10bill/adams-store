"use client";

// Page affichée quand une erreur survient (souvent : la base MongoDB n'est pas joignable).
export default function GlobalError({ error, reset }) {
  return (
    <div className="wrap">
      <div className="empty">
        <h1 className="page-title">Une erreur est survenue</h1>
        <p className="lead">
          Le site n'a pas pu charger les données. Vérifiez que MongoDB est démarré et que le fichier
          .env.local contient la bonne adresse (MONGODB_URI), puis réessayez.
        </p>
        {process.env.NODE_ENV !== "production" && <pre className="errbox">{error?.message}</pre>}
        <button className="btn primary" onClick={() => reset()}>Réessayer</button>
      </div>
    </div>
  );
}
