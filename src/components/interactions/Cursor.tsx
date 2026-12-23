"use client";

import { useEffect, useRef } from "react";

/** What the pointer turns into over an element. `own` hands back the visitor's normal pointer. */
function stateOver(target: Element) {
  if (target.closest("input, textarea, select, label, iframe, [contenteditable]")) return "own";
  if (target.closest(":disabled, [aria-disabled=true]")) return "off";
  if (target.closest("[data-lens]")) return "lens";
  const marked = target.closest<HTMLElement>("[data-cursor]");
  if (marked) return "word";
  if (target.closest("a[target=_blank]")) return "link";
  if (target.closest(".btn")) return "button";
  if (target.closest("a, button, summary, [role=button]")) return "link";
  return [...target.childNodes].some((node) => node.nodeType === Node.TEXT_NODE && node.textContent?.trim()) ? "own" : "rest";
}

type Spring = { at: number; speed: number; to: number };
const spring = (): Spring => ({ at: 0, speed: 0, to: 0 });

/**
 * The ring of a microscope eyepiece, with its four marks. A dot sits exactly where the mouse is; the ring follows on a soft spring,
 * closes around a button, opens to hold a word, or becomes a lens that shows the crystals of the product under it.
 * Mounted only for a mouse or trackpad, without reduced motion or high contrast: see Interactions.tsx.
 */
export function Cursor() {
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    const view = box.current!;
    const [ring, lens, dot] = view.children as unknown as HTMLElement[];
    const word = ring.querySelector("span")!;
    const mouse = { x: 0, y: 0 };
    const [x, y, wide, high] = [spring(), spring(), spring(), spring()];
    let [frame, last, turn] = [0, 0, 0];
    let shown = false;
    let state = "rest";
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
      [x.to, y.to] = [mouse.x, mouse.y];
      const size = { rest: 34, link: 20, word: 92, off: 14, lens: 12, own: 20 }[state] ?? 34;
      wide.to = high.to = size * ("held" in view.dataset ? 0.8 : 1);
      if (button) {
        const r = button.getBoundingClientRect();
        const lean = (at: number, start: number, length: number) => ((at - start) / length - 0.5) * 7;
        const [dx, dy] = [lean(mouse.x, r.left, r.width), lean(mouse.y, r.top, r.height)];
        button.style.translate = `${dx.toFixed(1)}px ${dy.toFixed(1)}px`;
        [x.to, y.to, wide.to, high.to] = [r.left + r.width / 2, r.top + r.height / 2, r.width + 12, r.height + 12];
      }
      let busy = 0;
      for (const s of [x, y, wide, high]) {
        s.speed += ((s.to - s.at) * 480 - s.speed * 40) * dt;
        s.at += s.speed * dt;
        busy = Math.max(busy, Math.abs(s.to - s.at), Math.abs(s.speed) / 10);
      }
      // The marks turn a little as the ring travels, like the stage under a lens.
      turn += (x.speed + y.speed) * dt * 0.18;
      dot.style.transform = `translate(${mouse.x}px, ${mouse.y}px)`;
      ring.style.transform = `translate(${x.at - wide.at / 2}px, ${y.at - high.at / 2}px)`;
      ring.style.width = `${wide.at}px`;
      ring.style.height = `${high.at}px`;
      ring.style.setProperty("--turn", `${turn}deg`);
      const left = mouse.x > innerWidth - 300;
      lens.style.transform = `translate(${x.at + (left ? -260 : 40)}px, ${y.at - 110}px)`;
      // The visitor's own pointer goes away only once this one has been drawn.
      if (shown) root.dataset.pointer = "drawn";
      frame = busy < 0.1 ? 0 : requestAnimationFrame(step);
    };
    const wake = () => {
      if (frame) return;
      last = performance.now();
      frame = requestAnimationFrame(step);
    };

    const over = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" || !(event.target instanceof HTMLElement || event.target instanceof SVGElement)) return;
      const target = event.target;
      state = stateOver(target);
      view.dataset.state = state;
      release();
      if (state === "own") {
        native = target as HTMLElement;
        native.style.setProperty("cursor", "auto", "important");
      }
      if (state === "button") button = target.closest<HTMLElement>(".btn")!;
      if (state === "word") word.textContent = target.closest<HTMLElement>("[data-cursor]")!.dataset.cursor!;
      if (state === "lens") lens.style.backgroundImage = `url(${target.closest<HTMLElement>("[data-lens]")!.dataset.lens})`;
      wake();
    };
    const move = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      [mouse.x, mouse.y] = [event.clientX, event.clientY];
      if (!shown) {
        shown = true;
        [x.at, y.at, wide.at, high.at] = [mouse.x, mouse.y, 34, 34];
        over(event);
        view.dataset.shown = "";
      }
      wake();
    };
    const hold = () => {
      view.dataset.held = "";
      wake();
    };
    const drop = () => {
      delete view.dataset.held;
      wake();
    };
    const leave = () => {
      shown = false;
      release();
      delete view.dataset.shown;
      delete root.dataset.pointer;
    };

    const passive = { passive: true };
    addEventListener("pointermove", move, passive);
    addEventListener("pointerover", over, passive);
    addEventListener("pointerdown", hold, passive);
    addEventListener("pointerup", drop, passive);
    addEventListener("pointercancel", drop, passive);
    // Scrolling can carry a button away from under a mouse that does not move.
    addEventListener("scroll", wake, passive);
    root.addEventListener("pointerleave", leave);
    return () => {
      removeEventListener("pointermove", move);
      removeEventListener("pointerover", over);
      removeEventListener("pointerdown", hold);
      removeEventListener("pointerup", drop);
      removeEventListener("pointercancel", drop);
      removeEventListener("scroll", wake);
      root.removeEventListener("pointerleave", leave);
      cancelAnimationFrame(frame);
      leave();
    };
  }, []);

  return (
    <div ref={box} className="cursor" data-state="rest" aria-hidden>
      <div className="cursor-ring">
        <i />
        <span />
      </div>
      <div className="cursor-lens" />
      <div className="cursor-dot" />
    </div>
  );
}
