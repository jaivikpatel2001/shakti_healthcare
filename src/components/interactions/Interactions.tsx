"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const Cursor = dynamic(() => import("./Cursor").then((file) => file.Cursor), { ssr: false });
const ClickEffects = dynamic(() => import("./ClickEffects").then((file) => file.ClickEffects), { ssr: false });

const CHOICE = "own-pointer";
const read = () => {
  try {
    return localStorage.getItem(CHOICE) === "yes";
  } catch {
    return false; // Storage can be blocked.
  }
};

/** Loads the pointer and the click effects once the page is idle, and only where they make sense. */
export function Interactions() {
  const [on, setOn] = useState({ pointer: false, clicks: false });

  useEffect(() => {
    const mouse = matchMedia("(hover: hover) and (pointer: fine) and (forced-colors: none)");
    const still = matchMedia("(prefers-reduced-motion: reduce)");
    const saver = (navigator as { connection?: { saveData?: boolean } }).connection?.saveData ?? false;
    const update = () => setOn({ pointer: mouse.matches && !still.matches && !read(), clicks: !still.matches && !saver });
    const start = () => ("requestIdleCallback" in window ? requestIdleCallback(update, { timeout: 3000 }) : setTimeout(update, 500));
    if (document.readyState === "complete") start();
    else addEventListener("load", start, { once: true });
    mouse.addEventListener("change", update);
    still.addEventListener("change", update);
    addEventListener(CHOICE, update);
    return () => {
      removeEventListener("load", start);
      mouse.removeEventListener("change", update);
      still.removeEventListener("change", update);
      removeEventListener(CHOICE, update);
    };
  }, []);

  return (
    <>
      {on.clicks && <ClickEffects />}
      {on.pointer && <Cursor />}
    </>
  );
}

/** For people who enlarge or recolour their pointer: a website cannot see that setting, so it has to be a choice. */
export function PointerSwitch({ className = "" }: { className?: string }) {
  const [own, setOwn] = useState(false);
  // eslint-disable-next-line react-hooks/set-state-in-effect -- the saved choice exists only in the browser
  useEffect(() => setOwn(read()), []);

  return (
    <label className={`hidden cursor-pointer items-center gap-2.5 pointer-fine:inline-flex motion-reduce:hidden ${className}`}>
      <input
        type="checkbox"
        checked={own}
        onChange={(event) => {
          setOwn(event.target.checked);
          try {
            localStorage.setItem(CHOICE, event.target.checked ? "yes" : "no");
          } catch {
            // Storage can be blocked; nothing changes then.
          }
          dispatchEvent(new Event(CHOICE));
        }}
        className="size-4 accent-brand-teal"
      />
      Use my own pointer
    </label>
  );
}
