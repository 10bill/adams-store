// Logo Adams Store : un « A » dans un carré arrondi, avec une étoile jaune.
// La couleur du carré vient de --logo-bg (vert plus clair sur l'en-tête sombre).
export function LogoMark({ size = 38 }) {
  return (
    <svg viewBox="0 0 40 40" width={size} height={size} aria-hidden="true" focusable="false">
      <rect width="40" height="40" rx="11" fill="var(--logo-bg, var(--accent))" />
      <path
        d="M11.5 29.5 20 10l8.5 19.5M15 23h10"
        fill="none"
        stroke="var(--accent-fg)"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <polygon
        points="31,5.6 32.1,8.3 35,8.6 32.8,10.5 33.5,13.4 31,11.9 28.5,13.4 29.2,10.5 27,8.6 29.9,8.3"
        fill="var(--star)"
      />
    </svg>
  );
}

export default function Logo() {
  return (
    <span className="logo-inner">
      <LogoMark />
      <b>Adams Store</b>
    </span>
  );
}
