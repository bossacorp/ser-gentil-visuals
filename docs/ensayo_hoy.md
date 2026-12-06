# Ensayo y función — 6 dic 2026

**Ojo:** la v0.2 (bancos, efectos, logo) y la v0.3 (videos) **no se han abierto nunca en Max**. Están probadas en
el simulador, el shader está validado y los videos están verificados, pero el ensayo de hoy es su primera prueba
real. Por eso hay un **respaldo v0.1** (la versión que ya validaste) listo para abrir.

## 1. Preparar la MacBook (≈ 20 min, con internet)

```
cd ser-gentil-visuals
git pull
python3 tools/assets.py pull        # ~1.6 GB: capas, videos de entrada/recorrido y previa; termina en "ok"
```
Desactivar notificaciones, protector de pantalla y actualizaciones. Cargador conectado.

## 2. Abrir y verificar (orden de prioridad)

Abre **solo un patch a la vez**.

1. `patches/ser_gentil_motor.maxpat` → consola (⌘M): debe decir
   `motor.js v0.3: raíz … · 5 canciones · 3 familias de paletas · logo` (y el título del patch dice "v0.3"). Copia cualquier error rojo.
2. ¿Se ve la canción 1 llenando exacto el alto? Si no, o si hay error de `jit.gl.slab`/`jit.gl.node`, ve al plan B.
3. **Previa** (`v`): ¿se ve la entrevista a pantalla completa, sin sonido? Quítala (`v`): ¿entra la animación de la
   canción y se funde en las capas?
4. Cambia de canción: cortinilla → animación de la portada (8 s) → capas.
5. LPD8: banco A (verde) y banco B (rojo). Prueba B3 caleidoscopio, B5 + B6 juntos (recorrido), B7 logo, Segura.
6. **fps** con recorrido + caleidoscopio + Viaje al 100 %: ___ (si baja de 40, no combinar recorrido con efectos).

## 3. Plan B (en este orden)

| Si… | Haz |
|---|---|
| un efecto se ve mal | no lo uses; Segura (pad 2) |
| la entrada animada se ve mal o tarda | apaga "entrada animada" (panel CANCIÓN) |
| los videos no cargan (consola: `jit.movie`) | corre `python3 tools/assets.py pull` y botón `init`; si no, no uses previa/recorrido |
| el shader falla (error `jit.gl.slab`) o la imagen sale negra/descuadrada | cierra y abre **`patches/ser_gentil_respaldo_v01.maxpat`** (la v0.1 validada: escena, tintas, paletas, eco; sin efectos ni videos; mapa del LPD8 de un solo banco) |

## 4. Flujo de la función

1. Entra el público → **previa** (`v`): entrevista sin audio + portadas en loop.
2. Elige en el menú la primera canción del set (pasa por debajo de la previa).
3. Empieza el show → quita la previa (`v`): la canción entra con su animación.
4. Entre canciones: elige la siguiente en el menú (o teclas 1–5) → cortinilla → animación → capas.
5. Clímax: banco B, efectos + Viaje; instrumental: B5 + B6 (recorrido).
6. Final: B7 logo o tecla `c` (cortinilla), luego Negro.

## Pendiente (después del concierto)

Frases sueltas de la entrevista (necesitan transcripción) · inserto del desierto en *Desierto* · stickers y sello ·
fondo extendido · Ableton Link.
