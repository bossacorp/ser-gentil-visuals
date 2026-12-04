#!/usr/bin/env bash
# check.sh — verificación antes de commit/ensayo:
#   1. motor.js válido y simulador sin fallas   2. canciones.json regenerado
#   3. shader (XML + GLSL 1.2 compila y enlaza)  4. patch regenerado y validado   5. archivos que Max necesita
# Uso: bash tools/check.sh
set -euo pipefail
cd "$(dirname "$0")/.."
echo "== motor.js =="
node --check patches/motor.js && echo "sintaxis OK"
echo "== configuración =="
python3 tools/motor_config.py
echo "== simulador =="
node tools/sim/sim_motor.js "$PWD" | tail -1
echo "== shader =="
bash tools/check_shader.sh
echo "== patch =="
python3 patches/build_motor.py
python3 tools/maxpat_builder.py --validate patches/ser_gentil_motor.maxpat --target 8
echo "== archivos que Max necesita junto al patch y en el repo =="
for f in patches/motor.js patches/fx_sergentil.jxs patches/canciones.json patches/paletas.json patches/lpd8_map.json \
         marca/logo_relleno.png marca/logo_linea.png; do
  [ -f "$f" ] && echo "  ok  $f" || { echo "  FALTA $f"; exit 1; }
done
python3 tools/assets.py verify | tail -1
