// ============================================================
//  APP DE LAS TIENDAS — une el buscador de Google (mapa-google.html, en un
//  marco) con la navegación nativa. En la web normal no hace nada.
//  Con las curvas 🌀 activadas se usa el navegador de siempre: Google no
//  sabe buscar carreteras con curvas.
// ============================================================

const Nativa = {
  _marco: null, _yendo: false,

  es() { return !!(window.Capacitor && Capacitor.isNativePlatform && Capacitor.isNativePlatform()); },
  _nav() { return Capacitor.Plugins && Capacitor.Plugins.Navegacion; },

  init() {
    if (!this.es() || !this._nav()) return;
    const campo = document.getElementById('nav-input');
    // Antes de que nadie más vea el toque: si no, saldría el teclado y la lista vieja
    ['pointerdown', 'click', 'focus'].forEach(ev => campo.addEventListener(ev, e => {
      if (Nav.curvas) return;
      e.preventDefault(); e.stopImmediatePropagation(); campo.blur();
      if (ev !== 'pointerdown') this.abrir();
    }, true));
    window.addEventListener('message', e => {
      if (e.origin !== location.origin || !this._marco || e.source !== this._marco.contentWindow || !e.data) return;
      if (e.data.kr === 'cerrar') this.cerrar();
      if (e.data.kr === 'navegar') this.navegar(e.data);
    });
    this._nav().addListener('llegada', () => UI.toast(i18n.t('gn_llegada'), 'ok'));
  },

  abrir() {
    if (this._marco) return;
    const m = document.createElement('iframe');
    m.src = 'mapa-google.html?app=1&lang=' + encodeURIComponent(i18n.lang);
    m.title = i18n.t('nav_buscar'); m.allow = 'geolocation';
    m.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;border:0;z-index:9000;background:#090b11';
    document.body.appendChild(m);
    this._marco = m;
  },
  cerrar() {
    if (!this._marco) return;
    const w = this._marco.contentWindow;
    if (w && w._soltarGps) w._soltarGps();
    this._marco.remove(); this._marco = null;
  },

  async navegar(d) {
    if (this._yendo) return;
    this._yendo = true;
    try {
      await this._nav().iniciar({
        lat: d.lat, lng: d.lng, titulo: d.titulo, placeId: d.placeId || '', satelite: !!d.satelite,
        textos: { terminar: i18n.t('gn_terminar'), voz: i18n.t('gn_voz') }
      });
      this.cerrar();                       // al terminar la guía se vuelve al velocímetro
    } catch (e) {
      const c = 'gn_' + String(e.code || '').toLowerCase(), t = i18n.t(c);
      const msg = t && t !== c ? t : i18n.t('gn_otro');
      if (this._marco) this._marco.contentWindow.postMessage({ kr: 'error', msg }, location.origin);
      else UI.toast(msg);
    } finally { this._yendo = false; }
  }
};
