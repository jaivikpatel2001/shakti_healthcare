import assert from "node:assert/strict";
import test from "node:test";
import { navigation } from "../src/config/navigation";
import { pageVisibility } from "../src/config/page-visibility";
import { pageMeta } from "../src/lib/meta";
import { isPageEnabled } from "../src/lib/pages";
import { paths } from "../src/lib/paths";

type Switches = NonNullable<Parameters<typeof isPageEnabled>[1]>;
const every = (value: boolean): Switches => {
  const { productCategories, ...single } = pageVisibility;
  const all = <T extends object>(from: T) => Object.fromEntries(Object.keys(from).map((key) => [key, value])) as Record<keyof T, boolean>;
  return { ...all(single), productCategories: all(productCategories) };
};
const open = (switches: Switches) => paths.filter((path) => isPageEnabled(path, switches, false));

test("every page has a switch", () => {
  assert.deepEqual(open(every(true)), paths);
  assert.deepEqual(open(every(false)), []);
});

test("your own computer shows every page", () => {
  assert.ok(paths.every((path) => isPageEnabled(path, every(false), true)));
});

test("one switch opens one page", () => {
  assert.deepEqual(open({ ...every(false), home: true }), ["/"]);
  assert.deepEqual(open({ ...every(false), careers: true }), ["/careers"]);
});

test("a page inside a closed page stays closed", () => {
  const inside = (path: string) => (address: string) => address.startsWith(path);
  assert.ok(!open({ ...every(true), products: false }).some(inside("/products")));
  assert.ok(!open({ ...every(true), manufacturing: false }).some(inside("/manufacturing")));
  assert.ok(!open({ ...every(true), insights: false }).some(inside("/insights")));

  const noSolvents = open({ ...every(true), productCategories: { ...every(true).productCategories, solvents: false } });
  assert.ok(!noSolvents.some(inside("/products/solvents")));
  assert.ok(noSolvents.some(inside("/products/apis/")));
});

test("queries and anchors do not matter, and unknown addresses are closed", () => {
  const switches = { ...every(false), contact: true };
  assert.ok(isPageEnabled("/contact?product=x#form", switches, false));
  assert.ok(!isPageEnabled("/contacts", switches, false));
  assert.ok(!isPageEnabled("/nope", every(true), false));
});

test("menus and search results follow the switches", () => {
  for (const { note, children } of navigation) {
    if (!children) continue;
    const closed = children.filter(({ href }) => !isPageEnabled(href));
    if (closed.length === children.length) assert.match(note!, /^Coming soon\./);
    else assert.deepEqual(children.filter((child) => child.note === "Coming soon"), closed);
  }
  for (const path of paths) {
    const { title, robots } = pageMeta("Real title", "Real description", path);
    if (isPageEnabled(path)) assert.equal(title, "Real title");
    else assert.deepEqual([title, robots], ["Coming soon", { index: false, follow: false }]);
  }
});
