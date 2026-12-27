// ============================================================
//  COPIA DE SEGURIDAD
//  Exporta a un archivo las rutas, "Mi Moto" (datos, foto y
//  mantenimiento), los eventos y las fotos antiguas de la tienda.
//  Al importar se COMBINA con lo que haya: nunca se borra una ruta.
//  Sigue aceptando las copias antiguas (versión 1, solo fotos).
// ============================================================

const Backup = {
  async exportar() {
    const moto = Garage.get();
    const data = {
      app: 'KinRoar',
      version: 2,
      fecha: new Date().toISOString(),
      rutas: Storage.listarRutas(),
      eventos: Eventos.listar(),
      moto,
      tienda: Store.fotosGet()                  // { nombreProducto: dataURL }
    };
    const hayMoto = !!(moto.marca || moto.modelo || moto.foto || moto.km || Object.keys(moto.mant || {}).length);
    if (!data.rutas.length && !data.eventos.length && !hayMoto && !Object.keys(data.tienda).length) {
      alert(i18n.t('backup_vacio')); return;
    }

    const nombre = `kinroar-backup-${data.fecha.slice(0, 10)}.json`;
    const blob = new Blob([JSON.stringify(data)], { type: 'application/json' });

    // iPhone: la app instalada no siempre deja descargar; la hoja de compartir
    // ofrece "Guardar en Archivos".
    if (Install.esIOS() && navigator.canShare) {
      const file = new File([blob], nombre, { type: 'application/json' });
      if (navigator.canShare({ files: [file] })) {
        try { await navigator.share({ files: [file] }); return; }
        catch (e) { if (e && e.name === 'AbortError') return; /* canceló */ }
      }
    }
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = nombre;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 5000);
  },

  // --- Limpieza: el archivo puede venir de cualquiera y estos datos acaban en el HTML ---
  _txt(v) { return String(v == null ? '' : v).replace(/[<>"]/g, '').slice(0, 500); },
  _num(v) { const n = Number(v); return Number.isFinite(n) ? n : 0; },
  _id(v) { return String(v == null ? '' : v).replace(/[^\w-]/g, '').slice(0, 40); },
  _foto(v) { return typeof v === 'string' && /^data:image\/[\w.+-]+;base64,[A-Za-z0-9+/=]+$/.test(v) ? v : null; },
  _ruta(r) {
    if (!r || !Array.isArray(r.puntos) || isNaN(new Date(r.fecha)) || !this._id(r.id)) return null;
    const puntos = r.puntos.filter(p => Array.isArray(p) && p.length >= 2 && p.every(Number.isFinite));
    if (puntos.length < 2) return null;
    const o = { id: this._id(r.id), fecha: new Date(r.fecha).toISOString() };
    ['distanciaKm', 'duracionSeg', 'movSeg', 'velMax', 'velMedia', 'leanMax'].forEach(k => {
      if (r[k] != null) o[k] = this._num(r[k]);
    });
    ['distanciaKm', 'duracionSeg', 'velMax', 'velMedia'].forEach(k => { if (!(k in o)) o[k] = 0; });
    o.puntos = puntos;
    return o;
  },
  _evento(e) {
    if (!e || !this._id(e.id) || !e.nombre) return null;
    const o = { id: this._id(e.id) };
    ['nombre', 'lugar', 'fecha', 'hora', 'notas'].forEach(k => { o[k] = this._txt(e[k]); });
    return o;
  },
  // Añade los elementos que no estén ya (mismo id)
  _unir(actuales, nuevos) {
    const ids = new Set(actuales.map(x => String(x.id)));
    const faltan = nuevos.filter(x => x && !ids.has(x.id) && ids.add(x.id));
    return { todos: actuales.concat(faltan), n: faltan.length };
  },
  // Rellena solo los huecos: lo que ya hay en este móvil manda
  _moto(actual, m) {
    const o = Object.assign({}, actual, { mant: Object.assign({}, actual.mant) });
    ['marca', 'modelo', 'anio', 'cc', 'consumo', 'deposito'].forEach(k => {
      if ((o[k] == null || o[k] === '') && m[k] != null) o[k] = typeof m[k] === 'number' ? this._num(m[k]) : this._txt(m[k]);
    });
    if (!o.km) o.km = this._num(m.km);
    if (!o.foto) o.foto = this._foto(m.foto);
    Object.keys(m.mant || {}).forEach(k => {
      if (/^\w+$/.test(k) && o.mant[k] == null) o.mant[k] = this._num(m.mant[k]);
    });
    return o;
  },

  importar(file) {
    const fr = new FileReader();
    fr.onload = () => {
      let cambios, nRutas = 0;
      try {
        const d = JSON.parse(fr.result);
        if (!d || typeof d !== 'object' || !(Array.isArray(d.rutas) || d.moto || d.tienda || d.moto_foto)) throw new Error('formato');
        cambios = {};
        if (Array.isArray(d.rutas)) {
          const u = this._unir(Storage.listarRutas(), d.rutas.map(r => this._ruta(r)));
          nRutas = u.n;
          cambios[STORAGE_KEY] = u.todos.sort((a, b) => new Date(b.fecha) - new Date(a.fecha));
        }
        if (Array.isArray(d.eventos)) cambios[Eventos.KEY] = this._unir(Eventos.listar(), d.eventos.map(e => this._evento(e))).todos;
        const moto = d.moto || (d.moto_foto ? { foto: d.moto_foto } : null);
        if (moto) cambios[Garage.KEY] = this._moto(Garage.get(), moto);
        if (d.tienda && typeof d.tienda === 'object') {
          const fotos = Store.fotosGet();
          Object.keys(d.tienda).forEach(k => { const f = this._foto(d.tienda[k]); if (f && !fotos[k]) fotos[this._txt(k)] = f; });
          cambios[Store.FOTOS_KEY] = fotos;
        }
      } catch (e) { alert(i18n.t('backup_error')); return; }

      // Todo o nada: si no cabe, se deja el móvil como estaba
      const antes = {};
      try {
        Object.keys(cambios).forEach(k => {
          antes[k] = localStorage.getItem(k);
          localStorage.setItem(k, JSON.stringify(cambios[k]));
        });
      } catch (e) {
        Object.keys(antes).forEach(k => localStorage.removeItem(k));
        Object.keys(antes).forEach(k => { if (antes[k] != null) localStorage.setItem(k, antes[k]); });
        alert(i18n.t('backup_lleno')); return;
      }
      alert(`${i18n.t('backup_ok')} ${i18n.t('backup_rutas')}: ${nRutas}`);
      const activa = document.querySelector('.view.active');
      if (activa) cambiarVista(activa.id.replace('view-', ''));
    };
    fr.onerror = () => alert(i18n.t('backup_error'));
    fr.readAsText(file);
  }
};
