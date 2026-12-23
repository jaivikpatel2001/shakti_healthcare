import { categories } from "@/content/catalogue";
import { isPageEnabled } from "@/lib/pages";

export type NavLink = { label: string; href: string; note?: string };
export type NavItem = NavLink & { children?: NavLink[] };

/** A parent with children opens a panel instead of a page, so its own page is always the first child. */
const items: NavItem[] = [
  {
    label: "About",
    href: "/about",
    note: "Who we are, who we hire and what we write for buyers.",
    children: [
      { label: "The company", href: "/about", note: "Purpose, history and leadership" },
      { label: "Careers", href: "/careers", note: "Teams and current openings" },
      { label: "Insights", href: "/insights", note: "Practical reading for buyers" },
    ],
  },
  {
    label: "Manufacturing",
    href: "/manufacturing",
    note: "How a batch is made, and the places where it happens.",
    children: [
      { label: "Process", href: "/manufacturing", note: "The five stages of a batch" },
      { label: "Facilities", href: "/manufacturing/facilities", note: "Production, laboratories, utilities and storage" },
    ],
  },
  {
    label: "Products",
    href: "/products",
    note: "Raw materials for pharmaceutical manufacturers, in five categories.",
    children: [
      { label: "All products", href: "/products", note: "Search by name or CAS number" },
      ...categories.map(({ id, name, text }) => ({ label: name, href: `/products/${id}`, note: text })),
    ],
  },
  {
    label: "Quality",
    href: "/quality",
    note: "What sits behind a batch, and the documents you can ask for.",
    children: [
      { label: "Quality system", href: "/quality", note: "Assurance, control and traceability" },
      { label: "Request documents", href: "/quality#documents", note: "Build your supplier approval file" },
    ],
  },
  { label: "R&D", href: "/research" },
  {
    label: "Sustainability & CSR",
    href: "/sustainability",
    note: "What we use, what we send away, and what we give back.",
    children: [
      { label: "Sustainability", href: "/sustainability", note: "Water, waste, solvent and energy" },
      { label: "CSR", href: "/sustainability#csr", note: "Skills, health and schooling near our sites" },
    ],
  },
  { label: "Contact", href: "/contact" },
];

const isClosed = ({ href }: NavLink) => !isPageEnabled(href);

/**
 * Closed pages stay in the menus and lead to "coming soon". A panel says so before the click:
 * once when all of its pages are closed, otherwise beside each closed one.
 */
export const navigation = items.map((item): NavItem =>
  item.children?.every(isClosed)
    ? { ...item, note: `Coming soon. ${item.note}` }
    : { ...item, children: item.children?.map((child) => (isClosed(child) ? { ...child, note: "Coming soon" } : child)) },
);

/** A menu item's children without the one that repeats its own page. */
export const subPages = (item: NavItem) => (item.children ?? []).filter((child) => child.href !== item.href);
