"use client";

import { ArrowUp } from "lucide-react";
import { useLenis } from "lenis/react";
import { useScrolledPast } from "@/lib/useScrolledPast";

export function ScrollToTop() {
  const lenis = useLenis();
  const visible = useScrolledPast(700);

  return (
    <button
      type="button"
      onClick={() => (lenis ? lenis.scrollTo(0) : scrollTo({ top: 0 }))}
      aria-label="Scroll to top"
      inert={!visible}
      className={`fixed bottom-[calc(env(safe-area-inset-bottom)+var(--bar)+1.25rem)] right-4 z-30 grid size-12 place-items-center rounded border border-control bg-paper text-ink transition duration-300 hover:border-ink md:right-2.5 ${
        visible ? "" : "translate-y-3 opacity-0"
      }`}
    >
      <ArrowUp className="size-5" aria-hidden />
    </button>
  );
}
