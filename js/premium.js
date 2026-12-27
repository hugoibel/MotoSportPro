// ============================================================
//  MEMBRESÍA PREMIUM — plan mensual o anual (precios en config.js)
//  Con enlaces de Stripe, lleva al pago real del plan elegido.
//  Sin ninguno, activa Premium en local (modo demo para probar la app).
//  El SOS y la detección de caídas NUNCA dependen de Premium.
// ============================================================

const Premium = {
  _plan: 'anual',

  esPremium() {
    return localStorage.getItem('msp_premium') === '1';
  },

  activarDemo() {
    localStorage.setItem('msp_premium', '1');
    this.render();
  },

  elegir(plan) {
    this._plan = plan === 'mensual' ? 'mensual' : 'anual';
    this.render();
  },

  comprar() {
    const enlaces = { mensual: CONFIG.STRIPE_LINK_MENSUAL, anual: CONFIG.STRIPE_LINK_ANUAL };
    if (enlaces[this._plan]) {
      window.location.href = enlaces[this._plan];
    } else if (enlaces.mensual || enlaces.anual) {
      // Ya se cobra, pero falta el enlace de este plan: no regalarlo
      alert(i18n.t('plan_no'));
    } else {
      // Modo demo: sin pasarela configurada todavía
      this.activarDemo();
      alert(i18n.t('premium_demo'));
    }
  },

  _dinero(n) { return (CONFIG.MONEDA === 'EUR' ? '€' : '$') + n.toFixed(2); },

  render() {
    const $ = id => document.getElementById(id);
    const mes = CONFIG.PRECIO_PREMIUM_MENSUAL, ano = CONFIG.PRECIO_PREMIUM_ANUAL;
    const planes = $('premium-planes');
    if (planes) {
      $('plan-mensual-precio').textContent = this._dinero(mes);
      $('plan-anual-precio').textContent = this._dinero(ano);
      $('plan-anual-nota').textContent = i18n.t('plan_ano') + ' · ' + i18n.t('plan_al_mes').replace('{p}', this._dinero(ano / 12));
      $('plan-ahorro').textContent = i18n.t('plan_ahorro').replace('{n}', Math.floor((1 - ano / (mes * 12)) * 100));
      planes.querySelectorAll('.plan').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.plan === this._plan)));
    }
    const si = this.esPremium();
    if (planes) planes.style.display = si ? 'none' : '';
    if ($('btn-premium')) $('btn-premium').style.display = si ? 'none' : 'block';
    if ($('premium-activo')) $('premium-activo').style.display = si ? 'block' : 'none';
  }
};
