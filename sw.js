const CACHE = 'signal-v5';
const SHELL = ['./', './index.html', './manifest.json', './icon.svg', './config.js'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)));
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
  );
  self.clients.claim();
});

self.addEventListener('fetch', e => {
  const isCore = e.request.mode === 'navigate' || e.request.url.endsWith('index.html') || e.request.url.endsWith('config.js');
  if(isCore){
    // Network-first for the app shell + config, so updates show up right
    // away. Falls back to the cached copy only if there's no connection.
    e.respondWith(
      fetch(e.request).then(res => {
        const copy = res.clone();
        caches.open(CACHE).then(c => c.put(e.request, copy));
        return res;
      }).catch(() => caches.match(e.request))
    );
  } else {
    e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)));
  }
});
