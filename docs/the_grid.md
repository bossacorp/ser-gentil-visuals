# The Grid × Ser Gentil (motor v0.5)

El público toca una grilla 3×3 en su celular (QR → Wi-Fi del lugar) y mueve la escena del motor.
El servidor y las páginas viven en `bossacorp/dubstudio-the-grid`, rama **`claude/ser-gentil`**; el
motor (este repo) recibe los toques por OSC. Respaldo sin The Grid: etiqueta `v0.1_261206` o el
interruptor **The Grid** apagado (el motor queda igual que la v0.4).

## Qué hace cada botón

Cada botón muestra un personaje de la canción en curso (cambia solo al cambiar de canción).

| Columna | Cuándo | Qué hace en la proyección |
|---|---|---|
| **Verde** 1-3 | al instante | **Destaca** a ese personaje: crece y brilla ~2.5 s; el resto se apaga un poco |
| **Amarilla** 1-3 | en el siguiente compás (gana la más tocada; luego descansa 4 compases) | destaca su elemento + **1 Flash · 2 Mal registro · 3 Eco dub** |
| **Roja** 1-3 | al cerrar la ventana de 16 compases, gana la más votada | **Viaje** 16 compases: **1 Caleidoscopio · 2 Ondas · 3 Túnel**; se apaga solo |

Personajes por canción (tabla `GRID` en `patches/motor.js`; la misma que `web/public/sergentil/botones.json`
de The Grid):

| Canción | Verde 1 · 2 · 3 | Amarilla 1 · 2 · 3 |
|---|---|---|
| 1 Densidad | mujer · perro · auto | ola oscura · mar y barca · (arte completo) |
| 2 Mi raíz | perro · luna · barco | copa · isla · (arte completo) |
| 3 Desierto | mujer · oso · calavera | rocas · fondo · (arte completo) |
| 4 Cordón | mujer · reunión · combi | fogata · yuca · primer plano |
| 5 Por siempre | mujer · oso · león | luna · nubes · estrellas |

El operador sigue mandando: Negro, Segura (también apaga el viaje del público), Master y los demás pads.
Desde `/operador` puede bloquear cualquier columna (bloquear la roja termina el viaje).

## Compás = tap tempo

El motor manda el compás al servidor (`/show/bar`), contado con el **tap tempo** (A7) que ya usa el operador:
la amarilla cae en el compás de la banda y la roja dura 16 compases de verdad. Tapea al empezar cada canción.
El motor también avisa la canción (`/show/song 1-5`) para que los celulares cambien de personajes.

## Conexiones

```
Celulares ──Wi-Fi──→ Linux Mint (Docker, Grid Server :8080)
                          │  /grid/visual|fx|vote/1-3, /grid/lock/<col>   OSC :9000
                          ▼
                     MacBook Pro (Max, ser_gentil_motor.maxpat) ── proyector
                          │  /show/bar, /show/song                       OSC :9100
                          └──────────→ Linux Mint
```

1. **Linux Mint** (repo `dubstudio-the-grid`, rama `claude/ser-gentil`), en `server/.env`:
   `OSC_TARGETS=<ip-macbook>:9000` y `THEME=sergentil`. **Sin** `bar-clock` (el compás lo da el motor).
   `docker compose up --build -d`.
2. **MacBook Pro**: abre `patches/ser_gentil_motor.maxpat`. En TÉCNICO: escribe la IP de la Linux Mint en el
   mensaje `host …` (doble clic, edita, clic) y deja **The Grid** encendido.
   **No** abras `grid-router.maxpat` en esta Mac (también escucha el 9000).
3. **Público**: QR a `http://<ip-linux-mint>:8080` (el QR grande está en `/operador`). Todos en la misma Wi-Fi.

Si la Mac y la Linux Mint no se ven, la grilla en el celular dice "esperando compás" y la proyección sigue como
en v0.4: nada se rompe.

## Prueba de ensayo (10 min)

| # | Acción | Esperado | ✔ |
|---|---|---|---|
| G1 | Abre el motor y tapea 4 veces | `/operador` muestra el compás subiendo y "canción 1" | ☐ |
| G2 | Cambia a la canción 4 (tecla 4) | Los celulares cambian a fogata, yuca, nopales… sin recargar | ☐ |
| G3 | Celular: verde 1 | La mujer crece y brilla ~2.5 s, al instante | ☐ |
| G4 | Celular: amarilla 1, 2 y 3 (en compases distintos) | En el siguiente compás: flash / mal registro / estela de eco | ☐ |
| G5 | 2 celulares votan roja 3 | Al cerrar la ventana: túnel 16 compases y se apaga solo | ☐ |
| G6 | Pad Segura durante el viaje | Todo a calma, también el viaje | ☐ |
| G7 | `/operador`: bloquea la verde | Los botones verdes se apagan; tocar no hace nada | ☐ |
| G8 | Apaga **The Grid** en el patch | Los toques ya no llegan; el operador avisa "sin compás" | ☐ |

Simulador (sin Max): `node tools/sim/sim_motor.js "$PWD"` — sección THE GRID (compás, tap, destacar, golpes, viaje, bloqueo, apagado).
