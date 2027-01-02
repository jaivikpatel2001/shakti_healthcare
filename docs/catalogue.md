# Product catalogue

A book of 20 pages at `/product-catalogue`, and the same pages as a PDF.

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

Adding many products can also fill a page on a phone. Look at the book on a phone afterwards, mainly at pages 5, 14 and 15. How a group is divided over its pages is in `Sheets.tsx`.

## Where the products come from

**First list**, a printed sheet of 23 December 2026: 46 products with CAS number and pharmacopoeia.

**Second list**, three photographed pages of 2 January 2027: 119 printed lines and 3 written by hand. Two lines are printed twice and 37 products were on the first list already. The other 83 are new, which makes 129. It names no pharmacopoeia, so the website says "On request".

What was unclear on the second list, and what the website shows:

| On the list | On the website |
| --- | --- |
| Vitamin B1 HCl "24539", Vitamin E "21590" | 67-03-8 and 59-02-9. Excel had read them as dates, 8 March 1967 and 9 February 1959 |
| Vitamin A Acetate "12-47-9" | 127-47-9, a digit was missing |
| Progesterone: its name instead of a number | 57-83-0 from PubChem |
| Oxandrolone, Methenolone Enanthate, Tibolone: by hand, without a number | 53-39-4, 303-42-4 and 5630-53-5 from PubChem |
| Prednisolone Sodium Succinate 2920-86-7 | The same, "to be confirmed". PubChem has it for the acid, and 1715-33-9 for the sodium salt |
| "Thiamine Mononitare" | Thiamine Mononitrate |
| Desonide, Finasteride, Fludrocortisone Acetate, Fluticasone Propionate | Still "under development", as the first list says |
| "GMP/GLP/DMF" or "GMP/GLP" beside every product | Left out until the company sends the papers |

The second list also settled five CAS numbers of the first one: Clobetasol Propionate, Fluticasone Propionate, Hydrocortisone Acetate, Methylprednisolone and Methylprednisolone Acetate.

Fifty names on the second list carry a tick and three are written in pen. All products are shown, with or without a tick, as decided on 2 January 2027.

## The QR code

The code for brochures, cards and labels is in `docs/qr-code`: the `.svg` for a printer, the `.png` for everything else. It opens `https://shaktihealthcare.com/products#list`, where the phone lands on the search box and the list.

The code holds only that address, not the products. Add, change or remove products as often as you like: the printed code stays right. It stops working only if the address changes, so a test guards it. If the page ever has to move, add a redirect from the old address.

- Until the real website opens, the code shows the "We are upgrading our website" page.
- `TEST-staging-only-qr.png` opens the staging website. It is for trying out, never for print.
- Print it at least 2 cm wide, dark on white, and keep the white border.
- It is also on the last page of the catalogue and its PDF.
- Keep the domain `shaktihealthcare.com` renewed and the `products` switch on `true`. Every printed code depends on both.

## Open it to visitors

It is open on staging since 23 December 2026. The switch is `productCatalogue` in `src/config/page-visibility.ts`. With `false` the page says "coming soon" and the address of the PDF answers 404. The repository on GitHub is public, so this is not a lock.

## How it works

- **One set of pages.** `Sheets.tsx` is ordinary HTML from the server. `Reader.tsx` makes copies of it and hands them to the book. Without JavaScript the pages stand one under the other, and printing gives the same 20 sheets.
- **Sizes.** Everything on a page is measured in `--u`, a 794th of its width, so a page looks the same at any size. A phone gets a taller page with larger type.
- **Two pages side by side** where there is room, one page otherwise.
- **Turn.js is not used.** Its free licence forbids commercial use and it needs jQuery. `page-flip` (StPageFlip, MIT licence, 44 kB, no other packages) does the same. It draws without a pause even when nothing moves, so `book.ts` lets it draw only while a page is turning.
- **Controls:** buttons, corners, dragging, swiping, arrow keys, Page Up and Down, Home and End. `/product-catalogue#page-6` opens at page 6. For visitors who asked for less movement, pages change without turning.
