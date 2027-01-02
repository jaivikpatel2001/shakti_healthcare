import Link from "next/link";
import { notFound } from "next/navigation";
import { Cas, ProductLabel } from "@/components/plant/ProductLabel";
import { Closing } from "@/components/ui/Closing";
import { Formula } from "@/components/ui/Formula";
import { PageHead } from "@/components/ui/PageHead";
import { covers, photos } from "@/content/photos";
import { families, findProduct, gradeOf, inFamily, isB12, meets, parentOf, products, standards, type Standard } from "@/content/products";
import { pageMeta } from "@/lib/meta";
import { isPageEnabled } from "@/lib/pages";
import { JsonLd, productSchema } from "@/lib/schema";
import { ComingSoon } from "@/sections/ComingSoon";

type Props = PageProps<"/products/[product]">;

// The whole page belongs to one address and is built ahead of time, so there is no shared shell to prefetch.
export const instant = false;

export const generateStaticParams = () => products.map(({ id }) => ({ product: id }));

export async function generateMetadata({ params }: Props) {
  const product = findProduct((await params).product);
  if (!product) return {};
  const { id, name, cas, check, pharmacopoeia, formula, family } = product;
  const status = family === "steroids-under-development" ? "Under development, not available yet." : "Manufactured by Shakti Healthcare.";
  const facts = [pharmacopoeia.replaceAll("/", ", "), formula ? `formula ${formula}` : `CAS ${cas}`].filter(Boolean).join(", ");
  return pageMeta(check ? name : `${name}, CAS ${cas}`, `${name}: ${facts}. ${status}`, `/products/${id}`);
}

export default async function ProductPage({ params }: Props) {
  const product = findProduct((await params).product);
  if (!product) notFound();
  if (!isPageEnabled(`/products/${product.id}`)) return <ComingSoon name="product" />;

  const { id, name, cas, check, family, formula, weight, pharmacopoeia } = product;
  const developing = family === "steroids-under-development";
  const enquiry = encodeURIComponent(check ? name : `${name}, CAS ${cas}`);
  const parent = parentOf(product);
  // The same molecule with another ester or salt, in any group. Without one, its neighbours on the list.
  const forms = products.filter((other) => other.id !== id && parentOf(other) === parent);
  const group = inFamily(family);
  const at = group.indexOf(product);
  const near = forms.length ? forms : [...group, ...group].slice(at + 1, at + 4);

  return (
    <>
      <JsonLd data={productSchema(product)} />
      <PageHead
        title={name}
        lead={
          developing
            ? "We are still developing this product. It is not available yet."
            : pharmacopoeia
              ? `Listed for ${pharmacopoeia === "IH" ? "our in-house specification" : pharmacopoeia.replaceAll("/", ", ")}.`
              : "Tell us the grade you need. We confirm the specification in writing."
        }
        photo={family === "vitamins" && !isB12(product) ? photos.powder : covers[family]} // Only vitamin B12 is red.
        trail={[{ name: "Products", href: "/products" }, { name: families[family].name, href: `/products/family/${family}` }]}
      >
        <Link href={`/contact?product=${enquiry}`} className="btn btn-primary">
          Ask about this product
        </Link>
        {!developing && (
          <Link href={`/contact?about=documents&product=${enquiry}`} className="btn btn-line">
            Ask for documents
          </Link>
        )}
      </PageHead>

      <section className="section wrap grid items-start gap-x-16 gap-y-12 lg:grid-cols-12">
        <div className={`card lg:col-span-6 ${developing ? "is-developing" : ""}`}>
          {developing && <p className="strip">Under development. Not available yet.</p>}
          <dl className="px-7 py-4">
            {(
              [
                ["CAS number", <Cas key="cas" product={product} />],
                ["Pharmacopoeia", gradeOf(product)],
                ["Category", families[family].name],
                ["Status", families[family].status],
                ...(formula ? ([["Formula", <Formula key="formula">{formula}</Formula>], ["Molecular weight", `${weight} g/mol`]] as const) : []),
              ] as const
            ).map(([label, value]) => (
              <div key={label} className="border-b border-steel py-3.5 last:border-0 sm:grid sm:grid-cols-[11rem_1fr] sm:items-baseline">
                <dt className="small text-muted">{label}</dt>
                <dd className="text-lg font-medium">{value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="lg:col-span-6">
          <h2 className="title">{developing ? "Planned for" : pharmacopoeia ? "Listed for" : "Which grade do you need?"}</h2>
          <ul className="mt-6">
            {(Object.keys(standards) as Standard[])
              .filter((standard) => meets(product, standard))
              .map((standard) => (
                <li key={standard} className="grid grid-cols-[5rem_1fr] items-baseline border-t border-steel py-3.5">
                  <span className="font-plate text-lg font-semibold">{standard}</span>
                  <span className="text-muted">{standards[standard]}</span>
                </li>
              ))}
          </ul>
          <p className="small mt-4 text-muted">{pharmacopoeia ? "Tell us which one you need, and any limits of your own." : "Name the pharmacopoeia, or send us your own limits. We answer with what we can meet."}{check && " We are checking the CAS number of this product. It stands here as our list prints it."}{formula && " Formula and molecular weight describe the pure substance and come from PubChem."}</p>
        </div>
      </section>

      <section className="bg-panel">
        <div className="wrap section">
          <h2 className="title">{forms.length ? `Other forms of ${parent[0].toLowerCase()}${parent.slice(1)}` : "Next on the list"}</h2>
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {near.map((other) => (
              <li key={other.id} className="*:h-full">
                <ProductLabel product={other} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Closing title="See the line it runs on" text="From weighing to packing, in seven steps." href="/manufacturing" label="How a batch is made" second={{ href: "/products", label: "All products" }} />
    </>
  );
}
