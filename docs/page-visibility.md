# Opening and closing pages

One file decides which pages visitors can open: [src/config/page-visibility.ts](../src/config/page-visibility.ts).

```ts
home: true,      // open
company: false,  // shows "coming soon"
```

**Today the homepage, the products and the product catalogue are open.** On your own computer every page is always open.

## Open or close a page

1. Change `false` to `true`, or the other way round. Save.
2. Push. The website updates by itself.

All products follow the one switch called `products`. `productCatalogue` opens the [catalogue](catalogue.md) together with its PDF.

`home` is special: `false` closes the whole website, and every address shows the [launch page](launch.md).

## What a closed page does

- Its address shows "The company page is coming soon." with a way back to the homepage.
- The menu keeps the link and writes "Soon" beside it.
- Search engines are told to leave it out, and the sitemap does not list it.
- Its text is not in the published page, nor in the data Next.js loads on a click.

**This is not a lock.** It decides what visitors see. Never use a switch to keep something secret.

## Add a new page

1. Create the page in `src/app/(site)`.
2. Add its name to `page-visibility.ts`.
3. Add its address to `ADDRESSES` in [src/lib/pages.ts](../src/lib/pages.ts). TypeScript stops the build until steps 2 and 3 match.
4. Add its address to [src/lib/paths.ts](../src/lib/paths.ts), so the sitemap can list it.
5. Start the page with this line:

```tsx
if (!isPageEnabled("/new-page")) return <ComingSoon name="new" />;
```

`npm test` checks that every page has a switch. `npm run check:seo -- https://the-address` checks a running site.
