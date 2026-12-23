import type { Metadata } from "next";
import Link from "next/link";
import { REST } from "@/components/scope/engine";
import { Microscope } from "@/components/scope/Microscope";
import { QuickSearch } from "@/components/ui/QuickSearch";
import { isPageEnabled } from "@/lib/pages";

export const metadata: Metadata = { title: "Page not found" };

const view = { ...REST, height: 2600, size: 0.75, dense: 0.95, habit: 3, filter: 0.5 };

/** A slide whose crystals happen to spell the number of the error. The visitor can turn the filter and watch it change colour. */
export default function NotFound() {
  return (
    <section data-lost>
      <Microscope word="404" view={view} still="/images/scope/404.webp" label="Crystals under a microscope that spell 404" className="lost">
        <div className="grid gap-x-16 gap-y-7 xl:grid-cols-2">
          <div>
            <h1 className="title">There is nothing on this slide.</h1>
            <p className="mt-3 max-w-md text-muted">The page you asked for has moved, or the address has a mistake in it.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/" className="btn btn-primary">
                Back to home
              </Link>
              {isPageEnabled("/products") && (
                <Link href="/products" className="btn btn-line">
                  See all materials
                </Link>
              )}
            </div>
          </div>
          {isPageEnabled("/products") && (
            <div className="max-w-md self-end">
              <QuickSearch />
            </div>
          )}
        </div>
      </Microscope>
    </section>
  );
}
