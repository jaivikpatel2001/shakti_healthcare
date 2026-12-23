# Competitor SEO audit: six large pharma sites

Date of checks: 22 December 2026. Research only. Nothing here describes the client's own certificates or abilities.

## The short version

All six companies sell active pharmaceutical ingredients (APIs) to other companies, but for most of them it is a side business. Their main websites speak to patients, investors and job seekers. The API sites behind them are the useful comparison.

| Company | Sells APIs to other companies? | Where | Treat as |
|---|---|---|---|
| Dr. Reddy's | Yes, separate API site | [api.drreddys.com](https://api.drreddys.com/) | Real competitor on APIs, and the best model to learn from |
| Lupin | Yes, separate subsidiary | [lmscdmo.com](https://lmscdmo.com/) | Real competitor on APIs and intermediates |
| Aurobindo | Yes, separate subsidiary | [apitoria.com](https://www.apitoria.com/) | Real competitor on APIs |
| Mankind | Yes, pages on the main site | [mankindpharma.com/apis](https://www.mankindpharma.com/apis/) | Competitor on some APIs |
| Cipla | Yes, one page on the main site | cipla.com/our-offerings/api | Competitor on some APIs |
| Sun Pharma | Yes, one section of the products page | sunpharma.com/products | Mostly a reference |

These companies also buy raw materials to make medicines. That makes them possible customers as well as competitors. This is our conclusion, not something their sites say.

### Five strongest opportunities

| # | Opportunity | Evidence | What to do |
|---|---|---|---|
| 1 | **Give every product its own page.** | Dr. Reddy's lists 135 product pages in its sitemap. Cipla puts 134 molecules in one drop-down list. Lupin puts about 50 in one table with no links. Mankind's main API page names one molecule. | One page per real product, with name, CAS number, grade, uses and an enquiry button. |
| 2 | **Own excipients, solvents and intermediates.** | We searched the page addresses in the sitemaps we read for these words. Only one matched: Lupin's page for building blocks and intermediates. Sun and Mankind mention intermediates in their text only. | Build proper category pages for these groups. These six leave the space largely open. Direct competitors may not. |
| 3 | **Get the basics right on every page.** | Dr. Reddy's main API page has the title "Branded generics". Two of the 12 Dr. Reddy's product pages we read had no title. A Mankind test page is open to search engines. | Check title, description, main heading and canonical address on every page before launch. |
| 4 | **Add structured data to product pages.** | Dr. Reddy's API pages had none on the pages we read. Of the API sites, only Lupin's uses product and FAQ data. | Add organisation, breadcrumb and product data that matches the visible page. |
| 5 | **Send real text, not an empty shell.** | Apitoria's home page arrives with the title "Apitoria" and no readable words until scripts run. | Deliver full text from the server, so search engines and AI tools can read it at once. |

## How we did this

- We requested the home page, `robots.txt` and `sitemap.xml` of each site, then one or more API or product pages.
- We read the HTML directly. We did not sign in, fill in forms or work around blocks.
- "Observed" means we saw it in the page code. "Conclusion" means it is our judgement.
- Page size means the HTML file only. It does not include images, video or scripts.

### What we could not check

| Item | Reason |
|---|---|
| Rankings, traffic, backlinks, search volumes | These need a paid tool. We have not guessed. |
| Sun Pharma live pages | The home page answered with status 403 and a security check. We used its error page, which loaded normally, and an [Internet Archive copy](https://web.archive.org/web/20261119214601/https://sunpharma.com/products/) of the products page from 19 November 2026. |
| Cipla live pages | The home page answered with a script check and no content. We used its live robots file and sitemap, plus archive copies of the [home page](http://web.archive.org/web/20261219121553/https://www.cipla.com/) (19 December 2026) and [API page](https://web.archive.org/web/20261217165429/https://www.cipla.com/our-offerings/api) (17 December 2026). |
| Real speed and Core Web Vitals | We did not run a browser speed test. |
| Look and feel on a phone | We checked the code only, not a real device. |

## 1. Sun Pharma

| Point | Finding |
|---|---|
| Website | [sunpharma.com](https://sunpharma.com/) |
| Positioning | A global maker of speciality and generic medicines. |
| Competitor or reference | Mostly a reference. Its products page says APIs are used in house and also sold to customers in over 60 countries. |
| Relevant products | APIs and intermediates. The page says its list "exceeds 400". No product list was on the page we read. |
| Important pages | /products/, /quality/, /innovation/, /worldwide/ |
| Navigation | About Us, Products, Responsibility, Investors, Media, Careers, Worldwide, Contact Us. No API item in the menu. |
| Metadata | Products page title: "Our Product Portfolio \| Sun Pharmaceutical Industries Limited". It has a description and a canonical address. |
| Structured data | None on the archived products page. |
| Technical | `/sitemap.xml` returned a 404 page. `robots.txt` names no sitemap. English and Hebrew versions are marked with hreflang. A development copy (dev.sunpharma.com) appeared in our web search results. |
| Trust signals | Numbers in running text: 14 API sites, over 60 countries. |
| Mobile and UX | The viewport tag blocks pinch zoom (`user-scalable=0`). This makes small text harder to read. |
| Content opportunity | The API offer is a few sentences inside a long page. A buyer cannot look up a molecule there. |
| Keyword opportunity | Product name plus "API supplier". Sun has no page for this that we could find. |
| Recommendation | Do not copy the structure. Put products in the main menu. Keep test copies of the site out of search. |

## 2. Cipla

| Point | Finding |
|---|---|
| Website | [cipla.com](https://www.cipla.com/) |
| Positioning | A global medicines company built around "caring for life", strong in respiratory care. |
| Competitor or reference | Competitor on some APIs. It offers a molecule search, and has a supplier listing on [CPHI Online](https://www.cphi-online.com/company/cipla-ltd/). We found no separate API website. |
| Relevant products | 134 molecules in the search list, including abacavir, budesonide and pregabalin. |
| Important pages | /our-offerings/api, /about-us/manufacturing, /about-us/quality |
| Navigation | About Us, Our Presence, Our Offerings, Investors, Careers, media and CSR sections. API sits under Our Offerings. |
| Metadata | Home title: "Cipla - Leading Global Pharmaceutical Company". API page title: "Cipla - API \| Innovative & high class drugs producer". The API description never mentions APIs. |
| Structured data | None on the two archived pages. |
| Technical | The sitemap has exactly 500 addresses, and 381 are under the file folder `/sites`. The newest date in it is April 2024. It lists only one API page. The home page has no main heading (H1). |
| Trust signals | Over 300 scientists, three API research sites, and a list of laboratory equipment. |
| Mobile and UX | Viewport is set correctly. The molecule list needs a search step before a buyer sees anything. |
| Content opportunity | The therapy list has near duplicates, such as "Anti-infective" and "Anti-Infectives", or "Gynaecology" and "Gynecology". Clean categories would be easier to use. |
| Keyword opportunity | Molecule names. Cipla's sitemap shows no page for any single API. |
| Recommendation | Offer a search box, but also give each product a normal page with its own address. |

Conclusion: Cipla's and Sun's script checks may also stop some AI tools from reading their pages. We cannot confirm which tools they let through.

## 3. Mankind Pharma

| Point | Finding |
|---|---|
| Website | [mankindpharma.com](https://www.mankindpharma.com/) |
| Positioning | A large Indian medicines and consumer health brand. Home heading: "Advancing Healthcare and Better Science for a Healthier Bharat". |
| Competitor or reference | Competitor on some APIs. It calls itself a manufacturer and supplier of APIs. |
| Relevant products | APIs, with dydrogesterone named as a lead product. It also makes intermediates for its own supply. |
| Important pages | [/apis/](https://www.mankindpharma.com/apis/), [/research-development/active-pharmaceutical-ingredients/](https://www.mankindpharma.com/research-development/active-pharmaceutical-ingredients/), /company/quality/, /partnership/ |
| Navigation | Company, Our Business, R&D & Innovation, Safety & Sustainability, International, Investor Center, Careers, Shop, Blog, Media, Contact Us. APIs appear under both Our Business and R&D. |
| Metadata | API title: "Active Pharmaceutical Ingredients (APIs) \| Mankind Pharma". Titles, descriptions and canonical addresses are clear on its main pages. |
| Structured data | Organization, WebSite, WebPage, BreadcrumbList, ContactPoint, PostalAddress. |
| Technical | The sitemap index is current (updated 22 December 2026). It still lists `/sample-page/`, a leftover test page. That page is open to search engines, and its canonical address points to `http://localhost:8888/mankind/sample-page/`, a developer's own computer. Home page HTML was 146 KB, sent to us without compression. |
| Trust signals | Dated numbers: "As on Mar 2026", 29 US drug master files (DMFs) and 15 European certificates (CEPs). Regulator names are listed below. |
| Mobile and UX | Pinch zoom is blocked (`user-scalable=no`). The home page has 10 video tags. 42 of 54 images have no alt text, or empty alt text. None is lazy loaded with the standard tag. |
| Content opportunity | Two API pages cover much the same ground, and neither has a product list or an enquiry form. |
| Keyword opportunity | Process terms it already uses, such as "Grignard reactions", "halogenation" and "backward integration". Buyers of intermediates may search these. |
| Recommendation | Copy the habit of dating each number. Keep one strong page per topic. Delete test pages before launch. |

## 4. Dr. Reddy's

| Point | Finding |
|---|---|
| Websites | [drreddys.com](https://www.drreddys.com/) and the API site [api.drreddys.com](https://api.drreddys.com/) |
| Positioning | Main site: affordable and new medicines. API site: "Active Pharmaceutical Ingredient (API) Manufacturer and Supplier". |
| Competitor or reference | Real competitor on APIs. The API site is the closest of all to what this client needs. |
| Relevant products | 135 API product pages and 22 therapy category pages. The site says it offers 250+ APIs. |
| Important pages | [/product/apixaban](https://api.drreddys.com/product/apixaban), [/regulatory](https://api.drreddys.com/regulatory), /category/oncology-api, /manufacturing-capabilities, /resources, /updates |
| Navigation | API site: Products & Services, Capabilities, Resources, About us, plus a customer login and a language switch. The home page heading is a product search. |
| Metadata | Product titles follow one pattern: "Apixaban API Manufacturer and Supplier \| CAS 503612-47-3". Of 12 product pages read, 10 had this pattern and 2 (acalabrutinib and sitagliptin phosphate monohydrate) had no title. |
| Structured data | None on the API home, regulatory and product pages we read, even where FAQs are shown. None on the main home page. |
| Technical, API site | 2,055 addresses in five languages (English, Chinese, Spanish, Portuguese, Japanese) with correct hreflang tags. Home HTML was 159 KB, or 27 KB compressed. |
| Technical, main site | Home title is just "Homepage". No canonical tag. The [API page](https://www.drreddys.com/active-pharmaceutical-ingredients) is titled "Branded generics" and has the same description as the home page. `robots.txt` names the sitemap, then blocks it with `Disallow: /sitemap*.xml`. It also blocks `/_next/`, where the site's scripts and styles are kept. |
| Trust signals | A table of DMF counts by country, dated "As of November 2026". Named regulators. Each product page shows its status and which filings exist. |
| Mobile and UX | Viewport is correct. 73 of 75 images on the API home page are lazy loaded. Each product page has a "Request for Quotation" form and related products. |
| Content opportunity | The numbers disagree. The API home page says "1750+ DMFs filed globally". The regulatory page says 2,177 total and 1,736 active. |
| Keyword opportunity | "[product] API manufacturer", "[product] CAS [number]", "[product] DMF", and FAQs on storage and dose form. |
| Recommendation | Follow the product page layout, the title pattern and the dated filings table. Do better on structured data, missing titles and matching numbers. |

## 5. Lupin

| Point | Finding |
|---|---|
| Websites | [lupin.com](https://www.lupin.com/) and Lupin Manufacturing Solutions, [lmscdmo.com](https://lmscdmo.com/) |
| Positioning | Main site: global medicines. LMS: contract development, manufacturing and generic APIs. |
| Competitor or reference | LMS is a real competitor on APIs and intermediates. The main site is a reference. |
| Relevant products | 38 commercial APIs and 13 in development in one table, plus building blocks and intermediates. |
| Important pages | [/generic-api](https://lmscdmo.com/generic-api), [/product-list](https://lmscdmo.com/product-list), [/cdmo-solutions/building-blocks-and-intermediates](https://lmscdmo.com/cdmo-solutions/building-blocks-and-intermediates), /case-studies, /blogs |
| Navigation | LMS: About Us, CDMO, Generic APIs, Resources, Contact Us, Investor, Group Companies. On lupin.com, LMS is found only under [Our Adjacencies](https://www.lupin.com/our-business/our-adjacencies). |
| Metadata | LMS API title: "Global Generic API Manufacturer \| Lupin Manufacturing Solutions (LMS)". The product list title is a slogan in capitals: "DRIVING PHARMA INNOVATION AT THE MOLECULAR LEVEL." Its description is the same slogan. |
| Structured data | The best of the group. LMS uses Corporation, WebSite, BreadcrumbList, Product and FAQPage. The main site uses Organization and ContactPoint. |
| Technical | The old address lupin.com/LMS/ redirects to the new site. The LMS sitemap has 36 addresses. The lupin.com sitemap has 1,194, of which 1,107 are media pages. The lupin.com home page has no main heading (H1). |
| Trust signals | Ticks in the product table show which filings exist per market. Named regulators. Clear points on second sources and data records. |
| Mobile and UX | Viewport is correct. Every image on the LMS home page has alt text and is lazy loaded. There are "Enquire Now" and "Book a meeting" buttons. |
| Content opportunity | Products in the table have no page of their own, no CAS number and no enquiry link. |
| Keyword opportunity | Blog topics that match buyer questions: crystallisation, route selection, technology transfer, cGMP basics, green chemistry. |
| Recommendation | Copy the filing table and the FAQs. LMS answers questions on pharmacopoeia standards, impurity control and supply reliability. Link each table row to a product page. |

## 6. Aurobindo

| Point | Finding |
|---|---|
| Websites | [aurobindo.com](https://www.aurobindo.com/) and its API subsidiary [apitoria.com](https://www.apitoria.com/) |
| Positioning | A large generics group. Apitoria is described as its wholly owned API company. |
| Competitor or reference | Apitoria is a real competitor on APIs. The main site is a reference. |
| Relevant products | "250+ molecules" in antibiotics, CNS, cardiovascular, diabetes and cancer. |
| Important pages | [/our-business/apitoria](https://www.aurobindo.com/our-business/apitoria), /about-us/manufacturing-prowess, /our-business/arv/products |
| Navigation | About Us, Our Business, Sustainability, Investors, Media, Careers, Contact Us. "Apitoria (API)" is a clear item under Our Business. |
| Metadata | The Apitoria page on aurobindo.com has a strong description, with 250+ molecules, 10 sites and 19,000 MT capacity. On apitoria.com the title is only "Apitoria", with no description. |
| Structured data | Organization, WebSite, SearchAction and PostalAddress on aurobindo.com. None on apitoria.com as delivered. |
| Technical | aurobindo.com is tidy: 94 addresses, dated 18 December 2026. apitoria.com sends a 575 byte shell with no text. Its `sitemap.xml` returns that same shell, not a sitemap. The older products.aurobindo.com has a security certificate that expired on 1 December 2026, so browsers will show a warning. |
| Trust signals | Capacity in tonnes, number of sites, and types of filing. No list of filings by product on the page we read. |
| Mobile and UX | Viewport is correct. All 21 home page images have alt text, and 20 are lazy loaded. |
| Content opportunity | The parent site describes the API business better than the API business describes itself. |
| Keyword opportunity | Capacity and category terms, such as "antibiotic API manufacturer" and "API manufacturer India". |
| Recommendation | State capacity plainly if it can be proved. Never launch a site that needs scripts before any text appears. Watch certificate renewal dates. |

## What this means for the client's site

All points below are conclusions from the evidence above.

| Area | Recommendation |
|---|---|
| Menu | Put Products first or second. None of the six main sites gives APIs a top level menu item. |
| Product page | Name, other names, CAS number, grade, category, typical use, pack sizes, documents on request, related products, enquiry button. Show only facts the client confirms. |
| Titles | Use one pattern: product, type, "manufacturer and supplier", CAS number, company. Test that no page is missing it. |
| Trust | Show proof as a small dated table, not as a row of logos. Use the same number everywhere. |
| Documents | List what a buyer can ask for, such as a certificate of analysis or safety data sheet, if the client can supply it. |
| Articles | Answer buyer questions on storage, grades, impurities and supply. |
| Languages | Start in English. Dr. Reddy's shows how to add languages later without changing the structure. |
| AI search | None of the nine robots files we read names an AI crawler. Clear text, facts in tables and visible FAQs are the safest approach. |
| Mobile | Allow pinch zoom. Sun and Mankind block it. |

Search demand for these terms is not proven here. The separate keyword research should confirm it before pages are planned.

## Sources

All read on 22 December 2026, as well as the pages linked above.

- Robots files: [Sun Pharma](https://www.sunpharma.com/robots.txt), [Cipla](https://www.cipla.com/robots.txt), [Mankind](https://www.mankindpharma.com/robots.txt), [Dr. Reddy's](https://www.drreddys.com/robots.txt), [Dr. Reddy's API](https://api.drreddys.com/robots.txt), [Lupin](https://www.lupin.com/robots.txt), [LMS](https://lmscdmo.com/robots.txt), [Aurobindo](https://www.aurobindo.com/robots.txt), [Apitoria](https://www.apitoria.com/robots.txt)
- Sitemaps: [Cipla](https://www.cipla.com/sitemap.xml), [Mankind](https://www.mankindpharma.com/sitemap_index.xml), [Dr. Reddy's](https://www.drreddys.com/sitemap.xml), [Dr. Reddy's API](https://api.drreddys.com/sitemap.xml), [Lupin](https://www.lupin.com/sitemap.xml), [LMS](https://lmscdmo.com/sitemap.xml), [Aurobindo](https://www.aurobindo.com/sitemap.xml)
- Product pages: [sitagliptin](https://api.drreddys.com/product/sitagliptin-phosphate-monohydrate), [acalabrutinib](https://api.drreddys.com/product/acalabrutinib), [Mankind sample page](https://www.mankindpharma.com/sample-page/)
