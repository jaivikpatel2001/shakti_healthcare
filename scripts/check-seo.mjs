// Checks every page in the sitemap of a running site: status, title, description, canonical address, one main heading and
// readable structured data. Then checks that pages linked from the homepage but missing from the sitemap show only "coming soon",
// and that unknown addresses answer 404. Run: npm run check:seo -- http://localhost:3000
const base = process.argv[2] ?? "http://localhost:3000";
const problems = [];
const seen = new Map();
const types = {};

const sitemap = await (await fetch(`${base}/sitemap.xml`)).text();
const paths = [...sitemap.matchAll(/<loc>([^<]+)/g)].map(([, url]) => new URL(url).pathname);

async function check(path) {
  const fail = (message) => problems.push(`${path}: ${message}`);
  const response = await fetch(base + path);
  const html = await response.text();
  const find = (pattern) => html.match(pattern)?.[1].replaceAll("&amp;", "&") ?? "";

  const title = find(/<title>([^<]+)/);
  const description = find(/<meta name="description" content="([^"]*)/);
  const canonical = find(/<link rel="canonical" href="([^"]*)/);
  const headings = html.match(/<h1/g)?.length ?? 0;

  if (response.status !== 200) fail(`answers ${response.status}`);
  if (!title) fail("no title");
  if (title.split(" | ")[0].length > 62) fail("title is too long for a search result");
  if (description.length < 45) fail("description is missing or too short");
  if (description.length > 160) fail(`description has ${description.length} characters`);
  if (!canonical || new URL(canonical).pathname !== path) fail(`canonical address is "${canonical}"`);
  if (headings !== 1) fail(`${headings} main headings`);
  for (const text of [title, description]) {
    if (seen.has(text)) fail(`same title or description as ${seen.get(text)}`);
    seen.set(text, path);
  }
  for (const [, json] of html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)) {
    const data = JSON.parse(json);
    for (const node of data["@graph"] ?? [data]) types[node["@type"]] = (types[node["@type"]] ?? 0) + 1;
  }
}

await Promise.all(paths.map(check));

// A closed page may give away nothing but its name, in the page itself and in the data Next.js fetches on a click.
const home = await (await fetch(base)).text();
const closed = [...new Set([...home.matchAll(/href="(\/[a-z][^"?#.]*)["?#]/g)].map(([, path]) => path))].filter((path) => !path.startsWith("/_next") && !paths.includes(path));
await Promise.all(
  closed.map(async (path) => {
    const response = await fetch(base + path);
    const html = await response.text();
    const data = await (await fetch(base + path, { headers: { RSC: "1" } })).text();
    if (response.status !== 200) problems.push(`${path}: closed, but answers ${response.status}`);
    if (!/<h1.*?page is coming soon\..*?<\/h1>/s.test(html)) problems.push(`${path}: closed, but does not show "coming soon"`);
    if (!/<meta name="robots" content="noindex/.test(html)) problems.push(`${path}: closed, but not hidden from search engines`);
    if (!data.includes("page is coming soon.")) problems.push(`${path}: closed, but its click data is not "coming soon"`);
  }),
);

for (const path of ["/products/nope", "/products/apis/nope", "/products/excipients/paracetamol", "/insights/nope", "/nope"]) {
  const { status } = await fetch(base + path);
  if (status !== 404) problems.push(`${path}: answers ${status} instead of 404`);
}

console.log(`${paths.length} open pages, ${closed.length} closed ones linked from the homepage. Structured data:`, types);
if (problems.length) {
  console.error(problems.map((line) => `- ${line}`).join("\n"));
  process.exit(1);
}
console.log("No problems found.");
