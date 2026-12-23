# App install and offline guidelines

**Status: built and tested on 22 December 2026.** Code: [sw.js](../public/sw.js), [manifest.ts](../src/app/manifest.ts), [offline page](../src/app/offline/page.tsx).

A PWA is a website that can be added to the home screen and still opens without a connection.

## 1. What to expect

Few buyers install a supplier's website. The real gains are elsewhere:

- A product page opened in the office still opens in a plant or warehouse with no signal.
- Repeat visits start faster.
- A lost connection shows a helpful page instead of a browser error.

So the offline part gets the effort, and the install part stays quiet.

## 2. Approach

**Next.js's own manifest file plus a small service worker written by hand. No package.**

| Option | For | Against | Verdict |
| --- | --- | --- | --- |
| **Built-in `app/manifest.ts` and our own worker** | Nothing to install, about 110 lines, no build step, the route the Next.js guide shows | We write the caching rules ourselves | **Used** |
| [Serwist](https://serwist.pages.dev/docs/next/turbo) | Ready-made caching, supports Turbopack | Adds three packages and a build step for rules we can state in a few lines | Second choice, if the rules grow |
| `next-pwa` | Well known | Built around webpack, which [Next.js is moving away from](https://nextjs.org/blog/deprecating-webpack-support-as-nextjs-moves-to-turbopack) | No |

`useOffline` in Next.js 16.5 could supply the connection status, but it is marked experimental. We use the browser's own online and offline events instead.

## 3. Manifest and icons

| Field | Value |
| --- | --- |
| Name | Shakti Pharma & Chemicals |
| Short name | Shakti Pharma |
| Start address | `/?source=app`, with the normal page as its canonical address |
| Display | `standalone` |
| Background and theme | #FAF9F6 light. The page's own `theme-color` follows the visitor's theme |
| Shortcuts | Search products, Request documents, Contact |

| File | Size | Notes |
| --- | --- | --- |
| `public/icons/icon-192.png` | 192 x 192 | Logo mark on white |
| `public/icons/icon-512.png` | 512 x 512 | The same |
| `public/icons/icon-maskable-512.png` | 512 x 512 | Mark inside the middle 80%, because phones crop the edges |
| `src/app/apple-icon.png` | 180 x 180 | No transparency. iPhones turn it black |

All four are drawn from the logo's own shapes by `node scripts/build-icons.mjs`. Run it again if the logo changes.

**Opening screen:** Android builds it from the icon, name and background colour. iPhones need a picture per screen size. They are left out: the preloader follows immediately and looks the same on every phone.

## 4. What is stored

| Request | Rule | Why |
| --- | --- | --- |
| Pages | Network first. The stored copy only if that fails, then `/offline` | Nobody sees an old page while connected |
| Moving between pages inside the site | Network only. If it fails, load the page in full, which then follows the rule above | Mixing stored page data from two releases breaks pages |
| `/_next/static/*` | Stored copy first | The file name changes whenever the content does |
| Fonts, logo, icons | Stored copy first | They rarely change |
| Pictures | Stored copy, refreshed in the background, 60 at most | Keeps visited pages complete offline |
| Hero frames, video, 3D data | Never stored by us | About 7 MB. The browser's normal cache is enough |
| Forms, anything that is not a plain read, other websites, analytics | Never touched | Privacy, and nothing sent twice |

- At most 40 pages are kept. The oldest goes first.
- No form content and no enquiry basket is ever put in this store.
- `/offline` and the files it needs are saved on the first visit, after the page has finished loading. So is the page the visitor was on.
- Addresses are stored without anything after the question mark, so a search or a prefilled product name is never kept.

## 5. New releases

The usual failure of a PWA is an old version that will not go away. The rules against it:

1. Pages always come from the network when there is one.
2. The worker file is served with `no-cache, no-store, must-revalidate` and registered with `updateViaCache: "none"`, so browsers always check for a new one.
3. A new worker takes over at once. It keeps the previous release's files until the next release, so an open tab keeps working.
4. No "new version available" message. There is nothing for the visitor to do.
5. **An emergency switch.** Publishing a worker that deletes its stores and removes itself cleans every visitor's browser. The file is ready: copy `scripts/sw-remove.js` over `public/sw.js` and publish.

The worker runs only on the live site, not while developing.

## 6. Install invitation

Never a pop-up, never a bar over the page, never on a first screen.

| Where | When | Text |
| --- | --- | --- |
| Menu sheet, last line | When the browser says it can install | "Install as an app" |
| Footer, one text link | The same | The same |
| On an iPhone or iPad | Always, in the same two places | "Add to home screen" opens three short steps: Share, Add to Home Screen, Add |

Safari never offers an install button to websites, so the steps are the only honest route there. From Safari 26, [every site added to the home screen opens as a web app](https://webkit.org/blog/16993/news-from-wwdc25-web-technology-coming-this-fall-in-safari-26-beta/).

Once installed, both places disappear.

## 7. Offline page

`/offline`, on warm white with the logo and no menu that leads nowhere.

- **Heading:** "You are offline."
- **Text:** "This page has not been saved on your device. These have:" followed by up to five visited pages. With none saved: "Pages you open are kept here for next time."
- **Status:** one line that says "No connection" and changes to "Connected again" on its own.
- **Button:** "Try again". It reloads the page the visitor wanted.
- **Contact:** the phone number, because calls work without internet.
- **Animation:** two atoms with an open gap between them. When the connection returns, they move together and the bond closes. Drawn in SVG, under 1 KB, still with reduced motion.

## 8. Search and speed

- The worker does not change what a search engine receives.
- It starts after the page has loaded, so it cannot slow the first view.
- `/offline` is marked `noindex` and stays out of the sitemap.

## 9. Checks before release

- Install and open on Android Chrome, desktop Chrome, desktop Edge and iPhone Safari.
- Airplane mode: a visited page opens, a new page shows `/offline`, and returning online updates the status.
- Publish twice in a row with a tab left open. The tab keeps working, and a reload shows the new release.
- The emergency switch empties the store.
- No form data, video or hero frame in the store.
