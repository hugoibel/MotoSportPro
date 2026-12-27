"""Genera el emblema y los iconos de MotoSportPro.
Diseño: deportiva vista de frente, con los faros encendidos, dentro del arco de
un cuentavueltas que llega a la zona roja. El mismo emblema se usa en la
pantalla de entrada (index.html, bloque #intro).

Necesita:  pip install cairosvg
Ejecutar:  python gen_iconos.py            -> escribe icons/
           python gen_iconos.py --emblema  -> imprime el SVG para index.html
"""
import math, os, sys

ACC, ACC2 = "#ff5c2a", "#ff8a3a"

DEFS = """<defs>
<linearGradient id="gCarena" x1="0" y1="-160" x2="0" y2="140" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#ff8a3a"/><stop offset=".55" stop-color="#ff5c2a"/><stop offset="1" stop-color="#b92f0c"/></linearGradient>
<linearGradient id="gCupula" x1="0" y1="-160" x2="0" y2="-50" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#a9b8d4"/><stop offset="1" stop-color="#1b2232"/></linearGradient>
<linearGradient id="gArco" x1="-200" y1="0" x2="200" y2="0" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#46526a"/><stop offset=".55" stop-color="#ff8a3a"/><stop offset="1" stop-color="#ff3b2a"/></linearGradient>
<radialGradient id="gHalo"><stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset=".25" stop-color="#ffe3cf" stop-opacity=".45"/><stop offset="1" stop-color="#ff8a3a" stop-opacity="0"/></radialGradient>
</defs>"""

# Media moto (lado derecho); el otro lado es el mismo dibujo reflejado.
MITAD = """<path d="M58-72 L132-60 L136-48 L60-52Z" fill="#2b3447"/>
<path d="M60-84 L100-110 L106-101 L66-72Z" fill="#2b3447"/>
<path d="M95-117 Q98-125 107-126 L142-129 Q151-129 149-120 L145-106 Q142-98 133-97 L107-94 Q98-94 96-102Z" fill="#dfe6f2"/>
<path d="M25 70 H37 V160 H25Z" fill="#c9d2e2"/>
<path d="M92 18 L122 6 L126 58 L84 138 L50 112Z" fill="#8f2409"/>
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


def emblema():
    d = arco(205, 145, 395)
    return f"""{DEFS}
<path class="in-pista" d="{d}" fill="none" stroke="#1d2433" stroke-width="16" stroke-linecap="round"/>
<path class="in-arco" d="{d}" pathLength="100" fill="none" stroke="url(#gArco)" stroke-width="16" stroke-linecap="round"/>
<g class="in-moto">
<rect x="-25" y="52" width="50" height="150" rx="24" fill="#05070b" stroke="#3a4459" stroke-width="4"/>
<path d="M0 74V190" stroke="#3a4459" stroke-width="4" stroke-dasharray="12 9"/>
{par(MITAD)}
<path d="M0-62 L56-82 L66-76 L30-28 L0-18 L-30-28 L-66-76 L-56-82Z" fill="#fff" opacity=".2"/>
<path d="M0-160C34-160 50-124 57-80L0-60L-57-80C-50-124-34-160 0-160Z" fill="url(#gCupula)"/>
<path d="M-36 98Q0 62 36 98L28 122Q0 98-28 122Z" fill="{ACC}"/>
</g>
<g class="in-luz">{par(LUZ + '<ellipse cx="70" cy="-6" rx="86" ry="60" fill="url(#gHalo)"/>')}</g>"""


def icono(escala, redondo=0):
    """escala: tamaño del emblema (maskable lo quiere dentro del 80 % central)."""
    return f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><defs>
<radialGradient id="f" cx=".5" cy=".42" r=".75"><stop offset="0" stop-color="#2a3247"/><stop offset=".6" stop-color="#111622"/><stop offset="1" stop-color="#090b11"/></radialGradient>
<radialGradient id="b"><stop offset="0" stop-color="{ACC}" stop-opacity=".42"/><stop offset="1" stop-color="{ACC}" stop-opacity="0"/></radialGradient></defs>
<rect width="512" height="512" rx="{redondo}" fill="url(#f)"/><circle cx="256" cy="256" r="250" fill="url(#b)"/>
<g transform="translate(256 262) scale({escala})">{emblema()}</g></svg>"""


if __name__ == "__main__":
    if "--emblema" in sys.argv:
        print(emblema())
        sys.exit()
    import cairosvg
    aqui = os.path.join(os.path.dirname(os.path.abspath(__file__)), "icons")
    for nombre, px, esc, red in [
        ("icon-192.png", 192, 1.06, 112), ("icon-512.png", 512, 1.06, 112),
        ("maskable-192.png", 192, 0.86, 0), ("maskable-512.png", 512, 0.86, 0),
        ("apple-touch-icon.png", 180, 1.0, 0),
    ]:
        cairosvg.svg2png(bytestring=icono(esc, red).encode(), write_to=os.path.join(aqui, nombre),
                         output_width=px, output_height=px)
        print("icons/" + nombre)
