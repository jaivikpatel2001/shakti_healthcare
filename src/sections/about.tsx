import { Photo } from "@/components/ui/Photo";
import { SampleNote } from "@/components/ui/SampleNote";
import { journey, leadership, promises, purpose, story } from "@/content/about";

export function Story() {
  return (
    <section className="section wrap grid gap-x-8 gap-y-12 lg:grid-cols-12">
      <Photo photo={story.image} sizes="(min-width: 1024px) 40vw, 100vw" className="aspect-4/3 lg:col-span-5 lg:aspect-4/5" />
      <div className="lg:col-span-6 lg:col-start-7 lg:self-center">
        <h2 className="title">{story.title}</h2>
        <div className="mt-8 max-w-lg space-y-5">
          {story.body.map((text) => (
            <p key={text}>{text}</p>
          ))}
          {story.sample && <SampleNote className="text-muted" />}
        </div>
      </div>
    </section>
  );
}

/** Two sentences at full size. Nothing else on the page is this quiet. */
export function Purpose() {
  return (
    <section className="bg-mist">
      <Photo photo={purpose.image} sizes="100vw" className="aspect-4/3 md:aspect-3/1" />
      <div className="wrap section grid gap-x-16 gap-y-14 pt-14 lg:grid-cols-12 lg:pt-20">
        {purpose.items.map((item, i) => (
          <div key={item.name} className={i ? "lg:col-span-7 lg:mt-24" : "lg:col-span-5"}>
            <h2 className="font-semibold text-action">{item.name}</h2>
            <p className="statement mt-3">{item.text}</p>
          </div>
        ))}
        {purpose.sample && <SampleNote className="text-muted lg:col-span-12" />}
      </div>
    </section>
  );
}

export function Promises() {
  return (
    <section className="section wrap">
      <h2 className="title">{promises.title}</h2>
      <ul className="mt-12 grid gap-x-16 gap-y-12 md:grid-cols-2 lg:ml-[25%] lg:mt-20">
        {promises.items.map((item) => (
          <li key={item.name}>
            <h3 className="subhead">{item.name}</h3>
            <p className="mt-2 max-w-sm text-muted">{item.text}</p>
          </li>
        ))}
      </ul>
      {promises.sample && <SampleNote className="mt-12 text-muted lg:ml-[25%]" />}
    </section>
  );
}

export function Journey() {
  return (
    <section className="bg-ice">
      <div className="wrap section">
        <h2 className="title">{journey.title}</h2>
        <ol className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4">
          {journey.items.map((item) => (
            <li key={item.year} className="border-t-4 border-brand-teal pt-5">
              <p className="text-[clamp(2.5rem,1.6rem+2.6vw,4.5rem)] font-medium leading-none tracking-[-0.04em]">{item.year}</p>
              <p className="mt-4 max-w-60 text-muted">{item.text}</p>
            </li>
          ))}
        </ol>
        {journey.sample && <SampleNote className="mt-12 text-muted" />}
      </div>
    </section>
  );
}

export function Leadership() {
  return (
    <section className="section wrap">
      <h2 className="title">{leadership.title}</h2>
      <ul className="mt-10 lg:mt-14">
        {leadership.people.map((person) => (
          <li key={person.role} className="grid gap-x-8 gap-y-1 border-t border-rule py-6 md:grid-cols-12 md:items-baseline">
            <h3 className="subhead md:col-span-5">{person.role}</h3>
            <p className="md:col-span-3">{person.name}</p>
            <p className="text-muted md:col-span-4">{person.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
