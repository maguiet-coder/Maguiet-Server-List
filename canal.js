// Vídeos recientes del canal oficial Maguiet.
// Se muestran como miniaturas enlazadas: el reproductor solo se carga al abrir YouTube.
(() => {
  "use strict";

  const VIDEOS = [
    {
      id: "GMzzCldbnHo",
      titulo: "Así COMPLETÉ DIFFERENT DESCENT | Geometry Dash 2.209",
      fecha: "2026-12-13",
      duracion: "32:44"
    },
    {
      id: "3CWFWJK-ydU",
      titulo: "Dame 5 minutos y jugarás MUCHÍSIMO mejor a Geometry Dash",
      fecha: "2026-12-09",
      duracion: "4:48"
    },
    {
      id: "73v30q9cjBE",
      titulo: "Calificando Iconos DE MIS SEGUIDORES | Geometry Dash 2.209",
      fecha: "2026-12-06",
      duracion: "8:12"
    },
    {
      id: "GKgshq6AEp0",
      titulo: "Así VERIFIQUÉ mi NIVEL MÁS MÍTICO en GEOMETRY DASH | Ultimate MortalTerra (Recopilación)",
      fecha: "2026-11-22",
      duracion: "23:23"
    }
  ];

  const contenedor = document.getElementById("canal-videos");
  if (!contenedor) return;

  const fechaBonita = (iso) => {
    const [y, m, d] = iso.split("-");
    return `${d}/${m}/${y}`;
  };

  const fragmento = document.createDocumentFragment();
  VIDEOS.forEach((video) => {
    const enlace = document.createElement("a");
    enlace.className = "hub-channel-card";
    enlace.href = `https://www.youtube.com/watch?v=${encodeURIComponent(video.id)}`;
    enlace.target = "_blank";
    enlace.rel = "noopener noreferrer";
    enlace.setAttribute("aria-label", `Ver ${video.titulo} en YouTube`);

    const miniatura = document.createElement("div");
    miniatura.className = "hub-channel-thumb";

    const img = document.createElement("img");
    img.src = `https://i.ytimg.com/vi/${encodeURIComponent(video.id)}/hqdefault.jpg`;
    img.alt = "";
    img.width = 480;
    img.height = 360;
    img.loading = "lazy";
    img.decoding = "async";
    img.referrerPolicy = "strict-origin-when-cross-origin";

    const play = document.createElement("span");
    play.className = "hub-channel-play";
    play.setAttribute("aria-hidden", "true");
    const duracion = document.createElement("span");
    duracion.className = "hub-channel-duration";
    duracion.textContent = video.duracion;
    miniatura.append(img, play, duracion);

    const titulo = document.createElement("h3");
    titulo.textContent = video.titulo;
    const fecha = document.createElement("time");
    fecha.className = "hub-channel-date";
    fecha.dateTime = video.fecha;
    fecha.textContent = `Publicado el ${fechaBonita(video.fecha)}`;

    enlace.append(miniatura, titulo, fecha);
    fragmento.appendChild(enlace);
  });

  contenedor.replaceChildren(fragmento);
})();
