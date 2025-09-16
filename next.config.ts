import type { NextConfig } from "next";

// next.config.ts
const nextConfig = {
  eslint: { ignoreDuringBuilds: true },      // ESLint hataları build'i durdurmasın
  typescript: { ignoreBuildErrors: true },    // TS tip hataları build'i durdurmasın
};
export default nextConfig;

