"use client";

import { Search } from "lucide-react";
import Link from "next/link";
import { useId, useState } from "react";
import { menu } from "@/config/navigation";
import { families, matches, products } from "@/content/products";
import { useSearchCount } from "@/lib/track";

const pages = menu.flatMap(({ label, href, children }) => children ?? [{ label, href, note: "" }]);

/** Finds products and pages as you type. Enter opens the first result. In the menu and on the 404 page. */
export function QuickSearch({ onPick }: { onPick?: () => void }) {
  const id = useId();
  const [query, setQuery] = useState("");
  const words = query.trim();
  const found = words.length < 2 ? [] : [
    ...products.filter((product) => matches(product, words)).map(({ id, name, cas, family }) => ({ href: `/products/${id}`, label: name, note: family === "steroids-under-development" ? families[family].short : `CAS ${cas}` })),
    ...pages.filter(({ label, note }) => `${label} ${note}`.toLowerCase().includes(words.toLowerCase())).map(({ href, label }) => ({ href, label, note: "Page" })),
  ].slice(0, 5);
  useSearchCount(words, found.length);

  return (
    <form
      role="search"
      action="/products"
      onSubmit={(event) => {
        event.preventDefault();
        event.currentTarget.querySelector<HTMLAnchorElement>("a")?.click();
      }}
    >
      <label htmlFor={id} className="font-semibold">
        Search a product, CAS number or page
      </label>
      <div className="relative">
        <input id={id} type="search" value={query} onChange={(event) => setQuery(event.target.value)} maxLength={60} autoComplete="off" enterKeyHint="search" className="field rounded-full! pl-12!" />
        <Search className="pointer-events-none absolute bottom-4 left-4.5 size-5 text-muted" aria-hidden />
      </div>
      <div role="status">
        {found.length > 0 && (
          <ul className="mt-2">
            {found.map(({ href, label, note }) => (
              <li key={href}>
                <Link href={href} onClick={onPick} className="flex min-h-12 flex-wrap items-center justify-between gap-x-4 border-b border-steel py-2 hover:text-action">
                  <span className="font-semibold">{label}</span>
                  <span className="small tabular-nums text-muted">{note}</span>
                </Link>
              </li>
            ))}
          </ul>
        )}
        {words.length > 1 && !found.length && (
          <p className="mt-3 text-muted">
            Nothing here matches &ldquo;{words}&rdquo;.{" "}
            <Link href={`/contact?product=${encodeURIComponent(words)}`} onClick={onPick} className="link text-ink">
              Ask us about it
            </Link>
          </p>
        )}
      </div>
    </form>
  );
}
