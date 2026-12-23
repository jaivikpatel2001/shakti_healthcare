import { environment } from "@/config/environment";
import { pageVisibility } from "@/config/page-visibility";

type Page = Exclude<keyof typeof pageVisibility, "productCategories">;
type Switches = Record<Page, boolean> & { productCategories: Record<keyof typeof pageVisibility.productCategories, boolean> };

/** Where each switch in page-visibility.ts lives. A new page needs a line in both files, and TypeScript asks for the missing one. */
const ADDRESSES: Record<Page, string> = {
  home: "/",
  about: "/about",
  careers: "/careers",
  insights: "/insights",
  manufacturing: "/manufacturing",
  infrastructure: "/manufacturing/facilities",
  products: "/products",
  quality: "/quality",
  researchDevelopment: "/research",
  sustainability: "/sustainability",
  contact: "/contact",
  privacy: "/privacy",
  terms: "/terms",
};

/**
 * Whether visitors can open an address. Every page above it must be open too, and an article or product follows the page it belongs to.
 * An address that belongs to no switch is closed.
 */
export function isPageEnabled(address: string, switches: Switches = pageVisibility, all = environment.name === "development") {
  if (all) return true;
  const path = address.split(/[?#]/)[0];
  const rules = [
    ...Object.entries(ADDRESSES).map(([name, at]) => [at, switches[name as Page]] as const),
    ...Object.entries(switches.productCategories).map(([id, open]) => [`/products/${id}`, open] as const),
  ].filter(([at]) => path === at || (at !== "/" && path.startsWith(`${at}/`)));
  return rules.length > 0 && rules.every(([, open]) => open);
}
