"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import PhoneArt from "@/components/PhoneArt";

// Scène de l'accueil.
// - Avec des photos (`slides`, voir HERO_SLIDES dans lib/constants.js) : les iPhone défilent tout seuls
//   devant le soleil, et le visiteur peut choisir une couleur avec les pastilles.
// - Sans photos : deux dessins de téléphone dont on change la couleur.
const FALLBACK = [
  { name: "Noir", hex: "#3b4452" },
  { name: "Sable", hex: "#c9b79c" },
  { name: "Bleu", hex: "#a9c2d6" },
];

export default function HeroStage({ slides = [], colors, pro }) {
  const photos = slides.length > 0;
  const list = photos ? slides : colors?.length > 1 ? colors.slice(0, 5) : FALLBACK;
  const [i, setI] = useState(0);
  const touched = useRef(false);
  const paused = useRef(false);
  const idx = i % list.length;

  // Défilement automatique, arrêté dès que le visiteur choisit lui-même ou passe dessus.
  useEffect(() => {
    if (!photos || list.length < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => {
      if (!touched.current && !paused.current && !document.hidden) setI((n) => n + 1);
    }, 4800);
    return () => clearInterval(t);
  }, [photos, list.length]);

  const choose = (k) => {
    touched.current = true;
    setI(k);
  };

  const tag = photos ? slides[idx] : null;
  const a = list[idx];
  const b = list[(idx + 1) % list.length];

  return (
    <div
      className="hero-stage"
      onPointerEnter={() => (paused.current = true)}
      onPointerLeave={() => (paused.current = false)}
    >
      <div className="sun" aria-hidden="true">
        <span className="rays" />
      </div>

      {photos ? (
        <div className="shots">
          {slides.map((s, k) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={`${s.slug}-${s.color}`}
              className={`shot${k === idx ? " on" : ""}`}
              src={s.image}
              alt={k === idx ? `${s.name}, ${s.color}` : ""}
              aria-hidden={k === idx ? undefined : "true"}
              draggable="false"
            />
          ))}
        </div>
      ) : (
        <div className="phones" aria-hidden="true">
          <div className="float f1">
            <div className="pop" key={`a${idx}`}>
              <PhoneArt kind="iphone" pro={pro} hex={a.hex} />
            </div>
          </div>
          <div className="float f2">
            <div className="pop" key={`b${idx}`}>
              <PhoneArt kind="iphone" hex={b.hex} />
            </div>
          </div>
        </div>
      )}

      {tag && (
        <Link className="price-tag" href={`/produit/${tag.slug}`} key={`${tag.slug}-${tag.color}`}>
          <b>{tag.name}</b>
          <small>à partir de</small>
          <strong>{tag.price}</strong>
        </Link>
      )}

      <div className="hero-colors" role="group" aria-label={photos ? "Choisir un iPhone" : "Changer la couleur de l'iPhone"}>
        <span className="hero-color-name" aria-live="polite">{photos ? a.color : a.name}</span>
        <div className="hero-dots">
          {list.map((c, k) => (
            <button
              key={`${c.slug || ""}${c.color || c.name}`}
              type="button"
              className="hero-dot"
              style={{ background: c.hex }}
              aria-label={photos ? `${c.name}, ${c.color}` : c.name}
              aria-pressed={k === idx}
              onClick={() => choose(k)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
