/** Wavelength of the copper X-ray used in most powder instruments, in ångström. */
const COPPER = 1.5406;

/** Rock-salt crystals: the edge of the unit cell in ångström, and each line as [h² + k² + l², height]. Published reference data. */
export const salts = {
  potassium: { name: "Potassium chloride", edge: 6.2931, lines: [[4, 100], [8, 59], [12, 23], [16, 8], [20, 20], [24, 13]] },
  sodium: { name: "Sodium chloride", edge: 5.6402, lines: [[3, 13], [4, 100], [8, 55], [11, 2], [12, 15], [16, 6], [20, 11], [24, 7]] },
} as const;
export type Salt = (typeof salts)[keyof typeof salts];

/** Bragg's law: the angle at which planes this far apart send the beam back, in degrees. */
export const angle = (edge: number, sum: number) => (2 * Math.asin((COPPER * Math.sqrt(sum)) / (2 * edge)) * 180) / Math.PI;

export const lines = ({ edge, lines }: Salt) => lines.map(([sum, height]) => ({ at: angle(edge, sum), height }));

/** Height of the pattern at one angle: each line spread as an instrument spreads it. */
export const heightAt = (salt: Salt, at: number) => lines(salt).reduce((total, line) => total + line.height / (1 + ((at - line.at) / 0.14) ** 2), 1.2);
