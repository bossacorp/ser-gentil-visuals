# Vistas previas de la propuesta v0.2 (paletas, efectos psicodélicos, virar/profundidad, logo)
import json, math, sys
import numpy as np
from PIL import Image, ImageDraw, ImageFont
R = sys.argv[1]; OUT = sys.argv[2]; LOGO = sys.argv[3]
S = 640
H = lambda h: np.array([int(h[i:i + 2], 16) for i in (1, 3, 5)], np.float32)
canc = {c["id"]: c for c in json.load(open(f"{R}/patches/canciones.json"))["canciones"]}
try:
    F = ImageFont.truetype("DejaVuSans-Bold.ttf", 22); f2 = ImageFont.truetype("DejaVuSans.ttf", 16)
except Exception:
    F = f2 = ImageFont.load_default()

def rgba(path, s=S):
    return np.asarray(Image.open(f"{R}/{path}").convert("RGBA").resize((s, s), Image.LANCZOS)).astype(np.float32) / 255

def label(im, t, sub=None):
    d = ImageDraw.Draw(im); d.rectangle([0, 0, im.size[0], 34 + (20 if sub else 0)], fill=(0, 0, 0))
    d.text((10, 6), t, font=F, fill=(255, 255, 255))
    if sub: d.text((10, 34), sub, font=f2, fill=(200, 200, 200))
    return im

def grid(tiles, cols, path, w=1800):
    tw, th = tiles[0].size; rows = (len(tiles) + cols - 1) // cols
    g = Image.new("RGB", (cols * tw, rows * th), (20, 20, 20))
    for i, t in enumerate(tiles): g.paste(t, ((i % cols) * tw, (i // cols) * th))
    g = g.resize((w, int(g.size[1] * w / g.size[0])), Image.LANCZOS); g.save(path, quality=86)

# ------------------------------------------------ 1. paletas sobre tintas
PAL = json.load(open(sys.argv[4]))
def tintas(cid, pal):
    c = canc[cid]; img = np.zeros((S, S, 3), np.float32)
    for t in c["tintas"]:
        a = rgba(t["archivo"])[..., 3:4]
        col = H(pal[t["tinta"]]) if pal else np.array(t["color"], np.float32) * 255
        img = img * (1 - a) + col * a
    return Image.fromarray(img.clip(0, 255).astype(np.uint8))
tiles = []
for cid in ("05_por_siempre", "04_cordon", "02_mi_raiz"):
    tiles.append(label(tintas(cid, None), "Original", canc[cid]["titulo"]))
    for p in PAL:
        tiles.append(label(tintas(cid, p["tintas"]), p["nombre"], p["familia"]))
grid(tiles, len(PAL) + 1, f"{OUT}/paletas.jpg", w=2400)

# ------------------------------------------------ escena compuesta (para efectos)
def escena(cid, off=None, s=S):
    c = canc[cid]; img = np.zeros((s, s, 3), np.float32)
    for i, l in enumerate(c["escena"]):
        L = rgba(l["archivo"], s)
        if off:
            dx, dy, sc = off(l)
            M = Image.fromarray((L * 255).astype(np.uint8), "RGBA")
            cx = cy = s / 2
            a_ = 1 / sc
            M = M.transform((s, s), Image.AFFINE, (a_, 0, cx - a_ * (cx + dx), 0, a_, cy - a_ * (cy + dy)), Image.BILINEAR)
            L = np.asarray(M).astype(np.float32) / 255
        a = L[..., 3:4]; img = img * (1 - a) + L[..., :3] * 255 * a
    return img

def samp(img, X, Y):
    h, w = img.shape[:2]
    X = np.clip(X, 0, w - 1).astype(np.int32); Y = np.clip(Y, 0, h - 1).astype(np.int32)
    return img[Y, X]

def hue_rot(img, deg):
    a = math.radians(deg); k = 1 / math.sqrt(3); c, s_ = math.cos(a), math.sin(a)
    M = np.array([[c + (1 - c) / 3, (1 - c) / 3 - k * s_, (1 - c) / 3 + k * s_],
                  [(1 - c) / 3 + k * s_, c + (1 - c) / 3, (1 - c) / 3 - k * s_],
                  [(1 - c) / 3 - k * s_, (1 - c) / 3 + k * s_, c + (1 - c) / 3]])
    return (img @ M.T).clip(0, 255)

base = escena("05_por_siempre")
yy, xx = np.mgrid[0:S, 0:S].astype(np.float32)
cx = cy = S / 2
fx = []
fx.append(label(Image.fromarray(base.astype(np.uint8)), "Sin efecto"))
# caleidoscopio 6 gajos
r = np.hypot(xx - cx, yy - cy); th = np.arctan2(yy - cy, xx - cx); seg = math.pi / 3
t2 = np.abs(((th % seg) + seg) % seg - seg / 2)
kal = samp(base, cx + r * np.cos(t2 + 0.3), cy + r * np.sin(t2 + 0.3))
fx.append(label(Image.fromarray(kal.astype(np.uint8)), "Caleidoscopio", "6 gajos; giro al tempo"))
# prisma: separación RGB radial
pr = np.stack([samp(base, cx + (xx - cx) * k, cy + (yy - cy) * k)[..., i] for i, k in enumerate((1.03, 1.0, 0.97))], -1)
fx.append(label(Image.fromarray(pr.astype(np.uint8)), "Prisma dub", "canales RGB se separan (eco de color)"))
# ondas
wv = samp(base, xx + 14 * np.sin(yy / 23 + 1) + 6 * np.sin(yy / 7), yy + 12 * np.cos(xx / 29) + 5 * np.sin(xx / 9 + yy / 13))
fx.append(label(Image.fromarray(wv.astype(np.uint8)), "Ondas (Raíz)", "efecto probado en The Hub"))
# túnel: eco con zoom y giro (suma de copias)
acc = base.copy(); wsum = 1.0
for i in range(1, 7):
    z = 1 - 0.07 * i; ang = 0.06 * i; ca, sa = math.cos(ang), math.sin(ang)
    X = cx + ((xx - cx) * ca - (yy - cy) * sa) / z; Y = cy + ((xx - cx) * sa + (yy - cy) * ca) / z
    w_ = 0.75 ** i; acc = acc + hue_rot(samp(base, X, Y), 40 * i) * w_; wsum += w_
fx.append(label(Image.fromarray((acc / wsum * 1.25).clip(0, 255).astype(np.uint8)), "Túnel", "feedback con zoom, giro y color"))
# rotación de color por luminancia (gradiente psicodélico)
lum = base.mean(-1, keepdims=True) / 255
hs = np.stack([hue_rot(base, d) for d in (0, 120, 240)], 0)
k_ = (lum[..., 0] * 3).astype(int).clip(0, 2)
rot = np.take_along_axis(hs, k_[None, ..., None].repeat(3, -1), 0)[0]
fx.append(label(Image.fromarray(rot.astype(np.uint8)), "Arcoíris", "el color gira según la luz"))
grid(fx, 3, f"{OUT}/efectos.jpg", w=1800)

# ------------------------------------------------ virar / profundidad (2.5D)
vt = []
for nombre, V, Z in (("Virar ←", -1, 0), ("En reposo", 0, 0), ("Virar →", 1, 0), ("Separar capas", 0, 1)):
    def off(l, V=V, Z=Z):
        p = l["prof"]; dx = V * (p - 0.3) * 70; sc = 1 + Z * abs(p - 0.3) * 0.35 + 0.06
        dy = -Z * (p - 0.3) * 30
        return dx, dy, sc
    vt.append(label(Image.fromarray(escena("05_por_siempre", off).clip(0, 255).astype(np.uint8)), nombre,
                    "cada capa se mueve según su profundidad"))
grid(vt, 4, f"{OUT}/virar.jpg", w=2000)

# ------------------------------------------------ logo
a = np.load(f"{LOGO}/logo_a.npy"); b = np.load(f"{LOGO}/logo_b.npy")
crop = (340, 400, 840, 780)
a = a[crop[1]:crop[3], crop[0]:crop[2]]; b = b[crop[1]:crop[3], crop[0]:crop[2]]
def logo_rgba(fill, ink="#000000", scale=1.0, rot=0):
    h, w = a.shape
    rgb = H(fill) * a[..., None] + H(ink) * b[..., None]
    al = (a + b).clip(0, 1)
    rgb = np.where(al[..., None] > 0, rgb / np.maximum(al[..., None], 1e-3), 0)
    im = Image.fromarray(np.dstack([rgb.clip(0, 255), al * 255]).astype(np.uint8), "RGBA")
    im = im.resize((int(w * scale), int(h * scale)), Image.LANCZOS)
    return im.rotate(rot, expand=True, resample=Image.BICUBIC)
lt = []
# a) aparición al centro sobre la escena
sc = Image.fromarray(base.astype(np.uint8)).convert("RGBA")
L = logo_rgba("#fec515", scale=0.95); sc.alpha_composite(L, ((S - L.size[0]) // 2, (S - L.size[1]) // 2))
lt.append(label(sc.convert("RGB"), "Aparición", "al centro, al golpe, color de marca"))
# b) stickers
des = Image.fromarray(escena("03_desierto").astype(np.uint8)).convert("RGBA")
rng = np.random.default_rng(4)
for col, (x, y), rr, s_ in zip(["#fe99fc", "#fec515", "#eb542b", "#034e00", "#fe99fc"],
                               [(40, 70), (360, 120), (90, 400), (400, 430), (230, 260)], [-14, 9, 6, -8, 3], [0.42, 0.36, 0.4, 0.34, 0.3]):
    des.alpha_composite(logo_rgba(col, scale=s_, rot=rr), (x, y))
lt.append(label(des.convert("RGB"), "Stickers", "pegados sobre la escena, uno por golpe"))
# c) ciclo de color al tempo (como AllLogos.mov) sobre fondos de marca
strip = Image.new("RGB", (S, S), (32, 32, 32))
combos = [("#034e00", "#fec515"), ("#fec515", "#fe99fc"), ("#eb542b", "#034e00"), ("#202020", "#fe99fc")]
for i, (bgc, fc) in enumerate(combos):
    tile = Image.new("RGBA", (S // 2, S // 2), tuple(int(v) for v in H(bgc)) + (255,))
    L = logo_rgba(fc, scale=0.55); tile.alpha_composite(L, ((S // 2 - L.size[0]) // 2, (S // 2 - L.size[1]) // 2))
    strip.paste(tile.convert("RGB"), ((i % 2) * S // 2, (i // 2) * S // 2))
lt.append(label(strip, "Cortinilla", "cambia de color en cada beat"))
# d) sello de serigrafía con mal registro, en la paleta de la canción
cord = Image.fromarray(escena("04_cordon").astype(np.uint8)).convert("RGBA")
la = logo_rgba("#d6c08e", ink="#d6c08e", scale=0.8); lb = logo_rgba("#885951", ink="#363636", scale=0.8)
px, py = (S - la.size[0]) // 2, int(S * 0.62)
cord.alpha_composite(la, (px + 7, py - 5)); cord.alpha_composite(lb, (px, py))
lt.append(label(cord.convert("RGB"), "Sello serigrafía", "en las tintas de la canción, con mal registro"))
grid(lt, 4, f"{OUT}/logo.jpg", w=2000)
print("ok")
