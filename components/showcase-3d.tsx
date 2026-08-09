"use client";

import * as React from "react";
import dynamic from "next/dynamic";

import { useWebGLEnabled } from "@/lib/use-webgl";

/**
 * Section « Showcase » 3D interactive (React Three Fiber) — thème commerce.
 *
 * - Ne monte le canvas WebGL que si WebGL est autorisé (≥ 768px, supporté,
 *   pas de reduced-motion) ET que la section est entrée dans le viewport
 *   (IntersectionObserver, threshold 0.1, rootMargin 200px) — lazy loading.
 * - Sinon : fallback CSS (orbe doré dégradé + message).
 *
 * La scène est importée dynamiquement avec `ssr:false` (interdit en composant
 * serveur) pour ne pas toucher à WebGL pendant le SSR et code-splitter three.js.
 */

const Showcase3DScene = dynamic(() => import("./showcase-3d-scene"), {
  ssr: false,
  loading: () => null,
});

export function Showcase() {
  const enabled = useWebGLEnabled();
  const sectionRef = React.useRef<HTMLDivElement>(null);
  const [inView, setInView] = React.useState(false);

  // Lazy mount via IntersectionObserver.
  React.useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    if (typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setInView(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.1, rootMargin: "200px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const showCanvas = enabled && inView;

  return (
    <section
      id="showcase"
      ref={sectionRef}
      aria-labelledby="showcase-title"
      className="mx-auto max-w-6xl scroll-mt-24 px-4 py-16 sm:px-6 lg:px-8"
    >
      <div className="relative h-[460px] w-full overflow-hidden rounded-3xl border border-white/20 sm:h-[560px]">
        {/* Dégradé de fond commerce (sous-couche visible autour du canvas). */}
        <div
          className="absolute inset-0 -z-10"
          style={{
            background:
              "radial-gradient(circle at 30% 30%, #1f2937 0%, #0b1220 55%, #020617 100%)",
          }}
          aria-hidden="true"
        />

        {showCanvas ? (
          <Showcase3DScene />
        ) : (
          // Fallback : orbe doré CSS (mobile / reduced-motion / pas de WebGL).
          <div className="flex h-full w-full flex-col items-center justify-center gap-6">
            <div
              className="h-44 w-44 rounded-full opacity-90 blur-[2px]"
              style={{
                background:
                  "radial-gradient(circle at 32% 28%, #fde68a, #d97706 45%, #78350f 100%)",
                boxShadow: "0 0 90px 24px rgba(217,119,6,0.4)",
              }}
              aria-hidden="true"
            />
            <p className="px-6 text-center text-sm text-amber-200/80">
              Visualisation 3D disponible sur grand écran, sans préférence de
              mouvement réduit.
            </p>
          </div>
        )}

        {/* Titre en overlay (glass) — toujours visible. */}
        <div className="pointer-events-none absolute inset-x-0 top-0 flex justify-center p-6 sm:p-8">
          <div className="glass glass-card glass-gold max-w-xl px-5 py-3 text-center">
            <h2
              id="showcase-title"
              className="text-lg font-bold tracking-tight text-slate-900 dark:text-white sm:text-xl"
            >
              Vos commandes, suivies en temps réel
            </h2>
            <p className="mt-1 text-xs text-slate-600 dark:text-slate-300 sm:text-sm">
              Déplacez la souris pour explorer la scène.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Showcase;