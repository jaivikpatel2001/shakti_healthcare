import { useState } from "react";
import { ScrollTrigger, useGSAP } from "./gsap";

/** True once the page has scrolled past `edge`: pixels, or the id of an element whose bottom edge has to go by. Without that element, 24 pixels. */
export function useScrolledPast(edge: number | string) {
  const [past, setPast] = useState(false);
  useGSAP(() => {
    // The end sits far beyond the page: a trigger reports inactive at its own end, which would be the footer.
    const start = () => {
      if (typeof edge === "number") return edge;
      // Next keeps the page you came from in the document, hidden.
      const element = document.getElementById(edge);
      return element?.checkVisibility() ? element.getBoundingClientRect().bottom + scrollY : 24;
    };
    ScrollTrigger.create({ start, end: 1e6, onToggle: ({ isActive }) => setPast(isActive) });
  }, [edge]);
  return past;
}
