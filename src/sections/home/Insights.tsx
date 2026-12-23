import Link from "next/link";
import { Photo } from "@/components/ui/Photo";
import { articles, insights } from "@/content/insights";

const [lead, ...rest] = articles;

export function Insights() {
  return (
    <section className="section wrap border-t border-rule">
      <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
        <h2 className="title">{insights.title}</h2>
        <Link href="/insights" className="link inline-block py-2 font-semibold text-muted">
          All articles
        </Link>
      </div>
      <div className="mt-10 grid gap-x-8 gap-y-12 lg:mt-14 lg:grid-cols-12">
        <article data-cursor="view" className="group relative lg:col-span-7">
          <Photo photo={lead.image} sizes="(min-width: 1024px) 55vw, 100vw" className="aspect-3/2" />
          <h3 className="mt-6 max-w-xl text-[clamp(1.5rem,1.2rem+1.2vw,2.25rem)] font-semibold leading-tight tracking-[-0.02em]">
            <Link href={`/insights/${lead.id}`} className="transition-colors after:absolute after:inset-0 group-hover:text-action">
              {lead.title}
            </Link>
          </h3>
          <p className="mt-3 max-w-lg text-muted">{lead.text}</p>
        </article>
        <div className="space-y-10 lg:col-span-4 lg:col-start-9">
          {rest.map((article, i) => (
            <article key={article.id} data-cursor="view" className={`group relative ${i ? "grid grid-cols-[7.5rem_1fr] gap-5" : ""}`}>
              <Photo photo={article.image} sizes={i ? "7.5rem" : "(min-width: 1024px) 30vw, 100vw"} className={i ? "aspect-3/4" : "mb-5 aspect-3/2 lg:aspect-2/1"} />
              <div>
                <h3 className="subhead">
                  <Link href={`/insights/${article.id}`} className="transition-colors after:absolute after:inset-0 group-hover:text-action">
                    {article.title}
                  </Link>
                </h3>
                <p className="mt-2 text-muted">{article.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
