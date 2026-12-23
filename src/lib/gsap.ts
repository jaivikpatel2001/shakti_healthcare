import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/** Same condition as the `stage:` CSS variant in globals.css. Keep the two in step. */
export const STAGE = "(min-width: 64rem) and (min-height: 38rem) and (prefers-reduced-motion: no-preference)";

export { gsap, ScrollTrigger, useGSAP };
