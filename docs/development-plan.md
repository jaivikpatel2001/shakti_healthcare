# Development plan

> **State on 22 December 2026:** every page is built, and 26 of the 27 homepage images are made. The briefs for interactions, app, phone navigation, search, page switches and environments are built too. **Only the homepage is open to visitors. The other pages show "coming soon" until they are switched on.** Company facts and real photos are still open.

## Phase 1: homepage

Built. The hero film is made from the generated still pictures. The Intermediates picture, image 9 in [homepage-image-prompts.md](homepage-image-prompts.md), is still a stand-in.

## Phase 2: company content

Replace every item reported by `npm run check:content` for text, figures, contact details and photographs.

## Phase 3: other pages

Built on 22 December 2026, when the user lifted the rule to wait for homepage approval.

| Page | Purpose |
| --- | --- |
| About | Story, leadership, values |
| Products | Searchable list by name, CAS number and category, with a page per product |
| Manufacturing | Facilities, equipment, process |
| Quality | Quality system, certificates, document requests |
| R&D | Capabilities and custom development |
| Sustainability and CSR | Water, solvent, energy, and work in the community |
| Insights | Articles |
| Careers | Openings |
| Contact | Enquiry form. It opens an email for now. Sending it from the site needs a delivery address |
| Privacy policy, Terms | Legal text supplied by the company |

The 36 wave 2 pictures in the asset guide are for these pages. Until then they use Unsplash stand-ins.

## Phase 4: interactions, app, phone navigation and search

Built on 22 December 2026. Where each part is described: [creative-proposal.md](creative-proposal.md), section 21.

Later, with company input: more product facts (grades, packing, storage), new question articles, forms that send from the site.

## Phase 5: staging

Built on 22 December 2026: page switches, checked settings, tests, and deployment of the `staging` branch. See [page-visibility-management.md](page-visibility-management.md) and [environment-configuration.md](environment-configuration.md).

Next: open one page at a time as its facts and photos arrive. A sensible order is Contact, Products, Quality, About, then the rest.

## Phase 6: launch

Follow the checklist in [deployment.md](deployment.md).

## Open decisions

- Who will edit content after launch, and whether that needs a CMS.
- Where enquiries should be delivered.
- Whether the site needs other languages.
