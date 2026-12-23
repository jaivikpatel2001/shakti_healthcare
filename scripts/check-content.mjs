// Launch gate: fails while anything on the site is still made up. See src/lib/sample.ts.
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";

const own = (photo) => ["avif", "webp", "jpg", "png"].some((type) => existsSync(`public/images/photos/${photo}.${type}`));
/** Size of the computer voice that stands in for the recording. */
const STAND_IN_VOICE = 68876;

const read = (path) => {
  const name = path.split("/").at(-1);
  const code = readFileSync(path, "utf8").replace(/\/\*[\s\S]*?\*\//g, (comment) => comment.replace(/[^\n]/g, " "));
  const line = (index) => `${name}:${code.slice(0, index).split("\n").length}`;
  const find = (pattern, say) => [...code.matchAll(pattern)].map((m) => `${line(m.index)} ${say(m)}`);
  return [
    ...find(/\bsample\((?:"((?:[^"\\]|\\.)*)"|([\d.]+)|\[)/g, ([, text, number]) => `Sample: ${text ?? number ?? "the whole list"}`),
    ...find(/\["(HC-\d+)", "[^"]+", "([^"]+)"\]/g, ([row, id, shows]) => {
      const photo = code.slice(0, code.indexOf(row)).match(/(\w+): $/)[1];
      return own(photo) ? "" : `Stand-in photo ${id}, save the real one as ${photo}.jpg: ${shows}`;
    }).filter((item) => !item.endsWith(" ")),
    ...find(/\["([^"]+)", "([\d-]+)", "[A-Z/]+", "[^"]+", "[^"]+", "([\d-]+)"\]/g, ([, name, printed, likely]) => `CAS number to confirm, ${name}: the list prints ${printed}, PubChem has ${likely}`),
    ...find(/standIn\("[^"]+", "([^"]+)"/g, (m) => `Stand-in photo: ${m[1]}`),
    ...find(/draftOnly\("[^"]+", "([^"]+)"/g, (m) => `Generated picture, needs a real photo: ${m[1]}`),
  ];
};

const open = [
  ...["src/config/site.ts", ...readdirSync("src/content").map((file) => `src/content/${file}`)].flatMap(read),
  ...(statSync("public/audio/welcome.mp3").size === STAND_IN_VOICE ? ["Stand-in voice: record public/audio/welcome.mp3"] : []),
  ...(readFileSync("src/config/site.ts", "utf8").includes("draft: true") ? ["site.draft is still true, so search engines are blocked"] : []),
];

if (open.length) {
  console.error(open.map((item) => `- ${item}`).join("\n"));
  console.error(`\n${open.length} items left before launch.`);
  process.exit(1);
}
console.log("Content is complete.");
