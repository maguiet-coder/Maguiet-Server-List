// Código común a todas las páginas: menú lateral y utilidades.
const SECCIONES = [["Inicio","index.html"],["Lista","lista.html"],["Leaderboard","leaderboard.html"],["Logros","logros.html"],["Packs","packs.html"],["Cambios","cambios.html"],["Ruleta","ruleta.html"],["Normas","normas.html"],["Editar","editar.html"]];

function videoId(v) {
  const t = String(v || "").trim();
  if (/^[\w-]{11}$/.test(t)) return t;
  const m = t.match(/(?:youtu\.be\/|[?&]v=|\/embed\/|\/shorts\/|\/live\/)([\w-]{11})/);
  return m ? m[1] : "";
}
const slug = (t) => String(t).toLowerCase().trim().replace(/\s+/g, "-");
const conCorona = (n) => (n.trim().toLowerCase() === "maguiet" ? n + " 👑🐸" : n);

// Búsqueda con puesto: "3", "#3" o un rango "1-10". Si no es un número, busca en los textos.
// "textos" son los campos de texto normales; "extra" (opcional) solo cuenta si no se busca un puesto corto.
function coincide(q, puesto, textos, extra) {
  const incluye = (arr) => arr.join(" ").toLowerCase().includes(q);
  const rango = q.match(/^#?(\d{1,4})\s*[-–]\s*#?(\d{1,4})$/);
  if (rango) {
    const a = +rango[1], b = +rango[2];
    return puesto >= Math.min(a, b) && puesto <= Math.max(a, b);
  }
  const uno = q.match(/^#?(\d{1,4})$/);
  if (uno) {
    if (puesto === +uno[1]) return true;
    return q.startsWith("#") ? false : incluye(textos);
  }
  return incluye(textos.concat(extra || []));
}

const irAlFinal = () => window.scrollTo({ top: document.documentElement.scrollHeight, behavior: "smooth" });

(function botonSubir() {
  const b = document.createElement("button");
  b.type = "button";
  b.className = "subir";
  b.setAttribute("aria-label", "Volver arriba");
  b.textContent = "↑";
  b.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  const mostrar = () => b.classList.toggle("visible", window.scrollY > 500);
  window.addEventListener("scroll", mostrar, { passive: true });
  document.body.appendChild(b);
  mostrar();
})();

function crearBadge(d) {
  const b = document.createElement("span");
  b.className = "badge";
  b.textContent = d;
  b.dataset.level = slug(d);
  return b;
}

function copiar(texto, hecho) {
  const respaldo = () => {
    const t = document.createElement("textarea");
    t.value = texto;
    document.body.appendChild(t);
    t.select();
    try { document.execCommand("copy"); hecho(); } catch (e) {}
    t.remove();
  };
  if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(texto).then(hecho, respaldo);
  else respaldo();
}

(function menu() {
  const actual = (location.pathname.split("/").pop() || "index.html").toLowerCase();
  const DEFAULT_TONE = 73;
  const STORAGE_KEY = "msl-list-tone";
  const ancho = () => window.matchMedia("(min-width: 900px)").matches;

  function tonoColor(value) {
    const vino = { h: 344, s: 60, l: 52 };
    const original = { h: 386.88679245, s: 100, l: 58.43137255 };
    const mostaza = { h: 404, s: 78, l: 52 };
    const a = value <= DEFAULT_TONE ? vino : original;
    const b = value <= DEFAULT_TONE ? original : mostaza;
    const t = value <= DEFAULT_TONE ? value / DEFAULT_TONE : (value - DEFAULT_TONE) / (100 - DEFAULT_TONE);
    return {
      h: a.h + (b.h - a.h) * t,
      s: a.s + (b.s - a.s) * t,
      l: a.l + (b.l - a.l) * t
    };
  }

  function hslRgb(h, s, l) {
    h = ((h % 360) + 360) % 360;
    s /= 100;
    l /= 100;
    const c = (1 - Math.abs(2 * l - 1)) * s;
    const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
    const m = l - c / 2;
    let r = 0, g = 0, b = 0;
    if (h < 60) [r, g, b] = [c, x, 0];
    else if (h < 120) [r, g, b] = [x, c, 0];
    else if (h < 180) [r, g, b] = [0, c, x];
    else if (h < 240) [r, g, b] = [0, x, c];
    else if (h < 300) [r, g, b] = [x, 0, c];
    else [r, g, b] = [c, 0, x];
    return [r, g, b].map((n) => Math.round((n + m) * 255));
  }

  function leerTono() {
    try {
      const almacenado = localStorage.getItem(STORAGE_KEY);
      if (almacenado === null || almacenado === "") return DEFAULT_TONE;
      const guardado = Number(almacenado);
      return Number.isInteger(guardado) && guardado >= 0 && guardado <= 100 ? guardado : DEFAULT_TONE;
    } catch (e) {
      return DEFAULT_TONE;
    }
  }

  function aplicarTono(value, guardar) {
    const tono = Math.max(0, Math.min(100, Math.round(Number(value) || 0)));
    const color = tonoColor(tono);
    const hue = ((color.h % 360) + 360) % 360;
    const rgb = hslRgb(hue, color.s, color.l);
    const rgbText = rgb.join(", ");
    const raiz = document.documentElement.style;
    const original = tono === DEFAULT_TONE;

    // En el punto predeterminado se conservan exactamente los colores de la web actual.
    raiz.setProperty("--orange", original ? "#ff8a2b" : `hsl(${hue.toFixed(2)} ${color.s.toFixed(2)}% ${color.l.toFixed(2)}%)`);
    raiz.setProperty("--orange-deep", original
      ? "#e8641c"
      : `hsl(${((hue - 7 + 360) % 360).toFixed(2)} ${Math.max(55, color.s - 12).toFixed(2)}% ${Math.max(42, color.l - 9).toFixed(2)}%)`);
    raiz.setProperty("--orange-soft", original ? "rgba(255, 138, 43, 0.14)" : `rgba(${rgbText}, 0.14)`);
    raiz.setProperty("--msl-accent-rgb", rgbText);
    raiz.setProperty("--msl-accent-light", original
      ? "#ffb36b"
      : `hsl(${hue.toFixed(2)} ${Math.max(55, color.s - 5).toFixed(2)}% ${Math.min(82, color.l + 13).toFixed(2)}%)`);

    if (guardar) {
      try { localStorage.setItem(STORAGE_KEY, String(tono)); } catch (e) {}
    }
    return tono;
  }

  let tonoInicial = aplicarTono(leerTono(), false);

  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "nav-btn";
  btn.setAttribute("aria-label", "Abrir menú");
  btn.setAttribute("aria-expanded", "false");
  btn.setAttribute("aria-controls", "menu-principal");
  btn.innerHTML = "<span></span><span></span><span></span>";

  const panel = document.createElement("nav");
  panel.id = "menu-principal";
  panel.className = "nav-panel";
  panel.setAttribute("aria-label", "Secciones de la web");
  const titulo = document.createElement("p");
  titulo.className = "nav-title";
  titulo.textContent = "Maguiet Server List";
  panel.appendChild(titulo);

  SECCIONES.forEach(([nombre, href], i) => {
    const a = document.createElement("a");
    a.style.setProperty("--nav-index", String(i));
    a.href = href;
    a.textContent = nombre;
    if (href === actual) a.setAttribute("aria-current", "page");
    panel.appendChild(a);
  });

  // Control de color integrado en el menú, disponible en todas las páginas.
  const tema = document.createElement("section");
  tema.className = "theme-dock";
  tema.setAttribute("aria-label", "Personalizar el color de la lista");

  const temaCabecera = document.createElement("div");
  temaCabecera.className = "nav-theme-head";
  const etiqueta = document.createElement("label");
  etiqueta.htmlFor = "nav-tone";
  etiqueta.textContent = "Color de la web";
  const valor = document.createElement("output");
  valor.id = "nav-tone-value";
  valor.htmlFor = "nav-tone";
  const actualizarEtiqueta = (n) => {
    valor.textContent = n === DEFAULT_TONE ? "Original" : n === 0 ? "Vino" : n === 100 ? "Mostaza" : "Personalizado";
  };
  actualizarEtiqueta(tonoInicial);
  temaCabecera.append(etiqueta, valor);

  const escala = document.createElement("div");
  escala.className = "nav-theme-scale";
  const tono = document.createElement("input");
  tono.id = "nav-tone";
  tono.className = "nav-theme-slider";
  tono.type = "range";
  tono.min = "0";
  tono.max = "100";
  tono.step = "1";
  tono.value = String(tonoInicial);
  tono.setAttribute("aria-label", "Tono de la lista, de vino a amarillo mostaza");
  tono.setAttribute("aria-describedby", "nav-tone-help");
  const leyendas = document.createElement("div");
  leyendas.className = "nav-theme-ends";
  const vino = document.createElement("span");
  vino.textContent = "Vino";
  const mostaza = document.createElement("span");
  mostaza.textContent = "Mostaza";
  leyendas.append(vino, mostaza);
  escala.append(tono, leyendas);

  const ayuda = document.createElement("p");
  ayuda.className = "visually-hidden";
  ayuda.id = "nav-tone-help";
  ayuda.textContent = "Desliza para cambiar el color de la página completa. Se guarda en este navegador.";

  const restaurar = document.createElement("button");
  restaurar.type = "button";
  restaurar.className = "nav-theme-reset";
  restaurar.textContent = "↺ Restaurar";
  restaurar.setAttribute("aria-label", "Restablecer el color original");
  restaurar.title = "Restablecer color original";
  restaurar.addEventListener("click", () => {
    tonoInicial = aplicarTono(DEFAULT_TONE, true);
    tono.value = String(tonoInicial);
    actualizarEtiqueta(tonoInicial);
    tono.setAttribute("aria-valuetext", "Color original");
  });

  tono.addEventListener("input", () => {
    tonoInicial = aplicarTono(tono.value, true);
    actualizarEtiqueta(tonoInicial);
    tono.setAttribute("aria-valuetext", tonoInicial === DEFAULT_TONE ? "Color original" : tonoInicial === 0 ? "Vino" : tonoInicial === 100 ? "Amarillo mostaza" : "Color personalizado");
  });
  tono.setAttribute("aria-valuetext", tonoInicial === DEFAULT_TONE ? "Color original" : tonoInicial === 0 ? "Vino" : tonoInicial === 100 ? "Amarillo mostaza" : "Color personalizado");

  temaCabecera.appendChild(restaurar);
  tema.append(temaCabecera, escala, ayuda);

  const scrim = document.createElement("button");
  scrim.type = "button";
  scrim.className = "nav-scrim";
  scrim.setAttribute("aria-label", "Cerrar menú");
  scrim.tabIndex = -1;

  const sincronizarViewport = () => {
    const abierto = panel.classList.contains("open");
    const modal = abierto && !ancho();
    scrim.classList.toggle("visible", modal);
    document.body.classList.toggle("nav-open", modal);
  };

  const abrir = (abierto, devolverFoco = true) => {
    panel.classList.toggle("open", abierto);
    btn.setAttribute("aria-expanded", String(abierto));
    btn.setAttribute("aria-label", abierto ? "Cerrar menú" : "Abrir menú");
    sincronizarViewport();
    if (abierto && !ancho()) {
      window.requestAnimationFrame(() => {
        const primero = panel.querySelector("a[href]");
        if (primero) primero.focus({ preventScroll: true });
      });
    } else if (!abierto && devolverFoco && !ancho()) {
      btn.focus({ preventScroll: true });
    }
  };

  btn.addEventListener("click", (e) => {
    e.stopPropagation();
    abrir(!panel.classList.contains("open"));
  });
  scrim.addEventListener("click", () => abrir(false));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && panel.classList.contains("open")) abrir(false);
  });
  document.addEventListener("click", (e) => {
    if (!ancho() && panel.classList.contains("open") && !panel.contains(e.target) && e.target !== btn) abrir(false);
  });
  window.addEventListener("resize", sincronizarViewport, { passive: true });

  // El selector se integra en la cabecera en lugar de ocupar una esquina de la pantalla.
  const cabecera = document.querySelector(".site-header");
  if (cabecera) cabecera.appendChild(tema);
  else document.body.appendChild(tema);
  document.body.append(btn, scrim, panel);
})();

(function pie() {
  const f = document.createElement("footer");
  f.className = "pie";
  f.textContent = "Maguiet Server List · La Lista Oficial del Servidor";
  document.body.appendChild(f);
})();
