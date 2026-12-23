import { notFound } from "next/navigation";
import { NextStep } from "@/components/common/NextStep";
import { PageHero } from "@/components/common/PageHero";
import { categories, findCategory, inSentence } from "@/content/catalogue";
import { pageMeta } from "@/lib/meta";
import { isPageEnabled } from "@/lib/pages";
import { categorySchema, JsonLd } from "@/lib/schema";
import { ComingSoon } from "@/sections/ComingSoon";
import { CategoryProducts, Specify } from "@/sections/products/sections";

// The whole page belongs to one address and is built ahead of time, so there is no shared shell to prefetch.
export const instant = false;

export const generateStaticParams = () => categories.map(({ id }) => ({ category: id }));

export async function generateMetadata({ params }: PageProps<"/products/[category]">) {
  const category = findCategory((await params).category);
  return category ? pageMeta(category.title, `${category.text} ${category.products.map(({ name, cas }) => `${name} (${cas})`).join(", ")}. See uses and what to settle before a quote.`, `/products/${category.id}`) : {};
}

export default async function CategoryPage({ params }: PageProps<"/products/[category]">) {
  const category = findCategory((await params).category);
  if (!category) notFound();
  if (!isPageEnabled(`/products/${category.id}`)) return <ComingSoon name={inSentence(category.name)} />;
  const next = categories[(categories.indexOf(category) + 1) % categories.length];

  return (
    <>
      <JsonLd data={categorySchema(category)} />
      <PageHero title={category.name} lead={category.text} trail={[{ name: "Products", href: "/products" }]} photo={category.cover} shape="vessel" />
      <CategoryProducts category={category} />
      <Specify category={category} />
      <NextStep href={`/products/${next.id}`} label={next.name} text={next.text} />
    </>
  );
}
