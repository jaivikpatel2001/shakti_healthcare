# Asset generation guide

Every image, video and 3D asset for the whole website, with prompts ready to paste.

**Status: approved on 22 December 2026.** The hero film is finished. It is made from your six hero stills, not from video, so it carries no watermark. **Next: HOME-PROD-03.** The other 26 homepage images are done.

| What | Count | When |
| --- | --- | --- |
| Homepage images | 27 | Wave 1, 26 done |
| Homepage hero videos | 4 | Made, not used. See section 7 |
| Images for the other pages | 36 | Wave 2, next |
| Real photographs or scans | 5 sets | Never generated |
| 3D models | 0 to make | Built in code from published crystal data |

## 1. Start here

You need a Google account for [Gemini](https://gemini.google.com) and [Flow](https://flow.google). ChatGPT can make the images too, but not the clips.

### The first image

1. Open Gemini and choose the image tool.
2. Attach `asset-source/references/range.png` from this project.
3. Paste the prompt of HOME-HERO-01 from section 10.
4. Ask for 16:9. If it comes out in another shape, change the ratio in the editor, not by cropping.
5. Make 4 to 8 versions. Change one thing at a time, for example only the light.
6. Check them against the list in section 2 and send me the best two.

Wait for my reply before you go on. This image sets the light for all the others.

### The other five hero images

1. Attach two files: the layout picture and your accepted earlier image. Every entry names both.
2. Paste the prompt. It already says which picture does what.
3. Work in this order: HOME-HERO-02, 03, 04, 05, 06.

### The hero film

Nothing for you to do. `asset-source/render/stills.py` turns the six stills into 120 frames for computers and 60 for phones. The steps are in [asset-source/render/README.md](../asset-source/render/README.md).

### After that

1. Make the five product images in one session, so they match.
2. Make the rest of wave 1 in any order.
3. Leave wave 2 until the homepage is approved.

Save each file under its exact name and folder. If your tool exports PNG or JPG, keep the same base name and leave the ending as it is. I convert and compress everything.

## 2. What makes it one campaign

| Constant | Rule |
| --- | --- |
| Light | Soft daylight, always from the left, about 5600K |
| Colour | Neutral white, brushed steel, navy #0C2843. Teal #00A494 is used only in the polarised-light crystals |
| Backgrounds | Deep navy or pale grey. Nothing else |
| Lenses | 90 to 100mm macro for materials, 50 to 85mm for objects, 24 to 35mm for spaces |
| People | Gloved hands and forearms only, or a distant figure from behind. No faces |
| Text | None in any image. Generated lettering always looks wrong |

Every prompt below already contains these rules, so each can be pasted alone. If your tool has no negative prompt box, leave that part out: the main prompt already covers the essentials.

**Accept an image only if** whites are neutral and not blue, the light comes from the left, hands have five fingers, pipes and vessels could really exist, and the space for text is empty.

## 3. Honesty rule

Generated pictures of materials, crystals and light are illustrations and can stay. Generated pictures of a factory, warehouse or office would show visitors a place that does not exist. 19 assets are marked **"Draft only"** for this reason. They let us design and present the page, and must be replaced with real photographs before launch.

Never generate certificates, staff portraits, awards, customers or company events.

## 4. Folders and names

```text
public/
  images/
    home/
      hero/            introduction/    products/      manufacturing/
      glance/          quality/         innovation/    sustainability/
      insights/        share/           molecule/      (molecule is made by me)
      hero/sequence-wide/frame-0001.avif ... frame-0150.avif   (made by me)
      hero/sequence-tall/frame-0001.avif ... frame-0090.avif   (made by me)
    about/  manufacturing/  infrastructure/  products/  quality/
    research/  sustainability/  careers/  insights/  contact/
  data/
    molecules/         paracetamol.json   (made by me)
asset-source/
  references/          layout pictures to attach (made by me)
  videos/home/         the four hero clips
```

Names are lowercase with hyphens: `page-section-subject-variant`. The videos sit outside `public/` on purpose. Visitors only ever load the frames, so the clips should not be published with the site.

## 5. The tools

Checked on 22 December 2026 on each maker's own pages. These products change often.

| Tool | Use it for | What its pages say |
| --- | --- | --- |
| Gemini app | Images | Accepts reference pictures. Downloads at 1K without a plan and 2K with a paid Google AI plan ([Google](https://support.google.com/gemini/answer/14286560?hl=en)) |
| ChatGPT | Images, as a second choice | Its video tool, Sora, closed on 26 April 2026 ([OpenAI](https://openai.com/index/sora-is-here/)) |
| Google Flow | The four clips | Takes a start frame and an end frame ([steps](https://support.google.com/flow/answer/16353334?hl=en)). Veo 3.1 Lite makes 4, 6 or 8 seconds at 720p from both ([models](https://support.google.com/flow/answer/16352836?hl=en)) |
| Gemini app video | Not for the hero | Needs a paid plan, and its page does not mention an end frame ([Google](https://support.google.com/gemini/answer/16126339?hl=en)) |

Flow is for people aged 18 and over and is available in India. An account without a plan gets 50 credits a day, and unused credits do not carry over ([credits](https://support.google.com/flow/answer/16526234?hl=en)). Google also says free accounts may be unable to make video at busy times, about 7:30 to 10:30 in the evening in India ([access](https://support.google.com/flow/answer/16353544?hl=en)).

Flow marks every clip made in this region with a small visible AI label, and its settings say so. Nobody should erase it, so anything that must be free of marks is built from still pictures.

### Your own tools, tested

| Tool | Result | Why |
| --- | --- | --- |
| ComfyUI on this computer, Stable Diffusion 1.5 | Not usable for this | The powder came out looking like fur or bark |
| Colab notebook, Wan 2.2 | Not usable for the hero | The camera hardly moved, a metal tool appeared, the heap changed shape, and there is no end frame |

Both test files are in `asset-source/images/tests/` and `asset-source/videos/tests/`. The settings are in [done.md](done.md).

## 6. The hero sequence

| Scene | Visual | Scroll progress | Made with | Source |
| --- | --- | --- | --- | --- |
| 1 | Snow-white range under a navy sky, with the headline | 0 to 8% | Frame 1 | HOME-HERO-01 |
| 2 | The camera pulls back and the mountains become powder in a dish | 8 to 31% | Frames 1 to 67 | HOME-HERO-01 and 02 |
| 3 | The dish, held still | 31 to 37% | Frame 68 | HOME-HERO-02 |
| 4 | The camera drops into the powder until every grain is a crystal | 37 to 46% | Frames 68 to 97 | HOME-HERO-02 and 03 |
| 5 | One crystal face slowly fills the screen, where film changes to live 3D | 46 to 60% | Frames 98 to 120 | HOME-HERO-03 |
| 6 | Inside the crystal: drifting molecules lock into order | 60 to 80% | Live 3D | Section 9 |
| 7 | The lattice becomes the logo, and the call to action returns | 80 to 100% | Live 3D, then the real logo | Section 9 |

The camera path and the ruler use the same numbers, in `src/components/media/zoom.ts`.

### How the frames connect

```text
HOME-HERO-01 --> HOME-HERO-02 --> HOME-HERO-03 --> crystal face --> live 3D
   range            dish            crystals       plain colour

HOME-HERO-04 --> HOME-HERO-05 --> HOME-HERO-06 --> crystal face --> molecule frames
```

- **Range to dish:** the range picture shrinks onto the heap in the dish picture. Its ridge settles into the outline of the heap on the way, so only one mountain is ever on screen.
- **Dish to crystals:** one continuous push into the powder. Smaller copies of the crystal picture fill the space between the two scales.
- **Crystals to 3D:** the camera moves into the flat crystal until it fills the screen with #DBE4EA, where the 3D scene starts.


## 7. Video assets

**Not used on the site.** All four clips were made in Flow on 22 December 2026 with Omni 1.2 Flash (8 seconds, 720p, 24 credits each). Veo 3.1 Lite was tried first and stood still or cut between scenes. Flow puts a visible AI label on every clip made in this region, and you asked for no watermark. The label is not to be erased, so the film is built from the stills instead, which never had one.

The prompts stay here in case you want the clips for something else.

### HOME-VID-01: Range to dish

| Field | Value |
| --- | --- |
| Asset ID | HOME-VID-01 |
| Asset name | Range to dish |
| File name | `asset-source/videos/home/home-hero-sequence-a.mp4` |
| Website page and section | Home, hero |
| Asset type | Video, turned into frames |
| Duration | 6 or 8 seconds |
| Aspect ratio | 16:9 |
| Resolution | 720p works. Use 1080p if your plan offers it |
| Frame rate | 24 fps, or whatever the tool gives by default |
| First frame | HOME-HERO-01, uploaded as the start image |
| Last frame | HOME-HERO-02, uploaded as the end image |
| Camera movement | Rise and pull back in one straight line, constant speed, no easing |
| Subject movement | None. The powder is completely still |
| Lighting | Fixed low side light from the left |
| Transition | Its last frame is the first frame of HOME-VID-02, so the two clips join without a cut |
| Scroll progress | 8 to 31% |
| Frames taken from it | frame-0001 to frame-0067 |
| Sound | None |
| Status | Pending |

Video generation prompt:

```text
One continuous shot with no cuts. The camera starts very low among snow-white ridges that look like mountains, then rises and pulls straight back at a slow, perfectly constant speed. As it moves away, the ridges shrink and the rim of a shallow brushed steel dish enters the frame, revealing that the mountains are a small heap of white powder on a dark steel laboratory bench. The powder does not move at all. The deep navy background stays the same colour throughout. The light stays fixed, low and from the left. Finish exactly on the last frame.
```

Negative prompt:

```text
cuts, zoom jumps, speed changes, camera shake, morphing shapes, new objects appearing, flicker, changing light, text, logo, watermark, hands, people
```

### HOME-VID-02: Dish to crystals

| Field | Value |
| --- | --- |
| Asset ID | HOME-VID-02 |
| Asset name | Dish to crystals |
| File name | `asset-source/videos/home/home-hero-sequence-b.mp4` |
| Website page and section | Home, hero |
| Asset type | Video, turned into frames |
| Duration | 6 or 8 seconds |
| Aspect ratio | 16:9 |
| Resolution | 720p works. Use 1080p if your plan offers it |
| Frame rate | 24 fps, or whatever the tool gives by default |
| First frame | HOME-HERO-02, uploaded as the start image |
| Last frame | HOME-HERO-03, uploaded as the end image |
| Camera movement | Push in along one smooth line, constant speed, no easing |
| Subject movement | None. The crystals are completely still |
| Lighting | Fixed low side light from the left |
| Transition | I add the final move onto one crystal face, frames 98 to 120. The live 3D scene opens on the same colour |
| Scroll progress | 37 to 46% |
| Frames taken from it | frame-0068 to frame-0097 |
| Sound | None |
| Status | Pending |

Video generation prompt:

```text
One continuous shot with no cuts. The camera moves straight in towards the top of the white heap at a slow, perfectly constant speed. The dish slides out of view and the powder fills the frame. Its grains keep growing until each one is a small, sharp-edged crystal. Nothing in the scene moves except the camera. The powder does not slide, melt or change shape. The light stays fixed, low and from the left. Finish exactly on the last frame.
```

Negative prompt:

```text
cuts, zoom jumps, speed changes, camera shake, morphing shapes, new objects appearing, flicker, changing light, text, logo, watermark, hands, people
```

### HOME-VID-03: Range to dish, tall

| Field | Value |
| --- | --- |
| Asset ID | HOME-VID-03 |
| Asset name | Range to dish, tall |
| File name | `asset-source/videos/home/home-hero-sequence-a-tall.mp4` |
| Website page and section | Home, hero |
| Asset type | Video, turned into frames |
| Duration | 6 or 8 seconds |
| Aspect ratio | 9:16 |
| Resolution | 720p works. Use 1080p if your plan offers it |
| Frame rate | 24 fps, or whatever the tool gives by default |
| First frame | HOME-HERO-04, uploaded as the start image |
| Last frame | HOME-HERO-05, uploaded as the end image |
| Camera movement | Rise and pull back in one straight line, constant speed, no easing |
| Subject movement | None. The powder is completely still |
| Lighting | Fixed low side light from the left |
| Transition | Its last frame is the first frame of HOME-VID-04 |
| Scroll progress | 8 to 31% |
| Frames taken from it | frame-0001 to frame-0034 |
| Sound | None |
| Status | Pending |

Video generation prompt:

```text
One continuous vertical shot with no cuts. The camera starts very low in front of a snow-white peak that looks like a mountain, then rises and pulls straight back at a slow, perfectly constant speed. As it moves away, the peak shrinks and the rim of a shallow brushed steel dish enters the frame, revealing a small heap of white powder on a dark steel laboratory bench. The powder does not move at all. The deep navy background stays the same colour throughout. The light stays fixed, low and from the left. Finish exactly on the last frame.
```

Negative prompt:

```text
cuts, zoom jumps, speed changes, camera shake, morphing shapes, new objects appearing, flicker, changing light, text, logo, watermark, hands, people
```

### HOME-VID-04: Dish to crystals, tall

| Field | Value |
| --- | --- |
| Asset ID | HOME-VID-04 |
| Asset name | Dish to crystals, tall |
| File name | `asset-source/videos/home/home-hero-sequence-b-tall.mp4` |
| Website page and section | Home, hero |
| Asset type | Video, turned into frames |
| Duration | 6 or 8 seconds |
| Aspect ratio | 9:16 |
| Resolution | 720p works. Use 1080p if your plan offers it |
| Frame rate | 24 fps, or whatever the tool gives by default |
| First frame | HOME-HERO-05, uploaded as the start image |
| Last frame | HOME-HERO-06, uploaded as the end image |
| Camera movement | Push in along one smooth line, constant speed, no easing |
| Subject movement | None. The crystals are completely still |
| Lighting | Fixed low side light from the left |
| Transition | I add the final move onto one crystal face, frames 49 to 60. The molecule frames open on the same colour |
| Scroll progress | 37 to 46% |
| Frames taken from it | frame-0035 to frame-0048 |
| Sound | None |
| Status | Pending |

Video generation prompt:

```text
One continuous vertical shot with no cuts. The camera moves straight in towards the top of the white heap at a slow, perfectly constant speed. The dish slides out of view and the powder fills the frame. Its grains keep growing until each one is a small, sharp-edged crystal. Nothing in the scene moves except the camera. The powder does not slide, melt or change shape. The light stays fixed, low and from the left. Finish exactly on the last frame.
```

Negative prompt:

```text
cuts, zoom jumps, speed changes, camera shake, morphing shapes, new objects appearing, flicker, changing light, text, logo, watermark, hands, people
```

No other videos are planned. The manufacturing chapter uses four strong stills with slow camera movement, which loads faster and stays sharp.

## 8. Image sequences

Made from your six stills by `asset-source/render/stills.py`, with nothing to download or cut.

| Setting | Desktop | Phone |
| --- | --- | --- |
| Folder | `home/hero/sequence-wide/` | `home/hero/sequence-tall/` |
| Film frames | 120 | 60 |
| Molecule frames | 30, only for screens without live 3D | 30 |
| Film frame size | 1600 x 900 | 720 x 1280 |
| Format | AVIF, quality 36. Molecule frames 45 | AVIF, quality 36. Molecule frames are 576 x 1024, quality 32 |
| Weight | 4.78 MB, of which most visitors load 2.38 MB | 2.10 MB |
| Limit | 5 MB | 2.2 MB |

## 9. 3D assets

**You do not need to generate any 3D files.** AI-made models get chemistry wrong, and a pharmaceutical buyer would notice. The molecules are built in code from published measurements.

| Item | Specification |
| --- | --- |
| Example molecule | Paracetamol, C8H9NO2. Widely recognised, 20 atoms, and labelled on the page as an example, not as a company product |
| Data file | `public/data/molecules/paracetamol.json`, with the molecule and its crystal packing |
| Data source | Crystallography Open Database, entry 2007205, public domain (CC0) |
| GLB or GLTF | Not needed. Spheres and rods drawn from the data are smaller and sharper |
| Hero lattice | About 480 molecules without hydrogen atoms: 5,280 atoms and 5,280 bonds, drawn in two instanced calls |
| Triangles | 746,496 in the hero, above my first limit of 500,000. It measured 2.5 to 5 milliseconds per frame on this computer, well inside the 16 needed. The explorer stays under 60,000 |
| Textures | None. Lighting comes from a small environment generated in code |
| Materials | Satin, not glass. Carbon navy, oxygen teal, nitrogen steel, hydrogen white |
| Lighting | One soft key light from the left, matching the photographs, and a weak fill |
| Hero camera | Starts against the facet colours, travels through the lattice, then pulls straight back |
| Hero movement | Molecules drift and turn at random, then each eases into its true place in the crystal |
| Explorer interaction | Drag or arrow keys to turn, buttons for three labelled parts, a reset button. The page still scrolls normally |
| Still pictures | `home/molecule/whole.webp`, `ring.webp`, `hydroxyl.webp` and `amide.webp`, rendered by me from the same scene |
| When the stills show | Phones, data saver, or no 3D support |

If the company would rather feature one of its own products, send its name and I will check whether crystal data has been published.

## 10. Wave 1: homepage hero images

### HOME-HERO-01: The white range

| Field | Value |
| --- | --- |
| Asset ID | HOME-HERO-01 |
| Asset name | The white range |
| File name | `public/images/home/hero/home-hero-range.webp` |
| Website page | Home |
| Section | Hero, opening |
| Asset type | Image |
| Aspect ratio | 16:9 |
| Recommended resolution | 2560 x 1440 px |
| Visual direction | Monumental, silent and cold. The viewer must believe in the mountains for two seconds. |
| Focal point | Main peak at 74% across, 30% down |
| Usage | Background, first image on the page |
| Mobile variant | Yes, HOME-HERO-04 |
| Attach | 1. `asset-source/references/range.png` |
| At launch | Illustration, may stay after launch |
| Status | Pending |

Image generation prompt:

```text
Attached picture 1 is a computer drawing. Copy only its layout: the position, size and outline of the main shapes, and the empty space. Do not copy its drawn look. Photorealistic editorial photograph for a pharmaceutical materials manufacturer, medium-format camera look. Cool, soft daylight of about 5600K coming from the left. Palette of clean neutral white, brushed steel grey and deep navy blue. Real surfaces with fine natural detail, restrained contrast, very light film grain. What looks like a vast range of snow-white mountains is fine white pharmaceutical powder photographed at macro scale. Knife-sharp ridgelines and smooth wind-cut slopes rise from the lower left to one dominant peak at the right. On the nearest slope the individual grains are just visible. Behind the ridges is a deep, even navy backdrop, hex 0C2843, with no clouds, stars or horizon. The camera sits very low, almost touching the powder, with a 100mm macro lens at f/11, focus stacked so every ridge is sharp. Low side light from the left carves bright crests and long, soft blue-grey shadows. Horizontal 16:9 composition with the upper left half left as empty, even navy for a headline. No text, letters, numbers, labels, logos or watermarks. No pills, capsules, syringes or DNA shapes. No glowing effects, no lens flare, no plastic sheen, no computer-generated look.
```

Negative prompt:

```text
text, letters, numbers, labels, logo, watermark, pills, capsules, tablets, syringe, DNA helix, neon glow, lens flare, blue tint on whites, plastic sheen, CGI, 3D render, illustration, oversaturated, HDR, clutter, trees, rocks, people, clouds, stars, sun, moon, footprints, snowflakes, visible container
```

### HOME-HERO-02: The dish

| Field | Value |
| --- | --- |
| Asset ID | HOME-HERO-02 |
| Asset name | The dish |
| File name | `public/images/home/hero/home-hero-dish.webp` |
| Website page | Home |
| Section | Hero, reveal |
| Asset type | Image |
| Aspect ratio | 16:9 |
| Recommended resolution | 2560 x 1440 px |
| Visual direction | The moment of truth. Precise, quiet, a little witty. |
| Focal point | Dish at 63% across, 57% down |
| Usage | Background, end of first sequence and start of second |
| Mobile variant | Yes, HOME-HERO-05 |
| Attach | 1. `asset-source/references/dish.png` and 2. your accepted HOME-HERO-01 |
| At launch | Illustration, may stay after launch |
| Status | Pending |

Image generation prompt:

```text
Attached picture 1 is a computer drawing. Copy only its layout: the position, size and outline of the main shapes, and the empty space. Do not copy its drawn look. Attached picture 2 is a photograph. Keep its light, colours and powder. Photorealistic editorial photograph for a pharmaceutical materials manufacturer, medium-format camera look. Cool, soft daylight of about 5600K coming from the left. Palette of clean neutral white, brushed steel grey and deep navy blue. Real surfaces with fine natural detail, restrained contrast, very light film grain. A small heap of fine white powder rests in a shallow round dish of brushed stainless steel, on a dark steel laboratory bench. The heap is the mountain range of the attached photograph seen from much further away, with the same sharp ridges, and is now clearly only a few centimetres tall. The bench is dark navy steel and otherwise empty, and it fades into the same deep navy background, hex 0C2843. The camera looks down at about 25 degrees with a 100mm macro lens at f/5.6. The same low side light from the left crosses the powder and draws a thin bright line along the rim of the dish. Horizontal 16:9 composition with the left third and the upper third left as calm, empty navy. No text, letters, numbers, labels, logos or watermarks. No pills, capsules, syringes or DNA shapes. No glowing effects, no lens flare, no plastic sheen, no computer-generated look.
```

Negative prompt:

```text
text, letters, numbers, labels, logo, watermark, pills, capsules, tablets, syringe, DNA helix, neon glow, lens flare, blue tint on whites, plastic sheen, CGI, 3D render, illustration, oversaturated, HDR, clutter, hands, gloves, spatula, spoon, glassware, bottles, weighing scale, second dish, spilled mess
```

### HOME-HERO-03: The crystals

| Field | Value |
| --- | --- |
| Asset ID | HOME-HERO-03 |
| Asset name | The crystals |
| File name | `public/images/home/hero/home-hero-crystals.webp` |
| Website page | Home |
| Section | Hero, every grain is a crystal |
| Asset type | Image |
| Aspect ratio | 16:9 |
| Recommended resolution | 2560 x 1440 px |
| Visual direction | The surprise: the powder has architecture. |
| Focal point | Flat crystal face, centre |
| Usage | Background, end of second clip |
| Mobile variant | Yes, HOME-HERO-06 |
| Attach | 1. `asset-source/references/crystals.png` and 2. your accepted HOME-HERO-02 |
| At launch | Illustration, may stay after launch |
| Status | Pending |

Image generation prompt:

```text
Attached picture 1 is a computer drawing. Copy only its layout: the position, size and outline of the main shapes, and the empty space. Do not copy its drawn look. Attached picture 2 is a photograph. Keep its light, colours and powder. Photorealistic editorial photograph for a pharmaceutical materials manufacturer, medium-format camera look. Cool, soft daylight of about 5600K coming from the left. Palette of clean neutral white, brushed steel grey and deep navy blue. Real surfaces with fine natural detail, restrained contrast, very light film grain. An extreme macro view into fine white pharmaceutical powder, so close that every grain is a small, sharp-edged crystal. A dense drift of colourless and white crystals, block-shaped and plate-shaped and of mixed sizes, fills the whole frame from edge to edge. In the centre one larger crystal turns a single flat, smooth face towards the camera, pale blue-white, hex DBE4EA. The gaps between the crystals fall to soft slate blue. No background is visible. Seen from directly above with a 5x microscope objective, focus stacked so the centre is sharp and the outer edges soften slightly. Soft daylight from the left gives every crystal one bright face and one shaded face. Horizontal 16:9 composition with the left side slightly calmer and paler than the right. No text, letters, numbers, labels, logos or watermarks. No pills, capsules, syringes or DNA shapes. No glowing effects, no lens flare, no plastic sheen, no computer-generated look.
```

Negative prompt:

```text
text, letters, numbers, labels, logo, watermark, pills, capsules, tablets, syringe, DNA helix, neon glow, lens flare, blue tint on whites, plastic sheen, CGI, 3D render, illustration, oversaturated, HDR, clutter, gemstones, diamonds, ice cubes, salt shaker, sugar cubes, quartz points, rainbow colours, sparkle stars, dark background, container
```

### HOME-HERO-04: The white range, tall

| Field | Value |
| --- | --- |
| Asset ID | HOME-HERO-04 |
| Asset name | The white range, tall |
| File name | `public/images/home/hero/home-hero-range-tall.webp` |
| Website page | Home |
| Section | Hero, opening on phones |
| Asset type | Image |
| Aspect ratio | 9:16 |
| Recommended resolution | 1440 x 2560 px |
| Visual direction | Same light and mood as HOME-HERO-01, composed for a phone. |
| Focal point | Peak at 65% across, 50% down |
| Usage | Background, first image on phones |
| Mobile variant | This is the phone version |
| Attach | 1. `asset-source/references/range-tall.png` and 2. your accepted HOME-HERO-01 |
| At launch | Illustration, may stay after launch |
| Status | Pending |

Image generation prompt:

```text
Attached picture 1 is a computer drawing. Copy only its layout: the position, size and outline of the main shapes, and the empty space. Do not copy its drawn look. Attached picture 2 is a photograph. Keep its light, colours and powder. Photorealistic editorial photograph for a pharmaceutical materials manufacturer, medium-format camera look. Cool, soft daylight of about 5600K coming from the left. Palette of clean neutral white, brushed steel grey and deep navy blue. Real surfaces with fine natural detail, restrained contrast, very light film grain. What looks like a towering snow-white mountain is fine white pharmaceutical powder photographed at macro scale. One dominant knife-sharp peak stands in the lower half of the frame, with two lower ridges in front of it and smooth wind-cut slopes. On the nearest slope the individual grains are just visible. Behind it is a deep, even navy backdrop, hex 0C2843, with no clouds, stars or horizon. The camera sits very low, almost touching the powder, with a 100mm macro lens at f/11, focus stacked. Low side light from the left carves bright crests and long, soft blue-grey shadows. Vertical 9:16 composition with the upper half left as empty, even navy for a headline and buttons. No text, letters, numbers, labels, logos or watermarks. No pills, capsules, syringes or DNA shapes. No glowing effects, no lens flare, no plastic sheen, no computer-generated look.
```

Negative prompt:

```text
text, letters, numbers, labels, logo, watermark, pills, capsules, tablets, syringe, DNA helix, neon glow, lens flare, blue tint on whites, plastic sheen, CGI, 3D render, illustration, oversaturated, HDR, clutter, trees, rocks, people, clouds, stars, sun, moon, footprints, visible container
```

### HOME-HERO-05: The dish, tall

| Field | Value |
| --- | --- |
| Asset ID | HOME-HERO-05 |
| Asset name | The dish, tall |
| File name | `public/images/home/hero/home-hero-dish-tall.webp` |
| Website page | Home |
| Section | Hero, reveal on phones |
| Asset type | Image |
| Aspect ratio | 9:16 |
| Recommended resolution | 1440 x 2560 px |
| Visual direction | Same light and mood as HOME-HERO-02. |
| Focal point | Dish centred, 56% down |
| Usage | Background on phones |
| Mobile variant | This is the phone version |
| Attach | 1. `asset-source/references/dish-tall.png` and 2. your accepted HOME-HERO-04 |
| At launch | Illustration, may stay after launch |
| Status | Pending |

Image generation prompt:

```text
Attached picture 1 is a computer drawing. Copy only its layout: the position, size and outline of the main shapes, and the empty space. Do not copy its drawn look. Attached picture 2 is a photograph. Keep its light, colours and powder. Photorealistic editorial photograph for a pharmaceutical materials manufacturer, medium-format camera look. Cool, soft daylight of about 5600K coming from the left. Palette of clean neutral white, brushed steel grey and deep navy blue. Real surfaces with fine natural detail, restrained contrast, very light film grain. A small heap of fine white powder rests in a shallow round dish of brushed stainless steel on a dark steel laboratory bench. The heap is the mountain of the attached photograph seen from much further away, with the same sharp ridges, and is now clearly only a few centimetres tall. The bench is dark navy steel and otherwise empty, and it fades into the same deep navy background, hex 0C2843. The camera looks down at about 25 degrees with a 100mm macro lens at f/5.6. The same low side light from the left crosses the powder and brightens the rim of the dish. Vertical 9:16 composition with calm, empty navy across the upper half. No text, letters, numbers, labels, logos or watermarks. No pills, capsules, syringes or DNA shapes. No glowing effects, no lens flare, no plastic sheen, no computer-generated look.
```

Negative prompt:

```text
text, letters, numbers, labels, logo, watermark, pills, capsules, tablets, syringe, DNA helix, neon glow, lens flare, blue tint on whites, plastic sheen, CGI, 3D render, illustration, oversaturated, HDR, clutter, hands, gloves, spatula, spoon, glassware, bottles, weighing scale, second dish, spilled mess
```

### HOME-HERO-06: The crystals, tall

| Field | Value |
| --- | --- |
| Asset ID | HOME-HERO-06 |
| Asset name | The crystals, tall |
| File name | `public/images/home/hero/home-hero-crystals-tall.webp` |
| Website page | Home |
| Section | Hero, every grain is a crystal, on phones |
| Asset type | Image |
| Aspect ratio | 9:16 |
| Recommended resolution | 1440 x 2560 px |
| Visual direction | Same light and mood as HOME-HERO-03. |
| Focal point | Flat crystal face, centre |
| Usage | Background on phones |
| Mobile variant | This is the phone version |
| Attach | 1. `asset-source/references/crystals-tall.png` and 2. your accepted HOME-HERO-05 |
| At launch | Illustration, may stay after launch |
| Status | Pending |

Image generation prompt:

```text
Attached picture 1 is a computer drawing. Copy only its layout: the position, size and outline of the main shapes, and the empty space. Do not copy its drawn look. Attached picture 2 is a photograph. Keep its light, colours and powder. Photorealistic editorial photograph for a pharmaceutical materials manufacturer, medium-format camera look. Cool, soft daylight of about 5600K coming from the left. Palette of clean neutral white, brushed steel grey and deep navy blue. Real surfaces with fine natural detail, restrained contrast, very light film grain. An extreme macro view into fine white pharmaceutical powder, so close that every grain is a small, sharp-edged crystal. A dense drift of colourless and white crystals, block-shaped and plate-shaped and of mixed sizes, fills the whole frame from edge to edge. In the centre one larger crystal turns a single flat, smooth face towards the camera, pale blue-white, hex DBE4EA. The gaps between the crystals fall to soft slate blue. No background is visible. Seen from directly above with a 5x microscope objective, focus stacked so the centre is sharp and the outer edges soften slightly. Soft daylight from the left gives every crystal one bright face and one shaded face. Vertical 9:16 composition with the upper third slightly calmer and paler than the rest. No text, letters, numbers, labels, logos or watermarks. No pills, capsules, syringes or DNA shapes. No glowing effects, no lens flare, no plastic sheen, no computer-generated look.
```

Negative prompt:

```text
text, letters, numbers, labels, logo, watermark, pills, capsules, tablets, syringe, DNA helix, neon glow, lens flare, blue tint on whites, plastic sheen, CGI, 3D render, illustration, oversaturated, HDR, clutter, gemstones, diamonds, ice cubes, salt shaker, sugar cubes, quartz points, rainbow colours, sparkle stars, dark background, container
```

## 11. Wave 1: other homepage images

The Global Presence section uses the world map already in the project, so it needs no image.

### HOME-INTRO-01: Levelled by hand

| Field | Value |
| --- | --- |
| Asset ID | HOME-INTRO-01 |
| Asset name | Levelled by hand |
| File name | `public/images/home/introduction/home-introduction-material.webp` |
| Website page | Home |
| Section | Introduction |
| Asset type | Image |
| Aspect ratio | 4:5 |
| Recommended resolution | 2000 x 2500 px |
| Visual direction | Care and skill, without showing a face. |
| Focal point | Where the steel edge meets the powder, centre |
| Usage | Foreground, beside text |
| Mobile variant | No, the tall crop works on phones |
| Attach | Nothing |
| At launch | Illustration, may stay after launch |
| Status | Pending |

Image generation prompt:

```text
Photorealistic editorial photograph for a pharmaceutical materials manufacturer, medium-format camera look. Cool, soft daylight of about 5600K coming from the left. Palette of clean neutral white, brushed steel grey and deep navy blue. Real surfaces with fine natural detail, restrained contrast, very light film grain. A person's forearm in a white cleanroom sleeve and a pale nitrile glove draws a straight steel edge across a tray of fine white powder, leaving one perfectly smooth band beside the untouched, rippled powder. Only the forearm and hand are visible, entering from the right. The steel tray runs off the frame on two sides over a deep navy bench. Seen from above at about 60 degrees with a 50mm lens at f/5.6. Soft daylight from the left shows every ripple in the powder. Vertical 4:5 composition with the lower left quarter smooth and quiet. No text, letters, numbers, labels, logos or watermarks. No pills, capsules, syringes or DNA shapes. No glowing effects, no lens flare, no plastic sheen, no computer-generated look.
```

Negative prompt:

```text
text, letters, numbers, labels, logo, watermark, pills, capsules, tablets, syringe, DNA helix, neon glow, lens flare, blue tint on whites, plastic sheen, CGI, 3D render, illustration, oversaturated, HDR, clutter, face, bare skin, extra fingers, jewellery, second hand, bottles
```

### HOME-PROD-01: Active ingredients

| Field | Value |
| --- | --- |
| Asset ID | HOME-PROD-01 |
| Asset name | Active ingredients |
| File name | `public/images/home/products/product-api-category.webp` |
| Website page | Home |
| Section | Products |
| Asset type | Image |
| Aspect ratio | 3:2 |
| Recommended resolution | 2400 x 1600 px |
| Visual direction | Same camera, surface, light and scale as the other four product images. Generate all five in one session. |
| Focal point | Centred, base at 72% down |
| Usage | Foreground, product stage and category card |
| Mobile variant | No, the centre square is safe to crop |
| Attach | Nothing |
| At launch | Illustration, may stay after launch |
| Status | Pending |

Image generation prompt:

```text
Photorealistic editorial photograph for a pharmaceutical materials manufacturer, medium-format camera look. Cool, soft daylight of about 5600K coming from the left. Palette of clean neutral white, brushed steel grey and deep navy blue. Real surfaces with fine natural detail, restrained contrast, very light film grain. A steep, clean cone of brilliant white, very fine crystalline powder that has just been poured, with a sharp tip and straight sides, and a light scatter of single crystals around its base. Seen straight on at table height with a 90mm lens at f/8, on a seamless pale grey surface that curves up into a slightly lighter pale grey background. The subject is centred and fills the middle half of the frame. Soft daylight from the left leaves one gentle shadow to the right. Horizontal 3:2 composition with generous empty pale grey on both sides so all five category images line up exactly. No text, letters, numbers, labels, logos or watermarks. No pills, capsules, syringes or DNA shapes. No glowing effects, no lens flare, no plastic sheen, no computer-generated look.
```

Negative prompt:

```text
text, letters, numbers, labels, logo, watermark, pills, capsules, tablets, syringe, DNA helix, neon glow, lens flare, blue tint on whites, plastic sheen, CGI, 3D render, illustration, oversaturated, HDR, clutter, container, spoon, hands, coloured powder
```

### HOME-PROD-02: Excipients

| Field | Value |
| --- | --- |
| Asset ID | HOME-PROD-02 |
| Asset name | Excipients |
| File name | `public/images/home/products/product-excipients-category.webp` |
| Website page | Home |
| Section | Products |
| Asset type | Image |
| Aspect ratio | 3:2 |
| Recommended resolution | 2400 x 1600 px |
| Visual direction | Same camera, surface, light and scale as the other four product images. Generate all five in one session. |
| Focal point | Centred, base at 72% down |
| Usage | Foreground, product stage and category card |
| Mobile variant | No, the centre square is safe to crop |
| Attach | Your accepted HOME-PROD-01 |
| At launch | Illustration, may stay after launch |
| Status | Pending |

Image generation prompt:

```text
Use the attached reference image and keep its light, colours and materials. Photorealistic editorial photograph for a pharmaceutical materials manufacturer, medium-format camera look. Cool, soft daylight of about 5600K coming from the left. Palette of clean neutral white, brushed steel grey and deep navy blue. Real surfaces with fine natural detail, restrained contrast, very light film grain. A low, wide, softly rounded mound of off-white free-flowing granules, clearly coarser than powder, with small avalanches frozen on its slopes and a few granules that have rolled away. Seen straight on at table height with a 90mm lens at f/8, on a seamless pale grey surface that curves up into a slightly lighter pale grey background. The subject is centred and fills the middle half of the frame. Soft daylight from the left leaves one gentle shadow to the right. Horizontal 3:2 composition with generous empty pale grey on both sides so all five category images line up exactly. No text, letters, numbers, labels, logos or watermarks. No pills, capsules, syringes or DNA shapes. No glowing effects, no lens flare, no plastic sheen, no computer-generated look.
```

Negative prompt:

```text
text, letters, numbers, labels, logo, watermark, pills, capsules, tablets, syringe, DNA helix, neon glow, lens flare, blue tint on whites, plastic sheen, CGI, 3D render, illustration, oversaturated, HDR, clutter, container, spoon, hands, rice, sugar cubes, salt shaker
```

### HOME-PROD-03: Intermediates

| Field | Value |
| --- | --- |
| Asset ID | HOME-PROD-03 |
| Asset name | Intermediates |
| File name | `public/images/home/products/product-intermediates-category.webp` |
| Website page | Home |
| Section | Products |
| Asset type | Image |
| Aspect ratio | 3:2 |
| Recommended resolution | 2400 x 1600 px |
| Visual direction | Same camera, surface, light and scale as the other four product images. Generate all five in one session. |
| Focal point | Centred, base at 72% down |
| Usage | Foreground, product stage and category card |
| Mobile variant | No, the centre square is safe to crop |
| Attach | Your accepted HOME-PROD-01 |
| At launch | Illustration, may stay after launch |
| Status | Pending |

Image generation prompt:

```text
Use the attached reference image and keep its light, colours and materials. Photorealistic editorial photograph for a pharmaceutical materials manufacturer, medium-format camera look. Cool, soft daylight of about 5600K coming from the left. Palette of clean neutral white, brushed steel grey and deep navy blue. Real surfaces with fine natural detail, restrained contrast, very light film grain. A loose heap of pale straw-coloured needle and plate crystals of mixed sizes, up to a centimetre long, interlocking at random, with light passing through their thin edges. Seen straight on at table height with a 90mm lens at f/8, on a seamless pale grey surface that curves up into a slightly lighter pale grey background. The subject is centred and fills the middle half of the frame. Soft daylight from the left leaves one gentle shadow to the right. Horizontal 3:2 composition with generous empty pale grey on both sides so all five category images line up exactly. No text, letters, numbers, labels, logos or watermarks. No pills, capsules, syringes or DNA shapes. No glowing effects, no lens flare, no plastic sheen, no computer-generated look.
```

Negative prompt:

```text
text, letters, numbers, labels, logo, watermark, pills, capsules, tablets, syringe, DNA helix, neon glow, lens flare, blue tint on whites, plastic sheen, CGI, 3D render, illustration, oversaturated, HDR, clutter, gemstones, quartz cluster, purple, container, hands
```

### HOME-PROD-04: Solvents

| Field | Value |
| --- | --- |
| Asset ID | HOME-PROD-04 |
| Asset name | Solvents |
| File name | `public/images/home/products/product-solvents-category.webp` |
| Website page | Home |
| Section | Products |
| Asset type | Image |
| Aspect ratio | 3:2 |
| Recommended resolution | 2400 x 1600 px |
| Visual direction | Same camera, surface, light and scale as the other four product images. Generate all five in one session. |
| Focal point | Centred, base at 72% down |
| Usage | Foreground, product stage and category card |
| Mobile variant | No, the centre square is safe to crop |
| Attach | Your accepted HOME-PROD-01 |
| At launch | Illustration, may stay after launch |
| Status | Pending |

Image generation prompt:

```text
Use the attached reference image and keep its light, colours and materials. Photorealistic editorial photograph for a pharmaceutical materials manufacturer, medium-format camera look. Cool, soft daylight of about 5600K coming from the left. Palette of clean neutral white, brushed steel grey and deep navy blue. Real surfaces with fine natural detail, restrained contrast, very light film grain. A plain, unmarked cylindrical glass vessel two thirds full of a perfectly clear, colourless liquid, with a crisp curved meniscus. The liquid bends the line between surface and background behind it and throws one bright, rippled patch of light onto the surface at the right. Seen straight on at table height with a 90mm lens at f/8, on a seamless pale grey surface that curves up into a slightly lighter pale grey background. The subject is centred and fills the middle half of the frame. Soft daylight from the left leaves one gentle shadow to the right. Horizontal 3:2 composition with generous empty pale grey on both sides so all five category images line up exactly. No text, letters, numbers, labels, logos or watermarks. No pills, capsules, syringes or DNA shapes. No glowing effects, no lens flare, no plastic sheen, no computer-generated look.
```

Negative prompt:

```text
text, letters, numbers, labels, logo, watermark, pills, capsules, tablets, syringe, DNA helix, neon glow, lens flare, blue tint on whites, plastic sheen, CGI, 3D render, illustration, oversaturated, HDR, clutter, measuring marks, coloured liquid, bubbles, ice, drinking glass, cap, label
```

### HOME-PROD-05: Specialty ingredients

| Field | Value |
| --- | --- |
| Asset ID | HOME-PROD-05 |
| Asset name | Specialty ingredients |
| File name | `public/images/home/products/product-specialty-category.webp` |
| Website page | Home |
| Section | Products |
| Asset type | Image |
| Aspect ratio | 3:2 |
| Recommended resolution | 2400 x 1600 px |
| Visual direction | Same camera, surface, light and scale as the other four product images. Generate all five in one session. |
| Focal point | Centred, base at 72% down |
| Usage | Foreground, product stage and category card |
| Mobile variant | No, the centre square is safe to crop |
| Attach | Your accepted HOME-PROD-01 |
| At launch | Illustration, may stay after launch |
| Status | Pending |

Image generation prompt:

```text
Use the attached reference image and keep its light, colours and materials. Photorealistic editorial photograph for a pharmaceutical materials manufacturer, medium-format camera look. Cool, soft daylight of about 5600K coming from the left. Palette of clean neutral white, brushed steel grey and deep navy blue. Real surfaces with fine natural detail, restrained contrast, very light film grain. A small pile of pale, porous freeze-dried flakes and broken light cake, matt and airy like brittle foam, with fine dust at its base. Seen straight on at table height with a 90mm lens at f/8, on a seamless pale grey surface that curves up into a slightly lighter pale grey background. The subject is centred and fills the middle half of the frame. Soft daylight from the left leaves one gentle shadow to the right. Horizontal 3:2 composition with generous empty pale grey on both sides so all five category images line up exactly. No text, letters, numbers, labels, logos or watermarks. No pills, capsules, syringes or DNA shapes. No glowing effects, no lens flare, no plastic sheen, no computer-generated look.
```

Negative prompt:

```text
text, letters, numbers, labels, logo, watermark, pills, capsules, tablets, syringe, DNA helix, neon glow, lens flare, blue tint on whites, plastic sheen, CGI, 3D render, illustration, oversaturated, HDR, clutter, food, bread, popcorn, container, hands, bright colour
```

### HOME-MFG-01: Raw material

| Field | Value |
| --- | --- |
| Asset ID | HOME-MFG-01 |
| Asset name | Raw material |
| File name | `public/images/home/manufacturing/home-manufacturing-raw-material.webp` |
| Website page | Home |
| Section | Manufacturing |
| Asset type | Image |
| Aspect ratio | 16:9 |
| Recommended resolution | 2560 x 1440 px |
| Visual direction | Order before work begins. |
| Focal point | Open drum at 68% across, 60% down |
| Usage | Full-width background, pinned chapter |
| Mobile variant | No, the right half is safe to crop to 4:5 |
| Attach | Nothing |
| At launch | Draft only. Replace with a real photograph before launch |
| Status | Pending |

Image generation prompt:

```text
Photorealistic editorial photograph for a pharmaceutical materials manufacturer, medium-format camera look. Cool, soft daylight of about 5600K coming from the left. Palette of clean neutral white, brushed steel grey and deep navy blue. Real surfaces with fine natural detail, restrained contrast, very light film grain. Rows of plain, unmarked white fibre drums with steel closing rings stand in a clean, bright receiving bay. One drum in the right foreground is open, its clear inner liner folded back over the rim to show white powder inside. The floor is seamless pale grey resin and the back wall is deep navy panelling. Eye level, 35mm lens at f/4, the far rows falling softly out of focus. Daylight enters from high windows on the left. Horizontal 16:9 composition with the left third darker and quiet for text. No text, letters, numbers, labels, logos or watermarks. No pills, capsules, syringes or DNA shapes. No glowing effects, no lens flare, no plastic sheen, no computer-generated look.
```

Negative prompt:

```text
text, letters, numbers, labels, logo, watermark, pills, capsules, tablets, syringe, DNA helix, neon glow, lens flare, blue tint on whites, plastic sheen, CGI, 3D render, illustration, oversaturated, HDR, clutter, labels on drums, forklift, people, dirt, wooden pallets with print
```

### HOME-MFG-02: Processing

| Field | Value |
| --- | --- |
| Asset ID | HOME-MFG-02 |
| Asset name | Processing |
| File name | `public/images/home/manufacturing/home-manufacturing-processing.webp` |
| Website page | Home |
| Section | Manufacturing |
| Asset type | Image |
| Aspect ratio | 16:9 |
| Recommended resolution | 2560 x 1440 px |
| Visual direction | Scale and calm power. |
| Focal point | Sight glass at 64% across, 45% down |
| Usage | Full-width background, pinned chapter |
| Mobile variant | No, the right half is safe to crop to 4:5 |
| Attach | Nothing |
| At launch | Draft only. Replace with a real photograph before launch |
| Status | Pending |

Image generation prompt:

```text
Photorealistic editorial photograph for a pharmaceutical materials manufacturer, medium-format camera look. Cool, soft daylight of about 5600K coming from the left. Palette of clean neutral white, brushed steel grey and deep navy blue. Real surfaces with fine natural detail, restrained contrast, very light film grain. Looking up from a low angle at the curved underside of a large polished stainless steel reactor vessel, with clean pipework, clamps and a round sight glass lit softly from inside. The steel reflects the room in long, calm bands of white and navy. Every weld and fitting looks plausible and maintained. 24mm lens at f/8, everything in focus. Daylight from the left, with one cool practical light above. Horizontal 16:9 composition with the left third darker and quiet for text. No text, letters, numbers, labels, logos or watermarks. No pills, capsules, syringes or DNA shapes. No glowing effects, no lens flare, no plastic sheen, no computer-generated look.
```

Negative prompt:

```text
text, letters, numbers, labels, logo, watermark, pills, capsules, tablets, syringe, DNA helix, neon glow, lens flare, blue tint on whites, plastic sheen, CGI, 3D render, illustration, oversaturated, HDR, clutter, steam, sparks, rust, people, control screens, warning signs, impossible pipes
```

### HOME-MFG-03: Testing

| Field | Value |
| --- | --- |
| Asset ID | HOME-MFG-03 |
| Asset name | Testing |
| File name | `public/images/home/manufacturing/home-manufacturing-testing.webp` |
| Website page | Home |
| Section | Manufacturing |
| Asset type | Image |
| Aspect ratio | 16:9 |
| Recommended resolution | 2560 x 1440 px |
| Visual direction | One exact action. |
| Focal point | Vial at 66% across, 48% down |
| Usage | Full-width background, pinned chapter |
| Mobile variant | No, the right half is safe to crop to 4:5 |
| Attach | Nothing |
| At launch | Illustration, may stay after launch |
| Status | Pending |

Image generation prompt:

```text
Photorealistic editorial photograph for a pharmaceutical materials manufacturer, medium-format camera look. Cool, soft daylight of about 5600K coming from the left. Palette of clean neutral white, brushed steel grey and deep navy blue. Real surfaces with fine natural detail, restrained contrast, very light film grain. A gloved hand in a white cleanroom sleeve lowers one small, clear glass vial into the last empty place of a round black sample tray that already holds a ring of identical vials. Only the hand and wrist are visible, entering from the upper right. The background is a dark navy laboratory, fully out of focus. Close-up at table height, 100mm macro lens at f/4. Daylight from the left makes each vial edge glint once. Horizontal 16:9 composition with the left third darker and quiet for text. No text, letters, numbers, labels, logos or watermarks. No pills, capsules, syringes or DNA shapes. No glowing effects, no lens flare, no plastic sheen, no computer-generated look.
```

Negative prompt:

```text
text, letters, numbers, labels, logo, watermark, pills, capsules, tablets, syringe, DNA helix, neon glow, lens flare, blue tint on whites, plastic sheen, CGI, 3D render, illustration, oversaturated, HDR, clutter, face, extra fingers, coloured liquid, vial labels, instrument screens
```

### HOME-MFG-04: Release

| Field | Value |
| --- | --- |
| Asset ID | HOME-MFG-04 |
| Asset name | Release |
| File name | `public/images/home/manufacturing/home-manufacturing-release.webp` |
| Website page | Home |
| Section | Manufacturing |
| Asset type | Image |
| Aspect ratio | 16:9 |
| Recommended resolution | 2560 x 1440 px |
| Visual direction | Finished, checked, ready to leave. |
| Focal point | Nearest drum at 65% across, 58% down |
| Usage | Full-width background, pinned chapter |
| Mobile variant | No, the right half is safe to crop to 4:5 |
| Attach | Nothing |
| At launch | Draft only. Replace with a real photograph before launch |
| Status | Pending |

Image generation prompt:

```text
Photorealistic editorial photograph for a pharmaceutical materials manufacturer, medium-format camera look. Cool, soft daylight of about 5600K coming from the left. Palette of clean neutral white, brushed steel grey and deep navy blue. Real surfaces with fine natural detail, restrained contrast, very light film grain. Sealed, plain white fibre drums with steel rings stand in one straight row on a clean grey floor beside a tall open dispatch door. Cool morning daylight pours in through the door from the left and lays long, even shadows across the floor. Beyond the door there is only soft, bright, featureless sky. Eye level, 35mm lens at f/8. The far wall is deep navy. Horizontal 16:9 composition with the left third darker and quiet for text. No text, letters, numbers, labels, logos or watermarks. No pills, capsules, syringes or DNA shapes. No glowing effects, no lens flare, no plastic sheen, no computer-generated look.
```

Negative prompt:

```text
text, letters, numbers, labels, logo, watermark, pills, capsules, tablets, syringe, DNA helix, neon glow, lens flare, blue tint on whites, plastic sheen, CGI, 3D render, illustration, oversaturated, HDR, clutter, truck branding, people, labels, forklift, clutter, sun disc
```

### HOME-GLANCE-01: The site by day

| Field | Value |
| --- | --- |
| Asset ID | HOME-GLANCE-01 |
| Asset name | The site by day |
| File name | `public/images/home/glance/home-facility-day.webp` |
| Website page | Home |
| Section | At a glance, light theme |
| Asset type | Image |
| Aspect ratio | 16:9 |
| Recommended resolution | 2560 x 1440 px |
| Visual direction | Confident and plain, like good industrial architecture. |
| Focal point | Process block at 72% across, 62% down |
| Usage | Full-width background |
| Mobile variant | No, centre-right crop works |
| Attach | Nothing |
| At launch | Draft only. Replace with a real photograph before launch |
| Status | Pending |

Image generation prompt:

```text
Photorealistic editorial photograph for a pharmaceutical materials manufacturer, medium-format camera look. Cool, soft daylight of about 5600K coming from the left. Palette of clean neutral white, brushed steel grey and deep navy blue. Real surfaces with fine natural detail, restrained contrast, very light film grain. A long, low contemporary pharmaceutical manufacturing building with a calm front of white metal panels, one recessed band of windows and a taller navy-clad process block at the right. The ground in front is plain pale paving with one low line of clipped grass. No signs anywhere. Seen square-on from across the forecourt at eye level with a 35mm lens at f/8, verticals perfectly straight. Clear, cool early-morning daylight from the left, with a pale, cloudless sky. Horizontal 16:9 composition with the sky across the upper half empty for large figures. No text, letters, numbers, labels, logos or watermarks. No pills, capsules, syringes or DNA shapes. No glowing effects, no lens flare, no plastic sheen, no computer-generated look.
```

Negative prompt:

```text
text, letters, numbers, labels, logo, watermark, pills, capsules, tablets, syringe, DNA helix, neon glow, lens flare, blue tint on whites, plastic sheen, CGI, 3D render, illustration, oversaturated, HDR, clutter, signs, flags, cars, people, chimneys with smoke, palm trees, skyscrapers
```

### HOME-GLANCE-02: The site by night

| Field | Value |
| --- | --- |
| Asset ID | HOME-GLANCE-02 |
| Asset name | The site by night |
| File name | `public/images/home/glance/home-facility-night.webp` |
| Website page | Home |
| Section | At a glance, dark theme |
| Asset type | Image |
| Aspect ratio | 16:9 |
| Recommended resolution | 2560 x 1440 px |
| Visual direction | The same place, still working. |
| Focal point | Process block at 72% across, 62% down |
| Usage | Full-width background, shown in the dark theme |
| Mobile variant | No, centre-right crop works |
| Attach | Your accepted HOME-GLANCE-01 |
| At launch | Draft only. Replace with a real photograph before launch |
| Status | Pending |

Image generation prompt:

```text
Use the attached reference image and keep its light, colours and materials. Photorealistic editorial photograph for a pharmaceutical materials manufacturer, medium-format camera look. Cool, soft daylight of about 5600K coming from the left. Palette of clean neutral white, brushed steel grey and deep navy blue. Real surfaces with fine natural detail, restrained contrast, very light film grain. A long, low contemporary pharmaceutical manufacturing building with a calm front of white metal panels, one recessed band of windows and a taller navy-clad process block at the right. The ground in front is plain pale paving with one low line of clipped grass. No signs anywhere. Seen square-on from across the forecourt at eye level with a 35mm lens at f/8, verticals perfectly straight. Exactly the same camera position and building as the reference image, now at late dusk. The sky is deep, even navy, hex 071726. The band of windows glows with soft, neutral white light and reflects faintly on the paving. Horizontal 16:9 composition with the sky across the upper half empty for large figures. No text, letters, numbers, labels, logos or watermarks. No pills, capsules, syringes or DNA shapes. No glowing effects, no lens flare, no plastic sheen, no computer-generated look.
```

Negative prompt:

```text
text, letters, numbers, labels, logo, watermark, pills, capsules, tablets, syringe, DNA helix, neon glow, lens flare, blue tint on whites, plastic sheen, CGI, 3D render, illustration, oversaturated, HDR, clutter, signs, flags, cars, people, stars, moon, orange street lights, light trails
```

### HOME-QUAL-01: The sample

| Field | Value |
| --- | --- |
| Asset ID | HOME-QUAL-01 |
| Asset name | The sample |
| File name | `public/images/home/quality/home-quality-laboratory.webp` |
| Website page | Home |
| Section | Quality |
| Asset type | Image |
| Aspect ratio | 3:2 |
| Recommended resolution | 2400 x 1600 px |
| Visual direction | Attention on one thing. |
| Focal point | Vial at 67% across, 55% down |
| Usage | Foreground, beside the chromatogram line |
| Mobile variant | No, the right half is safe to crop |
| Attach | Nothing |
| At launch | Illustration, may stay after launch |
| Status | Pending |

Image generation prompt:

```text
Photorealistic editorial photograph for a pharmaceutical materials manufacturer, medium-format camera look. Cool, soft daylight of about 5600K coming from the left. Palette of clean neutral white, brushed steel grey and deep navy blue. Real surfaces with fine natural detail, restrained contrast, very light film grain. One small, clear glass vial with a plain cap stands alone on a brushed steel laboratory bench, holding a few millimetres of clear liquid. Behind it, far out of focus, are the calm white shapes of a tidy analytical laboratory. Close-up at bench height, 100mm macro lens at f/2.8. Daylight from the left passes through the vial and throws a small, sharp line of light onto the steel to the right. Horizontal 3:2 composition with the left half soft and empty. No text, letters, numbers, labels, logos or watermarks. No pills, capsules, syringes or DNA shapes. No glowing effects, no lens flare, no plastic sheen, no computer-generated look.
```

Negative prompt:

```text
text, letters, numbers, labels, logo, watermark, pills, capsules, tablets, syringe, DNA helix, neon glow, lens flare, blue tint on whites, plastic sheen, CGI, 3D render, illustration, oversaturated, HDR, clutter, instrument screens, vial labels, coloured liquid, hands, second vial
```

### HOME-RND-01: Crystals, light open

| Field | Value |
| --- | --- |
| Asset ID | HOME-RND-01 |
| Asset name | Crystals, light open |
| File name | `public/images/home/innovation/home-innovation-crystals-open.webp` |
| Website page | Home |
| Section | R&D, polarised light |
| Asset type | Image |
| Aspect ratio | 1:1 |
| Recommended resolution | 2000 x 2000 px |
| Visual direction | Real microscopy, held to the brand colours. |
| Focal point | Even across the frame |
| Usage | Interactive image, first state |
| Mobile variant | No, square works on phones |
| Attach | Nothing |
| At launch | Illustration, may stay after launch |
| Status | Pending |

Image generation prompt:

```text
Photorealistic editorial photograph for a pharmaceutical materials manufacturer, medium-format camera look. Cool, soft daylight of about 5600K coming from the left. Palette of clean neutral white, brushed steel grey and deep navy blue. Real surfaces with fine natural detail, restrained contrast, very light film grain. Thin crystals of a pharmaceutical compound seen through a polarised light microscope, grown outward from several points as fine feathered fans that meet along straight borders and cover the whole frame. The crystals shine in a restrained range of pale ice blue, teal and white, with deep navy in the gaps. Perfectly flat focus, even light from below, very fine detail. Square 1:1 composition with an even pattern with no single centre. No text, letters, numbers, labels, logos or watermarks. No pills, capsules, syringes or DNA shapes. No glowing effects, no lens flare, no plastic sheen, no computer-generated look.
```

Negative prompt:

```text
text, letters, numbers, labels, logo, watermark, pills, capsules, tablets, syringe, DNA helix, neon glow, lens flare, blue tint on whites, plastic sheen, CGI, 3D render, illustration, oversaturated, HDR, clutter, rainbow colours, red, orange, pink, purple, snowflakes, frost on glass, circular vignette, scale bar
```

### HOME-RND-02: Crystals, light crossed

| Field | Value |
| --- | --- |
| Asset ID | HOME-RND-02 |
| Asset name | Crystals, light crossed |
| File name | `public/images/home/innovation/home-innovation-crystals-crossed.webp` |
| Website page | Home |
| Section | R&D, polarised light |
| Asset type | Image |
| Aspect ratio | 1:1 |
| Recommended resolution | 2000 x 2000 px |
| Visual direction | Must line up with HOME-RND-01 to the pixel. Use image editing, not a new generation. |
| Focal point | Even across the frame |
| Usage | Interactive image, second state |
| Mobile variant | No, square works on phones |
| Attach | Your accepted HOME-RND-01 |
| At launch | Illustration, may stay after launch |
| Status | Pending |

Image generation prompt:

```text
Use the attached reference image and keep its light, colours and materials. Photorealistic editorial photograph for a pharmaceutical materials manufacturer, medium-format camera look. Cool, soft daylight of about 5600K coming from the left. Palette of clean neutral white, brushed steel grey and deep navy blue. Real surfaces with fine natural detail, restrained contrast, very light film grain. Thin crystals of a pharmaceutical compound seen through a polarised light microscope, grown outward from several points as fine feathered fans that meet along straight borders and cover the whole frame. This is exactly the same crystal pattern, position and scale as the reference image, with the polariser turned: the fans that were bright are now almost black navy, and the fans that were dark now shine pale ice blue and teal. Perfectly flat focus, even light from below, very fine detail. Square 1:1 composition with an even pattern with no single centre. No text, letters, numbers, labels, logos or watermarks. No pills, capsules, syringes or DNA shapes. No glowing effects, no lens flare, no plastic sheen, no computer-generated look.
```

Negative prompt:

```text
text, letters, numbers, labels, logo, watermark, pills, capsules, tablets, syringe, DNA helix, neon glow, lens flare, blue tint on whites, plastic sheen, CGI, 3D render, illustration, oversaturated, HDR, clutter, changed pattern, moved crystals, rainbow colours, red, orange, pink, purple, scale bar
```

### HOME-RND-03: The bench

| Field | Value |
| --- | --- |
| Asset ID | HOME-RND-03 |
| Asset name | The bench |
| File name | `public/images/home/innovation/home-innovation-bench.webp` |
| Website page | Home |
| Section | R&D |
| Asset type | Image |
| Aspect ratio | 4:5 |
| Recommended resolution | 2000 x 2500 px |
| Visual direction | The instant something becomes solid. |
| Focal point | Crystal cloud, centre, 58% down |
| Usage | Foreground, offset from text |
| Mobile variant | No, the tall crop works on phones |
| Attach | Nothing |
| At launch | Illustration, may stay after launch |
| Status | Pending |

Image generation prompt:

```text
Photorealistic editorial photograph for a pharmaceutical materials manufacturer, medium-format camera look. Cool, soft daylight of about 5600K coming from the left. Palette of clean neutral white, brushed steel grey and deep navy blue. Real surfaces with fine natural detail, restrained contrast, very light film grain. A small jacketed glass laboratory reactor on a slim steel stand, with a steel stirrer turning in a clear liquid in which a fine cloud of white crystals is just forming. The bench is pale and tidy, and the wall behind is deep navy and out of focus. Seen at the height of the vessel with an 85mm lens at f/3.5. Daylight from the left catches the glass edges and the suspended crystals. Vertical 4:5 composition with the upper third plain navy. No text, letters, numbers, labels, logos or watermarks. No pills, capsules, syringes or DNA shapes. No glowing effects, no lens flare, no plastic sheen, no computer-generated look.
```

Negative prompt:

```text
text, letters, numbers, labels, logo, watermark, pills, capsules, tablets, syringe, DNA helix, neon glow, lens flare, blue tint on whites, plastic sheen, CGI, 3D render, illustration, oversaturated, HDR, clutter, coloured liquid, bubbles, smoke, people, screens, tangled tubing, measuring marks
```

### HOME-SUS-01: Still water

| Field | Value |
| --- | --- |
| Asset ID | HOME-SUS-01 |
| Asset name | Still water |
| File name | `public/images/home/sustainability/home-sustainability-water.webp` |
| Website page | Home |
| Section | Sustainability |
| Asset type | Image |
| Aspect ratio | 16:9 |
| Recommended resolution | 2560 x 1440 px |
| Visual direction | Restraint. No green cliches. |
| Focal point | Rings at 70% across, 55% down |
| Usage | Full-width background |
| Mobile variant | No, the right half is safe to crop |
| Attach | Nothing |
| At launch | Draft only. Replace with a real photograph before launch |
| Status | Pending |

Image generation prompt:

```text
Photorealistic editorial photograph for a pharmaceutical materials manufacturer, medium-format camera look. Cool, soft daylight of about 5600K coming from the left. Palette of clean neutral white, brushed steel grey and deep navy blue. Real surfaces with fine natural detail, restrained contrast, very light film grain. A perfectly still surface of clean, clear water in a wide concrete treatment basin, seen from just above the waterline. One single drop has just landed on the right, sending three thin, perfect rings outward. The far edge of the basin is a straight, pale line, and the background is soft green foliage far out of focus. 85mm lens at f/4. Even daylight from the left, reflections in cool white and muted green. Horizontal 16:9 composition with the left half smooth water for text. No text, letters, numbers, labels, logos or watermarks. No pills, capsules, syringes or DNA shapes. No glowing effects, no lens flare, no plastic sheen, no computer-generated look.
```

Negative prompt:

```text
text, letters, numbers, labels, logo, watermark, pills, capsules, tablets, syringe, DNA helix, neon glow, lens flare, blue tint on whites, plastic sheen, CGI, 3D render, illustration, oversaturated, HDR, clutter, leaves in hands, globe, sprouting plant, recycling symbol, foam, pipes discharging, wildlife
```

### HOME-INS-01: Reading a certificate

| Field | Value |
| --- | --- |
| Asset ID | HOME-INS-01 |
| Asset name | Reading a certificate |
| File name | `public/images/home/insights/home-insight-01.webp` |
| Website page | Home |
| Section | Insights |
| Asset type | Image |
| Aspect ratio | 3:2 |
| Recommended resolution | 2400 x 1600 px |
| Visual direction | Graphic and quiet. |
| Focal point | Paper corner at 40% across |
| Usage | Thumbnail and article header |
| Mobile variant | No, centre crop works |
| Attach | Nothing |
| At launch | Illustration, may stay after launch |
| Status | Pending |

Image generation prompt:

```text
Photorealistic editorial photograph for a pharmaceutical materials manufacturer, medium-format camera look. Cool, soft daylight of about 5600K coming from the left. Palette of clean neutral white, brushed steel grey and deep navy blue. Real surfaces with fine natural detail, restrained contrast, very light film grain. A neat stack of blank white paper sheets held by one plain steel clip lies on a deep navy desk, with a steel ruler placed exactly along its edge. The top sheet is completely empty. Seen from directly above with a 50mm lens at f/8. Daylight from the left throws a thin shadow along the paper edge. Horizontal 3:2 composition with the right third empty navy. No text, letters, numbers, labels, logos or watermarks. No pills, capsules, syringes or DNA shapes. No glowing effects, no lens flare, no plastic sheen, no computer-generated look.
```

Negative prompt:

```text
text, letters, numbers, labels, logo, watermark, pills, capsules, tablets, syringe, DNA helix, neon glow, lens flare, blue tint on whites, plastic sheen, CGI, 3D render, illustration, oversaturated, HDR, clutter, printed text, handwriting, signature, stamp, coffee cup, laptop, pen brand
```

### HOME-INS-02: The file

| Field | Value |
| --- | --- |
| Asset ID | HOME-INS-02 |
| Asset name | The file |
| File name | `public/images/home/insights/home-insight-02.webp` |
| Website page | Home |
| Section | Insights |
| Asset type | Image |
| Aspect ratio | 3:2 |
| Recommended resolution | 2400 x 1600 px |
| Visual direction | Order, with one thing chosen. |
| Focal point | Pulled box at 58% across |
| Usage | Thumbnail and article header |
| Mobile variant | No, centre crop works |
| Attach | Nothing |
| At launch | Illustration, may stay after launch |
| Status | Pending |

Image generation prompt:

```text
Photorealistic editorial photograph for a pharmaceutical materials manufacturer, medium-format camera look. Cool, soft daylight of about 5600K coming from the left. Palette of clean neutral white, brushed steel grey and deep navy blue. Real surfaces with fine natural detail, restrained contrast, very light film grain. A single deep navy archive box with a plain steel label holder, empty of any label, is pulled halfway out from a long shelf of identical navy boxes. Straight-on view with a 50mm lens at f/5.6. Daylight from the left picks out the one box that breaks the line. Horizontal 3:2 composition with even rhythm of boxes on both sides. No text, letters, numbers, labels, logos or watermarks. No pills, capsules, syringes or DNA shapes. No glowing effects, no lens flare, no plastic sheen, no computer-generated look.
```

Negative prompt:

```text
text, letters, numbers, labels, logo, watermark, pills, capsules, tablets, syringe, DNA helix, neon glow, lens flare, blue tint on whites, plastic sheen, CGI, 3D render, illustration, oversaturated, HDR, clutter, text on boxes, books, dust, people, old library, warm wood
```

### HOME-INS-03: Three grades

| Field | Value |
| --- | --- |
| Asset ID | HOME-INS-03 |
| Asset name | Three grades |
| File name | `public/images/home/insights/home-insight-03.webp` |
| Website page | Home |
| Section | Insights |
| Asset type | Image |
| Aspect ratio | 3:2 |
| Recommended resolution | 2400 x 1600 px |
| Visual direction | A comparison anyone can read. |
| Focal point | Middle heap, centre |
| Usage | Thumbnail and article header |
| Mobile variant | No, centre crop works |
| Attach | Nothing |
| At launch | Illustration, may stay after launch |
| Status | Pending |

Image generation prompt:

```text
Photorealistic editorial photograph for a pharmaceutical materials manufacturer, medium-format camera look. Cool, soft daylight of about 5600K coming from the left. Palette of clean neutral white, brushed steel grey and deep navy blue. Real surfaces with fine natural detail, restrained contrast, very light film grain. Three small, equal heaps of white material stand in a straight row on a deep navy surface: the first a very fine powder, the second a medium grain, the third coarse granules. Seen from above at about 45 degrees with a 90mm lens at f/8. Low daylight from the left shows the change in texture from one heap to the next. Horizontal 3:2 composition with equal empty navy around each heap. No text, letters, numbers, labels, logos or watermarks. No pills, capsules, syringes or DNA shapes. No glowing effects, no lens flare, no plastic sheen, no computer-generated look.
```

Negative prompt:

```text
text, letters, numbers, labels, logo, watermark, pills, capsules, tablets, syringe, DNA helix, neon glow, lens flare, blue tint on whites, plastic sheen, CGI, 3D render, illustration, oversaturated, HDR, clutter, containers, spoons, hands, salt shaker, food
```

### HOME-SHARE-01: Share card background

| Field | Value |
| --- | --- |
| Asset ID | HOME-SHARE-01 |
| Asset name | Share card background |
| File name | `public/images/home/share/home-share-plate.webp` |
| Website page | Home |
| Section | Link previews in chat and social apps |
| Asset type | Image |
| Aspect ratio | 1.91:1 |
| Recommended resolution | 2400 x 1256 px |
| Visual direction | The hero in one small picture. |
| Focal point | Peak at 74% across, 62% down |
| Usage | Background for the 1200 x 630 share image |
| Mobile variant | No |
| Attach | Your accepted HOME-HERO-01 |
| At launch | Illustration, may stay after launch |
| Status | Pending |

Image generation prompt:

```text
Use the attached reference image and keep its light, colours and materials. Photorealistic editorial photograph for a pharmaceutical materials manufacturer, medium-format camera look. Cool, soft daylight of about 5600K coming from the left. Palette of clean neutral white, brushed steel grey and deep navy blue. Real surfaces with fine natural detail, restrained contrast, very light film grain. A single sharp ridge of fine white pharmaceutical powder, photographed at macro scale so it looks like a snow-covered mountain, runs along the bottom third of the frame and peaks on the right. Behind it is a deep, even navy backdrop, hex 0C2843. Low side light from the left, 100mm macro lens at f/11, sharp from front to back. Wide horizontal 1.91:1 composition with the upper left two thirds empty navy, because the real logo is added there afterwards. No text, letters, numbers, labels, logos or watermarks. No pills, capsules, syringes or DNA shapes. No glowing effects, no lens flare, no plastic sheen, no computer-generated look.
```

Negative prompt:

```text
text, letters, numbers, labels, logo, watermark, pills, capsules, tablets, syringe, DNA helix, neon glow, lens flare, blue tint on whites, plastic sheen, CGI, 3D render, illustration, oversaturated, HDR, clutter, clouds, stars, trees, people, container
```

## 12. Wave 2: other pages

**Use [remaining-image-prompts.md](remaining-image-prompts.md) instead of this section.** It has the 27 pictures the finished pages need, in their real shapes. The prompts below were written before those pages existed.

### About Us

#### ABOUT-01: About header

| Field | Value |
| --- | --- |
| Asset ID | ABOUT-01 |
| Asset name | About header |
| File name | `public/images/about/about-hero.webp` |
| Website page | About Us |
| Section | Page header |
| Asset type | Image |
| Aspect ratio | 16:9 |
| Recommended resolution | 2560 x 1440 px |
| Visual direction | A simple human mark on a precise material. |
| Focal point | Line crossing at 66% across |
| Usage | Background |
| Mobile variant | No, right half crop works |
| Attach | Nothing |
| At launch | Illustration, may stay after launch |
| Status | Pending |

Image generation prompt:

```text
Photorealistic editorial photograph for a pharmaceutical materials manufacturer, medium-format camera look. Cool, soft daylight of about 5600K coming from the left. Palette of clean neutral white, brushed steel grey and deep navy blue. Real surfaces with fine natural detail, restrained contrast, very light film grain. A shallow, square steel tray filled with perfectly levelled white powder. A single straight line has been drawn across the powder with a fingertip from left to right, leaving two small clean ridges. Deep navy bench around the tray. Seen from above at about 50 degrees with a 70mm lens at f/8. Low daylight from the left fills the drawn line with soft shadow. Horizontal 16:9 composition with the left half quiet and darker for a page title. No text, letters, numbers, labels, logos or watermarks. No pills, capsules, syringes or DNA shapes. No glowing effects, no lens flare, no plastic sheen, no computer-generated look.
```

Negative prompt:

```text
text, letters, numbers, labels, logo, watermark, pills, capsules, tablets, syringe, DNA helix, neon glow, lens flare, blue tint on whites, plastic sheen, CGI, 3D render, illustration, oversaturated, HDR, clutter, hands, writing, symbols, sand garden stones
```

#### ABOUT-02: What we work with

| Field | Value |
| --- | --- |
| Asset ID | ABOUT-02 |
| Asset name | What we work with |
| File name | `public/images/about/about-material-detail.webp` |
| Website page | About Us |
| Section | Company overview |
| Asset type | Image |
| Aspect ratio | 4:5 |
| Recommended resolution | 2000 x 2500 px |
| Visual direction | Time and patience, without an hourglass cliche. |
| Focal point | Stream, centre |
| Usage | Foreground, beside text |
| Mobile variant | No |
| Attach | Nothing |
| At launch | Illustration, may stay after launch |
| Status | Pending |

Image generation prompt:

```text
Photorealistic editorial photograph for a pharmaceutical materials manufacturer, medium-format camera look. Cool, soft daylight of about 5600K coming from the left. Palette of clean neutral white, brushed steel grey and deep navy blue. Real surfaces with fine natural detail, restrained contrast, very light film grain. A clear glass laboratory funnel in a slim steel ring, with a thin, steady stream of white powder falling from its stem onto a small cone below. The background is plain deep navy. Seen at the height of the falling stream with a 100mm macro lens at f/4. Daylight from the left makes the stream stand out as one bright vertical line. Vertical 4:5 composition with empty navy on both sides. No text, letters, numbers, labels, logos or watermarks. No pills, capsules, syringes or DNA shapes. No glowing effects, no lens flare, no plastic sheen, no computer-generated look.
```

Negative prompt:

```text
text, letters, numbers, labels, logo, watermark, pills, capsules, tablets, syringe, DNA helix, neon glow, lens flare, blue tint on whites, plastic sheen, CGI, 3D render, illustration, oversaturated, HDR, clutter, hands, hourglass, coloured powder, dust cloud
```

#### ABOUT-03: Vision and mission

| Field | Value |
| --- | --- |
| Asset ID | ABOUT-03 |
| Asset name | Vision and mission |
| File name | `public/images/about/about-vision.webp` |
| Website page | About Us |
| Section | Vision and mission |
| Asset type | Image |
| Aspect ratio | 16:9 |
| Recommended resolution | 2560 x 1440 px |
| Visual direction | Clear direction. |
| Focal point | Window at the far end, centre |
| Usage | Full-width background |
| Mobile variant | No, centre crop works |
| Attach | Nothing |
| At launch | Draft only. Replace with a real photograph before launch |
| Status | Pending |

Image generation prompt:

```text
Photorealistic editorial photograph for a pharmaceutical materials manufacturer, medium-format camera look. Cool, soft daylight of about 5600K coming from the left. Palette of clean neutral white, brushed steel grey and deep navy blue. Real surfaces with fine natural detail, restrained contrast, very light film grain. A long, empty laboratory corridor with white walls, a seamless pale floor and one full-height window at the far end that floods it with soft daylight. The view is exactly centred with perfect symmetry. 35mm lens at f/8. A thin deep navy line runs along both walls at waist height. Horizontal 16:9 composition with the centre bright and open. No text, letters, numbers, labels, logos or watermarks. No pills, capsules, syringes or DNA shapes. No glowing effects, no lens flare, no plastic sheen, no computer-generated look.
```

Negative prompt:

```text
text, letters, numbers, labels, logo, watermark, pills, capsules, tablets, syringe, DNA helix, neon glow, lens flare, blue tint on whites, plastic sheen, CGI, 3D render, illustration, oversaturated, HDR, clutter, people, doors with signs, trolleys, exit signs, clutter
```

### Manufacturing

#### MFG-01: Manufacturing header

| Field | Value |
| --- | --- |
| Asset ID | MFG-01 |
| Asset name | Manufacturing header |
| File name | `public/images/manufacturing/manufacturing-hero.webp` |
| Website page | Manufacturing |
| Section | Page header |
| Asset type | Image |
| Aspect ratio | 16:9 |
| Recommended resolution | 2560 x 1440 px |
| Visual direction | Industrial cathedral. |
| Focal point | Vanishing point, centre |
| Usage | Background, page header |
| Mobile variant | Yes, regenerate at 9:16 as manufacturing-hero-tall.webp if the crop feels tight |
| Attach | Nothing |
| At launch | Draft only. Replace with a real photograph before launch |
| Status | Pending |

Image generation prompt:

```text
Photorealistic editorial photograph for a pharmaceutical materials manufacturer, medium-format camera look. Cool, soft daylight of about 5600K coming from the left. Palette of clean neutral white, brushed steel grey and deep navy blue. Real surfaces with fine natural detail, restrained contrast, very light film grain. A long process hall with two parallel rows of large polished stainless steel vessels that recede to a bright window at the far end. The floor is seamless pale grey and reflects the vessels softly. Overhead pipework runs in straight, orderly lines. Centred one-point perspective at eye level, 28mm lens at f/8. Cool daylight from the left through high windows. Horizontal 16:9 composition with the lower centre floor open and calm. No text, letters, numbers, labels, logos or watermarks. No pills, capsules, syringes or DNA shapes. No glowing effects, no lens flare, no plastic sheen, no computer-generated look.
```

Negative prompt:

```text
text, letters, numbers, labels, logo, watermark, pills, capsules, tablets, syringe, DNA helix, neon glow, lens flare, blue tint on whites, plastic sheen, CGI, 3D render, illustration, oversaturated, HDR, clutter, people, steam, warning signs, screens, rust, impossible pipes
```

#### MFG-02: Reaction

| Field | Value |
| --- | --- |
| Asset ID | MFG-02 |
| Asset name | Reaction |
| File name | `public/images/manufacturing/manufacturing-reaction.webp` |
| Website page | Manufacturing |
| Section | Process, reaction |
| Asset type | Image |
| Aspect ratio | 3:2 |
| Recommended resolution | 2400 x 1600 px |
| Visual direction | Controlled energy. |
| Focal point | Vortex, centre-right |
| Usage | Foreground, process step |
| Mobile variant | No, centre crop works |
| Attach | Nothing |
| At launch | Draft only. Replace with a real photograph before launch |
| Status | Pending |

Image generation prompt:

```text
Photorealistic editorial photograph for a pharmaceutical materials manufacturer, medium-format camera look. Cool, soft daylight of about 5600K coming from the left. Palette of clean neutral white, brushed steel grey and deep navy blue. Real surfaces with fine natural detail, restrained contrast, very light film grain. The round sight glass of a stainless steel reactor, seen close up, with a clear liquid turning in a smooth, deep vortex behind it. The steel flange and its even ring of bolts fill the edges of the frame. Straight-on view with an 85mm lens at f/5.6. Cool light glows softly from inside the vessel and daylight falls on the steel from the left. Horizontal 3:2 composition with an uncluttered left third. No text, letters, numbers, labels, logos or watermarks. No pills, capsules, syringes or DNA shapes. No glowing effects, no lens flare, no plastic sheen, no computer-generated look.
```

Negative prompt:

```text
text, letters, numbers, labels, logo, watermark, pills, capsules, tablets, syringe, DNA helix, neon glow, lens flare, blue tint on whites, plastic sheen, CGI, 3D render, illustration, oversaturated, HDR, clutter, coloured liquid, foam, explosion, gauges with numbers
```

#### MFG-03: Separation

| Field | Value |
| --- | --- |
| Asset ID | MFG-03 |
| Asset name | Separation |
| File name | `public/images/manufacturing/manufacturing-separation.webp` |
| Website page | Manufacturing |
| Section | Process, separation |
| Asset type | Image |
| Aspect ratio | 3:2 |
| Recommended resolution | 2400 x 1600 px |
| Visual direction | Solid from liquid. |
| Focal point | Cut wedge at 62% across |
| Usage | Foreground, process step |
| Mobile variant | No, centre crop works |
| Attach | Nothing |
| At launch | Draft only. Replace with a real photograph before launch |
| Status | Pending |

Image generation prompt:

```text
Photorealistic editorial photograph for a pharmaceutical materials manufacturer, medium-format camera look. Cool, soft daylight of about 5600K coming from the left. Palette of clean neutral white, brushed steel grey and deep navy blue. Real surfaces with fine natural detail, restrained contrast, very light film grain. A thick, smooth cake of damp white crystals lies on a round stainless steel filter plate, with one clean wedge cut out to show its dense, even section. The vessel wall curves behind it. Seen from above at about 40 degrees with a 60mm lens at f/5.6. Daylight from the left gives the wet surface a soft sheen. Horizontal 3:2 composition with an uncluttered left third. No text, letters, numbers, labels, logos or watermarks. No pills, capsules, syringes or DNA shapes. No glowing effects, no lens flare, no plastic sheen, no computer-generated look.
```

Negative prompt:

```text
text, letters, numbers, labels, logo, watermark, pills, capsules, tablets, syringe, DNA helix, neon glow, lens flare, blue tint on whites, plastic sheen, CGI, 3D render, illustration, oversaturated, HDR, clutter, cheese, cake decoration, hands, knife, coloured material
```

#### MFG-04: Drying

| Field | Value |
| --- | --- |
| Asset ID | MFG-04 |
| Asset name | Drying |
| File name | `public/images/manufacturing/manufacturing-drying.webp` |
| Website page | Manufacturing |
| Section | Process, drying |
| Asset type | Image |
| Aspect ratio | 3:2 |
| Recommended resolution | 2400 x 1600 px |
| Visual direction | Rhythm and patience. |
| Focal point | Third tray edge at 60% across |
| Usage | Foreground, process step |
| Mobile variant | No, centre crop works |
| Attach | Nothing |
| At launch | Draft only. Replace with a real photograph before launch |
| Status | Pending |

Image generation prompt:

```text
Photorealistic editorial photograph for a pharmaceutical materials manufacturer, medium-format camera look. Cool, soft daylight of about 5600K coming from the left. Palette of clean neutral white, brushed steel grey and deep navy blue. Real surfaces with fine natural detail, restrained contrast, very light film grain. Stacked, evenly spaced stainless steel trays of white powder sit inside an open drying cabinet, each tray level and full. The view looks along the trays so their edges form clean parallel lines. 50mm lens at f/4, focus on the third tray. Daylight from the left, deep navy shadow inside the cabinet. Horizontal 3:2 composition with an uncluttered left third. No text, letters, numbers, labels, logos or watermarks. No pills, capsules, syringes or DNA shapes. No glowing effects, no lens flare, no plastic sheen, no computer-generated look.
```

Negative prompt:

```text
text, letters, numbers, labels, logo, watermark, pills, capsules, tablets, syringe, DNA helix, neon glow, lens flare, blue tint on whites, plastic sheen, CGI, 3D render, illustration, oversaturated, HDR, clutter, oven, bread, people, control panel with numbers, heat glow
```

#### MFG-05: Milling and sizing

| Field | Value |
| --- | --- |
| Asset ID | MFG-05 |
| Asset name | Milling and sizing |
| File name | `public/images/manufacturing/manufacturing-sizing.webp` |
| Website page | Manufacturing |
| Section | Process, milling and sizing |
| Asset type | Image |
| Aspect ratio | 3:2 |
| Recommended resolution | 2400 x 1600 px |
| Visual direction | One size, every time. |
| Focal point | Mesh edge at 60% across |
| Usage | Foreground, process step |
| Mobile variant | No, centre crop works |
| Attach | Nothing |
| At launch | Illustration, may stay after launch |
| Status | Pending |

Image generation prompt:

```text
Photorealistic editorial photograph for a pharmaceutical materials manufacturer, medium-format camera look. Cool, soft daylight of about 5600K coming from the left. Palette of clean neutral white, brushed steel grey and deep navy blue. Real surfaces with fine natural detail, restrained contrast, very light film grain. Fine white powder falls evenly through a round stainless steel sieve, forming a soft, uniform curtain below the mesh against a deep navy background. The sieve rim is sharp and the powder is frozen in mid-fall. Seen slightly from below with a 100mm lens at f/5.6 and a very fast shutter. Daylight from the left. Horizontal 3:2 composition with an uncluttered left third. No text, letters, numbers, labels, logos or watermarks. No pills, capsules, syringes or DNA shapes. No glowing effects, no lens flare, no plastic sheen, no computer-generated look.
```

Negative prompt:

```text
text, letters, numbers, labels, logo, watermark, pills, capsules, tablets, syringe, DNA helix, neon glow, lens flare, blue tint on whites, plastic sheen, CGI, 3D render, illustration, oversaturated, HDR, clutter, flour, baking, hands, kitchen, dust storm
```

#### MFG-06: Packing

| Field | Value |
| --- | --- |
| Asset ID | MFG-06 |
| Asset name | Packing |
| File name | `public/images/manufacturing/manufacturing-packing.webp` |
| Website page | Manufacturing |
| Section | Process, packing |
| Asset type | Image |
| Aspect ratio | 3:2 |
| Recommended resolution | 2400 x 1600 px |
| Visual direction | The last careful touch. |
| Focal point | Hands at 62% across |
| Usage | Foreground, process step |
| Mobile variant | No, centre crop works |
| Attach | Nothing |
| At launch | Draft only. Replace with a real photograph before launch |
| Status | Pending |

Image generation prompt:

```text
Photorealistic editorial photograph for a pharmaceutical materials manufacturer, medium-format camera look. Cool, soft daylight of about 5600K coming from the left. Palette of clean neutral white, brushed steel grey and deep navy blue. Real surfaces with fine natural detail, restrained contrast, very light film grain. Two gloved hands in white cleanroom sleeves press the steel closing ring onto a plain, unmarked white fibre drum. Only the forearms and hands are visible. The room behind is white and deep navy, out of focus. Eye level with the drum lid, 50mm lens at f/3.5. Daylight from the left. Horizontal 3:2 composition with an uncluttered left third. No text, letters, numbers, labels, logos or watermarks. No pills, capsules, syringes or DNA shapes. No glowing effects, no lens flare, no plastic sheen, no computer-generated look.
```

Negative prompt:

```text
text, letters, numbers, labels, logo, watermark, pills, capsules, tablets, syringe, DNA helix, neon glow, lens flare, blue tint on whites, plastic sheen, CGI, 3D render, illustration, oversaturated, HDR, clutter, face, extra fingers, labels, tape with print, cardboard boxes
```

### Infrastructure & Facilities

#### INFRA-01: Facilities header

| Field | Value |
| --- | --- |
| Asset ID | INFRA-01 |
| Asset name | Facilities header |
| File name | `public/images/infrastructure/infrastructure-hero.webp` |
| Website page | Infrastructure & Facilities |
| Section | Page header |
| Asset type | Image |
| Aspect ratio | 16:9 |
| Recommended resolution | 2560 x 1440 px |
| Visual direction | Architecture as proof of seriousness. |
| Focal point | Building corner at 66% across |
| Usage | Background, page header |
| Mobile variant | Yes, regenerate at 9:16 as infrastructure-hero-tall.webp if the crop feels tight |
| Attach | Nothing |
| At launch | Draft only. Replace with a real photograph before launch |
| Status | Pending |

Image generation prompt:

```text
Photorealistic editorial photograph for a pharmaceutical materials manufacturer, medium-format camera look. Cool, soft daylight of about 5600K coming from the left. Palette of clean neutral white, brushed steel grey and deep navy blue. Real surfaces with fine natural detail, restrained contrast, very light film grain. The corner of a contemporary pharmaceutical building seen from low on the pale forecourt, with white metal panels meeting a deep navy process tower against a clear, pale sky. The panel joints form a precise grid. 24mm lens at f/8 with verticals corrected. Crisp early daylight from the left puts one face in light and one in cool shadow. Horizontal 16:9 composition with the left half quiet and darker for a page title. No text, letters, numbers, labels, logos or watermarks. No pills, capsules, syringes or DNA shapes. No glowing effects, no lens flare, no plastic sheen, no computer-generated look.
```

Negative prompt:

```text
text, letters, numbers, labels, logo, watermark, pills, capsules, tablets, syringe, DNA helix, neon glow, lens flare, blue tint on whites, plastic sheen, CGI, 3D render, illustration, oversaturated, HDR, clutter, signs, flags, cars, people, smoke, glass skyscraper
```

#### INFRA-02: Clean corridor

| Field | Value |
| --- | --- |
| Asset ID | INFRA-02 |
| Asset name | Clean corridor |
| File name | `public/images/infrastructure/infrastructure-clean-corridor.webp` |
| Website page | Infrastructure & Facilities |
| Section | Clean areas |
| Asset type | Image |
| Aspect ratio | 3:2 |
| Recommended resolution | 2400 x 1600 px |
| Visual direction | Controlled calm. |
| Focal point | Figure at 52% across, small |
| Usage | Foreground image |
| Mobile variant | No, centre crop works |
| Attach | Nothing |
| At launch | Draft only. Replace with a real photograph before launch |
| Status | Pending |

Image generation prompt:

```text
Photorealistic editorial photograph for a pharmaceutical materials manufacturer, medium-format camera look. Cool, soft daylight of about 5600K coming from the left. Palette of clean neutral white, brushed steel grey and deep navy blue. Real surfaces with fine natural detail, restrained contrast, very light film grain. A spotless cleanroom corridor with curved wall-to-floor joints, flush white panels, a row of flush windows on the right and even ceiling light. One person in a full white cleanroom suit walks away from the camera in the far distance, slightly blurred. Centred view at eye level, 35mm lens at f/5.6. Neutral white light with a trace of navy in the glass. Horizontal 3:2 composition with open floor in the foreground. No text, letters, numbers, labels, logos or watermarks. No pills, capsules, syringes or DNA shapes. No glowing effects, no lens flare, no plastic sheen, no computer-generated look.
```

Negative prompt:

```text
text, letters, numbers, labels, logo, watermark, pills, capsules, tablets, syringe, DNA helix, neon glow, lens flare, blue tint on whites, plastic sheen, CGI, 3D render, illustration, oversaturated, HDR, clutter, visible face, signs, trolleys, dirt, blue glow
```

#### INFRA-03: Water and utilities

| Field | Value |
| --- | --- |
| Asset ID | INFRA-03 |
| Asset name | Water and utilities |
| File name | `public/images/infrastructure/infrastructure-utilities.webp` |
| Website page | Infrastructure & Facilities |
| Section | Utilities |
| Asset type | Image |
| Aspect ratio | 3:2 |
| Recommended resolution | 2400 x 1600 px |
| Visual direction | Engineering drawn in steel. |
| Focal point | Column at 64% across |
| Usage | Foreground image |
| Mobile variant | No, centre crop works |
| Attach | Nothing |
| At launch | Draft only. Replace with a real photograph before launch |
| Status | Pending |

Image generation prompt:

```text
Photorealistic editorial photograph for a pharmaceutical materials manufacturer, medium-format camera look. Cool, soft daylight of about 5600K coming from the left. Palette of clean neutral white, brushed steel grey and deep navy blue. Real surfaces with fine natural detail, restrained contrast, very light film grain. A purified-water system of slim polished stainless steel pipes, valves and a tall column, arranged in exact parallel lines on a white wall. Straight-on view with a 50mm lens at f/8, everything in focus. Daylight from the left gives each pipe one bright line and one soft shadow. Horizontal 3:2 composition with an uncluttered left third. No text, letters, numbers, labels, logos or watermarks. No pills, capsules, syringes or DNA shapes. No glowing effects, no lens flare, no plastic sheen, no computer-generated look.
```

Negative prompt:

```text
text, letters, numbers, labels, logo, watermark, pills, capsules, tablets, syringe, DNA helix, neon glow, lens flare, blue tint on whites, plastic sheen, CGI, 3D render, illustration, oversaturated, HDR, clutter, gauges with numbers, coloured pipes, signs, leaks, impossible pipes
```

#### INFRA-04: Warehouse

| Field | Value |
| --- | --- |
| Asset ID | INFRA-04 |
| Asset name | Warehouse |
| File name | `public/images/infrastructure/infrastructure-warehouse.webp` |
| Website page | Infrastructure & Facilities |
| Section | Storage |
| Asset type | Image |
| Aspect ratio | 3:2 |
| Recommended resolution | 2400 x 1600 px |
| Visual direction | Depth and order. |
| Focal point | Far doorway, centre |
| Usage | Foreground image |
| Mobile variant | No, centre crop works |
| Attach | Nothing |
| At launch | Draft only. Replace with a real photograph before launch |
| Status | Pending |

Image generation prompt:

```text
Photorealistic editorial photograph for a pharmaceutical materials manufacturer, medium-format camera look. Cool, soft daylight of about 5600K coming from the left. Palette of clean neutral white, brushed steel grey and deep navy blue. Real surfaces with fine natural detail, restrained contrast, very light film grain. A tall, narrow warehouse aisle between high steel racks filled with identical plain white fibre drums, receding to a bright doorway. The floor is clean pale grey. Centred view at eye level, 28mm lens at f/8. Cool, even light from above and daylight from the far door. Horizontal 3:2 composition with a clear floor in the foreground. No text, letters, numbers, labels, logos or watermarks. No pills, capsules, syringes or DNA shapes. No glowing effects, no lens flare, no plastic sheen, no computer-generated look.
```

Negative prompt:

```text
text, letters, numbers, labels, logo, watermark, pills, capsules, tablets, syringe, DNA helix, neon glow, lens flare, blue tint on whites, plastic sheen, CGI, 3D render, illustration, oversaturated, HDR, clutter, labels, forklift, people, cardboard with print, clutter
```

### Products

#### PROD-01: Products header

| Field | Value |
| --- | --- |
| Asset ID | PROD-01 |
| Asset name | Products header |
| File name | `public/images/products/products-hero.webp` |
| Website page | Products |
| Section | Page header |
| Asset type | Image |
| Aspect ratio | 16:9 |
| Recommended resolution | 2560 x 1440 px |
| Visual direction | The whole range at a glance. |
| Focal point | Row across the lower half |
| Usage | Background, page header |
| Mobile variant | No, the row can scroll out of a centre crop |
| Attach | Nothing |
| At launch | Illustration, may stay after launch |
| Status | Pending |

Image generation prompt:

```text
Photorealistic editorial photograph for a pharmaceutical materials manufacturer, medium-format camera look. Cool, soft daylight of about 5600K coming from the left. Palette of clean neutral white, brushed steel grey and deep navy blue. Real surfaces with fine natural detail, restrained contrast, very light film grain. Five small, separate samples stand in a straight, evenly spaced row on a deep navy surface: a fine white powder, off-white granules, pale straw-coloured crystals, a small dish of clear liquid and pale porous flakes. Seen from above at about 35 degrees with a 70mm lens at f/8. Low daylight from the left gives each sample one shadow of equal length. Horizontal 16:9 composition with the upper third empty navy for a page title. No text, letters, numbers, labels, logos or watermarks. No pills, capsules, syringes or DNA shapes. No glowing effects, no lens flare, no plastic sheen, no computer-generated look.
```

Negative prompt:

```text
text, letters, numbers, labels, logo, watermark, pills, capsules, tablets, syringe, DNA helix, neon glow, lens flare, blue tint on whites, plastic sheen, CGI, 3D render, illustration, oversaturated, HDR, clutter, labels, hands, pills, bottles, spoons, food
```

#### PROD-02: Active ingredients texture

| Field | Value |
| --- | --- |
| Asset ID | PROD-02 |
| Asset name | Active ingredients texture |
| File name | `public/images/products/product-api-texture.webp` |
| Website page | Products: APIs |
| Section | Category header |
| Asset type | Image |
| Aspect ratio | 16:9 |
| Recommended resolution | 2560 x 1440 px |
| Visual direction | Close, bright, exact. |
| Focal point | Ridge from lower left to upper right |
| Usage | Background, category header |
| Mobile variant | No, any crop works |
| Attach | Nothing |
| At launch | Illustration, may stay after launch |
| Status | Pending |

Image generation prompt:

```text
Photorealistic editorial photograph for a pharmaceutical materials manufacturer, medium-format camera look. Cool, soft daylight of about 5600K coming from the left. Palette of clean neutral white, brushed steel grey and deep navy blue. Real surfaces with fine natural detail, restrained contrast, very light film grain. A macro view that fills the frame with fine, brilliant white crystalline powder, its surface swept into one long, soft diagonal ridge. Single crystals sparkle along the ridge. Low daylight from the left, 100mm macro lens at f/8. Horizontal 16:9 composition with the whole frame an even texture with no single subject. No text, letters, numbers, labels, logos or watermarks. No pills, capsules, syringes or DNA shapes. No glowing effects, no lens flare, no plastic sheen, no computer-generated look.
```

Negative prompt:

```text
text, letters, numbers, labels, logo, watermark, pills, capsules, tablets, syringe, DNA helix, neon glow, lens flare, blue tint on whites, plastic sheen, CGI, 3D render, illustration, oversaturated, HDR, clutter, container, tools, coloured powder, snow scene
```

#### PROD-03: Excipients texture

| Field | Value |
| --- | --- |
| Asset ID | PROD-03 |
| Asset name | Excipients texture |
| File name | `public/images/products/product-excipients-texture.webp` |
| Website page | Products: Excipients |
| Section | Category header |
| Asset type | Image |
| Aspect ratio | 16:9 |
| Recommended resolution | 2560 x 1440 px |
| Visual direction | Flow, held still. |
| Focal point | Channel through the centre |
| Usage | Background, category header |
| Mobile variant | No, any crop works |
| Attach | Nothing |
| At launch | Illustration, may stay after launch |
| Status | Pending |

Image generation prompt:

```text
Photorealistic editorial photograph for a pharmaceutical materials manufacturer, medium-format camera look. Cool, soft daylight of about 5600K coming from the left. Palette of clean neutral white, brushed steel grey and deep navy blue. Real surfaces with fine natural detail, restrained contrast, very light film grain. A macro view that fills the frame with off-white, free-flowing rounded granules, seen from directly above, with one smooth shallow channel running through them. Low daylight from the left, 100mm macro lens at f/8. Horizontal 16:9 composition with the whole frame an even texture with no single subject. No text, letters, numbers, labels, logos or watermarks. No pills, capsules, syringes or DNA shapes. No glowing effects, no lens flare, no plastic sheen, no computer-generated look.
```

Negative prompt:

```text
text, letters, numbers, labels, logo, watermark, pills, capsules, tablets, syringe, DNA helix, neon glow, lens flare, blue tint on whites, plastic sheen, CGI, 3D render, illustration, oversaturated, HDR, clutter, rice, beads, sugar cubes, container, tools
```

#### PROD-04: Intermediates texture

| Field | Value |
| --- | --- |
| Asset ID | PROD-04 |
| Asset name | Intermediates texture |
| File name | `public/images/products/product-intermediates-texture.webp` |
| Website page | Products: Intermediates |
| Section | Category header |
| Asset type | Image |
| Aspect ratio | 16:9 |
| Recommended resolution | 2560 x 1440 px |
| Visual direction | Structure in progress. |
| Focal point | Even across the frame |
| Usage | Background, category header |
| Mobile variant | No, any crop works |
| Attach | Nothing |
| At launch | Illustration, may stay after launch |
| Status | Pending |

Image generation prompt:

```text
Photorealistic editorial photograph for a pharmaceutical materials manufacturer, medium-format camera look. Cool, soft daylight of about 5600K coming from the left. Palette of clean neutral white, brushed steel grey and deep navy blue. Real surfaces with fine natural detail, restrained contrast, very light film grain. A macro view that fills the frame with pale straw-coloured needle and plate crystals lying across each other in every direction, with light passing through their thin edges. Low daylight from the left, 100mm macro lens at f/8. Horizontal 16:9 composition with the whole frame an even texture with no single subject. No text, letters, numbers, labels, logos or watermarks. No pills, capsules, syringes or DNA shapes. No glowing effects, no lens flare, no plastic sheen, no computer-generated look.
```

Negative prompt:

```text
text, letters, numbers, labels, logo, watermark, pills, capsules, tablets, syringe, DNA helix, neon glow, lens flare, blue tint on whites, plastic sheen, CGI, 3D render, illustration, oversaturated, HDR, clutter, gemstones, quartz, purple, ice, container
```

#### PROD-05: Solvents texture

| Field | Value |
| --- | --- |
| Asset ID | PROD-05 |
| Asset name | Solvents texture |
| File name | `public/images/products/product-solvents-texture.webp` |
| Website page | Products: Solvents |
| Section | Category header |
| Asset type | Image |
| Aspect ratio | 16:9 |
| Recommended resolution | 2560 x 1440 px |
| Visual direction | Clear enough to disappear. |
| Focal point | Even across the frame |
| Usage | Background, category header |
| Mobile variant | No, any crop works |
| Attach | Nothing |
| At launch | Illustration, may stay after launch |
| Status | Pending |

Image generation prompt:

```text
Photorealistic editorial photograph for a pharmaceutical materials manufacturer, medium-format camera look. Cool, soft daylight of about 5600K coming from the left. Palette of clean neutral white, brushed steel grey and deep navy blue. Real surfaces with fine natural detail, restrained contrast, very light film grain. A shallow layer of perfectly clear liquid over a pale grey surface, seen from directly above, with slow, wide ripples that throw a soft net of light and shadow onto the surface below. Daylight from the left, 70mm lens at f/8. Horizontal 16:9 composition with the whole frame an even texture with no single subject. No text, letters, numbers, labels, logos or watermarks. No pills, capsules, syringes or DNA shapes. No glowing effects, no lens flare, no plastic sheen, no computer-generated look.
```

Negative prompt:

```text
text, letters, numbers, labels, logo, watermark, pills, capsules, tablets, syringe, DNA helix, neon glow, lens flare, blue tint on whites, plastic sheen, CGI, 3D render, illustration, oversaturated, HDR, clutter, swimming pool tiles, sea, coloured water, bubbles, foam
```

#### PROD-06: Specialty texture

| Field | Value |
| --- | --- |
| Asset ID | PROD-06 |
| Asset name | Specialty texture |
| File name | `public/images/products/product-specialty-texture.webp` |
| Website page | Products: Specialty Ingredients |
| Section | Category header |
| Asset type | Image |
| Aspect ratio | 16:9 |
| Recommended resolution | 2560 x 1440 px |
| Visual direction | Delicate and unusual. |
| Focal point | Even across the frame |
| Usage | Background, category header |
| Mobile variant | No, any crop works |
| Attach | Nothing |
| At launch | Illustration, may stay after launch |
| Status | Pending |

Image generation prompt:

```text
Photorealistic editorial photograph for a pharmaceutical materials manufacturer, medium-format camera look. Cool, soft daylight of about 5600K coming from the left. Palette of clean neutral white, brushed steel grey and deep navy blue. Real surfaces with fine natural detail, restrained contrast, very light film grain. A macro view that fills the frame with the broken face of a pale freeze-dried cake, showing a fine, airy, sponge-like structure with thin walls and tiny hollows. Low daylight from the left, 100mm macro lens at f/8. Horizontal 16:9 composition with the whole frame an even texture with no single subject. No text, letters, numbers, labels, logos or watermarks. No pills, capsules, syringes or DNA shapes. No glowing effects, no lens flare, no plastic sheen, no computer-generated look.
```

Negative prompt:

```text
text, letters, numbers, labels, logo, watermark, pills, capsules, tablets, syringe, DNA helix, neon glow, lens flare, blue tint on whites, plastic sheen, CGI, 3D render, illustration, oversaturated, HDR, clutter, bread, coral, bone, food, insects
```

### Quality & Compliance

#### QUAL-01: Quality header

| Field | Value |
| --- | --- |
| Asset ID | QUAL-01 |
| Asset name | Quality header |
| File name | `public/images/quality/quality-hero.webp` |
| Website page | Quality & Compliance |
| Section | Page header |
| Asset type | Image |
| Aspect ratio | 16:9 |
| Recommended resolution | 2560 x 1440 px |
| Visual direction | Many, and every one the same. |
| Focal point | Sharp vial at 68% across |
| Usage | Background, page header |
| Mobile variant | No, right half crop works |
| Attach | Nothing |
| At launch | Illustration, may stay after launch |
| Status | Pending |

Image generation prompt:

```text
Photorealistic editorial photograph for a pharmaceutical materials manufacturer, medium-format camera look. Cool, soft daylight of about 5600K coming from the left. Palette of clean neutral white, brushed steel grey and deep navy blue. Real surfaces with fine natural detail, restrained contrast, very light film grain. A long, straight row of identical, unmarked clear glass vials on a brushed steel bench, seen almost along the row so they recede to the left. One vial near the right is in perfect focus and the others soften with distance. Table height, 100mm lens at f/2.8. The background is deep navy. Daylight from the left puts one thin highlight on every vial. Horizontal 16:9 composition with the left half quiet and darker for a page title. No text, letters, numbers, labels, logos or watermarks. No pills, capsules, syringes or DNA shapes. No glowing effects, no lens flare, no plastic sheen, no computer-generated look.
```

Negative prompt:

```text
text, letters, numbers, labels, logo, watermark, pills, capsules, tablets, syringe, DNA helix, neon glow, lens flare, blue tint on whites, plastic sheen, CGI, 3D render, illustration, oversaturated, HDR, clutter, labels, coloured liquid, hands, screens
```

#### QUAL-02: Quality assurance

| Field | Value |
| --- | --- |
| Asset ID | QUAL-02 |
| Asset name | Quality assurance |
| File name | `public/images/quality/quality-assurance.webp` |
| Website page | Quality & Compliance |
| Section | Quality assurance |
| Asset type | Image |
| Aspect ratio | 3:2 |
| Recommended resolution | 2400 x 1600 px |
| Visual direction | Discipline on paper. |
| Focal point | Pen at 60% across |
| Usage | Foreground image |
| Mobile variant | No, centre crop works |
| Attach | Nothing |
| At launch | Illustration, may stay after launch |
| Status | Pending |

Image generation prompt:

```text
Photorealistic editorial photograph for a pharmaceutical materials manufacturer, medium-format camera look. Cool, soft daylight of about 5600K coming from the left. Palette of clean neutral white, brushed steel grey and deep navy blue. Real surfaces with fine natural detail, restrained contrast, very light film grain. A plain navy folder lies open on a pale desk with completely blank white pages, and a simple steel pen rests exactly parallel to the page edge. Seen from above at about 50 degrees with a 50mm lens at f/5.6. Daylight from the left, long soft shadow from the pen. Horizontal 3:2 composition with an uncluttered left third. No text, letters, numbers, labels, logos or watermarks. No pills, capsules, syringes or DNA shapes. No glowing effects, no lens flare, no plastic sheen, no computer-generated look.
```

Negative prompt:

```text
text, letters, numbers, labels, logo, watermark, pills, capsules, tablets, syringe, DNA helix, neon glow, lens flare, blue tint on whites, plastic sheen, CGI, 3D render, illustration, oversaturated, HDR, clutter, printed text, handwriting, signature, stamp, seal, certificate, laptop
```

#### QUAL-03: Quality control

| Field | Value |
| --- | --- |
| Asset ID | QUAL-03 |
| Asset name | Quality control |
| File name | `public/images/quality/quality-control.webp` |
| Website page | Quality & Compliance |
| Section | Quality control |
| Asset type | Image |
| Aspect ratio | 3:2 |
| Recommended resolution | 2400 x 1600 px |
| Visual direction | The instant of measurement. |
| Focal point | Needle tip at 62% across |
| Usage | Foreground image |
| Mobile variant | No, centre crop works |
| Attach | Nothing |
| At launch | Illustration, may stay after launch |
| Status | Pending |

Image generation prompt:

```text
Photorealistic editorial photograph for a pharmaceutical materials manufacturer, medium-format camera look. Cool, soft daylight of about 5600K coming from the left. Palette of clean neutral white, brushed steel grey and deep navy blue. Real surfaces with fine natural detail, restrained contrast, very light film grain. The slim steel needle of a laboratory instrument is about to enter the cap of a small clear vial held in a round black sample tray. The needle tip and cap are in sharp focus and everything else is soft. Extreme close-up at the height of the cap, 100mm macro lens at f/4. Deep navy background, daylight from the left. Horizontal 3:2 composition with an uncluttered left third. No text, letters, numbers, labels, logos or watermarks. No pills, capsules, syringes or DNA shapes. No glowing effects, no lens flare, no plastic sheen, no computer-generated look.
```

Negative prompt:

```text
text, letters, numbers, labels, logo, watermark, pills, capsules, tablets, syringe, DNA helix, neon glow, lens flare, blue tint on whites, plastic sheen, CGI, 3D render, illustration, oversaturated, HDR, clutter, medical syringe, blood, hands, labels, screens
```

#### QUAL-04: Traceability

| Field | Value |
| --- | --- |
| Asset ID | QUAL-04 |
| Asset name | Traceability |
| File name | `public/images/quality/quality-traceability.webp` |
| Website page | Quality & Compliance |
| Section | Documentation and traceability |
| Asset type | Image |
| Aspect ratio | 3:2 |
| Recommended resolution | 2400 x 1600 px |
| Visual direction | Everything kept, anything found. |
| Focal point | Forward jar at 60% across |
| Usage | Foreground image |
| Mobile variant | No, centre crop works |
| Attach | Nothing |
| At launch | Illustration, may stay after launch |
| Status | Pending |

Image generation prompt:

```text
Photorealistic editorial photograph for a pharmaceutical materials manufacturer, medium-format camera look. Cool, soft daylight of about 5600K coming from the left. Palette of clean neutral white, brushed steel grey and deep navy blue. Real surfaces with fine natural detail, restrained contrast, very light film grain. Small, sealed, unmarked clear sample jars of white powder stand in perfectly aligned rows in a pale steel cabinet with its door open. One jar is moved slightly forward out of its row. Straight-on view with a 70mm lens at f/8. Daylight from the left. Horizontal 3:2 composition with an uncluttered left third. No text, letters, numbers, labels, logos or watermarks. No pills, capsules, syringes or DNA shapes. No glowing effects, no lens flare, no plastic sheen, no computer-generated look.
```

Negative prompt:

```text
text, letters, numbers, labels, logo, watermark, pills, capsules, tablets, syringe, DNA helix, neon glow, lens flare, blue tint on whites, plastic sheen, CGI, 3D render, illustration, oversaturated, HDR, clutter, labels, barcodes, text, spice rack, hands
```

### Research & Development

#### RND-01: R&D header

| Field | Value |
| --- | --- |
| Asset ID | RND-01 |
| Asset name | R&D header |
| File name | `public/images/research/research-hero.webp` |
| Website page | Research & Development |
| Section | Page header |
| Asset type | Image |
| Aspect ratio | 16:9 |
| Recommended resolution | 2560 x 1440 px |
| Visual direction | One perfect result. |
| Focal point | Crystal at 68% across, 60% down |
| Usage | Background, page header |
| Mobile variant | No, right half crop works |
| Attach | Nothing |
| At launch | Illustration, may stay after launch |
| Status | Pending |

Image generation prompt:

```text
Photorealistic editorial photograph for a pharmaceutical materials manufacturer, medium-format camera look. Cool, soft daylight of about 5600K coming from the left. Palette of clean neutral white, brushed steel grey and deep navy blue. Real surfaces with fine natural detail, restrained contrast, very light film grain. A single clear, well-formed crystal, about a centimetre long with flat faces and sharp edges, rests on a sheet of dark glass that reflects it softly. The background is deep navy fading to near black. Low camera angle, 100mm macro lens at f/8, focus stacked. One narrow band of daylight from the left passes through the crystal and leaves a pale streak on the glass. Horizontal 16:9 composition with the left half quiet and darker for a page title. No text, letters, numbers, labels, logos or watermarks. No pills, capsules, syringes or DNA shapes. No glowing effects, no lens flare, no plastic sheen, no computer-generated look.
```

Negative prompt:

```text
text, letters, numbers, labels, logo, watermark, pills, capsules, tablets, syringe, DNA helix, neon glow, lens flare, blue tint on whites, plastic sheen, CGI, 3D render, illustration, oversaturated, HDR, clutter, gemstone cut, diamond, quartz cluster, rainbow, purple, jewellery
```

#### RND-02: Process development

| Field | Value |
| --- | --- |
| Asset ID | RND-02 |
| Asset name | Process development |
| File name | `public/images/research/research-process-development.webp` |
| Website page | Research & Development |
| Section | Process development |
| Asset type | Image |
| Aspect ratio | 3:2 |
| Recommended resolution | 2400 x 1600 px |
| Visual direction | Scale-up in one picture. |
| Focal point | Largest vessel at 66% across |
| Usage | Foreground image |
| Mobile variant | No, centre crop works |
| Attach | Nothing |
| At launch | Illustration, may stay after launch |
| Status | Pending |

Image generation prompt:

```text
Photorealistic editorial photograph for a pharmaceutical materials manufacturer, medium-format camera look. Cool, soft daylight of about 5600K coming from the left. Palette of clean neutral white, brushed steel grey and deep navy blue. Real surfaces with fine natural detail, restrained contrast, very light film grain. Three jacketed glass laboratory reactors of increasing size, small, medium and large, stand side by side on slim steel frames in a tidy laboratory, each holding the same clear liquid at the same relative level. Straight-on view with a 50mm lens at f/8. The wall behind is deep navy. Daylight from the left outlines each vessel. Horizontal 3:2 composition with an uncluttered left third. No text, letters, numbers, labels, logos or watermarks. No pills, capsules, syringes or DNA shapes. No glowing effects, no lens flare, no plastic sheen, no computer-generated look.
```

Negative prompt:

```text
text, letters, numbers, labels, logo, watermark, pills, capsules, tablets, syringe, DNA helix, neon glow, lens flare, blue tint on whites, plastic sheen, CGI, 3D render, illustration, oversaturated, HDR, clutter, coloured liquid, people, screens, tangled tubing, measuring marks
```

#### RND-03: Analytical development

| Field | Value |
| --- | --- |
| Asset ID | RND-03 |
| Asset name | Analytical development |
| File name | `public/images/research/research-analytical.webp` |
| Website page | Research & Development |
| Section | Analytical development |
| Asset type | Image |
| Aspect ratio | 3:2 |
| Recommended resolution | 2400 x 1600 px |
| Visual direction | A measurement you can see. |
| Focal point | Tallest level at 66% across |
| Usage | Foreground image |
| Mobile variant | No, centre crop works |
| Attach | Nothing |
| At launch | Illustration, may stay after launch |
| Status | Pending |

Image generation prompt:

```text
Photorealistic editorial photograph for a pharmaceutical materials manufacturer, medium-format camera look. Cool, soft daylight of about 5600K coming from the left. Palette of clean neutral white, brushed steel grey and deep navy blue. Real surfaces with fine natural detail, restrained contrast, very light film grain. Seven slender glass tubes in a plain steel rack each hold a slightly different depth of clear liquid, forming one even, rising step from left to right. Straight-on view with an 85mm lens at f/5.6. Pale grey background. Daylight from the left puts one thin highlight on each tube. Horizontal 3:2 composition with an uncluttered left third. No text, letters, numbers, labels, logos or watermarks. No pills, capsules, syringes or DNA shapes. No glowing effects, no lens flare, no plastic sheen, no computer-generated look.
```

Negative prompt:

```text
text, letters, numbers, labels, logo, watermark, pills, capsules, tablets, syringe, DNA helix, neon glow, lens flare, blue tint on whites, plastic sheen, CGI, 3D render, illustration, oversaturated, HDR, clutter, coloured liquid, blood, labels, hands, bubbles
```

### Sustainability / CSR

#### SUS-01: Sustainability header

| Field | Value |
| --- | --- |
| Asset ID | SUS-01 |
| Asset name | Sustainability header |
| File name | `public/images/sustainability/sustainability-hero.webp` |
| Website page | Sustainability / CSR |
| Section | Page header |
| Asset type | Image |
| Aspect ratio | 16:9 |
| Recommended resolution | 2560 x 1440 px |
| Visual direction | What there is to protect. |
| Focal point | Grass edge at 68% across |
| Usage | Background, page header |
| Mobile variant | No, right half crop works |
| Attach | Nothing |
| At launch | Illustration, may stay after launch |
| Status | Pending |

Image generation prompt:

```text
Photorealistic editorial photograph for a pharmaceutical materials manufacturer, medium-format camera look. Cool, soft daylight of about 5600K coming from the left. Palette of clean neutral white, brushed steel grey and deep navy blue. Real surfaces with fine natural detail, restrained contrast, very light film grain. Early mist lies over a calm, natural wetland with tall grasses and still water, and a pale, clear sky. The horizon is low and straight. No buildings are visible. Eye level from the bank with a 70mm lens at f/8. Soft, cool daylight from the left, colours muted to grey-green, white and pale blue. Horizontal 16:9 composition with the left half quiet and darker for a page title. No text, letters, numbers, labels, logos or watermarks. No pills, capsules, syringes or DNA shapes. No glowing effects, no lens flare, no plastic sheen, no computer-generated look.
```

Negative prompt:

```text
text, letters, numbers, labels, logo, watermark, pills, capsules, tablets, syringe, DNA helix, neon glow, lens flare, blue tint on whites, plastic sheen, CGI, 3D render, illustration, oversaturated, HDR, clutter, globe, hands holding soil, sprouting plant, wind turbines, sunset, wildlife close-up
```

#### SUS-02: Water treatment

| Field | Value |
| --- | --- |
| Asset ID | SUS-02 |
| Asset name | Water treatment |
| File name | `public/images/sustainability/sustainability-water.webp` |
| Website page | Sustainability / CSR |
| Section | Water and waste |
| Asset type | Image |
| Aspect ratio | 3:2 |
| Recommended resolution | 2400 x 1600 px |
| Visual direction | Care, shown plainly. |
| Focal point | Edge of the sheet at 60% across |
| Usage | Foreground image |
| Mobile variant | No, centre crop works |
| Attach | Nothing |
| At launch | Draft only. Replace with a real photograph before launch |
| Status | Pending |

Image generation prompt:

```text
Photorealistic editorial photograph for a pharmaceutical materials manufacturer, medium-format camera look. Cool, soft daylight of about 5600K coming from the left. Palette of clean neutral white, brushed steel grey and deep navy blue. Real surfaces with fine natural detail, restrained contrast, very light film grain. Clean water flows in a thin, smooth, unbroken sheet over the straight concrete edge of a treatment channel. Seen from the side at water level with an 85mm lens at f/5.6 and a slightly slow shutter, so the sheet looks like glass. Muted green planting far out of focus. Daylight from the left. Horizontal 3:2 composition with an uncluttered left third. No text, letters, numbers, labels, logos or watermarks. No pills, capsules, syringes or DNA shapes. No glowing effects, no lens flare, no plastic sheen, no computer-generated look.
```

Negative prompt:

```text
text, letters, numbers, labels, logo, watermark, pills, capsules, tablets, syringe, DNA helix, neon glow, lens flare, blue tint on whites, plastic sheen, CGI, 3D render, illustration, oversaturated, HDR, clutter, foam, pipes discharging, brown water, waterfall in nature
```

#### SUS-03: Energy

| Field | Value |
| --- | --- |
| Asset ID | SUS-03 |
| Asset name | Energy |
| File name | `public/images/sustainability/sustainability-energy.webp` |
| Website page | Sustainability / CSR |
| Section | Energy |
| Asset type | Image |
| Aspect ratio | 3:2 |
| Recommended resolution | 2400 x 1600 px |
| Visual direction | Use only if the company really has solar power. |
| Focal point | Grid corner at 62% across |
| Usage | Foreground image |
| Mobile variant | No, centre crop works |
| Attach | Nothing |
| At launch | Draft only. Replace with a real photograph before launch |
| Status | Pending |

Image generation prompt:

```text
Photorealistic editorial photograph for a pharmaceutical materials manufacturer, medium-format camera look. Cool, soft daylight of about 5600K coming from the left. Palette of clean neutral white, brushed steel grey and deep navy blue. Real surfaces with fine natural detail, restrained contrast, very light film grain. A close, graphic view of dark navy solar panels on a flat white roof, their thin frames forming a strict grid that runs diagonally to the upper right under a clear, pale sky. 50mm lens at f/8. Crisp daylight from the left with one soft reflection. Horizontal 3:2 composition with an uncluttered left third. No text, letters, numbers, labels, logos or watermarks. No pills, capsules, syringes or DNA shapes. No glowing effects, no lens flare, no plastic sheen, no computer-generated look.
```

Negative prompt:

```text
text, letters, numbers, labels, logo, watermark, pills, capsules, tablets, syringe, DNA helix, neon glow, lens flare, blue tint on whites, plastic sheen, CGI, 3D render, illustration, oversaturated, HDR, clutter, sunset, sun disc, lens flare, wind turbines, people, fields
```

### Careers

#### CAREER-01: Careers header

| Field | Value |
| --- | --- |
| Asset ID | CAREER-01 |
| Asset name | Careers header |
| File name | `public/images/careers/careers-hero.webp` |
| Website page | Careers |
| Section | Page header |
| Asset type | Image |
| Aspect ratio | 16:9 |
| Recommended resolution | 2560 x 1440 px |
| Visual direction | A place kept for you. |
| Focal point | Empty hook at 72% across |
| Usage | Background, page header |
| Mobile variant | No, right half crop works |
| Attach | Nothing |
| At launch | Illustration, may stay after launch |
| Status | Pending |

Image generation prompt:

```text
Photorealistic editorial photograph for a pharmaceutical materials manufacturer, medium-format camera look. Cool, soft daylight of about 5600K coming from the left. Palette of clean neutral white, brushed steel grey and deep navy blue. Real surfaces with fine natural detail, restrained contrast, very light film grain. A row of clean white laboratory coats hangs on simple steel hooks along a pale wall, evenly spaced, with one hook at the right left empty. Straight-on view with a 50mm lens at f/8. Daylight from the left gives each coat a soft shadow. A deep navy line runs along the wall behind the hooks. Horizontal 16:9 composition with the left half quiet and darker for a page title. No text, letters, numbers, labels, logos or watermarks. No pills, capsules, syringes or DNA shapes. No glowing effects, no lens flare, no plastic sheen, no computer-generated look.
```

Negative prompt:

```text
text, letters, numbers, labels, logo, watermark, pills, capsules, tablets, syringe, DNA helix, neon glow, lens flare, blue tint on whites, plastic sheen, CGI, 3D render, illustration, oversaturated, HDR, clutter, people, name badges, pens in pockets, embroidered logo, lockers with numbers
```

### News & Insights

#### NEWS-01: Insights header

| Field | Value |
| --- | --- |
| Asset ID | NEWS-01 |
| Asset name | Insights header |
| File name | `public/images/insights/insights-hero.webp` |
| Website page | News & Insights |
| Section | Page header |
| Asset type | Image |
| Aspect ratio | 16:9 |
| Recommended resolution | 2560 x 1440 px |
| Visual direction | Ideas, in order. |
| Focal point | Fan centred at 66% across |
| Usage | Background, page header |
| Mobile variant | No, right half crop works |
| Attach | Nothing |
| At launch | Illustration, may stay after launch |
| Status | Pending |

Image generation prompt:

```text
Photorealistic editorial photograph for a pharmaceutical materials manufacturer, medium-format camera look. Cool, soft daylight of about 5600K coming from the left. Palette of clean neutral white, brushed steel grey and deep navy blue. Real surfaces with fine natural detail, restrained contrast, very light film grain. A wide fan of blank white paper sheets on a deep navy desk, each sheet turned a few degrees further than the last so their edges form one smooth curve. Seen from directly above with a 50mm lens at f/8. Low daylight from the left puts a fine shadow under every edge. Horizontal 16:9 composition with the left half quiet and darker for a page title. No text, letters, numbers, labels, logos or watermarks. No pills, capsules, syringes or DNA shapes. No glowing effects, no lens flare, no plastic sheen, no computer-generated look.
```

Negative prompt:

```text
text, letters, numbers, labels, logo, watermark, pills, capsules, tablets, syringe, DNA helix, neon glow, lens flare, blue tint on whites, plastic sheen, CGI, 3D render, illustration, oversaturated, HDR, clutter, printed text, handwriting, newspaper, coffee, laptop, glasses
```

#### NEWS-02: Article cover: quality

| Field | Value |
| --- | --- |
| Asset ID | NEWS-02 |
| Asset name | Article cover: quality |
| File name | `public/images/insights/insight-cover-quality.webp` |
| Website page | News & Insights |
| Section | Default cover, quality articles |
| Asset type | Image |
| Aspect ratio | 3:2 |
| Recommended resolution | 2400 x 1600 px |
| Visual direction | Graphic, one object. |
| Focal point | Vial, centre |
| Usage | Article cover |
| Mobile variant | No |
| Attach | Nothing |
| At launch | Illustration, may stay after launch |
| Status | Pending |

Image generation prompt:

```text
Photorealistic editorial photograph for a pharmaceutical materials manufacturer, medium-format camera look. Cool, soft daylight of about 5600K coming from the left. Palette of clean neutral white, brushed steel grey and deep navy blue. Real surfaces with fine natural detail, restrained contrast, very light film grain. One clear glass vial lies on its side on a deep navy surface and throws a long, bright, rippled line of light. Seen from directly above with a 90mm lens at f/8. Hard daylight from the left. Horizontal 3:2 composition with even space on all sides so any crop works. No text, letters, numbers, labels, logos or watermarks. No pills, capsules, syringes or DNA shapes. No glowing effects, no lens flare, no plastic sheen, no computer-generated look.
```

Negative prompt:

```text
text, letters, numbers, labels, logo, watermark, pills, capsules, tablets, syringe, DNA helix, neon glow, lens flare, blue tint on whites, plastic sheen, CGI, 3D render, illustration, oversaturated, HDR, clutter, label, liquid colour, hands
```

#### NEWS-03: Article cover: regulation

| Field | Value |
| --- | --- |
| Asset ID | NEWS-03 |
| Asset name | Article cover: regulation |
| File name | `public/images/insights/insight-cover-regulation.webp` |
| Website page | News & Insights |
| Section | Default cover, regulatory articles |
| Asset type | Image |
| Aspect ratio | 3:2 |
| Recommended resolution | 2400 x 1600 px |
| Visual direction | Graphic, one object. |
| Focal point | White folder, centre-right |
| Usage | Article cover |
| Mobile variant | No |
| Attach | Nothing |
| At launch | Illustration, may stay after launch |
| Status | Pending |

Image generation prompt:

```text
Photorealistic editorial photograph for a pharmaceutical materials manufacturer, medium-format camera look. Cool, soft daylight of about 5600K coming from the left. Palette of clean neutral white, brushed steel grey and deep navy blue. Real surfaces with fine natural detail, restrained contrast, very light film grain. Seven identical deep navy folders stand upright in a steel holder with one plain white folder among them. Straight-on view with a 70mm lens at f/8, pale grey background. Daylight from the left. Horizontal 3:2 composition with even space on all sides so any crop works. No text, letters, numbers, labels, logos or watermarks. No pills, capsules, syringes or DNA shapes. No glowing effects, no lens flare, no plastic sheen, no computer-generated look.
```

Negative prompt:

```text
text, letters, numbers, labels, logo, watermark, pills, capsules, tablets, syringe, DNA helix, neon glow, lens flare, blue tint on whites, plastic sheen, CGI, 3D render, illustration, oversaturated, HDR, clutter, text, stamps, flags, gavel, scales of justice
```

#### NEWS-04: Article cover: materials

| Field | Value |
| --- | --- |
| Asset ID | NEWS-04 |
| Asset name | Article cover: materials |
| File name | `public/images/insights/insight-cover-materials.webp` |
| Website page | News & Insights |
| Section | Default cover, materials articles |
| Asset type | Image |
| Aspect ratio | 3:2 |
| Recommended resolution | 2400 x 1600 px |
| Visual direction | Graphic, one object. |
| Focal point | Powder peak, centre |
| Usage | Article cover |
| Mobile variant | No |
| Attach | Nothing |
| At launch | Illustration, may stay after launch |
| Status | Pending |

Image generation prompt:

```text
Photorealistic editorial photograph for a pharmaceutical materials manufacturer, medium-format camera look. Cool, soft daylight of about 5600K coming from the left. Palette of clean neutral white, brushed steel grey and deep navy blue. Real surfaces with fine natural detail, restrained contrast, very light film grain. A slim steel micro-spatula holds one small, neat peak of white powder over a deep navy background. Side view with a 100mm macro lens at f/5.6. Daylight from the left lights every grain at the edge of the peak. Horizontal 3:2 composition with even space on all sides so any crop works. No text, letters, numbers, labels, logos or watermarks. No pills, capsules, syringes or DNA shapes. No glowing effects, no lens flare, no plastic sheen, no computer-generated look.
```

Negative prompt:

```text
text, letters, numbers, labels, logo, watermark, pills, capsules, tablets, syringe, DNA helix, neon glow, lens flare, blue tint on whites, plastic sheen, CGI, 3D render, illustration, oversaturated, HDR, clutter, hands, spoon of sugar, drugs, coloured powder
```

#### NEWS-05: Article cover: supply

| Field | Value |
| --- | --- |
| Asset ID | NEWS-05 |
| Asset name | Article cover: supply |
| File name | `public/images/insights/insight-cover-supply.webp` |
| Website page | News & Insights |
| Section | Default cover, supply articles |
| Asset type | Image |
| Aspect ratio | 3:2 |
| Recommended resolution | 2400 x 1600 px |
| Visual direction | Graphic, one object. |
| Focal point | Drum, centre |
| Usage | Article cover |
| Mobile variant | No |
| Attach | Nothing |
| At launch | Illustration, may stay after launch |
| Status | Pending |

Image generation prompt:

```text
Photorealistic editorial photograph for a pharmaceutical materials manufacturer, medium-format camera look. Cool, soft daylight of about 5600K coming from the left. Palette of clean neutral white, brushed steel grey and deep navy blue. Real surfaces with fine natural detail, restrained contrast, very light film grain. A single plain, unmarked white fibre drum with a steel ring stands alone in the centre of a large, empty, pale grey floor. Seen from high above at about 45 degrees with a 50mm lens at f/8. Daylight from the left throws one long, clean shadow. Horizontal 3:2 composition with even space on all sides so any crop works. No text, letters, numbers, labels, logos or watermarks. No pills, capsules, syringes or DNA shapes. No glowing effects, no lens flare, no plastic sheen, no computer-generated look.
```

Negative prompt:

```text
text, letters, numbers, labels, logo, watermark, pills, capsules, tablets, syringe, DNA helix, neon glow, lens flare, blue tint on whites, plastic sheen, CGI, 3D render, illustration, oversaturated, HDR, clutter, labels, ship, map, forklift, other drums
```

### Contact Us

#### CONTACT-01: Contact header

| Field | Value |
| --- | --- |
| Asset ID | CONTACT-01 |
| Asset name | Contact header |
| File name | `public/images/contact/contact-hero.webp` |
| Website page | Contact Us |
| Section | Page header |
| Asset type | Image |
| Aspect ratio | 16:9 |
| Recommended resolution | 2560 x 1440 px |
| Visual direction | An open door. |
| Focal point | Desk at 66% across |
| Usage | Background, page header |
| Mobile variant | No, right half crop works |
| Attach | Nothing |
| At launch | Draft only. Replace with a real photograph before launch |
| Status | Pending |

Image generation prompt:

```text
Photorealistic editorial photograph for a pharmaceutical materials manufacturer, medium-format camera look. Cool, soft daylight of about 5600K coming from the left. Palette of clean neutral white, brushed steel grey and deep navy blue. Real surfaces with fine natural detail, restrained contrast, very light film grain. A calm, contemporary reception area with a long, plain white desk, a deep navy wall behind it with no sign, a pale stone floor and a tall window on the left. No people. Straight-on view at eye level with a 35mm lens at f/8. Soft daylight crosses the floor from the window. Horizontal 16:9 composition with the left half quiet and darker for a page title. No text, letters, numbers, labels, logos or watermarks. No pills, capsules, syringes or DNA shapes. No glowing effects, no lens flare, no plastic sheen, no computer-generated look.
```

Negative prompt:

```text
text, letters, numbers, labels, logo, watermark, pills, capsules, tablets, syringe, DNA helix, neon glow, lens flare, blue tint on whites, plastic sheen, CGI, 3D render, illustration, oversaturated, HDR, clutter, logo on wall, people, plants everywhere, clocks, computer screens, sofas in bright colours
```

## 13. Real photographs and scans

These must come from the company. Do not generate them.

| Asset ID | File | Page | What | Size | Notes |
| --- | --- | --- | --- | --- | --- |
| REAL-01 | `public/images/about/leadership-<surname>.webp` | About Us | Portrait of each leader | 4:5, 2000 x 2500 | Same plain pale wall, daylight from the left, chest up, eyes to camera |
| REAL-02 | `public/images/about/about-journey-<year>.webp` | About Us | Company history, if photographs exist | 3:2 | Scans of real archive photographs at 300 dpi or higher |
| REAL-03 | `public/images/quality/certificate-<name>.webp` | Quality & Compliance | Certificates and licences | A4 scan | Complete, current and readable, with the expiry date visible |
| REAL-04 | `public/images/careers/careers-team-01.webp` | Careers | Staff at work | 3:2, 2400 x 1600 | Real staff with signed consent, correct protective clothing |
| REAL-05 | `public/images/sustainability/community-01.webp` | Sustainability / CSR | Community work | 3:2, 2400 x 1600 | Real events only, with the date and place noted |

A one-day shoot at the site could also replace all 19 "Draft only" images. Use the prompts above as the shot list.

## 14. Master checklist

Status moves from Pending to Generated, Approved, then Integrated.

### Wave 1: homepage images

| Done | Asset ID | File | Ratio | Status |
| --- | --- | --- | --- | --- |
| [x] | HOME-HERO-01 | `public/images/home/hero/home-hero-range.webp` | 16:9 | Integrated |
| [x] | HOME-HERO-02 | `public/images/home/hero/home-hero-dish.webp` | 16:9 | Integrated |
| [x] | HOME-HERO-03 | `public/images/home/hero/home-hero-crystals.webp` | 16:9 | Integrated |
| [x] | HOME-HERO-04 | `public/images/home/hero/home-hero-range-tall.webp` | 9:16 | Integrated |
| [x] | HOME-HERO-05 | `public/images/home/hero/home-hero-dish-tall.webp` | 9:16 | Integrated |
| [x] | HOME-HERO-06 | `public/images/home/hero/home-hero-crystals-tall.webp` | 9:16 | Integrated |
| [x] | HOME-INTRO-01 | `public/images/home/introduction/home-introduction-material.webp` | 4:5 | Integrated |
| [x] | HOME-PROD-01 | `public/images/home/products/product-api-category.webp` | 3:2 | Integrated |
| [x] | HOME-PROD-02 | `public/images/home/products/product-excipients-category.webp` | 3:2 | Integrated |
| [ ] | HOME-PROD-03 | `public/images/home/products/product-intermediates-category.webp` | 3:2 | Pending |
| [x] | HOME-PROD-04 | `public/images/home/products/product-solvents-category.webp` | 3:2 | Integrated |
| [x] | HOME-PROD-05 | `public/images/home/products/product-specialty-category.webp` | 3:2 | Integrated |
| [x] | HOME-MFG-01 | `public/images/home/manufacturing/home-manufacturing-raw-material.webp` | 16:9 | Integrated |
| [x] | HOME-MFG-02 | `public/images/home/manufacturing/home-manufacturing-processing.webp` | 16:9 | Integrated |
| [x] | HOME-MFG-03 | `public/images/home/manufacturing/home-manufacturing-testing.webp` | 16:9 | Integrated |
| [x] | HOME-MFG-04 | `public/images/home/manufacturing/home-manufacturing-release.webp` | 16:9 | Integrated |
| [x] | HOME-GLANCE-01 | `public/images/home/glance/home-facility-day.webp` | 16:9 | Integrated |
| [x] | HOME-GLANCE-02 | `public/images/home/glance/home-facility-night.webp` | 16:9 | Integrated |
| [x] | HOME-QUAL-01 | `public/images/home/quality/home-quality-laboratory.webp` | 3:2 | Integrated |
| [x] | HOME-RND-01 | `public/images/home/innovation/home-innovation-crystals-open.webp` | 1:1 | Integrated |
| [x] | HOME-RND-02 | `public/images/home/innovation/home-innovation-crystals-crossed.webp` | 1:1 | Integrated |
| [x] | HOME-RND-03 | `public/images/home/innovation/home-innovation-bench.webp` | 4:5 | Integrated |
| [x] | HOME-SUS-01 | `public/images/home/sustainability/home-sustainability-water.webp` | 16:9 | Integrated |
| [x] | HOME-INS-01 | `public/images/home/insights/home-insight-01.webp` | 3:2 | Integrated |
| [x] | HOME-INS-02 | `public/images/home/insights/home-insight-02.webp` | 3:2 | Integrated |
| [x] | HOME-INS-03 | `public/images/home/insights/home-insight-03.webp` | 3:2 | Integrated |
| [x] | HOME-SHARE-01 | `public/images/home/share/home-share-plate.webp` | 1.91:1 | Integrated |

### Wave 1: hero videos

| Done | Asset ID | File | Ratio | Status |
| --- | --- | --- | --- | --- |
| [x] | HOME-VID-01 | `asset-source/videos/home/home-hero-sequence-a.mp4` | 16:9 | Made in Flow, not used |
| [x] | HOME-VID-02 | `asset-source/videos/home/home-hero-sequence-b.mp4` | 16:9 | Made in Flow, not used |
| [x] | HOME-VID-03 | `asset-source/videos/home/home-hero-sequence-a-tall.mp4` | 9:16 | Made in Flow, not used |
| [x] | HOME-VID-04 | `asset-source/videos/home/home-hero-sequence-b-tall.mp4` | 9:16 | Made in Flow, not used |

### Made by me, nothing for you to do

| Done | Item | File |
| --- | --- | --- |
| Done | Desktop frames, 150 | `public/images/home/hero/sequence-wide/frame-0001.avif` to `frame-0150.avif` |
| Done | Phone frames, 90 | `public/images/home/hero/sequence-tall/frame-0001.avif` to `frame-0090.avif` |
| Done | Molecule and crystal data | `public/data/molecules/paracetamol.json` |
| Done | Molecule stills, 4 | `public/images/home/molecule/` |
| Done | Layout pictures, 6 | `asset-source/references/` |

### Wave 2: other pages

| Done | Asset ID | File | Ratio | Status |
| --- | --- | --- | --- | --- |
| [ ] | ABOUT-01 | `public/images/about/about-hero.webp` | 16:9 | Pending |
| [ ] | ABOUT-02 | `public/images/about/about-material-detail.webp` | 4:5 | Pending |
| [ ] | ABOUT-03 | `public/images/about/about-vision.webp` | 16:9 | Pending |
| [ ] | MFG-01 | `public/images/manufacturing/manufacturing-hero.webp` | 16:9 | Pending |
| [ ] | MFG-02 | `public/images/manufacturing/manufacturing-reaction.webp` | 3:2 | Pending |
| [ ] | MFG-03 | `public/images/manufacturing/manufacturing-separation.webp` | 3:2 | Pending |
| [ ] | MFG-04 | `public/images/manufacturing/manufacturing-drying.webp` | 3:2 | Pending |
| [ ] | MFG-05 | `public/images/manufacturing/manufacturing-sizing.webp` | 3:2 | Pending |
| [ ] | MFG-06 | `public/images/manufacturing/manufacturing-packing.webp` | 3:2 | Pending |
| [ ] | INFRA-01 | `public/images/infrastructure/infrastructure-hero.webp` | 16:9 | Pending |
| [ ] | INFRA-02 | `public/images/infrastructure/infrastructure-clean-corridor.webp` | 3:2 | Pending |
| [ ] | INFRA-03 | `public/images/infrastructure/infrastructure-utilities.webp` | 3:2 | Pending |
| [ ] | INFRA-04 | `public/images/infrastructure/infrastructure-warehouse.webp` | 3:2 | Pending |
| [ ] | PROD-01 | `public/images/products/products-hero.webp` | 16:9 | Pending |
| [ ] | PROD-02 | `public/images/products/product-api-texture.webp` | 16:9 | Pending |
| [ ] | PROD-03 | `public/images/products/product-excipients-texture.webp` | 16:9 | Pending |
| [ ] | PROD-04 | `public/images/products/product-intermediates-texture.webp` | 16:9 | Pending |
| [ ] | PROD-05 | `public/images/products/product-solvents-texture.webp` | 16:9 | Pending |
| [ ] | PROD-06 | `public/images/products/product-specialty-texture.webp` | 16:9 | Pending |
| [ ] | QUAL-01 | `public/images/quality/quality-hero.webp` | 16:9 | Pending |
| [ ] | QUAL-02 | `public/images/quality/quality-assurance.webp` | 3:2 | Pending |
| [ ] | QUAL-03 | `public/images/quality/quality-control.webp` | 3:2 | Pending |
| [ ] | QUAL-04 | `public/images/quality/quality-traceability.webp` | 3:2 | Pending |
| [ ] | RND-01 | `public/images/research/research-hero.webp` | 16:9 | Pending |
| [ ] | RND-02 | `public/images/research/research-process-development.webp` | 3:2 | Pending |
| [ ] | RND-03 | `public/images/research/research-analytical.webp` | 3:2 | Pending |
| [ ] | SUS-01 | `public/images/sustainability/sustainability-hero.webp` | 16:9 | Pending |
| [ ] | SUS-02 | `public/images/sustainability/sustainability-water.webp` | 3:2 | Pending |
| [ ] | SUS-03 | `public/images/sustainability/sustainability-energy.webp` | 3:2 | Pending |
| [ ] | CAREER-01 | `public/images/careers/careers-hero.webp` | 16:9 | Pending |
| [ ] | NEWS-01 | `public/images/insights/insights-hero.webp` | 16:9 | Pending |
| [ ] | NEWS-02 | `public/images/insights/insight-cover-quality.webp` | 3:2 | Pending |
| [ ] | NEWS-03 | `public/images/insights/insight-cover-regulation.webp` | 3:2 | Pending |
| [ ] | NEWS-04 | `public/images/insights/insight-cover-materials.webp` | 3:2 | Pending |
| [ ] | NEWS-05 | `public/images/insights/insight-cover-supply.webp` | 3:2 | Pending |
| [ ] | CONTACT-01 | `public/images/contact/contact-hero.webp` | 16:9 | Pending |

### Real photographs and scans

| Done | Asset ID | File |
| --- | --- | --- |
| [ ] | REAL-01 | `public/images/about/leadership-<surname>.webp` |
| [ ] | REAL-02 | `public/images/about/about-journey-<year>.webp` |
| [ ] | REAL-03 | `public/images/quality/certificate-<name>.webp` |
| [ ] | REAL-04 | `public/images/careers/careers-team-01.webp` |
| [ ] | REAL-05 | `public/images/sustainability/community-01.webp` |

## 15. Pointer, click effects, preloader and 404

**Built on 22 December 2026.** The behaviour is in [interaction-guidelines.md](interaction-guidelines.md).

**You do not need to generate anything here.** All of it is drawn in code, because drawn shapes stay sharp at every size, follow the light and dark themes, weigh almost nothing and have correct chemistry. Image generators get molecules wrong.

### GLB, code or SVG

| Asset | Made as | Why |
| --- | --- | --- |
| Pointer capsule | HTML and CSS | Two shapes. It must react within one frame |
| Six molecules | Drawn in code from atom positions | They turn, so a flat SVG will not do. A GLB file needs Three.js, about 135 KB on every page for 24 small balls |
| Preloader molecule | The existing Lottie file, recoloured | It already works. Only the colours change |
| Preloader exit edge | SVG path traced from HOME-HERO-01 | One line that must match the picture |
| 404 numbers | Drawn in code with the same engine | Atoms must move one by one |
| Offline page bond | SVG | Two circles and a line |
| App icons | PNG from the logo PDF | Phones ask for PNG |

### Files

| Asset ID | File | Format | Size | Ratio | How it is made |
| --- | --- | --- | --- | --- | --- |
| INT-MOL-01 | `public/data/molecules/water.json` | JSON | Under 1 KB | None | Published bond length 0.96 angstrom, angle 104.5 degrees |
| INT-MOL-02 | `public/data/molecules/carbon-dioxide.json` | JSON | Under 1 KB | None | Published bond length 1.16 angstrom, straight |
| INT-MOL-03 | `public/data/molecules/benzene.json` | JSON | Under 1 KB | None | Crystallography Open Database, through `scripts/build-molecule.mjs` |
| INT-MOL-04 | `public/data/molecules/glucose.json` | JSON | Under 1 KB | None | The same |
| INT-MOL-05 | `public/data/molecules/aspirin.json` | JSON | Under 1 KB | None | The same |
| INT-MOL-06 | `public/data/molecules/caffeine.json` | JSON | Under 1 KB | None | The same |
| INT-PRE-01 | `public/animations/preloader-light.json` | Lottie | Under 15 KB | 1:1 | The current file with navy atoms and teal accents |
| INT-PRE-02 | Inside `Preloader.tsx` | SVG path | Under 1 KB | Stretches to the screen | Ridge line of HOME-HERO-01, 60 points |
| INT-404-01 | Inside `LostAtom.tsx` | Code | Under 5 KB | Fits the screen | Positions for 4, a ring, 4 |
| INT-OFF-01 | Inside the offline page | SVG | Under 1 KB | 2:1 | Two atoms and the bond between them |
| INT-ICON-01 | `public/icons/icon-192.png` | PNG | 192 x 192 | 1:1 | Logo mark on white |
| INT-ICON-02 | `public/icons/icon-512.png` | PNG | 512 x 512 | 1:1 | The same |
| INT-ICON-03 | `public/icons/icon-maskable-512.png` | PNG | 512 x 512 | 1:1 | Mark inside the middle 80% |
| INT-ICON-04 | `src/app/apple-icon.png` | PNG | 180 x 180 | 1:1 | No transparency |

The six molecules ended up in one file, `public/data/molecules/clicks.json`, made by `scripts/build-click-molecules.mjs`. The script names each source entry in the Crystallography Open Database (2100348, 1558408, 4506597 and 4504310, public domain). The icons come from `scripts/build-icons.mjs`. A chemist checks all six molecules before launch.

### Colours

The same as the molecule viewer.

| Atom | Light theme | Dark theme |
| --- | --- | --- |
| Carbon | Navy #23466A | Steel blue #6F8FAD |
| Oxygen | Teal #00A494 | Light teal #19B8A7 |
| Nitrogen | Steel #8B9DAE | Pale grey #D9E2EA |
| Hydrogen | Pale #F3F6F7 with a thin steel edge | White #FFFFFF |

### Optional: one picture for the 404 page

Only if you prefer a photograph behind the numbers. The page uses plain warm white, which I recommend keeping.

| Field | Value |
| --- | --- |
| Asset ID | INT-404-02 |
| File | `public/images/errors/not-found-missing-grain.webp` |
| Size and ratio | 2400 x 1350, 16:9 |

```text
Studio macro photograph from directly above. A perfectly neat grid of small white crystalline grains on a warm white surface, evenly spaced. One place in the grid is empty, right of centre. Soft daylight from the left, about 5600K, short soft shadows falling to the right. Neutral whites, very low contrast, calm and precise. The left half is kept quiet for text. 100mm macro lens, everything in focus. Horizontal 16:9.
```

Negative prompt:

```text
text, letters, numbers, logo, watermark, pills, capsules, tablets, glow, lens flare, blue tint on whites, CGI, 3D render, illustration
```
