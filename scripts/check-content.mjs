// Launch gate: fails while any placeholder is still waiting for a company fact.
import { readdirSync, readFileSync } from "node:fs";

const site = readFileSync("src/config/site.ts", "utf8");

/** Everything in one content file that still waits for a company fact. */
const read = (file) => {
  const code = readFileSync(`src/content/${file}`, "utf8").replace(/\/\*[\s\S]*?\*\//g, "");
  // Each flag is reported under the closest name, label or title above it.
  const owner = (index) => [...code.slice(0, index).matchAll(/(?:name|label|title): "([^"]+)"/g)].at(-1)?.[1] ?? "see file";
  return [
    ...[...code.matchAll(/"[^"\n]*(\[[^\]"\n]+\])[^"\n]*"/g)].map((m) => `Text to confirm: ${m[1]}`),
    ...[...code.matchAll(/sample: true/g)].map((m) => `Sample fact: ${owner(m.index)}`),
    ...[...code.matchAll(/standIn\("[^"]+", "([^"]+)"/g)].map((m) => `Stand-in photo: ${m[1]}`),
    ...[...code.matchAll(/draftOnly\("[^"]+", "([^"]+)"/g)].map((m) => `Generated picture, needs a real photo: ${m[1]}`),
  ].map((line) => `${file}: ${line}`);
};

const open = [
  ...readdirSync("src/content").flatMap(read),
  ...[...site.matchAll(/^ {2}(email|phone|address): ""/gm)].map((m) => `Contact detail missing: ${m[1]}`),
  ...[...site.matchAll(/^ {2}(email|phone): "[^"]*(?:example\.com|00000)[^"]*"/gm)].map((m) => `Sample contact detail: ${m[1]}`),
  ...[...site.matchAll(/label: "([^"]+)", href: ""/g)].map((m) => `Social link missing: ${m[1]}`),
  ...(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ? [] : ["WhatsApp number missing: set NEXT_PUBLIC_WHATSAPP_NUMBER here and in Vercel"]),
  ...(site.includes("draft: true") ? ["site.draft is still true, so search engines are blocked"] : []),
];

if (open.length) {
  console.error(open.map((line) => `- ${line}`).join("\n"));
  console.error(`\n${open.length} items left before launch.`);
  process.exit(1);
}
console.log("Content is complete.");
