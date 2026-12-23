import type { MetadataRoute } from "next";
import { site } from "@/config/site";
import { isPageEnabled } from "@/lib/pages";
import { BAR } from "@/lib/theme";

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: site.name,
    short_name: site.name,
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
      { name: "Products", url: "/products" },
      { name: "Product catalogue", url: "/product-catalogue" },
      { name: "Plan an audit", url: "/compliance#audit" },
      { name: "Contact", url: "/contact" },
    ].filter(({ url }) => isPageEnabled(url)),
  };
}
