"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { createScope, type Scope, type View } from "./engine";

type Props = { view: View; still: string; label: string; word?: string; className?: string; children?: ReactNode };

/**
 * A slide the visitor can work: one slider turns the filters, the other moves closer. The picture under the canvas stays when there is no WebGL.
 * It draws only when something changes, so it costs nothing while nobody touches it.
 */
export function Microscope({ view, still, label, word, className = "", children }: Props) {
  const box = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const [filter, zoom] = box.current!.querySelectorAll<HTMLInputElement>("input");
    const film = "film" in document.documentElement.dataset;
    let scope: Scope | undefined;
    let [frame, shown, close] = [0, view.filter - (film ? 1.4 : 0), 1];

    const draw = () => {
      const [turn, near] = [view.filter + Number(filter.value) * Math.PI, 2 ** -Number(zoom?.value ?? 0)];
      shown = film ? shown + (turn - shown) * 0.09 : turn;
      close = film ? close + (near - close) * 0.12 : near;
      scope!.render({ ...view, filter: shown, height: view.height * close });
      frame = Math.abs(turn - shown) + Math.abs(near - close) > 0.002 ? requestAnimationFrame(draw) : 0;
    };
    const wake = () => {
      if (scope && !frame) frame = requestAnimationFrame(draw);
    };
    // The drawing program is made only once the slide is near the screen.
    const seen = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        seen.disconnect();
        try {
          scope = createScope(canvas.current!, { word });
        } catch {
          box.current!.dataset.still = "";
          return;
        }
        // The word is cut out of the site's own typeface, so that has to be there first.
        document.fonts.ready.then(wake);
      },
      { rootMargin: "200px" },
    );
    seen.observe(canvas.current!);
    const size = new ResizeObserver(wake);
    size.observe(canvas.current!);
    const inputs = [filter, zoom].filter(Boolean);
    inputs.forEach((input) => input.addEventListener("input", wake));
    return () => {
      seen.disconnect();
      size.disconnect();
      inputs.forEach((input) => input.removeEventListener("input", wake));
      cancelAnimationFrame(frame);
    };
  }, [view, word]);

  return (
    <div ref={box} className={`microscope ${className}`}>
      <div className="microscope-view" role="img" aria-label={label} style={{ backgroundImage: `url(${still})` }}>
        <canvas ref={canvas} className="absolute inset-0 size-full font-plate" />
      </div>
      <div className="microscope-knobs">
        <div>{children}</div>
        <label className="mt-6 grid gap-1">
          <span className="font-medium">Turn the filter</span>
          <input type="range" min="0" max="1" step="0.002" defaultValue="0" className="knob" />
        </label>
        {!word && (
          <label className="mt-4 grid gap-1">
            <span className="font-medium">Move closer</span>
            <input type="range" min="-0.8" max="2" step="0.01" defaultValue="0" className="knob" />
          </label>
        )}
      </div>
    </div>
  );
}
