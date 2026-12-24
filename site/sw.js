/* MOONSHINE offline helper: keeps the last copy of this site's own files so it opens without a connection.
   Network first, so a new upload shows as soon as the phone is online. Never stores weather, space-weather
   or any other outside request, and never stores anything a visitor types (that stays in the browser's own storage).
   v5 (Dec 19): the birthplace list (ref/cities.json) is kept from the first visit, so the birthplace box works with no
   connection even if it was never used online. Cloudflare answers privacy.html and index.html with a redirect, and a
   browser will not open a page from a redirected copy, so this keeps clean copies; a page it has no copy of opens
   the newest copy of the app. */
const CACHE = "moonshine-v5";
const CORE = ["./", "./index.html", "./privacy.html", "./manifest.webmanifest", "./icon-192.png", "./icon-512.png", "./apple-touch-icon.png", "./ref/englib.json", "./ref/cities.json"];
const clean = res => res && res.redirected
  ? res.blob().then(b => new Response(b, {status: res.status, statusText: res.statusText, headers: res.headers}))
  : Promise.resolve(res);
self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => Promise.all(CORE.map(u =>
    fetch(new Request(u, {cache: "reload"})).then(res => {
      if (!res.ok) throw new Error(u + " answered " + res.status);
      return clean(res).then(x => c.put(u, x));
    })
  ))).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const r = e.request;
  if (r.method !== "GET") return;
  const u = new URL(r.url);
  if (u.origin !== self.location.origin) return; // outside services always go straight to the network
  e.respondWith(
    fetch(r).then(res => {
      if (res && res.ok && res.type === "basic") { const cp = res.clone(); clean(cp).then(x => caches.open(CACHE).then(c => c.put(r, x))); }
      return res;
    }).catch(() => caches.match(r, {ignoreSearch: true})
      .then(m => m || (r.mode === "navigate" && /\/[^/.]+$/.test(u.pathname) ? caches.match(u.pathname + ".html") : m))
      .then(m => m || (r.mode === "navigate" ? caches.match("./").then(x => x || caches.match("./index.html")) : undefined))
      .then(m => m ? clean(m) : Response.error()))
  );
});
