import { Figures } from "@/components/plant/Figures";
import { Closing } from "@/components/ui/Closing";
import { PageHead } from "@/components/ui/PageHead";
import { facts, leaders, principles } from "@/content/company";
import { photos } from "@/content/photos";
import { pageMeta } from "@/lib/meta";
import { isPageEnabled } from "@/lib/pages";
import { ComingSoon } from "@/sections/ComingSoon";

const lead = "Shakti Healthcare makes pharmaceutical raw materials for companies that turn them into medicines.";
export const metadata = pageMeta("The company", lead, "/company");

export default function Company() {
  if (!isPageEnabled("/company")) return <ComingSoon name="company" />;
  return (
    <>
      <PageHead
        title="A manufacturer, and nothing else"
        lead={lead}
        photo={photos.building}
        contents={[
          { id: "principles", label: "How we work" },
          { id: "leadership", label: "Leadership" },
        ]}
      />

      <section className="section wrap grid items-start gap-x-16 gap-y-10 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <h2 className="title">What we make is what we are</h2>
          <p className="lead mt-6 max-w-lg text-muted">The company runs the plant, employs the people in it and signs for every batch that leaves.</p>
        </div>
        <dl className="card px-7 py-4 sm:px-9 lg:col-span-6">
          {facts.map(([name, value]) => (
            <div key={name} className="grid gap-x-6 gap-y-1 border-b border-steel py-4 last:border-0 sm:grid-cols-[11rem_1fr]">
              <dt className="text-muted">{name}</dt>
              <dd>
                {value}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="bg-panel">
        <div className="wrap section">
          <h2 className="title mb-14">The plant in four numbers</h2>
          <Figures />
        </div>
      </section>

      <section id="principles" className="wrap pt-[clamp(4.5rem,9vw,9rem)] pb-[clamp(4.5rem,9vw,9rem)]">
        <h2 className="title">How we work</h2>
        <dl className="mt-8">
          {principles.map(({ title, text }) => (
            <div key={title} className="grid gap-x-16 gap-y-2 border-t border-steel py-7 lg:grid-cols-12">
              <dt className="subhead lg:col-span-5">{title}</dt>
              <dd className="max-w-2xl text-muted lg:col-span-7">{text}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="leadership" className="bg-panel">
        <div className="wrap section">
          <h2 className="title">Who is responsible</h2>
          <ul className="mt-10 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {leaders.map(({ role, name, text }) => (
              <li key={role}>
                <h3 className="subhead">{role}</h3>
                <p className="mt-2">
                  {name}
                </p>
                <p className="mt-3 text-muted">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Closing title="Meet the people behind a batch" text="An audit is the quickest way to judge a manufacturer." href="/compliance#audit" label="Plan an audit" second={{ href: "/careers", label: "Work with us" }} />
    </>
  );
}
