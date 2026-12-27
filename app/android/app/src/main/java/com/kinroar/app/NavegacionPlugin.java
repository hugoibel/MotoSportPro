package com.kinroar.app;

import android.Manifest;
import android.app.Activity;
import android.content.pm.PackageManager;
import android.graphics.Color;
import android.graphics.drawable.GradientDrawable;
import android.os.Bundle;
import android.view.Gravity;
import android.view.View;
import android.view.ViewGroup;
import android.view.WindowManager;
import android.widget.Button;
import android.widget.LinearLayout;
import androidx.activity.OnBackPressedCallback;
import androidx.core.content.ContextCompat;
import androidx.core.graphics.Insets;
import androidx.core.view.ViewCompat;
import androidx.core.view.WindowInsetsCompat;
import com.getcapacitor.JSObject;
import com.getcapacitor.PermissionState;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import com.getcapacitor.annotation.Permission;
import com.getcapacitor.annotation.PermissionCallback;
import com.google.android.gms.maps.GoogleMap;
import com.google.android.libraries.navigation.NavigationApi;
import com.google.android.libraries.navigation.NavigationView;
import com.google.android.libraries.navigation.Navigator;
import com.google.android.libraries.navigation.RoutingOptions;
import com.google.android.libraries.navigation.Waypoint;

/**
 * Navegación giro a giro de Google dentro de KinRoar.
 *
 * El mapa se pone ENCIMA de la web, en la misma pantalla: así la web sigue
 * viva por debajo y la detección de caídas (SOS) y la grabación no se paran.
 *
 * JS:  iniciar({lat, lng, titulo, placeId?, satelite?, sinPeajes?, sinAutopistas?, textos:{terminar}})
 *      parar()
 * Eventos: "llegada", "cerrada", "resto" {metros, segundos}
 * Errores (code): PERMISO, TERMINOS, CLAVE, RED, SIN_RUTA, SIN_GPS, CUPO, OCUPADO, OTRO
 */
@CapacitorPlugin(
    name = "Navegacion",
    permissions = {
        @Permission(alias = "ubicacion", strings = { Manifest.permission.ACCESS_FINE_LOCATION, Manifest.permission.ACCESS_COARSE_LOCATION })
    }
)
public class NavegacionPlugin extends Plugin {

    private Navigator navigator;
    private LinearLayout capa;
    private NavigationView vista;
    private OnBackPressedCallback atras;
    private boolean ocupado = false;
    private boolean conVoz = true;

    private final Navigator.ArrivalListener alLlegar = e -> {
        if (e.isFinalDestination()) notifyListeners("llegada", new JSObject());
    };
    private final Navigator.RemainingTimeOrDistanceChangedListener alAvanzar = () -> {
        if (navigator == null || navigator.getCurrentTimeAndDistance() == null) return;
        JSObject d = new JSObject();
        d.put("metros", navigator.getCurrentTimeAndDistance().getMeters());
        d.put("segundos", navigator.getCurrentTimeAndDistance().getSeconds());
        notifyListeners("resto", d);
    };

    // ---------- Métodos que llama la web ----------

    @PluginMethod
    public void iniciar(PluginCall call) {
        if (call.getDouble("lat") == null || call.getDouble("lng") == null) {
            call.reject("Falta el destino", "OTRO");
            return;
        }
        if (getPermissionState("ubicacion") != PermissionState.GRANTED) {
            requestPermissionForAlias("ubicacion", call, "trasPermiso");
            return;
        }
        getActivity().runOnUiThread(() -> preparar(call));
    }

    @PermissionCallback
    private void trasPermiso(PluginCall call) {
        // Con ubicación solo "aproximada" no se puede guiar: hace falta la precisa
        boolean precisa = ContextCompat.checkSelfPermission(getContext(), Manifest.permission.ACCESS_FINE_LOCATION)
            == PackageManager.PERMISSION_GRANTED;
        if (!precisa) call.reject("Sin permiso de ubicación precisa", "PERMISO");
        else getActivity().runOnUiThread(() -> preparar(call));
    }

    @PluginMethod
    public void parar(PluginCall call) {
        getActivity().runOnUiThread(() -> {
            cerrar();
            call.resolve();
        });
    }

    // ---------- Google ----------

    private void preparar(PluginCall call) {
        if (ocupado) {
            call.reject("Ya se está calculando una ruta", "OCUPADO");
            return;
        }
        ocupado = true;
        Activity a = getActivity();
        if (NavigationApi.areTermsAccepted(a.getApplication())) {
            pedirNavegador(call);
            return;
        }
        // Google obliga a enseñar sus condiciones una vez antes de navegar
        NavigationApi.showTermsAndConditionsDialog(a, "KinRoar", acepta -> {
            if (acepta) pedirNavegador(call);
            else fallar(call, "TERMINOS");
        });
    }

    private void pedirNavegador(PluginCall call) {
        if (navigator != null) {
            calcular(call);
            return;
        }
        NavigationApi.getNavigator(getActivity(), new NavigationApi.NavigatorListener() {
            @Override
            public void onNavigatorReady(Navigator n) {
                navigator = n;
                // Si cierran la app deslizándola, que no siga hablando sola
                n.setTaskRemovedBehavior(Navigator.TaskRemovedBehavior.QUIT_SERVICE);
                n.addArrivalListener(alLlegar);
                n.addRemainingTimeOrDistanceChangedListener(15, 100, alAvanzar);
                calcular(call);
            }

            @Override
            public void onError(int codigo) {
                switch (codigo) {
                    case NavigationApi.ErrorCode.NOT_AUTHORIZED: fallar(call, "CLAVE"); break;
                    case NavigationApi.ErrorCode.TERMS_NOT_ACCEPTED: fallar(call, "TERMINOS"); break;
                    case NavigationApi.ErrorCode.NETWORK_ERROR: fallar(call, "RED"); break;
                    case NavigationApi.ErrorCode.LOCATION_PERMISSION_MISSING: fallar(call, "PERMISO"); break;
                    default: fallar(call, "OTRO");
                }
            }
        });
    }

    private void calcular(PluginCall call) {
        RoutingOptions op = new RoutingOptions()
            // En EE. UU. Google no tiene rutas de dos ruedas: se guía como un coche
            .travelMode(RoutingOptions.TravelMode.DRIVING)
            .avoidTolls(Boolean.TRUE.equals(call.getBoolean("sinPeajes", false)))
            .avoidHighways(Boolean.TRUE.equals(call.getBoolean("sinAutopistas", false)));
        mostrar(call);
        navigator.setDestination(destino(call), op).setOnResultListener(estado -> getActivity().runOnUiThread(() -> {
            if (estado == Navigator.RouteStatus.OK) {
                ocupado = false;
                ponerVoz();
                navigator.startGuidance();
                call.resolve();
                return;
            }
            quitarVista();
            switch (estado) {
                case NETWORK_ERROR: fallar(call, "RED"); break;
                case LOCATION_DISABLED: case LOCATION_UNKNOWN: fallar(call, "SIN_GPS"); break;
                case QUOTA_CHECK_FAILED: fallar(call, "CUPO"); break;
                case NO_ROUTE_FOUND: case WAYPOINT_ERROR: fallar(call, "SIN_RUTA"); break;
                default: fallar(call, "OTRO");
            }
        }));
    }

    // Con el identificador del sitio, Google sabe por qué lado se entra.
    // Si el usuario movió el pin, manda el punto que puso.
    private Waypoint destino(PluginCall call) {
        String titulo = call.getString("titulo", "");
        String id = call.getString("placeId");
        if (id != null && !id.isEmpty()) {
            try {
                return Waypoint.builder().setPlaceIdString(id).setTitle(titulo).build();
            } catch (Waypoint.UnsupportedPlaceIdException e) { /* se usa el punto */ }
        }
        return Waypoint.builder().setLatLng(call.getDouble("lat"), call.getDouble("lng")).setTitle(titulo).build();
    }

    private void fallar(PluginCall call, String codigo) {
        ocupado = false;
        call.reject("Navegación: " + codigo, codigo);
    }

    private void ponerVoz() {
        navigator.setAudioGuidance(conVoz ? Navigator.AudioGuidance.VOICE_ALERTS_AND_GUIDANCE : Navigator.AudioGuidance.SILENT);
    }

    // ---------- Pantalla ----------

    private void mostrar(PluginCall call) {
        if (capa != null) return;
        Activity a = getActivity();
        JSObject textos = call.getObject("textos", new JSObject());

        capa = new LinearLayout(a);
        capa.setOrientation(LinearLayout.VERTICAL);
        capa.setBackgroundColor(Color.rgb(9, 11, 17));
        capa.setClickable(true);          // que los toques no lleguen a la web de debajo

        vista = new NavigationView(a);
        vista.onCreate(new Bundle());
        capa.addView(vista, new LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, 0, 1));
        vista.setSpeedometerEnabled(true);
        vista.setSpeedLimitIconEnabled(true);
        boolean satelite = Boolean.TRUE.equals(call.getBoolean("satelite", false));
        vista.getMapAsync(m -> {
            m.setMapType(satelite ? GoogleMap.MAP_TYPE_HYBRID : GoogleMap.MAP_TYPE_NORMAL);
            if (ContextCompat.checkSelfPermission(a, Manifest.permission.ACCESS_FINE_LOCATION) == PackageManager.PERMISSION_GRANTED) {
                m.followMyLocation(GoogleMap.CameraPerspective.TILTED);
            }
        });

        // Botones grandes: se usan con guantes
        LinearLayout barra = new LinearLayout(a);
        int hueco = dp(10);
        barra.setPadding(hueco, hueco, hueco, hueco);
        Button voz = boton("🔊", Color.rgb(29, 36, 51));
        voz.setContentDescription(textos.getString("voz", "Voice"));
        voz.setOnClickListener(v -> {
            conVoz = !conVoz;
            voz.setText(conVoz ? "🔊" : "🔇");
            if (navigator != null) ponerVoz();
        });
        voz.setText(conVoz ? "🔊" : "🔇");
        Button fin = boton(textos.getString("terminar", "End navigation"), Color.rgb(200, 40, 62));
        fin.setOnClickListener(v -> cerrar());
        LinearLayout.LayoutParams pv = new LinearLayout.LayoutParams(dp(72), dp(60));
        pv.setMarginEnd(hueco);
        barra.addView(voz, pv);
        barra.addView(fin, new LinearLayout.LayoutParams(0, dp(60), 1));
        capa.addView(barra);

        // No quedar debajo de la cámara ni de la barra de gestos
        ViewCompat.setOnApplyWindowInsetsListener(capa, (v, in) -> {
            Insets b = in.getInsets(WindowInsetsCompat.Type.systemBars() | WindowInsetsCompat.Type.displayCutout());
            v.setPadding(b.left, b.top, b.right, b.bottom);
            return WindowInsetsCompat.CONSUMED;
        });

        a.addContentView(capa, new ViewGroup.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT));
        ViewCompat.requestApplyInsets(capa);
        vista.onStart();
        vista.onResume();
        a.getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);

        // Botón atrás: no corta la guía por accidente, solo minimiza la app
        atras = new OnBackPressedCallback(true) {
            @Override
            public void handleOnBackPressed() { a.moveTaskToBack(true); }
        };
        getActivity().getOnBackPressedDispatcher().addCallback(getActivity(), atras);
    }

    private Button boton(String texto, int color) {
        Button b = new Button(getActivity());
        GradientDrawable fondo = new GradientDrawable();
        fondo.setColor(color);
        fondo.setCornerRadius(dp(16));
        b.setBackground(fondo);
        b.setText(texto);
        b.setTextColor(Color.WHITE);
        b.setTextSize(18);
        b.setAllCaps(false);
        b.setGravity(Gravity.CENTER);
        return b;
    }

    private int dp(int n) { return Math.round(n * getContext().getResources().getDisplayMetrics().density); }

    private void quitarVista() {
        if (capa == null) return;
        vista.onPause();
        vista.onStop();
        vista.onDestroy();
        ((ViewGroup) capa.getParent()).removeView(capa);
        capa = null;
        vista = null;
        atras.remove();
        atras = null;
        getActivity().getWindow().clearFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
    }

    private void cerrar() {
        if (navigator != null) {
            navigator.stopGuidance();
            navigator.clearDestinations();
        }
        if (capa == null) return;
        quitarVista();
        notifyListeners("cerrada", new JSObject());
    }

    // ---------- Ciclo de vida: el mapa de Google lo exige ----------

    @Override
    protected void handleOnStart() { super.handleOnStart(); if (vista != null) vista.onStart(); }

    @Override
    protected void handleOnResume() { super.handleOnResume(); if (vista != null) vista.onResume(); }

    @Override
    protected void handleOnPause() { if (vista != null) vista.onPause(); super.handleOnPause(); }

    @Override
    protected void handleOnStop() { if (vista != null) vista.onStop(); super.handleOnStop(); }

    @Override
    protected void handleOnConfigurationChanged(android.content.res.Configuration c) {
        super.handleOnConfigurationChanged(c);
        if (vista != null) vista.onConfigurationChanged(c);
    }

    @Override
    protected void handleOnDestroy() {
        if (navigator != null) {
            navigator.removeArrivalListener(alLlegar);
            navigator.removeRemainingTimeOrDistanceChangedListener(alAvanzar);
            navigator.stopGuidance();
            navigator.cleanup();
            navigator = null;
        }
        if (vista != null) { vista.onDestroy(); vista = null; capa = null; }
        super.handleOnDestroy();
    }
}
