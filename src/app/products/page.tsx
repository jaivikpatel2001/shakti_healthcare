import { NextStep } from "@/components/common/NextStep";
import { PageHero } from "@/components/common/PageHero";
import { SampleNote } from "@/components/ui/SampleNote";
import { categories, range } from "@/content/catalogue";
import { pageMeta } from "@/lib/meta";
import { isPageEnabled } from "@/lib/pages";
import { ComingSoon } from "@/sections/ComingSoon";
import { Finder } from "@/sections/products/Finder";
import { Categories } from "@/sections/products/sections";

export const metadata = pageMeta("Pharmaceutical raw materials list with CAS numbers", `${range.lead} Search by name, CAS number or use, then ask for a quote or documents.`, "/products");

export default function Products() {
  if (!isPageEnabled("/products")) return <ComingSoon name="products" />;
  return (
    <>
      <PageHero title={range.title} lead={range.lead} />
      {/* Search comes first: most buyers arrive with a name or a CAS number. */}
      <section id="find" className="wrap pb-[clamp(4.5rem,10vw,10rem)] pt-10 lg:pt-14">
        <h2 className="sr-only">Find a product</h2>
        <Finder />
        {categories.some((category) => category.sample) && <SampleNote className="mt-12 text-muted" />}
      </section>
      <Categories />
      <NextStep href="/quality" label="See how each batch is tested" text="What we check, and the documents you can ask for." />
    </>
  );
}
