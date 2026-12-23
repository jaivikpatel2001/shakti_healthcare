"use client";

import { useEffect } from "react";
import { ScrollTrigger } from "@/lib/gsap";

/** Marks how far the header stays see-through. The header lives in the layout, so tell it when this page comes and goes. */
export function Sky({ className }: { className: string }) {
  useEffect(() => {
    ScrollTrigger.refresh();
    return () => ScrollTrigger.refresh();
  }, []);
  return <div id="sky" className={`pointer-events-none absolute top-0 ${className}`} />;
}
