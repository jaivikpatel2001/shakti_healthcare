"use client";

import { useEffect, useRef, useState } from "react";
import { Photo } from "@/components/ui/Photo";
import { process } from "@/content/manufacturing";

const { steps } = process;

/** On wide screens the photograph stays in view and changes with the stage being read. On a phone each stage brings its own. */
export function Stages() {
  const list = useRef<HTMLOListElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const items = [...list.current!.children];
    // A line across the middle of the window: whichever stage crosses it is the one being read.
    const middle = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && setActive(items.indexOf(entry.target))),
      { rootMargin: "-50% 0px -50% 0px" },
    );
    items.forEach((item) => middle.observe(item));
    return () => middle.disconnect();
  }, []);

  return (
    <section className="wrap section">
      <h2 className="title">{process.title}</h2>
      <div className="mt-10 grid gap-x-16 lg:mt-0 lg:grid-cols-12">
        <ol ref={list} className="space-y-16 lg:col-span-5 lg:space-y-0">
          {steps.map((step, i) => (
            <li key={step.name} className="lg:flex lg:min-h-[78vh] lg:flex-col lg:justify-center">
              <Photo photo={step.image} sizes="(min-width: 1024px) 1px, 100vw" className="mb-6 aspect-3/2 lg:hidden" />
              <h3 className={`statement transition-colors duration-300 ${i === active ? "lg:text-action" : ""}`}>{step.name}</h3>
              <p className="lead mt-4 max-w-md text-muted">{step.text}</p>
              <h4 className="mt-7 font-semibold">What we record</h4>
              <ul className="mt-2 max-w-md columns-2 gap-6">
                {step.record.map((item) => (
                  <li key={item} className="break-inside-avoid py-0.5">
                    {item}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
        <div className="hidden lg:col-span-7 lg:block" aria-hidden>
          <div className="sticky top-[14vh] h-[72vh] overflow-hidden bg-land">
            {steps.map((step, i) => (
              <div key={step.name} className={`absolute inset-0 transition-opacity duration-700 ${i === active ? "" : "opacity-0"}`}>
                <Photo photo={step.image} sizes="(min-width: 1024px) 56vw, 1px" className="h-full" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
