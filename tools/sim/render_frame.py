# Compone un cuadro 1920x1080 como lo haría el patch v0.4: capas en el nodo "escena" (@transform_reset 1:
# alto −1..1, ancho ±aspecto), marco, cortinilla; logo en su propio nodo "logo" (fondo transparente)
# → fx_sergentil (portado a numpy: espejo de lados, logo encima, ondas, caleido, prisma, arcoíris)
# → flash y negro.
# Uso: node tools/sim/sim_frame.js ... | python3 -I tools/sim/render_frame.py salida.jpg
import json, sys, math
import numpy as np
from PIL import Image
est = json.loads(sys.stdin.read()); out = sys.argv[1]
W, H = 1920, 1080
K = H / 2                                  # px por unidad (alto = 2 unidades)


def plano(canvas, img_rgba, e, alfa=None):
    """Dibuja una textura RGBA en un plano con position/scale/rotatexyz/color (transform_reset 1).
    alfa: si se da (lienzo con alfa, como el nodo del logo), mezcla como OpenGL con blend normal."""
    cx, cy, _ = e["position"]; sx, sy, _ = e["scale"]; th = math.radians(e.get("rotatexyz", [0, 0, 0])[2])
    r, g, b, a = e["color"]
    tw, thh = img_rgba.size
    c, s_ = math.cos(th), math.sin(th)
    A = np.array([[K * sx * c / (tw / 2), K * sy * s_ / (thh / 2)], [-K * sx * s_ / (tw / 2), K * sy * c / (thh / 2)]])
    t0 = np.array([W / 2 + K * (cx - sx * c - sy * s_), H / 2 - K * (cy - sx * s_ + sy * c)])
    Ai = np.linalg.inv(A); ti = -Ai @ t0
    lay = img_rgba.transform((W, H), Image.AFFINE, (Ai[0, 0], Ai[0, 1], ti[0], Ai[1, 0], Ai[1, 1], ti[1]), Image.BILINEAR)
    L = np.asarray(lay).astype(np.float32) / 255
    al = L[..., 3:4] * a
    canvas[:] = canvas * (1 - al) + L[..., :3] * np.array([r, g, b]) * 255 * al
    if alfa is not None:                    # glBlendFunc(SRC_ALPHA, ONE_MINUS_SRC_ALPHA) también sobre el alfa
        alfa[:] = alfa * (1 - al) + al * al


def solido(canvas, col):
    r, g, b, a = col
    canvas[:] = canvas * (1 - a) + np.array([r, g, b]) * 255 * a


# ---------------- nodo "escena"
canvas = np.zeros((H, W, 3), np.float32)
for o in range(13):
    e = est.get(str(o)) or {}
    if e.get("archivo") and e.get("enable", [0])[0] == 1:
        plano(canvas, Image.open(e["archivo"]).convert("RGBA"), e)
for o in (18, 19):                          # marco (barras de color a los lados)
    e = est.get(str(o), {})
    if e.get("position"):
        x0, x1 = W / 2 + K * (e["position"][0] - 2), W / 2 + K * (e["position"][0] + 2)
        col = e.get("color", [0, 0, 0, 1])
        canvas[:, max(0, int(x0)):max(0, min(W, int(x1)))] = np.array(col[:3]) * 255
e = est.get("22", {})                       # cortinilla
if e.get("enable", [0])[0] == 1 and e.get("color"):
    solido(canvas, e["color"])

# ---------------- nodo "logo" (borrado a 0 0 0 0) — o en la escena si logocapa = 0
P = est.get("23", {}).get("param", {})
logocapa = P.get("logocapa", 1)
logo = np.zeros((H, W, 3), np.float32); logo_a = np.zeros((H, W, 1), np.float32)
for o in (20, 21):
    e = est.get(str(o)) or {}
    if e.get("archivo") and e.get("enable", [0])[0] == 1:
        if logocapa:
            plano(logo, Image.open(e["archivo"]).convert("RGBA"), e, logo_a)
        else:
            plano(canvas, Image.open(e["archivo"]).convert("RGBA"), e)

# ---------------- fx_sergentil.jxs portado a numpy (mismas fórmulas)
img = canvas / 255
lg_rgb, lg_a = logo / 255, logo_a
g = lambda n, d=0.0: P.get(n, d)
espejo, ladoi, ladod = g("espejo"), g("ladoi", -1), g("ladod", 1)
tondas, ondas, frec = g("tondas"), g("ondas"), g("ondasfrec", 1)
caleido, gajos, giro = g("caleido"), g("gajos", 6), g("giro")
prisma, arco, tarco, tono, pulso = g("prisma"), g("arcoiris"), g("tarco"), g("tono"), g("pulso")
yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
py_, px_ = (H - 1 - yy) + 0.5, xx + 0.5      # coordenadas de textura (origen abajo a la izquierda, como GL)
c = np.array([W / 2, H / 2])


def lee(src, X, Y):
    X = np.clip(X, 0.5, W - 0.5) - 0.5; Y = np.clip(Y, 0.5, H - 0.5) - 0.5
    return src[(H - 1 - Y).astype(int), X.astype(int)]


def muestra(X, Y):
    col = lee(img, X, Y)
    if espejo > 0:
        a = (ladoi + W / H) * 0.5 * H; b = (ladod + W / H) * 0.5 * H
        izq, der = X < a, X > b
        d = np.where(izq, (a - X) / max(a, 1.0), np.where(der, (X - b) / max(W - b, 1.0), 0))
        xm = np.clip(np.where(izq, 2 * a - X, np.where(der, 2 * b - X, X)), a, b)
        d = np.clip(d, 0, 1)[..., None]
        r = lee(img, xm, Y)
        r = (r * (1 - 0.35 * d) + (r @ np.array([0.299, 0.587, 0.114]))[..., None] * 0.35 * d) * (1 - 0.35 * d)
        fuera = (izq | der)[..., None]
        col = np.where(fuera, col * (1 - espejo) + r * espejo, col)
    if logocapa > 0:
        la = lee(lg_a, X, Y); lr = lee(lg_rgb, X, Y)
        cob = np.sqrt(np.clip(la, 0, 1)) * logocapa
        col = col * (1 - cob) + np.clip(lr, 0, 1) * logocapa
    return col


def muestra_prisma(X, Y, k):
    if k <= 0: return muestra(X, Y)
    ox, oy = (X - c[0]) * k, (Y - c[1]) * k
    return np.stack([muestra(X + ox, Y + oy)[..., 0], muestra(X, Y)[..., 1], muestra(X - ox, Y - oy)[..., 2]], -1)


X, Y = px_.copy(), py_.copy()
if ondas > 0:
    nx, ny = X / W, Y / H
    k = ondas * H * 0.02 * (1 + 0.6 * pulso)
    X = X + k * (np.sin((ny * 18 + nx * 7) * frec + tondas * 0.9) + 0.45 * np.sin(ny * 51 * frec - tondas * 1.7))
    Y = Y + k * (np.cos(nx * 14 * frec - tondas * 0.7) + 0.40 * np.sin((nx * 37 + ny * 11) * frec + tondas * 1.3))
kp = prisma * (0.02 + 0.03 * pulso)
col = muestra_prisma(X, Y, kp)
if caleido > 0:
    qx, qy = (X - c[0]) / H, (Y - c[1]) / H
    r = np.hypot(qx, qy); a = np.arctan2(qy, qx) + giro
    seg = 2 * math.pi / max(gajos, 2)
    a = np.abs(np.mod(a, seg) - seg / 2)
    rr = 0.47 - np.abs(np.mod(r, 0.94) - 0.47)
    col = col * (1 - caleido) + muestra_prisma(c[0] + np.cos(a) * rr * H, c[1] + np.sin(a) * rr * H, kp) * caleido
lum = col @ np.array([0.299, 0.587, 0.114])
ang = tono * 2 * math.pi + arco * (lum * 2 * math.pi + tarco * 0.6)
if np.any(ang != 0):
    yv = col @ np.array([0.299, 0.587, 0.114]); iv = col @ np.array([0.596, -0.274, -0.322]); qv = col @ np.array([0.211, -0.523, 0.312])
    ca, sa = np.cos(ang), np.sin(ang)
    i2, q2 = iv * ca - qv * sa, iv * sa + qv * ca
    col = np.clip(np.stack([yv + 0.956 * i2 + 0.621 * q2, yv - 0.272 * i2 - 0.647 * q2, yv - 1.106 * i2 + 1.703 * q2], -1), 0, 1)
le = g("logoencima") * logocapa
if le > 0:
    cob = np.sqrt(np.clip(lg_a, 0, 1)) * le
    col = col * (1 - cob) + np.clip(lg_rgb, 0, 1) * le
canvas = col * 255
for o, base in ((14, (1, 1, 1)), (15, (0, 0, 0))):
    e = est.get(str(o), {}).get("color")
    if e: canvas = canvas * (1 - e[3]) + np.array(base) * 255 * e[3]
Image.fromarray(np.clip(canvas, 0, 255).astype(np.uint8)).save(out, quality=85)
