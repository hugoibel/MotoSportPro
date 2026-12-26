// ============================================================
//  NAVEGACIÓN — buscar un destino, trazar la ruta y GUIAR giro a giro.
//  - Geocodificación (texto → coordenadas): Nominatim (OpenStreetMap), gratis.
//  - Ruta por carretera + maniobras: js/ruta.js (perfil moto + respaldo).
//  - Voz: speechSynthesis del propio móvil (sin internet, en el idioma de la app).
//  Ambos con CORS, sin clave. "Comenzar navegación" lo arranca app.js.
// ============================================================

const Nav = {
  destino: null,   // { lat, lng, nombre }
  paradas: [],     // paradas intermedias, en orden: [{ lat, lng, nombre }]
  rutas: [],       // rutas calculadas (ver js/ruta.js)
  sel: 0,          // cuál está elegida
  ruta: null,      // rutas[sel]
  pasos: null,     // ruta.pasos
  s: 0,            // metros recorridos de la ruta
  via: null,       // { kmh, calle } de la vía por la que voy
  guiando: false,
  idx: 0,          // índice de la próxima maniobra
  vozOn: true,
  curvas: false,   // modo "ruta con curvas": elegir la alternativa más sinuosa

  init() {
    const input = $('nav-input');
    if (!input) return;
    input.placeholder = i18n.t('nav_buscar');
    $('nav-go').addEventListener('click', () => this.buscar(input.value));

    // Botón 🌀: alterna entre la ruta más rápida y la más curvera (estilo Calimoto)
    this.curvas = localStorage.getItem('msp_curvas') === '1';
    const bc = $('nav-curvas');
    if (bc) {
      bc.classList.toggle('on', this.curvas);
      bc.addEventListener('click', () => {
        this.curvas = !this.curvas;
        localStorage.setItem('msp_curvas', this.curvas ? '1' : '0');
        bc.classList.toggle('on', this.curvas);
        UI.toast(i18n.t(this.curvas ? 'nav_curvas_on' : 'nav_curvas_off'), 'ok');
        // Si ya hay un destino elegido (y aún no se conduce), recalcular la ruta
        if (this.destino && !this.guiando) this.calcular();
      });
    }
    // Evitar peajes / autopistas (se recuerda)
    [['nav-peajes', 'sinPeajes', 'msp_sin_peajes'], ['nav-autop', 'sinAutopistas', 'msp_sin_autop']].forEach(([id, prop, clave]) => {
      this[prop] = localStorage.getItem(clave) === '1';
      $(id).classList.toggle('on', this[prop]);
      $(id).addEventListener('click', () => {
        this[prop] = !this[prop];
        localStorage.setItem(clave, this[prop] ? '1' : '0');
        $(id).classList.toggle('on', this[prop]);
        this.calcular();
      });
    });
    $('nav-parada').addEventListener('click', () => {
      this._anadiendo = true;
      input.value = ''; input.placeholder = i18n.t('nav_parada_ph');
      $('nav-info').style.display = 'none';
      input.focus(); this._mostrarHome();
    });
    $('nav-ver').addEventListener('click', () => this.verPasos());
    // Tocar una ruta gris del mapa, o mantener el dedo en un punto
    Mapa.alElegirRuta = n => { if (!this.guiando && this.rutas[n]) this._usar(n, false); };
    Mapa.alMantener = (lat, lng) => this._puntoMapa(lat, lng);
    // Gasolina, comida y café en marcha
    $('btn-via').addEventListener('click', () => {
      const v = $('via-panel'), abrir = v.style.display === 'none';
      v.style.display = abrir ? 'block' : 'none';
      if (abrir) this.buscarEnRuta('gas');
    });
    $('via-cerrar').addEventListener('click', () => { $('via-panel').style.display = 'none'; });
    document.querySelectorAll('#via-panel [data-via]').forEach(b => b.addEventListener('click', () => this.buscarEnRuta(b.dataset.via)));
    input.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); this.buscar(input.value); } });

    // v0.24 — buscador estilo Maps: sugerencias en vivo + recientes + categorías
    input.addEventListener('input', () => this._onTyping(input.value));
    input.addEventListener('focus', () => {
      this._posCache();                        // calentar el GPS ya, antes de que escriba
      if (!input.value.trim()) this._mostrarHome();
    });
    // Botón ✕: borrar lo escrito y volver a chips + recientes
    const bl = $('nav-clear');
    if (bl) bl.addEventListener('click', () => {
      input.value = '';
      bl.style.display = 'none';
      input.focus();
      this._mostrarHome();
    });
    // Tocar fuera del buscador cierra la lista (como en Google Maps)
    document.addEventListener('click', e => {
      const r = $('nav-results');
      if (r && r.style.display !== 'none'
          && !e.target.closest('.nav-search') && !e.target.closest('#nav-results')) {
        r.style.display = 'none';
      }
    });

    $('nav-cancel').addEventListener('click', () => this.cancelar());
    this.vozOn = localStorage.getItem('msp_voz') !== '0';
    const v = $('ng-voice');
    if (v) v.addEventListener('click', () => {
      this.vozOn = !this.vozOn;
      localStorage.setItem('msp_voz', this.vozOn ? '1' : '0');
      if (!this.vozOn && window.speechSynthesis) speechSynthesis.cancel();
      this._pintarVoz();
    });
    // Actualiza el texto del campo al cambiar de idioma
    document.addEventListener('idioma-cambiado', () => { input.placeholder = i18n.t('nav_buscar'); });
  },

  // Busca direcciones que coincidan con el texto y muestra una lista.
  // v0.23 "near me": primero busca SOLO cerca de mi posición (~80 km) y ordena
  // por distancia ("walmart" = los Walmart de mi zona, no uno de Pensilvania);
  // si cerca no hay nada (una ciudad lejana, otra dirección), busca en todas partes.
  async buscar(q) {
    q = (q || '').trim();
    if (!q) return;
    const res = $('nav-results');
    $('nav-info').style.display = 'none';
    res.style.display = 'block';
    // Enter sobre una categoría genérica ("gasolinera") = buscarlas de verdad
    const cat = Rank.categoria(q);
    if (cat) { this._buscarCat(cat); return; }
    res.innerHTML = `<div class="nav-msg">${i18n.t('nav_buscando')}</div>`;
    try {
      const pos = await this._posCache();
      // Nominatim cerca + sitios por nombre (Overpass) a la vez; se fusiona todo
      const [nomR, poiR] = await Promise.allSettled([
        this._nominatim(q, pos, !!pos),
        pos ? this._poisNombre(q, pos) : Promise.resolve([])
      ]);
      let data = nomR.status === 'fulfilled' ? nomR.value : [];
      if (pos && !data.length) data = await this._nominatim(q, pos, false);   // lejos: como antes
      const items = this._dedupe([
        ...this._mapNominatim(data),
        ...(poiR.status === 'fulfilled' ? poiR.value : [])
      ]);
      if (!items.length) { res.innerHTML = `<div class="nav-msg">${i18n.t('nav_sin_resultados')}</div>`; return; }
      this._pintarResultados(items, pos, null, q);
    } catch (e) {
      res.innerHTML = `<div class="nav-msg">${i18n.t('nav_error')}</div>`;
    }
  },

  // Pinta la lista de sitios ORDENADA POR RELEVANCIA (v0.27).
  // Antes se ordenaba solo por distancia y el sitio que de verdad buscabas
  // quedaba enterrado bajo cualquier cosa cercana. Ahora manda `Rank`:
  // nombre 50% · tipo 22% · cercanía 22% · fama 6%.
  // `consulta` = lo que escribió el usuario (sin ella no se puede puntuar el
  // nombre, p. ej. en los chips de categoría, y se cae a ordenar por cercanía).
  _pintarResultados(items, pos, icono, consulta) {
    const res = $('nav-results');
    res.style.display = 'block';
    if (!items.length) { res.innerHTML = `<div class="nav-msg">${i18n.t('nav_sin_resultados')}</div>`; return; }

    if (consulta) {
      items = Rank.puntuar(items, consulta, pos);
    } else {
      if (pos) items.forEach(it => { it.dist = distanciaMetros(pos, [it.lat, it.lng]); });
      items = items.slice().sort((a, b) => (a.dist || 0) - (b.dist || 0));
    }
    items = items.slice(0, 12);
    this._items = items;                    // la búsqueda profunda fusiona sobre esto
    res.innerHTML = '';
    items.forEach(it => {
      const b = document.createElement('button');
      b.className = 'nav-result';
      let distTxt = '';
      if (it.dist != null) {
        const du = Units.distToUser(it.dist / 1000);
        distTxt = `<em>${du < 10 ? du.toFixed(1) : Math.round(du)} ${Units.distLabel()}</em>`;
      }
      // Etiqueta de qué es el sitio (Gasolinera, Hotel, Ciudad…) delante de la
      // dirección: de un vistazo se distingue un negocio de una región.
      const tipoTxt = it.tipoClave ? i18n.t(it.tipoClave) : '';
      const sub = [tipoTxt, it.dir].filter(Boolean).join(' · ');
      const ic = icono || it.icono || '📍';
      b.innerHTML = `<span>${ic}</span><span class="nr-txt"><b></b>${sub ? '<small></small>' : ''}</span>${distTxt}`;
      // textContent (no innerHTML) con los datos de la API: un nombre con < o &
      // no puede romper la lista ni inyectar nada
      b.querySelector('b').textContent = it.nombre;
      if (sub) b.querySelector('small').textContent = sub;
      b.addEventListener('click', () => this.elegir(it.lat, it.lng, it.completo || it.nombre));
      res.appendChild(b);
    });
  },

  // ---------- v0.24: sugerencias en vivo (Photon), recientes y categorías ----------

  // Cada tecla: a los 350 ms sin escribir pide sugerencias rápidas (Photon, pensado
  // para autocompletar; Nominatim NO lo permite por tecla) y, si el usuario PARA de
  // escribir ~1 s, añade una búsqueda profunda cerca (Nominatim acotado + Overpass)
  // que garantiza los sitios de la zona. Todo se fusiona en la misma lista.
  _onTyping(q) {
    clearTimeout(this._acT);
    clearTimeout(this._deepT);
    q = (q || '').trim();
    const bl = $('nav-clear');
    if (bl) bl.style.display = q ? 'flex' : 'none';
    if (!q) { this._mostrarHome(); this._cargando(false); return; }
    if (q.length < 3) return;
    this._acT = setTimeout(() => this._sugerir(q), 350);
    this._deepT = setTimeout(() => {
      // "gasolinera", "gas", "hotel"… = quiere UNA CERCA, no un sitio que se
      // llame así. Se busca por categoría real en el mapa (v0.27).
      const cat = Rank.categoria(q);
      if (cat) { this._cargando(false); this._buscarCat(cat); return; }
      this._cargando(true);
      this._profunda(q);
    }, 1100);
  },

  // Punto discreto de "sigo buscando" mientras corre la búsqueda profunda:
  // sin él la lista parece congelada y da sensación de app lenta.
  _cargando(on) {
    const el = $('nav-loading');
    if (el) el.style.display = on ? 'block' : 'none';
  },

  // Mi posición para el sesgo de las sugerencias, cacheada 2 min y con reintento.
  // (v0.24.1: antes se pedía UNA vez en paralelo → la 1ª búsqueda salía SIN posición
  // y Photon devolvía resultados de cualquier parte del mundo, p. ej. Nueva York.)
  async _posCache() {
    const ahora = Date.now();
    if (this._pos && ahora - (this._posT || 0) < 120000) return this._pos;
    const p = await this._miPos();
    if (p) { this._pos = p; this._posT = ahora; this._guardarPos(p); }
    return p || ultimaPos || this._posGuardada() || null;
  },

  async _sugerir(q) {
    const req = this._acN = (this._acN || 0) + 1;
    try {
      if (this._acAbort) this._acAbort.abort();
      this._acAbort = new AbortController();
      const pos = await this._posCache();      // ESPERAR la posición: sin ella salen sitios de cualquier parte
      if (req !== this._acN) return;           // se siguió escribiendo mientras llegaba el GPS
      const lang = ({ en: 'en', de: 'de', fr: 'fr' })[i18n.lang] || 'default';
      let url = `https://photon.komoot.io/api/?q=${encodeURIComponent(q)}&limit=12&lang=${lang}`;
      // location_bias_scale 0..1: 0.6 solo 'prefiere' lo cercano y dejaba colarse
      // sitios famosos de otro estado. 0.9 lo acerca a un filtro sin serlo del todo.
      if (pos) url += `&lat=${pos[0].toFixed(4)}&lon=${pos[1].toFixed(4)}&location_bias_scale=0.9&zoom=14`;
      const r = await fetch(url, { signal: this._acAbort.signal });
      const d = await r.json();
      if (req !== this._acN) return;                     // ya se escribió otra cosa
      const input = $('nav-input');
      if (!input || input.value.trim() !== q) return;    // el texto cambió mientras llegaba
      const items = (d.features || []).map(f => {
        const p = f.properties || {}, c = f.geometry.coordinates;
        const nombre = p.name || p.street || '';
        // El número de portal delante hace la dirección mucho más reconocible
        const calle = [p.housenumber, p.street].filter(Boolean).join(' ');
        const dir = [calle && p.name !== p.street ? calle : '', p.city, p.state]
          .filter(Boolean).join(', ');
        return {
          lat: c[1], lng: c[0], nombre, dir,
          completo: nombre + (dir ? ', ' + dir : ''),
          osmKey: p.osm_key || '', osmValue: p.osm_value || ''
        };
      }).filter(it => it.nombre);
      this._itemsQ = q;                                  // para que la profunda fusione sobre esto
      if (!items.length) { this._items = []; return; }   // sin sugerencias: no molestar
      $('nav-info').style.display = 'none';
      this._pintarResultados(items, pos, null, q);
    } catch (e) { /* autocompletado caído: la búsqueda profunda y Enter siguen */ }
  },

  // Búsqueda PROFUNDA cercana (cuando paras de escribir ~1 s): Nominatim acotado a
  // ~50 mi + Overpass por nombre a 30 km. Garantiza los sitios de TU zona aunque el
  // autocompletado no los traiga (p. ej. "planet fitness" → el de a pocas millas).
  async _profunda(q) {
    // Token propio (NO el de _sugerir: ambas corren a la vez y no deben anularse;
    // si el usuario elige o teclea, el check del texto del campo ya las descarta)
    const req = this._dpN = (this._dpN || 0) + 1;
    try {
      const pos = await this._posCache();
      const input = $('nav-input');
      if (req !== this._dpN || !input || input.value.trim() !== q) return;
      const [nom, poi] = await Promise.allSettled([
        this._nominatim(q, pos, !!pos),
        pos ? this._poisNombre(q, pos) : Promise.resolve([])
      ]);
      if (req !== this._dpN || input.value.trim() !== q) return;
      const nomItems = this._mapNominatim(nom.status === 'fulfilled' ? nom.value : []);
      const poiItems = poi.status === 'fulfilled' ? poi.value : [];
      const base = (this._itemsQ === q && this._items) ? this._items : [];
      const items = this._dedupe([...nomItems, ...poiItems, ...base]);
      if (!items.length) return;
      $('nav-info').style.display = 'none';
      this._pintarResultados(items, pos, null, q);
    } catch (e) { /* sin datos extra: la lista rápida se queda como está */ }
    finally { this._cargando(false); }
  },

  // Resultados de Nominatim → formato común de la lista.
  // Se conservan class/type e importance: el motor de relevancia los usa para
  // saber si es un negocio o una región, y cuánta fama tiene el sitio.
  _mapNominatim(data) {
    return (data || []).map(d => {
      const partes = d.display_name.split(',');
      const primera = (partes.shift() || '').trim();   // siempre se consume
      return {
        lat: parseFloat(d.lat), lng: parseFloat(d.lon),
        nombre: (d.name && d.name.trim()) || primera,
        dir: partes.join(',').trim(),
        completo: d.display_name,
        osmKey: d.category || d.class || '',
        osmValue: d.type || '',
        importancia: d.importance
      };
    });
  },

  // Sitios REALES con ese nombre a 30 km (Overpass, misma base que las gasolineras).
  // Si el servicio no responde en 5 s se descarta sin romper nada.
  async _poisNombre(q, pos) {
    const rx = q.replace(/"/g, '').replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const a = `(around:30000,${pos[0]},${pos[1]})`;
    // También por MARCA: muchas cadenas (Shell, Wendy's…) tienen el nombre de
    // la sucursal en "name" y la cadena solo en "brand".
    const ov = `[out:json][timeout:8];(` +
      `node["name"~"${rx}",i]${a};way["name"~"${rx}",i]${a};` +
      `node["brand"~"${rx}",i]${a};way["brand"~"${rx}",i]${a};` +
      `);out center 25;`;
    const ctl = new AbortController();
    const t = setTimeout(() => ctl.abort(), 5000);
    try {
      const r = await fetch('https://overpass-api.de/api/interpreter', { method: 'POST', body: ov, signal: ctl.signal });
      const d = await r.json();
      return (d.elements || []).map(e => this._deOverpass(e)).filter(Boolean);
    } finally { clearTimeout(t); }
  },

  // Elemento de Overpass → formato común, conservando su categoría OSM
  _deOverpass(e, nombrePorDefecto) {
    const lat = e.lat != null ? e.lat : (e.center && e.center.lat);
    const lng = e.lon != null ? e.lon : (e.center && e.center.lon);
    if (lat == null) return null;
    const t = e.tags || {};
    const nombre = t.name || t.brand || nombrePorDefecto;
    if (!nombre) return null;
    // La primera etiqueta de categoría que traiga define el tipo
    let osmKey = '', osmValue = '';
    for (const k of ['amenity', 'shop', 'tourism', 'leisure', 'healthcare', 'aeroway', 'office', 'craft', 'place', 'highway']) {
      if (t[k]) { osmKey = k; osmValue = t[k]; break; }
    }
    const dir = [[t['addr:housenumber'], t['addr:street']].filter(Boolean).join(' '), t['addr:city']]
      .filter(Boolean).join(', ');
    return {
      lat, lng, nombre, dir, marca: t.brand || '',
      completo: nombre + (dir ? ', ' + dir : ''),
      osmKey, osmValue
    };
  },

  // Quita duplicados entre fuentes: mismo nombre a menos de ~250 m = el mismo sitio
  _dedupe(items) {
    const vist = new Set(), out = [];
    items.forEach(it => {
      const k = it.nombre.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')
        + '|' + Math.round(it.lat * 400) + '|' + Math.round(it.lng * 400);
      if (vist.has(k)) return;
      vist.add(k);
      out.push(it);
    });
    return out;
  },

  // Campo vacío y enfocado → categorías rápidas + búsquedas recientes
  _mostrarHome() {
    const res = $('nav-results');
    if (!res) return;
    // Los chips salen de la MISMA tabla que usa la detección por texto
    // (Rank.CATEGORIAS), así no hay dos listas que mantener sincronizadas.
    const cats = Rank.CATEGORIAS.filter(c =>
      ['gas', 'food', 'cafe', 'parking', 'moto', 'hotel'].includes(c.k));
    res.innerHTML = '';
    res.style.display = 'block';
    const chips = document.createElement('div');
    chips.className = 'nav-chips';
    cats.forEach(c => {
      const b = document.createElement('button');
      b.className = 'nav-chip';
      b.textContent = `${c.e} ${i18n.t('nav_chip_' + c.k)}`;
      b.addEventListener('click', () => this._buscarCat(c));
      chips.appendChild(b);
    });
    res.appendChild(chips);
    const recs = this._recs();
    if (recs.length) {
      const h = document.createElement('div');
      h.className = 'nav-rec-head';
      h.innerHTML = `<span>${i18n.t('nav_recientes')}</span><button id="nav-rec-clear">${i18n.t('nav_hist_borrar')}</button>`;
      res.appendChild(h);
      h.querySelector('#nav-rec-clear').addEventListener('click', e => {
        e.stopPropagation();
        localStorage.removeItem('msp_nav_rec');
        this._mostrarHome();
      });
      recs.slice(0, 6).forEach(rc => {
        const b = document.createElement('button');
        b.className = 'nav-result';
        const partes = rc.n.split(',');
        const nombre = partes.shift().trim();
        const dir = partes.join(',').trim();
        b.innerHTML = `<span>🕘</span><span class="nr-txt"><b>${nombre}</b>${dir ? `<small>${dir}</small>` : ''}</span>`;
        b.addEventListener('click', () => this.elegir(rc.lat, rc.lng, rc.n));
        res.appendChild(b);
      });
    }
  },

  _recs() {
    try { return JSON.parse(localStorage.getItem('msp_nav_rec')) || []; }
    catch (e) { return []; }
  },

  _guardarRec(nombre, lat, lng) {
    const recs = this._recs().filter(r => r.n !== nombre);
    recs.unshift({ n: nombre, lat, lng });
    localStorage.setItem('msp_nav_rec', JSON.stringify(recs.slice(0, 8)));
  },

  // Chip de categoría → sitios REALES cercanos vía Overpass (igual que las
  // gasolineras de fuel.js). Si Overpass falla, cae a la búsqueda por nombre.
  async _buscarCat(cat) {
    const res = $('nav-results');
    $('nav-info').style.display = 'none';
    res.style.display = 'block';
    res.innerHTML = `<div class="nav-msg">${i18n.t('nav_buscando')}</div>`;
    const pos = await this._miPos();
    if (!pos) { res.innerHTML = `<div class="nav-msg">${i18n.t('permiso_gps')}</div>`; return; }
    try {
      const q = `[out:json][timeout:12];(node${cat.q}(around:10000,${pos[0]},${pos[1]});way${cat.q}(around:10000,${pos[0]},${pos[1]}););out center 25;`;
      const d = await this._overpass(q);
      const items = (d.elements || [])
        .map(e => this._deOverpass(e, i18n.t('nav_chip_' + cat.k)))
        .filter(Boolean);
      // Por categoría manda la CERCANÍA (todos valen lo mismo): sin `consulta`
      this._pintarResultados(items, pos, cat.e);
    } catch (e) {
      // Overpass caído: al menos buscar la categoría por nombre cerca de mí
      this.buscar(i18n.t('nav_chip_' + cat.k));
    }
  },

  // Punto elegido con el dedo sobre el mapa: ponerle dirección y llevarme
  async _puntoMapa(lat, lng) {
    if (document.body.classList.contains('driving')) return;
    UI.vibrar(20);
    let nombre = `${lat.toFixed(5)}, ${lng.toFixed(5)}`;
    try {
      const d = await Ruta._json(`https://photon.komoot.io/reverse?lat=${lat}&lon=${lng}`, {}, 3000);
      const p = d.features && d.features[0] && d.features[0].properties;
      if (p) nombre = [p.name || [p.housenumber, p.street].filter(Boolean).join(' '), p.city].filter(Boolean).join(', ') || nombre;
    } catch (e) { /* sin nombre: valen las coordenadas */ }
    this.elegir(lat, lng, nombre);
  },

  // Mi posición para la búsqueda: GPS rápido (vale uno de hace ≤2 min)
  // y, si no responde, la última posición conocida de la app.
  // Guarda la ultima posicion conocida entre sesiones. SIN ESTO, al abrir la app
  // con el GPS frio no habia posicion: Photon buscaba en todo el mundo y rank.js
  // daba 0.45 de cercania a TODO -> buscabas "walmart" desde Miami y salia Texas.
  _guardarPos(p) {
    try { localStorage.setItem('msp_pos', JSON.stringify({ p: p, t: Date.now() })); } catch (e) {}
  },

  _posGuardada() {
    try {
      const d = JSON.parse(localStorage.getItem('msp_pos') || 'null');
      // Vale 24 h: buscar cerca de donde estabas ayer es MUCHO mejor que en el mundo entero.
      if (d && Array.isArray(d.p) && Date.now() - d.t < 86400000) return d.p;
    } catch (e) {}
    return null;
  },

  _miPos() {
    return new Promise(resolve => {
      const respaldo = ultimaPos || this._posGuardada() || null;
      if (!('geolocation' in navigator)) { resolve(respaldo); return; }
      // Con respaldo se espera poco (4 s) porque hay red de seguridad; sin el, se
      // espera hasta 10 s, porque tener posicion importa mas que ir rapido: el GPS
      // frio de un movil tarda de sobra mas de 4 s dentro de casa o en un garaje.
      navigator.geolocation.getCurrentPosition(
        p => resolve([p.coords.latitude, p.coords.longitude]),
        () => resolve(respaldo),
        { maximumAge: 120000, timeout: respaldo ? 4000 : 10000 }
      );
    });
  },

  // Llama a Nominatim; con "cerca" limita a un recuadro de ~±0.7° (~50 mi) alrededor
  _nominatim(q, pos, cerca) {
    let url = 'https://nominatim.openstreetmap.org/search?format=jsonv2&limit=6&q=' + encodeURIComponent(q);
    if (pos && cerca) {
      const d = 0.7;
      url += `&viewbox=${(pos[1] - d).toFixed(3)},${(pos[0] + d).toFixed(3)},${(pos[1] + d).toFixed(3)},${(pos[0] - d).toFixed(3)}&bounded=1`;
    }
    return fetch(url, { headers: { 'Accept-Language': i18n.lang } })
      .then(r => r.json())
      .then(d => Array.isArray(d) ? d : [])
      .catch(() => []);
  },

  // Fija el destino (o añade una parada) y calcula las rutas desde mi posición
  elegir(lat, lng, nombre) {
    clearTimeout(this._acT);                  // sin sugerencias pendientes tras elegir
    clearTimeout(this._deepT);
    this._acN = (this._acN || 0) + 1;
    this._guardarRec(nombre, lat, lng);
    if (this._anadiendo && this.destino) {
      this._anadiendo = false;
      this.paradas.push({ lat, lng, nombre });
    } else {
      this.destino = { lat, lng, nombre };
      this.paradas = [];
    }
    const bl = $('nav-clear');
    if (bl) bl.style.display = 'flex';
    $('nav-results').style.display = 'none';
    $('nav-input').blur();
    $('nav-input').value = this.destino.nombre.split(',')[0];
    $('nav-input').placeholder = i18n.t('nav_buscar');
    return this.calcular();
  },

  _opciones() {
    return {
      curvas: this.curvas, peajes: this.sinPeajes, autopistas: this.sinAutopistas,
      idioma: i18n.lang, imperial: Units.imperial
    };
  },

  // Calcula y enseña las rutas posibles antes de salir
  async calcular() {
    if (!this.destino) return;
    const n = this._calcN = (this._calcN || 0) + 1;
    this.rutas = []; this.pasos = null; this.ruta = null;
    Mapa.setDestino(this.destino.lat, this.destino.lng, this.paradas);
    $('nav-info').style.display = 'block';
    $('nav-pasos').style.display = 'none';
    $('nav-nombre').textContent = [...this.paradas, this.destino].map(p => p.nombre.split(',')[0]).join(' → ');
    $('nav-rutas').innerHTML = `<div class="nav-msg">${i18n.t('nav_calculando')}</div>`;
    $('nav-start').disabled = true;
    $('nav-rain').style.display = 'none';
    const pos = await this._posExacta();
    if (n !== this._calcN) return;                       // ya se pidió otra cosa
    if (!pos) { Mapa.center(this.destino.lat, this.destino.lng, 14); this._error('permiso_gps'); return; }
    Mapa.marcarPosicion(pos[0], pos[1]);
    const rutas = await Ruta.calcular([{ lat: pos[0], lng: pos[1] }, ...this.paradas, this.destino], this._opciones());
    if (n !== this._calcN) return;
    if (!rutas.length) { Mapa.limpiarRutaPlan(); this._error(); return; }
    this.rutas = rutas;
    this._usar(0, true);
    $('nav-start').disabled = false;
    this._lluviaRuta(rutas[0]);                          // no bloquea nada
  },

  _posExacta() {
    return new Promise(ok => {
      if (!('geolocation' in navigator)) return ok(null);
      navigator.geolocation.getCurrentPosition(
        p => ok([p.coords.latitude, p.coords.longitude]),
        () => ok(ultimaPos),
        { enableHighAccuracy: true, timeout: 10000, maximumAge: 5000 });
    });
  },

  // Elige una de las rutas calculadas
  _usar(n, encuadrar) {
    this.sel = n;
    this.ruta = this.rutas[n];
    this.pasos = this.ruta.pasos;
    $('nav-pasos').style.display = 'none';
    Mapa.dibujarRutas(this.rutas, n, encuadrar);
    this._pintarRutas();
  },

  // Tarjetas de las rutas: tiempo, distancia y en qué se diferencian
  _pintarRutas() {
    const cont = $('nav-rutas');
    cont.innerHTML = '';
    const min = Math.min(...this.rutas.map(r => r.dur)), curv = Math.max(...this.rutas.map(r => r.curvas));
    this.rutas.forEach((r, n) => {
      const b = document.createElement('button');
      b.className = 'ruta-card' + (n === this.sel ? ' on' : '');
      const et = [];
      if (this.rutas.length > 1 && r.dur === min) et.push('⚡ ' + i18n.t('r_rapida'));
      if (this.curvas && this.rutas.length > 1 && r.curvas === curv) et.push('🌀 ' + i18n.t('r_curvas'));
      if (r.peaje) et.push('💲 ' + i18n.t('r_peaje'));
      if (r.peaje === false) et.push(i18n.t('r_sin_peaje'));
      if (r.ferry) et.push('⛴️');
      b.innerHTML = '<b></b><span></span><small></small>';
      b.children[0].textContent = this._fmtDur(r.dur);
      b.children[1].textContent = `${this._fmtKm(r.dist)} · ${this._hora(r.dur)}`;
      b.children[2].textContent = et.join(' · ');
      b.addEventListener('click', () => this._usar(n, false));
      cont.appendChild(b);
    });
  },

  _fmtDur(seg) {
    const m = Math.max(1, Math.round(seg / 60));
    return m < 60 ? `${m} min` : `${Math.floor(m / 60)} h ${String(m % 60).padStart(2, '0')}`;
  },
  _fmtKm(m) {
    const d = Units.distToUser(m / 1000);
    return `${d < 10 ? d.toFixed(1) : Math.round(d)} ${Units.distLabel()}`;
  },

  // Lista completa de giros (para mirarla antes de salir)
  verPasos() {
    const cont = $('nav-pasos');
    if (cont.style.display !== 'none') { cont.style.display = 'none'; return; }
    cont.innerHTML = '';
    (this.pasos || []).forEach(p => {
      const d = document.createElement('div');
      d.className = 'paso';
      d.innerHTML = `<span>${Flechas.svg(p)}</span><p></p><em></em>`;
      d.querySelector('p').textContent = this._mayus(p.tipo === 'depart' ? (p.texto || p.calle) : this._instruccion(p));
      d.querySelector('em').textContent = p.dist > 0 ? this._fmtDist(p.dist, false) : '';
      cont.appendChild(d);
    });
    cont.style.display = 'block';
  },

  // Probabilidad de lluvia en varios puntos de la ruta, cada uno a la HORA en
  // la que se prevé pasar por él (Open-Meteo, gratis sin clave).
  async _lluviaRuta(r) {
    const el = $('nav-rain');
    const req = this._lluviaN = (this._lluviaN || 0) + 1;
    try {
      const n = 5, pts = [];
      for (let i = 0; i < n; i++) pts.push(Geo.puntoEn(r.coords, r.ac, r.dist * i / (n - 1)));
      const horasRuta = r.dur / 3600;
      const horas = Math.min(24, Math.max(2, Math.ceil(horasRuta) + 1));
      const resp = await fetch('https://api.open-meteo.com/v1/forecast'
        + `?latitude=${pts.map(p => p.lat.toFixed(3)).join(',')}&longitude=${pts.map(p => p.lng.toFixed(3)).join(',')}`
        + `&hourly=precipitation_probability&forecast_hours=${horas}&timezone=auto`);
      const d = await resp.json();
      if (req !== this._lluviaN || !this.destino) return;           // ya hay otro destino
      const locs = Array.isArray(d) ? d : [d];
      let peor = 0;
      locs.forEach((loc, i) => {
        const probs = (loc.hourly && loc.hourly.precipitation_probability) || [];
        if (!probs.length) return;
        const h = Math.min(probs.length - 1, Math.round((i / Math.max(locs.length - 1, 1)) * horasRuta));
        peor = Math.max(peor, probs[h] || 0, probs[Math.max(h - 1, 0)] || 0);
      });
      if (peor >= 40) {
        el.textContent = `🌧️ ${peor}%`;
        el.style.display = 'inline-flex';
        UI.toast(i18n.t('lluvia_ruta').replace('{p}', peor), 'err');
      }
    } catch (e) { /* sin datos de lluvia: la ruta sigue igual */ }
  },

  _error(clave = 'nav_error') {
    $('nav-info').style.display = 'block';
    $('nav-rutas').innerHTML = '<div class="nav-msg"></div>';
    $('nav-rutas').firstChild.textContent = i18n.t(clave);
    $('nav-start').disabled = true;
  },

  // ---------- Guía giro a giro ----------

  // Arranca la guía (la llama app.js al pulsar "Comenzar navegación")
  iniciarGuia() {
    if (!this.pasos || this.pasos.length < 2) return;
    this.guiando = true;
    this._empezarRuta();
    document.body.classList.add('navigating');
    $('nav-guide').style.display = 'block';
    $('eta-pill').style.display = 'flex';
    $('nav-pasos').style.display = 'none';
    Mapa.dibujarRutas([this.ruta], 0, false);     // en marcha, solo mi ruta
    this._pintarVoz();
    this._pintarPaso(this.pasos[1].s);
    this._pintarETA();
    // Hablar desde el toque del botón también desbloquea la voz en iOS
    this._avisar(this.pasos[1], this.pasos[1].s);
    this.pasos[1].a1 = true; this.pasos[1].a2 = this.pasos[1].s < 800;   // no repetirlo enseguida
    this._guardarViaje();
    Offline.bajarRuta(this.ruta);
  },

  // Estado de seguimiento, a cero para una ruta nueva
  _empezarRuta() {
    this.idx = 1;                 // el paso 0 es "salida", la 1ª maniobra real es la 1
    this.s = 0;                   // metro de la ruta en el que voy
    this._fuera = 0; this._tFix = 0; this._pintado = null;
    this.pasos.forEach(p => { p.a1 = p.a2 = p.a3 = false; });
  },

  // Hora de llegada dentro de "seg" segundos, en formato local (14:35 / 2:35 PM)
  _hora(seg) {
    return new Date(Date.now() + seg * 1000)
      .toLocaleTimeString(i18n.lang, { hour: 'numeric', minute: '2-digit' });
  },

  // Llegada · minutos · distancia que faltan
  _pintarETA() {
    const seg = Ruta.tiempoResto(this.ruta, this.s, this.idx);
    $('eta-hora').textContent = this._hora(seg);
    $('eta-min').textContent = this._fmtDur(seg);
    $('eta-dist').textContent = this._fmtKm(Math.max(0, this.ruta.dist - this.s));
  },

  // La llama app.js con cada posición GPS. Devuelve dónde pintar la moto
  // (pegada a la carretera) o null si no se está siguiendo la ruta.
  // fix = { vel: m/s, rumbo: grados|null, prec: metros de error del GPS }
  actualizarGuia(lat, lng, fix = {}) {
    if (!this.guiando || !this.ruta) return null;
    const r = this.ruta, vel = fix.vel || 0, prec = Math.min(fix.prec || 10, 60);
    const ahora = Date.now(), dt = this._tFix ? Math.min(30, (ahora - this._tFix) / 1000) : 1;
    this._tFix = ahora;

    // 1) ¿En qué metro de la ruta estoy? Primero cerca de donde iba (así un
    //    cruce o un puente no me salta a otro tramo); si no cuadra, en toda.
    const tope = Math.max(35, prec * 1.3 + 15);
    const cuadra = q => q && q.d <= tope && !(vel > 4 && fix.rumbo != null && Math.abs(Geo.difRumbo(fix.rumbo, q.rumbo)) > 110);
    const miRumbo = vel > 4 ? fix.rumbo : null;
    let q = Geo.proyectar(r.coords, r.ac, [lat, lng], this.s - 40, this.s + Math.max(150, vel * dt * 2 + 100), miRumbo);
    if (!cuadra(q)) {
      const g = Geo.proyectar(r.coords, r.ac, [lat, lng], 0, Infinity, miRumbo);
      q = cuadra(g) ? g : null;
    }

    // 2) Fuera de la ruta: 3 posiciones seguidas (≈3 s) y se recalcula
    if (!q) {
      this._fuera++;
      if (this._fuera >= 3 && vel > 1.5) this._recalcular(lat, lng, fix);
      return null;
    }
    this._fuera = 0;
    this.s = q.s;

    // 3) Maniobras ya pasadas
    while (this.idx < this.pasos.length - 1 && this.s > this.pasos[this.idx].s + 8) {
      const q0 = this.pasos[this.idx];
      if (q0.tipo === 'parada' && !q0.hecha) { q0.hecha = true; this._paradaHecha(Geo.dist([lat, lng], [q0.lat, q0.lng]) < 200); }
      this.idx++;
      // Tramo largo por delante: decirlo da tranquilidad ("sigue 12 millas")
      const largo = this.pasos[this.idx].s - this.s;
      if (largo > 3500) this._hablar(i18n.t('g_sigue').replace('{d}', this._fmtDist(largo, true)));
    }
    while (this.idx > 1 && this.s < this.pasos[this.idx - 1].s - 60) this.idx--;
    const p = this.pasos[this.idx], d = Math.max(0, p.s - this.s);

    if (p.tipo === 'arrive' && d < Math.max(25, prec)) { this.terminarGuia(true); return null; }
    this._pintarPaso(d);
    this._pintarETA();
    this._avisos(p, d, vel);
    Mapa.avanceRuta(this.s);
    Ruta.cargarLimites(r, this.s);
    const via = Ruta.tramoEn(r, this.s) || {};
    this.via = { kmh: via.kmh || 0, calle: via.calle || this.pasos[this.idx - 1].calle };

    const pt = Geo.puntoEn(r.coords, r.ac, this.s);
    return { lat: pt.lat, lng: pt.lng, rumbo: pt.rumbo, s: this.s, ruta: r, dGiro: p.tipo === 'continue' ? null : d };
  },

  // Cuándo avisar: depende de la VELOCIDAD, no de una distancia fija.
  // A 70 mph, 300 m son 9 segundos; a 25 mph son 27.
  _avisos(p, d, vel) {
    const cerca = Math.min(230, Math.max(40, vel * 7));
    const medio = Math.min(800, Math.max(180, vel * 22));
    if (d <= cerca) {
      if (p.a3) return;
      p.a1 = p.a2 = p.a3 = true;
      if (p.tipo === 'arrive' || p.tipo === 'parada') return;       // la llegada se anuncia al llegar
      this._hablar(p.vozCerca || this._instruccion(p));
    } else if (d <= medio) {
      if (p.a2) return;
      p.a1 = p.a2 = true;
      if (d > cerca * 1.6) this._avisar(p, d);
    } else if (vel > 20 && d <= 3300 && d > 2200) {                  // autopista: 2 millas antes
      if (p.a1) return;
      p.a1 = true;
      this._avisar(p, d);
    }
  },
  _avisar(p, d) {
    const inst = p.tipo === 'parada' ? i18n.t('g_parada') : p.tipo === 'arrive' ? i18n.t('g_llegaras')
      : (p.vozLejos ? this._minus(p.vozLejos) : this._instruccion(p));
    this._hablar(i18n.t('g_en').replace('{d}', this._fmtDist(d, true)).replace('{inst}', inst));
  },
  _minus(t) { return t.charAt(0).toLowerCase() + t.slice(1); },
  _mayus(t) { return t.charAt(0).toUpperCase() + t.slice(1); },

  // llegue=false: me la salté y voy ya por el tramo siguiente; se quita sin anunciarla
  _paradaHecha(llegue) {
    this.paradas.shift();
    if (llegue) this._hablar(i18n.t('g_en_parada'));
    Mapa.setDestino(this.destino.lat, this.destino.lng, this.paradas);
    this._guardarViaje();
  },

  // Me he salido: ruta nueva desde aquí, en el sentido en el que voy
  async _recalcular(lat, lng, fix) {
    if (!this.destino || this._recalculando || Date.now() < (this._noAntes || 0)) return;
    this._recalculando = true;
    $('ng-dist').textContent = i18n.t('g_recalc') + '…';
    if (!this._avisadoRecalc) { this._hablar(i18n.t('g_recalc')); this._avisadoRecalc = true; }
    const op = { ...this._opciones(), alternativas: false, rumbo: fix.vel > 3 ? fix.rumbo : null };
    const rutas = await Ruta.calcular([{ lat, lng }, ...this.paradas, this.destino], op);
    this._recalculando = false;
    if (!this.guiando) return;
    // Sin cobertura: la ruta vieja sigue en el mapa y la guía vuelve sola si
    // regreso a ella; se reintenta cada 10 s sin repetirlo por voz.
    this._noAntes = Date.now() + (rutas.length ? 5000 : 10000);
    if (!rutas.length) return;
    this._avisadoRecalc = false;
    this._ponerRuta(rutas);
    Mapa.dibujarRutas([this.ruta], 0, false);
    this._empezarRuta();
    if (this.pasos[1]) { this._pintarPaso(this.pasos[1].s); this._pintarETA(); }
  },
  _ponerRuta(rutas) {
    this.rutas = rutas; this.sel = 0; this.ruta = rutas[0]; this.pasos = this.ruta.pasos;
    Mapa.setDestino(this.destino.lat, this.destino.lng, this.paradas);
  },

  // --- Buscar gasolina / comida / café SIN parar la navegación ---
  async buscarEnRuta(k) {
    const lista = $('via-lista'), n = this._viaN = (this._viaN || 0) + 1;
    const msj = c => { lista.innerHTML = `<div class="nav-msg">${i18n.t(c)}</div>`; };
    msj('nav_buscando');
    const cat = Rank.CATEGORIAS.find(c => c.k === k);
    if (!cat || !ultimaPos) { msj('nav_sin_resultados'); return; }
    // Con ruta: a menos de 700 m de los próximos 40 km. Sin ruta: 10 km a la redonda.
    let zona = `around:10000,${ultimaPos[0]},${ultimaPos[1]}`;
    if (this.guiando) {
      const pts = [], fin = Math.min(this.ruta.dist, this.s + 40000);
      for (let s = this.s; s <= fin; s += 500) {
        const q = Geo.puntoEn(this.ruta.coords, this.ruta.ac, s);
        pts.push(q.lat.toFixed(4) + ',' + q.lng.toFixed(4));
      }
      if (pts.length > 1) zona = 'around:700,' + pts.join(',');
    }
    let items;
    try {
      const d = await this._overpass(`[out:json][timeout:12];(node${cat.q}(${zona});way${cat.q}(${zona}););out center 200;`);
      items = (d.elements || []).map(e => this._deOverpass(e, i18n.t('nav_chip_' + cat.k))).filter(Boolean);
    } catch (e) { if (n === this._viaN) msj('via_error'); return; }
    if (n !== this._viaN) return;
    items.forEach(it => {
      if (this.guiando) {
        const q = Geo.proyectar(this.ruta.coords, this.ruta.ac, [it.lat, it.lng], this.s);
        it.dist = q ? q.s - this.s + q.d : Infinity;
      } else it.dist = Geo.dist(ultimaPos, [it.lat, it.lng]);
    });
    items = items.sort((a, b) => a.dist - b.dist).slice(0, 6);
    if (!items.length) { msj('nav_sin_resultados'); return; }
    lista.innerHTML = '';
    items.forEach(it => {
      const b = document.createElement('button');
      b.className = 'nav-result';
      b.innerHTML = `<span>${cat.e}</span><span class="nr-txt"><b></b></span><em></em>`;
      b.querySelector('b').textContent = it.nombre;
      b.querySelector('em').textContent = this._fmtKm(it.dist);
      b.addEventListener('click', () => this._pararEn(it));
      lista.appendChild(b);
    });
  },
  async _overpass(q) {
    for (const u of ['https://overpass-api.de/api/interpreter', 'https://overpass.private.coffee/api/interpreter']) {
      try { return await Ruta._json(u, { method: 'POST', body: q }, 13000); }
      catch (e) { /* probar el siguiente */ }
    }
    throw new Error('overpass');
  },
  // Desviarme a ese sitio y luego seguir hasta mi destino
  async _pararEn(it) {
    $('via-panel').style.display = 'none';
    const p = { lat: it.lat, lng: it.lng, nombre: it.nombre };
    const paradas = this.guiando ? [p, ...this.paradas] : [], destino = this.guiando ? this.destino : p;
    const rutas = await Ruta.calcular([{ lat: ultimaPos[0], lng: ultimaPos[1] }, ...paradas, destino],
      { ...this._opciones(), alternativas: false, rumbo: (_ultVelKmh > 10 && Mapa._lastHead != null) ? Mapa._lastHead : null });
    if (!rutas.length) { UI.toast(i18n.t('nav_error'), 'err'); return; }
    if (!document.body.classList.contains('driving')) return;      // terminó mientras se calculaba
    this.paradas = paradas; this.destino = destino;
    this._ponerRuta(rutas);
    this.iniciarGuia();
    UI.toast('✅ ' + it.nombre, 'ok');
  },

  // --- Si el móvil cierra la app en marcha, poder retomar el viaje ---
  _guardarViaje() {
    try { localStorage.setItem('msp_viaje', JSON.stringify({ t: Date.now(), destino: this.destino, paradas: this.paradas })); } catch (e) {}
  },
  async retomarViaje() {
    let v = null;
    try { v = JSON.parse(localStorage.getItem('msp_viaje')); } catch (e) {}
    localStorage.removeItem('msp_viaje');
    if (!v || !v.destino || Date.now() - v.t > 6 * 3600000) return;
    const nombre = v.destino.nombre.split(',')[0];
    if (!(await UI.confirmar(i18n.t('nav_retomar').replace('{n}', nombre), 'primary'))) return;
    this.destino = v.destino; this.paradas = v.paradas || [];
    $('nav-input').value = nombre;
    this.calcular();
  },

  terminarGuia(llegado) {
    this.guiando = false;
    this.via = null;
    localStorage.removeItem('msp_viaje');
    $('eta-pill').style.display = 'none';
    const g = $('nav-guide');
    if (llegado) {
      const t = i18n.t('g_destino');
      $('ng-arrow').innerHTML = Flechas.svg({ tipo: 'arrive' });
      $('ng-dist').textContent = this.destino ? this.destino.nombre.split(',')[0] : '';
      $('ng-inst').textContent = this._mayus(t);
      $('ng-carriles').style.display = $('ng-luego').style.display = $('ng-salida').style.display = 'none';
      this._hablar(t);
      Mapa.limpiarNav();
      // El cartel de llegada se queda unos segundos y desaparece (la grabación sigue)
      setTimeout(() => {
        if (!this.guiando) { g.style.display = 'none'; document.body.classList.remove('navigating'); }
      }, 8000);
    } else {
      g.style.display = 'none';
      document.body.classList.remove('navigating');
    }
  },

  // Texto de la instrucción: el del servicio de rutas (lleva calle y salida) o,
  // si vino del respaldo, el propio de la app según el tipo de maniobra.
  _instruccion(p) {
    if (p.tipo === 'parada') return i18n.t('g_parada');
    if (p.tipo === 'arrive') return i18n.t('g_destino');
    if (p.texto) return this._minus(p.texto);
    const m = p.mod;
    let t = null;
    switch (p.tipo) {
      case 'roundabout':
      case 'rotary': t = i18n.t('g_rotonda').replace('{n}', p.exit || 1); break;
      case 'merge': t = i18n.t('g_incorporate'); break;
      case 'on ramp': t = i18n.t('g_acceso'); break;
      case 'off ramp': t = i18n.t('g_tomar_salida') + (p.salida ? ' ' + p.salida : ''); break;
    }
    if (!t) t = i18n.t(m.indexOf('uturn') >= 0 ? 'g_uturn'
      : ({ left: 'g_izq', right: 'g_der', 'slight left': 'g_lig_izq', 'slight right': 'g_lig_der', 'sharp left': 'g_cer_izq', 'sharp right': 'g_cer_der' })[m] || 'g_recto');
    return t + (p.calle ? ', ' + p.calle : '');
  },

  // Distancia para el banner (corta) o para la voz (con la unidad hablada)
  _fmtDist(m, hablada) {
    if (Units.imperial) {
      const ft = m * 3.28084;
      if (ft < 1000) {
        const f = Math.max(50, Math.round(ft / 50) * 50);
        return hablada ? `${f} ${i18n.t('g_ft')}` : `${f} ft`;
      }
      const mi = m / 1609.344;
      // Hablado como lo diría una persona: "media milla", no "cero coma cinco"
      if (hablada && mi < 0.88) return i18n.t(mi < 0.38 ? 'g_cuarto_mi' : mi < 0.63 ? 'g_media_mi' : 'g_tres_mi');
      const v = mi < 10 ? mi.toFixed(1).replace(/\.0$/, '') : Math.round(mi);
      return hablada ? `${this._decimal(v)} ${i18n.t(v == 1 ? 'g_mi1' : 'g_mi')}` : `${v} mi`;
    }
    if (m < 950) {
      const r = m < 100 ? Math.max(10, Math.round(m / 10) * 10) : Math.round(m / 50) * 50;
      return hablada ? `${r} ${i18n.t('g_m')}` : `${r} m`;
    }
    const km = m / 1000;
    const v = km < 10 ? km.toFixed(1).replace(/\.0$/, '') : Math.round(km);
    return hablada ? `${this._decimal(v)} ${i18n.t(v == 1 ? 'g_km1' : 'g_km')}` : `${v} km`;
  },
  // En español y compañía se lee "1,5", no "1.5"
  _decimal(v) { return i18n.lang === 'en' ? String(v) : String(v).replace('.', ','); },

  _pintarPaso(d) {
    const p = this.pasos[this.idx];
    if (!p) return;
    if (!this._recalculando) $('ng-dist').textContent = this._fmtDist(d, false);
    if (this._pintado !== p) {
      this._pintado = p;
      $('ng-arrow').innerHTML = Flechas.svg(p);
      const sal = $('ng-salida');
      sal.textContent = p.salida ? i18n.t('g_salida') + ' ' + p.salida : '';
      sal.style.display = p.salida ? 'inline-block' : 'none';
      // Lo que se lee de un vistazo: la calle o el cartel, no la frase entera
      $('ng-inst').textContent = p.tipo === 'arrive' ? this.destino.nombre.split(',')[0]
        : p.tipo === 'parada' ? ((this.paradas[0] || {}).nombre || i18n.t('g_parada')).split(',')[0]
        : (p.letrero || p.calle || this._mayus(this._instruccion(p)));
      // "Luego": la siguiente maniobra, si viene muy seguida
      const sig = this.pasos[this.idx + 1], l = $('ng-luego');
      if (sig && sig.s - p.s < 350 && p.tipo !== 'arrive') {
        l.innerHTML = `<span></span>${Flechas.svg(sig)}`;
        l.firstChild.textContent = i18n.t('g_luego');
        l.style.display = 'flex';
      } else l.style.display = 'none';
    }
    // Carriles: los buenos en blanco, los demás apagados
    const c = $('ng-carriles');
    const ver = p.carriles && p.carriles.length > 1 && p.carriles.some(x => x.ok) && d < 1300;
    c.style.display = ver ? 'flex' : 'none';
    if (ver && c._de !== p) {
      c._de = p;
      c.innerHTML = p.carriles.map(x =>
        `<i class="${x.ok ? 'ok' : ''}">${Flechas.svg({ tipo: 'turn', mod: x.usar || x.dirs[0] || 'straight' })}</i>`).join('');
    }
  },

  _pintarVoz() {
    const v = $('ng-voice');
    if (v) v.textContent = this.vozOn ? '🔊' : '🔇';
  },

  // Lee la instrucción en voz alta en el idioma de la app (voz del propio móvil)
  _hablar(txt) {
    if (!this.vozOn || !window.speechSynthesis) return;
    try {
      const u = new SpeechSynthesisUtterance(txt);
      u.lang = ({ es: 'es-ES', en: 'en-US', de: 'de-DE', fr: 'fr-FR', it: 'it-IT' })[i18n.lang] || 'en-US';
      u.rate = 1.05;
      speechSynthesis.cancel();
      speechSynthesis.speak(u);
    } catch (e) { /* sin síntesis de voz: la guía visual sigue */ }
  },

  // Quita destino, ruta, guía y limpia la interfaz
  cancelar() {
    this.destino = null; this.ruta = null; this.pasos = null; this.rutas = []; this.paradas = [];
    this.guiando = false; this.via = null; this._pintado = null; this._anadiendo = false;
    this.idx = 0; this._noAntes = 0; this._avisadoRecalc = false;
    this._calcN = (this._calcN || 0) + 1;
    localStorage.removeItem('msp_viaje');
    if (window.speechSynthesis) { try { speechSynthesis.cancel(); } catch (e) {} }
    document.body.classList.remove('navigating');
    Mapa.limpiarNav();
    ['nav-clear', 'nav-info', 'nav-results', 'nav-guide', 'eta-pill', 'nav-rain', 'nav-pasos', 'via-panel']
      .forEach(id => { $(id).style.display = 'none'; });
    $('nav-input').value = '';
    $('nav-input').placeholder = i18n.t('nav_buscar');
  }
};

// ============================================================
//  FLECHAS dibujadas (los emoji ⬅➡ salían como cuadrados azules en iPhone)
// ============================================================
const Flechas = {
  svg(p) {
    const t = p.tipo, m = p.mod || '';
    const caja = x => `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">${x}</svg>`;
    const der = d => caja(`<path d="${d}"/>`);
    const izq = d => caja(`<g transform="translate(48 0) scale(-1 1)"><path d="${d}"/></g>`);
    if (t === 'arrive') return der('M14 42V8M14 9h20l-5 7 5 7H14');
    if (t === 'parada') return caja('<circle cx="24" cy="24" r="14"/><circle cx="24" cy="24" r="3" fill="currentColor"/>');
    if (t === 'roundabout' || t === 'rotary')
      return caja('<circle cx="24" cy="21" r="11"/><path d="M24 44V33M34 12l7-7M33 5h8v8"/>'
        + (p.exit ? `<text x="24" y="26.5" text-anchor="middle" font-size="15" font-weight="700" fill="currentColor" stroke="none">${+p.exit}</text>` : ''));
    const VUELTA = 'M14 42V18a10 10 0 0 1 20 0v14M26 25l8 8 8-8';
    if (m === 'uturn right') return der(VUELTA);
    if (m.indexOf('uturn') >= 0) return izq(VUELTA);
    const D = {
      right: 'M14 42V24a7 7 0 0 1 7-7h18M31 8l9 9-9 9',
      'slight right': 'M18 42V28c0-5 2-7 5-10L35 7M23 7h12v12',
      'sharp right': 'M14 42V12c0-4 4-5 7-2l16 17M37 14v13H24'
    };
    if (D[m]) return der(D[m]);
    if (/left/.test(m)) return izq(D[m.replace('left', 'right')]);
    return der('M24 42V8M13 18L24 7l11 11');
  }
};
