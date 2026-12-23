import { environment, type EnvironmentName } from "./environment";
import { site } from "./site";

/**
 * The opening of the live website. Every rule about it is in this file; proxy.ts and the launch page only ask.
 * The date and the switches are environment variables, so each website has its own: docs/launch.md.
 */
export const launch = {
  /** The moment of opening in milliseconds. Null while no date is set: then the page has no countdown and nothing opens. */
  at: environment.launchAt,
  timezone: environment.launchTimezone,
  /** The ribbon, the scissors and the confetti. Without them the page only says that the website is open. */
  ceremony: environment.launchCeremony,
  /** Whether /launch can be opened to look at it. Always on staging and on your computer, on the live website only when asked for. */
  preview: environment.name !== "production" || environment.launchPreview,
};

/** The opening as a person reads it, always in the time zone of the launch and never in the visitor's own. */
export const launchDate =
  launch.at === null
    ? null
    : new Intl.DateTimeFormat("en-IN", { weekday: "long", day: "numeric", month: "long", year: "numeric", hour: "numeric", minute: "2-digit", timeZoneName: "short", timeZone: launch.timezone }).format(launch.at);

type Rules = { name: EnvironmentName; at: number | null; override: string; ready: boolean };

/**
 * Whether visitors see the website or the launch page. Asked again for every request, so the website opens by itself at the set
 * moment, without a new build. It stays closed while the content still holds samples (site.draft), whatever the clock says.
 */
export function isOpen(now: number, { name, at, override, ready }: Rules = { name: environment.name, at: launch.at, override: environment.launchOverride, ready: !site.draft }) {
  if (name !== "production" || override === "open") return true;
  if (override === "hold" || at === null) return false;
  return ready && now >= at;
}
