// El libro de FOKS (20-dic-2026): tapa dura que se abre, hojas que se curvan al pasar y un vídeo pegado en cada capítulo.
"use strict";
const CAPS = [
  ["01_instalar", "Instalar FOKS", "Un archivo, un código y dos clics.", "Si Windows avisa, tranquilo: sale con los programas nuevos. Pulsa «Más información» y luego «Ejecutar de todas formas»."],
  ["02_primer_dia", "El primer día", "Dos preguntas y FOKS te propone un horario.", "El primer día puedes cambiarlo todo las veces que quieras. Desde el segundo, cada horario tiene sus horas."],
  ["03_horario", "Horario", "Cuándo se bloquea y cuándo se apaga, cada día.", "A las 10:00 se cierra con candado hasta medianoche. El sábado queda abierto todo el día."],
  ["04_bloqueo", "La pantalla de bloqueo", "Llega la hora y toca descansar.", "¿Una emergencia de verdad? Busca el punto diminuto de abajo a la derecha. Son 100 pantallas, y queda apuntado en tu diario."],
  ["05_apps", "Apps y juegos", "Cada uno, su hora y su tiempo. FOKS lo cumple por ti.", "Los horarios de las apps se cambian de 10:00 a 15:00. Bajar el tiempo, cuando quieras."],
  ["06_calendario", "Calendario", "Tu semana en bloques que se arrastran.", "¿Te ha salido una buena semana? Pulsa «Copiar esta semana a la siguiente» y la tienes repetida."],
  ["07_tareas", "Tareas", "Lo de hoy, siempre a la vista en el escritorio.", "Caben 6 tareas por bloque y 6 subtareas en cada una. Menos es más."],
  ["08_diario", "Diario", "Escribe un poco cada día. Un librito lo guarda todo.", "También puedes escribir desde la pantalla de bloqueo: acaba en el mismo librito."],
  ["09_reloj", "Reloj", "La hora, y lo que le queda a tu bloque.", "Ctrl y un clic en el reloj pequeño lo ponen en grande otra vez."],
  ["10_barra", "Tu barra de apps", "Las que más usas, juntas y donde tú digas.", "Caben 8 apps. Para quitar una, clic derecho encima."],
  ["11_avisos", "Avisos", "Un toque abajo a la derecha, a la hora que digas.", "Marca «1 h», «30′» o «15′» y te avisará también antes."],
  ["12_equipo", "Equipo y Escudo", "Qué gasta tu ordenador, y si un archivo es de fiar.", "Cuando el Escudo consulta fuera, envía solo la huella del archivo. El archivo no sale de tu ordenador."],
  ["13_novedades", "Se actualiza solo", "Cuando hay algo nuevo, te lo dice. Un clic y listo.", "Tus horarios, tus tareas y tu diario se quedan como estaban."]
].filter(c => VID[c[0]]).map((c, i) => ({ id: c[0], n: i + 1, t: c[1], s: c[2], c: c[3], ...VID[c[0]] }));
const $ = s => document.querySelector(s), QUIETO = matchMedia("(prefers-reduced-motion: reduce)").matches;
const MIRA = '<svg class="mira" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="40" pathLength="360" stroke-dasharray="66 24" transform="rotate(12 50 50)"/><circle cx="50" cy="50" r="15"/></svg>';
$("#portada").innerHTML = `<span class="eti">El libro de</span><span class="tit">F${MIRA}KS</span><span class="raya"></span>${MIRA}<span class="pie">Cómo se usa, paso a paso</span>`;

// ------------------------------------------------------------- páginas ---
const pie = n => `<div class="pie">${n}</div>`, cab = t => `<div class="cab"><span>${t}</span><span>FOKS</span></div>`;
const pasos = c => `<div class="pasos">${c.pasos.map((p, i) => `<button class="paso" data-paso="${i}"><b>${i + 1}</b><span>${p.texto}</span><i></i></button>`).join("")}</div>`;
const foto = c => `<div class="foto"><button class="marco" data-grande aria-label="Ver en grande: ${c.t}"><img src="videos/${c.id}.jpg" alt=""></button></div>`;
const nota = c => `<div class="nota"><b>Consejo</b>${c.c}</div>`;
const LUPA = '<svg viewBox="0 0 24 24"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg>';
const indice = () => `<nav class="indice" aria-label="Capítulos">${[...CAPS.map(c => [c.n, c.t]), [CAPS.length + 1, "Preguntas"]].map(([n, t]) => `<button data-ir="${n}"><em>${n}</em><span>${t}</span><s></s><small>${UNO ? "" : n * 2}</small></button>`).join("")}</nav>`;
const DUDAS = [
  ["¿Puedo cerrar FOKS?", "Sí, desde la versión 1.0.1: clic derecho en su icono, junto al reloj de Windows, y «Cerrar FOKS». Vuelve al encender el ordenador."],
  ["¿Dónde están mis datos?", "En tu ordenador. Tu diario, tus tareas y tus horarios no se suben a ningún sitio."],
  ["He perdido el código de invitación", "Pídeselo a quien te invitó. Solo hace falta una vez por ordenador."],
  ["¿Qué pasa con lo que tengo abierto?", "Al bloquearse, Word, Excel y PowerPoint se guardan solos. Lo demás, guárdalo cuando salga el aviso."],
  ["¿Cómo lo quito?", "En Windows: Configuración, Aplicaciones instaladas, FOKS, Desinstalar."]];
const dudas = l => `<dl class="dudas">${l.map(d => `<div><dt>${d[0]}</dt><dd>${d[1]}</dd></div>`).join("")}</dl>`;
const HORAS = `<table class="horas"><tr><th>Qué</th><th>Cuándo se puede cambiar</th></tr><tr><td>Horario de bloqueo</td><td>De 00:00 a 10:00. El sábado, todo el día.</td></tr><tr><td>Horario de apps</td><td>De 10:00 a 15:00. Bajar el tiempo, siempre.</td></tr><tr><td>Lo demás</td><td>Cuando quieras.</td></tr><tr><td>Tu primer día</td><td>Todo, a cualquier hora.</td></tr></table>`;
const BAJAR = `<a class="bajar" href="https://github.com/danvintedmodel-code/foks/releases/latest/download/FOKS.exe">Descargar FOKS para Windows</a>`;
let UNO = false, PLIEGOS = [];   // pliego = [izquierda, derecha, capítulo]. En el móvil, solo derecha
function componer() {
  const L = CAPS.length + 1;
  PLIEGOS = UNO ? [
    ["", `<div class="pag">${cab("Índice")}<h3>Qué quieres aprender</h3>${indice()}</div>`],
    ...CAPS.map(c => ["", `<div class="pag">${cab("Capítulo " + c.n)}<h2 style="margin-top:.55em">${c.t}</h2><p class="intro">${c.s}</p>${foto(c)}<div class="raya"></div>${pasos(c)}${nota(c)}</div>`, c]),
    ["", `<div class="pag">${cab("Capítulo " + L)}<h3>Preguntas</h3>${dudas(DUDAS)}${BAJAR}</div>`]
  ] : [
    [`<div class="pag guarda">${MIRA}<h1>Bienvenido a FOKS</h1><p>Horarios, límites y calma para tu ordenador. Este libro te enseña a usarlo en pocos minutos.</p></div>`,
      `<div class="pag">${cab("Índice")}<h3>Qué quieres aprender</h3>${indice()}${pie(1)}</div>`],
    ...CAPS.map(c => [`<div class="pag">${cab("Capítulo " + c.n)}<div class="num">${c.n}</div><h2>${c.t}</h2><p class="intro">${c.s}</p><div class="raya"></div>${pasos(c)}${pie(c.n * 2)}</div>`,
      `<div class="pag">${cab(c.t)}${foto(c)}<button class="ampliar" data-grande>${LUPA}Ver en grande</button>${nota(c)}${pie(c.n * 2 + 1)}</div>`, c]),
    [`<div class="pag">${cab("Capítulo " + L)}<div class="num">${L}</div><h2>Preguntas</h2><div class="raya"></div>${dudas(DUDAS.slice(0, 4))}${pie(L * 2)}</div>`,
      `<div class="pag">${cab("Preguntas")}<h3>Cuándo se puede cambiar cada cosa</h3>${HORAS}${dudas(DUDAS.slice(4))}${BAJAR}${pie(L * 2 + 1)}</div>`]
  ];
}

// --------------------------------------------------- estado y medidas ---
let k = 0, A = 0, Aobj = 0, tA = 0, deA = 0, vuelos = [], H = 700, P = 640, mx = 0, my = 0, rx = 0, ry = 0, abierto = false, pendiente = 0;   // A: 0 cerrado → 1 abierto
const der = $("#hDer"), izq = $("#hIzq"), LUZ = '<div class="luz"></div><div class="som"></div>';
function medir() {
  const w = innerWidth, h = innerHeight, antes = UNO;
  UNO = w < 860 || w / h < 1.12;
  if (UNO) { H = Math.min(h - 100, 900); P = Math.min(w - 24, H * .74); } else { H = Math.min(h - 128, (w - 70) / 1.82, 1280); P = H * .91; }
  H = Math.round(H); P = Math.round(P);
  const r = document.documentElement; r.style.setProperty("--h", H + "px"); r.style.setProperty("--p", P + "px"); r.classList.toggle("uno", UNO);
  if (antes !== UNO || !PLIEGOS.length || vuelos.length) { vuelos.forEach(v => v.el.remove()); vuelos = []; dedo = null; componer(); k = Math.min(k, PLIEGOS.length - 1); pintar(); }
  pide();
}
function pon(el, html) { if (el._h !== html) { el._h = html; el.innerHTML = html + LUZ; } }
function pintar() { pon(izq, PLIEGOS[k][0]); pon(der, PLIEGOS[k][1]); mandos(); if (abierto && A === 1) video(); }
function mandos() {
  const c = PLIEGOS[k][2]; $("#donde").textContent = c ? `${c.n}. ${c.t}` : k ? "Preguntas" : "Índice";
  $("#bAnt").disabled = k === 0; $("#bSig").disabled = k === PLIEGOS.length - 1;
  izq.inert = der.inert = !abierto; $("#portada").inert = abierto;
  if (abierto) history.replaceState(null, "", "#" + (c ? c.id.slice(3) : k ? "preguntas" : "indice"));
}

// -------------------------------------------------------------- vídeo ---
let V = null, G = null, vuelve = null;
function enlaza(v, c, caja) { const B = [...caja.querySelectorAll(".paso")]; B.forEach((b, i) => b.onclick = () => { if (performance.now() - movido < 120) return; v.currentTime = c.pasos[i].t + .03; v.play(); pide(); }); return B; }
const quita = () => { if (V) { V.v.pause(); V.v.remove(); V = null; } };
function video() {
  quita(); const c = PLIEGOS[k][2]; if (!c) return;
  const v = document.createElement("video"); v.muted = v.loop = v.playsInline = true; v.preload = "auto"; v.src = `videos/${c.id}.mp4`; v.style.opacity = 0;
  v.addEventListener("playing", () => { v.style.opacity = 1; pide(); }, { once: true });
  der.querySelector(".marco").appendChild(v); V = { v, c, B: enlaza(v, c, UNO ? der : izq) };
  if (!QUIETO) v.play().catch(() => 0);
}
function pasoVideo(x) { const t = x.v.currentTime; x.B.forEach((b, i) => { const a = i ? x.c.pasos[i].t : 0, z = (x.c.pasos[i + 1] || { t: x.c.segundos + 1 }).t, on = t >= a && t < z; b.classList.toggle("on", on); b.lastChild.style.transform = `scaleX(${on ? Math.min(1, (t - a) / (Math.min(z, x.c.segundos) - a)) : 0})`; }); }
function grande() {
  const c = PLIEGOS[k][2], g = $("#grande"); if (!c || G) return; vuelve = document.activeElement; if (V) V.v.pause();
  g.innerHTML = `<header><h2>${c.t}</h2><button class="x">Volver al libro</button></header><div class="gc"><div class="marco"><video loop playsinline src="videos/${c.id}.mp4" poster="videos/${c.id}.jpg"></video></div>${pasos(c)}</div>`;
  const v = g.querySelector("video"); v.muted = true; v.currentTime = V ? V.v.currentTime : 0; if (QUIETO) v.controls = true; else v.play().catch(() => 0);
  v.addEventListener("playing", pide); G = { v, c, B: enlaza(v, c, g) }; g.inert = false; g.classList.add("ver"); const x = g.querySelector(".x"); x.onclick = chico; x.focus(); pide();
}
function chico() { const g = $("#grande"); if (!G) return; G.v.pause(); if (V) { V.v.currentTime = G.v.currentTime; if (!QUIETO) V.v.play().catch(() => 0); } G = null; g.classList.remove("ver"); g.inert = true; if (vuelve && vuelve.focus) vuelve.focus({ preventScroll: true }); pide(); }

// ------------------------------------------------- la hoja que se curva ---
const N = 14, NEGRO = (a, b, g) => `linear-gradient(${g}deg,rgba(28,19,6,${a.toFixed(3)}),rgba(28,19,6,${b.toFixed(3)}))`;
function volar(de, a) {   // pliegos vecinos. Delante: la derecha del menor; detrás: la izquierda del mayor
  const m = Math.min(de, a), el = document.createElement("div"), W = (P - 9) / N, T = []; el.className = "vuelo"; el.inert = true;
  let padre = el;
  for (let i = 0; i < N; i++) {
    const t = document.createElement("div"); t.className = "tira"; t.style.width = W + "px";
    t.innerHTML = `<div class="fr"><div class="den" style="left:${-i * W}px">${PLIEGOS[m][1]}<div class="luz"></div></div><u></u></div><div class="tr"><div class="den" style="left:${-(N - 1 - i) * W}px">${PLIEGOS[m + 1][0]}<div class="luz"></div></div><u></u></div>`;
    padre.appendChild(t); padre = t; T.push({ t, u: t.querySelectorAll(":scope>div>u") });
  }
  $("#libro").appendChild(el);
  return { el, T, W, p: a > de ? 0 : 1, z: 0 };   // p: 0 a la derecha, 1 a la izquierda
}
function doblar(v, z) {
  const s = Math.sin(Math.PI * v.p), base = -180 * v.p, curva = -66 * s, R = Math.PI / 180; let antes = 0;
  const ang = q => Math.max(0, Math.min(Math.PI, -(base + curva * (q * q * 1.15 - .42)) * R)), fr = q => .4 * Math.sin(Math.min(ang(q), Math.PI / 2)) ** 1.6, tr = q => .32 * Math.sin(Math.min(Math.PI - ang(q), Math.PI / 2)) ** 1.6;
  v.el.style.transform = `translateZ(${z}px)`;
  v.T.forEach((x, i) => {
    const q = i / (N - 1), a = base + curva * (q * q * 1.15 - .42), m = .5 / (N - 1);
    x.t.style.transform = `translateX(${i ? v.W : 0}px) rotateY(${a - antes}deg)`; antes = a;
    x.u[0].style.background = NEGRO(fr(q - m), fr(q + m), 90); x.u[1].style.background = NEGRO(tr(q - m), tr(q + m), 270);   // la sombra sigue de una tira a otra, sin franjas
  });
}
const sale = p => p < .5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2, ocupado = () => vuelos.length || A !== 1;
function descubre(d, a) { if (V) V.v.pause(); if (d > 0) pon(der, PLIEGOS[a][1]); else pon(izq, PLIEGOS[a][0]); k = a; mandos(); pide(); }
function ir(a) {
  a = Math.max(0, Math.min(PLIEGOS.length - 1, a)); if (a === k || ocupado()) return;
  if (QUIETO) { k = a; pintar(); return; }
  const de = k, d = Math.sign(a - de), n = Math.min(5, Math.abs(a - de));   // a un capítulo lejano: 5 hojas seguidas como mucho
  for (let i = 0; i < n; i++) { const q = i === n - 1 ? a - d : de + d * i, v = volar(q, q + d); v.auto = { t0: performance.now() + i * 95, ms: 1050, de: v.p, a: d > 0 ? 1 : 0 }; v.z = i; vuelos.push(v); }
  descubre(d, a);
}
// arrastrar la hoja con el dedo o el ratón
let dedo = null, movido = 0;
$("#sala").addEventListener("pointerdown", e => { if (ocupado() || QUIETO || e.button || G) return; dedo = { x: e.clientX, y: e.clientY, id: e.pointerId }; });
$("#sala").addEventListener("dragstart", e => e.preventDefault());
addEventListener("pointermove", e => {
  if (e.pointerType === "mouse") { mx = e.clientX / innerWidth * 2 - 1; my = e.clientY / innerHeight * 2 - 1; pide(); }
  if (!dedo || e.pointerId !== dedo.id) return; const dx = e.clientX - dedo.x;
  if (!dedo.v) {
    if (Math.abs(dx) < 9 || Math.abs(dx) < Math.abs(e.clientY - dedo.y)) return;
    const d = dx < 0 ? 1 : -1, a = k + d; if (a < 0 || a >= PLIEGOS.length) { dedo = null; return; }
    Object.assign(dedo, { v: volar(k, a), d, de: k }); vuelos.push(dedo.v); descubre(d, a); document.body.style.userSelect = "none";
  }
  dedo.q = Math.max(0, Math.min(1, -dedo.d * dx / (P * (UNO ? .9 : 1.5)))); dedo.v.p = dedo.d > 0 ? dedo.q : 1 - dedo.q; pide();
});
function suelta(e) {
  if (!dedo || e.pointerId !== dedo.id) return; const x = dedo; dedo = null; document.body.style.userSelect = ""; if (!x.v) return; movido = performance.now();
  const sigue = x.q > .2 && e.type === "pointerup", fin = sigue === x.d > 0 ? 1 : 0;
  x.v.auto = { t0: performance.now(), ms: 260 + 620 * Math.abs(fin - x.v.p), de: x.v.p, a: fin, suave: 1 }; if (!sigue) x.v.atras = x.de; pide();
}
addEventListener("pointerup", suelta); addEventListener("pointercancel", suelta);

// -------------------------------------------------------------- pintar ---
let vivo = 0; const pide = () => { if (!vivo) vivo = requestAnimationFrame(cuadro); };
const S = (id, t) => { document.getElementById(id).style.transform = t; };
function cuadro(ahora) {
  vivo = 0; let mas = false;
  if (A !== Aobj) {
    const p = QUIETO ? 1 : Math.max(0, Math.min(1, (ahora - tA) / 1600)); A = p >= 1 ? Aobj : deA + (Aobj - deA) * p; mas = true;
    if (A === 1) { mandos(); video(); if (pendiente) { const x = pendiente; pendiente = 0; setTimeout(() => ir(x), 200); } }
  }
  const e = sale(A), gira = sale(Math.max(0, Math.min(1, (A - .1) / .9))), q = 1 - e, plano = UNO ? 0 : 1, ya = gira > .9995;
  if (!QUIETO) { const X = -my * 1.6, Y = mx * 2.2; rx += (X - rx) * .08; ry += (Y - ry) * .08; if (Math.abs(X - rx) + Math.abs(Y - ry) > .02) mas = true; if (q > 0) mas = true; }
  const flota = QUIETO ? 0 : Math.sin(ahora / 1300) * q, D = 74 * H / 700 * q + 12 * e, f = k / (PLIEGOS.length - 1 || 1);
  document.documentElement.style.setProperty("--D", D + "px"); $("#portada").style.setProperty("--brillo", 62 - ry * 12 - flota * 8 + "%");
  S("libro", `translateY(${flota * 7 - q * 10}px) scale(${(UNO ? .78 : .86) * q + e}) rotateX(${24 * q + 5 * e * plano + rx * (plano || q)}deg) rotateY(${-32 * q + ry * (plano * (1 + q * 2) || q)}deg) rotateZ(${2.5 * q}deg) translateX(${-P / 2 * (UNO ? 1 : q)}px)`);
  S("contra", `translateZ(${-D / 2}px)`); S("lomo", `translateZ(${-D / 2}px) rotateY(-90deg)`);
  S("cDer", `translateX(${P - 9}px) translateZ(${D / 2 - 1}px) rotateY(90deg)`); S("cAba", `translateY(${H / 2 - 9}px) translateZ(${D / 2 - 1}px) rotateX(-90deg)`); S("cArr", `translateY(${9 - H / 2}px) translateZ(${D / 2 - 1}px) rotateX(-90deg)`);
  S("hDer", `translateZ(${D / 2 - .5}px)`); S("tapa", `translateZ(${D / 2 + 1.5 - 3 * gira}px) rotateY(${-180 * gira}deg)`); S("hIzq", `translateZ(${D / 2}px)`); izq.style.visibility = ya && plano ? "visible" : "hidden";
  $("#mIzq").style.left = 8 - P - f * 6 + "px"; $("#mDer").style.left = P - 16 + (1 - f) * 6 + "px"; S("mIzq", `translateZ(${D / 2 - .8}px)`); S("mDer", `translateZ(${D / 2 - .8}px)`); $("#mIzq").style.visibility = ya && plano ? "visible" : "hidden"; $("#mDer").style.opacity = e;
  S("cinta", `translateZ(${D / 2 - .9}px)`); $("#cinta").style.opacity = e;
  S("sombra", `translateX(${P / 2 * (UNO ? 1 : q)}px) translateY(${26 + 34 * q}px) translateZ(${-D / 2 - 24}px) scaleX(${UNO ? 1 : 1 + e})`);
  let sd = 0, si = 0;
  for (const v of vuelos) {
    if (v.auto) { const t = Math.max(0, Math.min(1, (ahora - v.auto.t0) / v.auto.ms)), x = v.auto.suave ? 1 - (1 - t) ** 3 : t < .5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2; v.p = v.auto.de + (v.auto.a - v.auto.de) * x; v.fin = t >= 1; mas = true; }
    // en el montón de donde sale, la primera va encima; en el que cae, encima va la última
    const alza = vuelos.length > 1 ? (v.auto && Math.abs(v.p - v.auto.de) < .5 ? vuelos.length - v.z : v.z) : 1;
    doblar(v, D / 2 + .6 + alza * .8); const s = Math.sin(Math.PI * v.p); sd = Math.max(sd, v.p < .6 ? s : s * .5); si = Math.max(si, v.p > .4 ? s : s * .3);
  }
  der.querySelector(".som").style.opacity = sd * .5; izq.querySelector(".som").style.opacity = si * .42;
  if (vuelos.length && vuelos.every(v => v.fin)) { const b = vuelos.find(v => v.atras !== undefined); if (b) k = b.atras; const l = vuelos; vuelos = []; pintar(); l.forEach(v => v.el.remove()); }
  if (V && !V.v.paused) { pasoVideo(V); mas = true; } if (G && !G.v.paused) { pasoVideo(G); mas = true; }
  if (mas) pide();
}

// --------------------------------------------------------------- mandar ---
const mueve = a => { $(".forro").innerHTML = UNO ? "" : `<div class="dentro">${PLIEGOS[k][0]}<div class="luz"></div></div>`; $(".forro").inert = true; deA = A; Aobj = a; tA = performance.now(); mandos(); pide(); };
function abrir(a) { if (abierto) return; abierto = true; pendiente = a || 0; document.body.classList.add("abierto"); mueve(1); }
function cerrar() { if (!abierto || vuelos.length) return; quita(); abierto = false; pendiente = 0; document.body.classList.remove("abierto"); history.replaceState(null, "", location.pathname); mueve(0); $("#abre").focus({ preventScroll: true }); }
$("#abre").onclick = $("#portada").onclick = () => abrir(); $("#bAnt").onclick = () => ir(k - 1); $("#bSig").onclick = () => ir(k + 1); $("#bInd").onclick = $("#cinta").onclick = () => ir(0); $("#bCer").onclick = cerrar;
$("#libro").addEventListener("click", e => { if (performance.now() - movido < 120) return e.preventDefault(); const i = e.target.closest("[data-ir]"); if (i) ir(+i.dataset.ir); else if (e.target.closest("[data-grande]")) grande(); });
$("#grande").addEventListener("click", e => { if (e.target.id === "grande") chico(); });
addEventListener("keydown", e => {
  if (e.key === "Escape") return G ? chico() : cerrar();
  if (G) { if (e.key === "Tab") { const l = [...$("#grande").querySelectorAll("button")], n = l.indexOf(document.activeElement) + (e.shiftKey ? -1 : 1); e.preventDefault(); l[(n + l.length) % l.length].focus(); } return; }
  if (!abierto) return; if (e.key === "ArrowRight" || e.key === "PageDown") ir(k + 1); else if (e.key === "ArrowLeft" || e.key === "PageUp") ir(k - 1); else if (e.key === "Home") ir(0); else if (e.key === "End") ir(PLIEGOS.length - 1);
});
let rueda = 0; addEventListener("wheel", e => { const d = e.deltaY || e.deltaX; if (G || !abierto || Math.abs(d) < 20 || performance.now() - rueda < 500) return; rueda = performance.now(); ir(k + (d > 0 ? 1 : -1)); }, { passive: true });
document.addEventListener("visibilitychange", () => { if (!document.hidden && !QUIETO) { const x = G || V; if (x) x.v.play().catch(() => 0); } });
addEventListener("resize", medir);
medir();
{ const q = location.hash.slice(1); if (q) abrir(q === "preguntas" ? PLIEGOS.length - 1 : Math.max(0, PLIEGOS.findIndex(p => p[2] && p[2].id.slice(3) === q))); }
addEventListener("hashchange", () => { const q = location.hash.slice(1), i = q === "preguntas" ? PLIEGOS.length - 1 : q === "indice" ? 0 : PLIEGOS.findIndex(p => p[2] && p[2].id.slice(3) === q); if (i >= 0) abierto ? ir(i) : abrir(i); });
