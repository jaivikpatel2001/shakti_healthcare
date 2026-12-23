# Architecture

Next.js 16 (App Router), React 19, TypeScript and Tailwind CSS 4. Three more packages reach the browser: `lucide-react` for icons, `lenis` for soft scrolling, and `page-flip` for the catalogue, on that page only. The microscope is plain WebGL2 and every other movement is CSS, so there is no 3D or animation library.

This repository stands alone. It shares no code, assets or settings with any other website.

## Pages

| Address | Job |
| --- | --- |
| `/` | The story from slide to sealed drum, then materials, a walk through the plant, figures, an X-ray test, release rules, scale-up, documents and articles |
| `/manufacturing` | The seven machines down one filling pipe, and the batch record |
| `/infrastructure` | Six areas in material order, plant data, clean areas, utilities |
| `/products` | The product list in three sections, with search and a pharmacopoeia filter |
| `/products/family/[family]` | One section: its products and what decides their quality |
| `/products/[product]` | One product: CAS number, pharmacopoeias, formula, status |
| `/product-catalogue` | The [catalogue](catalogue.md): a book of 12 pages to turn, and its PDF |
| `/quality` | Four gates, four labels, laboratory, an X-ray test to try, quality system |
| `/compliance` | Certificates, guidelines, document request, audit request |
| `/development` | From route to validated process, scale, process improvement |
| `/safety-environment` | Process safety, people, waste streams, figures |
| `/company` | Facts, principles, leadership |
| `/careers` | Openings, teams, how hiring works |
| `/insights`, `/insights/[article]` | Short articles about powders and crystals |
| `/contact` | Enquiry form and contact details |
| `/privacy`, `/terms`, `/offline`, 404 | Support pages |

The menu follows the order in which a buyer checks a manufacturer: how it is made, where, what, how it is controlled, who proves it.

There is no page for sourcing, distribution or buying advice, because the company makes materials and does nothing else.

## Folders

| Folder | Holds |
| --- | --- |
| `src/app/(site)` | One file per page, with its layout written out |
| `src/app/launch` | The [launch page](launch.md), with a layout of its own, so nothing of the website is behind it |
| `src/content` | All text and data, separate from layout |
| `src/components/scope` | The microscope: `engine` draws, `colours` holds the optics, `timeline` turns a scroll position into a view, `Story` is the homepage scene, `Microscope` the one a visitor can work |
| `src/components/plant` | Drawings and objects from the plant: the seven stations, the walk, figures, X-ray test, stickers, product label, status list, nameplate, scale drawing |
| `src/components/catalogue` | The pages of the catalogue, the book and its controls |
| `src/components/launch` | The opening: countdown, ribbon, scissors, confetti, sound |
| `src/components/interactions` | Pointer and click crystals. Loaded only where a mouse is used and motion is allowed |
| `src/components/ui` | Page head, photo, form, search, article list, closing band |
| `src/components/common` | Header with menu, footer, phone bar, shortcuts (WhatsApp, back to top), welcome voice, logo, theme button, preloader, analytics |
| `src/components/pwa` | Offline support and install link |
| `src/sections` | Coming soon and legal page, used by several addresses |
| `src/config` | Site facts, menu, page switches, environment |
| `src/lib` | Page rules, search details, structured data, theme, form text |
| `tests`, `scripts` | Checks |

## How a few things work

- **Motion switch.** A few lines in `src/app/(site)/layout.tsx` put `data-film` on `<html>` before the first paint when motion is allowed and data saver is off. The story, soft scrolling and scroll-driven scenes all look for it. Without it, and without WebGL, the homepage is the same content as a plain page with still pictures.
- **The story.** One tall track with a stage that sticks. Scroll position in screens goes into `viewAt()`, which returns a view, and the engine draws it. The picture rests as soon as the scroll does, stops when it is off the screen, and lowers its own resolution on a slow device. `tests/scenes.test.ts` checks the timing.
- **Still pictures of crystals** in `public/images/scope` were drawn by the same engine. They are ours and need no licence.
- **Sample details.** `sample()` marks a made-up value and changes nothing on the page. `check:content` lists them.
- **Photographs.** `next.config.ts` looks in `public/images/photos` when the site is built. A file found there replaces the stand-in of the same name.
- **Forms.** `EmailForm` prepares an email in the visitor's own program. There is no server and nothing is stored. A field's `name` is its label in the email. Links can fill fields: `/contact?about=audit&product=Deflazacort`.
- **Closed pages.** Every page starts with a check of its switch. See [page visibility](page-visibility.md).
- **Every request passes `src/proxy.ts`.** It decides between the launch page, the website and a real 404, before any page starts to stream.
- **The steel ring** is one picture, `public/images/scope/ring.webp`, drawn by `python scripts/ring.py`. It marks a look into a machine: the homepage story, the top of Manufacturing, and the launch page. Other pictures stand on their own.
- **Preloader.** A few lines in `src/app/(site)/layout.tsx` show it on every load and remove it when the page is ready. CSS hides it after 3 seconds in any case. It never shows with reduced motion or data saver.
