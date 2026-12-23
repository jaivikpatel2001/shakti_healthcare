import Link from "next/link";
import { notFound } from "next/navigation";
import { NextStep } from "@/components/common/NextStep";
import { PageHero } from "@/components/common/PageHero";
import { categories, findProduct, inSentence, productPath } from "@/content/catalogue";
import { pageMeta } from "@/lib/meta";
import { isPageEnabled } from "@/lib/pages";
import { JsonLd, productSchema } from "@/lib/schema";
import { ComingSoon } from "@/sections/ComingSoon";
import { Molecule } from "@/sections/home/Molecule";
import { Facts, ProductDetail } from "@/sections/products/sections";

type Props = PageProps<"/products/[category]/[product]">;

// The whole page belongs to one address and is built ahead of time, so there is no shared shell to prefetch.
export const instant = false;

export const generateStaticParams = () => categories.flatMap(({ id, products }) => products.map((product) => ({ category: id, product: product.id })));

/** The product, only if it is in the category named in the address. */
async function read(params: Props["params"]) {
  const { category, product: id } = await params;
  const product = findProduct(id);
  return product?.category.id === category ? product : undefined;
}

export async function generateMetadata({ params }: Props) {
  const product = await read(params);
  return product ? pageMeta(`${product.name}${product.category.id === "apis" ? " API" : ""} supplier, CAS ${product.cas}`, `${product.name}${product.alias ? ` (${product.alias})` : ""}: ${product.use.toLowerCase()}. ${product.text}`, productPath(product)) : {};
}

export default async function ProductPage({ params }: Props) {
  const product = await read(params);
  if (!product) notFound();
  const { category } = product;
  if (!isPageEnabled(productPath(product))) return <ComingSoon name={inSentence(category.name)} />;
  const enquiry = encodeURIComponent(`${product.name}, CAS ${product.cas}`);

  return (
    <>
      <JsonLd data={productSchema(product, category)} />
      <PageHero
        title={product.name}
        lead={product.use}
        trail={[
          { name: "Products", href: "/products" },
          { name: category.name, href: `/products/${category.id}` },
        ]}
        aside={<Facts product={product} />}
      >
        <Link href={`/contact?product=${enquiry}`} className="btn btn-primary">
          Request a quote
        </Link>
        <Link href={`/quality?product=${enquiry}#documents`} className="btn btn-line">
          Request documents
        </Link>
      </PageHero>
      <ProductDetail product={product} category={category} />
      {product.id === "paracetamol" && <Molecule />}
      <NextStep href={`/products/${category.id}`} label={`All ${inSentence(category.name)}`} text={category.text} />
    </>
  );
}
