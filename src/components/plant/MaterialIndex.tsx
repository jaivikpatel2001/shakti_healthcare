import Image from "next/image";
import Link from "next/link";
import { stillOf } from "@/components/scope/materials";
import { families, products, type Family } from "@/content/products";

/** Every material by name, in large type. The round picture is its crystals; under a mouse the whole pointer becomes that lens. */
export const MaterialIndex = () => (
  <div className="mt-14 lg:mt-20">
    {(Object.keys(families) as Family[]).map((family) => (
      <div key={family} className="grid gap-x-16 gap-y-5 border-t border-steel py-10 lg:grid-cols-12 lg:py-14">
        <div className="lg:col-span-4">
          <h3 className="subhead">
            <Link href={`/products/family/${family}`} className="hover:text-action">
              {families[family].name}
            </Link>
          </h3>
          <p className="mt-2 max-w-sm text-muted">{families[family].text}</p>
        </div>
        <ul className="lg:col-span-8">
          {products
            .filter((product) => product.family === family)
            .map(({ id, name, cas }) => (
              <li key={id}>
                <Link href={`/products/${id}`} data-lens={stillOf(id)} className="group flex items-center gap-4 py-2 sm:gap-6">
                  <Image src={stillOf(id)} alt="" width={56} height={56} className="size-11 shrink-0 rounded-full border-3 border-steel bg-[#020b0c] transition-colors group-hover:border-pipe sm:size-14" />
                  <span className="font-plate text-[clamp(1.375rem,0.9rem+2.2vw,3.25rem)] font-semibold leading-[1.1] tracking-[-0.03em] transition-colors group-hover:text-action">{name}</span>
                  <span className="small ml-auto whitespace-nowrap tabular-nums text-muted max-sm:hidden lg:pr-8">CAS {cas}</span>
                </Link>
              </li>
            ))}
        </ul>
      </div>
    ))}
    <p className="small border-t border-steel pt-5 text-muted">Crystal pictures are drawn by computer to show typical shapes. They are not photographs of our batches.</p>
  </div>
);
