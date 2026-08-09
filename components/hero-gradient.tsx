"use client";

import * as React from "react";
import dynamic from "next/dynamic";

import { heroGradient } from "@/data/portfolio";
import { useWebGLEnabled } from "@/lib/use-webgl";

/**
 * Arrière-plan du Hero : gradient 3D animé (ShaderGradient) sur desktop avec
 * WebGL, sinon fallback CSS dégradé animé.
 *
 * La scène WebGL est importée dynamiquement avec `ssr:false` (interdit en
 * composant serveur) afin de ne jamais toucher à WebGL pendant le SSR et de
 * code-splitter three.js hors du bundle initial serveur.
 */
const HeroGradientScene = dynamic(() => import("./hero-gradient-scene"), {
  ssr: false,
  loading: () => null,
});

export function HeroGradient() {
  const enabled = useWebGLEnabled();

  if (!enabled) {
    return (
      <div
        className="absolute inset-0 -z-10 animate-gradient-fallback bg-[length:200%_200%]"
        style={{
          backgroundImage: `linear-gradient(120deg, ${heroGradient.color1}, ${heroGradient.color2}, ${heroGradient.color3})`,
        }}
        aria-hidden="true"
      />
    );
  }

  return <HeroGradientScene />;
}

export default HeroGradient;