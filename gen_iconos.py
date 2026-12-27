"""Genera el emblema y los iconos de KinRoar.
Diseño: deportiva vista de frente, con los faros encendidos, dentro del arco de
un cuentavueltas que llega a la zona roja. En la pantalla de entrada
(index.html, bloque #intro) la acompaña una custom clásica.

Necesita:  pip install cairosvg
Ejecutar:  python gen_iconos.py            -> escribe icons/
           python gen_iconos.py --entrada  -> imprime el SVG para index.html
"""
import math, os, sys

ACC, ACC2 = "#ff5c2a", "#ff8a3a"

DEFS = """<defs>
<linearGradient id="gCarena" x1="0" y1="-160" x2="0" y2="140" gradientUnits="userSpaceOnUse"><stop class="d1" offset="0" stop-color="#ff8a3a"/><stop class="d2" offset=".55" stop-color="#ff5c2a"/><stop class="d3" offset="1" stop-color="#b92f0c"/></linearGradient>
<linearGradient id="gCupula" x1="0" y1="-160" x2="0" y2="-50" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#a9b8d4"/><stop offset="1" stop-color="#1b2232"/></linearGradient>
<linearGradient id="gArco" x1="-200" y1="0" x2="200" y2="0" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#46526a"/><stop offset=".55" stop-color="#ff8a3a"/><stop offset="1" stop-color="#ff3b2a"/></linearGradient>
<radialGradient id="gHalo"><stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset=".25" stop-color="#ffe3cf" stop-opacity=".45"/><stop offset="1" stop-color="#ff8a3a" stop-opacity="0"/></radialGradient>
<linearGradient id="gPintura" x1="0" y1="-90" x2="0" y2="140" gradientUnits="userSpaceOnUse"><stop class="h1" offset="0" stop-color="#46536f"/><stop class="h2" offset=".5" stop-color="#1c2333"/><stop class="h3" offset="1" stop-color="#0d111a"/></linearGradient>
<linearGradient id="gCromo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".45" stop-color="#8d99ae"/><stop offset=".55" stop-color="#5b667c"/><stop offset="1" stop-color="#e6ecf6"/></linearGradient>
</defs>"""

# Media moto (lado derecho); el otro lado es el mismo dibujo reflejado.
MITAD = """<path d="M58-72 L132-60 L136-48 L60-52Z" fill="#2b3447"/>
<path d="M60-84 L100-110 L106-101 L66-72Z" fill="#2b3447"/>
<path d="M95-117 Q98-125 107-126 L142-129 Q151-129 149-120 L145-106 Q142-98 133-97 L107-94 Q98-94 96-102Z" fill="#dfe6f2"/>
<path d="M25 70 H37 V160 H25Z" fill="#c9d2e2"/>
<path d="M92 18 L122 6 L126 58 L84 138 L50 112Z" class="d4" fill="#8f2409"/>
<path d="M-1-62 L56-82 L108-52 L122 0 L94 56 L52 104 L34 64 L-1 52Z" fill="url(#gCarena)"/>
<path d="M-1 22 L30 26 L22 48 L-1 52Z" fill="#0b0e15"/>
<path d="M13 4 L108-42 L114-10 L86 20 L38 25Z" fill="#0b0e15"/>"""
LUZ = '<path d="M26 5 L104-32 L107-13 L82 9 L42 15Z" fill="#fff"/>'


def par(s):
    return f'<g>{s}</g><g transform="scale(-1 1)">{s}</g>'


def arco(r, a0, a1):
    p = lambda a: (r * math.cos(math.radians(a)), r * math.sin(math.radians(a)))
    (x0, y0), (x1, y1) = p(a0), p(a1)
    return f"M{x0:.1f} {y0:.1f}A{r} {r} 0 {int(a1 - a0 > 180)} 1 {x1:.1f} {y1:.1f}"


def deportiva():
    return f"""<g class="in-marcha"><g class="in-moto">
<rect x="-25" y="52" width="50" height="150" rx="24" fill="#05070b" stroke="#3a4459" stroke-width="4"/>
<path class="in-rueda" d="M0 74V190" stroke="#3a4459" stroke-width="4" stroke-dasharray="12 9"/>
{par(MITAD)}
<path d="M0-62 L56-82 L66-76 L30-28 L0-18 L-30-28 L-66-76 L-56-82Z" fill="#fff" opacity=".2"/>
<path d="M0-160C34-160 50-124 57-80L0-60L-57-80C-50-124-34-160 0-160Z" fill="url(#gCupula)"/>
<path d="M-36 98Q0 62 36 98L28 122Q0 98-28 122Z" class="d5" fill="{ACC}"/>
</g>
<g class="in-luz">{par(LUZ + '<ellipse cx="70" cy="-6" rx="86" ry="60" fill="url(#gHalo)"/>')}</g></g>"""


# Custom clásica (estilo Harley, sin logotipos): mitad derecha
CUSTOM = """<path d="M58 44 H106 Q124 46 124 66 V112 Q122 132 104 132 H66Z" fill="#1a2030" stroke="#55617a" stroke-width="3"/>
<path d="M34 58 H84 V104 H34Z" fill="#8d99ae"/><path d="M34 68H86M34 80H86M34 92H86" stroke="#2b3447" stroke-width="5"/>
<path d="M36 112 H96 Q112 114 106 132 Q98 156 48 158" fill="none" stroke="#dfe6f2" stroke-width="7"/>
<path d="M84-52 L146-34 L143-22 L82-34Z" fill="#2b3447"/>
<path d="M108-50 L122-104" stroke="#aeb9cc" stroke-width="6"/>
<ellipse cx="126" cy="-114" rx="27" ry="16" fill="#dfe6f2"/><ellipse cx="126" cy="-114" rx="20" ry="10" fill="#7c889e"/>
<path d="M32 30 H48 V172 H32Z" fill="url(#gCromo)"/>
<path d="M30 36 H76" stroke="#aeb9cc" stroke-width="7"/>
<circle cx="104" cy="26" r="9" fill="#ff8a3a"/>"""
CUSTOM_LUZ = '<circle cx="74" cy="34" r="12" fill="#fff"/><circle cx="74" cy="34" r="38" fill="url(#gHalo)"/>'


def custom():
    return f"""<g class="in-marcha"><g class="in-moto">
<rect x="-33" y="44" width="66" height="158" rx="29" fill="#05070b" stroke="#3a4459" stroke-width="4"/>
<path class="in-rueda" d="M0 74V190" stroke="#3a4459" stroke-width="5" stroke-dasharray="12 9"/>
{par(CUSTOM)}
<path d="M-41 136C-41 62 41 62 41 136L33 142C30 104-30 104-33 142Z" fill="url(#gPintura)" stroke="#9aa6bd" stroke-width="3"/>
<path d="M-72-72C-62-122-34-138 0-138C34-138 62-122 72-72Z" fill="url(#gCupula)" opacity=".85"/>
<path d="M0-80C40-88 78-84 102-68C124-54 134-32 130-6C112-18 100-10 88 8C72 32 44 44 0 44C-44 44-72 32-88 8C-100-10-112-18-130-6C-134-32-124-54-102-68C-78-84-40-88 0-80Z" fill="url(#gPintura)" stroke="#9aa6bd" stroke-width="3"/>
<path d="M-108-46C-70-66-36-66 0-62C36-66 70-66 108-46" fill="none" stroke="{ACC}" stroke-width="5" stroke-linecap="round"/>
<circle cy="-8" r="40" fill="url(#gCromo)"/><circle cy="-8" r="31" fill="#0b0e15"/>
{par('<circle cx="74" cy="34" r="17" fill="url(#gCromo)"/><circle cx="74" cy="34" r="12" fill="#0b0e15"/>')}
</g>
<g class="in-luz"><circle cy="-8" r="29" fill="#fff"/><circle cy="-8" r="84" fill="url(#gHalo)"/>{par(CUSTOM_LUZ)}</g></g>"""


def cuentavueltas(r):
    d = arco(r, 145, 395)
    return f"""<path class="in-pista" d="{d}" fill="none" stroke="#1d2433" stroke-width="14" stroke-linecap="round"/>
<path class="in-arco" d="{d}" pathLength="100" fill="none" stroke="url(#gArco)" stroke-width="14" stroke-linecap="round"/>"""


def escudo():
    """Emblema de KinRoar: la K con las ondas del rugido, en un escudo."""
    return """<path d="M0-98L84-66V14Q80 66 0 98Q-80 66-84 14V-66Z" fill="#111622" stroke="url(#gEscudo)" stroke-width="10" stroke-linejoin="round"/>
<g transform="translate(-8 0) skewX(-10)" fill="#fff"><path d="M-46-46H-24V46H-46Z"/><path d="M-18 0L16-46H42L8 0L42 46H16Z"/></g>
<path d="M33-22A46 46 0 0 1 33 22M49-30A64 64 0 0 1 49 30" fill="none" stroke="url(#gEscudo)" stroke-width="8" stroke-linecap="round"/>"""


G_ESCUDO = '<linearGradient id="gEscudo" x1="-84" y1="0" x2="84" y2="0" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#ff9a45"/><stop offset="1" stop-color="#ff3224"/></linearGradient>'


def emblema():
    """Emblema del icono: la deportiva sola, que se lee bien en pequeño."""
    return DEFS + cuentavueltas(205) + deportiva()


def entrada():
    """Dibujo de la pantalla de entrada: la custom y la deportiva, juntas."""
    return f"""{DEFS}
{cuentavueltas(248)}
<g class="in-izq" transform="translate(-116 34) scale(.76)">{custom()}</g>
<g class="in-der" transform="translate(118 34) scale(.76)">{deportiva()}</g>
<g transform="translate(0 -250) scale(.46)"><g class="in-escudo"><defs>{G_ESCUDO}</defs>{escudo()}</g></g>"""


def icono(escala, redondo=0):
    """escala: tamaño del emblema (maskable lo quiere dentro del 80 % central)."""
    return f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><defs>
<radialGradient id="f" cx=".5" cy=".42" r=".75"><stop offset="0" stop-color="#2a3247"/><stop offset=".6" stop-color="#111622"/><stop offset="1" stop-color="#090b11"/></radialGradient>
<radialGradient id="b"><stop offset="0" stop-color="{ACC}" stop-opacity=".42"/><stop offset="1" stop-color="{ACC}" stop-opacity="0"/></radialGradient></defs>
<rect width="512" height="512" rx="{redondo}" fill="url(#f)"/><circle cx="256" cy="256" r="250" fill="url(#b)"/>
<g transform="translate(256 262) scale({escala})">{emblema()}</g></svg>"""


if __name__ == "__main__":
    if "--entrada" in sys.argv:
        print(entrada())
        sys.exit()
    import cairosvg
    aqui = os.path.join(os.path.dirname(os.path.abspath(__file__)), "icons")
    with open(os.path.join(aqui, "emblema.svg"), "w", encoding="utf-8", newline="\n") as f:
        f.write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="-104 -106 208 212"><defs>{G_ESCUDO}</defs>{escudo()}</svg>\n')
    print("icons/emblema.svg")
    for nombre, px, esc, red in [
        ("icon-192.png", 192, 1.06, 112), ("icon-512.png", 512, 1.06, 112),
        ("maskable-192.png", 192, 0.86, 0), ("maskable-512.png", 512, 0.86, 0),
        ("apple-touch-icon.png", 180, 1.0, 0),
    ]:
        cairosvg.svg2png(bytestring=icono(esc, red).encode(), write_to=os.path.join(aqui, nombre),
                         output_width=px, output_height=px)
        print("icons/" + nombre)
