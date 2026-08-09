import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Transpile les packages WebGL/3D qui livrent de l'ESM non transpilé.
  // Top-level dans Next 16 (pas sous experimental). Ne pas les mettre aussi
  // dans serverExternalPackages (ce sont des libs navigateur, pas Node-only).
  transpilePackages: [
    "three",
    "@react-three/fiber",
    "@react-three/drei",
    "@react-three/postprocessing",
    "@shadergradient/react",
    "three-stdlib",
    "camera-controls",
  ],
};

export default nextConfig;