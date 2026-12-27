// ============================================================
//  CONFIGURACIÓN DE KINROAR
//  Aquí pones tus claves y datos de cuenta para activar el dinero.
//  Mientras estén vacíos, la app funciona en modo "demo".
// ============================================================

const CONFIG = {

  // --- MAPA ---
  // Clave de Google Maps (Google Cloud → Maps JavaScript API).
  // Si la dejas vacía, la app usa OpenStreetMap gratis automáticamente.
  GOOGLE_MAPS_API_KEY: '',

  // --- AFILIADOS (comisión por cada venta) ---
  // Estos códigos son públicos (van dentro de los enlaces): no son contraseñas.
  // RevZilla, red Impact: enlace de seguimiento, ej. 'https://revzilla.sjv.io/c/111/222/333'
  REVZILLA_IMPACT: '',

  // eBay Partner Network: número de campaña de 10 cifras
  EBAY_CAMPID: '',
  // true SOLO cuando eBay dé permiso por escrito para usarlo en apps instaladas
  EBAY_PERMISO_APP: false,

  // Amazon Associates: "tracking id" de EE.UU. (acaba en -20).
  // En la app instalada no se enseña Amazon: sus normas lo prohíben.
  AMAZON_TAG: '',
  AMAZON_DOMINIO: 'amazon.com',

  // --- MEMBRESÍA PREMIUM ---
  // El SOS y la detección de caídas son gratis para todos: no van en Premium.
  PRECIO_PREMIUM_MENSUAL: 4.99,
  PRECIO_PREMIUM_ANUAL: 39.99,
  MONEDA: 'USD',
  // Enlaces de pago de Stripe (Payment Link), uno por plan.
  // Los dos vacíos = botón en modo demo (activa Premium localmente para probar).
  STRIPE_LINK_MENSUAL: '',
  STRIPE_LINK_ANUAL: '',

  // --- COMBUSTIBLE / GASOLINA ---
  PAIS: 'US',                          // para precio en vivo por país
  PRECIO_COMBUSTIBLE: 1.65,            // precio por LITRO (sistema métrico); en imperial usa ~$/gal
  TIPO_COMBUSTIBLE: 'gasolina95',      // 'gasolina95' | 'gasolina98' | 'diesel'

  // Precio en vivo (EE.UU.): clave GRATIS de la EIA (gobierno US).
  // Regístrate en https://www.eia.gov/opendata/register.php y pega aquí la clave.
  // Con clave, el botón "Precio en vivo" trae el precio medio semanal de Florida.
  // Vacío = el precio se edita a mano.
  EIA_API_KEY: 'DuYlvbCcRslJGXhtH2SXlScZiecTQeftuRITh0bI',

  // --- UNIDADES ---
  SISTEMA_UNIDADES: 'imperial',        // 'imperial' (mi, mph, gal, MPG) | 'metric' (km, km/h, L)

  // --- GENERAL ---
  IDIOMA_POR_DEFECTO: 'en',            // público principal: EE.UU. (si el móvil está en otro idioma de la lista, se usa ese)
  IDIOMAS: ['en', 'es', 'de', 'fr', 'it']
};
