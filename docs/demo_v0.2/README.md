# Video demo v0.2 (~1 min)

Video para mostrar al artista cómo podrían verse las ilustraciones en el concierto con el motor v0.2.
**Es una simulación:** el mismo `motor.js` decide cada cuadro (como si un operador tocara el LPD8 según
`guion.json`) y `tools/sim/demo_render.py` dibuja las capas reales, el eco, el logo, la cortinilla y el
shader `fx_sergentil` portado a numpy. En Max puede variar ligeramente (suavizados, nitidez).

- Video: `gs://ser-gentil-bucket/ser-gentil-visuals/demo/ser_gentil_demo_v0.2.mp4` (1280×720, 30 fps, 65 s, sin audio).
- Recorrido: cortinilla → *Por siempre* (flotar, virar, caleidoscopio) → *Cordón* (baile, ondas + prisma)
  → *Mi raíz* (mecer, serigrafía paleta Raíz, logo) → *Desierto* (Atardecer, caleidoscopio + arcoíris)
  → *Densidad* (túnel suave y tono) → cortinilla final.

Regenerar (≈5 min con 2 núcleos):
```
node tools/sim/demo_estados.js "$PWD" docs/demo_v0.2/guion.json /tmp/estados.jsonl
for i in 0 1 2 3 4 5; do echo $((i*325)) $(((i+1)*325)) $i; done | xargs -P2 -n3 sh -c \
  'python3 -I tools/sim/demo_render.py "$PWD" /tmp/estados.jsonl mp4 $0 $1 /tmp/s$2.mp4 45'
# unir: ffmpeg -f concat -safe 0 -i lista.txt -c copy demo.mp4
```

Aprendido al hacerlo: con Túnel alto + Arcoíris la imagen se lava a gris en segundos (el color se promedia
en el feedback); conviene Túnel con Viaje moderado y sin Arcoíris.
