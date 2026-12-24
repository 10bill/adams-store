"use client";

import { useEffect, useRef } from "react";

// Fait apparaître un bloc quand il entre à l'écran. Sans JavaScript, ou si le visiteur a demandé
// moins d'animations, le contenu est simplement affiché. `stagger` fait arriver les enfants un par un.
export default function Reveal({ children, className = "", stagger = false, from = "up", as: Tag = "div", ...rest }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight * 0.85) return; // déjà visible : pas d'animation
    el.setAttribute("data-rv", "hide");
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.setAttribute("data-rv", "in");
          io.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <Tag ref={ref} className={className} data-from={from} data-stagger={stagger ? "" : undefined} {...rest}>
      {children}
    </Tag>
  );
}
