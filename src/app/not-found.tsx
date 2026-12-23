import type { Metadata } from "next";
import Link from "next/link";
import { LostAtom, QuickSearch } from "@/components/feedback/NotFoundParts";
import { isPageEnabled } from "@/lib/pages";

const products = isPageEnabled("/products");

export const metadata: Metadata = { title: "Page not found" };

/** `data-lost` trims the header to the logo and the theme switch: see globals.css. */
export default function NotFound() {
  return (
    <section data-lost className="grid min-h-svh items-center bg-warm pb-16 pt-(--header)">
      <div className="wrap grid gap-x-12 gap-y-8 lg:grid-cols-12 lg:items-center">
        <div className="lg:order-last lg:col-span-7">
          <LostAtom />
        </div>
        <div className="lg:col-span-5">
          <h1 className="title">This page does not exist.</h1>
          <p className="lead mt-4 max-w-md text-muted">The address may have changed, or it may have been mistyped.</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/" className="btn btn-primary">
              Back to home
            </Link>
            {products && (
              <Link href="/products" className="btn btn-line">
                Explore products
              </Link>
            )}
          </div>
          {products && (
            <div className="mt-10 max-w-md">
              <QuickSearch />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
