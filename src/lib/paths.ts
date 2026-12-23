import { categories } from "@/content/catalogue";
import { articles } from "@/content/insights";

/** Every page there is. The sitemap prints the open ones, and proxy.ts turns away product and article addresses that are not in it. */
export const paths = [
  "/",
  "/about",
  "/manufacturing",
  "/manufacturing/facilities",
  "/products",
  ...categories.flatMap(({ id, products }) => [`/products/${id}`, ...products.map((product) => `/products/${id}/${product.id}`)]),
  "/quality",
  "/research",
  "/sustainability",
  "/careers",
  "/insights",
  ...articles.map(({ id }) => `/insights/${id}`),
  "/contact",
  "/privacy",
  "/terms",
];
