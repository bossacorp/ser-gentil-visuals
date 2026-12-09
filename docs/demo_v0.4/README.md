# Video demo v0.4 (3 min) — alternativas por canción

Video para que el artista elija qué funciona mejor y dónde. Cada variante lleva un **código** arriba a la izquierda
(número de canción + letra), para contestar algo como "3C sí, 4B no, 2B solo en el coro".

**Es una simulación:** el mismo `motor.js` v0.4 decide cada cuadro (como si el operador tocara el LPD8 según
`guion.json`) y `tools/sim/demo_render.py` dibuja las capas reales, los videos de entrada y recorrido, el eco, el
logo, la cortinilla y el shader `fx_sergentil` v0.4 portado a numpy. En Max se verá más fluido (60 fps, suavizados)
y con detalles un poco distintos.

- Video: `gs://ser-gentil-bucket/ser-gentil-visuals/demo/ser_gentil_demo_v0.4.mp4` (1280×720, 30 fps, 3:00, sin audio).

## Hoja de respuestas

| Código | Tiempo | Canción | Qué se ve | ¿Funciona? ¿Dónde? |
|---|---|---|---|---|
| ENTRADA | 0:04 | Por siempre | Transición animada de la portada (con espejo a los lados) | |
| 4A | 0:12 | Por siempre | Lados en espejo, figuras flotando, virar suave | |
| 4B | 0:22 | Por siempre | Encuadre 0.5 · caleido de 12 gajos + logo al centro | |
| 4C | 0:32 | Por siempre | Serigrafía paleta *Gentil rosa* + ondas lentas y grandes | |
| 3A | 0:45 | Cordão | Espejo, la reunión baila y el fuego titila | |
| 3B | 0:54 | Cordão | Lados de color (como el 6 de diciembre), para comparar | |
| 3C | 1:01 | Cordão | Ondas rápidas y finas + prisma abierto | |
| 2A | 1:15 | Desierto | Espejo + virar y separar el diorama | |
| 2B | 1:24 | Desierto | Encuadre al máximo (sin espejo) · paleta *Atardecer* + arcoíris lento | |
| 2C | 1:35 | Desierto | Túnel + caleido: espiral que gira y se aleja | |
| 1A | 1:47 | Mi raíz | Espejo, el árbol y el barco se mecen al máximo | |
| 1B | 1:55 | Mi raíz | Serigrafía paleta *Raíz* + logo arriba a la derecha, verde | |
| 1C | 2:05 | Mi raíz | Caleido de 4 gajos + el logo recorre sus 9 lugares, rosa | |
| 0A | 2:18 | Densidad | Las figuras se mueven entre ellas (Figuras ↔ ↕) | |
| 0B | 2:27 | Densidad | Recorrido: la animación de la portada en loop, con espejo | |
| 0C | 2:37 | Densidad | Clímax: caleido 8 gajos + arcoíris + tono | |
| SEGURA | 2:48 | Densidad | Escena segura: todo regresa a calma | |

Preguntas para el artista:
1. ¿Espejo a los lados (A) o Encuadre ampliado (2B) como forma normal de llenar la pantalla? ¿Depende de la canción?
2. ¿Qué paleta de serigrafía va con cada canción (4C rosa, 1B Raíz, 2B Atardecer)?
3. ¿Dónde quiere el logo y de qué color (4B centro oro, 1B arriba der. verde, 1C rosa recorriendo)?
4. ¿Qué efectos reserva para clímax (3C, 2C, 0C) y cuáles para estrofas tranquilas (4A, 1A, 0A)?

## Regenerar (≈25 min con 2 núcleos)

```
node tools/sim/demo_estados.js "$PWD" docs/demo_v0.4/guion.json /tmp/estados.jsonl
for i in 0 1 2 3 4 5; do echo $((i*900)) $(((i+1)*900)) $i; done | xargs -P2 -n3 sh -c \
  'python3 -I tools/sim/demo_render.py "$PWD" /tmp/estados.jsonl mp4 $0 $1 /tmp/s$2.mp4 45'
# unir: ffmpeg -f concat -safe 0 -i lista.txt -c copy demo.mp4
```

Aprendido al hacerlo: en *Desierto* (pocos contrastes) el Túnel solo se nota como estela; con Caleido u Ondas
encima se vuelve una espiral clara. Con Túnel + Arcoíris la imagen se lava a gris (ver demo v0.2).
