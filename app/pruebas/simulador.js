// Solo para la prueba automática en el iPhone simulado: nunca va en la app real.
(async () => {
  const di = (n, v) => console.log('KRTEST ' + n + '=' + v);
  const espera = ms => new Promise(r => setTimeout(r, ms));
  window.addEventListener('error', e => di('ERROR_JS', e.message));
  await espera(6000);
  const intro = document.getElementById('intro'); if (intro) intro.remove();
  di('nativa', Nativa.es()); di('plugin', !!Nativa._nav()); di('origen', location.origin);
  await espera(2000);
  document.getElementById('nav-input').click();
  await espera(8000);
  const m = document.querySelector('iframe');
  di('buscador', !!m);
  if (m) {
    const d = m.contentDocument;
    di('google', !!(m.contentWindow.google && m.contentWindow.google.maps));
    di('aviso', (d.getElementById('lista').textContent || '').slice(0, 80));
  }
  await espera(6000);
  di('navegar', 'pidiendo');
  Nativa._nav().iniciar({ lat: 25.7617, lng: -80.1918, titulo: 'Prueba', textos: { terminar: 'End navigation' } })
    .then(() => di('resultado', 'OK'), e => di('resultado', e.code + ' ' + e.message));
})();
