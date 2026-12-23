import { REST, type View } from "./engine";

/** How each material is drawn under the microscope. Typical crystal shapes, not measurements of a batch. */
const looks: Record<string, Partial<View>> = {
  aspirin: { habit: 3, height: 900, filter: 0.7, x: 3100, y: 900 },
  metronidazole: { height: 760, filter: 1.1, x: -2500, y: 4100 },
  "diclofenac-sodium": { habit: 3, height: 1500, filter: 0.3, x: 8100, y: 300, size: 0.8 },
  "salicylic-acid": { habit: 1, height: 1100, filter: 0.5, x: 500, y: -5200 },
  "2-methyl-5-nitroimidazole": { height: 1250, filter: 1.9, x: 7000, y: 7000 },
  "diclofenac-lactam": { height: 480, filter: 0.9, x: -6000, y: -900 },
  "calcium-hydrogen-phosphate": { habit: 3, height: 620, filter: 1.5, x: -7000, y: 5200, size: 0.7 },
  "calcium-carbonate": { height: 1700, filter: 0.2, x: 2000, y: -8000, size: 0.7 },
  "magnesium-hydroxide": { habit: 3, height: 2000, filter: 2.4, x: -3000, y: -3000, size: 0.6 },
};
export const lookOf = (id: string): View => ({ ...REST, dense: 0.75, ...looks[id] });
export const stillOf = (id: string) => `/images/scope/products/${id}.webp`;
