#!/usr/bin/env python3
"""
marca.py — extrae el logo "Ser Gentil" de un sticker PNG (fondo liso, relleno de color, línea/sombra
negra) en dos máscaras BLANCAS con alfa que Max pinta de cualquier color:

  marca/logo_linea.png    contorno + sombra (se dibuja primero)
  marca/logo_relleno.png  relleno de las letras (se dibuja encima)
  marca/logo.json         tamaño, aspecto y verificación

Método: cada píxel = fondo·(1−a−b) + relleno·a + negro·b → se resuelve (a, b) por mínimos cuadrados
con los 3 colores conocidos. Se verifica reconstruyendo los otros stickers del set.

Uso: python3 -I tools/marca.py <carpeta_stickers> marca [--escala 2]
     (usa 1.png: fondo verde #034e00, relleno oro #fec515)
"""
import argparse, json, os
import numpy as np
from PIL import Image

H = lambda h: np.array([int(h[i:i + 2], 16) for i in (1, 3, 5)], np.float32) / 255
# los 13 stickers: (fondo, relleno); 11–13 son monocromos (relleno = fondo)
SET = {"1": ("#034e00", "#fec515"), "2": ("#fec515", "#fe99fc"), "3": ("#034e00", "#fe99fc"),
       "4": ("#eb542b", "#fec515"), "5": ("#eb542b", "#fe99fc"), "6": ("#202020", "#fe99fc"),
       "7": ("#202020", "#fec515"), "8": ("#202020", "#eb542b"), "9": ("#202020", "#eb542b"),
       "10": ("#eb542b", "#034e00")}


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("stickers"); ap.add_argument("out"); ap.add_argument("--escala", type=float, default=2.0)
    a_ = ap.parse_args()
    load = lambda f: np.asarray(Image.open(os.path.join(a_.stickers, f)).convert("RGB")).astype(np.float32) / 255
    im = load("1.png")
    bg, fill = H(SET["1"][0]), H(SET["1"][1])
    A = np.stack([fill - bg, -bg], 1)                       # tinta = negro (0,0,0)
    d = (im - bg).reshape(-1, 3) @ np.linalg.pinv(A).T
    a = np.clip(d[:, 0], 0, 1).reshape(im.shape[:2])
    b = np.clip(d[:, 1], 0, 1).reshape(im.shape[:2])
    b = np.minimum(b, 1 - a)

    # verificación con el resto del set
    psnr = {}
    for k, (bgc, fc) in SET.items():
        rec = H(bgc) * (1 - a - b)[..., None] + H(fc) * a[..., None]
        psnr[k] = round(float(10 * np.log10(1 / np.mean((rec - load(k + ".png")) ** 2))), 1)

    # recorte al logo con margen, y escala
    ys, xs = np.nonzero((a + b) > 0.02)
    m = 24
    x0, x1, y0, y1 = max(0, xs.min() - m), min(im.shape[1], xs.max() + m), max(0, ys.min() - m), min(im.shape[0], ys.max() + m)
    a, b = a[y0:y1, x0:x1], b[y0:y1, x0:x1]
    # composición por capas: línea (alfa b) y encima relleno (alfa a/(1−b)) = mezcla original
    rel = np.clip(a / np.maximum(1 - b, 1e-3), 0, 1)
    w, h = int(round((x1 - x0) * a_.escala)), int(round((y1 - y0) * a_.escala))
    os.makedirs(a_.out, exist_ok=True)
    for name, al in (("logo_linea", b), ("logo_relleno", rel)):
        A8 = Image.fromarray((al * 255).astype(np.uint8), "L").resize((w, h), Image.LANCZOS)
        white = Image.new("L", (w, h), 255)
        Image.merge("RGBA", (white, white, white, A8)).save(os.path.join(a_.out, name + ".png"), optimize=True)
    meta = {"ancho": w, "alto": h, "aspecto": round(w / h, 4), "fuente": "1.png", "escala": a_.escala,
            "psnr_reconstruccion_db": psnr,
            "colores_marca": {"verde": "#034e00", "oro": "#fec515", "naranja": "#eb542b", "rosa": "#fe99fc",
                              "carbon": "#202020", "negro": "#000000"},
            "_nota": "Generado por tools/marca.py. Las máscaras son blancas: Max les pone el color."}
    json.dump(meta, open(os.path.join(a_.out, "logo.json"), "w"), indent=1, ensure_ascii=False)
    print(f"logo {w}x{h} · reconstrucción del set: {min(psnr.values())}–{max(psnr.values())} dB")


if __name__ == "__main__":
    main()
