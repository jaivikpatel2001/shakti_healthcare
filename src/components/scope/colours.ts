/**
 * The colours a crystal shows between two crossed polarising filters (the Michel-Lévy chart), calculated and not painted.
 * A path difference of G nanometres lets through sin²(πG / wavelength) of each wavelength. Summed over daylight, that is a colour.
 */
export const DEEPEST = 2400;

const bell = (x: number, peak: number, left: number, right: number) => Math.exp(-0.5 * ((x - peak) * (x < peak ? left : right)) ** 2);
/** What the eye makes of one wavelength: the fit by Wyman, Sloan and Shirley to the CIE 1931 tables. */
const eye = (w: number) => [
  1.056 * bell(w, 599.8, 0.0264, 0.0323) + 0.362 * bell(w, 442, 0.0624, 0.0374) - 0.065 * bell(w, 501.1, 0.049, 0.0382),
  0.821 * bell(w, 568.8, 0.0213, 0.0247) + 0.286 * bell(w, 530.9, 0.0613, 0.0322),
  1.217 * bell(w, 437, 0.0845, 0.0278) + 0.681 * bell(w, 459, 0.0385, 0.0725),
];
const WAVES = Array.from({ length: 65 }, (_, i) => 390 + i * 5).map((w) => ({ w, xyz: eye(w) }));
const WHITE = [0, 1, 2].map((i) => WAVES.reduce((sum, { xyz }) => sum + xyz[i], 0));
const TO_SRGB = [
  [3.2406, -1.5372, -0.4986],
  [-0.9689, 1.8758, 0.0415],
  [0.0557, -0.204, 1.057],
];
const D65 = [0.9505, 1, 1.089];

/** Red, green and blue from 0 to 1, as a screen expects them. */
export function interference(difference: number) {
  const xyz = [0, 1, 2].map((i) => (D65[i] * WAVES.reduce((sum, wave) => sum + wave.xyz[i] * Math.sin((Math.PI * difference) / wave.w) ** 2, 0)) / WHITE[i]);
  const linear = TO_SRGB.map((row) => row.reduce((sum, factor, i) => sum + factor * xyz[i], 0));
  // Colours no screen can show are pulled towards grey until they fit.
  const low = Math.min(0, ...linear);
  return linear.map((value) => {
    const v = Math.min(1, value - low);
    return v <= 0.0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - 0.055;
  });
}

/** One row of `length` colours from no difference to DEEPEST. */
export const strip = (length: number) =>
  Uint8Array.from(Array.from({ length }, (_, i) => [...interference((i / (length - 1)) * DEEPEST).map((v) => Math.round(v * 255)), 255]).flat());
