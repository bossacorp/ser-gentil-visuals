# Mapa de cables — Ser Gentil — motor de visuales v0.2

| # | Desde (outlet) | Hacia (inlet) |
|---|---|---|
| 1 | `loadbang` (0) | `deferlow` (0) |
| 2 | `deferlow` (0) | `[msg] init` (0) |
| 3 | `[msg] init` (0) | `js motor.js` (0) |
| 4 | `loadbang` (0) | `[msg] 1` (0) |
| 5 | `[msg] 1` (0) | `qmetro 16` (0) |
| 6 | `qmetro 16` (0) | `js motor.js` (0) |
| 7 | `jit.gl.node ser_gentil @name escena @capture 1 @erase_color 0 0 0 1` (0) | `jit.gl.slab ser_gentil @file fx_sergentil.jxs` (0) |
| 8 | `jit.gl.slab ser_gentil @file fx_sergentil.jxs` (0) | `jit.gl.videoplane ser_gentil @transform_reset 2 @depth_enable 0 @blend_enable 0 @layer 1` (0) |
| 9 | `js motor.js` (23) | `jit.gl.slab ser_gentil @file fx_sergentil.jxs` (0) |
| 10 | `js motor.js` (17) | `jit.world ser_gentil @enable 1 @dim 1920 1080 @fsmenubar 0 @erase_color 0 0 0 1 @output_texture 1` (0) |
| 11 | `[toggle]` (0) | `[msg] enable $1` (0) |
| 12 | `[msg] enable $1` (0) | `jit.world ser_gentil @enable 1 @dim 1920 1080 @fsmenubar 0 @erase_color 0 0 0 1 @output_texture 1` (0) |
| 13 | `loadbang` (0) | `[msg] set 1` (0) |
| 14 | `[msg] set 1` (0) | `[toggle]` (0) |
| 15 | `[toggle]` (0) | `[msg] fullscreen $1` (0) |
| 16 | `[msg] fullscreen $1` (0) | `jit.world ser_gentil @enable 1 @dim 1920 1080 @fsmenubar 0 @erase_color 0 0 0 1 @output_texture 1` (0) |
| 17 | `jit.world ser_gentil @enable 1 @dim 1920 1080 @fsmenubar 0 @erase_color 0 0 0 1 @output_texture 1` (0) | `[jit.fpsgui]` (0) |
| 18 | `[toggle]` (0) | `gate 1` (0) |
| 19 | `jit.world ser_gentil @enable 1 @dim 1920 1080 @fsmenubar 0 @erase_color 0 0 0 1 @output_texture 1` (0) | `gate 1` (1) |
| 20 | `gate 1` (0) | `[jit.pwindow]` (0) |
| 21 | `js motor.js` (0) | `route m v` (0) |
| 22 | `route m v` (0) | `jit.matrix 4 char 2048 2048` (0) |
| 23 | `route m v` (1) | `jit.gl.videoplane escena @layer 10 @blend_enable 1 @depth_enable 0 @transform_reset 1 @enable 0 @interp 1` (0) |
| 24 | `jit.matrix 4 char 2048 2048` (0) | `jit.gl.videoplane escena @layer 10 @blend_enable 1 @depth_enable 0 @transform_reset 1 @enable 0 @interp 1` (0) |
| 25 | `js motor.js` (1) | `route m v` (0) |
| 26 | `route m v` (0) | `jit.matrix 4 char 2048 2048` (0) |
| 27 | `route m v` (1) | `jit.gl.videoplane escena @layer 11 @blend_enable 1 @depth_enable 0 @transform_reset 1 @enable 0 @interp 1` (0) |
| 28 | `jit.matrix 4 char 2048 2048` (0) | `jit.gl.videoplane escena @layer 11 @blend_enable 1 @depth_enable 0 @transform_reset 1 @enable 0 @interp 1` (0) |
| 29 | `js motor.js` (2) | `route m v` (0) |
| 30 | `route m v` (0) | `jit.matrix 4 char 2048 2048` (0) |
| 31 | `route m v` (1) | `jit.gl.videoplane escena @layer 12 @blend_enable 1 @depth_enable 0 @transform_reset 1 @enable 0 @interp 1` (0) |
| 32 | `jit.matrix 4 char 2048 2048` (0) | `jit.gl.videoplane escena @layer 12 @blend_enable 1 @depth_enable 0 @transform_reset 1 @enable 0 @interp 1` (0) |
| 33 | `js motor.js` (3) | `route m v` (0) |
| 34 | `route m v` (0) | `jit.matrix 4 char 2048 2048` (0) |
| 35 | `route m v` (1) | `jit.gl.videoplane escena @layer 13 @blend_enable 1 @depth_enable 0 @transform_reset 1 @enable 0 @interp 1` (0) |
| 36 | `jit.matrix 4 char 2048 2048` (0) | `jit.gl.videoplane escena @layer 13 @blend_enable 1 @depth_enable 0 @transform_reset 1 @enable 0 @interp 1` (0) |
| 37 | `js motor.js` (4) | `route m v` (0) |
| 38 | `route m v` (0) | `jit.matrix 4 char 2048 2048` (0) |
| 39 | `route m v` (1) | `jit.gl.videoplane escena @layer 14 @blend_enable 1 @depth_enable 0 @transform_reset 1 @enable 0 @interp 1` (0) |
| 40 | `jit.matrix 4 char 2048 2048` (0) | `jit.gl.videoplane escena @layer 14 @blend_enable 1 @depth_enable 0 @transform_reset 1 @enable 0 @interp 1` (0) |
| 41 | `js motor.js` (5) | `route m v` (0) |
| 42 | `route m v` (0) | `jit.matrix 4 char 2048 2048` (0) |
| 43 | `route m v` (1) | `jit.gl.videoplane escena @layer 15 @blend_enable 1 @depth_enable 0 @transform_reset 1 @enable 0 @interp 1` (0) |
| 44 | `jit.matrix 4 char 2048 2048` (0) | `jit.gl.videoplane escena @layer 15 @blend_enable 1 @depth_enable 0 @transform_reset 1 @enable 0 @interp 1` (0) |
| 45 | `js motor.js` (6) | `route m v` (0) |
| 46 | `route m v` (0) | `jit.matrix 4 char 2048 2048` (0) |
| 47 | `route m v` (1) | `jit.gl.videoplane escena @layer 16 @blend_enable 1 @depth_enable 0 @transform_reset 1 @enable 0 @interp 1` (0) |
| 48 | `jit.matrix 4 char 2048 2048` (0) | `jit.gl.videoplane escena @layer 16 @blend_enable 1 @depth_enable 0 @transform_reset 1 @enable 0 @interp 1` (0) |
| 49 | `js motor.js` (7) | `route m v` (0) |
| 50 | `route m v` (0) | `jit.matrix 4 char 2048 2048` (0) |
| 51 | `route m v` (1) | `jit.gl.videoplane escena @layer 17 @blend_enable 1 @depth_enable 0 @transform_reset 1 @enable 0 @interp 1` (0) |
| 52 | `jit.matrix 4 char 2048 2048` (0) | `jit.gl.videoplane escena @layer 17 @blend_enable 1 @depth_enable 0 @transform_reset 1 @enable 0 @interp 1` (0) |
| 53 | `js motor.js` (8) | `route m v` (0) |
| 54 | `route m v` (0) | `jit.matrix 4 char 2048 2048` (0) |
| 55 | `route m v` (1) | `jit.gl.videoplane escena @layer 20 @blend_enable 1 @depth_enable 0 @transform_reset 1 @enable 0 @interp 1` (0) |
| 56 | `jit.matrix 4 char 2048 2048` (0) | `jit.gl.videoplane escena @layer 20 @blend_enable 1 @depth_enable 0 @transform_reset 1 @enable 0 @interp 1` (0) |
| 57 | `js motor.js` (9) | `route m v` (0) |
| 58 | `route m v` (0) | `jit.matrix 4 char 2048 2048` (0) |
| 59 | `route m v` (1) | `jit.gl.videoplane escena @layer 21 @blend_enable 1 @depth_enable 0 @transform_reset 1 @enable 0 @interp 1` (0) |
| 60 | `jit.matrix 4 char 2048 2048` (0) | `jit.gl.videoplane escena @layer 21 @blend_enable 1 @depth_enable 0 @transform_reset 1 @enable 0 @interp 1` (0) |
| 61 | `js motor.js` (10) | `route m v` (0) |
| 62 | `route m v` (0) | `jit.matrix 4 char 2048 2048` (0) |
| 63 | `route m v` (1) | `jit.gl.videoplane escena @layer 22 @blend_enable 1 @depth_enable 0 @transform_reset 1 @enable 0 @interp 1` (0) |
| 64 | `jit.matrix 4 char 2048 2048` (0) | `jit.gl.videoplane escena @layer 22 @blend_enable 1 @depth_enable 0 @transform_reset 1 @enable 0 @interp 1` (0) |
| 65 | `js motor.js` (11) | `route m v` (0) |
| 66 | `route m v` (0) | `jit.matrix 4 char 2048 2048` (0) |
| 67 | `route m v` (1) | `jit.gl.videoplane escena @layer 23 @blend_enable 1 @depth_enable 0 @transform_reset 1 @enable 0 @interp 1` (0) |
| 68 | `jit.matrix 4 char 2048 2048` (0) | `jit.gl.videoplane escena @layer 23 @blend_enable 1 @depth_enable 0 @transform_reset 1 @enable 0 @interp 1` (0) |
| 69 | `js motor.js` (12) | `route m v` (0) |
| 70 | `route m v` (0) | `jit.matrix 4 char 2048 2048` (0) |
| 71 | `route m v` (1) | `jit.gl.videoplane escena @layer 24 @blend_enable 1 @depth_enable 0 @transform_reset 1 @enable 0 @interp 1` (0) |
| 72 | `jit.matrix 4 char 2048 2048` (0) | `jit.gl.videoplane escena @layer 24 @blend_enable 1 @depth_enable 0 @transform_reset 1 @enable 0 @interp 1` (0) |
| 73 | `jit.world ser_gentil @enable 1 @dim 1920 1080 @fsmenubar 0 @erase_color 0 0 0 1 @output_texture 1` (0) | `jit.gl.videoplane escena @layer 40 @blend_enable 1 @depth_enable 0 @transform_reset 1 @enable 0 @interp 1 @color 1 1 1 0` (0) |
| 74 | `js motor.js` (13) | `jit.gl.videoplane escena @layer 40 @blend_enable 1 @depth_enable 0 @transform_reset 1 @enable 0 @interp 1 @color 1 1 1 0` (0) |
| 75 | `js motor.js` (18) | `jit.gl.gridshape escena @shape plane @layer 50 @blend_enable 1 @depth_enable 0 @lighting_enable 0 @transform_reset 1 @color 0 0 0 1 @scale 2 2 1` (0) |
| 76 | `js motor.js` (19) | `jit.gl.gridshape escena @shape plane @layer 50 @blend_enable 1 @depth_enable 0 @lighting_enable 0 @transform_reset 1 @color 0 0 0 1 @scale 2 2 1` (0) |
| 77 | `js motor.js` (22) | `jit.gl.gridshape escena @shape plane @layer 55 @blend_enable 1 @depth_enable 0 @lighting_enable 0 @transform_reset 1 @color 0 0 0 0 @scale 3 3 1 @enable 0` (0) |
| 78 | `js motor.js` (20) | `route m v` (0) |
| 79 | `route m v` (0) | `jit.matrix 4 char 1046 770` (0) |
| 80 | `route m v` (1) | `jit.gl.videoplane escena @layer 56 @blend_enable 1 @depth_enable 0 @transform_reset 1 @enable 0 @interp 1` (0) |
| 81 | `jit.matrix 4 char 1046 770` (0) | `jit.gl.videoplane escena @layer 56 @blend_enable 1 @depth_enable 0 @transform_reset 1 @enable 0 @interp 1` (0) |
| 82 | `js motor.js` (21) | `route m v` (0) |
| 83 | `route m v` (0) | `jit.matrix 4 char 1046 770` (0) |
| 84 | `route m v` (1) | `jit.gl.videoplane escena @layer 57 @blend_enable 1 @depth_enable 0 @transform_reset 1 @enable 0 @interp 1` (0) |
| 85 | `jit.matrix 4 char 1046 770` (0) | `jit.gl.videoplane escena @layer 57 @blend_enable 1 @depth_enable 0 @transform_reset 1 @enable 0 @interp 1` (0) |
| 86 | `js motor.js` (14) | `jit.gl.gridshape ser_gentil @shape plane @layer 60 @blend_enable 1 @depth_enable 0 @lighting_enable 0 @transform_reset 1 @color 1 1 1 0 @scale 3 3 1` (0) |
| 87 | `js motor.js` (15) | `jit.gl.gridshape ser_gentil @shape plane @layer 70 @blend_enable 1 @depth_enable 0 @lighting_enable 0 @transform_reset 1 @color 0 0 0 1 @scale 3 3 1` (0) |
| 88 | `js motor.js` (16) | `route dialA dialB ledA ledB titulo guion banco panelA panelB efectos paleta swatch beat status menu cortauto` (0) |
| 89 | `route dialA dialB ledA ledB titulo guion banco panelA panelB efectos paleta swatch beat status menu cortauto` (4) | `prepend set` (0) |
| 90 | `prepend set` (0) | `[comentario] —` (0) |
| 91 | `route dialA dialB ledA ledB titulo guion banco panelA panelB efectos paleta swatch beat status menu cortauto` (5) | `prepend set` (0) |
| 92 | `prepend set` (0) | `[comentario] ` (0) |
| 93 | `route dialA dialB ledA ledB titulo guion banco panelA panelB efectos paleta swatch beat status menu cortauto` (6) | `prepend set` (0) |
| 94 | `prepend set` (0) | `[comentario] BANCO A · ESCENA` (0) |
| 95 | `route dialA dialB ledA ledB titulo guion banco panelA panelB efectos paleta swatch beat status menu cortauto` (12) | `prepend bgcolor` (0) |
| 96 | `prepend bgcolor` (0) | `[panel]` (0) |
| 97 | `route dialA dialB ledA ledB titulo guion banco panelA panelB efectos paleta swatch beat status menu cortauto` (9) | `prepend set` (0) |
| 98 | `prepend set` (0) | `[comentario] sin efectos` (0) |
| 99 | `route dialA dialB ledA ledB titulo guion banco panelA panelB efectos paleta swatch beat status menu cortauto` (10) | `prepend set` (0) |
| 100 | `prepend set` (0) | `[comentario] —` (0) |
| 101 | `route dialA dialB ledA ledB titulo guion banco panelA panelB efectos paleta swatch beat status menu cortauto` (11) | `route 0 1 2 3 4` (0) |
| 102 | `route 0 1 2 3 4` (0) | `prepend bgcolor` (0) |
| 103 | `prepend bgcolor` (0) | `[panel]` (0) |
| 104 | `route 0 1 2 3 4` (1) | `prepend bgcolor` (0) |
| 105 | `prepend bgcolor` (0) | `[panel]` (0) |
| 106 | `route 0 1 2 3 4` (2) | `prepend bgcolor` (0) |
| 107 | `prepend bgcolor` (0) | `[panel]` (0) |
| 108 | `route 0 1 2 3 4` (3) | `prepend bgcolor` (0) |
| 109 | `prepend bgcolor` (0) | `[panel]` (0) |
| 110 | `route 0 1 2 3 4` (4) | `prepend bgcolor` (0) |
| 111 | `prepend bgcolor` (0) | `[panel]` (0) |
| 112 | `route dialA dialB ledA ledB titulo guion banco panelA panelB efectos paleta swatch beat status menu cortauto` (13) | `prepend set` (0) |
| 113 | `prepend set` (0) | `[msg] ` (0) |
| 114 | `route dialA dialB ledA ledB titulo guion banco panelA panelB efectos paleta swatch beat status menu cortauto` (7) | `prepend bgcolor` (0) |
| 115 | `prepend bgcolor` (0) | `[panel]` (0) |
| 116 | `route dialA dialB ledA ledB titulo guion banco panelA panelB efectos paleta swatch beat status menu cortauto` (8) | `prepend bgcolor` (0) |
| 117 | `prepend bgcolor` (0) | `[panel]` (0) |
| 118 | `route dialA dialB ledA ledB titulo guion banco panelA panelB efectos paleta swatch beat status menu cortauto` (0) | `route 0 1 2 3 4 5 6 7` (0) |
| 119 | `route dialA dialB ledA ledB titulo guion banco panelA panelB efectos paleta swatch beat status menu cortauto` (1) | `route 0 1 2 3 4 5 6 7` (0) |
| 120 | `route dialA dialB ledA ledB titulo guion banco panelA panelB efectos paleta swatch beat status menu cortauto` (2) | `route 0 1 2 3 4 5 6 7` (0) |
| 121 | `route dialA dialB ledA ledB titulo guion banco panelA panelB efectos paleta swatch beat status menu cortauto` (3) | `route 0 1 2 3 4 5 6 7` (0) |
| 122 | `[button]` (0) | `prepend uipad A 0` (0) |
| 123 | `prepend uipad A 0` (0) | `js motor.js` (0) |
| 124 | `route 0 1 2 3 4 5 6 7` (0) | `[toggle]` (0) |
| 125 | `[button]` (0) | `prepend uipad A 1` (0) |
| 126 | `prepend uipad A 1` (0) | `js motor.js` (0) |
| 127 | `route 0 1 2 3 4 5 6 7` (1) | `[toggle]` (0) |
| 128 | `[button]` (0) | `prepend uipad A 2` (0) |
| 129 | `prepend uipad A 2` (0) | `js motor.js` (0) |
| 130 | `route 0 1 2 3 4 5 6 7` (2) | `[toggle]` (0) |
| 131 | `[button]` (0) | `prepend uipad A 3` (0) |
| 132 | `prepend uipad A 3` (0) | `js motor.js` (0) |
| 133 | `route 0 1 2 3 4 5 6 7` (3) | `[toggle]` (0) |
| 134 | `[button]` (0) | `prepend uipad A 4` (0) |
| 135 | `prepend uipad A 4` (0) | `js motor.js` (0) |
| 136 | `route 0 1 2 3 4 5 6 7` (4) | `[toggle]` (0) |
| 137 | `[button]` (0) | `prepend uipad A 5` (0) |
| 138 | `prepend uipad A 5` (0) | `js motor.js` (0) |
| 139 | `route 0 1 2 3 4 5 6 7` (5) | `[toggle]` (0) |
| 140 | `[button]` (0) | `prepend uipad A 6` (0) |
| 141 | `prepend uipad A 6` (0) | `js motor.js` (0) |
| 142 | `route 0 1 2 3 4 5 6 7` (6) | `[toggle]` (0) |
| 143 | `[button]` (0) | `prepend uipad A 7` (0) |
| 144 | `prepend uipad A 7` (0) | `js motor.js` (0) |
| 145 | `route 0 1 2 3 4 5 6 7` (7) | `[toggle]` (0) |
| 146 | `[live.dial] A1_Encuadre` (0) | `prepend dial A 0` (0) |
| 147 | `prepend dial A 0` (0) | `js motor.js` (0) |
| 148 | `route 0 1 2 3 4 5 6 7` (0) | `prepend set` (0) |
| 149 | `prepend set` (0) | `[live.dial] A1_Encuadre` (0) |
| 150 | `[live.dial] A2_Deriva` (0) | `prepend dial A 1` (0) |
| 151 | `prepend dial A 1` (0) | `js motor.js` (0) |
| 152 | `route 0 1 2 3 4 5 6 7` (1) | `prepend set` (0) |
| 153 | `prepend set` (0) | `[live.dial] A2_Deriva` (0) |
| 154 | `[live.dial] A3_Figuras` (0) | `prepend dial A 2` (0) |
| 155 | `prepend dial A 2` (0) | `js motor.js` (0) |
| 156 | `route 0 1 2 3 4 5 6 7` (2) | `prepend set` (0) |
| 157 | `prepend set` (0) | `[live.dial] A3_Figuras` (0) |
| 158 | `[live.dial] A4_Destellos` (0) | `prepend dial A 3` (0) |
| 159 | `prepend dial A 3` (0) | `js motor.js` (0) |
| 160 | `route 0 1 2 3 4 5 6 7` (3) | `prepend set` (0) |
| 161 | `prepend set` (0) | `[live.dial] A4_Destellos` (0) |
| 162 | `[live.dial] A5_Mecer` (0) | `prepend dial A 4` (0) |
| 163 | `prepend dial A 4` (0) | `js motor.js` (0) |
| 164 | `route 0 1 2 3 4 5 6 7` (4) | `prepend set` (0) |
| 165 | `prepend set` (0) | `[live.dial] A5_Mecer` (0) |
| 166 | `[live.dial] A6_Eco` (0) | `prepend dial A 5` (0) |
| 167 | `prepend dial A 5` (0) | `js motor.js` (0) |
| 168 | `route 0 1 2 3 4 5 6 7` (5) | `prepend set` (0) |
| 169 | `prepend set` (0) | `[live.dial] A6_Eco` (0) |
| 170 | `[live.dial] A7_Paleta` (0) | `prepend dial A 6` (0) |
| 171 | `prepend dial A 6` (0) | `js motor.js` (0) |
| 172 | `route 0 1 2 3 4 5 6 7` (6) | `prepend set` (0) |
| 173 | `prepend set` (0) | `[live.dial] A7_Paleta` (0) |
| 174 | `[live.dial] A8_Master` (0) | `prepend dial A 7` (0) |
| 175 | `prepend dial A 7` (0) | `js motor.js` (0) |
| 176 | `route 0 1 2 3 4 5 6 7` (7) | `prepend set` (0) |
| 177 | `prepend set` (0) | `[live.dial] A8_Master` (0) |
| 178 | `[button]` (0) | `prepend uipad B 0` (0) |
| 179 | `prepend uipad B 0` (0) | `js motor.js` (0) |
| 180 | `route 0 1 2 3 4 5 6 7` (0) | `[toggle]` (0) |
| 181 | `[button]` (0) | `prepend uipad B 1` (0) |
| 182 | `prepend uipad B 1` (0) | `js motor.js` (0) |
| 183 | `route 0 1 2 3 4 5 6 7` (1) | `[toggle]` (0) |
| 184 | `[button]` (0) | `prepend uipad B 2` (0) |
| 185 | `prepend uipad B 2` (0) | `js motor.js` (0) |
| 186 | `route 0 1 2 3 4 5 6 7` (2) | `[toggle]` (0) |
| 187 | `[button]` (0) | `prepend uipad B 3` (0) |
| 188 | `prepend uipad B 3` (0) | `js motor.js` (0) |
| 189 | `route 0 1 2 3 4 5 6 7` (3) | `[toggle]` (0) |
| 190 | `[button]` (0) | `prepend uipad B 4` (0) |
| 191 | `prepend uipad B 4` (0) | `js motor.js` (0) |
| 192 | `route 0 1 2 3 4 5 6 7` (4) | `[toggle]` (0) |
| 193 | `[button]` (0) | `prepend uipad B 5` (0) |
| 194 | `prepend uipad B 5` (0) | `js motor.js` (0) |
| 195 | `route 0 1 2 3 4 5 6 7` (5) | `[toggle]` (0) |
| 196 | `[button]` (0) | `prepend uipad B 6` (0) |
| 197 | `prepend uipad B 6` (0) | `js motor.js` (0) |
| 198 | `route 0 1 2 3 4 5 6 7` (6) | `[toggle]` (0) |
| 199 | `[button]` (0) | `prepend uipad B 7` (0) |
| 200 | `prepend uipad B 7` (0) | `js motor.js` (0) |
| 201 | `route 0 1 2 3 4 5 6 7` (7) | `[toggle]` (0) |
| 202 | `[live.dial] B1_Virar` (0) | `prepend dial B 0` (0) |
| 203 | `prepend dial B 0` (0) | `js motor.js` (0) |
| 204 | `route 0 1 2 3 4 5 6 7` (0) | `prepend set` (0) |
| 205 | `prepend set` (0) | `[live.dial] B1_Virar` (0) |
| 206 | `[live.dial] B2_Separar` (0) | `prepend dial B 1` (0) |
| 207 | `prepend dial B 1` (0) | `js motor.js` (0) |
| 208 | `route 0 1 2 3 4 5 6 7` (1) | `prepend set` (0) |
| 209 | `prepend set` (0) | `[live.dial] B2_Separar` (0) |
| 210 | `[live.dial] B3_FigH` (0) | `prepend dial B 2` (0) |
| 211 | `prepend dial B 2` (0) | `js motor.js` (0) |
| 212 | `route 0 1 2 3 4 5 6 7` (2) | `prepend set` (0) |
| 213 | `prepend set` (0) | `[live.dial] B3_FigH` (0) |
| 214 | `[live.dial] B4_FigV` (0) | `prepend dial B 3` (0) |
| 215 | `prepend dial B 3` (0) | `js motor.js` (0) |
| 216 | `route 0 1 2 3 4 5 6 7` (3) | `prepend set` (0) |
| 217 | `prepend set` (0) | `[live.dial] B4_FigV` (0) |
| 218 | `[live.dial] B5_Viaje` (0) | `prepend dial B 4` (0) |
| 219 | `prepend dial B 4` (0) | `js motor.js` (0) |
| 220 | `route 0 1 2 3 4 5 6 7` (4) | `prepend set` (0) |
| 221 | `prepend set` (0) | `[live.dial] B5_Viaje` (0) |
| 222 | `[live.dial] B6_Velocidad` (0) | `prepend dial B 5` (0) |
| 223 | `prepend dial B 5` (0) | `js motor.js` (0) |
| 224 | `route 0 1 2 3 4 5 6 7` (5) | `prepend set` (0) |
| 225 | `prepend set` (0) | `[live.dial] B6_Velocidad` (0) |
| 226 | `[live.dial] B7_Tono` (0) | `prepend dial B 6` (0) |
| 227 | `prepend dial B 6` (0) | `js motor.js` (0) |
| 228 | `route 0 1 2 3 4 5 6 7` (6) | `prepend set` (0) |
| 229 | `prepend set` (0) | `[live.dial] B7_Tono` (0) |
| 230 | `[live.dial] B8_Master` (0) | `prepend dial B 7` (0) |
| 231 | `prepend dial B 7` (0) | `js motor.js` (0) |
| 232 | `route 0 1 2 3 4 5 6 7` (7) | `prepend set` (0) |
| 233 | `prepend set` (0) | `[live.dial] B8_Master` (0) |
| 234 | `route dialA dialB ledA ledB titulo guion banco panelA panelB efectos paleta swatch beat status menu cortauto` (14) | `[umenu]` (0) |
| 235 | `[umenu]` (0) | `prepend cancion` (0) |
| 236 | `prepend cancion` (0) | `js motor.js` (0) |
| 237 | `[toggle]` (0) | `prepend cortauto` (0) |
| 238 | `prepend cortauto` (0) | `js motor.js` (0) |
| 239 | `route dialA dialB ledA ledB titulo guion banco panelA panelB efectos paleta swatch beat status menu cortauto` (15) | `prepend set` (0) |
| 240 | `prepend set` (0) | `[toggle]` (0) |
| 241 | `[msg] cortinilla` (0) | `js motor.js` (0) |
| 242 | `key` (0) | `prepend key` (0) |
| 243 | `prepend key` (0) | `js motor.js` (0) |
| 244 | `notein` (0) | `pack 0 0 0` (0) |
| 245 | `notein` (1) | `pack 0 0 0` (1) |
| 246 | `notein` (2) | `pack 0 0 0` (2) |
| 247 | `pack 0 0 0` (0) | `prepend note` (0) |
| 248 | `prepend note` (0) | `js motor.js` (0) |
| 249 | `ctlin` (0) | `pack 0 0 0` (0) |
| 250 | `ctlin` (1) | `pack 0 0 0` (1) |
| 251 | `ctlin` (2) | `pack 0 0 0` (2) |
| 252 | `pack 0 0 0` (0) | `prepend cc` (0) |
| 253 | `prepend cc` (0) | `js motor.js` (0) |
| 254 | `loadbang` (0) | `[msg] -1` (0) |
| 255 | `[msg] -1` (0) | `midiinfo` (1) |
| 256 | `midiinfo` (0) | `[umenu]` (0) |
| 257 | `[umenu]` (1) | `notein` (0) |
| 258 | `[umenu]` (1) | `ctlin` (0) |
| 259 | `[msg] aprender` (0) | `js motor.js` (0) |
| 260 | `[msg] init` (0) | `js motor.js` (0) |
| 261 | `ctlin` (0) | `[number]` (0) |
| 262 | `ctlin` (1) | `[number]` (0) |
| 263 | `ctlin` (2) | `[number]` (0) |
| 264 | `notein` (0) | `[number]` (0) |
| 265 | `notein` (1) | `[number]` (0) |
| 266 | `notein` (2) | `[number]` (0) |
