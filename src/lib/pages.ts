import { environment } from "@/config/environment";
import { pageVisibility } from "@/config/page-visibility";

type Page = keyof typeof pageVisibility;
type Switches = Record<Page, boolean>;

/** Where each switch in page-visibility.ts lives. A new page needs a line in both files, and TypeScript asks for the missing one. */
const ADDRESSES: Record<Page, string> = {
  home: "/",
  manufacturing: "/manufacturing",
  infrastructure: "/infrastructure",
  products: "/products",
  productCatalogue: "/product-catalogue",
  quality: "/quality",
  compliance: "/compliance",
  development: "/development",
  safetyEnvironment: "/safety-environment",
  company: "/company",
  careers: "/careers",
  insights: "/insights",
  contact: "/contact",
  privacy: "/privacy",
  terms: "/terms",
};

/** Whether visitors can open an address. A product follows the products page. An address that belongs to no switch is closed. */
export function isPageEnabled(address: string, switches: Switches = pageVisibility, all = environment.name === "development") {
  if (all) return true;
  const path = address.split(/[?#]/)[0];
  return Object.entries(ADDRESSES).some(([name, at]) => switches[name as Page] && (path === at || (at !== "/" && path.startsWith(`${at}/`))));
}
