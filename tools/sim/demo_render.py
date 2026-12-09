# demo_render.py — dibuja cuadros del video demo a partir de estados.jsonl (demo_estados.js), igual que el patch v0.4:
# nodo "escena": capas (@transform_reset 1) → videos entrada/recorrido → eco/túnel (cuadro anterior) → marco
# → cortinilla · nodo "logo" (fondo transparente) · fx_sergentil v0.4 portado a numpy (espejo de lados, logo
# encima, ondas con reloj y frecuencia, caleido con gajos, prisma, arcoíris, logo limpio encima) → flash y negro.
# Agrega etiqueta de variante (arriba a la izq.) y subtítulos.
# Uso:
#   python3 -I demo_render.py <raíz> <estados.jsonl> png <f1,f2,...> <carpeta>          (cuadros sueltos)
#   python3 -I demo_render.py <raíz> <estados.jsonl> mp4 <f0> <f1> <salida.mp4> [calentar=45]
import json, math, os, subprocess, sys
import numpy as np, cv2
from PIL import Image, ImageDraw, ImageFont

W, H, FPS = 1280, 720, 30
KU = H / 2                         # px por unidad (@transform_reset 1: alto = 2 unidades)
TEX = 1280                         # resolución de trabajo de las capas 2048² (suficiente para 720p con zoom)
RAIZ = sys.argv[1]
VERSION = "v0.4"
_cache = {}
try:
    F_SUB = ImageFont.truetype("DejaVuSans-Bold.ttf", 28)
    F_TAGB = ImageFont.truetype("DejaVuSans-Bold.ttf", 22)
    F_TAG = ImageFont.truetype("DejaVuSans.ttf", 15)
except Exception:
    F_SUB = F_TAG = F_TAGB = ImageFont.load_default()


def tex(path):
    if path not in _cache:
        im = Image.open(path).convert("RGBA")
        if im.size[0] > TEX:
            im = im.resize((TEX, round(TEX * im.size[1] / im.size[0])), Image.LANCZOS)
        a = np.asarray(im).astype(np.float32) / 255
        a[..., :3] *= a[..., 3:4]                      # premultiplicado: bordes limpios al interpolar
        _cache[path] = a
    return _cache[path]


class Videos:
    """Lee cuadros de los mp4 (24 fps) en la posición que lleva el motor; lectura secuencial con caché."""
    def __init__(self):
        self.cap = {}; self.idx = {}; self.ult = {}

    def cuadro(self, path, pos, loop):
        cap = self.cap.get(path)
        if cap is None:
            cap = self.cap[path] = cv2.VideoCapture(path); self.idx[path] = -1
        n = int(cap.get(cv2.CAP_PROP_FRAME_COUNT)) or 1
        i = int(pos * 24)
        i = i % n if loop else min(i, n - 1)
        if i == self.idx[path] and path in self.ult:
            return self.ult[path]
        if i != self.idx[path] + 1:
            cap.set(cv2.CAP_PROP_POS_FRAMES, i)
        ok, fr = cap.read()
        if not ok:
            return self.ult.get(path)
        self.idx[path] = i
        fr = cv2.resize(fr, (TEX, TEX), interpolation=cv2.INTER_AREA)
        rgba = np.dstack([cv2.cvtColor(fr, cv2.COLOR_BGR2RGB).astype(np.float32) / 255, np.ones((TEX, TEX, 1), np.float32)])
        self.ult[path] = rgba
        return rgba


VID = Videos()


def plano(canvas, t, e, alfa=None):
    cx, cy, _ = e.get("position", [0, 0, 0]); sx, sy, _ = e.get("scale", [1, 1, 1]); th = math.radians(e.get("rotatexyz", [0, 0, 0])[2])
    r, g, b, a = e["color"]
    tw, thh = t.shape[1], t.shape[0]
    c, s_ = math.cos(th), math.sin(th)
    A = np.array([[KU * sx * c / (tw / 2), KU * sy * s_ / (thh / 2)], [-KU * sx * s_ / (tw / 2), KU * sy * c / (thh / 2)]])
    t0 = np.array([W / 2 + KU * (cx - sx * c - sy * s_), H / 2 - KU * (cy - sx * s_ + sy * c)])
    M = np.hstack([A, t0[:, None]]).astype(np.float32)
    L = cv2.warpAffine(t, M, (W, H), flags=cv2.INTER_LINEAR, borderMode=cv2.BORDER_CONSTANT, borderValue=(0, 0, 0, 0))
    al = L[..., 3:4] * a
    canvas *= (1 - al)
    canvas += L[..., :3] * np.array([r, g, b], np.float32) * a
    if alfa is not None:                                    # blend normal también sobre el alfa (nodo del logo)
        alfa *= (1 - al); alfa += al * al


# ---------------- fx_sergentil.jxs v0.4 portado (mismas fórmulas; coordenadas de textura con origen abajo-izq.)
YY, XX = np.mgrid[0:H, 0:W].astype(np.float32)
PX, PY = XX + 0.5, (H - 1 - YY) + 0.5
CX, CY = W / 2, H / 2
LUMA = np.array([0.299, 0.587, 0.114], np.float32)


def lee(img, X, Y):
    xi = np.clip(X - 0.5, 0, W - 1).astype(np.int32); yi = (H - 1 - np.clip(Y - 0.5, 0, H - 1)).astype(np.int32)
    return img[yi, xi]


def hacer_muestra(img, lg, lga, P):
    espejo = P.get("espejo", 0); ladoi = P.get("ladoi", -1); ladod = P.get("ladod", 1); logocapa = P.get("logocapa", 1)
    a = (ladoi + W / H) * 0.5 * H; b = (ladod + W / H) * 0.5 * H

    def muestra(X, Y):
        col = lee(img, X, Y)
        if espejo > 0 and (a > 0 or b < W):
            izq, der = X < a, X > b
            fuera = izq | der
            if np.any(fuera):
                d = np.where(izq, (a - X) / max(a, 1.0), (X - b) / max(W - b, 1.0))
                xm = np.clip(np.where(izq, 2 * a - X, 2 * b - X), a, b)
                d = np.clip(d, 0, 1)[..., None]
                r = lee(img, xm, Y)
                r = (r * (1 - 0.35 * d) + (r @ LUMA)[..., None] * 0.35 * d) * (1 - 0.35 * d)
                col = np.where(fuera[..., None], col * (1 - espejo) + r * espejo, col)
        if logocapa > 0 and lga is not None:
            cob = np.sqrt(np.clip(lee(lga, X, Y), 0, 1)) * logocapa
            col = col * (1 - cob) + np.clip(lee(lg, X, Y), 0, 1) * logocapa
        return col
    return muestra


def shader(img, lg, lga, P):
    ondas = P.get("ondas", 0); caleido = P.get("caleido", 0); giro = P.get("giro", 0); gajos = P.get("gajos", 6)
    prisma = P.get("prisma", 0); arco = P.get("arcoiris", 0); tono = P.get("tono", 0); pulso = P.get("pulso", 0)
    tondas = P.get("tondas", 0); frec = P.get("ondasfrec", 1); tarco = P.get("tarco", 0)
    muestra = hacer_muestra(img, lg, lga, P)

    def muestra_prisma(X, Y, k):
        if k <= 0:
            return muestra(X, Y)
        ox, oy = (X - CX) * k, (Y - CY) * k
        return np.stack([muestra(X + ox, Y + oy)[..., 0], muestra(X, Y)[..., 1], muestra(X - ox, Y - oy)[..., 2]], -1)

    X, Y = PX, PY
    if ondas > 0:
        nx, ny = X / W, Y / H
        k = ondas * H * 0.02 * (1 + 0.6 * pulso)
        X = X + k * (np.sin((ny * 18 + nx * 7) * frec + tondas * 0.9) + 0.45 * np.sin(ny * 51 * frec - tondas * 1.7))
        Y = Y + k * (np.cos(nx * 14 * frec - tondas * 0.7) + 0.40 * np.sin((nx * 37 + ny * 11) * frec + tondas * 1.3))
    kp = prisma * (0.02 + 0.03 * pulso)
    col = muestra_prisma(X, Y, kp)
    if caleido > 0:
        qx, qy = (X - CX) / H, (Y - CY) / H
        r = np.hypot(qx, qy); an = np.arctan2(qy, qx) + giro
        seg = 2 * math.pi / max(gajos, 2)
        an = np.abs(np.mod(an, seg) - seg / 2)
        rr = 0.47 - np.abs(np.mod(r, 0.94) - 0.47)
        col = col * (1 - caleido) + muestra_prisma(CX + np.cos(an) * rr * H, CY + np.sin(an) * rr * H, kp) * caleido
    ang = tono * 2 * math.pi + arco * ((col @ LUMA) * 2 * math.pi + tarco * 0.6)
    if np.any(ang != 0):
        yv = col @ LUMA; iv = col @ np.array([0.596, -0.274, -0.322], np.float32); qv = col @ np.array([0.211, -0.523, 0.312], np.float32)
        ca, sa = np.cos(ang), np.sin(ang)
        i2, q2 = iv * ca - qv * sa, iv * sa + qv * ca
        col = np.clip(np.stack([yv + 0.956 * i2 + 0.621 * q2, yv - 0.272 * i2 - 0.647 * q2, yv - 1.106 * i2 + 1.703 * q2], -1), 0, 1)
    le = P.get("logoencima", 0) * P.get("logocapa", 1)
    if le > 0 and lga is not None:
        cob = np.sqrt(np.clip(lga, 0, 1)) * le
        col = col * (1 - cob) + np.clip(lg, 0, 1) * le
    return col


def activo(e):
    return e and e.get("enable", [0])[0] == 1


def cuadro(d, prev):
    est = d["est"]
    P = est.get("23", {}).get("param", {})
    cv = np.zeros((H, W, 3), np.float32)
    for o in range(13):
        e = est.get(str(o))
        if activo(e) and e.get("archivo"):
            plano(cv, tex(e["archivo"]), e)
    for o in ("24", "25"):                                  # videos: entrada y recorrido (layers 30, 31)
        e = est.get(o)
        if activo(e) and e.get("video"):
            fr = VID.cuadro(e["video"], e.get("pos", 0), e.get("loop", 0))
            if fr is not None:
                plano(cv, fr, e)
    e = est.get("13")                                       # eco / túnel: cuadro anterior encima
    if activo(e) and prev is not None:
        plano(cv, np.dstack([prev, np.ones((H, W, 1), np.float32)]), e)
    for o in ("18", "19"):                                  # marco: barras del color de la canción
        e = est.get(o, {}); p = e.get("position")
        if p:
            x0, x1 = int(W / 2 + KU * (p[0] - 2)), int(W / 2 + KU * (p[0] + 2))
            cv[:, max(0, x0):max(0, min(W, x1))] = np.array(e.get("color", [0, 0, 0, 1])[:3], np.float32)
    e = est.get("22")                                       # cortinilla
    if activo(e):
        r, g, b, a = e["color"]; cv *= (1 - a); cv += np.array([r, g, b], np.float32) * a
    e = est.get("26")                                       # previa (layer 58)
    if activo(e) and e.get("video"):
        fr = VID.cuadro(e["video"], e.get("pos", 0), 1)
        if fr is not None:
            plano(cv, fr, e)
    lg = lga = None                                         # nodo "logo"
    for o in ("20", "21"):
        e = est.get(o)
        if activo(e) and e.get("archivo"):
            if P.get("logocapa", 1):
                if lg is None:
                    lg = np.zeros((H, W, 3), np.float32); lga = np.zeros((H, W, 1), np.float32)
                plano(lg, tex(e["archivo"]), e, lga)
            else:
                plano(cv, tex(e["archivo"]), e)
    cv = shader(np.clip(cv, 0, 1), lg, lga, P)
    for o, base in (("14", (1, 1, 1)), ("15", (0, 0, 0))):
        c = est.get(o, {}).get("color")
        if c:
            cv = cv * (1 - c[3]) + np.array(base, np.float32) * c[3]
    return np.clip(cv, 0, 1)


def con_textos(img, d):
    im = Image.fromarray((img * 255).astype(np.uint8)).convert("RGBA")
    capa = Image.new("RGBA", im.size, (0, 0, 0, 0)); dr = ImageDraw.Draw(capa)
    dr.text((W - 16, 14), f"simulación del motor {VERSION}", font=F_TAG, fill=(255, 255, 255, 140), anchor="ra")
    if d.get("tag") and d.get("tagA", 0) > 0:
        a = d["tagA"]
        partes = d["tag"].split(" · ", 1)
        cod, resto = partes[0], (partes[1] if len(partes) > 1 else "")
        wc = dr.textlength(cod, font=F_TAGB); wr = dr.textlength(resto, font=F_TAG)
        dr.rounded_rectangle([12, 10, 12 + 16 + wc + (14 + wr if resto else 0) + 12, 48], 8, fill=(0, 0, 0, int(165 * a)))
        dr.text((26, 15), cod, font=F_TAGB, fill=(254, 197, 21, int(255 * a)))
        if resto:
            dr.text((26 + wc + 14, 20), resto, font=F_TAG, fill=(255, 255, 255, int(235 * a)))
    if d["sub"] and d["subA"] > 0:
        a = d["subA"]
        tw = dr.textlength(d["sub"], font=F_SUB)
        x, y = 40, H - 84
        dr.rounded_rectangle([x - 16, y - 12, x + tw + 16, y + 42], 10, fill=(0, 0, 0, int(160 * a)))
        dr.text((x, y), d["sub"], font=F_SUB, fill=(255, 255, 255, int(255 * a)))
    return np.asarray(Image.alpha_composite(im, capa).convert("RGB"))


def leer(path, f0, f1):
    out = []
    with open(path) as fh:
        for i, line in enumerate(fh):
            if i >= f1:
                break
            if i >= f0:
                out.append(json.loads(line))
    return out


if __name__ == "__main__":
    estados, modo = sys.argv[2], sys.argv[3]
    if modo == "png":
        fs = [int(x) for x in sys.argv[4].split(",")]; carpeta = sys.argv[5]
        os.makedirs(carpeta, exist_ok=True)
        for f in fs:
            ds = leer(estados, max(0, f - 45), f + 1)
            prev = None
            for d in ds:
                img = cuadro(d, prev); prev = img
            Image.fromarray(con_textos(img, ds[-1])).save(f"{carpeta}/f{f:04d}.jpg", quality=90)
            print("cuadro", f)
    else:
        f0, f1, salida = int(sys.argv[4]), int(sys.argv[5]), sys.argv[6]
        calentar = int(sys.argv[7]) if len(sys.argv) > 7 else 45
        ds = leer(estados, max(0, f0 - calentar), f1)
        tmp = salida[:-4] + ".tmp.mp4"
        ff = subprocess.Popen(["ffmpeg", "-y", "-loglevel", "error", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}",
                               "-r", str(FPS), "-i", "-", "-c:v", "libx264", "-preset", "veryfast", "-crf", "19",
                               "-pix_fmt", "yuv420p", "-movflags", "+faststart", tmp], stdin=subprocess.PIPE)
        prev = None
        for d in ds:
            img = cuadro(d, prev); prev = img
            if d["f"] >= f0:
                ff.stdin.write(con_textos(img, d).tobytes())
        ff.stdin.close()
        if ff.wait() == 0:
            os.replace(tmp, salida)
            print("ok", salida, f1 - f0, "cuadros")
        else:
            sys.exit("ffmpeg falló")
