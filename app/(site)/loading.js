// Affiché pendant le chargement d'une page : des cases qui pulsent, pour que le site ne paraisse jamais figé.
export default function Loading() {
  return (
    <div className="wrap block" aria-busy="true" aria-label="Chargement">
      <div className="sk sk-title" />
      <div className="grid" style={{ marginTop: 32 }}>
        {Array.from({ length: 8 }, (_, i) => (
          <div key={i}>
            <div className="sk sk-thumb" />
            <div className="sk sk-line" />
            <div className="sk sk-line short" />
          </div>
        ))}
      </div>
    </div>
  );
}
