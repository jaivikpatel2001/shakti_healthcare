import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import test from "node:test";
import { families, inFamily, matches, products, type Family } from "../src/content/products";
import { formText } from "../src/lib/form-text";

test("every product of the printed list is there, in its own section", () => {
  assert.deepEqual((Object.keys(families) as Family[]).map((family) => inFamily(family).length), [31, 10, 5]);
  assert.equal(new Set(products.map(({ id }) => id)).size, 46);
});

test("products are found by name, CAS number and vitamin B12", () => {
  const find = (query: string) => products.filter((product) => matches(product, query)).map(({ id }) => id);
  assert.deepEqual(find("2152-44"), ["betamethasone-valerate"]);
  assert.deepEqual(find("deflaza"), ["deflazacort"]);
  assert.equal(find("vitamin b12").length, 5);
  assert.equal(find("").length, products.length);
  assert.deepEqual(find("nothing like this"), []);
});

test("CAS numbers are correct, or marked as to be confirmed", () => {
  const correct = (cas: string) => {
    const digits = cas.replace(/-/g, "");
    const sum = [...digits.slice(0, -1)].reverse().reduce((total, digit, i) => total + Number(digit) * (i + 1), 0);
    return /^\d{2,7}-\d\d-\d$/.test(cas) && sum % 10 === Number(digits.at(-1));
  };
  for (const { cas, check } of products) assert.ok(correct(check ?? cas), cas);
});

test("a form becomes a readable email", () => {
  const data = new FormData();
  for (const [name, value] of [["Subject", "A visit"], ["Areas to see", "Stores"], ["Areas to see", "Laboratory"], ["Company", " Example Ltd "], ["Message", ""]]) data.append(name, value);
  assert.deepEqual(formText(data, "Enquiry"), { subject: "A visit", body: "Areas to see: Stores, Laboratory\nCompany: Example Ltd" });
  assert.equal(formText(new FormData(), "Enquiry").subject, "Enquiry");
});

test("the site speaks as a manufacturer only", () => {
  const files = ["src/content", "src/app", "src/components", "src/sections", "src/config"].flatMap((folder) =>
    readdirSync(folder, { recursive: true, encoding: "utf8" }).filter((file) => /\.tsx?$/.test(file)).map((file) => `${folder}/${file}`),
  );
  const wrong = /shakti pharma|\b(trad(e|er|ers|ing)|resell\w*|distributors?|suppliers?|sourcing|procurement|quotes?|quotation)\b/i;
  for (const file of files) assert.equal(wrong.exec(readFileSync(file, "utf8"))?.[0], undefined, file);
});
