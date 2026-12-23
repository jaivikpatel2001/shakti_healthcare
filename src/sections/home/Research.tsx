import Link from "next/link";
import { Photo } from "@/components/ui/Photo";
import { research } from "@/content/home";
import { Crystals } from "./Crystals";

/** Layered: the bench gives the setting, the round microscope view over it gives the evidence. */
export function Research() {
  return (
    <section id="research" className="section bg-mist">
      <Crystals bench={<Photo photo={research.image} sizes="(min-width: 1024px) 40vw, 100vw" className="size-full" />} />
      <div className="wrap mt-16 lg:mt-24">
        <dl className="grid gap-x-16 gap-y-8 md:grid-cols-2">
          {research.topics.map((topic) => (
            <div key={topic.name}>
              <dt className="subhead">{topic.name}</dt>
              <dd className="mt-2 max-w-lg text-muted">{topic.text}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-10 text-muted">{research.note}</p>
        <p className="mt-3 text-muted">
          <Link href="/research" className="link inline-block py-2 font-semibold">
            Research and development
          </Link>
        </p>
      </div>
    </section>
  );
}
