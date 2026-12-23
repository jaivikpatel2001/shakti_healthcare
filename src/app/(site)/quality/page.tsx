import { Diffraction } from "@/components/plant/Diffraction";
import { Stickers } from "@/components/plant/Stickers";
import { Closing } from "@/components/ui/Closing";
import { PageHead } from "@/components/ui/PageHead";
import { Photo } from "@/components/ui/Photo";
import { photos } from "@/content/photos";
import { gates, methods, system, units } from "@/content/quality";
import { pageMeta } from "@/lib/meta";
import { isPageEnabled } from "@/lib/pages";
import { ComingSoon } from "@/sections/ComingSoon";

const lead = "A batch passes four gates between the raw material store and the lorry. The people who open the gates are not the people who made the batch.";
export const metadata = pageMeta("Quality control and assurance", lead, "/quality");

export default function Quality() {
  if (!isPageEnabled("/quality")) return <ComingSoon name="quality" />;
  return (
    <>
      <PageHead
        title="Four gates, one signature"
        lead={lead}
        photo={photos.analyst}
        contents={[
          { id: "gates", label: "The four gates" },
          { id: "status", label: "Status labels" },
          { id: "laboratory", label: "The laboratory" },
          { id: "test", label: "Try a test" },
          { id: "system", label: "The quality system" },
        ]}
      />

      <section id="gates" className="section wrap">
        <h2 className="title max-w-2xl">Where a batch can be stopped</h2>
        <ol className="relative mt-10">
          <li className="run-down left-0 w-2!" aria-hidden />
          {gates.map(({ title, when, text, evidence }, i) => (
            <li key={title} className="relative grid gap-x-10 gap-y-4 pb-14 pl-12 last:pb-0 lg:grid-cols-12">
              <span className="absolute -left-4 top-0 grid size-10 place-items-center rounded-full bg-pipe font-plate text-2xl font-semibold text-[#06373a]" aria-hidden>
                {i + 1}
              </span>
              <div className="lg:col-span-4">
                <h3 className="subhead">{title}</h3>
                <p className="text-muted">{when}</p>
              </div>
              <p className="lg:col-span-5">{text}</p>
              <ul className="space-y-1 text-muted lg:col-span-3">
                {evidence.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </section>

      <section id="status" className="overflow-x-clip bg-panel">
        <div className="wrap section">
          <h2 className="title mb-14 max-w-2xl">Four labels everyone on the floor can read</h2>
          <Stickers />
        </div>
      </section>

      <section id="laboratory" className="section wrap">
        <div className="grid items-start gap-x-16 gap-y-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Photo photo={photos.autosampler} sizes="(min-width: 64rem) 38vw, 100vw" className="aspect-4/5 rounded-tr-(--bend) max-lg:aspect-16/10" />
          </div>
          <div className="min-w-0 lg:col-span-7">
            <h2 className="title">One department tests. Another decides.</h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              {units.map(({ name, role, text }) => (
                <div key={name} className="card p-7">
                  <h3 className="subhead">
                    {name} {role}
                  </h3>
                  <p className="mt-2 text-muted">{text}</p>
                </div>
              ))}
            </div>
            <h3 className="subhead mt-12">Methods a raw material is tested with</h3>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full min-w-120 text-left">
                <thead className="small text-muted">
                  <tr>
                    <th className="py-2 pr-4 font-medium">Method</th>
                    <th className="py-2 pr-4 font-medium">Answers</th>
                    <th className="py-2 font-medium">Usual instrument</th>
                  </tr>
                </thead>
                <tbody>
                  {methods.map(({ name, use, kit }) => (
                    <tr key={name} className="border-t border-steel align-top">
                      <th className="py-3 pr-4 font-semibold">{name}</th>
                      <td className="py-3 pr-4 text-muted">{use}</td>
                      <td className="py-3 text-muted">{kit}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      <section id="test" className="bg-panel">
        <div className="wrap section">
          <Diffraction />
        </div>
      </section>

      <section id="system">
        <div className="wrap section">
          <h2 className="title max-w-2xl">What happens on the days that do not go to plan</h2>
          <dl className="mt-10 grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {system.map(({ title, text }) => (
              <div key={title}>
                <dt className="subhead">{title}</dt>
                <dd className="mt-2 text-muted">{text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <Closing title="Read the evidence" text="Ask for the documents of one material, or come and open a batch record with us." href="/contact?about=documents" label="Ask for documents" second={{ href: "/compliance", label: "Compliance" }} />
    </>
  );
}
