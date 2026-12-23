"use client";

import { useId, useState } from "react";
import { scale } from "@/content/research";

const SIZES = [1, 10, 100, 1000, 10000];
const LARGEST = SIZES[SIZES.length - 1];
const litres = (size: number) => `${size.toLocaleString("en-GB")} ${size === 1 ? "litre" : "litres"}`;
/** Same shape, so every length grows with the cube root of the volume. */
const width = (size: number) => Math.cbrt(size / LARGEST) * 100;
/** Wall area grows with the square of the length, volume with the cube: area per litre falls as one over the length. */
const wall = (size: number) => 100 / Math.cbrt(size);

/** Drag to grow a vessel and watch the wall that cools each litre run out. */
export function Scale() {
  const id = useId();
  const [step, setStep] = useState(2);
  const size = SIZES[step];
  const share = wall(size);

  return (
    <section className="section wrap grid gap-x-16 gap-y-12 lg:grid-cols-12">
      <div className="lg:col-span-6">
        <h2 className="title">{scale.title}</h2>
        <p className="lead mt-5 max-w-lg text-muted">{scale.text}</p>

        <label htmlFor={id} className="mt-12 block font-semibold">
          {scale.label}
        </label>
        <input
          id={id}
          type="range"
          min={0}
          max={SIZES.length - 1}
          value={step}
          onChange={(event) => setStep(Number(event.target.value))}
          aria-valuetext={litres(size)}
          className="mt-2 h-11 w-full max-w-lg cursor-grab accent-action"
        />
        <ul className="flex max-w-lg justify-between text-[0.9375rem] tabular-nums text-muted" aria-hidden>
          {SIZES.map((item) => (
            <li key={item}>{item.toLocaleString("en-GB")} L</li>
          ))}
        </ul>
        <p className="mt-10" aria-live="polite">
          <span className="block text-[clamp(3.25rem,2rem+4.4vw,6.5rem)] font-medium leading-none tracking-[-0.04em] tabular-nums">
            {share < 10 ? share.toFixed(1) : Math.round(share)}%
          </span>
          <span className="lead mt-3 block max-w-sm">
            {step ? `of the wall per litre that a 1 litre vessel has, at ${litres(size)}` : "The wall per litre in a 1 litre vessel, as the starting point"}
          </span>
        </p>
      </div>
      {/* All five vessels stand on one corner, so the jump between sizes is plain. */}
      <div className="lg:col-span-6 lg:self-end">
        <div className="relative aspect-square" aria-hidden>
          {SIZES.map((item, i) => (
            <div
              key={item}
              style={{ width: `${width(item)}%`, borderBottomRightRadius: "24%" }}
              className={`absolute bottom-0 left-0 aspect-square border transition-colors duration-500 ${
                i <= step ? "border-paper bg-brand-teal" : "border-control"
              }`}
            />
          )).reverse()}
        </div>
        <p className="mt-4 max-w-md text-[0.9375rem] text-muted">{scale.note}</p>
      </div>
    </section>
  );
}
