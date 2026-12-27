// ============================================================
//  MAPA DE GOOGLE (en pruebas) — satélite, buscador y la casa exacta.
//  Lo usa mapa-google.html; la app normal todavía no lo carga.
//  - La clave NO va en el código: se pega una vez y queda en este móvil.
//  - Nada de Google se guarda ni se mezcla con otro mapa (sus normas).
//  - Cada búsqueda usa una "sesión": así cuesta menos.
// ============================================================

const GMapa = {
  CLAVE: 'kr_gkey',
  CASA: ['street_address', 'premise', 'subpremise'],
  _yo: null, _sesion: null, _turno: 0, _dest: null,

  // En la app de las tiendas la clave viene dentro (js/clave.js, no se sube)
  clave() { if (this.claveApp) return this.claveApp; try { return localStorage.getItem(this.CLAVE) || ''; } catch (e) { return ''; } },
  guardarClave(k) { localStorage.setItem(this.CLAVE, k.trim()); },
  borrarClave() { localStorage.removeItem(this.CLAVE); },
  // Las claves de Google empiezan por AIza y tienen 39 caracteres
  pareceClave(k) { return /^AIza[\w-]{35}$/.test(k.trim()); },

  cargar(idioma) {
    return new Promise((ok, mal) => {
      window.gm_authFailure = () => { mal(new Error('clave')); if (this.alFallarClave) this.alFallarClave(); };
      window._gmapaListo = ok;
      const s = document.createElement('script');
      s.src = 'https://maps.googleapis.com/maps/api/js?' + new URLSearchParams({
        key: this.clave(), v: 'weekly', loading: 'async', libraries: 'places,marker', language: idioma, callback: '_gmapaListo'
      });
      s.async = true;
      s.onerror = () => mal(new Error('red'));
      document.head.appendChild(s);
    });
  },

  async crear(el, centro) {
    await google.maps.importLibrary('maps');
    this._map = new google.maps.Map(el, {
      center: centro, zoom: 12, mapTypeId: 'hybrid', disableDefaultUI: true,
      gestureHandling: 'greedy', clickableIcons: false, tilt: 0
    });
  },

  satelite(si) { this._map.setMapTypeId(si ? 'hybrid' : 'roadmap'); },

  // Mi posición: punto azul con su círculo de precisión
  posicion(lat, lng, precision) {
    const primera = !this._yo;
    this._yo = { lat, lng };
    if (!this._punto) {
      this._punto = new google.maps.Marker({
        map: this._map, zIndex: 1, position: this._yo,
        icon: { path: google.maps.SymbolPath.CIRCLE, scale: 8, fillColor: '#1a8cff', fillOpacity: 1, strokeColor: '#fff', strokeWeight: 3 }
      });
      this._circulo = new google.maps.Circle({
        map: this._map, strokeWeight: 0, fillColor: '#1a8cff', fillOpacity: 0.15, clickable: false
      });
    }
    this._punto.setPosition(this._yo);
    this._circulo.setCenter(this._yo); this._circulo.setRadius(precision || 0);
    if (primera && !this._dest) this.irAMi();
  },
  irAMi() { if (this._yo) { this._map.panTo(this._yo); this._map.setZoom(17); } },

  // Sugerencias mientras escribo. Devuelve null si ya hay otra búsqueda más nueva.
  async buscar(texto) {
    const turno = ++this._turno;
    if (texto.trim().length < 3) return [];
    const { AutocompleteSuggestion, AutocompleteSessionToken } = await google.maps.importLibrary('places');
    if (!this._sesion) this._sesion = new AutocompleteSessionToken();
    const pide = { input: texto.trim(), sessionToken: this._sesion };
    if (this._yo) { pide.locationBias = { center: this._yo, radius: 50000 }; pide.origin = this._yo; }
    const { suggestions } = await AutocompleteSuggestion.fetchAutocompleteSuggestions(pide);
    if (turno !== this._turno) return null;
    return suggestions.map(s => s.placePrediction).filter(Boolean);
  },
  anularBusqueda() { this._turno++; },

  // Abre un resultado. exacta = Google conoce ese edificio, no solo la calle
  async abrir(pred) {
    this.anularBusqueda();
    const place = pred.toPlace();
    this._sesion = null;                       // la sesión termina al elegir
    await place.fetchFields({ fields: ['id', 'location', 'formattedAddress', 'viewport', 'types'] });
    const tipos = place.types || [];
    // Sin número ni negocio (una calle, una ciudad…) el punto es solo aproximado
    const zona = tipos.some(t => ['route', 'locality', 'political', 'postal_code', 'intersection', 'plus_code'].includes(t));
    const exacta = tipos.some(t => this.CASA.includes(t)) || (!zona && tipos.includes('establishment'));
    const d = { lat: place.location.lat(), lng: place.location.lng(), direccion: place.formattedAddress || '', exacta, placeId: exacta ? place.id : '' };
    this._ponerPin(d);
    if (exacta || !place.viewport) { this._map.setCenter(d); this._map.setZoom(20); }
    else this._map.fitBounds(place.viewport);
    return d;
  },

  _ponerPin(d) {
    this._dest = d;
    if (!this._pin) {
      this._pin = new google.maps.Marker({ map: this._map, draggable: true, zIndex: 2 });
      this._pin.addListener('dragend', () => {
        const p = this._pin.getPosition();
        Object.assign(this._dest, { lat: p.lat(), lng: p.lng(), movido: true, placeId: '' });
        if (this.alMover) this.alMover(this._dest);
      });
    }
    this._pin.setMap(this._map);
    this._pin.setPosition({ lat: d.lat, lng: d.lng });
  },
  quitar() { if (this._pin) this._pin.setMap(null); this._dest = null; },

  // En la web, la guía la da la app de Google Maps (gratis).
  // La navegación dentro de KinRoar llegará con la app de las tiendas.
  enlaceNavegar() {
    const d = this._dest;
    return d && 'https://www.google.com/maps/dir/?api=1&travelmode=driving&destination=' + d.lat.toFixed(6) + ',' + d.lng.toFixed(6);
  }
};
