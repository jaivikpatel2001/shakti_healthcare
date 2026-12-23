import { Photo } from "@/components/ui/Photo";
import { certificates, teams, tests, trace } from "@/content/quality";
import { DocumentRequest } from "@/sections/home/DocumentRequest";

export function Teams() {
  return (
    <section className="section wrap grid gap-x-8 gap-y-14 lg:grid-cols-12">
      {teams.map((team, i) => (
        <div key={team.name} className={i ? "lg:col-span-5 lg:pt-40" : "lg:col-span-7"}>
          <Photo photo={team.image} sizes="(min-width: 1024px) 56vw, 100vw" className={`aspect-4/3 ${i ? "lg:aspect-square" : ""}`} />
          <h2 className="statement mt-7">{team.name}</h2>
          <p className="lead mt-3 max-w-lg text-muted">{team.text}</p>
        </div>
      ))}
    </section>
  );
}

export function Tests() {
  return (
    <section className="section bg-mist">
      <div className="wrap">
        <h2 className="title max-w-[14ch]">{tests.title}</h2>
        <dl className="mt-12 grid gap-x-12 gap-y-12 sm:grid-cols-2 lg:mt-20 lg:grid-cols-3">
          {tests.items.map((test) => (
            <div key={test.name}>
              <dt className="subhead">{test.question}</dt>
              <dd className="mt-3 max-w-sm">
                <span className="font-semibold text-action">{test.name}.</span> <span className="text-muted">{test.text}</span>
              </dd>
            </div>
          ))}
        </dl>
        <p className="mt-14 text-muted">{tests.note}</p>
      </div>
    </section>
  );
}

/** One unbroken line from the finished drum back to the raw materials. */
export function Trace() {
  return (
    <section className="bg-ice">
      <div className="wrap section grid gap-x-16 gap-y-12 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <h2 className="title">{trace.title}</h2>
          <p className="lead mt-5 max-w-md text-muted">{trace.text}</p>
          <Photo photo={trace.image} sizes="(min-width: 1024px) 45vw, 100vw" className="mt-12 aspect-4/3 lg:sticky lg:top-24" />
        </div>
        <ol className="lg:col-span-5 lg:col-start-8">
          {trace.steps.map((step) => (
            <li key={step.name} className="border-l-4 border-brand-teal pb-10 pl-7 last:pb-0">
              <h3 className="subhead">{step.name}</h3>
              <p className="mt-2 text-muted">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Certificates() {
  return (
    <section className="section wrap grid gap-x-16 gap-y-14 lg:grid-cols-12">
      <div className="lg:col-span-6">
        <h2 className="title">{certificates.title}</h2>
        <p className="lead mt-6 max-w-lg text-muted">{certificates.text}</p>
        <p className="mt-6 max-w-lg text-muted">{certificates.note}</p>
      </div>
      <div id="documents" className="lg:col-span-6">
        <DocumentRequest />
      </div>
    </section>
  );
}
