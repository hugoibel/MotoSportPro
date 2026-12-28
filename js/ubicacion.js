// ============================================================
//  UBICACIÓN EN EL iPHONE — dentro de la app, el navegador pediría el permiso
//  a nombre de una "web". Aquí se cambia navigator.geolocation por la
//  ubicación nativa, y el resto del código no se entera.
//  En la web normal y en Android no hace nada.
// ============================================================
(() => {
  // El buscador va en un marco: usa la ubicación de la página principal
  if (parent !== window) {
    try {
      if (!parent._krUbicacion) return;
      const g = parent._krUbicacion, mios = new Set();
      Object.defineProperty(navigator, 'geolocation', { configurable: true, value: {
        getCurrentPosition: (...a) => g.getCurrentPosition(...a),
        watchPosition: (ok, mal, o) => { const id = g.watchPosition(ok, mal, { ...o, _marco: true }); mios.add(id); return id; },
        clearWatch: id => { mios.delete(id); g.clearWatch(id); }
      } });
      window._soltarGps = () => mios.forEach(id => g.clearWatch(id));
    } catch (e) { /* otra web nos metió en un marco: no tocar nada */ }
    return;
  }
  const C = window.Capacitor;
  if (!C || !C.getPlatform || C.getPlatform() !== 'ios' || !C.Plugins || !C.Plugins.Navegacion) return;

  const nativo = C.Plugins.Navegacion, oyen = new Map();
  let sig = 1, ultima = null, estado = '';

  // Encendido solo si alguien escucha; en segundo plano, solo si se está grabando
  const ajustar = () => {
    const l = [...oyen.values()];
    const nuevo = !l.length ? '' : l.some(o => o.fondo) ? 'fondo' : 'normal';
    if (nuevo === estado) return;
    estado = nuevo;
    (nuevo ? nativo.ubicar({ fondo: nuevo === 'fondo' }) : nativo.dejarUbicar()).catch(() => {});
  };
  const quitar = id => { const o = oyen.get(id); if (o) { clearTimeout(o.reloj); oyen.delete(id); ajustar(); } };
  const error = code => ({ code, message: '', PERMISSION_DENIED: 1, POSITION_UNAVAILABLE: 2, TIMEOUT: 3 });

  nativo.addListener('posicion', d => {
    ultima = { coords: {
      latitude: d.lat, longitude: d.lng, accuracy: d.precision,
      altitude: d.altitud ?? null, altitudeAccuracy: d.precisionAltitud ?? null,
      speed: d.velocidad ?? null, heading: d.rumbo ?? null
    }, timestamp: d.hora };
    [...oyen].forEach(([id, o]) => { if (o.una) quitar(id); o.ok(ultima); });
  });
  nativo.addListener('posicionError', d => {
    [...oyen].forEach(([id, o]) => { if (o.una) quitar(id); if (o.mal) o.mal(error(d.code)); });
  });

  window._krUbicacion = {
    getCurrentPosition(ok, mal, o = {}) {
      if (ultima && Date.now() - ultima.timestamp <= (o.maximumAge || 0)) { setTimeout(() => ok(ultima)); return; }
      const id = sig++, x = { ok, mal, una: true };
      if (o.timeout > 0 && o.timeout < Infinity) x.reloj = setTimeout(() => { quitar(id); if (mal) mal(error(3)); }, o.timeout);
      oyen.set(id, x); ajustar();
    },
    watchPosition(ok, mal, o = {}) {
      const id = sig++;
      oyen.set(id, { ok, mal, fondo: !o._marco }); ajustar();
      return id;
    },
    clearWatch: quitar
  };
  Object.defineProperty(navigator, 'geolocation', { configurable: true, value: window._krUbicacion });
})();
