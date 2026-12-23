# Design direction

Why the website looks the way it does, what was wrong before, and how it compares with the sister company's website. Written on 23 December 2026.

## The idea: through the glass

A buyer of raw materials sees a white powder. A chemist sees crystals. A plant sees a batch behind a round window. The website joins the three with **one round view that never goes away**:

1. **The slide.** The homepage opens on a glass slide with a little powder on it. It is drawn live, not filmed.
2. **The fall.** Scrolling moves the camera down until one crystal fills the screen. Two crossed filters turn it from white to its real interference colours.
3. **The sight glass.** The view closes to a round, bolted window. The window stays still and seven machines slide past behind it. What is seen inside changes with each step: powder, liquid, growing crystals, a spinning cake, a sieve, a drum.
4. **The label.** The last drum carries a yellow Quarantine label. It turns to a green Approved one, because a batch is finished when it is released, not when it is packed.

The same round view comes back as the lens over a product name, the pointer and the bolted window at the top of Manufacturing. The steel ring stays where someone looks into a machine; other pictures stand on their own.

**Why this and not something else.** It shows the one thing only a manufacturer can show: what happens inside. It needs no stock picture, no molecule and no slogan. And it is true. The colours follow the published interference chart, so a cubic salt stays dark between the filters, as it does on a real microscope.

## What was wrong before

| Problem | Now |
| --- | --- |
| Opening was a stock photograph with a headline on it | A live slide the visitor falls into |
| Seven steps were a row of small icons with text | One scroll journey with seven drawn machines, on the homepage |
| Content stopped at 84rem, large screens had wide empty edges | 1400px, one gutter for every page, some scenes edge to edge |
| Standard pointer, no reply to a click | Own pointer, a lens over products, buttons that lean towards it, crystals where an empty spot is clicked |
| Plain 404 page | The number 404 in crystals on an empty slide, with a filter to turn |
| No voice, phone bar, WhatsApp or back-to-top button, no search | All there, see the next table |
| Yellow "to confirm" labels in every section | Sample details, marked in the code and listed by one command |

## Side by side with Shakti Pharma & Chemicals

Both websites were opened next to each other and every feature was ticked off. "Own version" means the same job, done in a different way.

| Feature | Pharma | Healthcare |
| --- | --- | --- |
| Opening | Film of powder that looks like snow mountains | Live microscope slide |
| Long scroll scene | Mountain to crystal lattice | Slide to crystal to seven machines to sealed drum |
| Interactive object | 3D paracetamol molecule | Own version: a microscope with two controls, one per product |
| Interactive explanation | Polarising filter on a photograph | Own version: an X-ray test. Pick a drum, see it rejected or approved |
| Plant | Pictures of steps | A walk through four rooms, each opening inside the last |
| Figures that count | Yes | Yes, in time with the scroll |
| Supply map | Yes | **Left out on purpose.** This company makes, it does not ship for others |
| Made or sourced routes | Yes | **Left out on purpose.** For the same reason |
| Pointer | Capsule | Eyepiece |
| Click on empty space | Molecule fragments | Four kinds of crystal |
| Buttons that lean to the pointer | No | Yes, and they fill like a vessel |
| Preloader on every load | Yes | Yes, the two pipes of the logo meet |
| Welcome voice with stop button | Yes | Yes, stand-in voice |
| Phone bar with five items | Yes | Yes, own drawing |
| WhatsApp button | Yes | Yes |
| Back to top | Yes | Yes, its ring shows how far you have read |
| Smooth scrolling | Yes | Yes, only where the visitor allows motion |
| Product search | Yes | Yes, in the menu, on the products page and on the 404 page |
| Page for each product group | Five categories | Three families, and a page per material with its own crystals |
| Articles | Three | Three |
| Careers page | Yes | Yes |
| Document request | Yes | Yes, the list of documents is a form |
| Audit request | On the contact page | Own form with areas to see |
| Dark theme, install, offline, coming soon pages | Yes | Yes |
| 404 page | Molecule with a missing atom | Empty slide |

Still weaker than Pharma: **the photographs.** Pharma has its own set of generated pictures. Healthcare shows stand-ins until the [19 pictures](image-prompts.md) are made.

## References

Looked at for one idea each. Nothing was copied, and no picture or code was taken from them.

| Where | What it taught |
| --- | --- |
| [Interference colour chart](https://en.wikipedia.org/wiki/Interference_colour_chart) and [Michel-Lévy chart, Florida State University](https://micro.magnet.fsu.edu/primer/techniques/polarized/michel.html) | The real order of the colours. They are calculated in `src/components/scope/colours.ts` |
| [Medicine cabinet, RIT](https://www.rit.edu/spotlights/medicine-cabinet) | Common medicines under crossed filters. Proof that the plainest powder is the best picture |
| [Chemical crystals, Florida State University](https://micro.magnet.fsu.edu/primer/techniques/polarized/gallery/pages/chemicalcrystalsindex.html) | Plates, needles and grains: each product gets its own shape |
| [Sight glasses, GMM Pfaudler](https://www.gmmpfaudler.com/glass-lined-equipment-1/accessories-1/products-6/sight-glasses) and [L.J. Star](https://www.ljstar.com/optimizing-process-visibility-in-harsh-environments/) | How the round window of a reactor is bolted, and why it is there |
| [Zoom through a telescope](https://www.awwwards.com/inspiration/zoom-scroll-intro-telescope) and [Convex Seascape Survey](https://www.awwwards.com/inspiration/zoom-in-convex-seascape-survey), Awwwards | One long camera move holds attention better than ten effects |
| Pinterest: [crystals under polarised light](https://in.pinterest.com/search/pins/?q=polarized%20light%20crystal%20micrograph) | Round fields on black, packed plates, single stars |
| Pinterest: [sight glasses](https://in.pinterest.com/search/pins/?q=chemical%20reactor%20sight%20glass%20stainless%20steel) | Proportion of ring, bolts and glass |
| Pinterest: [cleanroom photography](https://in.pinterest.com/search/pins/?q=cleanroom%20pharmaceutical%20plant%20photography) | What to avoid: almost all of it is tinted blue and posed. Our prompts ask for neutral white and people who do not look up |
| Pinterest: [science websites](https://in.pinterest.com/search/pins/?q=scroll%20storytelling%20website%20science%20microscope) | What to avoid: a photograph **of** a microscope on blue or purple. We look **through** it |
