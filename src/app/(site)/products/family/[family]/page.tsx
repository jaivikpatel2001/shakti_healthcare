import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductLabel } from "@/components/plant/ProductLabel";
import { slides } from "@/components/scope/materials";
import { Microscope } from "@/components/scope/Microscope";
import { Closing } from "@/components/ui/Closing";
import { PageHead } from "@/components/ui/PageHead";
import { catalogue, pageOf } from "@/content/catalogue";
import { covers } from "@/content/photos";
import { families, inFamily, type Family } from "@/content/products";
import { pageMeta } from "@/lib/meta";
import { isPageEnabled } from "@/lib/pages";
import { ComingSoon } from "@/sections/ComingSoon";

type Props = PageProps<"/products/family/[family]">;

// Built ahead of time as one whole page, like the product pages.
export const instant = false;

export const generateStaticParams = () => Object.keys(families).map((family) => ({ family }));

export async function generateMetadata({ params }: Props) {
  const { family } = await params;
  return family in families ? pageMeta(families[family as Family].name, families[family as Family].text, `/products/family/${family}`) : {};
}

export default async function FamilyPage({ params }: Props) {
  const id = (await params).family as Family;
  if (!(id in families)) notFound();
  if (!isPageEnabled(`/products/family/${id}`)) return <ComingSoon name="product" />;

  const { name, text, heading, decides } = families[id];
  const others = (Object.keys(families) as Family[]).filter((other) => other !== id);
  const slide = slides[id];
  const page = pageOf({ steroids: "Steroids", "steroids-under-development": "Steroids under development", vitamins: "Vitamins" }[id]);
  return (
    <>
      <PageHead title={name} lead={text} photo={covers[id]} trail={[{ name: "Products", href: "/products" }]}>
        <Link href="/contact" className="btn btn-primary">
          Ask about a product
        </Link>
        <Link href={`${catalogue.href}#page-${page}`} className="btn btn-line">
          Open in the catalogue
        </Link>
      </PageHead>
      <section className="section wrap">
        <h2 className="sr-only">Products</h2>
        <ul className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {inFamily(id).map((product) => (
            <li key={product.id} className="*:h-full">
              <ProductLabel product={product} />
            </li>
          ))}
        </ul>
      </section>
      <section className="bg-panel">
        <div className="wrap section grid gap-x-16 gap-y-10 lg:grid-cols-12">
          <h2 className="title lg:col-span-5">{heading}</h2>
          <dl className="lg:col-span-7">
            {decides.map(([title, why]) => (
              <div key={title} className="grid gap-x-8 gap-y-1 border-t border-steel py-5 sm:grid-cols-[14rem_1fr]">
                <dt className="font-plate text-lg font-semibold">{title}</dt>
                <dd className="text-muted">{why}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      {slide && (
        <section className="overflow-hidden">
          <div className="wrap section">
            <Microscope view={slide.view} still={slide.still} label="Crystals between crossed filters" className="bench">
              <h2 className="title">White powders, until you look closely</h2>
              <p className="lead mt-6 text-muted">Between two crossed filters, a crystal shows its thickness as colour. Turn the filter and each crystal goes dark in its own moment, because each one lies differently.</p>
              <p className="small mt-4 text-muted">Drawn live by your own device to explain the method. It is not a photograph of a batch.</p>
            </Microscope>
          </div>
        </section>
      )}
      <Closing title="The other groups" text="Every group has its own pages in the catalogue as well." href={`/products/family/${others[0]}`} label={families[others[0]].short} second={{ href: `/products/family/${others[1]}`, label: families[others[1]].short }} />
    </>
  );
}
