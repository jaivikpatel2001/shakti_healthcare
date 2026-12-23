# Shakti Healthcare website

Corporate website for Shakti Healthcare, a manufacturer of pharmaceutical raw materials. The site speaks about making materials and nothing else. All pages are built, but only the homepage, the products and the product catalogue are open on staging; the others show "coming soon".

Names, numbers, addresses, certificates and the product list are **samples** for the review. `npm run check:content` lists every one, and [this list](docs/client-details.md) asks the client for the real ones.

## Run it

Needs Node 20.9 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:3000. On your own computer every page is open. No settings are needed for this. To run it beside another website, choose another port: `npm run dev -- -p 3200`.

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` | Build for a server, with type checking. Needs the settings in `.env.example` |
| `npm start` | Serve that build |
| `npm test` | Checks page switches, settings, product data, forms, and that no trading language slips in |
| `npm run lint` | ESLint |
| `npm run check:content` | Lists every fact and photo still missing. Fails until the list is empty |
| `npm run check:seo -- http://localhost:3000` | Checks titles, descriptions, structured data, closed pages and 404s on a running site |
| `npm run catalogue:pdf -- http://localhost:3000` | Makes the PDF of the catalogue again from the running site |
| `node scripts/build-icons.mjs` | Draws the app icons and the share picture again after a logo change |

## Where to change things

| To change | Edit |
| --- | --- |
| Which pages are open | `src/config/page-visibility.ts`. Change `false` to `true` and push |
| Products | `src/content/products.ts`, one line for each. The website and the catalogue both read it. Then make the PDF again, see [catalogue](docs/catalogue.md) |
| Plant figures and utilities | `src/content/plant.ts` |
| Certificates, documents, audits | `src/content/compliance.ts` |
| The seven process steps | `src/content/process.ts` |
| Leadership, company facts, teams | `src/content/company.ts` |
| Other text | The file in `src/content` named after the page |
| Photos | Save a file in `public/images/photos`, see [image prompts](docs/image-prompts.md) |
| Articles | `src/content/insights.ts` |
| Job openings | `src/content/company.ts` |
| Welcome voice | Replace `public/audio/welcome.mp3` |
| Story captions | `src/components/scope/Story.tsx` |
| Email, phone, address, social links | `src/config/site.ts` |
| WhatsApp number | `phone` in `src/content/launch.ts`, or `NEXT_PUBLIC_WHATSAPP_NUMBER` for another one |
| Menu | `src/config/navigation.ts` |
| Colours and type sizes | `src/app/globals.css` |
| Logo | `src/components/common/Logo.tsx`, then `node scripts/build-icons.mjs` |

**To replace a sample:** run `npm run check:content`, open the file and line it names, write the real value and take `sample()` away: `sample("180")` becomes `"176"`. When the list is empty, set `draft` to `false` in `src/config/site.ts`.

## Documentation

- [Client list](docs/client-details.md): every detail to replace, with a [Word copy](docs/Shakti-Healthcare-client-details.docx) to send
- [Image prompts](docs/image-prompts.md): 18 of 19 pictures are made, HC-15 is still missing
- [Design direction](docs/design-direction.md): the idea, the comparison with the sister website, references
- [Architecture](docs/architecture.md): pages, folders and why they are arranged this way
- [Design system](docs/design-system.md): the round view, colours, type, movement, components
- [Content guidelines](docs/content-guidelines.md): what the site may and may not say
- [Page visibility](docs/page-visibility.md): open and close pages
- [Environments](docs/environment-configuration.md): settings on your computer and on Vercel
- [Deployment](docs/deployment.md): Vercel, branches, domains
- [Launch](docs/launch.md): date, countdown, ribbon, rehearsal, emergency switch
- [App install and offline](docs/pwa.md)
