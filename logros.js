// Rediseño de la página de logros: resumen, filtros, progreso por categoría y recompensas.
if (typeof NIVELES === "undefined" || !Array.isArray(NIVELES) || typeof Jug === "undefined" ||
    typeof LOGROS === "undefined" || typeof CATEGORIAS === "undefined") {
  const aviso = document.getElementById("list-empty");
  if (aviso) {
    aviso.hidden = false;
    aviso.textContent = "No se han podido cargar los datos de logros. Revisa niveles.js, logros-datos.js y jugadores.js.";
  }
  throw new Error("Faltan datos para los logros");
}

const $ = (id) => document.getElementById(id);
const el = (tag, cls, txt) => {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (txt !== undefined) e.textContent = txt;
  return e;
};
const fmt = (n) => (Number(n) || 0).toLocaleString("es-ES");
const jugadores = Jug.calcular();
const dialog = $("logro-dialog");
const busqueda = $("logros-buscar");
const filtro = $("logros-filtro");
const contenedor = $("logros-lista");

const desbloqueos = jugadores.reduce((total, j) => total + Jug.logrosDe(j).length, 0);
const bonusRepartido = jugadores.reduce((total, j) => total + (Number(j.bonusLogros) || 0), 0);
$("lg-total").textContent = String(LOGROS.length);
$("lg-desbloqueos").textContent = fmt(desbloqueos);
$("lg-bonus").textContent = fmt(bonusRepartido);

function abrir(logro, categoria, quienes) {
  $("lg-emoji").replaceChildren(Jug.insignia(logro, false));
  $("lg-tema").textContent = categoria.nombre + " · recompensa";
  $("lg-nombre").textContent = logro.nombre;
  $("lg-recompensa").textContent = "+" + fmt(logro.recompensa) + " puntos extra";
  $("lg-larga").textContent = Jug.explicacion(logro);
  $("lg-titulo-quien").textContent = "Jugadores que lo han conseguido (" + quienes.length + ")";
  const ul = $("lg-quien");
  ul.replaceChildren();
  quienes.forEach((j) => {
    const li = el("li", "lg-jugador");
    li.append(
      el("span", "", "#" + j.puesto + " " + conCorona(j.nombre)),
      el("span", "points", "+" + fmt(logro.recompensa) + " pts")
    );
    ul.appendChild(li);
  });
  $("lg-vacio").hidden = quienes.length > 0;
  if (!dialog.open) dialog.showModal();
}

function pintar() {
  const q = busqueda.value.trim().toLocaleLowerCase("es");
  const modo = filtro.value;
  contenedor.replaceChildren();
  let mostrados = 0;

  CATEGORIAS.forEach((cat, indice) => {
    const todosCat = LOGROS.filter((l) => l.categoria === cat.id);
    const estado = todosCat.map((l) => ({ logro: l, quienes: Jug.quienTiene(l, jugadores) }));
    const conseguidos = estado.filter((x) => x.quienes.length > 0).length;
    const visibles = estado.filter((x) => {
      const texto = (x.logro.nombre + " " + x.logro.desc + " " + cat.nombre + " " + x.logro.recompensa).toLocaleLowerCase("es");
      if (q && !texto.includes(q)) return false;
      if (modo === "conseguidos" && !x.quienes.length) return false;
      if (modo === "pendientes" && x.quienes.length) return false;
      return true;
    });
    if (!visibles.length) return;

    const sec = el("section", "logros-cat");
    sec.style.setProperty("--entry-index", String(indice));
    const cab = el("div", "logros-cat-head");
    const izquierda = el("div", "logros-cat-titulos");
    izquierda.append(el("h2", "tema-titulo", cat.nombre), el("p", "hint tema-desc", cat.desc));
    const contador = el("span", "logros-cat-contador", conseguidos + "/" + todosCat.length + " desbloqueados");
    cab.append(izquierda, contador);

    const progreso = el("div", "logros-cat-track");
    progreso.setAttribute("role", "progressbar");
    progreso.setAttribute("aria-label", "Logros de " + cat.nombre + " conseguidos por algún jugador");
    progreso.setAttribute("aria-valuemin", "0");
    progreso.setAttribute("aria-valuemax", String(todosCat.length));
    progreso.setAttribute("aria-valuenow", String(conseguidos));
    const relleno = el("span", "logros-cat-fill");
    relleno.style.width = (todosCat.length ? (conseguidos / todosCat.length) * 100 : 0) + "%";
    progreso.appendChild(relleno);

    const grid = el("div", "logros-grid");
    visibles.forEach((item, i) => {
      const logro = item.logro;
      const ganadores = item.quienes;
      const desbloqueado = ganadores.length > 0;
      const tarjeta = el("button", "logro-card " + (desbloqueado ? "is-earned" : "is-locked"));
      tarjeta.type = "button";
      tarjeta.style.setProperty("--entry-index", String(i));
      tarjeta.setAttribute("aria-label", logro.nombre + ". Recompensa: " + logro.recompensa + " puntos. " +
        (desbloqueado ? "Conseguido por " + ganadores.length + " jugadores." : "Todavía nadie lo ha conseguido."));
      const icono = Jug.insignia(logro, false);
      const texto = el("span", "logro-texto");
      texto.append(
        el("strong", "", logro.nombre),
        el("span", "logro-desc", logro.desc),
        el("small", "logro-estado", desbloqueado
          ? "✓ " + ganadores.length + (ganadores.length === 1 ? " jugador lo ha conseguido" : " jugadores lo han conseguido")
          : "○ Aún por conseguir")
      );
      const recompensa = el("span", "logro-recompensa", "+" + fmt(logro.recompensa) + " pts");
      tarjeta.append(icono, texto, recompensa);
      tarjeta.addEventListener("click", () => abrir(logro, cat, ganadores));
      grid.appendChild(tarjeta);
    });

    sec.append(cab, progreso, grid);
    contenedor.appendChild(sec);
    mostrados += visibles.length;
  });

  $("list-empty").hidden = mostrados > 0;
}
busqueda.addEventListener("input", pintar);
filtro.addEventListener("change", pintar);
$("lg-cerrar").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (e) => {
  const r = dialog.getBoundingClientRect();
  if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) dialog.close();
});
pintar();
