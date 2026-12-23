// Keeps visited pages working without a connection. Rules and reasons: docs/pwa-guidelines.md.
// To remove it from every visitor's browser, publish scripts/sw-remove.js in its place.
const PAGES = "pages";
const FILES = "files";
const PICTURES = "pictures";
const OFFLINE = "offline";

/** Stores a good answer and drops the oldest entries over the limit. */
async function keep(name, key, response, limit) {
  if (!response.ok || response.type !== "basic" || response.redirected) return;
  const cache = await caches.open(name);
  await cache.put(key, response);
  const keys = await cache.keys();
  await Promise.all(keys.slice(0, Math.max(0, keys.length - limit)).map((old) => cache.delete(old)));
}

/** Saves the offline page with every file it needs, and drops the files of an older release. */
async function saveOffline() {
  const response = await fetch("/offline", { cache: "no-store" });
  if (!response.ok) throw new Error("No offline page");
  const html = await response.clone().text();
  const files = [...new Set(html.match(/\/_next\/static\/[^"'\\\s)<]+/g))];
  const cache = await caches.open(OFFLINE);
  const saved = (await cache.keys()).map(({ url }) => url.slice(location.origin.length));
  await cache.addAll(files.filter((file) => !saved.includes(file)));
  await cache.put("/offline", response);
  await Promise.all(saved.filter((file) => file !== "/offline" && !files.includes(file)).map((file) => cache.delete(file)));
}

let refreshed;

/** Always the live page when there is a connection. The key has no query, so nothing a visitor typed is stored. */
async function page(event) {
  const { pathname } = new URL(event.request.url);
  try {
    const response = (await event.preloadResponse) ?? (await fetch(event.request));
    // Once each time the worker wakes up, so the saved offline page follows new releases.
    refreshed ??= saveOffline().catch(() => (refreshed = undefined));
    event.waitUntil(refreshed);
    if (pathname !== "/offline") event.waitUntil(keep(PAGES, pathname, response.clone(), 40));
    return response;
  } catch {
    return (await caches.match(pathname)) ?? Response.redirect(`/offline?from=${encodeURIComponent(pathname)}`);
  }
}

async function storedFirst(event, name, limit) {
  const stored = await caches.match(event.request);
  if (stored) return stored;
  const response = await fetch(event.request);
  event.waitUntil(keep(name, event.request, response.clone(), limit));
  return response;
}

async function storedThenRefreshed(event) {
  const live = fetch(event.request);
  // A full or blocked store must never keep a picture from showing, so saving happens on the side.
  event.waitUntil(live.then((response) => keep(PICTURES, event.request, response.clone(), 60)).catch(() => {}));
  return (await caches.match(event.request)) ?? live;
}

self.addEventListener("install", (event) => {
  self.skipWaiting();
  event.waitUntil(saveOffline());
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      await Promise.all([self.clients.claim(), self.registration.navigationPreload?.enable()]);
      // The first page opened before this worker existed, so it is stored now.
      const open = await self.clients.matchAll({ type: "window" });
      const pages = new Set(open.map(({ url }) => new URL(url).pathname).filter((pathname) => pathname !== "/offline"));
      await Promise.all([...pages].map(async (pathname) => keep(PAGES, pathname, await fetch(pathname), 40)));
    })().catch(() => {}),
  );
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  const { origin, pathname, searchParams } = new URL(request.url);
  // Forms, other websites and page data between releases are never touched.
  if (request.method !== "GET" || origin !== location.origin || searchParams.has("_rsc") || request.headers.has("rsc")) return;
  if (request.mode === "navigate") event.respondWith(page(event));
  else if (pathname.startsWith("/_next/static/") || /^\/(icons\/|icon|apple-icon|manifest)/.test(pathname)) event.respondWith(storedFirst(event, FILES, 200));
  // The hero film's frames are about 7 MB, so the browser's own cache has to be enough for them.
  else if (/^\/(_next\/image|images\/)/.test(pathname) && !pathname.includes("/sequence-")) event.respondWith(storedThenRefreshed(event));
});
