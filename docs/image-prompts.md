# Image prompts

Every photograph on this website, with the prompt that makes it. 23 pictures. Written on 23 December 2026 from the shape each one has on the finished pages.

**18 are made. HC-15 is missing:** the picture there is a stand-in from Unsplash and carries its number. **HC-20 to HC-23 are new.** They came with the product catalogue. Until they are made, others of these pictures stand in, so nothing looks empty. **Pictures of crystals, powder and machines in the scroll story are not in this list.** The website draws them itself.

## How to do it

1. Copy a whole grey box into your image tool. It holds the prompt and, after "Avoid:", the negative prompt. If your tool has its own field for negatives, move that last part there.
2. Ask for the shape and size in the table. If the tool cannot reach the size, take its largest and enlarge it afterwards.
3. Make four versions and keep the best.
4. Save it in `public/images/photos` under the file name shown. JPG, PNG, WebP and AVIF all work.
5. Restart `npm run dev`, or build again. After a picture for the catalogue, also make the PDF again: `npm run catalogue:pdf`. The picture replaces its stand-in on every page that uses it. Nothing in the code has to change.

**Two kinds of file name**

- `tanks.draft.jpg`: a made picture that shows a plant, a laboratory, a building or people. Visitors would believe it is your real plant. It is fine for the review. Before launch, a photograph of your own site has to replace it as `tanks.jpg`. `npm run check:content` keeps it on the list until then.
- `powder.jpg`: a made picture of a material. It may stay.

**Keep it:** white looks white, metal looks heavy, light has one direction, hands have five fingers, bolts are round and evenly spaced.
**Throw it away:** invented writing, a logo or star in a corner, a blue or purple veil, a person who smiles at you, pipes that lead nowhere, glass that melts into steel.

## The list

| ID | File name | Page and section | Shape | Smallest size | Own photo before launch |
| --- | --- | --- | --- | --- | --- |
| HC-01 | `tanks.draft.jpg` | Homepage, plant walk, first room (full screen). Manufacturing, top (round) | 16:9 | 3840 x 2160 | Yes |
| HC-02 | `valves.draft.jpg` | Homepage, first section under the story | 5:4 | 2500 x 2000 | Yes |
| HC-03 | `manway.draft.jpg` | Infrastructure, reaction area | 4:3 | 2400 x 1800 | Yes |
| HC-04 | `hall.draft.jpg` | Infrastructure, top | 1:1 | 2400 x 2400 | Yes |
| HC-05 | `floor.draft.jpg` | Homepage, plant walk, second room (full screen). Infrastructure, clean areas | 16:9 | 3840 x 2160 | Yes |
| HC-06 | `gowned.draft.jpg` | Homepage, small picture under the story. Safety, people | 4:5 | 2000 x 2500 | Yes |
| HC-07 | `window.draft.jpg` | Compliance, top. Infrastructure, clean areas | 1:1 | 2400 x 2400 | Yes |
| HC-08 | `hygiene.draft.jpg` | Safety and environment, top | 1:1 | 2400 x 2400 | Yes |
| HC-09 | `analyst.draft.jpg` | Homepage, release section. Quality, top | 1:1 | 2400 x 2400 | Yes |
| HC-10 | `bench.draft.jpg` | Development, second section | 4:3 | 2400 x 1800 | Yes |
| HC-11 | `autosampler.draft.jpg` | Homepage, plant walk, third room (full screen). Quality, laboratory | 16:9 | 3840 x 2160 | Yes |
| HC-12 | `utilities.draft.jpg` | Homepage, plant walk, fourth room (full screen). Infrastructure, utilities | 16:9 | 3840 x 2160 | Yes |
| HC-13 | `pipes.draft.jpg` | Bottom of every page. Contact, top | 5:4 | 2500 x 2000 | Yes |
| HC-14 | `building.draft.jpg` | Company, top | 1:1 | 2400 x 2400 | Yes |
| HC-15 | `team.draft.jpg` | Careers, top. Manufacturing, batch record | 4:3 | 2400 x 1800 | Yes |
| HC-16 | `powder.jpg` | Steroids, top. Products, steroids section. Catalogue, page 7 | 1:1 | 2400 x 2400 | No |
| HC-17 | `solution.jpg` | Development, top | 1:1 | 2400 x 2400 | No |
| HC-18 | `salt.jpg` | On no page at present | 1:1 | 2400 x 2400 | No |
| HC-19 | `crystals.jpg` | Products, top. Insights, top | 1:1 | 2400 x 2400 | No |
| HC-20 | `steroids.jpg` | Catalogue, cover. The same cover stands on the homepage | 1:1 | 2400 x 2400 | No |
| HC-21 | `cobalamin.jpg` | Catalogue, vitamins. Products, vitamins section. Vitamins page, top | 1:1 | 2400 x 2400 | No |
| HC-22 | `research.draft.jpg` | Products, under development. Page of the products under development, top | 1:1 | 2400 x 2400 | Yes |
| HC-23 | `drums.draft.jpg` | Catalogue, what stands behind each drum | 2:3, upright | 2400 x 3600 | Yes |

No two pictures share a viewpoint: low row, close detail, straight on, centre line, from above, over a shoulder, through glass, from the side, macro, along a bench, looking down, looking up, against the sky, outside, from a distance, raking light, light from behind, flat lay, extreme macro. Keep it that way when you replace one.

## The prompts

### HC-01. The row of vessels

| | |
| --- | --- |
| Page and section | Homepage, plant walk, first room (full screen). Manufacturing, top (round) |
| File name | `tanks.draft.jpg` |
| Shape | 16:9 |
| Smallest size | 3840 x 2160 |
| Visual direction | Rhythm and size. The first look inside the plant |
| Reference | [Pharma plant photography](https://in.pinterest.com/search/pins/?q=cleanroom%20pharmaceutical%20plant%20photography): keep the order and the white rooms, leave out the blue tint and the staged groups |
| Stand-in now | [Open the photograph](https://images.unsplash.com/photo-1614111218953-d5c60f62e3af?w=1200) |

```text
Unstaged documentary photograph of a working pharmaceutical raw material plant, full-frame camera, natural colour. Soft overcast daylight mixed with even white ceiling light, neutral white balance around 4800K, no blue or green cast. Palette of clean white, brushed steel and dark navy, with at most one small teal detail. Real surfaces: weld seams, brushed grain, faint water marks, slightly worn paint. Fine film grain, gentle contrast, true blacks. A row of six tall, polished stainless steel reactor vessels on short legs recedes to the right through a white hall. Each has a bolted round lid, a stirrer motor on top and thin insulated pipes. One white hose hangs coiled on a hook. The floor is seamless pale grey and slightly wet from cleaning. Camera: 24mm lens at f/8 on a tripod, camera at knee height, looking slightly up. Everything from the second vessel to the far wall is sharp. Composition: Horizontal 16:9. The second vessel stands exactly in the middle and fills the height. The left third is quiet, because a caption lies over the bottom left corner. Avoid: text, letters, numbers, labels, logos, brand names, watermarks, posing people, faces looking at the camera, stock-photo smiles, blue tint, purple light, neon, glowing molecules, DNA, holograms, floating icons, lens flare, 3D render, illustration, plastic skin, extra fingers, warped pipes, melted metal, impossible machines, tablets, capsules, syringes, people, copper brewing kettles, wine tanks, wooden floor.
```

### HC-02. Hands-off detail

| | |
| --- | --- |
| Page and section | Homepage, first section under the story |
| File name | `valves.draft.jpg` |
| Shape | 5:4 |
| Smallest size | 2500 x 2000 |
| Visual direction | Touchable, exact, a little cold |
| Reference | [Sight glasses and steel fittings](https://in.pinterest.com/search/pins/?q=chemical%20reactor%20sight%20glass%20stainless%20steel): the bolts, gaskets and polish of real fittings |
| Stand-in now | [Open the photograph](https://images.unsplash.com/photo-1532634786-c8f8c46a0062?w=1200) |

```text
Unstaged documentary photograph of a working pharmaceutical raw material plant, full-frame camera, natural colour. Soft overcast daylight mixed with even white ceiling light, neutral white balance around 4800K, no blue or green cast. Palette of clean white, brushed steel and dark navy, with at most one small teal detail. Real surfaces: weld seams, brushed grain, faint water marks, slightly worn paint. Fine film grain, gentle contrast, true blacks. Three stainless steel diaphragm valves with plain white hand wheels sit one behind the other on a horizontal process pipe. Condensation beads on the coldest pipe. A small teal gasket shows between two flanges. Behind them, out of focus, stands the curved wall of a vessel. Camera: 85mm lens at f/2.8, camera at the height of the pipe, turned 40 degrees to it. Focus on the bolts of the nearest valve. Composition: Horizontal 5:4. The pipe runs from the lower left to the upper right. The lower left corner stays simple, because a second picture covers it. Avoid: text, letters, numbers, labels, logos, brand names, watermarks, posing people, faces looking at the camera, stock-photo smiles, blue tint, purple light, neon, glowing molecules, DNA, holograms, floating icons, lens flare, 3D render, illustration, plastic skin, extra fingers, warped pipes, melted metal, impossible machines, tablets, capsules, syringes, red wheels, rust, pressure gauges with readable scales.
```

### HC-03. The closed lid

| | |
| --- | --- |
| Page and section | Infrastructure, reaction area |
| File name | `manway.draft.jpg` |
| Shape | 4:3 |
| Smallest size | 2400 x 1800 |
| Visual direction | The circle that runs through the whole website, found in real steel |
| Reference | [Sight glasses and steel fittings](https://in.pinterest.com/search/pins/?q=chemical%20reactor%20sight%20glass%20stainless%20steel): the bolts, gaskets and polish of real fittings |
| Stand-in now | [Open the photograph](https://images.unsplash.com/photo-1790535002115-5c68efe11dfe?w=1200) |

```text
Unstaged documentary photograph of a working pharmaceutical raw material plant, full-frame camera, natural colour. Soft overcast daylight mixed with even white ceiling light, neutral white balance around 4800K, no blue or green cast. Palette of clean white, brushed steel and dark navy, with at most one small teal detail. Real surfaces: weld seams, brushed grain, faint water marks, slightly worn paint. Fine film grain, gentle contrast, true blacks. The round manway of a stainless steel reactor, closed with eight heavy wing nuts and a white gasket, seen straight on. A thin film of water runs down the polished steel around it. A folded lint-free cloth hangs over the rail beside it. Camera: 50mm lens at f/8, camera level with the centre of the manway and square to it. Edge to edge sharp. Composition: Horizontal 4:3. The manway is a perfect circle slightly right of the middle and takes 70 percent of the height. Avoid: text, letters, numbers, labels, logos, brand names, watermarks, posing people, faces looking at the camera, stock-photo smiles, blue tint, purple light, neon, glowing molecules, DNA, holograms, floating icons, lens flare, 3D render, illustration, plastic skin, extra fingers, warped pipes, melted metal, impossible machines, tablets, capsules, syringes, submarine, ship, rust, bank vault.
```

### HC-04. The empty corridor

| | |
| --- | --- |
| Page and section | Infrastructure, top |
| File name | `hall.draft.jpg` |
| Shape | 1:1 |
| Smallest size | 2400 x 2400 |
| Visual direction | Order. One direction of travel |
| Reference | [Pharma plant photography](https://in.pinterest.com/search/pins/?q=cleanroom%20pharmaceutical%20plant%20photography): keep the order and the white rooms, leave out the blue tint and the staged groups |
| Stand-in now | [Open the photograph](https://images.unsplash.com/photo-1748002388689-c62b45d5c28b?w=1200) |

```text
Unstaged documentary photograph of a working pharmaceutical raw material plant, full-frame camera, natural colour. Soft overcast daylight mixed with even white ceiling light, neutral white balance around 4800K, no blue or green cast. Palette of clean white, brushed steel and dark navy, with at most one small teal detail. Real surfaces: weld seams, brushed grain, faint water marks, slightly worn paint. Fine film grain, gentle contrast, true blacks. An empty cleanroom corridor with flush white wall panels, coved corners and a seamless pale grey floor. A dark navy line on the floor leads to a closed double door with two round windows. Flat light panels run along the ceiling. Camera: 28mm lens at f/11 on a tripod, camera at chest height, exactly on the centre line. Everything sharp. Composition: Square, one-point perspective. The subject sits in the centre and the picture fills the whole square, up to the corners. No round frame, no white border. Avoid: text, letters, numbers, labels, logos, brand names, watermarks, posing people, faces looking at the camera, stock-photo smiles, blue tint, purple light, neon, glowing molecules, DNA, holograms, floating icons, lens flare, 3D render, illustration, plastic skin, extra fingers, warped pipes, melted metal, impossible machines, tablets, capsules, syringes, people, hospital beds, curved science-fiction walls, blue floor.
```

### HC-05. The hall from above

| | |
| --- | --- |
| Page and section | Homepage, plant walk, second room (full screen). Infrastructure, clean areas |
| File name | `floor.draft.jpg` |
| Shape | 16:9 |
| Smallest size | 3840 x 2160 |
| Visual direction | Scale, and how few people an orderly room needs |
| Reference | [Pharma plant photography](https://in.pinterest.com/search/pins/?q=cleanroom%20pharmaceutical%20plant%20photography): keep the order and the white rooms, leave out the blue tint and the staged groups |
| Stand-in now | [Open the photograph](https://images.unsplash.com/photo-1748000970909-845f4aa144d2?w=1200) |

```text
Unstaged documentary photograph of a working pharmaceutical raw material plant, full-frame camera, natural colour. Soft overcast daylight mixed with even white ceiling light, neutral white balance around 4800K, no blue or green cast. Palette of clean white, brushed steel and dark navy, with at most one small teal detail. Real surfaces: weld seams, brushed grain, faint water marks, slightly worn paint. Fine film grain, gentle contrast, true blacks. A wide clean production hall seen from a gallery. Below, two people in full white cleanroom suits push a closed steel bin on wheels past a stainless steel dryer. Their backs are turned. Drains, wall panels and air grilles make a regular grid. Camera: 35mm lens at f/8 from about five metres up, looking down at 35 degrees. Everything sharp, the people slightly softened by movement at 1/30 second. Composition: Horizontal 16:9. The two people are small and stand a little right of the middle. The lower left third is empty floor. Avoid: text, letters, numbers, labels, logos, brand names, watermarks, posing people, faces looking at the camera, stock-photo smiles, blue tint, purple light, neon, glowing molecules, DNA, holograms, floating icons, lens flare, 3D render, illustration, plastic skin, extra fingers, warped pipes, melted metal, impossible machines, tablets, capsules, syringes, crowd, conveyor with bottles, forklift, robots.
```

### HC-06. Two people at work

| | |
| --- | --- |
| Page and section | Homepage, small picture under the story. Safety, people |
| File name | `gowned.draft.jpg` |
| Shape | 4:5 |
| Smallest size | 2000 x 2500 |
| Visual direction | A real conversation, not a pose |
| Reference | [Pharma plant photography](https://in.pinterest.com/search/pins/?q=cleanroom%20pharmaceutical%20plant%20photography): keep the order and the white rooms, leave out the blue tint and the staged groups |
| Stand-in now | [Open the photograph](https://images.unsplash.com/photo-1669101283561-642d16d924ba?w=1200) |

```text
Unstaged documentary photograph of a working pharmaceutical raw material plant, full-frame camera, natural colour. Soft overcast daylight mixed with even white ceiling light, neutral white balance around 4800K, no blue or green cast. Palette of clean white, brushed steel and dark navy, with at most one small teal detail. Real surfaces: weld seams, brushed grain, faint water marks, slightly worn paint. Fine film grain, gentle contrast, true blacks. Two operators in white cleanroom suits, hoods, masks and clear goggles stand at a steel control panel. One points at a closed clipboard, the other listens. We look past the shoulder of a third person who is only a soft white shape at the edge. Camera: 50mm lens at f/2.8, eye level, from two metres behind them. Focus on the pointing glove. Composition: Vertical 4:5. Heads and hands fit inside the central square, because one page shows only that part. Avoid: text, letters, numbers, labels, logos, brand names, watermarks, posing people, faces looking at the camera, stock-photo smiles, blue tint, purple light, neon, glowing molecules, DNA, holograms, floating icons, lens flare, 3D render, illustration, plastic skin, extra fingers, warped pipes, melted metal, impossible machines, tablets, capsules, syringes, eye contact with the camera, thumbs up, tablet with a readable screen.
```

### HC-07. Looking in

| | |
| --- | --- |
| Page and section | Compliance, top. Infrastructure, clean areas |
| File name | `window.draft.jpg` |
| Shape | 1:1 |
| Smallest size | 2400 x 2400 |
| Visual direction | Openness. A visitor may look in at any time |
| Reference | [Pharma plant photography](https://in.pinterest.com/search/pins/?q=cleanroom%20pharmaceutical%20plant%20photography): keep the order and the white rooms, leave out the blue tint and the staged groups |
| Stand-in now | [Open the photograph](https://images.unsplash.com/photo-1669101283516-e608dcf142df?w=1200) |

```text
Unstaged documentary photograph of a working pharmaceutical raw material plant, full-frame camera, natural colour. Soft overcast daylight mixed with even white ceiling light, neutral white balance around 4800K, no blue or green cast. Palette of clean white, brushed steel and dark navy, with at most one small teal detail. Real surfaces: weld seams, brushed grain, faint water marks, slightly worn paint. Fine film grain, gentle contrast, true blacks. A cleanroom seen through a round window in a white steel door. Inside, a person in a white suit bends over a steel bench, blurred. The window has a thick steel ring and a black seal, and carries a faint reflection of the corridor lights. Camera: 50mm lens at f/2, camera level with the window and square to the door. Focus on the steel ring, not on the room behind it. Composition: Square. The subject sits in the centre and the picture fills the whole square, up to the corners. No round frame, no white border. Avoid: text, letters, numbers, labels, logos, brand names, watermarks, posing people, faces looking at the camera, stock-photo smiles, blue tint, purple light, neon, glowing molecules, DNA, holograms, floating icons, lens flare, 3D render, illustration, plastic skin, extra fingers, warped pipes, melted metal, impossible machines, tablets, capsules, syringes, blue door, prison door, porthole at sea, face at the glass.
```

### HC-08. The wall is cleaned too

| | |
| --- | --- |
| Page and section | Safety and environment, top |
| File name | `hygiene.draft.jpg` |
| Shape | 1:1 |
| Smallest size | 2400 x 2400 |
| Visual direction | Care that nobody usually sees |
| Reference | [Pharma plant photography](https://in.pinterest.com/search/pins/?q=cleanroom%20pharmaceutical%20plant%20photography): keep the order and the white rooms, leave out the blue tint and the staged groups |
| Stand-in now | [Open the photograph](https://images.unsplash.com/photo-1669101283107-b32aab60587a?w=1200) |

```text
Unstaged documentary photograph of a working pharmaceutical raw material plant, full-frame camera, natural colour. Soft overcast daylight mixed with even white ceiling light, neutral white balance around 4800K, no blue or green cast. Palette of clean white, brushed steel and dark navy, with at most one small teal detail. Real surfaces: weld seams, brushed grain, faint water marks, slightly worn paint. Fine film grain, gentle contrast, true blacks. A person in a white cleanroom suit, seen from the side, wipes a white wall panel with a flat mop on a long steel pole. The wet stroke catches the light and shows as a clean diagonal band. Camera: 35mm lens at f/5.6, 1/60 second, camera at waist height. Focus on the edge of the mop. Composition: Square. The pole makes one strong diagonal from the lower left to the upper right. The subject sits in the centre and the picture fills the whole square, up to the corners. No round frame, no white border. Avoid: text, letters, numbers, labels, logos, brand names, watermarks, posing people, faces looking at the camera, stock-photo smiles, blue tint, purple light, neon, glowing molecules, DNA, holograms, floating icons, lens flare, 3D render, illustration, plastic skin, extra fingers, warped pipes, melted metal, impossible machines, tablets, capsules, syringes, household mop, bucket with a brand, yellow warning sign.
```

### HC-09. A sample is weighed out

| | |
| --- | --- |
| Page and section | Homepage, release section. Quality, top |
| File name | `analyst.draft.jpg` |
| Shape | 1:1 |
| Smallest size | 2400 x 2400 |
| Visual direction | Concentration. The moment a batch is judged |
| Reference | [Pharma plant photography](https://in.pinterest.com/search/pins/?q=cleanroom%20pharmaceutical%20plant%20photography): keep the order and the white rooms, leave out the blue tint and the staged groups |
| Stand-in now | [Open the photograph](https://images.unsplash.com/photo-1745420052756-1b1c294a6420?w=1200) |

```text
Unstaged documentary photograph of a working quality control laboratory, full-frame camera, natural colour. Soft overcast daylight mixed with even white ceiling light, neutral white balance around 4800K, no blue or green cast. Palette of clean white, brushed steel and dark navy, with at most one small teal detail. Real surfaces: weld seams, brushed grain, faint water marks, slightly worn paint. Fine film grain, gentle contrast, true blacks. Two hands in white nitrile gloves tip fine white powder from a slim steel spatula into a small glass flask. A white sleeve, the lower half of a mask and the edge of clear goggles are just inside the frame. A few grains hang in the air. Camera: 100mm macro lens at f/4, camera at the height of the flask. Focus on the tip of the spatula, the background falls away into soft white and steel. Composition: Square. The subject sits in the centre and the picture fills the whole square, up to the corners. No round frame, no white border. Avoid: text, letters, numbers, labels, logos, brand names, watermarks, posing people, faces looking at the camera, stock-photo smiles, blue tint, purple light, neon, glowing molecules, DNA, holograms, floating icons, lens flare, 3D render, illustration, plastic skin, extra fingers, warped pipes, melted metal, impossible machines, tablets, capsules, syringes, full face, coloured liquid, pipette, blue gloves.
```

### HC-10. The development bench

| | |
| --- | --- |
| Page and section | Development, second section |
| File name | `bench.draft.jpg` |
| Shape | 4:3 |
| Smallest size | 2400 x 1800 |
| Visual direction | Where a process is still small enough to hold |
| Reference | [Pharma plant photography](https://in.pinterest.com/search/pins/?q=cleanroom%20pharmaceutical%20plant%20photography): keep the order and the white rooms, leave out the blue tint and the staged groups |
| Stand-in now | [Open the photograph](https://images.unsplash.com/photo-1669344319217-19810a5e3d3b?w=1200) |

```text
Unstaged documentary photograph of a working quality control laboratory, full-frame camera, natural colour. Soft overcast daylight mixed with even white ceiling light, neutral white balance around 4800K, no blue or green cast. Palette of clean white, brushed steel and dark navy, with at most one small teal detail. Real surfaces: weld seams, brushed grain, faint water marks, slightly worn paint. Fine film grain, gentle contrast, true blacks. A long white laboratory bench by a window. On it stand a one-litre glass jacketed reactor with a slow stirrer, thin silicone tubes, an analytical balance under its glass cover and a neat row of empty clear bottles. A lab coat hangs over the back of a stool. Nobody is there. Camera: 35mm lens at f/5.6, eye level of a seated person, looking along the bench at a shallow angle. Focus on the glass reactor. Composition: Horizontal 4:3. The reactor stands on the left third, the bench leads out of the frame on the right. Avoid: text, letters, numbers, labels, logos, brand names, watermarks, posing people, faces looking at the camera, stock-photo smiles, blue tint, purple light, neon, glowing molecules, DNA, holograms, floating icons, lens flare, 3D render, illustration, plastic skin, extra fingers, warped pipes, melted metal, impossible machines, tablets, capsules, syringes, coloured liquids, microscope as the main subject, chemistry-set clutter.
```

### HC-11. Vials in their places

| | |
| --- | --- |
| Page and section | Homepage, plant walk, third room (full screen). Quality, laboratory |
| File name | `autosampler.draft.jpg` |
| Shape | 16:9 |
| Smallest size | 3840 x 2160 |
| Visual direction | Patience. The same question asked forty times |
| Reference | [Sight glasses and steel fittings](https://in.pinterest.com/search/pins/?q=chemical%20reactor%20sight%20glass%20stainless%20steel): the bolts, gaskets and polish of real fittings |
| Stand-in now | [Open the photograph](https://images.unsplash.com/photo-1614934273187-c83f8780fad9?w=1200) |

```text
Unstaged documentary photograph of a working quality control laboratory, full-frame camera, natural colour. Soft overcast daylight mixed with even white ceiling light, neutral white balance around 4800K, no blue or green cast. Palette of clean white, brushed steel and dark navy, with at most one small teal detail. Real surfaces: weld seams, brushed grain, faint water marks, slightly worn paint. Fine film grain, gentle contrast, true blacks. A round carousel of small clear glass vials with white caps inside a laboratory autosampler. Two places are empty. A fine steel needle stands above one vial. Every vial holds the same clear, colourless liquid. Camera: 100mm macro lens at f/5.6, looking down at 60 degrees. A shallow band of focus runs through the needle and the vial beneath it. Composition: Horizontal 16:9. The needle is in the middle. The carousel runs out of the frame on all sides, and the lower left third is darker and calm. A vertical 4:5 cut around the middle must work too. Avoid: text, letters, numbers, labels, logos, brand names, watermarks, posing people, faces looking at the camera, stock-photo smiles, blue tint, purple light, neon, glowing molecules, DNA, holograms, floating icons, lens flare, 3D render, illustration, plastic skin, extra fingers, warped pipes, melted metal, impossible machines, tablets, capsules, syringes, coloured caps, coloured liquid, printed labels, display.
```

### HC-12. The machines behind the machines

| | |
| --- | --- |
| Page and section | Homepage, plant walk, fourth room (full screen). Infrastructure, utilities |
| File name | `utilities.draft.jpg` |
| Shape | 16:9 |
| Smallest size | 3840 x 2160 |
| Visual direction | The heavy half of a clean plant |
| Reference | [Sight glasses and steel fittings](https://in.pinterest.com/search/pins/?q=chemical%20reactor%20sight%20glass%20stainless%20steel): the bolts, gaskets and polish of real fittings |
| Stand-in now | [Open the photograph](https://images.unsplash.com/photo-1786294112341-b86211513b92?w=1200) |

```text
Unstaged documentary photograph of a working pharmaceutical raw material plant, full-frame camera, natural colour. Soft overcast daylight mixed with even white ceiling light, neutral white balance around 4800K, no blue or green cast. Palette of clean white, brushed steel and dark navy, with at most one small teal detail. Real surfaces: weld seams, brushed grain, faint water marks, slightly worn paint. Fine film grain, gentle contrast, true blacks. A plant room with thick white insulated pipes, steel bands and three large valves with dark navy hand wheels. The pipes climb to the ceiling and turn away together. A soft veil of steam drifts at the far end. Camera: 24mm lens at f/8 on a tripod, camera near the floor, looking up at 25 degrees. Everything sharp. Composition: Horizontal 16:9. The three wheels step up from left to right through the middle of the frame. A vertical 4:5 cut around the middle wheel must work too. Avoid: text, letters, numbers, labels, logos, brand names, watermarks, posing people, faces looking at the camera, stock-photo smiles, blue tint, purple light, neon, glowing molecules, DNA, holograms, floating icons, lens flare, 3D render, illustration, plastic skin, extra fingers, warped pipes, melted metal, impossible machines, tablets, capsules, syringes, red wheels, rust, dripping oil, steampunk, readable gauges.
```

### HC-13. Pipes against the sky

| | |
| --- | --- |
| Page and section | Bottom of every page. Contact, top |
| File name | `pipes.draft.jpg` |
| Shape | 5:4 |
| Smallest size | 2500 x 2000 |
| Visual direction | The logo, built full size |
| Reference | [Sight glasses and steel fittings](https://in.pinterest.com/search/pins/?q=chemical%20reactor%20sight%20glass%20stainless%20steel): the clean bends and bands |
| Stand-in now | [Open the photograph](https://images.unsplash.com/photo-1622534376374-fe4480328daa?sat=-75&w=1200) |

```text
Unstaged documentary photograph of a working pharmaceutical raw material plant, full-frame camera, natural colour. Soft overcast daylight mixed with even white ceiling light, neutral white balance around 4800K, no blue or green cast. Palette of clean white, brushed steel and dark navy, with at most one small teal detail. Real surfaces: weld seams, brushed grain, faint water marks, slightly worn paint. Fine film grain, gentle contrast, true blacks. Four parallel white insulated pipes come out of a white building, bend downwards together in one wide curve and leave the frame. The sky behind them is plain and almost white, just after rain. Drops hang under the lowest pipe. Camera: 70mm lens at f/8, camera low, looking up. Everything sharp. Composition: Horizontal 5:4, almost graphic. The bend is in the middle and stays inside the central square. The curve follows the big round corner of the website's own shapes. Avoid: text, letters, numbers, labels, logos, brand names, watermarks, posing people, faces looking at the camera, stock-photo smiles, blue tint, purple light, neon, glowing molecules, DNA, holograms, floating icons, lens flare, 3D render, illustration, plastic skin, extra fingers, warped pipes, melted metal, impossible machines, tablets, capsules, syringes, smoke, chimneys, dark clouds, refinery at night.
```

### HC-14. The plant from outside

| | |
| --- | --- |
| Page and section | Company, top |
| File name | `building.draft.jpg` |
| Shape | 1:1 |
| Smallest size | 2400 x 2400 |
| Visual direction | Calm and matter of fact. This is where it is made |
| Reference | [Pharma plant photography](https://in.pinterest.com/search/pins/?q=cleanroom%20pharmaceutical%20plant%20photography): keep the order and the white rooms, leave out the blue tint and the staged groups |
| Stand-in now | [Open the photograph](https://images.unsplash.com/photo-1790309496664-ffa0a03f42f3?w=1200) |

```text
Unstaged documentary photograph of a working pharmaceutical raw material plant, full-frame camera, natural colour. Soft overcast daylight mixed with even white ceiling light, neutral white balance around 4800K, no blue or green cast. Palette of clean white, brushed steel and dark navy, with at most one small teal detail. Real surfaces: weld seams, brushed grain, faint water marks, slightly worn paint. Fine film grain, gentle contrast, true blacks. A low, modern, white production building with a ribbed metal front and one taller stair tower, seen across a wet car park just after sunrise. Two windows are lit. Young trees and a kerb in front, a plain sky above. Camera: 35mm lens at f/8 on a tripod, eye level, facing the corner of the building. Everything sharp. Composition: Square. The tower stands in the middle. The subject sits in the centre and the picture fills the whole square, up to the corners. No round frame, no white border. Avoid: text, letters, numbers, labels, logos, brand names, watermarks, posing people, faces looking at the camera, stock-photo smiles, blue tint, purple light, neon, glowing molecules, DNA, holograms, floating icons, lens flare, 3D render, illustration, plastic skin, extra fingers, warped pipes, melted metal, impossible machines, tablets, capsules, syringes, sign, flag, glass skyscraper, palm trees, people, cars with readable plates.
```

### HC-15. The end of a shift

| | |
| --- | --- |
| Page and section | Careers, top. Manufacturing, batch record |
| File name | `team.draft.jpg` |
| Shape | 4:3 |
| Smallest size | 2400 x 1800 |
| Visual direction | People who know each other, and the paper that counts |
| Reference | [Pharma plant photography](https://in.pinterest.com/search/pins/?q=cleanroom%20pharmaceutical%20plant%20photography): keep the order and the white rooms, leave out the blue tint and the staged groups |
| Stand-in now | [Open the photograph](https://images.unsplash.com/photo-1613620838744-a0fbfb76bae3?w=1200) |

```text
Unstaged documentary photograph of a working pharmaceutical raw material plant, full-frame camera, natural colour. Soft overcast daylight mixed with even white ceiling light, neutral white balance around 4800K, no blue or green cast. Palette of clean white, brushed steel and dark navy, with at most one small teal detail. Real surfaces: weld seams, brushed grain, faint water marks, slightly worn paint. Fine film grain, gentle contrast, true blacks. Three plant workers in plain dark navy work clothes and white helmets stand around a steel table and look down at an open folder of blank pages. One of them turns a page. Lockers and a window behind them, late light. Camera: 50mm lens at f/2.8, from three metres away, eye level, as if nobody had noticed the camera. Focus on the hands and the folder. Composition: Horizontal 4:3. The folder and the hands are in the middle, inside the central circle. Faces are turned down or away. Avoid: text, letters, numbers, labels, logos, brand names, watermarks, posing people, faces looking at the camera, stock-photo smiles, blue tint, purple light, neon, glowing molecules, DNA, holograms, floating icons, lens flare, 3D render, illustration, plastic skin, extra fingers, warped pipes, melted metal, impossible machines, tablets, capsules, syringes, smiling group, crossed arms, handshake, readable writing.
```

### HC-16. A scoop of the finished material

| | |
| --- | --- |
| Page and section | Steroids, top. Products, steroids section. Catalogue, page 7 |
| File name | `powder.jpg` |
| Shape | 1:1 |
| Smallest size | 2400 x 2400 |
| Visual direction | White, but never flat |
| Reference | [Crystals under polarised light](https://in.pinterest.com/search/pins/?q=polarized%20light%20crystal%20micrograph): real crystal shapes. Take the shapes, not the colours, this picture is in plain light |
| Stand-in now | [Open the photograph](https://images.unsplash.com/photo-1593095948071-474c5cc2989d?w=1200) |

```text
Close-up photograph of a real pharmaceutical material, full-frame camera with a macro lens, natural colour. Neutral white balance around 5000K, no colour cast. Palette of true white, brushed steel and dark navy grey. Real texture at every scale, fine film grain, gentle contrast, true blacks. A plain steel scoop pushes into a deep bed of fine, brilliant white crystalline powder. The bed has cracked along a clean edge and a small slope has just slid down. Single crystals sparkle in the light. Camera: 100mm macro lens at f/8, camera at 30 degrees above the powder. Low raking light from the left. Focus on the cracked edge. Composition: Square. The subject sits in the centre and the picture fills the whole square, up to the corners. No round frame, no white border. Avoid: text, letters, numbers, labels, logos, brand names, watermarks, posing people, faces looking at the camera, stock-photo smiles, blue tint, purple light, neon, glowing molecules, DNA, holograms, floating icons, lens flare, 3D render, illustration, plastic skin, extra fingers, warped pipes, melted metal, impossible machines, tablets, capsules, syringes, sugar, flour, kitchen, wooden spoon, hands.
```

### HC-17. The reaction runs clear

| | |
| --- | --- |
| Page and section | Development, top |
| File name | `solution.jpg` |
| Shape | 1:1 |
| Smallest size | 2400 x 2400 |
| Visual direction | Clean chemistry, no colour needed |
| Reference | The stand-in: keep the pour, lose the coloured background |
| Stand-in now | [Open the photograph](https://images.unsplash.com/photo-1643625818238-2169a1a029dd?w=1200) |

```text
Close-up photograph of a real pharmaceutical material, full-frame camera with a macro lens, natural colour. Neutral white balance around 5000K, no colour cast. Palette of true white, brushed steel and dark navy grey. Real texture at every scale, fine film grain, gentle contrast, true blacks. Clear, colourless liquid pours in one smooth ribbon from a glass flask into a wide glass beaker. The ribbon twists once and folds into the surface. A white-gloved hand holds the flask at the very top of the frame. Camera: 85mm lens at f/4, 1/2000 second, camera at the height of the beaker rim. Lit from behind through a white screen, so the edges of the glass draw dark lines. Composition: Square. The ribbon falls exactly in the middle. The subject sits in the centre and the picture fills the whole square, up to the corners. No round frame, no white border. Avoid: text, letters, numbers, labels, logos, brand names, watermarks, posing people, faces looking at the camera, stock-photo smiles, blue tint, purple light, neon, glowing molecules, DNA, holograms, floating icons, lens flare, 3D render, illustration, plastic skin, extra fingers, warped pipes, melted metal, impossible machines, tablets, capsules, syringes, blue liquid, green liquid, bubbles, splash crown, smoke.
```

### HC-18. Two spoons of mineral salt

| | |
| --- | --- |
| Page and section | On no page at present |
| File name | `salt.jpg` |
| Shape | 1:1 |
| Smallest size | 2400 x 2400 |
| Visual direction | The same family, two very different powders |
| Reference | [Crystals under polarised light](https://in.pinterest.com/search/pins/?q=polarized%20light%20crystal%20micrograph): real crystal shapes. Take the shapes, not the colours, this picture is in plain light |
| Stand-in now | [Open the photograph](https://images.unsplash.com/photo-1763974463967-647601c65961?w=1200) |

```text
Close-up photograph of a real pharmaceutical material, full-frame camera with a macro lens, natural colour. Neutral white balance around 5000K, no colour cast. Palette of true white, brushed steel and dark navy grey. Real texture at every scale, fine film grain, gentle contrast, true blacks. Two narrow steel laboratory spoons lie side by side on dark navy grey stone. One holds a fine, chalky white powder, the other coarse, glassy, cube-shaped crystals. A few crystals have rolled off. Camera: 90mm macro lens at f/8, looking straight down. Low light from the upper left, long short-edged shadows. Composition: Square. The spoons lie on a slight diagonal. The subject sits in the centre and the picture fills the whole square, up to the corners. No round frame, no white border. Avoid: text, letters, numbers, labels, logos, brand names, watermarks, posing people, faces looking at the camera, stock-photo smiles, blue tint, purple light, neon, glowing molecules, DNA, holograms, floating icons, lens flare, 3D render, illustration, plastic skin, extra fingers, warped pipes, melted metal, impossible machines, tablets, capsules, syringes, kitchen salt cellar, herbs, food, wood, pink salt.
```

### HC-19. A field of crystals

| | |
| --- | --- |
| Page and section | Products, top. Insights, top |
| File name | `crystals.jpg` |
| Shape | 1:1 |
| Smallest size | 2400 x 2400 |
| Visual direction | What a white powder really is |
| Reference | [Crystals under polarised light](https://in.pinterest.com/search/pins/?q=polarized%20light%20crystal%20micrograph): real crystal shapes. Take the shapes, not the colours, this picture is in plain light |
| Stand-in now | [Open the photograph](https://images.unsplash.com/photo-1634445255355-c2e3cdb11986?w=1200) |

```text
Close-up photograph of a real pharmaceutical material, full-frame camera with a macro lens, natural colour. Neutral white balance around 5000K, no colour cast. Palette of true white, brushed steel and dark navy grey. Real texture at every scale, fine film grain, gentle contrast, true blacks. A dense mass of small, clear, colourless crystals with flat faces and sharp edges, freshly washed and still slightly wet. Between them it is dark. A few larger crystals stand up from the rest. Camera: Macro lens at twice life size, f/8, focus-stacked, camera at 45 degrees. One soft light from the right, a weak one from behind. Composition: Square, with crystals from edge to edge and the largest one a little above the middle. The subject sits in the centre and the picture fills the whole square, up to the corners. No round frame, no white border. Avoid: text, letters, numbers, labels, logos, brand names, watermarks, posing people, faces looking at the camera, stock-photo smiles, blue tint, purple light, neon, glowing molecules, DNA, holograms, floating icons, lens flare, 3D render, illustration, plastic skin, extra fingers, warped pipes, melted metal, impossible machines, tablets, capsules, syringes, diamonds, jewellery, amethyst, ice cubes, rainbow colours, glow.
```

### HC-20. Crystals for the cover

| | |
| --- | --- |
| Page and section | Catalogue, cover. The same cover stands on the homepage |
| Catalogue page | 1 |
| File name | `steroids.jpg` |
| Shape | 1:1 |
| Smallest size | 2400 x 2400 |
| Composition | Subject right of the middle and a little low. The page shows it in a circle that runs off the right and lower edges, so the corners are never seen |
| Light | One hard light from behind on the left, a weak soft one from the front |
| Style | Macro photograph, focus-stacked, almost without colour |
| Stand-in now | Crystals photograph HC-19 |

```text
Close-up photograph of a real pharmaceutical material, full-frame camera with a macro lens, natural colour. Neutral white balance around 5000K, no colour cast. Palette of true white, brushed steel and dark navy grey. Real texture at every scale, fine film grain, gentle contrast, true blacks. Long, clear, colourless blade-shaped crystals of a pharmaceutical steroid, freshly grown, crossing each other like fallen beams. Their edges are razor sharp and catch the light, the spaces between them are dark. One large crystal lies across the others. Camera: Macro lens at three times life size, f/8, focus-stacked, camera at 40 degrees. One hard light from behind on the left, a weak soft light from the front. Composition: Square, crystals from edge to edge. The large crystal lies a little right of and below the middle. The picture fills the whole square. No round frame, no white border. Avoid: text, letters, numbers, labels, logos, brand names, watermarks, posing people, faces looking at the camera, stock-photo smiles, blue tint, purple light, neon, glowing molecules, DNA, holograms, floating icons, lens flare, 3D render, illustration, plastic skin, extra fingers, warped pipes, melted metal, impossible machines, tablets, capsules, syringes, diamonds, jewellery, ice cubes, rainbow colours, glow.
```

### HC-21. Vitamin B12, dark red

| | |
| --- | --- |
| Page and section | Catalogue, vitamins. Products, vitamins section. Vitamins page, top |
| Catalogue page | 10 |
| File name | `cobalamin.jpg` |
| Shape | 1:1 |
| Smallest size | 2400 x 2400 |
| Composition | Crystals from edge to edge. The middle band must work alone, because the catalogue shows only that part, twice as wide as high |
| Light | One soft light from behind, so thin crystals glow ruby and thick ones stay nearly black |
| Style | Macro photograph, focus-stacked. The only strong colour in the catalogue |
| Stand-in now | The same photograph as HC-19, tinted dark red |

```text
Close-up photograph of a real pharmaceutical material, full-frame camera with a macro lens, natural colour. Neutral white balance around 5000K, no colour cast. Palette of deep ruby red, dark wine red and black. Real texture at every scale, fine film grain, gentle contrast, true blacks. A dense mass of vitamin B12 crystals: small, dark red needles and prisms with flat, shiny faces. Thin crystals let ruby red light through, thick ones are nearly black. A little fine red powder lies between them. Camera: Macro lens at three times life size, f/8, focus-stacked, camera at 45 degrees. One soft light from behind, a very weak one from the front. Composition: Square, crystals from edge to edge, the largest exactly in the middle. A band across the middle, twice as wide as high, works as a picture of its own. No round frame, no white border. Avoid: text, letters, numbers, labels, logos, brand names, watermarks, posing people, faces looking at the camera, stock-photo smiles, blue tint, purple light, neon, glowing molecules, DNA, holograms, floating icons, lens flare, 3D render, illustration, plastic skin, extra fingers, warped pipes, melted metal, impossible machines, tablets, capsules, syringes, garnets, jewellery, blood, liquid, fruit, pink, glow.
```

### HC-22. A product that is not ready yet

| | |
| --- | --- |
| Page and section | Products, under development. Page of the products under development, top |
| Catalogue page | None. Page 9 has no picture, so that nobody takes these products for available |
| File name | `research.draft.jpg` |
| Shape | 1:1 |
| Smallest size | 2400 x 2400 |
| Composition | The glass vessel in the middle, working space around it. A wide cut of the middle must work too |
| Light | Daylight from a window on the left |
| Style | Documentary photograph, nobody posing |
| Stand-in now | Laboratory bench HC-10 |

```text
Unstaged documentary photograph of a working quality control laboratory, full-frame camera, natural colour. Soft overcast daylight mixed with even white ceiling light, neutral white balance around 4800K, no blue or green cast. Palette of clean white, brushed steel and dark navy, with at most one small teal detail. Real surfaces: weld seams, brushed grain, faint water marks, slightly worn paint. Fine film grain, gentle contrast, true blacks. A small glass vessel with a double wall, half a litre, stands in a steel frame on a white bench. A slow glass stirrer turns a milky white suspension in which the first crystals have just formed. A thin temperature probe goes in from above. Beside it lie a closed grey notebook and a clean steel spatula. Nobody is there. Camera: 65mm lens at f/4, camera at the height of the vessel. Focus on the suspension. Daylight from a window on the left. Composition: Square. The vessel stands in the middle and fills two thirds of the height. A 16:10 cut of the middle must work too. Avoid: text, letters, numbers, labels, logos, brand names, watermarks, posing people, faces looking at the camera, stock-photo smiles, blue tint, purple light, neon, glowing molecules, DNA, holograms, floating icons, lens flare, 3D render, illustration, plastic skin, extra fingers, warped pipes, melted metal, impossible machines, tablets, capsules, syringes, coloured liquids, round flasks with bubbles, steam, chemistry-set clutter, readable display.
```

### HC-23. The sealed drum

| | |
| --- | --- |
| Page and section | Catalogue, what stands behind each drum |
| Catalogue page | 11 |
| File name | `drums.draft.jpg` |
| Shape | 2:3, upright |
| Smallest size | 2400 x 3600 |
| Composition | Person and nearest drum exactly in the middle third: the page shows only that strip, from top to bottom. On a phone it shows a wide band around the head and hands |
| Light | Even white ceiling light with daylight from a door on the right |
| Style | Documentary photograph, nobody posing |
| Stand-in now | Two people in cleanroom suits HC-06 |

```text
Unstaged documentary photograph of a working pharmaceutical raw material plant, full-frame camera, natural colour. Soft overcast daylight mixed with even white ceiling light, neutral white balance around 4800K, no blue or green cast. Palette of clean white, brushed steel and dark navy, with at most one small teal detail. Real surfaces: weld seams, brushed grain, faint water marks, slightly worn paint. Fine film grain, gentle contrast, true blacks. One person in a white cleanroom suit, hood, mask and clear goggles stands behind a closed white fibre drum with a steel ring and presses down the lever that locks the lid. More closed drums stand in a straight row behind, out of focus. The drums are plain, with an empty white label. Camera: 70mm lens at f/4, eye level, from three metres. Focus on the gloves and the steel ring. Even white ceiling light, daylight from a door on the right. Composition: Vertical 2:3. Head, hands and drum lie one under the other, exactly in the middle third of the width. The head is a quarter of the way down. Left and right of it are only wall and other drums. Avoid: text, letters, numbers, labels, logos, brand names, watermarks, posing people, faces looking at the camera, stock-photo smiles, blue tint, purple light, neon, glowing molecules, DNA, holograms, floating icons, lens flare, 3D render, illustration, plastic skin, extra fingers, warped pipes, melted metal, impossible machines, tablets, capsules, syringes, printed labels, hazard signs, blue plastic barrels, oil drums, forklift, thumbs up.
```

## Not pictures, but still needed

| What | File | Note |
| --- | --- | --- |
| Welcome voice | `public/audio/welcome.mp3` | A computer voice stands in. Record a calm adult voice, no music, about five seconds: "Welcome to Shakti Healthcare. We make the material medicines are made of." MP3, mono, about 70 KB |
| Share picture | `public/images/share-card.png` | Drawn by `node scripts/build-icons.mjs` from the logo. No prompt needed |

## Real photographs

When a photographer visits the plant, hand over this document. The camera, light and composition lines are written so that a person can follow them too. Ask for the full file at 6000 px or more, and for a signed release from everyone who can be recognised.
