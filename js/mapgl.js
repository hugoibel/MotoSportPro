// ============================================================
//  MAPA 3D (v0.28) — MapLibre GL + OpenFreeMap (gratis, sin clave).
//  Gira con el rumbo, se inclina y se mueve de forma continua, como los
//  navegadores de verdad. Ofrece los MISMOS métodos que map.js; si el móvil
//  no puede con WebGL, map.js sigue usando el mapa plano de siempre.
// ============================================================

const MapaGL = {
  ESTILOS_GL: {
    oscuro: 'https://tiles.openfreemap.org/styles/dark',
    dia: 'https://tiles.openfreemap.org/styles/liberty',
    clasico: 'https://tiles.openfreemap.org/styles/bright'
  },
  _rutas: [], _sel: 0, _hecho: 0,
  _est: null,          // lo que se ve ahora: { lat, lng, rumbo, zoom, pitch }
  _giro: true,         // true = el mapa gira conmigo; false = norte arriba

  disponible() {
    if (typeof maplibregl === 'undefined') return false;
    try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); }
    catch (e) { return false; }
  },

  init(elId, centro) {
    this._giro = localStorage.getItem('msp_norte') !== '1';
    this._map = new maplibregl.Map({
      container: elId, style: this.ESTILOS_GL[this.estiloActual()],
      center: [centro[1], centro[0]], zoom: 13, maxPitch: 65,
      attributionControl: false, fadeDuration: 150, dragRotate: true
    });
    this._map.addControl(new maplibregl.AttributionControl({ compact: true }), 'bottom-left');
    this._map.on('style.load', () => this._capas());
    // La mención obligatoria del mapa, plegada en su "i" para no estorbar
    this._map.once('load', () => {
      const a = this._map.getContainer().querySelector('.maplibregl-ctrl-attrib');
      if (a) { a.classList.remove('maplibregl-compact-show'); a.removeAttribute('open'); }
    });
    this._map.on('error', () => {});       // trozo de mapa sin cobertura: no es grave
    // Tocar el mapa con los dedos = quiero mirar otra zona: dejar de seguirme
    const soltar = e => { if (e.originalEvent) this._soltar(); };
    ['dragstart', 'zoomstart', 'rotatestart', 'pitchstart'].forEach(ev => this._map.on(ev, soltar));
    this._map.on('rotate', () => this._pintarBrujula());
    this._pulsacionLarga();
    // Tocar una ruta gris = elegirla
    this._map.on('click', e => {
      if (this._rutas.length < 2 || !this.alElegirRuta) return;
      const c = 14, caja = [[e.point.x - c, e.point.y - c], [e.point.x + c, e.point.y + c]];
      if (!this._map.getLayer('rutas-otras')) return;
      const f = this._map.queryRenderedFeatures(caja, { layers: ['rutas-otras'] })[0];
      if (f) this.alElegirRuta(f.properties.n);
    });
    // Mapa automático: pasar a oscuro/claro al caer o salir el sol
    setInterval(() => this._revisarEstilo(), 300000);
  },

  // Mantener el dedo sobre un punto del mapa = llévame ahí
  _pulsacionLarga() {
    let t = null, p0 = null;
    const fin = () => { clearTimeout(t); t = null; };
    this._map.on('touchstart', e => {
      fin();
      if (e.points.length !== 1) return;
      p0 = e.point; const ll = e.lngLat;
      t = setTimeout(() => { t = null; if (this.alMantener) this.alMantener(ll.lat, ll.lng); }, 600);
    });
    this._map.on('touchmove', e => { if (t && Math.hypot(e.point.x - p0.x, e.point.y - p0.y) > 10) fin(); });
    ['touchend', 'touchcancel', 'dragstart', 'zoomstart'].forEach(ev => this._map.on(ev, fin));
    this._map.on('contextmenu', e => {
      if (e.originalEvent && e.originalEvent.pointerType === 'touch') return;   // Android: ya lo hace el temporizador
      if (this.alMantener) this.alMantener(e.lngLat.lat, e.lngLat.lng);
    });
  },

  // --- Capas propias (se rehacen cada vez que cambia el estilo del mapa) ---
  _capas() {
    const m = this._map, est = m.getStyle();
    this._estiloPuesto = this.estiloActual();
    // Justo debajo de los rótulos pero encima de TODAS las calles y edificios
    // (hay estilos que mezclan rótulos entre las calles: la ruta quedaba tapada)
    let ult = -1;
    est.layers.forEach((l, n) => { if (l.type !== 'symbol') ult = n; });
    const texto = (est.layers[ult + 1] || {}).id;
    const vacio = { type: 'FeatureCollection', features: [] };
    ['recorrido', 'otras', 'ruta'].forEach(s => { if (!m.getSource(s)) m.addSource(s, { type: 'geojson', data: vacio }); });
    const linea = (id, source, color, ancho, extra = {}) => m.addLayer({
      id, type: 'line', source, layout: { 'line-cap': 'round', 'line-join': 'round' },
      paint: { 'line-color': color, 'line-width': ['interpolate', ['linear'], ['zoom'], 10, ancho * 0.55, 15, ancho, 18, ancho * 2], ...extra }
    }, texto);
    // Edificios en 3D donde el estilo no los trae
    const vec = Object.keys(est.sources).find(k => est.sources[k].type === 'vector');
    if (vec && !est.layers.some(l => l.type === 'fill-extrusion')) {
      m.addLayer({
        id: 'edificios-3d', type: 'fill-extrusion', source: vec, 'source-layer': 'building', minzoom: 15,
        paint: {
          'fill-extrusion-color': '#232a3a', 'fill-extrusion-opacity': 0.55,
          'fill-extrusion-height': ['coalesce', ['get', 'render_height'], 5],
          'fill-extrusion-base': ['coalesce', ['get', 'render_min_height'], 0]
        }
      }, texto);
    }
    if (this._estiloPuesto === 'oscuro') this._aclararVias(est);
    linea('recorrido-l', 'recorrido', '#ff5c2a', 4, { 'line-opacity': 0.75 });
    linea('rutas-otras-borde', 'otras', '#4a5568', 9);
    linea('rutas-otras', 'otras', '#94a3b8', 6);
    linea('ruta-borde', 'ruta', ['case', ['get', 'hecho'], '#3b4252', '#063a78'], 11);
    linea('ruta-l', 'ruta', ['case', ['get', 'hecho'], '#6b7280', '#1a8cff'], 7);
    this._pintarRutas(); this._pintarRecorrido();
  },
  // El estilo oscuro de serie deja las calles casi negras: con sol no se ven
  _aclararVias(est) {
    est.layers.filter(l => l.type === 'line' && l['source-layer'] === 'transportation').forEach(l => {
      const c = /motorway|trunk/.test(l.id) ? '#56627d' : /major|primary|secondary/.test(l.id) ? '#465069' : '#343d51';
      try { this._map.setPaintProperty(l.id, 'line-color', c); } catch (e) {}
    });
    est.layers.filter(l => l.type === 'symbol').forEach(l => {
      try { this._map.setPaintProperty(l.id, 'text-color', '#c6cede'); this._map.setPaintProperty(l.id, 'text-halo-color', '#0b0e14'); } catch (e) {}
    });
  },
  _datos(id, features) {
    const s = this._map.getSource(id);
    if (s) s.setData({ type: 'FeatureCollection', features });
  },
  _linea(coords, properties = {}) {
    return { type: 'Feature', properties, geometry: { type: 'LineString', coordinates: coords.map(c => [c[1], c[0]]) } };
  },

  setEstilo(id) {
    if (!['auto', ...Object.keys(this.ESTILOS_GL)].includes(id)) return;
    localStorage.setItem('msp_mapa_estilo', id);
    this._revisarEstilo();
  },
  _revisarEstilo() {
    const e = this.estiloActual();
    if (this._estiloPuesto && e !== this._estiloPuesto) { this._estiloPuesto = e; this._map.setStyle(this.ESTILOS_GL[e], { diff: false }); }
  },

  // --- Rutas planificadas: la elegida en azul, las otras en gris ---
  dibujarRutas(rutas, sel, encuadrar) {
    this._rutas = rutas; this._sel = sel; this._hecho = 0;
    this._pintarRutas();
    if (encuadrar) {
      this._soltarCamara();
      const b = new maplibregl.LngLatBounds();
      rutas.forEach(r => r.coords.forEach(c => b.extend([c[1], c[0]])));
      const alto = this._map.getContainer().clientHeight;
      this._map.fitBounds(b, {
        padding: { top: 85, bottom: Math.min(alto * 0.45, 190), left: 40, right: 40 },
        pitch: 0, bearing: 0, maxZoom: 16, duration: 700
      });
    }
  },
  _pintarRutas() {
    const r = this._rutas[this._sel];
    this._datos('otras', this._rutas.map((x, n) => ({ x, n })).filter(o => o.n !== this._sel).map(o => this._linea(o.x.coords, { n: o.n })));
    if (!r) { this._datos('ruta', []); return; }
    const f = [];
    if (this._hecho > 5) {
      // Lo ya recorrido se apaga: solo queda en azul lo que falta
      const q = Geo.puntoEn(r.coords, r.ac, this._hecho), p = [q.lat, q.lng];
      f.push(this._linea([...r.coords.slice(0, q.i + 1), p], { hecho: true }));
      f.push(this._linea([p, ...r.coords.slice(q.i + 1)], { hecho: false }));
    } else f.push(this._linea(r.coords, { hecho: false }));
    this._datos('ruta', f);
  },
  avanceRuta(s) {
    if (Math.abs(s - this._hecho) < 15) return;
    this._hecho = s; this._pintarRutas();
  },
  limpiarRutaPlan() { this._rutas = []; this._hecho = 0; this._pintarRutas(); },

  setDestino(lat, lng, paradas = []) {
    this.limpiarDestino();
    const pin = (la, ln, txt) => {
      const d = document.createElement('div');
      d.className = 'dest-pin'; d.textContent = txt;
      return new maplibregl.Marker({ element: d, anchor: 'bottom' }).setLngLat([ln, la]).addTo(this._map);
    };
    this._pines = [...paradas.map(p => pin(p.lat, p.lng, '🟠')), pin(lat, lng, '📍')];
  },
  limpiarDestino() { (this._pines || []).forEach(p => p.remove()); this._pines = []; },

  // --- Mi posición y la cámara: un solo bucle que mueve las dos a la vez ---
  marcarPosicion(lat, lng, heading) {
    this._lastPos = [lat, lng];
    if (heading != null && !isNaN(heading)) this._lastHead = heading;
    this._crearMarcador();
    if (!this._anim) {
      this._marker.setLngLat([lng, lat]);
      this._est = { ...(this._est || {}), lat, lng, rumbo: this._lastHead || 0 };
      this._girarMarcador(this._lastHead || 0);
    }
  },
  _crearMarcador() {
    if (this._marker) return;
    const tipo = this.marcadorTipo(), el = document.createElement('div');
    el.className = 'moto-marker';
    el.innerHTML = '<div class="moto-halo"></div>' + (tipo === 'auto'
      ? `<span class="moto-emoji" id="moto-emoji-live">${this._emojiMoto()}</span>`
      : `<div class="mk-rot gl" id="mk-rot">${tipo === 'moto' ? this._svgMoto() : this._svgFlecha()}</div>`);
    this._marker = new maplibregl.Marker({ element: el }).setLngLat([this._lastPos[1], this._lastPos[0]]).addTo(this._map);
  },
  _girarMarcador(rumbo) {
    const rel = rumbo - this._map.getBearing();
    if (this.marcadorTipo() === 'auto') {
      // El emoji solo sabe mirar a los lados: mirar según el rumbo EN PANTALLA
      const el = document.getElementById('moto-emoji-live'), r = ((rel % 360) + 360) % 360;
      if (el) el.style.transform = (r > 8 && r < 172) ? 'scaleX(-1)' : '';
      return;
    }
    const el = document.getElementById('mk-rot');
    if (el) el.style.transform = `perspective(260px) rotateX(${this._map.getPitch() * 0.7}deg) rotate(${rel}deg)`;
  },
  refrescarMarcador() {
    if (!this._marker) return;
    this._marker.remove(); this._marker = null;
    this._crearMarcador(); this._girarMarcador((this._est && this._est.rumbo) || 0);
  },

  // Cada fix del GPS fija una META; el bucle lleva moto y cámara hasta ella
  // durante el segundo siguiente. "pegado" = { s, rumbo } si voy por la ruta.
  addPoint(lat, lng, heading, velKmh, pegado) {
    this._pts.push([lat, lng]);
    if (this._pts.length % 3 === 0) this._pintarRecorrido();
    this._lastPos = pegado ? [pegado.lat, pegado.lng] : [lat, lng];
    // Parado, el rumbo del GPS es ruido: se mantiene el último
    const rumbo = pegado ? pegado.rumbo : (heading != null && !isNaN(heading) && velKmh > 5 ? heading : this._lastHead);
    if (rumbo != null) this._lastHead = rumbo;
    this._crearMarcador();
    const ahora = performance.now(), e = this._est || {};
    const dt = Math.min(1500, Math.max(300, ahora - (this._tFix || ahora - 1000)));
    this._tFix = ahora;
    const giro = pegado && pegado.dGiro != null && pegado.dGiro < 250;
    const v = velKmh || 0;
    const zoom = giro ? 17.4 : v >= 105 ? 14.8 : v >= 75 ? 15.4 : v >= 45 ? 16.2 : 17;
    const salto = e.lat == null || Geo.dist([e.lat, e.lng], this._lastPos) > 300;
    const de = {
      lat: salto ? this._lastPos[0] : e.lat, lng: salto ? this._lastPos[1] : e.lng,
      rumbo: e.rumbo != null ? e.rumbo : (this._lastHead || 0), s: (pegado && e.ruta === pegado.ruta) ? e.s : null,
      cam: this._map.getBearing(), zoom: this._map.getZoom(), pitch: this._map.getPitch()
    };
    this._anim = {
      t0: ahora, dt, de,
      a: { lat: this._lastPos[0], lng: this._lastPos[1], rumbo: this._lastHead || 0, zoom, s: pegado ? pegado.s : null, ruta: pegado && pegado.ruta }
    };
    if (!this._raf) this._raf = requestAnimationFrame(() => this._cuadro());
  },
  _cuadro() {
    this._raf = null;
    const an = this._anim; if (!an || !this._marker) return;
    const t = Math.min(1, (performance.now() - an.t0) / an.dt), { de, a } = an;
    let lat, lng, rumbo = de.rumbo + Geo.difRumbo(de.rumbo, a.rumbo) * t, s = null;
    if (a.s != null && de.s != null && Math.abs(a.s - de.s) < 300) {
      // Avanzar POR la carretera (en las curvas no se ataja en línea recta)
      s = de.s + (a.s - de.s) * t;
      const q = Geo.puntoEn(a.ruta.coords, a.ruta.ac, s); lat = q.lat; lng = q.lng;
    } else { lat = de.lat + (a.lat - de.lat) * t; lng = de.lng + (a.lng - de.lng) * t; if (t === 1) s = a.s; }
    this._est = { lat, lng, rumbo, s, ruta: a.ruta };
    this._marker.setLngLat([lng, lat]);
    if (this._seguir) {
      const alto = this._map.getContainer().clientHeight;
      this._map.jumpTo({
        center: [lng, lat],
        bearing: de.cam + Geo.difRumbo(de.cam, this._giro ? a.rumbo : 0) * t,
        zoom: de.zoom + (a.zoom - de.zoom) * t * 0.6,          // el zoom se acerca poco a poco
        pitch: de.pitch + ((this._giro ? 52 : 0) - de.pitch) * t,
        padding: { top: alto * (this._giro ? 0.38 : 0.1), bottom: 0, left: 0, right: 0 }
      });
    }
    this._girarMarcador(rumbo);
    if (t < 1) this._raf = requestAnimationFrame(() => this._cuadro());
  },
  _pintarRecorrido() { this._datos('recorrido', this._pts.length > 1 ? [this._linea(this._pts)] : []); },

  // Dejar de seguirme al tocar el mapa; vuelve sola a los 20 s (con guantes se agradece)
  _soltar() {
    clearTimeout(this._tVolver);
    if (!document.body.classList.contains('driving')) return;
    this._seguir = false;
    const b = document.getElementById('btn-recentrar'); if (b) b.style.display = 'inline-flex';
    this._tVolver = setTimeout(() => { if (document.body.classList.contains('driving')) this.recentrar(); }, 20000);
  },
  _soltarCamara() { this._map.setPadding({ top: 0, bottom: 0, left: 0, right: 0 }); },
  recentrar() {
    clearTimeout(this._tVolver);
    this._seguir = true;
    const b = document.getElementById('btn-recentrar'); if (b) b.style.display = 'none';
    if (!this._lastPos) return;
    if (this._anim) this._reanudarCamara();
    else this.center(this._lastPos[0], this._lastPos[1], 16);
  },
  // Volver a la cámara de conducción sin esperar al siguiente fix
  _reanudarCamara() {
    const a = this._anim.a, e = this._est;
    this._anim = { t0: performance.now(), dt: 600, a, de: { lat: e.lat, lng: e.lng, rumbo: e.rumbo, s: e.s, cam: this._map.getBearing(), zoom: this._map.getZoom(), pitch: this._map.getPitch() } };
    if (!this._raf) this._raf = requestAnimationFrame(() => this._cuadro());
  },
  // Brújula: girar conmigo ↔ norte arriba
  alternarNorte() {
    if (document.body.classList.contains('driving')) {
      this._giro = !this._giro;
      localStorage.setItem('msp_norte', this._giro ? '0' : '1');
      this.recentrar();
    } else this._map.easeTo({ bearing: 0, pitch: 0 });
  },
  _pintarBrujula() {
    const a = document.getElementById('brujula-aguja');
    if (a) a.style.transform = `rotate(${-this._map.getBearing()}deg)`;
  },

  center(lat, lng, zoom) {
    this._map.easeTo({ center: [lng, lat], zoom: zoom ? Math.max(this._map.getZoom(), zoom) : this._map.getZoom(), duration: 500 });
  },
  reset() {
    this._pts = []; this._seguir = true; this._anim = null; this._tFix = null; this._est = null;
    clearTimeout(this._tVolver);
    const b = document.getElementById('btn-recentrar'); if (b) b.style.display = 'none';
    this._pintarRecorrido();
    if (this._marker) { this._marker.remove(); this._marker = null; }
    if (!document.body.classList.contains('driving')) {
      this._soltarCamara();
      this._map.easeTo({ pitch: 0, bearing: 0, duration: 400 });
      if (this._lastPos) this.marcarPosicion(this._lastPos[0], this._lastPos[1]);
    }
  },
  invalidate() { setTimeout(() => this._map && this._map.resize(), 100); }
};
