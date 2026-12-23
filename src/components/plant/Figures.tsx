import { plantCounts } from "@/content/plant";

/** The plant in numbers. They count up as they come into view, in CSS; screen readers get the plain number. */
export const Figures = ({ className = "" }: { className?: string }) => (
  <dl className={`grid grid-cols-2 gap-x-8 gap-y-10 lg:grid-cols-4 ${className}`}>
    {plantCounts.map(({ value, unit, label }) => (
      <div key={label} className="flex flex-col-reverse justify-end border-t-8 border-pipe pt-5">
        <dt className="mt-2 max-w-52 text-muted">{label}</dt>
        <dd className="font-plate text-[clamp(2.5rem,1.4rem+4.2vw,6rem)] font-semibold leading-none tracking-[-0.045em]">
          <span className="sr-only">
            {value} {unit}
          </span>
          <span aria-hidden>
            <span className="count" style={{ "--to": value } as React.CSSProperties} />
            {unit && <span className="ml-[0.18em] text-[0.42em] tracking-[-0.02em]">{unit}</span>}
          </span>
        </dd>
      </div>
    ))}
  </dl>
);
