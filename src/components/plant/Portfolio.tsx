"use client";

import Link from "next/link";
import { useState } from "react";
import { covers } from "@/content/photos";
import { families, inFamily, matches, meets, products, standards, type Family, type Standard } from "@/content/products";
import { Photo } from "@/components/ui/Photo";
import { useSearchCount } from "@/lib/track";
import { ProductLabel } from "./ProductLabel";

/** So many products of a group are shown before the visitor asks for the rest. */
const FIRST = 14;

/** Every product in its group, narrowed by what is typed and by pharmacopoeia. The groups keep their place, so the links above still lead to them. */
export function Portfolio() {
  const [query, setQuery] = useState("");
  const [standard, setStandard] = useState<Standard | "any">("any");
  const [open, setOpen] = useState<Family[]>([]);
  const fits = products.filter((product) => matches(product, query) && (standard === "any" || meets(product, standard)));
  const narrowed = fits.length < products.length;
  useSearchCount(query, fits.length);

  return (
    <>
      <section id="list" className="wrap pb-4 pt-[clamp(3rem,6vw,5rem)]">
        <h2 className="sr-only">Find a product</h2>
        <div className="grid items-end gap-x-10 gap-y-6 lg:grid-cols-[22rem_1fr]">
          <label className="block">
            <span className="font-semibold">Name or CAS number</span>
            <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} maxLength={60} className="field" />
          </label>
          <fieldset>
            <legend className="font-semibold">Pharmacopoeia</legend>
            <div className="mt-2 flex flex-wrap gap-2">
              {(["any", ...Object.keys(standards)] as (Standard | "any")[]).map((id) => (
                <label key={id} title={id === "any" ? undefined : standards[id]} className="flex min-h-12 cursor-pointer items-center rounded-full border border-control px-5 font-medium has-checked:border-action has-checked:bg-action has-checked:text-on-action has-focus-visible:outline-3 has-focus-visible:outline-offset-3 has-focus-visible:outline-action">
                  <input type="radio" name="standard" className="sr-only" checked={standard === id} onChange={() => setStandard(id)} />
                  <span aria-hidden={id !== "any"}>{id === "any" ? "Any" : id}</span>
                  {id !== "any" && <span className="sr-only">{standards[id]}</span>}
                </label>
              ))}
            </div>
          </fieldset>
        </div>
        <div role="status" className="mt-6 min-h-12 text-muted">
          {narrowed && (
            <>
              {fits.length === 1 ? "1 product fits. " : `${fits.length} of ${products.length} products fit. `}
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setStandard("any");
                }}
                className="link py-2 font-semibold text-action"
              >
                Show all
              </button>
              {!fits.length && (
                <span className="block">
                  Check the spelling, or{" "}
                  <Link href={`/contact?product=${encodeURIComponent(query)}`} className="link text-ink">
                    ask us about it
                  </Link>
                  .
                </span>
              )}
            </>
          )}
        </div>
      </section>

      {(Object.keys(families) as Family[]).map((family) => {
        const { name, text } = families[family];
        const all = inFamily(family).length;
        const found = fits.filter((product) => product.family === family);
        const whole = narrowed || open.includes(family);
        return (
          <section key={family} id={family} className={`portfolio-${family} ${family === "steroids-under-development" ? "bg-panel" : ""}`}>
            <div className="wrap section grid gap-x-16 gap-y-10 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <div className="lg:sticky lg:top-[calc(var(--bar)+5.5rem)]">
                  <Photo photo={covers[family]} sizes="(min-width: 64rem) 30vw, 90vw" className="mb-8 aspect-16/10 rounded-br-[5rem]" />
                  <h2 className="title text-[clamp(1.875rem,1.4rem+1.4vw,2.75rem)]!">
                    <Link href={`/products/family/${family}`} className="hover:text-action">
                      {name}
                    </Link>
                  </h2>
                  <p className="mt-4 text-muted">{text}</p>
                  <p className="mt-4 font-semibold">{found.length === all ? `${all} products` : `${found.length} of ${all} products fit`}</p>
                </div>
              </div>
              <div className="lg:col-span-8">
                <ul className="grid gap-4 sm:grid-cols-2">
                  {found.map((product, i) => (
                    <li key={product.id} hidden={!whole && i >= FIRST} className="*:h-full">
                      <ProductLabel product={product} />
                    </li>
                  ))}
                </ul>
                {!narrowed && all > FIRST && (
                  <button type="button" aria-expanded={whole} onClick={() => setOpen(whole ? open.filter((other) => other !== family) : [...open, family])} className="btn btn-line mt-8">
                    {whole ? "Show fewer" : `Show all ${all}`}
                  </button>
                )}
              </div>
            </div>
          </section>
        );
      })}
    </>
  );
}
