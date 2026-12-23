"use client";

import { useEffect, useRef, useState } from "react";
import { clamp, dot, during, fit, line, ON_DARK, ON_LIGHT } from "@/lib/atoms";

/** 404 on a grid 16.4 wide and 6 high: two fours made of bonds around a six-sided ring. */
const FOUR = [[3, 0], [1.5, 2], [0, 4], [1.5, 4], [3, 4], [4.4, 4], [3, 2], [3, 6]];
const FOUR_BONDS = [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [0, 6], [6, 4], [4, 7]];
const RING = [0, 1, 2, 3, 4, 5].map((i) => [8.2 + 2.6 * Math.sin((i * Math.PI) / 3), 3 - 3 * Math.cos((i * Math.PI) / 3)]);
const SECOND = 12;
const ATOMS = [...FOUR, ...RING, ...FOUR.map(([x, y]) => [x + SECOND, y])];
const BONDS = [
  ...FOUR_BONDS,
  ...RING.map((_, i) => [8 + i, 8 + ((i + 1) % 6)]),
  ...FOUR_BONDS.map(([i, j]) => [i + 14, j + 14]),
];
const [WIDTH, HEIGHT] = [16.4, 6];
/** The atom of the ring that gets away, and where it drifts to. */
const LOST = 9;
const AWAY = [11.5, -0.35];
const SNAP = 0.75;

/** 404 built from atoms, with one missing. It can be dragged, nudged, or put back with the button. */
export function LostAtom() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const putBack = useRef(() => {});
  const [closed, setClosed] = useState(false);

  useEffect(() => {
    const view = canvas.current!;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const home = ATOMS[LOST];
    const atom = { x: still ? AWAY[0] : home[0], y: still ? AWAY[1] : home[1], vx: 0, vy: 0 };
    const start = performance.now();
    let state: "held" | "free" | "returning" | "closed" = "free";
    let frame = 0;
    let last = start;
    let mouse: number[] | undefined;
    // Each atom arrives from its own direction.
    const from = ATOMS.map((_, i) => [Math.cos(i * 2.4) * 5, Math.sin(i * 2.4) * 4]);

    const place = () => {
      const scale = Math.min(view.clientWidth / (WIDTH + 1.6), view.clientHeight / (HEIGHT + 2.4));
      return { scale, left: 0.8 * scale, top: (view.clientHeight - HEIGHT * scale) / 2 + 0.3 * scale };
    };
    const close = () => {
      state = "closed";
      Object.assign(atom, { x: home[0], y: home[1], vx: 0, vy: 0 });
      setClosed(true);
    };

    const draw = (now: number) => {
      const t = still ? 9 : (now - start) / 1000;
      const dt = Math.min((now - last) / 1000, 0.032);
      last = now;

      if (!still && t > 1.7 && state === "free") {
        // Drifts to its resting place and floats there. The pointer pushes it.
        const target = [AWAY[0] + Math.sin(t * 0.7) * 0.18, AWAY[1] + Math.cos(t * 0.9) * 0.14];
        let [ax, ay] = [(target[0] - atom.x) * 3 - atom.vx * 2.4, (target[1] - atom.y) * 3 - atom.vy * 2.4];
        if (mouse) {
          const [dx, dy] = [atom.x - mouse[0], atom.y - mouse[1]];
          const near = Math.hypot(dx, dy);
          if (near < 1.4 && near > 0.01) {
            ax += (dx / near) * (1.4 - near) * 26;
            ay += (dy / near) * (1.4 - near) * 26;
          }
        }
        atom.vx += ax * dt;
        atom.vy += ay * dt;
        atom.x += atom.vx * dt;
        atom.y += atom.vy * dt;
        // A nudge can bring it home, once it has properly left.
        if (t > 3.5 && Math.hypot(atom.x - home[0], atom.y - home[1]) < SNAP) state = "returning";
        if (t > 12) state = "returning";
      }
      if (state === "returning") {
        atom.x += (home[0] - atom.x) * Math.min(1, dt * 5);
        atom.y += (home[1] - atom.y) * Math.min(1, dt * 5);
        if (still || Math.hypot(atom.x - home[0], atom.y - home[1]) < 0.04) close();
      }

      const ctx = fit(view);
      const palette = document.documentElement.dataset.theme === "dark" ? ON_DARK : ON_LIGHT;
      const { scale, left, top } = place();
      const points = ATOMS.map(([x, y], i) => {
        const away = 1 - during(t, i * 0.02, 0.7 + i * 0.02);
        const [px, py] = i === LOST ? [atom.x, atom.y] : [x, y];
        return [left + (px + from[i][0] * away) * scale, top + (py + from[i][1] * away) * scale];
      });
      ctx.globalAlpha = clamp(t * 2.5);
      const drawn = during(t, 0.7, 1.3);
      for (const [i, j] of BONDS) {
        const loose = i === LOST || j === LOST;
        // The two bonds of the lost atom let go, and come back when it does.
        const hold = !loose || state === "closed" ? 1 : t > 1.7 ? 0 : 1;
        const [p, q] = [points[i], points[j]];
        if (drawn * hold > 0) line(ctx, p, [p[0] + (q[0] - p[0]) * drawn, p[1] + (q[1] - p[1]) * drawn], 0.13 * scale, palette.bond);
      }
      if (t > 1.7 && state !== "closed") {
        // An outline marks the gap.
        ctx.strokeStyle = palette.O;
        ctx.lineWidth = 1.5;
        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        ctx.arc(left + home[0] * scale, top + home[1] * scale, 0.4 * scale, 0, 7);
        ctx.stroke();
        ctx.setLineDash([]);
      }
      points.forEach(([x, y], i) => dot(ctx, x, y, (i === LOST ? 0.46 : 0.4) * scale, i === LOST ? palette.O : palette.C));
      frame = (still && state !== "returning") || (state === "closed" && t > 2) ? 0 : requestAnimationFrame(draw);
    };
    const run = () => {
      if (frame) return;
      last = performance.now();
      frame = requestAnimationFrame(draw);
    };
    run();

    putBack.current = () => {
      if (state !== "closed") state = "returning";
      run();
    };

    const grid = (event: PointerEvent) => {
      const box = view.getBoundingClientRect();
      const { scale, left, top } = place();
      return [(event.clientX - box.left - left) / scale, (event.clientY - box.top - top) / scale];
    };
    const near = (event: PointerEvent) => {
      const [x, y] = grid(event);
      return state === "free" && Math.hypot(x - atom.x, y - atom.y) < 1;
    };
    const down = (event: PointerEvent) => {
      if (still || performance.now() - start < 2000 || !near(event)) return;
      event.preventDefault();
      view.setPointerCapture(event.pointerId);
      state = "held";
    };
    const move = (event: PointerEvent) => {
      mouse = event.pointerType === "mouse" ? grid(event) : undefined;
      view.toggleAttribute("data-cursor", near(event));
      if (near(event)) view.dataset.cursor = "drag";
      if (state !== "held") return;
      [atom.x, atom.y] = grid(event);
      if (Math.hypot(atom.x - home[0], atom.y - home[1]) < SNAP) state = "returning";
    };
    const up = () => {
      if (state !== "held") return;
      state = "free";
      atom.vx = atom.vy = 0;
    };
    const leave = () => (mouse = undefined);
    // Dragging the atom must not scroll the page; dragging anywhere else must.
    const touch = (event: TouchEvent) => state === "held" && event.preventDefault();

    view.addEventListener("pointerdown", down);
    view.addEventListener("pointermove", move);
    view.addEventListener("pointerup", up);
    view.addEventListener("pointercancel", up);
    view.addEventListener("pointerleave", leave);
    view.addEventListener("touchmove", touch, { passive: false });
    const resize = new ResizeObserver(run);
    resize.observe(view);
    const theme = new MutationObserver(run);
    theme.observe(document.documentElement, { attributeFilter: ["data-theme"] });
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      theme.disconnect();
      view.removeEventListener("pointerdown", down);
      view.removeEventListener("pointermove", move);
      view.removeEventListener("pointerup", up);
      view.removeEventListener("pointercancel", up);
      view.removeEventListener("pointerleave", leave);
      view.removeEventListener("touchmove", touch);
    };
  }, []);

  return (
    <>
      <canvas ref={canvas} className="block aspect-18/9 max-h-[46svh] w-full lg:max-h-none" role="img" aria-label="404, drawn as three molecules. One atom of the middle ring is missing." />
      <div className="mt-2 flex min-h-11 flex-wrap items-center gap-x-6 gap-y-2 lg:mt-6">
        <p role="status" className="lead">
          {closed ? "Ring closed. The page is still missing, though." : "One piece is missing."}
        </p>
        {!closed && (
          <button type="button" onClick={() => putBack.current()} className="link min-h-11 font-semibold">
            Put the atom back
          </button>
        )}
      </div>
    </>
  );
}
