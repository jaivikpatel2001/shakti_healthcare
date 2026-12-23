"use client";

import { useState } from "react";
import { SampleNote } from "@/components/ui/SampleNote";
import { global } from "@/content/home";

const ZOOM = 2.3;

export function GlobalPresence() {
  const [selected, setSelected] = useState<number | null>(null);
  const region = selected === null ? null : global.regions[selected];
  // Moves the region's centre to the middle of the frame.
  const transform = region ? `translate(${(50 - region.x) * ZOOM}%, ${(50 - region.y) * ZOOM}%) scale(${ZOOM})` : "none";

  return (
    <section id="global" className="section wrap">
      <h2 className="title">{global.title}</h2>
      <p className="lead mt-5 max-w-md text-muted">{global.text}</p>
      <div className="mt-10 grid gap-x-16 gap-y-10 lg:mt-14 lg:grid-cols-12">
        <div className="grid items-center overflow-hidden mask-x-from-90% mask-y-from-88% py-[5%] max-lg:-mx-(--gutter) lg:order-last lg:col-span-8" aria-hidden>
          <div className="map-land aspect-1200/556 w-full transition-transform duration-1000 ease-out" style={{ transform }} />
        </div>
        <ul className="grid content-start gap-x-6 sm:grid-cols-2 lg:col-span-4 lg:grid-cols-1">
          {global.regions.map((item, i) => (
            <li key={item.name}>
              <button
                type="button"
                aria-pressed={selected === i}
                onClick={() => setSelected(selected === i ? null : i)}
                className="group w-full py-2.5 text-left"
              >
                <span className="subhead block transition-colors group-hover:text-action group-aria-pressed:text-action">{item.name}</span>
                <span className="block text-muted">{item.countries}</span>
              </button>
            </li>
          ))}
          {global.regions.some((item) => item.sample) && <li><SampleNote className="mt-3 text-muted" /></li>}
        </ul>
      </div>
    </section>
  );
}
