import { NextResponse, type NextRequest } from "next/server";
import { paths } from "@/lib/paths";

export const config = { matcher: ["/products/:path*", "/insights/:path*"] };

const known = new Set(paths);

/**
 * A page that has started to stream has already answered "200 OK", so an unknown product would look real to a search engine.
 * This checks the address first and sends unknown ones to the 404 page, with a real 404 status.
 */
export function proxy(request: NextRequest) {
  return known.has(request.nextUrl.pathname) ? NextResponse.next() : NextResponse.rewrite(new URL("/_not-found", request.url), { status: 404 });
}
