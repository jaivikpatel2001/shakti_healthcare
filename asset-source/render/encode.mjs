// Turns rendered or extracted PNG frames into the files the homepage loads.
//   node asset-source/render/encode.mjs <wide|tall> <film folder> [lattice folder]
// Run it from the project folder. Frames are numbered in name order: the film first, then the lattice.
// Without a lattice folder the molecule frames already in place stay, so the film must keep its length.
import { mkdirSync, readdirSync, rmSync } from "node:fs";
import { join } from "node:path";
import sharp from "sharp";

const [shape, ...folders] = process.argv.slice(2);
// Width, height and quality for the film and for the lattice. Molecules are all edges, so on phones they are stored
// smaller to keep the whole set under 2.2 MB. The player scales every frame to its canvas.
const settings = shape === "wide" ? [[1600, 900, 36], [1600, 900, 45]] : [[720, 1280, 36], [576, 1024, 32]];
const out = `public/images/home/hero/sequence-${shape}`;
if (folders.length > 1) rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });

const files = folders.flatMap((folder, part) => readdirSync(folder).filter((name) => /^frame-\d+\.png$/.test(name)).sort().map((name) => [join(folder, name), ...settings[part]]));
let [next, bytes] = [0, 0];
await Promise.all(
  Array.from({ length: 4 }, async () => {
    while (next < files.length) {
      const n = next++;
      const [file, width, height, quality] = files[n];
      const target = `${out}/frame-${String(n + 1).padStart(4, "0")}.avif`;
      // Windows refuses to overwrite a file that another program is reading, so remove it first and retry.
      rmSync(target, { force: true, maxRetries: 10, retryDelay: 200 });
      const { size } = await sharp(file).resize(width, height).avif({ quality, effort: 4 }).toFile(target);
      bytes += size;
    }
  }),
);
console.log(`${files.length} frames, ${(bytes / 1e6).toFixed(2)} MB`);
