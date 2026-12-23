import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Formula } from "@/components/ui/Formula";
import { Photo } from "@/components/ui/Photo";
import { SampleNote } from "@/components/ui/SampleNote";
import { categories, findProduct, madeFrom, productPath, range, type Category, type Product, inSentence } from "@/content/catalogue";

/** Two large pictures, then three. */
export function Categories() {
  return (
    <section className="relative">
      <div className="absolute inset-x-0 -top-px h-40 bg-warm" />
      <h2 className="sr-only">Categories</h2>
      <ul className="wrap relative grid gap-x-8 gap-y-12 md:grid-cols-6">
        {categories.map((category, i) => (
          <li key={category.id} data-cursor="view" className={`group relative ${i < 2 ? "md:col-span-3" : "md:col-span-2"}`}>
            <Photo
              photo={category.image}
              preload={i === 0}
              sizes={i < 2 ? "(min-width: 768px) 48vw, 100vw" : "(min-width: 768px) 32vw, 100vw"}
              className="vessel aspect-3/2"
            />
            <h3 className="subhead mt-5">
              <Link href={`/products/${category.id}`} className="transition-colors after:absolute after:inset-0 group-hover:text-action">
                {category.name}
              </Link>
            </h3>
            <p className="mt-1.5 max-w-sm text-muted">{category.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function CategoryProducts({ category }: { category: Category }) {
  return (
    <section className="section wrap">
      <p className="statement max-w-4xl">{category.about}</p>
      <ul className="mt-14 lg:mt-20">
        {category.products.map((product) => (
          <li key={product.id} data-cursor="explore" className="group relative grid gap-x-8 gap-y-1 border-t border-rule py-7 transition-colors last:border-b hover:border-ink md:grid-cols-12 md:items-baseline">
            <h2 className="text-[clamp(1.5rem,1rem+1.8vw,2.5rem)] font-semibold leading-tight tracking-[-0.022em] md:col-span-6">
              <Link href={`/products/${category.id}/${product.id}`} className="transition-colors after:absolute after:inset-0 group-hover:text-action">
                {product.name}
              </Link>
            </h2>
            <p className="md:col-span-3">{product.use}</p>
            <p className="flex items-center justify-between gap-4 tabular-nums text-muted md:col-span-3">
              CAS {product.cas}
              <ArrowRight className="size-6 shrink-0 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-action" aria-hidden />
            </p>
          </li>
        ))}
      </ul>
      {category.sample && <SampleNote className="mt-6 text-muted" />}
    </section>
  );
}

/** The heading takes the first of six cells. */
export function Specify({ category }: { category: Category }) {
  return (
    <section className="section bg-mist">
      <div className="wrap grid gap-x-12 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 lg:gap-y-16">
        <h2 className="statement max-w-[14ch]">Settle these before you ask for a price</h2>
        {category.specify.map((item) => (
          <div key={item.name}>
            <h3 className="subhead">{item.name}</h3>
            <p className="mt-2 max-w-xs text-muted">{item.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

/** What the substance is, set large. Everything here is published chemistry, not a company specification. */
export function Facts({ product }: { product: Product }) {
  const facts = [
    { name: "CAS number", value: product.cas },
    product.weight && { name: "Molecular weight", value: `${product.weight} g/mol` },
    product.enzyme && { name: "Enzyme number", value: `EC ${product.enzyme}` },
    { name: "Appearance", value: product.form },
    product.alias && { name: "Also known as", value: product.alias },
  ].filter((fact) => !!fact);
  return (
    <div>
      {product.formula && (
        <p className="text-[clamp(2.25rem,1.4rem+3vw,4.5rem)] font-medium leading-none tracking-[-0.03em] text-action">
          <Formula>{product.formula}</Formula>
        </p>
      )}
      <dl className="mt-8 grid grid-cols-2 gap-x-8 gap-y-6 first:mt-0">
        {facts.map((fact) => (
          <div key={fact.name}>
            <dt className="text-muted">{fact.name}</dt>
            <dd className="mt-0.5 font-semibold tabular-nums">{fact.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export function ProductDetail({ product, category }: { product: Product; category: Category }) {
  const source = madeFrom(product.id);
  const result = product.becomes && findProduct(product.becomes);
  const others = category.products.filter((other) => other.id !== product.id);
  return (
    <section className="section wrap grid gap-x-8 gap-y-12 lg:grid-cols-12">
      <Photo photo={category.image} preload sizes="(min-width: 1024px) 40vw, 100vw" className="vessel aspect-4/3 lg:col-span-5 lg:aspect-4/5" />
      <div className="lg:col-span-6 lg:col-start-7">
        <p className="statement">{product.text}</p>
        {source && (
          <p className="lead mt-6">
            We also list the intermediate it is made from,{" "}
            <Link href={productPath(source)} className="link font-semibold text-action">
              {source.name.toLowerCase()}
            </Link>
            .
          </p>
        )}
        {result && (
          <p className="lead mt-6">
            The next step is{" "}
            <Link href={productPath(result)} className="link font-semibold text-action">
              {result.name.toLowerCase()}
            </Link>
            .
          </p>
        )}
        <h2 className="subhead mt-12">What to include in your enquiry</h2>
        <dl className="mt-5 grid gap-x-8 gap-y-5 sm:grid-cols-2">
          {category.specify.map((item) => (
            <div key={item.name}>
              <dt className="font-semibold">{item.name}</dt>
              <dd className="text-[0.9375rem] text-muted">{item.text}</dd>
            </div>
          ))}
        </dl>
        <h2 className="subhead mt-12">Supply</h2>
        <p className="mt-2 text-muted">{range.supply}</p>
        <h2 className="subhead mt-12">More {inSentence(category.name)}</h2>
        <ul className="mt-3 flex flex-wrap gap-x-8 gap-y-1">
          {others.map((other) => (
            <li key={other.id}>
              <Link href={productPath({ ...other, category })} className="link inline-block py-1.5 font-semibold text-action">
                {other.name}
              </Link>
            </li>
          ))}
        </ul>
        {category.sample && <SampleNote className="mt-10 text-muted" />}
      </div>
    </section>
  );
}
