import Link from "next/link";
import { Portfolio } from "@/components/plant/Portfolio";
import { Closing } from "@/components/ui/Closing";
import { PageHead } from "@/components/ui/PageHead";
import { catalogue } from "@/content/catalogue";
import { photos } from "@/content/photos";
import { families } from "@/content/products";
import { pageMeta } from "@/lib/meta";
import { isPageEnabled } from "@/lib/pages";
import { JsonLd, productListSchema } from "@/lib/schema";
import { ComingSoon } from "@/sections/ComingSoon";

const lead = "Steroids, hormones, vitamins and other active ingredients, each with its CAS number. Search the list here, or turn the pages of the catalogue.";
export const metadata = pageMeta("Products we manufacture", lead, "/products");

export default function Products() {
  if (!isPageEnabled("/products")) return <ComingSoon name="products" />;
  return (
    <>
      <JsonLd data={productListSchema} />
      <PageHead title="Products we manufacture" lead={lead} photo={photos.crystals} contents={Object.entries(families).map(([id, { short }]) => ({ id, label: short }))}>
        <Link href={catalogue.href} className="btn btn-primary">
          Open the catalogue
        </Link>
        {isPageEnabled(catalogue.href) && (
          <a href={catalogue.file} download className="btn btn-line">
            Download PDF
          </a>
        )}
      </PageHead>
      <Portfolio />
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
