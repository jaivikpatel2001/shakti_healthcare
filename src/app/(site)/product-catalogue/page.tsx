import { Reader } from "@/components/catalogue/Reader";
import { Sheets } from "@/components/catalogue/Sheets";
import { catalogue } from "@/content/catalogue";
import { pageMeta } from "@/lib/meta";
import { isPageEnabled } from "@/lib/pages";
import { ComingSoon } from "@/sections/ComingSoon";

export const metadata = pageMeta(catalogue.title, "The steroids, hormones, vitamins and other ingredients we make or are developing, with CAS numbers. Turn the pages here, or download the PDF.", catalogue.href);

export default function ProductCatalogue() {
  if (!isPageEnabled(catalogue.href)) return <ComingSoon name="product catalogue" />;
  return (
    <Reader back={isPageEnabled("/products") ? "/products" : "/"}>
      <Sheets />
    </Reader>
  );
}
