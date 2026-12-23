"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { Photo } from "@/components/ui/Photo";
import { manufacturing } from "@/content/home";
import { gsap, ScrollTrigger, STAGE, useGSAP } from "@/lib/gsap";

const { steps } = manufacturing;
const RIBBON = "M0 78H232C292 78 308 22 368 22H532C592 22 608 78 668 78H832C892 78 908 22 968 22H1200";

/**
 * The one pinned chapter. On wide screens the track is tall and its inner stage is sticky, so scrolling
 * moves the batch along the logo ribbon. Everywhere else (`stage:` off) the same list simply stacks.
 */
export function Manufacturing() {
  const track = useRef<HTMLDivElement>(null);
  const ribbon = useRef<SVGSVGElement>(null);
  const [active, setActive] = useState(0);

  useGSAP(() => {
    gsap.matchMedia().add(STAGE, () => {
      ScrollTrigger.create({
        trigger: track.current,
        start: "top top",
        end: "bottom bottom",
        onUpdate: ({ progress }) => {
          ribbon.current!.style.clipPath = `inset(0 ${100 - progress * 100}% 0 0)`;
          setActive(Math.min(steps.length - 1, Math.floor(progress * steps.length)));
        },
      });
    });
  });

  return (
    <section id="manufacturing">
      <div ref={track} className="stage:h-[360vh]">
        <div className="wrap section stage:sticky stage:top-0 stage:flex stage:h-svh stage:flex-col stage:pb-10 stage:pt-24">
          <h2 className="title stage:max-w-2xl">{manufacturing.title}</h2>

          <ol className="mt-12 space-y-16 stage:relative stage:mt-0 stage:flex-1 stage:space-y-0">
            {steps.map((step, i) => (
              <li
                key={step.name}
                style={{ "--away": i - active } as React.CSSProperties}
                className="grid gap-6 md:grid-cols-12 md:gap-8 stage:absolute stage:inset-0"
              >
                <div
                  className={`md:col-span-5 md:self-center stage:col-span-4 stage:self-end stage:pb-2 stage:transition-opacity stage:duration-500 ${
                    i === active ? "" : "stage:opacity-0"
                  }`}
                >
                  <h3 className="subhead">{step.name}</h3>
                  <p className="lead mt-3 text-muted">{step.text}</p>
                </div>
                {/* The four pictures stand side by side behind one opening and move past it with the batch. */}
                <div className="order-first overflow-hidden md:order-none md:col-span-7 stage:col-span-8 stage:col-start-5 stage:h-full xl:stage:-mt-14 xl:stage:h-[calc(100%+3.5rem)]">
                  <Photo
                    photo={step.image}
                    sizes="(min-width: 1024px) 66vw, 100vw"
                    className="aspect-3/2 stage:aspect-auto stage:h-full stage:translate-x-[calc(var(--away)*100%)] stage:transition-transform stage:duration-1000 stage:ease-out"
                  />
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-8 hidden stage:block" aria-hidden>
            <div className="relative h-20">
              {[false, true].map((filled) => (
                <svg
                  key={String(filled)}
                  ref={filled ? ribbon : undefined}
                  viewBox="0 0 1200 100"
                  preserveAspectRatio="none"
                  className="absolute inset-0 size-full"
                  style={filled ? { clipPath: "inset(0 100% 0 0)" } : undefined}
                >
                  <path
                    d={RIBBON}
                    fill="none"
                    strokeWidth="20"
                    vectorEffect="non-scaling-stroke"
                    className={filled ? "stroke-brand-teal" : "stroke-rule"}
                  />
                </svg>
              ))}
            </div>
            <ul className="mt-3 grid grid-cols-4">
              {steps.map((step, i) => (
                <li key={step.name} className={`font-semibold transition-colors duration-300 ${i <= active ? "text-ink" : "text-muted"}`}>
                  {step.name}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      <div className="wrap flex flex-wrap justify-between gap-x-8 gap-y-3 pb-16 text-muted stage:pt-12">
        <p>{manufacturing.note}</p>
        <Link href="/manufacturing" className="link inline-block py-2 font-semibold">
          Manufacturing in detail
        </Link>
      </div>
    </section>
  );
}
