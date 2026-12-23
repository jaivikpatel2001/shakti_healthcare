import { Pipes } from "./Logo";

/** The two halves of the S slide together while the page loads. Timing lives in layout.tsx and globals.css, so this needs no JavaScript of its own. */
export const Preloader = () => (
  <div className="preloader fixed inset-0 z-50 place-content-center bg-floor" aria-hidden>
    <Pipes className="w-28 overflow-visible" />
  </div>
);
