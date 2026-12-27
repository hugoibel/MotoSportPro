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

// Dibujos propios (sin marcas ni fotos de catálogo). class="a" = detalle naranja
const ICONOS = {
  casco: '<path d="M8 27C8 16 15 9 25 9c9 0 15 6 15 15v3"/><path d="M8 27v5c0 4 3 7 7 7h11l4-5"/><path class="a" d="M40 23H25c-3 0-5 2-5 5v0c0 3 2 5 5 5h13c2 0 3-1 3-3l-1-7z"/><path d="M13 20c1-4 4-7 8-7"/>',
  chaqueta: '<path d="M18 8l-9 5-3 16 6 1 1-7v17h22V23l1 7 6-1-3-16-9-5"/><path d="M18 8c1 4 11 4 12 0"/><path class="a" d="M24 12v28"/><path class="a" d="M17 30h3M28 30h3"/>',
  guantes: '<path d="M15 28V13a2.5 2.5 0 015 0v9M20 21V10a2.500 2.500 0 015 0v11M25 21V11a2.500 2.500 0 015 0v11M30 23v-7a2.500 2.500 0 015 0v15c0 3-1 5-3 7H18l-9-12c-1-3 2-5 4-3l2 3"/><path class="a" d="M17 43h16v-5H17z"/>',
  botas: '<path d="M15 7h13v19c0 2 1 3 3 4l6 2c3 1 4 3 4 6v2H13c-1 0-2-1-2-2 0-5 4-7 4-12z"/><path class="a" d="M15 14h13M15 21h13"/><path d="M11 36h30"/>',
  lluvia: '<path d="M14 25a8 8 0 011-16 11 11 0 0120 3 7 7 0 010 13z"/><path class="a" d="M16 31l-3 8M25 31l-3 8M34 31l-3 8"/>',
  intercom: '<path d="M10 28v-5a14 14 0 0128 0v5"/><rect x="7" y="26" width="8" height="12" rx="3"/><rect x="33" y="26" width="8" height="12" rx="3"/><path class="a" d="M37 38c0 3-3 5-7 5h-4"/><circle class="a" cx="24" cy="43" r="1.500"/>',
  soporte: '<rect x="15" y="5" width="18" height="29" rx="3.500"/><path class="a" d="M24 12l5 12-5-3-5 3z"/><path d="M11 14v11M37 14v11M11 19.500h4M33 19.500h4M24 34v5"/><path d="M12 42h24"/><circle cx="24" cy="42" r="3"/>',
  camara: '<rect x="6" y="14" width="36" height="24" rx="5"/><path d="M13 14v-3h7v3"/><circle cx="27" cy="26" r="8"/><circle class="a" cx="27" cy="26" r="3"/><path class="a" d="M12 21h3"/>',
  candado: '<rect x="10" y="21" width="28" height="20" rx="4"/><path d="M16 21v-5a8 8 0 0116 0v5"/><circle class="a" cx="24" cy="29" r="2.500"/><path class="a" d="M24 31.500V36"/>',
  neumaticos: '<circle cx="24" cy="24" r="18"/><circle cx="24" cy="24" r="11"/><circle class="a" cx="24" cy="24" r="3"/><path class="a" d="M24 13v8M24 27v8M13 24h8M27 24h8"/><path d="M24 6v3M36.700 11.300l-2 2M42 24h-3M36.700 36.700l-2-2M24 42v-3M11.300 36.700l2-2M6 24h3M11.300 11.300l2 2"/>',
  pastillas: '<circle cx="21" cy="25" r="15"/><circle cx="21" cy="25" r="5"/><path d="M21 14.500v0M11 25v0M21 35.500v0M14 18v0M14 32v0" stroke-width="3.500"/><path class="a" d="M29 8c7 3 12 9 12 17s-4 13-10 16l-3-6c4-2 6-6 6-10s-3-9-7-11z"/>',
  cadena: '<rect x="4" y="18" width="18" height="12" rx="6"/><rect x="26" y="18" width="18" height="12" rx="6"/><circle cx="10" cy="24" r="1.800"/><circle cx="38" cy="24" r="1.800"/><path class="a" d="M16 24h16"/><circle class="a" cx="16" cy="24" r="1.800"/><circle class="a" cx="32" cy="24" r="1.800"/>',
  aceite: '<path d="M13 16h15l8 7v16a3 3 0 01-3 3H13a3 3 0 01-3-3V19a3 3 0 013-3z"/><path d="M15 16V8h9v8M15 11h9"/><path class="a" d="M23 24c3 4 5 6 5 8.500a5 5 0 01-10 0C18 30 20 28 23 24z"/>',
  filtroAire: '<path d="M10 14c0-3 6-6 14-6s14 3 14 6v20c0 3-6 6-14 6s-14-3-14-6z"/><path d="M10 14c0 3 6 6 14 6s14-3 14-6"/><path class="a" d="M15 23v11M21 25v11M27 25v11M33 23v11"/>',
  bujias: '<path d="M21 5h6v8h-6zM19 13h10v8H19zM16 21h16v7H16zM20 28h8v9h-8z"/><path d="M20 31h8M20 34h8"/><path class="a" d="M24 37v3M20 44h8v-4"/>',
  refrigerante: '<path d="M20 28V10a4 4 0 018 0v18a8 8 0 11-8 0z"/><circle class="a" cx="24" cy="34" r="3.500"/><path class="a" d="M24 30V17"/><path d="M33 12h5M33 18h4M33 24h5"/>',
  bateria: '<rect x="6" y="15" width="36" height="24" rx="3"/><path d="M11 15v-4h7v4M30 15v-4h7v4"/><path d="M11 21h6M34 18v6M31 21h6"/><path class="a" d="M25 20l-5 8h7l-4 8"/>'
};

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

  // Desde «Mi Moto»: abre la tienda en la pieza gastada
  abrirEn(id) {
    this.filtro = 'todo';
    cambiarVista('tienda');
    const el = document.querySelector(`.shop-item[data-id="${id}"]`);
    if (!el) return;
    el.scrollIntoView({ block: 'center' });
    el.classList.add('destacada');
    setTimeout(() => el.classList.remove('destacada'), 2600);
  },

  render() {
    const cont = document.getElementById('store-grid');
    if (!cont) return;
    const t = k => i18n.t(k), amazon = !this.instalada(), moto = this.moto();

    // Filtros por tipo
    const chips = document.getElementById('store-chips');
    chips.innerHTML = '';
    ['todo', 'equipo', 'extras', 'taller'].forEach(f => {
      const b = document.createElement('button');
      b.className = 'chip' + (this.filtro === f ? ' on' : '');
      b.textContent = t('tcat_' + f);
      b.addEventListener('click', () => { this.filtro = f; this.render(); });
      chips.appendChild(b);
    });

    // Moto del usuario (textContent: el nombre lo escribe la persona)
    const aviso = document.getElementById('store-moto');
    aviso.textContent = moto ? `🏍️ ${t('tienda_para')} ${moto}. ${t('tienda_comprueba')}` : `🏍️ ${t('tienda_pon_moto')}`;
    aviso.onclick = moto ? null : () => cambiarVista('moto');
    aviso.classList.toggle('enlace', !moto);

    const btn = (clase, href, txt) =>
      `<a class="shop-btn ${clase}" href="${href.replace(/&/g, '&amp;').replace(/"/g, '%22')}" target="_blank" rel="noopener sponsored nofollow">${txt}</a>`;
    cont.innerHTML = PRODUCTOS.filter(p => this.filtro === 'todo' || p.cat === this.filtro).map(p => `
      <article class="shop-item" data-id="${p.id}">
        <div class="shop-ico"><svg viewBox="0 0 48 48" aria-hidden="true">${ICONOS[p.id]}</svg></div>
        <div class="shop-txt">
          <h3>${t('p_' + p.id)}</h3>
          <p>${t('pt_' + p.id)}</p>
        </div>
        <div class="shop-btns">
          ${btn('revzilla', this.linkRevzilla(p), 'RevZilla')}
          ${btn('ebay', this.linkEbay(p), 'eBay')}
          ${amazon ? btn('amazon', this.linkAmazon(p), 'Amazon') : ''}
        </div>
      </article>`).join('');

    // Frase exacta que Amazon obliga a mostrar (solo si hay código)
    document.getElementById('store-amazon').style.display = CONFIG.AMAZON_TAG && amazon ? '' : 'none';
  }
};
