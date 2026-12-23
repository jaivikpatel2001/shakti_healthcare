import Link from "next/link";
import { Photo } from "@/components/ui/Photo";
import { project, work } from "@/content/research";

export function Work() {
  return (
    <section className="section space-y-20 bg-mist lg:space-y-32">
      {work.map((item, i) => (
        <div key={item.name} className="wrap grid gap-x-16 gap-y-8 lg:grid-cols-12 lg:items-center">
          <Photo
            photo={item.image}
            sizes="(min-width: 1024px) 56vw, 100vw"
            className={`aspect-3/2 ${i ? "lg:order-last lg:col-span-5 lg:col-start-8 lg:aspect-square" : "lg:col-span-7"}`}
          />
          <div className={i ? "lg:col-span-6" : "lg:col-span-5"}>
            <h2 className="title">{item.name}</h2>
            <p className="lead mt-5 max-w-lg text-muted">{item.text}</p>
          </div>
        </div>
      ))}
    </section>
  );
}

export function Project() {
  return (
    <section className="bg-ice">
      <div className="wrap section">
        <h2 className="title">{project.title}</h2>
        <ol className="mt-12 lg:ml-[25%] lg:mt-16">
          {project.steps.map((step) => (
            <li key={step.name} className="grid gap-x-8 gap-y-1 border-t border-ink/15 py-6 md:grid-cols-[14rem_1fr] md:items-baseline">
              <h3 className="statement">{step.name}</h3>
              <p className="lead text-muted">{step.text}</p>
            </li>
          ))}
        </ol>
        <div className="mt-8 lg:ml-[25%]">
          <Link href="/contact?about=partnership" className="btn btn-line">
            Discuss a project
          </Link>
          <p className="mt-8 text-muted">{project.note}</p>
        </div>
      </div>
    </section>
  );
}
