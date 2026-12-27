#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Fotos de la tienda (2026-12-27): recorta y optimiza los originales a img/tienda/*.webp.

Originales: Pexels (licencia Pexels: uso comercial gratis, se pueden modificar) y Wikimedia
Commons. Los autores salen en legal.html. NO volver a usar fotos de catalogo de marcas/tiendas.
Uso:  python gen_fotos_tienda.py <carpeta_originales>   (baja los que falten)
Para cambiar una foto: su numero de Pexels y el recorte (centro x, centro y, ancho; de 0 a 1).
"""
import os, sys, urllib.request
import numpy as np
from PIL import Image, ImageEnhance

FOTOS = {   # id: (numero de Pexels o direccion del original, cx, cy, ancho)
    "casco": (16085287, .48, .36, 1.0),     "chaqueta": (27826689, .46, .40, .60),
    "guantes": (12993737, .53, .55, .78),   "botas": (20662856, .50, .60, 1.0),
    "lluvia": (12731259, .50, .54, .92),    "intercom": (33959722, .66, .38, .62),
    "soporte": (4513011, .42, .45, .86),    "camara": (25972774, .55, .27, .98),
    "candado": (11745734, .56, .60, .86),   "neumaticos": (16439606, .50, .58, .96),
    "pastillas": (1683406, .46, .52, 1.0),  "cadena": (37811511, .56, .52, .84),
    "aceite": (26558684, .50, .38, 1.0),    "filtroAire": (11074558, .50, .52, 1.0),
    "bujias": ("https://upload.wikimedia.org/wikipedia/commons/c/c3/Spark-plug01.jpeg", .50, .60, 1.0),        "refrigerante": (9562264, .56, .50, .84),
    "bateria": ("https://upload.wikimedia.org/wikipedia/commons/e/e7/Motorcycle_battery.jpg", .52, .53, .98),
}
PORTADA = (29814407, .49, .66, .92)   # las motos arriba: el titulo va encima del suelo
AQUI = os.path.dirname(os.path.abspath(__file__)); SAL = os.path.join(AQUI, "img", "tienda")


def original(carpeta, nombre, num):
    p = os.path.join(carpeta, nombre + ".jpg")
    if not os.path.exists(p):
        u = num if isinstance(num, str) else f"https://images.pexels.com/photos/{num}/pexels-photo-{num}.jpeg?auto=compress&cs=tinysrgb&w=1800"
        with urllib.request.urlopen(urllib.request.Request(u, headers={"User-Agent": "Mozilla/5.0"}), timeout=60) as r:
            open(p, "wb").write(r.read())
    return Image.open(p).convert("RGB")


def recorta(im, cx, cy, ancho, prop, w):
    W, H = im.size; aw = W * ancho; ah = aw / prop
    if ah > H: ah = H; aw = ah * prop
    x = min(max(cx * W - aw / 2, 0), W - aw); y = min(max(cy * H - ah / 2, 0), H - ah)
    return im.crop((round(x), round(y), round(x + aw), round(y + ah))).resize((w, round(w / prop)), Image.LANCZOS)


def fondo_azul_a_grafito(im):
    """La bateria se fotografio sobre tela azul: solo ese azul pasa a gris oscuro."""
    a = np.asarray(im).astype(float); r, g, b = a[..., 0], a[..., 1], a[..., 2]
    m = np.clip((b - np.maximum(r, g) * 1.25 - 12) / 45, 0, 1)[..., None]
    luz = (b * .22 + g * .25)[..., None]
    return Image.fromarray(np.clip(a * (1 - m) + (luz * [.78, .84, 1.0] + [6, 7, 10]) * m, 0, 255).astype("uint8"))


if __name__ == "__main__":
    carpeta = sys.argv[1]; os.makedirs(SAL, exist_ok=True); total = 0
    for n, (num, cx, cy, an) in list(FOTOS.items()) + [("portada", PORTADA)]:
        im = original(carpeta, n, num)
        if n == "bateria": im = fondo_azul_a_grafito(im)
        im = recorta(im, cx, cy, an, *((1.7, 1280) if n == "portada" else (4 / 3, 880)))
        if n == "portada": im = im.point([round(255 * (v / 255) ** .68) for v in range(256)] * 3)   # estaba muy oscura
        im = ImageEnhance.Contrast(im).enhance(1.04)
        p = os.path.join(SAL, n + ".webp"); im.save(p, "WEBP", quality=76, method=6)
        total += os.path.getsize(p); print(f"{n:13} {im.size} {os.path.getsize(p)//1024} KB")
    print("total", total // 1024, "KB")
