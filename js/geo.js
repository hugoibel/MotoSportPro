// ============================================================
//  GEOMETRÍA DE LA RUTA (v0.28) — matemática pura, sin red ni pantalla.
//  Es lo que permite "pegar" la moto a la carretera, saber cuántos metros
//  faltan POR LA RUTA (no en línea recta) y detectar un desvío de verdad.
//  Coordenadas siempre [lat, lng]; distancias en metros; rumbos en grados.
// ============================================================

const Geo = {
  R: 6371000,

  dist(a, b) {
    const r = Math.PI / 180;
    const dLat = (b[0] - a[0]) * r, dLng = (b[1] - a[1]) * r;
    const h = Math.sin(dLat / 2) ** 2 + Math.cos(a[0] * r) * Math.cos(b[0] * r) * Math.sin(dLng / 2) ** 2;
    return 2 * this.R * Math.asin(Math.min(1, Math.sqrt(h)));
  },

  rumbo(a, b) {
    const r = Math.PI / 180;
    const y = Math.sin((b[1] - a[1]) * r) * Math.cos(b[0] * r);
    const x = Math.cos(a[0] * r) * Math.sin(b[0] * r)
      - Math.sin(a[0] * r) * Math.cos(b[0] * r) * Math.cos((b[1] - a[1]) * r);
    return (Math.atan2(y, x) / r + 360) % 360;
  },

  // Diferencia con signo entre dos rumbos: −180..180 (positivo = a la derecha)
  difRumbo(a, b) { return ((b - a + 540) % 360) - 180; },

  // Polilínea codificada de Valhalla (6 decimales) ↔ [[lat,lng],...]
  decodificar(txt, dec = 6) {
    const f = Math.pow(10, dec), out = [];
    let i = 0, lat = 0, lng = 0;
    const leer = () => {
      let b, s = 0, r = 0;
      do { b = txt.charCodeAt(i++) - 63; r |= (b & 31) << s; s += 5; } while (b >= 32);
      return (r & 1) ? ~(r >> 1) : (r >> 1);
    };
    while (i < txt.length) { lat += leer(); lng += leer(); out.push([lat / f, lng / f]); }
    return out;
  },
  codificar(coords, dec = 6) {
    const f = Math.pow(10, dec);
    let out = '', pLat = 0, pLng = 0;
    const esc = v => {
      v = v < 0 ? ~(v << 1) : (v << 1);
      let s = '';
      while (v >= 32) { s += String.fromCharCode((32 | (v & 31)) + 63); v >>= 5; }
      return s + String.fromCharCode(v + 63);
    };
    coords.forEach(c => {
      const la = Math.round(c[0] * f), ln = Math.round(c[1] * f);
      out += esc(la - pLat) + esc(ln - pLng); pLat = la; pLng = ln;
    });
    return out;
  },

  // Metros acumulados desde el inicio hasta cada vértice
  acumular(coords) {
    const ac = [0];
    for (let i = 1; i < coords.length; i++) ac.push(ac[i - 1] + this.dist(coords[i - 1], coords[i]));
    return ac;
  },

  // Vértice a partir del cual empieza el tramo que contiene el metro s
  _tramo(ac, s) {
    let a = 0, b = ac.length - 1;
    while (a < b - 1) { const m = (a + b) >> 1; if (ac[m] <= s) a = m; else b = m; }
    return a;
  },

  // Punto y rumbo a "s" metros del inicio de la ruta
  puntoEn(coords, ac, s) {
    const total = ac[ac.length - 1];
    s = Math.max(0, Math.min(total, s));
    let i = this._tramo(ac, s);
    while (i < coords.length - 2 && ac[i + 1] - ac[i] < 0.01) i++;
    const largo = ac[i + 1] - ac[i];
    const t = largo > 0 ? Math.max(0, Math.min(1, (s - ac[i]) / largo)) : 0;
    const a = coords[i], b = coords[i + 1] || a;
    return { lat: a[0] + (b[0] - a[0]) * t, lng: a[1] + (b[1] - a[1]) * t, i, rumbo: this.rumbo(a, b) };
  },

  // Proyecta p sobre la ruta entre los metros [desde, hasta].
  // Con "rumbo", los tramos en sentido contrario al mío pierden: en una calle
  // de ida y vuelta (entrar a la gasolinera y salir) la distancia es la misma.
  // Devuelve { d: separación, s: metro de la ruta, i, rumbo } o null.
  proyectar(coords, ac, p, desde = 0, hasta = Infinity, rumbo = null) {
    const kx = Math.cos(p[0] * Math.PI / 180) * 111320, ky = 110540;
    let mejor = null;
    const ini = desde > 0 ? this._tramo(ac, desde) : 0;
    for (let i = ini; i < coords.length - 1; i++) {
      if (ac[i] > hasta) break;
      const ax = (coords[i][1] - p[1]) * kx, ay = (coords[i][0] - p[0]) * ky;
      const bx = (coords[i + 1][1] - p[1]) * kx, by = (coords[i + 1][0] - p[0]) * ky;
      const dx = bx - ax, dy = by - ay, l2 = dx * dx + dy * dy;
      if (!l2) continue;
      const t = Math.max(0, Math.min(1, -(ax * dx + ay * dy) / l2));
      const d = Math.hypot(ax + dx * t, ay + dy * t);
      const nota = d + (rumbo != null && Math.abs(this.difRumbo(rumbo, this.rumbo(coords[i], coords[i + 1]))) > 110 ? 80 : 0);
      if (!mejor || nota < mejor.nota) mejor = { d, nota, s: ac[i] + (ac[i + 1] - ac[i]) * t, i };
    }
    if (mejor) mejor.rumbo = this.rumbo(coords[mejor.i], coords[mejor.i + 1]);
    return mejor;
  },

  // Cuánto se disfruta la ruta: grados de curva por km, SIN contar los giros
  // de esquina (un cruce de 90° no es una curva).
  curvasPorKm(coords, ac) {
    const total = ac[ac.length - 1], paso = 40;
    if (total < 500) return 0;
    let suma = 0, ant = null, antP = null;
    for (let s = 0; s <= total; s += paso) {
      const q = this.puntoEn(coords, ac, s), p = [q.lat, q.lng];
      if (antP) {
        const r = this.rumbo(antP, p);
        if (ant != null) {
          const g = Math.abs(this.difRumbo(ant, r));
          if (g >= 3 && g <= 40) suma += g;
        }
        ant = r;
      }
      antP = p;
    }
    return suma / (total / 1000);
  },

  // Altura del sol (grados) — para pasar solo a mapa oscuro al anochecer
  sol(lat, lng, fecha = new Date()) {
    const r = Math.PI / 180, n = fecha.getTime() / 86400000 + 2440587.5 - 2451545;
    const L = (280.46 + 0.9856474 * n) % 360, g = ((357.528 + 0.9856003 * n) % 360) * r;
    const lam = (L + 1.915 * Math.sin(g) + 0.02 * Math.sin(2 * g)) * r, eps = 23.439 * r;
    const dec = Math.asin(Math.sin(eps) * Math.sin(lam));
    const ra = Math.atan2(Math.cos(eps) * Math.sin(lam), Math.cos(lam));
    const gmst = ((18.697374558 + 24.06570982441908 * n) % 24) * 15 * r;
    const h = gmst + lng * r - ra;
    return Math.asin(Math.sin(lat * r) * Math.sin(dec) + Math.cos(lat * r) * Math.cos(dec) * Math.cos(h)) / r;
  }
};
if (typeof module !== 'undefined') module.exports = Geo;
