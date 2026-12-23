import { notFound } from "next/navigation";
import { NextStep } from "@/components/common/NextStep";
import { PageHero } from "@/components/common/PageHero";
import { articles, findArticle } from "@/content/insights";
import { pageMeta } from "@/lib/meta";
import { isPageEnabled } from "@/lib/pages";
import { articleSchema, JsonLd } from "@/lib/schema";
import { ComingSoon } from "@/sections/ComingSoon";
import { ArticleBody } from "@/sections/insights";

// The whole page belongs to one address and is built ahead of time, so there is no shared shell to prefetch.
export const instant = false;

export const generateStaticParams = () => articles.map(({ id }) => ({ article: id }));

export async function generateMetadata({ params }: PageProps<"/insights/[article]">) {
  const article = findArticle((await params).article);
  return article ? pageMeta(article.title, article.text, `/insights/${article.id}`) : {};
}

export default async function ArticlePage({ params }: PageProps<"/insights/[article]">) {
  const article = findArticle((await params).article);
  if (!article) notFound();
  if (!isPageEnabled("/insights")) return <ComingSoon name="insights" />;
  const next = articles[(articles.indexOf(article) + 1) % articles.length];

  return (
    <>
      <JsonLd data={articleSchema(article)} />
      <PageHero title={article.title} trail={[{ name: "Insights", href: "/insights" }]} photo={article.image} />
      <ArticleBody article={article} />
      <NextStep href={`/insights/${next.id}`} label={next.title} text={next.text} />
    </>
  );
}
