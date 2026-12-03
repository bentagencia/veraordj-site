import type { NextConfig } from "next";

// Export estático: o site roda em qualquer CDN (Vercel, Netlify, GitHub Pages).
// Quando a Loja entrar com checkout/API, removemos "output: export" e seguimos na Vercel.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: false,
  images: { unoptimized: true },
};

export default nextConfig;
