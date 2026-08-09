"use client";

import * as React from "react";

import { profile } from "@/data/portfolio";

/**
 * Monogramme "logo liquide".
 *
 * Deux modes :
 *  1. Asset réel (recommandé) : déposez un export Liquid Logo en
 *     `public/liquid-logo.mp4` (clonez github.com/collidingScopes/liquid-logo,
 *     uploadez le monogramme PNG, exportez en MP4 via la touche V). Le composant
 *     affiche alors la vidéo du monogramme liquide métallique.
 *  2. Fallback CSS (par défaut, tant que l'asset n'existe pas) : effet "métal
 *     liquide" via la classe `.liquid-metal` (dégradé animé sur le texte).
 *
 * `prefers-reduced-motion` désactive l'animation (texte simple).
 *
 * Props :
 *  - `size` : taille de rendu (px) du monogramme.
 *  - `as` : balise sémantique ("span" par défaut, "h1" pour le Hero).
 */

interface LiquidLogoProps {
  size?: number;
  as?: "span" | "h1";
  className?: string;
}

export function LiquidLogo({
  size = 40,
  as = "span",
  className = "",
}: LiquidLogoProps) {
  const [reduced, setReduced] = React.useState(false);
  const [hasVideo, setHasVideo] = React.useState(false);

  React.useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener?.("change", onChange);
    return () => mq.removeEventListener?.("change", onChange);
  }, []);

  // Tente de détecter l'asset vidéo (HEAD request légère).
  React.useEffect(() => {
    let active = true;
    fetch("/liquid-logo.mp4", { method: "HEAD" })
      .then((r) => active && setHasVideo(r.ok))
      .catch(() => active && setHasVideo(false));
    return () => {
      active = false;
    };
  }, []);

  const Tag = as;
  const monogram = profile.monogram || profile.name;
  const fontStyle: React.CSSProperties = {
    fontSize: size,
    lineHeight: 1,
    fontWeight: 800,
    letterSpacing: "0.02em",
  };

  // Mode 1 : vidéo Liquid Logo (asset réel).
  if (hasVideo && !reduced) {
    return (
      <span
        className={`inline-flex items-center justify-center overflow-hidden ${className}`}
        style={{ width: size, height: size }}
        aria-label={profile.name}
      >
        <video
          src="/liquid-logo.mp4"
          autoPlay
          loop
          muted
          playsInline
          aria-hidden="true"
          className="h-full w-full object-contain"
        />
      </span>
    );
  }

  // Mode 2 : fallback CSS métal liquide (ou statique si reduced-motion).
  return (
    <Tag
      className={`${reduced ? "text-slate-900 dark:text-white" : "liquid-metal"} ${className}`}
      style={fontStyle}
      aria-label={profile.name}
    >
      {monogram}
    </Tag>
  );
}

export default LiquidLogo;