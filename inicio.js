// Resumen dinámico de novedades para la portada.
// La fecha y el nivel proceden del historial; el puesto y los datos, de la lista actual.
(() => {
  "use strict";

  const cambios = typeof CAMBIOS !== "undefined" && Array.isArray(CAMBIOS) ? CAMBIOS : [];
  const niveles = typeof NIVELES !== "undefined" && Array.isArray(NIVELES) ? NIVELES : [];
  const packs = typeof PACKS !== "undefined" && Array.isArray(PACKS) ? PACKS : [];
  const porId = (id) => document.getElementById(id);
  const normalizar = (valor) => String(valor || "").normalize("NFC").trim().replace(/\s+/g, " ").toLocaleLowerCase("es");
  const fechaBonita = (fecha) => {
    const partes = String(fecha || "").split("-");
    return partes.length === 3 ? `${partes[2]}/${partes[1]}/${partes[0]}` : "";
  };

  // CAMBIOS está ordenado del más reciente al más antiguo.
  const cambioNivel = cambios.find((c) => c && c.tipo === "nivel" && /^Nuevo nivel:/i.test(String(c.texto || "")));
  if (cambioNivel) {
    const coincidencia = String(cambioNivel.texto).match(/^Nuevo nivel:\s*(.+?)\s+\(#\d+/i);
    const nombre = coincidencia ? coincidencia[1].trim() : "";
    const nivel = niveles.find((n) => normalizar(n.nombre) === normalizar(nombre));

    if (nivel) {
      const puesto = niveles.indexOf(nivel) + 1;
      const nombreEl = porId("latest-level-name");
      const datosEl = porId("latest-level-data");
      const fechaEl = porId("latest-level-date");
      if (nombreEl) nombreEl.textContent = nivel.nombre.trim();
      if (datosEl) datosEl.textContent = `#${puesto} · ${nivel.dificultad || "Sin dificultad"} · ${Number(nivel.puntos) || 0} pts`;
      if (fechaEl) fechaEl.textContent = cambioNivel.fecha ? `Añadido el ${fechaBonita(cambioNivel.fecha)}` : "Añadido recientemente";

      const videoCoincidencia = String(nivel.video || "").match(/(?:youtu\.be\/|[?&]v=|\/embed\/|\/shorts\/|\/live\/)([\w-]{11})/);
      const video = porId("latest-video");
      const thumb = porId("latest-thumb");
      if (videoCoincidencia && video && thumb) {
        const videoId = videoCoincidencia[1];
        video.href = `https://www.youtube.com/watch?v=${videoId}`;
        video.target = "_blank";
        video.rel = "noopener noreferrer";
        video.setAttribute("aria-label", `Ver el vídeo de ${nivel.nombre} en YouTube`);
        thumb.src = `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;
        thumb.alt = `Miniatura del vídeo de ${nivel.nombre}`;
      } else if (video) {
        video.hidden = true;
      }
    } else {
      const nombreEl = porId("latest-level-name");
      const datosEl = porId("latest-level-data");
      if (nombreEl) nombreEl.textContent = "Última novedad de la lista";
      if (datosEl) datosEl.textContent = cambioNivel.texto;
      const video = porId("latest-video");
      if (video) video.hidden = true;
    }
  } else {
    const nombreEl = porId("latest-level-name");
    const datosEl = porId("latest-level-data");
    if (nombreEl) nombreEl.textContent = "Todavía no hay niveles nuevos";
    if (datosEl) datosEl.textContent = "Las próximas incorporaciones aparecerán aquí.";
    const video = porId("latest-video");
    if (video) video.hidden = true;
  }

  // Localiza el pack mencionado por el cambio más reciente que hable de packs.
  const cambioPack = cambios.find((c) => c && /pack/i.test(String(c.texto || "")));
  let packNombre = "";
  if (cambioPack) {
    const texto = String(cambioPack.texto || "");
    const conocido = packs.find((p) => normalizar(texto).includes(normalizar(p.nombre)));
    if (conocido) packNombre = conocido.nombre;
    else {
      const m = texto.match(/(?:Nuevo pack(?: añadido)?\s*[:(]|pack añadido\s*\()\s*([^)+:]+?)(?:\)|\s*\(\+)/i);
      if (m) packNombre = m[1].trim();
    }
  }
  const pack = packs.find((p) => normalizar(p.nombre) === normalizar(packNombre)) || packs[packs.length - 1];
  if (pack) {
    const nombreEl = porId("latest-pack-name");
    const datosEl = porId("latest-pack-data");
    if (nombreEl) nombreEl.textContent = String(pack.nombre || "").trim();
    if (datosEl) {
      const cantidad = Array.isArray(pack.niveles) ? pack.niveles.length : 0;
      datosEl.textContent = `+${Number(pack.puntos) || 0} pts extra · ${cantidad} ${cantidad === 1 ? "nivel" : "niveles"}`;
    }
  }
})();
