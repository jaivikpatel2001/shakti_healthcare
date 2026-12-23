import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp } from "lucide-react";
import { Loop } from "@/components/animations/Loop";
import { Photo } from "@/components/ui/Photo";
import { SampleNote } from "@/components/ui/SampleNote";
import { community, measures, solvent, water, workingWell } from "@/content/sustainability";

export function Water() {
  return (
    <section className="grid gap-y-10 py-[clamp(4.5rem,10vw,10rem)] lg:grid-cols-12 lg:items-center">
      <Photo photo={water.image} sizes="(min-width: 1024px) 58vw, 100vw" className="aspect-4/3 lg:col-span-7" />
      <div className="px-(--gutter) lg:col-span-5 lg:pl-16 lg:pr-[max(var(--gutter),calc(50vw-45rem))]">
        <h2 className="title">{water.title}</h2>
        <p className="lead mt-5 max-w-md text-muted">{water.text}</p>
        {water.sample && <SampleNote className="mt-5 text-muted" />}
      </div>
    </section>
  );
}

/** Each step owns one corner of a single closed track, read clockwise. An arrow marks the way into the next. */
const CORNERS = [
  { cell: "border-l-8 border-t-8", arrow: ArrowRight, at: "right-0 -top-1 -translate-y-1/2 translate-x-1/2" },
  { cell: "border-r-8 border-t-8", arrow: ArrowDown, at: "bottom-0 -right-1 translate-x-1/2 translate-y-1/2" },
  { cell: "border-b-8 border-r-8 sm:col-start-2 sm:row-start-2", arrow: ArrowLeft, at: "-bottom-1 left-0 -translate-x-1/2 translate-y-1/2" },
  { cell: "border-b-8 border-l-8 sm:col-start-1 sm:row-start-2", arrow: ArrowUp, at: "-left-1 top-0 -translate-x-1/2 -translate-y-1/2" },
];

export function Solvent() {
  return (
    <section className="on-dark section relative overflow-hidden bg-field text-on-field">
      <Loop src="/animations/ripple.json" className="absolute -right-52 -top-64 hidden size-176 opacity-50 lg:block" />
      <div className="wrap relative">
        <h2 className="title max-w-[12ch]">{solvent.title}</h2>
        <ol className="mt-12 max-sm:border-l-8 max-sm:border-current sm:grid sm:grid-cols-2 lg:mt-20">
          {solvent.steps.map((step, i) => {
            const { cell, arrow: Arrow, at } = CORNERS[i];
            return (
              <li key={step.name} className={`relative border-current p-6 max-sm:border-0 sm:p-10 lg:p-14 ${cell}`}>
                <h3 className="statement">{step.name}</h3>
                <p className="lead mt-3 max-w-sm font-medium">{step.text}</p>
                <span className={`absolute z-10 hidden size-12 place-items-center bg-field sm:grid ${at}`} aria-hidden>
                  <Arrow className="size-8" />
                </span>
              </li>
            );
          })}
        </ol>
        {solvent.sample && <SampleNote className="mt-10 font-medium" />}
      </div>
    </section>
  );
}

export function WorkingWell() {
  return (
    <section className="section wrap">
      <h2 className="sr-only">Energy and safety</h2>
      <dl className="grid gap-x-16 gap-y-14 md:grid-cols-2">
        {workingWell.map((item, i) => (
          <div key={item.name} className={i % 2 ? "md:pt-24" : ""}>
            <dt className="title">{item.name}</dt>
            <dd className="lead mt-4 max-w-md text-muted">{item.text}</dd>
          </div>
        ))}
      </dl>
      {workingWell.some((item) => item.sample) && <SampleNote className="mt-14 text-muted" />}
    </section>
  );
}

export function Community() {
  return (
    <section id="csr" className="section bg-ice">
      <div className="wrap">
        <h2 className="display max-w-[14ch]">{community.title}</h2>
        <p className="lead mt-6 max-w-xl text-muted">{community.text}</p>
        <dl className="mt-14 space-y-8 lg:ml-[33.333%] lg:mt-20">
          {community.topics.map((topic) => (
            <div key={topic.name} className="grid gap-x-8 gap-y-1 sm:grid-cols-[15rem_1fr] sm:items-baseline">
              <dt className="statement">{topic.name}</dt>
              <dd className="lead max-w-lg text-muted">{topic.text}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-12 space-y-2 text-muted lg:ml-[33.333%]">
          <p>{community.note}</p>
          {community.sample && <SampleNote />}
        </div>
      </div>
    </section>
  );
}

export function Measures() {
  return (
    <section className="section bg-mist">
      <div className="wrap grid gap-x-16 gap-y-10 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <h2 className="title">{measures.title}</h2>
          <p className="lead mt-5 max-w-md text-muted">{measures.text}</p>
        </div>
        <div className="lg:col-span-6">
          <ul className="statement space-y-3">
            {measures.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p className="mt-8 text-muted">{measures.note}</p>
        </div>
      </div>
    </section>
  );
}
