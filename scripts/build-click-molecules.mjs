// Builds the six small molecules drawn by click effects: public/data/molecules/clicks.json
// Water and carbon dioxide use their published lengths and angles. The other four are read from crystal structures in the
// Crystallography Open Database (CC0). Run once: node scripts/build-click-molecules.mjs
import assert from "node:assert/strict";
import { writeFileSync } from "node:fs";

const dist = (p, q) => Math.hypot(...p.map((v, i) => v - q[i]));
const RADIUS = { H: 0.31, C: 0.76, N: 0.71, O: 0.66 };
const bonded = (p, q) => !(p.element === "H" && q.element === "H") && dist(p.at, q.at) < RADIUS[p.element] + RADIUS[q.element] + 0.25;

/** Atoms of one molecule from a structure file, in ångström. `centred` molecules sit on an inversion centre, so the file holds half. */
async function crystal(entry, formula, bondCount, centred = false) {
  const cif = await (await fetch(`https://www.crystallography.net/cod/${entry}.cif`)).text();
  const num = (key) => parseFloat(cif.match(new RegExp(`^${key}\\s+(\\S+)`, "m"))[1]);
  const [a, b, c] = ["a", "b", "c"].map((k) => num(`_cell_length_${k}`));
  const [al, be, ga] = ["alpha", "beta", "gamma"].map((k) => (num(`_cell_angle_${k}`) * Math.PI) / 180);
  const cx = c * Math.cos(be);
  const cy = (c * (Math.cos(al) - Math.cos(be) * Math.cos(ga))) / Math.sin(ga);
  const cartesian = ([x, y, z]) => [a * x + b * Math.cos(ga) * y + cx * z, b * Math.sin(ga) * y + cy * z, Math.sqrt(c * c - cx * cx - cy * cy) * z];

  const lines = cif.split(/^loop_\s*$/m).find((l) => l.includes("_atom_site_fract_x")).trim().split("\n").map((l) => l.trim());
  const columns = lines.filter((l) => l.startsWith("_atom_site_"));
  const cell = (row, name) => row[columns.indexOf(`_atom_site_${name}`)];
  const sites = lines
    .slice(columns.length)
    .map((l) => l.split(/\s+/))
    .filter((row) => row.length === columns.length && !(parseFloat(cell(row, "occupancy") ?? "1") < 1))
    .map((row) => ({ element: cell(row, "label").match(/^[A-Z]/)[0], f: ["x", "y", "z"].map((k) => parseFloat(cell(row, `fract_${k}`))) }));
  const all = sites.map((s) => ({ element: s.element, at: cartesian(s.f) }));
  if (centred) {
    // The centre is the corner of the cell closest to the half molecule.
    const corner = [0, 1, 2].map((i) => Math.round((sites.reduce((s, x) => s + x.f[i], 0) / sites.length) * 2) / 2);
    all.push(...sites.map((s) => ({ element: s.element, at: cartesian(s.f.map((v, i) => 2 * corner[i] - v)) })));
  }

  // The first group of connected atoms with the right formula is the molecule.
  const left = new Set(all);
  while (left.size) {
    const group = [left.values().next().value];
    left.delete(group[0]);
    for (const atom of group)
      for (const other of left)
        if (bonded(atom, other)) {
          group.push(other);
          left.delete(other);
        }
    const counts = Object.entries(Object.groupBy(group, (x) => x.element)).map(([e, list]) => e + list.length).sort().join("");
    if (counts !== formula) continue;
    const bonds = group.flatMap((p, i) => group.flatMap((q, j) => (j > i && bonded(p, q) ? [[i, j]] : [])));
    assert.equal(bonds.length, bondCount, `${entry}: bonds`);
    return { atoms: group, bonds };
  }
  throw new Error(`${entry}: no molecule ${formula}`);
}

/** Turns the molecule so its widest side faces the visitor, and centres it. */
function faceOn({ atoms, bonds }) {
  const centre = [0, 1, 2].map((i) => atoms.reduce((s, x) => s + x.at[i], 0) / atoms.length);
  let points = atoms.map((x) => x.at.map((v, i) => v - centre[i]));
  // Jacobi: rotate in one plane at a time until the spread along each axis is independent.
  for (let sweep = 0; sweep < 30; sweep++)
    for (const [i, j] of [[0, 1], [0, 2], [1, 2]]) {
      const s = (p, q) => points.reduce((sum, v) => sum + v[p] * v[q], 0);
      const t = Math.atan2(2 * s(i, j), s(i, i) - s(j, j)) / 2;
      points = points.map((v) => {
        const w = [...v];
        w[i] = v[i] * Math.cos(t) + v[j] * Math.sin(t);
        w[j] = v[j] * Math.cos(t) - v[i] * Math.sin(t);
        return w;
      });
    }
  const spread = [0, 1, 2].map((i) => Math.max(...points.map((v) => v[i])) - Math.min(...points.map((v) => v[i])));
  const order = [0, 1, 2].sort((p, q) => spread[q] - spread[p]);
  // Reordering axes can mirror the molecule, which matters for glucose. A sign change puts it back.
  const flip = [[0, 1, 2], [1, 2, 0], [2, 0, 1]].some((even) => even.join() === order.join()) ? 1 : -1;
  return {
    elements: atoms.map((x) => x.element).join(""),
    positions: points.map((v) => order.map((k, i) => Math.round(v[k] * (i === 2 ? flip : 1) * 100) / 100)),
    bonds,
  };
}

const half = (104.5 / 2) * (Math.PI / 180);
const water = {
  atoms: [
    { element: "O", at: [0, 0, 0] },
    { element: "H", at: [0.96 * Math.sin(half), 0.96 * Math.cos(half), 0] },
    { element: "H", at: [-0.96 * Math.sin(half), 0.96 * Math.cos(half), 0] },
  ],
  bonds: [[0, 1], [0, 2]],
};
const carbonDioxide = {
  atoms: [
    { element: "C", at: [0, 0, 0] },
    { element: "O", at: [1.16, 0, 0] },
    { element: "O", at: [-1.16, 0, 0] },
  ],
  // The third number is the bond order.
  bonds: [[0, 1, 2], [0, 2, 2]],
};

const [benzene, glucose, aspirin, caffeine] = await Promise.all([
  crystal(2100348, "C6H6", 12, true),
  crystal(1558408, "C6H12O6", 24),
  crystal(4506597, "C9H8O4", 21),
  crystal(4504310, "C8H10N4O2", 25),
]);
const file = Object.fromEntries(
  Object.entries({ water, carbonDioxide, benzene, glucose, aspirin, caffeine }).map(([name, molecule]) => [name, faceOn(molecule)]),
);
for (const [name, { positions }] of Object.entries(file)) assert.ok(positions.flat().every(Number.isFinite), name);
// D-glucose, not its mirror image: the signed volume around C5 (the ring carbon that carries CH2OH) keeps its hand.
{
  const before = glucose.atoms.map((x) => x.at);
  const after = file.glucose.positions;
  const hand = (p, [i, j, k, l]) => {
    const [u, v, w] = [j, k, l].map((n) => p[n].map((x, d) => x - p[i][d]));
    return Math.sign(u[0] * (v[1] * w[2] - v[2] * w[1]) - u[1] * (v[0] * w[2] - v[2] * w[0]) + u[2] * (v[0] * w[1] - v[1] * w[0]));
  };
  const centre = glucose.atoms.findIndex((x, i) => x.element === "C" && glucose.bonds.filter((b) => b.includes(i)).length === 4);
  const around = [centre, ...glucose.bonds.filter((b) => b.includes(centre)).map((b) => b.find((n) => n !== centre))].slice(0, 4);
  assert.equal(hand(before, around), hand(after, around), "glucose was mirrored");
}
writeFileSync("public/data/molecules/clicks.json", JSON.stringify(file));
console.log(Object.entries(file).map(([name, m]) => `${name}: ${m.elements.length} atoms, ${m.bonds.length} bonds`).join("\n"));
