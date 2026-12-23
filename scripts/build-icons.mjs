// Draws the app icons and the share picture from the logo's own shapes. Run after the logo changes: node scripts/build-icons.mjs
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import sharp from "sharp";

const code = readFileSync("src/components/common/Logo.tsx", "utf8");
const shape = (name) => code.match(new RegExp(`const ${name} =\\s*"([^"]+)"`))[1];
const letters = [...code.match(/const LETTERS = \[([\s\S]*?)\];/)[1].matchAll(/"([^"]+)"/g)].map(([, d]) => d);
const atoms = JSON.parse(code.match(/const ATOMS = (\[\[.*?\]\]);/)[1]);
const [NAVY, TEAL] = ["#132639", "#12a090"];

/** The two pipes of the S. They fill a box of 354 by 355 that starts at 24, 61. */
const pipes = `<path fill="${NAVY}" d="${shape("PIPE")}"/><path fill="${TEAL}" transform="rotate(180 201 238.5)" d="${shape("PIPE")}"/>`;
const logo = `${pipes}${letters.map((d) => `<path fill="${NAVY}" fill-rule="evenodd" d="${d}"/>`).join("")}
  <path fill="none" stroke="${TEAL}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round" d="${shape("STEROID")}"/>
  <path fill="none" stroke="${TEAL}" stroke-width="7.8" d="M1516.4 43.6L1598.9 126M1598.9 51.6L1520.7 131"/>
  ${atoms.map(([x, y, r]) => `<circle fill="${TEAL}" cx="${x}" cy="${y}" r="${r}"/>`).join("")}
  <path fill="${TEAL}" fill-rule="evenodd" d="${shape("HEALTH_CARE")}"/>`;

/** The pipes in the middle of a white square, `share` of its width wide. `corner` rounds the square. */
const icon = (size, share, corner = 0) => {
  const scale = (size * share) / 354;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}"><rect width="${size}" height="${size}" rx="${size * corner}" fill="#fff"/><g transform="translate(${(size - 354 * scale) / 2 - 24 * scale} ${(size - 355 * scale) / 2 - 61 * scale}) scale(${scale})">${pipes}</g></svg>`;
};
const png = (svg) => sharp(Buffer.from(svg)).png({ palette: true });

mkdirSync("public/icons", { recursive: true });
mkdirSync("public/images", { recursive: true });
writeFileSync("src/app/icon.svg", icon(64, 0.8, 0.14));
await png(icon(192, 0.7, 0.14)).toFile("public/icons/icon-192.png");
await png(icon(512, 0.7, 0.14)).toFile("public/icons/icon-512.png");
// Phones cut this one to a circle or a rounded square, so the mark stays inside the middle 80%.
await png(icon(512, 0.5)).toFile("public/icons/icon-maskable-512.png");
await png(icon(180, 0.66)).toFile("src/app/apple-icon.png");

// The picture shown when a page is shared: the logo over a process line.
const line = "M-20 520H230Q260 520 260 490V470Q260 440 290 440H560Q590 440 590 470V520Q590 550 620 550H900Q930 550 930 520V480Q930 450 960 450H1220";
await png(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630" width="1200" height="630"><rect width="1200" height="630" fill="#edf2f0"/>
  <path d="${line}" fill="none" stroke="#c3cfce" stroke-width="34"/><path d="M-20 520H230Q260 520 260 490V470Q260 440 290 440H560Q590 440 590 470V500" fill="none" stroke="${TEAL}" stroke-width="34"/>
  <g transform="translate(110 88) scale(0.62) translate(-24 -26)">${logo}</g></svg>`).toFile("public/images/share-card.png");
console.log("Icons and share picture written.");
