import type { ReactNode } from "react";
import { Crumbs, type Crumb } from "@/components/ui/Crumbs";
import { Photo } from "@/components/ui/Photo";
import type { Photo as PhotoData } from "@/content/photo";

/** Shapes beside the text, then shapes below it. What each one is for: docs/design-system.md. */
type Shape = "edge" | "vessel" | "lens" | "pair" | "layered" | "wide" | "full" | "water";

type Props = {
  title: string;
  lead?: string;
  trail?: Crumb[];
  /** Breadcrumb name of this page, when the headline is a sentence. */
  current?: string;
  photo?: PhotoData;
  /** The second picture of a pair, or the detail on top of a layered one. */
  detail?: PhotoData;
  shape?: Shape;
  /** Sits to the right of the text on wide screens, in place of a photo. */
  aside?: ReactNode;
  /** Buttons under the text. */
  children?: ReactNode;
};

const HALF = "(min-width: 1024px) 52vw, 100vw";

function Beside({ photo, detail = photo, shape }: { photo: PhotoData; detail?: PhotoData; shape: Shape }) {
  if (shape === "lens")
    return (
      <div className="grid place-items-center px-(--gutter) pb-14 lg:pb-16 lg:pt-[calc(var(--header)+1rem)]">
        <Photo photo={photo} preload sizes={HALF} className="lens aspect-square w-full max-w-[min(34rem,68svh)] lg:max-w-[min(38rem,72svh)]" />
      </div>
    );
  if (shape === "vessel")
    return (
      <div className="px-(--gutter) pb-14 lg:mt-(--header) lg:pb-16 lg:pl-0 lg:pr-[max(var(--gutter),calc(50vw-45rem))]">
        <Photo photo={photo} preload sizes={HALF} className="vessel aspect-4/3 lg:aspect-auto lg:h-full" />
      </div>
    );
  if (shape === "pair")
    return (
      <div className="grid grid-cols-2 gap-1.5 lg:mt-(--header)">
        <Photo photo={photo} preload sizes="(min-width: 1024px) 26vw, 50vw" className="aspect-3/4 lg:aspect-auto" />
        <Photo photo={detail} preload sizes="(min-width: 1024px) 26vw, 50vw" className="aspect-3/4 lg:aspect-auto" />
      </div>
    );
  if (shape === "layered")
    return (
      <div className="relative pb-14 pl-[12%] lg:mt-(--header) lg:pb-24">
        <Photo photo={photo} preload sizes={HALF} className="aspect-4/3 lg:aspect-auto lg:h-full" />
        <Photo photo={detail} preload sizes="(min-width: 1024px) 22vw, 45vw" className="absolute! bottom-0 left-(--gutter) aspect-square w-[44%] border-8 border-warm lg:left-0" />
      </div>
    );
  return <Photo photo={photo} preload sizes={HALF} className="aspect-4/3 lg:mt-(--header) lg:aspect-auto" />;
}

/** The opening of every inner page: warm white, dark text. */
export function PageHero({ title, lead, trail, current = title, photo, detail, shape = "wide", aside, children }: Props) {
  const below = shape === "wide" || shape === "full" || shape === "water";
  const beside = photo && !below;
  const text = (
    <>
      {trail && <Crumbs trail={trail} current={current} />}
      <h1 className={beside || aside ? "title" : `opening ${title.length > 40 ? "max-w-[24ch]" : "max-w-[17ch]"}`}>
        <span className="line">
          <span>{title}</span>
        </span>
      </h1>
      {lead && <p className="lead mt-5 max-w-xl text-muted md:mt-6">{lead}</p>}
      {children && <div className="mt-7 flex flex-wrap gap-3">{children}</div>}
    </>
  );

  if (beside)
    return (
      <section className="bg-warm lg:grid lg:min-h-[min(88svh,50rem)] lg:grid-cols-[minmax(0,1fr)_52%]">
        <div className="px-(--gutter) pb-12 pt-(--hero-top) lg:self-end lg:pb-20 lg:pl-[max(var(--gutter),calc(50vw-45rem))] lg:pr-10">{text}</div>
        <Beside photo={photo} detail={detail} shape={shape} />
      </section>
    );

  return (
    <section>
      <div className="bg-warm">
        <div className={`wrap grid gap-x-16 gap-y-12 pt-(--hero-top) lg:items-end ${photo ? "pb-10 lg:pb-14" : "pb-14 lg:pb-20"} ${aside ? "lg:grid-cols-2" : ""}`}>
          <div>{text}</div>
          {aside}
        </div>
      </div>
      {photo && (
        <div className="relative">
          <div className="absolute inset-x-0 -top-px h-1/2 bg-warm" />
          {shape === "wide" ? (
            <div className="wrap relative">
              <Photo photo={photo} preload sizes="(min-width: 1440px) 1440px, 100vw" className="aspect-4/3 md:aspect-21/9" />
            </div>
          ) : (
            <Photo photo={photo} preload sizes="100vw" className={`aspect-4/3 md:aspect-21/9 ${shape === "water" ? "waterline" : ""}`} />
          )}
        </div>
      )}
    </section>
  );
}
