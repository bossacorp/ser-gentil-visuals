# Mapa de cables — Ser Gentil — motor de visuales v0.5 · The Grid

| # | Desde (outlet) | Hacia (inlet) |
|---|---|---|
| 1 | `loadbang` (0) | `deferlow` (0) |
| 2 | `deferlow` (0) | `[msg] init` (0) |
| 3 | `[msg] init` (0) | `js motor.js` (0) |
| 4 | `loadbang` (0) | `[msg] 1` (0) |
| 5 | `[msg] 1` (0) | `qmetro 16` (0) |
| 6 | `qmetro 16` (0) | `js motor.js` (0) |
| 7 | `jit.gl.node ser_gentil @name escena @capture 1 @erase_color 0 0 0 1` (0) | `jit.gl.slab ser_gentil @file fx_sergentil.jxs` (0) |
| 8 | `jit.gl.node ser_gentil @name logo @capture 1 @erase_color 0 0 0 0` (0) | `jit.gl.slab ser_gentil @file fx_sergentil.jxs` (1) |
| 9 | `jit.gl.slab ser_gentil @file fx_sergentil.jxs` (0) | `jit.gl.videoplane ser_gentil @transform_reset 2 @depth_enable 0 @blend_enable 0 @layer 1` (0) |
| 10 | `js motor.js` (23) | `jit.gl.slab ser_gentil @file fx_sergentil.jxs` (0) |
| 11 | `js motor.js` (17) | `jit.world ser_gentil @enable 1 @dim 1920 1080 @fsmenubar 0 @erase_color 0 0 0 1 @output_texture 1` (0) |
| 12 | `[toggle]` (0) | `[msg] enable $1` (0) |
| 13 | `[msg] enable $1` (0) | `jit.world ser_gentil @enable 1 @dim 1920 1080 @fsmenubar 0 @erase_color 0 0 0 1 @output_texture 1` (0) |
| 14 | `loadbang` (0) | `[msg] set 1` (0) |
| 15 | `[msg] set 1` (0) | `[toggle]` (0) |
| 16 | `[toggle]` (0) | `[msg] fullscreen $1` (0) |
| 17 | `[msg] fullscreen $1` (0) | `jit.world ser_gentil @enable 1 @dim 1920 1080 @fsmenubar 0 @erase_color 0 0 0 1 @output_texture 1` (0) |
| 18 | `jit.world ser_gentil @enable 1 @dim 1920 1080 @fsmenubar 0 @erase_color 0 0 0 1 @output_texture 1` (0) | `[jit.fpsgui]` (0) |
| 19 | `[toggle]` (0) | `gate 1` (0) |
| 20 | `jit.world ser_gentil @enable 1 @dim 1920 1080 @fsmenubar 0 @erase_color 0 0 0 1 @output_texture 1` (0) | `gate 1` (1) |
| 21 | `gate 1` (0) | `[jit.pwindow]` (0) |
| 22 | `js motor.js` (0) | `route m v` (0) |
| 23 | `route m v` (0) | `jit.matrix 4 char 2048 2048` (0) |
| 24 | `route m v` (1) | `jit.gl.videoplane escena @layer 10 @blend_enable 1 @depth_enable 0 @transform_reset 1 @enable 0 @interp 1` (0) |
| 25 | `jit.matrix 4 char 2048 2048` (0) | `jit.gl.videoplane escena @layer 10 @blend_enable 1 @depth_enable 0 @transform_reset 1 @enable 0 @interp 1` (0) |
| 26 | `js motor.js` (1) | `route m v` (0) |
| 27 | `route m v` (0) | `jit.matrix 4 char 2048 2048` (0) |
| 28 | `route m v` (1) | `jit.gl.videoplane escena @layer 11 @blend_enable 1 @depth_enable 0 @transform_reset 1 @enable 0 @interp 1` (0) |
| 29 | `jit.matrix 4 char 2048 2048` (0) | `jit.gl.videoplane escena @layer 11 @blend_enable 1 @depth_enable 0 @transform_reset 1 @enable 0 @interp 1` (0) |
| 30 | `js motor.js` (2) | `route m v` (0) |
| 31 | `route m v` (0) | `jit.matrix 4 char 2048 2048` (0) |
| 32 | `route m v` (1) | `jit.gl.videoplane escena @layer 12 @blend_enable 1 @depth_enable 0 @transform_reset 1 @enable 0 @interp 1` (0) |
| 33 | `jit.matrix 4 char 2048 2048` (0) | `jit.gl.videoplane escena @layer 12 @blend_enable 1 @depth_enable 0 @transform_reset 1 @enable 0 @interp 1` (0) |
| 34 | `js motor.js` (3) | `route m v` (0) |
| 35 | `route m v` (0) | `jit.matrix 4 char 2048 2048` (0) |
| 36 | `route m v` (1) | `jit.gl.videoplane escena @layer 13 @blend_enable 1 @depth_enable 0 @transform_reset 1 @enable 0 @interp 1` (0) |
| 37 | `jit.matrix 4 char 2048 2048` (0) | `jit.gl.videoplane escena @layer 13 @blend_enable 1 @depth_enable 0 @transform_reset 1 @enable 0 @interp 1` (0) |
| 38 | `js motor.js` (4) | `route m v` (0) |
| 39 | `route m v` (0) | `jit.matrix 4 char 2048 2048` (0) |
| 40 | `route m v` (1) | `jit.gl.videoplane escena @layer 14 @blend_enable 1 @depth_enable 0 @transform_reset 1 @enable 0 @interp 1` (0) |
| 41 | `jit.matrix 4 char 2048 2048` (0) | `jit.gl.videoplane escena @layer 14 @blend_enable 1 @depth_enable 0 @transform_reset 1 @enable 0 @interp 1` (0) |
| 42 | `js motor.js` (5) | `route m v` (0) |
| 43 | `route m v` (0) | `jit.matrix 4 char 2048 2048` (0) |
| 44 | `route m v` (1) | `jit.gl.videoplane escena @layer 15 @blend_enable 1 @depth_enable 0 @transform_reset 1 @enable 0 @interp 1` (0) |
| 45 | `jit.matrix 4 char 2048 2048` (0) | `jit.gl.videoplane escena @layer 15 @blend_enable 1 @depth_enable 0 @transform_reset 1 @enable 0 @interp 1` (0) |
| 46 | `js motor.js` (6) | `route m v` (0) |
| 47 | `route m v` (0) | `jit.matrix 4 char 2048 2048` (0) |
| 48 | `route m v` (1) | `jit.gl.videoplane escena @layer 16 @blend_enable 1 @depth_enable 0 @transform_reset 1 @enable 0 @interp 1` (0) |
| 49 | `jit.matrix 4 char 2048 2048` (0) | `jit.gl.videoplane escena @layer 16 @blend_enable 1 @depth_enable 0 @transform_reset 1 @enable 0 @interp 1` (0) |
| 50 | `js motor.js` (7) | `route m v` (0) |
| 51 | `route m v` (0) | `jit.matrix 4 char 2048 2048` (0) |
| 52 | `route m v` (1) | `jit.gl.videoplane escena @layer 17 @blend_enable 1 @depth_enable 0 @transform_reset 1 @enable 0 @interp 1` (0) |
| 53 | `jit.matrix 4 char 2048 2048` (0) | `jit.gl.videoplane escena @layer 17 @blend_enable 1 @depth_enable 0 @transform_reset 1 @enable 0 @interp 1` (0) |
| 54 | `js motor.js` (8) | `route m v` (0) |
| 55 | `route m v` (0) | `jit.matrix 4 char 2048 2048` (0) |
| 56 | `route m v` (1) | `jit.gl.videoplane escena @layer 20 @blend_enable 1 @depth_enable 0 @transform_reset 1 @enable 0 @interp 1` (0) |
| 57 | `jit.matrix 4 char 2048 2048` (0) | `jit.gl.videoplane escena @layer 20 @blend_enable 1 @depth_enable 0 @transform_reset 1 @enable 0 @interp 1` (0) |
| 58 | `js motor.js` (9) | `route m v` (0) |
| 59 | `route m v` (0) | `jit.matrix 4 char 2048 2048` (0) |
| 60 | `route m v` (1) | `jit.gl.videoplane escena @layer 21 @blend_enable 1 @depth_enable 0 @transform_reset 1 @enable 0 @interp 1` (0) |
| 61 | `jit.matrix 4 char 2048 2048` (0) | `jit.gl.videoplane escena @layer 21 @blend_enable 1 @depth_enable 0 @transform_reset 1 @enable 0 @interp 1` (0) |
| 62 | `js motor.js` (10) | `route m v` (0) |
| 63 | `route m v` (0) | `jit.matrix 4 char 2048 2048` (0) |
| 64 | `route m v` (1) | `jit.gl.videoplane escena @layer 22 @blend_enable 1 @depth_enable 0 @transform_reset 1 @enable 0 @interp 1` (0) |
| 65 | `jit.matrix 4 char 2048 2048` (0) | `jit.gl.videoplane escena @layer 22 @blend_enable 1 @depth_enable 0 @transform_reset 1 @enable 0 @interp 1` (0) |
| 66 | `js motor.js` (11) | `route m v` (0) |
| 67 | `route m v` (0) | `jit.matrix 4 char 2048 2048` (0) |
| 68 | `route m v` (1) | `jit.gl.videoplane escena @layer 23 @blend_enable 1 @depth_enable 0 @transform_reset 1 @enable 0 @interp 1` (0) |
| 69 | `jit.matrix 4 char 2048 2048` (0) | `jit.gl.videoplane escena @layer 23 @blend_enable 1 @depth_enable 0 @transform_reset 1 @enable 0 @interp 1` (0) |
| 70 | `js motor.js` (12) | `route m v` (0) |
| 71 | `route m v` (0) | `jit.matrix 4 char 2048 2048` (0) |
| 72 | `route m v` (1) | `jit.gl.videoplane escena @layer 24 @blend_enable 1 @depth_enable 0 @transform_reset 1 @enable 0 @interp 1` (0) |
| 73 | `jit.matrix 4 char 2048 2048` (0) | `jit.gl.videoplane escena @layer 24 @blend_enable 1 @depth_enable 0 @transform_reset 1 @enable 0 @interp 1` (0) |
| 74 | `jit.world ser_gentil @enable 1 @dim 1920 1080 @fsmenubar 0 @erase_color 0 0 0 1 @output_texture 1` (0) | `jit.gl.videoplane escena @layer 40 @blend_enable 1 @depth_enable 0 @transform_reset 1 @enable 0 @interp 1 @color 1 1 1 0` (0) |
| 75 | `js motor.js` (13) | `jit.gl.videoplane escena @layer 40 @blend_enable 1 @depth_enable 0 @transform_reset 1 @enable 0 @interp 1 @color 1 1 1 0` (0) |
| 76 | `js motor.js` (18) | `jit.gl.gridshape escena @shape plane @layer 50 @blend_enable 1 @depth_enable 0 @lighting_enable 0 @transform_reset 1 @color 0 0 0 1 @scale 2 2 1` (0) |
| 77 | `js motor.js` (19) | `jit.gl.gridshape escena @shape plane @layer 50 @blend_enable 1 @depth_enable 0 @lighting_enable 0 @transform_reset 1 @color 0 0 0 1 @scale 2 2 1` (0) |
| 78 | `js motor.js` (22) | `jit.gl.gridshape escena @shape plane @layer 55 @blend_enable 1 @depth_enable 0 @lighting_enable 0 @transform_reset 1 @color 0 0 0 0 @scale 3 3 1 @enable 0` (0) |
| 79 | `js motor.js` (20) | `route m v` (0) |
| 80 | `route m v` (0) | `jit.matrix 4 char 1046 770` (0) |
| 81 | `route m v` (1) | `jit.gl.videoplane logo @layer 56 @blend_enable 1 @depth_enable 0 @transform_reset 1 @enable 0 @interp 1` (0) |
| 82 | `jit.matrix 4 char 1046 770` (0) | `jit.gl.videoplane logo @layer 56 @blend_enable 1 @depth_enable 0 @transform_reset 1 @enable 0 @interp 1` (0) |
| 83 | `js motor.js` (21) | `route m v` (0) |
| 84 | `route m v` (0) | `jit.matrix 4 char 1046 770` (0) |
| 85 | `route m v` (1) | `jit.gl.videoplane logo @layer 57 @blend_enable 1 @depth_enable 0 @transform_reset 1 @enable 0 @interp 1` (0) |
| 86 | `jit.matrix 4 char 1046 770` (0) | `jit.gl.videoplane logo @layer 57 @blend_enable 1 @depth_enable 0 @transform_reset 1 @enable 0 @interp 1` (0) |
| 87 | `js motor.js` (24) | `route m v` (0) |
| 88 | `route m v` (0) | `jit.movie @output_texture 1 @drawto ser_gentil @autostart 0 @loop 0 @vol 0` (0) |
| 89 | `route m v` (1) | `jit.gl.videoplane escena @layer 30 @blend_enable 1 @depth_enable 0 @transform_reset 1 @enable 0 @interp 1` (0) |
| 90 | `jit.movie @output_texture 1 @drawto ser_gentil @autostart 0 @loop 0 @vol 0` (0) | `jit.gl.videoplane escena @layer 30 @blend_enable 1 @depth_enable 0 @transform_reset 1 @enable 0 @interp 1` (0) |
| 91 | `qmetro 16` (0) | `jit.movie @output_texture 1 @drawto ser_gentil @autostart 0 @loop 0 @vol 0` (0) |
| 92 | `js motor.js` (25) | `route m v` (0) |
| 93 | `route m v` (0) | `jit.movie @output_texture 1 @drawto ser_gentil @autostart 0 @loop 0 @vol 0` (0) |
| 94 | `route m v` (1) | `jit.gl.videoplane escena @layer 31 @blend_enable 1 @depth_enable 0 @transform_reset 1 @enable 0 @interp 1` (0) |
| 95 | `jit.movie @output_texture 1 @drawto ser_gentil @autostart 0 @loop 0 @vol 0` (0) | `jit.gl.videoplane escena @layer 31 @blend_enable 1 @depth_enable 0 @transform_reset 1 @enable 0 @interp 1` (0) |
| 96 | `qmetro 16` (0) | `jit.movie @output_texture 1 @drawto ser_gentil @autostart 0 @loop 0 @vol 0` (0) |
| 97 | `js motor.js` (26) | `route m v` (0) |
| 98 | `route m v` (0) | `jit.movie @output_texture 1 @drawto ser_gentil @autostart 0 @loop 0 @vol 0` (0) |
| 99 | `route m v` (1) | `jit.gl.videoplane escena @layer 58 @blend_enable 1 @depth_enable 0 @transform_reset 1 @enable 0 @interp 1` (0) |
| 100 | `jit.movie @output_texture 1 @drawto ser_gentil @autostart 0 @loop 0 @vol 0` (0) | `jit.gl.videoplane escena @layer 58 @blend_enable 1 @depth_enable 0 @transform_reset 1 @enable 0 @interp 1` (0) |
| 101 | `qmetro 16` (0) | `jit.movie @output_texture 1 @drawto ser_gentil @autostart 0 @loop 0 @vol 0` (0) |
| 102 | `js motor.js` (14) | `jit.gl.gridshape ser_gentil @shape plane @layer 60 @blend_enable 1 @depth_enable 0 @lighting_enable 0 @transform_reset 1 @color 1 1 1 0 @scale 3 3 1` (0) |
| 103 | `js motor.js` (15) | `jit.gl.gridshape ser_gentil @shape plane @layer 70 @blend_enable 1 @depth_enable 0 @lighting_enable 0 @transform_reset 1 @color 0 0 0 1 @scale 3 3 1` (0) |
| 104 | `js motor.js` (16) | `route dialA dialB ledA ledB titulo guion banco panelA panelB efectos paleta swatch beat status menu cortauto entauto previa foco tomar lados logocapa grid` (0) |
| 105 | `route dialA dialB ledA ledB titulo guion banco panelA panelB efectos paleta swatch beat status menu cortauto entauto previa foco tomar lados logocapa grid` (4) | `prepend set` (0) |
| 106 | `prepend set` (0) | `[comentario] —` (0) |
| 107 | `route dialA dialB ledA ledB titulo guion banco panelA panelB efectos paleta swatch beat status menu cortauto entauto previa foco tomar lados logocapa grid` (5) | `prepend set` (0) |
| 108 | `prepend set` (0) | `[comentario] ` (0) |
| 109 | `route dialA dialB ledA ledB titulo guion banco panelA panelB efectos paleta swatch beat status menu cortauto entauto previa foco tomar lados logocapa grid` (6) | `prepend set` (0) |
| 110 | `prepend set` (0) | `[comentario] BANCO A · ESCENA` (0) |
| 111 | `route dialA dialB ledA ledB titulo guion banco panelA panelB efectos paleta swatch beat status menu cortauto entauto previa foco tomar lados logocapa grid` (12) | `prepend bgcolor` (0) |
| 112 | `prepend bgcolor` (0) | `[panel]` (0) |
| 113 | `route dialA dialB ledA ledB titulo guion banco panelA panelB efectos paleta swatch beat status menu cortauto entauto previa foco tomar lados logocapa grid` (9) | `prepend set` (0) |
| 114 | `prepend set` (0) | `[comentario] sin efectos` (0) |
| 115 | `route dialA dialB ledA ledB titulo guion banco panelA panelB efectos paleta swatch beat status menu cortauto entauto previa foco tomar lados logocapa grid` (10) | `prepend set` (0) |
| 116 | `prepend set` (0) | `[comentario] —` (0) |
| 117 | `route dialA dialB ledA ledB titulo guion banco panelA panelB efectos paleta swatch beat status menu cortauto entauto previa foco tomar lados logocapa grid` (11) | `route 0 1 2 3 4` (0) |
| 118 | `route 0 1 2 3 4` (0) | `prepend bgcolor` (0) |
| 119 | `prepend bgcolor` (0) | `[panel]` (0) |
| 120 | `route 0 1 2 3 4` (1) | `prepend bgcolor` (0) |
| 121 | `prepend bgcolor` (0) | `[panel]` (0) |
| 122 | `route 0 1 2 3 4` (2) | `prepend bgcolor` (0) |
| 123 | `prepend bgcolor` (0) | `[panel]` (0) |
| 124 | `route 0 1 2 3 4` (3) | `prepend bgcolor` (0) |
| 125 | `prepend bgcolor` (0) | `[panel]` (0) |
| 126 | `route 0 1 2 3 4` (4) | `prepend bgcolor` (0) |
| 127 | `prepend bgcolor` (0) | `[panel]` (0) |
| 128 | `route dialA dialB ledA ledB titulo guion banco panelA panelB efectos paleta swatch beat status menu cortauto entauto previa foco tomar lados logocapa grid` (18) | `prepend set` (0) |
| 129 | `prepend set` (0) | `[comentario] FOCO GENERAL` (0) |
| 130 | `[msg] foco general` (0) | `js motor.js` (0) |
| 131 | `route dialA dialB ledA ledB titulo guion banco panelA panelB efectos paleta swatch beat status menu cortauto entauto previa foco tomar lados logocapa grid` (13) | `prepend set` (0) |
| 132 | `prepend set` (0) | `[msg] ` (0) |
| 133 | `route dialA dialB ledA ledB titulo guion banco panelA panelB efectos paleta swatch beat status menu cortauto entauto previa foco tomar lados logocapa grid` (7) | `prepend bgcolor` (0) |
| 134 | `prepend bgcolor` (0) | `[panel]` (0) |
| 135 | `route dialA dialB ledA ledB titulo guion banco panelA panelB efectos paleta swatch beat status menu cortauto entauto previa foco tomar lados logocapa grid` (8) | `prepend bgcolor` (0) |
| 136 | `prepend bgcolor` (0) | `[panel]` (0) |
| 137 | `route dialA dialB ledA ledB titulo guion banco panelA panelB efectos paleta swatch beat status menu cortauto entauto previa foco tomar lados logocapa grid` (0) | `route 0 1 2 3 4 5 6 7` (0) |
| 138 | `route dialA dialB ledA ledB titulo guion banco panelA panelB efectos paleta swatch beat status menu cortauto entauto previa foco tomar lados logocapa grid` (1) | `route 0 1 2 3 4 5 6 7` (0) |
| 139 | `route dialA dialB ledA ledB titulo guion banco panelA panelB efectos paleta swatch beat status menu cortauto entauto previa foco tomar lados logocapa grid` (2) | `route 0 1 2 3 4 5 6 7` (0) |
| 140 | `route dialA dialB ledA ledB titulo guion banco panelA panelB efectos paleta swatch beat status menu cortauto entauto previa foco tomar lados logocapa grid` (3) | `route 0 1 2 3 4 5 6 7` (0) |
| 141 | `[button]` (0) | `prepend uipad A 0` (0) |
| 142 | `prepend uipad A 0` (0) | `js motor.js` (0) |
| 143 | `route 0 1 2 3 4 5 6 7` (0) | `[toggle]` (0) |
| 144 | `[button]` (0) | `prepend uipad A 1` (0) |
| 145 | `prepend uipad A 1` (0) | `js motor.js` (0) |
| 146 | `route 0 1 2 3 4 5 6 7` (1) | `[toggle]` (0) |
| 147 | `[button]` (0) | `prepend uipad A 2` (0) |
| 148 | `prepend uipad A 2` (0) | `js motor.js` (0) |
| 149 | `route 0 1 2 3 4 5 6 7` (2) | `[toggle]` (0) |
| 150 | `[button]` (0) | `prepend uipad A 3` (0) |
| 151 | `prepend uipad A 3` (0) | `js motor.js` (0) |
| 152 | `route 0 1 2 3 4 5 6 7` (3) | `[toggle]` (0) |
| 153 | `[button]` (0) | `prepend uipad A 4` (0) |
| 154 | `prepend uipad A 4` (0) | `js motor.js` (0) |
| 155 | `route 0 1 2 3 4 5 6 7` (4) | `[toggle]` (0) |
| 156 | `[button]` (0) | `prepend uipad A 5` (0) |
| 157 | `prepend uipad A 5` (0) | `js motor.js` (0) |
| 158 | `route 0 1 2 3 4 5 6 7` (5) | `[toggle]` (0) |
| 159 | `[button]` (0) | `prepend uipad A 6` (0) |
| 160 | `prepend uipad A 6` (0) | `js motor.js` (0) |
| 161 | `route 0 1 2 3 4 5 6 7` (6) | `[toggle]` (0) |
| 162 | `[button]` (0) | `prepend uipad A 7` (0) |
| 163 | `prepend uipad A 7` (0) | `js motor.js` (0) |
| 164 | `route 0 1 2 3 4 5 6 7` (7) | `[toggle]` (0) |
| 165 | `[live.dial] A1_Encuadre` (0) | `prepend dial A 0` (0) |
| 166 | `prepend dial A 0` (0) | `js motor.js` (0) |
| 167 | `route 0 1 2 3 4 5 6 7` (0) | `prepend set` (0) |
| 168 | `prepend set` (0) | `[live.dial] A1_Encuadre` (0) |
| 169 | `[live.dial] A2_Deriva` (0) | `prepend dial A 1` (0) |
| 170 | `prepend dial A 1` (0) | `js motor.js` (0) |
| 171 | `route 0 1 2 3 4 5 6 7` (1) | `prepend set` (0) |
| 172 | `prepend set` (0) | `[live.dial] A2_Deriva` (0) |
| 173 | `[live.dial] A3_Figuras` (0) | `prepend dial A 2` (0) |
| 174 | `prepend dial A 2` (0) | `js motor.js` (0) |
| 175 | `route 0 1 2 3 4 5 6 7` (2) | `prepend set` (0) |
| 176 | `prepend set` (0) | `[live.dial] A3_Figuras` (0) |
| 177 | `[live.dial] A4_Destellos` (0) | `prepend dial A 3` (0) |
| 178 | `prepend dial A 3` (0) | `js motor.js` (0) |
| 179 | `route 0 1 2 3 4 5 6 7` (3) | `prepend set` (0) |
| 180 | `prepend set` (0) | `[live.dial] A4_Destellos` (0) |
| 181 | `[live.dial] A5_Mecer` (0) | `prepend dial A 4` (0) |
| 182 | `prepend dial A 4` (0) | `js motor.js` (0) |
| 183 | `route 0 1 2 3 4 5 6 7` (4) | `prepend set` (0) |
| 184 | `prepend set` (0) | `[live.dial] A5_Mecer` (0) |
| 185 | `[live.dial] A6_Eco` (0) | `prepend dial A 5` (0) |
| 186 | `prepend dial A 5` (0) | `js motor.js` (0) |
| 187 | `route 0 1 2 3 4 5 6 7` (5) | `prepend set` (0) |
| 188 | `prepend set` (0) | `[live.dial] A6_Eco` (0) |
| 189 | `[live.dial] A7_Paleta` (0) | `prepend dial A 6` (0) |
| 190 | `prepend dial A 6` (0) | `js motor.js` (0) |
| 191 | `route 0 1 2 3 4 5 6 7` (6) | `prepend set` (0) |
| 192 | `prepend set` (0) | `[live.dial] A7_Paleta` (0) |
| 193 | `[live.dial] A8_Master` (0) | `prepend dial A 7` (0) |
| 194 | `prepend dial A 7` (0) | `js motor.js` (0) |
| 195 | `route 0 1 2 3 4 5 6 7` (7) | `prepend set` (0) |
| 196 | `prepend set` (0) | `[live.dial] A8_Master` (0) |
| 197 | `[button]` (0) | `prepend uipad B 0` (0) |
| 198 | `prepend uipad B 0` (0) | `js motor.js` (0) |
| 199 | `route 0 1 2 3 4 5 6 7` (0) | `[toggle]` (0) |
| 200 | `[button]` (0) | `prepend uipad B 1` (0) |
| 201 | `prepend uipad B 1` (0) | `js motor.js` (0) |
| 202 | `route 0 1 2 3 4 5 6 7` (1) | `[toggle]` (0) |
| 203 | `[button]` (0) | `prepend uipad B 2` (0) |
| 204 | `prepend uipad B 2` (0) | `js motor.js` (0) |
| 205 | `route 0 1 2 3 4 5 6 7` (2) | `[toggle]` (0) |
| 206 | `[button]` (0) | `prepend uipad B 3` (0) |
| 207 | `prepend uipad B 3` (0) | `js motor.js` (0) |
| 208 | `route 0 1 2 3 4 5 6 7` (3) | `[toggle]` (0) |
| 209 | `[button]` (0) | `prepend uipad B 4` (0) |
| 210 | `prepend uipad B 4` (0) | `js motor.js` (0) |
| 211 | `route 0 1 2 3 4 5 6 7` (4) | `[toggle]` (0) |
| 212 | `[button]` (0) | `prepend uipad B 5` (0) |
| 213 | `prepend uipad B 5` (0) | `js motor.js` (0) |
| 214 | `route 0 1 2 3 4 5 6 7` (5) | `[toggle]` (0) |
| 215 | `[button]` (0) | `prepend uipad B 6` (0) |
| 216 | `prepend uipad B 6` (0) | `js motor.js` (0) |
| 217 | `route 0 1 2 3 4 5 6 7` (6) | `[toggle]` (0) |
| 218 | `[button]` (0) | `prepend uipad B 7` (0) |
| 219 | `prepend uipad B 7` (0) | `js motor.js` (0) |
| 220 | `route 0 1 2 3 4 5 6 7` (7) | `[toggle]` (0) |
| 221 | `[live.dial] B1_Virar` (0) | `prepend dial B 0` (0) |
| 222 | `prepend dial B 0` (0) | `js motor.js` (0) |
| 223 | `route 0 1 2 3 4 5 6 7` (0) | `prepend set` (0) |
| 224 | `prepend set` (0) | `[live.dial] B1_Virar` (0) |
| 225 | `[live.dial] B2_Separar` (0) | `prepend dial B 1` (0) |
| 226 | `prepend dial B 1` (0) | `js motor.js` (0) |
| 227 | `route 0 1 2 3 4 5 6 7` (1) | `prepend set` (0) |
| 228 | `prepend set` (0) | `[live.dial] B2_Separar` (0) |
| 229 | `[live.dial] B3_FigH` (0) | `prepend dial B 2` (0) |
| 230 | `prepend dial B 2` (0) | `js motor.js` (0) |
| 231 | `route 0 1 2 3 4 5 6 7` (2) | `prepend set` (0) |
| 232 | `prepend set` (0) | `[live.dial] B3_FigH` (0) |
| 233 | `[live.dial] B4_FigV` (0) | `prepend dial B 3` (0) |
| 234 | `prepend dial B 3` (0) | `js motor.js` (0) |
| 235 | `route 0 1 2 3 4 5 6 7` (3) | `prepend set` (0) |
| 236 | `prepend set` (0) | `[live.dial] B4_FigV` (0) |
| 237 | `[live.dial] B5_Viaje` (0) | `prepend dial B 4` (0) |
| 238 | `prepend dial B 4` (0) | `js motor.js` (0) |
| 239 | `route 0 1 2 3 4 5 6 7` (4) | `prepend set` (0) |
| 240 | `prepend set` (0) | `[live.dial] B5_Viaje` (0) |
| 241 | `[live.dial] B6_Ajuste1` (0) | `prepend dial B 5` (0) |
| 242 | `prepend dial B 5` (0) | `js motor.js` (0) |
| 243 | `route 0 1 2 3 4 5 6 7` (5) | `prepend set` (0) |
| 244 | `prepend set` (0) | `[live.dial] B6_Ajuste1` (0) |
| 245 | `[live.dial] B7_Ajuste2` (0) | `prepend dial B 6` (0) |
| 246 | `prepend dial B 6` (0) | `js motor.js` (0) |
| 247 | `route 0 1 2 3 4 5 6 7` (6) | `prepend set` (0) |
| 248 | `prepend set` (0) | `[live.dial] B7_Ajuste2` (0) |
| 249 | `[live.dial] B8_Master` (0) | `prepend dial B 7` (0) |
| 250 | `prepend dial B 7` (0) | `js motor.js` (0) |
| 251 | `route 0 1 2 3 4 5 6 7` (7) | `prepend set` (0) |
| 252 | `prepend set` (0) | `[live.dial] B8_Master` (0) |
| 253 | `route dialA dialB ledA ledB titulo guion banco panelA panelB efectos paleta swatch beat status menu cortauto entauto previa foco tomar lados logocapa grid` (14) | `[umenu]` (0) |
| 254 | `[umenu]` (0) | `prepend cancion` (0) |
| 255 | `prepend cancion` (0) | `js motor.js` (0) |
| 256 | `[toggle]` (0) | `prepend cortauto` (0) |
| 257 | `prepend cortauto` (0) | `js motor.js` (0) |
| 258 | `route dialA dialB ledA ledB titulo guion banco panelA panelB efectos paleta swatch beat status menu cortauto entauto previa foco tomar lados logocapa grid` (15) | `prepend set` (0) |
| 259 | `prepend set` (0) | `[toggle]` (0) |
| 260 | `[msg] cortinilla` (0) | `js motor.js` (0) |
| 261 | `[toggle]` (0) | `prepend entauto` (0) |
| 262 | `prepend entauto` (0) | `js motor.js` (0) |
| 263 | `route dialA dialB ledA ledB titulo guion banco panelA panelB efectos paleta swatch beat status menu cortauto entauto previa foco tomar lados logocapa grid` (16) | `prepend set` (0) |
| 264 | `prepend set` (0) | `[toggle]` (0) |
| 265 | `[msg] previa` (0) | `js motor.js` (0) |
| 266 | `route dialA dialB ledA ledB titulo guion banco panelA panelB efectos paleta swatch beat status menu cortauto entauto previa foco tomar lados logocapa grid` (17) | `prepend set` (0) |
| 267 | `prepend set` (0) | `[toggle]` (0) |
| 268 | `[toggle]` (0) | `prepend lados` (0) |
| 269 | `prepend lados` (0) | `js motor.js` (0) |
| 270 | `route dialA dialB ledA ledB titulo guion banco panelA panelB efectos paleta swatch beat status menu cortauto entauto previa foco tomar lados logocapa grid` (20) | `prepend set` (0) |
| 271 | `prepend set` (0) | `[toggle]` (0) |
| 272 | `[toggle]` (0) | `prepend tomar` (0) |
| 273 | `prepend tomar` (0) | `js motor.js` (0) |
| 274 | `route dialA dialB ledA ledB titulo guion banco panelA panelB efectos paleta swatch beat status menu cortauto entauto previa foco tomar lados logocapa grid` (19) | `prepend set` (0) |
| 275 | `prepend set` (0) | `[toggle]` (0) |
| 276 | `key` (0) | `prepend key` (0) |
| 277 | `prepend key` (0) | `js motor.js` (0) |
| 278 | `notein` (0) | `pack 0 0 0` (0) |
| 279 | `notein` (1) | `pack 0 0 0` (1) |
| 280 | `notein` (2) | `pack 0 0 0` (2) |
| 281 | `pack 0 0 0` (0) | `prepend note` (0) |
| 282 | `prepend note` (0) | `js motor.js` (0) |
| 283 | `ctlin` (0) | `pack 0 0 0` (0) |
| 284 | `ctlin` (1) | `pack 0 0 0` (1) |
| 285 | `ctlin` (2) | `pack 0 0 0` (2) |
| 286 | `pack 0 0 0` (0) | `prepend cc` (0) |
| 287 | `prepend cc` (0) | `js motor.js` (0) |
| 288 | `loadbang` (0) | `[msg] -1` (0) |
| 289 | `[msg] -1` (0) | `midiinfo` (1) |
| 290 | `midiinfo` (0) | `[umenu]` (0) |
| 291 | `[umenu]` (1) | `notein` (0) |
| 292 | `[umenu]` (1) | `ctlin` (0) |
| 293 | `[msg] aprender` (0) | `js motor.js` (0) |
| 294 | `[msg] init` (0) | `js motor.js` (0) |
| 295 | `ctlin` (0) | `[number]` (0) |
| 296 | `ctlin` (1) | `[number]` (0) |
| 297 | `ctlin` (2) | `[number]` (0) |
| 298 | `notein` (0) | `[number]` (0) |
| 299 | `notein` (1) | `[number]` (0) |
| 300 | `notein` (2) | `[number]` (0) |
| 301 | `[toggle]` (0) | `prepend logocapa` (0) |
| 302 | `prepend logocapa` (0) | `js motor.js` (0) |
| 303 | `route dialA dialB ledA ledB titulo guion banco panelA panelB efectos paleta swatch beat status menu cortauto entauto previa foco tomar lados logocapa grid` (21) | `prepend set` (0) |
| 304 | `prepend set` (0) | `[toggle]` (0) |
| 305 | `udpreceive 9000` (0) | `js motor.js` (0) |
| 306 | `js motor.js` (27) | `udpsend 192.168.1.10 9100` (0) |
| 307 | `[msg] host 192.168.1.10` (0) | `udpsend 192.168.1.10 9100` (0) |
| 308 | `[toggle]` (0) | `prepend grid` (0) |
| 309 | `prepend grid` (0) | `js motor.js` (0) |
| 310 | `route dialA dialB ledA ledB titulo guion banco panelA panelB efectos paleta swatch beat status menu cortauto entauto previa foco tomar lados logocapa grid` (22) | `prepend set` (0) |
| 311 | `prepend set` (0) | `[toggle]` (0) |
