import Link from "next/link";
import { Photo } from "@/components/ui/Photo";
import { changeover, equipment, flow, spaces, visit } from "@/content/manufacturing";

export function Changeover() {
  return (
    <section className="bg-ice">
      <div className="wrap section grid gap-x-16 gap-y-12 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <h2 className="title">{changeover.title}</h2>
          <p className="lead mt-5 max-w-md text-muted">{changeover.text}</p>
        </div>
        <ol className="lead lg:col-span-6 lg:mt-24">
          {changeover.steps.map((step) => (
            <li key={step} className="border-t border-ink/15 py-5">
              {step}
            </li>
          ))}
        </ol>
        <p className="text-muted lg:col-span-12">{changeover.note}</p>
      </div>
    </section>
  );
}

export function Equipment() {
  return (
    <section className="section wrap">
      <div className="max-w-3xl lg:ml-[25%]">
        <h2 className="title">{equipment.title}</h2>
        <p className="lead mt-6 max-w-xl text-muted">{equipment.text}</p>
        <Link href="/contact?about=other&product=Equipment+list" className="btn btn-line mt-8">
          Ask for the equipment list
        </Link>
        <p className="mt-8 text-muted">{equipment.note}</p>
      </div>
    </section>
  );
}

/** Five areas stepping down the page, because a batch only ever moves forward. */
export function Flow() {
  return (
    <section className="section wrap">
      <h2 className="title max-w-[14ch]">{flow.title}</h2>
      <p className="lead mt-5 max-w-lg text-muted">{flow.text}</p>
      <ol className="mt-12 grid gap-y-8 lg:mt-10 lg:grid-cols-5">
        {flow.areas.map((area, i) => (
          <li
            key={area.name}
            style={{ "--step": `${i * 3.25}rem` } as React.CSSProperties}
            className="border-l-4 border-brand-teal pl-5 lg:mt-(--step) lg:border-l-0 lg:border-t-4 lg:pl-0 lg:pr-6 lg:pt-4"
          >
            <h3 className="subhead">{area.name}</h3>
            <p className="mt-2 max-w-xs text-muted">{area.text}</p>
          </li>
        ))}
      </ol>
      <p className="mt-12 text-muted">{flow.note}</p>
    </section>
  );
}

/** Layered: the second room overlaps the first, the detail over its setting. */
export function Spaces() {
  const [first, ...rest] = spaces;
  const caption = ({ name, text }: (typeof spaces)[number]) => (
    <>
      <h3 className="subhead mt-5">{name}</h3>
      <p className="mt-2 max-w-md text-muted">{text}</p>
    </>
  );
  return (
    <section className="section bg-mist">
      <h2 className="sr-only">Inside the plant</h2>
      <div className="wrap grid gap-x-8 gap-y-12 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <Photo photo={first.image} sizes="(min-width: 1024px) 56vw, 100vw" className="aspect-4/3 lg:aspect-6/5" />
          {caption(first)}
        </div>
        <div className="space-y-12 lg:col-span-5 lg:pt-28">
          {rest.map((space, i) => (
            <div key={space.name}>
              <Photo photo={space.image} sizes="(min-width: 1024px) 40vw, 100vw" className={`aspect-3/2 ${i ? "" : "lg:-ml-32 lg:border-t-8 lg:border-l-8 lg:border-mist"}`} />
              {caption(space)}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Visit() {
  return (
    <section className="section wrap grid gap-x-16 gap-y-10 lg:grid-cols-12">
      <div className="lg:col-span-7">
        <h2 className="title">{visit.title}</h2>
        <p className="lead mt-5 max-w-lg text-muted">{visit.text}</p>
      </div>
      <div className="lg:col-span-5">
        <ul className="lead list-disc space-y-3 pl-5 marker:text-brand-teal">
          {visit.points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
        <Link href="/contact?about=visit" className="btn btn-primary mt-8">
          Plan a visit
        </Link>
      </div>
    </section>
  );
}
