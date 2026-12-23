"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { site } from "@/config/site";

const subscribe = (change: () => void) => {
  addEventListener("online", change);
  addEventListener("offline", change);
  return () => {
    removeEventListener("online", change);
    removeEventListener("offline", change);
  };
};

/** The page the visitor wanted. Only ever an address on this website. */
function wanted() {
  const from = new URL(new URLSearchParams(location.search).get("from") ?? "/", location.origin);
  return from.origin === location.origin ? from.pathname : "/";
}

/** The last five pages the worker stored, with the titles they were stored with. */
async function readSaved() {
  if (!("caches" in window)) return [];
  const cache = await caches.open("pages");
  const keys = [...(await cache.keys())].reverse().slice(0, 5);
  return Promise.all(
    keys.map(async (key) => {
      const href = new URL(key.url).pathname;
      if (href === "/") return { href, title: "Home" };
      const page = new DOMParser().parseFromString(await (await cache.match(key))!.text(), "text/html");
      return { href, title: page.title.replace(` | ${site.name}`, "") };
    }),
  );
}

export function OfflineStatus() {
  const online = useSyncExternalStore(subscribe, () => navigator.onLine, () => false);
  const [saved, setSaved] = useState<{ href: string; title: string }[]>([]);

  useEffect(() => {
    readSaved().then(setSaved, () => {});
  }, []);

  return (
    <>
      {/* A pipe with an open gap. It closes when the connection returns. */}
      <svg viewBox="0 0 220 40" className="h-12 w-auto" aria-hidden>
        <path d="M0 20H85M85 4V36" stroke="var(--ink)" strokeWidth="12" className="transition-transform duration-700" style={{ transform: online ? "translateX(19px)" : "none" }} />
        <path d="M135 20H220M135 4V36" stroke="var(--pipe)" strokeWidth="12" className="transition-transform duration-700" style={{ transform: online ? "translateX(-19px)" : "none" }} />
      </svg>
      <h1 className="display mt-10">{online ? "You are connected again." : "You are offline."}</h1>
      <p role="status" className="lead mt-4 max-w-md text-muted">
        {online ? "The page you wanted can be opened now." : "This page has not been saved on your device."}
      </p>
      {/* A full load on purpose: it goes back through the worker. */}
      <button type="button" onClick={() => location.replace(wanted())} className="btn btn-primary mt-7">
        {online ? "Open the page" : "Try again"}
      </button>

      <div className="mt-14 grid gap-x-16 gap-y-10 md:grid-cols-2">
        <div>
          <h2 className="subhead">{saved.length ? "Saved on this device" : "Pages you open are kept here"}</h2>
          {saved.length ? (
            <ul className="mt-3">
              {saved.map(({ href, title }) => (
                <li key={href}>
                  <a href={href} className="link inline-block py-2.5">
                    {title}
                  </a>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-3 max-w-sm text-muted">Next time you lose your connection, you can still read the ones you visited.</p>
          )}
        </div>
        <div>
          <h2 className="subhead">Calls still work</h2>
          <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="link mt-3 inline-block py-2.5 tabular-nums">
            {site.phone}
          </a>
          {site.draft && <p className="small text-muted">A sample number, to be replaced.</p>}
        </div>
      </div>
    </>
  );
}
