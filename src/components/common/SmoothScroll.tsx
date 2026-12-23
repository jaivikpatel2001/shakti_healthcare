"use client";

import Lenis from "lenis";
import { useEffect } from "react";
import { setLenis } from "@/lib/scroll";

/** Softens the steps of a mouse wheel. The page still scrolls natively, so the keyboard, touch, find-in-page and anchors work as always. */
export function SmoothScroll() {
  useEffect(() => {
    if (!("film" in document.documentElement.dataset)) return;
    const lenis = new Lenis({ autoRaf: true, anchors: true, stopInertiaOnNavigate: true });
    setLenis(lenis);
    return () => {
      setLenis();
      lenis.destroy();
    };
  }, []);
  return null;
}
