import AVFoundation
import Capacitor
import CoreLocation
import GoogleMaps
import GoogleNavigation
import UIKit

/// Navegación giro a giro de Google dentro de KinRoar (iPhone).
/// Mismo contrato que NavegacionPlugin.java: ver ahí los métodos, eventos y
/// códigos de error. El mapa va ENCIMA de la web para que el SOS siga activo.
@objc(NavegacionPlugin)
public class NavegacionPlugin: CAPPlugin, CAPBridgedPlugin, CLLocationManagerDelegate, GMSNavigatorListener {
    public let identifier = "NavegacionPlugin"
    public let jsName = "Navegacion"
    public let pluginMethods: [CAPPluginMethod] = [
        CAPPluginMethod(name: "iniciar", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "parar", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "ubicar", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "dejarUbicar", returnType: CAPPluginReturnPromise)
    ]

    private let ubicacion = CLLocationManager()
    private var siguiendo = false             // la web quiere la posición (js/ubicacion.js)
    private var pendiente: CAPPluginCall?     // esperando el permiso de ubicación
    private var ocupado = false
    private var claveLista = false
    private var capa: UIView?
    private var mapa: GMSMapView?
    private var botonVoz: UIButton?
    private var conVoz = true
    private var ultimoAviso = Date.distantPast

    override public func load() {
        ubicacion.delegate = self
        ubicacion.desiredAccuracy = kCLLocationAccuracyBestForNavigation
        ubicacion.activityType = .automotiveNavigation
        ubicacion.pausesLocationUpdatesAutomatically = false
    }

    // MARK: - Métodos que llama la web

    @objc func iniciar(_ call: CAPPluginCall) {
        guard call.getDouble("lat") != nil, call.getDouble("lng") != nil else {
            call.reject("Falta el destino", "OTRO")
            return
        }
        DispatchQueue.main.async {
            if self.ocupado { return call.reject("Ya se está calculando una ruta", "OCUPADO") }
            self.ocupado = true
            if self.ubicacion.authorizationStatus == .notDetermined {
                self.pendiente = call
                self.ubicacion.requestWhenInUseAuthorization()
            } else {
                self.trasPermiso(call)
            }
        }
    }

    @objc func parar(_ call: CAPPluginCall) {
        DispatchQueue.main.async {
            self.cerrar()
            call.resolve()
        }
    }

    // MARK: - Posición para la web

    @objc func ubicar(_ call: CAPPluginCall) {
        let fondo = call.getBool("fondo") ?? false
        DispatchQueue.main.async {
            self.siguiendo = true
            self.ubicacion.allowsBackgroundLocationUpdates = fondo
            self.seguir()
            call.resolve()
        }
    }

    @objc func dejarUbicar(_ call: CAPPluginCall) {
        DispatchQueue.main.async {
            self.siguiendo = false
            self.ubicacion.allowsBackgroundLocationUpdates = false
            self.ubicacion.stopUpdatingLocation()
            call.resolve()
        }
    }

    private func seguir() {
        guard siguiendo else { return }
        switch ubicacion.authorizationStatus {
        case .notDetermined: ubicacion.requestWhenInUseAuthorization()
        case .authorizedWhenInUse, .authorizedAlways: ubicacion.startUpdatingLocation()
        default: notifyListeners("posicionError", data: ["code": 1])
        }
    }

    public func locationManager(_ manager: CLLocationManager, didUpdateLocations locations: [CLLocation]) {
        guard siguiendo, let p = locations.last, p.horizontalAccuracy >= 0 else { return }
        var d: [String: Any] = [
            "lat": p.coordinate.latitude, "lng": p.coordinate.longitude,
            "precision": p.horizontalAccuracy, "hora": p.timestamp.timeIntervalSince1970 * 1000
        ]
        // Negativo significa "no se sabe"
        if p.verticalAccuracy > 0 { d["altitud"] = p.altitude; d["precisionAltitud"] = p.verticalAccuracy }
        if p.speed >= 0 { d["velocidad"] = p.speed }
        if p.course >= 0 { d["rumbo"] = p.course }
        notifyListeners("posicion", data: d)
    }

    public func locationManager(_ manager: CLLocationManager, didFailWithError error: Error) {
        let codigo = (error as? CLError)?.code
        if codigo == .locationUnknown { return }          // aún buscando satélites
        notifyListeners("posicionError", data: ["code": codigo == .denied ? 1 : 2])
    }

    public func locationManagerDidChangeAuthorization(_ manager: CLLocationManager) {
        if manager.authorizationStatus != .notDetermined { seguir() }
        guard let call = pendiente, manager.authorizationStatus != .notDetermined else { return }
        pendiente = nil
        trasPermiso(call)
    }

    private func trasPermiso(_ call: CAPPluginCall) {
        // Con ubicación solo "aproximada" no se puede guiar: hace falta la precisa
        let permitido = [.authorizedWhenInUse, .authorizedAlways].contains(ubicacion.authorizationStatus)
        guard permitido, ubicacion.accuracyAuthorization == .fullAccuracy else { return fallar(call, "PERMISO") }

        if !claveLista {
            guard let clave = Bundle.main.object(forInfoDictionaryKey: "KinRoarGoogleKey") as? String, !clave.isEmpty else {
                return fallar(call, "CLAVE")
            }
            claveLista = GMSServices.provideAPIKey(clave)
            if !claveLista { return fallar(call, "CLAVE") }
        }
        // Google obliga a enseñar sus condiciones una vez antes de navegar
        let opciones = GMSNavigationTermsAndConditionsOptions(companyName: "KinRoar")
        GMSNavigationServices.showTermsAndConditionsDialogIfNeeded(with: opciones) { acepta in
            DispatchQueue.main.async {
                if acepta { self.calcular(call) } else { self.fallar(call, "TERMINOS") }
            }
        }
    }

    // MARK: - Google

    private func calcular(_ call: CAPPluginCall) {
        guard mostrar(call), let mapa = mapa, let guia = mapa.navigator, let destino = destino(call) else {
            quitarVista()
            return fallar(call, "OTRO")
        }
        guia.add(self)
        guia.avoidsTolls = call.getBool("sinPeajes") ?? false
        guia.avoidsHighways = call.getBool("sinAutopistas") ?? false
        guia.stopGuidanceAtArrival = true
        guia.sendsBackgroundNotifications = true
        mapa.travelMode = .driving            // en EE. UU. Google no tiene rutas de dos ruedas
        mapa.roadSnappedLocationProvider?.allowsBackgroundLocationUpdates = true
        ponerVoz()

        guia.setDestinations([destino], callback: { estado in
            DispatchQueue.main.async {
                // Si pulsó "terminar" mientras calculaba, no empezar a guiar
                guard self.mapa === mapa else { return self.fallar(call, "OTRO") }
                if estado == .OK {
                    self.ocupado = false
                    guia.isGuidanceActive = true
                    mapa.cameraMode = .following
                    return call.resolve()
                }
                self.quitarVista()
                switch estado {
                case .networkError: self.fallar(call, "RED")
                case .noRouteFound, .waypointError: self.fallar(call, "SIN_RUTA")
                case .locationUnavailable: self.fallar(call, "SIN_GPS")
                case .quotaExceeded: self.fallar(call, "CUPO")
                case .apiKeyNotAuthorized: self.fallar(call, "CLAVE")
                default: self.fallar(call, "OTRO")
                }
            }
        })
    }

    // Con el identificador del sitio, Google sabe por qué lado se entra.
    // Si el usuario movió el pin, manda el punto que puso.
    private func destino(_ call: CAPPluginCall) -> GMSNavigationWaypoint? {
        let titulo = call.getString("titulo") ?? ""
        if let id = call.getString("placeId"), !id.isEmpty, let w = GMSNavigationWaypoint(placeID: id, title: titulo) { return w }
        let punto = CLLocationCoordinate2D(latitude: call.getDouble("lat") ?? 0, longitude: call.getDouble("lng") ?? 0)
        return GMSNavigationWaypoint(location: punto, title: titulo)
    }

    private func fallar(_ call: CAPPluginCall, _ codigo: String) {
        ocupado = false
        call.reject("Navegación: " + codigo, codigo)
    }

    private func ponerVoz() {
        mapa?.navigator?.voiceGuidance = conVoz ? .alertsAndGuidance : .silent
        botonVoz?.setTitle(conVoz ? "🔊" : "🔇", for: .normal)
    }

    public func navigator(_ navigator: GMSNavigator, didArriveAt waypoint: GMSNavigationWaypoint) {
        notifyListeners("llegada", data: [:])
    }

    public func navigator(_ navigator: GMSNavigator, didUpdateRemainingTime time: TimeInterval) {
        guard Date().timeIntervalSince(ultimoAviso) > 15 else { return }
        ultimoAviso = Date()
        notifyListeners("resto", data: ["metros": Int(navigator.distanceToNextDestination), "segundos": Int(time)])
    }

    // MARK: - Pantalla

    private func mostrar(_ call: CAPPluginCall) -> Bool {
        guard capa == nil, let ventana = bridge?.viewController?.view.window else { return false }
        let textos = call.getObject("textos") ?? [:]

        let fondo = UIView()
        fondo.backgroundColor = UIColor(red: 9 / 255, green: 11 / 255, blue: 17 / 255, alpha: 1)
        fondo.translatesAutoresizingMaskIntoConstraints = false
        ventana.addSubview(fondo)

        let m = GMSMapView()
        m.translatesAutoresizingMaskIntoConstraints = false
        m.isNavigationEnabled = true
        guard m.navigator != nil else {        // condiciones sin aceptar o clave sin permiso
            fondo.removeFromSuperview()
            return false
        }
        m.mapType = (call.getBool("satelite") ?? false) ? .hybrid : .normal
        m.settings.compassButton = true
        m.shouldDisplaySpeedLimit = true
        m.shouldDisplaySpeedometer = true

        // Botones grandes: se usan con guantes
        let voz = boton("🔊", UIColor(red: 29 / 255, green: 36 / 255, blue: 51 / 255, alpha: 1), #selector(cambiarVoz))
        voz.accessibilityLabel = textos["voz"] as? String ?? "Voice"
        let fin = boton(textos["terminar"] as? String ?? "End navigation",
                        UIColor(red: 200 / 255, green: 40 / 255, blue: 62 / 255, alpha: 1), #selector(terminar))
        let barra = UIStackView(arrangedSubviews: [voz, fin])
        barra.spacing = 10
        barra.translatesAutoresizingMaskIntoConstraints = false
        fondo.addSubview(m)
        fondo.addSubview(barra)

        let zona = fondo.safeAreaLayoutGuide
        NSLayoutConstraint.activate([
            fondo.topAnchor.constraint(equalTo: ventana.topAnchor),
            fondo.bottomAnchor.constraint(equalTo: ventana.bottomAnchor),
            fondo.leadingAnchor.constraint(equalTo: ventana.leadingAnchor),
            fondo.trailingAnchor.constraint(equalTo: ventana.trailingAnchor),
            m.topAnchor.constraint(equalTo: fondo.topAnchor),
            m.leadingAnchor.constraint(equalTo: fondo.leadingAnchor),
            m.trailingAnchor.constraint(equalTo: fondo.trailingAnchor),
            m.bottomAnchor.constraint(equalTo: barra.topAnchor, constant: -10),
            barra.leadingAnchor.constraint(equalTo: zona.leadingAnchor, constant: 12),
            barra.trailingAnchor.constraint(equalTo: zona.trailingAnchor, constant: -12),
            barra.bottomAnchor.constraint(equalTo: zona.bottomAnchor, constant: -10),
            barra.heightAnchor.constraint(equalToConstant: 60),
            voz.widthAnchor.constraint(equalToConstant: 72)
        ])
        capa = fondo
        mapa = m
        botonVoz = voz
        UIApplication.shared.isIdleTimerDisabled = true     // pantalla encendida mientras guía
        return true
    }

    private func boton(_ texto: String, _ color: UIColor, _ accion: Selector) -> UIButton {
        let b = UIButton(type: .system)
        b.setTitle(texto, for: .normal)
        b.setTitleColor(.white, for: .normal)
        b.titleLabel?.font = .systemFont(ofSize: 18, weight: .bold)
        b.titleLabel?.adjustsFontSizeToFitWidth = true
        b.backgroundColor = color
        b.layer.cornerRadius = 16
        b.addTarget(self, action: accion, for: .touchUpInside)
        return b
    }

    @objc private func cambiarVoz() {
        conVoz.toggle()
        ponerVoz()
    }

    @objc private func terminar() { cerrar() }

    private func quitarVista() {
        guard capa != nil else { return }
        if let guia = mapa?.navigator {
            guia.isGuidanceActive = false
            guia.clearDestinations()
            _ = guia.remove(self)
        }
        mapa?.roadSnappedLocationProvider?.allowsBackgroundLocationUpdates = false
        mapa?.isNavigationEnabled = false
        capa?.removeFromSuperview()
        capa = nil
        mapa = nil
        botonVoz = nil
        UIApplication.shared.isIdleTimerDisabled = false
    }

    private func cerrar() {
        guard capa != nil else { return }
        quitarVista()
        notifyListeners("cerrada", data: [:])
    }
}
