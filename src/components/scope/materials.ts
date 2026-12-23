import { REST, type View } from "./engine";

/** Two views of the slide for the pages about steroids. They show the method, not a batch. Vitamin B12 is red and needs its own picture. */
export const slides: Record<string, { view: View; still: string }> = {
  steroids: { view: { ...REST, dense: 0.75, habit: 3, height: 900, filter: 0.7, x: 3100, y: 900 }, still: "/images/scope/plates.webp" },
  "steroids-under-development": { view: { ...REST, dense: 0.75, height: 760, filter: 1.1, x: -2500, y: 4100 }, still: "/images/scope/blocks.webp" },
};
