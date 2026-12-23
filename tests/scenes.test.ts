import assert from "node:assert/strict";
import test from "node:test";
import { glassFor, LANDED, LENGTH, restAt, SEALED, stationAt, STATIONS, viewAt } from "../src/components/scope/timeline";
import { lines, salts } from "../src/lib/diffraction";

test("the camera only ever falls, and lands before the machines arrive", () => {
  let last = Infinity;
  for (let s = 0; s <= LANDED; s += 0.05) {
    const { height } = viewAt(s, 1440, 900).view;
    assert.ok(height > 0 && height <= last, `at ${s}`);
    last = height;
  }
  assert.ok(LANDED < STATIONS && STATIONS < SEALED && SEALED < LENGTH);
});

test("every one of the seven stops is at rest where its link leads", () => {
  for (let stop = 0; stop < 7; stop++) assert.equal(stationAt(restAt(stop)), stop);
});

test("the round glass stays inside the stage", () => {
  for (const [width, height] of [[320, 568], [390, 844], [768, 1024], [1024, 768], [1440, 900], [2560, 1300]]) {
    const { x, y, r } = glassFor(width, height);
    assert.ok(r > 30 && x - r > 0 && x + r < width && y - r > 0 && y + r < height, `${width} x ${height}`);
  }
});

test("the X-ray lines stand where reference cards put them", () => {
  const strongest = (salt: (typeof salts)[keyof typeof salts]) => lines(salt).find(({ height }) => height === 100)!.at;
  assert.ok(Math.abs(strongest(salts.potassium) - 28.35) < 0.05);
  assert.ok(Math.abs(strongest(salts.sodium) - 31.7) < 0.05);
});
