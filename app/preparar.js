// Copia la web de KinRoar a app/www para meterla en la app de las tiendas.
// La clave de Google para el buscador sale de KINROAR_WEB_KEY o de
// app/claves.json {"web":"AIza..."}: ninguno de los dos se sube al repositorio.
const fs = require('fs'), path = require('path');
const raiz = path.join(__dirname, '..'), www = path.join(__dirname, 'www');
fs.rmSync(www, { recursive: true, force: true });
fs.mkdirSync(www);
for (const f of ['index.html', 'mapa-google.html', 'legal.html', 'manifest.json', 'css', 'js', 'icons', 'img', 'vendor'])
  fs.cpSync(path.join(raiz, f), path.join(www, f), { recursive: true });

let clave = process.env.KINROAR_WEB_KEY || '';
const j = path.join(__dirname, 'claves.json');
if (!clave && fs.existsSync(j)) clave = JSON.parse(fs.readFileSync(j, 'utf8')).web || '';
fs.writeFileSync(path.join(www, 'js/clave.js'), 'window.KR_GKEY = ' + JSON.stringify(clave) + ';\n');

const idx = path.join(www, 'index.html');
const html = fs.readFileSync(idx, 'utf8'), marca = '<script src="js/config.js"></script>';
if (!html.includes(marca)) throw new Error('No encuentro config.js en index.html');
fs.writeFileSync(idx, html.replace(marca, '<script src="js/clave.js"></script>\n  ' + marca));
console.log('www listo' + (clave ? '' : ' (SIN clave de Google: el buscador no funcionará)'));
