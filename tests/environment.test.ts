import assert from "node:assert/strict";
import test from "node:test";
import { readEnvironment } from "../src/config/environment";

const url = "https://www.example.com";
const build = { NODE_ENV: "production" };

test("npm run dev needs no settings", () => {
  const { name, url } = readEnvironment({ NODE_ENV: "development" });
  assert.deepEqual([name, url], ["development", "http://localhost:3000"]);
});

test("a build without its settings stops and names both", () => {
  assert.throws(() => readEnvironment(build), /APP_ENV is missing[^]*SITE_URL is missing/);
  assert.throws(() => readEnvironment({ ...build, NEXT_PUBLIC_APP_ENV: "live", NEXT_PUBLIC_SITE_URL: url }), /"live"/);
});

test("Vercel cannot build the wrong environment", () => {
  const on = (VERCEL_ENV: string, NEXT_PUBLIC_APP_ENV: string) => () => readEnvironment({ ...build, VERCEL_ENV, NEXT_PUBLIC_APP_ENV, NEXT_PUBLIC_SITE_URL: url });
  assert.equal(on("preview", "staging")().name, "staging");
  assert.equal(on("production", "production")().name, "production");
  for (const wrong of [on("production", "staging"), on("preview", "production"), on("preview", "development"), on("production", "development")]) assert.throws(wrong, /but Vercel is building/);
});

test("values are cleaned and checked", () => {
  const read = (more: object) => readEnvironment({ ...build, NEXT_PUBLIC_APP_ENV: "production", NEXT_PUBLIC_SITE_URL: url, ...more });
  assert.equal(read({ NEXT_PUBLIC_SITE_URL: `${url}/` }).url, url);
  assert.equal(read({ NEXT_PUBLIC_WHATSAPP_NUMBER: "919800000000" }).whatsapp, "919800000000");
  for (const wrong of [{ NEXT_PUBLIC_SITE_URL: "http://www.example.com" }, { NEXT_PUBLIC_SITE_URL: `${url}/home` }, { NEXT_PUBLIC_GA_ID: "UA-1" }, { NEXT_PUBLIC_WHATSAPP_NUMBER: "+91 98" }])
    assert.throws(() => read(wrong), /need attention/);
});
