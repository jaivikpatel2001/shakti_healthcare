# Hero film: from pictures to frames

The hero is a set of still frames that change as the visitor scrolls. This folder makes them. Run every command from the project folder.

## The film

`stills.py` makes every frame from the six hero pictures in `asset-source/images/home/hero/`. No video is involved, so there is no watermark. It needs Python with numpy, scipy and Pillow, which the ComfyUI setup on this PC already has.

1. Draw the frames, 120 wide and 60 tall. Each part of a set can run in its own terminal: `0/2` in one and `1/2` in the other. One part needs about 0.6 GB of memory.

   ```powershell
   & "E:\Personal Projects\comfy\venv\Scripts\python.exe" asset-source/render/stills.py wide asset-source/videos/frames/wide all 0/1
   ```

   ```powershell
   & "E:\Personal Projects\comfy\venv\Scripts\python.exe" asset-source/render/stills.py tall asset-source/videos/frames/tall all 0/1
   ```

   To look at single moments, give times from 0 to 1 instead of `all 0/1`.

2. Compress them. The molecule frames already on the site stay in place.

   ```powershell
   node asset-source/render/encode.mjs wide asset-source/videos/frames/wide
   ```

   ```powershell
   node asset-source/render/encode.mjs tall asset-source/videos/frames/tall
   ```

**With new pictures,** measure them again: the numbers at the top of `stills.py` say where the peak, the heap, the rim and the flat crystal are. Frame widths in millimetres are `SPANS` in `src/components/media/zoom.ts`, shared with the ruler on the page. Then run `npm run check:scale`, and replace `range`, `range-tall`, `dish` and `crystals` in `public/images/home/hero/`.

## The molecule frames

`render.mjs` draws the crystal in Chrome for screens that do not run it live. It needs a folder where `esbuild` and `puppeteer-core` are installed. They are not part of the website, so point `TOOLS` at that folder.

```powershell
$env:TOOLS = "C:\path\to\tools"
```

| Set | Command |
| --- | --- |
| Wide | `node asset-source/render/render.mjs 1600 900 <folder> all 30 0/1` |
| Tall | `node asset-source/render/render.mjs 720 1280 <folder> all 30 0/1` |

Then give that folder to `encode.mjs` after the film folder. It empties the matching `public/images/home/hero/sequence-*` folder first.

The first film, drawn entirely by computer, is in the git history as `film.ts`.
