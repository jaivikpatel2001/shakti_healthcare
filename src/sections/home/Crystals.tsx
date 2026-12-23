"use client";

import { useId, useState, type ReactNode } from "react";
import { Photo } from "@/components/ui/Photo";
import { research } from "@/content/home";

const { crystals } = research;
const COLUMN = "px-(--gutter) lg:col-span-5 lg:col-start-8 lg:pl-6 lg:pr-[max(var(--gutter),calc(50vw-45rem))]";
const SIZES = "(min-width: 1024px) 40vw, 80vw";

/** A polarising filter turned by hand. The light it lets through follows the square of the sine of the angle. */
export function Crystals({ bench }: { bench: ReactNode }) {
  const id = useId();
  const [angle, setAngle] = useState(0);

  // On wide screens the text and the filter stand beside the picture. On a phone the filter stays right under it.
  return (
    <div className="grid gap-y-14 lg:grid-cols-12 lg:grid-rows-[auto_1fr]">
      <div className="relative aspect-square lg:col-span-7 lg:row-span-2 lg:aspect-7/6">
        <div className="absolute left-0 top-0 h-[78%] w-[66%] lg:h-full lg:w-[58%]">{bench}</div>
        <div className="lens absolute bottom-0 right-(--gutter) aspect-square w-[70%] overflow-hidden ring-8 ring-mist lg:right-0 lg:w-[66%]">
          <Photo photo={crystals.open} sizes={SIZES} className="h-full" />
          <div className="absolute inset-0" style={{ opacity: Math.sin((angle * Math.PI) / 180) ** 2 }}>
            <Photo photo={crystals.crossed} sizes={SIZES} className="h-full" />
          </div>
        </div>
      </div>
      <div className={`max-lg:-mt-8 lg:row-start-2 lg:mt-12 ${COLUMN}`}>
        <label htmlFor={id} className="font-semibold">
          {crystals.label}
        </label>
        <input
          id={id}
          type="range"
          max={90}
          value={angle}
          onChange={(event) => setAngle(Number(event.target.value))}
          aria-valuetext={`${angle} degrees`}
          className="mt-1 block h-11 w-full cursor-grab accent-action"
        />
        <p className="mt-1 max-w-lg text-[0.9375rem] text-muted">{crystals.note}</p>
      </div>
      <div className={`lg:row-start-1 lg:pt-10 ${COLUMN}`}>
        <h2 className="title">{research.title}</h2>
        <p className="lead mt-6 max-w-xl text-muted">{research.text}</p>
      </div>
    </div>
  );
}
