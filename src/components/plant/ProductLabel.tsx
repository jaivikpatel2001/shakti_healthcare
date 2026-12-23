import Link from "next/link";
import { families, type Product } from "@/content/products";

/** The CAS number as the company's list prints it, with a word when it still has to be checked. */
export const Cas = ({ product: { cas, check } }: { product: Product }) => (
  <>
    {cas}
    {check && <span className="small block font-normal text-muted">to be confirmed</span>}
  </>
);

/** A product as the label on its drum. One under development carries the orange strip of a drum under test, and has no solid edge. */
export const ProductLabel = ({ product }: { product: Product }) => {
  const { id, name, pharmacopoeia, family } = product;
  const developing = family === "steroids-under-development";
  return (
    <Link href={`/products/${id}`} className={`product-label group ${developing ? "is-developing" : ""} ${family === "vitamins" ? "is-red" : ""}`}>
      {developing && <span className="strip">{families[family].status}</span>}
      <span className="subhead block px-5 pt-5 group-hover:text-action">{name}</span>
      <span className="mt-auto grid grid-cols-2 gap-4 px-5 pb-5 pt-6">
        <span>
          <span className="small block text-muted">CAS number</span>
          <span className="block font-medium tabular-nums">
            <Cas product={product} />
          </span>
        </span>
        <span>
          <span className="small block text-muted">Pharmacopoeia</span>
          <span className="block font-medium">{pharmacopoeia}</span>
        </span>
      </span>
    </Link>
  );
};
