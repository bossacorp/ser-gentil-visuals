# Propuesta v0.2 — ajustes tras la retroalimentación del artista

**Estado:** fase 1 implementada el 3 dic (motor v0.2, pendiente de validar en Max: `docs/validacion_v0.2.md`). Decisiones del artista pendientes (§9).

**Fecha:** 3 dic 2026 · **Parte de:** motor v0.1 (`patches/ser_gentil_motor.maxpat`), validado en la MacBook Pro
(geometría exacta, 58–60 fps con 8 capas, LPD8 mapeado).
Vistas previas en `docs/propuesta_v0.2/` (renders hechos fuera de Max con las capas reales).
Se regeneran con `tools/sim/previews_v02.py` (paletas en `docs/propuesta_v0.2/paletas_propuesta.json`).

## Resumen

| Pedido del artista | Propuesta | Vista previa |
|---|---|---|
| Gama de color amplia, reggae y compatible con las imágenes | 3 familias de paletas (Reggae · Pop de marca · Compatibles) sacadas de los logos de *Ser Gentil* y del arte, más rotación de color continua | `paletas.jpg` |
| Movimientos extra por capa: "virar", moverlas entre ellas | **Virar** (parallax 2.5D por profundidad), **Separar** capas, **Mover figuras** sobre la escena | `virar.jpg` |
| Efectos psicodélicos manipulables y coordinados | 5 efectos combinables (Caleidoscopio, Ondas, Prisma, Arcoíris, Túnel) con una perilla **Viaje** y sincronía al tempo | `efectos.jpg` |
| Aprovechar los 2 bancos del LPD8 | Banco A = **Escena** (lo de hoy) · Banco B = **Viaje** (psicodelia, capas, marca); seguridad igual en ambos | tabla §4 |
| Lo aprendido en *The Hub* | 8 lecciones aplicadas (§5) | — |
| Interfaz más clara | Panel "Ahora", bancos por color, descripción en cada control, vista previa de salida, guion por canción | §6 |
| Logos y videos de *Ser Gentil* | Logo extraído como máscara recoloreable → Aparición, Cortinilla, Stickers, Sello serigrafía | `logo.jpg` |

---

## 1. Color: gama amplia, reggae y compatible

**Hallazgo:** los logos de *Ser Gentil* traen una paleta de marca precisa y muy reggae:
verde `#034e00` · oro `#fec515` · naranja `#eb542b` · rosa `#fe99fc` · carbón `#202020` (contorno negro).
El arte, por su parte, comparte 4 tintas en las 5 canciones (crema, vino, gris verdoso, línea).
Como el motor ya recolorea tinta por tinta, cualquier paleta se aplica a todas las canciones por igual.

**Propuesta: 3 familias, 8 paletas** (ver `propuesta_v0.2/paletas.jpg`, sobre *Por siempre*, *Cordón* y *Mi raíz*):

| Familia | Paletas | Cuándo |
|---|---|---|
| **Reggae · marca** | Raíz (verde/oro/rojo sobre negro) · Fuego raíz · Oro | coros, momentos de comunidad |
| **Pop · marca** | Gentil rosa · Rosa en verde | momentos ligeros, guiños de marca |
| **Compatibles** (del arte) | Dub índigo · Atardecer · Mar turquesa | versos, pasajes dub, introspección |

Y además:
- **Rotación de color** continua (perilla): gira todos los tonos, para transiciones psicodélicas entre paletas.
- **Paletas por función, no por nombre de tinta.** En *Mi raíz* el gris es el fondo (75 %), en *Por siempre*
  lo es el vino; si la paleta se asigna por nombre, la misma paleta se ve distinta en cada canción
  (se nota en la fila de *Mi raíz*). Propongo asignar por **función**: *masa* (la tinta dominante),
  *segunda*, *luz* (crema) y *línea*. Así "Raíz" se ve igual de "Raíz" en las 5 canciones.
- Cada canción puede tener **paleta de arranque** (p. ej. *Desierto* → Atardecer, *Densidad* → Dub índigo).

**Decide el artista:** qué paletas se quedan (6–8 es buen número), y si quiere paleta de arranque por canción.

## 2. Movimiento de capas: "virar" y moverlas entre ellas

Hoy cada capa tiene su movimiento automático (deriva, flota, respira, mece). Propongo tres gestos nuevos,
manuales, que se suman a lo automático (ver `propuesta_v0.2/virar.jpg`):

| Gesto | Qué hace | Cómo se siente |
|---|---|---|
| **Virar** | la escena gira como si la cámara rodeara el diorama: cada capa se desplaza según su profundidad (lo lejano poco, lo cercano mucho) | 3D de papel, teatro de sombras |
| **Separar** | las capas se abren hacia el público (primer plano crece más que el fondo) | la imagen "respira" hacia afuera |
| **Mover figuras** ↔ ↕ | los personajes se desplazan sobre el resto de la escena | la mujer cruza las nubes, el perro se acerca |

Todo con suavizado (nada brusco) y con límites para que nunca se vea el borde del arte.

**Pregunta para el artista:** ¿"virar" es girar la escena (lo de arriba), o también quiere que las capas
**cambien de lugar entre ellas** (una figura pasa delante de otra, intercambio de personajes entre canciones)?
Lo segundo se puede, pero es otro trabajo; conviene confirmarlo con la vista previa enfrente.

## 3. Efectos psicodélicos

Cinco efectos sobre la imagen completa, **combinables entre sí** (ver `propuesta_v0.2/efectos.jpg`):

| Efecto | Qué hace | Con el tempo |
|---|---|---|
| **Caleidoscopio** | 6 gajos en espejo (mandala) | gira un paso por compás |
| **Ondas** | la imagen ondula como agua o raíces (el efecto "Raíz" que ya funcionó en *The Hub*) | la ola late con el beat |
| **Prisma dub** | los canales de color se separan, como un eco de color | se abre en cada golpe y regresa |
| **Arcoíris** | el color gira según la luz de cada zona | avanza con el tempo |
| **Túnel** | el eco actual + giro, zoom y cambio de color: espiral | gira al tempo |

**Coordinación durante la canción:**
- Una perilla **Viaje** (0–1) sube *todos* los efectos encendidos a la vez, con una curva musical:
  de 0 a 0.3 apenas se nota; de 0.7 a 1 es el clímax. Un solo gesto para llevar la canción al viaje y regresar.
- Los pads encienden/apagan cada efecto con **fundido** (≥ 1 s, lección de *The Hub*); varios a la vez se mezclan
  (Caleidoscopio + Arcoíris = mandala de color; Ondas + Prisma = dub líquido).
- Todo sigue el **tap tempo**; opcional: **Ableton Link** desde el Live del audio para tempo exacto sin pistas MIDI.
- **Seguridad del público:** nada parpadea más de 3 veces por segundo (umbral de fotosensibilidad); el flash
  existente se queda como acento.

**Cómo se arma (técnico):** misma cadena que funcionó en *The Hub* el 26 nov: las capas se dibujan en
`jit.gl.node @capture 1` → `jit.gl.slab` con un shader propio (GLSL 1.2, compatible con Max 8) → salida.
Un solo shader con un parámetro por efecto; validado con `glslangValidator` antes de entregarlo.
Costo esperado: una pasada de shader a 1920×1080, holgado con los 58–60 fps actuales.

## 4. LPD8: dos bancos

Medido en este mismo LPD8 (programa 1): **banco A (luz verde)** pads = notas 36–43; **banco B (luz roja)**
pads = notas 44–51 (verificado en *The Hub*, a confirmar aquí); perillas = CC 1–8.
El patch sabe en qué banco estás por el último pad tocado y **las perillas cambian de función con el banco**
(con "tomar" para que nunca salten). Si las perillas mandan CC distintos en el banco B, mejor aún: se usan directo.

**Regla de seguridad (de *The Hub*):** *Negro*, *Segura* y *Master* están en el mismo lugar en ambos bancos;
nunca hay algo destructivo en un pad que en el otro banco sea inocuo.

### Banco A · verde · ESCENA (como hoy)

| | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| **Pads arriba** | 5 Tintas/escena | 6 Mal registro | 7 Tap tempo | 8 Paleta siguiente |
| **Pads abajo** | **1 Negro** | **2 Segura** | 3 Golpe (flash) | 4 Aislar figuras |
| **Perillas arriba** | K1 Encuadre | K2 Deriva | K3 Figuras | K4 Destellos |
| **Perillas abajo** | K5 Mecer | K6 Eco | K7 Paleta (mezcla) | **K8 Master** |

### Banco B · rojo · VIAJE (nuevo)

| | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| **Pads arriba** | 5 Arcoíris | 6 Túnel | 7 **Logo** (golpe = aparición · mantener = stickers) | 8 Familia de color |
| **Pads abajo** | **1 Negro** | **2 Segura** | 3 Caleidoscopio | 4 Ondas · *(Prisma: ver nota)* |
| **Perillas arriba** | K1 **Virar** | K2 **Separar** | K3 Figuras ↔ | K4 Figuras ↕ |
| **Perillas abajo** | K5 **Viaje** | K6 Velocidad (× tempo) | K7 Rotación de color | **K8 Master** |

Nota: con 8 pads por banco caben 4 efectos con pad propio; el quinto (Prisma) va como **combinación**:
tocar *Ondas* y *Caleidoscopio* a la vez lo enciende — o, si el artista prefiere, Prisma reemplaza a uno de los cuatro.

**Combinaciones útiles** (sin pads extra): efectos que se suman (ver §3), *Tintas* (A5) + *Mal registro* (A6) +
*Arcoíris* (B5) = serigrafía psicodélica; *Logo* (B7) en modo tintas = sello con mal registro (§7).

## 5. Lo aprendido en *The Hub* y cómo se aplica

| Lección (evento 26 nov) | Aplicación aquí |
|---|---|
| Pads por MIDI directo, nunca Assign MIDI Map (disparaba 1 de cada 2 golpes) | ya es así en v0.1; se mantiene en el banco B |
| "Nada abrupto": suavizado de perillas (0.8 s), fundidos ≥ 1 s, efectos que entran y salen con fundido | hoy *Escena segura* regresa todo en ~0.1 s → se lleva a 0.8 s; efectos nuevos con fundido |
| Bug: al cambiar de escena la imagen "saltaba al centro" | aquí el cambio pasa detrás de negro; aun así, Virar/Mover se conservan y regresan suave, nunca de golpe |
| "Sin espacios negros": fondo extendido | opción nueva de marco: **barras negras** (hoy) · **fondo extendido** (el arte difuminado detrás) · **recorte** (llena 16:9). Decide el artista |
| Cadena `jit.gl.node` → shader funcionó en función | base de los efectos psicodélicos (§3) |
| Los ajustes finos casi no se usaron | sin perillas escondidas: los valores finos viven en presets por canción; en pantalla, solo lo que se toca |
| Falta ensayo para encontrar el ritmo | **un ensayo con el set completo** antes del concierto es parte del plan, no opcional |
| Bancos con luz verde/roja y "último pad" en pantalla | la interfaz sigue los colores del LPD8 (§6) |

## 6. Interfaz más clara

- **Panel "Ahora"** arriba, grande: canción, banco activo (verde/rojo), tempo con un punto que late,
  efectos encendidos como etiquetas, nombre y muestra de la paleta.
- **Pads y perillas pintados del color del banco**; el banco activo se ve completo, el otro atenuado.
  Cada control con **nombre + una línea de qué hace + barra de valor**; si una perilla está "por tomar",
  una flecha indica hacia dónde girarla.
- **Vista previa de la salida** dentro de la interfaz (el operador no necesita voltear al proyector).
- **Guion por canción:** bajo el título, 3–4 sugerencias (*intro: Deriva baja · coro: Raíz + Viaje 0.6 · dub: Túnel*),
  escritas con el artista en el ensayo.
- Lo técnico (puerto MIDI, monitor, aprender, init) pasa a un panel "Técnico" chico abajo.
- Descripción emergente al pasar el mouse sobre cada control.

## 7. Logos y "videos" de *Ser Gentil*

**Qué llegó:** 13 PNG de 1181 px (un mismo logo en 13 combinaciones de color, **fondo opaco**, sin transparencia),
13 `.mov` de **un solo cuadro** cada uno, y `AllLogos.mov` (13 cuadros a 24 fps = medio segundo que recorre los colores).
No son animaciones; son el logo en colores.

**Propuesta:** extraer el logo **una vez** en dos máscaras (relleno y línea/sombra). Prueba hecha: con esas
dos máscaras se reconstruyen los 13 PNG originales casi idénticos (48–58 dB). Con eso Max lo pinta de cualquier
color y lo anima en vivo — mejor que reproducir los `.mov` (ver `propuesta_v0.2/logo.jpg`):

| Uso | Qué hace | Dónde en el show |
|---|---|---|
| **Aparición** | el logo entra al centro con un rebote al golpe, en color de marca o de la paleta activa, y se va | inicio y final del show, un clímax por canción |
| **Cortinilla** | pantalla completa con fondos de marca; el logo cambia de color **en cada beat** (lo de `AllLogos.mov`, pero al tempo) | entre canciones, en vez de negro |
| **Stickers** | mantener el pad: cada golpe "pega" un logo girado en un lugar distinto (máx. 6), luego se despegan | coros, momentos de fiesta |
| **Sello serigrafía** | el logo impreso con las tintas de la canción y mal registro | dentro del modo tintas |

Los 13 PNG originales también sirven tal cual como cortinillas fijas.
**Para el artista/diseñador:** si existe el logo en vector (SVG/AI) la calidad mejora; si hay animaciones reales,
mandarlas en HAP Alpha o ProRes 4444 (con transparencia). ¿Quiere una **firma** pequeña y permanente en una esquina, o solo apariciones?

## 8. Plan de trabajo

| Fase | Contenido | Esfuerzo aprox. |
|---|---|---|
| **1 · núcleo** | bancos A/B · Virar/Separar/Mover figuras · shader con 5 efectos + Viaje + tempo · paletas de marca por función + rotación de color · logo (Aparición y Cortinilla) · suavizado general · interfaz nueva | 2 días de trabajo + validación en la MacBook |
| **2 · si hay tiempo** | Stickers y Sello · guion por canción · fondo extendido · Ableton Link | 1 día |
| **Ensayo** | set completo con el artista: elegir paletas por canción, guion, intensidades | 1 sesión |

Todo con el mismo método: simulador + renders de prueba antes de pasarlo a Max, lista de validación, y
`git tag` por ensayo.

## 9. Lo que necesito confirmar

1. **Fecha del concierto** (para decidir si va la fase 2).
2. Con el artista, viendo las vistas previas: paletas que se quedan · significado de "virar" ·
   efectos que le gustan y alguno que no · usos del logo y si quiere firma permanente · barras negras vs fondo extendido.
3. En el LPD8: tocar B1 y confirmar en el monitor que manda nota 44; girar una perilla en el banco B y ver si cambia el CC.
