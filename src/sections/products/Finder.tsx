"use client";

import { Search } from "lucide-react";
import Link from "next/link";
import { useId, useState } from "react";
import { categories } from "@/content/catalogue";
import { matches } from "@/lib/search";
import { useSearchCount } from "@/lib/track";

export function Finder() {
  const id = useId();
  const [query, setQuery] = useState("");
  const groups = categories
    .map((category) => ({ ...category, products: category.products.filter((product) => matches(product, query)) }))
    .filter((category) => category.products.length);
  const count = groups.reduce((sum, group) => sum + group.products.length, 0);
  useSearchCount(query, count);

  return (
    <div>
      <label htmlFor={id} className="block font-semibold">
        Name, CAS number or use
      </label>
      <div className="relative mt-2 max-w-2xl">
        <Search className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-muted" aria-hidden />
        <input
          id={id}
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          autoComplete="off"
          className="lead h-16 w-full rounded border border-control bg-paper pl-12 pr-4"
        />
      </div>
      <p role="status" className="mt-3 text-muted">
        {count === 1 ? "1 product" : `${count} products`}
      </p>

      {groups.map((group) => (
        <section key={group.id} className="mt-10 grid gap-x-8 gap-y-4 border-t border-rule pt-6 lg:grid-cols-12">
          <h3 className="subhead lg:col-span-4">
            <Link href={`/products/${group.id}`} className="inline-block py-1 transition-colors hover:text-action">
              {group.name}
            </Link>
          </h3>
          <ul className="grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:col-span-8 xl:grid-cols-3">
            {group.products.map((product) => (
              <li key={product.id} data-cursor="explore" className="group relative">
                <Link href={`/products/${group.id}/${product.id}`} className="link inline-block py-1 font-semibold after:absolute after:inset-0 group-hover:text-action">
                  {product.name}
                </Link>
                <p className="tabular-nums text-muted">CAS {product.cas}</p>
              </li>
            ))}
          </ul>
        </section>
      ))}

      {!count && (
        <div className="mt-8 max-w-xl">
          <p className="lead">No product here matches &ldquo;{query}&rdquo;.</p>
          <p className="mt-2 text-muted">Send us the name or CAS number and we will tell you whether we can supply it.</p>
          <Link href={`/contact?product=${encodeURIComponent(query)}`} className="btn btn-primary mt-6">
            Ask about this product
          </Link>
        </div>
      )}
    </div>
  );
}
