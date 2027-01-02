import { isPageEnabled } from "@/lib/pages";

export type NavLink = { label: string; href: string; note?: string };
export type NavItem = NavLink & { children?: NavLink[] };

/** Five entries, in the order a buyer checks a manufacturer: how it is made, what, how it is controlled, by whom. */
export const menu: NavItem[] = [
  {
    label: "Manufacturing",
    href: "/manufacturing",
    children: [
      { label: "How a batch is made", href: "/manufacturing", note: "Seven steps from raw material to drum" },
      { label: "Infrastructure", href: "/infrastructure", note: "Production areas, clean rooms and utilities" },
      { label: "Development", href: "/development", note: "From the laboratory to a validated process" },
    ],
  },
  {
    label: "Products",
    href: "/products",
    children: [
      { label: "All products", href: "/products", note: "Search by name or CAS number" },
      { label: "Steroids", href: "/products/family/steroids", note: "Corticosteroids and close relatives" },
      { label: "Hormones", href: "/products/family/hormones", note: "Estrogens, progestogens and androgens" },
      { label: "Vitamins", href: "/products/family/vitamins", note: "Vitamin B12, and vitamins A to E" },
      { label: "Other ingredients", href: "/products/family/other-active-ingredients", note: "Against infections, diabetes and more" },
      { label: "Under development", href: "/products/family/steroids-under-development", note: "Steroids we are working on" },
      { label: "Product catalogue", href: "/product-catalogue", note: "Turn the pages, or download the PDF" },
    ],
  },
  {
    label: "Quality",
    href: "/quality",
    children: [
      { label: "Quality control and assurance", href: "/quality", note: "Four gates before a batch is released" },
      { label: "Compliance", href: "/compliance", note: "Certificates, guidelines and documents" },
      { label: "Plan an audit", href: "/compliance#audit", note: "Choose the areas you want to inspect" },
    ],
  },
  {
    label: "Company",
    href: "/company",
    children: [
      { label: "About us", href: "/company", note: "Who we are and how we work" },
      { label: "Safety and environment", href: "/safety-environment", note: "People, process safety and waste" },
      { label: "Careers", href: "/careers", note: "Openings, teams and how we hire" },
      { label: "Insights", href: "/insights", note: "How materials are made, explained" },
    ],
  },
  { label: "Contact", href: "/contact" },
];

/** Closed pages stay in the menus and lead to "coming soon", so the menus say so before the click. */
export const isClosed = ({ href }: NavLink) => !isPageEnabled(href);
