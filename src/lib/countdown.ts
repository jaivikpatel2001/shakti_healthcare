/** Days, hours, minutes and seconds left. Rounded up, so zero appears at the moment itself and not a second early. */
export function split(ms: number) {
  const seconds = Math.max(0, Math.ceil(ms / 1000));
  return [Math.floor(seconds / 86400), Math.floor(seconds / 3600) % 24, Math.floor(seconds / 60) % 60, seconds % 60];
}

/** The time on the server, because a visitor's own clock can be minutes off, and whether the website is open there. */
export async function askClock() {
  const sent = Date.now();
  const response = await fetch("/launch/clock", { cache: "no-store" });
  const { now, open } = (await response.json()) as { now: number; open: boolean };
  return { ahead: now - (sent + Date.now()) / 2, open };
}
