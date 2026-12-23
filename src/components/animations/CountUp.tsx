"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

/** Counts up once when it enters the screen. The server renders the final number, so nothing depends on JavaScript. */
export function CountUp({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);

  useGSAP(() => {
    gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
      const counter = { n: 0 };
      gsap.to(counter, {
        n: value,
        duration: 1.6,
        ease: "power3.out",
        scrollTrigger: { trigger: ref.current, start: "top 85%", once: true },
        onUpdate: () => {
          if (ref.current) ref.current.textContent = Math.round(counter.n).toLocaleString("en");
        },
      });
    });
  }, [value]);

  return (
    <span ref={ref} className="tabular-nums">
      {value.toLocaleString("en")}
    </span>
  );
}
