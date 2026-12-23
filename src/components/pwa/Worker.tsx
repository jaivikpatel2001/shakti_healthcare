"use client";

import { useEffect } from "react";
import { environment } from "@/config/environment";

/** Starts public/sw.js once the page has loaded. Only on the live site: while developing, stored files would hide changes. */
export function Worker() {
  useEffect(() => {
    if (!environment.built || !("serviceWorker" in navigator)) return;
    const start = () => navigator.serviceWorker.register("/sw.js", { updateViaCache: "none" }).catch(() => {});
    if (document.readyState === "complete") start();
    else addEventListener("load", start, { once: true });
    return () => removeEventListener("load", start);
  }, []);
  return null;
}
