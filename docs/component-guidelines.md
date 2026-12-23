# Component guidelines

## Rules

1. Start with a Server Component. Add `"use client"` only when the visitor interacts with it or scroll drives it.
2. Take colours from tokens (`bg-paper`, `text-muted`), not hex values. The exceptions are text on logo teal and the WhatsApp button, which stay the same in both themes.
3. Put copy in `src/content`, never in the component.
4. Use native elements first: `<button>`, `<dialog>`, `<dl>`, `<fieldset>`.
5. Extract a shared component on its second use, not before.

## Shared components

| Component | Notes |
| --- | --- |
| `Photo` | Tags itself "Stand-in photo" only while the site is a draft and the picture comes from Unsplash. Fills its box, so the caller sets the aspect ratio. Always pass an honest `sizes`. Use `preload` only for the first photo on a page |
| `PageHero` | The light opening of every inner page. `shape` decides how the photo is framed: [design-system.md](design-system.md). Pass `aside` to use the right side for something else |
| `NextStep` | The teal block that ends an inner page and points to the next one |
| `MobileNav`, `MenuSheet` | Phone bar and menu. Open the menu from anywhere with `openMenu()`. Links come from `navigation.ts` |
| `QuickSearch` | Product search with results under the field. Used in the menu and on the 404 page |
| `Interactions` | Loads the pointer and click effects. Remove its line in `layout.tsx` to switch both off. A section opts in with `data-cursor="explore"`, `view`, `rotate` or `drag` |
| `Analytics` | Renders nothing without `NEXT_PUBLIC_GA_ID`. Count something new with `track()` from `lib/track.ts`, never with personal details |
| `JsonLd` | The only way to print structured data. It escapes the text |
| `Crumbs` | The path above a title, with search-engine data |
| `Formula` | Writes a chemical formula with real subscripts |
| `Logo` | Traced 1:1 from the client's vector file. Do not redraw. Colours come from `--logo-*` |
| `SampleNote` | One line under a section whose facts are samples. Gone when `site.draft` is false |
| `Loop` | A decorative Lottie loop. See [animations.md](animations.md) |
| `Preloader` | Used once, in the layout. See [animations.md](animations.md) |
| `CountUp` | Shows XX until a real number is supplied |
| `Header` | Menu panels sit right after their button so Tab moves into them. Escape closes and returns focus |
| `WhatsAppButton`, `ScrollToTop` | Fixed slots, so neither moves when the other appears |

## Accessibility checklist

- Works by keyboard alone, with a visible focus ring. Add `on-dark` to navy and teal sections so the ring stays visible.
- Touch targets are at least 44px for main controls.
- Selected and open states use `aria-pressed` and `aria-expanded`, not colour alone.
- Errors appear next to the field and are announced with `role="alert"`.
- Test in both themes and at 320, 375, 768, 1024, 1440 and 1920px.
