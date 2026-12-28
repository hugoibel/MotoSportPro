// Solo para la prueba automática en el iPhone simulado: nunca va en la app real.
(async () => {
  const di = (n, v) => console.log('KRTEST ' + n + '=' + v);
  const espera = ms => new Promise(r => setTimeout(r, ms));
  const foto = async n => { di('foto', n); await espera(12000); };   // el Mac hace la captura al leerlo
  window.addEventListener('error', e => di('ERROR_JS', e.message));
  await espera(5000);
  const intro = document.getElementById('intro'); if (intro) intro.remove();
  di('nativa', Nativa.es()); di('plugin', !!Nativa._nav());
  di('gpsnativo', navigator.geolocation === window._krUbicacion);
  await foto('inicio');
  navigator.geolocation.getCurrentPosition(p => di('gps', p.coords.latitude.toFixed(3) + ',' + p.coords.longitude.toFixed(3)),
    e => di('gps', 'error ' + e.code), { timeout: 15000 });
  await espera(4000);
  document.getElementById('nav-input').click();
  await espera(6000);
  const m = document.querySelector('iframe');
  di('buscador', !!m);
  if (m) di('google', !!(m.contentWindow.google && m.contentWindow.google.maps));
  await foto('buscador');
  Nativa._nav().iniciar({ lat: 25.7617, lng: -80.1918, titulo: 'Prueba', textos: { terminar: 'End navigation' } })
    .then(() => di('resultado', 'OK'), e => di('resultado', e.code + ' ' + e.message));
  await espera(6000);
  await foto('navegar');
  di('fin', 1);
})();
