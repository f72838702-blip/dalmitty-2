"use client";

import { useEffect } from "react";

/**
 * Révèle en douceur les éléments portant la classe `.reveal` quand ils
 * entrent dans le viewport (IntersectionObserver).
 *
 * Le hook pose la classe `rv` sur <html> : tant qu'elle n'est pas posée,
 * `.reveal` reste invisible-transparent au CSS, donc le contenu reste
 * affiché même sans JavaScript (SEO / no-JS safe).
 *
 * Les éléments placés au-dessus de la ligne de flottaison sont révélés
 * immédiatement (sans attendre le premier scroll).
 */
export function useReveal() {
  useEffect(() => {
    const root = document.documentElement;
    root.classList.add("rv");

    const els = Array.from(root.querySelectorAll<HTMLElement>(".reveal"));
    if (!els.length) return;

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" },
    );

    for (const el of els) {
      const top = el.getBoundingClientRect().top;
      if (top < window.innerHeight * 0.9) {
        el.classList.add("is-visible"); // déjà visible au chargement
      } else {
        io.observe(el);
      }
    }

    return () => io.disconnect();
  }, []);
}
