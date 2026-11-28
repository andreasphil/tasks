self.addEventListener("install", () => self.skipWaiting());

self.addEventListener("activate", (event) => event.waitUntil(self.clients.claim()));

self.addEventListener("message", (event) => {
  if (event.data?.type === "cache") event.waitUntil(cacheUrls(event.data.urls));
});

self.addEventListener("fetch", (event) => {
  const url = new URL(event.request.url);
  if (event.request.method !== "GET" || url.origin !== location.origin) return;
  event.respondWith(networkFirst(event.request));
});

async function networkFirst(request) {
  const network = fetchAndCache(request);

  const fresh = await Promise.race([network, wait(3000)]);
  if (fresh && fresh.type !== "error") return fresh;

  return (await caches.match(request)) ?? network;
}

async function fetchAndCache(request) {
  try {
    const response = await fetch(request);
    if (response.ok) await put(request, response.clone());
    return response;
  } catch {
    return Response.error();
  }
}

async function cacheUrls(urls) {
  const sameOrigin = urls.filter((url) => new URL(url).origin === location.origin);
  await Promise.allSettled(
    sameOrigin.map(async (url) => {
      if (await caches.match(url)) return;
      const response = await fetch(url);
      if (response.ok) await put(new Request(url), response);
    }),
  );
}

async function put(request, response) {
  const cache = await caches.open("tasks");
  await removeOtherVersions(cache, request.url);
  await cache.put(request, response);
}

/** Deletes cached copies of a hashed build asset that belong to other builds. */
async function removeOtherVersions(cache, url) {
  const name = unhashed(url);
  if (!name) return;

  const keys = await cache.keys();
  const stale = keys.filter((key) => key.url !== url && unhashed(key.url) === name);
  await Promise.all(stale.map((key) => cache.delete(key)));
}

function unhashed(url) {
  const { pathname } = new URL(url);
  if (!pathname.includes("/assets/")) return undefined;
  return pathname.replace(/-[\w-]{8}(\.\w+)$/, "$1");
}

function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
