import { mailto } from "@/config/site";
import { hiring, openings, teams } from "@/content/careers";

export function Teams() {
  return (
    <section className="section wrap">
      <h2 className="title">{teams.title}</h2>
      <dl className="mt-12 lg:ml-[25%] lg:mt-16">
        {teams.items.map((team) => (
          <div key={team.name} className="grid gap-x-8 gap-y-2 border-t border-rule py-7 md:grid-cols-[19rem_1fr] md:items-baseline">
            <dt className="statement">{team.name}</dt>
            <dd className="lead max-w-lg text-muted">{team.text}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

const cv = (job = "") => mailto(job ? `Application: ${job}` : "Job application", "Team or job:\nName:\nWhere you live:\n\nPlease attach your CV.\n");

export function Openings() {
  return (
    <section className="section bg-mist">
      <div className="wrap grid gap-x-16 gap-y-8 lg:grid-cols-12">
        <h2 className="title lg:col-span-5">{hiring.title}</h2>
        <div className="lg:col-span-7">
          {openings.length ? (
            <ul>
              {openings.map((job) => (
                <li key={job.title} className="border-t border-rule py-6">
                  <h3 className="subhead">{job.title}</h3>
                  <p className="mt-1 font-medium">{job.place}</p>
                  <p className="mt-2 max-w-lg text-muted">{job.text}</p>
                  <a href={cv(job.title)} className="link mt-3 inline-block py-1 font-semibold text-action">
                    Apply for this job
                  </a>
                </li>
              ))}
            </ul>
          ) : (
            <p className="statement">{hiring.empty}</p>
          )}
          <a href={cv()} className="btn btn-primary mt-8">
            Send your CV
          </a>
          <p className="mt-8 text-muted">{hiring.note}</p>
        </div>
      </div>
    </section>
  );
}
