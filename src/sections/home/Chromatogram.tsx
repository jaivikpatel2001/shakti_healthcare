"use client";

import { useRef } from "react";
import { quality } from "@/content/home";
import { gsap, STAGE, useGSAP } from "@/lib/gsap";

// One narrow Gaussian peak on a flat baseline, 1000 by 300 units.
const trace = Array.from({ length: 501 }, (_, i) => {
  const x = i * 2;
  return `${x} ${(292 - 276 * Math.exp(-(((x - 660) / 13) ** 2))).toFixed(2)}`;
}).join("L");

/** Draws itself from left to right with the scroll, the way the instrument plots it. Complete from the start without motion. */
export function Chromatogram() {
  const line = useRef<SVGSVGElement>(null);

  useGSAP(() => {
    gsap.matchMedia().add(STAGE, () => {
      gsap.fromTo(
        line.current,
        { clipPath: "inset(0% 100% 0% 0%)" },
        { clipPath: "inset(0% 0% 0% 0%)", ease: "none", scrollTrigger: { trigger: line.current, start: "top 90%", end: "top 40%", scrub: true } },
      );
    });
  });

  return (
    <figure>
      <svg
        ref={line}
        viewBox="0 0 1000 300"
        preserveAspectRatio="none"
        className="block h-[clamp(11rem,30vw,26rem)] w-full"
        role="img"
        aria-label={quality.chart}
      >
        <path d={`M${trace}`} fill="none" stroke="var(--color-brand-teal)" strokeWidth="3" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
      </svg>
      <figcaption className="wrap mt-3 text-[0.9375rem] text-muted">Illustrative chromatogram, not a test result</figcaption>
    </figure>
  );
}
