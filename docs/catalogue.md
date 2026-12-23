# Product catalogue

A book of 12 pages at `/product-catalogue`, and the same pages as a PDF.

## Change something

| To change | Edit |
| --- | --- |
| A product, a CAS number, a pharmacopoeia | `src/content/products.ts`. Website, book and PDF follow |
| A CAS number that is now confirmed | Same line: write the right number second and delete the last value. "To be confirmed" disappears |
| Date on the cover, name of the PDF | `src/content/catalogue.ts` |
| Text and order of the pages | `src/components/catalogue/Sheets.tsx`. Page names for the overview: `pages` in `catalogue.ts` |
| Pictures | [Image prompts](image-prompts.md), HC-16 and HC-20 to HC-23 |

Then make the PDF again. It is a file in `public/product-catalogue` and does not change by itself:

```powershell
npm run dev
npm run catalogue:pdf -- http://localhost:3000
```

The script needs Chrome or Edge on the computer. It stops with an error if a page has become too full.

## Open it to visitors

It is open on staging since 23 December 2026. The switch is `productCatalogue` in `src/config/page-visibility.ts`. With `false` the page says "coming soon" and the address of the PDF answers 404. The repository on GitHub is public, so this is not a lock.

## How it works

- **One set of pages.** `Sheets.tsx` is ordinary HTML from the server. `Reader.tsx` makes copies of it and hands them to the book. Without JavaScript the pages stand one under the other, and printing gives the same 12 sheets.
- **Sizes.** Everything on a page is measured in `--u`, a 794th of its width, so a page looks the same at any size. A phone gets a taller page with larger type.
- **Two pages side by side** where there is room, one page otherwise.
- **Turn.js is not used.** Its free licence forbids commercial use and it needs jQuery. `page-flip` (StPageFlip, MIT licence, 44 kB, no other packages) does the same. It draws without a pause even when nothing moves, so `book.ts` lets it draw only while a page is turning.
- **Controls:** buttons, corners, dragging, swiping, arrow keys, Page Up and Down, Home and End. `/product-catalogue#page-6` opens at page 6. For visitors who asked for less movement, pages change without turning.
