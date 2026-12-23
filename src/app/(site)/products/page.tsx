import { ProductList } from "@/components/plant/ProductList";
import { Closing } from "@/components/ui/Closing";
import { PageHead } from "@/components/ui/PageHead";
import { photos } from "@/content/photos";
import { pageMeta } from "@/lib/meta";
import { isPageEnabled } from "@/lib/pages";
import { JsonLd, productListSchema } from "@/lib/schema";
import { ComingSoon } from "@/sections/ComingSoon";

const lead = "Every material is listed with the reaction that makes it, because we are the ones who run it.";
export const metadata = pageMeta("Materials we manufacture", lead, "/products");

export default function Products() {
  if (!isPageEnabled("/products")) return <ComingSoon name="products" />;
  return (
    <>
      <JsonLd data={productListSchema} />
      <PageHead title="Materials we manufacture" lead={lead} photo={photos.crystals} />
      <section className="section wrap">
        <h2 className="sr-only">Find a material</h2>
        <ProductList />
      </section>
      <Closing
        title="Not on the list?"
        text="Tell us the material and its limits. Development checks whether the route, the hazards and the equipment fit."
        href="/contact?about=development"
        label="Describe your material"
        second={{ href: "/development", label: "How development works" }}
      />
    </>
  );
}
