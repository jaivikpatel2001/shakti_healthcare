import { site } from "@/config/site";
import { productPath, type Category, type Product } from "@/content/catalogue";
import type { Article } from "@/content/insights";

/**
 * Hidden descriptions for search engines. They may only repeat what the page shows.
 * No Product result (Google needs a price, rating or review) and no FAQ result (ended in 2026): docs/seo-implementation.md.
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
        contactPoint: { "@type": "ContactPoint", contactType: "sales", email: site.email, telephone: site.phone },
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

/** The substance itself, not an offer: name, other names and CAS number. */
const substance = ({ name, alias, cas, text }: Product) => ({
  "@type": "Thing",
  name,
  ...(alias && { alternateName: alias.split(", ") }),
  identifier: { "@type": "PropertyValue", propertyID: "CAS", value: cas },
  description: text,
});

export const productSchema = (product: Product, category: Category) => ({
  "@type": "WebPage",
  name: product.name,
  url: site.url + productPath({ ...product, category }),
  isPartOf: website,
  about: substance(product),
});

export const categorySchema = (category: Category) => ({
  "@type": "CollectionPage",
  name: category.name,
  description: category.about,
  url: `${site.url}/products/${category.id}`,
  isPartOf: website,
  mainEntity: {
    "@type": "ItemList",
    itemListElement: category.products.map((product, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: product.name,
      url: site.url + productPath({ ...product, category }),
    })),
  },
});

/** Add `author`, `reviewedBy` and the dates here once the articles have real ones. */
export const articleSchema = ({ id, title, text, image }: Article) => ({
  "@type": "Article",
  headline: title,
  description: text,
  image: image.src.startsWith("http") ? image.src : site.url + image.src,
  mainEntityOfPage: `${site.url}/insights/${id}`,
  publisher: company,
});
