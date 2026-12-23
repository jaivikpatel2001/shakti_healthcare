import { Reader } from "@/components/catalogue/Reader";
import { Sheets } from "@/components/catalogue/Sheets";
import { catalogue } from "@/content/catalogue";
import { pageMeta } from "@/lib/meta";
import { isPageEnabled } from "@/lib/pages";
import { ComingSoon } from "@/sections/ComingSoon";

export const metadata = pageMeta(catalogue.title, "Every steroid and vitamin B12 product we make, with CAS numbers and pharmacopoeias. Turn the pages here, or download the PDF.", catalogue.href);

export default function ProductCatalogue() {
  if (!isPageEnabled(catalogue.href)) return <ComingSoon name="product catalogue" />;
  return (
    <Reader back={isPageEnabled("/products") ? "/products" : "/"}>
      <Sheets />
    </Reader>
  );
}
