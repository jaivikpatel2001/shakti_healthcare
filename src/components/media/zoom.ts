/** Millimetres across the film frame at its three key moments: the range, the dish, one crystal face. */
export const SPANS = { wide: [46.8, 156, 0.235], tall: [33, 132, 0.2] };
/** Film time (0 to 1) at which the whole dish is in view. */
export const DISH = 0.56;

/** How far between key moments the camera is at film time `t`, and how wide the frame is. The on-page ruler and asset-source/render/stills.py share this. */
export function zoom(t: number, spans: number[]) {
  const leg = t < DISH ? 0 : 1;
  const u = leg ? (t - DISH) / (1 - DISH) : t / DISH;
  const eased = u * u * (3 - 2 * u);
  return { leg, eased, span: spans[leg] * (spans[leg + 1] / spans[leg]) ** eased };
}

/** The longest round length (1, 2 or 5 of something) that fits in `room` pixels, for a scale bar. */
export function scaleBar(mmPerPixel: number, room: number) {
  const most = mmPerPixel * room;
  const power = 10 ** Math.floor(Math.log10(most));
  const mm = [5, 2, 1].find((n) => n * power <= most * 1.0001)! * power;
  const [size, unit] = [[10, "cm"] as const, [1, "mm"] as const, [1e-3, "µm"] as const].find(([s]) => mm >= s * 0.999) ?? ([1e-6, "nm"] as const);
  return { pixels: mm / mmPerPixel, label: `${Number((mm / size).toPrecision(1))} ${unit}` };
}

/** Reads a value off a list of [position, value] stops, straight lines in between. */
export function along(stops: number[][], at: number) {
  const next = stops.findIndex(([position]) => position >= at);
  if (next < 1) return stops[next === 0 ? 0 : stops.length - 1][1];
  const [[a, from], [b, to]] = [stops[next - 1], stops[next]];
  return from + ((to - from) * (at - a)) / (b - a);
}
