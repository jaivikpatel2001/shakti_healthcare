import type { MetadataRoute } from "next";
import { searchable, site } from "@/config/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", ...(searchable ? { allow: "/" } : { disallow: "/" }) },
    sitemap: `${site.url}/sitemap.xml`,
  };
}
