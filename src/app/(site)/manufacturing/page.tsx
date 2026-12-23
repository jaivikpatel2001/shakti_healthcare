import { Station } from "@/components/plant/Station";
import { Closing } from "@/components/ui/Closing";
import { PageHead } from "@/components/ui/PageHead";
import { Photo } from "@/components/ui/Photo";
import { photos } from "@/content/photos";
import { steps } from "@/content/process";
import { pageMeta } from "@/lib/meta";
import { isPageEnabled } from "@/lib/pages";
import { ComingSoon } from "@/sections/ComingSoon";

const lead = "Seven steps turn released raw materials into a labelled drum of powder. Each one has limits, a record and a test that has to pass before the next step starts.";
export const metadata = pageMeta("How a batch is made", lead, "/manufacturing");

const record = [
  { title: "Before the batch", text: "The master instruction is copied, numbered and issued by quality. The vessel shows its last cleaning and its last product." },
  { title: "During the batch", text: "Weights, times, temperatures and signatures are written down when they happen, by the person who did the work." },
  { title: "After the batch", text: "Yield is compared with the expected range. A result outside it is explained before anyone calls the batch complete." },
];

export default function Manufacturing() {
  if (!isPageEnabled("/manufacturing")) return <ComingSoon name="manufacturing" />;
  return (
    <>
      <PageHead title="How a batch is made" lead={lead} photo={photos.tanks} glass contents={[...steps.map(({ id, name }) => ({ id, label: name })), { id: "record", label: "The batch record" }]} />

      <section className="overflow-hidden">
        <ol className="wrap section relative grid gap-24 lg:gap-32">
          <li className="absolute inset-y-0 left-(--gutter) w-[calc((100%-2*var(--gutter))*0.4167)] max-lg:hidden" aria-hidden>
            <span className="run-down left-[calc(50%-7px)]" />
          </li>
          {steps.map(({ id, name, detail, goesIn, comesOut, controls }, i) => (
            <li key={id} id={id} className="relative grid items-center gap-x-16 gap-y-8 lg:grid-cols-12">
              <Station id={id} still={`/images/scope/step-${id}.webp`} className="w-full max-w-xl lg:col-span-5" />
              <div className="lg:col-span-7">
                <h2 className="display">
                  <span className="mr-[0.35em] text-pipe">{i + 1}</span>
                  {name}
                </h2>
                <p className="lead mt-6 max-w-(--measure)">{detail}</p>
                <div className="mt-8 grid gap-x-12 gap-y-6 border-t border-steel pt-6 sm:grid-cols-[14rem_1fr]">
                  <dl className="space-y-4">
                    {[
                      ["Goes in", goesIn],
                      ["Comes out", comesOut],
                    ].map(([label, value]) => (
                      <div key={label}>
                        <dt className="small text-muted">{label}</dt>
                        <dd className="font-medium">{value}</dd>
                      </div>
                    ))}
                  </dl>
                  <div>
                    <h3 className="small text-muted">Held within limits</h3>
                    <ul className="mt-1 space-y-1">
                      {controls.map((control) => (
                        <li key={control}>{control}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section id="record" className="bg-panel">
        <div className="wrap section grid items-center gap-x-16 gap-y-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h2 className="title">The batch record is written while the batch is made</h2>
            <dl className="mt-8 space-y-6">
              {record.map(({ title, text }) => (
                <div key={title}>
                  <dt className="subhead">{title}</dt>
                  <dd className="mt-1 text-muted">{text}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="lg:col-span-6">
            <Photo photo={photos.team} sizes="(min-width: 64rem) 45vw, 100vw" className="aspect-4/3 rounded-tr-(--bend)" />
          </div>
        </div>
      </section>

      <Closing title="See where it happens" text="Stores, production, clean areas and utilities, in the order a material meets them." href="/infrastructure" label="Infrastructure" second={{ href: "/quality", label: "Quality" }} />
    </>
  );
}
