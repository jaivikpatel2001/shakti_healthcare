"use client";

import { Plus } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { Photo } from "@/components/ui/Photo";
import { SampleNote } from "@/components/ui/SampleNote";
import type { summaries } from "@/content/catalogue";

export function Products({ title, items }: { title: string; items: typeof summaries }) {
  // Rows open independently. Closing one automatically would move the row the visitor just tapped.
  const [open, setOpen] = useState<string[]>([items[0].id]);
  // The photograph follows the last row opened.
  const [[shown, before], setShown] = useState<[string, string]>([items[0].id, ""]);

  const show = (id: string) => {
    setOpen((ids) => [...ids, id]);
    if (id !== shown) setShown([id, shown]);
  };

  return (
    <section id="products" className="section bg-mist">
      <div className="wrap">
        <h2 className="title">{title}</h2>
        <div className="mt-10 grid gap-x-16 lg:mt-16 lg:grid-cols-12">
          <ul className="lg:col-span-7">
            {items.map((item) => {
              const isOpen = open.includes(item.id);
              return (
                <li key={item.id} className="border-t border-rule last:border-b">
                  <h3>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`${item.id}-panel`}
                      onClick={() => (isOpen ? setOpen(open.filter((id) => id !== item.id)) : show(item.id))}
                      className={`flex w-full items-center justify-between gap-6 py-5 text-left text-[clamp(1.5rem,1rem+1.8vw,2.5rem)] font-semibold leading-tight tracking-[-0.022em] transition-colors hover:text-action lg:py-6 ${
                        isOpen ? "text-action" : ""
                      }`}
                    >
                      {item.name}
                      <Plus className={`size-6 shrink-0 transition-transform duration-300 ${isOpen ? "rotate-45" : ""}`} aria-hidden />
                    </button>
                  </h3>
                  <div
                    id={`${item.id}-panel`}
                    inert={!isOpen}
                    className={`grid transition-[grid-template-rows] duration-500 ease-out ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                  >
                    <div className="overflow-hidden">
                      <div className="max-w-xl pb-8">
                        <Photo photo={item.image} sizes="(min-width: 1024px) 1px, 100vw" className="vessel mb-6 aspect-3/2 lg:hidden" />
                        <p className="lead">{item.headline}</p>
                        <p className="mt-2 text-muted">{item.text}</p>
                        <p className="mt-4 font-medium">{item.products}</p>
                        <Link href={`/products/${item.id}`} className="link mt-5 inline-block py-1 font-semibold text-action">
                          {item.link}
                        </Link>
                      </div>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>

          <div className="hidden lg:col-span-5 lg:block">
            {/* One vessel: the picture of the category just opened fills it from the bottom, over the one before. */}
            <div className="vessel sticky top-24 aspect-4/5 max-h-[80vh] w-full overflow-hidden bg-land">
              {items.map((item) => (
                <div
                  key={item.id}
                  aria-hidden={shown !== item.id}
                  className={`absolute inset-0 ${
                    shown === item.id
                      ? "z-10 transition-[clip-path] duration-1000 ease-out [clip-path:inset(0)]"
                      : before === item.id
                        ? "[clip-path:inset(0)]"
                        : "[clip-path:inset(100%_0_0)]"
                  }`}
                >
                  <Photo photo={item.image} sizes="(min-width: 1024px) 40vw, 1px" className="h-full" />
                </div>
              ))}
            </div>
          </div>
        </div>
        <p className="mt-10 text-muted">
          <Link href="/products" className="link inline-block py-2 font-semibold">
            Full product list
          </Link>
        </p>
        {items.some((item) => item.sample) && <SampleNote className="mt-2 text-muted" />}
      </div>
    </section>
  );
}
