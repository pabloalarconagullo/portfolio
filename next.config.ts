import type { NextConfig } from "next";
import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  // Webs de ejemplo para negocios: HTML estático en public/ejemplos/<sector>/index.html.
  async rewrites() {
    return [{ source: "/ejemplos/:sector(bar|taller|fisio|peluqueria)", destination: "/ejemplos/:sector/index.html" }];
  },
};

export default nextConfig;

// Permite usar los bindings de Cloudflare (getCloudflareContext) durante `next dev`.
initOpenNextCloudflareForDev();
