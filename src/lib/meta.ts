import type { Metadata } from "next";
import { site } from "@/config/site";
import { isPageEnabled } from "./pages";

/** The picture shown when a page is shared: the powder range with the logo. */
export const shareImages = [{ url: "/images/home/share/share-card.jpg", width: 1200, height: 630, alt: `${site.name} logo above a ridge of white powder` }];

/** Search results show about 160 characters, so a longer text ends at its last whole sentence that fits. */
function fit(text: string) {
  if (text.length <= 160) return text;
  const start = text.slice(0, 160);
  const end = start.lastIndexOf(". ");
  return end > 70 ? start.slice(0, end + 1) : `${start.slice(0, start.lastIndexOf(" ", 157))}...`;
}

/**
 * Search and sharing details for one page. A page's openGraph replaces the layout's, so it is written out in full.
 * A closed page says only that it is coming, and asks search engines to leave it out.
 */
export function pageMeta(title: string, text: string, path: string): Metadata {
  if (!isPageEnabled(path)) return { title: "Coming soon", robots: { index: false, follow: false }, alternates: { canonical: null } };
  const description = fit(text);
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", siteName: site.name, title, description, url: path, images: shareImages },
  };
}
