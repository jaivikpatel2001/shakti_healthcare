import { Nameplate } from "@/components/plant/Nameplate";
import { Closing } from "@/components/ui/Closing";
import { PageHead } from "@/components/ui/PageHead";
import { Photo } from "@/components/ui/Photo";
import { photos } from "@/content/photos";
import { figures, layers, people, streams } from "@/content/safety";
import { pageMeta } from "@/lib/meta";
import { isPageEnabled } from "@/lib/pages";
import { ComingSoon } from "@/sections/ComingSoon";

const lead = "Making raw materials means working with solvents, heat and dust. This page says how we keep them away from people and out of the ground, water and air.";
export const metadata = pageMeta("Safety, health and environment", lead, "/safety-environment");

/** From the widest band to the narrowest: each layer leaves less risk for the next one. */
const widths = ["lg:mr-0", "lg:mr-[14%]", "lg:mr-[28%]", "lg:mr-[42%]"];

export default function SafetyEnvironment() {
  if (!isPageEnabled("/safety-environment")) return <ComingSoon name="safety and environment" />;
  return (
    <>
      <PageHead
        title="Everyone goes home, and nothing leaks out"
        lead={lead}
        photo={photos.hygiene}
        contents={[
          { id: "process", label: "Process safety" },
          { id: "people", label: "People" },
          { id: "environment", label: "Environment" },
          { id: "figures", label: "Our figures" },
        ]}
      />

      <section id="process" className="section wrap">
        <h2 className="title max-w-2xl">Four layers between a reaction and an accident</h2>
        <p className="mt-4 max-w-2xl text-muted">They work in this order. Each layer deals with what the one before it could not remove.</p>
        <ol className="mt-10 space-y-1">
          {layers.map(({ title, text }, i) => (
            <li key={title} className={`grid gap-x-10 gap-y-2 card border-l-8 border-pipe p-7 md:grid-cols-[13rem_1fr] ${widths[i]}`}>
              <h3 className="subhead">
                <span className="mr-2 text-muted">{i + 1}</span>
                {title}
              </h3>
              <p className="text-muted">{text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="people" className="bg-panel">
        <div className="wrap section grid items-center gap-x-16 gap-y-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Photo photo={photos.gowned} sizes="(min-width: 64rem) 38vw, 100vw" className="aspect-4/5 rounded-tl-(--bend) max-lg:aspect-16/10" />
          </div>
          <div className="lg:col-span-7">
            <h2 className="title">Rules that protect the person doing the work</h2>
            <dl className="mt-10 grid gap-x-10 gap-y-9 sm:grid-cols-2">
              {people.map(({ title, text }) => (
                <div key={title}>
                  <dt className="subhead">{title}</dt>
                  <dd className="mt-2 text-muted">{text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section id="environment" className="section wrap">
        <h2 className="title max-w-2xl">What a plant takes in has to come out somewhere</h2>
        <dl className="mt-10">
          {streams.map(({ name, what, value }) => (
            <div key={name} className="grid gap-x-10 gap-y-2 border-t border-steel py-6 lg:grid-cols-12">
              <dt className="subhead lg:col-span-3">{name}</dt>
              <dd className="text-muted lg:col-span-5">{what}</dd>
              <dd className="lg:col-span-4">
                {value}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="figures" className="bg-panel">
        <div className="wrap section grid items-center gap-x-16 gap-y-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="title">Figures you can ask us to prove</h2>
            <p className="mt-5 text-muted">Each number comes from a record. Your audit can ask to see it.</p>
          </div>
          <div className="lg:col-span-7">
            <Nameplate title="Safety and environment data" rows={figures} />
          </div>
        </div>
      </section>

      <Closing title="Ask about a hazard or a permit" text="Safety data sheets and environmental documents are part of what your quality team can request." href="/contact?about=documents" label="Ask for documents" />
    </>
  );
}
