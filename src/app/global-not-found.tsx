import type { Metadata } from "next";
import { site } from "@/config/site";
import SiteLayout, { metadata as shared } from "./(site)/layout";
import NotFound from "./(site)/not-found";

/** Every address that is no page: proxy.ts sends them here. The website and the launch page have a layout each, so this one says which to use. */
export const metadata: Metadata = { ...shared, title: `Page not found | ${site.name}`, alternates: undefined, robots: { index: false } };

export default function GlobalNotFound() {
  return (
    <SiteLayout>
      <NotFound />
    </SiteLayout>
  );
}
