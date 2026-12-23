import type { MetadataRoute } from "next";
import { site } from "@/config/site";
import { isPageEnabled } from "@/lib/pages";
import { BAR } from "@/lib/theme";

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: site.name,
    short_name: "Shakti Pharma",
    description: site.description,
    start_url: "/?source=app",
    display: "standalone",
    background_color: BAR.light,
    theme_color: BAR.light,
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/icons/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
    shortcuts: [
      { name: "Search products", url: "/products" },
      { name: "Request documents", url: "/quality#documents" },
      { name: "Contact", url: "/contact" },
    ].filter(({ url }) => isPageEnabled(url)),
  };
}
