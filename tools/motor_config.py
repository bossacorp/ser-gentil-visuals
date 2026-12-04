#!/usr/bin/env python3
"""
motor_config.py — genera patches/canciones.json, lo único que lee el motor de Max (motor.js) para
saber qué capas tiene cada canción, cómo se mueve cada una, dónde está su pivote y qué color lleva
cada tinta.

Entradas:  patches/movimientos.json  (escrito a mano: movimiento por capa)
           canciones/<nn>/capas/escena/*.png, capas/tintas/*.png, mascaras/*.png, paleta.json
Salida:    patches/canciones.json

Uso: python3 tools/motor_config.py
Requisitos: numpy, pillow
"""
import json, sys
from pathlib import Path
import numpy as np
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
MAX_ESCENA, MAX_TINTAS = 8, 5


def pivot(mask_path, kind):
    """Pivote en coordenadas normalizadas del arte: u,v ∈ [-1, 1], v hacia arriba."""
    m = np.asarray(Image.open(mask_path).convert("L")) > 128
    ys, xs = np.nonzero(m)
    if len(xs) == 0:
        return [0.0, 0.0], [0, 0, 0, 0]
    S = m.shape[0]
    x0, x1, y0, y1 = xs.min(), xs.max(), ys.min(), ys.max()
    cx = (x0 + x1) / 2
    cy = y1 if kind == "base" else (y0 + y1) / 2
    u = cx / (S / 2) - 1
    v = -(cy / (S / 2) - 1)
    return [round(float(u), 4), round(float(v), 4)], [int(x0), int(y0), int(x1), int(y1)]


def asignar_roles(d, tl, problems, key):
    """Rol de cada tinta para las paletas: papel (la primera), linea, luz (crema) y, entre las demás,
    masa = la que más se VE (cobertura visible, descontando lo que tapan las tintas de encima) y segunda."""
    als = []
    for t in tl:
        m = d / "mascaras" / f"{t['nombre']}.png"
        als.append(np.asarray(Image.open(m).convert("L").resize((256, 256))).astype(np.float32) / 255)
    vis = []
    for i, a in enumerate(als):
        v = a.copy()
        for b in als[i + 1:]:
            v *= 1 - b
        vis.append(float(v.mean()))
    otras = []
    for i, t in enumerate(tl):
        t["visible_pct"] = round(vis[i] * 100, 1)
        if i == 0:
            # si el papel se ve mucho, funciona como las luces del dibujo (p. ej. Mi raíz, 12 %)
            t["rol"] = "luz" if vis[i] > 0.05 else "papel"
        elif t["tinta"] == "linea":
            t["rol"] = "linea"
        elif t["tinta"] == "crema":
            t["rol"] = "luz"
        else:
            otras.append(i)
    otras.sort(key=lambda i: -vis[i])
    for n, i in enumerate(otras):
        tl[i]["rol"] = "masa" if n == 0 else "segunda"
    if not otras:
        problems.append(f"{key}: sin tinta 'masa'")


def main():
    M = json.loads((ROOT / "patches" / "movimientos.json").read_text())
    out = {"_nota": "GENERADO por tools/motor_config.py — no editar a mano (edita patches/movimientos.json).",
           "canciones": []}
    problems = []
    for key in M["orden"]:
        cfg = M["canciones"][key]
        d = ROOT / "canciones" / key
        pal = json.loads((d / "paleta.json").read_text())["max_rgb_0a1"]
        escena = sorted((d / "capas" / "escena").glob("*.png"))
        tintas = [p for p in sorted((d / "capas" / "tintas").glob("*.png")) if "oculta" not in p.stem]
        if len(escena) > MAX_ESCENA or len(tintas) > MAX_TINTAS:
            problems.append(f"{key}: más capas que slots ({len(escena)}/{MAX_ESCENA}, {len(tintas)}/{MAX_TINTAS})")
        capas = []
        for p in escena:
            c = cfg["capas"].get(p.stem)
            if c is None:
                problems.append(f"{key}/{p.stem}: falta en movimientos.json (queda 'fijo')")
                c = {"mov": "fijo", "prof": 0.5}
            kind = c.get("pivote", "centro")
            mpath = d / "mascaras" / f"{p.stem}.png"
            piv, bbox = pivot(mpath, kind) if mpath.exists() else ([0.0, 0.0], [0, 0, 2047, 2047])
            if "pivote_px" in c:  # pivote fijado a mano (p. ej. centro real de la luna, fuera del cuadro)
                px, py = c["pivote_px"]
                piv = [round(px / 1024 - 1, 4), round(-(py / 1024 - 1), 4)]
            capas.append({"nombre": p.stem, "archivo": p.relative_to(ROOT).as_posix(),
                          "mov": c["mov"], "prof": c.get("prof", 0.5), "figura": bool(c.get("figura", False)),
                          "pivote": piv, "bbox_px": bbox})
        for stem in cfg["capas"]:
            if not (d / "capas" / "escena" / f"{stem}.png").exists():
                problems.append(f"{key}/{stem}: está en movimientos.json pero no hay PNG")
        tl = []
        for p in tintas:
            ink = p.stem.split("_", 1)[1]
            tl.append({"nombre": p.stem, "archivo": p.relative_to(ROOT).as_posix(), "tinta": ink,
                       "color": pal.get(ink, [1, 1, 1])})
        asignar_roles(d, tl, problems, key)
        out["canciones"].append({"id": key, "titulo": cfg["titulo"], "guion": cfg.get("guion", ""),
                                 "escena": capas, "tintas": tl})
    lj = ROOT / "marca" / "logo.json"
    if lj.exists():
        lm = json.loads(lj.read_text())
        out["logo"] = {"relleno": "marca/logo_relleno.png", "linea": "marca/logo_linea.png",
                       "aspecto": lm["aspecto"], "ancho": lm["ancho"], "alto": lm["alto"]}
    else:
        problems.append("falta marca/logo.json (corre tools/marca.py)")
    (ROOT / "patches" / "canciones.json").write_text(json.dumps(out, indent=1, ensure_ascii=True) + "\n")
    for p in problems:
        print("AVISO:", p)
    print(f"patches/canciones.json: {len(out['canciones'])} canciones")
    return 1 if any("más capas" in p for p in problems) else 0


if __name__ == "__main__":
    sys.exit(main())
