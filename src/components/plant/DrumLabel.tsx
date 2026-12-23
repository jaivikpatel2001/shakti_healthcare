import Image from "next/image";
import Link from "next/link";
import { stillOf } from "@/components/scope/materials";
import { Formula } from "@/components/ui/Formula";
import { families, type Product } from "@/content/products";

/** A product shown as the label on its drum. */
export const DrumLabel = ({ product: { id, name, cas, formula, weight, use, family } }: { product: Product }) => (
  <Link href={`/products/${id}`} className="group flex flex-col rounded-br-[2.75rem] border border-steel bg-floor transition-colors hover:border-action hover:bg-panel">
    <span className="flex items-start justify-between gap-4 p-5 pb-0">
      <span className="small font-medium text-muted">{families[family].one}</span>
      <span className="block size-24 overflow-hidden rounded-full border-5 border-steel transition-colors group-hover:border-pipe" aria-hidden>
        <Image src={stillOf(id)} alt="" width={96} height={96} className="size-full scale-105 bg-[#020b0c] transition-transform duration-700 group-hover:rotate-20 group-hover:scale-150" />
      </span>
    </span>
    <span className="px-5 pb-1">
      <span className="subhead block group-hover:text-action">{name}</span>
      <span className="small mt-1 block text-muted">{use}</span>
    </span>
    <span className="mt-auto grid grid-cols-[1.1fr_1fr] gap-4 px-5 pb-5 pt-5">
      <span>
        <span className="small block text-muted">CAS number</span>
        <span className="block font-medium tabular-nums">{cas}</span>
      </span>
      <span>
        <span className="small block text-muted">Formula</span>
        <span className="block font-medium">
          <Formula>{formula}</Formula>
        </span>
      </span>
      <span className="sr-only">Molecular weight {weight}</span>
    </span>
  </Link>
);
