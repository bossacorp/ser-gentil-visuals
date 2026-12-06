# Hoja de operación — motor v0.3 (v0.2 + videos del artista)

Patch: `patches/ser_gentil_motor.maxpat` · Lógica: `patches/motor.js` · Efectos: `patches/fx_sergentil.jxs`
· Max 9 (también abre en Max 8).

## Antes de la función

1. `git pull` y `python3 tools/assets.py pull` en la raíz del repo (baja y verifica capas y **videos**, ~1 GB).
2. Abrir `patches/ser_gentil_motor.maxpat` **desde la carpeta del repo** (el motor ubica imágenes, logo y shader
   a partir de dónde está el patch).
3. Se abre la interfaz y la ventana `ser_gentil` con la canción 1. Arrastrarla al proyector → **Pantalla completa**
   (o tecla `f`; `Esc` alterna).
4. LPD8 **por USB**, programa 1. En el monitor MIDI: banco A (luz verde) pads = notas 36–43; banco B (luz roja)
   pads = notas 44–51; perillas = CC 1–8.
5. Recorrer las 5 canciones una vez (la primera carga de cada una tarda un poco; pasa detrás de la cortinilla).

## La interfaz

- **AHORA** (arriba): canción y guion sugerido · banco activo y un punto que late con el tempo · efectos encendidos
  · paleta con sus 5 colores (papel, masa, segunda, luz, línea).
- **BANCO A** (verde) y **BANCO B** (rojo): el banco activo se ilumina. Cada pad y perilla tiene su nombre, y abajo
  una línea de qué hace (también al pasar el mouse). Las luces junto a los pads muestran lo que está encendido.
- **SALIDA**: render, pantalla completa, fps y vista previa (apágala si faltan fps).
- **CANCIÓN**: menú, cortinilla en los cambios (encendida por defecto) y botón *cortinilla*.
- **TÉCNICO**: puerto MIDI, `aprender`, `init`, monitor MIDI.
- **Línea de estado**: canción · banco · modo · bpm · negro/cortinilla · perillas "por tomar".

## LPD8 — dos bancos

El botón BANK del LPD8 cambia de banco (luz verde = A, roja = B). El patch sabe en qué banco estás por el último
pad tocado; las **perillas cambian de función con el banco** y se "toman" al pasar por su valor (nunca saltan).
**Negro, Segura y Master son iguales en los dos bancos.**

```
BANCO A · ESCENA (verde)                         BANCO B · VIAJE (rojo)
[5 Tintas] [6 Registro] [7 Tap]   [8 Paleta]     [5 Arcoíris] [6 Túnel] [7 Logo]   [8 Familia]
[1 NEGRO]  [2 Segura]   [3 Golpe] [4 Aislar]     [1 NEGRO]    [2 Segura] [3 Caleido] [4 Ondas]
(K1 Encuadre) (K2 Deriva) (K3 Figuras) (K4 Destellos)   (K1 Virar) (K2 Separar) (K3 Fig ↔) (K4 Fig ↕)
(K5 Mecer)    (K6 Eco)    (K7 Paleta)  (K8 Master)      (K5 Viaje) (K6 Velocidad) (K7 Tono) (K8 Master)
```

### Banco A · ESCENA

| Control | Qué hace |
|---|---|
| A1 **Negro** | funde a negro / regresa (pánico) |
| A2 **Segura** | todo a calma: efectos, logo, tintas y perillas a su valor base (suave, ~1 s) |
| A3 Golpe | flash blanco; la fuerza del golpe es la intensidad |
| A4 Aislar | mientras se mantiene, el entorno se oscurece y quedan las figuras |
| A5 Tintas | escena ↔ tintas de serigrafía (recoloreables con las paletas) |
| A6 Registro | golpe de mal registro: las tintas se desfasan y regresan |
| A7 Tap | tap tempo (2 o más golpes al pulso); respiración, baile y efectos lo siguen |
| A8 Paleta | siguiente paleta dentro de la familia |
| K1 Encuadre | 0 = arte completo (barras a los lados) · 1 = llena el ancho 16:9 con paneo lento |
| K2 Deriva | parallax de fondo, nubes, mar y rocas |
| K3 Figuras | flotar / respirar / bailar de los personajes |
| K4 Destellos | estrellas y fuego |
| K5 Mecer | árbol, yuca, barco y lunas |
| K6 Eco | estelas (eco dub) |
| K7 Paleta | 0 = colores originales · 1 = paleta elegida (tintas completas; la escena se entona) |
| K8 **Master** | brillo general; empieza en 100 %: súbela al máximo para tomarla |

### Banco B · VIAJE

| Control | Qué hace |
|---|---|
| B1 **Negro** · B2 **Segura** | igual que en el banco A |
| B3 Caleido | caleidoscopio de 6 gajos que gira al tempo |
| B4 Ondas | la imagen ondula como agua o raíces |
| **B3 + B4 juntos** | **Prisma**: los colores se separan y se abren en cada beat (o tecla `p`) |
| B5 Arcoíris | el color gira según la luz |
| B6 Túnel | eco con giro, zoom y color: espiral (usa el mismo eco que A-K6) |
| **B5 + B6 juntos** | **Recorrido**: la animación de la portada (ida y vuelta, en loop) cubre las capas; los efectos le aplican. Otra vez juntos = se va (o tecla `r`) |
| B7 Logo | aparición del logo *Ser Gentil* con rebote (otra vez = se va) |
| B8 Familia | siguiente familia de paletas: Reggae → Pop Ser Gentil → Compatibles |
| K1 Virar | gira el diorama: cada capa se mueve según su profundidad (centro = quieto) |
| K2 Separar | las capas se abren hacia el público |
| K3 / K4 Figuras ↔ ↕ | mueve los personajes sobre la escena (centro = su lugar) |
| K5 **Viaje** | cuánto de los efectos encendidos: 0 sutil · 1 clímax (todos a la vez) |
| K6 Velocidad | ritmo de los efectos ×0.5 … ×2 (centro = al tempo) |
| K7 Tono | rotación de color de toda la imagen |
| K8 **Master** | el mismo Master del banco A |

Los efectos se pueden encender varios a la vez y se mezclan (Caleido + Arcoíris = mandala de color; Ondas + Prisma
= dub líquido). Entran y salen con fundido de 1 s. Nada parpadea más de 3 veces por segundo.

## Paletas

| Familia | Paletas |
|---|---|
| **Reggae** (de la marca) | Raíz · Fuego raíz · Oro |
| **Pop Ser Gentil** | Gentil rosa · Rosa en verde |
| **Compatibles** (del arte) | Dub índigo · Atardecer · Mar turquesa |

Se aplican por **función** (papel, luz, masa, segunda, línea), así que cada paleta se ve igual en las 5 canciones.
B8 elige la familia, A8 la paleta dentro de ella y A-K7 cuánto se aplica. En modo tintas (A5) se ve completa;
en modo escena, la imagen se entona hacia la paleta. Se editan en `patches/paletas.json`.

## Logo y cortinilla

- **Logo (B7 o tecla `l`)**: entra al centro con un rebote y late con el beat. En oro de la marca; si K7 > 30 %,
  toma los colores de la paleta activa. También pasa por los efectos.
- **Cortinilla** (tecla `c` o botón): pantalla completa con los fondos de *Ser Gentil*; el logo cambia de color
  **en cada beat** (lo de `AllLogos.mov`, al tempo). Con "cortinilla en los cambios" encendido, cada cambio de
  canción pasa por la cortinilla en vez de negro.

## Videos del artista (v0.3)

- **Previa** (botón *previa* o tecla `v`): antes del show, la entrevista (sin audio) y la animación de las portadas
  en loop, a pantalla completa. Otra vez = se va con fundido de 1.5 s. Mientras está, todo lo demás sigue debajo.
- **Entrada animada** (encendida por defecto): al cambiar de canción, después de la cortinilla suena la animación de
  esa portada (8 s) y se funde en las capas. Durante la entrada el LPD8 ya funciona (lo verás al terminar). Segura
  (pad 2) la acorta. Si algo se ve mal, apaga "entrada animada" en el panel CANCIÓN.
- **Recorrido**: B5 + B6 juntos (ver arriba). Para un instrumental o un clímax.
- **Arranque del show:** con la previa puesta, elige en el menú la primera canción del set (pasa por debajo). Al
  quitar la previa (`v`), esa canción entra con su animación y se funde en las capas.

## Teclado (ventana del patch al frente)

`1`–`5` canción · `0` negro · `espacio` golpe · `t` tap · `c` cortinilla · `l` logo · `p` prisma ·
`r` recorrido · `v` previa · `b` cambia de banco (perillas) · `f` pantalla completa.

## Movimiento por canción (homologado)

| Personaje / elemento | Movimiento | Canciones |
|---|---|---|
| Mujer | respira (flota en *Por siempre*, baila en *Cordón*) | 01, 03, 04, 05 |
| Perro | respira | 01, 02 |
| Oso | respira / flota | 03, 05 |
| León y reunión | respira / flota | 04, 05 |
| Árbol, yuca, barco, lunas | mece | 02, 04, 05 |
| Fondos, nubes, mar, rocas | parallax según profundidad | todas |
| Estrellas, fuego | titila / fuego | 05, 04 |

Se ajusta en `patches/movimientos.json` → `python3 tools/motor_config.py` → botón `init` en el patch.

## Plan B

- Si se cae el LPD8: todo se opera con el mouse en la interfaz; tecla `0` = negro.
- Si algo se ve mal: **Segura** (pad 2 en cualquier banco). Si persiste: Negro y `init`.
- Si el shader falla (consola con error de `jit.gl.slab`): en modo edición, conectar la salida izquierda de
  `jit.gl.node` directo al `jit.gl.videoplane ser_gentil @transform_reset 2` (sin efectos; todo lo demás funciona).
- Si Max se cierra: reabrir el patch (carga la canción 1).
