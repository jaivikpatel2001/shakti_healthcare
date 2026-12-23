// Checks the maths behind the hero's scale ruler.
import assert from "node:assert/strict";
import { along, DISH, scaleBar, SPANS, zoom } from "../src/components/media/zoom.ts";

for (const spans of Object.values(SPANS)) {
  assert.ok(Math.abs(zoom(0, spans).span - spans[0]) < 1e-9);
  assert.ok(Math.abs(zoom(DISH, spans).span - spans[1]) < 1e-9);
  assert.ok(Math.abs(zoom(1, spans).span - spans[2]) < 1e-9);
}
// 17 mm across 1600 pixels: a millimetre is 94 pixels, and two would not fit in 160.
const bar = scaleBar(17 / 1600, 160);
assert.equal(bar.label, "1 mm");
assert.ok(Math.abs(bar.pixels - 1600 / 17) < 1e-9);
assert.equal(scaleBar(156 / 1600, 160).label, "1 cm");
assert.equal(scaleBar(0.07 / 1600, 160).label, "5 µm");
assert.equal(scaleBar(62e-7 / 1600, 200).label, "0.5 nm");
for (let e = -8; e < 1; e += 0.037) {
  const { pixels } = scaleBar(10 ** e, 160);
  assert.ok(pixels > 63 && pixels <= 160.1, `bar is ${pixels} pixels`);
}
assert.deepEqual([-1, 0, 0.5, 1, 1.5, 9].map((p) => along([[0, 2], [1, 4], [2, 4]], p)), [2, 2, 3, 4, 4, 4]);
console.log("Scale ruler is correct.");
