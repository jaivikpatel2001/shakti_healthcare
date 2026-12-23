import { existsSync, readdirSync } from "node:fs";
import type { NextConfig } from "next";
import { searchable } from "./src/config/site";

/** The company's own photographs, by name: { floor: "/images/photos/floor.jpg" }. They take the place of the stand-ins in src/content/photos.ts. */
const folder = "public/images/photos";
const ownPhotos = Object.fromEntries(
  (existsSync(folder) ? readdirSync(folder) : [])
    .filter((file) => /\.(avif|webp|jpe?g|png)$/.test(file))
    .sort((a, b) => Number(b.includes(".draft.")) - Number(a.includes(".draft."))) // A real photo comes last, so it wins over a draft.
    .map((file) => [file.split(".")[0], `/images/photos/${file}`]),
);

const nextConfig: NextConfig = {
  env: { OWN_PHOTOS: JSON.stringify(ownPhotos) },
  poweredByHeader: false,
  cacheComponents: true,
  partialPrefetching: true,
  // The 404 page: src/app/global-not-found.tsx.
  experimental: { globalNotFound: true },
  images: {
    // Stand-in photographs only. Remove this entry when the company's own photos replace them.
    remotePatterns: [{ protocol: "https", hostname: "images.unsplash.com", pathname: "/photo-*" }],
  },
  headers: async () => [
    {
      source: "/:path*",
      headers: [
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        // No other website may show this one inside a frame.
        { key: "Content-Security-Policy", value: "frame-ancestors 'self'; base-uri 'self'; object-src 'none'" },
        ...(searchable ? [] : [{ key: "X-Robots-Tag", value: "noindex, nofollow" }]),
      ],
    },
    // Browsers must always look for a new worker, or an old release could stay on a visitor's device: docs/pwa.md.
    {
      source: "/sw.js",
      headers: [
        { key: "Content-Type", value: "application/javascript; charset=utf-8" },
        { key: "Cache-Control", value: "no-cache, no-store, must-revalidate" },
        { key: "Content-Security-Policy", value: "default-src 'self'; script-src 'self'" },
      ],
    },
  ],
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
