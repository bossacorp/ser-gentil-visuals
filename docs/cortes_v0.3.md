# Lista de cortes para la v0.3 — videos del artista

**Estado (6 dic):** aprobada. Integrado para la función de hoy: A1 entradas, A2 recorrido (B5 + B6 juntos), A3 + B1 previa (entrevista completa sin audio, con el tramo "HUB", + portadas). Pendiente: frases sueltas (transcripción) e inserto del desierto. Los artistas son el entrevistado y el hombre del desierto.
Fuentes en `gs://ser-gentil-bucket/ser-gentil-visuals/videos/fuente/`. Imágenes de apoyo en `docs/cortes_v0.3/`.

## Lo que llegó

| Archivo | Qué es | Técnico |
|---|---|---|
| `portadas1a1.mp4` (241 MB) | Animación de 5 min: **un solo viaje de cámara** por las 5 portadas, en el orden del disco, ~1 min por portada. Pasa de una a otra sin cortes (solo hay un corte duro, en 191.9 s). Usa las mismas tintas que el arte (vino, crema, gris verdoso, línea), con el verde más presente. | 1080×1080 (cuadrado, como el arte), H.264, 24 fps, 300.96 s, sin audio. **Hace loop perfecto**: el último cuadro es casi idéntico al primero (diferencia 3/255). |
| `SG_Odin_entrevista_final.mp4` (631 MB) | Pieza editada de **90 s** (no una entrevista larga): un hombre sentado habla en un estudio con dibujos del arte en las paredes, con inserto de otro hombre caminando en un desierto, un tramo con otra persona en un set con letrero "HUB" y cierre con el logo sobre grafiti. | 3840×2160, H.264 56 Mbps, 29.97 fps, audio estéreo (voz, −26 LUFS). |

**Peso real en vivo:** bajo. Los clips de portadas pesan ~0.8 MB/s; la entrevista se convierte a 1080p (~110 MB).
Nada de esto va a git: clips convertidos y fuentes viven en el bucket.

## A. Portadas animadas

Tramos de cada portada en la animación (aprox.): Densidad 0–62 s · Mi raíz 62–122 s · Desierto 122–188 s ·
Cordón 188–247 s · Por siempre 247–298 s (y regresa a Densidad: de ahí el loop).

### A1. Entrada de cada canción (8 s, termina en la vista completa → se funde en las capas)

Ver `cortes_v0.3/portadas_entradas.jpg` (cada fila = un clip, 9 cuadros) y `cortes_v0.3/entradas_a_capas.jpg`.

| Canción | Corte | Qué se ve | Calidad del enlace con las capas |
|---|---|---|---|
| 01 Densidad | **24.5 – 32.5 s** | de las nubes y la catedral, la cámara baja a la mujer en la barca con el perro | buena: misma composición |
| 02 Mi raíz | **63.0 – 71.0 s** | las nubes se abren: árbol, barco, perro y luna | muy buena |
| 03 Desierto | **125.0 – 133.0 s** | de las rocas y la luna a la calavera y la mujer al sol | muy buena |
| 04 Cordón | **233.0 – 241.0 s** | primeros planos (oso, gato, nopal) que se abren a la fogata completa | muy buena (la más parecida) |
| 05 Por siempre | **244.0 – 252.0 s** | de la yuca de Cordón a las nubes con las figuras flotando | **parcial:** la animación nunca muestra la portada completa de Por siempre; el fundido será más "cambio de imagen" que "continuación" |

Cómo entra en el show: al cambiar de canción → cortinilla (1 s) → **clip de entrada** → fundido de 1.5 s a las
capas, que el operador ya toma con el LPD8. Se puede apagar ("entrada animada" sí/no, como la cortinilla).

### A2. Recorrido completo de la canción (≈ 1 min, en loop)

El tramo completo de cada portada (columna de arriba) como **material de fondo** que el operador puede traer en
un momento instrumental: pasa por los efectos (caleidoscopio, ondas, tono…). Propuesta de control: tecla `v` y
botón en pantalla. Si se quiere en el LPD8, hay que quitar algo (sugerencia: B6 Túnel se vuelve "Video").

### A3. Loop antes del show

La animación completa (5 min) en loop mientras entra la gente, alternando cada vuelta con la cortinilla de
Ser Gentil. Se usa el archivo tal cual.

## B. Entrevista (90 s)

Tramos detectados (ver `cortes_v0.3/entrevista_tramos.jpg`):

| Tramo | Qué es | Propuesta |
|---|---|---|
| 0 – 2.5 s | entrevistado con el logo Ser Gentil | parte de la pieza |
| 2.5 – 5.5 s | collage de papel rasgado con el arte (transición) | parte de la pieza |
| 5.5 – 39.4 s | entrevista, parte 1 | parte de la pieza |
| **39.4 – 43.6 s** | hombre caminando en un desierto rocoso (sin palabras en imagen) | **inserto sin audio en *Desierto*** (en duotono con las tintas de la canción) |
| 43.6 – 78.2 s | entrevista, parte 2 (pausas en 52.4, 54.7, 58.0, 63.2, 65.3, 68.1, 75.4, 76.8 s) | parte de la pieza; posibles frases sueltas |
| **78.2 – 85.5 s** | otra persona en un set con letrero "HUB", títulos "CRECER… PARA MUY ALTO LLEGAR" | **quitar** (parece de otro programa o promo; confirmar) |
| **85.5 – 90.1 s** | logo Ser Gentil sobre grafiti, @ser_gentil_reggae | cierre de la pieza y **cortinilla alternativa** |

1. **Pieza completa antes del show / intermedio, con audio:** 0 – 78.2 s + 85.5 – 90.1 s (≈ 83 s), en 1080p.
   Requiere coordinar el audio con sonido (la voz sale por la PA o no se usa).
2. **Frases sueltas (5–10 s) entre canciones:** se eligen con la transcripción. No pude transcribir aquí: la red
   de esta sesión no deja bajar un modelo de voz. Opciones: me pasas los minutos/frases que te gusten, o agregas
   `huggingface.co` a los dominios permitidos y la transcribo yo (Whisper, local).
3. **No** usar la entrevista con su cara durante las canciones (compite con el artista en el escenario).

## Técnico (v0.3)

- Clips de entrada y recorridos: H.264 1080×1080, keyframe cada 0.5 s (arranque inmediato); si se quiere
  cambiar velocidad o "rascar" en vivo, HAP. Se generan con un script desde las fuentes del bucket.
- En el motor: 2 espacios de video (`jit.movie @output_texture 1`) dentro del nodo, así los efectos les aplican.
- Medir fps en la MacBook con Por siempre + video + 2 efectos (meta ≥ 50).

## Para decidir con el artista

1. ¿Las 5 entradas (A1) le funcionan? Especialmente Por siempre, que no tiene vista completa en la animación.
2. ¿Recorrido (A2) por tecla/botón, o en el LPD8 en lugar del Túnel?
3. Entrevista: ¿quién es quién (el entrevistado, el hombre del desierto)? ¿se quita el tramo "HUB"?
   ¿la pieza va antes del show con audio? ¿quiere frases sueltas en vivo?
4. Fecha del concierto, para decidir qué entra en la v0.3.
