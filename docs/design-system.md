# Design system

## The idea

**Through the glass.** One round view runs through the whole website: slide, eyepiece, sight glass, sieve, drum. How it came about: [design direction](design-direction.md).

The second shape is **the bend**, from the S in the logo: photographs and cards have straight sides and one large round corner.

One thing is meant to be remembered: falling into the powder and coming out at a sealed drum. Everything around it stays quiet.

## Layout

- **The site is white, like a laboratory.** Teal is an accent for pipes, buttons and links. Dark green is for the footer only.
- The header is see-through at the top of a page and turns into a white bar when the page moves. So every page must start with something light, normally `PageHead`.
- The homepage opens with the live slide. Inner pages open with a pale grey band and a picture that hangs from the menu bar on the right, then a row of links to the sections of that page. Only Manufacturing has the bolted window (`glass` on `PageHead`).
- Content sits in `.wrap`: centred, 1400px wide at most (`--content` in `globals.css`), with `--gutter` at both sides. Every section uses it, so left edges always line up. Text starts at the left and stops at a comfortable line length.
- The story, the plant walk and the half-page photographs run to the edge of the screen.
- Sections alternate between white and pale grey (`bg-panel`). `Closing` turns white by itself after a grey section.
- Numbers appear only where the order is real: process steps, plant areas, gates, safety layers.

## The bend

| Where | How |
| --- | --- |
| Large photographs | One corner with `rounded-tr-(--bend)` or another side |
| Cards, forms, panels | `.card`: tinted, bottom right corner rounded |

One bend per object. Never round all four corners, and never use a bend so large that it cuts into text.

## Colour

| Name | Light | Dark | Use |
| --- | --- | --- | --- |
| `floor` | #FFFFFF | #07181B | Page |
| `panel` | #F2F5F7 | #0F262A | Pale grey bands, cards, the bodies of the machines |
| `steel` | #D6DEE3 | #25424A | Thin lines |
| `ink` | #10263A | #E9F2F0 | Text and machine outlines. The logo's navy |
| `muted` | #4A5D69 | #A3B9BA | Second text |
| `action` | #0A6F66 | #3FCFBE | Buttons, links, current page |
| `pipe` | #12A090 | #1FB5A4 | Pipes and drawings. The logo's teal is too light for text |
| `deep` | #06373A | #06373A | Footer, nowhere else |

Put `on-deep` next to `bg-deep`. It switches every colour name to its value for dark ground, so a component needs no second version.

The view through the microscope stays black. Between crossed filters it is black in real life too, and it is what makes the crystals glow on a white page.

## Type

| Family | Role |
| --- | --- |
| **Red Hat Display** | Headings. Round and even in weight, like the letters of the logo |
| **Red Hat Text** | Everything that is read |

`opening` for the homepage headline, `display` for page titles, `title` for sections, `statement`, `subhead`, `lead`, body and `small`. No all-capitals labels above headings, and no single coloured word inside a heading.

## Colour under the microscope

Crystal colours are never picked by hand. `src/components/scope/colours.ts` calculates them from thickness and direction. They appear only inside a round view or a picture of one, never as a background, a gradient or a button.

## Objects

| Object | Used for | Component |
| --- | --- | --- |
| Slide story | Opening and seven steps on the homepage | `Story` |
| Microscope | One material, with controls to turn the filter and move closer | `Microscope` |
| Station | One of the seven machines, with its round window | `Station` |
| Plant walk | Four rooms, each opening through the window | `Walk` |
| X-ray test | Two drums, one wrong | `Diffraction` |
| Stickers, status list | Quarantine, under test, approved, rejected | `Stickers`, `StatusList` |
| Product label | A product in a list. An orange strip and a dashed edge mean under development | `ProductLabel` |
| Standing catalogue | Cover of the catalogue beside the three sections, on the homepage | `PortfolioTeaser` |
| Catalogue | A book to turn | `Reader`, `Sheets` |
| Figures, nameplate | The plant's own numbers | `Figures`, `Nameplate` |
| Scale drawing | Three vessels at one scale | `ScaleDrawing` |

Do not add a new object where one of these fits.

## Movement

- **Scroll moves the camera, never the page away from the visitor.** Nothing jumps, nothing locks, and the scroll bar always tells the truth.
- One large scene per page at most. Inner pages have smaller ones: a filling pipe, stickers that land, figures that count.
- Every scene has a resting picture. It is complete before, during and after the movement.
- Soft scrolling is Lenis, only with `data-film`. **No `scroll-behavior: smooth`**: with it, browsers ignore the anchor in a link such as `/compliance#audit` when the page is opened directly.
- With reduced motion, data saver or no WebGL everything stands still and nothing is missing.

## Pointer and clicks

| State | Pointer |
| --- | --- |
| Normal | A dot, with a ring that follows a little later |
| Link | The ring closes to a small one |
| Button | The ring closes around it, and the button leans towards the pointer by a few pixels |
| `data-cursor="Look closer"` | The word appears in the ring |
| `data-lens="/picture.webp"` | The ring becomes a lens and shows the picture |
| Text and form fields | The computer's own pointer, so text can be selected and fields used as always |

A click on empty space grows one of four crystals for a moment. It is drawn on a layer that takes no clicks, and never appears on a link, button, field or selected text. Touch screens get neither. Visitors can switch both off with "Use my own pointer" in the footer.

## Phones

Five items in the bar: Home, Products, Enquire, Quality, Menu. The bar steps aside while the story runs downwards and comes back on the way up. WhatsApp and back to top sit above it.

## Photographs

Real plant, steel and glass, people at work, natural light. No smiling at the camera. Pictures that do not show the company's own plant carry a small "Stand-in HC-07" label until a file with their name is saved in `public/images/photos`. Prompts and sizes: [image prompts](image-prompts.md). Captions stand under the picture.
