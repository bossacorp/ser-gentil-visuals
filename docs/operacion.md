# Hoja de operación — motor v0.4 (pantalla completa, foco, perillas libres)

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

## Qué cambió en v0.4 (después de la función del 6 de diciembre)

| Comentario | En v0.4 |
|---|---|
| El arte debe llenar la pantalla, sin fondos negros ni lisos | **Lados en espejo**: el arte completo al centro y su reflejo llena el ancho, con menos color y luz hacia la orilla. Interruptor *lados en espejo* o tecla `e` (apagado = barras de color de v0.3). A-K1 Encuadre sigue agrandando el arte. |
| Ondas: controlar velocidad y frecuencia | **Foco**: al encender Ondas, B-K6 = velocidad y B-K7 = frecuencia. |
| Caleido muy bueno | Igual, y ahora con foco: B-K6 = giro (también al revés o quieto), B-K7 = gajos (3 a 12). Tecla `k`. |
| Logo: elegir lugar y color | Foco Logo: B-K6 = lugar (9, en anillo), B-K7 = color (oro, rosa, naranja, verde, blanco, carbón, paleta, ciclo). Se desliza, no salta. Con caleido sigue funcionando. |
| Túnel difícil de entender | Foco Túnel: B-K6 = giro (izq./der., centro = sin giro), B-K7 = profundidad. Explicación abajo. |
| Desesperaba "tomar" las perillas | **Tomar perillas** ahora es opcional y viene **apagado**: la perilla manda en cuanto se mueve (con suavizado, sin saltos). Interruptor o tecla `m`. |
| Transición, caleido y Segura: muy bien | Sin cambios. Segura además regresa los ajustes de cada efecto y el foco a General. |

## La interfaz

- **AHORA** (arriba): canción y guion sugerido · banco activo y un punto que late con el tempo · efectos encendidos
  · paleta con sus 5 colores (papel, masa, segunda, luz, línea).
- **BANCO A** (verde) y **BANCO B** (rojo): el banco activo se ilumina. Cada pad y perilla tiene su nombre, y abajo
  una línea de qué hace (también al pasar el mouse). Las luces junto a los pads muestran lo que está encendido.
- **SALIDA**: render, pantalla completa, fps y vista previa (apágala si faltan fps).
- **CANCIÓN**: menú, cortinilla en los cambios, entrada animada, *previa*, **lados en espejo** y **tomar perillas**.
- **TÉCNICO**: puerto MIDI, `aprender`, `init`, monitor MIDI, *logo en capa propia* (respaldo, ver Plan B).
- **Barra amarilla de FOCO**: qué hacen ahora B-K6 y B-K7 y su valor (p. ej. `FOCO ONDAS · K6 Velocidad: ×1.4 ·
  K7 Frecuencia: ×0.8`). Botón *foco general* (tecla `g`).
- **Línea de estado**: canción · banco · modo · bpm · negro/cortinilla · lados de color · tomar perillas.

## LPD8 — dos bancos

El botón BANK del LPD8 cambia de banco (luz verde = A, roja = B). El patch sabe en qué banco estás por el último
pad tocado; las **perillas cambian de función con el banco**. Con *tomar perillas* apagado (lo normal en v0.4), la
perilla manda en cuanto la mueves: el valor viaja suave (~0.8 s) desde donde estaba hasta donde está tu perilla, así
que puedes pasar de un banco al otro y seguir tocando. Con *tomar perillas* encendido, cada perilla espera a pasar
por su valor (como en v0.3). **Negro, Segura y Master son iguales en los dos bancos.**

```
BANCO A · ESCENA (verde)                         BANCO B · VIAJE (rojo)
[5 Tintas] [6 Registro] [7 Tap]   [8 Paleta]     [5 Arcoíris] [6 Túnel] [7 Logo]   [8 Familia]
[1 NEGRO]  [2 Segura]   [3 Golpe] [4 Aislar]     [1 NEGRO]    [2 Segura] [3 Caleido] [4 Ondas]
(K1 Encuadre) (K2 Deriva) (K3 Figuras) (K4 Destellos)   (K1 Virar) (K2 Separar) (K3 Fig ↔) (K4 Fig ↕)
(K5 Mecer)    (K6 Eco)    (K7 Paleta)  (K8 Master)      (K5 Viaje) (K6 Ajuste 1) (K7 Ajuste 2) (K8 Master)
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
| K1 Encuadre | 0 = arte completo (lados en espejo) · 1 = el arte llena el ancho 16:9 con paneo lento |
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
| B3 Caleido | caleidoscopio que gira al tempo · foco: K6 giro, K7 gajos |
| B4 Ondas | la imagen ondula como agua o raíces · foco: K6 velocidad, K7 frecuencia |
| **B3 + B4 juntos** | **Prisma**: los colores se separan y se abren en cada beat (o tecla `p`) |
| B5 Arcoíris | el color gira según la luz · foco: K6 velocidad, K7 tono |
| B6 Túnel | espiral hacia afuera (ver abajo) · foco: K6 giro, K7 profundidad |
| **B5 + B6 juntos** | **Recorrido**: la animación de la portada (ida y vuelta, en loop) cubre las capas; los efectos le aplican. Otra vez juntos = se va (o tecla `r`) |
| B7 Logo | aparición del logo *Ser Gentil* con rebote (otra vez = se va) · foco: K6 lugar, K7 color |
| B8 Familia | siguiente familia de paletas: Reggae → Pop Ser Gentil → Compatibles |
| K1 Virar | gira el diorama: cada capa se mueve según su profundidad (centro = quieto) |
| K2 Separar | las capas se abren hacia el público |
| K3 / K4 Figuras ↔ ↕ | mueve los personajes sobre la escena (centro = su lugar) |
| K5 **Viaje** | cuánto de los efectos encendidos: 0 sutil · 1 clímax (todos a la vez) |
| K6 **Ajuste 1** | del **foco** (último efecto encendido). Foco General: velocidad de los efectos ×0.5 … ×2 |
| K7 **Ajuste 2** | del **foco**. Foco General: tono (rotación de color de toda la imagen) |
| K8 **Master** | el mismo Master del banco A |

Los efectos se pueden encender varios a la vez y se mezclan (Caleido + Arcoíris = mandala de color; Ondas + Prisma
= dub líquido). Entran y salen con fundido de 1 s. Nada parpadea más de 3 veces por segundo.

### Foco: B-K6 y B-K7 (v0.4)

El **foco** es el último efecto que encendiste (o el logo, o el recorrido). Mientras lo tiene, B-K6 y B-K7 mueven
**sus** ajustes; la barra amarilla dice cuáles y en cuánto están. Cada efecto **guarda** sus ajustes: si vuelves a
encenderlo, regresa como lo dejaste. Al apagar el efecto que tiene el foco, el foco pasa al último que siga encendido
(o a General). Tecla `g` o botón *foco general*: regresa a Velocidad/Tono **sin apagar nada**.

| Foco | B-K6 (Ajuste 1) | B-K7 (Ajuste 2) |
|---|---|---|
| General (nada encendido, o `g`) | Velocidad de todos los efectos ×0.5 … ×2 | Tono de toda la imagen |
| Ondas | Velocidad ×0.25 … ×4 | Frecuencia: izq. = olas grandes · der. = ondas finas |
| Caleidoscopio | Giro: ¼ = quieto · centro = al tempo · der. = rápido · izq. de ¼ = al revés | Gajos: 3, 4, 5, 6, 8, 10, 12 |
| Arcoíris | Velocidad del giro de color | Tono (el mismo de General) |
| Túnel | Giro: centro = sin giro · der. = a la izquierda · izq. = a la derecha | Profundidad: cuánto crece cada copia |
| Prisma (B3 + B4) | Apertura ×0.35 … ×2.8 | Pulso: cuánto lo abre el beat (también empuja las ondas) |
| Recorrido (B5 + B6) | Velocidad del video ×0.4 … ×1.6 | Mezcla con las capas |
| Logo | Lugar: centro → arriba → arriba der. → der. → abajo der. → abajo → abajo izq. → izq. → arriba izq. | Color: oro · rosa · naranja · verde · blanco · carbón · paleta · ciclo (cambia al beat) |

**Viaje (B-K5)** sigue siendo la cantidad de todos los efectos a la vez.

### Cómo se toca el Túnel

El túnel deja encima de cada cuadro una copia del cuadro anterior, un poco más grande y girada. Copia sobre copia se
forma una **espiral que sale del centro**. Con la imagen quieta casi no se nota: aparece cuando algo se mueve.
1. Enciende B6 y sube **Viaje** (B-K5) a la mitad.
2. Mueve algo: **Virar** (B-K1) a un lado, Figuras, o enciende Ondas o Caleido.
3. **K6 giro**: la espiral gira a un lado o al otro; al centro solo se aleja.
4. **K7 profundidad**: arriba, la espiral "corre" hacia afuera; abajo, una estela corta.
Con Arcoíris al mismo tiempo la estela se lava a gris: mejor Túnel + Caleido o Túnel + Ondas.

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

- **Logo (B7 o tecla `l`)**: entra con un rebote y late con el beat. Lugar y color con el foco (ver arriba); empieza
  al centro y en oro. Pasa por los efectos (al centro, el caleido lo multiplica como en la función). Fuera del centro
  no se refleja en los lados y, si está el caleido, queda limpio encima.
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

`1`–`5` canción · `0` negro · `espacio` golpe · `t` tap · `c` cortinilla · `l` logo · `k` caleido · `p` prisma ·
`r` recorrido · `v` previa · `b` cambia de banco (perillas) · `g` foco General · `e` lados espejo/color ·
`m` tomar perillas · `f` pantalla completa.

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
- Si al encender el logo la imagen se ve negra, rara, o el logo no aparece: apaga **logo en capa propia** (TÉCNICO).
  El logo vuelve a dibujarse con la escena como en v0.3 (se ve igual, pero sus orillas se reflejan en los lados).
- Si los lados en espejo no convencen en una canción: tecla `e` (barras de color) o sube A-K1 Encuadre.
