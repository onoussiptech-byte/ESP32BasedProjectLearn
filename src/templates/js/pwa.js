/* pwa.js - registers the offline service worker (only over http/https; file:// and the single file skip it),
 * shows "Ready to work offline", applies or offers a new version, stores the documents, and asks the browser to keep the data.
 * 2.0.1: whenever the site publishes a newer version than the one running, an "Update now" bar appears at once (phone or
 * PC, installed app or plain browser tab); one tap installs the new version, even if the automatic update is stuck.
 * 2.1: answers the "are you current?" question of a new service worker (sw.js), so that only pages of old versions,
 * which cannot reload themselves, are reloaded by the worker; this page reloads itself (after a quiz, never during one). */
(function () {
  'use strict';
  const secure = /^https?:$/.test(location.protocol);

  // The reference documents and the PDF viewer have their own cache (the same name as in sw.js).
  const DOCS = 'esp32tour-docs-1';
  const list = () => window.ESP32TOUR_COURSE.store || [];
  const abs = (p) => new URL(p, document.baseURI).href;
  let running = null;
  const SIZE_HEADER = 'x-esp32tour-size';
  const labelled = (blob, r) => new Response(blob, { headers: { 'Content-Type': r.headers.get('Content-Type') || 'application/octet-stream', [SIZE_HEADER]: String(blob.size) } });
  window.DocStore = {
    supported: secure && 'caches' in window && 'serviceWorker' in navigator && !window.ESP32TOUR_SINGLE && list().length > 0,
    // Missing = not stored, or stored but with another size than this version's copy (a phone copy grows when a
    // lesson cites new pages of a document, under the same name). Each stored copy keeps its size in a header.
    async missing() {
      const c = await caches.open(DOCS), size = window.ESP32TOUR_COURSE.storeSize || {}, out = [];
      for (const p of list()) {
        const r = await c.match(abs(p));
        if (!r) { out.push(p); continue; }
        if (size[p] == null) continue;
        let got = r.headers.get(SIZE_HEADER);
        if (got == null) {                                   // stored by an older version: measure it once, then label it
          const b = await r.blob();
          got = b.size;
          if (got === size[p]) await c.put(abs(p), labelled(b, r));
        }
        if (+got !== size[p]) out.push(p);
      }
      return out;
    },
    // Store what is not there yet. Returns true when everything is stored.
    store(onStep) {
      if (!running) {
        running = (async () => {
          const c = await caches.open(DOCS), todo = await this.missing();
          for (let i = 0; i < todo.length; i++) {
            const r = await fetch(abs(todo[i]), { cache: 'reload' });   // never an old copy or an old error page
            if (!r.ok) throw new Error(todo[i] + ' ' + r.status);
            await c.put(abs(todo[i]), labelled(await r.blob(), r));
            if (this.onStep) this.onStep(todo.length - i - 1);
          }
          return todo.length;
        })().finally(() => { running = null; });
      }
      this.onStep = onStep || this.onStep;
      return running;
    }
  };
  // The version published on the site, read from version.json past every cache (sw.js never caches it).
  async function siteVersion() {
    const r = await fetch('version.json?t=' + Date.now(), { cache: 'no-store' });
    if (!r.ok) throw new Error('version.json ' + r.status);
    return String((await r.json()).version || '');
  }
  const runningVersion = () => window.ESP32TOUR_COURSE.app.version;

  // Settings: "Check for updates". 'found' = a new version is being installed, 'latest' = nothing newer; fails without a connection.
  window.AppUpdate = {
    supported: secure && 'serviceWorker' in navigator && !window.ESP32TOUR_SINGLE,
    async check() {
      const reg = await navigator.serviceWorker.getRegistration();
      if (!reg) throw new Error('not registered');
      const v = await siteVersion();
      await reg.update();
      if (reg.installing || reg.waiting || v !== runningVersion()) { showUpdateBar(v); checkVersion(true); return 'found'; }
      return 'latest';
    },
    async apply() {                                                   // a new worker takes over by itself (sw.js); nudge an old one
      const reg = await navigator.serviceWorker.getRegistration();
      if (reg && reg.waiting) reg.waiting.postMessage('SKIP_WAITING');
      else checkVersion(true);
    }
  };

  // ---- The update bar. Shown as soon as version.json (read past every cache) names another version than the one
  // running. "Update now" lets the new service worker take over; if none arrives, it unregisters the old one, clears
  // the app caches (NOT the documents) and loads the page again straight from the site.
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  let barFor = null, forcing = false;
  function showUpdateBar(v) {
    if (barFor === v || !document.body) return;
    try { if (sessionStorage.getItem('esp32tour-bar-closed') === v) return; } catch (e) { /* private mode */ }
    barFor = v;
    let bar = document.getElementById('update-bar');
    if (!bar) { bar = document.createElement('div'); bar.id = 'update-bar'; bar.setAttribute('role', 'alert'); document.body.appendChild(bar); }
    bar.innerHTML = '';
    const msg = document.createElement('span');
    msg.className = 'ub-msg';
    msg.textContent = t('pwa.newver', { v, cur: runningVersion() });
    const go = document.createElement('button');
    go.type = 'button'; go.className = 'btn primary sm ub-go'; go.textContent = t('pwa.updatenow');
    go.addEventListener('click', () => {
      go.disabled = true; go.classList.add('busy'); go.textContent = t('pwa.updating');
      forceUpdate(v);
    });
    const x = document.createElement('button');
    x.type = 'button'; x.className = 'ub-x'; x.setAttribute('aria-label', t('pwa.later')); x.textContent = '×';
    x.addEventListener('click', () => {
      try { sessionStorage.setItem('esp32tour-bar-closed', v); } catch (e) { /* private mode */ }
      bar.remove(); barFor = null;
    });
    bar.append(msg, go, x);
  }
  function freshLoad(v) {                                             // the page again, past the browser's own cache
    const u = new URL(location.href);
    u.searchParams.set('v', v);
    reloading = true;
    location.replace(u.href);
  }
  async function forceUpdate(v) {
    forcing = true;
    try {
      if ('serviceWorker' in navigator) {
        const reg = await navigator.serviceWorker.getRegistration();
        if (reg) {
          await reg.update().catch(() => {});
          const t0 = Date.now();
          while (!updated && !reloading) {                            // the normal way: the new worker takes over
            const r2 = await navigator.serviceWorker.getRegistration();
            if (r2 && r2.waiting) r2.waiting.postMessage('SKIP_WAITING');
            const inProgress = !!(r2 && (r2.installing || r2.waiting));
            if (Date.now() - t0 > (inProgress ? 60000 : 4000)) break;
            await sleep(300);
          }
          if (updated || reloading) { reloadNow(); return; }       // reloadNow() does nothing if already reloading
        }
        for (const r of await navigator.serviceWorker.getRegistrations()) await r.unregister();
      }
      if ('caches' in window) for (const k of await caches.keys()) if (k.startsWith('esp32tour-') && k !== DOCS) await caches.delete(k);
    } catch (e) { console.warn('update: falling back to a fresh load', e); }
    freshLoad(v);
  }
  // Compares the site with the running version and shows the bar. Also works where there is no service worker.
  async function lookForUpdate() {
    if (!secure || window.ESP32TOUR_SINGLE || !navigator.onLine) return;
    let v;
    try { v = await siteVersion(); } catch (e) { return; }
    if (v && v !== runningVersion()) showUpdateBar(v);
  }

  function storeDocs() {                                              // in the background, after the app itself is stored
    const net = navigator.connection;
    if (!DocStore.supported || (net && net.saveData)) return;         // "data saver" is on: Settings has the button
    DocStore.store().then((n) => { if (n) UI.toast(t('pwa.docs')); }).catch((e) => console.warn('documents not stored yet', e));
  }

  // ---- Updating. A new sw.js takes over as soon as it is installed (skipWaiting in sw.js); the page then reloads.
  // The reload waits while a quiz is open or something is being typed, so no answer is lost.
  let reloading = false, reloadPending = false, updated = false, checking = null;
  const busy = () => /\/quiz/.test(location.hash) || /^(INPUT|TEXTAREA|SELECT)$/.test((document.activeElement || {}).tagName || '');
  function reloadNow() {
    if (reloading) return;
    reloading = true;
    const u = new URL(location.href);
    if (u.searchParams.has('v')) { u.searchParams.delete('v'); location.replace(u.href); } else location.reload();
  }
  function reloadWhenFree() {
    if (!busy()) { reloadNow(); return; }
    if (reloadPending) return;
    reloadPending = true;                                             // later: when the person leaves the quiz or the app
    UI.toast(t('pwa.update'), 'info', { label: t('pwa.reload'), sticky: true, onClick: reloadNow });
    window.addEventListener('hashchange', () => { if (!busy()) reloadNow(); });
    document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') reloadNow(); });
  }

  // Safety net for a stuck service worker (an old or broken sw.js that never updates): if the site publishes another
  // version and no update arrives within 30 s, unregister, clear the app caches (NOT the documents) and reload from
  // the site. Tried at most once per version and per tab, so it can never loop.
  function checkVersion(now) {
    if (checking || !navigator.onLine) return checking;
    checking = (async () => {
      let v;
      try { v = await siteVersion(); } catch (e) { return; }         // offline or blocked: nothing to compare
      if (!v || v === runningVersion()) return;
      showUpdateBar(v);
      const reg = await navigator.serviceWorker.getRegistration();
      if (reg) reg.update().catch(() => {});
      const t0 = Date.now();
      while (!reloading && !updated) {                                // give the normal update its chance first
        await new Promise((r) => setTimeout(r, 500));
        const r2 = await navigator.serviceWorker.getRegistration();
        if (r2 && r2.waiting) r2.waiting.postMessage('SKIP_WAITING');
        const inProgress = !!(r2 && (r2.installing || r2.waiting));    // still downloading on a slow line: wait longer
        if (Date.now() - t0 > (inProgress ? 300000 : now ? 15000 : 30000)) break;
      }
      if (reloading || updated || forcing) return;                    // the normal update came through, or the person pressed Update
      const key = 'esp32tour-repair-' + v;
      try { if (sessionStorage.getItem(key)) return; sessionStorage.setItem(key, '1'); } catch (e) { /* private mode */ }
      console.warn('service worker did not update to ' + v + ': repairing');
      for (const r of await navigator.serviceWorker.getRegistrations()) await r.unregister();
      for (const k of await caches.keys()) if (k.startsWith('esp32tour-') && k !== DOCS) await caches.delete(k);
      if (busy()) reloadWhenFree(); else reloadNow();
    })().finally(() => { checking = null; });
    return checking;
  }

  function register() {
    try {                                                             // a fresh load leaves ?v=… in the address: tidy it
      const u = new URL(location.href);
      if (u.searchParams.has('v')) { u.searchParams.delete('v'); history.replaceState(history.state, '', u.href); }
    } catch (e) { /* ignore */ }
    if (secure && !window.ESP32TOUR_SINGLE && !('serviceWorker' in navigator)) {   // no service worker: still offer the bar
      lookForUpdate();
      setInterval(lookForUpdate, 60 * 60 * 1000);
      window.addEventListener('online', lookForUpdate);
    }
    if (!secure || !('serviceWorker' in navigator) || window.ESP32TOUR_SINGLE) return;
    const hadController = !!navigator.serviceWorker.controller;
    // A new worker asks "are you current?": answer, so it leaves this page alone (it reloads itself below).
    navigator.serviceWorker.addEventListener('message', (e) => {
      if (e.data && e.data.type === 'esp32tour-version' && e.ports && e.ports[0]) e.ports[0].postMessage('updates-itself');
    });
    if (navigator.serviceWorker.startMessages) navigator.serviceWorker.startMessages();

    // sw.js itself is always asked from the site, never from the browser's own cache
    navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).then((reg) => {
      if (reg.waiting && hadController) reg.waiting.postMessage('SKIP_WAITING');   // an old worker left waiting
      reg.addEventListener('updatefound', () => {
        const w = reg.installing;
        if (!w) return;
        w.addEventListener('statechange', () => {
          if (w.state === 'installed' && !navigator.serviceWorker.controller) UI.toast(t('pwa.ready'));   // first install
        });
      });
      navigator.serviceWorker.ready.then(() => setTimeout(storeDocs, 1500));
      let last = Date.now();
      const look = () => { last = Date.now(); reg.update().catch(() => {}); checkVersion(); };
      look();                                                         // at every opening of the app
      setInterval(look, 60 * 60 * 1000);                              // hourly while open
      document.addEventListener('visibilitychange', () => {           // when the app comes back to the screen
        if (document.visibilityState === 'visible' && Date.now() - last > 2 * 60 * 1000) look();
      });
      window.addEventListener('online', look);                        // and as soon as a connection comes back
    }).catch((e) => console.warn('service worker not registered', e));

    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (!hadController) return;                                     // do not reload on the very first install
      updated = true;
      if (forcing) reloadNow(); else reloadWhenFree();
    });

    if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
  }

  window.addEventListener('load', register);
})();
