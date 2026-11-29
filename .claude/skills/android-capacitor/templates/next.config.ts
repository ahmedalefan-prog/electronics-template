import type { NextConfig } from "next";

// Static export: the same build serves the web (Vercel) and the Android app (Capacitor).
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  trailingSlash: true,
};

export default nextConfig;
