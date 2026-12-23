import Link from "next/link";
import { Photo } from "@/components/ui/Photo";
import { site } from "@/config/site";
import { articles, insights, type Article } from "@/content/insights";

/** Mixed sizes: the first article leads across the page, the others follow in their own shapes. */
export function ArticleList() {
  return (
    <section className="relative pb-[clamp(4.5rem,10vw,10rem)]">
      <div className="absolute inset-x-0 -top-px h-40 bg-warm" />
      <div className="wrap relative grid gap-x-8 gap-y-14 md:grid-cols-12">
        {articles.map((article, i) => (
          <article key={article.id} data-cursor="view" className={`group relative ${i ? (i % 2 ? "md:col-span-7" : "md:col-span-5 md:pt-24") : "md:col-span-12"}`}>
            <Photo
              photo={article.image}
              preload={!i}
              sizes={i ? "(min-width: 768px) 56vw, 100vw" : "100vw"}
              className={i ? (i % 2 ? "aspect-3/2" : "aspect-square") : "aspect-4/3 md:aspect-21/9"}
            />
            <h2 className={`${i ? "text-[clamp(1.5rem,1.2rem+1.2vw,2.25rem)] font-semibold leading-tight tracking-[-0.02em]" : "title max-w-[18ch]"} mt-6`}>
              <Link href={`/insights/${article.id}`} className="transition-colors after:absolute after:inset-0 group-hover:text-action">
                {article.title}
              </Link>
            </h2>
            <p className="lead mt-3 max-w-lg text-muted">{article.text}</p>
          </article>
        ))}
        {site.draft && <p className="text-muted md:col-span-12">{insights.note}</p>}
      </div>
    </section>
  );
}

export function ArticleBody({ article }: { article: Article }) {
  return (
    <article className="section wrap grid gap-x-8 lg:grid-cols-12">
      <div className="lg:col-span-7 lg:col-start-4">
        <p className="statement">{article.intro}</p>
        {article.sections.map((section) => (
          <section key={section.title} className="mt-12">
            <h2 className="text-[clamp(1.5rem,1.2rem+1.2vw,2.25rem)] font-semibold leading-tight tracking-[-0.02em]">{section.title}</h2>
            <div className="mt-4 max-w-[66ch] space-y-4 text-[1.125rem] leading-relaxed">
              {section.body.map((text) => (
                <p key={text}>{text}</p>
              ))}
              {section.list && (
                <ul className="list-disc space-y-2 pl-5 marker:text-brand-teal">
                  {section.list.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}
            </div>
          </section>
        ))}
        {article.sources && (
          <section className="mt-16">
            <h2 className="subhead">Sources</h2>
            <ul className="mt-3 space-y-1">
              {article.sources.map((source) => (
                <li key={source.href}>
                  <a href={source.href} target="_blank" rel="noopener noreferrer" className="link inline-block py-1 text-action">
                    {source.name}
                  </a>
                </li>
              ))}
            </ul>
          </section>
        )}
        {site.draft && <p className="mt-10 text-muted">{insights.note}</p>}
      </div>
    </article>
  );
}
