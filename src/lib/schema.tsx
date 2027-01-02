import { site } from "@/config/site";
import type { Article } from "@/content/insights";
import { products, type Product } from "@/content/products";

/**
 * Hidden descriptions for search engines. They may only repeat what the page shows.
 * No Product result: Google needs a price, rating or review for one, and this site has none.
 */
const company = { "@id": `${site.url}/#organization` };
const website = { "@id": `${site.url}/#website` };

/** `<` is escaped, so no text can ever close the script tag. */
export const JsonLd = ({ data }: { data: object }) => (
  <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", ...data }).replace(/</g, "\\u003c") }} />
);

/** Contact details appear only once the site leaves draft, because until then they are samples. */
export const siteSchema = {
  "@graph": [
    {
      "@type": "Organization",
      ...company,
      name: site.name,
      url: site.url,
      logo: `${site.url}/icons/icon-512.png`,
      description: site.description,
      ...(!site.draft && {
        email: site.email,
        telephone: site.phone,
        ...(site.address && { address: site.address }),
        sameAs: site.social.map(({ href }) => href).filter(Boolean),
      }),
    },
    { "@type": "WebSite", ...website, name: site.name, url: site.url, publisher: company, inLanguage: "en" },
  ],
};

export const crumbsSchema = (steps: { name: string; href?: string }[]) => ({
  "@type": "BreadcrumbList",
  itemListElement: steps.map(({ name, href }, i) => ({ "@type": "ListItem", position: i + 1, name, ...(href && { item: site.url + href }) })),
});

/** Describes the substance itself, not an offer. A CAS number that still has to be confirmed is left out. */
export const productSchema = ({ id, name, cas, check, formula }: Product) => ({
  "@type": "WebPage",
  name,
  url: `${site.url}/products/${id}`,
  isPartOf: website,
  about: {
    "@type": "Thing",
    name,
    identifier: [...(check ? [] : [["CAS", cas]]), ...(formula ? [["Molecular formula", formula]] : [])].map(([propertyID, value]) => ({ "@type": "PropertyValue", propertyID, value })),
  },
});

export const articleSchema = ({ id, title, lead, published }: Article) => ({
  "@type": "Article",
  headline: title,
  description: lead,
  url: `${site.url}/insights/${id}`,
  datePublished: published,
  author: company,
  publisher: company,
  isPartOf: website,
});

export const productListSchema = {
  "@type": "CollectionPage",
  name: "Products",
  url: `${site.url}/products`,
  isPartOf: website,
  mainEntity: { "@type": "ItemList", itemListElement: products.map(({ id, name }, i) => ({ "@type": "ListItem", position: i + 1, name, url: `${site.url}/products/${id}` })) },
};
