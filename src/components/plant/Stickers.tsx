import { Check } from "lucide-react";
import { checks, statuses } from "@/content/quality";

/** The four labels as the paper stickers they are. They are stuck on one after another as the visitor scrolls. */
export const Stickers = () => (
  <ol className="grid gap-x-6 gap-y-12 sm:grid-cols-2 xl:grid-cols-4">
    {statuses.map(({ name, colour, text, done }, i) => (
      <li key={name}>
        <div className="sticker bg-white text-[#0d2b2c]" style={{ "--i": i } as React.CSSProperties}>
          <h3 className="px-5 py-6 font-plate text-[clamp(1.75rem,2.4vw,2.5rem)] font-bold leading-none" style={{ background: colour }}>
            {name}
          </h3>
          <ul className="px-5 pb-4 pt-2">
            {checks.map((check, n) => (
              <li key={check} className="flex items-center justify-between border-b border-[#c9d8d6] py-3 font-medium last:border-0">
                {check}
                <span className="grid size-6 place-items-center border-2 border-[#0d2b2c]">
                  {n < done && <Check className="size-5" strokeWidth={3} aria-hidden />}
                  <span className="sr-only">{n < done ? ": yes" : ": not yet"}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
        <p className="mt-6 text-muted">{text}</p>
      </li>
    ))}
  </ol>
);
