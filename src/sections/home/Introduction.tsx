import Link from "next/link";
import { Photo } from "@/components/ui/Photo";
import { SampleNote } from "@/components/ui/SampleNote";
import { introduction } from "@/content/home";

/** Loose powder has no natural edge, so the picture runs off the right side of the screen. */
export function Introduction() {
  return (
    <section id="about" className="section grid gap-x-8 gap-y-12 lg:grid-cols-12">
      <div className="px-(--gutter) lg:col-span-7 lg:pl-[max(var(--gutter),calc(50vw-45rem))]">
        <h2 className="title max-w-[14ch]">{introduction.title}</h2>
        <div className="mt-8 max-w-lg space-y-6 text-muted lg:ml-[25%] lg:mt-14">
          <p className="lead text-ink">{introduction.body}</p>
          <p>
            <Link href="/about" className="link inline-block py-2 font-semibold">
              About the company
            </Link>
          </p>
          {introduction.sample && <SampleNote />}
        </div>
      </div>
      <Photo
        photo={introduction.image}
        sizes="(min-width: 1024px) 42vw, 100vw"
        className="aspect-4/3 max-lg:ml-(--gutter) lg:col-span-5 lg:mt-24 lg:aspect-4/5"
      />
    </section>
  );
}
