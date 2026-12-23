"use client";

import type { AnimationItem } from "lottie-web";
import { useEffect, useRef } from "react";

export const player = () => import("lottie-web/build/player/lottie_light").then((module) => module.default);

/**
 * A decorative Lottie loop from public/animations, drawn in the text colour around it. It runs only while on screen.
 * Nothing is downloaded with reduced motion, with data saver, or while the box is hidden.
 */
export function Loop({ src, className = "" }: { src: string; className?: string }) {
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!("film" in document.documentElement.dataset)) return;
    let animation: AnimationItem | undefined;
    let asked = false;
    let visible = false;
    let gone = false;
    const seen = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (animation) return visible ? animation.play() : animation.pause();
      if (!visible || asked) return;
      asked = true;
      player().then(
        (lottie) => {
          if (!gone) animation = lottie.loadAnimation({ container: box.current!, path: src, autoplay: visible });
        },
        () => {}, // No connection: the section is complete without its loop.
      );
    });
    seen.observe(box.current!);
    return () => {
      gone = true;
      seen.disconnect();
      animation?.destroy();
    };
  }, [src]);

  return <div ref={box} className={`loop pointer-events-none ${className}`} aria-hidden />;
}
