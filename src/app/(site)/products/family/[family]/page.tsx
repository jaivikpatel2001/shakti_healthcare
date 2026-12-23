import Link from "next/link";
import { notFound } from "next/navigation";
import { DrumLabel } from "@/components/plant/DrumLabel";
import { Closing } from "@/components/ui/Closing";
import { PageHead } from "@/components/ui/PageHead";
import { covers } from "@/content/photos";
import { families, products, type Family } from "@/content/products";
import { pageMeta } from "@/lib/meta";
import { isPageEnabled } from "@/lib/pages";
import { ComingSoon } from "@/sections/ComingSoon";

type Props = PageProps<"/products/family/[family]">;

// Built ahead of time as one whole page, like the product pages.
export const instant = false;

export const generateStaticParams = () => Object.keys(families).map((family) => ({ family }));

export async function generateMetadata({ params }: Props) {
  const { family } = await params;
  return family in families ? pageMeta(`${families[family as Family].name} we manufacture`, families[family as Family].text, `/products/family/${family}`) : {};
}

export default async function FamilyPage({ params }: Props) {
  const id = (await params).family as Family;
  if (!(id in families)) notFound();
  if (!isPageEnabled(`/products/family/${id}`)) return <ComingSoon name="product" />;

  const { name, text, decides } = families[id];
  const others = (Object.keys(families) as Family[]).filter((other) => other !== id);
  return (
    <>
      <PageHead title={name} lead={text} photo={covers[id]} trail={[{ name: "Products", href: "/products" }]}>
        <Link href="/contact" className="btn btn-primary">
          Ask about a material
        </Link>
      </PageHead>
      <section className="section wrap">
        <h2 className="sr-only">Materials</h2>
        <ul className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {products
            .filter((product) => product.family === id)
            .map((product) => (
              <li key={product.id} className="*:h-full">
                <DrumLabel product={product} />
              </li>
            ))}
        </ul>
      </section>
      <section className="bg-panel">
        <div className="wrap section grid gap-x-16 gap-y-10 lg:grid-cols-12">
          <h2 className="title lg:col-span-5">What decides the quality</h2>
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
      <Closing title="The other families" text="The same plant and the same laboratory make all three." href={`/products/family/${others[0]}`} label={families[others[0]].name} second={{ href: `/products/family/${others[1]}`, label: families[others[1]].name }} />
    </>
  );
}
