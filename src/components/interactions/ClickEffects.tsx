"use client";

import { useEffect, useRef } from "react";
import { clamp, dot, drawMolecule, during, fit, line, ON_DARK, ON_LIGHT, type Molecule, type Palette } from "@/lib/atoms";

const MOLECULES = ["water", "carbonDioxide", "benzene", "glucose", "aspirin", "caffeine"];
const ALL = [...MOLECULES, "ripple", "crystal"];
/** Small and quick to read under a thumb. */
const TOUCH = ["water", "carbonDioxide", "ripple"];
/** Anything that reacts to a click itself, plus the two places that already show molecules. */
const BUSY =
  "a, button, input, select, textarea, label, summary, dialog, video, iframe, [role], [tabindex], [data-cursor], section:has(#sky), #molecule, [data-lost]";

type Effect = { name: string; x: number; y: number; start: number; size: number; time: number; palette: Palette };

/** True when the point is on the letters themselves, not just inside a paragraph's box. */
function onText(x: number, y: number) {
  const position = document.caretPositionFromPoint?.(x, y);
  const old = position ? null : document.caretRangeFromPoint?.(x, y); // Safari before 26
  const node = position?.offsetNode ?? old?.startContainer;
  if (node?.nodeType !== Node.TEXT_NODE) return false;
  const range = document.createRange();
  range.selectNodeContents(node);
  return [...range.getClientRects()].some((r) => x >= r.left - 4 && x <= r.right + 4 && y >= r.top - 4 && y <= r.bottom + 4);
}

/** Deals every effect once before any returns. A new pack never opens with the effect just seen. */
function dealer(names: string[]) {
  let pack: string[] = [];
  let last = "";
  return () => {
    if (!pack.length) {
      pack = names.map((name) => [Math.random(), name] as const).sort((a, b) => a[0] - b[0]).map(([, name]) => name);
      if (pack.at(-1) === last) pack.unshift(pack.pop()!);
    }
    return (last = pack.pop()!);
  };
}

function draw(ctx: CanvasRenderingContext2D, effect: Effect, molecules: Record<string, Molecule>, now: number) {
  const { name, x, y, size, palette } = effect;
  // Everything is timed on a 2.2 second clock; phones run it faster.
  const t = ((now - effect.start) / effect.time) * 2.2;
  const strength = 0.55 * during(t, 0, 0.35) * (1 - clamp((t - 1.6) / 0.6));
  ctx.globalAlpha = strength;
  if (name === "ripple") {
    for (const delay of [0, 0.35]) {
      const grown = during(t, delay, 2.2);
      ctx.globalAlpha = 0.55 * (1 - grown) * (t > delay ? 1 : 0);
      ctx.strokeStyle = palette.O;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(x, y, 6 + grown * size * 0.6, 0, 7);
      ctx.stroke();
    }
  } else if (name === "crystal") {
    // A lattice grows outwards from the point, one shell of a hexagonal grid at a time.
    const step = size / 6;
    const at = (i: number, j: number) => [x + (i + j / 2) * step, y + j * step * 0.866];
    const shell = (i: number, j: number) => Math.max(Math.abs(i), Math.abs(j), Math.abs(i + j));
    const grown = (i: number, j: number) => during(t, shell(i, j) * 0.22, shell(i, j) * 0.22 + 0.45);
    const sites = [-3, -2, -1, 0, 1, 2, 3].flatMap((i) => [-3, -2, -1, 0, 1, 2, 3].filter((j) => shell(i, j) < 4).map((j) => [i, j]));
    for (const [i, j] of sites)
      for (const [di, dj] of [[1, 0], [0, 1], [1, -1]])
        if (shell(i + di, j + dj) < 4 && Math.min(grown(i, j), grown(i + di, j + dj)) > 0.3) line(ctx, at(i, j), at(i + di, j + dj), 1, palette.bond);
    for (const [i, j] of sites) dot(ctx, ...(at(i, j) as [number, number]), 3 * grown(i, j), (i - j) % 3 ? palette.C : palette.O);
  } else {
    drawMolecule(ctx, molecules[name], {
      x,
      y,
      size,
      turn: -0.5 + t * 0.55,
      apart: 60 * (1 - during(t, 0, 0.35)) + 26 * clamp((t - 1.6) / 0.6) ** 2,
      bonded: during(t, 0.35, 0.8) * (1 - clamp((t - 1.6) / 0.25)),
      palette,
    });
  }
}

/** A click on empty background leaves a molecule for two seconds. The canvas ignores every click and draws only while one runs. */
export function ClickEffects() {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const decks = { mouse: dealer(ALL), touch: dealer(TOUCH) };
    let molecules: Promise<Record<string, Molecule>> | undefined;
    let running: Effect[] = [];
    let frame = 0;
    let down = { x: 0, y: 0 };
    // Frames drawn and time spent in the first two effects. A device that cannot keep up gets no more of them.
    let seen = 0;
    const speed = { frames: 0, ms: 0, last: 0 };

    const press = (event: PointerEvent) => (down = { x: event.clientX, y: event.clientY });

    const click = async (event: MouseEvent) => {
      const { clientX: x, clientY: y, target } = event;
      if (event.detail > 1) running = [];
      if (event.detail !== 1 || event.button !== 0 || event.defaultPrevented) return;
      if (seen >= 2 && speed.ms && speed.frames / speed.ms < 0.05) return;
      if (Math.hypot(x - down.x, y - down.y) > 6 || !getSelection()?.isCollapsed) return;
      if (!(target instanceof Element) || target.closest(BUSY) || onText(x, y)) return;

      const touch = (event as PointerEvent).pointerType === "touch";
      const name = decks[touch ? "touch" : "mouse"]();
      const dark = document.documentElement.dataset.theme === "dark" || !!target.closest(".on-dark");
      try {
        const loaded = await (molecules ??= fetch("/data/molecules/clicks.json").then((response) => response.json()));
        const effect = { name, x, y, start: performance.now(), size: touch ? 70 : 90 + Math.random() * 40, time: touch ? 1200 : 2200, palette: dark ? ON_DARK : ON_LIGHT };
        running = [...running.slice(touch ? 1 : -1), effect].slice(touch ? -1 : -2);
        seen++;
        if (!frame) {
          speed.last = effect.start;
          frame = requestAnimationFrame(function next(now) {
            if (seen <= 2) {
              speed.frames++;
              speed.ms += now - speed.last;
              speed.last = now;
            }
            const ctx = fit(canvas.current!);
            running = running.filter((item) => now - item.start < item.time);
            for (const item of running) draw(ctx, item, loaded, now);
            frame = running.length ? requestAnimationFrame(next) : 0;
          });
        }
      } catch {
        molecules = undefined; // Offline: no effect this time, and another try on the next click.
      }
    };

    addEventListener("pointerdown", press, { passive: true });
    addEventListener("click", click);
    return () => {
      removeEventListener("pointerdown", press);
      removeEventListener("click", click);
      cancelAnimationFrame(frame);
    };
  }, []);

  return <canvas ref={canvas} className="pointer-events-none fixed inset-0 z-20 size-full" aria-hidden />;
}
