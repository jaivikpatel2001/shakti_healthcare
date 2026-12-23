import type { Metadata } from "next";
import { OfflineStatus } from "@/components/pwa/OfflineStatus";

export const metadata: Metadata = { title: "Offline", robots: { index: false }, alternates: { canonical: null } };

/** Shown by public/sw.js when a page is not stored. `data-lost` trims the header to the logo, because the menu would lead nowhere. */
export default function Offline() {
  return (
    <section data-lost className="min-h-svh bg-warm pb-24 pt-[calc(var(--header)+3rem)]">
      <div className="wrap">
        <OfflineStatus />
      </div>
    </section>
  );
}
