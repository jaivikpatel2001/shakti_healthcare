import type { Metadata } from "next";
import { OfflineStatus } from "@/components/pwa/OfflineStatus";

export const metadata: Metadata = { title: "Offline", robots: { index: false }, alternates: { canonical: null } };

/** Shown by public/sw.js when a page is not stored. `data-offline` hides the menus, because they would lead nowhere. */
export default function Offline() {
  return (
    <section data-offline>
      <div className="wrap min-h-svh pb-24 pt-[calc(var(--bar)+4rem)]">
        <OfflineStatus />
      </div>
    </section>
  );
}
