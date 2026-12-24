// Dessin de téléphone ou de coque, affiché quand le produit n'a pas encore de photo.
// Dès que vous ajoutez une vraie image dans public/images/products/, elle remplace ce dessin.

export function artOf(product, colorIndex = 0) {
  return {
    kind: product.type,
    style: product.style,
    pro: product.pro,
    hex: product.colors?.[colorIndex]?.hex,
  };
}

function Lens({ x, y, r }) {
  return (
    <>
      <circle cx={x} cy={y} r={r} fill="#0a0d10" stroke="rgba(255,255,255,.4)" strokeWidth="1.6" />
      <circle cx={x} cy={y} r={(r * 0.38).toFixed(1)} fill="rgba(130,170,210,.6)" />
    </>
  );
}

export default function PhoneArt({ kind = "iphone", style, pro = false, hex }) {
  const isCase = kind === "case";
  const clear = style === "clear" || style === "magsafe";
  const body = isCase ? (clear ? hex || "#aeb9c2" : "#5b6f82") : hex || "#3a4651";
  const caseColor = hex || "#23272c";

  const module = pro ? (
    <>
      <rect x="26" y="14" width="38" height="40" rx="10" fill="rgba(0,0,0,.32)" />
      <Lens x={37} y={26} r={6.2} />
      <Lens x={37} y={43} r={6.2} />
      <Lens x={53} y={34.5} r={6.2} />
      <circle cx="55" cy="21" r="2" fill="#f4e7b5" />
    </>
  ) : (
    <>
      <rect x="26" y="14" width="34" height="34" rx="9" fill="rgba(0,0,0,.32)" />
      <Lens x={36} y={24} r={6.2} />
      <Lens x={50} y={38} r={6.2} />
      <circle cx="50" cy="22" r="2" fill="#f4e7b5" />
    </>
  );

  return (
    <svg viewBox="0 0 120 200" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false" className="phone-art">
      {isCase && clear && (
        <>
          <rect x="20" y="8" width="80" height="176" rx="17" fill={body} />
          <rect x="24" y="12" width="12" height="168" rx="6" fill="#fff" opacity=".1" />
          {module}
          <rect x="15" y="3" width="90" height="186" rx="22" fill="rgba(255,255,255,.1)" stroke="rgba(255,255,255,.6)" strokeWidth="4" />
          {style === "magsafe" && (
            <>
              <circle cx="60" cy="118" r="22" fill="none" stroke="rgba(255,255,255,.7)" strokeWidth="2.5" />
              <circle cx="60" cy="118" r="15" fill="none" stroke="rgba(255,255,255,.35)" strokeWidth="1.5" strokeDasharray="3 5" />
            </>
          )}
        </>
      )}

      {isCase && !clear && (
        <>
          <rect x="14" y="2" width="92" height="188" rx="23" fill={caseColor} />
          <rect x="14" y="2" width="92" height="188" rx="23" fill="none" stroke="rgba(0,0,0,.18)" strokeWidth="2" />
          <rect x="24" y="8" width="10" height="176" rx="5" fill="#fff" opacity=".1" />
          <rect x="22" y="10" width="42" height="42" rx="11" fill="#0c0f12" />
          {module}
          {style === "rugged" && (
            <>
              <rect x="20" y="8" width="80" height="176" rx="18" fill="none" stroke="rgba(0,0,0,.28)" strokeWidth="3" />
              {[[22, 10], [98, 10], [22, 182], [98, 182]].map(([cx, cy]) => (
                <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="7" fill="rgba(0,0,0,.28)" />
              ))}
            </>
          )}
          {style === "wallet" && (
            <>
              <rect x="21" y="9" width="78" height="174" rx="16" fill="none" stroke="rgba(255,255,255,.4)" strokeWidth="1.5" strokeDasharray="4 3" />
              <rect x="92" y="90" width="14" height="30" rx="4" fill="rgba(0,0,0,.28)" />
            </>
          )}
          {style === "ring" && (
            <>
              <circle cx="60" cy="128" r="14" fill="none" stroke="#e8e8e8" strokeWidth="5" />
              <circle cx="60" cy="128" r="14" fill="none" stroke="rgba(0,0,0,.2)" strokeWidth="1" />
            </>
          )}
        </>
      )}

      {!isCase && (
        <>
          <rect x="20" y="8" width="80" height="176" rx="17" fill={body} />
          <rect x="24" y="12" width="12" height="168" rx="6" fill="#fff" opacity=".09" />
          <rect x="20" y="8" width="80" height="176" rx="17" fill="none" stroke="rgba(0,0,0,.2)" strokeWidth="1.5" />
          {module}
        </>
      )}
    </svg>
  );
}
