"use client";

import { RotateCcw } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import type { createExplorer, Part } from "@/components/three/molecule";
import { molecule } from "@/content/home";
import { gsap, STAGE, useGSAP } from "@/lib/gsap";

const { parts } = molecule;
const ALL_LIT = { ring: 1, hydroxyl: 1, amide: 1, methyl: 1 };
/** Shades used by the 3D scene (ON_DARK in components/three/molecule.ts). */
const ELEMENTS = [
  { name: "Carbon", colour: "#6f8fad" },
  { name: "Oxygen", colour: "#19b8a7" },
  { name: "Nitrogen", colour: "#d9e2ea" },
  { name: "Hydrogen", colour: "#ffffff" },
];

/**
 * A real molecule that visitors can turn. Everyone gets rendered stills, one per part. Wide screens swap
 * them for the live model once the section is near, so phones never download the 3D code.
 */
export function Molecule() {
  const box = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const scene = useRef<ReturnType<typeof createExplorer>>(null);
  // Turn, tilt and lighting change every frame, so they live outside React.
  const view = useRef({ yaw: 0, pitch: 0.12, entry: 0, ...ALL_LIT });
  const [part, setPart] = useState<Part | null>(null);
  const [live, setLive] = useState(false);

  const draw = () => {
    if (!scene.current) return;
    const { yaw, pitch, entry, ...lit } = view.current;
    scene.current.render(yaw + entry, pitch, lit);
    const degrees = Math.round((((yaw * 180) / Math.PI + 180) % 360 + 360) % 360) - 180;
    box.current?.setAttribute("aria-valuenow", String(degrees));
    box.current?.setAttribute("aria-valuetext", `Turned ${degrees} degrees`);
  };
  const move = (to: Partial<typeof view.current>) => {
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    gsap.to(view.current, { ...to, duration: still ? 0 : 0.6, ease: "power3.out", overwrite: "auto", onUpdate: draw });
  };

  useEffect(() => {
    const saveData = (navigator as { connection?: { saveData?: boolean } }).connection?.saveData;
    if (saveData || !matchMedia("(min-width: 64rem)").matches) return;
    let gone = false;
    const resize = new ResizeObserver(() => {
      scene.current?.resize();
      draw();
    });
    const near = new IntersectionObserver(
      async ([entry]) => {
        if (!entry.isIntersecting) return;
        near.disconnect();
        try {
          const [three, data] = await Promise.all([
            import("@/components/three/molecule"),
            fetch("/data/molecules/paracetamol.json").then((response) => response.json()),
          ]);
          if (gone) return;
          scene.current = three.createExplorer(canvas.current!, data);
          resize.observe(canvas.current!);
          setLive(true);
        } catch {
          // No WebGL or no connection: the stills stay.
        }
      },
      { rootMargin: "100% 0px" },
    );
    near.observe(box.current!);
    return () => {
      gone = true;
      near.disconnect();
      resize.disconnect();
      scene.current?.dispose();
      scene.current = null;
    };
  }, []);

  // A part turn as the section scrolls in shows that the model is solid.
  useGSAP(() => {
    gsap.matchMedia().add(STAGE, () => {
      gsap.fromTo(
        view.current,
        { entry: -1.1 },
        { entry: 0, ease: "none", onUpdate: draw, scrollTrigger: { trigger: box.current, start: "top bottom", end: "center center", scrub: true } },
      );
    });
  });

  const choose = (id: Part) => {
    const next = part === id ? null : id;
    setPart(next);
    move(next ? { ring: 0, hydroxyl: 0, amide: 0, methyl: 0, [next]: 1 } : ALL_LIT);
  };
  const drag = (e: PointerEvent) => {
    if (!e.currentTarget.hasPointerCapture(e.pointerId)) return;
    gsap.killTweensOf(view.current, "yaw,pitch");
    view.current.yaw += e.movementX * 0.008;
    view.current.pitch = gsap.utils.clamp(-1.2, 1.2, view.current.pitch + e.movementY * 0.008);
    draw();
  };
  const turn = (e: KeyboardEvent) => {
    const step = { ArrowRight: 0.26, ArrowUp: 0.26, ArrowLeft: -0.26, ArrowDown: -0.26 }[e.key];
    if (!step && e.key !== "Home") return;
    e.preventDefault();
    move(step ? { yaw: view.current.yaw + step } : { yaw: 0, pitch: 0.12 });
  };

  return (
    <section id="molecule" className="on-dark bg-deep text-on-deep">
      <div className="wrap section">
        <h2 className="title">{molecule.title}</h2>
        <p className="lead mt-5 max-w-xl text-deep-muted">{molecule.text}</p>

        <div
          ref={box}
          className={`relative -mx-(--gutter) mt-6 aspect-2/1 lg:mx-0 lg:-mt-16 lg:aspect-auto lg:h-[min(56svh,38rem)] ${live ? "cursor-grab touch-pan-y active:cursor-grabbing" : ""}`}
          data-cursor={live ? "rotate" : undefined}
          {...(live && {
            role: "slider",
            tabIndex: 0,
            "aria-label": "Turn the molecule",
            "aria-valuemin": -180,
            "aria-valuemax": 180,
            "aria-valuenow": 0,
            onPointerDown: (e: PointerEvent) => e.currentTarget.setPointerCapture(e.pointerId),
            onPointerMove: drag,
            onKeyDown: turn,
          })}
        >
          {!live &&
            [null, ...parts].map((item) => (
              <Image
                key={item?.id ?? "whole"}
                src={`/images/home/molecule/${item?.id ?? "whole"}.webp`}
                alt={item ? "" : molecule.alt}
                fill
                sizes="(min-width: 1024px) 80vw, 100vw"
                className={`object-contain transition-opacity duration-500 ${(item?.id ?? null) === part ? "" : "opacity-0"}`}
              />
            ))}
          <canvas ref={canvas} className={`size-full ${live ? "" : "invisible"}`} />
        </div>

        <div className="mt-6 flex min-h-11 lg:mt-0 flex-wrap items-center justify-between gap-x-8 gap-y-3 text-deep-muted">
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {ELEMENTS.map(({ name, colour }) => (
              <li key={name} className="flex items-center gap-2">
                <span className={`rounded-full ${name === "Hydrogen" ? "size-2" : "size-3"}`} style={{ background: colour }} aria-hidden />
                {name}
              </li>
            ))}
          </ul>
          {live && (
            <p className="flex items-center gap-4">
              Drag to turn
              <button
                type="button"
                onClick={() => move({ yaw: 0, pitch: 0.12 })}
                className="flex min-h-11 items-center gap-2 font-semibold text-on-deep hover:text-deep-action"
              >
                <RotateCcw className="size-4" aria-hidden />
                Reset
              </button>
            </p>
          )}
        </div>

        <ul className="mt-6 grid gap-x-8 lg:mt-4 lg:grid-cols-3">
          {parts.map(({ id, name, text }) => (
            <li key={id}>
              <button
                type="button"
                aria-pressed={part === id}
                onClick={() => choose(id)}
                className="group h-full w-full border-t border-deep-rule py-5 text-left transition-colors hover:border-white aria-pressed:border-deep-action"
              >
                <span className="subhead block transition-colors group-aria-pressed:text-deep-action">{name}</span>
                <span className="mt-1.5 block max-w-sm text-deep-muted">{text}</span>
              </button>
            </li>
          ))}
        </ul>
        <p className="mt-6 max-w-2xl text-sm text-deep-muted">{molecule.source}</p>
      </div>
    </section>
  );
}
