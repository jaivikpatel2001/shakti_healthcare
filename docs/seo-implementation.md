# Search implementation guide

**Status: built and tested on 22 December 2026.** Section 9 lists what waits for the company. Check a running site with `npm run check:seo -- http://localhost:3000`.

Research behind it: [competitor-seo-audit.md](competitor-seo-audit.md) and [keyword-research.md](keyword-research.md). Answer engines: [geo-aeo-content-strategy.md](geo-aeo-content-strategy.md).

## 1. The approach in short

The six large companies we checked have authority we cannot match soon. Their pages are often thin on the things a buyer needs. We compete on **one useful page per product, written for the person who has to approve or order the material.**

## 2. What is in place

| Item | State | Where |
| --- | --- | --- |
| Title, description, canonical and sharing data per page | In place. Descriptions end at a whole sentence, within 160 characters | [meta.ts](../src/lib/meta.ts) |
| Sitemap and robots | In place | One list of pages, [paths.ts](../src/lib/paths.ts), feeds the sitemap and the 404 check |
| Search engines blocked while a draft, and always on staging | In place, `site.draft` and `NEXT_PUBLIC_APP_ENV` | Switch at launch |
| Closed pages left out of the sitemap and of search results | In place, [pages.ts](../src/lib/pages.ts) | |
| One main heading per page, breadcrumbs, picture descriptions | In place | Page files |
| Text in the HTML without JavaScript | In place | Keep checking |
| Real 404 for an unknown product, category or article | In place | [proxy.ts](../src/proxy.ts) checks the address before the page starts |
| Structured data | In place, section 5 | [schema.tsx](../src/lib/schema.tsx) |
| Safe output of structured data | In place. `<` is escaped | `JsonLd` in the same file |
| Redirects | None needed yet | One list in `next.config.ts` when an address changes |

## 3. Addresses

Keep the addresses we have. They are short, readable and already tested. The brief suggested names such as `/research-development` and `/infrastructure`. The research found no search benefit in those words, and we would be creating redirects before launch for nothing.

One address changed before launch: `/products/specialty` is now `/products/enzymes`, because the range holds enzymes only.

No page is published without real content. A new category needs at least three real products.

## 4. Titles

| Page | Before | Now |
| --- | --- | --- |
| Home | Pharmaceutical raw materials | Pharmaceutical raw material manufacturer in India |
| APIs | Active ingredients | Active pharmaceutical ingredients (APIs) supplier |
| Intermediates | Intermediates | Pharmaceutical intermediates supplier |
| Product | Paracetamol, CAS 103-90-2 | Paracetamol API supplier, CAS 103-90-2 |
| Quality | Quality | Supplier qualification documents and quality system |

- **"Supplier" on categories and products for now.** The company has not confirmed which materials it makes itself. "Supplier" is true either way. Once confirmed, change `title` in [catalogue.ts](../src/content/catalogue.ts). "Manufacturer" gets more searches.
- The homepage says "manufacturer", as your brief does.
- Words that need evidence, such as GMP, ISO, USFDA, DMF available, IP, BP and USP on our own products, stay out until the evidence is on file.
- At most about 60 characters before the company name. Descriptions about 150.
- The large headings stay creative. The line beside them names the subject.

## 5. Structured data

This is hidden information that tells search engines what a page is. It may only repeat what the visitor can read.

| Type | Where | Decision |
| --- | --- | --- |
| Organization | Every page, once | Extend with legal name, logo, address, founding year, tax number and social links when supplied |
| ContactPoint | Inside Organization | Real phone and email only |
| WebSite, WebPage | Every page | Yes. Small, and it ties the pages to the company |
| BreadcrumbList | Every inner page | In place |
| Article | Insights | In place without author and dates. Add them in `articleSchema` when they are real |
| NewsArticle | Company news | Only when there is a news section |
| LocalBusiness | Contact | Only with the real address and opening hours |
| Product | Product pages | **Not for a rich result.** Google needs a [review, rating or offer](https://developers.google.com/search/docs/appearance/structured-data/product-snippet) and we show none. We describe the material inside WebPage with its name, CAS number and synonyms |
| FAQPage | Nowhere | **No.** Google [ended FAQ results in May 2026](https://www.searchenginejournal.com/google-drops-faq-rich-results/574429/) |

One file, `src/lib/schema.tsx`, holds a small function per type and one component that prints it safely. `check:seo` proves every block can be read. Google's Rich Results Test needs a public address, so it waits for launch.

While the site is a draft, contact details stay out of this data, because they are samples.

## 6. Four journeys

Each one gives the useful information first and asks for contact details last.

| Visitor | Starts at | Finds | Next step |
| --- | --- | --- | --- |
| **Looking for a material** | Search result for a product, or product search | Name, CAS number, synonyms, uses, grade, packing, storage | Add to enquiry, or ask for a sample document |
| **Checking what we can make** | Manufacturing | Stages, equipment, batch sizes, photographs | Facilities, then a technical question |
| **Approving a supplier** | Quality | List of documents, what each contains, how long a reply takes | Choose documents and send one request |
| **Researching the company** | About, or a search for the name | Who, where, since when, registered details | Facilities, Quality, Contact |

Rules for all four: no document is hidden behind a form without saying what it contains, every page offers one clear next step, and nobody meets a dead end.

## 7. Measuring

| Tool | Purpose | Decision |
| --- | --- | --- |
| Google Search Console | Searches, clicks, errors | Ready. Put the code from its "HTML tag" method in `GOOGLE_SITE_VERIFICATION` |
| Google Analytics 4 | What visitors do | Ready. Put the measurement ID in `NEXT_PUBLIC_GA_ID` and build again |
| Google Tag Manager | Adding tags without a developer | **Not now.** It adds weight and another way for scripts to enter. Add it only if a marketing team will manage tags |
| Google Business Profile | Map listing | Yes, once the real address is confirmed. The company creates it |

IDs live in environment variables, see `.env.example`. An empty one loads nothing: no script, no cookies, no notice. The privacy page changes its wording with the same setting.

**Consent.** No analytics script loads before the visitor agrees. The notice is a small panel with two equal buttons, "Allow" and "No thanks". The choice can be changed in the footer. Indian and European privacy wording needs a lawyer's check.

| Event | When |
| --- | --- |
| `product_search` | A search, once typing stops, with the number of results. Text that looks like an email address or phone number is left out |
| `quote_click` | "Request a quote" |
| `document_request` | The document form is sent |
| `generate_lead` | The enquiry form is sent |
| `whatsapp_click`, `phone_click`, `email_click` | A contact link |

No name, email, message or product basket is ever sent to analytics.

**A limit today:** the forms open the visitor's own email program. We can count "email opened", not "enquiry sent". Real figures need the forms to send from the site, which needs a delivery address.

## 8. Speed

| Measure | Limit | Homepage at the last measurement |
| --- | --- | --- |
| Largest element visible (LCP) | 2.5 s | See [done.md](done.md) |
| Reaction to a tap (INP) | 200 ms | Needs real visitors |
| Layout movement (CLS) | 0.1 | See [done.md](done.md) |
| Lighthouse on a phone | 90 or more | See [done.md](done.md) |

| Heavy part | Rule |
| --- | --- |
| Hero film | At most 5 MB on computers and 2.2 MB on phones. A few frames after the page has loaded, the rest when scrolling starts |
| 3D molecules | Loaded when near, never on the first screen, stopped when out of view |
| Pointer and click effects | 8 KB together, only on devices with a mouse for the pointer |
| Analytics | After consent and after the page has loaded |
| Fonts | One family, from our own server |

Each stage of new work is measured before and after. A stage that costs more than 3 Lighthouse points on a phone is reworked.

## 9. Launch checklist

1. Real contact details, products and legal text in place. `npm run check:content` passes.
2. `site.draft` off, and the real domain in `site.url`.
3. Unknown addresses return 404.
4. Every page has a unique title and description.
5. Structured data tested.
6. Sitemap submitted in Search Console.
7. Keyword volumes checked in Keyword Planner for India and each export market.
8. Review after three months against [keyword-research.md](keyword-research.md).
