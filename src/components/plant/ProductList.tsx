"use client";

import { useState } from "react";
import { families, matches, products, type Family } from "@/content/products";
import { useSearchCount } from "@/lib/track";
import { DrumLabel } from "./DrumLabel";

/** All materials on one sheet, narrowed by family and by what is typed. */
export function ProductList() {
  const [family, setFamily] = useState<Family | "all">("all");
  const [query, setQuery] = useState("");
  const found = products.filter((product) => (family === "all" || product.family === family) && matches(product, query));
  useSearchCount(query, found.length);

  return (
    <>
      <div className="grid items-end gap-x-10 gap-y-6 lg:grid-cols-[1fr_22rem]">
        <fieldset>
          <legend className="font-semibold">Family</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {(["all", ...Object.keys(families)] as (Family | "all")[]).map((id) => (
              <label key={id} className="flex min-h-12 cursor-pointer items-center rounded-full border border-control px-5 font-medium has-checked:border-action has-checked:bg-action has-checked:text-on-action has-focus-visible:outline-3 has-focus-visible:outline-offset-3 has-focus-visible:outline-action">
                <input type="radio" name="family" className="sr-only" checked={family === id} onChange={() => setFamily(id)} />
                {id === "all" ? "All" : families[id].name}
              </label>
            ))}
          </div>
        </fieldset>
        <label className="block">
          <span className="font-semibold">Name, use or CAS number</span>
          <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} maxLength={60} className="field" />
        </label>
      </div>
      <p role="status" className="mb-5 mt-8 text-muted">
        {found.length === 1 ? "1 material" : `${found.length} materials`}
      </p>
      {found.length ? (
        <ul className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {found.map((product) => (
            <li key={product.id} className="*:h-full">
              <DrumLabel product={product} />
            </li>
          ))}
        </ul>
      ) : (
        <div className="card p-8">
          <p className="subhead">Nothing here matches that.</p>
          <p className="mt-2 max-w-xl text-muted">Check the spelling, or search by CAS number. If you need a material we do not list, tell us about it: it may suit our equipment.</p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setFamily("all");
            }}
            className="btn btn-line mt-6"
          >
            Show all materials
          </button>
        </div>
      )}
    </>
  );
}
