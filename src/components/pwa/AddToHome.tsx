"use client";

import { SquarePlus } from "lucide-react";
import { useEffect, useState } from "react";

declare global {
  interface Window {
    /** The browser offers this once, sometimes before React starts, so the first script in layout.tsx catches it. */
    installOffer?: Event & { prompt: () => Promise<unknown> };
  }
}

/** One quiet line, only where installing can work. iPhones never offer it to websites, so there it explains the steps. */
export function AddToHome({ className = "" }: { className?: string }) {
  const [how, setHow] = useState<"button" | "steps">();

  useEffect(() => {
    const update = () => {
      const installed = matchMedia("(display-mode: standalone)").matches || ("standalone" in navigator && navigator.standalone === true);
      // iPads call themselves Macs, but no Mac has a touch screen.
      const apple = /iPhone|iPad/.test(navigator.userAgent) || (navigator.userAgent.includes("Mac") && navigator.maxTouchPoints > 1);
      setHow(installed ? undefined : window.installOffer ? "button" : apple ? "steps" : undefined);
    };
    const done = () => {
      window.installOffer = undefined;
      setHow(undefined);
    };
    update();
    addEventListener("beforeinstallprompt", update);
    addEventListener("appinstalled", done);
    return () => {
      removeEventListener("beforeinstallprompt", update);
      removeEventListener("appinstalled", done);
    };
  }, []);

  if (!how) return null;
  const label = (
    <>
      <SquarePlus className="size-5" aria-hidden /> {how === "button" ? "Install as an app" : "Add to home screen"}
    </>
  );
  return how === "button" ? (
    <button type="button" onClick={() => window.installOffer?.prompt()} className={`flex min-h-11 items-center gap-2 font-semibold ${className}`}>
      {label}
    </button>
  ) : (
    <details className={className}>
      <summary className="flex min-h-11 items-center gap-2 font-semibold">{label}</summary>
      <ol className="list-decimal space-y-1 pb-2 pl-5">
        <li>Tap Share in your browser.</li>
        <li>Choose Add to Home Screen.</li>
        <li>Tap Add.</li>
      </ol>
    </details>
  );
}
