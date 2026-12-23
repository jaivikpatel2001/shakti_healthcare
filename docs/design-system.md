# Design system

Source of truth: `src/app/globals.css`.

## Idea

The logo exists in three colourways: white, navy and teal. Those are the page's three tones. The quarter-round cut on the logo's letters is the only decorative shape. The logo's ribbon draws itself in the manufacturing chapter, and the hero's molecules gather into the logo at the end of the film. Version 2 adds one idea: scale. Powder looks like mountains, then crystals, then molecules.

## Colour

Contrast is measured against the background each colour sits on. AA needs 4.5 for text and 3 for controls.

| Token | Light | Dark | Role |
| --- | --- | --- | --- |
| `paper` | #FFFFFF | #071726 | Page background |
| `warm` | #FAF9F6 | #0A1C2D | Preloader, page openings, 404, offline page |
| `mist` | #F3F6F7 | #0C2235 | A quieter section between two white ones |
| `ice` | #E6F0F4 | #10304A | One highlight per page |
| `ink` | #0C2843 (15.0) | #E9EFF3 (15.6) | Text |
| `muted` | #4A5D70 (6.8) | #9DB0C1 (8.1) | Secondary text |
| `rule` | #D5DCE2 | #213A50 | Dividers |
| `control` | #7A889B (3.6) | #5B7086 (3.5) | Input and button borders |
| `action` | #00776C (5.5) | #3CC9B9 (8.8) | Buttons, links, selected state |
| `deep` | #0C2843 | #0F3050 | The molecule section only |
| `field` | #00A494 | #0A4F4B | Teal section |
| `foot` | #071726 | #040E18 | Footer |
| `brand-teal` | #00A494 | #00A494 | Logo teal, for graphics |

**Never use logo teal (#00A494) for text on white.** It measures 3.1. Use `action`.

## Type

Archivo, a variable font with weight and width axes, for everything. Headlines are slightly expanded with tight tracking.

| Class | Size | Use |
| --- | --- | --- |
| `display` | 32 to 108px | Hero, sustainability, final call to action |
| `title` | 34 to 68px | Section headings |
| `statement` | 26 to 52px | Introduction |
| `subhead` | 20 to 24px | Item headings |
| `lead` | 18 to 23px | Opening paragraphs |
| body | 17px | Everything else |

## Layout

- `wrap`: centred column, 1440px at most, with a 20 to 64px gutter.
- `section`: 72 to 160px of vertical space.
- 12 columns from 1024px. One column on phones.
- Breakpoints: 640, 768, 1024, 1280, 1536. The full menu appears from 1280.

## Shape

- 4px corners on buttons and inputs. No pills, gradients or glass effects.
- Blur and shadow are allowed on the phone navigation bar, and nowhere else.
- Pictures: the subject decides, see below. `cut`, the logo's curve, belongs to one element per page, normally the call to action.

## A lighter identity

White is the default. Navy is a place, not a background for ordinary sections: the night sky over the powder range, the inside of the molecule viewer, and the footer.

Measured contrast in the light theme. The accessibility minimum for text is 4.5.

| Text | On `warm` | On `mist` | On `ice` |
| --- | --- | --- | --- |
| Main text | 14.2 | 13.8 | 13.0 |
| Quiet text | 6.5 | 6.3 | 5.9 |
| Links and buttons | 5.2 | 5.0 | 4.7 |

In the dark theme every pair is 6.1 or higher. One limit: no form fields on dark `ice`, where the field border reaches 2.7 and needs 3.

`warm` is almost neutral on purpose. A stronger cream makes white powder look impure beside it.

The header uses dark text on light pages and is see-through only over the hero film.

## Picture shapes: the subject decides

Each subject has its own shape, so a visitor can read what kind of picture it is before looking closely.

| Shape | For | Why |
| --- | --- | --- |
| Full width | Landscapes, the plant outside | Scale needs room |
| Off one edge of the screen | Loose material | Powder has no natural edge |
| Sharp rectangle | Rooms, machines, laboratories | Engineered things have corners |
| Circle | Microscope views | It is what an eyepiece shows |
| Filling level | Products and containers | The picture rises from the bottom, like a vessel being filled |
| Split | Two states of one thing | Comparing is the message |
| Layered | A place with a detail over it | Context first, then evidence |
| Water line | Sustainability, once | The edge is a calm wave |
| Mixed sizes | Articles | One leads, the others follow |
| Logo curve | One element per page, normally the call to action | Keeps the brand shape special |

Not used: photographs tilted in 3D and free-form blobs. Neither says anything about the subject, and tilting distorts equipment that buyers want to inspect.

### Where each goes

| Homepage section | Shape |
| --- | --- |
| Hero | Full width film |
| Introduction | Off the right edge |
| Products | Filling level |
| Molecule | Live 3D, no frame |
| Manufacturing | Sharp and wide, stages slide sideways |
| Company figures | Full width, day or night by theme |
| Quality | Chart and plain form, no picture |
| R&D | Circle over a sharp bench picture |
| Sustainability | Teal field with a ripple |
| Presence | Map with no frame |
| Insights | Mixed sizes |
| Final call to action | Logo curve |

| Page | Opening | Inside |
| --- | --- | --- |
| About | Off the edge | Full width |
| Products | None, search comes first | Filling level per category |
| Category and product | Filling level | Formula drawing |
| Manufacturing | Sharp and wide | Sharp stages |
| Facilities | Full width | Layered |
| Quality | Split: sample and document | Sharp |
| R&D | Circle | Layered |
| Sustainability | Water line | Sharp |
| Careers | Layered | None |
| Insights | Mixed sizes | Sharp, full width |
| Contact | None | Map with no frame |

## Pointer

A drawn capsule on devices with a mouse, with a switch in the footer to turn it off. See [interaction-guidelines.md](interaction-guidelines.md).

## Avoid

All-caps labels above headings, section numbers, scroll hints, decorative dots, rows of identical cards, and long dashes in visible text.
