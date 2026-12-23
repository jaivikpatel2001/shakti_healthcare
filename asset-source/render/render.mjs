// Renders the crystal lattice that follows the hero film to PNG frames in a real browser. stills.py makes the film itself.
//   node render.mjs <width> <height> <out folder> <t...>     single pictures at chosen times (0 to 1)
//   node render.mjs <width> <height> <out folder> all <count> <part>/<parts>
// The frames run from just after 0 to 0.6, where the crystal is complete.
// TOOLS is a folder with esbuild and puppeteer-core installed. They are not project dependencies.
import { mkdirSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const tools = createRequire(resolve(process.env.TOOLS ?? here, "package.json"));
const { build } = tools("esbuild");
const puppeteer = tools("puppeteer-core");
const [width, height, folder, ...rest] = process.argv.slice(2);
mkdirSync(folder, { recursive: true });

const ENTRY = `
  import { createLattice, markPoints } from "../../src/components/three/molecule";
  import { MARK } from "../../src/components/common/Logo";
  import data from "../../public/data/molecules/paracetamol.json";
  Object.assign(window, { createLatticeFrames(canvas, width, height) {
    Object.assign(canvas.style, { width: width + "px", height: height + "px" });
    // A tall frame needs a taller crystal with more molecules. These frames stop before the logo, so repeating its points is harmless.
    const tall = height > width, points = markPoints(MARK);
    const lattice = createLattice(canvas, data, { dark: false, face: "#dbe4ea", page: "#ffffff", mark: tall ? [points, points, points].flat() : points, markWidth: 0.4, reach: tall ? [38, 66] : undefined });
    lattice.resize();
    return { render(t) { lattice.render(t); return canvas.toDataURL("image/png"); } };
  } });`;
const bundle = await build({ stdin: { contents: ENTRY, resolveDir: here, loader: "ts" }, jsx: "automatic", bundle: true, write: false, format: "iife", minify: true });
const chrome = process.env.CHROME ?? "C:/Program Files/Google/Chrome/Application/chrome.exe";
const browser = await puppeteer.launch({ executablePath: chrome, headless: true, protocolTimeout: 600000, args: ["--use-angle=d3d11", "--ignore-gpu-blocklist"] });
const page = await browser.newPage();
page.on("console", (m) => console.log("page:", m.text().slice(0, 400)));
page.on("pageerror", (e) => console.log("error:", e.message));
await page.setContent("<canvas></canvas>");
await page.addScriptTag({ content: bundle.outputFiles[0].text });
await page.evaluate((w, h) => { window.lattice = createLatticeFrames(document.querySelector("canvas"), w, h); }, +width, +height);

let jobs = rest.map((t) => ({ t: +t, name: `t${t}` }));
if (rest[0] === "all") {
  const count = +rest[1];
  const [part, parts] = rest[2].split("/").map(Number);
  jobs = Array.from({ length: count }, (_, i) => ({ t: (0.6 * (i + 1)) / count, name: `frame-${String(i + 1).padStart(4, "0")}` })).filter((_, i) => i % parts === part);
}
for (const { t, name } of jobs) {
  const url = await page.evaluate((t) => lattice.render(t), t);
  writeFileSync(resolve(folder, `${name}.png`), Buffer.from(url.split(",")[1], "base64"));
}
await browser.close();
