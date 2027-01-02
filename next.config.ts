import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Fully static export: pages are emitted as plain HTML/RSC files and served
  // from Vercel's static CDN instead of the ISR prerender cache (no ISR reads).
  output: "export",
  images: { unoptimized: true },
  experimental: {
    // The root layout lives under the dynamic [lang] segment, so unmatched
    // URLs (404) are handled by app/global-not-found.tsx.
    globalNotFound: true,
  },
};

export default nextConfig;
