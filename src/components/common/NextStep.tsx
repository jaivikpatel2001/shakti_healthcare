import { ArrowRight } from "lucide-react";
import Link from "next/link";

/** Closes an inner page: the page that follows naturally, and the way to a quote. */
export function NextStep({ href, label, text }: { href: string; label: string; text: string }) {
  // The arrow stays on the line of the last word.
  const last = label.lastIndexOf(" ") + 1;
  return (
    <section className="wrap py-[clamp(3rem,6vw,5rem)]">
      <div className="on-dark cut flex flex-col gap-x-16 gap-y-10 bg-field p-7 text-on-field sm:p-12 lg:flex-row lg:items-end lg:justify-between lg:p-16 lg:pr-28">
        <Link href={href} className="group block max-w-3xl">
          <span className="title block">
            {label.slice(0, last)}
            <span className="whitespace-nowrap">
              {label.slice(last)} <ArrowRight className="inline size-[0.8em] transition-transform duration-300 group-hover:translate-x-2" aria-hidden />
            </span>
          </span>
          <span className="lead mt-3 block font-medium">{text}</span>
        </Link>
        <Link href="/contact" className="btn shrink-0 self-start border-current hover:bg-on-field hover:text-field lg:self-end">
          Request a quote
        </Link>
      </div>
    </section>
  );
}
