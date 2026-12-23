# Architecture

## Stack

| Tool | Version | Used for |
| --- | --- | --- |
| Next.js (App Router, Turbopack) | 16.5 | Framework. `cacheComponents` and `partialPrefetching` are on |
| React | 19.3 | UI |
| TypeScript | 5.9 | Types |
| Tailwind CSS | 4.3 | Styling, through tokens in `globals.css` |
| GSAP + ScrollTrigger | 3.15 | Scroll-linked effects only |
| Three.js | 0.188 | The molecule scenes. Loaded only when needed, never on phones |
| lottie-web (light build) | 5.13 | Preloader and the Sustainability ripple |
| Motion (formerly Framer Motion) | 15.0 | Header menu panels, the sliding capsule in the phone bar |
| Lenis | 1.3 | Smooth scrolling |
| Lucide React | 1.95 | Icons |

This Next.js version differs from older ones. Read the matching guide in `node_modules/next/dist/docs/` before using an API. Two examples: `priority` on images is now `preload`, and `new Date()` in a Server Component needs special handling, which is why the copyright line has no year.

## Folders

```
src/
  proxy.ts        Answers 404 for unknown products and articles before the page starts
  app/            Routes, layout, global CSS, icons, manifest, robots, sitemap, 404, offline
  components/
    common/       Header, Footer, MobileNav, MenuSheet, Logo, PageHero, NextStep, Sky, ThemeToggle, WelcomeVoice, WhatsAppButton, ScrollToTop, Analytics
    ui/           Photo, SampleNote, Crumbs, Formula, QuickSearch
    interactions/ Cursor, ClickEffects, and Interactions, which loads both
    feedback/     LostAtom, the 404 molecule
    pwa/          Worker, AddToHome, OfflineStatus
    animations/   SmoothScroll, CountUp, Preloader, Loop
    media/        Frame player and the hero's ruler
    three/        The molecule scenes
  sections/       Page sections. home/ has one file per section
  content/        Page copy and photos, one file per page
  config/         page-visibility (which pages are open), environment (checked settings), company details, navigation
  lib/            GSAP setup, page metadata, structured data (schema), open or closed pages (pages), list of pages (paths), product search, theme, analytics events (track), atom drawing (atoms), useScrolledPast, usePrefill
tests/            Rules for closed pages and settings. Run with npm test, no test package needed
scripts/          Checks: check-content (launch gate), check-scale (ruler), check-seo (every page of a running site)
                  Builders: build-molecule, build-click-molecules, build-icons
                  sw-remove, the emergency switch for the service worker
public/sw.js      Service worker: visited pages open without a connection
public/icons/     App icons
public/images/    world.svg (Natural Earth outline, public domain), hero frames and stills
public/data/      Crystal data for paracetamol and the click effects (Crystallography Open Database, CC0)
public/animations/  Lottie files
public/audio/     The welcome voice
asset-source/     Not published: film renderer, layout pictures, full-size originals of the generated images
```

## Decisions

- **Server Components by default.** Only sections that react to the visitor use `"use client"`: Hero, Products, Manufacturing, GlobalPresence, DocumentRequest and the header parts. Every real page is static HTML.
- **Content is separate from layout.** Sections read from `src/content`. A CMS can replace those files later without touching components.
- **Theme without React state.** The theme is `data-theme` on `<html>`. A short script in `<head>` applies a saved choice before the first paint, so there is no flash. Light is the default.
- **One hero, three levels.** The script in `<head>` sets `data-film` when motion is allowed and data saver is off. Those visitors get the scroll film. Everyone else gets still pictures and no film is downloaded. Desktops with 3D support draw the molecules live; phones and others get pre-drawn frames.
- **Frames load in two steps.** Every twelfth frame loads after the page, the rest when the visitor starts to scroll. This keeps the first load on phones under 700 KB.
- **Three.js without React Three Fiber.** There are only two small scenes.
- **No form backend yet.** Quote and document requests open a prefilled email. Nothing is stored or sent by the site.
- **Draft mode.** `site.draft` in `src/config/site.ts` tags Unsplash photos, labels sample facts, and blocks search engines. Set it to `false` at launch.
- **Products and articles are data.** Their routes come from `catalogue.ts` and `insights.ts` through `generateStaticParams`.
- **Sustainability and CSR share a page.** The menu links to `/sustainability` and `/sustainability#csr`.
- **Each closed page refuses by itself.** Every page file starts with one line that returns "coming soon" while its switch is off. This happens during the build, so the text of a closed page is never in the published page. A check in `proxy.ts` alone would still have built and stored it.
- **Closed is the safe side.** Only `npm run dev` opens every page. A build without its settings stops, instead of guessing.
- **The menus come from the server.** The header and menu sheet receive their links as a prop, and the homepage gets a short summary of each category. The product catalogue reaches the browser only with the product search.
- **One list of pages.** `lib/paths.ts` feeds the sitemap and `proxy.ts`. A page that has started to stream has already answered 200, so unknown products are caught before that.
- **Our own service worker, no package.** The rules fit in one short file: [pwa-guidelines.md](pwa-guidelines.md).
- **One drawing engine for small things.** Click effects and the 404 molecule share `lib/atoms.ts` on a 2D canvas. Three.js stays on the homepage.
- **Nothing extra before it is needed.** The pointer and click effects load when the browser is idle. Analytics loads only with an ID and a visitor's yes.
- **CSS hides, React does not.** The bar, the WhatsApp button and header parts are hidden with `:has()` rules in `globals.css`. Next.js keeps earlier pages in the document with an inline `display: none`, so those rules skip them.
- **Product rows open independently.** Closing the previous row automatically moved the row a visitor had just tapped, so it was removed.

## Known limits

- The hero film is made from the generated still pictures. The Google Flow clips carry a visible mark, so they are not used.
- Stand-in photos load straight from Unsplash, without the site's image resizer. The resizer gives up after 7 seconds and left some pictures blank on 22 December 2026. The files are larger this way, so replace them before launch: [remaining-image-prompts.md](remaining-image-prompts.md).
- The share card, `public/images/home/share/share-card.jpg`, is a finished picture. If the logo changes, make it again.
