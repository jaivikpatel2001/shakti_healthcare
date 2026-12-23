import type { Metadata } from "next";
import Link from "next/link";
import { Diffraction } from "@/components/plant/Diffraction";
import { Figures } from "@/components/plant/Figures";
import { MaterialIndex } from "@/components/plant/MaterialIndex";
import { ScaleDrawing } from "@/components/plant/ScaleDrawing";
import { StatusList } from "@/components/plant/StatusList";
import { Walk } from "@/components/plant/Walk";
import { Story } from "@/components/scope/Story";
import { ArticleList } from "@/components/ui/ArticleList";
import { Closing } from "@/components/ui/Closing";
import { Photo } from "@/components/ui/Photo";
import { documents } from "@/content/compliance";
import { photos } from "@/content/photos";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    <>
      <Story>
        <div className="wrap flex flex-col gap-7 pb-20 lg:gap-10 pt-[calc(var(--bar)+2.5rem)] stage:h-full lg:stage:justify-between stage:pb-[calc(var(--dock)+3rem)]">
          <h1 className="opening font-plate font-semibold">
            <span className="sm:block">We make the </span>
            <span className="sm:block">material medicines </span>
            <span className="sm:block">are made of.</span>
          </h1>
          <div className="[--i:1]">
            <p className="lead max-w-sm text-muted">Active ingredients, intermediates and mineral salts. Made in our own plant, released by our own laboratory.</p>
            <div className="mt-7 flex flex-wrap gap-2.5 max-sm:*:px-4 max-sm:*:text-[0.9375rem] sm:gap-3">
              <Link href="/products" className="btn btn-primary">
                See what we make
              </Link>
              <Link href="/compliance#audit" className="btn btn-line">
                Plan an audit
              </Link>
            </div>
          </div>
        </div>
      </Story>

      <section className="section wrap grid items-center gap-x-16 gap-y-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 className="title">Manufacturing is the whole business</h2>
          <p className="lead mt-7 text-muted">We do one thing. We run the reactions, grow the crystals, dry the powder, test it and pack it.</p>
          <p className="mt-5 max-w-lg text-muted">So when your quality team asks how a material was made, the people who answer are the people who made it.</p>
          <Link href="/company" className="btn btn-line mt-9">
            About the company
          </Link>
        </div>
        <div className="relative pb-[18%] pl-[14%] lg:col-span-7">
          <Photo photo={photos.valves} sizes="(min-width: 64rem) 48vw, 86vw" className="aspect-5/4 rounded-tr-(--bend)" />
          <Photo photo={photos.gowned} sizes="(min-width: 64rem) 26vw, 50vw" className="absolute! bottom-0 left-0 aspect-square w-[46%] rounded-bl-[calc(var(--bend)*0.6)] border-r-[clamp(0.5rem,1vw,1rem)] border-t-[clamp(0.5rem,1vw,1rem)] border-floor" />
        </div>
      </section>

      <section className="bg-panel">
        <div className="wrap section">
          <div className="grid items-end gap-x-16 gap-y-7 lg:grid-cols-12">
            <h2 className="title lg:col-span-8">White powders, until you look closely</h2>
            <div className="lg:col-span-4 lg:text-right">
              <Link href="/products" className="btn btn-primary">
                Search all materials
              </Link>
            </div>
          </div>
          <MaterialIndex />
        </div>
      </section>

      <Walk>
        <h2 className="title">Closed vessels, clean rooms, one direction of travel</h2>
        <p className="mt-5 max-w-md text-muted">
          Material enters at one end of the plant and leaves at the other. It never crosses its own path.{" "}
          <Link href="/infrastructure" className="link text-ink">
            See how the plant is laid out
          </Link>
        </p>
      </Walk>

      <section className="bg-panel">
        <div className="wrap section">
          <h2 className="sr-only">The plant in four numbers</h2>
          <Figures />
        </div>
      </section>

      <section className="section wrap">
        <Diffraction />
      </section>

      <section className="bg-panel lg:grid lg:grid-cols-2">
        <Photo photo={photos.analyst} sizes="(min-width: 64rem) 50vw, 100vw" className="rounded-tr-(--bend) max-lg:mr-(--gutter) max-lg:aspect-16/10" />
        <div className="px-(--gutter) py-[clamp(4rem,8vw,8rem)] lg:pl-16 lg:pr-[max(var(--gutter),calc(100%-var(--content)/2))]">
          <h2 className="title">Nobody releases their own work</h2>
          <p className="lead mt-6 text-muted">Production makes the batch. A separate quality unit decides which of four labels every container carries.</p>
          <StatusList className="mt-9" />
          <Link href="/quality" className="btn btn-line mt-9">
            How a batch is released
          </Link>
        </div>
      </section>

      <section className="section wrap grid items-center gap-x-16 gap-y-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 className="title">A plant is not a large flask</h2>
          <p className="mt-6 text-muted">
            Make a vessel 5,000 times larger and it becomes only 17 times taller. Each litre then has 17 times less wall to lose its heat through. A reaction that is calm on the bench can boil in the plant.
          </p>
          <p className="mt-4 text-muted">That is why development measures heat, stirring and filtration at every size on the way up.</p>
          <Link href="/development" className="btn btn-line mt-9">
            From laboratory to plant
          </Link>
        </div>
        <div className="lg:col-span-7">
          <ScaleDrawing />
        </div>
      </section>

      <section className="bg-panel">
        <div className="wrap section grid gap-x-16 gap-y-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="title">Read the papers. Then come and check them.</h2>
            <p className="lead mt-6 text-muted">Your quality team can ask for any of these, name the areas it wants to see, and open a batch record with us.</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/compliance#audit" className="btn btn-primary">
                Plan an audit
              </Link>
              <Link href="/compliance" className="btn btn-line">
                Compliance
              </Link>
            </div>
          </div>
          <div className="lg:col-span-7">
            <ul className="grid gap-x-10 sm:grid-cols-2">
              {documents.map((name) => (
                <li key={name} className="border-t border-steel py-4 font-medium">
                  {name}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section wrap">
        <div className="flex flex-wrap items-end justify-between gap-x-16 gap-y-5">
          <h2 className="title max-w-2xl">Things worth knowing about powder</h2>
          <Link href="/insights" className="link py-2 font-semibold text-action">
            All articles
          </Link>
        </div>
        <ArticleList />
      </section>

      <Closing
        title="Bring us a material, or come and see one made"
        text="Send the name or CAS number and the limits you need. Or choose what you want to inspect, and we plan the day around it."
        href="/contact"
        label="Send an enquiry"
        second={{ href: "/manufacturing", label: "How a batch is made" }}
      />
    </>
  );
}
