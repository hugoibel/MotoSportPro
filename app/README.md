# KinRoar para las tiendas (Capacitor)

La web de la carpeta de arriba va dentro de la app; la navegación giro a giro es
el kit de Google (`NavegacionPlugin.java`), puesto encima para que el SOS siga activo.

Compilar Android (Node 22, Java 21, Android SDK 36):

    npm ci
    npm run sync
    cd android && ./gradlew assembleDebug

Claves (nunca en el repositorio, y siempre restringidas en Google Cloud):

| Clave | Dónde | Restricción | API |
|---|---|---|---|
| Buscador | `claves.json` → `{"web": "..."}` | Sitio web `https://app.kinroar.local/*` | Maps JavaScript, Places (New) |
| Navegación | `android/local.properties` → `KINROAR_ANDROID_KEY=...` | App Android `com.kinroar.app` + huella SHA-1 | Navigation SDK |

`com.kinroar.app` no se puede cambiar una vez publicada la app.
