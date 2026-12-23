import type { MetadataRoute } from "next";
import { environment } from "@/config/environment";
import { site } from "@/config/site";

/**
 * Staging is closed to every robot. The live website is open to them even before its launch: they have to read a page to find the
 * "noindex" on it (site.ts, proxy.ts), and a message that shares the address needs its preview.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", ...(environment.name === "production" ? { allow: "/" } : { disallow: "/" }) },
    sitemap: `${site.url}/sitemap.xml`,
  };
}
