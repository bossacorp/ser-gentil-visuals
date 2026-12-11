#!/usr/bin/env python3
"""
build_motor.py — genera patches/ser_gentil_motor.maxpat (motor de visuales v0.4) con tools/maxpat_builder.py.

  python3 patches/build_motor.py

v0.2: LPD8 en dos bancos (A escena · B viaje), efectos psicodélicos por shader, logo y cortinilla,
interfaz nueva (panel "Ahora", bancos verde/rojo con descripciones, vista previa).
v0.4: lados en espejo (pantalla completa), barra de FOCO (B-K6/K7 = ajustes del último efecto),
"tomar perillas" opcional, logo en su propio nodo (2.ª entrada del shader) con lugar y color.

Cadena de imagen (la misma que funcionó en función en The Hub, 2026-11-26):
  capas (jit.gl.videoplane escena @transform_reset 1) → jit.gl.node escena @capture 1
  → jit.gl.slab fx_sergentil.jxs → jit.gl.videoplane ser_gentil @transform_reset 2 → ventana
  logo (jit.gl.videoplane logo) → jit.gl.node logo @capture 1 @erase_color 0 0 0 0 → 2.ª entrada del shader
  flash y negro se dibujan después del shader (no los afecta ningún efecto).
El patch abre en modo presentación. La lógica vive en patches/motor.js.
"""
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent
sys.path.insert(0, str(ROOT / "tools"))
from maxpat_builder import Patch  # noqa: E402
import json  # noqa: E402

CTX, NODO = "ser_gentil", "escena"
N_ESC, N_TIN = 8, 5
LOGO = json.loads((ROOT / "marca" / "logo.json").read_text())
GRIS = [0.72, 0.72, 0.72, 1.0]
BLANCO = [0.95, 0.95, 0.95, 1.0]

PADS = {
    "A": [("Negro", "Pánico: funde a negro / regresa"), ("Segura", "Todo a calma: efectos fuera, perillas a su valor base"),
          ("Golpe", "Flash blanco; la fuerza del golpe es la intensidad"), ("Aislar", "Mantener: el entorno se oscurece, quedan las figuras"),
          ("Tintas", "Escena ↔ tintas de serigrafía (recoloreables)"), ("Registro", "Golpe de mal registro: las tintas se desfasan"),
          ("Tap", "Tap tempo: 2 o más golpes al pulso"), ("Paleta", "Siguiente paleta de la familia (K7 decide cuánto)")],
    "B": [("Negro", "Pánico: igual que en el banco A"), ("Segura", "Todo a calma: igual que en el banco A"),
          ("Caleido", "Caleidoscopio que gira al tempo · K6 giro · K7 gajos (con 4 = Prisma)"),
          ("Ondas", "La imagen ondula como agua · K6 velocidad · K7 frecuencia (con 3 = Prisma)"),
          ("Arcoíris", "El color gira según la luz · K6 velocidad · K7 tono (con 6 = Recorrido)"),
          ("Túnel", "Espiral (eco que crece y gira) · K6 giro · K7 profundidad (con 5 = Recorrido)"),
          ("Logo", "Logo Ser Gentil (otra vez = se va) · K6 lugar (9) · K7 color"),
          ("Familia", "Siguiente familia de paletas: Reggae · Pop · Compatibles")],
}
KNOBS = {
    "A": [("Encuadre", "0 = arte completo · 1 = llena 16:9 con paneo", 0.0), ("Deriva", "Fondo, nubes, mar y rocas se desplazan", 0.3),
          ("Figuras", "Flotar · respirar · bailar de los personajes", 0.35), ("Destellos", "Estrellas y fuego", 0.3),
          ("Mecer", "Árbol, yuca, barco y lunas", 0.3), ("Eco", "Estelas (eco dub)", 0.0),
          ("Paleta", "0 = colores originales · 1 = paleta elegida", 0.0), ("Master", "Brillo general · 0 = negro", 1.0)],
    "B": [("Virar", "Gira el diorama: centro = quieto", 0.5), ("Separar", "Las capas se abren hacia el público", 0.0),
          ("Fig ↔", "Mueve las figuras a izquierda/derecha (centro = su lugar)", 0.5),
          ("Fig ↕", "Mueve las figuras arriba/abajo (centro = su lugar)", 0.5),
          ("Viaje", "Cuánto de los efectos encendidos: 0 sutil · 1 clímax", 0.0),
          ("Ajuste 1", "Del FOCO (último efecto encendido). General: velocidad de los efectos", 0.5),
          ("Ajuste 2", "Del FOCO (último efecto encendido). General: tono de toda la imagen", 0.0),
          ("Master", "El mismo Master del banco A", 1.0)],
}
UI_SEL = ["dialA", "dialB", "ledA", "ledB", "titulo", "guion", "banco", "panelA", "panelB", "efectos", "paleta",
          "swatch", "beat", "status", "menu", "cortauto", "entauto", "previa", "foco", "tomar", "lados", "logocapa", "grid"]

p = Patch("Ser Gentil — motor de visuales v0.5 · The Grid", target=8, size=(1300, 860))


def hint(bid, text):
    for b in p.boxes:
        if b["box"]["id"] == bid:
            b["box"]["hint"] = text
            return bid


p.title_block(pres_xy=(20, 8), subtitle="LPD8 en dos bancos · banco A (verde) = escena · banco B (rojo) = viaje · "
                                       "lógica en motor.js · efectos en fx_sergentil.jxs")

# ------------------------------------------------------------------ paneles de presentación (fondo)
p.panel((20, 60, 900, 122), x=2600, y=40)                           # AHORA
p.panel((930, 60, 350, 300), x=2600, y=180)                         # SALIDA
panelA = p.panel((20, 190, 445, 362), color=(0.12, 0.32, 0.16, 1.0), x=2600, y=500)
panelB = p.panel((475, 190, 445, 362), color=(0.14, 0.09, 0.09, 1.0), x=2600, y=840)
p.panel((930, 370, 350, 186), x=2600, y=1180)                       # CANCIÓN
p.panel((930, 564, 350, 186), x=2600, y=1350)                       # TÉCNICO

# ------------------------------------------------------------------ MOTOR (js)
p.section("CONTROL: motor.js — canciones, bancos del LPD8, animación, efectos (ver patches/motor.js)", 30, 330, w=640)
js = p.obj("js motor.js", 30, 360, w=640, io=(1, 28))

p.section("INICIO: carga configuración, logo y la primera canción", 30, 60, w=420)
lb = p.obj("loadbang", 30, 90)
dfl = p.obj("deferlow", 30, 120)
m_init = p.msg("init", 30, 150)
p.connect(lb, 0, dfl, 0); p.connect(dfl, 0, m_init, 0); p.connect(m_init, 0, js, 0)
m_on = p.msg("1", 120, 120)
qm = p.obj("qmetro 16", 120, 150)
p.connect(lb, 0, m_on, 0); p.connect(m_on, 0, qm, 0); p.connect(qm, 0, js, 0)
p.comment("qmetro 16 = ~60 cuadros/s de animación", 200, 152, w=260, color=GRIS)

# ------------------------------------------------------------------ SALIDA: mundo, nodo, shader
p.section("SALIDA: jit.world → proyector (arrastra la ventana 'ser_gentil' y activa pantalla completa)", 1100, 40, w=560)
world = p.obj(f"jit.world {CTX} @enable 1 @dim 1920 1080 @fsmenubar 0 @erase_color 0 0 0 1 @output_texture 1",
              1100, 200, w=560)
p.section("EFECTOS: las capas se dibujan en el nodo 'escena' → shader → pantalla (igual que en The Hub)", 1100, 250, w=620)
nodo = p.obj(f"jit.gl.node {CTX} @name {NODO} @capture 1 @erase_color 0 0 0 1", 1100, 280, w=420, io=(1, 2))
slab = p.obj(f"jit.gl.slab {CTX} @file fx_sergentil.jxs", 1100, 320, w=300)
final = p.obj(f"jit.gl.videoplane {CTX} @transform_reset 2 @depth_enable 0 @blend_enable 0 @layer 1", 1100, 360, w=440)
nodo_logo = p.obj(f"jit.gl.node {CTX} @name logo @capture 1 @erase_color 0 0 0 0", 1560, 280, w=380, io=(1, 2))
p.connect(nodo, 0, slab, 0)
p.connect(nodo_logo, 0, slab, 1)
p.connect(slab, 0, final, 0)
p.connect(js, 23, slab, 0)
p.comment("param espejo / ladoi / ladod / ondas / tondas / ondasfrec / caleido / gajos / giro / prisma / arcoiris / "
          "tarco / tono / pulso / logocapa ← motor.js salida 23", 1420, 320, w=520, color=GRIS)
p.comment("nodo 'logo' (fondo transparente) → 2.ª entrada del shader: el logo no se refleja en los lados",
          1560, 250, w=420, color=GRIS)
p.connect(js, 17, world, 0)

t_render = p.ui("toggle", 1100, 90, 24, 24, pres=(942, 92, 22, 22))
m_render = p.msg("enable $1", 1100, 125)
p.connect(t_render, 0, m_render, 0); p.connect(m_render, 0, world, 0)
m_set1 = p.msg("set 1", 1160, 90)
p.connect(lb, 0, m_set1, 0); p.connect(m_set1, 0, t_render, 0)
p.comment("Render", 1128, 92, w=60, pres=(966, 94, 60, 20), size=11.0)
t_fs = p.ui("toggle", 1220, 90, 24, 24, pres=(1030, 92, 22, 22))
hint(t_fs, "Pantalla completa en la pantalla donde esté la ventana 'ser_gentil' (Esc o tecla f la alterna)")
m_fs = p.msg("fullscreen $1", 1220, 125)
p.connect(t_fs, 0, m_fs, 0); p.connect(m_fs, 0, world, 0)
p.comment("Pantalla completa", 1250, 92, w=120, pres=(1054, 94, 120, 20), size=11.0)
fps = p.ui("jit.fpsgui", 1500, 90, 80, 35, pres=(1190, 88, 80, 30))
p.connect(world, 0, fps, 0)
p.comment("SALIDA (proyector)", 1100, 10, w=200, pres=(942, 66, 300, 20), bold=True)
t_prev = p.ui("toggle", 1400, 90, 24, 24, pres=(942, 124, 22, 22))
hint(t_prev, "Muestra aquí lo que sale al proyector. Cuesta algunos fps: apágala si hace falta.")
p.comment("Vista previa (cuesta fps)", 1428, 92, w=170, pres=(966, 126, 200, 20), size=11.0)
g_prev = p.obj("gate 1", 1400, 160)
p.connect(t_prev, 0, g_prev, 0); p.connect(world, 0, g_prev, 1)
pw = p.ui("jit.pwindow", 1400, 400, 320, 180, pres=(945, 152, 320, 180))
p.connect(g_prev, 0, pw, 0)
p.comment("Arrastra la ventana 'ser_gentil' al proyector y activa pantalla completa.",
          1100, 160, w=280, pres=(942, 334, 330, 20), size=10.0, color=GRIS)

# ------------------------------------------------------------------ CAPAS: escena y tintas (en el nodo)
p.section("CAPAS (en el nodo 'escena'): js → [route m v] → m: jit.matrix (carga PNG) · v: jit.gl.videoplane",
          30, 420, w=760)
y = 450


def capa(out, layer, w, h, etiqueta, nodo=NODO):
    global y
    r = p.obj("route m v", 30, y)
    mat = p.obj(f"jit.matrix 4 char {w} {h}", 130, y)
    vp = p.obj(f"jit.gl.videoplane {nodo} @layer {layer} @blend_enable 1 @depth_enable 0 @transform_reset 1 "
               f"@enable 0 @interp 1", 340, y)
    p.connect(js, out, r, 0); p.connect(r, 0, mat, 0); p.connect(r, 1, vp, 0); p.connect(mat, 0, vp, 0)
    p.comment(etiqueta, 1000, y, w=200, color=GRIS)
    y += 30


for k in range(N_ESC):
    capa(k, 10 + k, 2048, 2048, f"escena slot {k}")
for j in range(N_TIN):
    capa(N_ESC + j, 20 + j, 2048, 2048, f"tinta slot {j}")

p.section("EN EL NODO: eco/túnel (cuadro anterior encima), marco, cortinilla y logo", 30, y + 10, w=640)
y += 40
eco = p.obj(f"jit.gl.videoplane {NODO} @layer 40 @blend_enable 1 @depth_enable 0 @transform_reset 1 @enable 0 "
            f"@interp 1 @color 1 1 1 0", 340, y)
p.connect(world, 0, eco, 0); p.connect(js, 13, eco, 0)
p.comment("eco dub / túnel: textura de jit.world → plano semitransparente", 1000, y, w=360, color=GRIS)
y += 30
for o, lab in ((18, "marco izq."), (19, "marco der.")):
    g = p.obj(f"jit.gl.gridshape {NODO} @shape plane @layer 50 @blend_enable 1 @depth_enable 0 @lighting_enable 0 "
              f"@transform_reset 1 @color 0 0 0 1 @scale 2 2 1", 340, y)
    p.connect(js, o, g, 0)
    p.comment(lab + ": barra del color de la canción (se ve con 'lados en espejo' apagado)", 1000, y, w=360, color=GRIS)
    y += 30
g = p.obj(f"jit.gl.gridshape {NODO} @shape plane @layer 55 @blend_enable 1 @depth_enable 0 @lighting_enable 0 "
          f"@transform_reset 1 @color 0 0 0 0 @scale 3 3 1 @enable 0", 340, y)
p.connect(js, 22, g, 0)
p.comment("cortinilla: fondo de color de marca (cambia con el beat)", 1000, y, w=360, color=GRIS)
y += 30
capa(20, 56, LOGO["ancho"], LOGO["alto"], "logo: línea y sombra (nodo 'logo')", nodo="logo")
capa(21, 57, LOGO["ancho"], LOGO["alto"], "logo: relleno (nodo 'logo')", nodo="logo")

p.section("VIDEOS (v0.3): js → [route m v] → m: jit.movie (read/start/stop/frame) · v: jit.gl.videoplane", 30, y + 10, w=760)
y += 40
for out, layer, lab in ((24, 30, "video ENTRADA de la canción (8 s)"), (25, 31, "video RECORRIDO de la portada (loop)"),
                        (26, 58, "video PREVIA antes del show (entrevista + portadas, 16:9)")):
    r = p.obj("route m v", 30, y)
    mov = p.obj(f"jit.movie @output_texture 1 @drawto {CTX} @autostart 0 @loop 0 @vol 0", 130, y, w=200, io=(1, 2))
    vp = p.obj(f"jit.gl.videoplane {NODO} @layer {layer} @blend_enable 1 @depth_enable 0 @transform_reset 1 "
               f"@enable 0 @interp 1", 340, y)
    p.connect(js, out, r, 0); p.connect(r, 0, mov, 0); p.connect(r, 1, vp, 0); p.connect(mov, 0, vp, 0)
    p.connect(qm, 0, mov, 0)
    p.comment(lab, 1000, y, w=360, color=GRIS)
    y += 30

p.section("DESPUÉS DEL SHADER (en la ventana): flash y negro — ningún efecto los toca", 30, y + 10, w=640)
y += 40
for o, (lab, col, layer) in ((14, ("flash", "1 1 1 0", 60)), (15, ("negro / master / cambio de canción", "0 0 0 1", 70))):
    g = p.obj(f"jit.gl.gridshape {CTX} @shape plane @layer {layer} @blend_enable 1 @depth_enable 0 @lighting_enable 0 "
              f"@transform_reset 1 @color {col} @scale 3 3 1", 340, y)
    p.connect(js, o, g, 0)
    p.comment(lab, 1000, y, w=360, color=GRIS)
    y += 30

# ------------------------------------------------------------------ INTERFAZ: ruteo de la salida 16
p.section("INTERFAZ: js salida 16 → panel Ahora, bancos, diales, luces, paleta, estado", 1700, 40, w=520)
r_ui = p.obj("route " + " ".join(UI_SEL), 1700, 70, w=640)
p.connect(js, 16, r_ui, 0)
U = {n: i for i, n in enumerate(UI_SEL)}


def a_set(sel, dst, x, yy, pre="prepend set"):
    pr = p.obj(pre, x, yy, w=110)
    p.connect(r_ui, U[sel], pr, 0); p.connect(pr, 0, dst, 0)


# --- AHORA
p.comment("AHORA", 2600, 10, w=80, pres=(30, 64, 80, 18), size=10.0, bold=True, color=GRIS)
titulo = p.comment("—", 1700, 120, w=520, h=36, pres=(30, 80, 520, 36), size=24.0, bold=True)
a_set("titulo", titulo, 1700, 100)
guion = p.comment("", 1700, 170, w=870, h=36, pres=(30, 118, 870, 36), size=11.0, color=GRIS)
a_set("guion", guion, 1820, 100)
banco = p.comment("BANCO A · ESCENA", 1700, 220, w=260, pres=(570, 66, 300, 22), size=13.0, bold=True)
a_set("banco", banco, 1940, 100)
beat = p.panel((880, 68, 20, 20), color=(0.3, 0.25, 0.1, 1.0), x=2240, y=100)
a_set("beat", beat, 2060, 100, pre="prepend bgcolor")
p.comment("Efectos:", 1700, 250, w=70, pres=(570, 92, 70, 20), size=11.0, color=GRIS)
efectos = p.comment("sin efectos", 1780, 250, w=300, pres=(632, 92, 280, 20), size=11.0, bold=True)
a_set("efectos", efectos, 2180, 100)
p.comment("Paleta:", 1700, 280, w=60, pres=(30, 156, 60, 20), size=11.0, color=GRIS)
paleta = p.comment("—", 1760, 280, w=300, pres=(86, 156, 300, 20), size=11.0, bold=True)
a_set("paleta", paleta, 2300, 100)
r_sw = p.obj("route 0 1 2 3 4", 2300, 140)
p.connect(r_ui, U["swatch"], r_sw, 0)
for i in range(5):
    sw = p.panel((390 + i * 26, 156, 22, 18), color=(0.5, 0.5, 0.5, 1.0), x=2300 + i * 30, y=200)
    pr = p.obj("prepend bgcolor", 2300 + i * 30, 170, w=28)
    p.connect(r_sw, i, pr, 0); p.connect(pr, 0, sw, 0)
p.comment("papel · masa · segunda · luz · línea", 2300, 230, w=220, pres=(526, 156, 260, 20), size=9.0, color=GRIS)

# --- foco (v0.4): qué hacen B-K6 y B-K7 ahora mismo
p.panel((20, 558, 900, 28), color=(0.30, 0.22, 0.05, 1.0), x=2600, y=1600)
foco_txt = p.comment("FOCO GENERAL", 1700, 300, w=760, pres=(28, 562, 770, 22), size=13.0, bold=True,
                     color=[1.0, 0.85, 0.35, 1.0])
a_set("foco", foco_txt, 2540, 100)
m_gen = p.msg("foco general", 2460, 300, pres=(808, 561, 106, 22))
hint(m_gen, "Regresa B-K6/K7 a Velocidad y Tono generales sin apagar ningún efecto (tecla g)")
p.connect(m_gen, 0, js, 0)

# --- estado
st = p.msg("", 1700, 320, w=600, pres=(20, 592, 900, 26))
a_set("status", st, 2420, 100)

# --- bancos: pads y perillas como en el LPD8 (pads 5–8 arriba, 1–4 abajo · K1–K4 arriba, K5–K8 abajo)
a_set("panelA", panelA, 1700, 360, pre="prepend bgcolor")
a_set("panelB", panelB, 1820, 360, pre="prepend bgcolor")
r_dial = {"A": p.obj("route 0 1 2 3 4 5 6 7", 1700, 400), "B": p.obj("route 0 1 2 3 4 5 6 7", 1900, 400)}
r_led = {"A": p.obj("route 0 1 2 3 4 5 6 7", 2100, 400), "B": p.obj("route 0 1 2 3 4 5 6 7", 2300, 400)}
p.connect(r_ui, U["dialA"], r_dial["A"], 0); p.connect(r_ui, U["dialB"], r_dial["B"], 0)
p.connect(r_ui, U["ledA"], r_led["A"], 0); p.connect(r_ui, U["ledB"], r_led["B"], 0)

for bi, b in enumerate(("A", "B")):
    ox = 20 + bi * 455                     # origen del panel en presentación
    ex0 = 1700 + bi * 700                  # zona en la vista de edición
    titulo_b = "BANCO A · ESCENA (luz verde)" if b == "A" else "BANCO B · VIAJE (luz roja)"
    p.comment(titulo_b, ex0, 460, w=300, pres=(ox + 10, 196, 300, 20), size=12.0, bold=True, color=BLANCO)
    p.comment("PADS", ex0, 480, w=60, pres=(ox + 10, 218, 60, 16), size=9.0, color=GRIS)
    p.comment("PERILLAS", ex0 + 300, 480, w=80, pres=(ox + 228, 218, 80, 16), size=9.0, color=GRIS)
    for k, (nombre, desc) in enumerate(PADS[b]):
        col, top = k % 4, k >= 4
        px, py = ox + 10 + col * 53, (236 if top else 316)
        ex, ey = ex0 + col * 70, 500 + (0 if top else 120)
        btn = p.ui("button", ex, ey, 36, 36, pres=(px, py, 36, 36))
        hint(btn, f"{b}{k + 1} · {nombre}: {desc}")
        pre = p.obj(f"prepend uipad {b} {k}", ex, ey + 40, w=68)
        p.connect(btn, 0, pre, 0); p.connect(pre, 0, js, 0)
        led = p.ui("toggle", ex + 40, ey, 12, 12, pres=(px + 38, py, 12, 12))
        p.connect(r_led[b], k, led, 0)
        p.comment(f"{k + 1} {nombre}", ex, ey + 62, w=60, pres=(px - 2, py + 37, 56, 34), size=9.5, color=BLANCO)
    for k, (nombre, desc, init) in enumerate(KNOBS[b]):
        col, row = k % 4, k // 4
        px, py = ox + 226 + col * 54, 238 + row * 80
        ex, ey = ex0 + 300 + col * 70, 500 + row * 120
        d = p.dial(f"{b}{k + 1}_{nombre.replace(' ', '').replace('↔', 'H').replace('↕', 'V')}", nombre, ex, ey,
                   pres=(px, py, 44, 48), lo=0.0, hi=1.0, init=init)
        hint(d, f"{b} · K{k + 1} {nombre}: {desc}")
        pre = p.obj(f"prepend dial {b} {k}", ex, ey + 52, w=68)
        p.connect(d, 0, pre, 0); p.connect(pre, 0, js, 0)
        ps = p.obj("prepend set", ex, ey + 76, w=68)
        p.connect(r_dial[b], k, ps, 0); p.connect(ps, 0, d, 0)
        p.comment(f"K{k + 1}", ex + 46, ey, w=26, pres=(px + 44, py + 2, 24, 16), size=9.0, color=GRIS)
    # leyenda: qué hace cada control (lo mismo está en los hints)
    ley = "\n".join([f"{k + 1} {n}: {d}" for k, (n, d) in enumerate(PADS[b])] +
                    [f"K{k + 1} {n}: {d}" for k, (n, d, _) in enumerate(KNOBS[b])])
    p.comment(ley, ex0, 760, w=430, h=150, pres=(ox + 10, 392, 428, 156), size=8.0, color=BLANCO)

# --- canción y cortinilla
p.comment("CANCIÓN", 1700, 940, w=100, pres=(942, 376, 300, 20), bold=True)
um = p.ui("umenu", 1700, 970, 320, 24, pres=(942, 398, 326, 24))
p.connect(r_ui, U["menu"], um, 0)
pre_c = p.obj("prepend cancion", 1700, 1000)
p.connect(um, 0, pre_c, 0); p.connect(pre_c, 0, js, 0)
t_cort = p.ui("toggle", 1700, 1030, 20, 20, pres=(942, 430, 20, 20))
hint(t_cort, "Al cambiar de canción entra la cortinilla de Ser Gentil (en vez de negro)")
pre_ca = p.obj("prepend cortauto", 1730, 1030)
p.connect(t_cort, 0, pre_ca, 0); p.connect(pre_ca, 0, js, 0)
a_set("cortauto", t_cort, 1850, 1030)
p.comment("cortinilla en los cambios", 1760, 1060, w=170, pres=(966, 431, 170, 20), size=10.0)
m_cort = p.msg("cortinilla", 1900, 1060, pres=(1150, 430, 110, 22))
hint(m_cort, "Pone o quita la cortinilla de Ser Gentil (tecla c). Útil entre canciones.")
p.connect(m_cort, 0, js, 0)
t_ent = p.ui("toggle", 1700, 1120, 20, 20, pres=(942, 454, 20, 20))
hint(t_ent, "Al cambiar de canción suena la animación de la portada (8 s) y se funde en las capas")
pre_ea = p.obj("prepend entauto", 1730, 1120)
p.connect(t_ent, 0, pre_ea, 0); p.connect(pre_ea, 0, js, 0)
a_set("entauto", t_ent, 1850, 1120)
p.comment("entrada animada", 1760, 1120, w=170, pres=(966, 455, 170, 20), size=10.0)
m_pre = p.msg("previa", 1900, 1120, pres=(1150, 454, 110, 22))
hint(m_pre, "Antes del show: entrevista (sin audio) + animación de portadas en loop. Otra vez = se quita.")
p.connect(m_pre, 0, js, 0)
t_pre = p.ui("toggle", 2020, 1120, 16, 16, pres=(1262, 457, 14, 14))
a_set("previa", t_pre, 2050, 1150)
t_lad = p.ui("toggle", 1700, 1150, 20, 20, pres=(942, 478, 20, 20))
hint(t_lad, "Encendido: los lados de la pantalla muestran el reflejo del arte (pantalla completa). Apagado: barras del color de la canción. Tecla e.")
pre_la = p.obj("prepend lados", 1730, 1150)
p.connect(t_lad, 0, pre_la, 0); p.connect(pre_la, 0, js, 0)
a_set("lados", t_lad, 1850, 1150)
p.comment("lados en espejo", 1760, 1150, w=150, pres=(966, 479, 130, 20), size=10.0)
t_tom = p.ui("toggle", 1700, 1180, 20, 20, pres=(1100, 478, 20, 20))
hint(t_tom, "Encendido: cada perilla espera a pasar por su valor antes de mandar (v0.3). Apagado: manda en cuanto se mueve, con suavizado. Tecla m.")
pre_to = p.obj("prepend tomar", 1730, 1180)
p.connect(t_tom, 0, pre_to, 0); p.connect(pre_to, 0, js, 0)
a_set("tomar", t_tom, 1850, 1180)
p.comment("tomar perillas", 1760, 1180, w=150, pres=(1124, 479, 140, 20), size=10.0)
p.comment("Teclas: 1–5 canción · 0 negro · espacio golpe · t tap · c cortinilla · l logo · k caleido · p prisma · "
          "r recorrido · v previa · b banco · g foco general · e lados · m tomar · f pantalla completa",
          1700, 1090, w=330, pres=(942, 504, 330, 48), size=9.0, color=GRIS)
kobj = p.obj("key", 2100, 970, io=(1, 4))
pre_k = p.obj("prepend key", 2100, 1000)
p.connect(kobj, 0, pre_k, 0); p.connect(pre_k, 0, js, 0)

# ------------------------------------------------------------------ TÉCNICO: MIDI
p.section("MIDI: LPD8 → js (note/cc). Mapa en patches/lpd8_map.json (pads A, pads B, perillas)", 30, 220, w=620)
nin = p.obj("notein", 30, 250)
pk_n = p.obj("pack 0 0 0", 30, 280)
pre_n = p.obj("prepend note", 30, 305)
for i in range(3):
    p.connect(nin, i, pk_n, i)
p.connect(pk_n, 0, pre_n, 0); p.connect(pre_n, 0, js, 0)
cin = p.obj("ctlin", 200, 250)
pk_c = p.obj("pack 0 0 0", 200, 280)
pre_cc = p.obj("prepend cc", 200, 305)
for i in range(3):
    p.connect(cin, i, pk_c, i)
p.connect(pk_c, 0, pre_cc, 0); p.connect(pre_cc, 0, js, 0)
p.comment("TÉCNICO", 700, 220, w=200, pres=(942, 570, 200, 18), bold=True)
p.port_menu("Puerto MIDI del LPD8 (vacío = todos)", [nin, cin], 700, 250, pres=(942, 608, 220, 22))
m_apr = p.msg("aprender", 700, 360, pres=(1170, 608, 90, 22))
hint(m_apr, "Pads del banco A (verde) 1–8, luego banco B (rojo) 1–8, luego perillas 1–8, en orden")
p.connect(m_apr, 0, js, 0)
m_rec = p.msg("init", 800, 360, pres=(1170, 582, 90, 22))
hint(m_rec, "Recarga canciones, paletas, logo y mapa del LPD8")
p.connect(m_rec, 0, js, 0)
p.midi_monitor(x=700, y=470, pres=(942, 640))
p.comment("Si un control no responde: compara el monitor con patches/lpd8_map.json o usa 'aprender'. "
          "Banco B esperado: notas 44–51.", 700, 540, w=360, pres=(942, 686, 210, 60), size=9.0, color=GRIS)
t_lc = p.ui("toggle", 700, 600, 18, 18, pres=(1156, 690, 18, 18))
hint(t_lc, "Logo en su propio nodo (v0.4): puede ir a los lados sin reflejarse. Si al encender el logo la imagen se ve rara o negra, apágalo: el logo vuelve a la escena como en v0.3.")
pre_lc = p.obj("prepend logocapa", 730, 600)
p.connect(t_lc, 0, pre_lc, 0); p.connect(pre_lc, 0, js, 0)
a_set("logocapa", t_lc, 850, 600)
p.comment("logo en capa propia", 760, 600, w=120, pres=(1176, 690, 100, 30), size=9.0)

# ------------------------------------------------------------------ THE GRID (v0.5): el público desde su celular
p.section("THE GRID: toques del público (Grid Server → OSC :9000) → js · compás y canción del js → Grid Server :9100",
          700, 650, w=620)
udp_in = p.obj("udpreceive 9000", 700, 680)
p.connect(udp_in, 0, js, 0)
udp_out = p.obj("udpsend 192.168.1.10 9100", 900, 740, w=180)
p.connect(js, 27, udp_out, 0)
m_host = p.msg("host 192.168.1.10", 900, 710, pres=(1060, 722, 140, 22))
hint(m_host, "IP de la Linux Mint (la que corre el Grid Server). Edítala con doble clic y dale clic.")
p.connect(m_host, 0, udp_out, 0)
t_grid = p.ui("toggle", 700, 740, 18, 18, pres=(942, 724, 18, 18))
hint(t_grid, "Encendido: los toques del público mueven la escena y el motor manda el compás (tap tempo) y la canción al Grid Server.")
pre_grid = p.obj("prepend grid", 730, 740)
p.connect(t_grid, 0, pre_grid, 0); p.connect(pre_grid, 0, js, 0)
a_set("grid", t_grid, 820, 770)
p.comment("The Grid → IP Linux Mint:", 760, 740, w=120, pres=(962, 724, 100, 20), size=9.0)
p.comment("No abras grid-router.maxpat en esta misma Mac: los dos escuchan el puerto 9000. "
          "Contrato: /grid/visual|fx|vote/1-3 entra · /show/bar y /show/song salen. Detalle en docs/the_grid.md",
          700, 800, w=420, color=GRIS)

# ------------------------------------------------------------------ CÓMO USAR
p.usage_notes([
    "Antes: en la raíz del repo  python3 tools/assets.py pull. Abre este patch desde patches/ (busca motor.js y fx_sergentil.jxs aquí).",
    "Banco A (luz verde) = la escena de cada canción. Banco B (luz roja) = el viaje: efectos, virar, logo. Negro, Segura y Master, iguales en ambos.",
    "Perillas: mandan en cuanto se mueven (suave). 'tomar perillas' = esperan a pasar por su valor, como en v0.3.",
    "FOCO: el último efecto que encendiste (o el logo). B-K6 y B-K7 son sus ajustes; la barra amarilla dice cuáles. g = General.",
    "Viaje (B · K5) sube todos los efectos a la vez. B3 + B4 juntos = Prisma · B5 + B6 = Recorrido. Tap tempo (A7) marca el pulso.",
    "The Grid (técnico): celulares → verde destaca un personaje · amarilla golpe al compás · roja viaje de 16 compases. Tap tempo = compás. docs/the_grid.md",
    "Detalle: docs/operacion.md · Ensayo: docs/ensayo_v0.4.md",
], pres=(20, 624, 900, 126), x=1700, y=1200)

warnings = p.validate()
for w in warnings:
    print(w)
out = HERE / "ser_gentil_motor.maxpat"
p.save(out)
p.save_wiring_md(HERE / "ser_gentil_motor_cables.md")
print("ok:", out.name, "·", len(p.boxes), "objetos ·", len(p.lines), "cables")
