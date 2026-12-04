# demo_render.py — dibuja cuadros del video demo a partir de estados.jsonl (demo_estados.js), igual que el patch v0.2:
# capas en el nodo (@transform_reset 1) → eco/túnel (cuadro anterior) → marco → cortinilla → logo
# → fx_sergentil (portado a numpy) → flash y negro. Agrega subtítulos.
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
_cache = {}
try:
    F_SUB = ImageFont.truetype("DejaVuSans-Bold.ttf", 30)
    F_TAG = ImageFont.truetype("DejaVuSans.ttf", 16)
except Exception:
    F_SUB = F_TAG = ImageFont.load_default()


def tex(path):
    if path not in _cache:
        im = Image.open(path).convert("RGBA")
        if im.size[0] > TEX:
            im = im.resize((TEX, TEX), Image.LANCZOS)
        a = np.asarray(im).astype(np.float32) / 255
        a[..., :3] *= a[..., 3:4]                      # premultiplicado: bordes limpios al interpolar
        _cache[path] = a
    return _cache[path]


def plano(canvas, t, e):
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


# ---------------- fx_sergentil.jxs portado (mismas fórmulas; coordenadas de textura con origen abajo-izq.)
YY, XX = np.mgrid[0:H, 0:W].astype(np.float32)
PX, PY = XX + 0.5, (H - 1 - YY) + 0.5
CX, CY = W / 2, H / 2


def muestra(img, X, Y):
    xi = np.clip(X - 0.5, 0, W - 1).astype(np.int32); yi = (H - 1 - np.clip(Y - 0.5, 0, H - 1)).astype(np.int32)
    return img[yi, xi]


def muestra_prisma(img, X, Y, k):
    if k <= 0:
        return muestra(img, X, Y)
    ox, oy = (X - CX) * k, (Y - CY) * k
    return np.stack([muestra(img, X + ox, Y + oy)[..., 0], muestra(img, X, Y)[..., 1], muestra(img, X - ox, Y - oy)[..., 2]], -1)


def shader(img, P):
    tiempo = P.get("tiempo", 0); ondas = P.get("ondas", 0); caleido = P.get("caleido", 0); giro = P.get("giro", 0)
    prisma = P.get("prisma", 0); arco = P.get("arcoiris", 0); tono = P.get("tono", 0); pulso = P.get("pulso", 0)
    if not (ondas or caleido or prisma or arco or tono):
        return img
    X, Y = PX, PY
    if ondas > 0:
        nx, ny = X / W, Y / H
        k = ondas * H * 0.02 * (1 + 0.6 * pulso)
        X = X + k * (np.sin(ny * 18 + nx * 7 + tiempo * 0.9) + 0.45 * np.sin(ny * 51 - tiempo * 1.7))
        Y = Y + k * (np.cos(nx * 14 - tiempo * 0.7) + 0.40 * np.sin(nx * 37 + ny * 11 + tiempo * 1.3))
    kp = prisma * (0.02 + 0.03 * pulso)
    col = muestra_prisma(img, X, Y, kp)
    if caleido > 0:
        qx, qy = (X - CX) / H, (Y - CY) / H
        r = np.hypot(qx, qy); a = np.arctan2(qy, qx) + giro
        seg = 2 * math.pi / 6
        a = np.abs(np.mod(a, seg) - seg / 2)
        rr = 0.47 - np.abs(np.mod(r, 0.94) - 0.47)
        col = col * (1 - caleido) + muestra_prisma(img, CX + np.cos(a) * rr * H, CY + np.sin(a) * rr * H, kp) * caleido
    lum = col @ np.array([0.299, 0.587, 0.114], np.float32)
    ang = tono * 2 * math.pi + arco * (lum * 2 * math.pi + tiempo * 0.6)
    yv = lum; iv = col @ np.array([0.596, -0.274, -0.322], np.float32); qv = col @ np.array([0.211, -0.523, 0.312], np.float32)
    ca, sa = np.cos(ang), np.sin(ang)
    i2, q2 = iv * ca - qv * sa, iv * sa + qv * ca
    return np.clip(np.stack([yv + 0.956 * i2 + 0.621 * q2, yv - 0.272 * i2 - 0.647 * q2, yv - 1.106 * i2 + 1.703 * q2], -1), 0, 1)


def activo(e):
    return e and e.get("enable", [0])[0] == 1


def cuadro(d, prev):
    est = d["est"]
    cv = np.zeros((H, W, 3), np.float32)
    for o in range(13):
        e = est.get(str(o))
        if activo(e) and e.get("archivo"):
            plano(cv, tex(e["archivo"]), e)
    e = est.get("13")                                       # eco / túnel: cuadro anterior encima
    if activo(e) and prev is not None:
        pt = np.dstack([prev, np.ones((H, W, 1), np.float32)])
        plano(cv, pt, e)
    for o in ("18", "19"):                                  # marco
        p = est.get(o, {}).get("position")
        if p:
            x0, x1 = int(W / 2 + KU * (p[0] - 2)), int(W / 2 + KU * (p[0] + 2))
            cv[:, max(0, x0):max(0, min(W, x1))] = 0
    e = est.get("22")                                       # cortinilla
    if activo(e):
        r, g, b, a = e["color"]; cv *= (1 - a); cv += np.array([r, g, b], np.float32) * a
    for o in ("20", "21"):                                  # logo
        e = est.get(o)
        if activo(e) and e.get("archivo"):
            plano(cv, tex(e["archivo"]), e)
    cv = shader(np.clip(cv, 0, 1), est.get("23", {}).get("param", {}))
    for o, base in (("14", (1, 1, 1)), ("15", (0, 0, 0))):
        c = est.get(o, {}).get("color")
        if c:
            cv = cv * (1 - c[3]) + np.array(base, np.float32) * c[3]
    return np.clip(cv, 0, 1)


def con_textos(img, d):
    im = Image.fromarray((img * 255).astype(np.uint8)).convert("RGBA")
    capa = Image.new("RGBA", im.size, (0, 0, 0, 0)); dr = ImageDraw.Draw(capa)
    dr.text((W - 16, 14), "simulación del motor v0.2 · propuesta", font=F_TAG, fill=(255, 255, 255, 150), anchor="ra")
    if d["sub"] and d["subA"] > 0:
        a = d["subA"]
        tw = dr.textlength(d["sub"], font=F_SUB)
        x, y = 40, H - 86
        dr.rounded_rectangle([x - 16, y - 12, x + tw + 16, y + 44], 10, fill=(0, 0, 0, int(160 * a)))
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
