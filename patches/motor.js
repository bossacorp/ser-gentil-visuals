/*
 * motor.js v0.5 — motor de visuales de Ser Gentil (objeto [js motor.js] en ser_gentil_motor.maxpat)
 * JavaScript clásico de Max (ES5): funciona en Max 8 y Max 9.
 *
 * Lee (rutas relativas a la raíz del repo, calculada desde la ubicación del patch):
 *   patches/canciones.json   capas, movimientos, pivotes, roles de tinta, guion, logo (tools/motor_config.py)
 *   patches/paletas.json     familias de paletas por función (papel, luz, masa, segunda, linea)
 *   patches/lpd8_map.json    nota/CC de pads A, pads B y perillas (se reescribe con "aprender")
 *
 * LPD8 en DOS BANCOS (botón BANK del LPD8: verde = A, rojo = B). El banco activo es el del último pad
 * tocado; las perillas cambian de función con el banco (con "tomar" para que no salten).
 *   A · ESCENA   pads: 1 Negro · 2 Segura · 3 Golpe · 4 Aislar · 5 Tintas · 6 Registro · 7 Tap · 8 Paleta
 *                perillas: Encuadre · Deriva · Figuras · Destellos · Mecer · Eco · Paleta · Master
 *   B · VIAJE    pads: 1 Negro · 2 Segura · 3 Caleidoscopio · 4 Ondas · 5 Arcoíris · 6 Túnel · 7 Logo · 8 Familia
 *                (3 y 4 juntos = Prisma · 5 y 6 juntos = Recorrido animado de la portada)
 *                perillas: Virar · Separar · Figuras ↔ · Figuras ↕ · Viaje · Ajuste 1 · Ajuste 2 · Master
 *   Negro, Segura y Master son iguales en ambos bancos.
 *
 * v0.4 (después de la primera función, 2026-12-06):
 *   - LADOS EN ESPEJO: el shader llena los lados de la pantalla con el reflejo del arte (oscurecido hacia
 *     afuera): pantalla completa, con textura y con todos los elementos a la vista. Tecla e / interruptor.
 *   - FOCO: el último efecto encendido del banco B (o el logo) es el "foco"; B-K6 y B-K7 son sus dos ajustes:
 *       General (nada encendido) Velocidad · Tono     Ondas     Velocidad · Frecuencia
 *       Caleidoscopio            Giro · Gajos          Arcoíris  Velocidad · Tono
 *       Túnel                    Giro · Profundidad    Prisma    Apertura · Pulso
 *       Recorrido                Velocidad · Mezcla    Logo      Posición (9 lugares) · Color
 *     Cada efecto guarda sus ajustes. Al apagar el foco, pasa al último efecto que siga encendido.
 *     Tecla g = foco General sin apagar nada. Segura regresa todos los ajustes a su valor base.
 *   - TOMAR PERILLAS opcional (por defecto APAGADO: la perilla manda en cuanto se mueve, con suavizado).
 *   - El logo se dibuja en su propio nodo ("logo"): puede ir a los lados sin reflejarse al revés y los
 *     efectos (caleido, ondas) lo siguen tocando.
 *
 * THE GRID (v0.5): el público toca la grilla 3×3 en su celular (repo dubstudio-the-grid, rama ser-gentil).
 *   Entra por [udpreceive 9000] con el contrato de The Grid; cada celda muestra un personaje de la canción:
 *     /grid/visual/1-3  VERDE, al instante: DESTACA ese personaje (crece y brilla ~2.5 s, el resto se apaga un poco)
 *     /grid/fx/1-3      AMARILLA, ya cuantizada al compás por el servidor: destaca su elemento + un golpe
 *                       1 Flash · 2 Mal registro · 3 Eco dub (estela que se va en ~2 compases)
 *     /grid/vote/1-3    ROJA, ganador de la ventana de 16 compases: VIAJE durante 16 compases
 *                       1 Caleidoscopio · 2 Ondas · 3 Túnel (al terminar se apaga solo)
 *     /grid/lock/<col> 1|0  columna bloqueada por el operador (bloquear la roja termina el viaje)
 *   Sale por la salida 27 → [udpsend <ip-linux-mint> 9100]: /show/bar <n> (el compás sale del tap tempo del
 *   operador: The Grid cuantiza al pulso de la banda) y /show/song <1-5> (los celulares cambian de personajes).
 *   Interruptor "The Grid" (mensaje grid 0|1): apagado, no recibe toques ni manda compás.
 *   Qué personaje va en cada celda: tabla GRID abajo (debe coincidir con web/public/sergentil/botones.json).
 *
 * Mensajes que recibe:
 *   init · bang (cuadro) · note <tono> <vel> <canal> · cc <valor> <num> <canal>
 *   dial <A|B> <k> <0-1> · uipad <A|B> <k> · cancion <i> · key <ascii> · cortauto <0|1>
 *   cortinilla · aprender · raiz <ruta> · tomar <0|1> · lados <0|1> · foco <nombre> · logocapa <0|1>
 *   grid <0|1> · /grid/visual/<n> · /grid/fx/<n> · /grid/vote/<n> · /grid/lock/<col> <0|1>
 *
 * Salidas:
 *   0–7 capas de escena · 8–12 tintas   ("m ..." → jit.matrix, "v ..." → jit.gl.videoplane, vía [route m v])
 *   13 eco (feedback) · 14 flash · 15 negro · 16 interfaz · 17 jit.world · 18–19 marco izq./der.
 *   20 logo línea · 21 logo relleno ([route m v]) · 22 fondo de cortinilla · 23 shader (param ...)
 *   24 video ENTRADA · 25 video RECORRIDO · 26 video PREVIA  ([route m v]: m → jit.movie, v → jit.gl.videoplane)
 *   27 THE GRID (/show/bar, /show/song → [udpsend])
 *
 * Videos (v0.3, animación de portadas del artista):
 *   entrada   canciones/<id>/video/entrada.mp4   8 s; suena sola al cambiar de canción (tras la cortinilla) y se
 *             funde en las capas. Interruptor "entrada animada" (mensaje entauto 0|1).
 *   recorrido canciones/<id>/video/recorrido.mp4 ida y vuelta por la portada, en loop; B5 + B6 juntos (o tecla r).
 *   previa    videos/previa.mp4                  entrevista (sin audio) + portadas, en loop; tecla v o botón.
 *   Si falta un archivo, se omite sin romper nada (aviso en la consola).
 *
 * Geometría: las capas usan @transform_reset 1 (alto de la ventana = −1..1, ancho = ±aspecto),
 * la misma convención que funcionó en The Hub. BASE = 1 → el arte llena exacto el alto.
 */

autowatch = 1;
inlets = 1;
outlets = 28;

var N_ESC = 8, N_TIN = 5;
var O_ECO = 13, O_FLASH = 14, O_NEGRO = 15, O_UI = 16, O_WORLD = 17, O_MARCO_I = 18, O_MARCO_D = 19;
var O_LOGO_L = 20, O_LOGO_R = 21, O_CORT = 22, O_FX = 23, O_V_ENT = 24, O_V_REC = 25, O_V_PRE = 26, O_GRID = 27;
var ENTRADA_S = 8.0, ENTRADA_FUNDE = 1.5;   // duración del clip de entrada y del fundido a las capas

var BASE = 1.0;
var ASPECTO = 1920 / 1080;
var TAU = 0.3;        // suavizado de perillas (s): ~0.8 s hasta llegar (lección de The Hub)
var FADE_FX = 1.0;    // los efectos entran y salen en 1 s
var COMBO_S = 0.25;   // ventana para "pads 3 y 4 juntos" = Prisma

var PERILLAS = {
    A: ["Encuadre", "Deriva", "Figuras", "Destellos", "Mecer", "Eco dub", "Paleta", "Master"],
    B: ["Virar", "Separar", "Figuras ↔", "Figuras ↕", "Viaje", "Ajuste 1", "Ajuste 2", "Master"]
};
// foco (v0.4): qué controlan B-K6 y B-K7. def = valor base (Segura regresa aquí).
var FOCOS = {
    general:   {nombre: "General",       aj: ["Velocidad", "Tono"],        def: [0.5, 0.0]},
    ondas:     {nombre: "Ondas",         aj: ["Velocidad", "Frecuencia"],  def: [0.5, 0.5]},
    caleido:   {nombre: "Caleidoscopio", aj: ["Giro", "Gajos"],            def: [0.5, 0.5]},
    arcoiris:  {nombre: "Arcoíris",      aj: ["Velocidad", "Tono"],        def: [0.5, 0.0]},
    tunel:     {nombre: "Túnel",         aj: ["Giro", "Profundidad"],      def: [0.75, 0.5]},
    prisma:    {nombre: "Prisma",        aj: ["Apertura", "Pulso"],        def: [0.5, 0.5]},
    recorrido: {nombre: "Recorrido",     aj: ["Velocidad", "Mezcla"],      def: [0.5, 1.0]},
    logo:      {nombre: "Logo",          aj: ["Posición", "Color"],        def: [0.0, 0.0]}
};
var GAJOS = [3, 4, 5, 6, 8, 10, 12];
// logo: 9 lugares en un anillo (girar la perilla lo pasea alrededor), en unidades del mundo (alto −1..1)
var LOGO_POS = [[0, 0, "centro"], [0, 0.6, "arriba"], [1.1, 0.6, "arriba der."], [1.15, 0, "derecha"],
                [1.1, -0.6, "abajo der."], [0, -0.6, "abajo"], [-1.1, -0.6, "abajo izq."], [-1.15, 0, "izquierda"],
                [-1.1, 0.6, "arriba izq."]];
// logo: colores de la marca [relleno, línea]; "paleta" = luz/línea de la paleta; "ciclo" = combos al beat
var LOGO_COL = [["Oro", "#fec515", "#000000"], ["Rosa", "#fe99fc", "#000000"], ["Naranja", "#eb542b", "#000000"],
                ["Verde", "#034e00", "#fec515"], ["Blanco", "#ffffff", "#000000"], ["Carbón", "#202020", "#fe99fc"],
                ["Paleta", null, null], ["Ciclo", null, null]];
var DEF = {A: [0.0, 0.3, 0.35, 0.3, 0.3, 0.0, 0.0, 1.0], B: [0.5, 0.0, 0.5, 0.5, 0.0, 0.5, 0.0, 1.0]};
var PADS = {
    A: ["Negro", "Segura", "Golpe", "Aislar", "Tintas", "Registro", "Tap", "Paleta"],
    B: ["Negro", "Segura", "Caleidoscopio", "Ondas", "Arcoíris", "Túnel", "Logo", "Familia"]
};
var FX = ["ondas", "caleido", "prisma", "arcoiris", "tunel"];
var FX_NOMBRE = {ondas: "Ondas", caleido: "Caleidoscopio", prisma: "Prisma", arcoiris: "Arcoíris", tunel: "Túnel"};
// combinaciones de los stickers de Ser Gentil (fondo, relleno), en el orden de AllLogos.mov
var COMBOS = [["#034e00", "#fec515"], ["#fec515", "#fe99fc"], ["#034e00", "#fe99fc"], ["#eb542b", "#fec515"],
              ["#eb542b", "#fe99fc"], ["#202020", "#fe99fc"], ["#202020", "#fec515"], ["#202020", "#eb542b"],
              ["#eb542b", "#034e00"]];

// THE GRID: qué capa destaca cada celda, por canción (nombre del PNG sin número ni extensión).
// verde = 3 personajes (al instante) · amarilla = 3 elementos (al compás, con golpe). "" = sin capa (solo el golpe).
// La misma tabla vive en dubstudio-the-grid: web/public/sergentil/botones.json (el arte de cada botón).
var GRID = {
    "01_densidad":    {verde: ["mujer", "perro", "auto"],        amarilla: ["ola_oscura", "mar_y_barca", ""]},
    "02_mi_raiz":     {verde: ["perro", "luna", "barco"],        amarilla: ["copa", "isla", ""]},
    "03_desierto":    {verde: ["mujer", "oso", "calavera"],      amarilla: ["rocas", "fondo", ""]},
    "04_cordon":      {verde: ["mujer", "reunion", "combi"],     amarilla: ["fogata", "yuca", "primer_plano"]},
    "05_por_siempre": {verde: ["mujer", "oso", "leon"],          amarilla: ["luna", "nubes_masa", "estrellas"]}
};
var GRID_VIAJE = ["caleido", "ondas", "tunel"];   // roja 1-3
var GRID_DEST_S = 2.5;                             // cuánto dura el destacado (s)
var GRID_VIAJE_COMPASES = 16;

var RAIZ = null;
var CANCIONES = [];
var FAMILIAS = [];
var LOGO = null;
var MAPA = null;
var VIDEOS = {previa: null};

var P = {A: [], B: []};   // perillas por banco: {v, t, pegado, ultimo}; B[7] es el mismo objeto que A[7]
var TOMAR = false;        // v0.4: "tomar perillas" (soft takeover) opcional; apagado = la perilla manda ya
var AJ = {}, AJV = {};    // ajustes por foco: objetivo (perilla) y valor suavizado
var actual = -1;
var estado = null;
var cache = {};
var aprender = null;
var reloj0 = (new Date()).getTime();
var tPrev = 0;

// ---------------------------------------------------------------- utilidades
function ahora() { return ((new Date()).getTime() - reloj0) / 1000; }
function lerp(a, b, x) { return a + (b - a) * x; }
function lerp3(a, b, x) { return [lerp(a[0], b[0], x), lerp(a[1], b[1], x), lerp(a[2], b[2], x)]; }
function clamp(x, a, b) { return x < a ? a : (x > b ? b : x); }
function suave(x) { x = clamp(x, 0, 1); return x * x * (3 - 2 * x); }
function ruido(x) { return (Math.sin(x) + 0.6 * Math.sin(x * 1.618 + 1.3) + 0.3 * Math.sin(x * 2.718 + 0.7)) / 1.9; }
function r4(x) { return Math.round(x * 10000) / 10000; }
function r2(x) { return Math.round(x * 100) / 100; }
function hex(h) { return [parseInt(h.substr(1, 2), 16) / 255, parseInt(h.substr(3, 2), 16) / 255, parseInt(h.substr(5, 2), 16) / 255]; }
function acerca(v, obj, dt, tau) { return v + (obj - v) * (1 - Math.exp(-dt / tau)); }

// mensajes cuyo 2.º elemento es parte de la identidad (atributo, índice de perilla/pad/muestra)
var CON_INDICE = {v: 1, m: 1, param: 1, dialA: 1, dialB: 1, ledA: 1, ledB: 1, swatch: 1};
function claveDe(o, partes) { return o + ":" + partes[0] + (CON_INDICE[partes[0]] ? ":" + partes[1] : ""); }
function enviar(o, partes) {
    // envía solo si cambió respecto del último mensaje con la misma clave
    var clave = claveDe(o, partes);
    var txt = partes.join(" ");
    if (cache[clave] === txt) return;
    cache[clave] = txt;
    outlet(o, partes);
}
function forzar(o, partes) { cache[claveDe(o, partes)] = null; outlet(o, partes); }
function ui() { enviar(O_UI, Array.prototype.slice.call(arguments)); }
function uiForzar() { outlet(O_UI, Array.prototype.slice.call(arguments)); }
function status(txt) { uiForzar("status", txt); }

function leerTexto(ruta) {
    var f = new File(ruta, "read");
    if (!f.isopen) return null;
    var partes = [];
    while (f.position < f.eof) {
        var s = f.readstring(4096);
        if (!s || s.length === 0) break;
        partes.push(s);
    }
    f.close();
    return partes.join("");
}
function leerJSON(rel) {
    var t = leerTexto(RAIZ + "/" + rel);
    if (t === null) { post("motor.js: no pude leer " + RAIZ + "/" + rel + "\n"); return null; }
    try { return JSON.parse(t); } catch (e) { post("motor.js: JSON inválido en " + rel + ": " + e + "\n"); return null; }
}
function existe(rel) {
    var f = new File(RAIZ + "/" + rel, "read");
    var ok = f.isopen;
    if (ok) f.close();
    return ok;
}
function escribirTexto(rel, texto) {
    var f = new File(RAIZ + "/" + rel, "write", "TEXT");
    if (!f.isopen) { post("motor.js: no pude escribir " + rel + "\n"); return false; }
    f.writestring(texto);
    f.eof = f.position;
    f.close();
    return true;
}

// ---------------------------------------------------------------- estado inicial
// OJO: al cargar el script Max aún no ha creado las salidas del objeto [js]; cualquier outlet()
// en código de nivel superior da "bad outlet index". Aquí solo se prepara el estado.
function nuevaPerilla(v) { return {v: v, t: v, pegado: false, ultimo: null}; }
function reiniciarPerillas() {
    var k;
    for (k = 0; k < 8; k++) {
        if (!P.A[k]) P.A[k] = nuevaPerilla(DEF.A[k]);
        if (k < 7 && !P.B[k]) P.B[k] = nuevaPerilla(DEF.B[k]);
    }
    P.B[7] = P.A[7];   // Master compartido
    for (k = 0; k < 8; k++) {
        P.A[k].t = DEF.A[k]; P.A[k].pegado = false; P.A[k].ultimo = null;
        if (k < 7) { P.B[k].t = DEF.B[k]; P.B[k].pegado = false; P.B[k].ultimo = null; }
    }
}
reiniciarPerillas();

function reiniciarEstado() {
    estado = {
        banco: "A",
        negro: false, negroA: 0,
        tintas: false, tm: 0,
        aislar: false, aisA: 0, aislarHasta: 0,
        flashA: 0,
        registro: 0, rr: [],
        fam: 0, pal: 0,
        bpm: 76, beat0: 0, taps: [],
        cambio: null, cambioA: 1,
        giro: [0, 0, 0, 0, 0, 0, 0, 0],
        pantalla: 0,
        fx: {}, combo: null, giroK: 0,
        logo: {on: false, a: 0, t0: 0},
        ent: {on: false, a: 0, t: 0, corre: false}, entAuto: true,
        rec: {on: false, a: 0, corre: false},
        pre: {on: false, a: 0, corre: false},
        cort: {manual: false, auto: false, a: 0}, cortAuto: true,
        // v0.4
        foco: "general", orden: [],
        espejo: true, espA: 1,
        logoCapa: true,
        gajos: 6, tOndas: 0, tArco: 0,
        logoXY: [0, 0], logoRel: null, logoLin: null,
        // v0.5 The Grid
        grid: {on: true, lock: {}, viaje: null, viajeHasta: 0, barIdx: null, barN: 0, toques: 0},
        dest: [0, 0, 0, 0, 0, 0, 0, 0], destHasta: [0, 0, 0, 0, 0, 0, 0, 0], ecoPulso: 0
    };
    for (var j = 0; j < N_TIN; j++) estado.rr.push([0, 0]);
    for (var i = 0; i < FX.length; i++) estado.fx[FX[i]] = {on: false, a: 0};
}
reiniciarEstado();

// ---------------------------------------------------------------- foco y ajustes (v0.4)
function reiniciarAjustes() {
    AJ = {}; AJV = {};
    for (var f in FOCOS) { AJ[f] = FOCOS[f].def.slice(); AJV[f] = FOCOS[f].def.slice(); }
}
reiniciarAjustes();
// el Tono de Arcoíris es el mismo Tono global del foco General
function ajClave(f, i) { return (f === "arcoiris" && i === 1) ? ["general", 1] : [f, i]; }
function ajGet(f, i) { var c = ajClave(f, i); return AJ[c[0]][c[1]]; }
function ajSet(f, i, v) { var c = ajClave(f, i); AJ[c[0]][c[1]] = v; }
function ajV(f, i) { var c = ajClave(f, i); return AJV[c[0]][c[1]]; }

// el foco carga sus ajustes en B-K6/K7 (la perilla tiene que "tomarse" de nuevo si TOMAR está encendido)
function ponerFoco(f) {
    if (!FOCOS[f]) return;
    estado.foco = f;
    for (var i = 0; i < 2; i++) {
        var p = P.B[5 + i];
        p.t = ajGet(f, i); p.v = p.t; p.pegado = false; p.ultimo = null;
        ui("dialB", 5 + i, r4(p.t));
    }
    mostrarFoco();
}
// un efecto (o el logo, o el recorrido) se enciende o se apaga: el foco sigue al último encendido
function encendido(n, on) {
    var o = estado.orden, i = o.indexOf(n);
    if (i >= 0) o.splice(i, 1);
    if (on) { o.push(n); ponerFoco(n); }
    else if (estado.foco === n) ponerFoco(o.length ? o[o.length - 1] : "general");
}
function foco(n) { n = String(n); if (FOCOS[n]) { ponerFoco(n); informar(); } }

function textoAjuste(f, i, v) {
    switch (f + i) {
        case "general0": case "ondas0": case "arcoiris0": return "×" + r2(f === "general" ? Math.pow(2, (v - 0.5) * 2) : Math.pow(2, (v - 0.5) * 4));
        case "general1": case "arcoiris1": return Math.round(v * 360) + "°";
        case "ondas1": return "×" + r2(Math.pow(2, (v - 0.5) * 2.6));
        case "caleido0": var g = (v - 0.25) * 4; return g === 0 ? "quieto" : "×" + r2(g);
        case "caleido1": return GAJOS[Math.round(v * (GAJOS.length - 1))] + " gajos";
        case "tunel0": var tg = (v - 0.5) * 8; return Math.abs(tg) < 0.2 ? "sin giro" : (tg > 0 ? "izq. " : "der. ") + r2(Math.abs(tg));
        case "tunel1": case "prisma0": case "prisma1": case "recorrido1": return Math.round(v * 100) + "%";
        case "recorrido0": return "×" + r2(lerp(0.4, 1.6, v));
        case "logo0": return LOGO_POS[idxLogoPos(v)][2];
        case "logo1": return LOGO_COL[idxLogoCol(v)][0];
    }
    return Math.round(v * 100) + "%";
}
function idxLogoPos(v) { return Math.min(LOGO_POS.length - 1, Math.floor(v * LOGO_POS.length)); }
function idxLogoCol(v) { return Math.min(LOGO_COL.length - 1, Math.floor(v * LOGO_COL.length)); }
function mostrarFoco() {
    var f = estado.foco, F = FOCOS[f];
    ui("foco", "FOCO " + F.nombre.toUpperCase() + "  ·  K6 " + F.aj[0] + ": " + textoAjuste(f, 0, ajGet(f, 0)) +
             "  ·  K7 " + F.aj[1] + ": " + textoAjuste(f, 1, ajGet(f, 1)) +
             (f === "general" ? "" : "   (g = foco General)"));
}

function tomar(v) {
    TOMAR = v ? true : false;
    for (var k = 0; k < 8; k++) { P.A[k].pegado = false; P.A[k].ultimo = null; P.B[k].pegado = false; P.B[k].ultimo = null; }
    ui("tomar", TOMAR ? 1 : 0);
    informar();
}
function lados(v) { estado.espejo = v ? true : false; ui("lados", estado.espejo ? 1 : 0); informar(); }
// respaldo: si el logo en su propio nodo se viera mal en una Mac, "logocapa 0" lo regresa al nodo de la escena
function logocapa(v) {
    estado.logoCapa = v ? true : false;
    var n = estado.logoCapa ? "logo" : "escena";
    forzar(O_LOGO_L, ["v", "drawto", n]); forzar(O_LOGO_R, ["v", "drawto", n]);
    forzar(O_FX, ["param", "logocapa", estado.logoCapa ? 1 : 0]);
    ui("logocapa", estado.logoCapa ? 1 : 0);
}

function sincronizarUI() {
    for (var k = 0; k < 8; k++) { ui("dialA", k, r4(P.A[k].t)); ui("dialB", k, r4(P.B[k].t)); }
    mostrarBanco();
    mostrarPaleta();
    mostrarEfectos();
    mostrarFoco();
    ui("cortauto", estado.cortAuto ? 1 : 0);
    ui("entauto", estado.entAuto ? 1 : 0);
    ui("previa", estado.pre.on ? 1 : 0);
    ui("tomar", TOMAR ? 1 : 0);
    ui("lados", estado.espejo ? 1 : 0);
    ui("logocapa", estado.logoCapa ? 1 : 0);
}

function init() {
    if (RAIZ === null) {
        var fp = this.patcher ? this.patcher.filepath : "";
        if (!fp) { status("Guarda el patch dentro de patches/ del repo o manda 'raiz <ruta>'."); return; }
        var d = fp.substring(0, fp.lastIndexOf("/"));
        RAIZ = d.substring(0, d.lastIndexOf("/"));
    }
    var c = leerJSON("patches/canciones.json");
    var p = leerJSON("patches/paletas.json");
    var m = leerJSON("patches/lpd8_map.json");
    if (!c) { status("Falta patches/canciones.json (corre tools/motor_config.py)"); return; }
    CANCIONES = c.canciones;
    LOGO = c.logo || null;
    FAMILIAS = [];
    if (p && p.familias) {
        for (var f = 0; f < p.familias.length; f++) {
            var fam = {nombre: p.familias[f].nombre, paletas: []};
            for (var q = 0; q < p.familias[f].paletas.length; q++) {
                var pp = p.familias[f].paletas[q], roles = {};
                for (var r in pp.roles) roles[r] = hex(pp.roles[r]);
                fam.paletas.push({nombre: pp.nombre, roles: roles, tono: tonoDe(roles)});
            }
            FAMILIAS.push(fam);
        }
    }
    MAPA = m;
    if (MAPA && !MAPA.pads_b && MAPA.pads) {   // banco B por defecto: notas del A + 8 (medido en The Hub)
        MAPA.pads_b = [];
        for (var k = 0; k < 8; k++) MAPA.pads_b.push({tipo: MAPA.pads[k].tipo, num: MAPA.pads[k].num + 8, canal: MAPA.pads[k].canal});
    }
    cache = {};
    uiForzar("menu", "clear");
    for (var i = 0; i < CANCIONES.length; i++) uiForzar("menu", "append", (i + 1) + ". " + CANCIONES[i].titulo);
    if (LOGO) {
        forzar(O_LOGO_L, ["m", "importmovie", RAIZ + "/" + LOGO.linea]); forzar(O_LOGO_L, ["m", "bang"]);
        forzar(O_LOGO_R, ["m", "importmovie", RAIZ + "/" + LOGO.relleno]); forzar(O_LOGO_R, ["m", "bang"]);
    }
    VIDEOS = {previa: existe("videos/previa.mp4") ? "videos/previa.mp4" : null};
    if (VIDEOS.previa) { forzar(O_V_PRE, ["m", "read", RAIZ + "/" + VIDEOS.previa]); forzar(O_V_PRE, ["m", "loop", 1]); }
    else post("motor.js: falta videos/previa.mp4 (python3 tools/assets.py pull)\n");
    logocapa(estado.logoCapa);
    actual = -1;
    estado.cambio = null;
    estado.cambioA = 1;
    cargar(0);
    sincronizarUI();
    post("motor.js v0.5 (The Grid): raíz " + RAIZ + " · " + CANCIONES.length + " canciones · " + FAMILIAS.length + " familias de paletas" +
         (LOGO ? " · logo" : " · SIN logo") + "\n");
}

function raiz(ruta) { RAIZ = ruta.replace(/\/$/, ""); init(); }

function tonoDe(roles) {
    // tono para entonar las capas de escena (que ya traen color): mezcla de luz y masa, sin oscurecer de más
    var c = [0, 1, 2].map(function (i) { return 0.5 * roles.luz[i] + 0.5 * roles.masa[i]; });
    var mx = Math.max(c[0], c[1], c[2], 0.001);
    return c.map(function (v) { return 0.35 + 0.65 * v / mx; });
}

// ---------------------------------------------------------------- canciones
function cargar(i) {
    var s = CANCIONES[i];
    if (!s) return;
    for (var k = 0; k < N_ESC; k++) {
        if (k < s.escena.length) {
            forzar(k, ["m", "importmovie", RAIZ + "/" + s.escena[k].archivo]);
            forzar(k, ["m", "bang"]);
        } else {
            forzar(k, ["v", "enable", 0]);
        }
        estado.giro[k] = 0;
    }
    for (var j = 0; j < N_TIN; j++) {
        if (j < s.tintas.length) {
            forzar(N_ESC + j, ["m", "importmovie", RAIZ + "/" + s.tintas[j].archivo]);
            forzar(N_ESC + j, ["m", "bang"]);
        } else {
            forzar(N_ESC + j, ["v", "enable", 0]);
        }
    }
    // videos de la canción (se leen detrás de la cortinilla)
    var ve = "canciones/" + s.id + "/video/entrada.mp4", vr = "canciones/" + s.id + "/video/recorrido.mp4";
    s.vEnt = existe(ve) ? ve : null;
    s.vRec = existe(vr) ? vr : null;
    if (!s.vEnt || !s.vRec) post("motor.js: " + s.id + " sin video de " + (!s.vEnt ? "entrada " : "") + (!s.vRec ? "recorrido" : "") + "\n");
    var e = estado;
    e.rec.on = false; e.rec.a = 0; e.rec.corre = false;
    forzar(O_V_REC, ["m", "stop"]); forzar(O_V_REC, ["v", "enable", 0]);
    if (s.vRec) { forzar(O_V_REC, ["m", "read", RAIZ + "/" + s.vRec]); forzar(O_V_REC, ["m", "loop", 1]); }
    prepararEntrada(s, actual >= 0 && !estado.pre.on);   // con previa puesta, la entrada se deja para cuando se quite
    actual = i;
    uiForzar("menu", "set", i);
    uiForzar("titulo", (i + 1) + ". " + s.titulo);
    uiForzar("guion", s.guion || "");
    for (k = 0; k < N_ESC; k++) { estado.dest[k] = 0; estado.destHasta[k] = 0; }
    gridSalida("/show/song", i + 1);
    informar();
}

function cancion(i) {
    i = Math.floor(i);
    if (i < 0 || i >= CANCIONES.length || i === actual) return;
    estado.cambio = {etapa: "sale", a: i, t: 0};
}

// entrada animada: se lee y queda en el primer cuadro; bang() la arranca cuando ya no hay cortinilla/negro encima
function prepararEntrada(s, si) {
    var e = estado;
    forzar(O_V_ENT, ["m", "stop"]);
    e.ent.on = false; e.ent.a = 0; e.ent.corre = false;
    if (si && s.vEnt && e.entAuto) {
        forzar(O_V_ENT, ["m", "read", RAIZ + "/" + s.vEnt]); forzar(O_V_ENT, ["m", "loop", 0]); forzar(O_V_ENT, ["m", "frame", 0]);
        e.ent.on = true; e.ent.a = 1; e.ent.t = 0;
    } else {
        forzar(O_V_ENT, ["v", "enable", 0]);
    }
}

function cortauto(v) { estado.cortAuto = v ? true : false; }
function entauto(v) { estado.entAuto = v ? true : false; }
function previa() {
    estado.pre.on = !estado.pre.on;
    // al quitar la previa arranca el show: la canción en curso entra con su animación (debajo del fundido de la previa)
    if (!estado.pre.on && actual >= 0) prepararEntrada(CANCIONES[actual], true);
    ui("previa", estado.pre.on ? 1 : 0); mostrarEfectos(); informar();
}
function cortinilla() { estado.cort.manual = !estado.cort.manual; informar(); }

// ---------------------------------------------------------------- bancos, perillas y pads
function cambiarBanco(b) {
    if (b === estado.banco) return;
    estado.banco = b;
    for (var k = 0; k < 7; k++) { P[b][k].pegado = false; P[b][k].ultimo = null; }
    mostrarBanco();
    informar();
}

function perilla(k, val, desdeMidi, banco) {
    var b = banco || estado.banco;
    var p = P[b][k];
    if (desdeMidi) {
        if (TOMAR && !p.pegado) {
            var cruzo = p.ultimo !== null && (p.ultimo - p.t) * (val - p.t) <= 0;
            if (Math.abs(val - p.t) < 0.06 || cruzo) p.pegado = true;
            p.ultimo = val;
            if (!p.pegado) {
                status("Banco " + b + " · perilla " + (k + 1) + " (" + PERILLAS[b][k] + "): gírala hasta " +
                       Math.round(p.t * 100) + "% para tomarla");
                return;
            }
            informar();
        }
        p.t = val;
    } else {
        p.t = val;
        p.pegado = false;
    }
    ui("dial" + b, k, r4(p.t));
    if (k === 7) { ui("dialA", 7, r4(p.t)); ui("dialB", 7, r4(p.t)); }
    if (b === "B" && (k === 5 || k === 6)) { ajSet(estado.foco, k - 5, p.t); mostrarFoco(); }
}

function pad(b, k, vel) {
    var on = vel > 0, e = estado;
    if (k === 0) { if (on) { e.negro = !e.negro; leds(); } if (on) informar(); return; }
    if (k === 1) { if (on) { escenaSegura(); informar(); } return; }
    if (b === "A") {
        switch (k) {
            case 2: if (on) e.flashA = Math.max(e.flashA, vel / 127); break;
            case 3: e.aislar = on; break;
            case 4: if (on) e.tintas = !e.tintas; break;
            case 5: if (on) golpeRegistro(vel / 127); break;
            case 6: if (on) tap(); break;
            case 7: if (on && FAMILIAS.length) { e.pal = (e.pal + 1) % FAMILIAS[e.fam].paletas.length; mostrarPaleta(); } break;
        }
    } else {
        if (!on) return;
        switch (k) {
            case 2: case 3: case 4: case 5: padCombo(k); break;
            case 6: e.logo.on = !e.logo.on; if (e.logo.on) e.logo.t0 = ahora(); encendido("logo", e.logo.on); break;
            case 7: if (FAMILIAS.length) { e.fam = (e.fam + 1) % FAMILIAS.length; e.pal = 0; mostrarPaleta(); } break;
        }
    }
    leds();
    if (on) informar();
}

// pares de pads del banco B: solos = su efecto; juntos (< 0.25 s) = la combinación
//   B3 Caleido + B4 Ondas = Prisma · B5 Arcoíris + B6 Túnel = Recorrido (video de la portada)
var PARES = {2: {par: 3, solo: "caleido", juntos: "prisma"}, 3: {par: 2, solo: "ondas", juntos: "prisma"},
             4: {par: 5, solo: "arcoiris", juntos: "recorrido"}, 5: {par: 4, solo: "tunel", juntos: "recorrido"}};
function padCombo(k) {
    var t = ahora(), c = estado.combo;
    if (c && c.k === PARES[k].par && t - c.t < COMBO_S) { estado.combo = null; accionFx(PARES[k].juntos); return; }
    if (c) { estado.combo = null; accionFx(PARES[c.k].solo); }   // el anterior no esperaba a este: se dispara ya
    estado.combo = {k: k, t: t};
}
function resolverCombo(t) {
    var c = estado.combo;
    if (c && t - c.t >= COMBO_S) { estado.combo = null; accionFx(PARES[c.k].solo); leds(); informar(); }
}
function accionFx(n) {
    if (n === "recorrido") { estado.rec.on = !estado.rec.on; encendido("recorrido", estado.rec.on); mostrarEfectos(); }
    else alternarFx(n);
}
function alternarFx(n) { estado.fx[n].on = !estado.fx[n].on; encendido(n, estado.fx[n].on); mostrarEfectos(); }

function escenaSegura() {
    var e = estado;
    e.negro = false; e.tintas = false; e.aislar = false; e.registro = 0;
    e.logo.on = false; e.cort.manual = false; e.combo = null;
    for (var i = 0; i < FX.length; i++) e.fx[FX[i]].on = false;
    e.rec.on = false;
    e.grid.viaje = null; e.ecoPulso = 0;
    for (var d = 0; d < N_ESC; d++) e.destHasta[d] = 0;
    if (e.ent.on) e.ent.t = Math.max(e.ent.t, ENTRADA_S - ENTRADA_FUNDE);   // la entrada se funde ya
    reiniciarPerillas();
    reiniciarAjustes();
    e.orden = [];
    for (var k = 0; k < 8; k++) { ui("dialA", k, r4(P.A[k].t)); ui("dialB", k, r4(P.B[k].t)); }
    ponerFoco("general");
    mostrarEfectos();
    leds();
}

function golpeRegistro(fuerza) {
    estado.registro = Math.max(estado.registro, 0.4 + 0.6 * fuerza);
    for (var j = 0; j < N_TIN; j++) {
        var ang = Math.random() * Math.PI * 2;
        estado.rr[j] = j === 0 ? [0, 0] : [Math.cos(ang), Math.sin(ang)];
    }
}

function tap() {
    var t = ahora(), e = estado;
    if (e.taps.length && t - e.taps[e.taps.length - 1] > 2) e.taps = [];
    e.taps.push(t);
    if (e.taps.length > 5) e.taps.shift();
    if (e.taps.length >= 2) {
        var dur = (e.taps[e.taps.length - 1] - e.taps[0]) / (e.taps.length - 1);
        e.bpm = clamp(60 / dur, 50, 200);
    }
    e.beat0 = t;
}

// ---------------------------------------------------------------- MIDI
function coincide(c, tipo, num, canal) {
    return c && c.tipo === tipo && c.num === num && (c.canal === 0 || c.canal === canal);
}
function note(tono, vel, canal) {
    if (aprender) { aprenderMsg("note", tono, vel); return; }
    if (!MAPA) return;
    for (var k = 0; k < 8; k++) {
        if (coincide(MAPA.pads[k], "note", tono, canal)) { cambiarBanco("A"); pad("A", k, vel); }
        if (MAPA.pads_b && coincide(MAPA.pads_b[k], "note", tono, canal)) { cambiarBanco("B"); pad("B", k, vel); }
    }
}
function cc(valor, num, canal) {
    if (aprender) { aprenderMsg("cc", num, valor); return; }
    if (!MAPA) return;
    for (var k = 0; k < 8; k++) {
        if (coincide(MAPA.perillas[k], "cc", num, canal)) perilla(k, valor / 127, true);
        if (coincide(MAPA.pads[k], "cc", num, canal)) { cambiarBanco("A"); pad("A", k, valor); }
        if (MAPA.pads_b && coincide(MAPA.pads_b[k], "cc", num, canal)) { cambiarBanco("B"); pad("B", k, valor); }
    }
}

function dial(b, k, v) { b = String(b); if (P[b] && P[b][k]) perilla(Math.floor(k), v, false, b); }

function uipad(b, k) {
    b = String(b); k = Math.floor(k);
    cambiarBanco(b);
    if (b === "A" && k === 3) { estado.aislarHasta = ahora() + 2; pad("A", 3, 127); return; }
    pad(b, k, 127);
    if (b === "A" && (k === 2 || k === 5)) pad(b, k, 0);
}

function key(a) {
    var e = estado;
    if (a >= 49 && a <= 53) cancion(a - 49);
    else if (a === 48) pad("A", 0, 127);
    else if (a === 32) pad("A", 2, 127);
    else if (a === 116) pad("A", 6, 127);
    else if (a === 102) { e.pantalla = e.pantalla ? 0 : 1; outlet(O_WORLD, "fullscreen", e.pantalla); }
    else if (a === 99) cortinilla();
    else if (a === 112) { alternarFx("prisma"); leds(); informar(); }
    else if (a === 108) { pad("B", 6, 127); }
    else if (a === 98) cambiarBanco(e.banco === "A" ? "B" : "A");
    else if (a === 114) { accionFx("recorrido"); leds(); informar(); }
    else if (a === 118) previa();
    else if (a === 103) foco("general");                       // g
    else if (a === 107) { alternarFx("caleido"); leds(); informar(); }   // k
    else if (a === 101) lados(!e.espejo);                      // e
    else if (a === 109) tomar(!TOMAR);                         // m
}

// ---------------------------------------------------------------- aprender LPD8 (24 pasos)
function aprenderMsg(tipo, num, valor) {
    var a = aprender;
    if (valor === 0) return;
    var clave = tipo + num;
    if (a.usados[clave]) return;
    if (a.paso < 8) a.nuevo.pads.push({tipo: tipo, num: num, canal: 0});
    else if (a.paso < 16) a.nuevo.pads_b.push({tipo: tipo, num: num, canal: 0});
    else { if (tipo !== "cc") return; a.nuevo.perillas.push({tipo: "cc", num: num, canal: 0}); }
    a.usados[clave] = true;
    a.paso++;
    if (a.paso >= 24) {
        MAPA = a.nuevo;
        MAPA._nota = "Aprendido desde el patch. pads = banco A (verde), pads_b = banco B (rojo). canal 0 = cualquiera.";
        var ok = escribirTexto("patches/lpd8_map.json", JSON.stringify(MAPA, null, 1));
        aprender = null;
        status("LPD8 aprendido" + (ok ? " y guardado en patches/lpd8_map.json" : " (no se pudo guardar el archivo)"));
        return;
    }
    pedirSiguiente();
}
function pedirSiguiente() {
    var a = aprender;
    if (a.paso < 8) status("APRENDER: banco A (luz VERDE) · toca el PAD " + (a.paso + 1) + " (" + PADS.A[a.paso] + ")");
    else if (a.paso < 16) status("APRENDER: cambia a banco B (luz ROJA) · toca el PAD " + (a.paso - 7) + " (" + PADS.B[a.paso - 8] + ")");
    else status("APRENDER: gira la PERILLA " + (a.paso - 15) + " (" + PERILLAS.A[a.paso - 16] + " / " + PERILLAS.B[a.paso - 16] + ")");
}
function anything() {
    if (messagename.indexOf("/grid/") === 0) {
        gridOSC(messagename, arguments.length ? arguments[0] : 1);
    } else if (messagename === "aprender") {
        aprender = {paso: 0, usados: {}, nuevo: {pads: [], pads_b: [], perillas: []}};
        pedirSiguiente();
    } else {
        post("motor.js: mensaje desconocido " + messagename + "\n");
    }
}

// ---------------------------------------------------------------- THE GRID (v0.5)
function gridSalida(dir, n) {
    if (!estado.grid.on) return;
    outlet(O_GRID, dir, n);
    if (dir === "/show/song" || n <= 2) post("THE GRID → " + dir + " " + n + " (al Grid Server)\n");
}
function grid(v) {
    var g = estado.grid;
    g.on = v ? true : false;
    if (!g.on && g.viaje) terminarViaje();
    ui("grid", g.on ? 1 : 0);
    if (g.on && actual >= 0) gridSalida("/show/song", actual + 1);
    informar();
}
// índice (en la canción actual) de la capa cuyo archivo termina en "_<nombre>.png"; −1 si no hay
function capaGrid(nombre) {
    var s = CANCIONES[actual];
    if (!s || !nombre) return -1;
    for (var k = 0; k < s.escena.length && k < N_ESC; k++) {
        var a = s.escena[k].archivo;
        if (a.substr(a.length - nombre.length - 5) === "_" + nombre + ".png") return k;
    }
    return -1;
}
function destacar(k) {
    if (k < 0) return;
    estado.destHasta[k] = ahora() + GRID_DEST_S;
}
function ponerFx(n, on) {
    if (estado.fx[n].on === on) return;
    estado.fx[n].on = on; encendido(n, on); mostrarEfectos();
}
function terminarViaje() {
    var g = estado.grid;
    if (g.viaje) ponerFx(g.viaje, false);
    g.viaje = null; g.viajeHasta = 0;
    leds();
}
function gridOSC(dir, v) {
    var g = estado.grid, partes = dir.split("/");    // ["", "grid", col, n]
    var col = partes[2], n = Math.floor(Number(partes[3]));
    // diagnóstico: cada toque que llega se ve en la Max Console
    post("THE GRID ← " + dir + " " + v + (g.on ? "" : "  (ignorado: The Grid apagado)") +
         (actual < 0 ? "  (ignorado: sin canción cargada)" : "") + "\n");
    if (!g.on || actual < 0) return;
    if (col === "lock") {
        g.lock[partes[3]] = v ? true : false;
        if (partes[3] === "vote" && v) terminarViaje();
        informar();
        return;
    }
    if (!(n >= 1 && n <= 3)) { post("motor.js: The Grid, mensaje desconocido " + dir + "\n"); return; }
    var tabla = GRID[CANCIONES[actual].id] || {verde: [], amarilla: []};
    g.toques++;
    if (col === "visual") {
        destacar(capaGrid(tabla.verde[n - 1]));
    } else if (col === "fx") {
        destacar(capaGrid(tabla.amarilla[n - 1]));
        if (n === 1) estado.flashA = Math.max(estado.flashA, 0.7);
        else if (n === 2) golpeRegistro(0.8);
        else estado.ecoPulso = 1;
    } else if (col === "vote") {
        var fx = GRID_VIAJE[n - 1];
        if (g.viaje && g.viaje !== fx) ponerFx(g.viaje, false);
        ponerFx(fx, true);
        g.viaje = fx;
        g.viajeHasta = ahora() + GRID_VIAJE_COMPASES * 4 * 60 / estado.bpm;
        leds();
        informar();
    } else {
        post("motor.js: The Grid, mensaje desconocido " + dir + "\n");
    }
}

// ---------------------------------------------------------------- interfaz
var COL_BANCO = {A: {on: [0.12, 0.32, 0.16, 1], off: [0.09, 0.13, 0.10, 1]},
                 B: {on: [0.40, 0.12, 0.12, 1], off: [0.14, 0.09, 0.09, 1]}};
function mostrarBanco() {
    var b = estado.banco;
    var ca = COL_BANCO.A[b === "A" ? "on" : "off"], cb = COL_BANCO.B[b === "B" ? "on" : "off"];
    uiForzar("panelA", ca[0], ca[1], ca[2], ca[3]);
    uiForzar("panelB", cb[0], cb[1], cb[2], cb[3]);
    uiForzar("banco", b === "A" ? "BANCO A · ESCENA (luz verde)" : "BANCO B · VIAJE (luz roja)");
}
function paletaActual() { return FAMILIAS.length ? FAMILIAS[estado.fam].paletas[estado.pal] : null; }
function mostrarPaleta() {
    var p = paletaActual();
    if (!p) return;
    uiForzar("paleta", FAMILIAS[estado.fam].nombre + " › " + p.nombre);
    var orden = ["papel", "masa", "segunda", "luz", "linea"];
    for (var i = 0; i < 5; i++) { var c = p.roles[orden[i]]; uiForzar("swatch", i, r2(c[0]), r2(c[1]), r2(c[2]), 1); }
}
function mostrarEfectos() {
    var l = [];
    for (var i = 0; i < FX.length; i++) if (estado.fx[FX[i]].on) l.push(FX_NOMBRE[FX[i]]);
    if (estado.logo && estado.logo.on) l.push("Logo");
    if (estado.rec && estado.rec.on) l.push("Recorrido");
    if (estado.pre && estado.pre.on) l.push("PREVIA");
    uiForzar("efectos", l.length ? l.join(" · ") : "sin efectos");
}
function leds() {
    var e = estado;
    ui("ledA", 0, e.negro ? 1 : 0); ui("ledA", 3, e.aislar ? 1 : 0); ui("ledA", 4, e.tintas ? 1 : 0);
    ui("ledB", 0, e.negro ? 1 : 0); ui("ledB", 2, e.fx.caleido.on ? 1 : 0); ui("ledB", 3, e.fx.ondas.on ? 1 : 0);
    ui("ledB", 4, e.fx.arcoiris.on ? 1 : 0); ui("ledB", 5, e.fx.tunel.on ? 1 : 0); ui("ledB", 6, e.logo.on ? 1 : 0);
    mostrarEfectos();
}
function informar() {
    if (aprender || actual < 0) return;
    var e = estado, b = e.banco;
    var sueltas = [];
    if (TOMAR) for (var k = 0; k < 8; k++) if (!P[b][k].pegado) sueltas.push(k + 1);
    status((actual + 1) + ". " + CANCIONES[actual].titulo +
           " | banco " + b + " | " + (e.tintas ? "TINTAS" : "escena") +
           " | " + Math.round(e.bpm) + " bpm" +
           (e.negro ? " | NEGRO" : "") + (e.cort.manual ? " | CORTINILLA" : "") +
           (e.espejo ? "" : " | lados de color") + (TOMAR ? " | tomar perillas" : "") +
           (sueltas.length ? " | perillas por tomar: " + sueltas.join(",") : "") +
           (e.grid.on ? " | THE GRID" + (e.grid.viaje ? ": viaje " + FX_NOMBRE[e.grid.viaje] : "") : ""));
}

// ---------------------------------------------------------------- animación (un cuadro)
function bang() {
    if (actual < 0) return;
    var t = ahora();
    var dt = clamp(t - tPrev, 0, 0.1);
    tPrev = t;
    var e = estado;
    var k, j, i;

    for (k = 0; k < 8; k++) {
        P.A[k].v = acerca(P.A[k].v, P.A[k].t, dt, TAU);
        if (k < 7) P.B[k].v = acerca(P.B[k].v, P.B[k].t, dt, TAU);
    }
    var KA = [], KB = [];
    for (k = 0; k < 8; k++) { KA.push(P.A[k].v); KB.push(P.B[k].v); }
    for (var fo in AJ) for (i = 0; i < 2; i++) AJV[fo][i] = acerca(AJV[fo][i], AJ[fo][i], dt, TAU);

    resolverCombo(t);
    if (e.aislarHasta && t > e.aislarHasta) { e.aislarHasta = 0; pad("A", 3, 0); leds(); }
    e.negroA = acerca(e.negroA, e.negro ? 1 : 0, dt, 0.25);
    e.tm = acerca(e.tm, e.tintas ? 1 : 0, dt, 0.3);
    e.aisA = acerca(e.aisA, e.aislar ? 1 : 0, dt, 0.25);
    e.flashA *= Math.exp(-dt / 0.12);
    // The Grid: destacados (suben rápido, bajan suave), estela del eco y fin del viaje
    var destMax = 0;
    for (k = 0; k < N_ESC; k++) {
        e.dest[k] = acerca(e.dest[k], t < e.destHasta[k] ? 1 : 0, dt, t < e.destHasta[k] ? 0.12 : 0.5);
        destMax = Math.max(destMax, e.dest[k]);
    }
    if (e.grid.viaje && t > e.grid.viajeHasta) { terminarViaje(); informar(); }
    e.registro *= Math.exp(-dt / 0.35);
    for (i = 0; i < FX.length; i++) {
        var f = e.fx[FX[i]];
        f.a = clamp(f.a + (f.on ? 1 : -1) * dt / FADE_FX, 0, 1);
    }
    e.logo.a = clamp(e.logo.a + (e.logo.on ? dt / 0.15 : -dt / 1.0), 0, 1);

    // cambio de canción: por cortinilla (marca) o por negro
    if (e.cambio) {
        e.cambio.t += dt;
        if (e.cambio.etapa === "sale") {
            if (e.cortAuto) {
                e.cort.auto = true;
                if (e.cort.a >= 0.99) { cargar(e.cambio.a); e.cambio.etapa = "entra"; e.cambio.t = 0; }
            } else {
                e.cambioA = Math.min(1, e.cambioA + dt / 0.4);
                if (e.cambioA >= 1) { cargar(e.cambio.a); e.cambio.etapa = "entra"; e.cambio.t = 0; }
            }
        } else if (e.cambio.t > (e.cortAuto ? 1.0 : 0)) {
            e.cort.auto = false;
            e.cambio = null;
        }
    } else {
        e.cambioA = Math.max(0, e.cambioA - dt / 0.6);
    }
    e.cort.a = clamp(e.cort.a + ((e.cort.manual || e.cort.auto) ? dt / 0.4 : -dt / 0.8), 0, 1);

    // --- videos: entrada (corre cuando ya no hay cortinilla/negro encima), recorrido y previa
    var s0 = CANCIONES[actual];
    if (e.ent.on) {
        if (!e.ent.corre && !e.cambio && !e.cort.auto) { forzar(O_V_ENT, ["m", "start"]); e.ent.corre = true; }
        if (e.ent.corre) e.ent.t += dt;
        e.ent.a = 1 - clamp((e.ent.t - (ENTRADA_S - ENTRADA_FUNDE)) / ENTRADA_FUNDE, 0, 1);
        if (e.ent.t >= ENTRADA_S) { e.ent.on = false; e.ent.a = 0; e.ent.corre = false; forzar(O_V_ENT, ["m", "stop"]); }
    }
    var quiereRec = e.rec.on && s0.vRec;
    e.rec.a = clamp(e.rec.a + (quiereRec ? dt : -dt) / 1.0, 0, 1);
    if (quiereRec && !e.rec.corre) { forzar(O_V_REC, ["m", "start"]); e.rec.corre = true; }
    if (!quiereRec && e.rec.corre && e.rec.a <= 0) { forzar(O_V_REC, ["m", "stop"]); e.rec.corre = false; }
    var quierePre = e.pre.on && VIDEOS.previa;
    e.pre.a = clamp(e.pre.a + (quierePre ? dt : -dt) / 1.5, 0, 1);
    if (quierePre && !e.pre.corre) { forzar(O_V_PRE, ["m", "start"]); e.pre.corre = true; }
    if (!quierePre && e.pre.corre && e.pre.a <= 0) { forzar(O_V_PRE, ["m", "stop"]); e.pre.corre = false; }

    var beats = (t - e.beat0) * e.bpm / 60;
    var fBeat = beats - Math.floor(beats);
    var fCompas = beats / 4 - Math.floor(beats / 4);
    var pulso = Math.exp(-fBeat * 5);
    // The Grid: compás al servidor (solo avanza; un tap que reinicia el pulso no cuenta como compás)
    var bi = Math.floor(beats / 4);
    if (e.grid.barIdx === null || bi < e.grid.barIdx) e.grid.barIdx = bi;
    else if (bi > e.grid.barIdx) {
        e.grid.barIdx = bi; e.grid.barN++;
        gridSalida("/show/bar", e.grid.barN);
        if (e.grid.barN % 4 === 1) gridSalida("/show/song", actual + 1);   // por si el servidor se reinició
    }
    e.ecoPulso *= Math.exp(-dt * e.bpm / 60 / 4);   // se va en ~2 compases
    if (e.ecoPulso < 0.03) e.ecoPulso = 0;
    var vel = Math.pow(2, (ajV("general", 0) - 0.5) * 2);   // velocidad general: ×0.5 … ×2 (foco General, K6)
    var viaje = suave(KB[4]);

    // encuadre (A-K1): zoom 1 = arte completo; 1.78 = llena el ancho 16:9; paneo lento
    var zoom = 1 + 0.78 * KA[0];
    var base = BASE * zoom;
    var panY = BASE * (zoom - 1) * 0.8 * Math.sin(2 * Math.PI * t / 45);
    var panX = 0.06 * KA[0] * Math.sin(2 * Math.PI * t / 60);

    // virar / separar / mover figuras (banco B)
    var V = (KB[0] - 0.5) * 2, Z = KB[1], MX = KB[2] - 0.5, MY = KB[3] - 0.5;

    // paleta (A-K7)
    var pal = paletaActual();
    var tono = pal ? lerp3([1, 1, 1], pal.tono, KA[6]) : [1, 1, 1];

    var s = CANCIONES[actual];

    // --- capas de escena
    for (k = 0; k < s.escena.length && k < N_ESC; k++) {
        var c = s.escena[k];
        var seed = k * 7.31 + actual * 3.7;
        var du = 0, dv = 0, esc = 1, rot = 0, a = 1, br = 1;
        switch (c.mov) {
            case "parallax":
                var amp = 0.035 * KA[1] * c.prof;
                du = amp * ruido(t * 0.11 + seed); dv = 0.6 * amp * ruido(t * 0.09 + seed * 2.3);
                break;
            case "flota":
                var af = 0.025 * KA[2];
                dv = af * Math.sin(2 * Math.PI * t / 5.5 + seed); du = 0.5 * af * ruido(t * 0.13 + seed);
                rot = 2.0 * KA[2] * ruido(t * 0.1 + seed * 1.7);
                break;
            case "respira":
                esc = 1 + 0.018 * KA[2] * (0.5 - 0.5 * Math.cos(2 * Math.PI * fCompas));
                break;
            case "baila":
                rot = 3.0 * KA[2] * Math.sin(2 * Math.PI * (beats / 2));
                esc = 1 + 0.01 * KA[2] * pulso;
                break;
            case "mece":
                rot = 2.5 * KA[4] * Math.sin(2 * Math.PI * t / 6 + seed);
                break;
            case "gira":
                e.giro[k] += dt * 6 * KA[4];
                rot = e.giro[k];
                break;
            case "titila":
                a = 1 - 0.7 * KA[3] * (0.5 + 0.5 * ruido(t * 2.3 + seed));
                break;
            case "fuego":
                a = 1 - 0.35 * KA[3] * (0.5 + 0.5 * ruido(t * 9 + seed));
                esc = 1 + 0.03 * KA[3] * (0.5 + 0.5 * ruido(t * 7 + seed * 3));
                br = 1 + 0.15 * KA[3] * ruido(t * 11 + seed);
                break;
        }
        // virar (parallax por profundidad), separar (lo cercano crece), mover figuras
        var pr = c.prof - 0.35;
        du += V * pr * 0.14;
        esc *= 1 + Z * Math.abs(pr) * 0.35;
        dv -= Z * pr * 0.05;
        if (c.figura) { du += MX * 0.3; dv += MY * 0.3; }
        if (k === 0) esc = Math.max(esc, 1 + 2.2 * (Math.abs(du) + Math.abs(dv))); // el fondo nunca deja orillas

        // The Grid: el destacado crece y brilla; lo demás se apaga un poco (sin volverse transparente)
        var dk = e.dest[k];
        esc *= 1 + 0.07 * dk;
        br *= (1 + 0.35 * dk) * (1 - 0.35 * destMax * (1 - dk));
        if (!c.figura && k > 0) a *= 1 - 0.85 * e.aisA;
        if (!c.figura && k === 0) br *= 1 - 0.6 * e.aisA;   // se oscurece sin volverse transparente (nada de negro)
        a *= 1 - e.tm;
        aplicar(k, c.pivote, du, dv, esc, rot, base, panX, panY,
                [clamp(tono[0] * br, 0, 1), clamp(tono[1] * br, 0, 1), clamp(tono[2] * br, 0, 1)], a);
    }

    // --- capas de tintas (color por FUNCIÓN: papel, luz, masa, segunda, linea)
    for (j = 0; j < s.tintas.length && j < N_TIN; j++) {
        var ti = s.tintas[j];
        var col = ti.color;
        if (pal && pal.roles[ti.rol]) col = lerp3(col, pal.roles[ti.rol], KA[6]);
        var off = 0.025 * e.registro;
        var deriva = j === 0 ? 0 : 0.004 * KA[1];
        var du2 = off * e.rr[j][0] + deriva * ruido(t * 0.5 + j * 2.1);
        var dv2 = off * e.rr[j][1] + deriva * ruido(t * 0.43 + j * 3.3);
        aplicar(N_ESC + j, [0, 0], du2, dv2, 1, 0, base, panX, panY, col, e.tm);
    }

    // --- marco: barras a los lados del arte cuadrado, del color de la tinta dominante ("masa") de la canción,
    //     un poco más oscuro para que el arte destaque; sigue a la paleta con K7. Nunca negro.
    var mc = colorMarco(s, pal, KA[6], tono, e.tm);
    enviar(O_MARCO_I, ["position", r4(panX - base - 2), 0, 0]);
    enviar(O_MARCO_D, ["position", r4(panX + base + 2), 0, 0]);
    enviar(O_MARCO_I, ["color", r4(mc[0]), r4(mc[1]), r4(mc[2]), 1]);
    enviar(O_MARCO_D, ["color", r4(mc[0]), r4(mc[1]), r4(mc[2]), 1]);

    // --- efectos psicodélicos (shader): cantidad = encendido (fundido) × Viaje; ajustes de cada efecto (foco)
    function cant(n) { return e.fx[n].a * (0.3 + 0.7 * viaje); }
    // ondas: reloj propio (velocidad ×0.25 … ×4) y frecuencia ×0.4 … ×2.5
    e.tOndas += dt * vel * Math.pow(2, (ajV("ondas", 0) - 0.5) * 4);
    var frec = Math.pow(2, (ajV("ondas", 1) - 0.5) * 2.6);
    // caleido: giro (0.25 = quieto, 0.5 = 7.5° por beat, 1 = 22.5°; abajo de 0.25 gira al revés) y gajos 3 … 12
    e.giroK += dt * vel * (e.bpm / 60) * (Math.PI / 24) * (ajV("caleido", 0) - 0.25) * 4;
    e.gajos = acerca(e.gajos, GAJOS[Math.round(ajGet("caleido", 1) * (GAJOS.length - 1))], dt, 0.25);
    // arcoíris: reloj propio
    e.tArco += dt * vel * Math.pow(2, (ajV("arcoiris", 0) - 0.5) * 4);
    // prisma: apertura ×0.35 … ×2.8; pulso = cuánto lo abre el beat (también empuja las ondas)
    var apertura = Math.pow(2, (ajV("prisma", 0) - 0.5) * 3);
    var pulsoFx = pulso * ajV("prisma", 1) * 2;
    // lados en espejo: orillas del arte cuadrado (siguen al encuadre); la previa 16:9 no se refleja
    e.espA = clamp(e.espA + (e.espejo ? dt : -dt) / FADE_FX, 0, 1);
    enviar(O_FX, ["param", "espejo", r4(e.espA * (1 - e.pre.a))]);
    enviar(O_FX, ["param", "ladoi", r4(panX - base)]);
    enviar(O_FX, ["param", "ladod", r4(panX + base)]);
    enviar(O_FX, ["param", "tondas", r4(e.tOndas % 1000)]);
    enviar(O_FX, ["param", "ondas", r4(cant("ondas"))]);
    enviar(O_FX, ["param", "ondasfrec", r4(frec)]);
    enviar(O_FX, ["param", "caleido", r4(cant("caleido"))]);
    enviar(O_FX, ["param", "gajos", r4(e.gajos)]);
    enviar(O_FX, ["param", "giro", r4(e.giroK % (2 * Math.PI))]);
    enviar(O_FX, ["param", "prisma", r4(cant("prisma") * apertura)]);
    enviar(O_FX, ["param", "arcoiris", r4(cant("arcoiris"))]);
    enviar(O_FX, ["param", "tarco", r4(e.tArco % 1000)]);
    enviar(O_FX, ["param", "tono", r4(ajV("general", 1))]);
    enviar(O_FX, ["param", "pulso", r2(pulsoFx)]);
    // logo fuera del centro + caleido: el caleido solo lee el centro y lo escondería → se pone limpio encima
    var lejosLogo = Math.min(1, Math.abs(e.logoXY[0]) / 1.1 + Math.abs(e.logoXY[1]) / 0.6);
    enviar(O_FX, ["param", "logoencima", r4(clamp(cant("caleido") * 1.3, 0, 1) * lejosLogo)]);

    // --- eco dub (A-K6) y túnel (B6): el cuadro anterior encima, más grande y girando
    var tun = cant("tunel");
    var eco = Math.max(KA[5], 0.75 * tun, 0.7 * e.ecoPulso);   // + estela de la amarilla 3 (The Grid)   // túnel: estela legible, sin volverse mancha
    if (eco > 0.01) {
        // feedback: cada cuadro gira y agranda un poco el ANTERIOR; la espiral sale de la recursión.
        // (un ángulo acumulado giraría el cuadro completo y dejaría ver las esquinas del marco)
        // túnel: K6 giro (izq./der.; centro = sin giro) · K7 profundidad (cuánto crece cada cuadro)
        var ez = 1 + 0.015 * eco + tun * lerp(0.01, 0.09, ajV("tunel", 1));
        var tgiro = (ajV("tunel", 0) - 0.5) * 8;
        enviar(O_ECO, ["enable", 1]);
        enviar(O_ECO, ["scale", r4(BASE * ASPECTO * ez), r4(BASE * ez), 1]);
        enviar(O_ECO, ["rotatexyz", 0, 0, r4(0.4 * eco * ruido(t * 0.2) + tgiro * tun * Math.min(vel, 1.5))]);
        enviar(O_ECO, ["color", 1, 1, 1, r4(0.92 * eco)]);
    } else {
        enviar(O_ECO, ["enable", 0]);
    }

    // --- logo y cortinilla
    var ca = e.cort.a, la = Math.max(e.logo.a, ca);
    var combo = COMBOS[Math.floor(beats) % COMBOS.length];
    if (ca > 0.002) {
        var cb = hex(combo[0]);
        enviar(O_CORT, ["enable", 1]);
        enviar(O_CORT, ["color", r4(cb[0]), r4(cb[1]), r4(cb[2]), r4(ca)]);
    } else {
        enviar(O_CORT, ["enable", 0]);
    }
    // logo: K6 = lugar (anillo de 9), K7 = color; ambos se deslizan, nunca saltan. La cortinilla lo centra.
    var lp = LOGO_POS[idxLogoPos(ajGet("logo", 0))], lc = LOGO_COL[idxLogoCol(ajGet("logo", 1))];
    var objXY = ca > 0.5 ? [0, 0] : [lp[0], lp[1]];
    e.logoXY = [acerca(e.logoXY[0], objXY[0], dt, 0.35), acerca(e.logoXY[1], objXY[1], dt, 0.35)];
    var objRel, objLin;
    if (lc[1]) { objRel = hex(lc[1]); objLin = hex(lc[2]); }
    else if (lc[0] === "Paleta" && pal) { objRel = pal.roles.luz; objLin = pal.roles.linea; }
    else { objRel = hex(combo[1]); objLin = [0, 0, 0]; }                 // Ciclo (o Paleta sin paletas)
    if (ca > 0.5) { objRel = hex(combo[1]); objLin = [0, 0, 0]; }
    if (!e.logoRel || la <= 0.002) { e.logoRel = objRel; e.logoLin = objLin; }
    e.logoRel = [0, 1, 2].map(function (q) { return acerca(e.logoRel[q], objRel[q], dt, 0.3); });
    e.logoLin = [0, 1, 2].map(function (q) { return acerca(e.logoLin[q], objLin[q], dt, 0.3); });
    if (LOGO && la > 0.002) {
        var te = t - e.logo.t0;
        var rebote = e.logo.on ? 1 + 0.35 * Math.exp(-te * 5) * Math.cos(te * 12) : 1;
        var lejos = Math.min(1, Math.abs(e.logoXY[0]) / 1.1 + Math.abs(e.logoXY[1]) / 0.6);   // fuera del centro, más chico
        var half = lerp(lerp(0.55, 0.42, lejos), 0.75, ca) * rebote * (1 + 0.03 * pulso);
        var bob = 0.01 * Math.sin(2 * Math.PI * t / 4);
        var planos = [[O_LOGO_L, e.logoLin], [O_LOGO_R, e.logoRel]];
        for (i = 0; i < 2; i++) {
            var o = planos[i][0], cl = planos[i][1];
            enviar(o, ["v", "enable", 1]);
            enviar(o, ["v", "position", r4(e.logoXY[0]), r4(e.logoXY[1] + bob), 0]);
            enviar(o, ["v", "scale", r4(half), r4(half / LOGO.aspecto), 1]);
            enviar(o, ["v", "color", r4(cl[0]), r4(cl[1]), r4(cl[2]), r4(la)]);
        }
    } else {
        enviar(O_LOGO_L, ["v", "enable", 0]);
        enviar(O_LOGO_R, ["v", "enable", 0]);
    }

    // --- planos de video (cuadrados como el arte, con el mismo encuadre; la previa llena la ventana 16:9)
    planoVideo(O_V_ENT, e.ent.on ? e.ent.a : 0, base, panX, panY, 1);
    planoVideo(O_V_REC, e.rec.a * ajV("recorrido", 1), base, panX, panY, 1);
    enviar(O_V_REC, ["m", "rate", r2(lerp(0.4, 1.6, ajV("recorrido", 0)))]);
    planoVideo(O_V_PRE, e.pre.a, BASE, 0, 0, ASPECTO);

    // --- flash y negro (Master = K8, compartido)
    enviar(O_FLASH, ["color", 1, 1, 1, r4(e.flashA)]);
    var negro = Math.max(e.negroA, 1 - KA[7], e.cambioA);
    enviar(O_NEGRO, ["color", 0, 0, 0, r4(clamp(negro, 0, 1))]);

    // --- interfaz: punto que late con el beat
    var lb = 0.15 + 0.85 * pulso;
    ui("beat", r2(lb), r2(lb * 0.8), r2(0.1), 1);
}

// color del marco = tinta "masa" de la canción. En modo escena se entona igual que la imagen (tono);
// en modo tintas toma la paleta completa, como las tintas. Más oscuro (×0.72) para que el arte destaque.
function colorMarco(s, pal, mezcla, tono, tm) {
    var c = [0.53, 0.35, 0.32];   // vino, por si la canción no tiene tinta "masa"
    for (var j = 0; j < s.tintas.length; j++) if (s.tintas[j].rol === "masa") c = s.tintas[j].color;
    var esc = [c[0] * tono[0], c[1] * tono[1], c[2] * tono[2]];
    var tin = (pal && pal.roles.masa) ? lerp3(c, pal.roles.masa, mezcla) : c;
    var m = lerp3(esc, tin, tm);
    return [clamp(m[0] * 0.72, 0, 1), clamp(m[1] * 0.72, 0, 1), clamp(m[2] * 0.72, 0, 1)];
}

function planoVideo(o, a, sy, px, py, aspecto) {
    if (a < 0.002) { enviar(o, ["v", "enable", 0]); return; }
    enviar(o, ["v", "enable", 1]);
    enviar(o, ["v", "position", r4(px), r4(py), 0]);
    enviar(o, ["v", "scale", r4(sy * aspecto), r4(sy), 1]);
    enviar(o, ["v", "color", 1, 1, 1, r4(clamp(a, 0, 1))]);
}

function aplicar(o, piv, du, dv, esc, rot, base, panX, panY, col, a) {
    if (a < 0.002) { enviar(o, ["v", "enable", 0]); return; }
    enviar(o, ["v", "enable", 1]);
    var th = rot * Math.PI / 180;
    var pu = piv[0], pv = piv[1];
    var rpu = pu * Math.cos(th) - pv * Math.sin(th);
    var rpv = pu * Math.sin(th) + pv * Math.cos(th);
    var cx = panX + base * (du + pu - esc * rpu);
    var cy = panY + base * (dv + pv - esc * rpv);
    enviar(o, ["v", "position", r4(cx), r4(cy), 0]);
    enviar(o, ["v", "scale", r4(base * esc), r4(base * esc), 1]);
    enviar(o, ["v", "rotatexyz", 0, 0, r4(rot)]);
    enviar(o, ["v", "color", r4(col[0]), r4(col[1]), r4(col[2]), r4(clamp(a, 0, 1))]);
}
