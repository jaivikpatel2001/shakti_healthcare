import type Lenis from "lenis";

let lenis: Lenis | undefined;
export const setLenis = (next?: Lenis) => (lenis = next);

/** Glides to a height on the page, or jumps there for visitors who asked for less motion. */
export const glide = (top: number) => (lenis ? lenis.scrollTo(top, { duration: 1.2 }) : scrollTo({ top }));
