import type { ReactNode } from "react";
import { Ring } from "@/components/plant/Station";
import type { Photo as PhotoData } from "@/content/photos";
import { Crumbs, type Crumb } from "./Crumbs";
import { Photo } from "./Photo";

type Props = { title: string; lead: string; photo?: PhotoData; glass?: boolean; contents?: { id: string; label: string }[]; trail?: Crumb[]; children?: ReactNode };

/** The top of every inner page. With `glass` the picture is a look into a machine, through the bolted ring of the homepage story. */
export const PageHead = ({ title, lead, photo, glass, contents, trail, children }: Props) => (
  <>
    <div className="page-head relative overflow-hidden bg-panel">
      <div className="wrap relative grid lg:min-h-(--head) lg:grid-cols-12">
        <div className={`self-center pb-12 pt-[calc(var(--bar)+3.5rem)] lg:pb-20 lg:pt-[calc(var(--bar)+3rem)] ${photo ? "lg:col-span-7 lg:pr-24" : "lg:col-span-10"}`}>
          {trail && <Crumbs trail={trail} current={title} />}
          <h1 className="display">{title}</h1>
          <p className="lead mt-7 max-w-xl text-muted">
            {lead}
          </p>
          {children && <div className="mt-9 flex flex-wrap gap-3">{children}</div>}
        </div>
      </div>
      {photo && !glass && <Photo photo={photo} preload sizes="(min-width: 64rem) 42vw, 100vw" className="head-photo rounded-bl-(--bend) lg:absolute!" />}
      {photo && glass && (
        <div className="head-glass">
          <Photo photo={photo} preload sizes="(min-width: 64rem) 40vw, 90vw" className="absolute! inset-0 rounded-full" />
          <svg viewBox="-184 -184 368 368" className="station absolute -inset-[11.333%] size-[122.667%]" aria-hidden>
            <Ring />
          </svg>
        </div>
      )}
    </div>
    {contents && (
      <nav aria-label="On this page" className="sticky top-(--bar) z-20 border-b border-steel bg-floor">
        <ul className="wrap flex gap-x-7 overflow-x-auto [scrollbar-width:none]">
          {contents.map(({ id, label }) => (
            <li key={id}>
              <a href={`#${id}`} className="flex min-h-13 items-center whitespace-nowrap text-muted hover:text-action">
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    )}
  </>
);
