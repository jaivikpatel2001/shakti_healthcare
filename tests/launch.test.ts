import assert from "node:assert/strict";
import test from "node:test";
import { readEnvironment } from "../src/config/environment";
import { isOpen } from "../src/config/launch";
import { split } from "../src/lib/countdown";

const at = Date.parse("2030-01-31T10:00:00+05:30");
const live = { name: "production", at, override: "", ready: true } as const;

test("the live website opens by itself at the set moment, not a millisecond before", () => {
  assert.equal(isOpen(at - 1, live), false);
  assert.equal(isOpen(at, live), true);
  assert.equal(isOpen(at + 1e12, live), true);
});

test("nothing opens without a date, or while the content still holds samples", () => {
  assert.equal(isOpen(at + 1, { ...live, at: null }), false);
  assert.equal(isOpen(at + 1, { ...live, ready: false }), false);
});

test("the manual switch wins over the clock, both ways", () => {
  assert.equal(isOpen(at + 1, { ...live, override: "hold" }), false);
  assert.equal(isOpen(0, { ...live, at: null, ready: false, override: "open" }), true);
});

test("staging and your own computer are always open", () => {
  for (const name of ["staging", "development"] as const) assert.equal(isOpen(0, { ...live, name, override: "hold" }), true);
});

test("the launch settings are read and checked", () => {
  const read = (more: object) => readEnvironment({ NODE_ENV: "production", NEXT_PUBLIC_APP_ENV: "production", NEXT_PUBLIC_SITE_URL: "https://www.example.com", ...more });
  assert.deepEqual([read({}).launchAt, read({}).launchTimezone, read({}).launchCeremony, read({}).launchPreview], [null, "Asia/Kolkata", true, false]);
  assert.equal(read({ NEXT_PUBLIC_LAUNCH_AT: "2030-01-31T10:00:00+05:30" }).launchAt, Date.UTC(2030, 0, 31, 4, 30));
  for (const wrong of [
    { NEXT_PUBLIC_LAUNCH_AT: "2030-01-31T10:00:00" }, // no offset: a different moment on every server
    { NEXT_PUBLIC_LAUNCH_AT: "31 January 2030" },
    { NEXT_PUBLIC_LAUNCH_AT: "2030-02-31T10:00:00+05:30" },
    { NEXT_PUBLIC_LAUNCH_TIMEZONE: "India" },
    { NEXT_PUBLIC_LAUNCH_EXPERIENCE: "yes" },
    { LAUNCH_OVERRIDE: "true" },
  ])
    assert.throws(() => read(wrong), /need attention/);
});

test("the countdown shows whole units and ends on zero", () => {
  assert.deepEqual(split(((2 * 24 + 3) * 60 + 4) * 60000 + 5000), [2, 3, 4, 5]);
  assert.deepEqual(split(1), [0, 0, 0, 1]); // the last second lasts until the moment itself
  assert.deepEqual(split(0), [0, 0, 0, 0]);
  assert.deepEqual(split(-5000), [0, 0, 0, 0]);
});
