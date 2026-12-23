import Link from "next/link";
import { Loop } from "@/components/animations/Loop";
import { SampleNote } from "@/components/ui/SampleNote";
import { sustainability } from "@/content/home";

export function Sustainability() {
  return (
    <section id="sustainability" className="on-dark section relative overflow-hidden bg-field text-on-field">
      {/* Water, the first of the three topics. Wide screens only: on a phone it would sit behind the text. */}
      <Loop src="/animations/ripple.json" className="absolute -bottom-72 -left-40 hidden size-176 opacity-60 lg:block" />
      <div className="wrap relative">
        <h2 className="display max-w-[15ch]">{sustainability.title}</h2>
        <div className="mt-14 lg:ml-[41.666%] lg:mt-24">
          <dl className="space-y-5">
            {sustainability.topics.map((topic) => (
              <div key={topic.name} className="grid gap-x-8 gap-y-1 sm:grid-cols-[13rem_1fr] sm:items-baseline">
                <dt className="subhead">{topic.name}</dt>
                <dd className="font-medium">{topic.text}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-10 font-medium">
            <Link href="/sustainability" className="link inline-block py-2 font-semibold">
              Sustainability and CSR
            </Link>
          </p>
          {sustainability.topics.some((topic) => topic.sample) && <SampleNote className="mt-2 font-medium" />}
        </div>
      </div>
    </section>
  );
}
