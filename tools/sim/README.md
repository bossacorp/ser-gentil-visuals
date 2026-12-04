# sim — probar motor.js sin Max

Simulador mínimo del entorno `js` de Max (salidas, archivos, reloj) en Node; igual que Max, no deja usar
salidas mientras se carga el script.

```
node tools/sim/sim_motor.js "$PWD"          # 29 comprobaciones: bancos, tomar, combo Prisma, cortinilla, logo, paletas, aprender
node tools/sim/sim_frame.js "$PWD" <canción 0-4> <segundos> '<K1..K8 banco A>' '<K1..K8 banco B>' [A5,B3,...] \
  | python3 -I tools/sim/render_frame.py cuadro.jpg    # cuadro 1920x1080 con capas, logo, cortinilla y el shader portado a numpy
```
Ej. caleidoscopio con virar en *Por siempre*:
`node tools/sim/sim_frame.js "$PWD" 4 2 '[0,0.3,0.35,0.3,0.3,0,0,1]' '[0.9,0.6,0.5,0.5,0.7,0.5,0,1]' B3 | python3 -I tools/sim/render_frame.py c.jpg`

`previews_v02.py` genera las vistas previas de la propuesta (`docs/propuesta_v0.2/`).
