import Image from "next/image";
import Link from "next/link";
import { articles } from "@/content/insights";

/** Articles as slides: a round picture and a headline. `except` leaves out the one being read. */
export const ArticleList = ({ except }: { except?: string }) => (
  <ul className={`mt-12 grid gap-x-10 gap-y-12 ${except ? "md:grid-cols-2" : "md:grid-cols-3"}`}>
    {articles
      .filter(({ id }) => id !== except)
      .map(({ id, title, lead, picture, minutes }) => (
        <li key={id}>
          <Link href={`/insights/${id}`} data-cursor="Read" className="group block">
            <span className="block aspect-square max-w-80 overflow-hidden rounded-full border-[clamp(0.5rem,0.9vw,0.875rem)] border-steel transition-colors duration-300 group-hover:border-pipe">
              <Image src={picture} alt="" width={720} height={720} sizes="20rem" className="size-full scale-105 bg-[#020b0c] object-cover transition-transform duration-700 group-hover:rotate-12 group-hover:scale-125" />
            </span>
            <h3 className="statement mt-7 group-hover:text-action">{title}</h3>
            <span className="mt-3 block max-w-md text-muted">{lead}</span>
            <span className="small mt-3 block text-muted">{minutes} minutes to read</span>
          </Link>
        </li>
      ))}
  </ul>
);
