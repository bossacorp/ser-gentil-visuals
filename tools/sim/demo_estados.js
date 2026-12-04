// demo_estados.js — corre motor.js con un guion de eventos (como un operador con el LPD8) y escribe
// el estado de todas las salidas en cada cuadro (JSONL) para demo_render.py.
// Uso: node tools/sim/demo_estados.js <raíz> <guion.json> <salida.jsonl> [fps=30]
//   guion.json: {"bpm": 76, "duracion": 65, "eventos": [[t, "cmd", ...args]], "subtitulos": [[t0, t1, "texto"]]}
//   cmd: init | cancion i | key ascii | uipad A|B k | dial A|B k v | rampa A|B k v0 v1 t1
const fs = require('fs'), vm = require('vm');
const [raiz, guionPath, outPath, fpsArg] = process.argv.slice(2);
const G = JSON.parse(fs.readFileSync(guionPath, 'utf8'));
const FPS = +(fpsArg || 30);
let T = 0, cargando = true;
const est = {};
class File { constructor(p) { this.isopen = true; this.position = 0; this.buf = fs.readFileSync(p, 'latin1'); this.eof = this.buf.length; }
  readstring(n) { const s = this.buf.substr(this.position, n); this.position += s.length; return s; } close() {} }
function recibir(o, partes) {
  const e = est[o] = est[o] || {};
  if (partes[0] === 'v') e[partes[1]] = partes.slice(2);
  else if (partes[0] === 'm' && partes[1] === 'importmovie') e.archivo = partes[2];
  else if (partes[0] === 'param') { e.param = e.param || {}; e.param[partes[1]] = partes[2]; }
  else if (o >= 13) e[partes[0]] = partes.slice(1);
}
const ctx = { File, post: () => {}, outlet: (o, ...a) => { if (cargando) throw new Error('outlet al cargar'); recibir(o, a.flat()); },
  patcher: { filepath: raiz + '/patches/x.maxpat' }, Date: class { getTime() { return T; } }, Math, JSON, messagename: '' };
vm.createContext(ctx); vm.runInContext(fs.readFileSync(raiz + '/patches/motor.js', 'utf8'), ctx); cargando = false;
const call = (n, ...a) => { ctx.messagename = n; (ctx[n] || ctx.anything).apply(ctx, a); };

const eventos = G.eventos.slice().sort((a, b) => a[0] - b[0]);
const rampas = [];
let ie = 0;
const out = fs.createWriteStream(outPath);
const N = Math.round(G.duracion * FPS);
for (let f = 0; f < N; f++) {
  const t = f / FPS;
  T = t * 1000;
  while (ie < eventos.length && eventos[ie][0] <= t + 1e-6) {
    const [, cmd, ...args] = eventos[ie++];
    if (cmd === 'rampa') rampas.push({ t0: t, b: args[0], k: args[1], v0: args[2], v1: args[3], t1: args[4] });
    else if (cmd === 'init') { call('init'); if (G.bpm) vm.runInContext(`estado.bpm = ${G.bpm}; estado.beat0 = ahora();`, ctx); }
    else call(cmd, ...args);
  }
  for (let i = rampas.length - 1; i >= 0; i--) {
    const r = rampas[i], x = Math.min(1, (t - r.t0) / Math.max(1e-3, r.t1 - r.t0));
    call('dial', r.b, r.k, r.v0 + (r.v1 - r.v0) * x);
    if (x >= 1) rampas.splice(i, 1);
  }
  call('bang');
  let sub = '', subA = 0;
  for (const [a, b, txt] of G.subtitulos || []) {
    if (t >= a && t < b) { sub = txt; subA = Math.min(1, (t - a) / 0.4, (b - t) / 0.4); }
  }
  out.write(JSON.stringify({ f, t: +t.toFixed(3), sub, subA: +subA.toFixed(3), est }) + '\n');
}
out.end();
console.log(`${N} cuadros · ${G.duracion} s a ${FPS} fps → ${outPath}`);
