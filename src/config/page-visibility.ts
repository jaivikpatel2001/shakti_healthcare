/**
 * Which pages visitors can open on the staging and live websites.
 *
 *   true   the page is open
 *   false  its address shows "coming soon", and nothing written on the page is put online
 *
 * To open a page, change its `false` to `true`, save, and push. Nothing else needs to change.
 * A page inside another one needs both: `apis` stays closed until `products` is open as well.
 * On your own computer (npm run dev) every page is always open.
 *
 * This decides what visitors see. It is not a lock: never use it to keep something secret.
 */
export const pageVisibility = {
  home: true,

  about: false,
  careers: false,
  insights: false, // the list and all its articles

  manufacturing: false,
  infrastructure: false, // the facilities page, inside manufacturing

  products: false,
  productCategories: {
    // each one with all its products
    apis: false,
    excipients: false,
    intermediates: false,
    solvents: false,
    enzymes: false,
  },

  quality: false,
  researchDevelopment: false,
  sustainability: false,
  contact: false,

  privacy: false,
  terms: false,
} as const;
