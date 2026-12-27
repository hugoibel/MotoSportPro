// ============================================================
//  TIENDA — comisiones con RevZilla (Impact), eBay (EPN) y Amazon
//  Los códigos van en js/config.js. Sin código, el enlace funciona
//  igual, pero no da comisión.
// ============================================================

// id   = clave de textos (p_<id> nombre, pt_<id> consejo) y etiqueta de seguimiento
// rz   = sección de RevZilla (comprobadas el 2026-12-26: las inventadas dan 404)
// q    = búsqueda en inglés (tiendas de EE.UU.)
// moto = la pieza depende del modelo: se busca con la moto de «Mi Moto»
const PRODUCTOS = [
  { id: 'casco',       cat: 'equipo',  rz: 'motorcycle-helmets',                  q: 'full face motorcycle helmet DOT ECE' },
  { id: 'chaqueta',    cat: 'equipo',  rz: 'mesh-motorcycle-jackets',             q: 'mesh motorcycle jacket CE armor' },
  { id: 'guantes',     cat: 'equipo',  rz: 'motorcycle-gloves',                   q: 'motorcycle gloves knuckle protection' },
  { id: 'botas',       cat: 'equipo',  rz: 'motorcycle-boots',                    q: 'motorcycle riding boots ankle protection' },
  { id: 'lluvia',      cat: 'equipo',  rz: 'motorcycle-rain-gear',                q: 'motorcycle rain suit two piece' },
  { id: 'intercom',    cat: 'extras',  rz: 'motorcycle-bluetooth-communications', q: 'motorcycle helmet bluetooth intercom' },
  { id: 'soporte',     cat: 'extras',  rz: 'motorcycle-gps-phone-mounts',         q: 'motorcycle phone mount vibration dampener' },
  { id: 'camara',      cat: 'extras',  rz: 'motorcycle-riding-cameras',           q: 'motorcycle action camera helmet mount' },
  { id: 'candado',     cat: 'extras',  rz: 'motorcycle-security',                 q: 'motorcycle disc lock alarm' },
  { id: 'neumaticos',  cat: 'taller',  rz: 'motorcycle-tires',                    q: 'motorcycle tires', moto: true },
  { id: 'pastillas',   cat: 'taller',  rz: 'motorcycle-brake-pads',               q: 'motorcycle brake pads', moto: true },
  { id: 'cadena',      cat: 'taller',  rz: 'motorcycle-chains',                   q: 'motorcycle chain and sprocket kit', moto: true },
  { id: 'aceite',      cat: 'taller',  rz: 'motorcycle-engine-oil',               q: 'motorcycle oil change kit', moto: true },
  { id: 'filtroAire',  cat: 'taller',  rz: 'motorcycle-air-filters',              q: 'motorcycle air filter', moto: true },
  { id: 'bujias',      cat: 'taller',  rz: 'motorcycle-spark-plugs',              q: 'motorcycle spark plugs', moto: true },
  { id: 'refrigerante',cat: 'taller',  rz: 'motorcycle-coolant',                  q: 'motorcycle coolant silicate free' },
  { id: 'bateria',     cat: 'taller',  rz: 'motorcycle-batteries',                q: 'motorcycle battery', moto: true }
];

// Fotos: img/tienda/<id>.webp (gen_fotos_tienda.py; autores en legal.html).
// Punto de la foto que no se puede recortar en la ficha cuadrada (por defecto, el centro)
const ENCUADRE = { aceite: '18%', pastillas: '22%', camara: '38%', cadena: '88%', soporte: '55%', bujias: '45%' };
const SECCIONES = ['equipo', 'extras', 'taller'];
const DESTACADO = 'casco';   // ficha grande que abre la sección de equipo

const Store = {
  FOTOS_KEY: 'msp_tienda_fotos',
  filtro: 'todo',

  // Fotos propias antiguas: solo las usa la copia de seguridad (js/backup.js)
  fotosGet() {
    try { return JSON.parse(localStorage.getItem(this.FOTOS_KEY)) || {}; }
    catch { return {}; }
  },

  // ¿Abierta como app instalada? Amazon prohíbe sus enlaces en apps que no
  // estén en una tienda oficial, y eBay exige un permiso previo.
  instalada() { return Install.yaInstalada(); },

  // Moto del usuario para buscar piezas que le sirvan ("2019 Kawasaki Ninja 400")
  moto() {
    const m = Garage.get();
    return m.marca && m.modelo ? [m.anio, m.marca, m.modelo].filter(Boolean).join(' ').trim() : '';
  },
  _busqueda(p) {
    const moto = p.moto && this.moto();
    return moto ? `${moto} ${p.q.replace(/^motorcycle /, '')}` : p.q;
  },

  linkRevzilla(p) {
    const destino = `https://www.revzilla.com/${p.rz}`;
    const base = (CONFIG.REVZILLA_IMPACT || '').trim();
    if (!base) return destino;
    const u = new URL(base);                     // enlace de Impact + página concreta
    u.searchParams.set('u', destino);
    u.searchParams.set('subId1', p.id);
    return u.href;
  },

  linkEbay(p) {
    const u = new URL('https://www.ebay.com/sch/i.html');
    u.searchParams.set('_nkw', this._busqueda(p));
    const id = (CONFIG.EBAY_CAMPID || '').trim();
    if (id && (!this.instalada() || CONFIG.EBAY_PERMISO_APP)) {
      const s = { mkcid: '1', mkrid: '711-53200-19255-0', siteid: '0', campid: id, customid: p.id, toolid: '10001', mkevt: '1' };
      Object.keys(s).forEach(k => u.searchParams.set(k, s[k]));
    }
    return u.href;
  },

  linkAmazon(p) {
    const u = new URL(`https://www.${CONFIG.AMAZON_DOMINIO || 'amazon.com'}/s`);
    u.searchParams.set('k', this._busqueda(p));
    const tag = (CONFIG.AMAZON_TAG || '').trim();
    if (tag) u.searchParams.set('tag', tag);
    return u.href;
  },

  // Desde «Mi Moto»: abre la tienda con la pieza gastada
  abrirEn(id) {
    this.filtro = 'todo';
    cambiarVista('tienda');
    const el = document.querySelector(`.shop-item[data-id="${id}"]`);
    if (el) el.scrollIntoView({ block: 'center' });
    this.abrirFicha(id);
  },

  _foto(p, extra = '') {
    return `<img src="img/tienda/${p.id}.webp" width="880" height="660" alt="" decoding="async" ${extra}>`;
  },

  render() {
    const cont = document.getElementById('store-grid');
    if (!cont) return;
    const t = k => i18n.t(k), moto = this.moto();

    // Filtros por tipo
    const chips = document.getElementById('store-chips');
    chips.innerHTML = '';
    ['todo', ...SECCIONES].forEach(f => {
      const b = document.createElement('button');
      b.className = 'chip' + (this.filtro === f ? ' on' : '');
      b.setAttribute('aria-pressed', this.filtro === f);
      b.textContent = t('tcat_' + f);
      b.addEventListener('click', () => { this.filtro = f; this.render(); });
      chips.appendChild(b);
    });

    // Moto del usuario (textContent: el nombre lo escribe la persona)
    const aviso = document.getElementById('store-moto');
    aviso.textContent = moto ? `${t('tienda_para')} ${moto}. ${t('tienda_comprueba')}` : t('tienda_pon_moto');
    aviso.onclick = moto ? null : () => cambiarVista('moto');
    aviso.classList.toggle('enlace', !moto);

    cont.innerHTML = SECCIONES.filter(c => this.filtro === 'todo' || c === this.filtro).map(c => `
      <h3 class="shop-sec">${t('tcat_' + c)}</h3>
      <div class="shop-lista">${PRODUCTOS.filter(p => p.cat === c).map(p => `
        <button type="button" class="shop-item${p.id === DESTACADO ? ' grande' : ''}" data-id="${p.id}" aria-haspopup="dialog">
          ${this._foto(p, `loading="lazy" style="object-position:${ENCUADRE[p.id] || '50%'} 50%"`)}
          <span>${t('p_' + p.id)}</span>
        </button>`).join('')}
      </div>`).join('');
    cont.querySelectorAll('.shop-item').forEach(b =>
      b.addEventListener('click', () => this.abrirFicha(b.dataset.id)));

    // Frase exacta que Amazon obliga a mostrar (solo si hay código)
    document.getElementById('store-amazon').style.display = CONFIG.AMAZON_TAG && !this.instalada() ? '' : 'none';
  },

  // Ficha del producto: foto grande, en qué fijarse y las tiendas
  abrirFicha(id) {
    const p = PRODUCTOS.find(x => x.id === id), d = document.getElementById('store-ficha');
    if (!p || !d) return;
    const t = k => i18n.t(k), moto = p.moto && this.moto();
    const btn = (clase, href, txt) =>
      `<a class="shop-btn ${clase}" href="${href.replace(/&/g, '&amp;').replace(/"/g, '%22')}" target="_blank" rel="noopener sponsored nofollow">${txt}</a>`;
    d.innerHTML = `
      <div class="ficha-foto">${this._foto(p)}
        <button type="button" class="ficha-x" aria-label="${t('install_cerrar')}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>
      </div>
      <div class="ficha-txt">
        <h3 id="ficha-nombre">${t('p_' + p.id)}</h3>
        <h4>${t('tienda_fijate')}</h4>
        <p>${t('pt_' + p.id)}</p>
        <p class="ficha-moto" hidden></p>
        <div class="shop-btns">
          ${btn('revzilla', this.linkRevzilla(p), t('tienda_ver') + ' RevZilla')}
          ${btn('ebay', this.linkEbay(p), 'eBay')}
          ${this.instalada() ? '' : btn('amazon', this.linkAmazon(p), 'Amazon')}
        </div>
        <p class="ficha-nota">${t('tienda_foto')} ${t('tienda_comision')}</p>
      </div>`;
    if (moto) {
      const m = d.querySelector('.ficha-moto');
      m.textContent = `${t('tienda_para')} ${moto}. ${t('tienda_comprueba')}`;
      m.hidden = false;
    }
    d.querySelector('.ficha-x').onclick = () => d.close();
    d.onclick = e => { if (e.target === d) d.close(); };   // tocar fuera la cierra
    if (!d.open) d.showModal();
    d.scrollTop = 0;
  }
};
