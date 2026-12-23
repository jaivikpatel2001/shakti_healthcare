import { Figures } from "@/components/plant/Figures";
import { Nameplate } from "@/components/plant/Nameplate";
import { Closing } from "@/components/ui/Closing";
import { PageHead } from "@/components/ui/PageHead";
import { Photo } from "@/components/ui/Photo";
import { photos } from "@/content/photos";
import { cleanArea, flow, plantFigures, utilities } from "@/content/plant";
import { pageMeta } from "@/lib/meta";
import { isPageEnabled } from "@/lib/pages";
import { ComingSoon } from "@/sections/ComingSoon";

const lead = "A plant for pharmaceutical raw materials is laid out around one rule: the material moves forward and never crosses its own path. Here is ours.";
export const metadata = pageMeta("Plant and infrastructure", lead, "/infrastructure");

const zones = {
  open: "bg-panel",
  store: "bg-[#cfe2de] text-[#10263a]",
  process: "bg-[#5fb8ab] text-[#10263a]",
  clean: "bg-[#0a6f66] text-white",
};

export default function Infrastructure() {
  if (!isPageEnabled("/infrastructure")) return <ComingSoon name="infrastructure" />;
  return (
    <>
      <PageHead
        title="The plant, from gate to drum"
        lead={lead}
        photo={photos.hall}
        contents={[
          { id: "flow", label: "How material moves" },
          { id: "data", label: "Plant data" },
          { id: "clean", label: "Clean areas" },
          { id: "utilities", label: "Utilities" },
        ]}
      />

      <section id="flow" className="section wrap">
        <h2 className="title max-w-2xl">Six areas, one direction</h2>
        <p className="mt-4 max-w-2xl text-muted">The darker the area, the more the product is protected from the people and the air around it.</p>
        <ol className="mt-10 grid gap-1 overflow-hidden rounded-br-[2.75rem] sm:grid-cols-2 lg:grid-cols-3">
          {flow.map(({ name, zone, text }, i) => (
            <li key={name} className={`flex min-h-60 flex-col p-6 ${zones[zone]}`}>
              <h3 className="subhead">
                <span className="mr-2 opacity-70">{i + 1}</span>
                {name}
              </h3>
              <p className="mt-auto pt-6">{text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="data" className="bg-panel">
        <div className="wrap section grid items-center gap-x-16 gap-y-12 lg:grid-cols-12">
          <h2 className="sr-only">Plant data</h2>
          <Figures className="lg:col-span-12 lg:mb-10" />
          <div className="lg:col-span-6">
            <Photo photo={photos.manway} sizes="(min-width: 64rem) 45vw, 100vw" className="aspect-4/3 rounded-tl-(--bend)" />
          </div>
          <div className="lg:col-span-6">
            <Nameplate title="Plant data" rows={plantFigures} />
          </div>
        </div>
      </section>

      <section id="clean" className="section wrap">
        <div className="grid gap-x-16 gap-y-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="title">Clean areas protect the powder when it is open</h2>
            <p className="mt-5 text-muted">A closed vessel protects its contents. Drying, milling and packing expose them, so the room has to do that work instead.</p>
          </div>
          <dl className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:col-span-7">
            {cleanArea.map(({ title, text }) => (
              <div key={title}>
                <dt className="subhead">{title}</dt>
                <dd className="mt-2 text-muted">{text}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="mt-14 grid items-start gap-x-6 gap-y-8 md:grid-cols-[1.7fr_1fr]">
          <Photo photo={photos.floor} sizes="(min-width: 48rem) 50vw, 100vw" className="h-[clamp(16rem,38vw,34rem)] rounded-tl-(--bend)" caption="A clean production hall: sealed floor, flush panels, filtered air." />
          <Photo photo={photos.window} sizes="(min-width: 48rem) 30vw, 100vw" className="h-[clamp(16rem,38vw,34rem)] rounded-br-(--bend)" caption="Windows let visitors look in without gowning up." />
        </div>
      </section>

      <section id="utilities" className="bg-panel">
        <div className="wrap section grid gap-x-16 gap-y-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="title">What keeps the vessels running</h2>
            <p className="mb-8 mt-5 text-muted">A buyer sees the reactor. An engineer asks about the utilities, because they decide what the reactor can do.</p>
            <Photo photo={photos.utilities} sizes="(min-width: 64rem) 28vw, 100vw" className="aspect-4/5 rounded-bl-(--bend) max-lg:aspect-16/10" />
          </div>
          <dl className="lg:col-span-8">
            {utilities.map(({ name, why, value }) => (
              <div key={name} className="grid gap-x-8 gap-y-2 border-t border-steel py-5 sm:grid-cols-[12rem_1fr]">
                <dt className="font-plate text-lg font-semibold">{name}</dt>
                <dd>
                  <p className="text-muted">{why}</p>
                  <p className="mt-2">
                    {value}
                  </p>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <Closing title="Walk the line yourself" text="Choose the areas you want to see, and we plan the visit in the order a batch would take." href="/compliance#audit" label="Plan an audit" second={{ href: "/manufacturing", label: "How a batch is made" }} />
    </>
  );
}
