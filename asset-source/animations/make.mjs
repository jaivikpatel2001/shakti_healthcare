// Stand-in loops, drawn from plain geometry, used until the LottieFiles downloads replace them (docs/animations.md).
// node asset-source/animations/make.mjs
import { writeFileSync } from "node:fs";

const still = (k) => ({ a: 0, k });
const ease = { i: { x: [0.3], y: [1] }, o: { x: [0.6], y: [0] } };
const moving = (...keys) => ({ a: 1, k: keys.map(([t, ...s], n) => ({ t, s, ...(n < keys.length - 1 && ease) })) });
const stroke = (w) => ({ ty: "st", c: still([0, 0.64, 0.58, 1]), o: still(100), w: still(w), lc: 2, lj: 2 });
const fill = { ty: "fl", c: still([0, 0.64, 0.58, 1]), o: still(100) };
const flat = { ty: "tr", p: still([0, 0]), a: still([0, 0]), s: still([100, 100]), r: still(0), o: still(100) };
const layer = (shape, paint, ks, op, st = 0) => ({
  ty: 4, ip: Math.max(st, 0), op, st, bm: 0,
  ks: { p: still([200, 200, 0]), a: still([0, 0, 0]), s: still([100, 100, 100]), r: still(0), o: still(100), ...ks },
  shapes: [{ ty: "gr", it: [shape, paint, flat] }],
});
const save = (name, size, op, layers) => {
  writeFileSync(`public/animations/${name}.json`, JSON.stringify({ v: "5.7.0", fr: 30, ip: 0, op, w: size, h: size, assets: [], layers: layers.map((l, i) => ({ ind: i + 1, ...l })) }));
};

// Bonds and atoms fly in, lock into a ring, hold, then let go again. Assembled at 1.2 s of 3.4 s.
const at = (radius, i) => [radius * Math.sin((i * Math.PI) / 3), -radius * Math.cos((i * Math.PI) / 3)];
const from = (n) => [200 + 170 * Math.cos(n * 2.4), 200 + 170 * Math.sin(n * 2.4), 0];
const fly = (n, [x, y], turn) => {
  const start = (n * 5) % 12;
  const home = [200 + x, 200 + y, 0];
  return {
    p: moving([start, ...from(n)], [start + 24, ...home], [80, ...home], [100, ...from(n + 1)]),
    r: moving([start, turn], [start + 24, 0], [80, 0], [100, -turn]),
    o: moving([start, 0], [start + 14, 100], [82, 100], [98, 0]),
  };
};
const middle = ([ax, ay], [bx, by]) => [(ax + bx) / 2, (ay + by) / 2];
const line = ([ax, ay], [bx, by]) => {
  const half = [(bx - ax) / 2, (by - ay) / 2];
  return { ty: "sh", ks: still({ i: [[0, 0], [0, 0]], o: [[0, 0], [0, 0]], v: [half.map((n) => -n), half], c: false }) };
};
const dot = { ty: "el", p: still([0, 0]), s: still([17, 17]) };
const pieces = [0, 1, 2, 3, 4, 5].flatMap((i) => [
  [at(84, i), at(84, i + 1)],
  [at(84, i), at(150, i)],
]);
save("molecule", 400, 102, [
  ...pieces.map(([a, b], n) => layer(dot, fill, fly(n + 20, n % 2 ? b : a, 0), 102)),
  ...pieces.map(([a, b], n) => layer(line(a, b), stroke(7), fly(n, middle(a, b), n % 2 ? 140 : -140), 102)),
]);

// One ring leaves the centre every second and fades as it spreads. Each ring is drawn twice so the loop has no seam.
const rings = [0, 1, 2, 3, 4, 5].flatMap((i) => [i * 30, i * 30 - 180]);
save("ripple", 800, 180, rings.map((st) => {
  const linear = { i: { x: [0.6], y: [0.75] }, o: { x: [0.3], y: [0.35] } };
  const size = { a: 1, k: [{ t: 0, s: [6, 6], ...linear }, { t: 180, s: [790, 790] }] };
  const fade = { a: 1, k: [{ t: 0, s: [0], ...linear }, { t: 14, s: [100], ...linear }, { t: 180, s: [0] }] };
  const ring = layer({ ty: "el", p: still([0, 0]), s: size }, stroke(2), { p: still([400, 400, 0]), o: fade }, 180, st);
  // Keyframe times count from the composition's start, so they move with the layer.
  for (const track of [size, fade]) track.k = track.k.map((key) => ({ ...key, t: key.t + st }));
  return ring;
}));
