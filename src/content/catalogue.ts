/** The catalogue: its name, its file and what is on which page. The pages themselves are in components/catalogue/Sheets.tsx. */
export const catalogue = {
  title: "Product catalogue",
  edition: "January 2027",
  href: "/product-catalogue",
  /** Made from the same pages by `npm run catalogue:pdf`. */
  file: "/product-catalogue/shakti-healthcare-product-catalogue.pdf",
};

/** One entry for each page. A page without its own name continues the one before it. The groups carry their short names from products.ts. */
export const pages = ["Cover", "About us", "How a batch is made", "Quality and standards", "What steroids share", "Steroids", "", "", "", "Hormones", "", "", "", "Vitamins", "", "Other ingredients", "", "Under development", "How we work", "Contact"];

export const pageOf = (name: string) => pages.indexOf(name) + 1;
