import { categories, type Product } from "@/content/catalogue";

/** Spaces and hyphens do not matter, so "103902" finds 103-90-2 and "4 aminophenol" finds 4-Aminophenol. */
const plain = (text: string) => text.toLowerCase().replace(/[\s-]/g, "");
export const matches = (product: Product, query: string) =>
  plain([product.name, product.alias, product.cas, product.use].join("|")).includes(plain(query));

/** The best few products for a short list under a search field. Nothing typed finds nothing. */
export const quickFind = (query: string) =>
  query.trim()
    ? categories.flatMap(({ id, products }) => products.filter((p) => matches(p, query)).map((p) => ({ ...p, href: `/products/${id}/${p.id}` }))).slice(0, 5)
    : [];
