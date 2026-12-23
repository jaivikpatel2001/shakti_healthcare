# Shakti Pharma & Chemicals website

Corporate website for a pharmaceutical raw-material manufacturer. All pages are built, but only the homepage is open to visitors. The others show "coming soon". Company facts and some photos are still stand-ins.

## Run it

Needs Node 20.9 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:3000. On your own computer every page is open. No settings are needed for this.

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` | Build for a server, with type checking. Needs the settings in `.env.example` |
| `npm start` | Serve that build |
| `npm test` | Checks the rules for open and closed pages, and for settings |
| `npm run lint` | ESLint |
| `npm run check:content` | Lists every fact and photo still missing. Fails until the list is empty |
| `npm run check:scale` | Checks the arithmetic behind the ruler in the hero |
| `npm run check:seo -- http://localhost:3000` | Checks titles, descriptions, structured data, closed pages and 404s on a running site |
| `node scripts/build-icons.mjs` | Draws the app icons again after a logo change |

## Open or close a page

Change `true` or `false` in [src/config/page-visibility.ts](src/config/page-visibility.ts), then push. A page inside another one needs both to be open: to show the APIs, set `products` and `apis` to `true`. Details, and how to add a page: [page visibility](docs/page-visibility-management.md).

## Where it runs

| | Branch | Pages |
| --- | --- | --- |
| Your computer | Any | All |
| Staging, for the client | `staging` | Only those set to `true` |
| Live website, later | `main` | Only those set to `true` |

Pushing to `staging` updates the staging website by itself. Releasing and going back: [release workflow](docs/release-workflow.md).

## If something goes wrong

| What you see | What to do |
| --- | --- |
| The build says "Environment variables need attention" | Read the lines under it. Each one names a setting: [environments](docs/environment-configuration.md) |
| A page shows "coming soon" although its switch is `true` | The page above it is still `false`, or the change is not pushed yet |
| A changed setting on Vercel has no effect | Deploy again. Settings are fixed when the site is built |
| Vercel asks a visitor to log in | **Vercel Authentication** is switched on again. See [client review](docs/staging-client-review.md) |
| The welcome voice stays silent | Click once anywhere on the page. If it was stopped before, press the speaker button. Why: [welcome voice](docs/interaction-guidelines.md#9-welcome-voice) |

## Where to change things

| To change | Edit |
| --- | --- |
| Text and photos of a page | The file with its name in `src/content` |
| Products and categories | `src/content/catalogue.ts` |
| Articles | `src/content/insights.ts` |
| Job openings | `src/content/careers.ts` |
| Email, phone, address, social links | `src/config/site.ts` |
| WhatsApp number | `NEXT_PUBLIC_WHATSAPP_NUMBER`, see `.env.example` |
| Which pages are open | `src/config/page-visibility.ts` |
| Text of the "coming soon" page | `src/content/coming-soon.ts` |
| Menus | `src/config/navigation.ts` |
| Welcome voice | Replace `public/audio/welcome.mp3`. To remove it, delete `<WelcomeVoice />` in `src/components/common/Header.tsx` |
| Search title of a category or page | `title` in `src/content/catalogue.ts`, or `pageMeta` in the page file |
| Colours, type sizes, spacing | `src/app/globals.css` |

## Add something

- **A product:** copy an entry under its category in `src/content/catalogue.ts`. Its page and the search list follow, and the sitemap once the category is open.
- **An article:** copy an entry in `src/content/insights.ts`.
- **A picture:** save it in `public/images`, then use `made("folder/name", "what it shows")` or its path in the content file. Use `draftOnly` for a generated picture of a plant or a site, so the launch check asks for a real photo.

## Documentation

- [Prompts for the remaining 27 pictures](docs/remaining-image-prompts.md). **Start here to make the images**
- [Homepage image prompts](docs/homepage-image-prompts.md), already made except image 9
- [Asset generation guide](docs/asset-generation-guide.md), everything including the hero clips
- [Version 2 proposal](docs/creative-proposal.md), approved
- [Looping animations](docs/animations.md), the preloader and the ripple
- [Hero film: from pictures to frames](asset-source/render/README.md)
- [Architecture](docs/architecture.md)
- [Design system](docs/design-system.md)
- [Interactions: pointer, clicks, preloader, 404](docs/interaction-guidelines.md)
- [Phone navigation](docs/mobile-navigation-guidelines.md)
- [App install and offline](docs/pwa-guidelines.md)
- [Search implementation](docs/seo-implementation.md)
- [Answer engines](docs/geo-aeo-content-strategy.md)
- [Keyword research](docs/keyword-research.md)
- [Competitor search audit](docs/competitor-seo-audit.md)
- [Component guidelines](docs/component-guidelines.md)
- [Animation guidelines](docs/animation-guidelines.md)
- [Content guidelines](docs/content-guidelines.md)
- [Development plan](docs/development-plan.md)
- [Page visibility](docs/page-visibility-management.md), open and close pages
- [Environments](docs/environment-configuration.md), settings on your computer and on Vercel
- [Deployment](docs/deployment.md)
- [Release workflow](docs/release-workflow.md)
- [Client review on staging](docs/staging-client-review.md)
- [Work log](docs/done.md)
