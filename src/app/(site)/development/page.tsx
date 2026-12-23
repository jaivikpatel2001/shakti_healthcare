import { Nameplate } from "@/components/plant/Nameplate";
import { ScaleDrawing } from "@/components/plant/ScaleDrawing";
import { Closing } from "@/components/ui/Closing";
import { PageHead } from "@/components/ui/PageHead";
import { Photo } from "@/components/ui/Photo";
import { improvement, laboratory, path, questions } from "@/content/development";
import { photos } from "@/content/photos";
import { pageMeta } from "@/lib/meta";
import { isPageEnabled } from "@/lib/pages";
import { ComingSoon } from "@/sections/ComingSoon";

const lead = "Development answers two questions: how to make a new material, and how to make a current one better. Both end on the plant floor.";
export const metadata = pageMeta("Process development and scale-up", lead, "/development");

export default function Development() {
  if (!isPageEnabled("/development")) return <ComingSoon name="development" />;
  return (
    <>
      <PageHead
        title="From a gram to a batch"
        lead={lead}
        photo={photos.solution}
        contents={[
          { id: "path", label: "The way to the plant" },
          { id: "scale", label: "Why size matters" },
          { id: "improvement", label: "Improving a process" },
          { id: "start", label: "What we need from you" },
        ]}
      />

      <section id="path" className="section wrap">
        <h2 className="title max-w-2xl">Five stages, and each has to earn the next</h2>
        <ol className="mt-12 grid gap-x-6 gap-y-10 lg:grid-cols-5 lg:items-end">
          {path.map(({ title, place, text, result }, i) => (
            // On wide screens each stage stands one step higher than the last.
            <li key={title} className="card flex flex-col border-t-8 border-pipe p-6 lg:min-h-(--step)" style={{ "--step": `${22 + i * 2.5}rem` } as React.CSSProperties}>
              <p className="small text-muted">{place}</p>
              <h3 className="subhead mt-1">{title}</h3>
              <p className="mt-3 text-muted">{text}</p>
              <p className="mt-auto pt-5 font-medium">{result}</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="scale" className="bg-panel">
        <div className="wrap section grid items-center gap-x-16 gap-y-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <ScaleDrawing />
          </div>
          <div className="lg:col-span-5">
            <h2 className="title">Volume grows faster than the wall around it</h2>
            <p className="mt-6 text-muted">
              Between a 1-litre flask and a 5,000-litre vessel of the same shape, volume grows 5,000 times and the cooling wall only about 290 times. Heat that left in seconds on the bench needs much longer in the plant.
            </p>
            <p className="mt-4 text-muted">So the reaction has to give off its heat more slowly: a longer addition, a smaller charge, a different solvent. Those choices are made in the laboratory, on purpose.</p>
          </div>
        </div>
      </section>

      <section id="improvement" className="section wrap grid gap-x-16 gap-y-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 className="title">A validated process can still get better</h2>
          <p className="mb-8 mt-5 text-muted">Every batch leaves data behind. Reading it across many batches shows drift long before a result fails. A change then goes through change control, and customers it affects hear first.</p>
          <Photo photo={photos.bench} sizes="(min-width: 64rem) 38vw, 100vw" className="aspect-4/3 rounded-tr-(--bend)" />
        </div>
        <div className="lg:col-span-7">
          <dl className="grid gap-x-10 gap-y-9 sm:grid-cols-2">
            {improvement.map(({ title, text }) => (
              <div key={title}>
                <dt className="subhead">{title}</dt>
                <dd className="mt-2 text-muted">{text}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-12">
            <Nameplate title="Development data" rows={laboratory} />
          </div>
        </div>
      </section>

      <section id="start" className="border-t border-steel">
        <div className="wrap section grid gap-x-16 gap-y-8 lg:grid-cols-12">
          <h2 className="title lg:col-span-5">What we need from you to start</h2>
          <ul className="lg:col-span-7">
            {questions.map((question) => (
              <li key={question} className="border-t border-steel py-4 text-lg first:border-t-0 first:pt-0">
                {question}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Closing title="Have a material in mind?" text="Send what you know. If we are not the right plant for it, we say so early." href="/contact?about=development" label="Describe your material" />
    </>
  );
}
