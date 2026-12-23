/**
 * Which pages visitors can open on the staging and live websites.
 *
 *   true   the page is open
 *   false  its address shows "coming soon", and nothing written on the page is put online
 *
 * To open a page, change its `false` to `true`, save, and push. Nothing else needs to change.
 * On your own computer (npm run dev) every page is always open.
 *
 * This decides what visitors see. It is not a lock: never use it to keep something secret.
 */
export const pageVisibility = {
  home: true, // false closes the whole website: every address then shows the launch page

  manufacturing: false,
  infrastructure: false,
  products: false, // the list and every product
  productCatalogue: false, // the catalogue you can turn the pages of, and its PDF
  quality: false,
  compliance: false,
  development: false,
  safetyEnvironment: false,
  company: false, // about and leadership
  careers: false,
  insights: false, // the list and every article
  contact: false,

  privacy: false,
  terms: false,
} as const;
