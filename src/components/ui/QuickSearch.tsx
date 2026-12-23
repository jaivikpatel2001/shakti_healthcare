"use client";

import { Search } from "lucide-react";
import Link from "next/link";
import { useId, useState } from "react";
import { quickFind } from "@/lib/search";
import { useSearchCount } from "@/lib/track";

/** Product search with results under the field. Enter opens the first one. For the menu and the 404 page. */
export function QuickSearch({ onPick }: { onPick?: () => void }) {
  const id = useId();
  const [query, setQuery] = useState("");
  const found = quickFind(query);
  useSearchCount(query, found.length);

  return (
    <form
      role="search"
      action="/products"
      onSubmit={(event) => {
        event.preventDefault();
        event.currentTarget.querySelector<HTMLAnchorElement>("a")?.click();
      }}
    >
      <label htmlFor={id} className="block font-semibold">
        Search a product or CAS number
      </label>
      <div className="relative mt-2">
        <Search className="pointer-events-none absolute left-3.5 top-1/2 size-5 -translate-y-1/2 text-muted" aria-hidden />
        <input
          id={id}
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          autoComplete="off"
          enterKeyHint="search"
          className="h-12 w-full rounded border border-control bg-paper pl-11 pr-3 text-base"
        />
      </div>
      <div role="status">
        {found.length > 0 && (
          <ul className="mt-2">
            {found.map((product) => (
              <li key={product.id}>
                <Link href={product.href} onClick={onPick} className="flex min-h-11 flex-wrap items-center justify-between gap-x-4 border-b border-rule py-2 hover:text-action">
                  <span className="font-semibold">{product.name}</span>
                  <span className="tabular-nums text-muted">CAS {product.cas}</span>
                </Link>
              </li>
            ))}
          </ul>
        )}
        {query.trim() && !found.length && (
          <p className="mt-3 text-muted">
            Nothing here matches &ldquo;{query}&rdquo;.{" "}
            <Link href={`/contact?product=${encodeURIComponent(query)}`} onClick={onPick} className="link">
              Ask us about it
            </Link>
          </p>
        )}
      </div>
    </form>
  );
}
