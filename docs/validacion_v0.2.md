# Validación del motor v0.2 (en la MacBook Pro)

Generado por código y probado fuera de Max: simulador de `motor.js` (29 comprobaciones: bancos, "tomar",
combo Prisma, cortinilla, logo, paletas, escena segura, aprender), shader validado con `glslangValidator`
(GLSL 1.2, compila y enlaza — el mismo método con que se validó el de *The Hub*, que funcionó en función),
render de prueba con el shader portado a numpy. **Nunca se ha abierto en Max**: esto es lo que solo Max puede decir.
Anota ✅ / ❌ y copia lo que diga la consola (⌘M).

## 0. Preparación
- [ ] `git pull` · `python3 tools/assets.py pull` → `ok`.
- [ ] Abrir el patch desde `patches/`. Consola: `motor.js v0.2: raíz … · 5 canciones · 3 familias de paletas · logo`.
- [ ] ¿Algún error rojo? Sobre todo de `jit.gl.node`, `jit.gl.slab` o `fx_sergentil.jxs`.

## 1. Imagen (lo nuevo y más incierto)
- [ ] Se ve la canción 1 dentro de la ventana `ser_gentil`, cuadrada, **llenando exacto el alto** con K1 = 0
      (cambió la convención a `@transform_reset 1`, la de *The Hub*). Si no: anotar cuánto sobra/falta.
- [ ] Las capas se ven en orden y con transparencia (sin cuadros negros alrededor de las figuras).
- [ ] Con la ventana en pantalla completa, la imagen no se ve estirada.
- [ ] Vista previa en la interfaz: ¿muestra la salida? (si da error o baja mucho los fps, anotarlo y apagarla)

## 2. LPD8 y bancos
- [ ] Banco B (luz roja): B1 manda nota 44 en el monitor. Si no, botón `aprender` (24 pasos).
- [ ] Al cambiar de banco, el panel del banco activo se ilumina y "Ahora" dice el banco.
- [ ] Girar una perilla en el banco B: ¿el monitor muestra el **mismo** CC que en A? (anotar: ___)
- [ ] Las perillas piden "tomar" al cambiar de banco y no saltan.
- [ ] Negro (1) y Segura (2) funcionan igual en los dos bancos; K8 es el mismo Master.

## 3. Efectos (banco B)
- [ ] B3 Caleido, B4 Ondas, B5 Arcoíris, B6 Túnel encienden y apagan con fundido; las luces lo indican.
- [ ] B3 + B4 casi al mismo tiempo = Prisma.
- [ ] K5 Viaje sube todos los efectos encendidos; K6 Velocidad cambia su ritmo; K7 Tono gira el color.
- [ ] Tap tempo (A7) y los efectos siguen el pulso (el punto de "Ahora" late).
- [ ] **fps** con Por siempre + Caleido + Ondas + Túnel + Viaje 100 %: ___ (meta ≥ 50)

## 4. Movimiento de capas
- [ ] K1 Virar: el diorama gira (lo cercano se mueve más). K2 Separar: las capas se abren.
- [ ] K3/K4 mueven las figuras (mujer, perro, oso, león, reunión) sin dejar agujeros feos.
- [ ] A2 Segura regresa todo **suave** (~1 s), no de golpe.

## 5. Paletas, logo y cortinilla
- [ ] A5 Tintas + K7 al 100 % + A8/B8: las paletas se ven bien en las 5 canciones (¿alguna sobra o falta?).
- [ ] B7 Logo: entra con rebote, late con el beat; en oro (o colores de paleta con K7 > 30 %).
- [ ] Tecla `c`: cortinilla con fondos de marca; el logo cambia de color en cada beat.
- [ ] Cambio de canción con "cortinilla en los cambios": entra la cortinilla, carga, se va.

## 6. Con el artista
- [ ] Paletas que se quedan · ¿"virar" es lo que pedía? · efectos favoritos / a evitar · usos del logo.
- [ ] Guion por canción (hoy es borrador en `patches/movimientos.json` → `guion`).
- [ ] Barras negras a los lados o fondo extendido.

Con esto ajusto lo necesario y paso a la fase 2 (stickers, sello serigrafía, fondo extendido, Ableton Link).
