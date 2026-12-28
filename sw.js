// Service Worker — cachea la app para que funcione sin conexión.
// Desde v16 también guarda los trozos de mapa que vas viendo (caché
// msp-tiles), así el mapa de tus zonas funciona sin internet.
const CACHE = 'kinroar-v43';
const TILES = 'msp-tiles';
const TILES_MAX = 3000;   // tope de trozos guardados
const ASSETS = [
  './',
  './index.html',
  './css/styles.css',
  './js/config.js',
  './js/units.js',
  './js/i18n.js',
  './js/ui.js',
  './js/weather.js',
  './js/sos.js',
  './js/offline.js',
  './js/storage.js',
  './js/geo.js',
  './js/map.js',
  './js/mapgl.js',
  './js/ruta.js',
  './vendor/maplibre-gl.js',
  './vendor/maplibre-gl.css',
  './js/rank.js',
  './js/nav.js',
  './js/store.js',
  './js/backup.js',
  './js/premium.js',
  './js/ubicacion.js', './js/nativa.js',
  './js/garage.js',
  './js/fuel.js',
  './js/events.js',
  './js/install.js',
  './js/pista.js',
  './js/app.js',
  './legal.html',
  './manifest.json',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/emblema.svg',
  './icons/apple-touch-icon.png',
  './icons/maskable-192.png',
  './icons/maskable-512.png',
  'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css',
  'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys =>
      // OJO: la caché de mapas (TILES) se conserva entre versiones
      Promise.all(keys.filter(k => k !== CACHE && k !== TILES).map(k => caches.delete(k)))
    // Trozos viejos de CARTO: llevan pintado "API KEY REQUIRED"
    ).then(() => caches.open(TILES)).then(c => c.keys().then(ks =>
      Promise.all(ks.filter(k => k.url.includes('cartocdn.com')).map(k => c.delete(k))))
    ).catch(() => {}).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const url = e.request.url;

  // Trozos de mapa (OSM clásico): primero la caché
  // (mapas sin conexión), si no hay se descarga y se guarda. Se normaliza el
  // subdominio a/b/c para que el mismo trozo valga venga de donde venga.
  if (url.includes('tile.openstreetmap.org')) {
    const clave = url.replace(/:\/\/[abc]\.tile\./, '://tile.');
    e.respondWith(
      caches.open(TILES).then(c =>
        c.match(clave).then(hit => hit || fetch(e.request).then(resp => {
          // Las imágenes del mapa llegan como respuesta "opaque" (ok=false): también valen
          if (resp.ok || resp.type === 'opaque') {
            c.put(clave, resp.clone());
            // De vez en cuando, recortar la caché si crece demasiado
            if (Math.random() < 0.01) {
              c.keys().then(ks => {
                if (ks.length > TILES_MAX) ks.slice(0, ks.length - TILES_MAX + 500).forEach(k => c.delete(k));
              });
            }
          }
          return resp;
        }))
      )
    );
    return;
  }

  // Mapa 3D (OpenFreeMap). La dirección de los trozos lleva la fecha de la
  // versión del mapa: se quita de la clave para que lo descargado siga valiendo.
  if (url.startsWith('https://tiles.openfreemap.org/')) {
    const indice = /\/planet$|\/styles\//.test(url);
    const clave = url.replace(/\/planet\/[^/]+\//, '/planet/v/');
    e.respondWith(caches.open(TILES).then(async c => {
      const hit = await c.match(clave);
      const edad = hit ? Date.now() - (+hit.headers.get('x-msp-t') || 0) : Infinity;
      // Trozos: valen 45 días. Índice y estilo: siempre el último si hay red.
      if (hit && !indice && edad < 45 * 86400000) return hit;
      try {
        const ctl = new AbortController(), t = setTimeout(() => ctl.abort(), hit ? 3000 : 20000);
        const r = await fetch(url, { signal: ctl.signal });
        const cuerpo = await r.blob();
        clearTimeout(t);
        const h = { 'content-type': r.headers.get('content-type') || '', 'x-msp-t': String(Date.now()) };
        if (r.ok) {
          e.waitUntil(c.put(clave, new Response(cuerpo, { headers: h })).then(() => {
            if (Math.random() < 0.01) return c.keys().then(ks => {
              if (ks.length > TILES_MAX) return Promise.all(ks.slice(0, ks.length - TILES_MAX + 300)
                .filter(k => !/\/planet$|\/styles\/|\/fonts\/|\/sprites\//.test(k.url)).map(k => c.delete(k)));
            });
          }).catch(() => {}));                                   // sin espacio: no pasa nada
        } else if (hit) return hit;
        return new Response(r.status === 204 ? null : cuerpo, { status: r.status, headers: h });
      } catch (err) { if (hit) return hit; throw err; }
    }));
    return;
  }

  // Fotos de la tienda: se guardan al verlas, no al instalar (600 KB)
  if (url.includes('/img/tienda/')) {
    e.respondWith(caches.open(CACHE).then(c => c.match(url).then(hit => hit || fetch(e.request).then(r => {
      if (r.ok) e.waitUntil(c.put(url, r.clone()).catch(() => {}));
      return r;
    }))));
    return;
  }

  e.respondWith(
    caches.match(e.request).then(cached => cached || fetch(e.request))
  );
});
