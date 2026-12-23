import Link from "next/link";
import { Cover } from "@/components/catalogue/Sheets";
import { slides } from "@/components/scope/materials";
import { catalogue } from "@/content/catalogue";
import { covers } from "@/content/photos";
import { families, inFamily, type Family } from "@/content/products";

/** The portfolio on the homepage: the real cover of the catalogue, standing, and the three groups in large type. Under a mouse, the pointer becomes a lens on each. */
export const PortfolioTeaser = () => (
  <div className="grid items-center gap-x-[clamp(3rem,7vw,8rem)] gap-y-14 lg:grid-cols-12">
    <Link href={catalogue.href} data-cursor="Open" aria-label={`Open the ${catalogue.title.toLowerCase()}`} className="standing-book lg:col-span-5">
      <span aria-hidden className="block">
        <Cover />
      </span>
    </Link>
    <div className="lg:col-span-7">
      <h2 className="title">Explore our product portfolio</h2>
      <p className="lead mt-6 max-w-xl text-muted">The products we make, and those we are still developing, with CAS numbers and pharmacopoeias. Turn the pages of the catalogue, or search the list.</p>
      <ul className="mt-10 border-b border-steel">
        {(Object.keys(families) as Family[]).map((family) => (
          <li key={family}>
            <Link href={`/products/family/${family}`} data-lens={slides[family]?.still ?? covers[family].src} className="group flex flex-wrap items-baseline justify-between gap-x-6 border-t border-steel py-4 lg:pr-4">
              <span className="font-plate text-[clamp(1.625rem,1.1rem+1.9vw,3rem)] font-semibold leading-[1.1] tracking-[-0.03em] group-hover:text-action">{families[family].short}</span>
              <span className="text-muted">{inFamily(family).length} products</span>
            </Link>
          </li>
        ))}
      </ul>
      <div className="mt-9 flex flex-wrap gap-3">
        <Link href={catalogue.href} className="btn btn-primary">
          Explore product catalogue
        </Link>
        <Link href="/products" className="btn btn-line">
          Search the list
        </Link>
      </div>
    </div>
  </div>
);
