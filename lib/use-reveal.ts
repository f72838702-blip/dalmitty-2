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
      { threshold: 0, rootMargin: "0px 0px 25% 0px" },
    );

    const revealIfOnScreen = (el: HTMLElement) => {
      if (!el.classList.contains("is-visible")) {
        if (el.getBoundingClientRect().top < window.innerHeight * 0.98) {
          el.classList.add("is-visible"); // déjà visible au chargement
          io.unobserve(el);
        } else {
          io.observe(el);
        }
      }
    };

    for (const el of els) {
      revealIfOnScreen(el);
    }

    // Filet de sécurité : un scroll rapide (ancre, molette, scroll programmatique)
    // peut franchir un élément entre deux callbacks de l'observer — on balaye
    // donc au scroll : tout .reveal déjà monté dans le viewport devient visible.
    const sweep = () => {
      for (const el of els) {
        if (!el.classList.contains("is-visible") && el.getBoundingClientRect().top < window.innerHeight) {
          el.classList.add("is-visible");
          io.unobserve(el);
        }
      }
    };
    window.addEventListener("scroll", sweep, { passive: true });
    const onResize = () => sweep();
    window.addEventListener("resize", onResize, { passive: true });

    return () => {
      io.disconnect();
      window.removeEventListener("scroll", sweep);
      window.removeEventListener("resize", onResize);
    };
  }, []);
}
