// ============================================================
//  CÁLCULO DE RUTAS (v0.28)
//  1º Valhalla (FOSSGIS, gratis y sin clave): perfil MOTO de verdad, evita
//     peajes/autopistas, paradas intermedias, carriles y carteles de salida.
//  2º OSRM (respaldo): si el primero no contesta, hay ruta igualmente.
//  Los dos se traducen al MISMO objeto, así que la guía no sabe cuál se usó:
//  { coords, ac, dist, dur, peaje, autopista, curvas, fuente, pasos:[...] }
//  paso = { s, lat, lng, tipo, mod, exit, calle, dist, dur, texto, vozCerca,
//           carriles:[{dirs,ok}], salida, letrero }
// ============================================================

const Ruta = {
  VALHALLA: 'https://valhalla1.openstreetmap.de/',
  OSRM: 'https://router.project-osrm.org/route/v1/driving/',

  async _json(url, opciones = {}, ms = 9000) {
    const c = new AbortController(), t = setTimeout(() => c.abort(), ms);
    try {
      const r = await fetch(url, { ...opciones, signal: c.signal });
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return await r.json();
    } finally { clearTimeout(t); }
  },

  // puntos = [{lat,lng}, ...] (origen, paradas, destino)
  // op = { peajes:bool evitar, autopistas:bool evitar, curvas:bool, rumbo, alternativas, idioma, imperial }
  // Devuelve la lista de rutas, la recomendada primero. [] si nadie contesta.
  async calcular(puntos, op = {}) {
    let rutas = [];
    try { rutas = await this._valhalla(puntos, op); } catch (e) { /* respaldo abajo */ }
    if (!rutas.length) {
      try { rutas = await this._osrm(puntos, op); } catch (e) { return []; }
    }
    return this.ordenar(rutas, op);
  },

  // Quita duplicadas y, en modo curvas, pone delante la más divertida que no
  // tarde una barbaridad más (tope: 1,7 veces la más rápida).
  ordenar(rutas, op) {
    const unicas = [];
    rutas.forEach(r => {
      if (!unicas.some(u => Math.abs(u.dist - r.dist) < 60 && Math.abs(u.dur - r.dur) < 20)) unicas.push(r);
    });
    if (op.curvas && unicas.length > 1) {
      const rapida = Math.min(...unicas.map(r => r.dur));
      unicas.sort((a, b) => (b.dur <= rapida * 1.7 ? b.curvas : -1) - (a.dur <= rapida * 1.7 ? a.curvas : -1));
    }
    return unicas.slice(0, 3);
  },

  async _valhalla(puntos, op) {
    const loc = puntos.map((p, i) => {
      const l = { lat: p.lat, lon: p.lng, type: 'break' };
      // En marcha: salir en MI sentido, no mandarme a dar la vuelta
      if (i === 0 && op.rumbo != null) { l.heading = Math.round(op.rumbo) % 360; l.heading_tolerance = 50; }
      return l;
    });
    const pedir = autopistas => this._json(this.VALHALLA + 'route', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        locations: loc, costing: 'motorcycle',
        costing_options: { motorcycle: { use_highways: autopistas, use_tolls: op.peajes ? 0 : 0.5, use_trails: 0 } },
        alternates: (op.alternativas !== false && puntos.length === 2) ? 2 : 0,
        turn_lanes: true,
        directions_options: {
          language: ({ es: 'es-ES', en: 'en-US', de: 'de-DE', fr: 'fr-FR', it: 'it-IT' })[op.idioma] || 'en-US',
          units: op.imperial ? 'miles' : 'kilometers'
        }
      })
    }, op.alternativas === false ? 5000 : 9000);      // en marcha no se puede esperar
    const leer = d => [d.trip, ...(d.alternates || []).map(a => a.trip)].filter(Boolean).map(t => this.deValhalla(t));
    if (op.curvas && op.alternativas !== false) {
      // Curvas: comparar carreteras secundarias con la ruta normal
      const r = await Promise.allSettled([pedir(0), pedir(op.autopistas ? 0 : 0.5)]);
      const ok = r.filter(x => x.status === 'fulfilled').flatMap(x => leer(x.value));
      if (!ok.length) throw new Error('valhalla');
      return ok;
    }
    return leer(await pedir(op.autopistas || op.curvas ? 0 : 0.5));
  },

  // Tipo numérico de Valhalla → [tipo, modificador] como los de OSRM
  TIPOS: {
    1: ['depart', ''], 2: ['depart', ''], 3: ['depart', ''], 4: ['arrive', ''], 5: ['arrive', 'right'], 6: ['arrive', 'left'],
    7: ['continue', 'straight'], 8: ['continue', 'straight'], 9: ['turn', 'slight right'], 10: ['turn', 'right'], 11: ['turn', 'sharp right'],
    12: ['turn', 'uturn right'], 13: ['turn', 'uturn'], 14: ['turn', 'sharp left'], 15: ['turn', 'left'], 16: ['turn', 'slight left'],
    17: ['on ramp', 'straight'], 18: ['on ramp', 'right'], 19: ['on ramp', 'left'], 20: ['off ramp', 'right'], 21: ['off ramp', 'left'],
    22: ['fork', 'straight'], 23: ['fork', 'slight right'], 24: ['fork', 'slight left'], 25: ['merge', 'straight'],
    26: ['roundabout', ''], 27: ['exit roundabout', ''], 28: ['ferry', ''], 29: ['continue', 'straight'],
    37: ['merge', 'slight right'], 38: ['merge', 'slight left']
  },
  BITS: [[2, 'straight'], [4, 'sharp left'], [8, 'left'], [16, 'slight left'], [32, 'slight right'], [64, 'right'], [128, 'sharp right'], [256, 'uturn'], [512, 'slight left'], [1024, 'slight right']],

  deValhalla(trip) {
    const k = trip.units === 'miles' ? 1609.344 : 1000;
    const coords = [], pasos = [];
    trip.legs.forEach((leg, nl) => {
      const pts = Geo.decodificar(leg.shape);
      const base = coords.length ? coords.length - 1 : 0;       // el último punto se repite entre tramos
      coords.push(...(coords.length ? pts.slice(1) : pts));
      leg.maneuvers.forEach(m => {
        const [tipo, mod] = this.TIPOS[m.type] || ['continue', 'straight'];
        const dist = (m.length || 0) * k, dur = m.time || 0, ult = pasos[pasos.length - 1];
        // La salida de la rotonda y el arranque tras una parada no son avisos
        // aparte: su distancia y su tiempo se suman al paso anterior.
        if (ult && (tipo === 'exit roundabout' || (tipo === 'depart' && nl > 0))) {
          ult.dist += dist; ult.dur += dur;
          if (!ult.calle && m.street_names) ult.calle = m.street_names[0];
          return;
        }
        const sg = m.sign || {};
        const tx = l => (l || []).map(e => e.text);
        pasos.push({
          i: base + m.begin_shape_index, tipo: (tipo === 'arrive' && nl < trip.legs.length - 1) ? 'parada' : tipo, mod,
          exit: m.roundabout_exit_count, calle: (m.street_names || [])[0] || '', dist, dur,
          texto: (m.instruction || '').replace(/\.$/, ''),
          vozLejos: (m.verbal_transition_alert_instruction || m.instruction || '').replace(/\.$/, ''),
          vozCerca: m.verbal_pre_transition_instruction || m.instruction || '',
          carriles: (m.lanes || []).map(l => ({
            dirs: this.BITS.filter(b => l.directions & b[0]).map(b => b[1]),
            ok: !!l.active, usar: (this.BITS.find(b => l.active & b[0]) || [])[1]
          })),
          salida: tx(sg.exit_number_elements)[0] || '',
          letrero: [...tx(sg.exit_branch_elements), ...tx(sg.exit_toward_elements)].slice(0, 3).join(' · ')
        });
      });
    });
    const s = trip.summary;
    return this._cerrar({ coords, pasos, dur: s.time, peaje: !!s.has_toll, autopista: !!s.has_highway, ferry: !!s.has_ferry, fuente: 'valhalla' });
  },

  async _osrm(puntos, op) {
    const alt = (op.alternativas !== false && puntos.length === 2) ? '&alternatives=3' : '';
    const url = this.OSRM + puntos.map(p => `${p.lng},${p.lat}`).join(';') + `?overview=full&geometries=geojson&steps=true${alt}`
      + (op.rumbo != null ? `&bearings=${Math.round(op.rumbo) % 360},60${';'.repeat(puntos.length - 1)}` : '');
    const d = await this._json(url);
    return (d.routes || []).map(r => this.deOsrm(r));
  },

  deOsrm(r) {
    const coords = r.geometry.coordinates.map(c => [c[1], c[0]]);
    const pasos = [];
    (r.legs || []).forEach((leg, nl) => leg.steps.forEach(st => {
      const m = st.maneuver, ult = pasos[pasos.length - 1];
      if (ult && (/^exit /.test(m.type) || (m.type === 'depart' && nl > 0))) { ult.dist += st.distance; ult.dur += st.duration; return; }
      const lanes = ((st.intersections || [])[0] || {}).lanes || [];
      pasos.push({
        lat: m.location[1], lng: m.location[0],
        tipo: (m.type === 'arrive' && nl < r.legs.length - 1) ? 'parada' : m.type, mod: m.type === 'arrive' ? '' : (m.modifier || ''),
        exit: m.exit, calle: st.name || st.ref || '', dist: st.distance, dur: st.duration,
        carriles: lanes.map(l => ({ dirs: l.indications.map(x => x === 'none' ? 'straight' : x), ok: !!l.valid })),
        salida: st.exits || '', letrero: st.destinations || ''
      });
    }));
    return this._cerrar({ coords, pasos, dur: r.duration, peaje: null, autopista: null, fuente: 'osrm' });
  },

  // Cálculos comunes: metro de la ruta en el que está cada maniobra
  _cerrar(r) {
    r.ac = Geo.acumular(r.coords);
    r.dist = r.ac[r.ac.length - 1];
    let previo = 0, suma = 0;
    r.pasos.forEach((p, n) => {
      if (p.i == null) {
        // OSRM: buscar la maniobra cerca de donde dice la suma de tramos
        const q = Geo.proyectar(r.coords, r.ac, [p.lat, p.lng], Math.max(previo, suma - 150), suma + 150)
          || Geo.proyectar(r.coords, r.ac, [p.lat, p.lng], previo);
        p.s = q ? Math.max(previo, q.s) : previo;
      } else {
        p.s = r.ac[Math.min(p.i, r.ac.length - 1)];
        p.lat = r.coords[p.i][0]; p.lng = r.coords[p.i][1];
      }
      if (p.tipo === 'arrive') p.s = r.dist;
      previo = p.s; suma += p.dist;
    });
    // Tiempo que queda desde cada maniobra hasta el final
    let t = 0;
    for (let n = r.pasos.length - 1; n >= 0; n--) { t += r.pasos[n].dur; r.pasos[n].tResto = t; }
    r.curvas = Geo.curvasPorKm(r.coords, r.ac);
    r.limites = [];
    return r;
  },

  // Segundos que faltan estando en el metro s, con la maniobra "idx" por delante
  tiempoResto(r, s, idx) {
    const ant = r.pasos[idx - 1], sig = r.pasos[idx];
    if (!sig) return 0;
    if (!ant) return sig.tResto;
    const largo = Math.max(sig.s - ant.s, 1);
    return sig.tResto + ant.dur * Math.max(0, Math.min(1, (sig.s - s) / largo));
  },

  // --- Límites de velocidad de la vía (OpenStreetMap, vía Valhalla) ---
  // Se piden por trozos de 60 km según se avanza (el servidor corta a 200 km).
  async cargarLimites(r, s) {
    if (r._pidiendo || (r._limHasta || 0) > s + 5000 || (r._limHasta || 0) >= r.dist) return;
    if (r._limReintento && Date.now() < r._limReintento) return;
    r._pidiendo = true;
    const a = Geo._tramo(r.ac, Math.max(s - 100, r._limHasta || 0));
    let b = a;
    while (b < r.coords.length - 1 && r.ac[b] - r.ac[a] < 60000) b++;
    try {
      const d = await this._trazar(r.coords.slice(a, b + 1), 'walk_or_snap');
      const s0 = r.ac[a], esc = this._escala(d, r.ac[b] - r.ac[a]);
      let m = s0;
      (d.edges || []).forEach(e => {
        const l = (e.length || 0) * 1000 * esc;
        r.limites.push({ a: m, b: m + l, kmh: e.speed_limit || 0, calle: (e.names || [])[0] || '' });
        m += l;
      });
      r._limHasta = r.ac[b];
    } catch (e) { r._limReintento = Date.now() + 60000; }
    r._pidiendo = false;
  },
  _escala(d, largo) {
    const t = (d.edges || []).reduce((x, e) => x + (e.length || 0), 0) * 1000;
    return t > 0 && Math.abs(t / largo - 1) < 0.1 ? largo / t : 1;
  },
  _trazar(coords, modo) {
    return this._json(this.VALHALLA + 'trace_attributes', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        encoded_polyline: Geo.codificar(coords), costing: 'motorcycle', shape_match: modo,
        directions_options: { units: 'kilometers' },
        filters: { attributes: ['edge.speed_limit', 'edge.names', 'edge.length'], action: 'include' }
      })
    }, 12000);
  },
  tramoEn(r, s) {
    const L = r.limites;
    let a = 0, b = L.length - 1;
    while (a <= b) {
      const m = (a + b) >> 1;
      if (s < L[m].a) b = m - 1; else if (s >= L[m].b) a = m + 1; else return L[m];
    }
    return null;
  },
  // Conduciendo SIN destino: límite y calle a partir de los últimos puntos GPS
  async viaActual(puntos) {
    const d = await this._trazar(puntos, 'map_snap');
    const e = (d.edges || []).pop();
    return e ? { kmh: e.speed_limit || 0, calle: (e.names || [])[0] || '' } : null;
  }
};
if (typeof module !== 'undefined') module.exports = Ruta;
