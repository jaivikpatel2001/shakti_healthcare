import { REST, TARGET, type View } from "./engine";

/** The scroll story in screens: 0 is the top of the page. The camera falls until LANDED, the view closes to a round glass until STATIONS, then seven stops. */
export const LANDED = 3.3;
export const STATIONS = 4.5;
export const STOP = 0.8;
export const SEALED = STATIONS + 6 * STOP + 0.35;
/** One screen of the track is the stage itself. */
export const LENGTH = SEALED + 0.75 + 1;

export const clamp = (x: number, low = 0, high = 1) => Math.min(high, Math.max(low, x));
export const ease = (x: number) => clamp(x) ** 2 * (3 - 2 * clamp(x));
export const between = (s: number, from: number, to: number) => ease((s - from) / (to - from));
const mix = (a: number, b: number, x: number) => a + (b - a) * x;

/** Height of the view in micrometres at points of the fall. In between it shrinks by a steady share, as a steady dive does. */
const FALL = [[0, 62000], [0.7, 30000], [1.4, 8600], [2.1, 1900], [2.7, 900], [LANDED - 0.2, 300], [LANDED + 0.4, 290]];
export function heightAt(s: number) {
  const i = clamp(FALL.findIndex(([at]) => at > s), 1, FALL.length - 1);
  const end = s >= FALL[FALL.length - 1][0];
  const [[from, a], [to, b]] = [FALL[i - 1], FALL[i]];
  return end ? 290 : Math.exp(mix(Math.log(a), Math.log(b), clamp((s - from) / (to - from))));
}

/** What the material looks like at each of the seven stops. `spin` is in turns of the vessel per second. */
const STATES: (Partial<View> & { spin?: number })[] = [
  { height: 1500, crossed: 0, dense: 0.92, grown: 1, liquid: 0 },
  { height: 1500, crossed: 0, dense: 0.55, grown: 0, liquid: 1 },
  { height: 820, crossed: 1, dense: 0.55, grown: 1, liquid: 0.12 },
  { height: 1150, crossed: 1, dense: 1, grown: 1, liquid: 0, spin: 0.22 },
  { height: 1150, crossed: 0, dense: 0.62, grown: 1, liquid: 0, spin: 0.04 },
  { height: 1500, crossed: 0, dense: 0.8, grown: 1, liquid: 0, size: 0.55, mesh: 1 },
  { height: 2300, crossed: 0, dense: 1, grown: 1, liquid: 0, size: 0.5 },
];
const NAMES = ["height", "crossed", "dense", "grown", "liquid", "size", "mesh"] as const;

/** Where the line stands: 0 at the first machine, 6 at the last. It rests at each stop and moves quickly between them. */
export function stationAt(s: number) {
  const t = clamp((s - STATIONS) / STOP, 0, 6);
  const i = Math.floor(t);
  return i + between(t - i, 0.3, 0.8);
}

/** Scroll position at which a stop is at rest. */
export const restAt = (station: number) => STATIONS + station * STOP + 0.05;

export type Glass = { x: number; y: number; r: number };

/** The round glass of the seven stops, for a stage of this size. */
export function glassFor(width: number, height: number): Glass {
  if (width >= 1024) return { x: width * 0.665, y: height * 0.495, r: Math.min(height * 0.175, width * 0.14) };
  const r = Math.min(height * 0.115, width * 0.25);
  return { x: width / 2, y: 126 + r * 2.4, r }; // Clear of the header and the title above the machine.
}

/** The picture for one scroll position. `aim` is the pointer, -1 to 1 across the stage: it turns the filters a little. */
export function viewAt(s: number, width: number, height: number, aim = 0): { view: View; spin: number } {
  const phone = width < 1024;
  const glass = glassFor(width, height);
  const centred = between(s, 0.2, 1.6);
  const closing = between(s, LANDED + 0.3, STATIONS - 0.2);
  // The slide never lies under the words: beside them on a wide screen, below them on a phone.
  const start = phone ? { left: 0.62, top: 0.8, wider: 1.5 } : { left: 0.84, top: 0.73, wider: 1 };
  const fall: View = {
    ...REST,
    ...TARGET,
    left: mix(mix(start.left, 0.5, centred), glass.x / width, closing),
    top: mix(mix(start.top, phone ? 0.4 : 0.5, centred), glass.y / height, closing),
    height: heightAt(s) * mix(start.wider, phone ? 1.25 : 1, centred),
    turn: 0.32 + between(s, 0, LANDED) * 0.5,
    filter: 0.35 + s * 0.42 + aim * 0.35,
    crossed: between(s, 1.9, 2.5),
    bed: 0,
  };
  if (s < STATIONS - 0.35) return { view: fall, spin: 0 };

  const t = stationAt(s);
  const [i, f] = [Math.floor(t), t % 1];
  const [from, to] = [STATES[i], STATES[Math.min(6, i + 1)]];
  const arrived = between(s, STATIONS - 0.35, STATIONS);
  const view = { ...fall, filter: 1.6 + t * 0.9 + aim * 0.35, bed: arrived };
  for (const name of NAMES) {
    const here = mix(from[name] ?? REST[name], to[name] ?? REST[name], f);
    view[name] = mix(fall[name], here, arrived);
  }
  // The glass shows the same patch at every stop: only the state of the powder changes. Heights are for the glass, not for the stage.
  view.height = mix(fall.height, (mix(from.height!, to.height!, f) * height) / (glass.r * 2), arrived);
  // Crystals grow while the third stop is on screen, not before it arrives.
  if (t > 1 && t < 2.02) view.grown = between(s, STATIONS + 1.55 * STOP, STATIONS + 2.25 * STOP);
  return { view, spin: mix(from.spin ?? 0, to.spin ?? 0, f) * arrived };
}

/** "26 mm" or "640 µm". */
export const measure = (micrometres: number) => (micrometres >= 1000 ? `${(micrometres / 1000).toFixed(micrometres < 10000 ? 1 : 0)} mm` : `${Math.round(micrometres / 10) * 10} µm`);
