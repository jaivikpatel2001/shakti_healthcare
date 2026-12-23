import Link from "next/link";
import { photos } from "@/content/photos";
import { Photo } from "./Photo";

type Props = { title: string; text: string; href: string; label: string; second?: { href: string; label: string } };

/** The last band before the footer: one next step, and at most one other. */
export const Closing = ({ title, text, href, label, second }: Props) => (
  <section className="closing overflow-hidden bg-panel lg:grid lg:grid-cols-2">
    <div className="px-(--gutter) py-[clamp(4rem,8vw,8rem)] lg:pl-[max(var(--gutter),calc(100%-var(--content)/2))] lg:pr-16">
      <h2 className="title max-w-xl">{title}</h2>
      <p className="lead mt-6 max-w-lg text-muted">{text}</p>
      <div className="mt-9 flex flex-wrap gap-3">
        <Link href={href} className="btn btn-primary">
          {label}
        </Link>
        {second && (
          <Link href={second.href} className="btn btn-line">
            {second.label}
          </Link>
        )}
      </div>
    </div>
    <Photo photo={photos.pipes} sizes="(min-width: 64rem) 50vw, 100vw" className="rounded-tl-(--bend) max-lg:ml-(--gutter) max-lg:aspect-16/10 lg:min-h-112" />
  </section>
);
