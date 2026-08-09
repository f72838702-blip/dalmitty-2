"use client";

/**
 * Scène 3D R3F (canvas WebGL) — chargée dynamiquement avec `ssr:false` et
 * lazy-mountée quand la section entre dans le viewport (voir showcase-3d.tsx).
 *
 * Thème commerce : un emblème de verre doré central (la « valeur ») entouré de
 * paquets flottants (les marchandises) en métal doré, poussière d'or (Sparkles),
 * éclairage chaud navy/or/émeraude et post-traitement Bloom.
 *
 * Pas de useLoader/Text ni d'Environment HDR → pas de fetch réseau, robuste
 * hors-ligne et compatible StrictMode. Perf respectée : dpr ≤ 1.5, max 2 canvas.
 */

import * as React from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  Box,
  Float,
  Icosahedron,
  MeshTransmissionMaterial,
  OrbitControls,
  Sparkles,
} from "@react-three/drei";
import { EffectComposer, Bloom } from "@react-three/postprocessing";
import * as THREE from "three";

/* -------------------------------------------------------------------------- */
/*  Emblème central : icosahèdre de verre doré (la « valeur »)                  */
/* -------------------------------------------------------------------------- */

function GlassEmblem() {
  const ref = React.useRef<THREE.Mesh>(null);

  useFrame((_state, delta) => {
    if (ref.current) {
      ref.current.rotation.y += delta * 0.25;
      ref.current.rotation.x += delta * 0.06;
    }
  });

  return (
    <Float speed={1.4} rotationIntensity={0.4} floatIntensity={0.9}>
      <Icosahedron ref={ref} args={[1.15, 1]}>
        <MeshTransmissionMaterial
          transmission={1}
          thickness={0.6}
          roughness={0}
          ior={1.5}
          chromaticAberration={0.06}
          distortion={0.3}
          distortionScale={0.3}
          temporalDistortion={0.1}
          color="#fde68a"
        />
      </Icosahedron>
    </Float>
  );
}

/* -------------------------------------------------------------------------- */
/*  Paquets flottants : cubes dorés métalliques (les « marchandises »)         */
/* -------------------------------------------------------------------------- */

interface PackageProps {
  position: [number, number, number];
  scale?: number;
  speed?: number;
}

function GoldPackage({ position, scale = 0.42, speed = 1.2 }: PackageProps) {
  const ref = React.useRef<THREE.Mesh>(null);

  useFrame((_state, delta) => {
    if (ref.current) {
      ref.current.rotation.x += delta * 0.3;
      ref.current.rotation.y += delta * 0.4;
    }
  });

  return (
    <Float speed={speed} rotationIntensity={0.6} floatIntensity={1.4}>
      <Box
        ref={ref}
        args={[1, 1, 1]}
        position={position}
        scale={scale}
        castShadow={false}
      >
        <meshStandardMaterial
          color="#d97706"
          metalness={0.95}
          roughness={0.22}
          envMapIntensity={1}
        />
      </Box>
    </Float>
  );
}

/* -------------------------------------------------------------------------- */
/*  Scène                                                                        */
/* -------------------------------------------------------------------------- */

const PACKAGES: PackageProps[] = [
  { position: [-2.4, 0.9, -0.5], scale: 0.42, speed: 1.1 },
  { position: [2.5, -0.6, -0.8], scale: 0.5, speed: 1.4 },
  { position: [-2.1, -1.1, 0.6], scale: 0.34, speed: 1.0 },
  { position: [2.2, 1.2, 0.4], scale: 0.36, speed: 1.3 },
  { position: [0.2, 1.7, -1.2], scale: 0.3, speed: 1.6 },
  { position: [-0.4, -1.8, 0.2], scale: 0.32, speed: 1.2 },
];

export default function Showcase3DScene() {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 5], fov: 45 }}
      gl={{ antialias: true, alpha: true }}
      style={{ width: "100%", height: "100%" }}
    >
      {/* Éclairage 3D chaud (pas d'Environment HDR réseau). */}
      <ambientLight intensity={0.55} />
      <directionalLight position={[5, 6, 5]} intensity={1.5} color="#fff7e6" />
      <pointLight position={[-4, -2, -4]} intensity={2.4} color="#0b1220" />
      <pointLight position={[4, 3, 2]} intensity={2.2} color="#d97706" />
      <pointLight position={[0, -3, 3]} intensity={1.6} color="#059669" />

      <GlassEmblem />
      {PACKAGES.map((p, i) => (
        <GoldPackage key={i} {...p} />
      ))}

      {/* Poussière d'or autour de la scène. */}
      <Sparkles count={160} scale={9} size={2.8} speed={0.45} color="#fcd34d" />

      <OrbitControls
        autoRotate
        autoRotateSpeed={0.6}
        enableZoom={false}
        enablePan={false}
        enableDamping
      />

      <EffectComposer>
        <Bloom
          intensity={0.75}
          luminanceThreshold={0.2}
          luminanceSmoothing={0.9}
          mipmapBlur
        />
      </EffectComposer>
    </Canvas>
  );
}