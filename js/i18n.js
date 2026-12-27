// ============================================================
//  TRADUCCIONES — 5 idiomas: es, en, de, fr, it
// ============================================================

const I18N = {
  es: {
    tab_grabar: 'Conducir', tab_rutas: 'Rutas', tab_tienda: 'Tienda', tab_premium: 'Premium',
    vel: 'km/h', dist: 'km', tiempo: 'tiempo', max: 'máx', media: 'media',
    iniciar: '▶ Iniciar', parar: '■ Parar y guardar',
    mis_rutas: 'Mis rutas', rutas_vacio: 'Aún no has grabado ninguna ruta.',
    tienda_titulo: 'Tienda de piezas y equipo',
    premium_titulo: 'KinRoar Premium',
    premium_precio: 'al mes', premium_cta: 'Hazte Premium',
    premium_activo: '✅ Eres Premium. ¡Gracias por apoyar la app!',
    premium_f1: 'Rutas curvas inteligentes (las mejores carreteras)',
    premium_f2: 'Mapas sin conexión para viajes largos',
    premium_f3: 'Modo Pista con tiempos por vuelta',
    premium_f4: 'Estadísticas avanzadas e inclinación en curva',
    premium_f5: 'Sin anuncios y rutas ilimitadas',
    ajustes: 'Ajustes', idioma: 'Idioma',
    guardada: 'Ruta guardada', corta: 'Ruta demasiado corta para guardar.', grabando: 'Grabando',
    nav_buscar: '¿A dónde quieres ir?', nav_comenzar: 'Comenzar navegación', nav_buscando: 'Buscando…',
    nav_sin_resultados: 'Sin resultados', nav_error: 'No se pudo calcular la ruta', nav_min: 'min',
    nav_recientes: 'Recientes', nav_hist_borrar: 'Borrar historial',
    nav_chip_gas: 'Gasolinera', nav_chip_food: 'Comida', nav_chip_cafe: 'Café',
    nav_chip_parking: 'Parking', nav_chip_moto: 'Taller moto',
    sin_gps: 'Este dispositivo no tiene GPS disponible.',
    permiso_gps: 'Permiso de ubicación denegado. Actívalo para grabar.',
    borrar_ruta: '¿Borrar esta ruta?'
  },
  en: {
    tab_grabar: 'Ride', tab_rutas: 'Routes', tab_tienda: 'Shop', tab_premium: 'Premium',
    vel: 'km/h', dist: 'km', tiempo: 'time', max: 'max', media: 'avg',
    iniciar: '▶ Start', parar: '■ Stop & save',
    mis_rutas: 'My routes', rutas_vacio: 'You haven\'t recorded any route yet.',
    tienda_titulo: 'Parts & gear shop',
    premium_titulo: 'KinRoar Premium',
    premium_precio: 'per month', premium_cta: 'Go Premium',
    premium_activo: '✅ You are Premium. Thanks for supporting the app!',
    premium_f1: 'Smart curvy routes (the best roads)',
    premium_f2: 'Offline maps for long trips',
    premium_f3: 'Track Mode with lap times',
    premium_f4: 'Advanced stats and lean angle',
    premium_f5: 'No ads and unlimited routes',
    ajustes: 'Settings', idioma: 'Language',
    guardada: 'Route saved', corta: 'Route too short to save.', grabando: 'Recording',
    nav_buscar: 'Where do you want to go?', nav_comenzar: 'Start navigation', nav_buscando: 'Searching…',
    nav_sin_resultados: 'No results', nav_error: 'Could not get the route', nav_min: 'min',
    nav_recientes: 'Recent', nav_hist_borrar: 'Clear history',
    nav_chip_gas: 'Gas station', nav_chip_food: 'Food', nav_chip_cafe: 'Coffee',
    nav_chip_parking: 'Parking', nav_chip_moto: 'Bike shop',
    sin_gps: 'This device has no GPS available.',
    permiso_gps: 'Location permission denied. Enable it to record.',
    borrar_ruta: 'Delete this route?'
  },
  de: {
    tab_grabar: 'Fahren', tab_rutas: 'Routen', tab_tienda: 'Shop', tab_premium: 'Premium',
    vel: 'km/h', dist: 'km', tiempo: 'Zeit', max: 'max', media: 'Ø',
    iniciar: '▶ Start', parar: '■ Stopp & speichern',
    mis_rutas: 'Meine Routen', rutas_vacio: 'Du hast noch keine Route aufgezeichnet.',
    tienda_titulo: 'Teile & Ausrüstung',
    premium_titulo: 'KinRoar Premium',
    premium_precio: 'pro Monat', premium_cta: 'Premium holen',
    premium_activo: '✅ Du bist Premium. Danke für die Unterstützung!',
    premium_f1: 'Intelligente Kurvenrouten (die besten Straßen)',
    premium_f2: 'Offline-Karten für lange Touren',
    premium_f3: 'Rennstreckenmodus mit Rundenzeiten',
    premium_f4: 'Erweiterte Statistiken und Schräglage',
    premium_f5: 'Keine Werbung und unbegrenzte Routen',
    ajustes: 'Einstellungen', idioma: 'Sprache',
    guardada: 'Route gespeichert', corta: 'Route zu kurz zum Speichern.', grabando: 'Aufnahme',
    nav_buscar: 'Wohin möchtest du?', nav_comenzar: 'Navigation starten', nav_buscando: 'Suche…',
    nav_sin_resultados: 'Keine Ergebnisse', nav_error: 'Route konnte nicht berechnet werden', nav_min: 'Min',
    nav_recientes: 'Zuletzt gesucht', nav_hist_borrar: 'Verlauf löschen',
    nav_chip_gas: 'Tankstelle', nav_chip_food: 'Essen', nav_chip_cafe: 'Café',
    nav_chip_parking: 'Parkplatz', nav_chip_moto: 'Motorradwerkstatt',
    sin_gps: 'Dieses Gerät hat kein GPS.',
    permiso_gps: 'Standortzugriff verweigert. Bitte aktivieren.',
    borrar_ruta: 'Diese Route löschen?'
  },
  fr: {
    tab_grabar: 'Rouler', tab_rutas: 'Trajets', tab_tienda: 'Boutique', tab_premium: 'Premium',
    vel: 'km/h', dist: 'km', tiempo: 'temps', max: 'max', media: 'moy',
    iniciar: '▶ Démarrer', parar: '■ Arrêter et enregistrer',
    mis_rutas: 'Mes trajets', rutas_vacio: 'Vous n\'avez encore enregistré aucun trajet.',
    tienda_titulo: 'Pièces et équipement',
    premium_titulo: 'KinRoar Premium',
    premium_precio: 'par mois', premium_cta: 'Passer Premium',
    premium_activo: '✅ Vous êtes Premium. Merci de soutenir l\'app !',
    premium_f1: 'Itinéraires sinueux intelligents (les meilleures routes)',
    premium_f2: 'Cartes hors ligne pour les longs trajets',
    premium_f3: 'Mode Circuit avec temps au tour',
    premium_f4: 'Statistiques avancées et angle d\'inclinaison',
    premium_f5: 'Sans publicité et trajets illimités',
    ajustes: 'Réglages', idioma: 'Langue',
    guardada: 'Trajet enregistré', corta: 'Trajet trop court pour être enregistré.', grabando: 'Enregistrement',
    nav_buscar: 'Où veux-tu aller ?', nav_comenzar: 'Démarrer la navigation', nav_buscando: 'Recherche…',
    nav_sin_resultados: 'Aucun résultat', nav_error: 'Impossible de calculer l\'itinéraire', nav_min: 'min',
    nav_recientes: 'Récents', nav_hist_borrar: 'Effacer l\'historique',
    nav_chip_gas: 'Station-service', nav_chip_food: 'Restauration', nav_chip_cafe: 'Café',
    nav_chip_parking: 'Parking', nav_chip_moto: 'Atelier moto',
    sin_gps: 'Cet appareil n\'a pas de GPS.',
    permiso_gps: 'Autorisation de localisation refusée. Activez-la.',
    borrar_ruta: 'Supprimer ce trajet ?'
  },
  it: {
    tab_grabar: 'Guida', tab_rutas: 'Percorsi', tab_tienda: 'Negozio', tab_premium: 'Premium',
    vel: 'km/h', dist: 'km', tiempo: 'tempo', max: 'max', media: 'media',
    iniciar: '▶ Avvia', parar: '■ Ferma e salva',
    mis_rutas: 'I miei percorsi', rutas_vacio: 'Non hai ancora registrato nessun percorso.',
    tienda_titulo: 'Ricambi ed equipaggiamento',
    premium_titulo: 'KinRoar Premium',
    premium_precio: 'al mese', premium_cta: 'Passa a Premium',
    premium_activo: '✅ Sei Premium. Grazie per il supporto!',
    premium_f1: 'Percorsi tortuosi intelligenti (le strade migliori)',
    premium_f2: 'Mappe offline per i viaggi lunghi',
    premium_f3: 'Modalità Pista con tempi sul giro',
    premium_f4: 'Statistiche avanzate e angolo di piega',
    premium_f5: 'Senza pubblicità e percorsi illimitati',
    ajustes: 'Impostazioni', idioma: 'Lingua',
    guardada: 'Percorso salvato', corta: 'Percorso troppo corto per salvarlo.', grabando: 'Registrazione',
    nav_buscar: 'Dove vuoi andare?', nav_comenzar: 'Avvia navigazione', nav_buscando: 'Ricerca…',
    nav_sin_resultados: 'Nessun risultato', nav_error: 'Impossibile calcolare il percorso', nav_min: 'min',
    nav_recientes: 'Recenti', nav_hist_borrar: 'Cancella cronologia',
    nav_chip_gas: 'Benzinaio', nav_chip_food: 'Cibo', nav_chip_cafe: 'Caffè',
    nav_chip_parking: 'Parcheggio', nav_chip_moto: 'Officina moto',
    sin_gps: 'Questo dispositivo non ha il GPS.',
    permiso_gps: 'Permesso di posizione negato. Attivalo.',
    borrar_ruta: 'Eliminare questo percorso?'
  }
};

// --- Traducciones de las secciones Gasolina / Mi Moto / Eventos ---
Object.assign(I18N.es, {
  tab_gasolina: 'Gasolina', tab_moto: 'Mi Moto', tab_eventos: 'Eventos', volver: '← Volver',
  gas_titulo: 'Gasolina', gas_sub: 'Calcula el coste según tu moto y encuentra gasolineras cerca.',
  gas_distancia: 'Distancia', gas_consumo: 'Consumo', gas_precio: 'Precio', gas_autonomia: 'Autonomía',
  gas_estaciones: 'Gasolineras cerca', gas_estaciones_btn: '📍 Buscar gasolineras cerca',
  gas_buscando: 'Buscando…', gas_sin_estaciones: 'No se encontraron gasolineras cerca.',
  gas_como_llegar: 'Cómo llegar', gas_precio_vivo_btn: 'Precio en vivo',
  gas_precio_vivo_no: 'El precio en vivo requiere conectar la fuente oficial de tu país. De momento, edita el precio a mano.',
  gas_eia_sin_clave: 'El precio en vivo aún no está activado. De momento, edita el precio a mano.',
  gas_precio_cargando: 'Consultando…',
  gas_precio_vivo_ok: 'Precio oficial: {precio} (semana del {fecha}, fuente EIA).',
  gas_precio_vivo_err: 'No se pudo obtener el precio en vivo ahora mismo. Inténtalo más tarde.',
  moto_titulo: 'Mi Moto', moto_sin: 'Aún no has añadido tu moto', moto_anadir_foto: 'Añadir foto',
  moto_marca: 'Marca', moto_modelo: 'Modelo', moto_anio: 'Año', moto_cc: 'Cilindrada (cc)',
  moto_consumo: 'Consumo', moto_deposito: 'Depósito', moto_km: 'Distancia total',
  moto_guardar: 'Guardar', moto_mant_titulo: 'Mantenimiento y desgaste', moto_revisar: '¡Revisar!',
  moto_set_ultimo: 'Km del último cambio',
  m_aceite: 'Aceite y filtro', m_filtroAire: 'Filtro de aire', m_bujias: 'Bujías',
  m_cadena: 'Kit de cadena', m_pastillas: 'Pastillas de freno', m_neumaticos: 'Neumáticos', m_refrigerante: 'Refrigerante',
  ev_titulo: 'Eventos y quedadas', ev_nombre: 'Nombre del evento', ev_lugar: 'Lugar',
  ev_fecha: 'Fecha', ev_hora: 'Hora', ev_notas: 'Notas', ev_crear: 'Crear evento',
  ev_vacio: 'No hay eventos. ¡Organiza una quedada!', ev_borrar: '¿Borrar este evento?',
  ev_falta: 'Pon al menos un nombre y una fecha.',
  foto_cambiar: 'Poner mi foto', foto_quitar: 'Quitar foto',
  backup_titulo: "Copia de seguridad",
  backup_sub: "Guarda en un archivo tus rutas, tu moto y tus eventos. Hazlo antes de borrar la app o cambiar de móvil.",
  backup_export: "⬇ Guardar copia",
  backup_import: "⬆ Restaurar",
  backup_ok: "✅ Copia restaurada.",
  backup_error: "Archivo no válido.",
  backup_vacio: "Aún no hay nada que guardar.",
  backup_lleno: "No hay espacio suficiente en el móvil. No se ha cambiado nada.",
  backup_rutas: "Rutas añadidas"
});
Object.assign(I18N.en, {
  tab_gasolina: 'Fuel', tab_moto: 'My Bike', tab_eventos: 'Events', volver: '← Back',
  gas_titulo: 'Fuel', gas_sub: 'Calculate cost based on your bike and find gas stations nearby.',
  gas_distancia: 'Distance', gas_consumo: 'Consumption', gas_precio: 'Price', gas_autonomia: 'Range',
  gas_estaciones: 'Gas stations nearby', gas_estaciones_btn: '📍 Find stations nearby',
  gas_buscando: 'Searching…', gas_sin_estaciones: 'No stations found nearby.',
  gas_como_llegar: 'Directions', gas_precio_vivo_btn: 'Live price',
  gas_precio_vivo_no: 'Live price needs your country\'s official source connected. For now, edit the price manually.',
  gas_eia_sin_clave: 'Live price is not enabled yet. For now, edit the price manually.',
  gas_precio_cargando: 'Fetching…',
  gas_precio_vivo_ok: 'Official price: {precio} (week of {fecha}, source: EIA).',
  gas_precio_vivo_err: 'Could not get the live price right now. Please try again later.',
  moto_titulo: 'My Bike', moto_sin: 'You haven\'t added your bike yet', moto_anadir_foto: 'Add photo',
  moto_marca: 'Brand', moto_modelo: 'Model', moto_anio: 'Year', moto_cc: 'Displacement (cc)',
  moto_consumo: 'Consumption', moto_deposito: 'Tank', moto_km: 'Total distance',
  moto_guardar: 'Save', moto_mant_titulo: 'Maintenance & wear', moto_revisar: 'Check now!',
  moto_set_ultimo: 'Mileage at last change',
  m_aceite: 'Oil & filter', m_filtroAire: 'Air filter', m_bujias: 'Spark plugs',
  m_cadena: 'Chain kit', m_pastillas: 'Brake pads', m_neumaticos: 'Tyres', m_refrigerante: 'Coolant',
  ev_titulo: 'Events & meetups', ev_nombre: 'Event name', ev_lugar: 'Place',
  ev_fecha: 'Date', ev_hora: 'Time', ev_notas: 'Notes', ev_crear: 'Create event',
  ev_vacio: 'No events. Organize a meetup!', ev_borrar: 'Delete this event?',
  ev_falta: 'Add at least a name and a date.',
  foto_cambiar: 'Set my photo', foto_quitar: 'Remove photo',
  backup_titulo: "Backup",
  backup_sub: "Save your routes, your bike and your events to a file. Do it before deleting the app or switching phones.",
  backup_export: "⬇ Save backup",
  backup_import: "⬆ Restore",
  backup_ok: "✅ Backup restored.",
  backup_error: "Invalid file.",
  backup_vacio: "Nothing to back up yet.",
  backup_lleno: "Not enough space on this phone. Nothing was changed.",
  backup_rutas: "Routes added"
});
Object.assign(I18N.de, {
  tab_gasolina: 'Sprit', tab_moto: 'Mein Bike', tab_eventos: 'Events', volver: '← Zurück',
  gas_titulo: 'Sprit', gas_sub: 'Berechne die Kosten für dein Motorrad und finde Tankstellen.',
  gas_distancia: 'Distanz', gas_consumo: 'Verbrauch', gas_precio: 'Preis', gas_autonomia: 'Reichweite',
  gas_estaciones: 'Tankstellen in der Nähe', gas_estaciones_btn: '📍 Tankstellen suchen',
  gas_buscando: 'Suche…', gas_sin_estaciones: 'Keine Tankstellen in der Nähe gefunden.',
  gas_como_llegar: 'Route', gas_precio_vivo_btn: 'Live-Preis',
  gas_precio_vivo_no: 'Der Live-Preis benötigt die offizielle Quelle deines Landes. Bitte den Preis vorerst manuell eingeben.',
  gas_eia_sin_clave: 'Der Live-Preis ist noch nicht aktiviert. Bitte den Preis vorerst manuell eingeben.',
  gas_precio_cargando: 'Wird abgefragt…',
  gas_precio_vivo_ok: 'Offizieller Preis: {precio} (Woche vom {fecha}, Quelle: EIA).',
  gas_precio_vivo_err: 'Der Live-Preis konnte gerade nicht abgerufen werden. Bitte später erneut versuchen.',
  moto_titulo: 'Mein Bike', moto_sin: 'Du hast dein Motorrad noch nicht hinzugefügt', moto_anadir_foto: 'Foto hinzufügen',
  moto_marca: 'Marke', moto_modelo: 'Modell', moto_anio: 'Jahr', moto_cc: 'Hubraum (cc)',
  moto_consumo: 'Verbrauch', moto_deposito: 'Tank', moto_km: 'Gesamtstrecke',
  moto_guardar: 'Speichern', moto_mant_titulo: 'Wartung & Verschleiß', moto_revisar: 'Prüfen!',
  moto_set_ultimo: 'Km beim letzten Wechsel',
  m_aceite: 'Öl & Filter', m_filtroAire: 'Luftfilter', m_bujias: 'Zündkerzen',
  m_cadena: 'Kettensatz', m_pastillas: 'Bremsbeläge', m_neumaticos: 'Reifen', m_refrigerante: 'Kühlmittel',
  ev_titulo: 'Events & Treffen', ev_nombre: 'Eventname', ev_lugar: 'Ort',
  ev_fecha: 'Datum', ev_hora: 'Uhrzeit', ev_notas: 'Notizen', ev_crear: 'Event erstellen',
  ev_vacio: 'Keine Events. Organisiere ein Treffen!', ev_borrar: 'Dieses Event löschen?',
  ev_falta: 'Bitte mindestens Name und Datum angeben.',
  foto_cambiar: 'Mein Foto', foto_quitar: 'Foto entfernen',
  backup_titulo: "Sicherung",
  backup_sub: "Speichere deine Routen, dein Motorrad und deine Events in einer Datei. Mach das, bevor du die App löschst oder das Handy wechselst.",
  backup_export: "⬇ Sicherung speichern",
  backup_import: "⬆ Wiederherstellen",
  backup_ok: "✅ Sicherung wiederhergestellt.",
  backup_error: "Ungültige Datei.",
  backup_vacio: "Noch nichts zu sichern.",
  backup_lleno: "Nicht genug Speicherplatz auf dem Handy. Es wurde nichts geändert.",
  backup_rutas: "Hinzugefügte Routen"
});
Object.assign(I18N.fr, {
  tab_gasolina: 'Carburant', tab_moto: 'Ma Moto', tab_eventos: 'Événements', volver: '← Retour',
  gas_titulo: 'Carburant', gas_sub: 'Calcule le coût selon ta moto et trouve des stations proches.',
  gas_distancia: 'Distance', gas_consumo: 'Consommation', gas_precio: 'Prix', gas_autonomia: 'Autonomie',
  gas_estaciones: 'Stations à proximité', gas_estaciones_btn: '📍 Chercher des stations',
  gas_buscando: 'Recherche…', gas_sin_estaciones: 'Aucune station trouvée à proximité.',
  gas_como_llegar: 'Itinéraire', gas_precio_vivo_btn: 'Prix en direct',
  gas_precio_vivo_no: 'Le prix en direct nécessite la source officielle de ton pays. Pour l\'instant, modifie le prix à la main.',
  gas_eia_sin_clave: 'Le prix en direct n\'est pas encore activé. Pour l\'instant, modifie le prix à la main.',
  gas_precio_cargando: 'Consultation…',
  gas_precio_vivo_ok: 'Prix officiel : {precio} (semaine du {fecha}, source : EIA).',
  gas_precio_vivo_err: 'Impossible d\'obtenir le prix en direct pour le moment. Réessaie plus tard.',
  moto_titulo: 'Ma Moto', moto_sin: 'Tu n\'as pas encore ajouté ta moto', moto_anadir_foto: 'Ajouter une photo',
  moto_marca: 'Marque', moto_modelo: 'Modèle', moto_anio: 'Année', moto_cc: 'Cylindrée (cc)',
  moto_consumo: 'Consommation', moto_deposito: 'Réservoir', moto_km: 'Distance totale',
  moto_guardar: 'Enregistrer', moto_mant_titulo: 'Entretien & usure', moto_revisar: 'À vérifier !',
  moto_set_ultimo: 'Km au dernier changement',
  m_aceite: 'Huile & filtre', m_filtroAire: 'Filtre à air', m_bujias: 'Bougies',
  m_cadena: 'Kit chaîne', m_pastillas: 'Plaquettes de frein', m_neumaticos: 'Pneus', m_refrigerante: 'Liquide de refroidissement',
  ev_titulo: 'Événements & sorties', ev_nombre: 'Nom de l\'événement', ev_lugar: 'Lieu',
  ev_fecha: 'Date', ev_hora: 'Heure', ev_notas: 'Notes', ev_crear: 'Créer l\'événement',
  ev_vacio: 'Aucun événement. Organise une sortie !', ev_borrar: 'Supprimer cet événement ?',
  ev_falta: 'Indique au moins un nom et une date.',
  foto_cambiar: 'Ma photo', foto_quitar: 'Retirer la photo',
  backup_titulo: "Sauvegarde",
  backup_sub: "Enregistre tes routes, ta moto et tes événements dans un fichier. Fais-le avant de supprimer l’app ou de changer de téléphone.",
  backup_export: "⬇ Sauvegarder",
  backup_import: "⬆ Restaurer",
  backup_ok: "✅ Sauvegarde restaurée.",
  backup_error: "Fichier non valide.",
  backup_vacio: "Rien à sauvegarder pour l’instant.",
  backup_lleno: "Espace insuffisant sur le téléphone. Rien n’a été modifié.",
  backup_rutas: "Routes ajoutées"
});
Object.assign(I18N.it, {
  tab_gasolina: 'Carburante', tab_moto: 'La mia Moto', tab_eventos: 'Eventi', volver: '← Indietro',
  gas_titulo: 'Carburante', gas_sub: 'Calcola il costo in base alla tua moto e trova distributori vicini.',
  gas_distancia: 'Distanza', gas_consumo: 'Consumo', gas_precio: 'Prezzo', gas_autonomia: 'Autonomia',
  gas_estaciones: 'Distributori vicini', gas_estaciones_btn: '📍 Cerca distributori',
  gas_buscando: 'Ricerca…', gas_sin_estaciones: 'Nessun distributore trovato vicino.',
  gas_como_llegar: 'Indicazioni', gas_precio_vivo_btn: 'Prezzo live',
  gas_precio_vivo_no: 'Il prezzo live richiede la fonte ufficiale del tuo paese. Per ora, modifica il prezzo a mano.',
  gas_eia_sin_clave: 'Il prezzo live non è ancora attivato. Per ora, modifica il prezzo a mano.',
  gas_precio_cargando: 'Caricamento…',
  gas_precio_vivo_ok: 'Prezzo ufficiale: {precio} (settimana del {fecha}, fonte: EIA).',
  gas_precio_vivo_err: 'Impossibile ottenere il prezzo live in questo momento. Riprova più tardi.',
  moto_titulo: 'La mia Moto', moto_sin: 'Non hai ancora aggiunto la tua moto', moto_anadir_foto: 'Aggiungi foto',
  moto_marca: 'Marca', moto_modelo: 'Modello', moto_anio: 'Anno', moto_cc: 'Cilindrata (cc)',
  moto_consumo: 'Consumo', moto_deposito: 'Serbatoio', moto_km: 'Distanza totale',
  moto_guardar: 'Salva', moto_mant_titulo: 'Manutenzione e usura', moto_revisar: 'Da controllare!',
  moto_set_ultimo: 'Km all\'ultimo cambio',
  m_aceite: 'Olio e filtro', m_filtroAire: 'Filtro aria', m_bujias: 'Candele',
  m_cadena: 'Kit catena', m_pastillas: 'Pastiglie freni', m_neumaticos: 'Pneumatici', m_refrigerante: 'Refrigerante',
  ev_titulo: 'Eventi e raduni', ev_nombre: 'Nome dell\'evento', ev_lugar: 'Luogo',
  ev_fecha: 'Data', ev_hora: 'Ora', ev_notas: 'Note', ev_crear: 'Crea evento',
  ev_vacio: 'Nessun evento. Organizza un raduno!', ev_borrar: 'Eliminare questo evento?',
  ev_falta: 'Inserisci almeno un nome e una data.',
  foto_cambiar: 'La mia foto', foto_quitar: 'Rimuovi foto',
  backup_titulo: "Backup",
  backup_sub: "Salva in un file i tuoi percorsi, la tua moto e i tuoi eventi. Fallo prima di eliminare l’app o cambiare telefono.",
  backup_export: "⬇ Salva backup",
  backup_import: "⬆ Ripristina",
  backup_ok: "✅ Backup ripristinato.",
  backup_error: "File non valido.",
  backup_vacio: "Non c’è ancora niente da salvare.",
  backup_lleno: "Spazio insufficiente sul telefono. Non è stato modificato nulla.",
  backup_rutas: "Percorsi aggiunti"
});

// --- Navegación de Google (app de las tiendas) ---
Object.assign(I18N.es, { gn_llegada: "🏁 Has llegado a tu destino", gn_terminar: "Terminar navegación", gn_voz: "Voz", gn_permiso: "Para guiarte hace falta tu ubicación precisa. Permítela en los ajustes del teléfono.", gn_terminos: "Hay que aceptar las condiciones de Google para navegar.", gn_clave: "La navegación aún no está activada en esta app.", gn_red: "Sin conexión. Inténtalo otra vez.", gn_sin_ruta: "No hay ruta por carretera hasta ese punto.", gn_sin_gps: "No encuentro tu posición. Activa el GPS y sal a cielo abierto.", gn_cupo: "Se alcanzó el límite de navegaciones de hoy.", gn_ocupado: "Ya estoy calculando la ruta…", gn_otro: "No se pudo iniciar la navegación." });
Object.assign(I18N.en, { gn_llegada: "🏁 You have arrived", gn_terminar: "End navigation", gn_voz: "Voice", gn_permiso: "Precise location is needed to guide you. Allow it in your phone settings.", gn_terminos: "You need to accept Google's terms to navigate.", gn_clave: "Navigation is not enabled in this app yet.", gn_red: "No connection. Try again.", gn_sin_ruta: "There is no road route to that point.", gn_sin_gps: "Your position was not found. Turn on GPS and move to open sky.", gn_cupo: "Today's navigation limit has been reached.", gn_ocupado: "Already calculating the route…", gn_otro: "Navigation could not start." });
Object.assign(I18N.de, { gn_llegada: "🏁 Ziel erreicht", gn_terminar: "Navigation beenden", gn_voz: "Sprache", gn_permiso: "Für die Navigation wird dein genauer Standort benötigt. Erlaube ihn in den Telefoneinstellungen.", gn_terminos: "Zum Navigieren musst du die Bedingungen von Google akzeptieren.", gn_clave: "Die Navigation ist in dieser App noch nicht aktiviert.", gn_red: "Keine Verbindung. Versuche es erneut.", gn_sin_ruta: "Zu diesem Punkt gibt es keine Straßenroute.", gn_sin_gps: "Position nicht gefunden. Schalte GPS ein und gehe ins Freie.", gn_cupo: "Das heutige Navigationslimit ist erreicht.", gn_ocupado: "Die Route wird bereits berechnet…", gn_otro: "Die Navigation konnte nicht gestartet werden." });
Object.assign(I18N.fr, { gn_llegada: "🏁 Vous êtes arrivé", gn_terminar: "Terminer la navigation", gn_voz: "Voix", gn_permiso: "Votre position précise est nécessaire pour vous guider. Autorisez-la dans les réglages du téléphone.", gn_terminos: "Vous devez accepter les conditions de Google pour naviguer.", gn_clave: "La navigation n'est pas encore activée dans cette app.", gn_red: "Pas de connexion. Réessayez.", gn_sin_ruta: "Aucun itinéraire routier vers ce point.", gn_sin_gps: "Position introuvable. Activez le GPS et placez-vous à ciel ouvert.", gn_cupo: "La limite de navigations du jour est atteinte.", gn_ocupado: "Calcul de l'itinéraire en cours…", gn_otro: "Impossible de démarrer la navigation." });
Object.assign(I18N.it, { gn_llegada: "🏁 Sei arrivato a destinazione", gn_terminar: "Termina navigazione", gn_voz: "Voce", gn_permiso: "Per guidarti serve la tua posizione precisa. Consentila nelle impostazioni del telefono.", gn_terminos: "Per navigare devi accettare le condizioni di Google.", gn_clave: "La navigazione non è ancora attiva in questa app.", gn_red: "Nessuna connessione. Riprova.", gn_sin_ruta: "Non esiste un percorso stradale fino a quel punto.", gn_sin_gps: "Posizione non trovata. Attiva il GPS e spostati all'aperto.", gn_cupo: "È stato raggiunto il limite di navigazioni di oggi.", gn_ocupado: "Sto già calcolando il percorso…", gn_otro: "Impossibile avviare la navigazione." });

// --- Planes Premium y SOS gratis ---
Object.assign(I18N.es, { plan_ano: "al año", plan_anual: "Anual", plan_mensual: "Mensual", plan_al_mes: "Sale a {p} al mes", plan_ahorro: "Ahorra un {n} %", sos_gratis: "🛡️ La detección de caídas y el SOS son gratis para todos, siempre.", plan_no: "Este plan aún no está disponible." });
Object.assign(I18N.en, { plan_ano: "per year", plan_anual: "Yearly", plan_mensual: "Monthly", plan_al_mes: "Just {p} a month", plan_ahorro: "Save {n}%", sos_gratis: "🛡️ Crash detection and SOS are free for everyone, always.", plan_no: "This plan is not available yet." });
Object.assign(I18N.de, { plan_ano: "pro Jahr", plan_anual: "Jährlich", plan_mensual: "Monatlich", plan_al_mes: "Nur {p} im Monat", plan_ahorro: "{n} % sparen", sos_gratis: "🛡️ Sturzerkennung und SOS sind für alle kostenlos, immer.", plan_no: "Dieser Tarif ist noch nicht verfügbar." });
Object.assign(I18N.fr, { plan_ano: "par an", plan_anual: "Annuel", plan_mensual: "Mensuel", plan_al_mes: "Soit {p} par mois", plan_ahorro: "Économisez {n} %", sos_gratis: "🛡️ La détection de chute et le SOS sont gratuits pour tous, toujours.", plan_no: "Cette formule n'est pas encore disponible." });
Object.assign(I18N.it, { plan_ano: "all'anno", plan_anual: "Annuale", plan_mensual: "Mensile", plan_al_mes: "Solo {p} al mese", plan_ahorro: "Risparmia il {n}%", sos_gratis: "🛡️ Il rilevamento cadute e il SOS sono gratis per tutti, sempre.", plan_no: "Questo piano non è ancora disponibile." });

// --- UI premium: confirmaciones, resumen de rutas y GPX ---
Object.assign(I18N.es, {
  si: 'Sí, borrar', no: 'Cancelar',
  tot_salidas: 'salidas',
  rm_gpx: '⬇ Exportar GPX', rm_borrar: '🗑 Borrar',
  gpx_ok: '✅ Ruta exportada a GPX', gpx_vacio: 'Esta ruta no tiene puntos para exportar.'
});
Object.assign(I18N.en, {
  si: 'Yes, delete', no: 'Cancel',
  tot_salidas: 'rides',
  rm_gpx: '⬇ Export GPX', rm_borrar: '🗑 Delete',
  gpx_ok: '✅ Route exported to GPX', gpx_vacio: 'This route has no points to export.'
});
Object.assign(I18N.de, {
  si: 'Ja, löschen', no: 'Abbrechen',
  tot_salidas: 'Fahrten',
  rm_gpx: '⬇ GPX exportieren', rm_borrar: '🗑 Löschen',
  gpx_ok: '✅ Route als GPX exportiert', gpx_vacio: 'Diese Route hat keine Punkte zum Exportieren.'
});
Object.assign(I18N.fr, {
  si: 'Oui, supprimer', no: 'Annuler',
  tot_salidas: 'sorties',
  rm_gpx: '⬇ Exporter en GPX', rm_borrar: '🗑 Supprimer',
  gpx_ok: '✅ Trajet exporté en GPX', gpx_vacio: 'Ce trajet n\'a aucun point à exporter.'
});
Object.assign(I18N.it, {
  si: 'Sì, elimina', no: 'Annulla',
  tot_salidas: 'uscite',
  rm_gpx: '⬇ Esporta GPX', rm_borrar: '🗑 Elimina',
  gpx_ok: '✅ Percorso esportato in GPX', gpx_vacio: 'Questo percorso non ha punti da esportare.'
});

// --- Detección de caídas + SOS y mapas sin conexión ---
Object.assign(I18N.es, {
  sos_titulo: 'Detección de caídas y SOS', sos_activar: 'Detectar caídas mientras conduzco',
  sos_nota: 'Si la app detecta un golpe muy fuerte y no respondes en 30 segundos, prepara un SOS con tu ubicación para tu contacto de emergencia.',
  sos_probar: 'Probar la alarma', sos_pregunta: '¿Estás bien?',
  sos_bien: 'ESTOY BIEN ✓', sos_ahora: 'SOS AHORA',
  sos_detectada: 'Posible caída detectada', sos_enviando: 'SOS en {s} segundos…',
  sos_activado_voz: 'SOS activado. Pidiendo ayuda.',
  sos_llamar: 'Llamar a', sos_sms: 'SMS con mi ubicación',
  sos_msj: 'SOS: posible caída en moto. Mi ubicación:',
  sos_sin_tel: 'Configura un teléfono de emergencia en Ajustes.',
  mapa_off_titulo: 'Mapas sin conexión',
  mapa_off_nota: 'Las zonas del mapa que veas con internet se guardan solas. Descarga tu zona para tenerla siempre disponible.',
  mapa_off_desc: '⬇ Descargar mi zona', mapa_off_prog: 'Descargando… {p}%',
  mapa_off_ok: '✅ Tu zona ya funciona sin conexión', mapa_off_err: 'No se pudo descargar ahora. Inténtalo más tarde.',
  mapa_off_borrar: 'Borrar mapas guardados', mapa_off_estado: '{n} trozos de mapa guardados (~{mb} MB)'
});
Object.assign(I18N.en, {
  sos_titulo: 'Crash detection & SOS', sos_activar: 'Detect crashes while riding',
  sos_nota: 'If the app detects a hard impact and you don\'t respond within 30 seconds, it prepares an SOS with your location for your emergency contact.',
  sos_probar: 'Test the alarm', sos_pregunta: 'Are you OK?',
  sos_bien: 'I\'M OK ✓', sos_ahora: 'SOS NOW',
  sos_detectada: 'Possible crash detected', sos_enviando: 'SOS in {s} seconds…',
  sos_activado_voz: 'SOS activated. Calling for help.',
  sos_llamar: 'Call', sos_sms: 'Text my location',
  sos_msj: 'SOS: possible motorcycle crash. My location:',
  sos_sin_tel: 'Set an emergency phone number in Settings.',
  mapa_off_titulo: 'Offline maps',
  mapa_off_nota: 'Map areas you view online are saved automatically. Download your area to always have it available.',
  mapa_off_desc: '⬇ Download my area', mapa_off_prog: 'Downloading… {p}%',
  mapa_off_ok: '✅ Your area now works offline', mapa_off_err: 'Could not download now. Try again later.',
  mapa_off_borrar: 'Delete saved maps', mapa_off_estado: '{n} map tiles saved (~{mb} MB)'
});
Object.assign(I18N.de, {
  sos_titulo: 'Sturzerkennung & SOS', sos_activar: 'Stürze während der Fahrt erkennen',
  sos_nota: 'Erkennt die App einen harten Aufprall und du reagierst nicht innerhalb von 30 Sekunden, bereitet sie ein SOS mit deinem Standort für deinen Notfallkontakt vor.',
  sos_probar: 'Alarm testen', sos_pregunta: 'Geht es dir gut?',
  sos_bien: 'MIR GEHT ES GUT ✓', sos_ahora: 'SOS JETZT',
  sos_detectada: 'Möglicher Sturz erkannt', sos_enviando: 'SOS in {s} Sekunden…',
  sos_activado_voz: 'SOS aktiviert. Hilfe wird gerufen.',
  sos_llamar: 'Anrufen:', sos_sms: 'SMS mit meinem Standort',
  sos_msj: 'SOS: möglicher Motorradsturz. Mein Standort:',
  sos_sin_tel: 'Lege in den Einstellungen eine Notfallnummer fest.',
  mapa_off_titulo: 'Offline-Karten',
  mapa_off_nota: 'Kartenbereiche, die du online ansiehst, werden automatisch gespeichert. Lade deine Gegend herunter, um sie immer zu haben.',
  mapa_off_desc: '⬇ Meine Gegend laden', mapa_off_prog: 'Lädt… {p}%',
  mapa_off_ok: '✅ Deine Gegend funktioniert jetzt offline', mapa_off_err: 'Download gerade nicht möglich. Später erneut versuchen.',
  mapa_off_borrar: 'Gespeicherte Karten löschen', mapa_off_estado: '{n} Kartenteile gespeichert (~{mb} MB)'
});
Object.assign(I18N.fr, {
  sos_titulo: 'Détection de chute & SOS', sos_activar: 'Détecter les chutes pendant que je roule',
  sos_nota: 'Si l\'app détecte un choc violent et que tu ne réponds pas sous 30 secondes, elle prépare un SOS avec ta position pour ton contact d\'urgence.',
  sos_probar: 'Tester l\'alarme', sos_pregunta: 'Ça va ?',
  sos_bien: 'JE VAIS BIEN ✓', sos_ahora: 'SOS MAINTENANT',
  sos_detectada: 'Chute possible détectée', sos_enviando: 'SOS dans {s} secondes…',
  sos_activado_voz: 'SOS activé. Appel à l\'aide.',
  sos_llamar: 'Appeler', sos_sms: 'SMS avec ma position',
  sos_msj: 'SOS : chute possible à moto. Ma position :',
  sos_sin_tel: 'Configure un numéro d\'urgence dans les Réglages.',
  mapa_off_titulo: 'Cartes hors ligne',
  mapa_off_nota: 'Les zones de carte vues en ligne sont enregistrées automatiquement. Télécharge ta zone pour l\'avoir toujours.',
  mapa_off_desc: '⬇ Télécharger ma zone', mapa_off_prog: 'Téléchargement… {p}%',
  mapa_off_ok: '✅ Ta zone fonctionne maintenant hors ligne', mapa_off_err: 'Téléchargement impossible pour le moment. Réessaie plus tard.',
  mapa_off_borrar: 'Supprimer les cartes enregistrées', mapa_off_estado: '{n} morceaux de carte enregistrés (~{mb} Mo)'
});
Object.assign(I18N.it, {
  sos_titulo: 'Rilevamento cadute & SOS', sos_activar: 'Rileva cadute mentre guido',
  sos_nota: 'Se l\'app rileva un urto violento e non rispondi entro 30 secondi, prepara un SOS con la tua posizione per il tuo contatto di emergenza.',
  sos_probar: 'Prova l\'allarme', sos_pregunta: 'Stai bene?',
  sos_bien: 'STO BENE ✓', sos_ahora: 'SOS ORA',
  sos_detectada: 'Possibile caduta rilevata', sos_enviando: 'SOS tra {s} secondi…',
  sos_activado_voz: 'SOS attivato. Chiedo aiuto.',
  sos_llamar: 'Chiama', sos_sms: 'SMS con la mia posizione',
  sos_msj: 'SOS: possibile caduta in moto. La mia posizione:',
  sos_sin_tel: 'Imposta un numero di emergenza nelle Impostazioni.',
  mapa_off_titulo: 'Mappe offline',
  mapa_off_nota: 'Le zone della mappa che vedi online si salvano da sole. Scarica la tua zona per averla sempre.',
  mapa_off_desc: '⬇ Scarica la mia zona', mapa_off_prog: 'Download… {p}%',
  mapa_off_ok: '✅ La tua zona ora funziona offline', mapa_off_err: 'Impossibile scaricare ora. Riprova più tardi.',
  mapa_off_borrar: 'Elimina mappe salvate', mapa_off_estado: '{n} pezzi di mappa salvati (~{mb} MB)'
});

// --- Guía giro a giro (instrucciones de navegación por voz) ---
Object.assign(I18N.es, {
  g_en: 'En {d}, {inst}',
  g_izq: 'gira a la izquierda', g_der: 'gira a la derecha',
  g_lig_izq: 'gira ligeramente a la izquierda', g_lig_der: 'gira ligeramente a la derecha',
  g_cer_izq: 'gira cerrado a la izquierda', g_cer_der: 'gira cerrado a la derecha',
  g_recto: 'sigue recto', g_uturn: 'da media vuelta',
  g_incorporate: 'incorpórate', g_acceso: 'toma el acceso', g_tomar_salida: 'toma la salida',
  g_rotonda: 'en la rotonda, toma la salida {n}', g_rotonda_salir: 'sal de la rotonda',
  g_destino: 'has llegado a tu destino', g_recalc: 'Recalculando ruta',
  g_m: 'metros', g_km: 'kilómetros', g_ft: 'pies', g_mi: 'millas'
});
Object.assign(I18N.en, {
  g_en: 'In {d}, {inst}',
  g_izq: 'turn left', g_der: 'turn right',
  g_lig_izq: 'turn slightly left', g_lig_der: 'turn slightly right',
  g_cer_izq: 'make a sharp left', g_cer_der: 'make a sharp right',
  g_recto: 'continue straight', g_uturn: 'make a U-turn',
  g_incorporate: 'merge', g_acceso: 'take the ramp', g_tomar_salida: 'take the exit',
  g_rotonda: 'at the roundabout, take exit {n}', g_rotonda_salir: 'exit the roundabout',
  g_destino: 'you have arrived at your destination', g_recalc: 'Rerouting',
  g_m: 'meters', g_km: 'kilometers', g_ft: 'feet', g_mi: 'miles'
});
Object.assign(I18N.de, {
  g_en: 'In {d} {inst}',
  g_izq: 'links abbiegen', g_der: 'rechts abbiegen',
  g_lig_izq: 'leicht links halten', g_lig_der: 'leicht rechts halten',
  g_cer_izq: 'scharf links abbiegen', g_cer_der: 'scharf rechts abbiegen',
  g_recto: 'geradeaus weiterfahren', g_uturn: 'bitte wenden',
  g_incorporate: 'einfädeln', g_acceso: 'die Auffahrt nehmen', g_tomar_salida: 'die Ausfahrt nehmen',
  g_rotonda: 'im Kreisverkehr die Ausfahrt {n} nehmen', g_rotonda_salir: 'den Kreisverkehr verlassen',
  g_destino: 'Sie haben Ihr Ziel erreicht', g_recalc: 'Route wird neu berechnet',
  g_m: 'Metern', g_km: 'Kilometern', g_ft: 'Fuß', g_mi: 'Meilen'
});
Object.assign(I18N.fr, {
  g_en: 'Dans {d}, {inst}',
  g_izq: 'tournez à gauche', g_der: 'tournez à droite',
  g_lig_izq: 'tournez légèrement à gauche', g_lig_der: 'tournez légèrement à droite',
  g_cer_izq: 'tournez fortement à gauche', g_cer_der: 'tournez fortement à droite',
  g_recto: 'continuez tout droit', g_uturn: 'faites demi-tour',
  g_incorporate: 'insérez-vous', g_acceso: 'prenez la bretelle', g_tomar_salida: 'prenez la sortie',
  g_rotonda: 'au rond-point, prenez la sortie {n}', g_rotonda_salir: 'sortez du rond-point',
  g_destino: 'vous êtes arrivé à destination', g_recalc: 'Recalcul de l\'itinéraire',
  g_m: 'mètres', g_km: 'kilomètres', g_ft: 'pieds', g_mi: 'miles'
});
Object.assign(I18N.it, {
  g_en: 'Tra {d}, {inst}',
  g_izq: 'gira a sinistra', g_der: 'gira a destra',
  g_lig_izq: 'gira leggermente a sinistra', g_lig_der: 'gira leggermente a destra',
  g_cer_izq: 'fai una curva stretta a sinistra', g_cer_der: 'fai una curva stretta a destra',
  g_recto: 'prosegui dritto', g_uturn: 'inverti il senso di marcia',
  g_incorporate: 'immettiti', g_acceso: 'prendi la rampa', g_tomar_salida: 'prendi l\'uscita',
  g_rotonda: 'alla rotonda, prendi l\'uscita {n}', g_rotonda_salir: 'esci dalla rotonda',
  g_destino: 'sei arrivato a destinazione', g_recalc: 'Ricalcolo del percorso',
  g_m: 'metri', g_km: 'chilometri', g_ft: 'piedi', g_mi: 'miglia'
});

// --- GPS premium v0.17: inclinación, modo curvas y clima ---
Object.assign(I18N.es, {
  lean: 'inclinación',
  nav_curvas: 'Ruta con curvas',
  nav_curvas_on: '🌀 Modo curvas: buscaré la ruta más divertida',
  nav_curvas_off: 'Modo curvas desactivado: ruta más rápida',
  clima_prob: 'lluvia en las próximas horas: {p}%'
});
Object.assign(I18N.en, {
  lean: 'lean',
  nav_curvas: 'Twisty route',
  nav_curvas_on: '🌀 Twisty mode: I\'ll pick the most fun route',
  nav_curvas_off: 'Twisty mode off: fastest route',
  clima_prob: 'rain in the next few hours: {p}%'
});
Object.assign(I18N.de, {
  lean: 'Schräglage',
  nav_curvas: 'Kurvenreiche Route',
  nav_curvas_on: '🌀 Kurvenmodus: die kurvenreichste Route wird gewählt',
  nav_curvas_off: 'Kurvenmodus aus: schnellste Route',
  clima_prob: 'Regen in den nächsten Stunden: {p}%'
});
Object.assign(I18N.fr, {
  lean: 'inclinaison',
  nav_curvas: 'Itinéraire sinueux',
  nav_curvas_on: '🌀 Mode virages : je choisirai l\'itinéraire le plus sinueux',
  nav_curvas_off: 'Mode virages désactivé : itinéraire le plus rapide',
  clima_prob: 'pluie dans les prochaines heures : {p}%'
});
Object.assign(I18N.it, {
  lean: 'piega',
  nav_curvas: 'Percorso con curve',
  nav_curvas_on: '🌀 Modalità curve: sceglierò il percorso più divertente',
  nav_curvas_off: 'Modalità curve disattivata: percorso più veloce',
  clima_prob: 'pioggia nelle prossime ore: {p}%'
});

// --- Mapa premium v0.18: estilos, marcador, ETA, re-centrar y alerta de velocidad ---
Object.assign(I18N.es, {
  aj_mapa: 'Mapa', mapa_estilo: 'Estilo del mapa',
  estilo_oscuro: 'Oscuro', estilo_dia: 'Día', estilo_clasico: 'Clásico',
  mapa_marcador: 'Tu icono en el mapa',
  mk_auto: 'Emoji de mi moto', mk_flecha: 'Flecha navegador', mk_moto: 'Moto deportiva',
  vel_titulo: 'Alerta de velocidad', vel_activar: 'Avisarme con voz si supero el límite',
  vel_alerta_voz: 'Reduce la velocidad',
  recentrar: 'Re-centrar'
});
Object.assign(I18N.en, {
  aj_mapa: 'Map', mapa_estilo: 'Map style',
  estilo_oscuro: 'Dark', estilo_dia: 'Day', estilo_clasico: 'Classic',
  mapa_marcador: 'Your map icon',
  mk_auto: 'My bike emoji', mk_flecha: 'Navigator arrow', mk_moto: 'Sport bike',
  vel_titulo: 'Speed alert', vel_activar: 'Warn me by voice if I exceed the limit',
  vel_alerta_voz: 'Slow down',
  recentrar: 'Re-center'
});
Object.assign(I18N.de, {
  aj_mapa: 'Karte', mapa_estilo: 'Kartenstil',
  estilo_oscuro: 'Dunkel', estilo_dia: 'Tag', estilo_clasico: 'Klassisch',
  mapa_marcador: 'Dein Symbol auf der Karte',
  mk_auto: 'Emoji meines Motorrads', mk_flecha: 'Navigationspfeil', mk_moto: 'Sportmotorrad',
  vel_titulo: 'Tempowarnung', vel_activar: 'Mit Stimme warnen, wenn ich das Limit überschreite',
  vel_alerta_voz: 'Bitte langsamer fahren',
  recentrar: 'Zentrieren'
});
Object.assign(I18N.fr, {
  aj_mapa: 'Carte', mapa_estilo: 'Style de la carte',
  estilo_oscuro: 'Sombre', estilo_dia: 'Jour', estilo_clasico: 'Classique',
  mapa_marcador: 'Votre icône sur la carte',
  mk_auto: 'Émoji de ma moto', mk_flecha: 'Flèche de navigation', mk_moto: 'Moto sportive',
  vel_titulo: 'Alerte de vitesse', vel_activar: 'M\'avertir par la voix si je dépasse la limite',
  vel_alerta_voz: 'Ralentissez',
  recentrar: 'Recentrer'
});
Object.assign(I18N.it, {
  aj_mapa: 'Mappa', mapa_estilo: 'Stile della mappa',
  estilo_oscuro: 'Scuro', estilo_dia: 'Giorno', estilo_clasico: 'Classico',
  mapa_marcador: 'La tua icona sulla mappa',
  mk_auto: 'Emoji della mia moto', mk_flecha: 'Freccia navigatore', mk_moto: 'Moto sportiva',
  vel_titulo: 'Avviso di velocità', vel_activar: 'Avvisami con la voce se supero il limite',
  vel_alerta_voz: 'Rallenta',
  recentrar: 'Ricentra'
});

// --- v0.19: resumen al terminar + compartir, auto-pausa y lluvia en la ruta ---
Object.assign(I18N.es, {
  pausa: 'En pausa',
  mov: 'en movimiento',
  rm_share: 'Compartir',
  share_copiado: 'Resumen copiado — pégalo donde quieras',
  lluvia_ruta: '🌧️ Lluvia probable en tu ruta ({p}%)'
});
Object.assign(I18N.en, {
  pausa: 'Paused',
  mov: 'moving',
  rm_share: 'Share',
  share_copiado: 'Summary copied — paste it anywhere',
  lluvia_ruta: '🌧️ Rain likely on your route ({p}%)'
});
Object.assign(I18N.de, {
  pausa: 'Pausiert',
  mov: 'in Bewegung',
  rm_share: 'Teilen',
  share_copiado: 'Zusammenfassung kopiert — überall einfügbar',
  lluvia_ruta: '🌧️ Regen auf deiner Route wahrscheinlich ({p} %)'
});
Object.assign(I18N.fr, {
  pausa: 'En pause',
  mov: 'en mouvement',
  rm_share: 'Partager',
  share_copiado: 'Résumé copié — collez-le où vous voulez',
  lluvia_ruta: '🌧️ Pluie probable sur votre itinéraire ({p} %)'
});
Object.assign(I18N.it, {
  pausa: 'In pausa',
  mov: 'in movimento',
  rm_share: 'Condividi',
  share_copiado: 'Riepilogo copiato — incollalo dove vuoi',
  lluvia_ruta: '🌧️ Pioggia probabile sul percorso ({p}%)'
});

// --- Guía de instalación como app (PWA) v0.20 ---
Object.assign(I18N.es, {
  install_titulo: 'Instala KinRoar',
  install_ios_toca: 'Toca',
  install_ios_luego: 'y elige «Añadir a pantalla de inicio»',
  install_android_sub: 'Añádela a tu móvil: pantalla completa y acceso directo.',
  install_boton: 'Instalar',
  install_cerrar: 'Cerrar'
});
Object.assign(I18N.en, {
  install_titulo: 'Install KinRoar',
  install_ios_toca: 'Tap',
  install_ios_luego: 'then choose “Add to Home Screen”',
  install_android_sub: 'Add it to your phone: full screen and quick access.',
  install_boton: 'Install',
  install_cerrar: 'Close'
});
Object.assign(I18N.de, {
  install_titulo: 'KinRoar installieren',
  install_ios_toca: 'Tippe auf',
  install_ios_luego: 'und dann „Zum Home-Bildschirm“',
  install_android_sub: 'Aufs Handy laden: Vollbild und schneller Zugriff.',
  install_boton: 'Installieren',
  install_cerrar: 'Schließen'
});
Object.assign(I18N.fr, {
  install_titulo: 'Installer KinRoar',
  install_ios_toca: 'Touchez',
  install_ios_luego: 'puis « Sur l’écran d’accueil »',
  install_android_sub: 'Ajoutez-la à votre téléphone : plein écran et accès rapide.',
  install_boton: 'Installer',
  install_cerrar: 'Fermer'
});
Object.assign(I18N.it, {
  install_titulo: 'Installa KinRoar',
  install_ios_toca: 'Tocca',
  install_ios_luego: 'e scegli “Aggiungi a Home”',
  install_android_sub: 'Aggiungila al telefono: schermo intero e accesso rapido.',
  install_boton: 'Installa',
  install_cerrar: 'Chiudi'
});

// --- Modo Pista v0.21 ---
Object.assign(I18N.es, {
  pista_btn: 'Modo pista',
  pista_titulo: 'Modo Pista',
  pista_actual: 'vuelta actual',
  pista_vuelta: 'Vuelta',
  pista_ultima: 'última',
  pista_mejor: 'mejor'
});
Object.assign(I18N.en, {
  pista_btn: 'Track mode',
  pista_titulo: 'Track Mode',
  pista_actual: 'current lap',
  pista_vuelta: 'Lap',
  pista_ultima: 'last',
  pista_mejor: 'best'
});
Object.assign(I18N.de, {
  pista_btn: 'Rennmodus',
  pista_titulo: 'Rennmodus',
  pista_actual: 'aktuelle Runde',
  pista_vuelta: 'Runde',
  pista_ultima: 'letzte',
  pista_mejor: 'beste'
});
Object.assign(I18N.fr, {
  pista_btn: 'Mode circuit',
  pista_titulo: 'Mode Circuit',
  pista_actual: 'tour en cours',
  pista_vuelta: 'Tour',
  pista_ultima: 'dernier',
  pista_mejor: 'meilleur'
});
Object.assign(I18N.it, {
  pista_btn: 'Modalità pista',
  pista_titulo: 'Modalità Pista',
  pista_actual: 'giro attuale',
  pista_vuelta: 'Giro',
  pista_ultima: 'ultimo',
  pista_mejor: 'migliore'
});

// --- v0.26: recuperar salida interrumpida + perfil de velocidad ---
Object.assign(I18N.es, {
  rec_pregunta: 'Se cerró la app durante una salida. ¿Quieres guardarla?',
  rec_ok: 'Salida recuperada y guardada',
  rm_perfil: 'Velocidad'
});
Object.assign(I18N.en, {
  rec_pregunta: 'The app closed during a ride. Do you want to save it?',
  rec_ok: 'Ride recovered and saved',
  rm_perfil: 'Speed'
});
Object.assign(I18N.de, {
  rec_pregunta: 'Die App wurde während einer Fahrt geschlossen. Möchtest du sie speichern?',
  rec_ok: 'Fahrt wiederhergestellt und gespeichert',
  rm_perfil: 'Geschwindigkeit'
});
Object.assign(I18N.fr, {
  rec_pregunta: "L'application s'est fermée pendant une sortie. Voulez-vous l'enregistrer ?",
  rec_ok: 'Sortie récupérée et enregistrée',
  rm_perfil: 'Vitesse'
});
Object.assign(I18N.it, {
  rec_pregunta: "L'app si è chiusa durante un'uscita. Vuoi salvarla?",
  rec_ok: 'Uscita recuperata e salvata',
  rm_perfil: 'Velocità'
});

// --- v0.28: GPS nuevo — rutas para moto, carriles, límites y paradas ---
Object.assign(I18N.es, {
  si_ok: 'Sí',
  g_cuarto_mi: "un cuarto de milla", g_media_mi: "media milla",
  g_tres_mi: "tres cuartos de milla",
  nav_calculando: "Buscando la mejor ruta para moto…",
  nav_parada_ph: "¿Qué parada añado?",
  nav_retomar: "Ibas de camino a {n}. ¿Seguimos?",
  r_rapida: "Más rápida",
  r_curvas: "Más curvas",
  r_peaje: "Peaje",
  r_sin_peaje: "Sin peajes",
  r_evitar_peajes: "Sin peajes",
  r_evitar_autop: "Sin autopistas",
  r_parada: "＋ Parada",
  r_pasos: "Ver giros",
  g_salida: "Salida",
  g_luego: "Luego",
  g_sigue: "Sigue por esta vía {d}",
  g_parada: "llegarás a tu parada",
  g_en_parada: "Has llegado a tu parada",
  g_llegaras: "llegarás a tu destino",
  g_mi1: "milla",
  g_km1: "kilómetro",
  brujula: "Girar el mapa / norte arriba",
  ubicar: "Mi posición",
  via_titulo: "Buscar una parada",
  via_error: "No se pudo buscar ahora. Prueba otra vez.",
  estilo_auto: "Automático",
  vel_nota: "Si la vía tiene límite conocido se usa ese (con 5 mph / 8 km/h de margen); si no, el tuyo:"
});
Object.assign(I18N.en, {
  si_ok: 'Yes',
  g_cuarto_mi: "a quarter mile", g_media_mi: "half a mile",
  g_tres_mi: "three quarters of a mile",
  nav_calculando: "Finding the best motorcycle route…",
  nav_parada_ph: "Which stop should I add?",
  nav_retomar: "You were heading to {n}. Continue?",
  r_rapida: "Fastest",
  r_curvas: "Most curves",
  r_peaje: "Tolls",
  r_sin_peaje: "No tolls",
  r_evitar_peajes: "No tolls",
  r_evitar_autop: "No highways",
  r_parada: "＋ Stop",
  r_pasos: "See turns",
  g_salida: "Exit",
  g_luego: "Then",
  g_sigue: "Continue for {d}",
  g_parada: "you will reach your stop",
  g_en_parada: "You have reached your stop",
  g_llegaras: "you will arrive at your destination",
  g_mi1: "mile",
  g_km1: "kilometer",
  brujula: "Rotate map / north up",
  ubicar: "My location",
  via_titulo: "Find a stop",
  via_error: "Search failed. Try again.",
  estilo_auto: "Automatic",
  vel_nota: "If the road has a known limit, that one is used (with 5 mph / 8 km/h of margin); if not, yours:"
});
Object.assign(I18N.de, {
  si_ok: 'Ja',
  g_cuarto_mi: "einer Viertelmeile", g_media_mi: "einer halben Meile",
  g_tres_mi: "einer Dreiviertelmeile",
  nav_calculando: "Beste Motorradroute wird gesucht…",
  nav_parada_ph: "Welchen Stopp hinzufügen?",
  nav_retomar: "Du warst unterwegs nach {n}. Weiterfahren?",
  r_rapida: "Schnellste",
  r_curvas: "Kurvenreichste",
  r_peaje: "Maut",
  r_sin_peaje: "Ohne Maut",
  r_evitar_peajes: "Ohne Maut",
  r_evitar_autop: "Ohne Autobahn",
  r_parada: "＋ Stopp",
  r_pasos: "Abbiegungen",
  g_salida: "Ausfahrt",
  g_luego: "Dann",
  g_sigue: "{d} weiterfahren",
  g_parada: "erreichen Sie Ihren Zwischenstopp",
  g_en_parada: "Sie haben Ihren Zwischenstopp erreicht",
  g_llegaras: "erreichen Sie Ihr Ziel",
  g_mi1: "Meile",
  g_km1: "Kilometer",
  brujula: "Karte drehen / Norden oben",
  ubicar: "Mein Standort",
  via_titulo: "Stopp suchen",
  via_error: "Suche fehlgeschlagen. Versuch es noch einmal.",
  estilo_auto: "Automatisch",
  vel_nota: "Ist das Tempolimit der Straße bekannt, gilt dieses (mit 8 km/h / 5 mph Spielraum), sonst deines:"
});
Object.assign(I18N.fr, {
  si_ok: 'Oui',
  g_cuarto_mi: "un quart de mile", g_media_mi: "un demi-mile",
  g_tres_mi: "trois quarts de mile",
  nav_calculando: "Recherche du meilleur itinéraire moto…",
  nav_parada_ph: "Quelle étape ajouter ?",
  nav_retomar: "Tu allais à {n}. On continue ?",
  r_rapida: "Plus rapide",
  r_curvas: "Plus de virages",
  r_peaje: "Péage",
  r_sin_peaje: "Sans péage",
  r_evitar_peajes: "Sans péage",
  r_evitar_autop: "Sans autoroute",
  r_parada: "＋ Étape",
  r_pasos: "Voir les virages",
  g_salida: "Sortie",
  g_luego: "Puis",
  g_sigue: "Continuez pendant {d}",
  g_parada: "vous arriverez à votre étape",
  g_en_parada: "Vous êtes arrivé à votre étape",
  g_llegaras: "vous arriverez à destination",
  g_mi1: "mile",
  g_km1: "kilomètre",
  brujula: "Tourner la carte / nord en haut",
  ubicar: "Ma position",
  via_titulo: "Chercher une étape",
  via_error: "Recherche impossible. Réessaie.",
  estilo_auto: "Automatique",
  vel_nota: "Si la limite de la route est connue, elle est utilisée (avec 8 km/h / 5 mph de marge) ; sinon la tienne :"
});
Object.assign(I18N.it, {
  si_ok: 'Sì',
  g_cuarto_mi: "un quarto di miglio", g_media_mi: "mezzo miglio",
  g_tres_mi: "tre quarti di miglio",
  nav_calculando: "Cerco il miglior percorso per moto…",
  nav_parada_ph: "Quale tappa aggiungo?",
  nav_retomar: "Stavi andando a {n}. Continuiamo?",
  r_rapida: "Più veloce",
  r_curvas: "Più curve",
  r_peaje: "Pedaggio",
  r_sin_peaje: "Senza pedaggio",
  r_evitar_peajes: "Senza pedaggi",
  r_evitar_autop: "Senza autostrade",
  r_parada: "＋ Tappa",
  r_pasos: "Vedi svolte",
  g_salida: "Uscita",
  g_luego: "Poi",
  g_sigue: "Prosegui per {d}",
  g_parada: "arriverai alla tua tappa",
  g_en_parada: "Sei arrivato alla tua tappa",
  g_llegaras: "arriverai a destinazione",
  g_mi1: "miglio",
  g_km1: "chilometro",
  brujula: "Ruota la mappa / nord in alto",
  ubicar: "La mia posizione",
  via_titulo: "Cerca una tappa",
  via_error: "Ricerca non riuscita. Riprova.",
  estilo_auto: "Automatico",
  vel_nota: "Se il limite della strada è noto si usa quello (con 8 km/h / 5 mph di margine); altrimenti il tuo:"
});

// --- v0.27: buscador con relevancia — tipos de lugar y categorías nuevas ---
Object.assign(I18N.es, {
  tipo_gym: 'Gimnasio', tipo_tienda: 'Centro comercial', tipo_lavado: 'Lavadero', tipo_playa: 'Playa', tipo_parque: 'Parque', tipo_camping: 'Camping', tipo_policia: 'Policía',
  tipo_gas: 'Gasolinera', tipo_food: 'Restaurante', tipo_cafe: 'Cafetería',
  tipo_bar: 'Bar', tipo_hotel: 'Hotel', tipo_parking: 'Aparcamiento',
  tipo_moto: 'Tienda de motos', tipo_taller: 'Taller', tipo_super: 'Supermercado',
  tipo_farm: 'Farmacia', tipo_hosp: 'Hospital', tipo_banco: 'Banco',
  tipo_aseo: 'Aseos', tipo_mirador: 'Mirador', tipo_ver: 'Lugar de interés',
  tipo_aero: 'Aeropuerto', tipo_ciudad: 'Ciudad', tipo_pueblo: 'Pueblo',
  tipo_barrio: 'Barrio', tipo_dir: 'Dirección', tipo_calle: 'Calle',
  tipo_region: 'Región', tipo_pais: 'País', tipo_sitio: 'Sitio',
  nav_chip_hotel: 'Hoteles', nav_chip_taller: 'Talleres',
  nav_chip_super: 'Supermercados', nav_chip_farm: 'Farmacias', nav_chip_banco: 'Cajeros'
});
Object.assign(I18N.en, {
  tipo_gym: 'Gym', tipo_tienda: 'Shopping mall', tipo_lavado: 'Car wash', tipo_playa: 'Beach', tipo_parque: 'Park', tipo_camping: 'Campsite', tipo_policia: 'Police',
  tipo_gas: 'Gas station', tipo_food: 'Restaurant', tipo_cafe: 'Café',
  tipo_bar: 'Bar', tipo_hotel: 'Hotel', tipo_parking: 'Parking',
  tipo_moto: 'Motorcycle shop', tipo_taller: 'Repair shop', tipo_super: 'Supermarket',
  tipo_farm: 'Pharmacy', tipo_hosp: 'Hospital', tipo_banco: 'Bank',
  tipo_aseo: 'Restrooms', tipo_mirador: 'Viewpoint', tipo_ver: 'Attraction',
  tipo_aero: 'Airport', tipo_ciudad: 'City', tipo_pueblo: 'Town',
  tipo_barrio: 'Neighborhood', tipo_dir: 'Address', tipo_calle: 'Street',
  tipo_region: 'Region', tipo_pais: 'Country', tipo_sitio: 'Place',
  nav_chip_hotel: 'Hotels', nav_chip_taller: 'Repair shops',
  nav_chip_super: 'Supermarkets', nav_chip_farm: 'Pharmacies', nav_chip_banco: 'ATMs'
});
Object.assign(I18N.de, {
  tipo_gym: 'Fitnessstudio', tipo_tienda: 'Einkaufszentrum', tipo_lavado: 'Autowäsche', tipo_playa: 'Strand', tipo_parque: 'Park', tipo_camping: 'Campingplatz', tipo_policia: 'Polizei',
  tipo_gas: 'Tankstelle', tipo_food: 'Restaurant', tipo_cafe: 'Café',
  tipo_bar: 'Bar', tipo_hotel: 'Hotel', tipo_parking: 'Parkplatz',
  tipo_moto: 'Motorradladen', tipo_taller: 'Werkstatt', tipo_super: 'Supermarkt',
  tipo_farm: 'Apotheke', tipo_hosp: 'Krankenhaus', tipo_banco: 'Bank',
  tipo_aseo: 'Toiletten', tipo_mirador: 'Aussichtspunkt', tipo_ver: 'Sehenswürdigkeit',
  tipo_aero: 'Flughafen', tipo_ciudad: 'Stadt', tipo_pueblo: 'Ortschaft',
  tipo_barrio: 'Stadtteil', tipo_dir: 'Adresse', tipo_calle: 'Straße',
  tipo_region: 'Region', tipo_pais: 'Land', tipo_sitio: 'Ort',
  nav_chip_hotel: 'Hotels', nav_chip_taller: 'Werkstätten',
  nav_chip_super: 'Supermärkte', nav_chip_farm: 'Apotheken', nav_chip_banco: 'Geldautomaten'
});
Object.assign(I18N.fr, {
  tipo_gym: 'Salle de sport', tipo_tienda: 'Centre commercial', tipo_lavado: 'Lavage auto', tipo_playa: 'Plage', tipo_parque: 'Parc', tipo_camping: 'Camping', tipo_policia: 'Police',
  tipo_gas: 'Station-service', tipo_food: 'Restaurant', tipo_cafe: 'Café',
  tipo_bar: 'Bar', tipo_hotel: 'Hôtel', tipo_parking: 'Parking',
  tipo_moto: 'Magasin de motos', tipo_taller: 'Garage', tipo_super: 'Supermarché',
  tipo_farm: 'Pharmacie', tipo_hosp: 'Hôpital', tipo_banco: 'Banque',
  tipo_aseo: 'Toilettes', tipo_mirador: 'Point de vue', tipo_ver: 'Site touristique',
  tipo_aero: 'Aéroport', tipo_ciudad: 'Ville', tipo_pueblo: 'Village',
  tipo_barrio: 'Quartier', tipo_dir: 'Adresse', tipo_calle: 'Rue',
  tipo_region: 'Région', tipo_pais: 'Pays', tipo_sitio: 'Lieu',
  nav_chip_hotel: 'Hôtels', nav_chip_taller: 'Garages',
  nav_chip_super: 'Supermarchés', nav_chip_farm: 'Pharmacies', nav_chip_banco: 'Distributeurs'
});
Object.assign(I18N.it, {
  tipo_gym: 'Palestra', tipo_tienda: 'Centro commerciale', tipo_lavado: 'Autolavaggio', tipo_playa: 'Spiaggia', tipo_parque: 'Parco', tipo_camping: 'Campeggio', tipo_policia: 'Polizia',
  tipo_gas: 'Distributore', tipo_food: 'Ristorante', tipo_cafe: 'Caffetteria',
  tipo_bar: 'Bar', tipo_hotel: 'Hotel', tipo_parking: 'Parcheggio',
  tipo_moto: 'Negozio di moto', tipo_taller: 'Officina', tipo_super: 'Supermercato',
  tipo_farm: 'Farmacia', tipo_hosp: 'Ospedale', tipo_banco: 'Banca',
  tipo_aseo: 'Servizi igienici', tipo_mirador: 'Punto panoramico', tipo_ver: 'Attrazione',
  tipo_aero: 'Aeroporto', tipo_ciudad: 'Città', tipo_pueblo: 'Paese',
  tipo_barrio: 'Quartiere', tipo_dir: 'Indirizzo', tipo_calle: 'Via',
  tipo_region: 'Regione', tipo_pais: 'Paese', tipo_sitio: 'Luogo',
  nav_chip_hotel: 'Hotel', nav_chip_taller: 'Officine',
  nav_chip_super: 'Supermercati', nav_chip_farm: 'Farmacie', nav_chip_banco: 'Bancomat'
});

// --- Tienda (v0.29): nombre y consejo de cada producto ---
Object.assign(I18N.es, {
  tienda_fijate: "En qué fijarte",
  tienda_ver: "Ver en",
  tienda_foto: "Foto orientativa: el modelo y el precio los ves en la tienda.",
  tienda_sub: "Equipo y piezas, con lo que hay que mirar antes de comprar.",
  tienda_comision: "Si compras desde estos enlaces, podemos ganar una comisión. A ti no te cuesta más.",
  tienda_legal: "Privacidad y comisiones",
  tienda_para: "Piezas buscadas para tu",
  tienda_comprueba: "Comprueba siempre que la pieza le sirve antes de pagar.",
  tienda_pon_moto: "Pon la marca y el modelo en «Mi Moto» y buscaremos piezas para ella.",
  moto_recambio: "Buscar recambio",
  tcat_todo: "Todo",
  tcat_equipo: "Equipo",
  tcat_extras: "Accesorios",
  tcat_taller: "Recambios",
  p_casco: "Casco integral",
  pt_casco: "DOT es lo mínimo legal en EE.UU. Mejor si además lleva ECE 22.06 o Snell. Debe quedar firme sin hacer daño.",
  p_chaqueta: "Chaqueta de verano",
  pt_chaqueta: "De malla para el calor, con protecciones CE en hombros, codos y espalda.",
  p_guantes: "Guantes",
  pt_guantes: "Busca nudillos rígidos, palma reforzada y cierre en la muñeca.",
  p_botas: "Botas",
  pt_botas: "Que cubran y sujeten el tobillo, con suela que no resbale.",
  p_lluvia: "Traje de lluvia",
  pt_lluvia: "Dos piezas y con reflectantes. Una talla más, para ponértelo encima del equipo.",
  p_intercom: "Intercomunicador",
  pt_intercom: "Para oír el GPS sin mirar el móvil. Compara batería y que encaje en tu casco.",
  p_soporte: "Soporte de móvil",
  pt_soporte: "Con amortiguador: la vibración de la moto puede dañar la cámara del teléfono.",
  p_camara: "Cámara de acción",
  pt_camara: "Mira la estabilización y la resistencia al agua antes que los megapíxeles.",
  p_candado: "Candado y alarma",
  pt_candado: "Los de disco con alarma avisan si la mueven. Usa el cable recordatorio.",
  p_neumaticos: "Neumáticos",
  pt_neumaticos: "Copia la medida del lateral del tuyo y mira la fecha de fabricación (DOT).",
  p_pastillas: "Pastillas de freno",
  pt_pastillas: "Pide el tipo que marca tu manual. Delanteras y traseras suelen ser distintas.",
  p_cadena: "Kit de cadena",
  pt_cadena: "Cambia cadena, piñón y corona a la vez. Mira el paso (520, 525, 530) y los eslabones.",
  p_aceite: "Aceite y filtro",
  pt_aceite: "Con embrague en aceite, usa JASO MA o MA2: el de coche puede hacerlo patinar.",
  p_filtroAire: "Filtro de aire",
  pt_filtroAire: "Va por modelo exacto. Cámbialo antes si ruedas con polvo.",
  p_bujias: "Bujías",
  pt_bujias: "Usa la referencia exacta del manual y cuenta cuántas lleva tu motor.",
  p_refrigerante: "Refrigerante",
  pt_refrigerante: "Apto para aluminio y sin silicatos. No abras el radiador en caliente.",
  p_bateria: "Batería",
  pt_bateria: "Comprueba medidas y lado del positivo. Si es de litio, usa cargador para litio."
});
Object.assign(I18N.en, {
  tienda_fijate: "What to look for",
  tienda_ver: "Shop at",
  tienda_foto: "Photo for illustration: models and prices are on the store’s site.",
  tienda_sub: "Gear and parts, with what to check before you buy.",
  tienda_comision: "If you buy through these links we may earn a commission, at no extra cost to you.",
  tienda_legal: "Privacy & commissions",
  tienda_para: "Parts searched for your",
  tienda_comprueba: "Always check the part fits before you pay.",
  tienda_pon_moto: "Add your make and model in \"My Bike\" and we will search parts for it.",
  moto_recambio: "Find a replacement",
  tcat_todo: "All",
  tcat_equipo: "Gear",
  tcat_extras: "Accessories",
  tcat_taller: "Parts",
  p_casco: "Full-face helmet",
  pt_casco: "DOT is the US legal minimum. ECE 22.06 or Snell on top is better. It should be snug, not painful.",
  p_chaqueta: "Summer jacket",
  pt_chaqueta: "Mesh for the heat, with CE armor in shoulders, elbows and back.",
  p_guantes: "Gloves",
  pt_guantes: "Look for hard knuckles, a reinforced palm and a wrist closure.",
  p_botas: "Boots",
  pt_botas: "They should cover and support the ankle, with a non-slip sole.",
  p_lluvia: "Rain suit",
  pt_lluvia: "Two pieces, with reflective details. Size up so it fits over your gear.",
  p_intercom: "Intercom",
  pt_intercom: "Hear your GPS without looking at the phone. Compare battery life and helmet fit.",
  p_soporte: "Phone mount",
  pt_soporte: "Get a vibration dampener: engine vibration can damage your phone camera.",
  p_camara: "Action camera",
  pt_camara: "Check stabilization and water resistance before megapixels.",
  p_candado: "Lock & alarm",
  pt_candado: "Disc locks with an alarm warn you if the bike moves. Use the reminder cable.",
  p_neumaticos: "Tires",
  pt_neumaticos: "Copy the size from your sidewall and check the manufacturing date (DOT).",
  p_pastillas: "Brake pads",
  pt_pastillas: "Get the type your manual lists. Front and rear are usually different.",
  p_cadena: "Chain kit",
  pt_cadena: "Replace chain and both sprockets together. Check pitch (520, 525, 530) and link count.",
  p_aceite: "Oil & filter",
  pt_aceite: "With a wet clutch, use JASO MA or MA2: car oil can make it slip.",
  p_filtroAire: "Air filter",
  pt_filtroAire: "It is model specific. Change it sooner if you ride in dust.",
  p_bujias: "Spark plugs",
  pt_bujias: "Use the exact part number from the manual and count how many you need.",
  p_refrigerante: "Coolant",
  pt_refrigerante: "Aluminum safe and silicate free. Never open a hot radiator.",
  p_bateria: "Battery",
  pt_bateria: "Check size and which side the positive is on. Lithium needs a lithium charger."
});
Object.assign(I18N.de, {
  tienda_fijate: "Worauf du achten solltest",
  tienda_ver: "Ansehen bei",
  tienda_foto: "Beispielfoto: Modelle und Preise siehst du im Shop.",
  tienda_sub: "Ausrüstung und Teile, mit dem, worauf du vor dem Kauf achten solltest.",
  tienda_comision: "Wenn du über diese Links kaufst, erhalten wir eventuell eine Provision. Für dich wird es nicht teurer.",
  tienda_legal: "Datenschutz und Provisionen",
  tienda_para: "Teile gesucht für deine",
  tienda_comprueba: "Prüfe vor dem Bezahlen immer, ob das Teil passt.",
  tienda_pon_moto: "Trage Marke und Modell unter „Mein Motorrad“ ein, dann suchen wir passende Teile.",
  moto_recambio: "Ersatzteil suchen",
  tcat_todo: "Alle",
  tcat_equipo: "Ausrüstung",
  tcat_extras: "Zubehör",
  tcat_taller: "Teile",
  p_casco: "Integralhelm",
  pt_casco: "DOT ist das gesetzliche Minimum in den USA. Besser zusätzlich ECE 22.06 oder Snell. Er soll fest sitzen, ohne zu schmerzen.",
  p_chaqueta: "Sommerjacke",
  pt_chaqueta: "Mesh gegen die Hitze, mit CE-Protektoren an Schultern, Ellbogen und Rücken.",
  p_guantes: "Handschuhe",
  pt_guantes: "Achte auf harte Knöchel, verstärkte Handfläche und Verschluss am Handgelenk.",
  p_botas: "Stiefel",
  pt_botas: "Sie sollen den Knöchel bedecken und stützen, mit rutschfester Sohle.",
  p_lluvia: "Regenkombi",
  pt_lluvia: "Zweiteilig und mit Reflektoren. Eine Nummer größer, damit er über die Ausrüstung passt.",
  p_intercom: "Gegensprechanlage",
  pt_intercom: "Navi hören, ohne aufs Handy zu schauen. Vergleiche Akku und Passform im Helm.",
  p_soporte: "Handyhalterung",
  pt_soporte: "Mit Dämpfer: Motorvibrationen können die Handykamera beschädigen.",
  p_camara: "Actionkamera",
  pt_camara: "Bildstabilisierung und Wasserschutz sind wichtiger als Megapixel.",
  p_candado: "Schloss und Alarm",
  pt_candado: "Bremsscheibenschlösser mit Alarm melden Bewegungen. Nutze das Erinnerungskabel.",
  p_neumaticos: "Reifen",
  pt_neumaticos: "Übernimm die Größe von der Reifenflanke und prüfe das Herstelldatum (DOT).",
  p_pastillas: "Bremsbeläge",
  pt_pastillas: "Nimm den Typ aus dem Handbuch. Vorne und hinten sind meist verschieden.",
  p_cadena: "Kettensatz",
  pt_cadena: "Kette, Ritzel und Kettenrad zusammen tauschen. Achte auf Teilung (520, 525, 530) und Gliederzahl.",
  p_aceite: "Öl und Filter",
  pt_aceite: "Bei Ölbadkupplung JASO MA oder MA2: Mit Autoöl kann sie rutschen.",
  p_filtroAire: "Luftfilter",
  pt_filtroAire: "Hängt vom genauen Modell ab. Bei Staub früher wechseln.",
  p_bujias: "Zündkerzen",
  pt_bujias: "Nimm die genaue Nummer aus dem Handbuch und zähle, wie viele du brauchst.",
  p_refrigerante: "Kühlmittel",
  pt_refrigerante: "Für Aluminium geeignet und silikatfrei. Kühler nie heiß öffnen.",
  p_bateria: "Batterie",
  pt_bateria: "Prüfe Maße und Lage des Pluspols. Lithium braucht ein Lithium-Ladegerät."
});
Object.assign(I18N.fr, {
  tienda_fijate: "Ce qu’il faut vérifier",
  tienda_ver: "Voir sur",
  tienda_foto: "Photo d’illustration : modèles et prix sont affichés chez le vendeur.",
  tienda_sub: "Équipement et pièces, avec ce qu’il faut vérifier avant d’acheter.",
  tienda_comision: "Si vous achetez via ces liens, nous pouvons toucher une commission, sans surcoût pour vous.",
  tienda_legal: "Confidentialité et commissions",
  tienda_para: "Pièces recherchées pour votre",
  tienda_comprueba: "Vérifiez toujours la compatibilité avant de payer.",
  tienda_pon_moto: "Indiquez la marque et le modèle dans « Ma moto » et nous chercherons ses pièces.",
  moto_recambio: "Chercher la pièce",
  tcat_todo: "Tout",
  tcat_equipo: "Équipement",
  tcat_extras: "Accessoires",
  tcat_taller: "Pièces",
  p_casco: "Casque intégral",
  pt_casco: "DOT est le minimum légal aux États-Unis. Mieux avec ECE 22.06 ou Snell en plus. Il doit être ajusté sans faire mal.",
  p_chaqueta: "Blouson d’été",
  pt_chaqueta: "En mesh pour la chaleur, avec protections CE aux épaules, aux coudes et au dos.",
  p_guantes: "Gants",
  pt_guantes: "Cherchez des coques rigides, une paume renforcée et un serrage au poignet.",
  p_botas: "Bottes",
  pt_botas: "Elles doivent couvrir et maintenir la cheville, avec une semelle antidérapante.",
  p_lluvia: "Combinaison de pluie",
  pt_lluvia: "Deux pièces, avec réfléchissants. Une taille au-dessus pour passer sur l’équipement.",
  p_intercom: "Intercom",
  pt_intercom: "Pour entendre le GPS sans regarder le téléphone. Comparez l’autonomie et le montage.",
  p_soporte: "Support de téléphone",
  pt_soporte: "Avec amortisseur : les vibrations peuvent abîmer l’appareil photo du téléphone.",
  p_camara: "Caméra d’action",
  pt_camara: "Regardez la stabilisation et l’étanchéité avant les mégapixels.",
  p_candado: "Antivol et alarme",
  pt_candado: "Les bloque-disques avec alarme signalent tout mouvement. Utilisez le câble de rappel.",
  p_neumaticos: "Pneus",
  pt_neumaticos: "Recopiez la taille du flanc et vérifiez la date de fabrication (DOT).",
  p_pastillas: "Plaquettes de frein",
  pt_pastillas: "Prenez le type indiqué au manuel. L’avant et l’arrière sont souvent différents.",
  p_cadena: "Kit chaîne",
  pt_cadena: "Changez chaîne, pignon et couronne ensemble. Vérifiez le pas (520, 525, 530) et les maillons.",
  p_aceite: "Huile et filtre",
  pt_aceite: "Avec un embrayage à bain d’huile, prenez JASO MA ou MA2 : l’huile auto peut le faire patiner.",
  p_filtroAire: "Filtre à air",
  pt_filtroAire: "Il dépend du modèle exact. Changez-le plus tôt si vous roulez dans la poussière.",
  p_bujias: "Bougies",
  pt_bujias: "Prenez la référence exacte du manuel et comptez combien il en faut.",
  p_refrigerante: "Liquide de refroidissement",
  pt_refrigerante: "Compatible aluminium et sans silicates. N’ouvrez jamais un radiateur chaud.",
  p_bateria: "Batterie",
  pt_bateria: "Vérifiez les dimensions et le côté du plus. Le lithium demande un chargeur lithium."
});
Object.assign(I18N.it, {
  tienda_fijate: "A cosa fare attenzione",
  tienda_ver: "Vedi su",
  tienda_foto: "Foto indicativa: modelli e prezzi li trovi nel negozio.",
  tienda_sub: "Equipaggiamento e ricambi, con cosa controllare prima di comprare.",
  tienda_comision: "Se acquisti da questi link potremmo ricevere una commissione, senza costi in più per te.",
  tienda_legal: "Privacy e commissioni",
  tienda_para: "Ricambi cercati per la tua",
  tienda_comprueba: "Controlla sempre che il pezzo sia compatibile prima di pagare.",
  tienda_pon_moto: "Inserisci marca e modello in «La mia moto» e cercheremo i suoi ricambi.",
  moto_recambio: "Cerca ricambio",
  tcat_todo: "Tutto",
  tcat_equipo: "Equipaggiamento",
  tcat_extras: "Accessori",
  tcat_taller: "Ricambi",
  p_casco: "Casco integrale",
  pt_casco: "DOT è il minimo legale negli USA. Meglio se ha anche ECE 22.06 o Snell. Deve essere aderente senza fare male.",
  p_chaqueta: "Giacca estiva",
  pt_chaqueta: "In mesh per il caldo, con protezioni CE su spalle, gomiti e schiena.",
  p_guantes: "Guanti",
  pt_guantes: "Cerca nocche rigide, palmo rinforzato e chiusura al polso.",
  p_botas: "Stivali",
  pt_botas: "Devono coprire e sostenere la caviglia, con suola antiscivolo.",
  p_lluvia: "Tuta antipioggia",
  pt_lluvia: "Due pezzi, con inserti riflettenti. Una taglia in più, per indossarla sopra.",
  p_intercom: "Interfono",
  pt_intercom: "Per sentire il GPS senza guardare il telefono. Confronta batteria e montaggio sul casco.",
  p_soporte: "Supporto per telefono",
  pt_soporte: "Con smorzatore: le vibrazioni possono danneggiare la fotocamera del telefono.",
  p_camara: "Action cam",
  pt_camara: "Guarda stabilizzazione e impermeabilità prima dei megapixel.",
  p_candado: "Bloccadisco e allarme",
  pt_candado: "I bloccadisco con allarme avvisano se la moto si muove. Usa il cavo promemoria.",
  p_neumaticos: "Pneumatici",
  pt_neumaticos: "Copia la misura dal fianco e controlla la data di produzione (DOT).",
  p_pastillas: "Pastiglie freno",
  pt_pastillas: "Prendi il tipo indicato nel manuale. Anteriori e posteriori sono spesso diverse.",
  p_cadena: "Kit catena",
  pt_cadena: "Cambia catena, pignone e corona insieme. Controlla passo (520, 525, 530) e maglie.",
  p_aceite: "Olio e filtro",
  pt_aceite: "Con frizione a bagno d’olio usa JASO MA o MA2: quello per auto può farla slittare.",
  p_filtroAire: "Filtro aria",
  pt_filtroAire: "Dipende dal modello esatto. Cambialo prima se guidi nella polvere.",
  p_bujias: "Candele",
  pt_bujias: "Usa il codice esatto del manuale e conta quante ne servono.",
  p_refrigerante: "Refrigerante",
  pt_refrigerante: "Adatto all’alluminio e senza silicati. Mai aprire il radiatore caldo.",
  p_bateria: "Batteria",
  pt_bateria: "Controlla misure e lato del positivo. Il litio richiede un caricatore per litio."
});

Object.assign(I18N.es, { premium_demo: "🎉 Premium activado (modo demo).", foto_grande: "No se pudo guardar: la foto es demasiado grande." });
Object.assign(I18N.en, { premium_demo: "🎉 Premium unlocked (demo mode).", foto_grande: "Could not save: the photo is too large." });
Object.assign(I18N.de, { premium_demo: "🎉 Premium aktiviert (Demomodus).", foto_grande: "Speichern nicht möglich: Das Foto ist zu groß." });
Object.assign(I18N.fr, { premium_demo: "🎉 Premium activé (mode démo).", foto_grande: "Enregistrement impossible : la photo est trop lourde." });
Object.assign(I18N.it, { premium_demo: "🎉 Premium attivato (modalità demo).", foto_grande: "Impossibile salvare: la foto è troppo grande." });

const NOMBRES_IDIOMA = { es: 'Español', en: 'English', de: 'Deutsch', fr: 'Français', it: 'Italiano' };

const i18n = {
  lang: 'en',

  init() {
    const guardado = localStorage.getItem('msp_idioma');
    const nav = (navigator.language || 'en').slice(0, 2);
    this.lang = guardado || (CONFIG.IDIOMAS.includes(nav) ? nav : CONFIG.IDIOMA_POR_DEFECTO);
    document.documentElement.lang = this.lang;
  },

  set(lang) {
    if (!I18N[lang]) return;
    this.lang = lang;
    localStorage.setItem('msp_idioma', lang);
    document.documentElement.lang = lang;
    this.aplicar();
  },

  t(clave) {
    return (I18N[this.lang] && I18N[this.lang][clave]) || I18N.en[clave] || clave;
  },

  // Sustituye el texto de todo elemento con data-i18n="clave"
  aplicar() {
    const cod = document.getElementById('lang-cod');
    if (cod) cod.textContent = this.lang.toUpperCase();
    document.querySelectorAll('[data-i18n]').forEach(el => {
      el.textContent = this.t(el.dataset.i18n);
    });
    // También los títulos (texto al mantener pulsado / pasar el ratón)
    document.querySelectorAll('[data-i18n-title]').forEach(el => {
      el.title = this.t(el.dataset.i18nTitle);
    });
    document.dispatchEvent(new Event('idioma-cambiado'));
  }
};
