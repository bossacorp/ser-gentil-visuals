// Corre motor.js (v0.4) hasta un instante y vuelca el estado de cada salida en JSON (para render_frame.py).
// Uso: node tools/sim/sim_frame.js <raíz> <canción 0-4> <segundos> '<K1..K8 banco A>' '<K1..K8 banco B>' [pads: A4,B2,B6,...]
const fs = require('fs'), vm = require('vm');
const [raiz, cancion, segs, perA, perB, extra] = process.argv.slice(2);
const salidas = []; let cargando = true;
class File { constructor(p, m) { this.isopen = true; this.position = 0; this.buf = fs.readFileSync(p, 'latin1'); this.eof = this.buf.length; }
  readstring(n) { const s = this.buf.substr(this.position, n); this.position += s.length; return s; } close() {} }
let T = 0;
const ctx = { File, post: () => {}, outlet: (o, ...a) => { if (cargando) { console.error('js: bad outlet index ' + o); return; } salidas.push([o].concat(a.flat())); },
  patcher: { filepath: raiz + '/patches/x.maxpat' }, Date: class { getTime() { return T; } }, Math, JSON, messagename: '' };
vm.createContext(ctx); vm.runInContext(fs.readFileSync(raiz + '/patches/motor.js', 'utf8'), ctx); cargando = false;
const call = (n, ...a) => { ctx.messagename = n; (ctx[n] || ctx.anything).apply(ctx, a); };
const correr = (s) => { for (let i = 0; i < Math.round(s * 60); i++) { T += 1000 / 60; call('bang'); } };
call('init'); correr(0.1); call('cancion', +cancion); correr(2);
JSON.parse(perA || '[]').forEach((v, k) => call('dial', 'A', k, v));
JSON.parse(perB || '[]').forEach((v, k) => call('dial', 'B', k, v));
// extra: pads (A5, B3…), diales con foco (dB6=0.9 → banco B perilla 6) y teclas (key=101), en orden
(extra || '').split(',').filter(Boolean).forEach(p => {
  if (p[0] === 'd') { const [k, v] = p.slice(1).split('='); call('dial', k[0], +k.slice(1) - 1, +v); }
  else if (p.startsWith('key=')) call('key', +p.slice(4));
  else call('uipad', p[0], +p.slice(1) - 1);
  correr(0.4); });
correr(+segs);
const est = {};
for (const s of salidas) { const o = s[0]; est[o] = est[o] || {};
  if (s[1] === 'v') est[o][s[2]] = s.slice(3);
  else if (s[1] === 'm' && s[2] === 'importmovie') est[o].archivo = s[3];
  else if (s[1] === 'param') { est[o].param = est[o].param || {}; est[o].param[s[2]] = s[3]; }
  else if (o >= 13) est[o][s[1]] = s.slice(2); }
console.log(JSON.stringify(est));
