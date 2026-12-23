"use client";

import { useEffect, useRef } from "react";
import { interference } from "@/components/scope/colours";

/** Anything that reacts to a click itself, and the scenes that already show crystals. */
const BUSY = "a, button, input, select, textarea, label, summary, dialog, video, iframe, [role], [tabindex], [data-cursor], [data-lens], [data-lost]";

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

/** Deals every effect once before any returns, and never the same one twice in a row. */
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

type Grain = { angle: number; speed: number; size: number; spin: number; path: number; sides: number[] };
type Effect = { name: string; x: number; y: number; start: number; scale: number; grains: Grain[]; dark: boolean };

const LIFE = 2300;
const smooth = (t: number, from: number, to: number) => {
  const x = Math.min(1, Math.max(0, (t - from) / (to - from)));
  return x * x * (3 - 2 * x);
};
/** The colour of a path difference seen between filters at this angle, as in the opening of the homepage. */
const seen = (path: number, angle: number, dark: boolean) => {
  const open = Math.sin(2 * angle) ** 2;
  const [r, g, b] = interference(path).map((v) => Math.round(255 * v * (dark ? 0.12 + 0.88 * open : 0.35 + 0.65 * open)));
  return `rgb(${r} ${g} ${b})`;
};

function outline(ctx: CanvasRenderingContext2D, grain: Grain, size: number) {
  ctx.beginPath();
  grain.sides.forEach((r, i) => {
    const a = (i / grain.sides.length) * Math.PI * 2;
    ctx.lineTo(Math.cos(a) * r * size * 1.35, Math.sin(a) * r * size);
  });
  ctx.closePath();
}

function draw(ctx: CanvasRenderingContext2D, { name, x, y, start, scale, grains, dark }: Effect, now: number) {
  const t = (now - start) / LIFE;
  const filter = t * 1.5;
  ctx.save();
  ctx.translate(x, y);
  ctx.globalAlpha = 1 - smooth(t, 0.68, 1);
  if (name === "pinch") {
    // A pinch of powder dropped on glass: it bursts, slides and comes to rest.
    for (const grain of grains) {
      const gone = grain.speed * scale * (1 - Math.exp(-t * 7));
      ctx.save();
      ctx.translate(Math.cos(grain.angle) * gone, Math.sin(grain.angle) * gone);
      ctx.rotate(grain.angle + grain.spin * (1 - Math.exp(-t * 5)));
      outline(ctx, grain, grain.size * smooth(t, 0, 0.08));
      ctx.fillStyle = seen(grain.path, grain.angle + grain.spin * (1 - Math.exp(-t * 5)) + filter, dark);
      ctx.fill();
      ctx.restore();
    }
  } else if (name === "sheaf") {
    // Needles grown from one seed. Those in line with a filter stay dark, which leaves the cross every microscopist knows.
    const reach = 62 * scale * smooth(t, 0, 0.5);
    ctx.lineWidth = 1.6;
    for (let i = 0; i < 90; i++) {
      const a = (i / 90) * Math.PI * 2;
      const length = reach * (0.82 + 0.18 * grains[i % grains.length].sides[0]);
      ctx.strokeStyle = seen(420 + 260 * grains[i % grains.length].sides[1], a + filter * 0.6, dark);
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * 2, Math.sin(a) * 2);
      ctx.lineTo(Math.cos(a) * length, Math.sin(a) * length);
      ctx.stroke();
    }
  } else if (name === "frost") {
    // Six arms, each with side arms at the same angle: how a crystal grows when it grows fast.
    ctx.lineWidth = 1.7;
    ctx.lineCap = "round";
    const reach = 60 * scale * smooth(t, 0, 0.55);
    for (let arm = 0; arm < 6; arm++) {
      ctx.save();
      ctx.rotate((arm * Math.PI) / 3 + grains[0].angle);
      ctx.strokeStyle = seen(560 + arm * 70, arm * 0.4 + filter, dark);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(reach, 0);
      for (let i = 1; i < 6; i++) {
        const at = (i * 60 * scale) / 6;
        const side = Math.max(0, Math.min(reach - at, (60 * scale - at) * 0.55));
        for (const way of [-1, 1]) {
          ctx.moveTo(Math.min(at, reach), 0);
          ctx.lineTo(Math.min(at, reach) + side * 0.5, side * 0.87 * way);
        }
      }
      ctx.stroke();
      ctx.restore();
    }
  } else {
    // One crystal, thicker towards the middle: each step in thickness is another colour.
    const grain = grains[0];
    ctx.rotate(grain.angle + t * 0.35);
    const size = 40 * scale * smooth(t, 0, 0.5);
    for (let band = 0; band < 16; band++) {
      outline(ctx, grain, size * (1 - (band / 16) * 0.62));
      ctx.fillStyle = seen((band / 15) * (900 + grain.path * 0.6), 0.5 + filter * 0.5, dark);
      ctx.fill();
    }
  }
  ctx.restore();
}

/** A click on empty ground leaves crystals for two seconds. The canvas ignores every click and draws only while something is on it. */
export function ClickCrystals() {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const next = dealer(["pinch", "sheaf", "crystal", "pinch", "frost"]);
    let running: Effect[] = [];
    let frame = 0;
    let down = { x: 0, y: 0 };

    const paint = (now: number) => {
      const view = canvas.current!;
      const ratio = Math.min(devicePixelRatio, 2);
      if (view.width !== Math.round(innerWidth * ratio) || view.height !== Math.round(innerHeight * ratio)) {
        view.width = Math.round(innerWidth * ratio);
        view.height = Math.round(innerHeight * ratio);
      }
      const ctx = view.getContext("2d")!;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      ctx.clearRect(0, 0, innerWidth, innerHeight);
      running = running.filter(({ start }) => now - start < LIFE);
      for (const effect of running) draw(ctx, effect, now);
      frame = running.length ? requestAnimationFrame(paint) : 0;
    };
    const press = (event: PointerEvent) => (down = { x: event.clientX, y: event.clientY });
    const click = (event: MouseEvent) => {
      const { clientX: x, clientY: y, target } = event;
      if (event.button !== 0 || event.defaultPrevented || !(target instanceof Element)) return;
      // Not after a drag, not while text is selected, not on anything that has a job of its own.
      if (Math.hypot(x - down.x, y - down.y) > 6 || !getSelection()?.isCollapsed || target.closest(BUSY) || onText(x, y)) return;
      const touch = (event as PointerEvent).pointerType === "touch";
      const grains = Array.from({ length: touch ? 22 : 38 }, () => ({
        angle: Math.random() * Math.PI * 2,
        speed: 14 + 110 * Math.random() ** 1.7,
        size: 2.2 + 6.5 * Math.random() ** 2.4,
        spin: (Math.random() - 0.5) * 7,
        path: 280 + 1300 * Math.random(),
        sides: Array.from({ length: 6 }, () => 0.68 + 0.32 * Math.random()),
      }));
      const dark = document.documentElement.dataset.theme === "dark" || !!target.closest(".on-deep");
      running = [...running.slice(-2), { name: next(), x, y, start: performance.now(), scale: touch ? 0.75 : 1, grains, dark }];
      frame ||= requestAnimationFrame(paint);
    };

    addEventListener("pointerdown", press, { passive: true });
    addEventListener("click", click);
    return () => {
      removeEventListener("pointerdown", press);
      removeEventListener("click", click);
      cancelAnimationFrame(frame);
    };
  }, []);

  return <canvas ref={canvas} className="pointer-events-none fixed inset-0 z-30 size-full" aria-hidden />;
}
