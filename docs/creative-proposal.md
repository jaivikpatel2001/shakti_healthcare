# Creative and technical proposal

Shakti Pharma & Chemicals, homepage version 2. 22 December 2026.

**Status: approved on 22 December 2026.** Section 18 shows what is built. Section 21 covers the later briefs. Where this page and [asset-generation-guide.md](asset-generation-guide.md) differ, the guide is newer.

A first homepage already exists and is tested. This proposal keeps its foundation (Next.js project, header, footer, themes, buttons, colours, type, accessibility work) and replaces the experience on top of it. Section 12 lists what stays and what changes.

---

## 1. Creative direction

### The idea: scale

A raw-material company's product is white powder. Every competitor hides that behind blue molecules, pill bottles and people in lab coats. We do the opposite and make the powder the hero.

Seen closely enough, a heap of powder is a mountain range. Closer still, each grain is a crystal. Inside the crystal, countless identical molecules stand in perfect order. That order is what purity is, and it is what the company sells.

So the page travels through scale: **mountain, powder, crystal, molecule**, then back out through **material, batch, plant and world.**

### How it should feel

Monumental, cold, quiet and exact. Cinematic in three places and calm everywhere else.

### What I took from the references

| Reference | What I saw | What we use |
| --- | --- | --- |
| Apple | One object, very large, on an almost empty background | One subject per screen. Nothing competes with it |
| [Bright Biotech](https://www.awwwards.com/sites/bright-biotech), Awwwards Site of the Day | One sentence per scroll step over full-screen imagery | One short line per scene |
| [21st.dev Hero Scrub](https://21st.dev/@duthiljean/components/hero-scrub) | Image frames drawn on a canvas and driven by scroll | The technique for scenes 2 and 3 |
| HorizonX, Layers, MotionSites | Dark cinematic heroes with glow and particle hands are now a template style | A bright subject on brand navy, with no glow |
| Pinterest pharma results (partly hidden behind a login) | Pill bottles, blue molecules, lab coats, icon rows, statistic strips | The list of things to avoid |

UI/UX Pro Max recommended a scroll-story structure with a readable version for reduced motion, and no more than one or two pinned sections. I adopted both. It also suggested black and gold with a Cormorant serif, and a brutalist style. I rejected those because the logo already decides the palette and character.

### The eight concepts in your brief

| Concept | Decision |
| --- | --- |
| 01 Molecular universe | Used once, inside the hero. A whole page of floating molecules says little and looks familiar |
| 02 Inside manufacturing | Used. The pinned manufacturing chapter |
| 03 Microscopic to macroscopic | Used. It is the spine of the whole page |
| 04 Molecular explorer | Used. Its own section |
| 05 Manufacturing architecture | Used with care. Needs real photographs before launch |
| 06 Precision and purity | Used in Quality and R&D, through real laboratory visuals |
| 07 Product transformation | Folded into the hero and manufacturing |
| 08 Global network | Held back. Connection lines would claim markets we cannot confirm. The region map stays |

---

## 2. Three hero concepts

### A. The White Range (recommended)

A snow-covered mountain range under a navy sky. Scroll, and the camera pulls back: the mountains are a few grams of powder in a steel dish. It then drops into one crystal and through its surface, where drifting molecules lock into perfect order and become the logo.

### B. The Pour

One unbroken stream of white powder falls from the top of the page to the bottom. Scrolling controls the fall. The stream passes a funnel, a sieve and a steel dish, and each marks a new message.

### C. The Descent

The camera drops through the open lid of a steel reactor, past the stirrer, under the surface of a clear liquid, and into the first crystals forming at the bottom.

| | A. White Range | B. The Pour | C. The Descent |
| --- | --- | --- | --- |
| Surprise | High. The viewer is fooled, then corrected | Medium | Medium |
| Tells the company's story | Material, crystal, purity | Process | Plant |
| Can be made with AI tools | Good. Powder and steel are forgiving | Hard. Falling powder flickers | Hard. Machinery bends |
| Honest without plant photos | Yes | Yes | No. It implies a real plant |
| Similar to other sites | Low | Medium | High |

---

## 3. The recommended hero in detail

The hero is a tall section with a fixed screen inside it, about five screens of scrolling on desktop and three and a half on phones. The visitor scrolls normally. Nothing takes over the scroll wheel.

| Scene | Scroll | What you see | Words on screen |
| --- | --- | --- | --- |
| 1. Range | 0 to 14% | Snow-white ridges, navy sky, hard side light | **Medicine begins with its materials.** One line of text, "Request a quote" and "See what we make" |
| 2. Reveal | 14 to 34% | The camera pulls back. A steel rim appears. The range is a heap of powder | **These are not mountains.** |
| 3. Grain | 34 to 57% | The camera drops to a spatula tip and one crystal, until its face fills the screen | **Every grain is a crystal.** |
| 4. Surface | 57 to 60% | A plain, pale crystal face | None |
| 5. Order | 60 to 82% | Inside. Molecules drift at random, then turn and lock into a perfect lattice | **Purity is order.** As a crystal grows, matching molecules lock into place and most impurities are left behind. |
| 6. Brand | 82 to 100% | The camera pulls out. The lattice narrows into the logo's ribbon and the page's own background takes over | **Made from the molecule up.** "Request a quote" |

### Details that make it memorable

- **The ruler never lies.** A thin scale bar sits in the corner throughout. During the mountain scene it already reads "1 cm". Few people notice, and everyone enjoys finding out. It then moves through 1 mm, 10 µm and 1 nm.
- **The hidden join.** Film changes to live 3D while the screen shows an almost blank pale surface, so there is no visible cut.
- **It ends in your theme.** Scene 6 is live, so it finishes on white in the light theme and navy in the dark one.

### One change from your brief

You placed the headline and button at the end. I put them at the start **and** the end. Many visitors never scroll, and buyers and search engines need to know at once what the company does.

### Reduced motion and slow connections

Four still pictures with the same words, stacked as a normal page. Nothing is lost.

---

## 4. Video, Three.js or hybrid

| | Scroll-controlled video frames | Three.js only | Hybrid (recommended) |
| --- | --- | --- | --- |
| Powder and steel realism | Excellent | Weak without costly 3D work | Excellent |
| Molecule accuracy | Poor. AI invents chemistry | Exact, from published data | Exact |
| Sharpness on large screens | Limited by frame size | Perfect | Perfect where it matters |
| Download | 3.3 to 5.0 MB for 120 frames | About 135 KB of code | Both, loaded in stages |
| Phones | Good with smaller frames | Drains battery | Frames only, no 3D |
| Follows light and dark theme | No | Yes | Yes, at the end |
| Main risk | Flicker or melting shapes | Looks like a computer model | Matching the join |
| Work to build | Medium | High | Highest |

**Why not play a video file and move its playhead?** Seeking is slow and uneven, above all on phones. The [OPTIKKA case study](https://tympanus.net/codrops/2025/10/16/creating-smooth-scroll-synchronized-animation-for-optikka-from-html5-video-to-frame-sequences/) describes stuttering and lag, then a move to image frames.

Sizes were measured on this computer on 22 December 2026, by compressing three similar photographs at the planned frame size.

---

## 5. Additional interaction ideas

These are original to this project and are not in the brief.

| Idea | What happens | Why it belongs | Decision |
| --- | --- | --- | --- |
| **1. The honest ruler** | A scale bar always shows the true size | Measurement is the company's language | Use in the hero |
| **2. Angle of repose** | Choosing a product category pours a new heap. A thin line traces its slope, and lies flat for solvents | Every powder settles at its own angle. Laboratories really test this | Use in Products |
| **3. One clean peak** | A flat line crosses the Quality section and rises into a single sharp peak | A pure sample gives one main peak on a chromatogram | Use in Quality |
| **4. Turn the light** | Dragging a dial turns a polariser. Dark crystals light up and bright ones go dark | Real microscopes do this to study crystal forms | Use in R&D |
| **5. The record writes itself** | A sample batch record gains a line at each manufacturing step | Traceability shown, not claimed | Use in Manufacturing |
| **6. Day and night** | Switching to the dark theme turns the site photograph to dusk | Gives the theme switch a meaning | Use in At a glance |
| **7. Sieve transition** | One section falls through a mesh into the next | Pretty, but adds little | Skip |

---

## 6. Website sitemap

```mermaid
flowchart TD
  Home --> About & Products & Manufacturing & Quality & Research["R&D"] & Sustainability & Insights & Contact
  About --> Leadership & Journey & Careers
  Products --> APIs & Excipients & Intermediates & Solvents & Specialty["Specialty ingredients"]
  APIs --> Detail["Product page, one per product"]
  Manufacturing --> Facilities["Infrastructure and facilities"]
  Quality --> Certificates["Certificates and regulatory"] & Documents["Request documents"]
  Insights --> Article
  Contact --> Privacy & Terms
```

| Decision | Reason |
| --- | --- |
| Five product category pages, then one page per product | Buyers search by product name and CAS number. This is where search traffic will come from |
| Facilities sits under Manufacturing | They answer the same question |
| Vision, mission and journey start as parts of About | Separate thin pages help nobody |
| Quality assurance and control share one page | Certificates get their own page once real ones exist |

No page other than Home will be created until the homepage is approved.

---

## 7. Homepage sections

The rhythm alternates loud and quiet. Only two sections hold the screen still: the hero and manufacturing.

| # | Section | Scale | Concept | Layout | Made with | Energy |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Hero | Mountain to molecule | The White Range | Full screen, fixed | Frames and 3D | Loud |
| 2 | Introduction | Hand | One large statement and one photograph | Wide text, tall image | Still | Quiet |
| 3 | Products | Grain | Angle of repose | List on the left, one large heap on the right | Photographs, drawn line | Medium |
| 4 | Scientific excellence | Molecule | Explore one real molecule | Full-width navy, 3D on one side | 3D | Medium |
| 5 | Manufacturing | Batch | Four steps and a record that fills in | Full screen, fixed | Photographs, GSAP | Loud |
| 6 | At a glance | Site | Large figures in the sky above the building | Full-width photograph, day or night | Photograph, counters | Quiet |
| 7 | Quality | Sample | One clean peak, then the document request | Drawn line, then form | SVG | Medium |
| 8 | R&D | Crystal | Turn the light | Square image with a dial, offset text | Two photographs | Medium |
| 9 | Sustainability | Water | One sentence over still water | Full-width photograph | Still | Quiet |
| 10 | Global presence | World | Region map | Map and list | Existing map | Quiet |
| 11 | Insights | Page | One lead article, two smaller | Uneven columns | Still | Quiet |
| 12 | Contact | You | "Tell us what you are making." | Existing teal panel | Still | Medium |
| 13 | Footer | | | | | |

**On phones:** one column throughout. The hero uses smaller frames, manufacturing becomes a simple list, and the molecule is a picture with three buttons.

---

## 8. Homepage architecture

```mermaid
flowchart LR
  Content["content/home.ts"] --> Page["app/page.tsx (server)"]
  Page --> Hero & Static["Quiet sections (server)"] & Explorer & Mfg["Manufacturing"] & Light["R&D light dial"]
  Hero --> Seq["FrameSequence (canvas)"]
  Hero -. "loaded on demand" .-> Mol["Molecule scene (Three.js)"]
  Explorer -. "loaded on demand" .-> Mol
  Mol --> Data["Crystal data (JSON)"]
  Hero & Mfg --> GSAP["GSAP ScrollTrigger"]
  Lenis --> GSAP
```

- One scroll clock: Lenis passes the position to GSAP, and GSAP drives everything else.
- One 3D module serves both the hero and the explorer, so the library is downloaded once.
- Everything readable is in the HTML from the start, for search engines and screen readers.

---

## 9. Header and footer

### Header

| Part | Behaviour |
| --- | --- |
| Logo | White version over the hero, then the normal version |
| Menu | About, Products, Manufacturing, Quality, R&D, Sustainability, Contact. Insights and Careers sit inside About and in the footer |
| Panels | Products shows the five categories with their heap photographs. The others are simple lists |
| Actions | Theme switch and "Request a quote" |
| On scroll | Clear over the hero, solid afterwards |
| Phone | Full-screen menu with the main action at the bottom |

### Footer

Short brand statement, site links, product links, contact details, social links and legal links.

### Floating buttons

WhatsApp directly above scroll-to-top, bottom right, as already built.

---

## 10. Design system

Most of this exists and is documented in [design-system.md](design-system.md). New or changed items are marked.

| Item | Decision |
| --- | --- |
| Positioning | The materials company that shows its material |
| Primary colours | Navy #0C2843, white, logo teal #00A494 |
| Secondary colours | Mist #F3F6F7, slate #4A5D70, action teal #00776C. Dark theme equivalents exist |
| Teal use | **Changed:** rarer. One teal element per screen, always meaningful |
| Typeface | Archivo, one variable family for everything |
| Sizes | Display 32 to 108px, title 34 to 68px, body 17px. **New:** hero scene line, 40 to 132px |
| Weights | 400 for text, 500 for labels, 600 for headings |
| Spacing | 72 to 160px between sections. **New:** up to 240px around quiet sections |
| Grid and container | 12 columns, 1440px at most, 20 to 64px side margins |
| Breakpoints | 640, 768, 1024, 1280, 1536px |
| Buttons | Solid teal and outlined, 4px corners, 44px or taller |
| Cards | Avoided. Space and alignment group content instead |
| Corners | The logo's curved cut, on one image per section at most |
| Borders and shadows | Thin dividers only where they separate real items. No shadows |
| Light | **New:** always from the left, in photographs and in 3D |
| Motion | Slow camera, still subject. Interface feedback under 300ms |

No gradients as decoration, no glass effects, no glow, no all-caps labels above headings.

---

## 11. Animation strategy

| Tool | Job |
| --- | --- |
| GSAP ScrollTrigger | Hero timeline, manufacturing chapter, the slope line, the clean peak |
| Three.js | Lattice and molecule explorer |
| Canvas | Hero frames |
| Lenis | Smooth scrolling |
| Motion | Menu panels |
| CSS | Hover, focus, buttons, small image movement |

Rules:

1. Every movement must explain something. If I cannot say what in one sentence, it goes.
2. Two pinned sections at most.
3. Text never moves with the scroll while someone is reading it.
4. 3D stops drawing when it is off screen or the tab is hidden.
5. With reduced motion on, every section shows its finished state.

---

## 12. Next.js architecture

The project already runs Next.js 16.5, React 19.3 and Tailwind 4.3, so it does not need to be set up again.

```text
src/
  app/                    unchanged
  components/
    common/  ui/  animations/      kept
    media/FrameSequence.tsx        new, canvas frame player
    three/molecule.ts              new, one scene for hero and explorer
  sections/home/          one file per section, seven rewritten, one new
  content/home.ts         same place, now with sample markers
  config/  lib/           kept
public/images/  public/data/       new assets
docs/
```

| Kept as built | Rebuilt | New |
| --- | --- | --- |
| Themes, tokens, header logic, mobile menu, footer, floating buttons, document request form, region map, contact panel, SEO setup | Hero, Introduction, Products, Manufacturing, At a glance, R&D, Sustainability | Molecule explorer, frame player, light dial, chromatogram line |

I would not add your suggested `hooks/`, `styles/`, `types/`, `navigation/` and `footer/` folders until something needs to live in them. Empty folders make a project harder to read.

---

## 13. Sample content strategy

You asked for a complete-looking page with realistic text. I recommend keeping the **real company name and logo** and marking everything else that is unconfirmed.

| Rule | How it works |
| --- | --- |
| One place | All text stays in `src/content/home.ts` |
| Marked in code | Every unconfirmed item carries `sample: true` |
| Marked on the page | Figures, the batch record and the product list each carry a small "Sample data" note. One draft notice sits at the foot of the page |
| Cannot launch by accident | `npm run check:content` fails while any sample remains, and search engines stay blocked |
| Never invented, even as samples | Certificates, approvals, inspections, customers, awards |

### Sample text

| Section | Headline | Sample detail |
| --- | --- | --- |
| Introduction | We make the ingredients behind the medicine. | "Our customers need the same material, batch after batch, with the paperwork to prove it. That is the whole of our work." |
| Active ingredients | The part that treats. | Paracetamol, metformin hydrochloride, ibuprofen |
| Excipients | The part that holds it together. | Microcrystalline cellulose, lactose monohydrate, magnesium stearate |
| Intermediates | The step before. | 4-Aminophenol, dicyandiamide, isobutylbenzene |
| Solvents | The liquid behind the reaction. | Isopropyl alcohol, acetone, ethyl acetate |
| Specialty ingredients | For formulas that need something different. | Papain, bromelain, serratiopeptidase |
| Molecule explorer | Twenty atoms, one medicine. | Ring: "Six carbon atoms in a flat ring. It keeps the molecule rigid." |
| At a glance | | 18 years, 2 sites, 5 categories, 24 markets, 1,200 tonnes a year. All sample figures |
| Quality | A clean result has one peak. | Labelled "Illustrative chromatogram" |
| R&D | Turn the light. Read the crystal. | "Under polarised light, different crystal forms can look different." |
| Sustainability | How we make it matters as much as what we make. | Three short sample practices |
| Insights | Insights for buyers | The three article ideas already written |
| Contact | Tell us what you are making. | hello@example.com and a zero-filled phone number |

---

## 14. Asset inventory

Full details are in [asset-generation-guide.md](asset-generation-guide.md).

| Group | Images | Videos | When |
| --- | --- | --- | --- |
| Homepage hero | 6 | 4 | First |
| Other homepage sections | 21 | 0 | First |
| Other pages | 36 | 0 | After homepage approval |
| **Total for you to generate** | **63** | **4** | |

I make the hero frames, the molecule data and the 3D fallback pictures.

19 of the 63 images show buildings, plant or offices. They are for the draft only and need real photographs before launch, because a generated factory would mislead visitors. Six of those are on the homepage.

---

## 15. How the asset guide is organised

Order of work, campaign rules, honesty rule, folders and names, choosing a video tool, the hero sequence and how its frames connect, video prompts, frame specifications, 3D specifications, image prompts for every page, real photographs needed, and a master checklist with exact file names.

Each asset has every field you listed: ID, name, file, page, section, type, ratio, resolution, prompt, negative prompt, visual direction, focal point, usage, mobile variant and status.

---

## 16. Example image prompts

**HOME-HERO-01, The white range.** 16:9, `public/images/home/hero/home-hero-range.webp`

```text
Photorealistic editorial photograph for a pharmaceutical materials manufacturer, medium-format camera look. Cool, soft daylight of about 5600K coming from the left. Palette of clean neutral white, brushed steel grey and deep navy blue. Real surfaces with fine natural detail, restrained contrast, very light film grain. What looks like a vast range of snow-white mountains is fine white pharmaceutical powder photographed at macro scale. Knife-sharp ridgelines and smooth wind-cut slopes rise from the lower left to one dominant peak on the right third. On the nearest slope the individual grains are just visible. Behind the ridges is a deep, even navy backdrop, hex 0C2843, with no clouds, stars or horizon. The camera sits very low, almost touching the powder, with a 100mm macro lens at f/11, focus stacked so every ridge is sharp. Low side light from the left carves bright crests and long, soft blue-grey shadows. Horizontal 16:9 composition with the upper left half left as empty, even navy for a headline. No text, letters, numbers, labels, logos or watermarks. No pills, capsules, syringes or DNA shapes. No glowing effects, no lens flare, no plastic sheen, no computer-generated look.
```

**HOME-PROD-02, Excipients.** 3:2, `public/images/home/products/product-excipients-category.webp`

```text
Use the attached reference image and keep its light, colours and materials. Photorealistic editorial photograph for a pharmaceutical materials manufacturer, medium-format camera look. Cool, soft daylight of about 5600K coming from the left. Palette of clean neutral white, brushed steel grey and deep navy blue. Real surfaces with fine natural detail, restrained contrast, very light film grain. A low, wide, softly rounded mound of off-white free-flowing granules, clearly coarser than powder, with small avalanches frozen on its slopes and a few granules that have rolled away. Seen straight on at table height with a 90mm lens at f/8, on a seamless pale grey surface that curves up into a slightly lighter pale grey background. The subject is centred and fills the middle half of the frame. Soft daylight from the left leaves one gentle shadow to the right. Horizontal 3:2 composition with generous empty pale grey on both sides so all five category images line up exactly. No text, letters, numbers, labels, logos or watermarks. No pills, capsules, syringes or DNA shapes. No glowing effects, no lens flare, no plastic sheen, no computer-generated look.
```

---

## 17. Example first-frame and last-frame video prompt

**HOME-VID-01, Range to dish.** 16:9, 6 seconds, `asset-source/videos/home/home-hero-sequence-a.mp4`

| | Image | Shows |
| --- | --- | --- |
| First frame | HOME-HERO-01 | The white range |
| Last frame | HOME-HERO-02 | The same powder in a steel dish |

All three prompts were improved after approval and are now kept only in [asset-generation-guide.md](asset-generation-guide.md), sections 7 and 10.

The last frame of this clip is also the first frame of HOME-VID-02, so the two join without a jump.

---

## 18. Roadmap

| Phase | Who | Output | Status |
| --- | --- | --- | --- |
| 1. Research and direction | Me | Sections 1 to 5 | Done |
| 2. Planning | Me | Sections 6 to 13 | Done |
| 3. Asset planning | Me | Asset guide | Done |
| 4. Approval | You | Yes, or changes | Done |
| 5a. Style test | **You** | HOME-HERO-01, best two versions | **Next** |
| 5b. Wave 1 assets | You | 27 images, 4 clips | |
| 6a. Work that needs no assets | Me | Molecule scene, frame player, clean peak, sample content, preloader | Done |
| 6b. Assembly | Me | Hero, then the other sections | After 5b |
| 7. Testing | Me | Devices, speed, accessibility, themes | |
| 8. Client approval | You | Homepage signed off | |

---

## 19. Performance

The current homepage scored 97 to 98 for mobile speed in four of its last five tests, and 79 in the other. A cinematic hero will cost some of that. These are the limits I will hold.

| Measure | Limit |
| --- | --- |
| Mobile Lighthouse performance | 90 or higher |
| Main picture visible, mobile | Under 2.5 seconds |
| Layout shift | 0 |
| Loaded before the first scroll | Under 700 KB on phones. It was 634 KB at the last measurement |
| Hero frames | 5 MB at most on desktop, 2.2 MB on phones |
| 3D code | 150 KB compressed at most, and only when needed |

How:

- Scene 1 is one ordinary image, so the page appears before any animation loads.
- Every eighth frame loads first, then the gaps fill in. Fast scrolling shows a coarser version, never a blank.
- Frames stay compressed in memory, with only about 13 unpacked at a time. Unpacking all 120 would take roughly 690 MB and could crash a tablet.
- Phones never load Three.js.
- Data saver and slow connections get the still version.

---

## 20. Recommendations and risks

### Technical recommendations

**Use Three.js directly, without React Three Fiber and Drei.** We have one scene, used twice.

| Option | Compressed size, measured |
| --- | --- |
| Three.js only | 135 KB |
| React Three Fiber, trimmed | 189 KB |
| React Three Fiber, standard | 247 KB |
| React Three Fiber and three Drei helpers | 274 KB |

React Three Fiber also limits which React versions we can move to (below 19.4 today). If later pages need several interactive 3D scenes, it becomes worth adding.

### Risks

| Risk | What we do |
| --- | --- |
| The AI clip melts or flickers between mountain and dish | Same-heap reference images, no movement except the camera. After about ten failed tries, film flour in a dish instead |
| The join between film and 3D shows | Both sides are an almost blank pale surface, colour-matched |
| Images do not look like one campaign | One light, two backgrounds, no faces. Approve the first image before the rest |
| Generated plant is mistaken for the real one | "Draft only" list, blocked launch check |
| Sample text gets published | Marked in code and on the page, blocked launch check |
| Long hero delays buyers | Headline, menu and quote button are there from the first moment |
| Chemistry errors | Molecules come from published data. A company chemist should approve the wording |
| Older phones | No 3D, smaller frames, still-image fallback |

### What I need from you

1. Approval of this direction, or changes.
2. The style test: your best two versions of HOME-HERO-01.
3. When available: real product list, company facts and site photographs.

---

## 21. The second and third briefs

Built on 22 December 2026, after your approval.

**Brief 2: interactions, pointer, images and 404.** Lighter colours, picture shapes and preloader: [design-system.md](design-system.md). Pointer, click effects and 404: [interaction-guidelines.md](interaction-guidelines.md).

**Brief 3: app, phone navigation and search.** The 15 deliverables:

| # | Deliverable | Where |
| --- | --- | --- |
| 1 | PWA strategy | [pwa-guidelines.md](pwa-guidelines.md), sections 1, 4 and 5 |
| 2 | Recommended approach for Next.js | The same, section 2 |
| 3 | Bottom navigation design | [mobile-navigation-guidelines.md](mobile-navigation-guidelines.md), section 2 |
| 4 | Five items, with Menu fifth | The same, section 1 |
| 5 | Mobile menu | The same, section 3 |
| 6 | Competitor research and SEO audit | [competitor-seo-audit.md](competitor-seo-audit.md) |
| 7 | Keywords and page map | [keyword-research.md](keyword-research.md) |
| 8 | SEO architecture | [seo-implementation.md](seo-implementation.md), sections 1 to 4 |
| 9 | AEO and GEO | [geo-aeo-content-strategy.md](geo-aeo-content-strategy.md) |
| 10 | Visitor journeys (SXO) | [seo-implementation.md](seo-implementation.md), section 6 |
| 11 | Structured data | The same, section 5 |
| 12 | Analytics and Search Console | The same, section 7 |
| 13 | Performance | The same, section 8 |
| 14 | Project architecture | [architecture.md](architecture.md) |
| 15 | Documentation structure | [README](../README.md), "Documentation" |

## Sources

- [Awwwards: Bright Biotech](https://www.awwwards.com/sites/bright-biotech)
- [Codrops: from HTML5 video to frame sequences](https://tympanus.net/codrops/2025/10/16/creating-smooth-scroll-synchronized-animation-for-optikka-from-html5-video-to-frame-sequences/)
- [DEV: a scroll-scrubbed video portfolio in Next.js](https://dev.to/pratham7711/how-i-made-a-scroll-scrubbed-video-portfolio-fast-nextjs-15-gsap-canvas-1mj6)
- [21st.dev: Hero Scrub](https://21st.dev/@duthiljean/components/hero-scrub)
- [Google: Gemini Omni Flash](https://aistudio.google.com/docs/omni)
- [Runway: available models](https://docs.dev.runwayml.com/guides/models/)
