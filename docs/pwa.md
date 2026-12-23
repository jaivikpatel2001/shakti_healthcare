# App install and offline

The website can be added to a home screen, and pages a visitor has opened still open without a connection. Code: [sw.js](../public/sw.js), [manifest.ts](../src/app/manifest.ts), [offline page](<../src/app/(site)/offline/page.tsx>).

## What is stored

| Request | Rule |
| --- | --- |
| Pages | Network first. The stored copy only if that fails, then `/offline` |
| Moving between pages inside the site | Network only |
| `/_next/static/*`, icons | Stored copy first. The file name changes whenever the content does |
| Pictures | Stored copy, refreshed in the background, 60 at most |
| Forms, other websites, analytics | Never touched |

At most 40 pages are kept. Addresses are stored without anything after the question mark, so a prefilled product name is never kept.

## New releases

- Pages always come from the network when there is one.
- The worker file is never cached, and a new worker takes over at once.
- **Emergency switch:** copy `scripts/sw-remove.js` over `public/sw.js` and publish. Every visitor's browser is cleaned.

The worker runs only in a built website, not while developing.

## Install link

One quiet line in the menu and one in the footer, shown only when the browser can install. On an iPhone it opens three short steps. Never a pop-up.

## Icons

`node scripts/build-icons.mjs` draws the icons and the share picture from the logo's own shapes. Run it again if the logo changes.
