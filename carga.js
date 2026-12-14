// La página se revela cuando han terminado de cargar también sus recursos externos.
(() => {
  const root = document.documentElement;
  const pantalla = document.getElementById("pantalla-carga");

  const terminar = () => {
    document.body.classList.add("msl-listo");
    root.classList.remove("msl-loading");
    if (!pantalla) return;
    pantalla.classList.add("oculta");
    const retirar = () => pantalla.remove();
    pantalla.addEventListener("transitionend", retirar, { once: true });
    window.setTimeout(retirar, 500);
  };

  if (document.readyState === "complete") terminar();
  else window.addEventListener("load", terminar, { once: true });
})();
