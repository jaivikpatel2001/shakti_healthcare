import Link from "next/link";
import { quality } from "@/content/home";
import { Chromatogram } from "./Chromatogram";
import { DocumentRequest } from "./DocumentRequest";

export function Quality() {
  return (
    <section id="quality" className="section">
      <div className="wrap relative">
        <h2 className="title max-w-[12ch]">{quality.title}</h2>
        <p className="lead mt-5 max-w-md text-muted">{quality.text}</p>
      </div>
      <div className="lg:-mt-32">
        <Chromatogram />
      </div>
      <div className="wrap mt-[clamp(3.5rem,8vw,7rem)] grid gap-x-16 gap-y-16 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <dl className="space-y-8">
            {quality.topics.map((topic) => (
              <div key={topic.name}>
                <dt className="subhead">{topic.name}</dt>
                <dd className="mt-2 max-w-lg text-muted">{topic.text}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-10 text-muted">
            <Link href="/quality" className="link inline-block py-2 font-semibold">
              Quality and compliance
            </Link>
          </p>
        </div>
        <div className="lg:col-span-6">
          <DocumentRequest />
        </div>
      </div>
    </section>
  );
}
