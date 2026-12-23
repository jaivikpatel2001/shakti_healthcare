// Turns a published crystal structure into the small data file the 3D scene reads.
// Source: Crystallography Open Database entry 2007205 (CC0), paracetamol form I at 150 K.
// Run once: node scripts/build-molecule.mjs
import assert from "node:assert/strict";
import { writeFileSync } from "node:fs";

const cif = await (await fetch("https://www.crystallography.net/cod/2007205.cif")).text();
const num = (key) => parseFloat(cif.match(new RegExp(`^${key}\\s+(\\S+)`, "m"))[1]);
const [a, b, c, beta] = ["_cell_length_a", "_cell_length_b", "_cell_length_c", "_cell_angle_beta"].map(num);
const rad = (beta * Math.PI) / 180;
const toCartesian = ([x, y, z]) => [a * x + c * Math.cos(rad) * z, b * y, c * Math.sin(rad) * z];

// Atom table
const loop = cif.split(/^loop_\s*$/m).find((l) => l.includes("_atom_site_fract_x"));
const lines = loop.trim().split("\n").map((l) => l.trim());
const columns = lines.filter((l) => l.startsWith("_"));
const at = (name) => columns.indexOf(name);
const atoms = lines
  .slice(columns.length)
  .map((l) => l.split(/\s+/))
  .filter((r) => r.length === columns.length)
  .map((r) => ({
    element: r[at("_atom_site_label")].match(/^(Cl|[A-Z])/)[0],
    f: ["x", "y", "z"].map((k) => parseFloat(r[at(`_atom_site_fract_${k}`)])),
  }));
const count = (e) => atoms.filter((x) => x.element === e).length;
assert.deepEqual([count("C"), count("H"), count("N"), count("O")], [8, 9, 1, 2], "not C8H9NO2");

// Heavy atoms first, so the lattice can use the front of the same list.
atoms.sort((p, q) => (p.element === "H") - (q.element === "H"));
const centre = [0, 1, 2].map((i) => atoms.reduce((s, x) => s + x.f[i], 0) / atoms.length);
const local = atoms.map((x) => toCartesian(x.f.map((v, i) => v - centre[i])));
const dist = (p, q) => Math.hypot(...p.map((v, i) => v - q[i]));
const bonds = [];
for (let i = 0; i < atoms.length; i++)
  for (let j = i + 1; j < atoms.length; j++) {
    const h = [atoms[i], atoms[j]].filter((x) => x.element === "H").length;
    if (h < 2 && dist(local[i], local[j]) < (h ? 1.2 : 1.65)) bonds.push([i, j]);
  }
assert.equal(bonds.length, 20, "20 atoms and one ring need 20 bonds");
assert.equal(bonds.filter(([i, j]) => atoms[i].element !== "H" && atoms[j].element !== "H").length, 11);

// The four molecules of the P 21/n cell: a 3x3 matrix (diagonal, in fractions) plus the centre of each.
const symmetry = [
  { sign: [1, 1, 1], shift: [0, 0, 0] },
  { sign: [-1, 1, -1], shift: [0.5, 0.5, 0.5] },
  { sign: [-1, -1, -1], shift: [0, 0, 0] },
  { sign: [1, -1, 1], shift: [0.5, 0.5, 0.5] },
];
assert.match(cif, /P 1 21\/n 1/);
const round = (v) => Math.round(v * 1000) / 1000;
// For a monoclinic cell with unique axis b these operations are the same diagonal matrix in Cartesian space.
const cell = symmetry.map(({ sign, shift }) => ({
  sign,
  at: toCartesian(centre.map((v, i) => sign[i] * v + shift[i])).map(round),
}));
const axes = [[1, 0, 0], [0, 1, 0], [0, 0, 1]].map((v) => toCartesian(v).map(round));

// Neighbouring molecules must touch without overlapping: proves the packing is right.
let nearest = Infinity;
const place = (m, t) => local.map((p) => p.map((v, i) => v * m.sign[i] + m.at[i] + t[i]));
const home = place(cell[0], [0, 0, 0]);
for (const [k, m] of cell.entries())
  for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) for (let l = -1; l <= 1; l++) {
    if (!k && !i && !j && !l) continue;
    const t = [0, 1, 2].map((n) => i * axes[0][n] + j * axes[1][n] + l * axes[2][n]);
    for (const p of home) for (const q of place(m, t)) nearest = Math.min(nearest, dist(p, q));
  }
assert.ok(nearest > 1.5 && nearest < 2.2, `closest contact ${nearest}`);

writeFileSync(
  "public/data/molecules/paracetamol.json",
  JSON.stringify({
    name: "Paracetamol",
    formula: "C8H9NO2",
    source: "Crystallography Open Database 2007205, CC0",
    elements: atoms.map((x) => x.element).join(""),
    positions: local.map((p) => p.map(round)),
    bonds,
    axes,
    cell,
  }),
);
console.log({ a, b, c, beta, bonds: bonds.length, nearestContact: nearest.toFixed(2) });
console.log(cif.match(/_publ_author_name[\s\S]*?(?=\n_|\nloop_)/)[0].trim(), cif.match(/_journal_(name_full|volume|page_first|year).*/g).join(" | "));
console.log(atoms.map((x, i) => `${i}${x.element}`).join(" "), JSON.stringify(bonds));
