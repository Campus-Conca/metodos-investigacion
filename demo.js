/* Métodos · datos ficticios y almacén del prototipo.
   Todo lo de aquí es inventado. En la versión real, API habla con la hoja de cálculo por Apps Script
   (fase 6); las páginas no cambian porque solo usan API. */
window.DEMO = (function () {
  const C = window.CURSO;
  const CLAVES = ["tejocote-31", "garambullo-08", "pitaya-42", "biznaga-17", "mezquite-55", "nopal-23", "huizache-64", "maguey-12", "capulin-39", "sotol-70"];
  const PREGUNTAS = [
    "¿Cuántos litros por hectárea usa el riego por gravedad en las parcelas de maíz de Concá en primavera-verano?",
    "¿Qué plantas medicinales reconocen las mujeres mayores de Agua Zarca y para qué las usan?",
    "¿Cambia la carga de garrapata en becerros de Jalpan cuando se rota el potrero cada 21 días?",
    "¿Cuánto deja al año una hectárea de nopal verdura en Arroyo Seco, descontando el trabajo familiar?",
    "¿Por qué los jóvenes de Concá que estudian agronomía dejan o no dejan la parcela familiar?",
    "¿Qué tan rápido se recupera la cobertura del suelo después de una quema controlada en un potrero de Landa?",
    "¿Cómo deciden las familias de El Refugio a quién heredar la tierra de riego?",
    "¿Germina mejor el chile piquín con escarificación o con remojo en agua tibia?",
    "¿Qué hacen los productores de Concá con el agua cuando el canal se queda corto en abril?",
    "¿Cuántas colmenas por hectárea sostiene la floración de mezquite en el valle?"
  ];
  const CIERRES = [
    "Cuando abrimos el sobre y nadie le atinó.", "Con mi pareja leyendo mi método en voz alta, no se entendía nada.",
    "Escribiendo sin borrar: salieron dos páginas.", "No sé si mi investigación es básica o aplicada.",
    "Me sorprendió que el productor contestara otra cosa de la que pregunté.", "En el campo, cuando se descompuso la camioneta y platicamos con don Chema.",
    "Cuando vi el ejemplar fuerte: entendí qué es un objetivo en infinitivo.", "Me sentí perdido con el libro de códigos.",
    "Me sorprendió lo poco que deja una hectárea comparado con lo que cuesta.", "Escribiendo la respuesta a revisores; por fin supe por qué cambié la pregunta."
  ];

  // Generador con semilla: lo mismo cada vez que se abre.
  function rnd(seed) { let x = 0; for (const ch of seed) x = (x * 31 + ch.charCodeAt(0)) >>> 0; x = (x ^ 0x9e3779b9) >>> 0; x ^= x << 13; x >>>= 0; x ^= x >> 17; x ^= x << 5; return ((x >>> 0) % 1000) / 1000; }

  // Estado de un criterio después de su devolución: «bien» al primer intento, o «aún no» y se resuelve tras k semanas.
  function criterioEstado(clave, e, c, sem) {
    if (sem < e.devolucion) return null;
    if (clave === "huizache-64" && c === 3) return { est: "aun", intentos: Math.min(3, 1 + Math.floor((sem - e.devolucion) / 2)) };
    const r = rnd(clave + e.n + "c" + c);
    if (r < 0.55) return { est: "bien", intentos: 1 };
    const k = 1 + Math.floor(r * 4);
    return sem - e.devolucion >= k ? { est: "bien", intentos: 2 } : { est: "aun", intentos: 1 };
  }

  // Estado de una entrega para el tablero.
  function entregaEstado(clave, e, sem) {
    if (sem < e.sem) return "futura";
    const falta = clave === "sotol-70" ? e.n >= 3 && e.n <= 4 : rnd(clave + "env" + e.n) < 0.08;
    if (falta && sem <= e.sem + 1) return "sin";
    if (falta && clave === "sotol-70") return "sin";
    if (sem === e.sem) return rnd(clave + "t" + e.n) < 0.85 ? "enviada" : "sin";
    if (sem < e.devolucion) return rnd(clave + "b" + e.n + sem) < 0.4 ? "borrador" : "publicada";
    if (e.n === 3) return "vista"; // la E3 es una primera mirada: se ve, no se exige
    const crits = e.criterios.length ? e.criterios : [0];
    const st = crits.map(c => criterioEstado(clave, e, c, sem));
    return st.some(x => x && x.est === "aun") ? "reintento" : "bien";
  }

  function alumno(clave, sem) {
    const i = CLAVES.indexOf(clave);
    const crit = {};
    C.ENTREGAS.forEach(e => e.criterios.forEach(c => {
      const s = entregaEstado(clave, e, sem) === "sin" ? null : criterioEstado(clave, e, c, sem);
      if (s) crit[c] = Object.assign({ entrega: e.n }, s);
    }));
    return {
      clave, pregunta: sem >= 3 ? PREGUNTAS[i] : null, primera: sem >= 4 ? ["¿Cómo afecta el agua a la agricultura?", "¿Para qué sirven las plantas medicinales?", "¿Qué pasa con la garrapata en el ganado?"][i % 3] : null,
      entregas: Object.fromEntries(C.ENTREGAS.map(e => [e.n, entregaEstado(clave, e, sem)])),
      criterios: crit,
      viernesAusente: clave === "maguey-12" && sem >= 6 ? Math.min(3, sem - 5) : (rnd(clave + "v" + sem) < 0.1 ? 1 : 0),
      comodines: clave === "capulin-39" ? 1 : 2,
      meta: sem >= 5 ? ["Escribir un método que mi pareja ejecute sin preguntarme, y lo mostraré en el peldaño 2.", "Verificar cada cita en su fuente original, y lo mostraré en la tabla de antecedentes."][i % 2] : null
    };
  }

  function grupo(sem) { return CLAVES.map(k => alumno(k, sem)); }
  function cierres(sem) { return CLAVES.map((k, i) => ({ meta: rnd(k + "m" + sem) < 0.7, texto: CIERRES[(i + sem) % CIERRES.length] })).filter((_, i) => rnd(CLAVES[i] + "x" + sem) < 0.85); }

  // Frases de ejemplo que «otros» publicaron en el aula invertida (mecanismo «una frase»).
  const FRASES = {
    2: ["Que anotara cuántas mujeres morían en cada sala, mes por mes.", "Que escribiera paso a paso cómo lavarse las manos, para que otro lo repitiera.", "Que contara también los casos donde no funcionó."],
    4: ["Al comisariado, porque sin él nadie te abre la puerta.", "A las señoras de la tienda: saben quién es quién.", "Al que maneja el canal, porque el agua es lo delicado."],
    5: ["¿Usted va a sembrar o va a vender?", "¿Qué le dejó su papá además de la tierra?", "¿Quién decide qué se siembra ahora?"],
    11: ["«Los productores prefieren el riego por goteo» (lo dijeron dos de ocho).", "«El valle se está vaciando» sin un solo número.", "«La milpa ya no conviene», pero nadie preguntó a quién."],
    12: ["Al cabildo, cuánto cuesta no hacer nada.", "Al cabildo le diría el número; al productor, qué hacer con él.", "Que el agua que se pierde tiene nombre de canal."],
    14: ["Una hoja impresa con tres números grandes.", "Un audio de WhatsApp de dos minutos.", "Una plática en la casa ejidal con café."]
  };

  // Borradores ficticios: uno por clave y criterio en las entregas que el tablero marca «por auditar».
  const SOBRE = ["¿Mi pregunta es demasiado amplia?", "¿Mi objetivo general responde a mi pregunta?", "¿Se entiende el paso 3?", "", "¿Me falta alguna fuente?"];
  function borradores(sem) {
    const out = []; let fila = 2;
    // En el prototipo, los borradores aparecen la semana de la devolución (entre el cierre del domingo y el viernes).
    grupo(sem).forEach((a, i) => C.ENTREGAS.forEach(e => {
      if (e.devolucion !== sem || a.entregas[e.n] === "sin") return;
      (e.criterios.length ? e.criterios : [null]).forEach(c => out.push({ fila: fila++, clave: a.clave, entrega: e.n, criterio: c, estado: c ? (rnd(a.clave + c) < 0.6 ? "bien" : "aun") : "", intentos: 1,
        que_intento: "Acotar la pregunta al valle y a un ciclo.", dudosa: rnd(a.clave + "d" + e.n) < 0.1, sobre: SOBRE[i % SOBRE.length],
        texto: c ? `Lo logrado: «${PREGUNTAS[i].slice(0, 60)}…» ya dice dónde y con quién. Una mejora: ${C.CRITERIOS[c - 1][1].toLowerCase()} Para rehacer: ¿qué cambiarías primero?` : "Lo logrado: ya hay una línea por apartado. Una mejora: la de metodología todavía no dice con quién. Para rehacer: ¿quién es tu población?" })); }));
    return out;
  }

  return { CLAVES, alumno, grupo, cierres, rnd, FRASES, borradores };
})();

/* Almacén: sin URL en config.js usa datos ficticios y guarda en este navegador.
   Con URL, lee y escribe en la hoja por Apps Script; si no hay red, guarda en cola y reintenta. */
/* Panel web del profesor: tablero y Mi clase servidos por Apps Script con acceso «solo yo».
   Ahí no hay fetch ni llave: cada lectura pasa por google.script.run y el servidor comprueba que eres el dueño. */
window.QS = () => new URLSearchParams(window.PANEL ? window.PANEL.q : location.search);
window.LIGA = (pag, sem) => window.PANEL ? `${window.PANEL.url}?panel=${pag}&semana=${sem}` : `${pag === "miclase" ? "mi-clase" : pag}.html?semana=${sem}`;
window.RECARGA = () => window.PANEL ? window.open(window.LIGA(window.PANEL.q.panel, window.PANEL.q.semana ?? ""), "_top") : location.reload();

window.API = (function () {
  const P = "metodos-demo:", URL_ = (window.CONFIG && window.CONFIG.url) || "", PANEL = window.PANEL;
  const get = k => { try { return JSON.parse(localStorage.getItem(P + k) || "null"); } catch (e) { return null; } };
  const set = (k, v) => { try { localStorage.setItem(P + k, JSON.stringify(v)); return true; } catch (e) { return false; } };
  const real = !!URL_ || !!PANEL;
  const gs = (fn, arg) => new Promise((ok, no) => google.script.run.withSuccessHandler(t => ok(JSON.parse(t))).withFailureHandler(no)[fn](arg));
  const pide = params => PANEL ? gs("panelPide", params) : fetch(URL_ + "?" + new URLSearchParams(params)).then(r => r.json());
  const manda = reg => PANEL ? gs("panelManda", reg) : fetch(URL_, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(reg) }).then(r => r.json());
  function vaciaCola() {
    if (!real || !navigator.onLine) return;
    const cola = get("pendientes") || []; if (!cola.length) return;
    const [x, ...resto] = cola;
    manda(x).then(() => { set("pendientes", resto); vaciaCola(); }).catch(() => {});
  }
  addEventListener("online", vaciaCola); setTimeout(vaciaCola, 1500);
  return {
    get, set, real,
    clave() { return get("clave"); },
    salir() { try { localStorage.removeItem(P + "clave"); } catch (e) {} },
    entrar(c) {
      if (!real) return Promise.resolve(window.DEMO.CLAVES.includes(c) ? (set("clave", c), true) : false);
      return pide({ accion: "estado", clave: c }).then(r => r.error ? false : (set("clave", c), true));
    },
    estado(c, sem) { return real ? pide({ accion: "estado", clave: c }) : Promise.resolve(window.DEMO.alumno(c, sem)); },
    grupo(sem) {
      if (!real) return Promise.resolve({ alumnos: window.DEMO.grupo(sem), cierres: sem > 1 ? window.DEMO.cierres(sem - 1) : [] });
      return pide({ accion: "grupo", semana: sem, llave: get("llave") || "" });
    },
    sesion(sem) {
      if (!real) return Promise.resolve({ inicio: get("inicio:" + sem), cierres: Math.max(0, window.DEMO.cierres(sem).length - 2) + (get("cierre:" + sem) ? 1 : 0), total: window.DEMO.CLAVES.length });
      return pide({ accion: "sesion", semana: sem });
    },
    frases(sem) { return real ? pide({ accion: "frases", semana: sem }).then(l => l.map(x => x.nombre + ": " + x.texto)) : Promise.resolve(window.DEMO.FRASES[sem] || []); },
    // Envío tolerante a cortes: lo propio se guarda en el dispositivo; si no hay red, queda en cola.
    enviar(tipo, datos) {
      const reg = Object.assign({ tipo, cuando: new Date().toISOString(), clave: get("clave"), llave: tipo === "inicio" ? get("llave") : undefined }, datos);
      if (tipo === "cierre" || tipo === "semana0" || (tipo === "invertida" && datos.valor != null)) delete reg.clave; // anónimos
      set(tipo + ":" + (datos.id ?? ""), reg);
      if (!real) return Promise.resolve({ enCola: !navigator.onLine });
      return manda(reg).then(r => ({ enCola: false, r })).catch(() => { const c = get("pendientes") || []; c.push(reg); set("pendientes", c); return { enCola: true }; });
    },
    leer(tipo, id) { return get(tipo + ":" + (id ?? "")); },
    // Borradores de devolución (los escribe Claude con el skill «devoluciones»); solo con la llave del profesor.
    borradores(sem) {
      if (real) return pide({ accion: "borradores", llave: get("llave") || "" });
      return Promise.resolve(window.DEMO.borradores(sem).filter(b => !get("publicada:" + b.fila)));
    },
    publicar(b) {
      if (!real) { set("publicada:" + b.fila, b); return Promise.resolve({ ok: true }); }
      return manda(Object.assign({ tipo: "publicar", llave: get("llave") }, b));
    }
  };
})();

/* Barra del prototipo: elegir semana (y estudiante) para recorrer el semestre. */
window.BARRA = function (opts) {
  const C = window.CURSO, q = window.QS();
  if (API.real) {
    // Curso en marcha: la semana sale de la fecha de hoy (hora de Querétaro). El profesor puede mirar otra con ?semana=N;
    // con ensayo: true en config.js también el estudiante (solo para la prueba en seco; regresarlo a false antes de clases).
    const hoy = new Date().toLocaleDateString("en-CA", { timeZone: "America/Mexico_City" });
    const s = q.get("semana") && ((opts && opts.profesor) || window.CONFIG.ensayo) ? parseInt(q.get("semana"), 10) : C.semanaDeFecha(hoy);
    const sm = Math.max(0, Math.min(18, s || 0));
    if (window.PANEL) {
      const pag = window.PANEL.q.panel === "miclase" ? "miclase" : "tablero";
      const bar = document.createElement("div");
      bar.className = "demo"; bar.setAttribute("role", "region"); bar.setAttribute("aria-label", "Panel del profesor");
      bar.innerHTML = `<b>PANEL</b><span>solo tu cuenta</span><label style="flex-direction:row;align-items:center;gap:6px;font-weight:400;font-size:.8rem">Semana <select aria-label="Semana">${C.SEMANAS.map(w => `<option value="${w.n}" ${w.n === sm ? "selected" : ""}>${w.n}</option>`).join("")}</select></label>
        <nav class="navlinks" aria-label="Vistas"><a href="${window.LIGA("tablero", sm)}"${pag === "tablero" ? ' aria-current="page"' : ""}>Tablero</a><a href="${window.LIGA("miclase", sm)}"${pag === "miclase" ? ' aria-current="page"' : ""}>Mi clase</a></nav>`;
      bar.querySelector("select").addEventListener("change", ev => window.open(window.LIGA(pag, ev.target.value), "_top"));
      document.body.prepend(bar);
    }
    return sm;
  }
  const sem = Math.max(0, Math.min(18, parseInt(q.get("semana") ?? API.get("semana") ?? "3", 10)));
  API.set("semana", sem);
  const bar = document.createElement("div");
  bar.className = "demo"; bar.setAttribute("role", "region"); bar.setAttribute("aria-label", "Controles del prototipo");
  const opt = C.SEMANAS.map(w => `<option value="${w.n}" ${w.n === sem ? "selected" : ""}>Semana ${w.n}</option>`).join("");
  bar.innerHTML = `<b>${API.real ? "CURSO" : "PROTOTIPO"}</b><span>${API.real ? "conectado a la hoja" : "datos ficticios"}</span><label style="flex-direction:row;align-items:center;gap:6px;font-weight:400;font-size:.8rem">Ver como <select aria-label="Semana">${opt}</select></label>
    <nav class="navlinks" aria-label="Vistas"><a href="index.html?semana=${sem}">Esta semana</a><a href="mapa.html">El curso</a><a href="viernes.html?semana=${sem}">Sala del viernes</a></nav>`;
  bar.querySelector("select").addEventListener("change", ev => { const u = new URL(location.href); u.searchParams.set("semana", ev.target.value); location.href = u.toString(); });
  document.body.prepend(bar);
  return sem;
};

/* Navegación del estudiante: tres destinos fijos abajo, al alcance del pulgar. Existe también con la hoja real
   (la barra del prototipo desaparece en modo real y antes no quedaba manera de llegar a la sala del viernes). */
window.NAV_EST = function (actual) {
  if (new URLSearchParams(location.search).has("proyector")) return;
  const q = API.real && !(window.CONFIG && window.CONFIG.ensayo) ? "" : location.search.replace(/[?&]proyector\b/, "");
  const it = [["semana", "index.html" + q, "Esta semana", '<path d="M4 5h16v15H4zM4 9h16M9 3v4M15 3v4"/>'],
              ["viernes", "viernes.html" + q, "Viernes", '<path d="M4 20l4-1 11-11-3-3L5 16z"/><path d="M14 6l3 3"/>'],
              ["curso", "mapa.html", "El curso", '<path d="M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2z"/><path d="M9 4v14M15 6v14"/>']];
  const nav = document.createElement("nav");
  nav.className = "tabs"; nav.setAttribute("aria-label", "Secciones");
  nav.innerHTML = it.map(([k, h, t, ic]) => `<a href="${h}"${k === actual ? ' aria-current="page"' : ""}><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true">${ic}</svg><span>${t}</span></a>`).join("");
  document.body.appendChild(nav); document.body.classList.add("con-tabs");
};
