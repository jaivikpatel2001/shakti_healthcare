"use client";

import { ReactLenis, useLenis, type LenisRef } from "lenis/react";
import { useEffect, useRef, type ReactNode } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";

/** One clock for Lenis and GSAP. Lenis itself switches off under prefers-reduced-motion. */
export function SmoothScroll({ children }: { children: ReactNode }) {
  const ref = useRef<LenisRef>(null);

  useEffect(() => {
    const tick = (time: number) => ref.current?.lenis?.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => gsap.ticker.remove(tick);
  }, []);

  useLenis(() => ScrollTrigger.update());

  return (
    <ReactLenis root ref={ref} options={{ autoRaf: false, anchors: true, stopInertiaOnNavigate: true }}>
      {children}
    </ReactLenis>
  );
}
