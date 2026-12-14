// La pantalla de carga desaparece cuando los scripts ya han construido el contenido.
(() => {
  const raiz = document.documentElement;
  const pantalla = document.getElementById("pantalla-carga");
  const terminar = () => {
    document.body.classList.add("msl-listo");
    requestAnimationFrame(() => requestAnimationFrame(() => {
      raiz.classList.remove("msl-loading");
      if (!pantalla) return;
      pantalla.classList.add("oculta");
      pantalla.addEventListener("transitionend", () => pantalla.remove(), { once: true });
      setTimeout(() => pantalla.remove(), 500);
    }));
  };
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", terminar, { once: true });
  } else {
    terminar();
  }
})();
