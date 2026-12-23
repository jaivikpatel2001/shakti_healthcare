// Draws the app icons from the logo's own shapes. Run after the logo changes: node scripts/build-icons.mjs
import { mkdirSync, readFileSync } from "node:fs";
import sharp from "sharp";

const logo = readFileSync("src/components/common/Logo.tsx", "utf8");
const [ink, teal] = ["ink", "teal"].map((name) => logo.match(new RegExp(`^ {2}${name}: "([^"]+)"`, "m"))[1]);
const [WIDTH, HEIGHT] = [465.66, 220.88];

/** The mark in the middle of a white square, `share` of its width wide. `corner` rounds the square. */
const draw = (size, share, corner = 0) => {
  const scale = (size * share) / WIDTH;
  return sharp(
    Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}">
      <rect width="${size}" height="${size}" rx="${size * corner}" fill="#fff"/>
      <g transform="translate(${(size - WIDTH * scale) / 2} ${(size - HEIGHT * scale) / 2}) scale(${scale})">
        <path fill="#0C2843" d="${ink}"/><path fill="#00A494" d="${teal}"/>
      </g></svg>`),
  ).png({ palette: true });
};

mkdirSync("public/icons", { recursive: true });
await draw(192, 0.78, 0.18).toFile("public/icons/icon-192.png");
await draw(512, 0.78, 0.18).toFile("public/icons/icon-512.png");
// Phones cut this one to a circle or a rounded square, so the mark stays inside the middle 80%.
await draw(512, 0.6).toFile("public/icons/icon-maskable-512.png");
await draw(180, 0.74).flatten({ background: "#fff" }).toFile("src/app/apple-icon.png");
console.log("Four icons written.");
