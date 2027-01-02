import { articles } from "@/content/insights";
import { families, products } from "@/content/products";

/** Every page there is. The sitemap prints the open ones, and proxy.ts turns away product addresses that are not in it. */
export const paths = [
  "/",
  "/manufacturing",
  "/infrastructure",
  "/products", // The printed QR code opens /products#list. Never rename it.
  ...Object.keys(families).map((id) => `/products/family/${id}`),
  ...products.map(({ id }) => `/products/${id}`),
  "/product-catalogue",
  "/quality",
  "/compliance",
  "/development",
  "/safety-environment",
  "/company",
  "/careers",
  "/insights",
  ...articles.map(({ id }) => `/insights/${id}`),
  "/contact",
  "/privacy",
  "/terms",
];
