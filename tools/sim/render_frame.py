# Compone un cuadro 1920x1080 como lo haría el patch v0.2: capas en el nodo (@transform_reset 1:
# alto −1..1, ancho ±aspecto), marco, cortinilla y logo → fx_sergentil (portado a numpy) → flash y negro.
# Uso: node tools/sim/sim_frame.js ... | python3 -I tools/sim/render_frame.py salida.jpg
import json, sys, math
import numpy as np
from PIL import Image
est = json.loads(sys.stdin.read()); out = sys.argv[1]
W, H = 1920, 1080
K = H / 2                                  # px por unidad (alto = 2 unidades)
canvas = np.zeros((H, W, 3), np.float32)


def plano(img_rgba, e):
    """Dibuja una textura RGBA en un plano con position/scale/rotatexyz/color (transform_reset 1)."""
    cx, cy, _ = e["position"]; sx, sy, _ = e["scale"]; th = math.radians(e.get("rotatexyz", [0, 0, 0])[2])
    r, g, b, a = e["color"]
    tw, thh = img_rgba.size
    c, s_ = math.cos(th), math.sin(th)
    # (X,Y) píxel de la textura → q ∈ [-1,1]² → mundo = c + R·diag(sx,sy)·q → px = W/2 + K·wx, py = H/2 − K·wy
    A = np.array([[K * sx * c / (tw / 2), K * sy * s_ / (thh / 2)], [-K * sx * s_ / (tw / 2), K * sy * c / (thh / 2)]])
    t0 = np.array([W / 2 + K * (cx - sx * c - sy * s_), H / 2 - K * (cy - sx * s_ + sy * c)])
    Ai = np.linalg.inv(A); ti = -Ai @ t0
    lay = img_rgba.transform((W, H), Image.AFFINE, (Ai[0, 0], Ai[0, 1], ti[0], Ai[1, 0], Ai[1, 1], ti[1]), Image.BILINEAR)
    L = np.asarray(lay).astype(np.float32) / 255
    al = L[..., 3:4] * a
    canvas[:] = canvas * (1 - al) + L[..., :3] * np.array([r, g, b]) * 255 * al


def solido(col):
    r, g, b, a = col
    canvas[:] = canvas * (1 - a) + np.array([r, g, b]) * 255 * a


for o in list(range(13)) + []:
    e = est.get(str(o)) or {}
    if e.get("archivo") and e.get("enable", [0])[0] == 1:
        plano(Image.open(e["archivo"]).convert("RGBA"), e)
for o in (18, 19):                          # marco
    e = est.get(str(o), {}).get("position")
    if e:
        x0, x1 = W / 2 + K * (e[0] - 2), W / 2 + K * (e[0] + 2)
        canvas[:, max(0, int(x0)):max(0, min(W, int(x1)))] = 0
e = est.get("22", {})                       # cortinilla
if e.get("enable", [0])[0] == 1 and e.get("color"):
    solido(e["color"])
for o in (20, 21):                          # logo
    e = est.get(str(o)) or {}
    if e.get("archivo") and e.get("enable", [0])[0] == 1:
        plano(Image.open(e["archivo"]).convert("RGBA"), e)

# ---------------- fx_sergentil.jxs portado a numpy (mismas fórmulas)
P = est.get("23", {}).get("param", {})
img = canvas / 255
tiempo, ondas, caleido, giro = P.get("tiempo", 0), P.get("ondas", 0), P.get("caleido", 0), P.get("giro", 0)
prisma, arco, tono, pulso = P.get("prisma", 0), P.get("arcoiris", 0), P.get("tono", 0), P.get("pulso", 0)
yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
py_, px_ = (H - 1 - yy) + 0.5, xx + 0.5      # coordenadas de textura (origen abajo a la izquierda, como GL)
c = np.array([W / 2, H / 2])


def muestra(X, Y):
    X = np.clip(X, 0.5, W - 0.5) - 0.5; Y = np.clip(Y, 0.5, H - 0.5) - 0.5
    return img[(H - 1 - Y).astype(int), X.astype(int)]


def muestra_prisma(X, Y, k):
    if k <= 0: return muestra(X, Y)
    ox, oy = (X - c[0]) * k, (Y - c[1]) * k
    return np.stack([muestra(X + ox, Y + oy)[..., 0], muestra(X, Y)[..., 1], muestra(X - ox, Y - oy)[..., 2]], -1)


X, Y = px_.copy(), py_.copy()
if ondas > 0:
    nx, ny = X / W, Y / H
    k = ondas * H * 0.02 * (1 + 0.6 * pulso)
    X = X + k * (np.sin(ny * 18 + nx * 7 + tiempo * 0.9) + 0.45 * np.sin(ny * 51 - tiempo * 1.7))
    Y = Y + k * (np.cos(nx * 14 - tiempo * 0.7) + 0.40 * np.sin(nx * 37 + ny * 11 + tiempo * 1.3))
kp = prisma * (0.02 + 0.03 * pulso)
col = muestra_prisma(X, Y, kp)
if caleido > 0:
    qx, qy = (X - c[0]) / H, (Y - c[1]) / H
    r = np.hypot(qx, qy); a = np.arctan2(qy, qx) + giro
    seg = 2 * math.pi / 6
    a = np.abs(np.mod(a, seg) - seg / 2)
    rr = 0.47 - np.abs(np.mod(r, 0.94) - 0.47)
    col = col * (1 - caleido) + muestra_prisma(c[0] + np.cos(a) * rr * H, c[1] + np.sin(a) * rr * H, kp) * caleido
lum = col @ np.array([0.299, 0.587, 0.114])
ang = tono * 2 * math.pi + arco * (lum * 2 * math.pi + tiempo * 0.6)
if np.any(ang != 0):
    yv = col @ np.array([0.299, 0.587, 0.114]); iv = col @ np.array([0.596, -0.274, -0.322]); qv = col @ np.array([0.211, -0.523, 0.312])
    ca, sa = np.cos(ang), np.sin(ang)
    i2, q2 = iv * ca - qv * sa, iv * sa + qv * ca
    col = np.clip(np.stack([yv + 0.956 * i2 + 0.621 * q2, yv - 0.272 * i2 - 0.647 * q2, yv - 1.106 * i2 + 1.703 * q2], -1), 0, 1)
canvas = col * 255
for o, base in ((14, (1, 1, 1)), (15, (0, 0, 0))):
    e = est.get(str(o), {}).get("color")
    if e: canvas = canvas * (1 - e[3]) + np.array(base) * 255 * e[3]
Image.fromarray(np.clip(canvas, 0, 255).astype(np.uint8)).save(out, quality=85)
