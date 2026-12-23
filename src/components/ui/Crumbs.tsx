import Link from "next/link";
import { crumbsSchema, JsonLd } from "@/lib/schema";

export type Crumb = { name: string; href: string };

/** The way back up. `trail` lists the parent pages; the current page is the headline below. */
export const Crumbs = ({ trail, current }: { trail: Crumb[]; current: string }) => (
  <nav aria-label="Breadcrumb" className="mb-5 text-muted">
    <ol className="flex flex-wrap gap-x-2">
      {trail.map(({ name, href }) => (
        <li key={href} className="flex gap-2">
          <Link href={href} className="link py-1.5 hover:text-action">
            {name}
          </Link>
          <span className="py-1.5" aria-hidden>
            /
          </span>
        </li>
      ))}
      <li className="py-1.5" aria-current="page">
        {current}
      </li>
    </ol>
    <JsonLd data={crumbsSchema([...trail, { name: current }])} />
  </nav>
);
