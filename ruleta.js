// Ruleta de niveles: el objetivo sube del 1% al 100% y cada paso trae un nivel al azar.
const DIFICULTADES = ["Easy Demon", "Medium Demon", "Hard Demon", "Insane Demon", "Extreme Demon"];
const SALTOS_MAX = 3;
const PAGINA = "https://maguiet-coder.github.io/Maguiet-Server-List/ruleta.html";
const CLAVE_MEJOR = "msl-ruleta-mejor", CLAVE_PARTIDA = "msl-ruleta-partida";

const $ = (id) => document.getElementById(id);
const el = (tag, cls, txt) => {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (txt !== undefined) e.textContent = txt;
  return e;
};
const mezclar = (a) => {
  const b = a.slice();
  for (let i = b.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [b[i], b[j]] = [b[j], b[i]];
  }
  return b;
};
const leerLS = (k) => { try { return localStorage.getItem(k); } catch (e) { return null; } };
const guardarLS = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };
const borrarLS = (k) => { try { localStorage.removeItem(k); } catch (e) {} };

const todos = NIVELES.map((nivel, i) => ({ nivel, puesto: i + 1 }));
const difs = [...new Set([...DIFICULTADES, ...todos.map((x) => x.nivel.dificultad)])];
const activas = new Set(difs.filter((d) => todos.some((x) => x.nivel.dificultad === d)));
const sinMovimiento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const pool = () => todos.filter((x) => activas.has(x.nivel.dificultad));

let run = null, girando = false;

let cambioVistaTimer = 0;

function vista(nombre) {
  const destino = $("vista-" + nombre);
  const vistas = ["inicio", "juego", "fin"].map((v) => $("vista-" + v)).filter(Boolean);
  if (!destino) return;

  const scrollAntes = window.scrollY;
  const focoActual = document.activeElement;
  const cambiaDesdeUnControl = vistas.some((panel) => panel !== destino && panel.contains(focoActual));

  window.clearTimeout(cambioVistaTimer);

  // Mostrar primero el nuevo panel y trasladar el foco sin desplazar la página.
  // Así el navegador no intenta mantener visible el botón que acabamos de ocultar.
  destino.hidden = false;
  if (cambiaDesdeUnControl && typeof destino.focus === "function") {
    destino.focus({ preventScroll: true });
  }

  vistas.forEach((panel) => {
    if (panel !== destino) {
      panel.hidden = true;
      panel.classList.remove("vista-saliendo", "vista-entrando");
    }
  });

  destino.classList.remove("vista-saliendo", "vista-entrando");
  if (sinMovimiento) return;

  // Transición solo de opacidad: no desplaza verticalmente el panel ni su contenido.
  void destino.offsetWidth;
  destino.classList.add("vista-entrando");
  cambioVistaTimer = window.setTimeout(() => {
    destino.classList.remove("vista-entrando");
  }, 190);

  // Respaldo contra el scroll anchoring del navegador al sustituir paneles de distinta altura.
  window.requestAnimationFrame(() => {
    if (Math.abs(window.scrollY - scrollAntes) > 1) {
      window.scrollTo({ top: scrollAntes, behavior: "instant" });
    }
  });
}
/* ---------- Inicio ---------- */

function pintarFiltros() {
  const cont = $("filtros");
  cont.replaceChildren();
  difs.forEach((d) => {
    const n = todos.filter((x) => x.nivel.dificultad === d).length;
    const b = el("button", "filtro");
    b.type = "button";
    b.disabled = n === 0;
    b.setAttribute("aria-pressed", String(activas.has(d)));
    b.append(d, el("small", "", String(n)));
    b.addEventListener("click", () => {
      if (activas.has(d)) activas.delete(d); else activas.add(d);
      pintarFiltros();
    });
    cont.appendChild(b);
  });
  const total = pool().length;
  $("pool-info").textContent = total === 0
    ? "Elige al menos una dificultad."
    : `${total} ${total === 1 ? "nivel" : "niveles"} en esta ruleta.` + (total === 1 ? " Con un solo nivel no se puede saltar." : "");
  $("empezar").disabled = total === 0;
}

function pintarInicio() {
  pintarFiltros();
  $("mejor").textContent = (Number(leerLS(CLAVE_MEJOR)) || 0) + "%";
  const guardada = cargarPartida();
  $("continuar").hidden = !guardada;
  if (guardada) $("continuar").textContent = `Continuar partida guardada (objetivo ${guardada.pct}%)`;
  vista("inicio");
}

/* ---------- Partida ---------- */

function siguiente() {
  if (!run.bolsa.length) {
    // Baraja sin colocar el nivel actual como primera extracción.
    const disponibles = run.pool.filter((x) => !run.actual || x.nivel !== run.actual.nivel);
    run.bolsa = mezclar(disponibles.length ? disponibles : run.pool);
  }
  return run.bolsa.pop();
}

function botones(bloqueado) {
  $("conseguido").disabled = bloqueado;
  $("saltar").disabled = bloqueado || run.saltos <= 0 || run.pool.length < 2;
  $("rendirse").disabled = bloqueado;
}

function pintarJuego() {
  $("objetivo").textContent = run.pct + "%";
  $("barra-relleno").style.width = (run.pct - 1) + "%";
  $("saltos-texto").textContent = `Saltos: ${run.saltos}/${SALTOS_MAX}`;
  const puntos = $("saltos");
  puntos.replaceChildren();
  for (let i = 0; i < SALTOS_MAX; i++) puntos.appendChild(el("span", "punto" + (i >= run.saltos ? " usado" : "")));
  $("conseguido").textContent = run.pct >= 100 ? "🏆 ¡100% conseguido!" : "✔ ¡Conseguido! (+1%)";
  $("saltar").textContent = run.saltos > 0 ? `Saltar nivel (quedan ${run.saltos})` : "Sin saltos";

  const h = $("historial");
  h.replaceChildren();
  if (!run.historial.length) h.appendChild(el("li", "", "Todavía ninguno. ¡Ve a por el 1%!"));
  run.historial.slice().reverse().forEach((x) => {
    const li = el("li");
    li.append(el("span", "", `${x.pct}% · #${x.item.puesto} ${x.item.nivel.nombre}`), el("span", "date", x.item.nivel.dificultad));
    h.appendChild(li);
  });
  botones(girando);
}

function pintarNivel(item, enGiro) {
  const n = item.nivel, vid = videoId(n.video);
  const reel = $("reel");
  reel.classList.toggle("girando", !!enGiro);
  const img = $("r-img");
  img.hidden = !vid;
  if (vid) img.src = `https://img.youtube.com/vi/${vid}/hqdefault.jpg`;
  $("r-puesto").textContent = `#${item.puesto}`;
  $("r-nombre").textContent = n.nombre;
  const d = $("r-dif");
  d.textContent = n.dificultad;
  d.dataset.level = slug(n.dificultad);
  $("r-pts").textContent = `${n.puntos} pts`;
  $("r-id").textContent = `ID ${n.id}`;
  $("r-gd").href = `https://gdbrowser.com/${encodeURIComponent(String(n.id).trim())}`;
  $("r-yt").hidden = !vid;
  if (vid) $("r-yt").href = `https://www.youtube.com/watch?v=${vid}`;

  // Cada resultado entra con un desplazamiento corto y un fundido suave.
  if (!sinMovimiento) {
    [reel.querySelector(".reel-thumb"), reel.querySelector(".reel-cuerpo")].forEach((nodo) => {
      if (!nodo || typeof nodo.animate !== "function") return;
      nodo.animate(
        [
          { opacity: 0.55 },
          { opacity: 1 }
        ],
        { duration: enGiro ? 110 : 180, easing: "ease-out" }
      );
    });
  }

  const copiarId = $("r-copiar");
  copiarId.textContent = "Copiar ID";
  copiarId.onclick = () => copiar(String(n.id), () => { copiarId.textContent = "ID copiado"; });
}

// La ruleta acelera al principio y desacelera de forma progresiva al final.
function girar(destino) {
  girando = true;
  botones(true);
  const pasos = sinMovimiento ? 1 : 15;
  let i = 0;

  const paso = () => {
    i++;
    const ultimo = i >= pasos;
    pintarNivel(ultimo ? destino : run.pool[Math.floor(Math.random() * run.pool.length)], !ultimo);

    if (ultimo) {
      girando = false;
      botones(false);
      return;
    }

    const progreso = i / pasos;
    const espera = Math.round(115 + Math.pow(progreso, 3) * 210);
    window.setTimeout(paso, espera);
  };

  window.requestAnimationFrame(paso);
}

function empezar() {
  const items = pool();
  if (!items.length) return;
  run = { pool: items, bolsa: [], pct: 1, saltos: SALTOS_MAX, historial: [], actual: null, dificultades: [...activas] };
  run.actual = siguiente();
  vista("juego");
  pintarJuego();
  girar(run.actual);
  guardarPartida();
}

$("empezar").addEventListener("click", empezar);

$("conseguido").addEventListener("click", () => {
  if (girando) return;
  run.historial.push({ item: run.actual, pct: run.pct });
  if (run.pct >= 100) { terminar(true); return; }
  run.pct++;
  run.actual = siguiente();
  pintarJuego();
  girar(run.actual);
  guardarPartida();
});

$("saltar").addEventListener("click", () => {
  if (girando || run.saltos <= 0 || run.pool.length < 2) return;
  run.saltos--;
  run.actual = siguiente();
  pintarJuego();
  girar(run.actual);
  guardarPartida();
});

$("rendirse").addEventListener("click", () => {
  if (!girando && confirm("¿Seguro que quieres rendirte?")) terminar(false);
});

/* ---------- Partida guardada ---------- */

function guardarPartida() {
  guardarLS(CLAVE_PARTIDA, JSON.stringify({
    d: run.dificultades, bolsa: run.bolsa.map((x) => x.nivel.nombre), pct: run.pct, saltos: run.saltos,
    h: run.historial.map((x) => ({ n: x.item.nivel.nombre, p: x.pct })), a: run.actual.nivel.nombre
  }));
}

function cargarPartida() {
  try {
    const s = JSON.parse(leerLS(CLAVE_PARTIDA));
    if (!s || !Array.isArray(s.d) || !Array.isArray(s.bolsa) || !Array.isArray(s.h)) return null;
    if (!Number.isInteger(s.pct) || s.pct < 1 || s.pct > 100) return null;
    if (!Number.isInteger(s.saltos) || s.saltos < 0 || s.saltos > SALTOS_MAX) return null;

    const dificultades = s.d.filter((d) => DIFICULTADES.includes(d));
    if (!dificultades.length) return null;
    const por = (nombre) => todos.find((x) => x.nivel.nombre === nombre);
    const p = todos.filter((x) => dificultades.includes(x.nivel.dificultad));
    const actual = por(s.a);
    if (!actual || !p.includes(actual)) return null;

    return {
      pool: p,
      bolsa: s.bolsa.map(por).filter((x) => x && p.includes(x)),
      pct: s.pct,
      saltos: s.saltos,
      actual,
      dificultades,
      historial: s.h.map((x) => ({ item: por(x.n), pct: x.p }))
        .filter((x) => x.item && p.includes(x.item) && Number.isInteger(x.p) && x.p >= 1 && x.p <= 100)
    };
  } catch (e) {
    return null;
  }
}
$("continuar").addEventListener("click", () => {
  const guardada = cargarPartida();
  if (!guardada) return;
  run = guardada;
  vista("juego");
  pintarJuego();
  pintarNivel(run.actual, false);
});

/* ---------- Final ---------- */

function terminar(victoria) {
  if (!run) return;
  botones(true);
  const logrado = run.historial.length ? run.historial[run.historial.length - 1].pct : 0;
  const mejor = Number(leerLS(CLAVE_MEJOR)) || 0;
  const record = logrado > mejor;
  if (record) guardarLS(CLAVE_MEJOR, String(logrado));
  borrarLS(CLAVE_PARTIDA);

  const usados = SALTOS_MAX - run.saltos;
  $("fin-titulo").textContent = victoria ? "¡Ruleta completada! 100%"
    : logrado > 0 ? `Has llegado al ${logrado}%` : "Te has rendido en el primer nivel";
  $("fin-resumen").textContent = `Dificultades: ${run.dificultades.join(", ")} · Saltos usados: ${usados}/${SALTOS_MAX}` +
    (record ? " · ¡Nueva mejor marca!" : "");

  const lista = $("fin-lista");
  lista.replaceChildren();
  run.historial.forEach((x) => {
    const li = el("li");
    li.append(el("span", "", `${x.pct}% · #${x.item.puesto} ${x.item.nivel.nombre}`), el("span", "date", x.item.nivel.dificultad));
    lista.appendChild(li);
  });
  if (!victoria) {
    const li = el("li");
    li.append(el("span", "", `${run.pct}% · #${run.actual.puesto} ${run.actual.nivel.nombre}`), el("span", "date", "no conseguido"));
    lista.appendChild(li);
  }

  const texto = victoria
    ? `🎡 Ruleta del Servidor: ¡he completado el 100%! (${run.dificultades.join(", ")}, ${usados} saltos) ${PAGINA}`
    : `🎡 Ruleta del Servidor: he llegado al ${logrado}% (${run.dificultades.join(", ")}, ${usados} saltos) ${PAGINA}`;
  const compartir = $("compartir");
  compartir.textContent = "Copiar resultado";
  compartir.onclick = () => copiar(texto, () => { compartir.textContent = "Resultado copiado"; });
  run = null;
  vista("fin");
}

$("otra").addEventListener("click", pintarInicio);

pintarInicio();
