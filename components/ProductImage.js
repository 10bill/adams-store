"use client";

import { useEffect, useRef, useState } from "react";
import PhoneArt from "@/components/PhoneArt";

// Affiche la photo du produit. Si le fichier n'existe pas encore, affiche un dessin à la place.
export default function ProductImage({ src, alt, art }) {
  const [failed, setFailed] = useState(!src);
  const ref = useRef(null);

  useEffect(() => {
    setFailed(!src);
  }, [src]);

  // Cas où l'image a déjà échoué avant que React soit prêt.
  useEffect(() => {
    const el = ref.current;
    if (el && el.complete && el.naturalWidth === 0) setFailed(true);
  }, [src]);

  if (failed) return <PhoneArt {...art} />;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img ref={ref} src={src} alt={alt} className="product-img" loading="lazy" decoding="async" onError={() => setFailed(true)} />
  );
}
