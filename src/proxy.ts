import { NextResponse, type NextRequest } from "next/server";
import { isOpen, launch } from "@/config/launch";
import { catalogue } from "@/content/catalogue";
import { isPageEnabled } from "@/lib/pages";
import { paths } from "@/lib/paths";

/** Every address except the files a page is built from. The folders are those in public. */
export const config = { matcher: ["/((?!_next/|images/|audio/|icons/|animations/|data/).*)"] };

const known = new Set([...paths, "/offline", "/launch"]);
/** What a browser or a search engine may read before the opening, besides the launch page itself. The worker (sw.js) only so that browsers which have one can renew it. */
const always = new Set(["/robots.txt", "/sw.js", "/manifest.webmanifest", "/icon.svg", "/apple-icon.png"]);
const FRESH = { "Cache-Control": "private, no-cache, no-store, max-age=0" };

/**
 * Stands before every page. Until the opening, and while the home page is switched off in page-visibility.ts, each address shows the
 * launch page or leads to it, so no page can be read by typing its address. The clock is read for every request, which is what
 * opens the website on time.
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const now = Date.now();
  const open = isOpen(now) && isPageEnabled("/");
  const to = (path: string) => new URL(path, request.url);

  // The countdown asks here for the right time and whether the doors are really open.
  if (pathname === "/launch/clock") return NextResponse.json({ now, open }, { headers: FRESH });

  if (!open) {
    if (always.has(pathname)) return NextResponse.next();
    const headers = { ...FRESH, "X-Robots-Tag": "noindex, nofollow" };
    return pathname === "/" || (pathname === "/launch" && launch.preview) ? NextResponse.rewrite(to("/launch"), { headers }) : NextResponse.redirect(to("/"), { headers });
  }
  if (pathname === "/launch" && !launch.preview) return NextResponse.redirect(to("/"), { headers: FRESH });

  // A page that has started to stream has already answered "200 OK", so an unknown address would look real to a search engine.
  // This checks it first and leads it to an address no page has, which answers with the 404 page and a real 404 status. Files are left to the server.
  // The PDF opens and closes with the page of the catalogue.
  const page = !/\.\w+$/.test(pathname) || (pathname === catalogue.file && !isPageEnabled(catalogue.href));
  return page && !known.has(pathname) ? NextResponse.rewrite(to("/missing"), { status: 404 }) : NextResponse.next();
}
