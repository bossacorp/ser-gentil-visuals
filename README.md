# ser-gentil-visuals

Visuales en vivo para el concierto de reggae: arte de cada canción separado en capas y manipulado
en tiempo real desde Max con un **Akai LPD8**.

- Plan, cronograma y mapa de controles → [`PLAN.md`](PLAN.md)
- **The Grid (v0.5): el público mueve la escena desde su celular → [`docs/the_grid.md`](docs/the_grid.md)** (servidor: repo `dubstudio-the-grid`, rama `claude/ser-gentil`)
- **Viernes 11 dic: [`docs/ensayo_v0.4.md`](docs/ensayo_v0.4.md)** — ensayo de la v0.4 (pantalla completa, foco, perillas libres, logo con lugar y color)
- Función del 6 dic: [`docs/ensayo_hoy.md`](docs/ensayo_hoy.md) · versión usada: etiqueta `v0.1_261206` · respaldo v0.1: `patches/ser_gentil_respaldo_v01.maxpat`
- Videos del artista (v0.3): cortes en [`docs/cortes_v0.3.md`](docs/cortes_v0.3.md)
- **Motor de visuales v0.4** → `patches/ser_gentil_motor.maxpat` · operación: [`docs/operacion.md`](docs/operacion.md) ·
  validación pendiente: [`docs/validacion_v0.2.md`](docs/validacion_v0.2.md) · propuesta: [`docs/propuesta_v0.2.md`](docs/propuesta_v0.2.md)
- Antes de cada commit: `bash tools/check.sh` (motor, simulador, shader, patch, archivos)

## Archivos pesados (bucket de GCS)

Los PSD y las capas PNG **no** van en git: viven en el bucket configurado en `assets.json`.
El repo guarda `assets.lock.json` con el hash de cada archivo (cada commit fija su versión del arte).

```
python3 tools/assets.py pull        # baja capas/máscaras/PSD que falten y verifica hashes
python3 tools/assets.py verify      # ¿lo que tengo en disco coincide con este commit?
python3 tools/assets.py push        # sube lo generado (después de: build → lock)
```
Requiere `gcloud` con sesión iniciada. En la sede no hace falta internet: Max lee de disco.

## Estructura

```
marca/                     logo Ser Gentil en máscaras blancas (relleno, línea) — tools/marca.py
canciones/<nn_nombre>/     arte de cada canción listo para Max
  capas/escena/            00_cielo … 07_leon  (PNG 2048² con alfa; apiladas = arte completo)
  capas/tintas/            t1_papel … t5_oculta (una tinta del PSD por archivo)
  mascaras/                lo mismo en escala de grises (para efectos por zona)
  preview/                 hoja de contacto, mapa de segmentación, original vs recompuesto
  paleta.json              colores medidos (hex, RGB y 0–1 para Max)
patches/                   motor de Max: ser_gentil_motor.maxpat (generado por build_motor.py), motor.js,
                           fx_sergentil.jxs (efectos), canciones.json (generado por tools/motor_config.py),
                           movimientos.json, paletas.json, lpd8_map.json
tools/separar_psd/         script que convierte un PSD en todo lo anterior
tools/sim/                 simulador de motor.js fuera de Max + render de prueba de un cuadro
docs/                      hojas de operación, notas de ensayo
```

## Canciones

| # | Canción | Modo de separación | Estado |
|---|---|---|---|
| 01 | Densidad | planos de profundidad | capas listas |
| 02 | Mi raíz | planos + ajuste a tinta oscura | capas listas |
| 03 | Desierto | planos de profundidad | capas listas |
| 04 | Cordón | planos + ajuste a tinta oscura | capas listas |
| 05 | Por siempre | cielo + figuras | capas listas |

## Paleta común (homologado)

Las tintas se repiten entre canciones: **vino `#885951`** y **línea `#363636`** idénticas, **crema ≈ `#d6c08e`**.
Las 5 canciones comparten las mismas tintas (diferencias de ±2 en RGB): papel, **crema `#d6c08e`**, **vino `#885951`**,
**gris verdoso `#6f7a75`** (todas menos *Por siempre*) y **línea `#363636`**. Solo cambia el orden en que se
apilan en cada PSD. Detalle en `canciones/*/paleta.json`.

**Personajes recurrentes:** la mujer (01, 03, 04, 05), el perro (01, 02), el oso (03, 05) y el león
(04, 05) → mismo tratamiento de movimiento por personaje en todo el show.
