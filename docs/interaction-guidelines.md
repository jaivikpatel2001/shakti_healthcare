# Interaction guidelines

**Status: built and tested on 22 December 2026.** This page covers the pointer, click effects, buttons, preloader, the 404 page and the welcome voice.

One idea holds it together: **everything small on this site is made of atoms and bonds.** The preloader builds a molecule, a click leaves one, and the 404 page has lost a piece of one. They share one drawing engine, one set of colours and one kind of movement.

## 1. Pointer

### Chosen: the capsule

| Concept | Verdict |
| --- | --- |
| A. Capsule | Used, as the resting shape |
| B. Molecule | Not as a pointer. Six moving atoms are harder to aim with than one shape. Molecules belong to clicks |
| C. Particles | No. A trail follows every movement and becomes noise |
| **D. Small capsule that changes with context** | **Chosen, as you prefer** |

It has two parts:

- **A 5px dot** sits exactly where the mouse is, with no delay. People aim with this.
- **A small two-tone capsule**, 10 by 22px, tilted, follows on a soft spring. It opens into a label when there is something to say.

The dot matters. A pointer that lags behind the hand makes every click feel uncertain, so only the capsule is allowed to lag.

### States

| Over | Capsule | Word |
| --- | --- | --- |
| Empty background | Rests small | None |
| Main button | Opens to a soft ring around the dot, and the button moves up to 3px towards it | None. The button already says what it does |
| Menu or text link | Grows slightly | None. A label would cover the next link |
| Product row or card | Opens | `Explore` |
| Picture that leads somewhere | Opens | `View` |
| Video | Opens | `Play` or `Pause` |
| Molecule viewer | Opens, with a curved arrow | `Rotate`, then nothing while dragging |
| Anything else that can be dragged | Opens, with two arrows | `Drag` |
| Link to another website | Opens | An arrow pointing out |
| Unavailable control | Turns to an outline, crossed once | None |
| Text you can select, form fields, menus and lists | Disappears. The normal pointer returns | None |

Labels are 12px and sit beside the dot, never over what is being pointed at. The brief suggests capitals. The site uses `Explore` rather than `EXPLORE`, because the rest of the site has no all-capitals text.

You suggested `VIEW` for menu links. They have no word, for the reason in the table.

### Safety

- Only on devices with a mouse or trackpad: `(hover: hover) and (pointer: fine)`.
- The normal pointer is hidden only after the new one has drawn its first frame. If the script fails, nothing changes.
- Off in high-contrast mode and with reduced motion.
- **A switch in the footer, "Use my own pointer".** Many people enlarge or recolour their pointer in Windows or macOS. A drawn pointer ignores that setting, and [a website cannot detect it](https://ericwbailey.website/published/dont-use-custom-css-mouse-cursors/). The choice is remembered, like the theme.
- Keyboard focus rings and text selection stay as they are.

### How it is marked in code

One component listens once for the whole page. A section only adds `data-cursor="explore"`. Without the attribute, the pointer works out the state from the element itself.

## 2. Click effects

### Chosen: molecules first, two quieter relatives

| Concept | Verdict |
| --- | --- |
| **A. Molecule** | **The main effect.** It says what the company does |
| B. Water ripple | Kept in a quiet form: two thin rings that bend the light slightly. No real refraction |
| C. Molecular glass | Changed. Real refraction of a web page works in one browser family only and looks like a fault. Instead, a small crystal lattice grows from the point and fades. Same idea, drawn in lines |

Eight effects in total: six molecules, one ripple, one crystal.

| Effect | Share of clicks | What it shows |
| --- | --- | --- |
| Water | 1 in 8 | Bent, 104.5 degrees |
| Carbon dioxide | 1 in 8 | Straight, two double bonds |
| Benzene | 1 in 8 | Flat ring of six |
| Glucose | 1 in 8 | Ring in its chair shape |
| Aspirin | 1 in 8 | Ring with two side groups |
| Caffeine | 1 in 8 | Two joined rings |
| Ripple | 1 in 8 | Two rings |
| Crystal | 1 in 8 | Lattice growing outwards |

They are dealt like cards from a shuffled pack. Every effect appears once before any returns, and the pack never opens with the one just seen.

### One effect, start to finish

| Time | What happens |
| --- | --- |
| 0 to 0.35s | Atoms arrive from up to 60px around the click |
| 0.35 to 0.8s | Bonds draw between them |
| 0.8 to 1.6s | The molecule turns slowly |
| 1.6 to 2.2s | Bonds let go, atoms drift and fade |

Size: 90 to 130px. Strength: 55% at most, so text underneath stays readable.

### Correct chemistry

Water and carbon dioxide use their published angles and lengths. The other four come from published crystal data in the Crystallography Open Database (public domain, CC0), the same source as the paracetamol on the homepage. Colours follow the molecule viewer: carbon navy, oxygen teal, nitrogen steel, hydrogen pale.

### When nothing happens

The effect stays away if any of these is true:

- The click was on a link, button, field, label, video, viewer or anything else that reacts.
- The click was on text, or some text is selected.
- The mouse or finger moved more than 6px, so it was a drag or a scroll.
- It was a right click, a middle click or a double click.
- The visitor asked for reduced motion, or has data saver on.
- The hero film or the molecule viewer is under the pointer.

No more than two run together. A third click ends the oldest early.

### On phones

Water, carbon dioxide and the ripple only, 70px, 1.2 seconds, one at a time. Scrolling never sets it off.

### Drawn with

One see-through 2D canvas over the page that ignores every click. It draws only while an effect is running. **Three.js is not needed:** turning 24 atoms takes a few lines of arithmetic, while Three.js would add about 135 KB to every page.

## 3. Buttons and links

| State | What happens |
| --- | --- |
| Hover | Colour change, 200ms. Main buttons lean up to 3px towards the pointer |
| Press | Moves down 1px |
| Focus | The existing focus ring, always visible |
| Unavailable | Faded, with the reason in words beside it |
| Working | The label changes, for example "Opening your email". No spinner |

One main action per screen. The words say what happens: "Request a quote", not "Submit".

## 4. Preloader

The navy screen is gone. The new one:

1. **A warm white screen** (#FAF9F6) with the logo in its real colours, small and centred.
2. Seven particles drift in and join into the ring that is already in the current animation.
3. **A thin line under the logo fills with real progress:** fonts, main picture, page ready. No made-up percentages.
4. **The exit on the homepage:** the white screen settles downwards like powder. Its top edge has the outline of the mountain range in the hero, so the white of the preloader becomes the white powder of the first scene.
5. **The exit on other pages:** a short fade.

In the dark theme the screen is #071726 with the white logo, and the exit is the same.

| Rule | Value |
| --- | --- |
| Shown | On every load and refresh, as you asked |
| Shortest time | 1.3 seconds, as now |
| Longest time | 3 seconds, whatever happens |
| Reduced motion or data saver | Not shown |

## 5. The 404 page

### Chosen: concepts A and B together

| Concept | Verdict |
| --- | --- |
| **A. The lost molecule** | **Used.** "Something is missing" is exactly what a 404 means |
| **B. Particles form 404** | **Used as the opening.** The numbers build themselves from atoms and bonds |
| C. Microscopic journey | No. The homepage hero already does this, and it is heavy |
| D. Laboratory search | Its useful half stays: a real product search |

### What the visitor sees

1. Pale screen. Atoms gather into a very large **404**. The two fours are built of bonds. **The zero is a six-sided ring, like benzene.**
2. One atom of the ring lets go and drifts away. The ring stays open.
3. The visitor can catch the loose atom and put it back, or nudge it with the pointer. Near the gap it snaps into place and the ring closes.
4. The line under the title changes from "One piece is missing." to "Ring closed. The page is still missing, though."

Left alone, the atom finds its own way back after 12 seconds.

```text
+--------------------------------------------------+
| Logo                                       Theme |
|                                                  |
|        4      .--.      4                        |
|       4 4    /    \    4 4                       |
|      44444   \     o   44444      o  (loose)     |
|         4     '--'        4                      |
|                                                  |
|  This page does not exist.                       |
|  One piece is missing.                           |
|  [Back to home]  [Explore products]              |
|  Search a product or CAS number  [______________]|
+--------------------------------------------------+
| Footer                                           |
+--------------------------------------------------+
```

| Point | How it works |
| --- | --- |
| Header | Logo, voice button and theme switch only. The phone bar and the WhatsApp button are hidden too, so nothing covers the search |
| Search | The same matching as the product list, with results under the field |
| Without a mouse | A button, "Put the atom back", does the same for keyboards and screen readers |
| Reduced motion | A still picture of the open ring |
| Status code | Real 404, also for unknown products and articles. [proxy.ts](../src/proxy.ts) checks those addresses before the page starts |
| Weight | The click-effect engine again, so under 5 KB extra and no Three.js |

## 6. Accessibility

- Nothing important depends on the pointer, a click effect or movement.
- All effects are hidden from screen readers.
- Everything that can be dragged also works with buttons or arrow keys.
- Reduced motion switches off the pointer, click effects, preloader and all 404 movement.
- Nothing flashes more than three times a second.

## 7. Speed limits

| Item | Limit |
| --- | --- |
| Pointer and click effects together | 8 KB compressed, loaded after the page is ready |
| Work per frame | 2ms on a desktop, 4ms on a phone |
| Drawing while idle | None |
| Main thread | No reaction slower than 200ms |
| Lighthouse | Phone score stays at 90 or higher |

If a device misses 50 frames a second during its first two effects, click effects turn off for that visit.

## 8. Where the code goes

The brief suggests eight files. The site needs five, because each effect is a few lines on one shared canvas.

| Brief | Built as |
| --- | --- |
| `CustomCursor`, `CursorProvider`, `CursorLabel` | `components/interactions/Cursor.tsx` |
| `InteractionManager`, `MolecularClickEffect`, `RippleEffect` | `components/interactions/ClickEffects.tsx` |
| `NotFoundExperience` | `components/feedback/LostAtom.tsx` |
| `LoadingIndicator` | The existing `components/animations/Preloader.tsx` |
| `lib/animations`, `cursor`, `interactions`, `three` | `lib/atoms.ts`: the drawing code. The molecules are in `public/data/molecules/clicks.json`, made by `scripts/build-click-molecules.mjs` |
| Loading them, and the footer switch | `components/interactions/Interactions.tsx` |

Both interactions switch off with one line in the page layout.

## 9. Welcome voice

A six second greeting, `public/audio/welcome.mp3`, played by `components/common/WelcomeVoice.tsx`.

**It cannot start before the visitor's first click or tap.** Chrome, Safari and most other browsers block sound until then, and no website can switch that off. Scrolling does not count as a click.

| Moment | What happens |
| --- | --- |
| The site opens or is refreshed | It tries to play. A few browsers allow it |
| The browser refuses | It plays on the first click or tap anywhere on the page |
| That click opens WhatsApp, the phone or email | It waits for the next click |
| The visitor moves to another page | It keeps talking and does not start again |
| The visitor presses the speaker while it talks | It stops, and stays silent on later visits |
| The visitor presses the speaker again | It plays, and greets on later visits again |
| The visitor saves data | It plays only from the speaker button |
