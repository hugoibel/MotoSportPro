// ============================================================
//  MAPAS SIN CONEXIÓN
//  Dos vías complementarias:
//  1) Automática: el service worker (sw.js) guarda cada trozo de
//     mapa que ves mientras hay internet → tus zonas habituales
//     quedan disponibles sin conexión solas.
//  2) Manual: "Descargar mi zona" baja de golpe los alrededores
//     (~8 km, zooms 12-16) a la misma caché.
//  Los trozos se guardan SIN subdominio (tile.openstreetmap.org)
//  — el service worker normaliza igual al buscar/guardar.
// ============================================================

const Offline = {
  TILES: 'msp-tiles',
  // radio en km por nivel de zoom (más detalle = radio menor)
  ZONA: { 12: 8, 13: 8, 14: 8, 15: 6, 16: 3 },
  _bajando: false,

  init() {
    const d = $('off-desc'), b = $('off-borrar');
    if (d) d.addEventListener('click', () => this.descargar());
    if (b) b.addEventListener('click', () => {
      UI.confirmar(i18n.t('mapa_off_borrar') + '?').then(ok => {
        if (!ok) return;
        caches.delete(this.TILES).then(() => { UI.toast('✅', 'ok'); this.refrescarEstado(); });
      });
    });
  },

  async refrescarEstado() {
    const el = $('off-estado');
    if (!el || !('caches' in window)) return;
    try {
      const c = await caches.open(this.TILES);
      const n = (await c.keys()).length;
      const u = navigator.storage && navigator.storage.estimate ? (await navigator.storage.estimate()).usage : 0;
      el.textContent = i18n.t('mapa_off_estado')
        .replace('{n}', n)
        .replace('{mb}', Math.max(1, Math.round(u ? u / 1048576 : n * 0.03)));
    } catch (e) { el.textContent = ''; }
  },

  descargar() {
    if (this._bajando) return;
    if (!('geolocation' in navigator)) { UI.toast(i18n.t('sin_gps'), 'err'); return; }
    if (!('caches' in window)) { UI.toast(i18n.t('mapa_off_err'), 'err'); return; }
    navigator.geolocation.getCurrentPosition(
      pos => this._bajarZona(pos.coords.latitude, pos.coords.longitude),
      () => UI.toast(i18n.t('permiso_gps'), 'err'),
      { enableHighAccuracy: false, timeout: 10000 }
    );
  },

  async _bajarZona(lat, lng) {
    this._bajando = true;
    const btn = $('off-desc');
    const orig = btn.textContent;
    btn.disabled = true;
    try {
      if (Mapa.motor === 'gl') {
        await this._traer(await this._urlsGL([[lat, lng]], 16), p => { btn.textContent = i18n.t('mapa_off_prog').replace('{p}', p); });
        UI.toast(i18n.t('mapa_off_ok'), 'ok');
        btn.textContent = orig; btn.disabled = false; this._bajando = false; this.refrescarEstado();
        return;
      }
      const urls = this._urlsZona(lat, lng);
      const c = await caches.open(this.TILES);
      let hechas = 0;
      for (let i = 0; i < urls.length; i += 4) {       // de 4 en 4, sin saturar
        await Promise.all(urls.slice(i, i + 4).map(async u => {
          try {
            if (!(await c.match(u))) {
              const r = await fetch(u);
              if (r.ok) await c.put(u, r);
            }
          } catch (e) { /* trozo fallido: se ignora */ }
          hechas++;
        }));
        btn.textContent = i18n.t('mapa_off_prog').replace('{p}', Math.round(hechas / urls.length * 100));
        await new Promise(r => setTimeout(r, 120));    // pausa: respeto al servidor de OSM
      }
      UI.toast(i18n.t('mapa_off_ok'), 'ok');
    } catch (e) {
      UI.toast(i18n.t('mapa_off_err'), 'err');
    }
    btn.textContent = orig;
    btn.disabled = false;
    this._bajando = false;
    this.refrescarEstado();
  },

  // ---------- Mapa 3D (v0.28): trozos vectoriales ----------
  // El mapa entero cabe en el zoom 14 (los demás niveles se dibujan a partir
  // de él), así que una zona pesa mucho menos que con las imágenes de antes.

  // Al empezar a navegar se guarda sola la franja de mapa de la ruta: si se va
  // la cobertura a mitad, el mapa y la guía siguen.
  async bajarRuta(r) {
    if (Mapa.motor !== 'gl' || this._bajandoRuta) return;
    this._bajandoRuta = true;
    try {
      const pts = [];
      for (let s = 0; s <= r.dist; s += 700) { const q = Geo.puntoEn(r.coords, r.ac, s); pts.push([q.lat, q.lng]); }
      await this._traer((await this._urlsGL(pts, 0.6)).slice(0, 500));
    } catch (e) { /* sin red: se guardará lo que se vaya viendo */ }
    this._bajandoRuta = false;
  },
  async _urlsGL(puntos, rKm) {
    const tj = await (await fetch('https://tiles.openfreemap.org/planet')).json();
    const set = new Set();
    puntos.forEach(([lat, lng]) => {
      for (let z = 14; z >= 6; z--) {
        const dLat = rKm / 111.32, dLng = rKm / (111.32 * Math.cos(lat * Math.PI / 180));
        for (let x = this._tileX(lng - dLng, z); x <= this._tileX(lng + dLng, z); x++)
          for (let y = this._tileY(lat + dLat, z); y <= this._tileY(lat - dLat, z); y++)
            set.add(tj.tiles[0].replace('{z}', z).replace('{x}', x).replace('{y}', y));
      }
    });
    return [...set];
  },
  // Pedirlos basta: el service worker los guarda al pasar
  async _traer(urls, progreso) {
    if (!navigator.serviceWorker || !navigator.serviceWorker.controller) throw new Error('sin sw');
    let mal = 0;
    for (let i = 0; i < urls.length; i += 4) {
      const r = await Promise.allSettled(urls.slice(i, i + 4).map(u => fetch(u)));
      mal += r.filter(x => x.status === 'rejected').length;
      if (mal > 12) throw new Error('sin red');
      if (progreso) progreso(Math.round(Math.min(i + 4, urls.length) / urls.length * 100));
      await new Promise(ok => setTimeout(ok, 60));
    }
  },

  // URL de un trozo del estilo de mapa ACTIVO, sin subdominio (la misma clave
  // normalizada que usa el service worker) y con @2x si la pantalla es retina
  // (así coincide con lo que pedirá el mapa en vivo al quedarse sin conexión).
  _urlTile(z, x, y) {
    return Mapa.tileUrl()
      .replace('{s}.', '')
      .replace('{r}', (window.devicePixelRatio || 1) > 1 ? '@2x' : '')
      .replace('{z}', z).replace('{x}', x).replace('{y}', y);
  },

  // URLs de todos los trozos de mapa alrededor de (lat,lng) según ZONA
  _urlsZona(lat, lng) {
    const urls = [];
    for (const z of Object.keys(this.ZONA).map(Number)) {
      const rKm = this.ZONA[z];
      const dLat = rKm / 111.32;
      const dLng = rKm / (111.32 * Math.cos(lat * Math.PI / 180));
      const x1 = this._tileX(lng - dLng, z), x2 = this._tileX(lng + dLng, z);
      const y1 = this._tileY(lat + dLat, z), y2 = this._tileY(lat - dLat, z);
      const max = Math.pow(2, z) - 1;
      for (let x = Math.max(0, x1); x <= Math.min(max, x2); x++)
        for (let y = Math.max(0, y1); y <= Math.min(max, y2); y++)
          urls.push(this._urlTile(z, x, y));
    }
    return urls;
  },
  _tileX(lng, z) { return Math.floor((lng + 180) / 360 * Math.pow(2, z)); },
  _tileY(lat, z) {
    const r = lat * Math.PI / 180;
    return Math.floor((1 - Math.log(Math.tan(r) + 1 / Math.cos(r)) / Math.PI) / 2 * Math.pow(2, z));
  }
};
