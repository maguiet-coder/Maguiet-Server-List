// La pantalla solo se activa cuando la página tarda más de 500 ms.
// Una vez activada, permanece visible lo justo para que no produzca un destello.
(() => {
  const raiz = document.documentElement;
  const pantalla = document.getElementById("pantalla-carga");

  const terminar = () => {
    if (!raiz.classList.contains("msl-loading")) {
      document.body.classList.add("msl-listo");
      if (pantalla) pantalla.remove();
      return;
    }

    const inicio = Number(window.__mslLoaderShownAt);
    const transcurrido = Number.isFinite(inicio) ? performance.now() - inicio : 0;
    const minimoVisible = 320;
    const espera = Math.max(0, minimoVisible - transcurrido);

    window.setTimeout(() => {
      document.body.classList.add("msl-listo");
      if (pantalla) pantalla.classList.add("oculta");
      raiz.classList.remove("msl-loading");

      if (!pantalla) return;
      const retirar = () => pantalla.remove();
      pantalla.addEventListener("transitionend", retirar, { once: true });
      window.setTimeout(retirar, 450);
    }, espera);
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", terminar, { once: true });
  } else {
    terminar();
  }
})();
