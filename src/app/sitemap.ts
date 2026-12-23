import type { MetadataRoute } from "next";
import { site } from "@/config/site";
import { isPageEnabled } from "@/lib/pages";
import { paths } from "@/lib/paths";

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.filter((path) => isPageEnabled(path)).map((path) => ({ url: site.url + (path === "/" ? "" : path) }));
}
