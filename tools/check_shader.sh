#!/usr/bin/env bash
# check_shader.sh — valida patches/fx_sergentil.jxs: XML bien formado y GLSL 1.2 que compila y enlaza
# (con un vértice equivalente a sh.passthru.xform.vp.glsl de Max). Requiere glslangValidator.
# Uso: bash tools/check_shader.sh
set -euo pipefail
cd "$(dirname "$0")/.."
f=patches/fx_sergentil.jxs
python3 -I -c "import xml.dom.minidom,sys; xml.dom.minidom.parseString(open(sys.argv[1]).read()); print('XML OK')" "$f"
GLSL="${GLSLANG:-$(command -v glslangValidator || true)}"
[ -n "$GLSL" ] || { echo "falta glslangValidator (apt install glslang-tools)"; exit 1; }
tmp=$(mktemp -d)
python3 -I - "$f" "$tmp" <<'EOF'
import re, sys
s = open(sys.argv[1]).read()
fp = re.search(r"<!\[CDATA\[(.*?)\]\]>", s, re.S).group(1)
open(sys.argv[2] + "/fx.frag", "w").write("#version 120\n#extension GL_ARB_texture_rectangle : enable\n" + fp)
open(sys.argv[2] + "/fx.vert", "w").write("#version 120\nvarying vec2 texcoord0;\nvoid main(){gl_Position=ftransform();"
                                          "texcoord0=vec2(gl_TextureMatrix[0]*gl_MultiTexCoord0);}\n")
# los <param> del XML deben existir como uniform en el GLSL
params = re.findall(r'<param name="(\w+)"', s)
missing = [p for p in params if not re.search(r"uniform \w+ " + p + ";", fp)]
assert not missing, f"params sin uniform: {missing}"
print("params ↔ uniforms OK:", ", ".join(params))
EOF
"$GLSL" "$tmp/fx.frag" "$tmp/fx.vert" -l >/dev/null && echo "GLSL OK (compila y enlaza)"
rm -rf "$tmp"
