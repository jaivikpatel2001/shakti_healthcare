import Link from "next/link";
import { Closing } from "@/components/ui/Closing";
import { PageHead } from "@/components/ui/PageHead";
import { hiring, openings, teams } from "@/content/company";
import { photos } from "@/content/photos";
import { pageMeta } from "@/lib/meta";
import { isPageEnabled } from "@/lib/pages";
import { ComingSoon } from "@/sections/ComingSoon";

const lead = "Chemists, operators, analysts and engineers work here under one roof, on material that ends up in a medicine.";
export const metadata = pageMeta("Careers", lead, "/careers");

export default function Careers() {
  if (!isPageEnabled("/careers")) return <ComingSoon name="careers" />;
  return (
    <>
      <PageHead
        title="Work where the material is made"
        lead={lead}
        photo={photos.team}
        contents={[
          { id: "openings", label: "Openings" },
          { id: "teams", label: "Teams" },
          { id: "hiring", label: "How we hire" },
        ]}
      />

      <section id="openings" className="section wrap">
        <h2 className="title">Openings</h2>
        <ul className="mt-10">
          {openings.map(({ role, team, place, text }) => (
            <li key={role} className="group grid items-center gap-x-12 gap-y-4 border-t border-steel py-8 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <h3 className="statement transition-colors group-hover:text-action">{role}</h3>
                <p className="mt-1 text-muted">
                  {team}. {place}.
                </p>
              </div>
              <p className="max-w-xl lg:col-span-5">{text}</p>
              <div className="lg:col-span-3 lg:text-right">
                <Link href={`/contact?about=careers&product=${encodeURIComponent(role)}`} className="btn btn-line">
                  Apply<span className="sr-only"> as {role}</span>
                </Link>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section id="teams" className="bg-panel">
        <div className="wrap section grid gap-x-16 gap-y-10 lg:grid-cols-12">
          <h2 className="title lg:col-span-5">Five teams, one batch</h2>
          <ul className="lg:col-span-7">
            {teams.map(({ name, text }) => (
              <li key={name} className="grid gap-x-8 gap-y-1 border-t border-steel py-5 sm:grid-cols-[13rem_1fr]">
                <h3 className="font-plate text-lg font-semibold">{name}</h3>
                <p className="text-muted">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="hiring" className="section wrap">
        <h2 className="title">How we hire</h2>
        <ol className="mt-10 grid gap-x-10 gap-y-8 md:grid-cols-3">
          {hiring.map(({ title, text }, i) => (
            <li key={title} className="border-t-8 border-pipe pt-5">
              <h3 className="subhead">
                <span className="mr-2 text-muted">{i + 1}</span>
                {title}
              </h3>
              <p className="mt-2 text-muted">{text}</p>
            </li>
          ))}
        </ol>
      </section>

      <Closing title="Your job is not on the list?" text="Tell us which team you would strengthen. We keep good letters and call when a place opens." href="/contact?about=careers" label="Write to us about work" second={{ href: "/company", label: "The company" }} />
    </>
  );
}
