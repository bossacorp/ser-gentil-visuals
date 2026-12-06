# Mapa de cables — Ser Gentil — motor de visuales v0.3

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
| 86 | `js motor.js` (24) | `route m v` (0) |
| 87 | `route m v` (0) | `jit.movie @output_texture 1 @drawto ser_gentil @autostart 0 @loop 0 @vol 0` (0) |
| 88 | `route m v` (1) | `jit.gl.videoplane escena @layer 30 @blend_enable 1 @depth_enable 0 @transform_reset 1 @enable 0 @interp 1` (0) |
| 89 | `jit.movie @output_texture 1 @drawto ser_gentil @autostart 0 @loop 0 @vol 0` (0) | `jit.gl.videoplane escena @layer 30 @blend_enable 1 @depth_enable 0 @transform_reset 1 @enable 0 @interp 1` (0) |
| 90 | `qmetro 16` (0) | `jit.movie @output_texture 1 @drawto ser_gentil @autostart 0 @loop 0 @vol 0` (0) |
| 91 | `js motor.js` (25) | `route m v` (0) |
| 92 | `route m v` (0) | `jit.movie @output_texture 1 @drawto ser_gentil @autostart 0 @loop 0 @vol 0` (0) |
| 93 | `route m v` (1) | `jit.gl.videoplane escena @layer 31 @blend_enable 1 @depth_enable 0 @transform_reset 1 @enable 0 @interp 1` (0) |
| 94 | `jit.movie @output_texture 1 @drawto ser_gentil @autostart 0 @loop 0 @vol 0` (0) | `jit.gl.videoplane escena @layer 31 @blend_enable 1 @depth_enable 0 @transform_reset 1 @enable 0 @interp 1` (0) |
| 95 | `qmetro 16` (0) | `jit.movie @output_texture 1 @drawto ser_gentil @autostart 0 @loop 0 @vol 0` (0) |
| 96 | `js motor.js` (26) | `route m v` (0) |
| 97 | `route m v` (0) | `jit.movie @output_texture 1 @drawto ser_gentil @autostart 0 @loop 0 @vol 0` (0) |
| 98 | `route m v` (1) | `jit.gl.videoplane escena @layer 58 @blend_enable 1 @depth_enable 0 @transform_reset 1 @enable 0 @interp 1` (0) |
| 99 | `jit.movie @output_texture 1 @drawto ser_gentil @autostart 0 @loop 0 @vol 0` (0) | `jit.gl.videoplane escena @layer 58 @blend_enable 1 @depth_enable 0 @transform_reset 1 @enable 0 @interp 1` (0) |
| 100 | `qmetro 16` (0) | `jit.movie @output_texture 1 @drawto ser_gentil @autostart 0 @loop 0 @vol 0` (0) |
| 101 | `js motor.js` (14) | `jit.gl.gridshape ser_gentil @shape plane @layer 60 @blend_enable 1 @depth_enable 0 @lighting_enable 0 @transform_reset 1 @color 1 1 1 0 @scale 3 3 1` (0) |
| 102 | `js motor.js` (15) | `jit.gl.gridshape ser_gentil @shape plane @layer 70 @blend_enable 1 @depth_enable 0 @lighting_enable 0 @transform_reset 1 @color 0 0 0 1 @scale 3 3 1` (0) |
| 103 | `js motor.js` (16) | `route dialA dialB ledA ledB titulo guion banco panelA panelB efectos paleta swatch beat status menu cortauto entauto previa` (0) |
| 104 | `route dialA dialB ledA ledB titulo guion banco panelA panelB efectos paleta swatch beat status menu cortauto entauto previa` (4) | `prepend set` (0) |
| 105 | `prepend set` (0) | `[comentario] —` (0) |
| 106 | `route dialA dialB ledA ledB titulo guion banco panelA panelB efectos paleta swatch beat status menu cortauto entauto previa` (5) | `prepend set` (0) |
| 107 | `prepend set` (0) | `[comentario] ` (0) |
| 108 | `route dialA dialB ledA ledB titulo guion banco panelA panelB efectos paleta swatch beat status menu cortauto entauto previa` (6) | `prepend set` (0) |
| 109 | `prepend set` (0) | `[comentario] BANCO A · ESCENA` (0) |
| 110 | `route dialA dialB ledA ledB titulo guion banco panelA panelB efectos paleta swatch beat status menu cortauto entauto previa` (12) | `prepend bgcolor` (0) |
| 111 | `prepend bgcolor` (0) | `[panel]` (0) |
| 112 | `route dialA dialB ledA ledB titulo guion banco panelA panelB efectos paleta swatch beat status menu cortauto entauto previa` (9) | `prepend set` (0) |
| 113 | `prepend set` (0) | `[comentario] sin efectos` (0) |
| 114 | `route dialA dialB ledA ledB titulo guion banco panelA panelB efectos paleta swatch beat status menu cortauto entauto previa` (10) | `prepend set` (0) |
| 115 | `prepend set` (0) | `[comentario] —` (0) |
| 116 | `route dialA dialB ledA ledB titulo guion banco panelA panelB efectos paleta swatch beat status menu cortauto entauto previa` (11) | `route 0 1 2 3 4` (0) |
| 117 | `route 0 1 2 3 4` (0) | `prepend bgcolor` (0) |
| 118 | `prepend bgcolor` (0) | `[panel]` (0) |
| 119 | `route 0 1 2 3 4` (1) | `prepend bgcolor` (0) |
| 120 | `prepend bgcolor` (0) | `[panel]` (0) |
| 121 | `route 0 1 2 3 4` (2) | `prepend bgcolor` (0) |
| 122 | `prepend bgcolor` (0) | `[panel]` (0) |
| 123 | `route 0 1 2 3 4` (3) | `prepend bgcolor` (0) |
| 124 | `prepend bgcolor` (0) | `[panel]` (0) |
| 125 | `route 0 1 2 3 4` (4) | `prepend bgcolor` (0) |
| 126 | `prepend bgcolor` (0) | `[panel]` (0) |
| 127 | `route dialA dialB ledA ledB titulo guion banco panelA panelB efectos paleta swatch beat status menu cortauto entauto previa` (13) | `prepend set` (0) |
| 128 | `prepend set` (0) | `[msg] ` (0) |
| 129 | `route dialA dialB ledA ledB titulo guion banco panelA panelB efectos paleta swatch beat status menu cortauto entauto previa` (7) | `prepend bgcolor` (0) |
| 130 | `prepend bgcolor` (0) | `[panel]` (0) |
| 131 | `route dialA dialB ledA ledB titulo guion banco panelA panelB efectos paleta swatch beat status menu cortauto entauto previa` (8) | `prepend bgcolor` (0) |
| 132 | `prepend bgcolor` (0) | `[panel]` (0) |
| 133 | `route dialA dialB ledA ledB titulo guion banco panelA panelB efectos paleta swatch beat status menu cortauto entauto previa` (0) | `route 0 1 2 3 4 5 6 7` (0) |
| 134 | `route dialA dialB ledA ledB titulo guion banco panelA panelB efectos paleta swatch beat status menu cortauto entauto previa` (1) | `route 0 1 2 3 4 5 6 7` (0) |
| 135 | `route dialA dialB ledA ledB titulo guion banco panelA panelB efectos paleta swatch beat status menu cortauto entauto previa` (2) | `route 0 1 2 3 4 5 6 7` (0) |
| 136 | `route dialA dialB ledA ledB titulo guion banco panelA panelB efectos paleta swatch beat status menu cortauto entauto previa` (3) | `route 0 1 2 3 4 5 6 7` (0) |
| 137 | `[button]` (0) | `prepend uipad A 0` (0) |
| 138 | `prepend uipad A 0` (0) | `js motor.js` (0) |
| 139 | `route 0 1 2 3 4 5 6 7` (0) | `[toggle]` (0) |
| 140 | `[button]` (0) | `prepend uipad A 1` (0) |
| 141 | `prepend uipad A 1` (0) | `js motor.js` (0) |
| 142 | `route 0 1 2 3 4 5 6 7` (1) | `[toggle]` (0) |
| 143 | `[button]` (0) | `prepend uipad A 2` (0) |
| 144 | `prepend uipad A 2` (0) | `js motor.js` (0) |
| 145 | `route 0 1 2 3 4 5 6 7` (2) | `[toggle]` (0) |
| 146 | `[button]` (0) | `prepend uipad A 3` (0) |
| 147 | `prepend uipad A 3` (0) | `js motor.js` (0) |
| 148 | `route 0 1 2 3 4 5 6 7` (3) | `[toggle]` (0) |
| 149 | `[button]` (0) | `prepend uipad A 4` (0) |
| 150 | `prepend uipad A 4` (0) | `js motor.js` (0) |
| 151 | `route 0 1 2 3 4 5 6 7` (4) | `[toggle]` (0) |
| 152 | `[button]` (0) | `prepend uipad A 5` (0) |
| 153 | `prepend uipad A 5` (0) | `js motor.js` (0) |
| 154 | `route 0 1 2 3 4 5 6 7` (5) | `[toggle]` (0) |
| 155 | `[button]` (0) | `prepend uipad A 6` (0) |
| 156 | `prepend uipad A 6` (0) | `js motor.js` (0) |
| 157 | `route 0 1 2 3 4 5 6 7` (6) | `[toggle]` (0) |
| 158 | `[button]` (0) | `prepend uipad A 7` (0) |
| 159 | `prepend uipad A 7` (0) | `js motor.js` (0) |
| 160 | `route 0 1 2 3 4 5 6 7` (7) | `[toggle]` (0) |
| 161 | `[live.dial] A1_Encuadre` (0) | `prepend dial A 0` (0) |
| 162 | `prepend dial A 0` (0) | `js motor.js` (0) |
| 163 | `route 0 1 2 3 4 5 6 7` (0) | `prepend set` (0) |
| 164 | `prepend set` (0) | `[live.dial] A1_Encuadre` (0) |
| 165 | `[live.dial] A2_Deriva` (0) | `prepend dial A 1` (0) |
| 166 | `prepend dial A 1` (0) | `js motor.js` (0) |
| 167 | `route 0 1 2 3 4 5 6 7` (1) | `prepend set` (0) |
| 168 | `prepend set` (0) | `[live.dial] A2_Deriva` (0) |
| 169 | `[live.dial] A3_Figuras` (0) | `prepend dial A 2` (0) |
| 170 | `prepend dial A 2` (0) | `js motor.js` (0) |
| 171 | `route 0 1 2 3 4 5 6 7` (2) | `prepend set` (0) |
| 172 | `prepend set` (0) | `[live.dial] A3_Figuras` (0) |
| 173 | `[live.dial] A4_Destellos` (0) | `prepend dial A 3` (0) |
| 174 | `prepend dial A 3` (0) | `js motor.js` (0) |
| 175 | `route 0 1 2 3 4 5 6 7` (3) | `prepend set` (0) |
| 176 | `prepend set` (0) | `[live.dial] A4_Destellos` (0) |
| 177 | `[live.dial] A5_Mecer` (0) | `prepend dial A 4` (0) |
| 178 | `prepend dial A 4` (0) | `js motor.js` (0) |
| 179 | `route 0 1 2 3 4 5 6 7` (4) | `prepend set` (0) |
| 180 | `prepend set` (0) | `[live.dial] A5_Mecer` (0) |
| 181 | `[live.dial] A6_Eco` (0) | `prepend dial A 5` (0) |
| 182 | `prepend dial A 5` (0) | `js motor.js` (0) |
| 183 | `route 0 1 2 3 4 5 6 7` (5) | `prepend set` (0) |
| 184 | `prepend set` (0) | `[live.dial] A6_Eco` (0) |
| 185 | `[live.dial] A7_Paleta` (0) | `prepend dial A 6` (0) |
| 186 | `prepend dial A 6` (0) | `js motor.js` (0) |
| 187 | `route 0 1 2 3 4 5 6 7` (6) | `prepend set` (0) |
| 188 | `prepend set` (0) | `[live.dial] A7_Paleta` (0) |
| 189 | `[live.dial] A8_Master` (0) | `prepend dial A 7` (0) |
| 190 | `prepend dial A 7` (0) | `js motor.js` (0) |
| 191 | `route 0 1 2 3 4 5 6 7` (7) | `prepend set` (0) |
| 192 | `prepend set` (0) | `[live.dial] A8_Master` (0) |
| 193 | `[button]` (0) | `prepend uipad B 0` (0) |
| 194 | `prepend uipad B 0` (0) | `js motor.js` (0) |
| 195 | `route 0 1 2 3 4 5 6 7` (0) | `[toggle]` (0) |
| 196 | `[button]` (0) | `prepend uipad B 1` (0) |
| 197 | `prepend uipad B 1` (0) | `js motor.js` (0) |
| 198 | `route 0 1 2 3 4 5 6 7` (1) | `[toggle]` (0) |
| 199 | `[button]` (0) | `prepend uipad B 2` (0) |
| 200 | `prepend uipad B 2` (0) | `js motor.js` (0) |
| 201 | `route 0 1 2 3 4 5 6 7` (2) | `[toggle]` (0) |
| 202 | `[button]` (0) | `prepend uipad B 3` (0) |
| 203 | `prepend uipad B 3` (0) | `js motor.js` (0) |
| 204 | `route 0 1 2 3 4 5 6 7` (3) | `[toggle]` (0) |
| 205 | `[button]` (0) | `prepend uipad B 4` (0) |
| 206 | `prepend uipad B 4` (0) | `js motor.js` (0) |
| 207 | `route 0 1 2 3 4 5 6 7` (4) | `[toggle]` (0) |
| 208 | `[button]` (0) | `prepend uipad B 5` (0) |
| 209 | `prepend uipad B 5` (0) | `js motor.js` (0) |
| 210 | `route 0 1 2 3 4 5 6 7` (5) | `[toggle]` (0) |
| 211 | `[button]` (0) | `prepend uipad B 6` (0) |
| 212 | `prepend uipad B 6` (0) | `js motor.js` (0) |
| 213 | `route 0 1 2 3 4 5 6 7` (6) | `[toggle]` (0) |
| 214 | `[button]` (0) | `prepend uipad B 7` (0) |
| 215 | `prepend uipad B 7` (0) | `js motor.js` (0) |
| 216 | `route 0 1 2 3 4 5 6 7` (7) | `[toggle]` (0) |
| 217 | `[live.dial] B1_Virar` (0) | `prepend dial B 0` (0) |
| 218 | `prepend dial B 0` (0) | `js motor.js` (0) |
| 219 | `route 0 1 2 3 4 5 6 7` (0) | `prepend set` (0) |
| 220 | `prepend set` (0) | `[live.dial] B1_Virar` (0) |
| 221 | `[live.dial] B2_Separar` (0) | `prepend dial B 1` (0) |
| 222 | `prepend dial B 1` (0) | `js motor.js` (0) |
| 223 | `route 0 1 2 3 4 5 6 7` (1) | `prepend set` (0) |
| 224 | `prepend set` (0) | `[live.dial] B2_Separar` (0) |
| 225 | `[live.dial] B3_FigH` (0) | `prepend dial B 2` (0) |
| 226 | `prepend dial B 2` (0) | `js motor.js` (0) |
| 227 | `route 0 1 2 3 4 5 6 7` (2) | `prepend set` (0) |
| 228 | `prepend set` (0) | `[live.dial] B3_FigH` (0) |
| 229 | `[live.dial] B4_FigV` (0) | `prepend dial B 3` (0) |
| 230 | `prepend dial B 3` (0) | `js motor.js` (0) |
| 231 | `route 0 1 2 3 4 5 6 7` (3) | `prepend set` (0) |
| 232 | `prepend set` (0) | `[live.dial] B4_FigV` (0) |
| 233 | `[live.dial] B5_Viaje` (0) | `prepend dial B 4` (0) |
| 234 | `prepend dial B 4` (0) | `js motor.js` (0) |
| 235 | `route 0 1 2 3 4 5 6 7` (4) | `prepend set` (0) |
| 236 | `prepend set` (0) | `[live.dial] B5_Viaje` (0) |
| 237 | `[live.dial] B6_Velocidad` (0) | `prepend dial B 5` (0) |
| 238 | `prepend dial B 5` (0) | `js motor.js` (0) |
| 239 | `route 0 1 2 3 4 5 6 7` (5) | `prepend set` (0) |
| 240 | `prepend set` (0) | `[live.dial] B6_Velocidad` (0) |
| 241 | `[live.dial] B7_Tono` (0) | `prepend dial B 6` (0) |
| 242 | `prepend dial B 6` (0) | `js motor.js` (0) |
| 243 | `route 0 1 2 3 4 5 6 7` (6) | `prepend set` (0) |
| 244 | `prepend set` (0) | `[live.dial] B7_Tono` (0) |
| 245 | `[live.dial] B8_Master` (0) | `prepend dial B 7` (0) |
| 246 | `prepend dial B 7` (0) | `js motor.js` (0) |
| 247 | `route 0 1 2 3 4 5 6 7` (7) | `prepend set` (0) |
| 248 | `prepend set` (0) | `[live.dial] B8_Master` (0) |
| 249 | `route dialA dialB ledA ledB titulo guion banco panelA panelB efectos paleta swatch beat status menu cortauto entauto previa` (14) | `[umenu]` (0) |
| 250 | `[umenu]` (0) | `prepend cancion` (0) |
| 251 | `prepend cancion` (0) | `js motor.js` (0) |
| 252 | `[toggle]` (0) | `prepend cortauto` (0) |
| 253 | `prepend cortauto` (0) | `js motor.js` (0) |
| 254 | `route dialA dialB ledA ledB titulo guion banco panelA panelB efectos paleta swatch beat status menu cortauto entauto previa` (15) | `prepend set` (0) |
| 255 | `prepend set` (0) | `[toggle]` (0) |
| 256 | `[msg] cortinilla` (0) | `js motor.js` (0) |
| 257 | `[toggle]` (0) | `prepend entauto` (0) |
| 258 | `prepend entauto` (0) | `js motor.js` (0) |
| 259 | `route dialA dialB ledA ledB titulo guion banco panelA panelB efectos paleta swatch beat status menu cortauto entauto previa` (16) | `prepend set` (0) |
| 260 | `prepend set` (0) | `[toggle]` (0) |
| 261 | `[msg] previa` (0) | `js motor.js` (0) |
| 262 | `route dialA dialB ledA ledB titulo guion banco panelA panelB efectos paleta swatch beat status menu cortauto entauto previa` (17) | `prepend set` (0) |
| 263 | `prepend set` (0) | `[toggle]` (0) |
| 264 | `key` (0) | `prepend key` (0) |
| 265 | `prepend key` (0) | `js motor.js` (0) |
| 266 | `notein` (0) | `pack 0 0 0` (0) |
| 267 | `notein` (1) | `pack 0 0 0` (1) |
| 268 | `notein` (2) | `pack 0 0 0` (2) |
| 269 | `pack 0 0 0` (0) | `prepend note` (0) |
| 270 | `prepend note` (0) | `js motor.js` (0) |
| 271 | `ctlin` (0) | `pack 0 0 0` (0) |
| 272 | `ctlin` (1) | `pack 0 0 0` (1) |
| 273 | `ctlin` (2) | `pack 0 0 0` (2) |
| 274 | `pack 0 0 0` (0) | `prepend cc` (0) |
| 275 | `prepend cc` (0) | `js motor.js` (0) |
| 276 | `loadbang` (0) | `[msg] -1` (0) |
| 277 | `[msg] -1` (0) | `midiinfo` (1) |
| 278 | `midiinfo` (0) | `[umenu]` (0) |
| 279 | `[umenu]` (1) | `notein` (0) |
| 280 | `[umenu]` (1) | `ctlin` (0) |
| 281 | `[msg] aprender` (0) | `js motor.js` (0) |
| 282 | `[msg] init` (0) | `js motor.js` (0) |
| 283 | `ctlin` (0) | `[number]` (0) |
| 284 | `ctlin` (1) | `[number]` (0) |
| 285 | `ctlin` (2) | `[number]` (0) |
| 286 | `notein` (0) | `[number]` (0) |
| 287 | `notein` (1) | `[number]` (0) |
| 288 | `notein` (2) | `[number]` (0) |
