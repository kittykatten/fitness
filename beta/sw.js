// Fitness service worker: the app opens fast and works offline.
// Pages are fetched fresh when online (so updates show up), cached copies are used offline.
// Keep in step with APP_VERSION in index.html (the build number in parentheses).
const VERSION = "b75";
const PREFIX = "fitness-beta-";   // the beta keeps its own cache
const CACHE = PREFIX + VERSION;
const SHELL = ["./", "index.html", "../data/lmv.json", "manifest.webmanifest", "../icons/icon-192.png", "../icons/icon-512.png"];
const FB = "https://www.gstatic.com/firebasejs/";   // versioned files that never change
const LIBS = ["app", "auth", "firestore"].map(n => FB + "10.12.2/firebase-" + n + ".js");
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => Promise.all([c.addAll(SHELL), c.addAll(LIBS).catch(() => {})])).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith(PREFIX) && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET") return;
  const keep = r => { if (r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); } return r; };
  if (url.href.startsWith(FB)) { e.respondWith(caches.match(e.request).then(r => r || fetch(e.request).then(keep))); return; }
  if (url.origin !== self.location.origin) return;
  e.respondWith(fetch(e.request).then(keep).catch(() => caches.open(CACHE).then(c => c.match(e.request).then(r => r || (e.request.mode === "navigate" ? c.match("index.html") : Response.error())))));
});
