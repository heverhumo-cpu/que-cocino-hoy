/* Navegación independiente del módulo principal: mantiene accesibles las pantallas aunque falle otro script. */
(() => {
  "use strict";
  const targets = {
    inicio: "page-inicio",
    despensa: "page-despensa",
    recetas: "page-recetas",
    plan: "page-plan",
    compras: "page-compras",
    asistente: "page-mas",
    mas: "page-mas",
    peques: "page-peques"
  };
  function navigate(key) {
    const target = targets[key] || targets.inicio;
    const pages = document.querySelectorAll(".page-view");
    if (!pages.length) return;
    pages.forEach(page => {
      const active = page.id === target;
      page.hidden = !active;
      page.classList.toggle("active", active);
      page.setAttribute("aria-hidden", String(!active));
    });
    document.querySelectorAll(".bottom-nav .nav-item").forEach(button => {
      const active = targets[button.dataset.go] === target;
      button.classList.toggle("active", active);
      if (active) button.setAttribute("aria-current", "page");
      else button.removeAttribute("aria-current");
    });
    const hash = key === "mas" ? "asistente" : key;
    if (location.hash !== "#" + hash) history.replaceState(null, "", "#" + hash);
    window.scrollTo(0, 0);
  }
  document.addEventListener("click", event => {
    const control = event.target.closest("[data-go]");
    if (!control) return;
    const key = control.dataset.go;
    if (!targets[key]) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    navigate(key);
  }, true);
  window.addEventListener("hashchange", () => {
    const key = location.hash.slice(1);
    if (targets[key]) navigate(key);
  });
  const initial = location.hash.slice(1);
  if (targets[initial]) navigate(initial);
  else navigate("inicio");
  window.QCHNavigate = navigate;
})();
