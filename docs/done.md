# Work log

Newest first. Times are India Standard Time. Add an entry after every significant milestone.

## 2026-12-23 00:30: Welcome voice, and staging opens without a login

**Completed**
- A spoken greeting on the first click after the site opens, with a speaker button in the header to stop or replay it. How it behaves: [interaction guidelines](interaction-guidelines.md#9-welcome-voice).
- Vercel's login page switched off, so a client can open staging directly.
- A short staging address: https://shaktipharma.vercel.app. The long one still works.

**Why the first deployment failed**
- Vercel treats the first build of a new project as the live website. The live website has no settings yet, so our own check stopped the build. The second one, built as Preview, succeeded.

**Decisions**
- The voice plays after every opening and refresh, like the preloader, not once per visit.
- Staging is open to everyone who has the address.

## 2026-12-23 00:30: Only the homepage is open, and staging is set up

**Completed**
- One file opens and closes pages: `src/config/page-visibility.ts`. Only the homepage is open.
- A closed page shows "coming soon", with its text left out of the published page. Your own computer still shows every page.
- Settings are checked before every build: `src/config/environment.ts`. A missing or wrong one stops the build.
- Basic security headers, and staging is hidden from search engines.
- The homepage no longer sends the whole product catalogue to the visitor's browser.
- Commit and push of the `staging` branch, and a Vercel project for it.

**Tested**
- Ten small tests: `npm test`.
- `check:seo` on a staging build: the homepage is fine, 20 closed pages linked from it show only "coming soon".
- 287 sentences from closed pages searched for in the published pages: only menu texts and article titles that the homepage shows anyway.
- No accessibility errors on the new page at 320, 390, 1024 and 1440px.

**Decisions**
- Closed pages say "coming soon" instead of answering 404, and stay in the menus.
- Only `staging` is deployed. Vercel skips every other branch, and Production has no settings, so nothing can go live by accident.

## 2026-12-22 23:42: Prompts for the last pictures, and a deployment plan

**Completed**
- [remaining-image-prompts.md](remaining-image-prompts.md): one prompt for each of the 27 stand-in photos.
- Stand-in photos load straight from Unsplash. The site's resizer gave up on slow ones and left blanks, for example two on the Quality page.
- A plan for page visibility, environments, Git and Vercel. Built the next day, so the plan itself was removed.

## 2026-12-22 22:31: Briefs 2 and 3 built

**Completed**
- Hero film made from the clean still pictures at 1600 x 900. The Google Flow clips carry a visible mark, so they are not used.
- A lighter look, a picture shape per subject and a new preloader.
- The capsule pointer, eight click effects and the 404 page with a loose atom.
- Phone bar with five items, Menu fifth, and the menu sheet.
- Search titles and descriptions, structured data, real 404s for unknown products and articles.
- Google Analytics and Search Console are ready but off until their IDs are set. Analytics also waits for the visitor's yes.
- The site can be installed, visited pages open offline, and there is an offline page.
- "Active ingredients" is now "APIs". "Specialty ingredients" is now "Enzymes", at `/products/enzymes`.

**Fixed during testing**
- The product page showed its picture late on phones: 2.9 seconds, now 0.9.
- The WhatsApp button covered the contact form and the 404 search on phones.
- A picture had to be stored before it was shown. Storing now happens on the side.
- Sixteen descriptions were longer than search results show.

**Tested on the production build, on this computer**
- Lighthouse on a phone: homepage 97, product page 96. Desktop homepage 100. Accessibility and best practices 100. SEO 69, only because the draft blocks search engines.
- No accessibility errors on 17 pages in both themes at 390 and 1440px, and on 6 pages at 320, 768 and 1100px. No sideways scrolling.
- `check:seo`: 36 pages, no problems. Every internal link and anchor works.
- Offline: visited pages open, new ones show the offline page. A second release takes over with a tab open. The emergency switch empties everything.
- Analytics, with a made-up ID and Google blocked: nothing is requested before a yes, and a no removes it.

**Decisions**
- Contact takes the place of About in the phone bar.
- Categories and products say "supplier" until the company confirms what it makes.
- Molecule shapes for the click effects come from the Crystallography Open Database, public domain.

**Not checked**
- Real phones, Safari, Firefox and screen readers.
- Google's Rich Results Test, which needs a public address.
- The film script `render.mjs` after its last small change to the arguments.

## 2026-12-22 20:29: All pages built, and your 26 images on the site

**Completed**
- Every page in the brief: About, Manufacturing, Facilities, Products with 5 category pages and 15 product pages, Quality, R&D, Sustainability and CSR, Careers, Insights with 3 articles, Contact, Privacy and Terms.
- 26 generated images checked. 19 are on the site, 6 wait for the hero film, and 1 became the share card with the logo.
- Homepage: the company figures now stand in the sky above the building, by day in the light theme and by night in the dark one. In R&D, visitors turn a filter and watch the crystals go bright and dark.
- CSR has its own section and menu entry.

**Fixed during testing**
- The longer menu label broke onto two lines at 1280px.
- At 1024px the reactor photo covered part of the filter note.
- On wide screens "Schooling" ran into the text beside it.

**Tested on the production build, on this computer**
- Lighthouse performance: homepage 100 on phone and desktop, Sustainability 96 on phone. Accessibility and best practices 100. SEO 69, only because the draft blocks search engines on purpose.
- 36 linked pages open, with no missing anchors and no repeated titles. No accessibility errors on the changed pages, on a phone in light and a desktop in dark.
- No sideways scrolling at nine widths from 320 to 1920px on the homepage.

**Decisions**
- Generated pictures of a plant, a warehouse, a building or water are for the draft only. The launch check asks for real photos.
- The water image opens the Sustainability page. The homepage section keeps its teal field and ripple.

**Not checked**
- Boiling and melting points, enzyme numbers and usage notes in `catalogue.ts` were written from general knowledge. A chemist must confirm them.
- Real phones, Safari, Firefox and screen readers.

## 2026-12-22 18:59: Version 2 approved, and everything that needs no new pictures built

**Completed**
- New scroll hero, "The White Range", with a computer-drawn stand-in film and live 3D molecules that gather into the logo.
- Molecule explorer built from published paracetamol crystal data, and a one-peak chart in Quality.
- Realistic sample facts, each marked on the page.
- Preloader on every page load, and a ripple in Sustainability. Details in `animations.md`.
- Asset guide rewritten with exact steps for Gemini and Flow, and six layout pictures to attach.

**Your generation tools, tested**

| | Local image | Colab video |
| --- | --- | --- |
| Result | Not usable. Looks like fur or bark | Not usable. The camera hardly moves, a tool appears, the heap changes shape |
| File | `asset-source/images/tests/hero-range-local-seed1201.png` | `asset-source/videos/tests/hero-pullback-colab-seed1955006156.mp4` |
| Model | Stable Diffusion 1.5 | Wan 2.2 |
| Seed | 1201 | 1955006156 |
| Settings | 768 x 432 with `--hd`, 475 seconds | 832 x 480, 5 seconds, Text only, Pull back, Fast, 179 seconds |

Image prompt:

```text
macro photo of fine white powder shaped like a snowy mountain range, sharp ridgelines, one dominant peak on the right, plain dark navy blue background, empty dark sky, hard side light from the left, long soft shadows, 100mm macro lens, studio photograph, highly detailed
```

Image negative prompt:

```text
clouds, stars, trees, people, buildings, text, watermark, logo, moon, blurry, illustration, painting, oversaturated
```

Video prompt:

```text
Extreme macro shot of fine white powder that looks like a vast snow-covered mountain range with sharp ridgelines, against a plain deep navy blue background. In one continuous shot the camera pulls straight back at a slow constant speed until the mountains are revealed as a small heap of white powder in a shallow round brushed stainless steel dish on a dark steel laboratory bench. The powder and the dish stay perfectly still. Low side light from the left, steady light, photorealistic, sharp focus.
```

**Tested on the production build, on this computer**
- Lighthouse performance: phone 98 in two clean runs (92 while other work ran on the computer), desktop 100. Accessibility and best practices 100. SEO 69, only because the draft blocks search engines on purpose.
- First load: phone 661 KB, desktop 677 KB.
- Widths 320, 375, 1024, 1440 and 1920px, light, dark and reduced motion, a sideways phone, a tablet, no 3D support and no JavaScript.

**Fixed during testing**
- On a sideways phone the headline ran over the mountains without its dark fade.
- "Stand-in photo" would also have appeared on your own pictures. It now marks only Unsplash photos.

**Decisions**
- Lottie downloads need a LottieFiles account, so two simple stand-ins are used until the chosen files arrive.
- The hero uses 746,496 triangles, above the first limit of 500,000. It draws in 2.5 to 5 milliseconds per frame here.

**Not tested**
- Real phones, Safari, Firefox and screen readers.

## 2026-12-22 17:51: Version 2 proposal and asset guide

The client brief changed to a cinematic, scroll-driven homepage. This entry covers planning only. No website code changed.

**Completed**
- Reviewed the references again for motion and 3D. Pinterest was partly hidden behind a login.
- Measured 3D library sizes and realistic frame sizes on this computer.
- Checked which video tools accept both a first and a last frame.
- Wrote `creative-proposal.md`, covering all 20 requested items.
- Wrote `asset-generation-guide.md`: 63 images, 4 videos, 5 sets of real photographs, and a checklist.

**Proposed, waiting for approval**
- Hero: a snow-white mountain range that turns out to be powder, then a crystal, then its molecules.
- Image frames for the filmed scenes and live 3D for the molecules.
- Three.js without React Three Fiber, because there is only one 3D scene.
- Real company name, with all other unconfirmed content marked as sample.

## 2026-12-22 17:15: Homepage tested and documented

**Completed**
- Tested the production build in Chrome at 320, 375, 1024, 1440 and 1920px, covering light, dark and reduced motion. No sideways scrolling, script errors, broken images or automated accessibility findings.
- Lighthouse, on this computer: desktop 100 for performance. Mobile 97 to 98 in four of the last five runs, with one run at 79. Accessibility and best practices 100. SEO 69, only because the draft blocks search engines on purpose.
- Tested menus by mouse and keyboard, the phone menu, saved theme, scroll to top, deep links to product rows, the empty document request, and the counter with a temporary number.
- Wrote the README, `.env.example` and the documents in this folder.

**Fixed during testing**
- The hero photo's curve animated from the wrong corner, and the photo did not line up with the text above 1440px.
- Tab skipped past an open menu instead of entering it.
- Links to a product row overshot on phones because the row above closed during the scroll. Rows now open independently.
- Four stand-in photos timed out on a cold start. Their source files are now smaller.
- "(page follows)" text was slightly too light, and the WhatsApp button sat outside the page landmarks.

**Not tested**
- Real phones, Safari and Firefox.
- Screen readers. Only automated accessibility checks were run.
- Sending an email or WhatsApp message, because no address or number has been supplied.

## 2026-12-22 16:56: Homepage sections built

**Completed**
- Eleven sections, with all copy in `src/content/home.ts`.
- Five-category product list, four-stage manufacturing chapter, document request form and region map.

**Decisions**
- Products come before company figures, because buyers look for the product first.
- The final call to action leads with one route instead of three equal cards.
- Quote and document requests open an email. A contact form needs a server route and belongs to the Contact page.
- The map marks no countries until the company confirms them.

## 2026-12-22 16:54: Design foundation

**Completed**
- Colour, type and spacing tokens for light and dark, measured for contrast.
- Header with menu panels, phone menu, footer, theme switch, WhatsApp and scroll-to-top buttons.
- Logo converted from the client's vector PDF without redrawing.
- World outline generated from Natural Earth public-domain data.

**Decisions**
- Logo teal is for graphics only. It is too light for text on white, so buttons and links use a darker teal.
- Stand-in photographs load from Unsplash and are labelled on the page.

## 2026-12-22 16:49: Libraries installed

- GSAP, @gsap/react, Lenis, Motion and Lucide React.

## 2026-12-22 16:43: Project created

- Next.js 16.5 with TypeScript, Tailwind CSS and ESLint, using the official `create-next-app` command.

---

## Pending

- [ ] Image 9, Intermediates
- [ ] Download the two LottieFiles animations, see `animations.md`
- [ ] Company facts, contact details and photographs: run `npm run check:content` for the list
- [ ] A chemist's check of the product data in `src/content/catalogue.ts`
- [ ] Sign-off on the draft manufacturing, quality and CSR text
- [ ] Which materials the company makes itself and which it trades
- [ ] Google Analytics and Search Console IDs, and a lawyer's check of the analytics notice
- [ ] Where the contact form should deliver enquiries
- [ ] Wave 2 images for the other pages
- [ ] Checks on real phones, Safari, Firefox and a screen reader
- [ ] Check that the ElevenLabs plan behind the welcome voice allows business use
- [ ] Domain, and the Pro plan on Vercel before launch
- [ ] Decide whether the GitHub repository should be private
- [ ] Open the other pages one by one as their facts and photos arrive
