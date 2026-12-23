import Link from "next/link";
import { notFound } from "next/navigation";
import { lookOf, stillOf } from "@/components/scope/materials";
import { Microscope } from "@/components/scope/Microscope";
import { Closing } from "@/components/ui/Closing";
import { Formula } from "@/components/ui/Formula";
import { PageHead } from "@/components/ui/PageHead";
import { families, findProduct, packing, products } from "@/content/products";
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
  return product ? pageMeta(`${product.name}, CAS ${product.cas}`, `${product.name}: ${product.use.toLowerCase()}. ${product.text}`, `/products/${product.id}`) : {};
}

export default async function ProductPage({ params }: Props) {
  const product = findProduct((await params).product);
  if (!product) notFound();
  if (!isPageEnabled(`/products/${product.id}`)) return <ComingSoon name="product" />;

  const { name, alias, family, cas, formula, weight, use, text, route, tests } = product;
  const enquiry = encodeURIComponent(`${name}, CAS ${cas}`);
  const leadsTo = products.filter((other) => other.route.from.includes(name));

  return (
    <>
      <JsonLd data={productSchema(product)} />
      <PageHead title={name} lead={`${use}.`} photo={{ id: product.id, src: stillOf(product.id), alt: `Crystals of the kind ${name} forms, drawn by computer` }} trail={[{ name: "Products", href: "/products" }, { name: families[family].name, href: `/products/family/${family}` }]}>
        <Link href={`/contact?product=${enquiry}`} className="btn btn-primary">
          Ask about this material
        </Link>
        <Link href={`/contact?about=documents&product=${enquiry}`} className="btn btn-line">
          Ask for documents
        </Link>
      </PageHead>

      <section className="section wrap grid items-start gap-x-16 gap-y-12 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h2 className="title">What it is</h2>
          <p className="lead mt-5">{text}</p>
          <h3 className="subhead mt-12">What the laboratory tests</h3>
          <ul className="mt-4 grid gap-x-10 sm:grid-cols-2">
            {tests.map((test) => (
              <li key={test} className="border-t border-steel py-3">
                {test}
              </li>
            ))}
          </ul>
          <p className="small mt-4 text-muted">Typical tests for this material. Your specification decides the limits.</p>
        </div>

        <div className="card lg:col-span-5">
          <p className="border-b border-steel px-7 py-4 font-plate text-lg font-semibold">{families[family].one}</p>
          <dl className="px-7 pb-5 pt-1">
            {[
              ["CAS number", cas],
              ["Formula", <Formula key="f">{formula}</Formula>],
              ["Molecular weight", `${weight} g/mol`],
              ...(alias ? [["Also called", alias]] : []),
              ...packing,
            ].map(([label, value]) => (
              <div key={String(label)} className="border-b border-steel py-3.5 last:border-0">
                <dt className="small text-muted">{label}</dt>
                <dd className="font-medium">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="overflow-hidden bg-panel">
        <div className="wrap section">
          <Microscope view={lookOf(product.id)} still={stillOf(product.id)} label={`Crystals of the kind ${name} forms, between crossed filters`} className="bench">
            <h2 className="title">Put it under the microscope</h2>
            <p className="lead mt-6 text-muted">Between two crossed filters, a crystal shows its thickness as colour. Turn the filter and each crystal goes dark in its own moment, because each one lies differently.</p>
            <p className="small mt-4 text-muted">Drawn live by your own device to show a typical crystal shape. It is not a photograph of a batch.</p>
          </Microscope>
        </div>
      </section>

      <section>
        <div className="wrap section">
          <h2 className="title">How it is made</h2>
          <ol className="mt-10 grid items-stretch gap-y-1 lg:grid-cols-[1fr_auto_1fr]">
            <li className="rounded-tl-[2.75rem] bg-panel p-7">
              <p className="small text-muted">Goes in</p>
              <ul className="mt-1 text-lg font-medium">
                {route.from.map((material) => {
                  const own = products.find((other) => other.name === material);
                  return (
                    <li key={material} className="py-0.5">
                      {own ? (
                        <Link href={`/products/${own.id}`} className="link">
                          {material}
                        </Link>
                      ) : (
                        material
                      )}
                    </li>
                  );
                })}
              </ul>
            </li>
            <li className="relative flex sm:min-w-72 items-center justify-center px-8 py-6 text-center max-lg:before:absolute max-lg:before:inset-y-0 max-lg:before:left-6 max-lg:before:w-3 max-lg:before:bg-pipe lg:before:absolute lg:before:inset-x-0 lg:before:top-1/2 lg:before:h-3 lg:before:-translate-y-1/2 lg:before:bg-pipe">
              <span className="relative bg-floor px-4 py-2 font-plate text-xl font-semibold">{route.step}</span>
            </li>
            <li className="rounded-br-[2.75rem] bg-ink p-7 text-floor">
              <p className="small">Comes out</p>
              <p className="mt-1 text-lg font-semibold">{name}</p>
            </li>
          </ol>
          <div className="mt-8 grid gap-x-16 gap-y-4 lg:grid-cols-2">
            <p className="text-lg">{route.watch}</p>
            <p className="text-muted">This is the textbook route, shown to explain the chemistry. The full process description is part of the documents you can ask for.</p>
          </div>
          {leadsTo.length > 0 && (
            <p className="mt-8 border-t border-steel pt-6">
              Goes into{" "}
              {leadsTo.map(({ id, name: next }) => (
                <Link key={id} href={`/products/${id}`} className="link font-medium">
                  {next}
                </Link>
              ))}
            </p>
          )}
        </div>
      </section>

      <Closing title="See the line it runs on" text="From weighing to packing, in seven steps." href="/manufacturing" label="How a batch is made" second={{ href: "/products", label: "All materials" }} />
    </>
  );
}
