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
const CACHE = 'esp32tour-v2.2';
const DOCS = 'esp32tour-docs-1';        // documents and PDF viewer: kept when the app is updated, not downloaded again
const FILES = [
 "./",
 "index.html",
 "manifest.webmanifest",
 "app/app.js",
 "app/auth.js",
 "app/course.js",
 "app/crypto.js",
 "app/dashboard.js",
 "app/diagrams.js",
 "app/fonts.css",
 "app/i18n.js",
 "app/icons.js",
 "app/lessons.js",
 "app/overview.js",
 "app/pdfview.js",
 "app/prism.js",
 "app/pwa.js",
 "app/quiz.js",
 "app/store.js",
 "app/styles.css",
 "app/svg.min.js",
 "app/ui.js",
 "content/t1.l01.s01.js",
 "content/t1.l01.s02.js",
 "content/t1.l08.s07.js",
 "content/t1.l08.s08.js",
 "content/t1.l08.s09.js",
 "content/t1.l08.s10.js",
 "content/t3.l01.final.js",
 "content/t3.l01.s01.js",
 "content/t3.l01.s02.js",
 "content/t3.l01.s03.js",
 "content/t3.l01.s04.js",
 "content/t3.l01.s05.js",
 "content/t3.l01.s06.js",
 "content/t3.l01.s07.js",
 "content/t3.l01.s08.js",
 "content/t3.l01.s09.js",
 "content/t3.l01.s10.js",
 "content/t3.l02.s01.js",
 "content/t3.l02.s02.js",
 "content/t3.l02.s03.js",
 "content/t3.l02.s04.js",
 "content/t3.l02.s05.js",
 "content/t3.l02.s06.js",
 "content/t3.l02.s07.js",
 "content/t3.l02.s08.js",
 "content/t3.l02.s09.js",
 "content/t3.l02.s10.js",
 "diagrams/aquanode-circuit.js",
 "diagrams/aquanode-messages.js",
 "diagrams/aquanode-modes.js",
 "diagrams/basic-project.js",
 "diagrams/bounce-timeline.js",
 "diagrams/bp-button.js",
 "diagrams/bp-led.js",
 "diagrams/bp-pot.js",
 "diagrams/bp-run.js",
 "diagrams/bp-stepper.js",
 "diagrams/bp-tasks.js",
 "diagrams/bp-timeline.js",
 "diagrams/cfg-bands.js",
 "diagrams/cfg-dosing.js",
 "diagrams/cfg-flags.js",
 "diagrams/cfg-include.js",
 "diagrams/cfg-map.js",
 "diagrams/cfg-tasks.js",
 "diagrams/dc-motor-model.js",
 "diagrams/debounce-rc.js",
 "diagrams/debounce-states.js",
 "diagrams/ds-pipeline.js",
 "diagrams/ds-states.js",
 "diagrams/ds18b20-register.js",
 "diagrams/ds18b20-transaction.js",
 "diagrams/ds18b20-valid.js",
 "diagrams/esp32-pins.js",
 "diagrams/filter-chain.js",
 "diagrams/filter-plot.js",
 "diagrams/float-circuit.js",
 "diagrams/float-tank.js",
 "diagrams/level-calls.js",
 "diagrams/log-line.js",
 "diagrams/log-path.js",
 "diagrams/log-tasks.js",
 "diagrams/mlb-circuit.js",
 "diagrams/mlb-file-states.js",
 "diagrams/mlb-git-areas.js",
 "diagrams/mlb-history.js",
 "diagrams/mlb-modules.js",
 "diagrams/mlb-timing.js",
 "diagrams/mlb-tools.js",
 "diagrams/onewire-circuit.js",
 "diagrams/onewire-timing.js",
 "diagrams/ph-divider.js",
 "diagrams/pio-toolchain.js",
 "diagrams/pwm-softstart.js",
 "diagrams/q314-divider.js",
 "diagrams/q314-pins.js",
 "diagrams/q314-stage.js",
 "diagrams/safe-rig.js",
 "diagrams/sort-network.js",
 "diagrams/tlc-block.js",
 "diagrams/tlc-circuit.js",
 "diagrams/tlc-hysteresis.js",
 "diagrams/tlc-linking.js",
 "diagrams/tlc-modules.js",
 "diagrams/tlc-motor-vs-pump.js",
 "diagrams/tlc-tasks.js",
 "diagrams/tlc-velxio.js",
 "diagrams/types-bits.js",
 "diagrams/types-flow.js",
 "diagrams/types-layout.js",
 "diagrams/velxio-bench.js",
 "diagrams/velxio-standins.js",
 "figures/aquaponics-cycle.webp",
 "figures/aquaponics-parts.webp",
 "figures/d1n5819-photo.webp",
 "figures/dc-motor-370.webp",
 "figures/dc-motor-inside.webp",
 "figures/dcjack-photo.webp",
 "figures/dosingpump-photo.webp",
 "figures/ds18b20-pinout.webp",
 "figures/esp32-pins.webp",
 "figures/esp32-strapping.webp",
 "figures/fao-airpump.webp",
 "figures/fao-airstone.webp",
 "figures/fao-biofilter.webp",
 "figures/fao-components.webp",
 "figures/fao-dwc.webp",
 "figures/fao-mediabed.webp",
 "figures/fao-nft.webp",
 "figures/fao-nitrification.webp",
 "figures/fao-separator.webp",
 "figures/fao-sump.webp",
 "figures/float-photo.webp",
 "figures/fuse-photo.webp",
 "figures/gd-add-local.webp",
 "figures/gd-changes-list.webp",
 "figures/gd-commit-box.webp",
 "figures/gd-create-tag.webp",
 "figures/gd-current-branch.webp",
 "figures/gd-file-options.webp",
 "figures/gd-history-diff.webp",
 "figures/gd-history.webp",
 "figures/gd-new-branch.webp",
 "figures/gd-options-accounts.webp",
 "figures/gd-options-git.webp",
 "figures/gd-publish-repo.webp",
 "figures/gd-push-origin.webp",
 "figures/gd-select-lines.webp",
 "figures/gd-undo.webp",
 "figures/hw-power.webp",
 "figures/irlz44n-package.webp",
 "figures/lm2596-pins.webp",
 "figures/lm2596-typical.webp",
 "figures/ph4502c-pinout.webp",
 "figures/pio-editor.webp",
 "figures/pio-home.webp",
 "figures/pio-install.webp",
 "figures/pio-tasks.webp",
 "figures/pio-toolbar.webp",
 "figures/pio-wizard.webp",
 "figures/pump-drawing.webp",
 "figures/resistor-photo.webp",
 "figures/sqp-photo.webp",
 "figures/srac-biofilter.webp",
 "figures/toggle-photo.webp",
 "figures/velxio-blink-run.webp",
 "figures/velxio-component-picker.webp",
 "figures/velxio-esp32-wifi-mqtt.webp",
 "figures/velxio-examples-gallery.webp",
 "figures/velxio-mlb-error.webp",
 "figures/velxio-mlb-inspector.webp",
 "figures/velxio-mlb-interface.webp",
 "figures/velxio-mlb-modules.webp",
 "figures/velxio-mlb-new.webp",
 "figures/velxio-mlb-picker.webp",
 "figures/velxio-mlb-running.webp",
 "figures/velxio-mlb-scope.webp",
 "figures/velxio-oscilloscope.webp",
 "figures/velxio-stepper-canvas.webp",
 "figures/waterpump-drawing.webp",
 "figures/yfs201-photo.webp",
 "fonts/inter-latin-400.woff2",
 "fonts/inter-latin-500.woff2",
 "fonts/inter-latin-600.woff2",
 "fonts/inter-latin-700.woff2",
 "fonts/inter-latin-ext-400.woff2",
 "fonts/inter-latin-ext-500.woff2",
 "fonts/inter-latin-ext-600.woff2",
 "fonts/inter-latin-ext-700.woff2",
 "fonts/jetbrains-mono-latin-400.woff2",
 "fonts/jetbrains-mono-latin-600.woff2",
 "fonts/jetbrains-mono-latin-ext-400.woff2",
 "fonts/jetbrains-mono-latin-ext-600.woff2",
 "icons/apple-touch-icon.png",
 "icons/icon-192.png",
 "icons/icon-512.png",
 "icons/icon-maskable-512.png",
 "data/accounts.js"
];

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
      c.postMessage({ type: 'esp32tour-version', version: '2.2' }, [ch.port2]);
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
