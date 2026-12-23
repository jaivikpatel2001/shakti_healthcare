import { notFound } from "next/navigation";
import { ArticleList } from "@/components/ui/ArticleList";
import { PageHead } from "@/components/ui/PageHead";
import { articles, findArticle } from "@/content/insights";
import { pageMeta } from "@/lib/meta";
import { isPageEnabled } from "@/lib/pages";
import { articleSchema, JsonLd } from "@/lib/schema";
import { ComingSoon } from "@/sections/ComingSoon";

type Props = PageProps<"/insights/[article]">;

// Built ahead of time as one whole page, like the product pages.
export const instant = false;

export const generateStaticParams = () => articles.map(({ id }) => ({ article: id }));

export async function generateMetadata({ params }: Props) {
  const article = findArticle((await params).article);
  return article ? pageMeta(article.title, article.lead, `/insights/${article.id}`) : {};
}

export default async function ArticlePage({ params }: Props) {
  const article = findArticle((await params).article);
  if (!article) notFound();
  if (!isPageEnabled("/insights")) return <ComingSoon name="article" />;

  return (
    <>
      <JsonLd data={articleSchema(article)} />
      <PageHead title={article.title} lead={article.lead} photo={{ id: article.id, src: article.picture, alt: "Crystals under a microscope, drawn by computer" }} trail={[{ name: "Insights", href: "/insights" }]} />
      <article className="section wrap">
        {article.sections.map(({ title, body }) => (
          <section key={title} className="grid gap-x-16 gap-y-3 border-t border-steel py-9 first:border-0 first:pt-0 lg:grid-cols-12">
            <h2 className="statement lg:col-span-4">{title}</h2>
            <div className="lead max-w-(--measure) space-y-4 lg:col-span-8">
              {body.map((text) => (
                <p key={text}>{text}</p>
              ))}
            </div>
          </section>
        ))}
      </article>
      <section className="bg-panel">
        <div className="wrap section">
          <h2 className="title">Read next</h2>
          <ArticleList except={article.id} />
        </div>
      </section>
    </>
  );
}
