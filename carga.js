// La carga solo se muestra si la construcción real de la página supera los 500 ms.
// Este archivo se ejecuta después de los scripts que generan las listas.
(() => {
  const raiz = document.documentElement;
  const pantalla = document.getElementById("pantalla-carga");

  const terminar = () => {
    document.body.classList.add("msl-listo");

    // En páginas rápidas no llegamos a mostrar el overlay.
    if (!raiz.classList.contains("msl-loading")) {
      if (pantalla) pantalla.remove();
      return;
    }

    if (!pantalla) {
      raiz.classList.remove("msl-loading");
      return;
    }

    // Deja que el navegador pinte el contenido construido y después retira Cargando.
    requestAnimationFrame(() => requestAnimationFrame(() => {
      pantalla.classList.add("oculta");
      raiz.classList.remove("msl-loading");
      const retirar = () => pantalla.remove();
      pantalla.addEventListener("transitionend", retirar, { once: true });
      window.setTimeout(retirar, 450);
    }));
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", terminar, { once: true });
  } else {
    terminar();
  }
})();
