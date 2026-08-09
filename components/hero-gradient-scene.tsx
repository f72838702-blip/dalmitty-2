"use client";

/**
 * Scène ShaderGradient (canvas WebGL) — chargée dynamiquement avec
 * `ssr:false` depuis `hero-gradient.tsx` pour éviter tout accès WebGL pendant
 * le rendu serveur. Importée uniquement quand WebGL est autorisé.
 */

import { ShaderGradientCanvas, ShaderGradient } from "@shadergradient/react";

import { heroGradient } from "@/data/portfolio";

export default function HeroGradientScene() {
  return (
    <div className="absolute inset-0 -z-10 overflow-hidden">
      <ShaderGradientCanvas
        style={{ position: "absolute", inset: 0 }}
        pointerEvents="none"
        pixelDensity={1.5}
        fov={45}
      >
        <ShaderGradient
          control="props"
          type={heroGradient.type}
          animate="on"
          color1={heroGradient.color1}
          color2={heroGradient.color2}
          color3={heroGradient.color3}
          uSpeed={heroGradient.uSpeed}
          uStrength={heroGradient.uStrength}
          uFrequency={heroGradient.uFrequency}
          cPolarAngle={heroGradient.cPolarAngle}
          cDistance={heroGradient.cDistance}
          lightType={heroGradient.lightType}
          brightness={1.2}
          grain={heroGradient.grain ? "on" : "off"}
          wireframe={false}
        />
      </ShaderGradientCanvas>
      {/* Voile pour garantir la lisibilité du texte par-dessus. */}
      <div className="absolute inset-0 bg-white/30 dark:bg-slate-950/40" />
    </div>
  );
}