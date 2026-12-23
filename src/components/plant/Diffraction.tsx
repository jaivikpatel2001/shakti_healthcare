"use client";

import Image from "next/image";
import { useState } from "react";
import { statuses } from "@/content/quality";
import { heightAt, lines, salts } from "@/lib/diffraction";

const [FROM, TO] = [20, 70];
const x = (at: number) => 24 + ((at - FROM) / (TO - FROM)) * 712;
const y = (height: number) => 300 - height * 2.5;
const curve = (salt: (typeof salts)[keyof typeof salts]) =>
  Array.from({ length: 1001 }, (_, i) => FROM + (i / 1000) * (TO - FROM))
    .map((at, i) => `${i ? "L" : "M"}${x(at).toFixed(1)} ${y(heightAt(salt, at)).toFixed(1)}`)
    .join("");

const approved = statuses[2];
const rejected = statuses[3];
const samples = {
  A: { path: curve(salts.sodium), status: rejected, text: "The strong line should stand at 28 degrees. Here it stands at 32. This is table salt, and the label says potassium chloride." },
  B: { path: curve(salts.potassium), status: approved, text: "Every line stands where potassium chloride puts it. The powder is what its label says." },
};
type Id = keyof typeof samples;

/** Two powders that look alike, and the test that tells them apart. The patterns are calculated with Bragg's law, see lib/diffraction.ts. */
export function Diffraction() {
  const [scan, setScan] = useState<{ id: Id; run: number; done: boolean }>();
  const sample = scan && samples[scan.id];

  return (
    <div className="grid items-center gap-x-16 gap-y-12 lg:grid-cols-12">
      <div className="lg:col-span-5">
        <h2 className="title">Two white powders. One is wrong.</h2>
        <p className="lead mt-6 text-muted">Both drums say potassium chloride. Your eye cannot tell them apart, and neither can a balance. An X‑ray can.</p>
        <div className="mt-9 grid grid-cols-2 gap-4 sm:gap-6">
          {(Object.keys(samples) as Id[]).map((id) => (
            <button key={id} type="button" aria-pressed={scan?.id === id} onClick={() => setScan({ id, run: (scan?.run ?? 0) + 1, done: false })} className="group rounded-br-[2.75rem] border border-steel p-4 text-left transition-colors hover:border-action aria-pressed:border-action aria-pressed:bg-panel sm:p-5">
              <Image src={`/images/scope/salt-${id.toLowerCase()}.webp`} alt="" width={720} height={720} sizes="(min-width: 64rem) 16rem, 45vw" className="aspect-square w-full rounded-full border-6 border-steel bg-[#0b2a2c] transition-colors group-hover:border-pipe group-aria-pressed:border-pipe" />
              <span className="subhead mt-4 block">Drum {id}</span>
              <span className="mt-0.5 block font-medium text-action">Scan this powder</span>
            </button>
          ))}
        </div>
      </div>

      <figure className="rounded-tr-(--bend) border border-steel bg-floor p-5 pt-10 sm:p-9 sm:pt-14 lg:col-span-7">
        <svg viewBox="0 0 760 350" className="w-full overflow-visible" role="img" aria-label="Chart of an X-ray powder pattern. Pale bars mark the angles where potassium chloride must answer.">
          {lines(salts.potassium).filter(({ at }) => at < TO).map(({ at, height }) => (
            <path key={at} d={`M${x(at)} 300V${y(height)}`} stroke="var(--pipe)" strokeOpacity="0.45" strokeWidth="13" />
          ))}
          <path d="M24 300H736" stroke="var(--control)" strokeWidth="1.5" />
          {[20, 30, 40, 50, 60, 70].map((at) => (
            <g key={at}>
              <path d={`M${x(at)} 300v8`} stroke="var(--control)" strokeWidth="1.5" />
              <text x={x(at)} y="332" textAnchor="middle" className="fill-muted text-[17px] tabular-nums max-sm:text-[24px]">
                {at}°
              </text>
            </g>
          ))}
          {sample && (
            <g key={scan.run} className="scan">
              <path d={sample.path} pathLength="1" fill="none" stroke="var(--ink)" strokeWidth="2.75" strokeLinejoin="round" onAnimationEnd={() => setScan((now) => now && { ...now, done: true })} />
              <path d="M24 20V300" className="scan-beam" stroke="var(--action)" strokeWidth="2" />
            </g>
          )}
        </svg>
        <figcaption className="mt-5 grid gap-5 border-t border-steel pt-5 sm:min-h-36 sm:grid-cols-[11rem_1fr]">
          <div role="status" className="contents">
            {scan?.done && sample ? (
              <>
                <span className="verdict self-start rounded-lg px-4 py-3 text-center font-plate text-xl font-bold" style={{ background: sample.status.colour, color: sample.status === approved ? "#04231c" : "#fff" }}>
                  {sample.status.name}
                </span>
                <p>{sample.text}</p>
              </>
            ) : (
              <p className="text-muted sm:col-span-2">{scan ? `Scanning drum ${scan.id}.` : "The pale bars show the angles at which potassium chloride must answer. Pick a drum and see whether it does."}</p>
            )}
          </div>
          <p className="small text-muted sm:col-span-2">Patterns calculated from published crystal data, to explain the method. They are not results from our laboratory.</p>
        </figcaption>
      </figure>
    </div>
  );
}
