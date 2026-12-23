"use client";

import { ArrowUpRight, MoveHorizontal, RotateCw } from "lucide-react";
import { useEffect, useRef } from "react";

const TAGS = {
  explore: "Explore",
  view: "View",
  rotate: <><RotateCw aria-hidden /> Rotate</>,
  drag: <><MoveHorizontal aria-hidden /> Drag</>,
  out: <ArrowUpRight aria-hidden />,
};

/** What the pointer should look like over an element. `own` hands back the visitor's normal pointer. */
function stateOver(target: Element) {
  if (target.closest("input, textarea, select, label, iframe, [contenteditable]")) return "own";
  if (target.closest(":disabled, [aria-disabled=true]")) return "off";
  const marked = target.closest<HTMLElement>("[data-cursor]");
  if (marked) return marked.dataset.cursor!;
  if (target.closest("a[target=_blank]")) return "out";
  if (target.closest(".btn")) return "ring";
  if (target.closest("a, button, summary, [role=button]")) return "link";
  return [...target.childNodes].some((node) => node.nodeType === Node.TEXT_NODE && node.textContent?.trim()) ? "own" : "rest";
}

/**
 * A 5px dot sits exactly where the mouse is. A small capsule follows on a soft spring and says what a click will do.
 * Mounted only for a mouse or trackpad, without reduced motion or high contrast: see Interactions.tsx.
 */
export function Cursor() {
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    // Kept here because React clears the ref before the clean-up below runs.
    const view = box.current!;
    const [soft, exact] = view.children as unknown as HTMLElement[];
    const mouse = { x: 0, y: 0 };
    const capsule = { x: 0, y: 0, vx: 0, vy: 0 };
    let frame = 0;
    let last = 0;
    let shown = false;
    let native: HTMLElement | undefined;
    let button: HTMLElement | undefined;

    const release = () => {
      native?.style.removeProperty("cursor");
      button?.style.removeProperty("translate");
      native = button = undefined;
    };

    const step = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.032);
      last = now;
      // A spring that settles without swinging past.
      for (const [axis, speed] of [["x", "vx"], ["y", "vy"]] as const) {
        capsule[speed] += ((mouse[axis] - capsule[axis]) * 520 - capsule[speed] * 42) * dt;
        capsule[axis] += capsule[speed] * dt;
      }
      exact.style.transform = `translate(${mouse.x}px, ${mouse.y}px)`;
      soft.style.transform = `translate(${capsule.x}px, ${capsule.y}px)`;
      if (button) {
        const r = button.getBoundingClientRect();
        const lean = (at: number, start: number, size: number) => (((at - start) / size) * 2 - 1) * 3;
        button.style.translate = `${lean(mouse.x, r.left, r.width).toFixed(1)}px ${lean(mouse.y, r.top, r.height).toFixed(1)}px`;
      }
      // The visitor's own pointer goes away only once this one has been drawn.
      if (shown) root.dataset.pointer = "drawn";
      const still = Math.hypot(mouse.x - capsule.x, mouse.y - capsule.y) < 0.1 && Math.hypot(capsule.vx, capsule.vy) < 1;
      frame = still ? 0 : requestAnimationFrame(step);
    };

    const over = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" || !(event.target instanceof HTMLElement || event.target instanceof SVGElement)) return;
      const state = stateOver(event.target);
      view.dataset.state = state;
      release();
      if (state === "own") {
        native = event.target as HTMLElement;
        native.style.setProperty("cursor", "auto", "important");
      }
      if (state === "ring") button = event.target.closest<HTMLElement>(".btn")!;
    };

    const move = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      mouse.x = event.clientX;
      mouse.y = event.clientY;
      if (!shown) {
        shown = true;
        Object.assign(capsule, mouse);
        over(event);
        view.dataset.shown = "";
      }
      view.dataset.side = mouse.x > innerWidth - 120 ? "left" : "right";
      if (!frame) {
        last = performance.now();
        frame = requestAnimationFrame(step);
      }
    };
    const hold = () => (view.dataset.held = "");
    const drop = () => delete view.dataset.held;
    const leave = () => {
      shown = false;
      release();
      delete view.dataset.shown;
      delete root.dataset.pointer;
    };

    addEventListener("pointermove", move, { passive: true });
    addEventListener("pointerover", over, { passive: true });
    addEventListener("pointerdown", hold, { passive: true });
    addEventListener("pointerup", drop, { passive: true });
    addEventListener("pointercancel", drop, { passive: true });
    root.addEventListener("pointerleave", leave);
    return () => {
      removeEventListener("pointermove", move);
      removeEventListener("pointerover", over);
      removeEventListener("pointerdown", hold);
      removeEventListener("pointerup", drop);
      removeEventListener("pointercancel", drop);
      root.removeEventListener("pointerleave", leave);
      cancelAnimationFrame(frame);
      leave();
    };
  }, []);

  return (
    <div ref={box} className="cursor" data-state="rest" aria-hidden>
      <div>
        <span className="cursor-capsule" />
        <span className="cursor-ring" />
        {Object.entries(TAGS).map(([name, tag]) => (
          <span key={name} className="cursor-tag" data-tag={name}>
            {tag}
          </span>
        ))}
      </div>
      <div>
        <span className="cursor-dot" />
      </div>
    </div>
  );
}
