/* ESP32 Tour service worker. It only makes the app's OWN files available offline.
 * - Files listed below: served from the cache first (works with no connection).
 * - version.json: always from the network (pwa.js compares it with the running version).
 * - Anything else (other origins, online links, POSTs): passed straight through, never touched or blocked.
 * - Updating (1.9.0): a new version takes over AS SOON AS it is installed (skipWaiting), whatever version is running.
 *   Every installed version of the app reloads itself on 'controllerchange', so opening the site is enough to update
 *   a phone. From 1.9.0, pwa.js delays that reload while a quiz or a text field is in use. The documents cache is kept.
 * - 2.0.1: pwa.js also shows an "Update now" bar as soon as the site has a newer version; a tap applies it at once.
 * - 2.1: the new worker also updates pages of OLD versions whose code cannot reload itself. Opening the site on a phone
 *   makes the browser fetch this sw.js; once it is active it asks every open page "are you current?". A page of 2.1 or
 *   later answers at once (and reloads by itself, waiting for the end of a quiz). A page that does not answer within
 *   10 s runs old code: the worker reloads it with client.navigate(), so it opens the new version. */
const CACHE = 'esp32tour-v{{VERSION}}';
const DOCS = 'esp32tour-docs-1';        // documents and PDF viewer: kept when the app is updated, not downloaded again
const FILES = {{FILES}};

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const c = await caches.open(CACHE);
    await c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' })));   // 'reload': never an old copy from the browser's own cache
    await self.skipWaiting();                                                // take over now: no phone stays on an old version
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('esp32tour-') && k !== CACHE && k !== DOCS).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
      .then(() => refreshOldPages()));
});

// Ask each open page whether it runs a version that updates itself (2.1 or later answers through the port).
// Silent pages run old code. Most old pages (1.9 to 2.0.1) reload by themselves within a second; one still there after
// 10 s is reloaded here, so it opens the version this worker has just cached. A page that is on screen and in use
// (perhaps in a quiz) gets up to 4 minutes, and is reloaded as soon as it leaves the screen.
const sleepSW = (ms) => new Promise((r) => setTimeout(r, ms));
async function refreshOldPages() {
  await sleepSW(500);
  const wins = await self.clients.matchAll({ type: 'window' });
  await Promise.all(wins.map(async (c) => {
    let answered = false;
    try {
      const ch = new MessageChannel();
      ch.port1.onmessage = () => { answered = true; };
      c.postMessage({ type: 'esp32tour-version', version: '{{VERSION}}' }, [ch.port2]);
    } catch (e) { return; }
    await sleepSW(10000);
    for (let waited = 0; !answered; waited += 5000) {
      const now = (await self.clients.matchAll({ type: 'window' })).find((x) => x.id === c.id);
      if (!now) return;                                                // closed, or it reloaded itself
      if (now.visibilityState !== 'visible' || !now.focused || waited >= 240000) {
        if (now.navigate) await now.navigate(now.url).catch(() => {});
        return;
      }
      await sleepSW(5000);
    }
  }));
}

self.addEventListener('message', (event) => {
  if (event.data === 'SKIP_WAITING') self.skipWaiting();                    // still understood (older pages send it)
});

self.addEventListener('fetch', (event) => {
  const req = event.request, url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== self.location.origin) return;   // not ours: pass through
  const path0 = url.pathname.slice(new URL('./', self.location).pathname.length);
  if (path0 === 'version.json') return;                                      // the version check: network only
  if (req.cache === 'reload' && (path0.startsWith('docs/') || path0.startsWith('pdfjs/'))) return;   // DocStore refreshing a changed copy: network only
  event.respondWith(
    caches.match(req, { ignoreSearch: true }).then((hit) => {
      if (hit) return hit;
      const path = url.pathname.slice(new URL('./', self.location).pathname.length);
      if (path.startsWith('docs/') || path.startsWith('pdfjs/')) {                // keep it for the next time
        return fetch(req).then((res) => {
          if (res.status !== 200) return res;
          const copy = res.clone();
          event.waitUntil(caches.open(DOCS).then((c) => c.put(url.origin + url.pathname, copy)));
          return res;
        });
      }
      return fetch(req).catch(() => (req.mode === 'navigate' ? caches.match('index.html') : Response.error()));
    }));
});
