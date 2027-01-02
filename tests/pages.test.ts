import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
import test from "node:test";
import { menu } from "../src/config/navigation";
import { pageVisibility } from "../src/config/page-visibility";
import { pageMeta } from "../src/lib/meta";
import { isPageEnabled } from "../src/lib/pages";
import { paths } from "../src/lib/paths";

type Switches = NonNullable<Parameters<typeof isPageEnabled>[1]>;
const every = (value: boolean) => Object.fromEntries(Object.keys(pageVisibility).map((key) => [key, value])) as Switches;
const open = (switches: Switches) => paths.filter((path) => isPageEnabled(path, switches, false));

test("every page has a switch, and every menu link has a page", () => {
  assert.deepEqual(open(every(true)), paths);
  assert.deepEqual(open(every(false)), []);
  assert.ok(menu.flatMap(({ href, children = [] }) => [href, ...children.map((child) => child.href)]).every((href) => paths.includes(href.split("#")[0])));
});

test("your own computer shows every page", () => {
  assert.ok(paths.every((path) => isPageEnabled(path, every(false), true)));
});

test("one switch opens one page, and products follow the products page", () => {
  assert.deepEqual(open({ ...every(false), home: true }), ["/"]);
  assert.deepEqual(open({ ...every(false), company: true }), ["/company"]);
  assert.ok(open({ ...every(false), products: true }).every((path) => path.startsWith("/products")));
  assert.ok(!open({ ...every(true), products: false }).some((path) => path.startsWith("/products")));
});

test("queries and anchors do not matter, and unknown addresses are closed", () => {
  const switches = { ...every(false), contact: true };
  assert.ok(isPageEnabled("/contact?product=x#form", switches, false));
  assert.ok(!isPageEnabled("/contacts", switches, false));
  assert.ok(!isPageEnabled("/nope", every(true), false));
});

test("a closed page gives away nothing in its search details", () => {
  for (const path of paths) {
    const { title, robots } = pageMeta("Real title", "Real description", path);
    if (isPageEnabled(path)) assert.equal(title, "Real title");
    else assert.deepEqual([title, robots], ["Coming soon", { index: false, follow: false }]);
  }
});

test("the address on the printed QR code stays", () => {
  assert.ok(paths.includes("/products"));
  assert.match(readFileSync("src/components/plant/Portfolio.tsx", "utf8"), /id="list"/);
});
