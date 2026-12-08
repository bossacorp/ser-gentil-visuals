# Ensayo v0.4 — para la función del viernes 11 de diciembre de 2026

v0.4 nunca se ha abierto en Max: este ensayo es para confirmar en la MacBook Pro lo que el simulador ya probó
(68 comprobaciones de `tools/sim/sim_motor.js`, shader compilado con glslangValidator, patch validado).
Vistas previas (simulador, no Max): `docs/img/v0.4_pantalla_completa.jpg` y `docs/img/v0.4_foco.jpg`.

## 0. Preparar (5 min)

1. `git pull` en la raíz del repo. No hay archivos pesados nuevos: `python3 tools/assets.py verify` debe decir `ok`.
2. Abrir `patches/ser_gentil_motor.maxpat` desde la carpeta del repo. El título debe decir **v0.4** y la consola
   (⌘M) `motor.js v0.4: raíz … · 5 canciones · 3 familias de paletas · logo`.
3. Anotar cualquier línea roja de la consola (sobre todo de `jit.gl.slab` o `jit.gl.node`).

## 1. Pantalla completa (lo más importante)

- [ ] Canción 1: **sin barras**. El arte completo al centro y su reflejo a los lados, más apagado hacia la orilla.
- [ ] Recorrer las 5 canciones: ninguna con fondo negro o liso en los lados.
- [ ] Tecla `e`: los lados pasan a barras de color con fundido; `e` otra vez regresa el espejo.
- [ ] A-K1 Encuadre de 0 a 1: el arte crece, el reflejo se angosta y desaparece; nada salta.
- [ ] Previa (`v`): la entrevista llena la pantalla **sin** reflejo.
- [ ] En el proyector de la sede (si se puede): ¿se lee el reflejo como parte del arte? Si una canción se ve
      "repetida" de más, decidir por canción: espejo, color (`e`) o Encuadre ~0.5.

## 2. Perillas libres

- [ ] *tomar perillas* apagado (panel CANCIÓN). Mover cualquier perilla: responde al instante y llega suave.
- [ ] Encender Caleido en banco B, tocar un pad del banco A (p. ej. A5 Tintas) y mover A-K2: responde sin "tomar".
- [ ] Encender *tomar perillas* (o `m`): la línea de estado vuelve a pedir "perillas por tomar", como en v0.3.

## 3. Foco (B-K6 y B-K7)

- [ ] B4 Ondas: la barra amarilla dice `FOCO ONDAS`. K6 cambia la velocidad, K7 la frecuencia (olas grandes ↔ finas).
- [ ] B3 Caleido: foco Caleido. K6 giro (en ¼ se queda quieto), K7 gajos (3 → 12; el cambio se desliza).
- [ ] Apagar Caleido: el foco regresa a Ondas **con los valores que le dejaste**.
- [ ] `g` (o botón *foco general*): K6/K7 vuelven a Velocidad y Tono sin apagar Ondas.
- [ ] B6 Túnel con Viaje ~0.5 y Virar a un lado: K6 cambia el sentido del giro, K7 la profundidad. Seguir los
      4 pasos de "Cómo se toca el Túnel" en `docs/operacion.md`.
- [ ] B2 Segura: todo regresa; la barra dice `FOCO GENERAL`.

## 4. Logo

- [ ] B7: el logo entra al centro, en oro. Foco Logo.
- [ ] K6 de izquierda a derecha: el logo se pasea por los 9 lugares (deslizándose); en las esquinas es más chico y
      no se corta con la orilla del proyector.
- [ ] K7: oro, rosa, naranja, verde, blanco, carbón, paleta, ciclo (al beat).
- [ ] Logo al centro + Caleido: como en la función (el caleido lo multiplica).
- [ ] Logo en una esquina + Caleido: el logo se ve limpio encima.
- [ ] **Si al encender el logo algo se ve negro o raro**: apagar *logo en capa propia* (TÉCNICO) y avisarme qué
      mensaje sale en la consola. Con eso apagado el logo funciona como en v0.3.

## 5. Lo que ya funcionaba (no debe cambiar)

- [ ] Cambio de canción con cortinilla + entrada animada (8 s).
- [ ] Caleido, Prisma (B3 + B4), Recorrido (B5 + B6), Tintas, Golpe, Aislar.
- [ ] Segura y Negro en ambos bancos. Master (K8) en ambos bancos.

## 6. Rendimiento

- [ ] fps con espejo + Caleido + Ondas + Logo + Túnel encendidos: ≥ 55 (en v0.3 daba 58–60). Si baja, apagar la
      vista previa del patch.

## Qué decidir en el ensayo y avisarme

1. ¿El espejo se queda como opción por defecto, o prefieren otra forma de llenar (p. ej. Encuadre fijo)?
2. ¿Los 9 lugares del logo son los correctos? ¿Algún color de logo que falte?
3. ¿Los rangos de Ondas (velocidad, frecuencia) y Túnel alcanzan, o hay que abrirlos más?

Plan B general: `patches/ser_gentil_respaldo_v01.maxpat` sigue en el repo, y la versión exacta de la función del
6 de diciembre está en la etiqueta `v0.1_261206` (`git checkout v0.1_261206 -- patches/` para volver a ella).
