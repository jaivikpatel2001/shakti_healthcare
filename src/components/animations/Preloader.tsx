"use client";

import type { AnimationItem } from "lottie-web";
import { useEffect, useRef } from "react";
import { player } from "@/components/animations/Loop";
import { Logo } from "@/components/common/Logo";

/** Long enough for the molecule to come together once. */
const ASSEMBLED = 1300;
/** Outline of the powder range in the hero picture, 1000 by 100 units. */
const RIDGE =
  "M0 100L17 99L34 97L68 97L85 97L102 94L119 89L136 81L153 74L169 71L186 68L203 61L220 56L237 56L254 59L271 69L288 80L305 76L322 71L339 68L356 64L373 71L390 77L407 82L424 86L441 82L458 76L475 71L492 63L508 51L525 50L542 52L559 59L593 60L610 62L627 60L644 52L661 43L678 35L695 28L712 18L729 9L746 0L763 11L780 24L797 36L814 48L831 61L847 69L864 76L881 86L898 88L949 86L966 83L983 86L1000 90V101H0Z";

/**
 * Covers the page while it loads, on every visit and refresh. The script in layout.tsx sets html[data-loading] before first
 * paint, so it never flashes, and never shows with reduced motion or data saver. globals.css lifts it after
 * 3 seconds whatever happens here, so a slow or broken script cannot trap the page.
 */
export function Preloader() {
  const box = useRef<HTMLDivElement>(null);
  const line = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (!("loading" in root.dataset)) return;
    let animation: AnimationItem | undefined;
    let gone = false;
    const wait = (ms: number) => new Promise((done) => setTimeout(done, ms));
    const loaded = new Promise((done) => (document.readyState === "complete" ? done(0) : addEventListener("load", done, { once: true })));
    // Real progress: the font, the first picture, then the whole page.
    const picture = document.querySelector<HTMLImageElement>("main img");
    let ready = 0;
    for (const part of [document.fonts.ready, picture?.decode().catch(() => {}), loaded])
      Promise.resolve(part).then(() => line.current?.style.setProperty("transform", `scaleX(${++ready / 3})`));
    const assembled = player().then(
      (lottie) => {
        if (gone) return;
        animation = lottie.loadAnimation({ container: box.current!, path: "/animations/molecule.json" });
        return wait(ASSEMBLED);
      },
      () => {}, // No animation: the logo alone covers the load.
    );
    Promise.all([loaded, assembled]).then(async () => {
      if (gone) return;
      root.dataset.loading = "done";
      await wait(1000);
      delete root.dataset.loading;
      animation?.destroy();
    });
    return () => {
      gone = true;
      animation?.destroy();
    };
  }, []);

  return (
    <div className="preloader fixed inset-0 z-50 overflow-hidden" aria-hidden>
      <div className="preloader-powder absolute inset-x-0 -top-[24vh] bottom-0 flex flex-col">
        <svg viewBox="0 0 1000 100" preserveAspectRatio="none" className="h-[24vh] w-full shrink-0 fill-warm">
          <path d={RIDGE} />
        </svg>
        <div className="-mt-px flex-1 bg-warm" />
      </div>
      <div className="preloader-mark absolute inset-0 grid place-content-center justify-items-center">
        <div ref={box} className="loop size-40 text-action" />
        <Logo className="mt-6 h-10 w-auto" />
        <div className="mt-8 h-0.5 w-40 overflow-hidden bg-rule">
          <div ref={line} className="h-full origin-left scale-x-0 bg-action transition-transform duration-500 ease-out" />
        </div>
      </div>
    </div>
  );
}
