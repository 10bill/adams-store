// « Quelle coque pour mon iPhone ? » : envoie vers la liste des coques déjà filtrée.
export default function ModelFinder({ models }) {
  if (!models?.length) return null;
  return (
    <section className="finder">
      <div className="wrap finder-in">
        <div className="finder-copy">
          <h2>Quelle coque pour votre iPhone ?</h2>
          <p>Choisissez votre modèle, nous ne vous montrons que les coques qui vont dessus.</p>
          <form method="get" action="/coques" className="finder-form">
            <input type="hidden" name="type" value="all" />
            <label htmlFor="finder-model" className="sr-only">Mon iPhone</label>
            <select id="finder-model" name="model" className="input" defaultValue={models[models.length - 1]}>
              {[...models].reverse().map((m) => (
                <option key={m} value={m}>{m}</option>
              ))}
            </select>
            <button className="btn primary" type="submit">Voir les coques</button>
          </form>
        </div>
        <div className="finder-art" aria-hidden="true">
          {/* eslint-disable @next/next/no-img-element */}

          <img src="/images/hero/coque-paillettes-violet.webp" alt="" />
          <img src="/images/hero/coque-cuir-magsafe.webp" alt="" />
        </div>
      </div>
    </section>
  );
}
