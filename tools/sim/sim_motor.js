// Simulador mínimo del entorno js de Max para probar motor.js (v0.4) sin Max.
// Uso: node tools/sim/sim_motor.js <raíz del repo>
const fs = require('fs'), vm = require('vm');
const raiz = process.argv[2];
const salidas = [];
let cargando = true; const errores = [];   // como Max: sin salidas mientras corre el código de nivel superior
class File {
  constructor(p, mode) { this.p = p; this.mode = mode; this.isopen = true; this.position = 0;
    if (mode === 'read') { try { this.buf = fs.readFileSync(p, 'latin1'); } catch (e) { this.isopen = false; } this.eof = this.buf ? this.buf.length : 0; }
    else { this.out = ''; this.eof = 0; } }
  readstring(n) { const s = this.buf.substr(this.position, n); this.position += s.length; return s; }
  writestring(s) { this.out += s; this.position += s.length; }
  close() { if (this.mode === 'write') fs.writeFileSync(this.p + '.test', this.out); }
}
let T = 0;
const ctx = { File, post: (s) => process.stdout.write('[post] ' + s),
  outlet: (o, ...a) => { if (cargando) { errores.push('js: bad outlet index ' + o); return; }
                         if (o < 0 || o >= ctx.outlets) errores.push('outlet fuera de rango ' + o);
                         salidas.push([o].concat(a.flat())); },
  patcher: { filepath: raiz + '/patches/ser_gentil_motor.maxpat' }, Date: class { getTime() { return T; } }, Math, JSON, messagename: '' };
ctx.outlets = 28;
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(raiz + '/patches/motor.js', 'utf8'), ctx);
cargando = false;
const ok = (cond, txt) => { console.log((cond ? '  ✓ ' : '  ✗ ') + txt); if (!cond) fallas++; };
let fallas = 0;
console.log('errores al cargar el script:', errores.length ? errores.join(' | ') : 'ninguno');
ok(errores.length === 0, 'sin outlet() durante la carga');
const call = (name, ...args) => { ctx.messagename = name; (ctx[name] || ctx.anything).apply(ctx, args); };
const correr = (seg) => { for (let i = 0; i < Math.round(seg * 60); i++) { T += 1000 / 60; call('bang'); } };
const ultimo = (o, sel, idx) => { for (let i = salidas.length - 1; i >= 0; i--) { const s = salidas[i];
  if (s[0] === o && (s[1] === sel || s[2] === sel) && (idx === undefined || s[2] === idx)) return s; } };
const ev = (x) => vm.runInContext(x, ctx);

call('init');
ok(ev('CANCIONES.length') === 5, '5 canciones');
ok(ev('FAMILIAS.length') === 3 && ev('FAMILIAS[0].paletas.length') === 3, '3 familias de paletas');
ok(ev('LOGO !== null') && salidas.some(s => s[0] === 21 && s[2] === 'importmovie'), 'logo cargado (relleno y línea)');
ok(salidas.filter(s => s[0] === 16 && (s[1] === 'dialA' || s[1] === 'dialB')).length === 16, '16 diales sincronizados (A y B)');
ok(salidas.some(s => s[0] === 16 && s[1] === 'titulo'), 'título de canción en la interfaz');
ok(ev('MAPA.pads_b[0].num') === 44, 'banco B por defecto: notas 44–51');
correr(2);
ok(ultimo(15, 'color')[4] === 0, 'después de 2 s el negro de entrada ya se fue');

// --- bancos: el pad define el banco; las perillas del banco nuevo quedan "por tomar"
call('note', 46, 100, 1);  // B3 = caleidoscopio (espera combo)
ok(ev('estado.banco') === 'B', 'pad del banco B → banco B');
correr(0.5);
ok(ev('estado.fx.caleido.on') === true && ev('estado.fx.prisma.on') === false, 'B3 solo = Caleidoscopio (tras la ventana de combo)');
call('note', 46, 100, 1); T += 100; call('note', 47, 100, 1); correr(0.5);
ok(ev('estado.fx.prisma.on') === true && ev('estado.fx.caleido.on') === true && ev('estado.fx.ondas.on') === false,
   'B3 + B4 juntos = Prisma (caleido sigue como estaba, ondas no cambia)');
// v0.4: "tomar perillas" viene APAGADO → la perilla manda en cuanto se mueve (con suavizado)
ok(ev('TOMAR') === false, 'tomar perillas apagado por defecto');
call('cc', 64, 5, 1); correr(0.1);
ok(Math.abs(ev('P.B[4].t') - 64 / 127) < 0.01 && ev('P.B[4].v') < 0.4, 'sin tomar: K5 va directo a su valor, suavizado');
call('cc', 0, 5, 1); correr(1.5);
call('tomar', 1);
call('cc', 127, 5, 1);   // K5 = Viaje, arranca en 0 → no se toma
ok(ev('P.B[4].t') === 0, 'K5 (Viaje) no salta: pide tomarla');
call('cc', 2, 5, 1); call('cc', 90, 5, 1); correr(1.2);
ok(Math.abs(ev('P.B[4].v') - 90 / 127) < 0.02, 'K5 tomada y suavizada hasta su valor (~0.8 s)');
const pr = ultimo(23, 'param', 'prisma'); ok(pr && pr[3] > 0.5, 'shader recibe prisma = ' + (pr && pr[3]));
call('cc', 0, 1, 1); call('cc', 127, 1, 1);  // K1 en banco B = Virar (centro 0.5): pasa por 0.5? no → cruza
correr(1);
ok(ev('P.B[0].v') > 0.9, 'Virar tomado al cruzar el valor');
// volver al banco A: sus perillas deben pedir "tomar"
call('note', 36 + 6, 100, 1);  // A7 = tap
ok(ev('estado.banco') === 'A' && ev('P.A[1].pegado') === false, 'regreso al banco A: perillas por tomar');
call('tomar', 0);
// --- master compartido
call('dial', 'B', 7, 0.5); correr(1.5);
ok(Math.abs(ev('P.A[7].v') - 0.5) < 0.02, 'K8 Master es el mismo en ambos bancos');
call('dial', 'A', 7, 1); correr(1.5);

// --- logo y cortinilla
call('note', 50, 100, 1); correr(0.5);
const lr = ultimo(21, 'color'); ok(lr && lr[6] > 0.9, 'logo visible tras B7 (alfa ' + (lr && lr[6]) + ')');
call('note', 50, 100, 1); correr(1.2);
ok(ultimo(21, 'enable')[3] === 0, 'logo se apaga con fundido');
call('cancion', 3); correr(0.3);
ok(ev('estado.cort.a') > 0.5 && ev('actual') === 0, 'cambio de canción: entra la cortinilla antes de cargar');
correr(0.5); ok(ev('actual') === 3, 'carga la canción 4 detrás de la cortinilla');
correr(2); ok(ev('estado.cort.a') === 0 && ev('estado.cambio') === null, 'la cortinilla se va y queda la canción');
call('key', 99); correr(0.6); ok(ev('estado.cort.a') > 0.99, 'tecla c: cortinilla manual');
const cb = ultimo(22, 'color'); ok(cb && cb[5] > 0.99, 'fondo de cortinilla con color de marca ' + (cb && cb.slice(2, 5).join(',')));
call('key', 99); correr(1);

// --- paletas por función
call('note', 51, 100, 1);  // B8 familia siguiente
ok(ev('estado.fam') === 1, 'B8: siguiente familia (' + ev('FAMILIAS[estado.fam].nombre') + ')');
call('dial', 'A', 6, 1); call('note', 40, 100, 1); correr(1.5);   // A5 tintas
const t1 = ultimo(9, 'color'); ok(t1 && t1[6] > 0.9, 'modo tintas con paleta (tinta 2 alfa ' + (t1 && t1[6]) + ')');

// --- escena segura
call('note', 37, 100, 1); correr(1.5);
ok(!ev('estado.tintas') && !ev('estado.fx.prisma.on') && Math.abs(ev('P.B[4].v')) < 0.02 && !ev('estado.logo.on'),
   'Escena segura: tintas, efectos, logo y Viaje regresan (suave)');

// --- recorrido por canciones con virar/separar/figuras al máximo
call('dial', 'B', 0, 1); call('dial', 'B', 1, 1); call('dial', 'B', 2, 1); call('dial', 'B', 3, 1);
for (let i = 0; i < 5; i++) { call('cancion', i); correr(2.5); }
ok(ev('actual') === 4, 'recorrido por las 5 canciones');


// --- v0.3: videos
const hayVideos = fs.existsSync(raiz + '/canciones/04_cordon/video/entrada.mp4') && fs.existsSync(raiz + '/canciones/04_cordon/video/recorrido.mp4');
if (hayVideos) {
  call('note', 37, 100, 1); correr(1.5);                 // segura
  call('cancion', 3); correr(0.5);
  ok(salidas.some(s => s[0] === 24 && s[2] === 'read') && ev('estado.ent.on') === true, 'cambio de canción: lee la entrada y la prepara');
  ok(ev('estado.ent.corre') === false, 'la entrada espera detrás de la cortinilla');
  correr(1.5);
  ok(ev('estado.ent.corre') === true, 'la entrada corre cuando se va la cortinilla');
  const ve = ultimo(24, 'color'); ok(ve && ve[6] === 1, 'video de entrada visible al 100 %');
  correr(7.5);
  ok(ev('estado.ent.on') === false && ultimo(24, 'enable')[3] === 0, 'a los 8 s la entrada se fundió en las capas y se detuvo');
  call('note', 48, 100, 1); T += 100; call('note', 49, 100, 1); correr(1.5);
  ok(ev('estado.rec.on') === true && !ev('estado.fx.arcoiris.on') && !ev('estado.fx.tunel.on'), 'B5 + B6 juntos = Recorrido (sin arcoíris ni túnel)');
  const vr = ultimo(25, 'color'); ok(vr && vr[6] > 0.99, 'recorrido visible');
  call('note', 48, 100, 1); correr(0.6);
  ok(ev('estado.fx.arcoiris.on') === true && ev('estado.rec.on') === true, 'B5 solo = Arcoíris (encima del recorrido)');
  call('note', 46, 100, 1); call('note', 49, 100, 1); correr(0.6);
  ok(ev('estado.fx.caleido.on') && ev('estado.fx.tunel.on'), 'B3 y luego B6 (no son pareja): se disparan los dos');
  call('note', 37, 100, 1); correr(1.5);
  ok(!ev('estado.rec.on') && ultimo(25, 'enable')[3] === 0, 'Segura quita el recorrido con fundido');
  call('key', 118); correr(2);
  const vp = ultimo(26, 'scale'); ok(ev('estado.pre.a') === 1 && vp && Math.abs(vp[3] / vp[4] - 1920 / 1080) < 0.01, 'previa (tecla v): visible y 16:9');
  call('key', 118); correr(0.2); ok(ev('estado.ent.on') && ev('estado.ent.corre'), 'al quitar la previa, la canción entra con su animación');
  correr(2); ok(ultimo(26, 'enable')[3] === 0, 'previa se quita con fundido');
  call('entauto', 0); call('cancion', 1); correr(2.5); ok(ev('estado.ent.on') === false, 'con "entrada animada" apagada no hay entrada');
  call('entauto', 1);
} else console.log('  (sin videos locales: pruebas de video omitidas)');

// --- v0.4: foco y ajustes
call('note', 37, 100, 1); correr(1.5);                 // segura
ok(ev('estado.foco') === 'general', 'después de Segura el foco es General');
call('note', 47, 100, 1); correr(0.5);                 // B4 ondas
ok(ev('estado.foco') === 'ondas', 'B4 Ondas → foco Ondas');
ok(salidas.some(s => s[0] === 16 && s[1] === 'foco' && String(s[2]).indexOf('ONDAS') >= 0), 'la interfaz muestra el foco Ondas');
const tA = ev('estado.tOndas'); correr(1); const vNormal = ev('estado.tOndas') - tA;
call('cc', 127, 6, 1); correr(1.5); const tB = ev('estado.tOndas'); correr(1); const vRapida = ev('estado.tOndas') - tB;
ok(vRapida > 3 * vNormal, 'K6 = velocidad de las ondas (×' + (vRapida / vNormal).toFixed(1) + ')');
ok(Math.abs(ev('AJ.general[0]') - 0.5) < 1e-6, 'la velocidad general no cambió');
call('cc', 0, 7, 1); correr(1.5);
const of = ultimo(23, 'param', 'ondasfrec'); ok(of && of[3] < 0.5, 'K7 = frecuencia de las ondas (' + (of && of[3]) + ')');
call('note', 46, 100, 1); correr(0.5);                 // B3 caleido
ok(ev('estado.foco') === 'caleido' && Math.abs(ev('P.B[5].t') - 0.5) < 1e-6, 'B3 → foco Caleido, K6 muestra su propio ajuste');
call('cc', 127, 7, 1); correr(2);
const gj = ultimo(23, 'param', 'gajos'); ok(gj && Math.abs(gj[3] - 12) < 0.05, 'K7 = gajos del caleido (' + (gj && gj[3]) + ')');
call('note', 46, 100, 1); correr(0.5);                 // apaga caleido
ok(ev('estado.foco') === 'ondas' && Math.abs(ev('P.B[5].t') - 1) < 1e-6, 'al apagar el foco regresa al último encendido (Ondas, con sus ajustes)');
call('key', 103); ok(ev('estado.foco') === 'general' && ev('estado.fx.ondas.on'), 'tecla g: foco General sin apagar Ondas');
call('cc', 64, 7, 1); correr(1.5);
const tn = ultimo(23, 'param', 'tono'); ok(tn && Math.abs(tn[3] - 64 / 127) < 0.02, 'foco General: K7 = Tono');
// logo: lugar y color
call('note', 50, 100, 1); correr(0.3);
ok(ev('estado.foco') === 'logo', 'B7 Logo → foco Logo');
call('cc', 40, 6, 1); call('cc', 127, 7, 1); correr(0.1);   // 40/127 → lugar 2 (arriba der.) · color: último (Ciclo)
const p0 = ultimo(21, 'position'); correr(2); const p1 = ultimo(21, 'position');
ok(p1 && p1[3] > 1.0 && p1[4] > 0.5 && p0[3] < p1[3], 'K6 lleva el logo a "arriba der." deslizándose (' + (p1 && p1.slice(3, 5).join(',')) + ')');
call('cc', 85, 7, 1); correr(2);                       // 85/127 → Carbón
const lc = ultimo(21, 'color'); ok(lc && lc[3] < 0.15 && lc[4] < 0.15, 'K7 = color del logo (Carbón ' + (lc && lc.slice(3, 6).join(',')) + ')');
ok(salidas.some(s => s[0] === 21 && s[1] === 'v' && s[2] === 'drawto' && s[3] === 'logo'), 'el logo se dibuja en su propio nodo');
call('logocapa', 0);
ok(ultimo(21, 'drawto')[3] === 'escena' && ultimo(23, 'param', 'logocapa')[3] === 0, 'respaldo logocapa 0: logo de vuelta en la escena');
call('logocapa', 1);
// lados en espejo
const es = ultimo(23, 'param', 'espejo'); const li = ultimo(23, 'param', 'ladoi'), ld = ultimo(23, 'param', 'ladod');
ok(es && es[3] === 1 && li && Math.abs(li[3] + 1) < 0.01 && Math.abs(ld[3] - 1) < 0.01, 'lados en espejo encendidos, orillas del arte en ±1');
call('key', 101); correr(1.2); ok(ultimo(23, 'param', 'espejo')[3] === 0, 'tecla e: lados de color (fundido)');
call('key', 101); correr(1.2);
call('dial', 'A', 0, 1); correr(1.5);
ok(ultimo(23, 'param', 'ladoi')[3] < -1.5, 'con Encuadre al máximo el arte ya llena el ancho (orilla ' + ultimo(23, 'param', 'ladoi')[3] + ')');
call('key', 118); correr(2); ok(ultimo(23, 'param', 'espejo')[3] === 0, 'la previa 16:9 no se refleja');
call('key', 118); correr(2);
// segura regresa todo
call('note', 37, 100, 1); correr(1.5);
ok(ev('estado.foco') === 'general' && ev('AJ.ondas[0]') === 0.5 && ev('AJ.logo[0]') === 0 && ev('AJ.general[1]') === 0,
   'Segura: foco General y todos los ajustes a su valor base');

// --- THE GRID (v0.5): toques del público por OSC, compás y canción hacia el servidor
const grid = (sel) => salidas.filter(x => x[0] === 27 && x[1] === sel).map(x => x[2]);
ok(grid('/show/song')[0] === 1, 'al iniciar avisa la canción 1 al servidor');
const bars = grid('/show/bar');
ok(bars.length > 5 && bars.every((b, i) => b === i + 1), 'compás al servidor: 1, 2, 3… sin saltos (' + bars.length + ' compases)');
const nb = bars.length;
for (let i = 0; i < 4; i++) { call('note', 42, 100, 1); T += 500; call('bang'); }   // tap a 120 bpm
correr(10);
const bars2 = grid('/show/bar');
ok(bars2.every((b, i) => b === i + 1) && bars2.length - nb >= 4 && bars2.length - nb <= 6,
   'un tap que reinicia el pulso no hace retroceder ni brincar el compás (+' + (bars2.length - nb) + ' en 10 s a 120)');
call('cancion', 0); correr(4);
ok(grid('/show/song').slice(-1)[0] === 1, 'cambio a Densidad: avisa la canción 1');
call('/grid/visual/1', 1); correr(0.6);                 // Densidad: verde 1 = mujer (capa 5)
ok(ev('estado.dest[5]') > 0.9 && ev('estado.dest[4]') < 0.01, 'verde 1 destaca a la mujer de Densidad');
const cm = ultimo(5, 'color'), cp = ultimo(4, 'color');
ok(cm && cp && cm[3] > cp[3], 'la mujer brilla más que el perro (' + (cm && cm[3]) + ' > ' + (cp && cp[3]) + ')');
correr(4); ok(ev('estado.dest[5]') < 0.1, 'el destacado se va solo (~2.5 s)');
call('/grid/fx/1', 1); ok(ev('estado.flashA') > 0.6 && ev('estado.destHasta[3]') > 0, 'amarilla 1: flash + destaca la ola oscura');
call('/grid/fx/3', 1); correr(0.2);
ok(ultimo(13, 'enable')[2] === 1, 'amarilla 3: estela de eco dub');
correr(8); ok(ultimo(13, 'enable')[2] === 0, 'la estela se va en ~2 compases');
call('/grid/vote/1', 1);
ok(ev('estado.fx.caleido.on') && ev('estado.foco') === 'caleido', 'roja 1 (ganó): caleidoscopio');
call('/grid/vote/3', 1);
ok(!ev('estado.fx.caleido.on') && ev('estado.fx.tunel.on'), 'otro ganador: sale el caleido, entra el túnel');
correr(16 * 4 * 60 / ev('estado.bpm') - 1); ok(ev('estado.fx.tunel.on'), 'el viaje sigue antes de 16 compases');
correr(2); ok(!ev('estado.fx.tunel.on') && ev('estado.grid.viaje') === null, 'a los 16 compases el viaje se apaga solo');
call('/grid/vote/2', 1); call('/grid/lock/vote', 1);
ok(!ev('estado.fx.ondas.on'), 'el operador bloquea la roja: el viaje termina');
call('/grid/lock/vote', 0);
call('cancion', 1); correr(3);
ok(grid('/show/song').slice(-1)[0] === 2, 'cambio de canción: avisa la canción 2');
call('/grid/visual/1', 1); correr(0.5);                 // Mi raíz: verde 1 = perro (capa 5)
ok(ev('estado.dest[5]') > 0.9, 'en Mi raíz la verde 1 destaca al perro');
call('/grid/fx/3', 1); correr(0.5);                     // celda sin capa: solo el golpe, sin error
ok(ev('estado.ecoPulso') > 0.5, 'celda sin capa: solo el golpe');
call('/grid/raro/1', 1);
call('grid', 0); const antes = salidas.length; const nbar = grid('/show/bar').length;
call('/grid/visual/2', 1); correr(8);
ok(grid('/show/bar').length === nbar && ev('estado.destHasta[2]') === 0, 'The Grid apagado: no recibe toques ni manda compás');
call('grid', 1); ok(grid('/show/song').slice(-1)[0] === 2, 'al encenderlo vuelve a avisar la canción');
call('cancion', 0); correr(3);

// --- aprender (24 pasos)
call('aprender');
for (let i = 0; i < 8; i++) call('note', 60 + i, 90, 2);
for (let i = 0; i < 8; i++) call('note', 70 + i, 90, 2);
for (let i = 0; i < 8; i++) { call('cc', 10, 20 + i, 2); call('cc', 11, 20 + i, 2); }
const ap = fs.existsSync(raiz + '/patches/lpd8_map.json.test') && JSON.parse(fs.readFileSync(raiz + '/patches/lpd8_map.json.test'));
ok(ap && ap.pads.length === 8 && ap.pads_b.length === 8 && ap.perillas.length === 8 && ap.pads_b[0].num === 70,
   'aprender: 8 pads A + 8 pads B + 8 perillas guardados');
try { fs.unlinkSync(raiz + '/patches/lpd8_map.json.test'); } catch (e) {}

const malos = salidas.filter(s => s.some(x => typeof x === 'number' && !isFinite(x)));
ok(malos.length === 0, 'sin NaN/Inf en ' + salidas.length + ' mensajes');
ok(errores.length === 0, 'sin salidas fuera de rango');
console.log(fallas ? `FALLAS: ${fallas}` : 'TODO OK');
process.exit(fallas ? 1 : 0);
