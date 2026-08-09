"use client";

import * as React from "react";

/**
 * Détermine si un canvas WebGL peut/ doit être monté, en appliquant les
 * règles de performance du rapport :
 *  - largeur d'écran ≥ 768px (sinon fallback CSS sur mobile),
 *  - WebGL effectivement supporté par le navigateur,
 *  - absence de `prefers-reduced-motion`.
 *
 * Renvoie `false` jusqu'au montage côté client (évite les mismatches SSR).
 */
export function useWebGLEnabled(minWidth = 768): boolean {
  const [enabled, setEnabled] = React.useState(false);

  React.useEffect(() => {
    const check = () => {
      const isWide = window.innerWidth >= minWidth;
      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      const webgl = hasWebGLSupport();
      setEnabled(isWide && !reduced && webgl);
    };

    check();

    let resizeTimer: ReturnType<typeof setTimeout> | undefined;
    const onResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(check, 150);
    };

    window.addEventListener("resize", onResize);
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    mq.addEventListener?.("change", check);

    return () => {
      window.removeEventListener("resize", onResize);
      mq.removeEventListener?.("change", check);
      clearTimeout(resizeTimer);
    };
  }, [minWidth]);

  return enabled;
}

/** Détecte le support WebGL via un canvas de test (sans l'ajouter au DOM). */
function hasWebGLSupport(): boolean {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      canvas.getContext("webgl2") ?? canvas.getContext("webgl")
    );
  } catch {
    return false;
  }
}

export default useWebGLEnabled;