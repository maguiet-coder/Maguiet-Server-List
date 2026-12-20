// Historial de actualizaciones agrupado por periodos y fechas.
const ETIQUETAS = {
  nivel: "Nuevo nivel",
  eliminado: "Eliminado",
  renombrado: "Nombre",
  puntos: "Puntos",
  dificultad: "Dificultad",
  puesto: "Puesto",
  record: "Récord",
  pack: "Pack",
  anuncio: "Anuncio"
};
const GRUPOS = {
  niveles: ["nivel", "eliminado", "renombrado", "dificultad"],
  puntos: ["puntos", "puesto"],
  packs: ["pack"],
  anuncios: ["anuncio"]
};
const el = (tag, cls, txt) => {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (txt !== undefined) e.textContent = txt;
  return e;
};
const fechaHoy = () => {
  const d = new Date(), p = (x) => String(x).padStart(2, "0");
  return \`\${d.getFullYear()}-\${p(d.getMonth() + 1)}-\${p(d.getDate())}\`;
};
const bonita = (f) => String(f).split("-").reverse().join("/");
const fechaMillis = (f) => {
  const m = String(f || "").match(/^(\\d{4})-(\\d{2})-(\\d{2})$/);
  if (!m) return NaN;
  return new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]), 12).getTime();
};
const diferenciaDias = (fecha, hoy) => Math.round((fechaMillis(hoy) - fechaMillis(fecha)) / 86400000);
const grupoDe = (tipo) => Object.keys(GRUPOS).find((grupo) => GRUPOS[grupo].includes(tipo)) || "anuncios";

// Evita que una misma modificación aparezca repetida si se duplicó al publicar.
const vistos = new Set();
const cambios = CAMBIOS.filter((c) => {
  if (!c || c.tipo === "record") return false;
  const clave = [c.fecha, c.tipo, c.texto].join("|");
  if (vistos.has(clave)) return false;
  vistos.add(clave);
  return true;
});

function textoDe(c) {
  const t = el("span", "cambio-texto");
  const m = c.tipo === "nivel" && String(c.texto).match(/^Nuevo nivel: (.+?) (\\(.*\\)\\.?)$/);
  if (m) t.append("Nuevo nivel: ", el("strong", "", m[1]), " " + m[2]);
  else t.textContent = c.texto;
  return t;
}

function listaDe(entradas) {
  const ul = el("ul", "row-list cambios-list");
  entradas.forEach((c) => {
    const li = el("li", "cambio-item cambio-" + c.tipo);
    li.style.setProperty("--entry-index", String(ul.children.length));
    const chip = el("span", "chip", ETIQUETAS[c.tipo] || "Cambio");
    chip.dataset.tipo = c.tipo;
    li.append(chip, textoDe(c));
    ul.appendChild(li);
  });
  return ul;
}

function agruparFechas(entradas) {
  const porFecha = new Map();
  entradas.forEach((c) => {
    const fecha = String(c.fecha || "");
    if (!porFecha.has(fecha)) porFecha.set(fecha, []);
    porFecha.get(fecha).push(c);
  });
  return [...porFecha.entries()].sort((a, b) => b[0].localeCompare(a[0]));
}

function nombreFecha(fecha, hoy) {
  const dias = diferenciaDias(fecha, hoy);
  if (dias === 0) return "Hoy · " + bonita(fecha);
  if (dias === 1) return "Ayer · " + bonita(fecha);
  return bonita(fecha);
}

function pintarDias(contenedor, entradas, hoy) {
  agruparFechas(entradas).forEach(([fecha, items]) => {
    const dia = el("section", "cambios-dia");
    const cabecera = el("div", "cambios-dia-head");
    cabecera.append(
      el("h3", "fecha-titulo", nombreFecha(fecha, hoy)),
      el("span", "cambios-dia-total", items.length + (items.length === 1 ? " cambio" : " cambios"))
    );
    dia.append(cabecera, listaDe(items));
    contenedor.appendChild(dia);
  });
}

function bloquePeriodo(titulo, descripcion, entradas, hoy) {
  const sec = el("section", "cambios-periodo");
  const cab = el("div", "cambios-periodo-head");
  cab.append(
    el("div", "cambios-periodo-copy",
      titulo
    ),
    el("span", "cambios-periodo-total", String(entradas.length))
  );
  sec.append(cab);
  if (descripcion) sec.appendChild(el("p", "hint cambios-periodo-desc", descripcion));
  const dias = el("div", "cambios-fechas");
  pintarDias(dias, entradas, hoy);
  sec.appendChild(dias);
  return sec;
}

const cont = document.getElementById("cambios-list");
const resumen = document.getElementById("cambios-resumen");
const filtro = document.getElementById("cambios-filtro");
const vacio = document.getElementById("list-empty");

function pintar() {
  const modo = filtro.value;
  const visibles = modo === "todos"
    ? cambios
    : cambios.filter((c) => GRUPOS[modo]?.includes(c.tipo));

  cont.replaceChildren();
  const fechas = new Set(visibles.map((c) => c.fecha));
  resumen.textContent = modo === "todos"
    ? \`\${visibles.length} cambios registrados · \${fechas.size} fechas\`
    : \`\${visibles.length} \${visibles.length === 1 ? "resultado" : "resultados"}\`;

  vacio.hidden = visibles.length > 0;
  if (!visibles.length) {
    vacio.textContent = cambios.length
      ? "No hay cambios de este tipo en el historial."
      : "Todavía no hay cambios.";
    return;
  }

  const hoy = fechaHoy();
  const programados = visibles.filter((c) => c.fecha > hoy);
  const recientes = visibles.filter((c) => {
    const dias = diferenciaDias(c.fecha, hoy);
    return dias >= 0 && dias < 7;
  });
  const antiguos = visibles.filter((c) => c.fecha < (new Date(
    new Date().getFullYear(), new Date().getMonth(), new Date().getDate() - 6, 12
  )).getFullYear() + "-" + String(new Date(
    new Date().getFullYear(), new Date().getMonth(), new Date().getDate() - 6, 12
  ).getMonth() + 1).padStart(2, "0") + "-" + String(new Date(
    new Date().getFullYear(), new Date().getMonth(), new Date().getDate() - 6, 12
  ).getDate()).padStart(2, "0"));

  if (programados.length) cont.appendChild(bloquePeriodo("Programados", "Cambios con fecha futura.", programados, hoy));
  if (recientes.length) cont.appendChild(bloquePeriodo("Últimos 7 días", "Las actualizaciones más recientes, agrupadas por día.", recientes, hoy));

  if (antiguos.length) {
    const det = el("details", "antiguos cambios-antiguos");
    const summary = el("summary", "", "Historial anterior · " + antiguos.length + (antiguos.length === 1 ? " cambio" : " cambios"));
    const cuerpo = el("div", "antiguos-cuerpo cambios-antiguos-cuerpo");
    pintarDias(cuerpo, antiguos, hoy);
    det.append(summary, cuerpo);
    cont.appendChild(det);
  }
}
filtro.addEventListener("change", pintar);
pintar();
